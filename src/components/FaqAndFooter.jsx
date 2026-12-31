import { Link, useLocation, useNavigate } from 'react-router';
import { PLATFORM_MENU } from '../config/platformMenu';
import { SOCIAL_LINKS } from '../config/socials';
import { FAQ_ITEMS } from '../data/budgetAndDocs';
import { Icon } from './Icon';

const [HOMEOWNERS, AGENTS] = PLATFORM_MENU;

export function FaqSection() {
  return (
    <section id="faq">
      <small>07 / FAQ</small>
      <h2>Common questions.</h2>
      {FAQ_ITEMS.map((item) => (
        <details key={item.q}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </section>
  );
}

/** Every page of the site is linked here. Tool pages come from src/config/platformMenu.js */
export function Footer({ onOpenDemo }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === '/';

  const handleOpenDemo = () => {
    if (onOpenDemo) {
      onOpenDemo();
    } else {
      navigate('/contact');
    }
  };

  const renderSectionLink = (hash, label) =>
    isHome ? (
      <a href={hash}>{label}</a>
    ) : (
      <Link to={`/${hash}`}>{label}</Link>
    );

  const renderToolLinks = (group) =>
    group.links.map((link) => (
      <Link key={link.name} to={link.to}>
        {link.name}
      </Link>
    ));

  return (
    <footer>
      <div className="invite">
        <h2>Explore your next home project.</h2>
        <button className="demo primary" onClick={handleOpenDemo}>
          Book a demo <Icon name="ArrowRight" />
        </button>
      </div>

      <div className="directory">
        <div>
          {isHome ? (
            <a className="brand" href="#top">
              <img
                className="pilotLogo"
                src="/buildpropilot-logo.svg"
                alt="BuildProPilot"
                width={325}
                height={66}
              />
            </a>
          ) : (
            <Link className="brand" to="/">
              <img
                className="pilotLogo"
                src="/buildpropilot-logo.svg"
                alt="BuildProPilot"
                width={325}
                height={66}
              />
            </Link>
          )}
          <p>
            Property insights and renovation planning for homeowners and real estate
            agents.
          </p>
          <div className="socialLinks" aria-label="Social media">
            {SOCIAL_LINKS.map(({ name, href, icon: SocialIcon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SocialIcon size={16} strokeWidth={1.9} aria-hidden="true" />
                <span>{name}</span>
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="footerHeading">Platform</p>
          {renderSectionLink('#platform', 'Overview')}
          <Link to="/homeowners/daily-briefing">Daily briefing</Link>
          {renderSectionLink('#documents', 'Document review')}
          <Link to="/agents/renovation-estimates">Renovation calculator</Link>
          <Link to="/pricing">Pricing</Link>
          {renderSectionLink('#faq', 'FAQ')}
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/signup">Create your account</Link>
        </div>
        <div id="planning">
          <p className="footerHeading">{AGENTS.title}</p>
          {renderToolLinks(AGENTS)}
        </div>
        <div id="field">
          <p className="footerHeading">{HOMEOWNERS.title}</p>
          {renderToolLinks(HOMEOWNERS)}
        </div>
      </div>

      <div className="legal">
        <span>
          © 2026 BuildProPilot. All rights reserved. &nbsp;·&nbsp;{' '}
          <Link to="/privacy">Privacy Policy</Link> &nbsp;·&nbsp;{' '}
          <Link to="/terms">Terms</Link>
        </span>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
