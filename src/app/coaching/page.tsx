import type { Metadata } from 'next'

import { CaptureForm } from '@/components/CaptureForm'
import { StickyYes } from '@/components/StickyYes'
import { Still } from '@/components/Still'
import { coachingCopy } from '@/lib/copy'
import { pageMetadata } from '@/lib/schema'

export const metadata: Metadata = pageMetadata({
  title: 'Coaching',
  description:
    'The book teaches why to say yes. The programs teach how. Coaching with Dominic J. Jones is coming soon.',
  path: '/coaching',
})

export default function CoachingPage() {
  return (
    <>
      <section className="bg-black text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 gutter-x py-14 sm:py-20 lg:grid-cols-2 lg:py-24">
          <Still
            name="dominic-coaching-hero"
            alt="Dominic J. Jones, retired Navy Captain, author and speaker, smiling while seated by a window"
            priority
            className="aspect-[16/9] w-full rounded-xl object-cover"
          />
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-white/70">Coaching</p>
            <h1 className="font-display mt-4 text-[2rem] leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">
              {coachingCopy.title}
            </h1>
            <p className="font-serif mt-4 text-[1.0625rem] leading-relaxed text-white/85 sm:text-xl">{coachingCopy.lede}</p>
            <p className="mt-4 inline-flex rounded-md bg-white/10 px-2 py-1 text-xs font-semibold tracking-wide uppercase">
              {coachingCopy.status}
            </p>
            <div className="mt-8">
              <CaptureForm
                mode="notify"
                source="coaching"
                tag="coaching-waitlist"
                button="YES, put me on the list"
                tone="dark"
                finePrint="Coming soon. Unsubscribe any time."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold">The path</h2>
          <ol className="mt-6 space-y-4">
            {coachingCopy.path.map((line, index) => (
              <li key={line} className="flex gap-4 text-[1.0625rem] leading-relaxed">
                <span className="font-semibold">{index + 1}</span>
                <span className="font-serif">{line}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="one-on-one" className="scroll-mt-28 bg-[var(--color-band-2)] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {coachingCopy.oneOnOne.heading}
          </h2>
          <p className="font-serif mt-4 text-[1.0625rem] leading-[1.65]">{coachingCopy.oneOnOne.body}</p>
        </div>
      </section>

      <section className="bg-white py-16 pb-28 sm:py-24 md:pb-24">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold">Hear first.</h2>
          <div className="mt-6">
            <CaptureForm
              mode="notify"
              source="coaching-close"
              tag="coaching-waitlist"
              button="YES, put me on the list"
              finePrint="Coming soon. Unsubscribe any time."
            />
          </div>
        </div>
      </section>
      <StickyYes />
    </>
  )
}
