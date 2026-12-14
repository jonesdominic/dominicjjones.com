import type { Metadata } from 'next'
import Link from 'next/link'

import { PageShell } from '@/components/PageShell'
import { bookPage } from '@/lib/pages'
import { pageMetadata } from '@/lib/schema'

export const metadata: Metadata = pageMetadata({
  title: 'The Heart That Says Yes',
  description:
    'God is still asking. A retired Navy Captain and former pastor shows why one willing yes can change your world and theirs, and what it can cost.',
  path: '/book',
})

export default function BookPage() {
  return (
    <PageShell eyebrow="The book" title={bookPage.title} lede={bookPage.lede}>
      <p className="text-sm font-semibold tracking-wide text-neutral-600">{bookPage.byline}</p>
      <p className="mt-4 inline-flex rounded-md bg-[var(--color-band-2)] px-2 py-1 text-xs font-semibold tracking-wide uppercase">
        {bookPage.status}
      </p>
      <p className="font-serif mt-8 text-2xl leading-snug text-balance sm:text-3xl">{bookPage.hook}</p>
      <p className="font-serif mt-6 max-w-prose text-[1.0625rem] leading-[1.65] sm:text-[1.1875rem]">{bookPage.body}</p>
      <div className="mt-8 flex aspect-[2/3] max-w-xs items-end rounded-md bg-neutral-200 p-6">
        <p className="font-display text-2xl font-semibold text-neutral-700">Cover coming.</p>
      </div>
      <ul className="mt-8 max-w-prose space-y-2 text-sm leading-6 text-neutral-600">
        {bookPage.placeholders.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Link
        href="/devotional"
        className="mt-8 inline-flex min-h-12 items-center font-semibold underline decoration-[var(--color-orange)] underline-offset-4"
      >
        Tell me when it is here
      </Link>
    </PageShell>
  )
}
