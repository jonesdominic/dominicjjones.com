'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'

import { STORY_CATEGORIES, type StoryMeta } from '@/lib/story-types'

const FILTERS = ['All', ...STORY_CATEGORIES] as const
type Filter = (typeof FILTERS)[number]

function StoryCard({ story }: { story: StoryMeta }) {
  return (
    <Link
      href={`/stories/${story.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl bg-[var(--color-band-2)] transition hover:bg-[#ecece8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)]"
    >
      {story.coverImage ? (
        <img
          src={story.coverImage}
          alt={story.coverImageAlt ?? story.title}
          width={2000}
          height={1500}
          className="aspect-[4/3] w-full object-cover object-center"
        />
      ) : (
        <div className="px-6 pt-6">
          <span
            aria-hidden="true"
            className="block h-1 w-12 rounded-full bg-[var(--color-cta)]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col px-6 pt-5 pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex rounded-md bg-white px-2 py-1 text-xs font-semibold tracking-wide uppercase text-neutral-700">
            {story.category}
          </span>
          {story.readTime ? (
            <span className="text-xs font-semibold tracking-wide uppercase text-neutral-600">
              {story.readTime}
            </span>
          ) : null}
        </div>
        <h2 className="font-display mt-3 text-2xl leading-snug font-semibold tracking-tight text-balance">
          {story.title}
        </h2>
        <p className="font-serif mt-3 text-[1.0625rem] leading-[1.65] text-neutral-800">
          {story.cardSummary}
        </p>
        <span className="mt-5 text-sm font-semibold underline decoration-[var(--color-cta)] underline-offset-4">
          Read the story
        </span>
      </div>
    </Link>
  )
}

export function StoriesIndex({ stories }: { stories: StoryMeta[] }) {
  const [filter, setFilter] = useState<Filter>('All')

  const visible = useMemo(() => {
    if (filter === 'All') return stories
    return stories.filter((story) => story.category === filter)
  }, [filter, stories])

  return (
    <div>
      <div
        role="group"
        aria-label="Story categories"
        className="flex flex-wrap gap-2"
      >
        {FILTERS.map((item) => {
          const selected = filter === item
          return (
            <button
              key={item}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(item)}
              className={
                selected
                  ? 'inline-flex min-h-11 items-center rounded-md bg-[var(--color-ink)] px-4 py-2 text-sm font-semibold text-white'
                  : 'inline-flex min-h-11 items-center rounded-md bg-[var(--color-band-2)] px-4 py-2 text-sm font-semibold text-neutral-800 transition hover:bg-[#ecece8]'
              }
            >
              {item}
            </button>
          )
        })}
      </div>

      {visible.length === 0 ? (
        <p className="font-serif mt-10 max-w-2xl text-[1.0625rem] leading-[1.65] text-neutral-700">
          More stories in this category coming soon
        </p>
      ) : visible.length === 1 ? (
        <div className="mt-10 max-w-2xl">
          <StoryCard story={visible[0]} />
        </div>
      ) : (
        <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((story) => (
            <li key={story.slug} className="min-w-0">
              <StoryCard story={story} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
