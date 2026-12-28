import { CalendarCheck, FileText, Home, Scale } from 'lucide-react';

/**
 * Customer reviews on the home page (ReviewsSection.jsx).
 *
 * TODO before going live: these four are placeholders, not real customers.
 * Replace quote, name and role with real reviews. Add `rating: 5` only when the
 * customer gave that rating.
 */
export const REVIEWS = [
  {
    id: 'bids',
    icon: Scale,
    topic: 'Comparing contractor bids',
    quote:
      'I had three bids and no idea why they were so far apart. Seeing them line by line made the choice easy.',
    name: 'Customer name',
    role: 'Homeowner, kitchen remodel',
    tool: { label: 'Bid comparison', to: '/homeowners/bid-comparison' },
  },
  {
    id: 'feasibility',
    icon: Home,
    topic: 'Answering a buyer’s question',
    quote:
      'A buyer asked if they could add a second unit. I had a clear answer to share before the next showing.',
    name: 'Customer name',
    role: 'Real estate agent',
    tool: { label: 'Property feasibility', to: '/agents/property-feasibility' },
  },
  {
    id: 'logs',
    icon: CalendarCheck,
    topic: 'Following work on site',
    quote:
      'I could see what was done each day without standing at the site. That took a lot of stress away.',
    name: 'Customer name',
    role: 'Homeowner, home addition',
    tool: { label: 'Daily logs', to: '/homeowners/daily-logs' },
  },
  {
    id: 'reports',
    icon: FileText,
    topic: 'Sharing reports with clients',
    quote:
      'My clients get one clean report instead of five attachments. The calls are shorter and the questions are better.',
    name: 'Customer name',
    role: 'Brokerage team lead',
    tool: { label: 'Property reports', to: '/agents/property-reports' },
  },
];
