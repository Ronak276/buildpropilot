import { FEATURES } from '@/data/features';
import { HOMEOWNER_TOOLS } from './homeownerTools';

/** The 9 real estate agent pages. featureIndex: position in src/data/features.js (name and icon). */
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
    text: 'Check a property and share the numbers.',
    links: AGENT_TOOLS.map(({ featureIndex, to }) => ({
      name: FEATURES[featureIndex][1],
      icon: FEATURES[featureIndex][0],
      to,
    })),
  },
];
