/** Approved press bios. Visible copy and the Copy button both read from here. */

export const bookTitle = 'The Heart That Says Yes'

const sharedOpening =
  'Dominic J. Jones is a retired U.S. Navy Captain, a former pastor, and the author of The Heart That Says Yes. As a pastor, he kept seeing people who loved God and followed Him, yet held back from whatever God was asking of them because they felt unprepared, unworthy, or afraid. He knows that hesitation firsthand. Time and again, he has said yes to things he never felt qualified for, and watched God show up anyway. That\'s why he writes and speaks. As he puts it: "My heart is to activate believers to boldly step into what God is calling them to do, focusing less on what they aren\'t and more on who He is."'

export const pressBios = [
  {
    id: 'one-sentence',
    label: 'One-sentence bio',
    paragraphs: [
      'Dominic J. Jones, a retired U.S. Navy Captain and former pastor, is the author of The Heart That Says Yes and helps people say yes to God.',
    ],
  },
  {
    id: 'short',
    label: 'Short bio',
    paragraphs: [
      sharedOpening,
      'In twenty-three years as a Navy judge advocate, he tried more than ninety cases as a prosecutor and advised senior officers and commanders, including as senior legal advisor to Commander, Naval Surface Force, U.S. Pacific Fleet. He deployed twice to Iraq and retired in 2020, then spent four years on the pastoral staff of a church on Oahu, Hawaii, serving as connect pastor and leading its young adults ministry and internship program.',
      'Today he brings a lawyer\'s logic and a pastor\'s heart to every message, convinced there is no better time than now to get off the sidelines. He lives on Oahu with his wife and three children.',
    ],
  },
  {
    id: 'long',
    label: 'Long bio',
    paragraphs: [
      sharedOpening,
      'Over twenty-three years as a Navy judge advocate, he began as a prosecutor, trying more than ninety cases in his first three years, and later served as defense counsel. He spent most of his career advising senior officers and commanders. He served as senior legal advisor to Commander, Naval Surface Force, U.S. Pacific Fleet, and as legal advisor to Commander, Naval Special Warfare Group One. He deployed twice to Iraq and retired as a Captain in 2020.',
      'Along the way, he completed an online seminary program while still on active duty. A church on Oahu, Hawaii, later invited him to join its pastoral staff. He had never been a pastor, but he said yes, and he started soon after he retired from the Navy. He spent four years on that staff, serving as connect pastor, leading the young adults ministry, and directing the internship program.',
      'The Heart That Says Yes is his invitation to answer what God is asking, with eyes open to what it costs and what God can do through it. He speaks with a lawyer\'s logic and a pastor\'s heart, and he believes there is no better time than now to get off the sidelines. He lives on Oahu with his wife and three children.',
    ],
  },
] as const

export function pressBioText(paragraphs: readonly string[]) {
  return paragraphs.join('\n\n')
}

export const pressPhotos = [
  {
    id: 'primary',
    previewSrc: '/images/press/dominic-j-jones-primary-preview.jpg',
    downloadSrc: '/images/press/dominic-j-jones-primary.jpg',
    downloadName: 'Dominic-J-Jones-primary-headshot.jpg',
    width: 933,
    height: 1400,
    alt: 'Dominic J. Jones seated against a gray studio backdrop, smiling, hands clasped',
    caption: 'Primary Portrait (Warm Smile, Gray Backdrop)',
  },
  {
    id: 'editorial',
    previewSrc: '/images/press/dominic-j-jones-editorial-preview.jpg',
    downloadSrc: '/images/press/dominic-j-jones-editorial.jpg',
    downloadName: 'Dominic-J-Jones-editorial-portrait.jpg',
    width: 933,
    height: 1400,
    alt: 'Dominic J. Jones seated against a gray studio backdrop, chin resting on his hand',
    caption: 'Editorial Portrait (Seated Thoughtful, Gray Backdrop)',
  },
  {
    id: 'stage',
    previewSrc: '/images/press/dominic-j-jones-stage-preview.jpg',
    downloadSrc: '/images/press/dominic-j-jones-stage.jpg',
    downloadName: 'Dominic-J-Jones-stage-portrait.jpg',
    width: 1920,
    height: 1080,
    alt: 'Dominic J. Jones smiling on stage in a white polo, holding a microphone, both arms visible',
    caption: 'Speaking Portrait (Stage, White Polo)',
  },
  {
    id: 'stairs',
    previewSrc: '/images/press/dominic-j-jones-stairs-preview.jpg',
    downloadSrc: '/images/press/dominic-j-jones-stairs.jpg',
    downloadName: 'Dominic-J-Jones-stairs-portrait.jpg',
    width: 600,
    height: 900,
    alt: 'Dominic J. Jones seated on stairs, smiling, in a white striped polo and blue pants',
    caption: 'Lifestyle Portrait (Stairs)',
  },
  {
    id: 'brick',
    previewSrc: '/images/press/dominic-j-jones-brick-preview.jpg',
    downloadSrc: '/images/press/dominic-j-jones-brick.jpg',
    downloadName: 'Dominic-J-Jones-brick-portrait.jpg',
    width: 600,
    height: 900,
    alt: 'Dominic J. Jones smiling with arms crossed, in a reddish-orange polo, against a brick wall',
    caption: 'Editorial Lifestyle (Brick Wall)',
  },
] as const
