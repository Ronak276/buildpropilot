/** All text and sample data for the Change orders page. */
import { PRICE_QUESTION } from '@/config/homeownerTools';

export const HERO = {
  label: 'Change orders for homeowners',
  title: ['See the cost', 'before you say yes.'],
  text: 'Plans change in every remodel. Try an extra on your budget first, see what it leaves in the reserve, and then decide.',
};

export const RESERVE = 3000;

export const CHANGES = [
  { id: 'floor', name: 'Floor leveling', reason: 'The floor dips along the sink wall', cost: 850 },
  { id: 'lights', name: 'Lights under the cabinets', reason: 'You asked for more light', cost: 640 },
  { id: 'outlets', name: 'Two more outlets', reason: 'For the coffee corner', cost: 420 },
  { id: 'counter', name: 'Stone counter upgrade', reason: 'You liked it in the showroom', cost: 1900 },
];

/** Parts of the sample document, in the order they appear on the page. */
export const DOCUMENT_PARTS = [
  {
    id: 'reason',
    label: 'Reason',
    value: 'Floor dips along the sink wall',
    title: 'Why is this needed?',
    text: 'A change is either something the crew found or something you asked for. The reason tells you which. If it is a problem, there should be a photo with it, so you can see what they saw.',
  },
  {
    id: 'work',
    label: 'Work',
    value: 'Level 40 sq ft before the cabinets go in',
    title: 'What exactly will be done?',
    text: 'Look for amounts and places, not only “repair floor”. A clear description makes it easy to check the result, and easy to compare with another quote.',
  },
  {
    id: 'price',
    label: 'Price',
    value: '$850, labor and material',
    title: 'What does the price include?',
    text: 'Ask for one total with labor and material in it. If a price is only an estimate, agree on the most it can cost before the work begins.',
  },
  {
    id: 'time',
    label: 'Time',
    value: '1 day, delivery date stays the same',
    title: 'Does it move the schedule?',
    text: 'One extra day can be harmless, or it can push back three other companies. This line tells you what happens to the dates you already planned around.',
  },
  {
    id: 'approval',
    label: 'Approval',
    value: 'Waiting for your answer',
    title: 'Who said yes?',
    text: 'Work on a change starts after you approve it, not before. Your answer and the date stay on the document, so the last invoice has no surprises.',
  },
];

export const ANSWERS = [
  {
    id: 'approve',
    name: 'Approve',
    title: 'Yes, go ahead.',
    text: 'Choose this when the reason is clear and the price fits your reserve. The crew can start, and the amount moves out of the reserve and into the plan.',
    next: 'Reserve goes from $3,000 to $2,150',
  },
  {
    id: 'ask',
    name: 'Ask a question',
    title: 'Tell me more first.',
    text: 'You do not have to decide with half the facts. Ask for a photo, a second price or a cheaper way to do it. Nothing changes in the budget while you wait for the answer.',
    next: 'Reserve stays at $3,000',
  },
  {
    id: 'decline',
    name: 'Decline',
    title: 'Not this time.',
    text: 'A nice extra can wait until the end, when you know what is left. For a safety problem or a hidden fault, ask what happens if it is not fixed before you say no.',
    next: 'Reserve stays at $3,000',
  },
];

export const SIGNUP = {
  title: 'Keep the last invoice boring.',
  text: 'Add your budget and your reserve today. When the first change comes up, you will see what it does to the plan before you answer.',
  points: [
    'See the reserve before and after each change',
    'Reason, price and time on one page',
    'Every yes and no saved with a date',
  ],
};

export const FAQ = [
  {
    question: 'What is a change order?',
    answer:
      'It is a written change to the work you agreed on. It says what is different, what it costs and whether it takes more time.',
  },
  {
    question: 'Do I need one for a small change?',
    answer:
      'Yes, even a short one. Small changes are the ones people forget, and several of them can use up a reserve.',
  },
  {
    question: 'What if a change costs more than my reserve?',
    answer:
      'Look at what can wait, ask for a lower-cost option or raise the budget on purpose. If a lender pays for the work, check with them before you approve.',
  },
  PRICE_QUESTION,
];
