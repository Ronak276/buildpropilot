import { Link } from 'react-router';
import { getToolPagePath, HOMEOWNER_TOOLS } from '@/config/homeownerTools';

export function ToolFooter() {
  return (
    <footer className="bg-linear-120 from-[#f1f8ff] to-[#d6dbff]">
      <div className="tp-shell grid gap-10 pt-16 pb-14 md:grid-cols-[1fr_2fr]">
        <div>
          <img src="/buildpropilot-logo.svg" alt="BuildProPilot" width={325} height={66} className="w-[187px] h-auto" />
          <p className="mt-4 max-w-xs text-[15px] text-muted-foreground">
            Property insights and renovation planning for homeowners and real estate agents.
          </p>
        </div>
        <div>
          <h2 className="font-semibold">For homeowners</h2>
          <ul className="mt-3 grid gap-x-8 text-[15px] text-muted-foreground sm:grid-cols-2 lg:grid-cols-3">
            {HOMEOWNER_TOOLS.map((tool) => {
              const path = getToolPagePath(tool.featureIndex);
              return (
                <li key={tool.slug} className="py-2">
                  {path ? (
                    <Link to={path} className="font-medium text-foreground hover:text-primary">
                      {tool.name}
                    </Link>
                  ) : (
                    `${tool.name} (coming soon)`
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      {/* Bottom space keeps the text clear of the progress ring and chat button */}
      <div className="tp-shell flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-[#c3caec] pt-6 pb-28 text-sm text-muted-foreground">
        <span>© 2026 BuildProPilot. All rights reserved.</span>
      </div>
    </footer>
  );
}
