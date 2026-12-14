import type { Metadata } from 'next'
import { AboutPage } from '@/components/pages/about-page'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'About — JAERIM Conference 2027',
  description:
    'The vision, the 01–04 manifesto, and the leadership and committee behind JAERIM Conference 2027 — a call to build for eternity.',
  path: '/about',
})

export default function Page() {
  return <AboutPage />
}
