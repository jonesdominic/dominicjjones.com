export const credentialLine = 'Retired Navy Captain. Attorney. Former pastor.'

export const bookCopy = {
  title: 'The Heart That Says Yes',
  subtitle: 'How Your Yes Can Radically Change Your World . . . and Theirs.',
  byline: 'By Dominic J. Jones · Legacy Publishing',
  status: 'Coming soon',
  hook: "The question isn't whether God can use you. It's whether you'll say yes.",
  paragraphs: [
    'A half-full church parking lot. A simple prayer: "God, I\'ll do whatever You want if it brings You glory. I\'ll take out the trash. I\'ll clean the toilets." Dominic felt God answer: "You\'ll get to do all those things. But I have something else for you." All he brought to the table was a willing heart. Ten years later, this Navy lawyer was a pastor at that very church.',
    "Maybe you've believed a subtle, quiet lie: God does big things, but only through special people. But flip through the pages of Scripture, and you'll find fishermen, farmers, shepherds, and tax collectors. Ordinary people God used to turn the world upside down. He isn't looking for perfect people. Just the willing. Those with a heart that says yes.",
    "Dominic doesn't sugarcoat what it means to say yes to God. He's excited about what your yes can do in your life and in the lives of those around you. He's also realistic about the hard days that can come with it. A yes will stretch you and it will cost you, but what God does through you will be worth it.",
    "Whether you're just beginning to explore faith or have walked with Jesus for years, this book will help you discover what God is asking of you and give you the courage to answer. God is still asking. Will you give Him your yes?",
  ],
  holdBackHeading: 'What keeps us stuck?',
  holdBack: [
    { label: 'Ignorance', line: "We don't know He has more for us." },
    { label: 'Doubt', line: 'We doubt He has more for us.' },
    { label: 'Fear', line: "We're afraid of what it may cost us." },
  ],
  holdBackClose:
    'Which one sounds like you? Whichever it is, these three rob us of the life we were created for. This book takes on all three.',
  movements: [
    {
      title: 'The invitation',
      line: 'What God is asking for, why our yes matters, and why He picks ordinary, unlikely people on purpose.',
    },
    {
      title: 'What gets in the way',
      line: 'The fears that hold us captive, and the one fear that sets us free.',
    },
    {
      title: 'The heart behind it',
      line: 'Why we say yes, and how Jesus defines greatness.',
    },
    {
      title: 'The practical walk',
      line: "Using our platform for God's purpose, stewarding our yes, and managing our expectations of God.",
    },
    {
      title: 'Letting go of control',
      line: "Why we can stop bargaining with God, how to say yes when it doesn't add up, and how humility positions us for His power.",
    },
    {
      title: 'Counting the cost',
      line: "The cost of the yeses we give to God, and the silent cost of the ones we don't.",
    },
    {
      title: 'The Ultimate Yes',
      line: 'How our yes can change the lives of others, and the yes underneath every other yes.',
    },
  ],
  quotes: [
    {
      text: 'God can do more with your yes than you can do with a lifetime of planning.',
    },
    {
      text: "You don't have to be the hero of the story for your yes to change it.",
    },
    {
      text: 'Why we do it is just as important to God as what we do.',
    },
    {
      text: 'That is where most yeses actually die. Not at the altar but in the calendar.',
    },
  ],
  omitted: {
    cover: { visible: false },
    releaseDate: { visible: false },
    retailers: { visible: false },
    price: { visible: false },
    isbn: { visible: false },
    endorsements: { visible: false },
    sample: { visible: false },
    faq: { visible: false },
  },
}

export type Talk = {
  title: string
  description: string
  format: string
  idealFor: string
}

export type SpeakingEventType = (typeof speakingCopy.eventTypes)[number]

export function isSpeakingEventType(value: string): value is SpeakingEventType {
  return (speakingCopy.eventTypes as readonly string[]).includes(value)
}

export const speakingCopy = {
  title: 'Invite Dominic to Speak',
  roomsLine: "I'm here to help your people embrace what God is asking of them and say yes.",
  who: {
    heading: 'What I bring to your stage',
    paragraphs: [
      'I’m a retired Navy Captain and a former pastor. I spent twenty-three years as a Navy lawyer: a prosecutor, a defense counsel, and for most of my career an advisor to senior officers and commanders, including as senior legal advisor to Commander, Naval Surface Force, U.S. Pacific Fleet. After I retired, I spent four years on the pastoral staff of a church on Oahu, Hawaii.',
      'I speak with a lawyer’s logic and a pastor’s heart. I love talking about what God can do through a yes, and I don’t skip the other part: what it takes to walk that yes out. A yes will stretch you and it will cost you, but what God does through you will be worth it.',
      'Every talk I give is built on Scripture. A story helps it land, plain words make it clear, and people go home knowing what to do next.',
      'It’s the same message in a sanctuary or a boardroom. I adjust the format for the room, never the message.',
    ],
  },
  talks: [
    {
      title: 'The Heart That Says Yes',
      description:
        'Isaiah heard God ask, "Whom shall I send?" and answered without knowing the assignment. Why God wants willingness before résumés.',
      format: 'Keynote, sermon or workshop, fit to your room.',
      idealFor: '',
    },
    {
      title: 'Why Your Yes Matters',
      description:
        'Your yes reaches further than you think, and the influence God has given you is meant to point others to Him.',
      format: 'Keynote, sermon or workshop, fit to your room.',
      idealFor: '',
    },
    {
      title: 'Qualifications Are the Wrong Question',
      description: 'The names that disqualify us, and what God calls us instead.',
      format: 'Keynote, sermon or workshop, fit to your room.',
      idealFor: '',
    },
    {
      title: 'Fear Factor',
      description: 'The fears that hold us captive, and the one fear that sets us free.',
      format: 'Keynote, sermon or workshop, fit to your room.',
      idealFor: '',
    },
    {
      title: 'Greatness Defined',
      description: 'Servants before specialists, and why every part matters, in the church and in the workplace.',
      format: 'Keynote, sermon or workshop, fit to your room.',
      idealFor: '',
    },
    {
      title: 'Why We Say Yes',
      description: "The heart behind the task matters more than the task: who we're doing it for, and why.",
      format: 'Keynote, sermon or workshop, fit to your room.',
      idealFor: '',
    },
    {
      title: 'Stewarding Your Yes',
      description: 'Not every cause is your cause. How a godly no keeps your yes strong.',
      format: 'Keynote, sermon or workshop, fit to your room.',
      idealFor: '',
    },
    {
      title: 'Negotiating with God',
      description: "Why we can't bargain with Him, and what letting go looks like.",
      format: 'Keynote, sermon or workshop, fit to your room.',
      idealFor: '',
    },
    {
      title: 'The Cost of Yes and the Cost of No',
      description: "What a yes can cost, and the silent cost of the ones we don't give.",
      format: 'Keynote, sermon or workshop, fit to your room.',
      idealFor: '',
    },
    {
      title: 'From Captain to Pastor',
      description:
        "A lawyer's logic and a pastor's heart: my story of saying yes to things I wasn't qualified to do.",
      format: 'Keynote, sermon or workshop, fit to your room.',
      idealFor: '',
    },
  ] satisfies Talk[],
  rooms: [
    'Churches',
    'Christian conferences',
    'Retreats',
    'Young adults',
    'College campuses',
    'Corporate and leadership gatherings',
    'Military and veteran audiences',
  ],
  eventTypes: [
    'Sunday service',
    'Christian conference',
    "Retreat (men's, women's, or church)",
    'Young adult or campus event',
    'Corporate or leadership event',
    'Military or veteran event',
    'Other',
  ] as const,
  steps: [
    'Send your invitation with the date, the venue and who will be there.',
    'We have a short call.',
    'We confirm the details.',
  ],
  faq: [
    {
      question: 'Do you speak for groups outside churches?',
      answer:
        "Yes. I'm glad to speak at college campuses, corporate and leadership gatherings, and military or veteran events. I bring the same message everywhere and shape the format to fit your room.",
      visible: true,
    },
  ],
  hidden: {
    reel: { visible: false },
    plannerKit: { visible: false },
    stages: { visible: false },
    bulkOrders: { visible: false },
    fees: { visible: false },
  },
}

export const coachingCopy = {
  title: 'Say yes. Then walk it.',
  lede: 'The book teaches why to say yes. Coaching teaches how.',
  status: 'Coming soon',
  path: ['Start with the free devotional.', 'Read the book.', 'Coaching is coming.'],
  oneOnOne: {
    heading: 'Something more personal is on the way.',
    body: "I'm excited to sit with people one on one and help them move forward in their yes. I'm still shaping what that looks like. If you'd like to hear first, tell me where you are.",
  },
}

export const aboutCopy = {
  title: "Hi, I'm Dominic.",
  lede: "Retired Navy Captain, former pastor, author, husband and dad. I keep saying yes to things I don't feel qualified to do, and watching God show up anyway.",
  sections: [
    {
      heading: "I grew up in church. I didn't really give Him my life until later.",
      paragraphs: [
        "I was a pastor's kid. I grew up in church. But I didn't truly give my life to Jesus until years into my Navy career.",
        'I served twenty-three years as a Navy judge advocate, which is a lawyer in uniform. In my first three years I tried more than ninety cases as a prosecutor. Around my seventh year I spent about a year as defense counsel and handled fifteen to twenty cases. Most of my career I served as an advisor and legal counsel to senior officers and commanders, including as senior legal advisor to Commander, Naval Surface Force, U.S. Pacific Fleet, and as legal advisor to Commander, Naval Special Warfare Group One. I deployed twice to Iraq and once at sea, and I retired in 2020 as a Captain.',
        'A few years after I said yes to Jesus, I prayed a simple prayer in a half-full church parking lot: "God, I\'ll do whatever You want if it brings You glory." It set me on a path I never saw coming.',
      ],
    },
    {
      heading: 'An assignment I didn’t expect',
      paragraphs: [
        'After I retired in 2020, I moved to Oahu to join the pastoral staff of Inspire Church. My first two assignments came at the same time. I was to relaunch the young adults ministry, a role I felt completely unqualified for, and to direct the church’s year-long internship program.',
        'I said yes anyway.',
        "In 2024 I stepped down from the staff to follow God into a new season. I call it my open hand season: you release what is in your hand so God can put something new in it.",
      ],
    },
    {
      heading: 'The hour the book arrived',
      paragraphs: [
        'On January 16, 2025, in the middle of a 31-day Proverbs reading challenge, a speaker\'s story brought back what people had told me about writing a book. I had never written one. I wondered, "Who am I to write a book?"',
        'So I prayed, "Lord, if You want me to write a book, I\'ll write a book. But You have to tell me what to write."',
        'Within the hour I had the title and five pages of notes.',
        'This book is my yes back to Him.',
      ],
    },
  ],
  timeline: [
    { label: 'The Navy years', line: 'Twenty-three years as a Navy judge advocate: prosecutor, defense counsel, and advisor to senior officers and commanders. Two deployments to Iraq and one at sea.', visible: true },
    { label: '2020', line: 'Retired as a Captain. Moved to Oahu.', visible: true },
    { label: '2020 to 2024', line: 'On the pastoral staff of Inspire Church: young adults ministry and the internship program.', visible: true },
    { label: 'October 30, 2024', line: 'Stepped down to follow God into what came next.', visible: true },
    { label: 'January 16, 2025', line: 'A prayer, a title and five pages of notes.', visible: true },
    { label: 'August 29, 2025', line: 'Finished the first full draft of The Heart That Says Yes.', visible: true },
    { label: '2026', line: 'Recording the audiobook and building coaching.', visible: true },
    { label: 'Next', line: 'The book release.', visible: false },
  ],
  credentials: { visible: false },
  belief: { visible: false },
  now: 'I live on Oahu, Hawaii. These days I’m writing, speaking, narrating my own audiobook, and building coaching to help people say yes and walk it out.',
}

export const devotionalCopy = {
  title: 'The 30-Day Yes Devotional',
  lede: "It's coming. Get on the list and it's yours the day it's ready.",
  gets: [
    'A passage of Scripture. We start with Isaiah 6:8.',
    'One question to carry through your day.',
    'A short prayer you can make your own.',
  ],
  who: "You've sensed God has more for you and you're not sure what to do with that. You've been meaning to say yes to something. Or you're curious whether God is still asking at all.",
  sample: { visible: false },
  next: 'When you finish, you’ll know a little more about your yes. If you want to go further, there’s the book and coaching.',
}
