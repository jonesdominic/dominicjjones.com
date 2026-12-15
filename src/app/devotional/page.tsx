import type { Metadata } from 'next'
import Link from 'next/link'

import { CaptureForm } from '@/components/CaptureForm'
import { Still } from '@/components/Still'
import { devotionalCopy } from '@/lib/copy'
import { pageMetadata } from '@/lib/schema'
import { textLinkClass } from '@/lib/ui'

export const metadata: Metadata = pageMetadata({
  title: 'Free 30-Day Yes Devotional',
  description:
    'Thirty short devotions to help you listen for what God is asking and get ready to answer. Free, by email, from Dominic J. Jones. Coming soon.',
  path: '/devotional',
})

export default function DevotionalPage() {
  return (
    <>
      <section className="bg-black text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 gutter-x py-14 sm:py-20 lg:grid-cols-2 lg:py-24">
          <Still
            name="dominic-devotional-laugh"
            alt="Dominic J. Jones, retired Navy Captain, author and speaker, laughing"
            priority
            className="aspect-[16/9] w-full rounded-xl object-cover"
          />
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-white/70">Free</p>
            <h1 className="font-display mt-4 text-[2rem] leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">
              {devotionalCopy.title}
            </h1>
            <p className="font-serif mt-4 text-[1.0625rem] leading-relaxed text-white/85 sm:text-xl">{devotionalCopy.lede}</p>
            <p className="mt-4 inline-flex rounded-md bg-white/10 px-2 py-1 text-xs font-semibold tracking-wide uppercase">
              Coming soon
            </p>
            <div className="mt-8">
              <CaptureForm
                mode="devotional"
                source="devotional"
                tag="devotional"
                button="YES, put me on the list"
                tone="dark"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold">A few quiet minutes a day</h2>
          <ul className="mt-6 space-y-3">
            {devotionalCopy.gets.map((item) => (
              <li key={item} className="font-serif text-[1.0625rem] leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-6 text-neutral-600">Short enough for a coffee break, deep enough to stay with you.</p>
        </div>
      </section>

      <section className="bg-[var(--color-band-2)] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold">Who it's for</h2>
          <p className="font-serif mt-4 text-[1.0625rem] leading-[1.65]">{devotionalCopy.who}</p>
        </div>
      </section>

      <section className="bg-black py-16 text-white sm:py-24">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold">When you finish the thirty days</h2>
          <p className="font-serif mt-4 text-[1.0625rem] leading-relaxed text-white/85">{devotionalCopy.next}</p>
          <div className="mt-6 flex flex-col items-start">
            <Link href="/book" className={`${textLinkClass} text-white`}>
              Meet the book
            </Link>
            <Link href="/coaching" className={`${textLinkClass} text-white`}>
              See the coaching path
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
