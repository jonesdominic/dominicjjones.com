import type { Metadata } from 'next'
import Link from 'next/link'

import { Still } from '@/components/Still'
import { aboutCopy } from '@/lib/copy'
import { pageMetadata } from '@/lib/schema'
import { textLinkClass } from '@/lib/ui'

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description:
    'Navy judge advocate for twenty-three years, former pastor on Oahu, and author of The Heart That Says Yes.',
  path: '/about',
})

export default function AboutPage() {
  const timeline = aboutCopy.timeline.filter((item) => item.visible)

  return (
    <>
      <section className="bg-black text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 gutter-x py-14 sm:py-20 lg:grid-cols-2 lg:py-24">
          <Still
            name="dominic-about-portrait"
            alt="Dominic J. Jones, retired Navy Captain, author and speaker, smiling in a close portrait"
            priority
            className="aspect-[16/9] w-full rounded-xl object-cover lg:aspect-[4/5]"
          />
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-white/70">About</p>
            <h1 className="font-display mt-4 text-[2rem] leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">
              {aboutCopy.title}
            </h1>
            <p className="font-serif mt-5 text-[1.0625rem] leading-[1.65] text-white/85 sm:text-xl">{aboutCopy.lede}</p>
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
