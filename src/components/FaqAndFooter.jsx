import { Link, useLocation, useNavigate } from 'react-router';
import { getToolPagePath } from '../config/homeownerTools';
import { FAQ_ITEMS } from '../data/budgetAndDocs';
import { FEATURES } from '../data/features';
import { Icon } from './Icon';

const PLANNING_LINKS = [10, 11, 2, 17, 9];
const FIELD_LINKS = [16, 12, 13, 14, 6];

export function FaqSection() {
  return (
    <section id="faq">
      <small>06 / FAQ</small>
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

export function Footer({ onOpenDemo, onOpenContact, onJumpToFeature }) {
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

  const handleOpenContact = () => {
    if (onOpenContact) {
      onOpenContact();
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

  const renderFeatureLink = (idx) => {
    const label = FEATURES[idx][1];
    if (isHome && onJumpToFeature) {
      return (
        <a
          key={idx}
          href="#agents"
          onClick={(e) => {
            e.preventDefault();
            onJumpToFeature(idx, true);
          }}
        >
          {label}
        </a>
      );
    }
    return (
      <Link key={idx} to="/#agents">
        {label}
      </Link>
    );
  };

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
              />
            </a>
          ) : (
            <Link className="brand" to="/">
              <img
                className="pilotLogo"
                src="/buildpropilot-logo.svg"
                alt="BuildProPilot"
              />
            </Link>
          )}
          <p>
            Property insights and renovation planning for homeowners and real estate
            agents.
          </p>
        </div>
        <div>
          <h4>Platform</h4>
          {renderSectionLink('#platform', 'Overview')}
          <Link to="/homeowners/daily-briefing">Daily briefing</Link>
          {renderSectionLink('#pricing', 'Pricing')}
          {renderSectionLink('#faq', 'FAQ')}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleOpenContact();
            }}
          >
            Contact
          </a>
        </div>
        <div id="planning">
          <h4>For real estate agents</h4>
          {renderSectionLink('#documents', 'Document review')}
          {PLANNING_LINKS.map((idx) => renderFeatureLink(idx))}
        </div>
        <div id="field">
          <h4>For homeowners</h4>
          {renderSectionLink('#budget', 'Renovation calculator')}
          {FIELD_LINKS.map((idx) => {
            const toolPagePath = getToolPagePath(idx);
            return toolPagePath ? (
              <Link key={idx} to={toolPagePath}>
                {FEATURES[idx][1]}
              </Link>
            ) : (
              renderFeatureLink(idx)
            );
          })}
        </div>
      </div>

      <div className="legal">
        <span>© 2026 BuildProPilot. All rights reserved.</span>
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
