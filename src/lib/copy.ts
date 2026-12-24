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
export type SpeakingTalkTitle =
  | (typeof speakingCopy.talks)[number]['title']
  | typeof speakingTalkOther

export const speakingCopy = {
  title: 'Invite Dominic to Speak',
  roomsLine: "I'm here to help your people embrace what God is asking of them and say yes.",
  who: {
    heading: 'What I bring to your stage',
    paragraphs: [
      'I’m a retired Navy Captain and a former pastor. I spent twenty-three years as a Navy lawyer: a prosecutor, a defense counsel, and for most of my career an advisor to senior officers and commanders. I served as senior legal advisor to Commander, Naval Surface Force, U.S. Pacific Fleet. After I retired, I spent four years on the pastoral staff of a church on Oahu, Hawaii.',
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
      title: 'Fear Factor',
      description: 'The fears that hold us captive, and the one fear that sets us free.',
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
    'Weekend service',
    'Christian conference',
    "Retreat (men's, women's, or church)",
    'Young adult event',
    'College campus event',
    'Corporate or leadership event',
    'Military or veteran event',
    'Other',
  ] as const,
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

export const speakingTalkOther = 'Other'

export const speakingTalkOptions = [
  ...speakingCopy.talks.map((talk) => talk.title),
  speakingTalkOther,
]

export function isSpeakingEventType(value: string): value is SpeakingEventType {
  return (speakingCopy.eventTypes as readonly string[]).includes(value)
}

export function isSpeakingTalkTitle(value: string): value is SpeakingTalkTitle {
  return (speakingTalkOptions as readonly string[]).includes(value)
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
  lede: "Retired Navy Captain, former pastor, author, husband and dad. Time and again, I have said yes to things I never felt qualified for, and watched God show up anyway.",
  why: {
    heading: "Why I do this",
    paragraphs: [
      "As a pastor, I kept seeing people who loved God and followed Him, yet held back from whatever God was asking of them because they felt unprepared, unworthy, or afraid.",
      "I know that hesitation firsthand, and it's why I write and speak.",
    ],
    quote:
      "My heart is to activate believers to boldly step into what God is calling them to do, focusing less on what they aren't and more on who He is.",
  },
  yesToJesus: {
    eyebrow: "Yes to Jesus",
    heading: "When my heart finally said yes",
    paragraphs: [
      "I was a pastor's kid. I grew up in church. But I didn't truly give my life to Jesus until years into my Navy career.",
      "That career was twenty-three years as a Navy judge advocate, a lawyer in uniform.",
      'A few years after I said yes to Jesus, I prayed a simple prayer in the half-full parking lot of a church on Oahu, Hawaii: "God, I\'ll do whatever You want if it brings You glory." It set me on a path I never saw coming.',
    ],
  },
  yesToPastoring: {
    eyebrow: "Yes to pastoring",
    heading: "An assignment I didn't expect",
    paragraphs: [
      "When I retired from the Navy as a Captain in 2020, my plan was to go into private practice. Instead, God called me into ministry. I joined the pastoral staff of that same church in Hawaii, even though I had never been a pastor before. My first two assignments came at once, and I felt completely unqualified for both. I was to launch and lead the young adults ministry and the church's year-long internship program.",
      "I said yes anyway.",
      "After four years on staff, I stepped down to follow God into a new season. I call it my open hand season: you release what is in your hand so God can put something new in it.",
    ],
  },
  yesToBook: {
    eyebrow: "Yes to the book",
    heading: "The hour the book arrived",
    paragraphs: [
      'On January 16, 2025, in the middle of a 31-day Proverbs wisdom challenge, a guest speaker\'s story brought back what people had told me about writing a book. I had never written one. I wondered, "Who am I to write a book?"',
      'So I prayed, "Lord, if You want me to write a book, I\'ll write a book. But You have to tell me what to write."',
      "Within the hour I had the title and five pages of notes.",
      "This book is my yes back to Him.",
    ],
  },
  now: {
    heading: "Where I am now",
    body: "I live on Oahu, Hawaii, with my wife and our three children. Being a husband and a dad comes first. Today I write, speak, and walk alongside people who are ready to say yes to God. It all comes back to why I started: I believe there is no better time than now to get off the sidelines.",
  },
  photosHeading: "Approved photos",
  photosLink: "Download high-res press photos",
  start: {
    heading: "Where to start",
    intro: "God is still asking. Start wherever you are.",
    cards: [
      {
        eyebrow: "Book",
        title: "The Heart That Says Yes",
        description:
          "My invitation to answer what God is asking, with eyes open to what it costs and what God can do through it.",
        badge: "Coming soon",
        links: [{ href: "/book", label: "Meet the book" }],
      },
      {
        eyebrow: "Free",
        title: "The 30-Day Yes Devotional",
        description:
          "A passage of Scripture, one question to carry through your day, and a short prayer you can make your own. Get on the list and it's yours the day it's ready.",
        badge: "Coming soon",
        links: [{ href: "/devotional", label: "Put me on the list" }],
      },
      {
        eyebrow: "Speaking and coaching",
        description:
          "I'd love to speak at your church or event. One-on-one coaching is on the way, and the waitlist hears first.",
        links: [
          { href: "/speaking", label: "Invite me to speak" },
          { href: "/coaching", label: "Join the waitlist" },
        ],
      },
      {
        eyebrow: "Stories",
        description: "Stories and reflections for whatever season you're in.",
        links: [{ href: "/stories", label: "Read Stories" }],
      },
    ],
  },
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
