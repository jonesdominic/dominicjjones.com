import { NextResponse } from 'next/server'

import { isSpeakingEventType } from '@/lib/copy'
import { siteConfig } from '@/lib/site-config'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function clean(value: unknown, max = 2000): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

const FIELDS = [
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

  const values = Object.fromEntries(FIELDS.map((key) => [key, clean(body[key])])) as Record<
    (typeof FIELDS)[number],
    string
  >
  const email = values.email
  if (!EMAIL_RE.test(email) || !values.name) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 422 })
  }
  if (clean(body.consent) !== 'yes') {
    return NextResponse.json({ ok: false, error: 'consent' }, { status: 422 })
  }
  if (!isSpeakingEventType(values.eventType)) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 422 })
  }

  const timestamp = new Date().toISOString()
  const source = 'speaking-invite'
  await Promise.allSettled([
    appendToSheet({ ...values, source, timestamp }),
    createGhlContact(values),
  ])

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 })
  }

  const to = process.env.WAITLIST_TO || siteConfig.email
  const from = process.env.WAITLIST_FROM || `${siteConfig.brand} <noreply@${siteConfig.domain}>`
  const text = [
    'New speaking invite',
    '',
    ...FIELDS.map((key) => `${key}: ${values[key] || '(not provided)'}`),
    `Time: ${timestamp}`,
  ].join('\n')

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
        subject: `[Speaking] ${values.name} (${values.organization || 'invite'})`,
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

async function createGhlContact(values: Record<string, string>): Promise<void> {
  const apiKey = process.env.GHL_API_KEY
  const locationId = process.env.GHL_LOCATION_ID
  if (!apiKey || !locationId) return

  const [firstName, ...rest] = values.name.split(' ')
  await fetch('https://services.leadconnectorhq.com/contacts/', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Version: '2021-07-28',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      locationId,
      firstName: firstName || undefined,
      lastName: rest.join(' ') || undefined,
      email: values.email,
      phone: values.phone || undefined,
      companyName: values.organization || undefined,
      website: values.eventWebsite || undefined,
      source: 'Website speaking invite',
      tags: ['speaking-invite'],
    }),
  })
}
