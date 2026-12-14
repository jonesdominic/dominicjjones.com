import type { Metadata } from 'next'
import Link from 'next/link'

import { PageShell } from '@/components/PageShell'
import { ProofBand } from '@/components/ProofBand'
import { speakingPage } from '@/lib/pages'
import { pageMetadata } from '@/lib/schema'

export const metadata: Metadata = pageMetadata({
  title: 'Speaking',
  description:
    'Book retired Navy Captain, former pastor and author Dominic J. Jones to speak on saying yes to God. Keynotes, sermons and workshops.',
  path: '/speaking',
})

export default function SpeakingPage() {
  return (
    <>
      <PageShell eyebrow="Speaking" title={speakingPage.title} lede={speakingPage.lede}>
        <div className="max-w-prose">
          <p className="font-serif text-[1.0625rem] leading-[1.65] sm:text-[1.1875rem]">{speakingPage.body}</p>
          <p className="mt-4 text-sm leading-6 text-neutral-600">{speakingPage.note}</p>
          <h2 className="font-display mt-10 text-2xl font-semibold">Messages I love to give</h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {speakingPage.talks.map((talk) => (
              <li key={talk} className="rounded-xl bg-[var(--color-band-2)] px-4 py-4 text-base font-semibold">
                {talk}
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="mt-8 inline-flex min-h-12 items-center font-semibold underline decoration-[var(--color-orange)] underline-offset-4"
          >
            Request a date
          </Link>
        </div>
      </PageShell>
      <ProofBand />
    </>
  )
}
