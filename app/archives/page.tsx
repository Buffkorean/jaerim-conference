import type { Metadata } from 'next'
import { ArchivesPage } from '@/components/pages/archives-page'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Archives — JAERIM Conference Since 2012',
  description:
    'Every JAERIM conference since 2012 in photographs — themes and verses by year, and the 2026 archive, Anchor in Time, at Sahmyook University.',
  path: '/archives',
})

export default function Page() {
  return <ArchivesPage />
}
