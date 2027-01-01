import { test, expect, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { STUDIO_PHOTOS, WISHBONE_ROOM } from "../lib/studio-photos";

// Runs against a real production build. Covers the studio page itself, the homepage section
// under the hero, the ninth nav link at both desktop and phone widths, and a regression pass
// over the two pages that already rank.

// The nav collapses to the menu button at a width defined once, in app/globals.css. Reading
// it here instead of repeating the number keeps this test honest when the breakpoint moves.
function navBreakpoint(): number {
  const css = fs.readFileSync(path.join(__dirname, "..", "app", "globals.css"), "utf8");
  const m = css.match(/NAV_BREAKPOINT \*\/\s*@media \(max-width:\s*(\d+)px\)/);
  if (!m) throw new Error("the NAV_BREAKPOINT marker is gone from app/globals.css");
  return Number(m[1]);
}

/**
 * Scroll an image into view and wait until it has actually decoded before measuring it.
 * The first request for each AVIF variant is encoded on demand, which on a cold CI cache
 * with the suite running in parallel takes far longer than it does locally. The wait is
 * generous for that reason; the assertion it guards is unchanged.
 */
async function settled(el: import("@playwright/test").Locator) {
  await el.scrollIntoViewIfNeeded();
  await expect
    .poll(() => el.evaluate((n: HTMLImageElement) => n.complete && n.naturalWidth > 0), {
      timeout: 60_000,
    })
    .toBe(true);
}

function jsonLd(page: Page) {
  return page.locator('script[type="application/ld+json"]').allTextContents();
}

async function parsedLd(page: Page) {
  const out: Record<string, unknown>[] = [];
  for (const raw of await jsonLd(page)) {
    const parsed = JSON.parse(raw);
    for (const node of Array.isArray(parsed) ? parsed : [parsed]) {
      if (node["@graph"]) out.push(...node["@graph"]);
      else out.push(node);
    }
  }
  return out;
}

test.describe("/studio", () => {
  test("serves a 200 with one H1 naming the studio", async ({ page }) => {
    const res = await page.goto("/studio");
    expect(res?.status()).toBe(200);
    const h1 = page.locator("h1");
    await expect(h1).toHaveCount(1);
    await expect(h1).toContainText("Our Mahjong Studio in Las Vegas");
  });

  test("declares its own canonical and an indexable robots directive", async ({ page }) => {
    await page.goto("/studio");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://www.lasvegasmahj.com/studio",
    );
    // No page-level robots object any more: one replaced the root object instead of merging
    // with it, which stripped the googlebot preview directives from this page.
    for (const content of await page.locator('meta[name="robots"]').evaluateAll((els) => els.map((e) => e.getAttribute("content") ?? ""))) {
      expect(content).not.toContain("noindex");
    }
    await expect(page.locator('meta[name="googlebot"]')).toHaveAttribute("content", /max-image-preview:large/);
  });

  test("the title and description are the ones the page shipped with", async ({ page }) => {
    await page.goto("/studio");
    await expect(page).toHaveTitle("Mahjong Studio in Las Vegas | Las Vegas Mahjong");
    const desc = await page.locator('meta[name="description"]').getAttribute("content");
    expect(desc).toContain("Lucky Wishbone");
    expect(desc).toContain("Lucky Sevens");
  });

  test("Open Graph points at the studio and shares no unverified picture of it", async ({ page }) => {
    await page.goto("/studio");
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      "https://www.lasvegasmahj.com/studio",
    );
    // There must BE a share card, and it must not be an open play photo passed off as the
    // studio. A page-level openGraph replaces the parent's, so a missing image is a real
    // regression rather than a harmless omission.
    const cards = page.locator('meta[property="og:image"]');
    await expect(cards, "/studio has no share image at all").not.toHaveCount(0);
    for (const el of await cards.all()) {
      const img = (await el.getAttribute("content")) ?? "";
      expect(img, "a removed photo is being shared").not.toContain("lvm-openplay");
      expect(img, "the share image should be a real asset").toMatch(/^https:\/\/www\.lasvegasmahj\.com\//);
    }
    expect((await cards.first().getAttribute("content")) ?? "").toContain(WISHBONE_ROOM.src);
  });

  test("every photograph on the page is a verified one, and it decodes", async ({ page }) => {
    test.slow();
    await page.goto("/studio");
    const imgs = page.locator("main img:not(.press-card img)");
    await expect(imgs, "the studio page should show the studio").not.toHaveCount(0);
    for (const el of await imgs.all()) {
      await settled(el);
      const src = decodeURIComponent((await el.getAttribute("src")) ?? "");
      expect(
        STUDIO_PHOTOS.some((p) => src.includes(p.src)),
        `an image outside the verified manifest is on /studio: ${src}`,
      ).toBe(true);
      expect((await el.getAttribute("alt")) ?? "", `${src} has no alt text`).not.toBe("");
      expect(await el.evaluate((n: HTMLImageElement) => n.naturalWidth), `${src} did not decode`).toBeGreaterThan(0);
    }
    expect(await page.content(), "a removed photo is referenced").not.toContain("lvm-openplay");
  });

  test("no photograph is stretched or squashed", async ({ page }) => {
    test.slow();
    await page.goto("/studio");
    for (const el of await page.locator("main img:not(.press-card img)").all()) {
      await settled(el);
      const r = await el.evaluate((n: HTMLImageElement) => ({
        natural: n.naturalWidth / n.naturalHeight,
        rendered: n.getBoundingClientRect().width / n.getBoundingClientRect().height,
        src: n.currentSrc,
      }));
      expect(Math.abs(r.natural - r.rendered), `${r.src} is distorted`).toBeLessThan(0.02);
    }
  });

  test("both rooms are described by name", async ({ page }) => {
    await page.goto("/studio");
    await expect(page.getByRole("heading", { name: "Lucky Wishbone", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Lucky Sevens", exact: true })).toBeVisible();
    await expect(page.locator("body")).toContainText("teaching room");
    await expect(page.locator("body")).toContainText("playing room");
  });

  test("the verified address and the public email are on the page", async ({ page }) => {
    await page.goto("/studio");
    const body = page.locator("body");
    await expect(body).toContainText("8687 W. Sahara Ave., Suite 200");
    await expect(body).toContainText("Las Vegas, NV 89117");
    await expect(body).toContainText("Inside Lucky Hare");
    await expect(page.locator('a[href="mailto:hello@lasvegasmahj.com"]').first()).toBeVisible();
  });

  test("no phone number is rendered anywhere on the page", async ({ page }) => {
    await page.goto("/studio");
    const text = (await page.locator("body").innerText()).replace(/\s+/g, " ");
    expect(text).not.toMatch(/\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}/);
  });

  test("no price is rendered: pricing lives on the lesson pages", async ({ page }) => {
    await page.goto("/studio");
    expect(await page.locator("main").innerText()).not.toMatch(/\$\s?\d/);
  });

  test("the schedule and directions CTAs are both present", async ({ page }) => {
    await page.goto("/studio");
    await expect(page.locator('main a[href="/schedule"]').first()).toBeVisible();
    await expect(
      page.locator('main a[href^="https://maps.app.goo.gl/"]').first(),
    ).toBeVisible();
  });

  // The press section is covered end to end in tests/press.spec.ts, against the real
  // headlines and URLs FOX5 published.
});

test.describe("/studio structured data", () => {
  test("the Place carries its two verified room photographs", async ({ page, request }) => {
    await page.goto("/studio");
    const nodes = await parsedLd(page);
    const place = nodes.find((n) => n["@id"] === "https://www.lasvegasmahj.com/#studio")!;
    const photos = (place.photo as string[]) ?? [];
    expect(photos).toHaveLength(2);
    for (const url of photos) {
      expect(url.startsWith("https://www.lasvegasmahj.com/"), url).toBe(true);
      expect(STUDIO_PHOTOS.some((p) => url.endsWith(p.src)), url).toBe(true);
      // Fetched from the server this run tests (the config's baseURL), never a fixed local port.
      expect((await request.get(new URL(url).pathname)).status(), url).toBe(200);
    }
  });

  test("reuses the studio Place already used by the schedule", async ({ page }) => {
    await page.goto("/studio");
    const nodes = await parsedLd(page);
    const place = nodes.find((n) => n["@id"] === "https://www.lasvegasmahj.com/#studio") as
      | Record<string, unknown>
      | undefined;
    expect(place, "the studio Place node is missing").toBeTruthy();
    expect(place!["@type"]).toBe("Place");
    const address = place!.address as Record<string, string>;
    expect(address.streetAddress).toBe("8687 W. Sahara Ave., Suite 200");
    expect(address.postalCode).toBe("89117");
    expect(place!.hasMap).toContain("maps.app.goo.gl");
  });

  test("names both rooms as places inside the studio", async ({ page }) => {
    await page.goto("/studio");
    const nodes = await parsedLd(page);
    const place = nodes.find((n) => n["@id"] === "https://www.lasvegasmahj.com/#studio")!;
    const rooms = (place.containsPlace as { name: string }[]).map((r) => r.name);
    expect(rooms).toEqual(["Lucky Wishbone", "Lucky Sevens"]);
  });

  test("attaches the studio to the existing business rather than a new one", async ({ page }) => {
    await page.goto("/studio");
    const nodes = await parsedLd(page);
    // The sitewide LocalBusiness from app/layout.tsx is on this page too. Both nodes share
    // one @id on purpose, which is how the relation merges into the entity that already
    // exists rather than declaring a rival one.
    const business = nodes.filter((n) => n["@id"] === "https://www.lasvegasmahj.com/#business");
    expect(business.length).toBeGreaterThan(0);

    const linking = business.filter((n) => n.location) as Record<string, unknown>[];
    expect(linking, "exactly one node states where the business is").toHaveLength(1);
    expect((linking[0].location as Record<string, string>)["@id"]).toBe(
      "https://www.lasvegasmahj.com/#studio",
    );
    // The node this page adds carries the relation and nothing else that could conflict.
    expect(linking[0].address).toBeUndefined();
    expect(linking[0].hasOfferCatalog).toBeUndefined();

    // And the sitewide node still holds the verified address, unchanged.
    const canonical = business.find((n) => n.address) as Record<string, unknown>;
    expect((canonical.address as Record<string, string>).streetAddress).toBe(
      "8687 W. Sahara Ave., Suite 200",
    );
  });

  test("publishes no telephone and no opening hours", async ({ page }) => {
    await page.goto("/studio");
    for (const raw of await jsonLd(page)) {
      expect(raw).not.toContain("telephone");
      expect(raw).not.toContain("openingHours");
    }
  });

  test("emits a breadcrumb from Home to Studio", async ({ page }) => {
    await page.goto("/studio");
    const nodes = await parsedLd(page);
    const crumb = nodes.find((n) => n["@type"] === "BreadcrumbList") as Record<string, unknown>;
    expect(crumb).toBeTruthy();
    const items = crumb.itemListElement as { position: number; name: string; item: string }[];
    expect(items.map((i) => i.name)).toEqual(["Home", "Studio"]);
    expect(items[1].item).toBe("https://www.lasvegasmahj.com/studio");
  });

  test("every JSON-LD block on the page is valid JSON", async ({ page }) => {
    await page.goto("/studio");
    const blocks = await jsonLd(page);
    expect(blocks.length).toBeGreaterThan(0);
    for (const raw of blocks) expect(() => JSON.parse(raw)).not.toThrow();
  });
});

test.describe("the homepage studio section", () => {
  test("sits directly under the hero and before Our Why", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#studio");
    await expect(section).toBeVisible();

    const order = await page.evaluate(() => {
      const ids = ["home", "studio", "about"];
      return ids.map((id) => document.getElementById(id)?.getBoundingClientRect().top ?? NaN);
    });
    expect(order[0], "hero first").toBeLessThan(order[1]);
    expect(order[1], "studio before Our Why").toBeLessThan(order[2]);
  });

  test("leads with Now Open and names both rooms", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#studio");
    await expect(section.locator(".studio-open-badge")).toHaveText("Now Open");
    await expect(section).toContainText("Lucky Wishbone");
    await expect(section).toContainText("Lucky Sevens");
    await expect(section).toContainText("8687 W. Sahara Ave., Suite 200");
  });

  test("offers a studio CTA and a schedule CTA", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#studio");
    await expect(section.locator('a[href="/studio"]')).toHaveText("See the Studio");
    await expect(section.locator('a[href="/schedule"]')).toHaveText("See the Calendar");
  });

  test("its studio CTA lands on the studio page", async ({ page }) => {
    await page.goto("/");
    await page.locator('#studio a[href="/studio"]').click();
    await expect(page).toHaveURL(/\/studio$/);
    await expect(page.locator("h1")).toContainText("Our Mahjong Studio");
  });

  test("it shows the verified Lucky Wishbone room, undistorted", async ({ page }) => {
    test.slow();
    await page.goto("/");
    const img = page.locator("#studio img").first();
    await settled(img);
    await expect(img).toBeVisible();
    const r = await img.evaluate((n: HTMLImageElement) => ({
      src: decodeURIComponent(n.getAttribute("src") ?? ""),
      alt: n.getAttribute("alt") ?? "",
      natural: n.naturalWidth / n.naturalHeight,
      rendered: n.getBoundingClientRect().width / n.getBoundingClientRect().height,
    }));
    expect(r.src).toContain(WISHBONE_ROOM.src);
    expect(r.alt).toBe(WISHBONE_ROOM.alt);
    expect(Math.abs(r.natural - r.rendered), "the room photo is distorted").toBeLessThan(0.02);
    expect(await page.content(), "a removed photo is referenced").not.toContain("lvm-openplay");
  });
});

test.describe("navigation", () => {
  test("Studio is reachable from the nav on this viewport", async ({ page, isMobile }) => {
    await page.goto("/");
    if (isMobile) await page.locator(".nav-toggle").click();
    const link = page.locator('nav .nav-links a[href="/studio"]');
    await expect(link).toBeVisible();
    await expect(link).toHaveText("Studio");
    await link.click();
    await expect(page).toHaveURL(/\/studio$/);
  });

  test("all ten links stay reachable in the phone menu", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phone project only");
    await page.goto("/");
    await page.locator(".nav-toggle").click();
    const links = page.locator("nav .nav-links a");
    // Ten since the 2026-12 redesign added Open Play to the menu.
    await expect(links).toHaveCount(10);
    for (let i = 0; i < 10; i++) {
      const el = links.nth(i);
      await el.scrollIntoViewIfNeeded();
      await expect(el, `link ${i} is reachable`).toBeInViewport();
    }
  });

  test("the desktop bar does not overflow at its narrowest width", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop project only");
    // One pixel above the breakpoint is the tightest the horizontal bar ever gets with nine
    // links in it, so that is where wrapping would show up first.
    // Swept, not sampled: the spacing changes at more than one width, and it was a band
    // between two sampled points (1281px to 1370px) that overflowed unnoticed. The page
    // loads once and only the viewport changes, because media queries re-evaluate on resize
    // and seven navigations is what made this time out on a busy runner.
    await page.goto("/studio");
    for (const width of [navBreakpoint() + 1, 1300, 1366, 1439, 1440, 1512, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      const logo = (await page.locator(".nav-logo").boundingBox())!;
      const links = (await page.locator("nav .nav-links").boundingBox())!;
      const cta = (await page.locator("nav .nav-cta").boundingBox())!;
      expect(links.x, `links clear the logo at ${width}`).toBeGreaterThan(logo.x + logo.width - 1);
      expect(cta.x, `CTA clears the links at ${width}`).toBeGreaterThan(links.x + links.width - 1);
      expect(cta.x + cta.width, `CTA fits on screen at ${width}`).toBeLessThanOrEqual(width);
      const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(scrollW, `no horizontal page scroll at ${width}`).toBeLessThanOrEqual(width + 1);
      // A wrapped bar is taller than a single row. This is what the ninth link broke at
      // 1025px before the breakpoint moved.
      const navH = (await page.locator("nav").boundingBox())!.height;
      expect(navH, `the bar stays one row at ${width}`).toBeLessThan(80);
      expect(links.height, `the links stay one row at ${width}`).toBeLessThan(40);
    }
  });

  test("the menu button takes over just below the desktop breakpoint", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop project only");
    await page.goto("/studio");
    for (const width of [navBreakpoint(), 1024, 820]) {
      await page.setViewportSize({ width, height: 900 });
      await expect(page.locator(".nav-toggle"), `toggle at ${width}`).toBeVisible();
      await expect(page.locator("nav .nav-links"), `bar hidden at ${width}`).toBeHidden();
    }
  });

  test("the footer links to the studio on every page", async ({ page }) => {
    for (const path of ["/", "/schedule", "/about"]) {
      await page.goto(path);
      await expect(page.locator('footer a[href="/studio"]'), path).toHaveCount(1);
    }
  });
});

test.describe("narrow phones", () => {
  test("nothing on /studio is clipped off the right edge at 320px", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phone project only");
    // body sets overflow-x: hidden, so anything past the right edge is unreachable rather
    // than scrollable. An auto-fit track with a hard 300px minimum used to do exactly that.
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto("/studio");
    // Every photograph reserves its box from width/height, so this does not need decoded
    // pixels, only a layout that has stopped moving. Waiting on the on-demand image
    // optimizer instead made this flaky whenever the suite ran the server hot.
    await expect
      .poll(
        async () => {
          const a = await page.evaluate(() => document.documentElement.scrollWidth);
          await page.waitForTimeout(150);
          const b = await page.evaluate(() => document.documentElement.scrollWidth);
          return a === b ? b : -1;
        },
        { timeout: 20_000 },
      )
      .toBeGreaterThan(0);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, "page is wider than the viewport").toBeLessThanOrEqual(0);
    const past = await page.evaluate(() =>
      [...document.querySelectorAll("main *")]
        .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1)
        .map((el) => el.tagName + "." + (el.className || "").toString().slice(0, 30)),
    );
    expect(past, `elements past the right edge: ${past.join(", ")}`).toEqual([]);
  });

  test("the homepage studio section fits a 320px screen too", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phone project only");
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto("/");
    const right = await page.locator("#studio").evaluate((el) => el.getBoundingClientRect().right);
    expect(right).toBeLessThanOrEqual(321);
  });
});

test.describe("routing and links", () => {
  for (const alias of ["/mahjong-studio-las-vegas", "/lucky-hare"]) {
    test(`${alias} reaches /studio in one 301 hop`, async ({ request }) => {
      const res = await request.get(alias, { maxRedirects: 0 });
      expect(res.status(), `${alias} status`).toBe(301);
      const location = res.headers()["location"];
      expect(location, `${alias} destination`).toContain("/studio");

      // One hop only: whatever it points at must answer 200 itself, not redirect again.
      const next = await request.get(location.replace("https://www.lasvegasmahj.com", ""), { maxRedirects: 0 });
      expect(next.status(), `${alias} redirects into a chain`).toBe(200);
    });
  }

  test("/studio is its own canonical, and the aliases are not pages", async ({ page, request }) => {
    await page.goto("/studio");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://www.lasvegasmahj.com/studio",
    );
    const xml = await (await request.get("/sitemap.xml")).text();
    expect(xml, "an alias should never be listed as a page").not.toContain("/lucky-hare");
    expect(xml).not.toContain("/mahjong-studio-las-vegas");
  });

  test("the sitemap lists the studio", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    expect(xml).toContain("https://www.lasvegasmahj.com/studio");
  });

  test("every internal link on /studio resolves", async ({ page, request }) => {
    await page.goto("/studio");
    const hrefs = await page.locator("a[href^='/']").evaluateAll((els) =>
      [...new Set(els.map((e) => (e as HTMLAnchorElement).getAttribute("href")!))],
    );
    expect(hrefs.length).toBeGreaterThan(3);
    for (const href of hrefs) {
      const res = await request.get(href.split("#")[0] || "/");
      expect(res.status(), href).toBe(200);
    }
  });

  test("every page that links to the studio still serves a 200", async ({ request }) => {
    for (const path of [
      "/",
      "/schedule",
      "/about",
      "/contact",
      "/mahjong-lessons-las-vegas",
      "/mahjong-open-play-las-vegas",
    ]) {
      expect((await request.get(path)).status(), path).toBe(200);
    }
  });

  test("security headers apply to the new route", async ({ request }) => {
    const res = await request.get("/studio");
    expect(res.headers()["x-frame-options"]).toBe("DENY");
    expect(res.headers()["x-content-type-options"]).toBe("nosniff");
  });
});

test.describe("the ranking pages are unchanged", () => {
  test("the homepage keeps its H1, title and canonical", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle("Las Vegas Mahjong | Lessons, Events & Open Play");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://www.lasvegasmahj.com",
    );
    const h1 = page.locator("h1.hero-title");
    await expect(h1).toHaveCount(1);
    await expect(h1).toContainText("Las Vegas");
    await expect(h1).toContainText("Mahjong");
  });

  test("the homepage hero copy is untouched", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".hero-sub")).toContainText(
      "Our studio inside Lucky Hare on West Sahara is home base for the Las Vegas mahjong community",
    );
  });

  test("the lessons page keeps its H1, title and canonical", async ({ page }) => {
    await page.goto("/mahjong-lessons-las-vegas");
    await expect(page).toHaveTitle("Mahjong Lessons in Las Vegas | Las Vegas Mahjong");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://www.lasvegasmahj.com/mahjong-lessons-las-vegas",
    );
    const h1 = page.locator("h1");
    await expect(h1).toHaveCount(1);
    await expect(h1).toContainText("Mahjong Lessons in Las Vegas");
  });

  test("the lessons page keeps its booking CTA and gains only a studio link", async ({ page }) => {
    await page.goto("/mahjong-lessons-las-vegas");
    // Booking now opens the calendar filtered to the beginner class (approved 2026-12 visual review).
    await expect(page.locator('a.btn-primary[href="/schedule?show=mahj-101#calendar"]').first()).toBeVisible();
    await expect(page.locator('main a.btn-primary[href^="/contact"]')).toHaveCount(0);
    await expect(page.locator('main a[href="/studio"]')).toHaveCount(1);
  });
});
