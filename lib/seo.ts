import type { Metadata } from 'next'

/**
 * Absolute site origin.
 *
 * `jaerim.org` does not exist yet, so nothing may assume it: an OG image or
 * favicon built on a domain nobody owns 404s the moment the link is pasted
 * somewhere. Order:
 *
 *   1. NEXT_PUBLIC_SITE_URL — set it the day the real domain is bought.
 *   2. VERCEL_PROJECT_PRODUCTION_URL on a production build — the stable
 *      `*.vercel.app` address, so canonical/OG tags do not change per deploy.
 *   3. VERCEL_URL — a preview deployment's own host, so a shared preview link
 *      previews with the files that deployment actually has.
 *   4. The known-good production fallback.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (explicit) return explicit.replace(/\/$/, '')

  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  if (production && process.env.VERCEL_ENV === 'production') return `https://${production}`

  const deployment = process.env.VERCEL_URL?.trim()
  if (deployment) return `https://${deployment}`

  return 'https://jaerim-conference.vercel.app'
}

export const siteUrl = resolveSiteUrl()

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
