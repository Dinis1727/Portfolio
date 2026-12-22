import type { MetadataRoute } from 'next'

// Required by the static export (output: 'export').
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: 'https://dinis-felix.pt', changeFrequency: 'monthly', priority: 1 }]
}
