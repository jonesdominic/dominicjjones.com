import type { Metadata } from 'next'
import Link from 'next/link'

import { PageShell } from '@/components/PageShell'
import { PressBio } from '@/components/PressBio'
import { mediaPage } from '@/lib/pages'
import { pressBios } from '@/lib/press-kit'
import { pageMetadata } from '@/lib/schema'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = pageMetadata({
  title: 'Media and press',
  description:
    'Bios and interview notes for Dominic J. Jones, retired Navy Captain, former pastor, author and speaker.',
  path: '/media',
})

const mediaBios = pressBios.filter((bio) => bio.id === 'one-sentence' || bio.id === 'short')

export default function MediaPage() {
  return (
    <PageShell
      eyebrow="Media"
      title={mediaPage.title}
      lede={mediaPage.lede}
    >
      <div className="mx-auto max-w-3xl space-y-14">
        {mediaBios.map((bio) => (
          <PressBio key={bio.id} id={bio.id} label={bio.label} paragraphs={bio.paragraphs} />
        ))}
        <div>
          <Link
            href="/press"
            className="inline-flex min-h-12 items-center font-semibold underline decoration-[var(--color-orange)] underline-offset-4"
          >
            Open the press kit
          </Link>
          <p className="mt-6 text-base">
            Press contact:{' '}
            <a
              className="font-semibold underline decoration-[var(--color-orange)] underline-offset-4"
              href={`mailto:${siteConfig.email}`}
            >
              {siteConfig.email}
            </a>
          </p>
          <Link
            href="/contact"
            className="mt-2 inline-flex min-h-12 items-center font-semibold underline decoration-[var(--color-orange)] underline-offset-4"
          >
            Request an interview
          </Link>
        </div>
      </div>
    </PageShell>
  )
}
