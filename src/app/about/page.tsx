import type { Metadata } from 'next'
import Link from 'next/link'

import { aboutCopy } from '@/lib/copy'
import { pageMetadata } from '@/lib/schema'
import { textLinkClass } from '@/lib/ui'

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description:
    'Navy judge advocate for twenty-three years, former pastor on Oahu, and author of The Heart That Says Yes.',
  path: '/about',
})

/**
 * One About portrait. Both files in public/media/about are 5:7 so the pair
 * lines up. WebP first, JPG fallback. The first photo is the LCP image.
 */
function AboutPhoto({
  name,
  width,
  height,
  alt,
  caption,
}: {
  name: string
  width: number
  height: number
  alt: string
  caption: string
}) {
  return (
    <figure className="min-w-0">
      <picture>
        <source type="image/webp" srcSet={`/media/about/${name}.webp`} />
        <img
          src={`/media/about/${name}.jpg`}
          alt={alt}
          width={width}
          height={height}
          decoding="async"
          fetchPriority="high"
          className="aspect-[5/7] h-auto w-full rounded-xl object-cover"
        />
      </picture>
      <figcaption className="mt-3 text-[0.6875rem] leading-snug font-semibold tracking-[0.12em] uppercase text-white/70 sm:text-xs sm:tracking-[0.16em]">
        {caption}
      </figcaption>
    </figure>
  )
}

export default function AboutPage() {
  const timeline = aboutCopy.timeline.filter((item) => item.visible)

  return (
    <>
      <section className="bg-black text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 gutter-x py-14 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div className="grid w-full grid-cols-2 gap-3 sm:gap-5">
            <AboutPhoto
              name="about-navy"
              width={914}
              height={1280}
              alt="Dominic J. Jones in his Navy dress blues with the gold sleeve stripes of a Captain, smiling, hands clasped, in front of the American flag and a Navy flag"
              caption="Captain, U.S. Navy, retired"
            />
            <AboutPhoto
              name="about-portrait-nikes"
              width={1143}
              height={1600}
              alt="Dominic J. Jones smiling at the camera, seated on a staircase in a white striped polo, blue jeans and white and blue Air Jordan sneakers, hands clasped"
              caption="Author and speaker"
            />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-white/70">About</p>
            <h1 className="font-display mt-4 text-[2rem] leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">
              {aboutCopy.title}
            </h1>
            <p className="font-serif mt-5 text-[1.0625rem] leading-[1.65] text-white/85 sm:text-xl">{aboutCopy.lede}</p>
            <img
              src="/media/about/signature-white.svg"
              alt="Dominic J. Jones signature"
              width={200}
              height={69}
              decoding="async"
              className="mt-6 block h-auto w-40 max-w-full select-none sm:mt-7 sm:w-[200px]"
            />
            <span aria-hidden="true" className="mt-8 block h-1 w-12 rounded-full bg-[var(--color-cta)]" />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl gutter-x space-y-12">
          {aboutCopy.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="font-serif mt-4 text-[1.0625rem] leading-[1.65] sm:text-[1.1875rem]">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[var(--color-band-2)] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold">The path so far</h2>
          <ol className="mt-8 space-y-6">
            {timeline.map((item) => (
              <li key={item.label}>
                <p className="text-sm font-semibold tracking-wide uppercase">{item.label}</p>
                <p className="font-serif mt-1 text-[1.0625rem] leading-relaxed">{item.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold">Where I am now</h2>
          <p className="font-serif mt-4 text-[1.0625rem] leading-[1.65]">{aboutCopy.now}</p>
          <Link href="/book" className={textLinkClass}>
            See the book
          </Link>
        </div>
      </section>
    </>
  )
}
