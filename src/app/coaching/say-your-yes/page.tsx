import type { Metadata } from 'next'
import Link from 'next/link'

import { PageShell } from '@/components/PageShell'
import { ProgramList } from '@/components/ProgramCard'
import { sayPage } from '@/lib/pages'
import { programs } from '@/lib/programs'
import { pageMetadata } from '@/lib/schema'

export const metadata: Metadata = pageMetadata({
  title: 'Say Your Yes',
  description:
    'Eight short videos and a companion workbook to help you name your yes. Coming soon. No book required. No price yet.',
  path: '/coaching/say-your-yes',
})

export default function SayYourYesPage() {
  return (
    <PageShell eyebrow="Coaching · Video series" title={sayPage.title} lede={sayPage.lede}>
      <p className="inline-flex rounded-md bg-[var(--color-band-2)] px-2 py-1 text-xs font-semibold tracking-wide uppercase">
        Coming soon
      </p>
      <p className="font-serif mt-6 max-w-prose text-[1.0625rem] leading-[1.65] sm:text-[1.1875rem]">{sayPage.body}</p>
      <div className="mt-8">
        <ProgramList programs={programs.filter((program) => program.id === 'say-your-yes')} />
      </div>
      <Link
        href="/coaching"
        className="mt-8 inline-flex min-h-12 items-center font-semibold underline decoration-[var(--color-orange)] underline-offset-4"
      >
        See the whole path
      </Link>
    </PageShell>
  )
}
