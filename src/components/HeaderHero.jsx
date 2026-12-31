import { useState } from 'react';
import { Link } from 'react-router';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { HeroHouse } from './HeroHouse';
import { Icon } from './Icon';
import { PlatformMenu } from './PlatformMenu';

export function HeaderHero({
  reducedMotion,
  onToggleMotion,
  onOpenDemo,
  onOpenContact,
  onOpenSignup,
  onOpenTour,
  onOpenFeature,
  onSubmitAddress,
  parcelInputRef,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const compactMenu = useMediaQuery('(max-width: 950px)'); // same width as #menu in main.css
  const [address, setAddress] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = address.trim();
    if (!trimmed) {
      parcelInputRef.current?.focus();
      return;
    }
    onSubmitAddress(trimmed);
  };

  return (
    <header id="top">
      <HeroHouse reducedMotion={reducedMotion} />

      <nav>
        <a className="brand shrink-0" href="#top">
          <img className="pilotLogo" src="/buildpropilot-logo.svg" alt="BuildProPilot" width={325} height={66} />
        </a>
        <div
          id="links"
          className={menuOpen ? 'open' : undefined}
          onClick={() => setMenuOpen(false)}
        >
          <PlatformMenu compact={compactMenu} />
          <Link to="/homeowners/daily-briefing">Daily briefing</Link>
          <Link to="/pricing">Pricing</Link>
          <a href="#faq">FAQ</a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onOpenContact();
            }}
          >
            Contact
          </a>
          <a
            href="/signup"
            className="sm:hidden font-semibold text-[#424afa]"
            onClick={(e) => {
              e.preventDefault();
              onOpenSignup();
            }}
          >
            Create your account →
          </a>
        </div>
        <div className="flex items-center gap-2 max-[950px]:ml-auto">
          <a
            href="/signup"
            className="group hidden sm:inline-flex h-8 items-center gap-1.5 bg-linear-90 from-[#424afa] to-[#7940ef] px-3 text-[12.5px] font-semibold whitespace-nowrap text-white shadow-[0_4px_14px_#414bf933] hover:text-white hover:brightness-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
            onClick={(e) => {
              e.preventDefault();
              onOpenSignup();
            }}
          >
            Create your account
            <Icon name="ArrowRight" className="size-3.5! transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <button className="navcta demo max-[950px]:ml-0! whitespace-nowrap" onClick={onOpenDemo}>
            Book a demo <Icon name="ArrowUpRight" />
          </button>
        </div>
        <button
          id="menu"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <Icon name="Menu" />
        </button>
      </nav>

      <div className="copy">
        <small>
          <Icon name="Sparkles" /> AI for homeowners &amp; real estate agents
        </small>
        <h1>
          Check zoning, buildable space and <em>renovation costs</em> for any address
        </h1>
        <p>Model what you could build, estimate renovation costs, and request a feasibility report.</p>
        <form className="lookup" onSubmit={handleSubmit}>
          <Icon name="ScanLine" />
          <input
            ref={parcelInputRef}
            id="parcel"
            type="text"
            aria-label="Property address"
            placeholder="Enter property address"
            autoComplete="off"
            maxLength={250}
            required
            pattern=".*\S.*"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          <button className="primary" id="analyze">
            Get sample report <Icon name="ArrowRight" />
          </button>
        </form>
      </div>

      <a className="down" href="#platform">
        <Icon name="ArrowDown" /> Scroll to explore
      </a>

      <button
        id="pause"
        aria-label={reducedMotion ? 'Play motion' : 'Pause motion'}
        onClick={onToggleMotion}
      >
        {reducedMotion ? '▶' : 'Ⅱ'}
      </button>
    </header>
  );
}
