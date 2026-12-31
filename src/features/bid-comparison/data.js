/** All text and sample data for the Bid comparison page. */
import { PRICE_QUESTION } from '@/config/homeownerTools';

export const HERO = {
  label: 'Bid comparison for homeowners',
  title: ['Compare contractor bids', 'line by line'],
  text: 'The lowest price is not always the cheapest bid. See what each contractor included and what they left out.',
};

/** Prices for each line. `null` means the contractor left it out. */
export const LINES = [
  {
    name: 'Cabinets',
    a: 5600,
    b: 6300,
    color: '#424afa',
    summary: 'Quote B charges $700 more.',
    ask: 'Are the boxes and doors made of the same material in both quotes?',
  },
  {
    name: 'Hardware',
    a: 450,
    b: 500,
    color: '#8a7bf5',
    summary: 'Almost the same price.',
    ask: 'Do both quotes include soft-close hinges and the handles you chose?',
  },
  {
    name: 'Delivery',
    a: 250,
    b: 400,
    color: '#b9b4fb',
    summary: 'Quote B charges $150 more.',
    ask: 'Is delivery to the kitchen, or only to the curb?',
  },
  {
    name: 'Installation',
    a: 2100,
    b: null,
    color: '#232a5c',
    summary: 'Quote B leaves this out.',
    ask: 'What would you charge to install the cabinets, and when could you start?',
  },
];

/** Sample price for the line that Quote B left out. */
export const MISSING_INSTALLATION = 1900;

export const STEPS = [
  { title: 'Add your bids', text: 'Put each contractor’s quote for the same job in one place.' },
  { title: 'Match the lines', text: 'The same items sit side by side, so gaps are easy to see.' },
  { title: 'Ask, then choose', text: 'Get a price for anything missing before you decide.' },
];

/** `a` and `b` are the sample answers from each contractor. */
export const QUESTIONS = [
  {
    question: 'Is installation included?',
    a: 'Yes, for $2,100',
    b: 'No, cabinets only',
    why: 'A supply-only price can look low until you add the labor.',
  },
  {
    question: 'Who removes the old cabinets?',
    a: 'The crew, at no extra cost',
    b: 'You do, before delivery',
    why: 'Removal and disposal are often a separate cost.',
  },
  {
    question: 'How long is this price valid?',
    a: '60 days',
    b: '30 days',
    why: 'You may need to wait for a permit before work can start.',
  },
];

export const FAQ = [
  {
    question: 'Are these real quotes?',
    answer: 'No. They are sample cabinet quotes for the Maple Lane kitchen.',
  },
  {
    question: 'Should I always pick the lowest total?',
    answer:
      'Not always. First check that every bid covers the same work. Then compare price, timing and how well each contractor answers your questions.',
  },
  PRICE_QUESTION,
];
