import fs from 'node:fs/promises'
import fsSync from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

import {
  STORY_CATEGORIES,
  type Story,
  type StoryCategory,
  type StoryMeta,
} from '@/lib/story-types'

export { STORY_CATEGORIES, type Story, type StoryCategory, type StoryMeta }

const DIR = path.join(process.cwd(), 'src/content/stories')

function isStoryCategory(value: string): value is StoryCategory {
  return (STORY_CATEGORIES as readonly string[]).includes(value)
}

export function getAllStorySlugs(): string[] {
  if (!fsSync.existsSync(DIR)) return []
  return fsSync
    .readdirSync(DIR)
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.replace(/\.md$/, ''))
}

function toDateString(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const year = value.getUTCFullYear()
    const month = String(value.getUTCMonth() + 1).padStart(2, '0')
    const day = String(value.getUTCDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }
  return String(value ?? '')
}

function toMeta(slug: string, data: Record<string, unknown>): StoryMeta {
  const category = String(data.category ?? '')
  if (!isStoryCategory(category)) {
    throw new Error(`Story "${slug}" has an unknown category: ${category}`)
  }

  const coverImage =
    typeof data.coverImage === 'string' && data.coverImage.trim()
      ? data.coverImage.trim()
      : undefined
  const coverImageAlt =
    typeof data.coverImageAlt === 'string' && data.coverImageAlt.trim()
      ? data.coverImageAlt.trim()
      : undefined

  return {
    slug: String(data.slug ?? slug),
    title: String(data.title ?? slug),
    category,
    readTime: String(data.readTime ?? ''),
    date: toDateString(data.date),
    cardSummary: String(data.cardSummary ?? ''),
    ...(coverImage ? { coverImage } : {}),
    ...(coverImageAlt ? { coverImageAlt } : {}),
  }
}

export async function getStoryBySlug(slug: string): Promise<Story | null> {
  const file = path.join(DIR, `${slug}.md`)
  if (!fsSync.existsSync(file)) return null
  const raw = await fs.readFile(file, 'utf8')
  const { data, content } = matter(raw)
  return { ...toMeta(slug, data), body: content.trim() }
}

export async function getAllStories(): Promise<StoryMeta[]> {
  const slugs = getAllStorySlugs()
  const metas = await Promise.all(
    slugs.map(async (slug) => {
      const raw = await fs.readFile(path.join(DIR, `${slug}.md`), 'utf8')
      return toMeta(slug, matter(raw).data)
    }),
  )
  return metas.sort((a, z) => (z.date > a.date ? 1 : z.date < a.date ? -1 : 0))
}

export function formatStoryDate(date: string) {
  if (!date) return ''
  const parsed = new Date(`${date}T00:00:00`)
  return Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
}
