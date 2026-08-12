import type { MetadataRoute } from "next";

const siteUrl = process.env.URL || "https://bluetootheraa.netlify.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
