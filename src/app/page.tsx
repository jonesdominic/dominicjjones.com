import type { Metadata } from 'next'
import Link from 'next/link'

import { BrushUnderline } from '@/components/BrushUnderline'
import { CaptureForm } from '@/components/CaptureForm'
import { HeroVideo } from '@/components/HeroVideo'
import { Still } from '@/components/Still'
import { credentialLine } from '@/lib/copy'
import { homeContent } from '@/lib/home'
import { schemaConfig } from '@/lib/schema-config'
import { primaryButtonClass, textLinkClass } from '@/lib/ui'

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
  ink: 'bg-black text-white',
  paper: 'bg-white text-black ring-1 ring-black',
  outline: 'bg-white text-black ring-1 ring-black',
} as const

export default function HomePage() {
  const { hero, facts, doors, quote, book } = homeContent

  return (
    <>
      <section
        aria-label="Dominic J. Jones"
        className="relative isolate mt-[calc(var(--header-offset)*-1)] flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-black md:justify-center"
      >
        <HeroVideo />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.72)_42%,rgba(0,0,0,0.28)_72%,rgba(0,0,0,0.45)_100%)] md:bg-[linear-gradient(90deg,rgba(0,0,0,0.84)_0%,rgba(0,0,0,0.62)_38%,rgba(0,0,0,0.22)_100%)]"
        />
        <div className={`relative z-10 w-full pt-[var(--header-offset)] pb-16 md:pb-[var(--header-offset)] ${wide}`}>
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-white/80 uppercase sm:text-sm">{hero.eyebrow}</p>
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
            <p className="mt-5 text-base leading-7 font-semibold text-white sm:text-lg">{credentialLine}</p>
            <p className="mt-3 text-sm font-semibold tracking-[0.14em] text-white uppercase sm:text-base">
              {hero.roles.join(' · ')}
            </p>
            <div className="mt-8 flex flex-col items-start gap-4">
              <Link href="/devotional" className={primaryButtonClass}>
                YES, start with the free devotional
              </Link>
              <Link href="/book" className={`${textLinkClass} text-white`}>
                Meet the book
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Short facts" className="bg-white py-12 sm:py-16">
        <ul className={`${wide} grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3`}>
          {facts.map((fact) => (
            <li key={fact} className="min-w-0 border-t-2 border-black pt-3 text-sm leading-6 font-semibold">
              {fact}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="doors-heading" className="bg-[var(--color-band-2)] py-16 sm:py-24">
        <div className={wide}>
          <h2 id="doors-heading" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Choose your door
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {doors.map((door) => (
              <li
                key={door.href}
                className={`flex flex-col rounded-xl p-6 sm:p-7 md:last:col-span-2 md:last:max-w-md md:last:justify-self-center lg:last:col-span-1 lg:last:max-w-none ${doorTone[door.tone]}`}
              >
                <p className="text-xs font-semibold tracking-[0.16em] uppercase opacity-70">{door.eyebrow}</p>
                <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight text-balance">{door.title}</h3>
                <p className="font-serif mt-3 flex-auto text-[1.0625rem] leading-relaxed">{door.body}</p>
                <Link href={door.href} className={`${textLinkClass} text-inherit`}>
                  {door.cta}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Pull quote" className="bg-black py-20 text-white sm:py-28">
        <blockquote className={wide}>
          {quote.lines.map((line) => (
            <p key={line} className="font-serif max-w-4xl text-[1.75rem] leading-[1.15] text-balance sm:text-5xl">
              {line}
            </p>
          ))}
          <footer className="mt-6 text-sm text-white/70">{quote.attribution}</footer>
        </blockquote>
      </section>

      <section aria-labelledby="book-heading" className="bg-white py-16 sm:py-24">
        <div className={`${wide} max-w-3xl`}>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-neutral-600">{book.eyebrow}</p>
          <h2 id="book-heading" className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            {book.title}
          </h2>
          <p className="font-serif mt-5 text-[1.0625rem] leading-[1.65] sm:text-[1.1875rem]">{book.body}</p>
          <p className="font-serif mt-4 text-[1.0625rem] leading-[1.65]">{book.more}</p>
          <p className="mt-4 inline-flex rounded-md bg-[var(--color-band-2)] px-2 py-1 text-xs font-semibold tracking-wide uppercase">
            {book.status}
          </p>
          <div>
            <Link href={book.href} className={textLinkClass}>
              {book.cta}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-band-2)] py-16 sm:py-24">
        <div className={`${wide} grid items-center gap-8 lg:grid-cols-2`}>
          <Still
            name="dominic-home-welcome"
            alt="Dominic J. Jones, retired Navy Captain, author and speaker, smiling while seated at a table"
            className="aspect-[16/9] w-full rounded-xl object-cover"
          />
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-neutral-600"><span className="inline-block">Service to country.</span> <span className="inline-block">Service to the Kingdom.</span></p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
              A lawyer's logic. A pastor's heart.
            </h2>
            <p className="font-serif mt-5 min-w-0 text-[1.0625rem] leading-[1.65]">
              I served twenty-three years as a Navy judge advocate, a lawyer in uniform. I tried more than ninety cases as a prosecutor in my first three years and later spent about a year as defense counsel. Most of my career I advised senior officers and commanders, including as senior legal advisor to Commander, Naval Surface Force, U.S. Pacific Fleet. I deployed twice to Iraq and retired as a Captain in 2020. After I retired, I joined the pastoral staff of a church on Oahu, Hawaii, where I was handed a young adults ministry I felt completely unqualified to lead. I said yes anyway.
            </p>
            <Link href="/about" className={textLinkClass}>
              Read my story
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className={`${wide} max-w-3xl`}>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-neutral-600">Coaching</p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            The book teaches why to say yes. Coaching teaches how.
          </h2>
          <p className="mt-4 inline-flex rounded-md bg-[var(--color-band-2)] px-2 py-1 text-xs font-semibold tracking-wide uppercase">
            Coming soon
          </p>
          <div>
            <Link href="/coaching" className={textLinkClass}>
              See the coaching path
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-black py-16 text-white sm:py-24">
        <div className={`${wide} grid items-center gap-8 lg:grid-cols-2`}>
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
              I'd love to speak at your church or event.
            </h2>
            <p className="font-serif mt-5 text-[1.0625rem] leading-[1.65] text-white/85">
              I speak the way I write: a story first, then Scripture in plain words, then what it means for you. I'd love to join you for a Sunday service, Christian conference, retreat, or young adult or campus event, and I'm glad to speak at corporate, leadership, and military gatherings too.
            </p>
            <Link href="/speaking" className={`${primaryButtonClass} mt-8`}>
              Invite Dominic to speak
            </Link>
          </div>
          <Still
            name="dominic-book-hero"
            alt="Dominic J. Jones, retired Navy Captain, author and speaker, smiling on stage with a microphone"
            className="aspect-[16/9] w-full rounded-xl object-cover object-[center_20%]"
          />
        </div>
      </section>

      <section className="border-t border-white/10 bg-black py-16 text-white sm:py-24">
        <div className={wide}>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">God is still asking.</h2>
          <p className="font-serif mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-white/85">
            Thirty days of short devotions to help you listen for what He's asking of you, and get ready to answer.
          </p>
          <div className="mt-8">
            <CaptureForm
              mode="devotional"
              source="home-devotional"
              tag="devotional"
              button="YES, send me the devotional"
              tone="dark"
            />
          </div>
        </div>
      </section>
    </>
  )
}
