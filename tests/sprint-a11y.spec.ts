import { test, expect, type Locator, type Page } from "@playwright/test";

// Accessibility sprint, 2026-11-13: keyboard paths, form announcements, contrast steps,
// reduced motion and larger browser text. Each test pins one fix so it cannot quietly regress.

const FORM = "https://formspree.io/f/mwvrnjrb";

function contrast(fg: number[], bg: number[]) {
  const lin = (v: number) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  const lum = (c: number[]) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
  const [a, b] = [lum(fg), lum(bg)];
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function rgba(css: string) {
  const p = css.match(/[\d.]+/g)!.map(Number);
  return { rgb: p.slice(0, 3), a: p.length > 3 ? p[3] : 1 };
}

function over(fg: string, bg: number[]) {
  const { rgb, a } = rgba(fg);
  return rgb.map((v, i) => a * v + (1 - a) * bg[i]);
}

const NAVY = [26, 27, 110];
const NAVY_DARK = [17, 18, 74];

// The colour actually painted behind an element: every background colour from the page down,
// composited in order. Pass outside=true for a focus ring, which is drawn on the parent.
// Background images are not read, so use this only where the backdrop is a flat colour.
function backdrop(target: Locator, outside = false): Promise<number[]> {
  return target.evaluate((el, fromParent) => {
    const layers: number[][] = [];
    for (let node: Element | null = fromParent ? el.parentElement : el; node; node = node.parentElement) {
      const c = getComputedStyle(node).backgroundColor.match(/[\d.]+/g)!.map(Number);
      if ((c[3] ?? 1) > 0) layers.unshift(c);
    }
    return layers.reduce((under, c) => under.map((v, i) => (c[3] ?? 1) * c[i] + (1 - (c[3] ?? 1)) * v), [255, 255, 255]);
  }, outside);
}

async function tabUntil(page: Page, predicate: () => boolean, max = 60) {
  for (let i = 0; i < max; i++) {
    await page.keyboard.press("Tab");
    if (await page.evaluate(predicate)) return true;
  }
  return false;
}

test.describe("keyboard", () => {
  test("the first Tab reveals a skip link that moves focus into main", async ({ page, isMobile }) => {
    test.skip(isMobile, "Tab-key focus is a keyboard concern, not a phone one");
    for (const path of ["/", "/contact"]) {
      await page.goto(path);
      await page.keyboard.press("Tab");
      const skip = page.locator("a.skip-link");
      await expect(skip).toBeFocused();
      await expect(skip).toHaveText("Skip to main content");
      await expect(skip).toBeInViewport();
      await page.keyboard.press("Enter");
      await expect(page.locator("main")).toBeFocused();
      await page.keyboard.press("Tab");
      const inMain = await page.evaluate(() => !!document.activeElement?.closest("main"));
      expect(inMain, `next Tab on ${path} lands inside main`).toBe(true);
    }
  });

  test("the skip link points at the page's main on every kind of page", async ({ page }) => {
    for (const path of ["/", "/about", "/contact", "/schedule", "/rules", "/mahjong-lessons-las-vegas"]) {
      await page.goto(path);
      const href = await page.locator("a.skip-link").getAttribute("href");
      await expect(page.locator(`main${href}`), `skip target on ${path}`).toHaveCount(1);
    }
  });

  test("the homepage has one main landmark around its content", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("main")).toHaveCount(1);
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator("main #faq")).toHaveCount(1);
    await expect(page.locator("main footer")).toHaveCount(0);
  });

  test("homepage FAQ questions are buttons that open and close by keyboard", async ({ page }) => {
    await page.goto("/");
    const buttons = page.locator(".faq-item h3 > button.faq-question");
    await expect(buttons).toHaveCount(8);
    const first = buttons.first();
    const panelId = await first.getAttribute("aria-controls");
    expect(panelId).toBeTruthy();
    await expect(page.locator(`#${panelId}`)).toBeHidden();
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await first.focus();
    await page.keyboard.press("Enter");
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(`#${panelId}`)).toBeVisible();
    await page.keyboard.press("Space");
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator(`#${panelId}`)).toBeHidden();
  });

  test("the phone menu opens by keyboard, closes on Escape and never hides focus", async ({ page, isMobile }) => {
    test.skip(!isMobile, "the menu button only shows below the nav breakpoint");
    await page.goto("/about");
    const toggle = page.locator(".nav-toggle");
    await expect(toggle).toHaveAttribute("aria-controls", "site-menu");
    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#site-menu")).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(page.locator('#site-menu a[href="/studio"]')).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();

    // Tab past the last link: the menu closes, so the next stop is visible, not under the overlay.
    await page.keyboard.press("Enter");
    const links = await page.locator("#site-menu a").count();
    for (let i = 0; i <= links; i++) await page.keyboard.press("Tab");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    const uncovered = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      const r = el.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return !!hit && (hit === el || el.contains(hit));
    });
    expect(uncovered).toBe(true);

    // Shift+Tab before the button closes it too.
    await toggle.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Shift+Tab");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator(".nav-logo")).toBeFocused();
  });

  test("the menu button is at least 44 by 44", async ({ page, isMobile }) => {
    test.skip(!isMobile, "the menu button only shows below the nav breakpoint");
    await page.goto("/");
    const box = (await page.locator(".nav-toggle").boundingBox())!;
    expect(box.width).toBeGreaterThanOrEqual(44);
    expect(box.height).toBeGreaterThanOrEqual(44);
  });

  test("buttons and form fields show a clear focus ring", async ({ page, isMobile }) => {
    test.skip(isMobile, "Tab-key focus is a keyboard concern, not a phone one");
    await page.goto("/");
    const faqButton = page.locator(".faq-question").first();
    await faqButton.scrollIntoViewIfNeeded();
    expect(await tabUntil(page, () => document.activeElement?.classList.contains("faq-question") ?? false, 120)).toBe(true);
    const ring = await faqButton.evaluate((el) => {
      const s = getComputedStyle(el);
      return { style: s.outlineStyle, width: parseFloat(s.outlineWidth), color: s.outlineColor };
    });
    // The 2026-12 redesign draws a white ring on its dark sections where the old one was green.
    // The promise is unchanged: a solid ring, at least 2px, that stands out from what is behind it.
    expect(ring.style).toBe("solid");
    expect(ring.width).toBeGreaterThanOrEqual(2);
    const behind = await backdrop(faqButton, true);
    expect(contrast(over(ring.color, behind), behind), "ring against the section behind it").toBeGreaterThanOrEqual(3);

    await page.goto("/contact");
    await page.locator("#contact-name").focus();
    const field = await page.locator("#contact-name").evaluate((el) => getComputedStyle(el).boxShadow);
    expect(field).toContain("rgb(57, 230, 57)");
  });
});

test.describe("forms", () => {
  test("contact form errors are tied to their fields and clear once fixed", async ({ page }) => {
    await page.route(FORM, (route) => route.fulfill({ status: 200, contentType: "application/json", body: "{}" }));
    await page.goto("/contact");
    await page.locator("main form button[type=submit]").click();
    for (const id of ["contact-name", "contact-email", "contact-phone", "contact-inquiry"]) {
      const field = page.locator(`#${id}`);
      await expect(field, id).toHaveAttribute("aria-invalid", "true");
      await expect(field, id).toHaveAttribute("aria-describedby", `${id}-error`);
      await expect(page.locator(`#${id}-error`), id).not.toBeEmpty();
      expect(await field.evaluate((el: HTMLInputElement) => el.required)).toBe(true);
    }
    await expect(page.locator("#contact-name")).toBeFocused();
    await page.fill("#contact-name", "Test Person");
    await expect(page.locator("#contact-name")).not.toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#contact-name-error")).toHaveCount(0);
    await expect(page.locator("#contact-email")).toHaveAttribute("aria-invalid", "true");
  });

  async function send(page: Page, status: number) {
    await page.route(FORM, (route) => route.fulfill({ status, contentType: "application/json", body: "{}" }));
    await page.goto("/contact");
    await page.fill("#contact-name", "Test Person");
    await page.fill("#contact-email", "test@example.com");
    await page.fill("#contact-phone", "7025550123");
    await page.selectOption("#contact-inquiry", "Private Lesson");
    await page.fill("#contact-message", "Line one\nLine two\nLine three\nLine four\nLine five\nLine six");
    await page.locator("main form button[type=submit]").click();
  }

  // The message must be both focused (read out, keyboard place kept) and on screen below the
  // fixed nav, at desktop and phone widths.
  async function expectRevealed(page: Page, selector: string) {
    const el = page.locator(selector);
    await expect(el).toBeFocused();
    await expect(el).toBeInViewport();
    await expect
      .poll(
        () =>
          el.evaluate((node) => {
            const r = node.getBoundingClientRect();
            const nav = document.querySelector("nav")!.getBoundingClientRect();
            return r.top >= nav.bottom - 1 && r.bottom <= innerHeight;
          }),
        { message: `${selector} sits between the nav and the bottom of the screen` },
      )
      .toBe(true);
  }

  test("a sent message moves focus to the confirmation and shows it", async ({ page }) => {
    await send(page, 200);
    await expect(page.locator(".form-success h4")).toHaveText("Message Sent!");
    await expectRevealed(page, ".form-success h4");
  });

  test("a failed send moves focus to the error and shows it", async ({ page }) => {
    await send(page, 500);
    const error = page.locator("main form p", { hasText: "Something went wrong" });
    await expect(error).toBeVisible();
    await expectRevealed(page, 'main form p[tabindex="-1"]');
    await page.keyboard.press("Shift+Tab");
    await expect(page.locator("main form button[type=submit]")).toBeFocused();
  });

  test("the homepage newsletter announces its message and marks the field", async ({ page }) => {
    await page.route("**/api/subscribe", (route) => route.fulfill({ status: 200, contentType: "application/json", body: '{"result":"success","msg":"ok"}' }));
    await page.goto("/");
    const region = page.locator(".newsletter [role=status]");
    await expect(region).toHaveCount(1);
    await expect(region).toBeEmpty();
    const input = page.locator(".newsletter input[type=email]");
    await input.scrollIntoViewIfNeeded();
    await page.locator(".newsletter button[type=submit]").click();
    await expect(region).toContainText("Please enter your email.");
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveAttribute("aria-describedby", "newsletter-message");
    await input.fill("test@example.com");
    await page.locator(".newsletter button[type=submit]").click();
    await expect(region).toContainText("subscribed");
    await expect(input).not.toHaveAttribute("aria-invalid", "true");
  });

  test("a failed signup marks the address invalid only when the address itself was refused", async ({ page }) => {
    let reply: "down" | "refused" | "offline" = "down";
    await page.route("**/api/subscribe", (route) => {
      if (reply === "offline") return route.abort();
      return reply === "down"
        ? route.fulfill({ status: 502, contentType: "application/json", body: '{"result":"error","msg":"Could not reach the subscription service. Please try again."}' })
        : route.fulfill({ status: 400, contentType: "application/json", body: '{"result":"error","msg":"Please enter a valid email address."}' });
    });
    await page.goto("/");
    for (const scope of [".newsletter", "footer"]) {
      reply = "down";
      const input = page.locator(`${scope} input[type=email]`);
      const submit = page.locator(`${scope} button[type=submit]`);
      const region = page.locator(`${scope} [role=status]`);
      await input.scrollIntoViewIfNeeded();
      await input.fill("test@example.com");
      await submit.click();
      await expect(region).toContainText("Could not reach");
      await expect(input, `${scope}: a service failure`).not.toHaveAttribute("aria-invalid", "true");
      reply = "refused";
      await submit.click();
      await expect(region).toContainText("valid email address");
      await expect(input, `${scope}: the address refused`).toHaveAttribute("aria-invalid", "true");
      reply = "offline";
      await submit.click();
      await expect(region).toContainText("Network hiccup");
      await expect(input, `${scope}: no connection`).not.toHaveAttribute("aria-invalid", "true");
    }
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the skip link's target is in the page as served", async ({ page }) => {
    for (const path of ["/about", "/mahjong-lessons-las-vegas", "/schedule", "/rules/jokers", "/privacy", "/no-such-page"]) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      const href = await page.locator("a.skip-link").getAttribute("href");
      await expect(page.locator(`main${href}`), `skip target on ${path}`).toHaveCount(1);
    }
  });
});

test.describe("contrast", () => {
  test("pink labels and quiet text hold WCAG AA", async ({ page }) => {
    await page.goto("/");
    // Each colour is measured against the background painted behind it on the page, so a
    // card that changes from dark to light (as the review cards did in 2026-12) is still held to AA.
    for (const [selector, name] of [
      [".section-label", "section label"],
      [".testimonial-author", "review names"],
      [".tier-num", "class labels"],
      [".tier p", "class descriptions"],
      [".press-card-date", "press dates"],
      [".press-credit", "press credit"],
      [".instagram-card p", "social card lines"],
      ["footer .footer-brand > p", "footer text"],
      ["footer .footer-bottom", "footer bottom line"],
    ] as const) {
      const items = await page.locator(selector).all();
      expect(items.length, `${name} (${selector}) is on the homepage`).toBeGreaterThan(0);
      for (const item of items) {
        const behind = await backdrop(item);
        const { color, opacity } = await item.evaluate((el) => ({ color: getComputedStyle(el).color, opacity: Number(getComputedStyle(el).opacity) }));
        const { rgb, a } = rgba(color);
        const shown = rgb.map((v, i) => a * opacity * v + (1 - a * opacity) * behind[i]);
        expect(contrast(shown, behind), name).toBeGreaterThanOrEqual(4.5);
      }
    }
    // The two section backgrounds themselves, so a label moved between them still passes.
    const label = await page.locator(".section-label").first().evaluate((el) => getComputedStyle(el).color);
    for (const bg of [NAVY, NAVY_DARK]) expect(contrast(over(label, bg), bg), "section label").toBeGreaterThanOrEqual(4.5);
  });
});

test.describe("motion", () => {
  test("reduced motion turns off smooth scrolling and the reveal animations", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
    // The 2026-12 redesign dropped the scroll-reveal effect. Nothing may wait hidden for a
    // scroll, and nothing in the page body may animate, whatever replaces it later.
    const motion = await page.evaluate(() => {
      const shown = [...document.querySelectorAll("main *")].filter((el) => (el as HTMLElement).offsetParent !== null);
      return {
        hidden: shown.filter((el) => getComputedStyle(el).opacity === "0").length,
        animating: shown.filter((el) => getComputedStyle(el).animationName !== "none" && parseFloat(getComputedStyle(el).animationDuration) > 0.01).length,
      };
    });
    expect(motion).toEqual({ hidden: 0, animating: 0 });
    const faq = await page.locator("#faq .faq-question").first().evaluate((el) => ({ o: getComputedStyle(el).opacity, t: getComputedStyle(el).transform }));
    expect(faq).toEqual({ o: "1", t: "none" });
    const hero = await page.locator(".hero-title").evaluate((el) => ({ o: getComputedStyle(el).opacity, a: getComputedStyle(el).animationName }));
    expect(hero).toEqual({ o: "1", a: "none" });

    await page.emulateMedia({ reducedMotion: "no-preference" });
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("smooth");
  });
});

test.describe("layout", () => {
  // The footer headings became h2 (the outline jumped from h2 to h5 on every page) and must
  // keep reading as small green labels, not as section titles. The sizes are the approved
  // 2026-12 type scale.
  test("footer headings are h2 and still render as small green labels", async ({ page }) => {
    await page.goto("/about");
    await expect(page.locator("footer h5")).toHaveCount(0);
    const heads = page.locator("footer .footer-col > h2");
    await expect(heads).toHaveText(["Events", "Lessons", "More", "Stay in the Loop"]);
    const styles = await heads.evaluateAll((els) =>
      els.map((el) => {
        const s = getComputedStyle(el);
        return { size: s.fontSize, weight: s.fontWeight, spacing: s.letterSpacing, transform: s.textTransform, color: s.color, lineHeight: s.lineHeight, margin: s.margin, font: s.fontFamily.split(",")[0], height: Math.round(el.getBoundingClientRect().height) };
      }),
    );
    for (const s of styles) {
      expect(s).toEqual({ size: "13px", weight: "700", spacing: "2.08px", transform: "uppercase", color: "rgb(57, 230, 57)", lineHeight: "19.5px", margin: "0px 0px 17.6px", font: "Montserrat", height: 20 });
    }
  });

  // The approved 2026-12 About page lays the experience cards out so every row is filled edge
  // to edge: three then two on a computer, pairs with a full-width last card on a tablet, one
  // column on a phone. Checked at the default text size and at two larger browser text sizes.
  test("the About experience cards fill every row at any width and text size", async ({ page, isMobile, browserName }) => {
    test.skip(isMobile || browserName !== "chromium", "desktop Chromium: the text size is set through the DevTools protocol");
    const cdp = await page.context().newCDPSession(page);
    for (const [text, width] of [16, 24, 32].flatMap((t) => [390, 600, 768, 831, 832, 900, 1280].map((w) => [t, w] as const))) {
      if (width === 390) {
        // The last resize may still be fetching a photo at its new size. Leaving before it lands
        // abandons that request, and the local server then never answers the next one for it.
        await page.waitForLoadState("networkidle");
        await cdp.send("Page.setFontSizes", { fontSizes: { standard: text, fixed: 13 } });
        await page.goto("/about");
      }
      await page.setViewportSize({ width, height: 900 });
      const r = await page.evaluate(() => {
        const grid = document.querySelector(".about-experience") as HTMLElement;
        const o = grid.getBoundingClientRect();
        return {
          gw: o.width,
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          cards: [...grid.children].map((c) => {
            const b = c.getBoundingClientRect();
            return { x: b.left - o.left, y: b.top - o.top, w: b.width, spill: (c as HTMLElement).scrollWidth - (c as HTMLElement).clientWidth };
          }),
        };
      });
      const at = `at ${width}px, text ${text}px`;
      expect(r.cards.length, `cards ${at}`).toBe(5);
      expect(r.overflow, `sideways scroll ${at}`).toBeLessThanOrEqual(0);
      const rows = new Map<number, typeof r.cards>();
      for (const card of r.cards) {
        const key = [...rows.keys()].find((y) => Math.abs(y - card.y) < 1) ?? card.y;
        rows.set(key, [...(rows.get(key) ?? []), card]);
      }
      for (const row of rows.values()) {
        const last = row[row.length - 1];
        expect(row[0].x, `row starts at the left edge ${at}`).toBeLessThan(1);
        expect(Math.abs(last.x + last.w - r.gw), `row ends at the right edge ${at}`).toBeLessThan(1);
        for (const card of row) {
          expect(Math.abs(card.w - row[0].w), `cards in a row share one width ${at}`).toBeLessThan(1);
          expect(card.spill, `text stays inside its card ${at}`).toBeLessThanOrEqual(0);
        }
      }
    }
  });

  // A reader who doubles the browser's text size on a 390px phone gets every main page inside
  // the screen: long words and addresses wrap, and side-by-side pieces stack. The root size is
  // checked first, so the test fails if the larger text was never applied.
  test("no main page scrolls sideways at double text size on a 390px phone", async ({ page, isMobile, browserName }) => {
    test.skip(isMobile || browserName !== "chromium", "desktop Chromium: the text size is set through the DevTools protocol");
    await page.setViewportSize({ width: 390, height: 844 });
    const cdp = await page.context().newCDPSession(page);
    for (const path of [
      "/",
      "/mahjong-lessons-las-vegas",
      "/schedule",
      "/private-mahjong-lessons-las-vegas",
      "/mahjong-corporate-las-vegas",
      "/studio",
      "/about",
      "/contact",
      "/mahjong-sets-guide",
      "/convention-activities-las-vegas",
      "/mahjong-parties-las-vegas",
      "/play-mahjong-las-vegas",
    ]) {
      await cdp.send("Page.setFontSizes", { fontSizes: { standard: 32, fixed: 13 } });
      await page.goto(path);
      const r = await page.evaluate(() => ({
        root: getComputedStyle(document.documentElement).fontSize,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
      }));
      expect(r.root, `text size on ${path}`).toBe("32px");
      expect(r.overflow, `sideways scroll on ${path}`).toBeLessThanOrEqual(0);
    }
  });
});
