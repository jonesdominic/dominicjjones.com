import type { Metadata } from 'next'

import {
  BOOK_ID,
  PERSON_ID,
  WEBSITE_ID,
  schemaConfig,
  type ServiceId,
} from '@/lib/schema-config'
import { siteFlags } from '@/lib/site-config'

/**
 * JSON-LD and page metadata for Dominic J. Jones.
 * Facts live in schema-config.ts. This file only shapes them.
 */

type Json = Record<string, unknown>

export const personRef = { '@type': 'Person', '@id': PERSON_ID } as const

const IDENTITY_LEAK = /michele|okimura|micheleokimura/i

/** Drop any metadata string that still names the previous site owner. */
export function metadataTitle(title: string): string {
  if (!IDENTITY_LEAK.test(title)) return title
  const cleaned = title
    .replace(/michele\s+okimura/gi, '')
    .replace(/\bmichele\b/gi, '')
    .replace(/okimura/gi, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[\s·,.\-]+|[\s·,.\-]+$/g, '')
    .trim()
  return cleaned || schemaConfig.name
}

export function metadataDescription(description: string): string {
  return IDENTITY_LEAK.test(description) ? schemaConfig.description : description
}

function abs(path: string): string {
  if (path === '/' || path === '') return schemaConfig.url
  return `${schemaConfig.url}${path.startsWith('/') ? path : `/${path}`}`
}

function titleFromPath(path: string): string {
  const segments = path.split('/').filter(Boolean)
  for (const segment of segments) {
    const label = humanize(segment)
    if (!IDENTITY_LEAK.test(label)) return label
  }
  return schemaConfig.name
}

function humanize(segment: string): string {
  return decodeURIComponent(segment)
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

export function personSchema(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: schemaConfig.name,
    alternateName: [...schemaConfig.alternateName],
    givenName: schemaConfig.givenName,
    familyName: schemaConfig.familyName,
    url: schemaConfig.url,
    jobTitle: [...schemaConfig.jobTitle],
    description: schemaConfig.description,
    mainEntityOfPage: abs('/about'),
    sameAs: [...schemaConfig.sameAs],
  }
}

export function webSiteSchema(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: schemaConfig.url,
    name: schemaConfig.name,
    description: schemaConfig.description,
    inLanguage: 'en-US',
    author: personRef,
    publisher: personRef,
  }
}

export function heartBookSchema(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Book',
    '@id': BOOK_ID,
    name: schemaConfig.book.name,
    author: personRef,
    publisher: {
      '@type': 'Organization',
      name: schemaConfig.book.publisherName,
      url: schemaConfig.book.publisherUrl,
    },
    inLanguage: 'en',
    url: schemaConfig.url,
  }
}

export function serviceSchema(id: ServiceId): Json | null {
  const service = schemaConfig.services.find((entry) => entry.id === id)
  if (!service?.placeholder) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${abs(service.path)}#service`,
    name: service.name,
    description: service.description,
    disambiguatingDescription: 'Placeholder. Not a published offer.',
    provider: personRef,
    url: abs(service.path),
  }
}

function safeName(value: string, fallback: string): string {
  return IDENTITY_LEAK.test(value) ? fallback : value
}

export function routeSchemas(path: string): Json[] {
  const normalized = path.startsWith('/') ? path : `/${path}`
  const hidden =
    (!siteFlags.podcast && (normalized === '/podcast' || normalized.startsWith('/podcast/'))) ||
    (!siteFlags.programPages &&
      (normalized === '/coaching/say-your-yes' || normalized === '/coaching/walk-your-yes'))
  if (hidden) return []
  const url = abs(normalized)
  const segments = normalized.split('/').filter(Boolean)
  const isProfile = normalized === '/about'
  const rawName =
    normalized === '/'
      ? schemaConfig.name
      : isProfile
        ? `About ${schemaConfig.name}`
        : humanize(segments[segments.length - 1] ?? schemaConfig.name)
  const pageName = safeName(
    rawName,
    segments.length > 1 ? safeName(humanize(segments[0]), schemaConfig.name) : schemaConfig.name,
  )

  const page: Json = {
    '@context': 'https://schema.org',
    '@type': isProfile ? 'ProfilePage' : 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: pageName,
    description: schemaConfig.description,
    isPartOf: { '@id': WEBSITE_ID },
    inLanguage: 'en-US',
  }

  if (isProfile || normalized === '/') {
    page.about = personRef
    page.mainEntity = personRef
  }

  const blocks = [page]
  if (segments.length === 0) return blocks

  const items: Json[] = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: schemaConfig.url,
    },
  ]
  let acc = ''
  segments.forEach((segment, index) => {
    acc += `/${segment}`
    items.push({
      '@type': 'ListItem',
      position: index + 2,
      name: safeName(index === segments.length - 1 ? pageName : humanize(segment), pageName),
      item: abs(acc),
    })
  })

  blocks.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: items,
  })
  return blocks
}

export function articleSchema({
  title,
  description,
  slug,
  date,
  image,
  tags,
  path,
}: {
  title: string
  description: string
  slug: string
  date: string
  image?: string
  tags?: string[]
  path?: string
}): Json | null {
  if (IDENTITY_LEAK.test(`${title} ${description} ${slug} ${(tags ?? []).join(' ')}`)) {
    return null
  }
  const url = abs(path ?? `/resources/${slug}`)
  const data: Json = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: metadataTitle(title),
    description: metadataDescription(description),
    datePublished: date,
    dateModified: date,
    author: personRef,
    publisher: personRef,
    isPartOf: { '@id': WEBSITE_ID },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    inLanguage: 'en-US',
    image: `${schemaConfig.url}${image ?? schemaConfig.ogImage}`,
  }
  if (tags?.length && !tags.some((tag) => IDENTITY_LEAK.test(tag))) {
    data.keywords = tags.join(', ')
  }
  return data
}

export function pageMetadata({
  title,
  description,
  path,
  image,
  type = 'website',
  publishedTime,
  ogDescription,
}: {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article' | 'profile'
  publishedTime?: string
  ogDescription?: string
}): Metadata {
  const safeTitle = IDENTITY_LEAK.test(title) ? titleFromPath(path) : title
  const safeDescription = metadataDescription(description)
  const social = metadataDescription(ogDescription ?? description)
  const url = abs(path)
  const ogImage = `${schemaConfig.url}${image ?? schemaConfig.ogImage}`
  const fullTitle = `${safeTitle} · ${schemaConfig.name}`

  const ogImageEntry: { url: string; alt: string; width?: number; height?: number } =
    image === undefined
      ? { url: ogImage, alt: schemaConfig.name, width: 1200, height: 630 }
      : { url: ogImage, alt: safeTitle }

  const ogBase = {
    title: fullTitle,
    description: social,
    url,
    siteName: schemaConfig.name,
    locale: 'en_US',
    images: [ogImageEntry],
  }

  const openGraph: Metadata['openGraph'] =
    type === 'article'
      ? {
          ...ogBase,
          type: 'article',
          authors: [schemaConfig.name],
          ...(publishedTime ? { publishedTime } : {}),
        }
      : type === 'profile'
        ? {
            ...ogBase,
            type: 'profile',
            firstName: schemaConfig.givenName,
            lastName: schemaConfig.familyName,
          }
        : { ...ogBase, type: 'website' }

  return {
    title: safeTitle,
    description: safeDescription,
    alternates: { canonical: path },
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: social,
      images: [ogImage],
    },
  }
}
