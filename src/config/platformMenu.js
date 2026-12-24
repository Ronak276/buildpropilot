import { FEATURES } from '@/data/features';
import { HOMEOWNER_TOOLS } from './homeownerTools';

/**
 * Real estate agent tools have no pages of their own yet. Their links open the
 * example on the home page (see `state.feature` in HomePage.jsx).
 * When a page is ready, add `to: '/agents/...'` to its line here.
 */
const AGENT_TOOLS = [
  { featureIndex: 10, to: '/agents/address-and-zoning' },
  { featureIndex: 11, to: '/agents/build-options' },
  { featureIndex: 2, to: '/agents/property-feasibility' },
  { featureIndex: 17, to: '/agents/cost-and-return-analysis' },
  { featureIndex: 15, to: '/agents/property-shortlist' },
  { featureIndex: 0, to: '/agents/document-analysis' },
  { featureIndex: 3, to: '/agents/renovation-estimates' },
  { featureIndex: 7, to: '/agents/listing-schedule' },
  { featureIndex: 9, to: '/agents/property-reports' },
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
