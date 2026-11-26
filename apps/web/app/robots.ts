import type { MetadataRoute } from "next";

// Replay and insights pages render on the server for every distinct
// ?day= / ?model= value. Keep crawlers on the canonical pages so they don't
// walk thousands of query-string variants and burn function CPU.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/*?day=", "/*?model=", "/*&day=", "/*&model="],
    },
  };
}
