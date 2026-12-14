import type { Metadata } from 'next'

import { CaptureForm } from '@/components/CaptureForm'
import { PageShell } from '@/components/PageShell'
import { podcastPage } from '@/lib/pages'
import { pageMetadata } from '@/lib/schema'

export const metadata: Metadata = pageMetadata({
  title: 'Podcast',
  description:
    'Coffee-hour conversations about saying yes to God, with Dominic J. Jones. The show is coming soon.',
  path: '/podcast',
})

export default function PodcastPage() {
  return (
    <PageShell eyebrow="Podcast" title={podcastPage.title} lede={podcastPage.lede}>
      <p className="inline-flex rounded-md bg-[var(--color-band-2)] px-2 py-1 text-xs font-semibold tracking-wide uppercase">
        Coming soon
      </p>
      <p className="font-serif mt-6 max-w-prose text-[1.0625rem] leading-[1.65]">{podcastPage.body}</p>
      <div className="mt-8">
        <CaptureForm mode="notify" source="podcast" tag="podcast-waitlist" button="YES, notify me" />
      </div>
    </PageShell>
  )
}
