import { NextResponse } from 'next/server'

import { isSpeakingEventType, isSpeakingTalkTitle } from '@/lib/copy'
import { composeContactName } from '@/lib/speaking-invite'
import { siteConfig } from '@/lib/site-config'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function clean(value: unknown, max = 2000): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

const FIELDS = [
  'formType',
  'firstName',
  'lastName',
  'name',
  'role',
  'organization',
  'email',
  'phone',
  'eventType',
  'eventName',
  'eventWebsite',
  'dateRange',
  'dateFlexibility',
  'city',
  'venue',
  'setting',
  'attendance',
  'audience',
  'theme',
  'sessions',
  'sessionLength',
  'provides',
  'decisionDate',
  'groupBooks',
  'heard',
  'anythingElse',
  'talk',
] as const

type Field = (typeof FIELDS)[number]

function formKind(value: string): 'invite' | 'event-details' {
  return value === 'event-details' ? 'event-details' : 'invite'
}

export async function POST(req: Request): Promise<NextResponse> {
  let body: Record<string, unknown>
  try {
    body = (await req.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ ok: false, error: 'bad_request' }, { status: 400 })
  }

  if (clean(body.company)) {
    return NextResponse.json({ ok: true })
  }

  const values = Object.fromEntries(FIELDS.map((key) => [key, clean(body[key])])) as Record<Field, string>
  const firstName = values.firstName
  const lastName = values.lastName
  const name = composeContactName(firstName, lastName, values.name)
  values.name = name
  if (!values.firstName && name) {
    const [first, ...rest] = name.split(' ')
    values.firstName = first ?? ''
    values.lastName = rest.join(' ')
  }

  const email = values.email
  const kind = formKind(values.formType)
  values.formType = kind

  if (!EMAIL_RE.test(email) || !name || !values.organization) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 422 })
  }
  if (kind === 'invite' && (!values.firstName || !values.lastName || !values.phone || !values.city || !values.dateRange)) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 422 })
  }
  if (kind === 'event-details' && (!values.firstName || !values.lastName)) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 422 })
  }
  if (clean(body.consent) !== 'yes') {
    return NextResponse.json({ ok: false, error: 'consent' }, { status: 422 })
  }
  if (!isSpeakingEventType(values.eventType)) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 422 })
  }
  if (values.talk && !isSpeakingTalkTitle(values.talk)) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 422 })
  }

  const timestamp = new Date().toISOString()
  const source = kind === 'event-details' ? 'speaking-event-details' : 'speaking-invite'
  await Promise.allSettled([
    appendToSheet({ ...values, source, timestamp }),
    createGhlContact(values, kind),
  ])

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 })
  }

  const to = process.env.WAITLIST_TO || siteConfig.email
  const from = process.env.WAITLIST_FROM || `${siteConfig.brand} <noreply@${siteConfig.domain}>`
  const heading = kind === 'event-details' ? 'New full event details' : 'New speaking invite'
  const text = [
    heading,
    '',
    ...FIELDS.map((key) => `${key}: ${values[key] || '(not provided)'}`),
    `Time: ${timestamp}`,
  ].join('\n')
  const subjectPrefix = kind === 'event-details' ? '[Full event details]' : '[Speaking]'

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `${subjectPrefix} ${values.name} (${values.organization || 'invite'})`,
        text,
      }),
    })
    if (!res.ok) {
      return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 })
    }
  } catch {
    return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}

async function appendToSheet(record: Record<string, string>): Promise<void> {
  const url = process.env.WAITLIST_SHEET_WEBHOOK_URL
  if (!url) return
  await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record),
  })
}

async function createGhlContact(
  values: Record<string, string>,
  kind: 'invite' | 'event-details',
): Promise<void> {
  const apiKey = process.env.GHL_API_KEY
  const locationId = process.env.GHL_LOCATION_ID
  if (!apiKey || !locationId) return

  await fetch('https://services.leadconnectorhq.com/contacts/', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Version: '2021-07-28',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      locationId,
      firstName: values.firstName || undefined,
      lastName: values.lastName || undefined,
      email: values.email,
      phone: values.phone || undefined,
      companyName: values.organization || undefined,
      website: values.eventWebsite || undefined,
      source: kind === 'event-details' ? 'Website full event details' : 'Website speaking invite',
      tags: [kind === 'event-details' ? 'speaking-event-details' : 'speaking-invite'],
    }),
  })
}
