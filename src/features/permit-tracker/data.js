/** All text and sample data for the Permit tracker page. */
import { PRICE_QUESTION } from '@/config/homeownerTools';

export const HERO = {
  label: 'Permit tracker for homeowners',
  title: ['Track your building permit,', 'step by step'],
  text: 'See where the application is, who has the next move, and when it is safe to book the work.',
};

export const APPLICATION = {
  name: 'Building permit application',
  fields: [
    ['Project', 'Maple Lane kitchen'],
    ['Work', 'Kitchen remodel'],
    ['Drawings', 'Version 2'],
  ],
  nextMove: 'Answer 1 reviewer comment',
};

/** `state`: "done", "now" or "next". `tasks`: [label, done] */
export const STAGES = [
  {
    name: 'Prepare',
    who: 'You and your contractor',
    text: 'Collect the drawings and fill in the application.',
    tasks: [
      ['Kitchen drawings finished', true],
      ['Application filled in', true],
      ['Permit fee checked', true],
    ],
    state: 'done',
  },
  {
    name: 'Submit',
    who: 'You and your contractor',
    text: 'Send the application to the city and keep a copy with the project.',
    tasks: [
      ['Application sent', true],
      ['City confirmed it arrived', true],
      ['Copy saved with the project', true],
    ],
    state: 'done',
  },
  {
    name: 'Plan review',
    who: 'You: answer 1 comment',
    text: 'A reviewer checks the drawings and may send comments to answer.',
    tasks: [
      ['Range hood comment answered', true],
      ['Sink comment answered', true],
      ['Counter outlets marked', false],
    ],
    state: 'now',
  },
  {
    name: 'Permit issued',
    who: 'The city',
    text: 'The permit is approved and the work can be scheduled.',
    tasks: [
      ['Permit issued', false],
      ['Permit posted at the house', false],
      ['Inspections added to the roadmap', false],
    ],
    state: 'next',
  },
];

/** `x` and `y` place the pin on the drawing, in percent. */
export const COMMENTS = [
  { id: 1, x: 69, y: 26, title: 'Range hood', text: 'Show where the hood vents outside.', answered: true },
  { id: 2, x: 24, y: 50, title: 'Counter outlets', text: 'Mark the outlets above the counter.', answered: false },
  { id: 3, x: 50, y: 71, title: 'Sink', text: 'Confirm that the sink stays in the same place.', answered: true },
];

export const CAN_DO_NOW = ['Compare contractor bids', 'Choose cabinets and tile', 'Ask which weeks the crew has open'];
export const WAIT_FOR = ['Booking the crew', 'Taking out the old cabinets', 'Moving plumbing or wiring'];

export const FAQ = [
  {
    question: 'Does BuildProPilot apply for the permit?',
    answer:
      'No. You or your contractor send the application to the city. The tracker keeps its status, drawings and comments in one place.',
  },
  {
    question: 'Do I need a permit for my project?',
    answer:
      'It depends on the work and on local rules. Ask your city or county building office before you start.',
  },
  PRICE_QUESTION,
];
