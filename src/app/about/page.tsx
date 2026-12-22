import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { aboutCopy } from '@/lib/copy'
import { pressPhotos } from '@/lib/press-kit'
import { pageMetadata } from '@/lib/schema'
import { siteConfig } from '@/lib/site-config'
import { textLinkClass } from '@/lib/ui'

const connectLinks = [
  { href: siteConfig.socials.instagram, label: 'Instagram' },
  { href: siteConfig.socials.facebook, label: 'Facebook' },
  { href: siteConfig.socials.youtube, label: 'YouTube' },
  { href: siteConfig.socials.threads, label: 'Threads' },
  { href: siteConfig.socials.bsky, label: 'Bluesky' },
  { href: siteConfig.socials.x, label: 'X' },
  { href: siteConfig.socials.linkedin, label: 'LinkedIn' },
  { href: siteConfig.socials.substack, label: 'Substack' },
].filter((item): item is { href: string; label: string } => Boolean(item.href))

const proseClass = 'font-serif mt-4 text-[1.0625rem] leading-[1.65] sm:text-[1.1875rem]'

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description:
    'Navy judge advocate for twenty-three years, former pastor on Oahu, and author of The Heart That Says Yes.',
  path: '/about',
})

/**
 * One About portrait. Both files in public/media/about are 5:7 so the pair
 * lines up. WebP first, JPG fallback.
 */
function AboutPhoto({
  name,
  width,
  height,
  alt,
  caption,
  tone,
  priority,
  frameClassName,
}: {
  name: string
  width: number
  height: number
  alt: string
  caption: string
  tone: 'dark' | 'light'
  priority?: boolean
  frameClassName?: string
}) {
  return (
    <figure className={frameClassName ?? 'min-w-0'}>
      <picture>
        <source type="image/webp" srcSet={`/media/about/${name}.webp`} />
        <img
          src={`/media/about/${name}.jpg`}
          alt={alt}
          width={width}
          height={height}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          loading={priority ? 'eager' : 'lazy'}
          className="aspect-[5/7] h-auto w-full rounded-xl object-cover object-top"
        />
      </picture>
      <figcaption
        className={`mt-3 text-[0.6875rem] leading-snug font-semibold tracking-[0.12em] uppercase sm:text-xs sm:tracking-[0.16em] ${
          tone === 'dark' ? 'text-white/70' : 'text-neutral-600'
        }`}
      >
        {caption}
      </figcaption>
    </figure>
  )
}

function Paragraphs({ paragraphs }: { paragraphs: readonly string[] }) {
  return paragraphs.map((paragraph) => (
    <p key={paragraph} className={proseClass}>
      {paragraph}
    </p>
  ))
}

function StoryBlock({
  id,
  eyebrow,
  heading,
  paragraphs,
  band,
}: {
  id: string
  eyebrow: string
  heading: string
  paragraphs: readonly string[]
  band?: boolean
}) {
  return (
    <section id={id} className={band ? 'bg-[var(--color-band-2)] py-16 sm:py-24' : 'bg-white py-16 sm:py-24'}>
      <div className="mx-auto max-w-3xl gutter-x">
        <p className="text-xs font-semibold tracking-[0.16em] uppercase text-neutral-600">{eyebrow}</p>
        <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{heading}</h2>
        <Paragraphs paragraphs={paragraphs} />
      </div>
    </section>
  )
}

export default function AboutPage() {
  const { why, yesToJesus, yesToPastoring, yesToBook, now, start } = aboutCopy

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
              tone="dark"
              priority
            />
            <AboutPhoto
              name="about-portrait-nikes"
              width={1143}
              height={1600}
              alt="Dominic J. Jones smiling at the camera, seated on a staircase in a white striped polo, blue jeans and white and blue Air Jordan sneakers, hands clasped"
              caption="Author and speaker"
              tone="dark"
              priority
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
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{why.heading}</h2>
          <Paragraphs paragraphs={why.paragraphs} />
          <blockquote className="mt-8 border-l-[3px] border-[var(--color-orange)] pl-4 sm:pl-5">
            <p className="font-display text-xl leading-snug font-semibold tracking-tight text-balance sm:text-2xl">
              {why.quote}
            </p>
          </blockquote>
        </div>
        <div className="mx-auto mt-12 max-w-4xl gutter-x sm:mt-16">
          <div className="overflow-hidden rounded-xl bg-neutral-900">
            <picture>
              <source
                type="image/webp"
                srcSet="/media/about/about-fullwidth-brick-1200.webp 1200w, /media/about/about-fullwidth-brick-2000.webp 2000w"
                sizes="(min-width: 896px) 56rem, 100vw"
              />
              <img
                src="/media/about/about-fullwidth-brick-2000.jpg"
                srcSet="/media/about/about-fullwidth-brick-1200.jpg 1200w, /media/about/about-fullwidth-brick-2000.jpg 2000w"
                sizes="(min-width: 896px) 56rem, 100vw"
                alt="Dominic J. Jones smiling with arms crossed against a brick wall"
                width={2000}
                height={3000}
                decoding="async"
                loading="lazy"
                className="h-80 w-full object-cover object-top sm:h-[440px] lg:h-[480px]"
              />
            </picture>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-band-2)] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 gutter-x lg:grid-cols-[minmax(0,18rem)_minmax(0,40rem)] lg:justify-center lg:gap-16">
          <AboutPhoto
            name="about-navy"
            width={914}
            height={1280}
            alt="Dominic J. Jones in his Navy dress blues with the gold sleeve stripes of a Captain, smiling, hands clasped, in front of the American flag and a Navy flag"
            caption="Captain, U.S. Navy, retired"
            tone="light"
            frameClassName="mx-auto w-full max-w-[16rem] sm:max-w-xs lg:max-w-none"
          />
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-neutral-600">{yesToJesus.eyebrow}</p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {yesToJesus.heading}
            </h2>
            <Paragraphs paragraphs={yesToJesus.paragraphs} />
          </div>
        </div>
      </section>

      <StoryBlock
        id="yes-to-pastoring"
        eyebrow={yesToPastoring.eyebrow}
        heading={yesToPastoring.heading}
        paragraphs={yesToPastoring.paragraphs}
      />

      <StoryBlock
        id="yes-to-the-book"
        eyebrow={yesToBook.eyebrow}
        heading={yesToBook.heading}
        paragraphs={yesToBook.paragraphs}
        band
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{now.heading}</h2>
          <p className={proseClass}>{now.body}</p>
        </div>
      </section>

      <section id="approved-photos" className="bg-[var(--color-band-2)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl gutter-x">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{aboutCopy.photosHeading}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
            {pressPhotos.map((photo) => (
              <li key={photo.id} className="min-w-0">
                <figure>
                  <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-neutral-200">
                    <Image
                      src={photo.previewSrc}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 1024px) 16vw, 45vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-3 text-xs leading-5 font-semibold text-neutral-700">{photo.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <Link href="/press" className={`${textLinkClass} mt-8`}>
            {aboutCopy.photosLink}
          </Link>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl gutter-x">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{start.heading}</h2>
          <p className={`${proseClass} max-w-3xl`}>{start.intro}</p>
          <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {start.cards.map((card) => (
              <li key={card.eyebrow} className="flex h-full flex-col rounded-xl bg-[var(--color-band-2)] p-6 sm:p-7">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-neutral-600">{card.eyebrow}</p>
                {'title' in card && card.title ? (
                  <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight text-balance">{card.title}</h3>
                ) : null}
                <p className="font-serif mt-3 flex-auto text-[1.0625rem] leading-relaxed">{card.description}</p>
                {'badge' in card && card.badge ? (
                  <p className="mt-4 inline-flex self-start rounded-md bg-white px-2 py-1 text-xs font-semibold tracking-wide uppercase">
                    {card.badge}
                  </p>
                ) : null}
                <div className="mt-2 flex flex-col items-start">
                  {card.links.map((link) => (
                    <Link key={link.href} href={link.href} className={textLinkClass}>
                      {link.label}
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[var(--color-band-2)] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold">Connect With Me</h2>
          <p className={proseClass}>You can find me on these channels.</p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {connectLinks.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
