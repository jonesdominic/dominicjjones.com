import type { Metadata } from 'next'
import Link from 'next/link'

import { PageShell } from '@/components/PageShell'
import { ProgramList } from '@/components/ProgramCard'
import { walkPage } from '@/lib/pages'
import { programs } from '@/lib/programs'
import { pageMetadata } from '@/lib/schema'

export const metadata: Metadata = pageMetadata({
  title: 'Walk Your Yes',
  description:
    'A cohort with Dominic J. Jones for people who sense God asking something of them and want to walk it. Coming soon. No price yet.',
  path: '/coaching/walk-your-yes',
})

export default function WalkYourYesPage() {
  return (
    <PageShell eyebrow="Coaching · Cohort" title={walkPage.title} lede={walkPage.lede}>
      <p className="inline-flex rounded-md bg-[var(--color-band-2)] px-2 py-1 text-xs font-semibold tracking-wide uppercase">
        Coming soon
      </p>
      <p className="font-serif mt-6 max-w-prose text-[1.0625rem] leading-[1.65] sm:text-[1.1875rem]">{walkPage.body}</p>
      <div className="mt-8">
        <ProgramList programs={programs.filter((program) => program.id === 'walk-your-yes')} />
      </div>
      <Link
        href="/coaching"
        className="mt-8 inline-flex min-h-12 items-center font-semibold underline decoration-[var(--color-orange)] underline-offset-4"
      >
        Back to coaching
      </Link>
    </PageShell>
  )
}
