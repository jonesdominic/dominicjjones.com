import type { Metadata } from 'next'

import { StoriesIndex } from '@/components/StoriesIndex'
import { pageMetadata } from '@/lib/schema'
import { getAllStories } from '@/lib/stories'

export const metadata: Metadata = pageMetadata({
  title: 'Stories',
  description:
    'Stories from the seasons when God asked, and what happened after Dominic J. Jones said yes.',
  path: '/stories',
})

export default async function StoriesPage() {
  const stories = await getAllStories()

  return (
    <>
      <section className="bg-black text-white">
        <div className="mx-auto max-w-7xl gutter-x py-16 sm:py-20 lg:py-24">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-white/70">
            Stories
          </p>
          <h1 className="font-display mt-4 max-w-3xl text-[2rem] leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">
            Stories
          </h1>
          <p className="font-serif mt-6 max-w-2xl text-[1.0625rem] leading-[1.65] text-white/85 sm:text-[1.1875rem] sm:leading-[1.7]">
            Stories from the seasons when God asked, and what happened after I said yes.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl gutter-x">
          <StoriesIndex stories={stories} />
        </div>
      </section>
    </>
  )
}
