import type { MetadataRoute } from 'next'
import { schemaConfig } from '@/lib/schema-config'

const TOP_LEVEL = [
  '/book',
  '/speaking',
  '/coaching',
  '/coaching/walk-your-yes',
  '/coaching/say-your-yes',
  '/about',
  '/podcast',
  '/media',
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
  ]
}
