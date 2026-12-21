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

        <section id="photos" className="scroll-mt-28">
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">Press photos</h2>
          <p className="mt-4 text-sm leading-6 text-neutral-700">
            Two studio portraits. Each download is a 1600 by 2400 pixel JPEG.
          </p>
          <ul className="mt-8 grid gap-10 sm:grid-cols-2">
            {pressPhotos.map((photo) => (
              <li key={photo.id}>
                <figure>
                  <Image
                    src={photo.previewSrc}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 640px) 22rem, 100vw"
                    className="h-auto w-full rounded-xl"
                  />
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

        <div>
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
      </div>
    </PageShell>
  )
}
