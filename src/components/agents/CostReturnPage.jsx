import { useState } from 'react';
import {
  COST_RETURN_COMPARE,
  COST_RETURN_SCENARIOS,
  COST_RETURN_STEPS,
} from '../../data/agentPages';
import { formatUSD } from '../../data/budgetAndDocs';
import { Icon } from '../Icon';

export function CostReturnPage({ onOpenSignup, onOpenDemo, onSubmitAddress }) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [heroAddress, setHeroAddress] = useState('');

  const s = COST_RETURN_SCENARIOS[scenarioIdx];
  const otherCosts = s.softCosts + s.carrying;
  const totalBasis = s.purchase + s.remodel + otherCosts;
  const netGap = s.resale - totalBasis;
  const spreadPct = ((netGap / totalBasis) * 100).toFixed(1);

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    const trimmed = heroAddress.trim();
    if (trimmed) {
      onSubmitAddress(trimmed);
    } else {
      onOpenSignup();
    }
  };

  const bars = [
    { label: 'Purchase price', value: s.purchase, pct: (s.purchase / s.resale) * 100, cls: 'wfInk' },
    { label: 'Renovation scope', value: s.remodel, pct: (s.remodel / s.resale) * 100, cls: 'wfBlue' },
    { label: 'Permits & design', value: s.softCosts, pct: (s.softCosts / s.resale) * 100, cls: 'wfViolet' },
    { label: 'Carrying & overlap', value: s.carrying, pct: (s.carrying / s.resale) * 100, cls: 'wfMint' },
  ];

  return (
    <>
      {/* 1. Asymmetric Hero with Dark-Navy Margin Waterfall Card */}
      <section className="agentHero">
        <div className="agentHeroCopy">
          <small>
            <Icon name="ChartColumn" /> Real estate agents &nbsp;·&nbsp; 04 / 09
          </small>
          <h1>
            Model the cost. Then <em>test the spread.</em>
          </h1>
          <p>
            Test purchase price, renovation costs, permits, and holding expenses
            against an assumed resale value to see how the scenario changes. This
            sample is a planning comparison, not a profit forecast.
          </p>

          <form className="lookup agentHeroLookup" onSubmit={handleHeroSubmit}>
            <Icon name="ScanLine" />
            <input
              type="text"
              placeholder="Address (opens sample report)"
              aria-label="Property address"
              value={heroAddress}
              onChange={(e) => setHeroAddress(e.target.value)}
            />
            <button type="submit" className="primary">
              Preview sample <Icon name="ArrowRight" />
            </button>
          </form>

          <div className="agentHeroMeta">
            <button type="button" className="agentLinkBtn" onClick={onOpenSignup}>
              Sign up free to model deals →
            </button>
            <button type="button" className="agentLinkBtn" onClick={onOpenDemo}>
              <Icon name="CirclePlay" /> Book a live demo
            </button>
          </div>
        </div>

        <div className="costWaterfallHero">
          <div className="costWaterfallHead">
            <div>
              <small>Sample scenario · 418 Maple Lane · {s.label}</small>
              <strong>{formatUSD(s.resale)} modeled resale</strong>
            </div>
            <span className="buildBlueprintTag">
              {netGap >= 0 ? `+${formatUSD(netGap)} gap` : `${formatUSD(netGap)} gap`}
            </span>
          </div>

          <div className="costWaterfallRows">
            <div>
              <span>Purchase + remodel</span>
              <strong>{formatUSD(s.purchase + s.remodel)}</strong>
            </div>
            <div>
              <span>Other modeled costs</span>
              <strong>{formatUSD(otherCosts)}</strong>
            </div>
            <div className="costWaterfallTotal">
              <span>Total committed basis</span>
              <strong>{formatUSD(totalBasis)}</strong>
            </div>
          </div>

          <div className="costWaterfallNet">
              <span>Modeled spread before other costs</span>
            <strong>{netGap >= 0 ? `+${formatUSD(netGap)}` : formatUSD(netGap)}</strong>
          </div>
        </div>
      </section>

      {/* 2. Interactive Cost Stress-Test Workbench */}
      <section className="agentShowcase">
        <div className="agentSectionHead">
          <div>
            <small>Illustrative scenarios · sample figures</small>
            <h2>What happens if costs shift?</h2>
            <p>
              Switch between scenarios to see how a 10% overrun or a negotiated
              seller credit impacts the buyer’s net buffer.
            </p>
          </div>
          <div className="agentPresetTabs" role="group" aria-label="Choose cost scenario">
            {COST_RETURN_SCENARIOS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={scenarioIdx === idx}
                onClick={() => setScenarioIdx(idx)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="costWorkbench">
          <div className="zoningMapCard">
            <div className="zoningCardTop">
              <div>
                <strong>Cost layer breakdown</strong>
                <span>Each bar shown relative to {formatUSD(s.resale)} resale</span>
              </div>
              <span className="zoningStatusBadge info">{s.tag}</span>
            </div>

            <div className="costBarsList">
              {bars.map((b) => (
                <div key={b.label} className="costBarItem">
                  <div className="costBarMeta">
                    <span>{b.label}</span>
                    <strong>{formatUSD(b.value)}</strong>
                  </div>
                  <div className="costBarTrack">
                    <div
                      className={b.cls}
                      style={{ width: `${Math.min(100, Math.max(4, b.pct))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="zoningDataCard">
            <div className="zoningMetrics">
              <div>
                <small>Total basis</small>
                <strong>{formatUSD(totalBasis)}</strong>
              </div>
              <div>
                <small>Soft + carrying</small>
                <strong>{formatUSD(otherCosts)}</strong>
              </div>
              <div>
                <small>Net gap</small>
                <strong className={netGap >= 0 ? 'flagGood' : 'flagWarn'}>
                  {netGap >= 0 ? `+${formatUSD(netGap)}` : formatUSD(netGap)}
                </strong>
              </div>
              <div>
                <small>Spread / total basis</small>
                <strong>{spreadPct}%</strong>
              </div>
            </div>

            <div className="zoningTable">
              <div>
                <span>Purchase price</span>
                <strong>{formatUSD(s.purchase)}</strong>
              </div>
              <div>
                <span>Renovation scope</span>
                <strong>{formatUSD(s.remodel)}</strong>
              </div>
              <div>
                <span>Permits, design &amp; carrying</span>
                <strong>{formatUSD(otherCosts)}</strong>
              </div>
              <div>
                <span>Modeled resale value</span>
                <strong className="flagGood">{formatUSD(s.resale)}</strong>
              </div>
            </div>

            <div className="assistantNote">
              <Icon name="Sparkles" />
              <div>
                <b>Pilot AI margin note</b>
                {s.pilotNote}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Hidden Costs Comparison Table */}
      <section className="costCompareSection">
        <div className="agentSectionHead">
          <div>
            <small>No blind spots</small>
            <h2>Catch the costs buyers usually miss.</h2>
          </div>
          <p>
            Soft costs, permits, and overlap months often decide whether a remodel
            stays on budget.
          </p>
        </div>

        <div className="compareTableWrap">
          <table className="compareTable vsTable">
            <thead>
              <tr>
                <th>Cost layer</th>
                <th>Typical back-of-napkin math</th>
                <th className="colFeatured">BuildProPilot model</th>
              </tr>
            </thead>
            <tbody>
              {COST_RETURN_COMPARE.map(([layer, manual, pilot]) => (
                <tr key={layer}>
                  <td>{layer}</td>
                  <td className="vsManual">{manual}</td>
                  <td className="colFeatured">
                    <div className="vsPilot">
                      <span className="cmpCheck" aria-hidden="true">
                        <Icon name="Check" />
                      </span>
                      <span>{pilot}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. 3-Step Deal Timing Strip */}
      <section className="agentWorkflowSection">
        <div className="agentSectionHead">
          <div>
            <small>Deal timing</small>
            <h2>When agents run cost &amp; return checks.</h2>
          </div>
        </div>

        <div className="accordionDeck" role="list">
          {COST_RETURN_STEPS.map((card, idx) => {
            const expanded = activeStepIdx === idx;
            return (
              <button
                key={card.step}
                type="button"
                className={`accordionPanel${expanded ? ' expanded' : ''}`}
                aria-expanded={expanded}
                onMouseEnter={() => setActiveStepIdx(idx)}
                onClick={() => setActiveStepIdx(idx)}
              >
                <div className="accordionTop">
                  <small>{card.step}</small>
                  <span className="accordionPlus">{expanded ? '−' : '+'}</span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                {expanded && card.bullets && (
                  <ul className="accordionBullets">
                    {card.bullets.map((b) => (
                      <li key={b}>
                        <Icon name="Check" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="accordionHint">
                  <span>{expanded ? 'Active stage' : 'Hover or click to expand'}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}
