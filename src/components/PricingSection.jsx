import { useState } from 'react';
import { Icon } from './Icon';

const PLANS = [
  {
    name: 'Homeowner',
    tag: 'Single property',
    monthly: 19,
    annual: 180,
    desc: 'Plan a kitchen remodel, addition, or backyard ADU with clear cost estimates.',
    cta: 'Start planning',
    featured: false,
    features: [
      'Address & zoning feasibility checks',
      'Renovation & ADU budget modeling',
      'Contractor bid comparison',
      'Permit & milestone tracker',
    ],
  },
  {
    name: 'Pro Agent',
    tag: 'Most popular',
    monthly: 49,
    annual: 468,
    desc: 'Equip buyers and sellers with instant feasibility reports and daily briefings.',
    cta: 'Book a demo',
    featured: true,
    features: [
      'Unlimited property feasibility reports',
      'AI inspection & disclosure review',
      'Daily portfolio briefing & alerts',
      'Client-ready PDF property summaries',
    ],
  },
  {
    name: 'Brokerage',
    tag: 'Teams & groups',
    monthly: 99,
    annual: 948,
    desc: 'Collaborate across agents, transaction coordinators, and vetted contractors.',
    cta: 'Contact sales',
    featured: false,
    features: [
      'Up to 10 team seats included',
      'Shared property shortlist & notes',
      'Contractor insurance tracking',
      'Dedicated onboarding & support',
    ],
  },
];

const COMPARISON_ROWS = [
  ['Active properties', '1 property', 'Unlimited', 'Unlimited'],
  ['Address & zoning feasibility', true, true, true],
  ['Renovation & ADU budget modeling', true, true, true],
  ['AI inspection & quote review', '3 docs / mo', 'Unlimited', 'Unlimited'],
  ['Daily portfolio briefing', false, true, true],
  ['Client-ready PDF reports', false, true, true],
  ['Team seats & shared shortlist', '1 seat', '1 seat', 'Up to 10 seats'],
  ['Contractor insurance tracking', false, false, true],
];

function CellValue({ value }) {
  if (value === true) {
    return (
      <span className="cmpCheck" aria-label="Included">
        <Icon name="Check" />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="cmpDash" aria-label="Not included">
        —
      </span>
    );
  }
  return <span>{value}</span>;
}

export function PricingSection({ onOpenDemo }) {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="extra">
      <div className="pricingHead">
        <div>
          <small>05 / Pricing</small>
          <h2>Simple, transparent pricing.</h2>
          <p>Start with a single home project or equip your entire real estate team.</p>
        </div>

        <div className="billingToggle" role="group" aria-label="Billing interval">
          <button
            type="button"
            aria-pressed={!annual}
            onClick={() => setAnnual(false)}
          >
            Monthly
          </button>
          <button
            type="button"
            aria-pressed={annual}
            onClick={() => setAnnual(true)}
          >
            Annual <span>Save 20%</span>
          </button>
        </div>
      </div>

      <div className="pricingGrid">
        {PLANS.map((plan) => {
          const price = annual ? plan.annual : plan.monthly;
          return (
            <div
              key={plan.name}
              className={`priceCard${plan.featured ? ' featured' : ''}`}
            >
              <div className="priceCardTop">
                <span className="planTag">{plan.tag}</span>
                <h3>{plan.name}</h3>
                <p>{plan.desc}</p>
              </div>

              <div className="priceAmount">
                <strong>${price}</strong>
                <span>
                  {annual ? '/ year' : '/ month'}
                  {annual && <em>Billed annually (Save 20%)</em>}
                </span>
              </div>

              <ul className="priceFeatures">
                {plan.features.map((feat) => (
                  <li key={feat}>
                    <Icon name="Check" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={plan.featured ? 'primary' : 'planBtn'}
                onClick={onOpenDemo}
              >
                {plan.cta} <Icon name="ArrowRight" />
              </button>
            </div>
          );
        })}
      </div>

      <div className="comparePlans">
        <h3>Compare all features</h3>
        <div className="compareTableWrap">
          <table className="compareTable">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Homeowner</th>
                <th className="colFeatured">Pro Agent</th>
                <th>Brokerage</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map(([label, home, agent, team]) => (
                <tr key={label}>
                  <td>{label}</td>
                  <td>
                    <CellValue value={home} />
                  </td>
                  <td className="colFeatured">
                    <CellValue value={agent} />
                  </td>
                  <td>
                    <CellValue value={team} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
