'use client'

import { useState } from 'react'
import Link from 'next/link'

import { Still } from '@/components/Still'
import { speakingCopy, speakingTalkOptions } from '@/lib/copy'
import { composeContactName, submitSpeakingInvite } from '@/lib/speaking-invite'
import { primaryButtonClass, speakingFieldClass, speakingSelectClass, textLinkClass } from '@/lib/ui'

export function SpeakingBanner() {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 gutter-x py-14 sm:py-20 lg:grid-cols-2 lg:py-24">
        <Still
          name="dominic-speaking-stage"
          alt="Dominic J. Jones, retired Navy Captain, author and speaker, smiling on stage with a microphone"
          priority
          className="aspect-[16/9] w-full rounded-xl object-cover"
        />
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-white/70">Speaking</p>
          <h1 className="font-display mt-4 text-[2rem] leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">
            {speakingCopy.title}
          </h1>
          <p className="font-serif mt-5 text-[1.0625rem] leading-[1.65] text-white/85">{speakingCopy.roomsLine}</p>
          <a href="#invite" className="mt-8 inline-flex min-h-12 items-center font-semibold text-white underline underline-offset-4">
            Request a date
          </a>
        </div>
      </div>
    </section>
  )
}

export function SpeakingBody() {
  const [talk, setTalk] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [note, setNote] = useState('')

  function chooseTalk(title: string) {
    setTalk(title)
    document.getElementById('invite')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    if (String(data.get('company') ?? '')) {
      setStatus('done')
      return
    }
    const firstName = String(data.get('firstName') ?? '')
    const lastName = String(data.get('lastName') ?? '')
    setStatus('sending')
    setNote('')
    const payload: Record<string, string> = {
      formType: 'invite',
      company: String(data.get('company') ?? ''),
      firstName,
      lastName,
      name: composeContactName(firstName, lastName),
      organization: String(data.get('organization') ?? ''),
      email: String(data.get('email') ?? ''),
      phone: String(data.get('phone') ?? ''),
      eventType: String(data.get('eventType') ?? ''),
      talk,
      setting: String(data.get('setting') ?? ''),
      city: String(data.get('city') ?? ''),
      dateRange: String(data.get('dateRange') ?? ''),
      anythingElse: String(data.get('anythingElse') ?? ''),
      consent: data.get('consent') ? 'yes' : '',
    }
    const result = await submitSpeakingInvite(payload)
    if (!result.ok) {
      setStatus('error')
      setNote(result.message)
      return
    }
    setStatus('done')
  }

  return (
    <>
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {speakingCopy.who.heading}
          </h2>
          {speakingCopy.who.paragraphs.map((paragraph) => (
            <p key={paragraph} className="font-serif mt-5 text-[1.0625rem] leading-[1.65] sm:text-[1.1875rem]">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="bg-[var(--color-band-2)] py-16 sm:py-24" aria-labelledby="messages-heading">
        <div className="mx-auto max-w-7xl gutter-x">
          <h2 id="messages-heading" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Messages I love to give
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {speakingCopy.talks.map((item) => (
              <li key={item.title} className="flex flex-col rounded-xl bg-white p-5 ring-1 ring-black/10 sm:p-6">
                <h3 className="font-display text-xl font-semibold tracking-tight">{item.title}</h3>
                <p className="font-serif mt-3 text-[1.0625rem] leading-relaxed">{item.description}</p>
                <p className="mt-3 text-sm leading-6 text-neutral-700">{item.format}</p>
                {item.idealFor ? <p className="mt-2 text-sm leading-6">Ideal for {item.idealFor}</p> : null}
                <button
                  type="button"
                  onClick={() => chooseTalk(item.title)}
                  className="mt-4 inline-flex min-h-12 items-center text-left text-sm font-semibold underline underline-offset-4"
                >
                  Invite Dominic to give this talk
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl gutter-x">
          <h2 className="font-display text-3xl font-semibold">Rooms I love</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {speakingCopy.rooms.map((room) => (
              <li key={room} className="rounded-md bg-[var(--color-band-2)] px-3 py-2 text-sm font-semibold">
                {room}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="invite" className="scroll-mt-28 bg-black py-16 text-white sm:py-24">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Tell me about your event.</h2>
          <p className="font-serif mt-4 text-[1.0625rem] leading-relaxed text-white/85">
            Share the date, the audience and what you have in mind, and I'll be in touch.
          </p>
          {status === 'done' ? (
            <p className="font-serif mt-8 text-xl" role="status">
              Got it. Thank you. I'll be in touch soon.
            </p>
          ) : (
            <form onSubmit={onSubmit} className="mt-8 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  Contact first name
                  <input name="firstName" autoComplete="given-name" required className={speakingFieldClass} />
                </label>
                <label className="block text-sm font-semibold">
                  Contact last name
                  <input name="lastName" autoComplete="family-name" required className={speakingFieldClass} />
                </label>
              </div>
              <label className="block text-sm font-semibold">
                Organization
                <input name="organization" autoComplete="organization" required className={speakingFieldClass} />
              </label>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  Email
                  <input name="email" type="email" autoComplete="email" required className={speakingFieldClass} />
                </label>
                <label className="block text-sm font-semibold">
                  Phone
                  <input name="phone" type="tel" autoComplete="tel" required className={speakingFieldClass} />
                </label>
              </div>
              <label className="block text-sm font-semibold">
                Event type
                <select name="eventType" required className={speakingSelectClass} defaultValue="">
                  <option value="" disabled>
                    Choose one
                  </option>
                  {speakingCopy.eventTypes.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-semibold">
                Talk
                <select
                  name="talk"
                  className={speakingSelectClass}
                  value={talk}
                  onChange={(event) => setTalk(event.target.value)}
                >
                  <option value="">No talk selected yet</option>
                  {speakingTalkOptions.map((title) => (
                    <option key={title}>{title}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-semibold">
                In person, virtual or hybrid
                <select name="setting" className={speakingSelectClass} defaultValue="">
                  <option value="">Not sure yet</option>
                  <option>In person</option>
                  <option>Virtual</option>
                  <option>Hybrid</option>
                </select>
              </label>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  City, state or country
                  <input name="city" required className={speakingFieldClass} />
                </label>
                <label className="block text-sm font-semibold">
                  Date or range
                  <input name="dateRange" required className={speakingFieldClass} />
                </label>
              </div>
              <label className="block text-sm font-semibold">
                Tell me about your event
                <textarea name="anythingElse" rows={4} className={speakingFieldClass} />
              </label>
              <label className="flex min-h-12 items-start gap-3 text-sm leading-6">
                <input type="checkbox" name="consent" required className="mt-1 size-5 shrink-0" />
                You can email me about this event.
              </label>
              <label className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                Company
                <input name="company" tabIndex={-1} autoComplete="off" />
              </label>
              <button type="submit" disabled={status === 'sending'} className={primaryButtonClass}>
                {status === 'sending' ? 'Sending' : 'YES, check my availability'}
              </button>
              {note ? (
                <p className="text-sm leading-6" role="alert">
                  {note}
                </p>
              ) : null}
            </form>
          )}
          <p className="font-serif mt-8 text-[1.0625rem] leading-relaxed text-white/85">
            If you already have the venue, attendance and the rest of the details, you can send the{' '}
            <Link href="/speaking/event-details" className={`${textLinkClass} text-white`}>
              full event details
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold">A question hosts ask</h2>
          <dl className="mt-6">
            {speakingCopy.faq
              .filter((item) => item.visible)
              .map((item) => (
                <div key={item.question}>
                  <dt className="font-semibold">{item.question}</dt>
                  <dd className="font-serif mt-2 text-[1.0625rem] leading-relaxed">{item.answer}</dd>
                </div>
              ))}
          </dl>
        </div>
      </section>
    </>
  )
}
