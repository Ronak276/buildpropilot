import { useEffect, useState } from 'react';
import { PlatformMenu } from './PlatformMenu';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { Footer } from './FaqAndFooter';
import { AGENT_CATEGORIES, AGENT_FAQS } from '../data/agentPages';
import { Icon } from './Icon';

export function AgentPageShell({
  activeSlug,
  onBack,
  onOpenContact,
  onOpenSignup,
  onOpenDemo,
  onJumpToFeature,
  onSubmitAddress,
  children,
}) {
  const [quickAddress, setQuickAddress] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const compactMenu = !useMediaQuery('(min-width: 1024px)');
  const current =
    AGENT_CATEGORIES.find((c) => c.slug === activeSlug) || AGENT_CATEGORIES[0];
  const faqs = AGENT_FAQS[activeSlug] || [];

  useEffect(() => {
    document.title = `${current.title} — Real estate agents | BuildProPilot`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [current.title]);

  const handleCtaSubmit = (e) => {
    e.preventDefault();
    const trimmed = quickAddress.trim();
    if (trimmed) {
      onSubmitAddress(trimmed);
    } else {
      onOpenSignup();
    }
  };

  return (
    <div className="agentPage">
      <div className="agentNavWrap">
        <nav className="agentNav" aria-label="Main">
          <a
            className="brand"
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
          >
            <img
              className="pilotLogo"
              src="/buildpropilot-logo.svg"
              alt="BuildProPilot"
            />
          </a>
          <div
            id="links"
            className={menuOpen ? 'open' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            <PlatformMenu compact={compactMenu} />
            <a
              href="/#workflow"
              onClick={(e) => {
                e.preventDefault();
                onBack();
              }}
            >
              Daily briefing
            </a>
            <a
              href="/#pricing"
              onClick={(e) => {
                e.preventDefault();
                onBack();
              }}
            >
              Pricing
            </a>
            <a
              href="/#faq"
              onClick={(e) => {
                e.preventDefault();
                onBack();
              }}
            >
              FAQ
            </a>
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
          <div className="flex shrink-0 items-center gap-2 max-[950px]:ml-auto">
            <a
              href="/signup"
              className="group hidden sm:inline-flex h-8 items-center gap-1.5 bg-linear-90 from-[#424afa] to-[#7940ef] px-3 text-[12.5px] font-semibold whitespace-nowrap text-white shadow-[0_4px_14px_#414bf933] hover:text-white hover:brightness-110"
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
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <Icon name="Menu" />
          </button>
        </nav>
      </div>

      <main className="agentMain">
        {children}

        {faqs.length > 0 && (
          <section className="agentFaqSection" aria-label="Frequently asked questions">
            <small>FAQ · {current.title}</small>
            <h2>Common questions.</h2>
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </section>
        )}

        <section className="agentCtaBanner" aria-label="Get started">
          <div className="agentCtaCopy">
            <small>Start in 30 seconds · No credit card required</small>
            <h2>
              Try {current.title.toLowerCase()} on your next{' '}
              <em>listing.</em>
            </h2>
            <p>
              Enter any property address to preview a sample feasibility report, or
              create a free agent account to save client properties.
            </p>
          </div>

          <div className="agentCtaControls">
            <form className="agentCtaForm" onSubmit={handleCtaSubmit}>
              <Icon name="ScanLine" />
              <input
                type="text"
                placeholder="Enter property address (e.g. 418 Maple Lane)"
                aria-label="Property address"
                value={quickAddress}
                onChange={(e) => setQuickAddress(e.target.value)}
              />
              <button type="submit" className="primary">
                Check address <Icon name="ArrowRight" />
              </button>
            </form>
            <div className="agentCtaLinks">
              <button type="button" className="agentLinkBtn" onClick={onOpenSignup}>
                Create free agent account →
              </button>
              <button type="button" className="agentLinkBtn" onClick={onOpenDemo}>
                Book a 15-min walkthrough
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer
        onOpenDemo={onOpenDemo}
        onOpenContact={onOpenContact}
        onJumpToFeature={onJumpToFeature}
      />
    </div>
  );
}
