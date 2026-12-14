import type { Metadata } from 'next'

import { CaptureForm } from '@/components/CaptureForm'
import { PageShell } from '@/components/PageShell'
import { devotionalPage } from '@/lib/pages'
import { pageMetadata } from '@/lib/schema'

export const metadata: Metadata = pageMetadata({
  title: 'Free 30-Day Yes Devotional',
  description:
    'Thirty short devotions to help you listen for what God is asking and get ready to answer. Free, by email, from Dominic J. Jones. Coming soon.',
  path: '/devotional',
})

export default function DevotionalPage() {
  return (
    <PageShell eyebrow="Free" title={devotionalPage.title} lede={devotionalPage.lede}>
      <p className="inline-flex rounded-md bg-[var(--color-band-2)] px-2 py-1 text-xs font-semibold tracking-wide uppercase">
        Coming soon
      </p>
      <p className="font-serif mt-6 max-w-prose text-[1.0625rem] leading-[1.65]">{devotionalPage.body}</p>
      <div className="mt-8">
        <CaptureForm mode="devotional" source="devotional" tag="devotional" button="YES, put me on the list" />
      </div>
    </PageShell>
  )
}
