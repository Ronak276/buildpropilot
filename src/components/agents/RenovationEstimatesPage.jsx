import { useState } from 'react';
import {
  RENOVATION_ALLOWANCE_ROWS,
  RENOVATION_PILLARS,
  RENOVATION_PRESETS,
} from '../../data/agentPages';
import { formatUSD } from '../../data/budgetAndDocs';
import { Icon } from '../Icon';

export function RenovationEstimatesPage({
  onOpenSignup,
  onOpenDemo,
  onSubmitAddress,
}) {
  const [presetIdx, setPresetIdx] = useState(0);
  const [activeBenchIdx, setActiveBenchIdx] = useState(0);
  const [checkedMap, setCheckedMap] = useState(() => {
    const init = {};
    RENOVATION_PRESETS.forEach((p) => {
      init[p.id] = p.items.reduce((acc, it) => ({ ...acc, [it.id]: it.checked }), {});
    });
    return init;
  });
  const [heroAddress, setHeroAddress] = useState('');

  const preset = RENOVATION_PRESETS[presetIdx];
  const activeChecks = checkedMap[preset.id] || {};

  const toggleItem = (itemId) => {
    setCheckedMap((prev) => ({
      ...prev,
      [preset.id]: {
        ...prev[preset.id],
        [itemId]: !prev[preset.id]?.[itemId],
      },
    }));
  };

  const selectedItems = preset.items.filter((it) => activeChecks[it.id]);
  const materialsTotal = selectedItems.reduce((sum, it) => sum + it.materials, 0);
  const laborTotal = selectedItems.reduce((sum, it) => sum + it.labor, 0);
  const subtotal = materialsTotal + laborTotal;
  const reserveTotal = Math.round(subtotal * 0.1);
  const grandTotal = subtotal + reserveTotal;
  const allowanceDiff = grandTotal - preset.allowance;

  const matPct = grandTotal ? (materialsTotal / grandTotal) * 100 : 0;
  const labPct = grandTotal ? (laborTotal / grandTotal) * 100 : 0;
  const resPct = grandTotal ? (reserveTotal / grandTotal) * 100 : 0;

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
      {/* 1. Centered Hero */}
      <section className="buildHeroCentered">
        <small>
          <Icon name="Wallet" /> Real estate agents &nbsp;·&nbsp; 07 / 09
        </small>
        <h1>
          Build a clearer <em>renovation budget.</em>
        </h1>
        <p>
          Explore how a project scope divides between materials, labor, and a reserve.
          Compare the example total with a seller allowance and see what remains open.
        </p>

        <form className="lookup buildHeroLookup" onSubmit={handleHeroSubmit}>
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

        <div className="buildHeroLinks">
          <button type="button" className="agentLinkBtn" onClick={onOpenSignup}>
            Sign up free to save budgets →
          </button>
          <button type="button" className="agentLinkBtn" onClick={onOpenDemo}>
            <Icon name="CirclePlay" /> Book a live demo
          </button>
        </div>
      </section>

      {/* 2. Interactive Scope Builder */}
      <section className="agentShowcase">
        <div className="agentSectionHead">
          <div>
            <small>Interactive sample scope · illustrative costs</small>
            <h2>See what changes when the scope changes.</h2>
            <p>
              Select a sample project, then add or remove line items. Materials,
              labor, and the example 10% reserve update with your selections.
            </p>
          </div>
          <div className="agentPresetTabs" role="group" aria-label="Choose remodel preset">
            {RENOVATION_PRESETS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={presetIdx === idx}
                onClick={() => setPresetIdx(idx)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="scopeBuilderGrid">
          <div className="zoningMapCard">
            <div className="zoningCardTop">
              <div>
                <strong>{preset.name}</strong>
                <span>{preset.subtitle}</span>
              </div>
              <span className="zoningStatusBadge info">
                {selectedItems.length} / {preset.items.length} items
              </span>
            </div>

            <div className="scopeItemsList">
              {preset.items.map((it) => {
                const isOn = !!activeChecks[it.id];
                const itemTotal = it.materials + it.labor;
                return (
                  <button
                    key={it.id}
                    type="button"
                    className={`scopeItemBtn${isOn ? ' active' : ''}`}
                    aria-pressed={isOn}
                    onClick={() => toggleItem(it.id)}
                  >
                    <span className="scopeCheck">
                      {isOn && <Icon name="Check" />}
                    </span>
                    <div className="scopeItemInfo">
                      <strong>{it.label}</strong>
                      <span>
                        Materials {formatUSD(it.materials)} · Labor {formatUSD(it.labor)}
                      </span>
                    </div>
                    <b className="scopeItemPrice">{formatUSD(itemTotal)}</b>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="zoningDataCard">
            <div className="zoningCardTop">
              <div>
                <strong>Budget breakdown</strong>
                <span>Includes 10% contingency reserve</span>
              </div>
              <strong className="scopeGrandTotal">{formatUSD(grandTotal)}</strong>
            </div>

            <div className="costBarsList">
              <div className="costBarItem">
                <div className="costBarMeta">
                  <span>Materials</span>
                  <strong>{formatUSD(materialsTotal)}</strong>
                </div>
                <div className="costBarTrack">
                  <div className="wfInk" style={{ width: `${matPct}%` }} />
                </div>
              </div>

              <div className="costBarItem">
                <div className="costBarMeta">
                  <span>Labor &amp; installation</span>
                  <strong>{formatUSD(laborTotal)}</strong>
                </div>
                <div className="costBarTrack">
                  <div className="wfBlue" style={{ width: `${labPct}%` }} />
                </div>
              </div>

              <div className="costBarItem">
                <div className="costBarMeta">
                  <span>Reserve (10%)</span>
                  <strong>{formatUSD(reserveTotal)}</strong>
                </div>
                <div className="costBarTrack">
                  <div className="wfMint" style={{ width: `${resPct}%` }} />
                </div>
              </div>
            </div>

            <div className="zoningTable" style={{ marginTop: '20px' }}>
              <div>
                <span>Typical seller allowance</span>
                <strong>{formatUSD(preset.allowance)}</strong>
              </div>
              <div>
                <span>Gap vs. seller allowance</span>
                <strong className={allowanceDiff > 0 ? 'flagWarn' : 'flagGood'}>
                  {allowanceDiff > 0
                    ? `+${formatUSD(allowanceDiff)} over allowance`
                    : `${formatUSD(Math.abs(allowanceDiff))} under allowance`}
                </strong>
              </div>
            </div>

            <div className="assistantNote">
              <Icon name="Sparkles" />
              <div>
                <b>Pilot AI budget note</b>
                {allowanceDiff > 0
                  ? `Your selected scope is ${formatUSD(allowanceDiff)} above the seller’s ${formatUSD(preset.allowance)} credit. Keep the ${formatUSD(reserveTotal)} reserve separate from committed contractor bids.`
                  : `Your selected scope fits within the ${formatUSD(preset.allowance)} seller allowance with a ${formatUSD(reserveTotal)} reserve.`}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* 3. Dark-Navy Allowance vs. Reality Benchmark Strip */}
      <section className="allowanceBand">
        <div className="agentSectionHead">
          <div>
            <small>Allowance reality check</small>
            <h2>Compare seller credits against real contractor ranges.</h2>
          </div>
          <p>
            Click any scope card to inspect how far a typical seller credit falls
            short and what to include in your repair request.
          </p>
        </div>

        <div className="allowanceCardsGrid">
          {RENOVATION_ALLOWANCE_ROWS.map(([scope, credit, range, missed], idx) => {
            const active = activeBenchIdx === idx;
            const creditPcts = [45, 50, 42, 38, 12];
            const rangePcts = [95, 78, 88, 72, 65];
            return (
              <button
                key={scope}
                type="button"
                className={`allowanceCard${active ? ' active' : ''}`}
                aria-pressed={active}
                onClick={() => setActiveBenchIdx(idx)}
              >
                <div className="allowanceCardTop">
                  <small>0{idx + 1}</small>
                  <strong>{scope}</strong>
                </div>

                <div className="allowanceCardBars">
                  <div>
                    <span>Credit: <b>{credit}</b></span>
                    <div className="allowanceTrackDark">
                      <i className="barCreditDark" style={{ width: `${creditPcts[idx]}%` }} />
                    </div>
                  </div>
                  <div>
                    <span>Installed: <b>{range}</b></span>
                    <div className="allowanceTrackDark">
                      <i className="barRealDark" style={{ width: `${rangePcts[idx]}%` }} />
                    </div>
                  </div>
                </div>

                <div className="allowanceCardMissed">
                  <span>Often missed:</span> {missed}
                </div>
              </button>
            );
          })}
        </div>

        <div className="buildDarkNote allowanceActiveTip">
          <Icon name="Sparkles" />
          <div>
            <b>
              Pilot AI negotiation tip · {RENOVATION_ALLOWANCE_ROWS[activeBenchIdx][0]}
            </b>
            <p>
              Typical allowance is {RENOVATION_ALLOWANCE_ROWS[activeBenchIdx][1].toLowerCase()},
              while realistic installed pricing runs{' '}
              {RENOVATION_ALLOWANCE_ROWS[activeBenchIdx][2]}. Request an itemized
              contractor quote covering{' '}
              {RENOVATION_ALLOWANCE_ROWS[activeBenchIdx][3].toLowerCase()} before
              accepting a flat credit.
            </p>
          </div>
        </div>
      </section>

      {/* 4. 3-Pillar Buyer Estimate Checklist */}
      <section className="feasibilityPillarsSection">
        <div className="agentSectionHead">
          <div>
            <small>Estimate essentials</small>
            <h2>What every buyer renovation budget should cover.</h2>
          </div>
        </div>

        <div className="feasibilityPillarsGrid">
          {RENOVATION_PILLARS.map((col, idx) => (
            <div key={col.title} className="feasibilityPillarCard">
              <div className="feasibilityPillarTop">
                <span className="planTag">{col.badge}</span>
                <small>0{idx + 1}</small>
              </div>
              <h3>{col.title}</h3>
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
      </section>

      <section className="agentChecksNote renoEstimateNote">
        <Icon name="TriangleAlert" />
        <p><strong>Budgeting example only.</strong> This sample uses a 10% reserve and excludes design, permit, tax, financing, and unforeseen site costs unless listed. Local labor rates, product selections, and project conditions change the total. Get an itemized contractor quote before sharing a final budget.</p>
      </section>
    </>
  );
}
