/**
 * All text and sample data for the Daily logs page.
 * The sample week matches src/features/daily-briefing/data.js.
 */
import { PRICE_QUESTION } from '@/config/homeownerTools';

export const HERO = {
  label: 'Daily logs for homeowners',
  title: ['See the work', 'you missed today.'],
  text: 'You cannot be home all day. Daily logs show what the crew finished, what they found behind the walls, and what they plan to do next.',
};

/** `installed` lists the kitchen parts (see KitchenBlueprint) in place at the end of the day. `progress` is a percentage. */
export const DAYS = [
  {
    id: 'mon',
    day: 'Monday',
    progress: 15,
    work: 'Old cabinets removed',
    crew: '3 people',
    status: 'Done',
    tone: 'done',
    installed: ['room', 'window'],
    note: 'We took out the old cabinets and the counter, and shut off the water at the sink. The walls behind are in good shape. Everything is swept and the hallway is covered.',
    found: 'Nothing unusual',
    next: 'Check that the floor is level',
  },
  {
    id: 'tue',
    day: 'Tuesday',
    progress: 20,
    work: 'Floor checked',
    crew: '2 people',
    status: 'Problem found',
    tone: 'problem',
    installed: ['room', 'window'],
    unevenFloor: true,
    note: 'We put a level on the floor before bringing anything in. It dips along the sink wall. New cabinets would lean and the counter could crack, so we stopped here and sent a repair quote.',
    found: 'Uneven floor along the sink wall',
    next: 'Wait for your answer on the repair',
  },
  {
    id: 'wed',
    day: 'Wednesday',
    progress: 35,
    work: 'Floor leveled',
    crew: '2 people',
    status: 'Done',
    tone: 'done',
    installed: ['room', 'window'],
    note: 'You approved the repair this morning, so we poured the leveling mix before lunch. We checked it again at the end of the day and it is flat from wall to wall.',
    found: 'Nothing unusual',
    next: 'Receive the cabinets',
  },
  {
    id: 'thu',
    day: 'Thursday',
    progress: 60,
    work: 'Base cabinets set',
    crew: '3 people',
    status: 'Done',
    tone: 'done',
    installed: ['room', 'window', 'base-cabinets'],
    note: 'The delivery came in the morning. We counted every box and found no damage. The base cabinets are in place and screwed to the wall.',
    found: 'Nothing missing from the delivery',
    next: 'Hang the wall cabinets',
  },
  {
    id: 'fri',
    day: 'Friday',
    progress: 80,
    work: 'Wall cabinets and counter in',
    crew: '3 people',
    status: 'Done',
    tone: 'done',
    installed: ['room', 'window', 'base-cabinets', 'wall-cabinets', 'counter'],
    note: 'All the wall cabinets are up and the doors line up. The counter went in after lunch. Please do not put weight on it until Monday.',
    found: 'One handle is missing, a new one is ordered',
    next: 'Start the tile on Monday',
  },
];

export const REPAIR = { cost: 850, reserve: 3000 };

export const PARTS_OF_A_LOG = [
  {
    icon: 'Check',
    title: 'What got done',
    text: 'One or two sentences about the finished work, so you can compare the day with the plan.',
  },
  {
    icon: 'ScanLine',
    title: 'Photos',
    text: 'Pictures of the work before it is covered. They are the only way to see pipes and wires again once the wall is closed.',
  },
  {
    icon: 'TriangleAlert',
    title: 'What they found',
    text: 'Surprises are normal in an older home. What matters is that you hear about them the same day, with a photo and a price.',
  },
  {
    icon: 'Users',
    title: 'Who was there',
    text: 'The number of people on site helps explain a slow day and makes hourly invoices easier to check.',
  },
  {
    icon: 'ArrowRight',
    title: 'What comes next',
    text: 'The plan for tomorrow tells you if someone has to be home, or if a room will be closed.',
  },
];

export const SIGNUP = {
  title: 'Never wonder what happened today.',
  text: 'Add your project before the work starts. When the crew arrives, there is already one place for their notes, photos and questions.',
  points: [
    'A clear note for each working day',
    'Problems shown with a photo and a price',
    'A full record to keep after the last payment',
  ],
};

export const FAQ = [
  {
    question: 'Who writes the daily log?',
    answer:
      'Your contractor or someone on the crew. A few sentences and some photos at the end of the day are enough.',
  },
  {
    question: 'Why keep the logs after the job is done?',
    answer:
      'They show what is behind your walls and when it was installed. That helps with a later repair, a warranty question or the sale of the home.',
  },
  {
    question: 'Are these photos of a real kitchen?',
    answer:
      'No. The page uses drawings of a sample kitchen in place of photos. The names, notes and amounts are samples too.',
  },
  PRICE_QUESTION,
];
