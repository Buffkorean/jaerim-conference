import type { Metadata } from 'next'

/**
 * Absolute site origin.
 *
 * `jaerim.org` is live (apex 308-redirects to `www`), so the canonical origin
 * is `https://www.jaerim.org` and every canonical, OG and sitemap URL is built
 * on it — a production deploy must never advertise its own `*.vercel.app`
 * host, or Google indexes the deployment URL instead of the domain. Order:
 *
 *   1. NEXT_PUBLIC_SITE_URL — an explicit override, if one is ever set.
 *   2. A preview or development deployment's own host (`VERCEL_URL`), so a
 *      shared preview link previews with the files that deployment actually
 *      has, OG image included.
 *   3. The canonical domain.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (explicit) return toCanonicalHost(explicit).replace(/\/$/, '')

  const isPreview = Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== 'production'
  const deployment = process.env.VERCEL_URL?.trim()
  if (isPreview && deployment) return `https://${deployment}`

  return 'https://www.jaerim.org'
}

/** `jaerim.org` and `www.jaerim.org` are one site — the apex 308-redirects to www. */
function toCanonicalHost(url: string): string {
  return url.replace(/^(?:https?:)?\/\/(?:www\.)?jaerim\.org/i, 'https://www.jaerim.org')
}

export const siteUrl = resolveSiteUrl()

/** Pages that belong in the sitemap, in the order they matter to a visitor. */
export const indexableRoutes: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/register', priority: 0.9 },
  { path: '/about', priority: 0.8 },
  { path: '/archives', priority: 0.7 },
  { path: '/faq', priority: 0.7 },
  { path: '/give', priority: 0.6 },
  { path: '/privacy', priority: 0.3 },
]

/** The 1200 × 630 share card (poster on ink), composed by scripts/brand-assets.py. */
export const shareImage = {
  url: '/images/og-jaerim-2027.jpg',
  width: 1200,
  height: 630,
  alt: 'JAERIM Conference 2027 poster — A call to build for eternity, Fall 2027',
}

type PageMetaInput = {
  title: string
  description: string
  path: string
}

/**
 * Metadata for one sub-page: its own title/description/URL, with the same
 * share card and locale the home page uses.
 */
export function pageMeta({ title, description, path }: PageMetaInput): Metadata {
  const url = `${siteUrl}${path === '/' ? '' : path}`
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'JAERIM',
      images: [shareImage],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [shareImage.url],
    },
  }
}
