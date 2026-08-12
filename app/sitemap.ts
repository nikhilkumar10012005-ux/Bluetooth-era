import type { MetadataRoute } from "next";

const siteUrl = process.env.URL || "https://bluetootheraa.netlify.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
