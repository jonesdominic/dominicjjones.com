'use client'

import { useState } from 'react'

type Mode = 'devotional' | 'contact' | 'notify'

export function CaptureForm({
  mode,
  source,
  tag,
  button,
  tone = 'light',
  finePrint = 'Free. Delivered by email. Unsubscribe any time.',
}: {
  mode: Mode
  source: string
  tag: string
  button: string
  tone?: 'light' | 'dark'
  finePrint?: string
}) {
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

    setStatus('sending')
    setNote('')

    const payload =
      mode === 'contact'
        ? {
            firstName: String(data.get('firstName') ?? ''),
            lastName: String(data.get('lastName') ?? ''),
            email: String(data.get('email') ?? ''),
            message: String(data.get('message') ?? ''),
            source,
            tag,
          }
        : {
            firstName: String(data.get('firstName') ?? ''),
            email: String(data.get('email') ?? ''),
            source,
            tag,
          }

    try {
      const response = await fetch(mode === 'contact' ? '/api/contact' : '/api/wait-list', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!response.ok) {
        setStatus('error')
        setNote(
          'Sorry, that didn’t go through. Please write to dominic@dominicjjones.com and it will reach me.',
        )
        return
      }
      setStatus('done')
      form.reset()
    } catch {
      setStatus('error')
      setNote('Something went wrong. Please email me at dominic@dominicjjones.com.')
    }
  }

  if (status === 'done') {
    return (
      <p className={`font-serif max-w-xl text-lg leading-relaxed ${tone === 'dark' ? 'text-white' : ''}`} role="status">
        {mode === 'contact'
          ? 'Thank you. I received your message.'
          : mode === 'devotional'
            ? 'Thank you. You’re on the list for the devotional.'
            : 'Thank you. You’re on the list.'}
      </p>
    )
  }

  const label = tone === 'dark' ? 'block text-sm font-semibold text-white' : 'block text-sm font-semibold'
  const field =
    'mt-2 block w-full min-w-0 rounded-md border border-[#767676] bg-white px-3 py-3 text-base text-[var(--color-ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)]'

  return (
    <form onSubmit={onSubmit} className="max-w-xl space-y-5" noValidate={false}>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className={label}>
          First name
          <input name="firstName" autoComplete="given-name" required className={field} />
        </label>
        {mode === 'contact' ? (
          <label className={label}>
            Last name
            <input name="lastName" autoComplete="family-name" className={field} />
          </label>
        ) : (
          <label className={label}>
            Email
            <input name="email" type="email" autoComplete="email" required className={field} />
          </label>
        )}
      </div>
      {mode === 'contact' ? (
        <>
          <label className={label}>
            Email
            <input name="email" type="email" autoComplete="email" required className={field} />
          </label>
          <label className={label}>
            Message
            <textarea name="message" required rows={5} className={field} />
          </label>
        </>
      ) : null}
      <label className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex min-h-12 items-center justify-center rounded-md bg-[var(--color-cta)] px-6 py-3 text-base font-semibold text-[var(--color-cta-ink)] transition hover:bg-[var(--color-cta-hover)] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)]"
      >
        {status === 'sending' ? 'Sending' : button}
      </button>
      <p className={`text-sm leading-6 ${tone === 'dark' ? 'text-white/75' : 'text-neutral-600'}`}>
        {mode === 'contact' ? 'No phone number on this form.' : finePrint}
      </p>
      {note ? (
        <p className="text-sm leading-6" role="alert">
          {note}
        </p>
      ) : null}
    </form>
  )
}
