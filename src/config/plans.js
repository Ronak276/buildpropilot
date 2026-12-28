/**
 * The plans we sell. The home page, /pricing and every FAQ read from this file,
 * so a price only has to be changed here.
 * - setup: added once, on top of the monthly price
 * - look: button style ('light' | 'gradient' | 'dark')
 */
export const PLANS = [
  {
    id: 'homeowner',
    name: 'Homeowner',
    text: 'For owners building or renovating a single home.',
    monthly: 49.99,
    features: ['1 active project', 'Pilot chat guidance', 'Visual build roadmap', 'Marketplace ordering'],
    cta: { label: 'Get started', to: '/signup' },
    look: 'light',
  },
  {
    id: 'lite',
    name: 'Lite',
    text: 'For solo builders and small operators evaluating deals.',
    monthly: 149,
    features: ['Limited active deals', 'Bid-out tools', 'Lower AI usage caps', 'Marketplace ordering'],
    cta: { label: 'Start with Lite', to: '/signup' },
    look: 'light',
  },
  {
    id: 'pro',
    name: 'Pro',
    text: 'For active developers running a full pipeline.',
    monthly: 499,
    popular: true,
    features: [
      'Unlimited deals',
      'Full underwriting & pro-forma',
      'Estimates & schedules',
      'Team seats',
      'Priority Pilot AI',
    ],
    cta: { label: 'Go Pro', to: '/signup' },
    look: 'gradient',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    text: 'For teams that need custom tooling and hands-on build-out.',
    monthly: 1000,
    setup: 5000,
    features: [
      'Everything in Pro',
      'Custom AI tools',
      'Platform build-out with our team',
      'Dedicated success partner',
      'SSO & advanced controls',
    ],
    cta: { label: 'Talk to sales', to: '/contact' },
    look: 'dark',
  },
];

export const NO_PLAN_NOTE = 'Individual services can always be ordered without a subscription.';

export function getPlan(id) {
  return PLANS.find((plan) => plan.id === id);
}

/** $49.99, $149, $1,000: cents only when there are any. */
export function formatPrice(value) {
  const whole = Math.abs(value - Math.round(value)) < 0.005;
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  });
}
