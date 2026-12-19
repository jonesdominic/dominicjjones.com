import type { Metadata } from 'next'

import { SpeakingBanner, SpeakingBody } from '@/components/SpeakingBody'
import { pageMetadata } from '@/lib/schema'

export const metadata: Metadata = pageMetadata({
  title: 'Invite Dominic to Speak',
  description:
    'Invite Dominic J. Jones to speak at a weekend service, conference, retreat, ministry event or corporate welcome.',
  path: '/speaking',
})

export default function SpeakingPage() {
  return (
    <>
      <SpeakingBanner />
      <SpeakingBody />
    </>
  )
}
