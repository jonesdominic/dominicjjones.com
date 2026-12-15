import { notFound } from 'next/navigation'

import { siteFlags } from '@/lib/site-config'

export default function PodcastPage() {
  if (!siteFlags.podcast) notFound()
  return null
}
