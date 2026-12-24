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
  return (
    <footer>
        <div className="invite">
          <h2>Explore your next home project.</h2>
          <button className="demo primary" onClick={onOpenDemo}>
            Book a demo <Icon name="ArrowRight" />
          </button>
        </div>

        <div className="directory">
          <div>
            <a className="brand" href="#top">
              <img
                className="pilotLogo"
                src="/buildpropilot-logo.svg"
                alt="BuildProPilot"
              />
            </a>
            <p>
              Property insights and renovation planning for homeowners and real estate
              agents.
            </p>
          </div>
          <div>
            <h4>Platform</h4>
            <a href="#platform">Overview</a>
            <a href="#agents">Property tools</a>
            <a href="#workflow">Daily briefing</a>
            <a href="#pricing">Pricing</a>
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
          </div>
          <div id="planning">
            <h4>For real estate agents</h4>
            <a href="#documents">Document review</a>
            {PLANNING_LINKS.map((idx) => (
              <a
                key={idx}
                href="#agents"
                onClick={(e) => {
                  e.preventDefault();
                  onJumpToFeature(idx, true);
                }}
              >
                {FEATURES[idx][1]}
              </a>
            ))}
          </div>
          <div id="field">
            <h4>For homeowners</h4>
            <a href="#budget">Renovation calculator</a>
            {FIELD_LINKS.map((idx) => (
              <a
                key={idx}
                href="#agents"
                onClick={(e) => {
                  e.preventDefault();
                  onJumpToFeature(idx, true);
                }}
              >
                {FEATURES[idx][1]}
              </a>
            ))}
          </div>
        </div>

        <div className="legal">
          <span>© 2026 BuildProPilot. All rights reserved.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
  );
}
