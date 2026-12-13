import type { Metadata } from 'next'
import { PrivacyPage } from '@/components/pages/privacy-page'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Privacy Policy — JAERIM',
  description:
    'How the JAERIM website handles the registration notification list, enquiries sent to the conference office, and your language preference.',
  path: '/privacy',
})

export default function Page() {
  return <PrivacyPage />
}
