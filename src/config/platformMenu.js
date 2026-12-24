import { FEATURES } from '@/data/features';
import { HOMEOWNER_TOOLS } from './homeownerTools';

/**
 * Real estate agent tools have no pages of their own yet. Their links open the
 * example on the home page (see `state.feature` in HomePage.jsx).
 * When a page is ready, add `to: '/agents/...'` to its line here.
 */
const AGENT_TOOLS = [
  { featureIndex: 10 },
  { featureIndex: 11 },
  { featureIndex: 2 },
  { featureIndex: 17 },
  { featureIndex: 15 },
  { featureIndex: 0 },
  { featureIndex: 3 },
  { featureIndex: 7 },
  { featureIndex: 9 },
];

/** The two groups in the Platform menu. */
export const PLATFORM_MENU = [
  {
    id: 'homeowners',
    title: 'For homeowners',
    text: 'Plan the remodel and follow the work.',
    links: HOMEOWNER_TOOLS.filter((tool) => tool.ready).map((tool) => ({
      name: tool.name,
      icon: tool.icon,
      to: `/homeowners/${tool.slug}`,
    })),
  },
  {
    id: 'agents',
    title: 'For real estate agents',
    text: 'Live examples on the home page.',
    links: AGENT_TOOLS.map(({ featureIndex, to }) => ({
      name: FEATURES[featureIndex][1],
      icon: FEATURES[featureIndex][0],
      to: to ?? '/',
      state: to ? undefined : { feature: featureIndex, keepScroll: true },
    })),
  },
];
