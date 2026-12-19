export const STORY_CATEGORIES = [
  'The Yes',
  'Discernment',
  'Seasons & Calling',
  'Stories from the Field',
] as const

export type StoryCategory = (typeof STORY_CATEGORIES)[number]

export type StoryMeta = {
  slug: string
  title: string
  category: StoryCategory
  readTime: string
  date: string
  cardSummary: string
  coverImage?: string
  coverImageAlt?: string
}

export type Story = StoryMeta & { body: string }
