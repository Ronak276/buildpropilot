/** All text and sample data for the Contractor onboarding page. */

export const HERO = {
  label: 'Contractor onboarding for homeowners',
  title: ['Know who is', 'at your door.'],
  text: 'Invite your contractor, collect their documents and see that the names match before work starts. You also get a reminder before their insurance runs out.',
};

/** `daysLeft` is how long the insurance is still valid. */
export const CONTRACTORS = [
  {
    id: 'cedar',
    name: 'Cedar Electric',
    initials: 'CE',
    trade: 'Electrician',
    daysLeft: 12,
    nameMatch: true,
    summary: 'Ready to work, but the insurance ends soon.',
    text: 'The invite is accepted and the business name is the same on every document. Ask for a renewed insurance certificate now, so there is no gap during the job.',
    documents: [
      ['License', 'Received'],
      ['Insurance certificate', 'Ends in 12 days'],
      ['Signed contract', 'Received'],
    ],
  },
  {
    id: 'pine',
    name: 'North Pine Plumbing',
    initials: 'NP',
    trade: 'Plumber',
    daysLeft: 210,
    nameMatch: true,
    summary: 'Everything is in place.',
    text: 'All three documents are here and the names match. The insurance covers the whole time this plumber is on the schedule.',
    documents: [
      ['License', 'Received'],
      ['Insurance certificate', 'Ends in 210 days'],
      ['Signed contract', 'Received'],
    ],
  },
  {
    id: 'harbor',
    name: 'Harbor Tile',
    initials: 'HT',
    trade: 'Tile installer',
    daysLeft: 95,
    nameMatch: false,
    summary: 'One name does not match.',
    text: 'The contract says Harbor Tile, but the insurance is in the name of another business. It may only be an old name. Ask before the first day of work, because the insurance has to cover the company you hired.',
    documents: [
      ['License', 'Received'],
      ['Insurance certificate', 'Different name'],
      ['Signed contract', 'Received'],
    ],
  },
];

export const DOCUMENTS = [
  {
    icon: 'ShieldCheck',
    title: 'Insurance certificate',
    text: 'It shows who pays if someone is hurt or something in your home is damaged. Look at three things: the business name, the type of cover and the last day it is valid.',
  },
  {
    icon: 'FileText',
    title: 'License',
    text: 'Many places require a license for electrical, plumbing or larger jobs. Write down the number and look it up with your state or city, so you know it is still active.',
  },
  {
    icon: 'Files',
    title: 'Signed contract',
    text: 'It names the work, the price and the payment steps. The business on the contract should be the one on the license and the insurance.',
  },
];

/** Messages for the reminder slider. The first one whose `from` is reached is shown. */
export const REMINDERS = [
  {
    from: 31,
    tone: 'good',
    title: 'Nothing to do.',
    text: 'The certificate is valid. You can plan the work and forget about the paperwork.',
  },
  {
    from: 15,
    tone: 'good',
    title: 'It is on your list.',
    text: 'The end date is less than a month away. If the job runs past it, this is a good time to mention it.',
  },
  {
    from: 4,
    tone: 'soon',
    title: 'Ask for the renewal.',
    text: 'Send a short message now. A new certificate can take a few days to arrive from the insurer.',
  },
  {
    from: 1,
    tone: 'late',
    title: 'Do not wait any longer.',
    text: 'Call the contractor today. Without a renewal, plan the next visit for after the new certificate arrives.',
  },
  {
    from: 0,
    tone: 'late',
    title: 'The cover has ended.',
    text: 'Hold the work until you have a valid certificate. If something goes wrong now, you may not be protected.',
  },
];

export const SIGNUP = {
  title: 'Check first. Then hand over the keys.',
  text: 'Add your project and invite the people who will work on it. Their documents stay in one place, long after the job is done.',
  points: [
    'One invite for each contractor',
    'Business names compared for you',
    'A reminder before insurance ends',
  ],
  note: 'Insurance tracking is part of the Brokerage plan.',
};

/** Plan prices: keep in step with src/components/PricingSection.jsx */
export const FAQ = [
  {
    question: 'Does BuildProPilot recommend contractors?',
    answer: 'No. You choose who to hire. This tool helps you collect and check the documents of the people you picked.',
  },
  {
    question: 'Does this replace checking a license?',
    answer:
      'No. Look up the license number with your state or city as well. Rules are different from place to place, and the local office has the latest status.',
  },
  {
    question: 'What if the names do not match?',
    answer:
      'Ask the contractor why. A business can have a legal name and a trade name. Get the answer in writing, and make sure the insurance covers the company on your contract.',
  },
  {
    question: 'Which plan includes insurance tracking?',
    answer:
      'The Brokerage plan, which is $99 a month or $948 for a year. The $19 Homeowner plan and the Pro Agent plan do not include it.',
  },
];
