import type { Metadata } from 'next'
import Link from 'next/link'

import { PageShell } from '@/components/PageShell'
import { resourcesPage } from '@/lib/pages'
import { pageMetadata } from '@/lib/schema'

export const metadata: Metadata = pageMetadata({
  title: 'Resources',
  description: 'Free tools for saying yes, from Dominic J. Jones. The 30-Day Yes Devotional is the list that is open.',
  path: '/resources',
})

export default function ResourcesPage() {
  return (
    <PageShell eyebrow="Resources" title={resourcesPage.title} lede={resourcesPage.lede}>
      <p className="max-w-prose text-sm leading-6 text-neutral-600">{resourcesPage.note}</p>
      <Link
        href="/devotional"
        className="mt-8 block max-w-md rounded-xl bg-[var(--color-band-2)] p-6"
      >
        <span className="font-display text-xl font-semibold">30-Day Yes Devotional</span>
        <span className="mt-2 block text-sm text-neutral-700">Thirty short devotions by email. Coming soon.</span>
      </Link>
    </PageShell>
  )
}
