import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://hanzalakamil.vercel.app/sitemap.xml',
    host: 'https://hanzalakamil.vercel.app',
  }
}
