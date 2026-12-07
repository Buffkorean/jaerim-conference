import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'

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

const siteUrl = 'https://jaerim.org'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'JAERIM Conference 2027 — A call to build for eternity',
    template: '%s · JAERIM',
  },
  description:
    'JAERIM Conference 2027 · October 8–11, 2027. A call to build for eternity — four days of worship, teaching, and year-long discipleship for young Adventists.',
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
    description: 'October 8–11, 2027 · JAERIM Conference 2027',
    url: siteUrl,
    siteName: 'JAERIM',
    images: [{ url: '/images/hero-2027.jpg', width: 1672, height: 941, alt: 'JAERIM Conference 2027' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JAERIM Conference 2027 — A call to build for eternity',
    description: 'October 8–11, 2027 · JAERIM Conference 2027',
    images: ['/images/hero-2027.jpg'],
  },
  alternates: {
    canonical: siteUrl,
    languages: { en: siteUrl, ko: siteUrl },
  },
  icons: {
    icon: '/images/jaerim-logo.png',
    apple: '/images/jaerim-logo.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0B1E36',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

const eventJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'JAERIM Conference 2027 — A call to build for eternity',
  startDate: '2027-10-08T09:00:00+09:00',
  endDate: '2027-10-11T18:00:00+09:00',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  description:
    'Four days of worship, teaching, and discipleship for young Adventists, under the theme “A call to build for eternity” (Genesis 7:5). Venue to be announced.',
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
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500&family=Noto+Serif+KR:wght@300;400;600&display=swap"
        />
      </head>
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
