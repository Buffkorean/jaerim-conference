import type { Metadata } from 'next'
import { FaqPage } from '@/components/pages/faq-page'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'FAQ — JAERIM Conference 2027',
  description:
    'JAERIM Conference 2027 questions answered: dates, venue, registration, languages, meals, housing, the discipleship year, and giving.',
  path: '/faq',
})

export default function Page() {
  return <FaqPage />
}
