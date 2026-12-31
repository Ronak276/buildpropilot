/** All text and sample data for the Questions & approvals page. */
import { PRICE_QUESTION } from '@/config/homeownerTools';

export const HERO = {
  label: 'Questions and approvals for homeowners',
  title: ['Contractor questions and', 'approvals in one place'],
  text: 'Contractor questions and product samples arrive in one place, with the details you need to answer. Check first, approve once, and the order is clear to everyone.',
};

/** `look` is the CSS background of one tile on the wall. */
export const TILES = [
  {
    id: 'porcelain',
    name: 'Matte porcelain',
    text: 'Hides water marks and is easy to wipe clean.',
    look: { background: 'linear-gradient(135deg, #f0eefb, #d9d5ee)' },
  },
  {
    id: 'ceramic',
    name: 'Glossy ceramic',
    text: 'Reflects light, so a dark kitchen feels brighter.',
    look: {
      background:
        'linear-gradient(128deg, #6f76ff 0%, #474efa 38%, #a5aaff 47%, #555cfb 56%, #3a41da 100%)',
    },
  },
  {
    id: 'terrazzo',
    name: 'Terrazzo',
    text: 'Every tile looks a little different. Ask to see several.',
    look: {
      backgroundColor: '#f6f1ea',
      backgroundImage: [
        'radial-gradient(ellipse 9% 6% at 18% 22%, #7a5cf0 98%, #0000)',
        'radial-gradient(ellipse 6% 9% at 68% 14%, #e59b72 98%, #0000)',
        'radial-gradient(ellipse 11% 7% at 46% 52%, #8b93b5 98%, #0000)',
        'radial-gradient(ellipse 6% 6% at 84% 46%, #424afa 98%, #0000)',
        'radial-gradient(ellipse 8% 10% at 22% 74%, #e3b75f 98%, #0000)',
        'radial-gradient(ellipse 9% 6% at 72% 80%, #6d76a0 98%, #0000)',
        'radial-gradient(ellipse 5% 5% at 48% 88%, #7a5cf0 98%, #0000)',
      ].join(','),
    },
  },
];

export const QUESTIONS = [
  {
    id: 'sink',
    title: 'Where does the sink go?',
    from: 'Plumber',
    due: 'Today',
    message:
      'The drawing shows the sink under the window, but the fixture list puts it 8 inches to the left. I need one answer before I run the pipes.',
    detail: 'Moving the sink after the pipes are in means opening the wall again.',
    options: ['Under the window', '8 inches to the left'],
    reply: 'Thanks. I will run the pipes for that spot tomorrow morning.',
  },
  {
    id: 'outlets',
    title: 'How high should the outlets be?',
    from: 'Electrician',
    due: 'Tomorrow',
    message:
      'The outlets above the counter can sit just over the backsplash or halfway up the wall. Which do you prefer?',
    detail: 'Think about what stays on the counter. A toaster can hide a low outlet.',
    options: ['Over the backsplash', 'Halfway up the wall'],
    reply: 'Got it. I will mark the height on the wall so you can see it before I cut.',
  },
  {
    id: 'handles',
    title: 'Which handles should we order?',
    from: 'Cabinet maker',
    due: 'Friday',
    message:
      'The brushed nickel handles you chose are out of stock for three weeks. The black ones in the same shape are ready to ship.',
    detail: 'Waiting does not hold up the cabinets. The handles go on last.',
    options: ['Wait for nickel', 'Order the black ones'],
    reply: 'Noted. I will update the order and send you the new delivery date.',
  },
];

export const CHECKS = [
  {
    title: 'Look at it in your own kitchen',
    text: 'Colors change with the light. Hold the sample next to your counter in the morning and again in the evening.',
  },
  {
    title: 'Match the name and the number',
    text: 'Two finishes can have almost the same name. The product number on the sample should be the one on the order.',
  },
  {
    title: 'Ask what happens if you wait',
    text: 'Some answers can take a week. Others stop the crew. The due date tells you which one you are looking at.',
  },
  {
    title: 'Keep the answer in writing',
    text: 'A yes in the hallway is easy to forget. A saved answer shows what was agreed, by whom and when.',
  },
];

export const SIGNUP = {
  title: 'Give every question one home.',
  text: 'Add your project and send your contractor there with questions. You will always know what is waiting for you, and what you already decided.',
  points: [
    'Questions and samples in one list',
    'A due date on everything that needs you',
    'Every answer saved with the project',
  ],
};

export const FAQ = [
  {
    question: 'What is an RFI?',
    answer:
      'RFI is short for request for information. It is the formal name for a question a contractor asks before going on with the work.',
  },
  {
    question: 'What is a submittal?',
    answer:
      'A submittal is a sample, photo or data sheet of a product. You approve it before the contractor orders the real thing.',
  },
  {
    question: 'Can I change my mind after approving?',
    answer:
      'Tell your contractor right away. If the product has not been ordered, a change is usually simple. After that it may add cost or time, and it should become a change order.',
  },
  PRICE_QUESTION,
];
