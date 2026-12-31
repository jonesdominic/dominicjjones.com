import type { Metadata } from 'next'
import Link from 'next/link'

import { ApprovedPhotos } from '@/components/ApprovedPhotos'
import { PageShell } from '@/components/PageShell'
import { PressBio } from '@/components/PressBio'
import { pressBios } from '@/lib/press-kit'
import { pageMetadata } from '@/lib/schema'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = pageMetadata({
  title: 'Press kit',
  description:
    'One-sentence, short, and long bios, plus press photos of Dominic J. Jones, author of The Heart That Says Yes.',
  path: '/press',
})

export default function PressPage() {
  return (
    <PageShell
      eyebrow="Press"
      title="Press kit"
      lede="Bios and portraits for introducing Dominic J. Jones and The Heart That Says Yes."
    >
      <div className="mx-auto max-w-3xl space-y-14">
        {pressBios.map((bio) => (
          <PressBio key={bio.id} id={bio.id} label={bio.label} paragraphs={bio.paragraphs} />
        ))}
      </div>

      <section id="photos" className="mx-auto mt-14 max-w-6xl scroll-mt-28">
        <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">Approved photos</h2>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-neutral-700">
          Five approved portraits. Download a high-resolution JPEG of each.
        </p>
        <div className="mt-8">
          <ApprovedPhotos showDownloads />
        </div>
      </section>

      <div className="mx-auto mt-14 max-w-3xl">
        <p className="text-base">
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
    </PageShell>
  )
}
