"use client";

import { preload } from "react-dom";
import { usePathname } from "next/navigation";

// Every page except the homepage opens on a .page-hero, which paints this file behind its
// words (app/styles/system.css). A stylesheet background starts downloading only after the
// stylesheet arrives, so the hint asks for it with the page. The homepage paints the file
// only in its footer, where an early download would compete with the photo at the top.
export default function TexturePreload() {
  if (usePathname() !== "/") preload("/tile-texture-v3.avif", { as: "image", type: "image/avif", fetchPriority: "high" });
  return null;
}
