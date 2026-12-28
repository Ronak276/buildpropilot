import { formatPrice, getPlan } from './plans';

/**
 * The 9 homeowner tools, in menu order.
 * - featureIndex: position in src/data/features.js (the home page demo)
 * - icon: a name from src/components/Icon.jsx
 * - ready: set to true once the tool's page exists in src/app/router.jsx
 */
export const HOMEOWNER_TOOLS = [
  { slug: 'project-roadmap', name: 'Project roadmap', icon: 'Sun', featureIndex: 16, ready: true },
  { slug: 'bid-comparison', name: 'Bid comparison', icon: 'Wallet', featureIndex: 12, ready: true },
  { slug: 'permit-tracker', name: 'Permit tracker', icon: 'ClipboardList', featureIndex: 13, ready: true },
  { slug: 'payment-schedule', name: 'Payment schedule', icon: 'ChartColumn', featureIndex: 14, ready: true },
  { slug: 'daily-briefing', name: 'Daily briefing', icon: 'Sun', featureIndex: 1, ready: true },
  { slug: 'daily-logs', name: 'Daily logs', icon: 'ClipboardList', featureIndex: 4, ready: true },
  { slug: 'questions-approvals', name: 'Questions & approvals', icon: 'MessagesSquare', featureIndex: 5, ready: true },
  { slug: 'contractor-onboarding', name: 'Contractor onboarding', icon: 'ShieldCheck', featureIndex: 6, ready: true },
  { slug: 'change-orders', name: 'Change orders', icon: 'Files', featureIndex: 8, ready: true },
];

export function getTool(slug) {
  return HOMEOWNER_TOOLS.find((tool) => tool.slug === slug);
}

/** Path of the finished page for a home page demo, or null if it is not built yet. */
export function getToolPagePath(featureIndex) {
  const tool = HOMEOWNER_TOOLS.find((t) => t.featureIndex === featureIndex && t.ready);
  return tool ? `/homeowners/${tool.slug}` : null;
}

/** Same question on every tool page. The price comes from src/config/plans.js */
export const PRICE_QUESTION = {
  question: 'What does it cost?',
  answer: `The Homeowner plan is ${formatPrice(getPlan('homeowner').monthly)} a month and covers 1 active project.`,
};
