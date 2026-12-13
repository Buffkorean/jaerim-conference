import type { Metadata } from 'next'
import { RegisterPage } from '@/components/pages/register-page'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Register — JAERIM Conference 2027',
  description:
    'Registration for JAERIM Conference 2027 (Fall 2027) is not open yet. Leave your email and the conference office will write the day it opens.',
  path: '/register',
})

export default function Page() {
  return <RegisterPage />
}
