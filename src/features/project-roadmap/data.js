/** All text and sample data for the Project roadmap page. */
import { PRICE_QUESTION } from '@/config/homeownerTools';

export const HERO = {
  label: 'Project roadmap for homeowners',
  title: ['See where your', 'remodel stands.'],
  text: 'Project roadmap puts the milestones, photos and inspections for your home project on one timeline.',
};

/**
 * Steps of the scroll story. `at` is the scroll position (0 to 1) where the step starts.
 * `drawing` is how finished the kitchen looks when the steps are shown as a plain list.
 */
export const STORY_STEPS = [
  {
    name: 'Planning',
    at: 0.12,
    title: 'Start from one plan',
    text: 'The drawings, budget and bids stay together, so every contractor prices the same kitchen.',
    drawing: { build: 0, finish: 0 },
  },
  {
    name: 'Permits',
    at: 0.34,
    title: 'Know when the permit moves',
    text: 'Follow the application from submitted to issued, and hold the start date until it is approved.',
    drawing: { build: 0, finish: 0 },
  },
  {
    name: 'Work',
    at: 0.56,
    title: 'Watch the kitchen go in',
    text: 'Each finished stage adds its photos and inspection to the timeline, even when you are not home.',
    drawing: { build: 0.72, finish: 0 },
  },
  {
    name: 'Finish',
    at: 0.8,
    title: 'Finish with nothing left open',
    text: 'The last inspection and the last payment sit side by side, so you can see when the job is done.',
    drawing: { build: 1, finish: 1 },
  },
];

/** Small card on the drawing, one per step. The first is shown with the hero text. */
export const STATUS_CARDS = [
  { icon: 'House', title: 'Maple Lane kitchen', text: 'Sample project' },
  { icon: 'Layers', title: 'Plan agreed', text: 'Budget set at $35,000' },
  { icon: 'Clock', title: 'Permit under review', text: 'Work is on hold' },
  { icon: 'ClipboardList', title: 'Kitchen going in', text: 'Photos added to the timeline' },
  { icon: 'ShieldCheck', title: 'Final inspection passed', text: 'Ready for the last payment' },
];

export const PERMIT_ISSUED_CARD = {
  icon: 'Check',
  title: 'Permit issued',
  text: 'The crew can be booked',
};

/** Sample project phases. `weeks` is [first week, last week] on the 8-week chart. */
export const PHASES = [
  {
    id: 'planning',
    name: 'Planning',
    status: 'Complete',
    tone: 'success',
    weeks: [1, 2],
    summary: 'The plan and the budget are agreed.',
    tasks: [
      { label: 'Kitchen drawings approved', done: true },
      { label: 'Contractor bids compared', done: true },
      { label: 'Budget set at $35,000', done: true },
    ],
    inspection: 'None in this phase',
    waitingOn: 'Nothing',
  },
  {
    id: 'permits',
    name: 'Permits',
    status: 'Under review',
    tone: 'warning',
    weeks: [3, 4],
    summary: 'The city has the plans and is reviewing them.',
    tasks: [
      { label: 'Kitchen plans submitted', done: true },
      { label: 'Plan review finished', done: false },
      { label: 'Permit issued', done: false },
    ],
    inspection: 'None until the permit is issued',
    waitingOn: 'The plan reviewer',
  },
  {
    id: 'work',
    name: 'Work',
    status: 'Pending approval',
    tone: 'muted',
    weeks: [5, 8],
    summary: 'The crew is not booked yet. The permit comes first.',
    tasks: [
      { label: 'Old cabinets removed', done: false },
      { label: 'Plumbing and electrical inspected', done: false },
      { label: 'New cabinets and counters installed', done: false },
    ],
    inspection: 'Plumbing and electrical',
    waitingOn: 'The permit',
  },
];

export const WEEK_COUNT = 8;

export const ANSWER_CARDS = [
  {
    question: 'What is finished?',
    answer: 'Planning',
    text: 'Three of three planning tasks are ticked off, including the $35,000 budget.',
    className: 'bg-linear-135 from-[#eef0ff] to-[#dcdfff] text-foreground',
    rows: [
      ['Drawings', 'Approved'],
      ['Contractor bids', 'Compared'],
      ['Budget', '$35,000'],
    ],
  },
  {
    question: 'What is holding us up?',
    answer: 'Plan review',
    text: 'The city is still reviewing the drawings. The crew cannot be booked until the permit is issued.',
    className: 'bg-linear-145 from-[#1b2a6b] to-[#0c1937] text-white',
    rows: [
      ['Kitchen plans', 'Submitted'],
      ['Plan review', 'In progress'],
      ['Permit', 'Not yet issued'],
    ],
  },
  {
    question: 'What happens after that?',
    answer: 'Work begins',
    text: 'Demolition is the first job. The plumbing and electrical inspection follows it.',
    className: 'bg-linear-115 from-[#3d55fb] to-[#6b3fe0] text-white',
    rows: [
      ['Book the crew', 'After the permit'],
      ['Demolition', 'First job'],
      ['Plumbing and electrical', 'Inspection'],
    ],
  },
];

/** `phase` is the id of the phase in PHASES that the answer comes from. */
export const PILOT_QUESTIONS = [
  {
    question: 'What still needs attention?',
    phase: 'permits',
    answer: [
      'Permit review is the next milestone.',
      'Confirm approval before booking any work.',
    ],
  },
  {
    question: 'Can I book the crew?',
    phase: 'permits',
    answer: [
      'Not yet. The permit has not been issued.',
      'You can ask the contractor which weeks they have open.',
    ],
  },
  {
    question: 'When is the first inspection?',
    phase: 'work',
    answer: [
      'Plumbing and electrical come first, during the work phase.',
      'There is no date until the permit is issued.',
    ],
  },
];

/** Two short lines. The second is shown in blue to purple. */
export const STATEMENT = ['No more guessing', 'what comes next.'];

export const RELATED_TOOLS = [
  'permit-tracker',
  'payment-schedule',
  'daily-logs',
  'questions-approvals',
  'change-orders',
];

export const FAQ = [
  {
    question: 'Is Maple Lane a real project?',
    answer: 'No. It is a sample kitchen remodel that shows how the roadmap works.',
  },
  {
    question: 'Does the roadmap apply for my permit?',
    answer:
      'No. You or your contractor submit the application to the city. The roadmap tracks its status next to the rest of the project.',
  },
  {
    question: 'Can I use it for an addition or a backyard home?',
    answer:
      'Yes. The Homeowner plan covers a kitchen remodel, an addition or a backyard ADU on one property.',
  },
  PRICE_QUESTION,
];
