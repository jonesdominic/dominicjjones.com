import type { ServiceId } from '@/lib/schema-config'
import {
  articleSchema,
  heartBookSchema,
  personSchema,
  serviceSchema,
  webSiteSchema,
} from '@/lib/schema'

/**
 * Every JSON-LD block on the site renders through this one component, and every
 * shape it renders is built in src/lib/schema.ts. Keeping the markup here and
 * the facts there means a claim is written once and cannot drift between pages.
 */
function Script({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}

function Scripts({ blocks }: { blocks: Record<string, unknown>[] }) {
  return (
    <>
      {blocks.map((data, i) => (
        <Script key={i} data={data} />
      ))}
    </>
  )
}

/** Person, WebSite, and The Heart That Says Yes on every URL. */
export function SiteGraphJsonLd() {
  return <Scripts blocks={[personSchema(), webSiteSchema(), heartBookSchema()]} />
}

/** Kept so existing pages compile. Route JSON-LD is emitted once from the layout. */
export function AllWorksJsonLd() {
  return null
}

/** The previous catalogue is not marked up as Dominic's books. */
export function WorkJsonLd(_props: { work: unknown }) {
  return null
}

/** Placeholder coaching or speaking service from schema-config. */
export function ServiceJsonLd({ id = 'coaching' }: { id?: ServiceId }) {
  const data = serviceSchema(id)
  if (!data) return null
  return <Script data={data} />
}

export function ArticleJsonLd(props: Parameters<typeof articleSchema>[0]) {
  const data = articleSchema(props)
  if (!data) return null
  return <Script data={data} />
}

/** The layout emits WebPage, ProfilePage, and BreadcrumbList for every route. */
export function WebPageJsonLd(_props: {
  path: string
  name: string
  description: string
}) {
  return null
}

/** Ad-hoc book blocks are not emitted. The only Book node is in the site graph. */
export function BookJsonLd(_props: {
  title: string
  subtitle?: string
  publisher?: string
  coAuthors?: readonly string[]
  inLanguage?: string
  isbn?: string
  datePublished?: string
  image?: string
  url?: string
}) {
  return null
}

/** The previous site's podcast is not Dominic's. */
export function PodcastSeriesJsonLd(_props: {
  name: string
  url: string
  publisher?: string
  description?: string
  inLanguage?: string
}) {
  return null
}

/** FAQ copy still describes the previous owner, so it is not emitted as schema. */
export function FaqJsonLd(_props: { faqs: { question: string; answer: string }[] }) {
  return null
}
