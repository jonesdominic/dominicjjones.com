import type { MetadataRoute } from 'next'
import { schemaConfig } from '@/lib/schema-config'
import { getAllStorySlugs } from '@/lib/stories'

const TOP_LEVEL = [
  '/book',
  '/speaking',
  '/speaking/event-details',
  '/coaching',
  '/stories',
  '/about',
  '/media',
  '/press',
  '/devotional',
  '/resources',
  '/contact',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return [
    { url: schemaConfig.url, lastModified, changeFrequency: 'weekly', priority: 1 },
    ...TOP_LEVEL.map((route) => ({
      url: `${schemaConfig.url}${route}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...getAllStorySlugs().map((slug) => ({
      url: `${schemaConfig.url}/stories/${slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
