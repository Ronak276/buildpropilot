import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { PlatformMenu } from '@/components/PlatformMenu';
import { Button } from '@/components/ui/button';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/lib/utils';

/** Same menu as the home page. Section links open the home page at that section. */
const LINKS = [
  { label: 'Daily briefing', to: '/homeowners/daily-briefing' },
  { label: 'Pricing', to: '/#pricing' },
  { label: 'FAQ', to: '/#faq' },
  { label: 'Contact', to: '/contact' },
];

export function ToolNavbar() {
  const [open, setOpen] = useState(false);
  const compactMenu = !useMediaQuery('(min-width: 1024px)'); // Tailwind's lg

  return (
    <header className="sticky top-0 z-40 border-b bg-white">
      <nav
        aria-label="Main"
        className="tp-shell flex h-[79px] items-center justify-between gap-4"
        onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
      >
        <Link to="/" className="max-lg:mr-auto">
          <img
            src="/buildpropilot-logo.svg"
            alt="BuildProPilot home"
            className="w-[clamp(125px,39vw,154px)] lg:w-[187px]"
          />
        </Link>
        <div
          id="tool-menu"
          data-lenis-prevent={compactMenu || undefined}
          onClick={() => setOpen(false)}
          className={cn(
            'absolute inset-x-0 top-full border-b bg-white px-[6%] py-3 shadow-[0_10px_40px_#12214422] max-lg:max-h-[calc(100svh-80px)] max-lg:overflow-y-auto lg:static lg:flex lg:gap-[2.4vw] lg:border-0 lg:p-0 lg:shadow-none',
            open ? 'grid' : 'hidden'
          )}
        >
          <PlatformMenu compact={compactMenu} />
          {LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="py-3 text-[15px] font-medium tracking-tight transition-colors hover:text-primary lg:py-2"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Button asChild className="h-12 bg-foreground px-4 text-[15px] hover:bg-foreground/90 sm:px-6">
          <Link to="/contact">
            Book a demo <ArrowUpRight aria-hidden="true" className="max-sm:hidden" />
          </Link>
        </Button>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="tool-menu"
          aria-label="Menu"
          className="grid size-10 place-items-center lg:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
}
