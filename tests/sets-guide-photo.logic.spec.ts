import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(__dirname, "..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

// The joker photo is a 2000 by 1350 file. From 861px up it is cropped to 4 / 5 beside the
// buyer questions, so the browser draws the file 1.25 * (2000 / 1350) times as wide as the box.
// Up to 860px it is shown whole, as wide as its column and never wider than 560px.
const JOKER_SIZES = "(max-width: 608px) calc(100vw - 40px), (max-width: 860px) 560px, (max-width: 1200px) 74vw, 884px";

const clamp = (min: number, value: number, max: number) => Math.min(max, Math.max(min, value));

/** The width the browser draws the joker file at, from the layout rules in app/styles/system.css. */
function jokerDrawnWidth(vw: number): number {
  const gutter = clamp(20, 0.04 * vw, 40);
  const container = Math.min(vw - 2 * gutter, 1120);
  if (vw <= 860) return Math.min(container, 560);
  const gap = clamp(32, 0.05 * vw, 72);
  const box = ((container - gap) * 0.9) / 2;
  return box * 1.25 * (2000 / 1350);
}

/** What a browser resolves a sizes value to at one viewport width. */
function resolveSizes(sizes: string, vw: number): number {
  const length = (v: string) => {
    const calc = /^calc\(100vw - (\d+)px\)$/.exec(v);
    if (calc) return vw - Number(calc[1]);
    const unit = /^([\d.]+)(px|vw)$/.exec(v);
    if (!unit) throw new Error(`unreadable length: ${v}`);
    return unit[2] === "px" ? Number(unit[1]) : (Number(unit[1]) * vw) / 100;
  };
  for (const entry of sizes.split(",").map((s) => s.trim())) {
    const media = /^\(max-width: (\d+)px\) (.+)$/.exec(entry);
    if (!media) return length(entry);
    if (vw <= Number(media[1])) return length(media[2]);
  }
  throw new Error("sizes has no default");
}

test("the joker photo's sizes value covers its drawn width on every screen, without waste", () => {
  expect(read("app/mahjong-sets-guide/page.tsx")).toContain(`sizes="${JOKER_SIZES}"`);
  expect(read("app/styles/system.css")).toContain("--w-wide: 1120px;");
  expect(read("app/styles/system.css")).toContain("--gutter: clamp(1.25rem, 4vw, 2.5rem);");
  expect(read("app/styles/system.css")).toContain("--gap-lg: clamp(2rem, 5vw, 4.5rem);");
  expect(read("app/styles/learn-local.css")).toMatch(/@media \(max-width: 860px\) \{[^@]*\.sets-look-photo img \{ aspect-ratio: 3 \/ 2; \}/);
  for (let vw = 320; vw <= 2560; vw += 1) {
    const drawn = jokerDrawnWidth(vw);
    const told = resolveSizes(JOKER_SIZES, vw);
    expect(told, `at ${vw}px the browser is told ${told}, the file is drawn ${drawn}`).toBeGreaterThanOrEqual(drawn - 0.5);
    expect(told, `at ${vw}px the browser is told ${told}, the file is drawn ${drawn}`).toBeLessThanOrEqual(drawn * 1.08);
  }
});
