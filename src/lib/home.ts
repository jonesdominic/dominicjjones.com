/** Home copy. Facts marked confirm are from Dominic's own bio and stay visible on this private preview. */
export const homeContent = {
  hero: {
    eyebrow: 'Dominic J. Jones',
    titleLead: 'God is still asking.',
    titleRest: 'Will you say',
    yes: 'yes',
    roles: ['Author', 'Speaker', 'Coach'] as const,
    descriptor: 'Retired Navy Captain. Former pastor. Oahu, Hawaii.',
    subhead:
      "I was a Navy lawyer for twenty-three years, then a pastor on Oahu. Along the way I learned that God isn't looking for the most qualified people. He's looking for willing ones.",
    bookLink: { href: '/book', label: 'Meet the book' },
  },
  facts: [
    'Twenty-three years in the U.S. Navy',
    'Retired as a Captain in 2020',
    'Two deployments to Iraq',
    'Former pastor, Inspire Church, Oahu',
    'Author of The Heart That Says Yes',
  ],
  doors: [
    {
      href: '/book',
      eyebrow: 'Book',
      title: 'The Heart That Says Yes',
      body: 'The book that started all of this. What happens when an ordinary person says yes to God: the lives it touches, and how to walk it out.',
      cta: 'Meet the book',
      tone: 'ink' as const,
    },
    {
      href: '/speaking',
      eyebrow: 'Speaking',
      title: 'Bring a message about saying yes',
      body: 'For churches, conferences, seminars and campuses.',
      cta: 'Book me to speak',
      tone: 'paper' as const,
    },
    {
      href: '/coaching',
      eyebrow: 'Coaching',
      title: 'Walk your yes',
      body: 'A video series to name your yes, and a cohort to walk it out, one week at a time.',
      cta: 'See the programs',
      tone: 'outline' as const,
    },
  ],
  quote: {
    lines: ['Neither our résumé nor our rap sheet', 'is the deciding factor;', 'our willingness is.'],
    attribution: 'The Heart That Says Yes, Chapter One',
  },
  book: {
    eyebrow: 'The book',
    title: 'Everything begins with yes.',
    body: 'A half-full parking lot. A simple prayer: "God, I\'ll do whatever You want if it brings You glory." All I had to offer was a willing heart, and it took me down a path I never planned and into a life fuller than I ever imagined.',
    more: "The Heart That Says Yes is for the longtime believer who senses there is more, and for the reader who isn't sure God is real.",
    status: 'Coming soon',
    note: 'Release date still to be confirmed. Cover coming.',
    href: '/book',
    cta: 'Read more about the book',
  },
  path: {
    eyebrow: 'Coaching',
    title: 'The book teaches why to say yes. The programs teach how.',
    steps: [
      'Start free. The 30-Day Yes Devotional.',
      'Name your yes. Say Your Yes, an eight-video series with a companion workbook.',
      'Walk it out. Walk Your Yes, a cohort for people who sense God asking something specific of them.',
    ],
    note: 'Say Your Yes and Walk Your Yes are coming soon. Prices and dates are not set.',
    href: '/coaching',
    cta: 'See the coaching path',
  },
  speaking: {
    title: "I'd love to speak at your church or event.",
    body: 'I speak the way I write: plain words, a story first, then Scripture, then what it means for you. Bring me in for a Sunday, a conference or a campus.',
    href: '/speaking',
    cta: 'Book me to speak',
  },
}
