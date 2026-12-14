/**
 * The only source of identity for JSON-LD and SEO metadata.
 * Visible page copy does not read this file.
 *
 * Do not add a phone, email, postal address, award, or credential here
 * unless Dominic supplies it. sameAs is the real profile list and nothing else.
 */
export const schemaConfig = {
  url: 'https://dominicjjones.com',
  name: 'Dominic J. Jones',
  alternateName: ['Dominic J Jones', 'Dominic Jones'],
  givenName: 'Dominic',
  familyName: 'Jones',
  jobTitle: ['Author', 'Speaker', 'Coach'],
  description:
    'Dominic J. Jones is an author, speaker, and coach, and the author of The Heart That Says Yes.',
  ogImage: '/og-image.jpg',
  sameAs: [
    'https://www.instagram.com/dominicjjones',
    'https://www.threads.net/@dominicjjones',
    'https://www.facebook.com/profile.php?id=61590198822667',
    'https://www.youtube.com/@dominic_j_jones',
    'https://bsky.app/profile/dominicjjones.bsky.social',
    'https://x.com/DominicJJones',
  ],
  book: {
    name: 'The Heart That Says Yes',
    publisherName: 'Legacy Publishing',
    publisherUrl: 'https://legacypublishing.press',
  },
  /**
   * PLACEHOLDER services. These are not published offers. Do not add a price,
   * duration, audience, or method until Dominic writes the real copy.
   */
  services: [
    {
      id: 'coaching' as const,
      placeholder: true as const,
      name: 'Coaching',
      path: '/coaching',
      description: 'PLACEHOLDER. Coaching service details are not published yet.',
    },
    {
      id: 'speaking' as const,
      placeholder: true as const,
      name: 'Speaking',
      path: '/speaking',
      description: 'PLACEHOLDER. Speaking service details are not published yet.',
    },
  ],
}

export const PERSON_ID = `${schemaConfig.url}/#person`
export const WEBSITE_ID = `${schemaConfig.url}/#website`
export const BOOK_ID = `${schemaConfig.url}/#book-the-heart-that-says-yes`

export type ServiceId = (typeof schemaConfig.services)[number]['id']
