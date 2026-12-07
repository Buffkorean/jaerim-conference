import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter, Noto_Sans_KR, Noto_Serif_KR } from 'next/font/google'
import './globals.css'

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-display',
})

const body = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
  variable: '--font-body',
})

const krSerif = Noto_Serif_KR({
  weight: ['300', '400', '600'],
  display: 'swap',
  preload: false,
  variable: '--font-kr-serif',
})

const krSans = Noto_Sans_KR({
  weight: ['300', '400', '500'],
  display: 'swap',
  preload: false,
  variable: '--font-kr-sans',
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
      className={`${display.variable} ${body.variable} ${krSerif.variable} ${krSans.variable}`}
    >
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
