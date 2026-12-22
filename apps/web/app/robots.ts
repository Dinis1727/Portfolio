import type { MetadataRoute } from 'next'

// Required by the static export (output: 'export').
export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: 'https://dinis-felix.pt/sitemap.xml',
  }
}
