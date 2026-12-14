/**
 * Coaching programs. A card renders only when `ready` is true.
 * Nothing here is ready: prices, dates and enrollment are still open.
 */
export type Program = {
  id: string
  name: string
  line: string
  who: string | null
  href: string
  price: string | null
  status: string | null
  ready: boolean
}

export const programs: readonly Program[] = [
  {
    id: 'devotional',
    name: '30-Day Yes Devotional',
    line: 'Thirty short devotions, by email, to help you listen for what God is asking.',
    who: null,
    href: '/devotional',
    price: null,
    status: 'Coming soon',
    ready: false,
  },
  {
    id: 'say-your-yes',
    name: 'Say Your Yes',
    line: 'An eight-video series with a companion workbook. Working title.',
    who: null,
    href: '/coaching/say-your-yes',
    price: null,
    status: 'Coming soon',
    ready: false,
  },
  {
    id: 'walk-your-yes',
    name: 'Walk Your Yes',
    line: 'A cohort for people who sense God asking something specific of them. Working title. Length still to confirm.',
    who: null,
    href: '/coaching/walk-your-yes',
    price: null,
    status: 'Coming soon',
    ready: false,
  },
  {
    id: 'one-on-one',
    name: 'One-on-one',
    line: 'Not a published offer yet.',
    who: null,
    href: '/coaching#one-on-one',
    price: null,
    status: null,
    ready: false,
  },
]
