import { useEffect, useState } from 'react';
import { Footer } from './FaqAndFooter';
import { AGENT_CATEGORIES } from '../data/agentPages';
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
  const current =
    AGENT_CATEGORIES.find((c) => c.slug === activeSlug) || AGENT_CATEGORIES[0];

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
      <nav className="agentNav">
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
        <div id="links">
          <a
            href="/#platform"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
          >
            Platform
          </a>
          <a
            href="/#agents"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
          >
            Property tools
          </a>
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
      </nav>

      <main className="agentMain">
        {children}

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
