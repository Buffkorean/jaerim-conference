import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/seo'

/**
 * `jaerim.org` is live, so the whole site is open to crawlers — Google, Naver's
 * Yeti and the rest. Only the notification API is off limits: it answers POST
 * and has nothing to index.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: '/api/',
      },
      {
        userAgent: 'Yeti',
        allow: '/',
        disallow: '/api/',
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  }
}
