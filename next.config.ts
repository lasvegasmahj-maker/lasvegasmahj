import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // The default list jumps from 1200 to 1920, so 414-430px 3x phones and 1280-1440px
    // laptops downloaded 1920px files. 1280 and 1440 close that gap.
    deviceSizes: [640, 750, 828, 1080, 1200, 1280, 1440, 1920, 2048, 3840],
  },
  async redirects() {
    return [
      {
        source: "/blog/bachelorette-party-ideas-las-vegas",
        destination: "/mahjong-parties-las-vegas",
        // 301, not the 308 that permanent:true emits: the owner asked for a 301 and every
        // client handles it, while 308 is still unfamiliar to some older crawlers and tools.
        statusCode: 301,
      },
      {
        // The studio lives at /studio. This reserves the descriptive phrase someone might
        // guess or type, without creating a second studio destination to compete with it.
        source: "/mahjong-studio-las-vegas",
        destination: "/studio",
        statusCode: 301,
      },
      {
        // People hear the venue name on air and guess it. Straight to /studio, not via the
        // other alias, so there is one hop and no chain.
        source: "/lucky-hare",
        destination: "/studio",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        // Safe to cache forever only because the filename carries the version:
        // a new texture ships as tile-texture-v4, never as a new body for these URLs.
        source: "/tile-texture-:file(v2\\.jpg|v3\\.avif)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
