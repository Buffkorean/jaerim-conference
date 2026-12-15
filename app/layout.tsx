import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { shareImage, siteUrl } from '@/lib/seo'

const display = localFont({
  src: [
    { path: '../fonts/cormorant-300.woff2', weight: '300', style: 'normal' },
    { path: '../fonts/cormorant-400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/cormorant-500.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/cormorant-600.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/cormorant-italic-300.woff2', weight: '300', style: 'italic' },
    { path: '../fonts/cormorant-italic-400.woff2', weight: '400', style: 'italic' },
  ],
  display: 'swap',
  variable: '--font-display',
  fallback: ['Times New Roman', 'serif'],
})

const body = localFont({
  src: [{ path: '../fonts/inter-var.woff2', weight: '300 600', style: 'normal' }],
  display: 'swap',
  variable: '--font-body',
  fallback: ['system-ui', 'sans-serif'],
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'JAERIM Conference 2027 — A call to build for eternity',
    template: '%s · JAERIM',
  },
  description:
    'JAERIM Conference 2027 · Fall 2027. A call to build for eternity — four days of worship, teaching, and year-long discipleship for young Adventists.',
  keywords: [
    'JAERIM',
    '재림성회',
    'JAERIM Conference 2027',
    'Adventist youth conference Korea',
    '청년 재림성회',
    'A call to build for eternity',
  ],
  openGraph: {
    title: 'JAERIM Conference 2027 — A call to build for eternity',
    description: 'Fall 2027 · JAERIM Conference 2027 · 재림성회',
    url: siteUrl,
    siteName: 'JAERIM',
    images: [shareImage],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JAERIM Conference 2027 — A call to build for eternity',
    description: 'Fall 2027 · JAERIM Conference 2027 · 재림성회',
    images: [shareImage.url],
  },
  alternates: {
    canonical: siteUrl,
    languages: { en: siteUrl, ko: siteUrl },
  },
  /* The mark on the site's ink ground — see scripts/brand-assets.py. */
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', type: 'image/png', sizes: '180x180' }],
  },
  /* jaerim.org is live: let Google and Naver index the site and follow its links. */
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}

export const viewport: Viewport = {
  themeColor: '#0A0B0C',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

const eventJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'JAERIM Conference 2027 — A call to build for eternity',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  description:
    'Four days of worship, teaching, and discipleship for young Adventists, under the theme “A call to build for eternity” (Genesis 7:5). Venue to be announced.',
  image: [`${siteUrl}${shareImage.url}`],
  location: {
    '@type': 'Place',
    name: 'To be announced',
    address: { '@type': 'PostalAddress', addressCountry: 'KR' },
  },
  organizer: {
    '@type': 'Organization',
    name: 'JAERIM',
    url: siteUrl,
    email: 'kie.t.japan@gmail.com',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      style={{ ['--font-kr-serif' as string]: "'Noto Serif KR', 'AppleMyungjo', serif", ['--font-kr-sans' as string]: "'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" }}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-ink font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
