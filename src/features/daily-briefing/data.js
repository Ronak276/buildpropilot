/**
 * All text and sample data for the Daily briefing page.
 * The three sample days follow the same week as src/features/daily-logs/data.js.
 */

export const HERO = {
  label: 'Daily briefing for homeowners',
  title: ['Wake up knowing', 'what needs you.'],
  text: 'At 7:00 AM, Pilot reads yesterday’s updates and writes you one short note: what happened, what is on schedule, and the decisions only you can make.',
};

/** Lines on the hero card, in reading order. `tone`: "you", "good" or "news" */
export const HERO_LINES = [
  { tone: 'you', title: 'Choose the tile finish', text: 'The supplier needs an answer by noon.' },
  { tone: 'news', title: 'Old cabinets are out', text: 'The crew finished on Monday afternoon.' },
  { tone: 'good', title: 'Cabinet delivery is on schedule', text: 'Still planned for Thursday.' },
];

export const DAYS = [
  {
    id: 'tue',
    day: 'Tuesday',
    headline: 'One choice today keeps the tile on time.',
    letter: [
      'Good morning, Jamie. The crew took out the old cabinets yesterday and cleared the room. There was no damage to the walls or the window.',
      'The one thing waiting on you is the tile. The supplier holds the matte porcelain until noon. If the order goes in later, the tile could arrive after the cabinets and leave the crew waiting.',
    ],
    tasks: [
      { title: 'Choose the tile finish', text: 'By noon, so the supplier can ship it' },
      { title: 'Check the cabinet delivery address', text: 'The truck is booked for Thursday' },
    ],
  },
  {
    id: 'wed',
    day: 'Wednesday',
    headline: 'The floor needs a decision before work goes on.',
    letter: [
      'Good morning, Jamie. The crew checked the floor yesterday and found that it is uneven along the sink wall. Cabinets set on it would not sit level.',
      'The repair quote is $850. It fits inside your $3,000 reserve, so the planned payments do not change. If you approve it this morning, the crew can level the floor today and Thursday’s delivery stays where it is.',
    ],
    tasks: [
      { title: 'Decide on the $850 floor repair', text: 'This morning, so the crew can start' },
      { title: 'Look at the photos in the daily log', text: 'They show the gap under the level' },
    ],
  },
  {
    id: 'thu',
    day: 'Thursday',
    headline: 'Cabinets arrive today.',
    letter: [
      'Good morning, Jamie. The floor was leveled yesterday and it is dry. The crew starts early to be ready for the delivery.',
      'Your first payment of $12,000 is tied to this delivery. Wait until the crew has counted the boxes and checked them for damage. Their note will be in the log this afternoon.',
    ],
    tasks: [
      { title: 'Read the delivery check in the log', text: 'After the crew has counted the boxes' },
      { title: 'Release the first payment', text: '$12,000, once nothing is missing' },
    ],
  },
];

export const SOURCES = [
  {
    icon: 'ClipboardList',
    name: 'Daily logs',
    short: 'What the crew did',
    text: 'Pilot reads the notes and photos the crew added since your last briefing. It keeps the results and the problems, and leaves out the small talk.',
    line: 'The crew checked the floor and found that it is uneven along the sink wall.',
  },
  {
    icon: 'CalendarDays',
    name: 'Project roadmap',
    short: 'What comes next',
    text: 'Every task has a place on the timeline. When one of them slips, the briefing tells you what it could push back, not only that it is late.',
    line: 'If the order goes in later, the tile could arrive after the cabinets.',
  },
  {
    icon: 'Wallet',
    name: 'Payment schedule',
    short: 'What is due',
    text: 'You hear about a payment when its milestone is close, together with what to check before you pay.',
    line: 'Your first payment of $12,000 is tied to this delivery.',
  },
  {
    icon: 'MessagesSquare',
    name: 'Questions and approvals',
    short: 'Who is waiting on you',
    text: 'Open questions from the contractor move to the top as their deadline gets closer, so a small choice does not turn into a lost week.',
    line: 'The supplier holds the matte porcelain until noon.',
  },
];

export const WITHOUT = [
  'Call the contractor to ask how yesterday went',
  'Scroll through messages to find the tile question',
  'Open the budget to see if a repair still fits',
  'Go to work unsure what you missed',
];

export const WITH = [
  'Read one note while the coffee brews',
  'See the decision, the deadline and the reason together',
  'Answer it, then close the app',
  'Go to work knowing the crew is not waiting on you',
];

export const SIGNUP = {
  title: 'Start tomorrow with a clear plan.',
  text: 'Tell us about your project once. As your contractor adds updates, each morning’s note gives you the short version and the next step.',
  points: [
    'One note at 7:00 AM, in plain language',
    'Decisions first, with their deadlines',
    'Every line comes from your own project records',
  ],
  note: 'The daily briefing is part of the Pro Agent and Brokerage plans.',
};

/** Plan prices: keep in step with src/components/PricingSection.jsx */
export const FAQ = [
  {
    question: 'Which plan includes the daily briefing?',
    answer:
      'The Pro Agent plan, which is $49 a month or $468 for a year, and the Brokerage plan. The $19 Homeowner plan covers bids, budgets, permits and milestones, but not the daily briefing.',
  },
  {
    question: 'Does Pilot make decisions for me?',
    answer:
      'No. Pilot sorts the updates and explains why something matters. You choose the tile, approve the repair and release the payment.',
  },
  {
    question: 'What if nothing happened yesterday?',
    answer:
      'Then the note is short. It tells you that nothing needs you and names the next date on the roadmap.',
  },
  {
    question: 'Is this a real project?',
    answer:
      'No. Jamie, the Maple Lane kitchen and all amounts on this page are samples that show what a briefing looks like.',
  },
];
