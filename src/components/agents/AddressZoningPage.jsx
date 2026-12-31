import { useState } from 'react';
import {
  ADDRESS_ZONING_CHECKS,
  ADDRESS_ZONING_SAMPLES,
  ADDRESS_ZONING_WORKFLOW,
} from '../../data/agentPages';
import { Icon } from '../Icon';

export function AddressZoningPage({ onOpenSignup, onOpenDemo, onSubmitAddress }) {
  const [selectedSampleIdx, setSelectedSampleIdx] = useState(0);
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState(0);
  const [heroAddress, setHeroAddress] = useState('');

  const sample = ADDRESS_ZONING_SAMPLES[selectedSampleIdx];
  const { house, buildable, proposed, easementY, easementH } = sample.svg;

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
      <section className="agentHero">
        <div className="agentHeroCopy">
          <small>
            <Icon name="ScanLine" /> Real estate agents &nbsp;·&nbsp; 01 / 09
          </small>
          <h1>
            Check zoning and setbacks by <em>address</em>
          </h1>
          <p>
            Organize zoning, lot coverage, setbacks, and recorded constraints to help
            your buyer ask better questions before making an offer.
          </p>

          <form className="lookup agentHeroLookup" onSubmit={handleHeroSubmit}>
            <Icon name="ScanLine" />
            <input
              type="text"
              placeholder="Enter an address to preview the report"
              aria-label="Property address"
              autoComplete="street-address"
              maxLength={250}
              required
              pattern=".*\\S.*"
              value={heroAddress}
              onChange={(e) => setHeroAddress(e.target.value)}
            />
            <button type="submit" className="primary">
              Check zoning <Icon name="ArrowRight" />
            </button>
          </form>

          <div className="agentHeroMeta">
            <button type="button" className="agentLinkBtn" onClick={onOpenSignup}>
              Sign up free to save reports →
            </button>
            <button type="button" className="agentLinkBtn" onClick={onOpenDemo}>
              <Icon name="CirclePlay" /> Book a live demo
            </button>
          </div>
          <p className="agentHeroNote">
            Preview only. The sample report does not look up records for the address.
          </p>
        </div>

        <div className="agentHeroVisual">
          <div className="agentHeroCard">
            <img
              src="/assets/plan-Djl_KUBy.webp"
              alt="Site plan and zoning layout preview"
            />
            <div className="agentHeroBadge">
              <span className="icon">
                <Icon name="ScanLine" />
              </span>
              <div>
                <strong>Sample parcel · {sample.lotArea} · {sample.zoning}</strong>
                <span>{sample.coverageHeadroom} coverage headroom in this example</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="agentShowcase">
        <div className="agentSectionHead">
          <div>
            <small>Sample workspace · Illustrative data</small>
            <h2>What could fit on this lot?</h2>
            <p className="agentSampleNote">
              Switch parcels to explore the report layout. These figures are examples,
              not live property records or a zoning determination.
            </p>
          </div>
          <div className="agentPresetTabs" role="group" aria-label="Choose sample parcel">
            {ADDRESS_ZONING_SAMPLES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={selectedSampleIdx === idx}
                onClick={() => setSelectedSampleIdx(idx)}
              >
                {item.address}
              </button>
            ))}
          </div>
        </div>

        <div className="zoningWorkbench">
          <div className="zoningMapCard">
            <div className="zoningCardTop">
              <div>
                <strong>{sample.address}</strong>
                <span>{sample.neighborhood}</span>
              </div>
              <span
                className={`zoningStatusBadge ${
                  sample.easementStatus === 'Clear' ? 'clear' : 'warn'
                }`}
              >
                {sample.easementStatus === 'Clear'
                  ? 'No easement'
                  : `${sample.easementStatus} · Easement`}
              </span>
            </div>

            <div className="zoningSvgWrap">
              <svg
                viewBox="0 0 300 252"
                role="img"
                aria-label={`Illustrative zoning and setback diagram for ${sample.address}`}
              >
                <defs>
                  <pattern
                    id="zoningStripes"
                    width="6"
                    height="6"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(45)"
                  >
                    <rect width="6" height="6" fill="#424afa" />
                    <path d="M0 0V6" stroke="#888aff" strokeWidth="2" />
                  </pattern>
                </defs>

                {/* Parcel boundary */}
                <rect
                  x="40"
                  y="10"
                  width="220"
                  height="222"
                  fill="#f8faff"
                  stroke="#8696ba"
                  strokeWidth="1.5"
                />

                {/* Easement / buffer zone */}
                {easementY !== null && (
                  <g>
                    <rect
                      x="41"
                      y={easementY}
                      width="218"
                      height={easementH}
                      fill="#fef3c7"
                      opacity="0.85"
                    />
                    <text
                      x="150"
                      y={easementY + easementH / 2 + 3}
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight="600"
                      fill="#92400e"
                    >
                      {sample.easement}
                    </text>
                  </g>
                )}

                {/* Buildable envelope */}
                <rect
                  x={buildable.x}
                  y={buildable.y}
                  width={buildable.w}
                  height={buildable.h}
                  fill="none"
                  stroke="#424afa"
                  strokeDasharray="4 4"
                  strokeWidth="1.2"
                />
                <text
                  x="150"
                  y={buildable.y - 6}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="600"
                  fill="#516083"
                >
                  Rear setback: {sample.rearSetback}
                </text>

                {/* Existing home */}
                <rect
                  x={house.x}
                  y={house.y}
                  width={house.w}
                  height={house.h}
                  fill="#c6d3ee"
                  stroke="#7a93c2"
                  strokeWidth="1.2"
                />
                <text
                  x={house.x + house.w / 2}
                  y={house.y + house.h / 2 + 3}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="600"
                  fill="#0c1937"
                >
                  Existing {sample.existingHome}
                </text>

                {/* Proposed buildable zone */}
                <rect
                  x={proposed.x}
                  y={proposed.y}
                  width={proposed.w}
                  height={proposed.h}
                  fill="url(#zoningStripes)"
                />
                <text
                  x={proposed.x + proposed.w / 2}
                  y={proposed.y + proposed.h / 2 + 3}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="#ffffff"
                >
                  {proposed.label}
                </text>
              </svg>
              <div className="zoningLegend">
                <span>
                  <i className="lgExisting" /> Existing home
                </span>
                <span>
                    <i className="lgProposed" /> Concept footprint
                </span>
                <span>
                    <i className="lgSetback" /> Indicative envelope
                </span>
                <span>
                  <i className="lgEasement" /> Easement / buffer
                </span>
              </div>
            </div>
          </div>

          <div className="zoningDataCard">
            <div className="zoningMetrics">
              <div>
                <small>Zoning</small>
                <strong>{sample.zoning}</strong>
              </div>
              <div>
                <small>Lot area</small>
                <strong>{sample.lotArea}</strong>
              </div>
              <div>
                <small>Dimensions</small>
                <strong>{sample.dimensions}</strong>
              </div>
              <div>
                <small>Coverage headroom</small>
                <strong>{sample.coverageHeadroom}</strong>
              </div>
            </div>

            <div className="zoningTable">
              <div>
                <span>Front / Side / Rear setbacks</span>
                <strong>
                  {sample.frontSetback} · {sample.sideSetback} · {sample.rearSetback}
                </strong>
              </div>
              <div>
                <span>Lot coverage (used / max)</span>
                <strong>
                  {sample.usedCoverage} / {sample.maxCoverage}
                </strong>
              </div>
              <div>
                <span>Max building height</span>
                <strong>{sample.maxHeight}</strong>
              </div>
              <div>
                <span>ADU eligibility</span>
                <strong className="flagGood">{sample.aduEligible}</strong>
              </div>
              <div>
                <span>Flood zone</span>
                <strong>{sample.floodZone}</strong>
              </div>
              <div>
                <span>Easement / overlay</span>
                <strong
                  className={
                    sample.easementStatus === 'Clear' ? 'flagGood' : 'flagWarn'
                  }
                >
                  {sample.easement} ({sample.easementStatus})
                </strong>
              </div>
            </div>

            <div className="assistantNote">
              <Icon name="Sparkles" />
              <div>
                <b>Pilot AI zoning note</b>
                {sample.pilotNote}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="agentChecksSection">
        <div className="agentSectionHead">
          <div>
            <small>Lot due diligence</small>
            <h2>Understand the lot. Ask the right questions early.</h2>
          </div>
          <p>
            A clear, client-ready breakdown of the site rules that shape what can be
            built—and what should be confirmed with the city before making an offer.
          </p>
        </div>

        <div className="agentChecksGrid">
          {ADDRESS_ZONING_CHECKS.map((col, colIdx) => (
            <article key={col.group} className="agentCheckCard">
              <div className="agentCheckCardHead">
                <span className="agentCheckStep">0{colIdx + 1}</span>
                <span className="planTag">{col.badge}</span>
              </div>
              <h3>{col.group}</h3>
              <ul>
                {col.items.map(([title, desc], itemIdx) => (
                  <li key={title}>
                    <span className="agentCheckBullet">{String(itemIdx + 1).padStart(2, '0')}</span>
                    <div>
                      <strong>{title}</strong>
                      <span>{desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="agentCheckFoot">Ready to discuss on your next buyer tour</div>
            </article>
          ))}
        </div>
        <div className="agentChecksNote">
          <Icon name="TriangleAlert" />
          <p><strong>Planning guide only.</strong> Actual zoning, setbacks, and buildability depend on official municipal codes and recorded plats. Always verify with the local planning department before advising clients.</p>
        </div>
      </section>

      <section className="agentWorkflowSection">
        <div className="agentSectionHead">
          <div>
            <small>In the field</small>
            <h2>How agents use a zoning review.</h2>
          </div>
        </div>

        <div className="accordionDeck" role="list">
          {ADDRESS_ZONING_WORKFLOW.map((card, idx) => {
            const expanded = activeWorkflowIdx === idx;
            return (
              <button
                key={card.step}
                type="button"
                className={`accordionPanel${expanded ? ' expanded' : ''}`}
                aria-expanded={expanded}
                onMouseEnter={() => setActiveWorkflowIdx(idx)}
                onClick={() => setActiveWorkflowIdx(idx)}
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
