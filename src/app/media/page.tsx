import type { Metadata } from 'next'
import Link from 'next/link'

import { PageShell } from '@/components/PageShell'
import { mediaPage } from '@/lib/pages'
import { siteConfig } from '@/lib/site-config'
import { pageMetadata } from '@/lib/schema'

export const metadata: Metadata = pageMetadata({
  title: 'Media and press',
  description:
    'Bios and interview notes for Dominic J. Jones, retired Navy Captain, former pastor, author and speaker.',
  path: '/media',
})

export default function MediaPage() {
  return (
    <PageShell eyebrow="Media" title={mediaPage.title} lede={mediaPage.lede}>
      <div className="max-w-prose">
        <h2 className="font-display text-2xl font-semibold">In a sentence</h2>
        <p className="font-serif mt-4 text-[1.0625rem] leading-[1.65]">{mediaPage.oneLiner}</p>
        <h2 className="font-display mt-10 text-2xl font-semibold">Short bio</h2>
        <p className="font-serif mt-4 text-[1.0625rem] leading-[1.65]">{mediaPage.shortBio}</p>
        <p className="mt-4 text-sm leading-6 text-neutral-600">{mediaPage.withheld}</p>
        <p className="mt-8 text-base">
          Press contact:{' '}
          <a className="font-semibold underline decoration-[var(--color-orange)] underline-offset-4" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-flex min-h-12 items-center font-semibold underline decoration-[var(--color-orange)] underline-offset-4"
        >
          Request an interview
        </Link>
      </div>
    </PageShell>
  )
}
