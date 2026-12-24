'use client'

import { useState } from 'react'

import { speakingCopy, speakingTalkOptions } from '@/lib/copy'
import { composeContactName, submitSpeakingInvite } from '@/lib/speaking-invite'
import { primaryButtonClass, speakingFieldClass } from '@/lib/ui'

export function EventDetailsForm() {
  const [talk, setTalk] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [note, setNote] = useState('')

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
    const provides = data.getAll('provides').map(String).join(', ')
    setStatus('sending')
    setNote('')
    const payload: Record<string, string> = {
      formType: 'event-details',
      company: String(data.get('company') ?? ''),
      firstName,
      lastName,
      name: composeContactName(firstName, lastName),
      role: String(data.get('role') ?? ''),
      organization: String(data.get('organization') ?? ''),
      email: String(data.get('email') ?? ''),
      phone: String(data.get('phone') ?? ''),
      eventName: String(data.get('eventName') ?? ''),
      eventWebsite: String(data.get('eventWebsite') ?? ''),
      eventType: String(data.get('eventType') ?? ''),
      talk,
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

  if (status === 'done') {
    return (
      <p className="font-serif mt-8 text-xl" role="status">
        Got it. Thank you. I'll be in touch soon.
      </p>
    )
  }

  return (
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
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Role
          <input name="role" autoComplete="organization-title" className={speakingFieldClass} />
        </label>
        <label className="block text-sm font-semibold">
          Organization
          <input name="organization" autoComplete="organization" required className={speakingFieldClass} />
        </label>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Email
          <input name="email" type="email" autoComplete="email" required className={speakingFieldClass} />
        </label>
        <label className="block text-sm font-semibold">
          Phone
          <input name="phone" type="tel" autoComplete="tel" className={speakingFieldClass} />
        </label>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Event name
          <input name="eventName" className={speakingFieldClass} />
        </label>
        <label className="block text-sm font-semibold">
          Event website
          <input name="eventWebsite" type="url" className={speakingFieldClass} />
        </label>
      </div>
      <label className="block text-sm font-semibold">
        Event type
        <select name="eventType" required className={speakingFieldClass} defaultValue="">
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
          className={speakingFieldClass}
          value={talk}
          onChange={(event) => setTalk(event.target.value)}
        >
          <option value="">No talk selected yet</option>
          {speakingTalkOptions.map((title) => (
            <option key={title}>{title}</option>
          ))}
        </select>
      </label>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Date or range
          <input name="dateRange" className={speakingFieldClass} />
        </label>
        <label className="block text-sm font-semibold">
          Firm or flexible
          <select name="dateFlexibility" className={speakingFieldClass} defaultValue="">
            <option value="">Not sure yet</option>
            <option>Firm</option>
            <option>Flexible</option>
          </select>
        </label>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          City, state or country
          <input name="city" className={speakingFieldClass} />
        </label>
        <label className="block text-sm font-semibold">
          Venue
          <input name="venue" className={speakingFieldClass} />
        </label>
      </div>
      <label className="block text-sm font-semibold">
        In person, virtual or hybrid
        <select name="setting" className={speakingFieldClass} defaultValue="">
          <option value="">Not sure yet</option>
          <option>In person</option>
          <option>Virtual</option>
          <option>Hybrid</option>
        </select>
      </label>
      <label className="block text-sm font-semibold">
        Attendance
        <input name="attendance" className={speakingFieldClass} />
      </label>
      <label className="block text-sm font-semibold">
        Audience
        <input name="audience" placeholder="Age, men, women, mixed, leaders" className={speakingFieldClass} />
      </label>
      <label className="block text-sm font-semibold">
        Theme and number of sessions
        <input name="theme" className={speakingFieldClass} />
      </label>
      <input type="hidden" name="sessions" value="" />
      <label className="block text-sm font-semibold">
        Session length
        <input name="sessionLength" className={speakingFieldClass} />
      </label>
      <fieldset>
        <legend className="text-sm font-semibold">What the event can provide</legend>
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
          <input name="decisionDate" className={speakingFieldClass} />
        </label>
        <label className="block text-sm font-semibold">
          Group book orders
          <select name="groupBooks" className={speakingFieldClass} defaultValue="">
            <option value="">Not sure yet</option>
            <option>Interested</option>
            <option>Not this time</option>
          </select>
        </label>
      </div>
      <label className="block text-sm font-semibold">
        How you heard
        <input name="heard" className={speakingFieldClass} />
      </label>
      <label className="block text-sm font-semibold">
        Anything else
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
        {status === 'sending' ? 'Sending' : 'YES, send the full event details'}
      </button>
      {note ? (
        <p className="text-sm leading-6" role="alert">
          {note}
        </p>
      ) : null}
    </form>
  )
}
