import type { Metadata } from 'next'

import { CaptureForm } from '@/components/CaptureForm'
import { PageShell } from '@/components/PageShell'
import { contactPage } from '@/lib/pages'
import { siteConfig } from '@/lib/site-config'
import { pageMetadata } from '@/lib/schema'

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description: 'Invite Dominic J. Jones to speak, ask about coaching, request an interview or say hello.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <PageShell eyebrow="Contact" title={contactPage.title} lede={contactPage.lede}>
      <CaptureForm mode="contact" source="contact" tag="contact" button="YES, send it" />
      <p className="mt-8 text-sm leading-6 text-neutral-600">
        Or email{' '}
        <a className="font-semibold text-[var(--color-ink)] underline decoration-[var(--color-orange)] underline-offset-4" href={`mailto:${siteConfig.email}`}>
          {siteConfig.email}
        </a>
        . Oahu, Hawaii. No phone number is published here.
      </p>
    </PageShell>
  )
}
