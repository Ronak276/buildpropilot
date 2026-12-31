import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { PlatformMenu } from '@/components/PlatformMenu';
import { Button } from '@/components/ui/button';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/lib/utils';

/** Same menu as the home page. Section links open the home page at that section. */
const LINKS = [
  { label: 'Daily briefing', to: '/homeowners/daily-briefing' },
  { label: 'Pricing', to: '/pricing' },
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
        className="tp-shell flex h-16 items-center justify-between gap-4"
        onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
      >
        <Link to="/" className="shrink-0 max-lg:mr-auto">
          <img
            src="/buildpropilot-logo.svg"
            alt="BuildProPilot home"
            width={325}
            height={66}
            className="h-7 w-auto"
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
              className="whitespace-nowrap py-3 text-[15px] font-medium tracking-tight transition-colors hover:text-primary lg:py-2"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/signup"
            className="py-3 text-[15px] font-semibold text-primary sm:hidden"
          >
            Create your account →
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/signup"
            className="group hidden sm:inline-flex h-8 items-center gap-1.5 bg-linear-90 from-[#424afa] to-[#7940ef] px-3 text-[12.5px] font-semibold whitespace-nowrap text-white shadow-[0_4px_14px_#414bf933] hover:text-white hover:brightness-110"
          >
            Create your account
            <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Button asChild className="h-8 bg-foreground px-3 text-[12.5px] whitespace-nowrap hover:bg-foreground/90">
            <Link to="/contact">
              Book a demo <ArrowUpRight aria-hidden="true" className="size-3.5 max-sm:hidden" />
            </Link>
          </Button>
        </div>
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
