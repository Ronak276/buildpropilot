import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { Icon } from '@/components/Icon';
import { getTool, getToolPagePath, HOMEOWNER_TOOLS } from '@/config/homeownerTools';

/** Links to three finished tool pages. Pass `slugs` to choose them; otherwise the first three are shown. */
export function MoreTools({ current, slugs }) {
  const tools = slugs
    ? slugs.map(getTool)
    : HOMEOWNER_TOOLS.filter((tool) => tool.ready && tool.slug !== current).slice(0, 3);

  return (
    <nav aria-label="More homeowner tools" className="border-t">
      <ul className="tp-shell grid md:grid-cols-3 md:divide-x">
        {tools.map((tool) => (
          <li key={tool.slug} className="group max-md:border-b max-md:last:border-b-0">
            <Link
              to={getToolPagePath(tool.featureIndex)}
              className="flex items-center gap-4 py-8 text-lg font-semibold tracking-tight transition-colors hover:text-primary md:px-8 md:group-first:pl-0 md:group-last:pr-0"
            >
              <Icon name={tool.icon} className="size-5.5 text-primary" />
              {tool.name}
              <ChevronRight className="ml-auto size-5" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
