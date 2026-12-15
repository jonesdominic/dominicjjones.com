import { notFound } from 'next/navigation'

import { siteFlags } from '@/lib/site-config'

export default function SayYourYesPage() {
  if (!siteFlags.programPages) notFound()
  return null
}
