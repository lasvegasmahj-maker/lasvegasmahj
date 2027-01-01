import { test, expect } from "@playwright/test";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import nextConfig from "../next.config";

// The tile texture sits behind every page hero, every call-to-action band and the footer.
// On a slow phone it is the largest thing painted at the top of every page except the
// homepage, so its weight and the moment its download starts decide how fast those pages
// look finished.

const ROOT = path.join(__dirname, "..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const TEXTURE = "tile-texture-v3.avif";
// For a browser that cannot show AVIF. Its address is cached for a year, so its body never changes.
const FALLBACK = "tile-texture-v2.jpg";
const FALLBACK_SHA256 = "ab24063b7951e3d2b6d234846ceb3502dbb912af9c58d2a2f680efd8b46a936f";

const pageFiles = () =>
  fs
    .readdirSync(path.join(ROOT, "app"), { recursive: true, encoding: "utf8" })
    .filter((f) => path.basename(f) === "page.tsx")
    .map((f) => path.join("app", f));

test("public/ holds the light texture at its full pixel size, and one fallback", () => {
  const files = fs.readdirSync(path.join(ROOT, "public")).filter((f) => f.startsWith("tile-texture"));
  expect(files.sort()).toEqual([FALLBACK, TEXTURE]);
  const bytes = fs.readFileSync(path.join(ROOT, "public", TEXTURE));
  expect(bytes.length).toBeLessThan(40_000);
  // The image spatial extents box: four bytes of version and flags, then width and height.
  const ispe = bytes.indexOf("ispe", 0, "latin1");
  expect(ispe).toBeGreaterThan(-1);
  // Computers and tall boxes on phones draw it larger than the file, so fewer pixels would show.
  expect([bytes.readUInt32BE(ispe + 8), bytes.readUInt32BE(ispe + 12)]).toEqual([1200, 1501]);
  const fallback = fs.readFileSync(path.join(ROOT, "public", FALLBACK));
  expect(crypto.createHash("sha256").update(fallback).digest("hex")).toBe(FALLBACK_SHA256);
});

test("every rule that paints the texture offers the light file first and the fallback to the rest", () => {
  // The plain rule is the fallback; where image-set() can choose by type, the AVIF comes first.
  const order = [FALLBACK, TEXTURE, TEXTURE, FALLBACK];
  for (const f of ["app/globals.css", "app/styles/system.css"]) expect(read(f).match(/tile-texture[\w.-]*/g), f).toEqual(order);
  const system = read("app/styles/system.css");
  expect(system).toMatch(/\.page-hero::before, \.cta-band::before \{[^}]*url\("\/tile-texture-v2\.jpg"\) center \/ cover;\s*opacity: 0\.14;/);
  expect(system).toContain(
    `@supports (background-image: image-set(url("/${TEXTURE}") type("image/avif"))) {\n  .page-hero::before, .cta-band::before {\n    background-image: image-set(url("/${TEXTURE}") type("image/avif"), url("/${FALLBACK}") type("image/jpeg"));`,
  );
  const globals = read("app/globals.css");
  expect(globals).toMatch(/\.tile-bg::before \{[^}]*url\('\/tile-texture-v2\.jpg'\);[^}]*opacity: 0\.08;/);
  expect(globals).toMatch(
    /@supports \(background-image: image-set\(url\('\/tile-texture-v3\.avif'\) type\('image\/avif'\)\)\) \{\s*\.tile-bg::before \{\s*background-image: image-set\(\s*url\('\/tile-texture-v3\.avif'\) type\('image\/avif'\),\s*url\('\/tile-texture-v2\.jpg'\) type\('image\/jpeg'\)\s*\);/,
  );
});

test("both texture files are cached for a year under their versioned names", async () => {
  const rules = ((await nextConfig.headers?.()) ?? []).filter((r) => r.source.includes("tile-texture"));
  expect(rules).toHaveLength(1);
  expect(rules[0].source).toBe("/tile-texture-:file(v2\\.jpg|v3\\.avif)");
  expect(rules[0].headers).toEqual([{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }]);
});

test("the early download hint names the light file, states its type and skips the homepage", () => {
  const hint = read("components/ui/texture-preload.tsx");
  // With the type stated, a browser that cannot show AVIF skips the hint and loads only the fallback.
  expect(hint).toContain(`if (usePathname() !== "/") preload("/${TEXTURE}", { as: "image", type: "image/avif", fetchPriority: "high" });`);
  expect(hint.match(/tile-texture[\w.-]*/g)).toEqual([TEXTURE]);
  expect(read("app/layout.tsx").match(/<TexturePreload \/>/g)).toHaveLength(1);
  // A hint inside a server component would also reach the homepage: the not-found page
  // renders with every route, and a server-side preload call there is sent with all of them.
  const elsewhere = ["app", "components"]
    .flatMap((dir) => fs.readdirSync(path.join(ROOT, dir), { recursive: true, encoding: "utf8" }).map((f) => path.join(dir, f)))
    .filter((f) => /\.tsx?$/.test(f) && f !== path.join("components", "ui", "texture-preload.tsx"));
  for (const f of elsewhere) expect(read(f), f).not.toContain("tile-texture");
});

test("every page except the homepage opens on a page hero, the rule the hint relies on", () => {
  const hero = /className="page-hero[ "]|<PageHero\b|<EventPage\b/;
  const pages = pageFiles();
  expect(pages.length).toBeGreaterThan(30);
  for (const f of pages) {
    if (f === path.join("app", "page.tsx")) expect(read(f), f).not.toMatch(hero);
    else expect(read(f), f).toMatch(hero);
  }
  expect(read("components/event-page.tsx")).toMatch(/className="page-hero[ "]/);
  expect(read("components/ui/page-hero.tsx")).toMatch(/className="page-hero[ "]/);
  expect(read("app/not-found.tsx")).toMatch(/<PageHero\b/);
});
