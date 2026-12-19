import type { Metadata } from 'next'
import Link from 'next/link'

import { aboutCopy } from '@/lib/copy'
import { pageMetadata } from '@/lib/schema'
import { siteConfig } from '@/lib/site-config'
import { textLinkClass } from '@/lib/ui'

const bookLinkClass = 'underline decoration-[#F26B1D] decoration-2 underline-offset-[0.22em]'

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

function TimelineLine({ line }: { line: string }) {
  const phrase = 'The Heart That Says Yes'
  const at = line.indexOf(phrase)
  if (at === -1) return line
  return (
    <>
      {line.slice(0, at)}
      <Link href="/book" className={`text-inherit ${bookLinkClass}`}>
        {phrase}
      </Link>
      {line.slice(at + phrase.length)}
    </>
  )
}

const approvedImages = [
  { id: '1', file: '' },
  { id: '2', file: '' },
  { id: '3', file: '' },
  { id: '4', file: '' },
  { id: '5', file: '' },
  { id: '6', file: '' },
]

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

      <section aria-label="Portrait to be chosen" className="relative overflow-hidden bg-black text-white">
        <img
          src="/media/about/signature-white.svg"
          alt=""
          aria-hidden="true"
          width={3680}
          height={1270}
          decoding="async"
          className="pointer-events-none absolute top-1/2 left-1/2 h-auto w-[min(56rem,150%)] max-w-none -translate-x-1/2 -translate-y-[46%] select-none"
        />
        <div className="relative z-10 mx-auto flex max-w-7xl justify-center gutter-x py-16 sm:py-24">
          <div className="flex aspect-[5/7] w-[min(100%,16rem)] items-center justify-center rounded-xl border border-dashed border-white/50 bg-neutral-950 px-5 text-center text-sm leading-6 font-semibold sm:w-72">
            Photo to be chosen by Dominic
          </div>
        </div>
      </section>

      <section aria-label="Full-width photo" className="bg-black">
        <style>{`
          @media (prefers-reduced-motion: no-preference) {
            @supports (animation-timeline: view()) {
              .about-photo-reveal {
                animation: about-photo-reveal linear both;
                animation-timeline: view();
                animation-range: entry 0% entry 75%;
              }
            }
          }
          @keyframes about-photo-reveal {
            from { clip-path: inset(20% 0 20% 0); }
            to { clip-path: inset(0); }
          }
        `}</style>
        {/*
          Full-width band photo: Dominic J Jones 2026-10-26 Orange Polo Brick Wall 01.
          The source is a 2:3 portrait, so the band is tall: 4:5 on phones, 5:4 from
          tablet up. That crops from just above his head down through his crossed
          arms, and never cuts the top of his head.
        */}
        <div className="about-photo-reveal relative aspect-[4/5] w-full overflow-hidden bg-neutral-900 md:aspect-[5/4]">
          <picture>
            <source
              type="image/webp"
              srcSet="/media/about/about-fullwidth-brick-1200.webp 1200w, /media/about/about-fullwidth-brick-2000.webp 2000w"
              sizes="100vw"
            />
            <img
              src="/media/about/about-fullwidth-brick-2000.jpg"
              srcSet="/media/about/about-fullwidth-brick-1200.jpg 1200w, /media/about/about-fullwidth-brick-2000.jpg 2000w"
              sizes="100vw"
              alt="Dominic J. Jones smiling with arms crossed against a brick wall"
              width={2000}
              height={3000}
              decoding="async"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[50%_0%] md:object-[50%_30%]"
            />
          </picture>
        </div>
      </section>

      <section className="bg-[var(--color-band-2)] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold">The path so far</h2>
          <ol className="mt-8 space-y-6">
            {timeline.map((item) => (
              <li key={item.label}>
                <p className="text-sm font-semibold tracking-wide uppercase">{item.label}</p>
                <p className="font-serif mt-1 text-[1.0625rem] leading-relaxed">
                  <TimelineLine line={item.line} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="approved-images" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl gutter-x">
          <h2 className="font-display text-3xl font-semibold">Approved images</h2>
          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
            {approvedImages.map((tile) => (
              <li key={tile.id} className="min-w-0">
                <div className="flex aspect-[4/5] items-center justify-center rounded-xl bg-[var(--color-band-2)] px-3 text-center text-sm leading-6 font-semibold">
                  Photo to be chosen
                </div>
                {tile.file ? (
                  <a
                    href={tile.file}
                    download
                    className="mt-2 inline-flex min-h-12 w-full items-center justify-center text-sm font-semibold underline decoration-[#F26B1D] underline-offset-4"
                  >
                    Download
                  </a>
                ) : (
                  <span className="mt-2 inline-flex min-h-12 w-full items-center justify-center text-sm font-semibold text-neutral-500">
                    Download
                  </span>
                )}
              </li>
            ))}
          </ul>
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

      <section className="bg-[var(--color-band-2)] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold">Connect With Me</h2>
          <p className="font-serif mt-4 text-[1.0625rem] leading-[1.65]">
            You can find me on these channels.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {connectLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={textLinkClass}
                >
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
