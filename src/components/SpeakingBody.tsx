'use client'

import { useState } from 'react'

import { Still } from '@/components/Still'
import { speakingCopy } from '@/lib/copy'
import { siteConfig } from '@/lib/site-config'
import { primaryButtonClass } from '@/lib/ui'

const field =
  'mt-2 block w-full min-w-0 rounded-md border border-[#767676] bg-white px-3 py-3 text-base text-[var(--color-ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'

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
    const provides = data.getAll('provides').map(String).join(', ')
    setStatus('sending')
    setNote('')
    const payload: Record<string, string> = {
      company: String(data.get('company') ?? ''),
      name: String(data.get('name') ?? ''),
      role: String(data.get('role') ?? ''),
      organization: String(data.get('organization') ?? ''),
      email: String(data.get('email') ?? ''),
      phone: String(data.get('phone') ?? ''),
      eventType: String(data.get('eventType') ?? ''),
      eventName: String(data.get('eventName') ?? ''),
      eventWebsite: String(data.get('eventWebsite') ?? ''),
      dateRange: String(data.get('dateRange') ?? ''),
      dateFlexibility: String(data.get('dateFlexibility') ?? ''),
      city: String(data.get('city') ?? ''),
      venue: String(data.get('venue') ?? ''),
      setting: String(data.get('setting') ?? ''),
      attendance: String(data.get('attendance') ?? ''),
      audience: String(data.get('audience') ?? ''),
      theme: String(data.get('theme') ?? ''),
      sessions: String(data.get('sessions') ?? ''),
      sessionLength: String(data.get('sessionLength') ?? ''),
      provides,
      decisionDate: String(data.get('decisionDate') ?? ''),
      groupBooks: String(data.get('groupBooks') ?? ''),
      heard: String(data.get('heard') ?? ''),
      anythingElse: String(data.get('anythingElse') ?? ''),
      talk,
      consent: data.get('consent') ? 'yes' : '',
    }
    try {
      const response = await fetch('/api/speaking-invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!response.ok) {
        setStatus('error')
        setNote(`This preview cannot send email yet. Write to ${siteConfig.email} and it will reach me.`)
        return
      }
      setStatus('done')
    } catch {
      setStatus('error')
      setNote(`Something went wrong. You can email me at ${siteConfig.email}.`)
    }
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

      <section className="bg-[var(--color-band-2)] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl gutter-x">
          <h2 className="font-display text-3xl font-semibold">How it works</h2>
          <ol className="mt-6 space-y-4">
            {speakingCopy.steps.map((step, index) => (
              <li key={step} className="flex gap-4">
                <span className="font-display text-2xl font-semibold">{index + 1}</span>
                <p className="font-serif pt-1 text-[1.0625rem] leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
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
              <label className="block text-sm font-semibold">
                Name
                <input name="name" autoComplete="name" required className={field} />
              </label>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  Role
                  <input name="role" autoComplete="organization-title" className={field} />
                </label>
                <label className="block text-sm font-semibold">
                  Organization
                  <input name="organization" autoComplete="organization" required className={field} />
                </label>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  Email
                  <input name="email" type="email" autoComplete="email" required className={field} />
                </label>
                <label className="block text-sm font-semibold">
                  Phone, optional
                  <input name="phone" type="tel" autoComplete="tel" className={field} />
                </label>
              </div>
              <label className="block text-sm font-semibold">
                Event type
                <select name="eventType" required className={field} defaultValue="">
                  <option value="" disabled>
                    Choose one
                  </option>
                  {[
                    'Sunday service',
                    'Conference',
                    "Men's retreat",
                    "Women's retreat",
                    'Ministry event',
                    'Corporate',
                    'Other',
                  ].map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-semibold">
                Talk
                <select
                  name="talk"
                  className={field}
                  value={talk}
                  onChange={(event) => setTalk(event.target.value)}
                >
                  <option value="">No talk selected yet</option>
                  {speakingCopy.talks.map((item) => (
                    <option key={item.title}>{item.title}</option>
                  ))}
                </select>
              </label>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  Event name, optional
                  <input name="eventName" className={field} />
                </label>
                <label className="block text-sm font-semibold">
                  Event website, optional
                  <input name="eventWebsite" type="url" className={field} />
                </label>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  Date or range
                  <input name="dateRange" className={field} />
                </label>
                <label className="block text-sm font-semibold">
                  Firm or flexible
                  <select name="dateFlexibility" className={field} defaultValue="">
                    <option value="">Not sure yet</option>
                    <option>Firm</option>
                    <option>Flexible</option>
                  </select>
                </label>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  City, state or country
                  <input name="city" className={field} />
                </label>
                <label className="block text-sm font-semibold">
                  Venue
                  <input name="venue" className={field} />
                </label>
              </div>
              <label className="block text-sm font-semibold">
                In person, virtual or hybrid
                <select name="setting" className={field} defaultValue="">
                  <option value="">Not sure yet</option>
                  <option>In person</option>
                  <option>Virtual</option>
                  <option>Hybrid</option>
                </select>
              </label>
              <label className="block text-sm font-semibold">
                Attendance
                <input name="attendance" className={field} />
              </label>
              <label className="block text-sm font-semibold">
                Audience
                <input name="audience" placeholder="Age, men, women, mixed, leaders" className={field} />
              </label>
              <label className="block text-sm font-semibold">
                Theme and number of sessions
                <input name="theme" className={field} />
              </label>
              <input type="hidden" name="sessions" value="" />
              <label className="block text-sm font-semibold">
                Session length
                <input name="sessionLength" className={field} />
              </label>
              <fieldset>
                <legend className="text-sm font-semibold">The event can provide</legend>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {['Honorarium', 'Travel', 'Lodging', 'Book table', "Let's talk"].map((item) => (
                    <label key={item} className="flex min-h-12 items-center gap-3 text-sm">
                      <input type="checkbox" name="provides" value={item} className="size-5" />
                      {item}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  Decision date
                  <input name="decisionDate" className={field} />
                </label>
                <label className="block text-sm font-semibold">
                  Group book orders
                  <select name="groupBooks" className={field} defaultValue="">
                    <option value="">Not sure yet</option>
                    <option>Interested</option>
                    <option>Not this time</option>
                  </select>
                </label>
              </div>
              <label className="block text-sm font-semibold">
                How you heard
                <input name="heard" className={field} />
              </label>
              <label className="block text-sm font-semibold">
                Anything else
                <textarea name="anythingElse" rows={4} className={field} />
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
