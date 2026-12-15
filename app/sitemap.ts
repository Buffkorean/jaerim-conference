import type { MetadataRoute } from 'next'
import { indexableRoutes, siteUrl } from '@/lib/seo'

/** One entry per public page, on the canonical domain. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return indexableRoutes.map(({ path, priority }) => ({
    url: `${siteUrl}${path === '/' ? '' : path}`,
    lastModified,
    changeFrequency: 'monthly',
    priority,
  }))
}
