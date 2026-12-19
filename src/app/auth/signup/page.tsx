import type { Metadata } from 'next'
import { BetaPausedNotice } from '@/components/beta-paused'

export const metadata: Metadata = {
  title: 'BoardBrief beta is paused | BoardBrief',
  robots: { index: false, follow: false },
}

export default function AuthSignupPage() {
  return <BetaPausedNotice />
}
