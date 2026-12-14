import type { Metadata } from 'next'
import Link from 'next/link'

import { PageShell } from '@/components/PageShell'
import { aboutPage } from '@/lib/pages'
import { pageMetadata } from '@/lib/schema'

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description:
    'Navy judge advocate for twenty-three years, former pastor on Oahu, and author of The Heart That Says Yes. Read how one willing yes led to the next.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <PageShell eyebrow="About" title={aboutPage.title} lede={aboutPage.lede}>
      <div className="max-w-prose space-y-10">
        {aboutPage.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="font-serif mt-4 text-[1.0625rem] leading-[1.65] sm:text-[1.1875rem]">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
        <section>
          <h2 className="font-display text-2xl font-semibold">Where I am now</h2>
          <p className="font-serif mt-4 text-[1.0625rem] leading-[1.65]">{aboutPage.now}</p>
          <p className="mt-4 text-sm leading-6 text-neutral-600">{aboutPage.withheld}</p>
        </section>
        <Link
          href="/book"
          className="inline-flex min-h-12 items-center font-semibold underline decoration-[var(--color-orange)] underline-offset-4"
        >
          See the book
        </Link>
      </div>
    </PageShell>
  )
}
