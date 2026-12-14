'use client'

import { usePathname } from 'next/navigation'

import { routeSchemas } from '@/lib/schema'

/** WebPage or ProfilePage, plus BreadcrumbList, for the current URL. */
export function RouteJsonLd() {
  const path = usePathname() || '/'
  const blocks = routeSchemas(path)

  return (
    <>
      {blocks.map((data) => (
        <script
          key={String(data['@id'])}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replace(/</g, '\\u003c'),
          }}
        />
      ))}
    </>
  )
}
