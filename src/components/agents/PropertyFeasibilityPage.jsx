import { useState } from 'react';
import {
  FEASIBILITY_CHECKS,
  FEASIBILITY_PRESETS,
  FEASIBILITY_WORKFLOW,
} from '../../data/agentPages';
import { formatUSD } from '../../data/budgetAndDocs';
import { Icon } from '../Icon';

export function PropertyFeasibilityPage({
  onOpenSignup,
  onOpenDemo,
  onSubmitAddress,
}) {
  const [presetIdx, setPresetIdx] = useState(0);
  const [offer, setOffer] = useState(FEASIBILITY_PRESETS[0].offer);
  const [remodel, setRemodel] = useState(FEASIBILITY_PRESETS[0].remodel);
  const [contingencyPct, setContingencyPct] = useState(
    FEASIBILITY_PRESETS[0].contingency
  );
  const [arv, setArv] = useState(FEASIBILITY_PRESETS[0].arv);
  const [heroAddress, setHeroAddress] = useState('');

  const selectPreset = (idx) => {
    const p = FEASIBILITY_PRESETS[idx];
    setPresetIdx(idx);
    setOffer(p.offer);
    setRemodel(p.remodel);
    setContingencyPct(p.contingency);
    setArv(p.arv);
  };

  const contingencyAmt = Math.round((remodel * contingencyPct) / 100);
  const allInCost = offer + remodel + contingencyAmt;
  const spread = arv - allInCost;

  const verdict =
    spread >= 12000
      ? {
          label: 'Positive spread*',
          cls: 'clear',
          note: `Modeled value leaves a ${formatUSD(spread)} buffer above purchase and remodel costs before closing fees.`,
        }
      : spread >= 0
        ? {
            label: 'Tight margin',
            cls: 'warn',
            note: `Only ${formatUSD(spread)} separates all-in cost from modeled value. Confirm repair bids and closing costs before bidding higher.`,
          }
        : {
            label: 'Negative spread*',
            cls: 'danger',
            note: `All-in cost exceeds modeled neighborhood value by ${formatUSD(Math.abs(spread))}. Lower the offer or trim cosmetic scope.`,
          };

  const maxScale = Math.max(allInCost, arv);
  const offerPct = Math.min(100, (offer / maxScale) * 100);
  const remodelPct = Math.min(100, (remodel / maxScale) * 100);
  const contPct = Math.min(100, (contingencyAmt / maxScale) * 100);

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    const trimmed = heroAddress.trim();
    if (trimmed) {
      onSubmitAddress(trimmed);
    } else {
      onOpenSignup();
    }
  };

  return (
    <>
      {/* 1. Split hero with illustrative scorecard preview */}
      <section className="agentHero">
        <div className="agentHeroCopy">
          <small>
            <Icon name="ChartColumn" /> Real estate agents &nbsp;·&nbsp; 03 / 09
          </small>
          <h1>
            Know if the <em>numbers work</em> before the offer.
          </h1>
          <p>
            Put the offer price, renovation budget, contingency, and an assumed
            after-repair value in one scenario to help buyers see what changes the
            numbers.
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
              Sign up free to save scenarios →
            </button>
            <button type="button" className="agentLinkBtn" onClick={onOpenDemo}>
              <Icon name="CirclePlay" /> Book a live demo
            </button>
          </div>
        </div>

        <div className="feasibilityHeroCard">
          <div className="feasibilityHeroTop">
            <div>
            <small>Illustrative scenario · sample figures</small>
              <strong>{FEASIBILITY_PRESETS[presetIdx].name}</strong>
            </div>
            <span className={`zoningStatusBadge ${verdict.cls}`}>
              {verdict.label}
            </span>
          </div>

          <div className="feasibilityHeroBig">
            <div>
              <span>All-in basis</span>
              <strong>{formatUSD(allInCost)}</strong>
            </div>
            <div>
              <span>Modeled ARV</span>
              <strong>{formatUSD(arv)}</strong>
            </div>
            <div>
              <span>Spread</span>
              <strong className={spread >= 0 ? 'flagGood' : 'flagWarn'}>
                {spread >= 0 ? `+${formatUSD(spread)}` : formatUSD(spread)}
              </strong>
            </div>
          </div>

          <div className="feasibilityBar" aria-label="Cost breakdown bar">
            <i style={{ width: `${offerPct}%` }} />
            <i style={{ width: `${remodelPct}%` }} />
            <i style={{ width: `${contPct}%` }} />
          </div>

          <div className="feasibilityLegend">
            <span><i className="flOffer" /> Offer ({formatUSD(offer)})</span>
            <span><i className="flRemodel" /> Remodel ({formatUSD(remodel)})</span>
            <span><i className="flCont" /> Reserve ({formatUSD(contingencyAmt)})</span>
          </div>
          <p className="agentHeroNote">
            Example only. Value and cost assumptions are not verified for this property.
          </p>
        </div>
      </section>

      {/* 2. Interactive Deal Feasibility Calculator */}
      <section className="agentShowcase">
        <div className="agentSectionHead">
          <div>
            <small>Interactive deal simulator</small>
            <h2>See how the assumptions change the deal.</h2>
            <p>
              Select an example or adjust the inputs to see how offer price, remodel
              scope, reserve, and assumed resale value affect the modeled spread.
            </p>
          </div>
          <div className="agentPresetTabs" role="group" aria-label="Choose sample listing">
            {FEASIBILITY_PRESETS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={presetIdx === idx}
                onClick={() => selectPreset(idx)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="feasibilityWorkbench">
          <div className="zoningMapCard">
            <div className="zoningCardTop">
              <div>
                <strong>{FEASIBILITY_PRESETS[presetIdx].name}</strong>
                <span>{FEASIBILITY_PRESETS[presetIdx].project}</span>
              </div>
              <button
                type="button"
                className="agentResetBtn"
                onClick={() => selectPreset(presetIdx)}
              >
                Reset ↺
              </button>
            </div>

            <div className="feasibilitySliders">
              <label>
                <div>
                  <span>Offer price</span>
                  <output>{formatUSD(offer)}</output>
                </div>
                <input
                  type="range"
                  min={400000}
                  max={750000}
                  step={5000}
                  value={offer}
                  onChange={(e) => setOffer(Number(e.target.value))}
                />
              </label>

              <label>
                <div>
                  <span>Estimated remodel</span>
                  <output>{formatUSD(remodel)}</output>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={150000}
                  step={2500}
                  value={remodel}
                  onChange={(e) => setRemodel(Number(e.target.value))}
                />
              </label>

              <label>
                <div>
                  <span>Contingency reserve</span>
                  <output>{contingencyPct}% ({formatUSD(contingencyAmt)})</output>
                </div>
                <input
                  type="range"
                  min={5}
                  max={25}
                  step={1}
                  value={contingencyPct}
                  onChange={(e) => setContingencyPct(Number(e.target.value))}
                />
              </label>

              <label>
                <div>
                  <span>Modeled after-repair value (ARV)</span>
                  <output>{formatUSD(arv)}</output>
                </div>
                <input
                  type="range"
                  min={450000}
                  max={850000}
                  step={5000}
                  value={arv}
                  onChange={(e) => setArv(Number(e.target.value))}
                />
              </label>
            </div>
          </div>

          <div className="zoningDataCard">
            <div className="zoningCardTop">
              <div>
                <strong>Deal breakdown</strong>
                <span>Excludes closing costs, taxes &amp; financing</span>
              </div>
              <span className={`zoningStatusBadge ${verdict.cls}`}>
                {verdict.label}
              </span>
            </div>

            <div className="zoningTable">
              <div>
                <span>Offer price</span>
                <strong>{formatUSD(offer)}</strong>
              </div>
              <div>
                <span>Renovation estimate</span>
                <strong>{formatUSD(remodel)}</strong>
              </div>
              <div>
                <span>Contingency ({contingencyPct}%)</span>
                <strong>{formatUSD(contingencyAmt)}</strong>
              </div>
              <div>
                <span>Total all-in basis</span>
                <strong>{formatUSD(allInCost)}</strong>
              </div>
              <div>
                <span>Estimated value after work</span>
                <strong className="flagGood">{formatUSD(arv)}</strong>
              </div>
              <div>
                <span>Modeled spread before other costs</span>
                <strong className={spread >= 0 ? 'flagGood' : 'flagWarn'}>
                  {spread >= 0 ? `+${formatUSD(spread)}` : formatUSD(spread)}
                </strong>
              </div>
            </div>

            <div className="whatIfChips" role="group" aria-label="Quick what-if adjustments">
              <button
                type="button"
                onClick={() => setRemodel((r) => Math.min(150000, r + 15000))}
              >
                + $15k roof buffer
              </button>
              <button
                type="button"
                onClick={() => setOffer((o) => Math.max(400000, o - 15000))}
              >
                − $15k lower offer
              </button>
              <button
                type="button"
                onClick={() => setContingencyPct(15)}
              >
                Set 15% reserve
              </button>
            </div>

            <div className="assistantNote">
              <Icon name="Sparkles" />
              <div>
                <b>Pilot AI feasibility note</b>
                {verdict.note}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Horizontal 3-Pillar Due Diligence Strip */}
      <section className="feasibilityPillarsSection">
        <div className="agentSectionHead">
          <div>
            <small>Deal due diligence</small>
            <h2>Catch over-improvement before your client bids.</h2>
          </div>
          <p>
            Stress-test purchase price, remodel scope, and neighborhood resale
            ceilings in one client-friendly conversation.
          </p>
        </div>

        <div className="feasibilityPillarsGrid">
          {FEASIBILITY_CHECKS.map((col, idx) => (
            <div key={col.group} className="feasibilityPillarCard">
              <div className="feasibilityPillarTop">
                <span className="planTag">{col.badge}</span>
                <small>0{idx + 1}</small>
              </div>
              <h3>{col.group}</h3>
              <ul>
                {col.items.map(([title, desc]) => (
                  <li key={title}>
                    <Icon name="Check" />
                    <div>
                      <strong>{title}</strong>
                      <span>{desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="agentChecksNote">
          <Icon name="TriangleAlert" />
          <p>
            <strong>Scenario only—not an appraisal or profit forecast.</strong> The
            spread subtracts only the offer, remodel estimate, and contingency from
            the assumed after-repair value. It excludes financing, taxes, closing,
            holding, selling, and other project costs. Confirm value with relevant
            comparable sales and costs with contractor bids.
          </p>
        </div>
      </section>

      {/* 4. Field Use-Cases Band */}
      <section className="agentWorkflowSection">
        <div className="agentSectionHead">
          <div>
            <small>In the field</small>
            <h2>How agents use feasibility scorecards.</h2>
          </div>
        </div>

        <div className="agentWorkflowGrid">
          {FEASIBILITY_WORKFLOW.map((card) => (
            <div key={card.step} className="agentWorkflowCard">
              <small>{card.step}</small>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
