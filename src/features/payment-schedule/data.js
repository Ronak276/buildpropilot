/** All text and sample data for the Payment schedule page. */
import { PRICE_QUESTION } from '@/config/homeownerTools';

export const HERO = {
  label: 'Payment schedule for homeowners',
  title: ['Contractor payment schedule', 'tied to finished work'],
  text: 'Link every payment to a milestone, so you know what is due, why it is due, and what is left.',
};

/** Parts of the sample budget. They add up to the total shown on the page. */
export const PAYMENTS = [
  { id: 'first', name: 'First payment', amount: 12000, milestone: 'Cabinets delivered' },
  { id: 'second', name: 'Second payment', amount: 20000, milestone: 'Inspection passed' },
];

export const RESERVE = { name: 'Reserve', amount: 3000 };

export const BUDGET = PAYMENTS.reduce((sum, payment) => sum + payment.amount, RESERVE.amount);

export const EXTRA_REPAIR = { name: 'Floor leveling', amount: 850 };

export const CHECKS = [
  { title: 'The work is finished', text: 'Look at it yourself or check the photos in the daily log.' },
  { title: 'The inspection has passed', text: 'If the milestone needs one, wait for the result.' },
  { title: 'The amount matches', text: 'Compare the invoice with the schedule you agreed.' },
  { title: 'Extra work was approved', text: 'Pay for a change only if you said yes to it first.' },
];

export const FAQ = [
  {
    question: 'What is a draw?',
    answer:
      'A draw is a part of a renovation loan that the lender releases at an agreed stage. The schedule matches each planned draw to a milestone.',
  },
  {
    question: 'How much should I keep in reserve?',
    answer:
      'It depends on the age of the home and the size of the job. The sample keeps $3,000 of a $35,000 budget. Ask your contractor what surprises are common in homes like yours.',
  },
  PRICE_QUESTION,
];
