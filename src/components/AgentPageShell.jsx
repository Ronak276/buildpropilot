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
          </div>
          <button className="navcta demo" onClick={onOpenDemo}>
            Book a demo <Icon name="ArrowUpRight" />
          </button>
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
