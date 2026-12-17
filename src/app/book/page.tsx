import type { Metadata } from 'next'
import Link from 'next/link'

import { CaptureForm } from '@/components/CaptureForm'
import { StickyYes } from '@/components/StickyYes'
import { Still } from '@/components/Still'
import { bookCopy } from '@/lib/copy'
import { pageMetadata } from '@/lib/schema'
import { primaryButtonClass, textLinkClass } from '@/lib/ui'

export const metadata: Metadata = pageMetadata({
  title: 'The Heart That Says Yes',
  description:
    'God is still asking. A retired Navy Captain and former pastor on why one willing yes can change your world and theirs, and what it can cost.',
  path: '/book',
})

export default function BookPage() {
  return (
    <>
      <section className="bg-black text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 gutter-x py-14 sm:py-20 lg:grid-cols-2 lg:py-24">
          <Still
            name="dominic-book-hero"
            alt="Dominic J. Jones, retired Navy Captain, author and speaker, smiling in a black and white portrait"
            priority
            className="aspect-[16/9] w-full rounded-xl object-cover"
          />
          <div id="book-list" className="scroll-mt-28">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-white/70">The book</p>
            <h1 className="font-display mt-4 text-[2rem] leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">
              {bookCopy.title}
            </h1>
            <p className="font-serif mt-4 text-[1.0625rem] leading-relaxed text-white/85 sm:text-xl">{bookCopy.subtitle}</p>
            <p className="mt-3 text-sm text-white/70">{bookCopy.byline}</p>
            <p className="mt-4 inline-flex rounded-md bg-white/10 px-2 py-1 text-xs font-semibold tracking-wide uppercase">
              {bookCopy.status}
            </p>
            <div className="mt-8">
              <CaptureForm
                mode="notify"
                source="book"
                tag="book-waitlist"
                button="YES, tell me when the book is here"
                tone="dark"
                finePrint="You'll hear first. Unsubscribe any time."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl gutter-x">
          <p className="font-serif text-2xl leading-snug text-balance sm:text-3xl">{bookCopy.hook}</p>
          {bookCopy.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="font-serif mt-6 text-[1.0625rem] leading-[1.65] sm:text-[1.1875rem]">
              {paragraph}
            </p>
          ))}
          <div className="mt-8">
            <CaptureForm
              mode="notify"
              source="book-bottom"
              tag="book-waitlist"
              button="YES, tell me when the book is here"
              tone="light"
              finePrint="You'll hear first. Unsubscribe any time."
            />
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-band-2)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl gutter-x">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{bookCopy.holdBackHeading}</h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {bookCopy.holdBack.map((item) => (
              <li key={item.label} className="rounded-xl bg-white p-6 text-lg leading-snug">
                <span className="font-semibold">{item.label}.</span> {item.line}
              </li>
            ))}
          </ul>
          <p className="font-serif mt-8 max-w-3xl text-[1.0625rem] leading-[1.65] sm:text-[1.1875rem]">
            {bookCopy.holdBackClose}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl gutter-x">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">The journey of a heart that says yes</h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bookCopy.movements.map((item, index) => {
              const closing = index === bookCopy.movements.length - 1
              return (
                <li
                  key={item.title}
                  className={
                    closing
                      ? 'rounded-xl bg-black p-5 text-white sm:col-span-2 lg:col-span-3'
                      : 'rounded-xl bg-[var(--color-band-2)] p-5'
                  }
                >
                  <p className={closing ? 'text-sm font-semibold text-[#F26B1D]' : 'text-sm font-semibold'}>{index + 1}</p>
                  <h3 className="font-display mt-2 text-xl font-semibold">{item.title}</h3>
                  <p className="font-serif mt-2 text-[1.0625rem] leading-relaxed">{item.line}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="bg-black py-16 text-white sm:py-24">
        <div className="mx-auto max-w-4xl gutter-x">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-white/70">From the book</p>
          <div className="mt-8 space-y-8">
            {bookCopy.quotes.map((quote) => (
              <blockquote key={quote.text}>
                <p className="font-serif text-2xl leading-snug text-balance sm:text-3xl">{quote.text}</p>
                {'from' in quote && quote.from ? (
                  <footer className="mt-3 text-sm text-white/70">{quote.from}</footer>
                ) : null}
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold">Start with a yes.</h2>
          <p className="font-serif mt-4 text-[1.0625rem] leading-relaxed">
            Get on the list for the free 30-Day Yes Devotional.
          </p>
          <div className="mt-6">
            <CaptureForm mode="devotional" source="book-devotional" tag="devotional" button="YES, send me the devotional" />
          </div>
        </div>
      </section>

      <section className="bg-black py-16 pb-28 text-white sm:py-24 md:pb-24">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold sm:text-5xl">God is still asking.</h2>
          <p className="font-serif mt-4 text-xl">Will you give Him your yes?</p>
          <div className="mt-8 flex flex-col items-start gap-2">
            <a href="#book-list" className={primaryButtonClass}>
              YES, tell me when the book is here
            </a>
            <Link href="/coaching" className="inline-flex min-h-12 items-center font-semibold text-white underline underline-offset-4">
              Explore coaching
            </Link>
          </div>
        </div>
      </section>
      <StickyYes />
    </>
  )
}
