import { formatPrice, getPlan, NO_PLAN_NOTE } from '@/config/plans';

/** "Which one is me?" rows. `plan` is an id from src/config/plans.js */
export const SITUATIONS = [
  {
    plan: 'homeowner',
    title: 'I am building or renovating my own home',
    why: 'You have one project and want it to go well. You get a visual roadmap of the build, and you can ask Pilot when something is unclear.',
  },
  {
    plan: 'lite',
    title: 'I build alone and look at a few deals',
    why: 'You compare deals before you commit. Bid-out tools help you collect prices, with a limited number of active deals and lower AI usage.',
  },
  {
    plan: 'pro',
    title: 'I run several developments at once',
    why: 'You need the numbers and the schedule for every deal in one place. There is no limit on deals, and your team can have their own seats.',
  },
  {
    plan: 'enterprise',
    title: 'My company needs its own setup',
    why: 'You want tools made for the way your team works. We build out the platform with you, and one success partner stays with your account.',
  },
];

export const SIGNUP = {
  title: 'Begin with the home you have.',
  text: 'Create your account, add your project and see the build laid out step by step.',
  points: ['One place for your project', 'A visual roadmap of the build', 'Pilot to ask when you are unsure'],
};

const homeowner = getPlan('homeowner');
const lite = getPlan('lite');
const pro = getPlan('pro');
const enterprise = getPlan('enterprise');

export const FAQ = [
  {
    question: 'Do I need a plan to order one service?',
    answer: `No. ${NO_PLAN_NOTE} Send us a message and tell us what you need.`,
  },
  {
    question: 'What is the difference between Lite and Pro?',
    answer: `Lite is ${formatPrice(lite.monthly)} a month, with limited active deals and lower AI usage caps. Pro is ${formatPrice(pro.monthly)} a month, with unlimited deals, full underwriting and pro-forma, estimates and schedules, team seats and priority Pilot AI.`,
  },
  {
    question: 'What is the setup fee on Enterprise?',
    answer: `Enterprise has a ${formatPrice(enterprise.setup)} setup fee on top of ${formatPrice(enterprise.monthly)} a month. This plan includes custom AI tools and a platform build-out with our team.`,
  },
  {
    question: 'I am renovating one home. Which plan fits?',
    answer: `The Homeowner plan. It covers 1 active project for ${formatPrice(homeowner.monthly)} a month.`,
  },
];
