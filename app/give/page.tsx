import type { Metadata } from 'next'
import { GivePage } from '@/components/pages/give-page'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Give — JAERIM Conference 2027',
  description:
    'Monthly giving to JAERIM: KakaoBank account and international wire details, how gifts are recorded, what is reported, and the current tax-receipt status.',
  path: '/give',
})

export default function Page() {
  return <GivePage />
}
