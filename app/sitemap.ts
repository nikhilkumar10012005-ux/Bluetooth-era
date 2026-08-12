import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://bluetootheraa.netlify.app',
      lastModified: new Date(),
    },
  ]
}
