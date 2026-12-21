import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ArticleJsonLd } from '@/components/JsonLd'
import { StoryBody } from '@/components/StoryBody'
import { pageMetadata } from '@/lib/schema'
import { formatStoryDate, getAllStorySlugs, getStoryBySlug } from '@/lib/stories'
import { primaryButtonClass, textLinkClass } from '@/lib/ui'

export function generateStaticParams() {
  return getAllStorySlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const story = await getStoryBySlug(slug)
  if (!story) return {}
  return pageMetadata({
    title: story.title,
    description: story.cardSummary,
    path: `/stories/${story.slug}`,
    image: story.coverImage,
    type: 'article',
    publishedTime: story.date || undefined,
  })
}

export default async function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const story = await getStoryBySlug(slug)
  if (!story) notFound()

  return (
    <>
      <ArticleJsonLd
        title={story.title}
        description={story.cardSummary}
        slug={story.slug}
        date={story.date}
        image={story.coverImage}
        path={`/stories/${story.slug}`}
        tags={[story.category]}
      />

      <section className="bg-black text-white">
        <div
          className={
            story.coverImage
              ? 'mx-auto grid max-w-7xl items-center gap-10 gutter-x py-14 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24'
              : 'mx-auto max-w-7xl gutter-x py-14 sm:py-20 lg:py-24'
          }
        >
          {story.coverImage ? (
            <img
              src={story.coverImage}
              alt={story.coverImageAlt ?? story.title}
              width={2000}
              height={1500}
              className="aspect-[4/3] w-full max-w-xl rounded-xl object-cover object-center"
            />
          ) : null}
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-white/70">
              {story.category}
              {story.readTime ? ` · ${story.readTime}` : ''}
            </p>
            <h1 className="font-display mt-4 max-w-4xl text-[2rem] leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">
              {story.title}
            </h1>
            <p className="mt-5 text-sm text-white/70">
              {formatStoryDate(story.date)}
              {story.date ? ' · ' : ''}
              Written by Dominic J Jones
            </p>
            <span
              aria-hidden="true"
              className="mt-8 block h-1 w-12 rounded-full bg-[var(--color-cta)]"
            />
          </div>
        </div>
      </section>

      <article className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl gutter-x">
          <StoryBody
            body={story.body}
            pullQuote={
              story.slug === 'so-you-be-dominic-and-you-let-me-be-god'
                ? {
                    match: 'If the conditions feel less than ideal',
                    text: "If the conditions feel less than ideal, we start assuming the assignment itself is in jeopardy, because deep down many of us think God's plan rises or falls on how well equipped or prepared we feel.",
                  }
                : undefined
            }
          />
        </div>
      </article>

      <section className="bg-[var(--color-band-2)] py-14 sm:py-20">
        <div className="mx-auto max-w-3xl gutter-x">
          <div className="rounded-xl bg-white p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-neutral-600">
              Next step
            </p>
            <h2 className="font-display mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Start the 30-Day Yes Devotional
            </h2>
            <p className="font-serif mt-4 text-[1.0625rem] leading-[1.65]">
              Thirty short devotions to help you listen for what God is asking and get ready to answer.
            </p>
            <div className="mt-6 flex flex-col items-start gap-2">
              <Link href="/devotional" className={primaryButtonClass}>
                YES, start the devotional
              </Link>
              <Link href="/stories" className={textLinkClass}>
                Back to Stories
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
