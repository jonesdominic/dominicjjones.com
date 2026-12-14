import type { Metadata } from 'next'
import Link from 'next/link'

import { BrushUnderline } from '@/components/BrushUnderline'
import { ProofBand } from '@/components/ProofBand'
import { homeContent } from '@/lib/home'
import { schemaConfig } from '@/lib/schema-config'

export const metadata: Metadata = {
  title: { absolute: `${schemaConfig.name} | Author, Speaker and Coach` },
  description:
    'Dominic J. Jones is a retired Navy Captain, former pastor and author of The Heart That Says Yes. Speaker and coach helping people say yes to God.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'God is still asking. Will you say yes? | Dominic J. Jones',
    description:
      'Dominic J. Jones is a retired Navy Captain, former pastor and author of The Heart That Says Yes.',
    url: schemaConfig.url,
  },
}

const wide = 'mx-auto w-full max-w-7xl gutter-x'

const doorTone = {
  ink: 'bg-[var(--color-ink)] text-white',
  paper: 'bg-white text-[var(--color-ink)] ring-1 ring-[var(--color-ink)]',
  outline: 'bg-transparent text-[var(--color-ink)] ring-1 ring-[var(--color-orange)]',
} as const

export default function HomePage() {
  const { hero, facts, doors, quote, book, path, speaking } = homeContent

  return (
    <>
      <section
        aria-label="Dominic J. Jones"
        className="relative isolate mt-[calc(var(--header-offset)*-1)] flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-black pt-[var(--header-offset)] pb-[var(--header-offset)]"
      >
        <div className={`relative ${wide}`}>
          <div className="max-w-xl sm:max-w-[min(40rem,92vw)]">
            <p className="text-xs font-semibold tracking-[0.16em] text-[var(--color-orange)] uppercase sm:text-sm">
              {hero.eyebrow}
            </p>
            <h1 className="font-display mt-4 text-[2rem] leading-[1.05] font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
              {hero.titleLead}
              <span className="mt-2 block">
                {hero.titleRest}{' '}
                <span className="relative inline-block">
                  {hero.yes}?
                  <BrushUnderline />
                </span>
              </span>
            </h1>
            <p className="mt-5 text-sm font-semibold tracking-[0.14em] text-white uppercase sm:text-base">
              {hero.roles.join(' · ')}
            </p>
            <p className="mt-4 text-sm leading-6 text-white/80 sm:text-base">{hero.descriptor}</p>
            <p className="font-serif mt-5 max-w-prose text-[1.0625rem] leading-[1.65] text-white sm:text-[1.125rem]">
              {hero.subhead}
            </p>
            <Link
              href={hero.bookLink.href}
              className="mt-8 inline-flex min-h-12 items-center text-base font-semibold text-white underline decoration-[var(--color-orange)] decoration-2 underline-offset-4"
            >
              {hero.bookLink.label}
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Short facts" className="bg-white py-12 sm:py-16">
        <ul className={`${wide} grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5`}>
          {facts.map((fact) => (
            <li key={fact} className="border-t-2 border-[var(--color-ink)] pt-3 text-sm leading-6 font-semibold">
              {fact}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="doors-heading" className="bg-[var(--color-band-2)] py-16 sm:py-24">
        <div className={wide}>
          <h2 id="doors-heading" className="sr-only">
            Three ways to work with Dominic
          </h2>
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {doors.map((door) => (
              <li
                key={door.href}
                className={`flex flex-col rounded-xl p-6 sm:p-7 md:last:col-span-2 md:last:max-w-md md:last:justify-self-center lg:last:col-span-1 lg:last:max-w-none ${doorTone[door.tone]}`}
              >
                <p className="text-xs font-semibold tracking-[0.16em] text-[var(--color-orange)] uppercase">
                  {door.eyebrow}
                </p>
                <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight text-balance">{door.title}</h3>
                <p className="font-serif mt-3 flex-auto text-[1.0625rem] leading-relaxed opacity-90">{door.body}</p>
                <Link
                  href={door.href}
                  className="mt-6 inline-flex min-h-12 items-center text-sm font-semibold underline decoration-[var(--color-orange)] underline-offset-4"
                >
                  {door.cta}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Pull quote" className="bg-black py-20 text-white sm:py-28">
        <blockquote className={`${wide} max-w-4xl`}>
          {quote.lines.map((line) => (
            <p key={line} className="font-serif text-[1.75rem] leading-[1.15] text-balance sm:text-5xl">
              {line}
            </p>
          ))}
          <footer className="mt-6 text-sm tracking-wide text-white/70">{quote.attribution}</footer>
        </blockquote>
      </section>

      <section aria-labelledby="book-heading" className="bg-white py-16 sm:py-24">
        <div className={`${wide} grid grid-cols-1 items-center gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16`}>
          <div className="flex aspect-[2/3] w-full max-w-xs items-end rounded-md bg-neutral-200 p-6 lg:max-w-none">
            <p className="font-display text-2xl font-semibold tracking-tight text-neutral-700">Cover coming.</p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[var(--color-orange-text)] uppercase">
              {book.eyebrow}
            </p>
            <h2 id="book-heading" className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
              {book.title}
            </h2>
            <p className="font-serif mt-5 max-w-prose text-[1.0625rem] leading-[1.65] sm:text-[1.1875rem]">{book.body}</p>
            <p className="font-serif mt-4 max-w-prose text-[1.0625rem] leading-[1.65]">{book.more}</p>
            <p className="mt-4 inline-flex rounded-md bg-[var(--color-band-2)] px-2 py-1 text-xs font-semibold tracking-wide uppercase">
              {book.status}
            </p>
            <p className="mt-3 text-sm text-neutral-600">{book.note}</p>
            <Link
              href={book.href}
              className="mt-6 inline-flex min-h-12 items-center font-semibold underline decoration-[var(--color-orange)] underline-offset-4"
            >
              {book.cta}
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="path-heading" className="bg-[var(--color-band-2)] py-16 sm:py-24">
        <div className={wide}>
          <p className="text-xs font-semibold tracking-[0.16em] text-[var(--color-orange-text)] uppercase">{path.eyebrow}</p>
          <h2 id="path-heading" className="font-display mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            {path.title}
          </h2>
          <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {path.steps.map((step, index) => (
              <li key={step} className="rounded-xl bg-white p-5 ring-1 ring-black/10">
                <span className="font-display text-2xl font-semibold text-[var(--color-orange-text)]">{index + 1}</span>
                <p className="font-serif mt-3 text-[1.0625rem] leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-2xl text-sm leading-6 text-neutral-600">{path.note}</p>
          <Link
            href={path.href}
            className="mt-6 inline-flex min-h-12 items-center font-semibold underline decoration-[var(--color-orange)] underline-offset-4"
          >
            {path.cta}
          </Link>
        </div>
      </section>

      <section aria-labelledby="speaking-heading" className="bg-black py-16 text-white sm:py-24">
        <div className={wide}>
          <h2 id="speaking-heading" className="font-display max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            {speaking.title}
          </h2>
          <p className="font-serif mt-5 max-w-2xl text-[1.0625rem] leading-[1.65] text-white/85 sm:text-[1.1875rem]">
            {speaking.body}
          </p>
          <Link
            href={speaking.href}
            className="mt-8 inline-flex min-h-12 items-center font-semibold text-white underline decoration-[var(--color-orange)] underline-offset-4"
          >
            {speaking.cta}
          </Link>
        </div>
      </section>

      <ProofBand />
    </>
  )
}
