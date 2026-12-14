import type { Metadata } from 'next'
import Link from 'next/link'

import { PageShell } from '@/components/PageShell'
import { ProgramList } from '@/components/ProgramCard'
import { coachingPage } from '@/lib/pages'
import { programs } from '@/lib/programs'
import { pageMetadata } from '@/lib/schema'

export const metadata: Metadata = pageMetadata({
  title: 'Coaching',
  description:
    'The book teaches why to say yes. The programs teach how. Start with a video series, then walk your yes in a cohort. Coming soon.',
  path: '/coaching',
})

export default function CoachingPage() {
  return (
    <PageShell eyebrow="Coaching" title={coachingPage.title} lede={coachingPage.lede}>
      <div className="max-w-prose">
        <p className="inline-flex rounded-md bg-[var(--color-band-2)] px-2 py-1 text-xs font-semibold tracking-wide uppercase">
          Coming soon
        </p>
        <p className="font-serif mt-6 text-[1.0625rem] leading-[1.65] sm:text-[1.1875rem]">{coachingPage.body}</p>
      </div>
      <div className="mt-10">
        <ProgramList programs={programs} />
      </div>
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link href="/coaching/say-your-yes" className="rounded-xl bg-[var(--color-band-2)] p-5 font-semibold">
          Say Your Yes
          <span className="mt-2 block text-sm font-normal text-neutral-600">Coming soon. No price yet.</span>
        </Link>
        <Link href="/coaching/walk-your-yes" className="rounded-xl bg-[var(--color-band-2)] p-5 font-semibold">
          Walk Your Yes
          <span className="mt-2 block text-sm font-normal text-neutral-600">Coming soon. No price yet.</span>
        </Link>
      </div>
      <section id="one-on-one" className="mt-12 max-w-prose scroll-mt-28">
        <h2 className="font-display text-2xl font-semibold">One-on-one</h2>
        <p className="font-serif mt-3 text-[1.0625rem] leading-[1.65]">{coachingPage.oneOnOne}</p>
      </section>
      <Link
        href="/devotional"
        className="mt-8 inline-flex min-h-12 items-center font-semibold underline decoration-[var(--color-orange)] underline-offset-4"
      >
        Start with the free devotional
      </Link>
    </PageShell>
  )
}
