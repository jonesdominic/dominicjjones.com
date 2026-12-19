import type { Metadata } from 'next'
import Link from 'next/link'

import { EventDetailsForm } from '@/components/EventDetailsForm'
import { pageMetadata } from '@/lib/schema'
import { textLinkClass } from '@/lib/ui'

export const metadata: Metadata = pageMetadata({
  title: 'Full event details',
  description:
    'Send Dominic J. Jones the full details for a speaking invitation, including the date, venue, audience and what the event can provide.',
  path: '/speaking/event-details',
})

export default function EventDetailsPage() {
  return (
    <>
      <section className="bg-black text-white">
        <div className="mx-auto max-w-7xl gutter-x py-14 sm:py-20 lg:py-24">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-white/70">Speaking</p>
          <h1 className="font-display mt-4 max-w-3xl text-[2rem] leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">
            Full event details
          </h1>
          <p className="font-serif mt-5 max-w-2xl text-[1.0625rem] leading-[1.65] text-white/85">
            Share the contact, the room and what the event can provide. I'll be in touch.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl gutter-x">
          <p className="font-serif text-[1.0625rem] leading-relaxed">
            A shorter first note lives on the{' '}
            <Link href="/speaking#invite" className={textLinkClass}>
              speaking page
            </Link>
            . Use this form when you already have the fuller picture.
          </p>
          <EventDetailsForm />
        </div>
      </section>
    </>
  )
}
