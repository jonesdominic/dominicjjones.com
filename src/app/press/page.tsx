import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { PageShell } from '@/components/PageShell'
import { PressBio } from '@/components/PressBio'
import { pressBios, pressPhotos } from '@/lib/press-kit'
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
        <ul className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {pressPhotos.map((photo) => (
            <li key={photo.id} className={photo.width > photo.height ? 'sm:col-span-2 lg:col-span-2' : undefined}>
              <figure>
                <div
                  className={`relative overflow-hidden rounded-xl bg-neutral-100 ${
                    photo.width > photo.height ? 'aspect-[16/9]' : 'aspect-[2/3]'
                  }`}
                >
                  <Image
                    src={photo.previewSrc}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 100vw"
                    className={photo.width > photo.height ? 'object-contain' : 'object-cover object-top'}
                  />
                </div>
                <figcaption className="mt-3">
                  <span className="block text-sm font-semibold leading-6">{photo.caption}</span>
                  <a
                    href={photo.downloadSrc}
                    download={photo.downloadName}
                    className="inline-flex min-h-12 items-center font-semibold underline decoration-[var(--color-orange)] underline-offset-4"
                  >
                    Download high-resolution JPEG
                  </a>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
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
