import { test, expect, type Page } from "@playwright/test";

// Runs against a real production build, at desktop and phone widths. Buttons across the site open
// the schedule with a choice already made (/schedule?show=mahj-101#calendar). The visitor must see
// that choice from the first moment, never the whole list first.

// The schedule comes from the live calendar, so the test reads which choices exist today.
async function firstOfferedKind(page: Page) {
  await page.goto("/schedule");
  const key = await page.locator('.sched-filter-btn[data-filter]:not([data-filter="all"])').first().getAttribute("data-filter");
  expect(key, "the schedule offers at least one kind of session").toBeTruthy();
  return key as string;
}

const visibleKinds = (page: Page) =>
  page.evaluate(() => [
    ...new Set(
      Array.from(document.querySelectorAll<HTMLElement>("#schedule-list .sched-card"))
        .filter((card) => card.offsetParent !== null)
        .map((card) => card.dataset.kind),
    ),
  ]);

test("a link with a choice is filtered before the page's scripts run", async ({ page }) => {
  const kind = await firstOfferedKind(page);
  // With every script file blocked the page never hydrates, so only the markup itself can filter.
  await page.route("**/_next/static/**/*.js", (route) => route.abort());
  await page.goto(`/schedule?show=${kind}#calendar`, { waitUntil: "domcontentloaded" });

  await expect(page.locator("#schedule-list")).toHaveAttribute("data-show", kind);
  expect(await visibleKinds(page)).toEqual([kind]);
  await expect(page.locator('.sched-filter-btn[aria-pressed="true"]')).toHaveCount(1);
  await expect(page.locator(`.sched-filter-btn[data-filter="${kind}"]`)).toHaveAttribute("aria-pressed", "true");
});

test("the choice never falls back to the whole list while the page starts up", async ({ page }) => {
  const kind = await firstOfferedKind(page);
  await page.addInitScript(() => {
    const seen: string[] = [];
    (window as unknown as { __shown: string[] }).__shown = seen;
    new MutationObserver(() => {
      const value = document.getElementById("schedule-list")?.getAttribute("data-show");
      if (value && seen[seen.length - 1] !== value) seen.push(value);
    }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-show"] });
  });
  await page.goto(`/schedule?show=${kind}#calendar`);
  await page.waitForLoadState("networkidle");

  // Pressing a button proves the page finished starting up and the filter is live.
  await expect(page.locator(`.sched-filter-btn[data-filter="${kind}"]`)).toHaveAttribute("aria-pressed", "true");
  expect(await page.evaluate(() => (window as unknown as { __shown: string[] }).__shown)).toEqual([kind]);
  expect(await visibleKinds(page)).toEqual([kind]);

  await page.locator('.sched-filter-btn[data-filter="all"]').click();
  await expect(page.locator("#schedule-list")).toHaveAttribute("data-show", "all");
  await expect(page).toHaveURL(/\/schedule\?show=all#calendar$/);
});

test("a choice the schedule does not offer shows every session", async ({ page }) => {
  await page.route("**/_next/static/**/*.js", (route) => route.abort());
  await page.goto("/schedule?show=not-a-class#calendar", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#schedule-list")).not.toHaveAttribute("data-show", /.+/);
  await expect(page.locator('.sched-filter-btn[data-filter="all"]')).toHaveAttribute("aria-pressed", "true");
  const total = await page.locator("#schedule-list .sched-card").count();
  expect(total).toBeGreaterThan(0);
  expect(await page.locator("#schedule-list .sched-card:visible").count()).toBe(total);
});
