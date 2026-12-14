import type { MetadataRoute } from 'next'

/**
 * Temporary: this repo is a starting point copied from another site and is
 * being rewritten. Keep every crawler out until the rewrite is done.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        disallow: '/',
      },
    ],
  }
}
