import { useEffect } from 'react';
import { Link } from 'react-router';
import { Footer } from '@/components/FaqAndFooter';
import { Icon } from '@/components/Icon';
import { ToolNavbar } from '@/components/tools/ToolNavbar';

function LegalFrame({ title, children }) {
  useEffect(() => {
    document.title = `${title} | BuildProPilot`;
  }, [title]);

  return (
    <div className="legalPageWrap">
      <div className="tool-page sticky top-0 z-40 min-h-0!">
        <ToolNavbar />
      </div>
      <main className="legalMain">{children}</main>
      <Footer />
    </div>
  );
}

export function AboutPage() {
  return (
    <LegalFrame title="About BuildProPilot">
      <section className="legalHero">
        <div className="legalHeroCopy">
          <small>
            <Icon name="Sparkles" /> About BuildProPilot
          </small>
          <h1>
            Clear property numbers before you <em>commit.</em>
          </h1>
          <p>
            BuildProPilot helps real estate agents, homeowners, and residential
            renovation teams evaluate what is possible on a property—before making
            an offer or starting construction.
          </p>
          <div className="legalHeroActions">
            <Link to="/agents/address-and-zoning" className="primary legalBtnPrimary">
              Explore agent tools <Icon name="ArrowRight" />
            </Link>
            <Link to="/contact" className="legalBtnSecondary">
              Contact our team
            </Link>
          </div>
        </div>

        <div className="legalStatsCard">
          <div className="legalStatRow">
            <strong>9 Agent Tools</strong>
            <span>Zoning, ADU build options, ARV feasibility, shortlists &amp; reports</span>
          </div>
          <div className="legalStatRow">
            <strong>9 Homeowner Tools</strong>
            <span>Roadmaps, bid comparisons, permits, draw schedules &amp; daily logs</span>
          </div>
          <div className="legalStatRow">
            <strong>1 Working Day</strong>
            <span>Direct email &amp; phone support for custom feasibility enquiries</span>
          </div>
        </div>
      </section>

      <section className="legalPillarsSection">
        <div className="legalSectionHead">
          <small>What we build</small>
          <h2>One workspace from first showing to final walkthrough.</h2>
        </div>

        <div className="legalPillarsGrid">
          <div className="legalPillarCard">
            <span className="planTag">01 · Feasibility</span>
            <h3>Lot &amp; build potential</h3>
            <p>
              Model parcel coverage, setbacks, attached additions, detached
              backyard ADUs, and garage conversions side by side.
            </p>
          </div>
          <div className="legalPillarCard">
            <span className="planTag">02 · Budgets</span>
            <h3>Renovation &amp; return math</h3>
            <p>
              Break down materials, labor, and contingency reserves, and stress-test
              asking prices against modeled after-repair value.
            </p>
          </div>
          <div className="legalPillarCard">
            <span className="planTag">03 · Execution</span>
            <h3>Documents &amp; launch timelines</h3>
            <p>
              Flag missing inspection receipts, compare contractor bids, and keep
              pre-listing milestones and client reports organized.
            </p>
          </div>
        </div>
      </section>

      <section className="legalContactBand">
        <div>
          <small>Get in touch</small>
          <h2>Questions about a property or team plan?</h2>
          <p>
            Reach our team directly by email or phone—we reply within one working
            day.
          </p>
        </div>
        <div className="legalContactDetails">
          <div>
            <span>Email</span>
            <a href="mailto:contact@buildpropilot.com">contact@buildpropilot.com</a>
          </div>
          <div>
            <span>Phone</span>
            <a href="tel:+14158004936">+1 415-800-4936</a>
          </div>
          <Link to="/contact" className="primary legalBtnPrimary">
            Send us a message <Icon name="ArrowRight" />
          </Link>
        </div>
      </section>
    </LegalFrame>
  );
}

function PolicyLayout({ eyebrow, title, subtitle, highlights, sections }) {
  return (
    <LegalFrame title={title}>
      <section className="policyGrid">
        <aside className="policySidebar">
          <small>{eyebrow}</small>
          <h1>{title}</h1>
          <p>{subtitle}</p>
          <div className="policyHighlights">
            {highlights.map((item) => (
              <div key={item}>
                <Icon name="Check" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="policySideLinks">
            <Link to="/about">About BuildProPilot</Link>
            <Link to="/contact">Contact us</Link>
          </div>
        </aside>

        <div className="policyBody">
          {sections.map((sec, idx) => (
            <article key={sec.heading} className="policyCard">
              <small>0{idx + 1}</small>
              <h2>{sec.heading}</h2>
              <p>{sec.body}</p>
            </article>
          ))}
        </div>
      </section>
    </LegalFrame>
  );
}

export function PrivacyPage() {
  return (
    <PolicyLayout
      eyebrow="Legal · Updated December 2026"
      title="Privacy Policy"
      subtitle="How BuildProPilot collects, uses, and protects your contact and property enquiry details."
      highlights={[
        'Used only to deliver reports & replies',
        'Never sold or rented to third parties',
        'Request deletion anytime by email',
      ]}
      sections={[
        {
          heading: 'Information we collect',
          body: 'When you submit our Contact, Demo, Feasibility Report, or Sign-up forms, we collect only the details you enter—such as your name, email address, optional phone number, property address, and message.',
        },
        {
          heading: 'How we use your information',
          body: 'We use your details solely to deliver requested sample or custom feasibility reports, respond to your enquiries, and coordinate product walkthroughs. We never sell or rent your personal contact information to third parties.',
        },
        {
          heading: 'Analytics & live chat',
          body: 'We use Google Analytics to understand overall site traffic and form completion, and Tawk.to to power optional live support chat.',
        },
        {
          heading: 'Your choices & deletion requests',
          body: 'You can request access to, correction of, or deletion of your enquiry records at any time by emailing contact@buildpropilot.com.',
        },
      ]}
    />
  );
}

export function TermsPage() {
  return (
    <PolicyLayout
      eyebrow="Legal · Updated December 2026"
      title="Terms of Service"
      subtitle="Clear guidelines and planning-estimate disclosures for using buildpropilot.com."
      highlights={[
        'Figures are illustrative planning estimates',
        'Not formal appraisals or city permits',
        'Verify locally before building or bidding',
      ]}
      sections={[
        {
          heading: 'Acceptance of terms',
          body: 'By accessing or using buildpropilot.com, you agree to these Terms of Service and our Privacy Policy.',
        },
        {
          heading: 'Planning estimates only',
          body: 'Zoning summaries, setback diagrams, renovation budgets, and modeled after-repair values provided on BuildProPilot are illustrative planning estimates. They are not formal property appraisals, architectural plans, engineering sign-offs, or municipal permit approvals.',
        },
        {
          heading: 'Local verification required',
          body: 'Always confirm parcel boundaries, setbacks, easements, and permit eligibility with your local planning office and obtain itemized quotes from licensed contractors before making financial or construction commitments.',
        },
        {
          heading: 'Questions',
          body: 'If you have questions about these terms, contact us at contact@buildpropilot.com.',
        },
      ]}
    />
  );
}
