import { useState } from 'react';
import {
  BUILD_OPTIONS_CHECKS,
  BUILD_OPTIONS_DATA,
  BUILD_OPTIONS_WORKFLOW,
} from '../../data/agentPages';
import { Icon } from '../Icon';

export function BuildOptionsPage({ onOpenSignup, onOpenDemo, onSubmitAddress }) {
  const [selectedIdx, setSelectedIdx] = useState(1); // Detached ADU default
  const [splitPct, setSplitPct] = useState(72);
  const [heroAddress, setHeroAddress] = useState('');

  const option = BUILD_OPTIONS_DATA[selectedIdx];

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
      {/* 1. Centered Editorial Hero + 3 Interactive Option Cards */}
      <section className="buildHeroCentered">
        <small>
          <Icon name="Layers" /> Real estate agents &nbsp;·&nbsp; 02 / 09
        </small>
        <h1>
          Compare <em>build options</em> with the trade-offs in view.
        </h1>
        <p>
          Explore sample costs, space, and project considerations for an attached
          addition, detached ADU, or garage conversion before discussing next steps.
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
            Sign up free to save comparisons →
          </button>
          <button type="button" className="agentLinkBtn" onClick={onOpenDemo}>
            <Icon name="CirclePlay" /> Book a live demo
          </button>
        </div>

        <div className="buildOptionCards" role="group" aria-label="Choose build option">
          {BUILD_OPTIONS_DATA.map((item, idx) => {
            const active = selectedIdx === idx;
            return (
              <button
                key={item.id}
                type="button"
                className={`buildOptionCard${active ? ' active' : ''}`}
                aria-pressed={active}
                onClick={() => setSelectedIdx(idx)}
              >
                <div className="buildOptionTop">
                  <span className="planTag">{item.tag}</span>
                  <strong>+{item.addedSqft} ft²</strong>
                </div>
                <h3>{item.label}</h3>
                <div className="buildOptionCost">{item.costRange}</div>
                <div className="buildOptionMeta">
                  <span>{item.timeline}</span>
                  <span>{item.costPerSqft}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <div className="agentChecksNote buildSampleDisclaimer">
        <Icon name="TriangleAlert" />
        <p><strong>Illustrative ranges only.</strong> Costs and timelines vary by location, design, site conditions, labor, and permit review. These examples are not quotes, approvals, or a promise of rental income. Confirm scope with local professionals.</p>
      </div>

      {/* 2. Dark-Navy Spotlight Band for Selected Option */}
      <section className="buildSpotlight">
        <div className="buildSpotlightGrid">
          <div className="buildBlueprintCard">
            <div className="buildBlueprintHead">
              <div>
                <strong>{option.label}</strong>
                <span>418 Maple Lane · 7,500 ft² sample parcel</span>
              </div>
              <span className="buildBlueprintTag">{option.combinedSqft} total</span>
            </div>

            <div className="buildSvgStage buildCompareStage">
              <div className="buildCompareLabels">
                <span>Before: 1,650 ft²</span>
                <span>After: {option.combinedSqft}</span>
              </div>

              <div className="buildCompareViewport">
                {/* Base layer: Existing lot (Before) */}
                <svg
                  viewBox="0 0 300 252"
                  role="img"
                  aria-label={`Before and after comparison for ${option.label}`}
                >
                  <rect
                    x="40"
                    y="10"
                    width="220"
                    height="222"
                    fill="#122249"
                    stroke="#314678"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="56"
                    y="44"
                    width="188"
                    height="168"
                    fill="none"
                    stroke="#5d76b3"
                    strokeDasharray="4 4"
                    strokeWidth="1.2"
                  />
                  <text
                    x="150"
                    y="32"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="600"
                    fill="#9eb0db"
                  >
                    20 ft rear setback
                  </text>
                  <rect
                    x="64"
                    y="120"
                    width="96"
                    height="78"
                    fill="#243a6e"
                    stroke="#5470b0"
                    strokeWidth="1.2"
                  />
                  <text
                    x="112"
                    y="162"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="600"
                    fill="#e6ecff"
                  >
                    Main home
                  </text>
                  <rect
                    x="162"
                    y="136"
                    width="44"
                    height="62"
                    fill="#1b2d59"
                    stroke="#49639e"
                    strokeWidth="1.2"
                  />
                  <text
                    x="184"
                    y="170"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="600"
                    fill="#b5c4eb"
                  >
                    Garage
                  </text>
                </svg>

                {/* Overlay layer: Proposed build (After), clipped by splitPct */}
                <svg
                  className="buildCompareOverlay"
                  viewBox="0 0 300 252"
                  aria-hidden="true"
                  style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
                >
                  <defs>
                    <pattern
                      id="buildDarkStripes"
                      width="6"
                      height="6"
                      patternUnits="userSpaceOnUse"
                      patternTransform="rotate(45)"
                    >
                      <rect width="6" height="6" fill="#424afa" />
                      <path d="M0 0V6" stroke="#6efaff" strokeWidth="1.5" />
                    </pattern>
                  </defs>
                  <rect
                    x="40"
                    y="10"
                    width="220"
                    height="222"
                    fill="#122249"
                    stroke="#314678"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="56"
                    y="44"
                    width="188"
                    height="168"
                    fill="none"
                    stroke="#6efaff"
                    strokeDasharray="4 4"
                    strokeWidth="1.2"
                    opacity="0.6"
                  />
                  <text
                    x="150"
                    y="32"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="600"
                    fill="#6efaff"
                  >
                    20 ft rear setback
                  </text>
                  <rect
                    x="64"
                    y="120"
                    width="96"
                    height="78"
                    fill="#243a6e"
                    stroke="#5470b0"
                    strokeWidth="1.2"
                  />
                  <text
                    x="112"
                    y="162"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="600"
                    fill="#e6ecff"
                  >
                    Main home
                  </text>
                  <rect
                    x="162"
                    y="136"
                    width="44"
                    height="62"
                    fill="#1b2d59"
                    stroke="#49639e"
                    strokeWidth="1.2"
                  />
                  <text
                    x="184"
                    y="170"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="600"
                    fill="#b5c4eb"
                  >
                    Garage
                  </text>
                  <rect
                    x={option.svg.x}
                    y={option.svg.y}
                    width={option.svg.w}
                    height={option.svg.h}
                    fill="url(#buildDarkStripes)"
                    stroke="#6efaff"
                    strokeWidth="1.4"
                  />
                  <text
                    x={option.svg.x + option.svg.w / 2}
                    y={option.svg.y + option.svg.h / 2 + 3}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#ffffff"
                  >
                    {option.svg.label}
                  </text>
                </svg>

                <div
                  className="buildCompareDivider"
                  style={{ left: `${splitPct}%` }}
                  aria-hidden="true"
                >
                  <span>↔</span>
                </div>

                <input
                  type="range"
                  className="buildCompareRange"
                  min={10}
                  max={95}
                  value={splitPct}
                  aria-label="Drag to compare before and after lot footprint"
                  onChange={(e) => setSplitPct(Number(e.target.value))}
                />
              </div>
              <div className="buildCompareHint">Drag slider to compare before &amp; after</div>
            </div>
          </div>

          <div className="buildSpotlightDetails">
            <small>Selected layout · {option.tag}</small>
            <h2>{option.label} breakdown</h2>

            <div className="buildAreaTrackWrap">
              <div className="buildAreaLabelsDark">
                <span>Existing: 1,650 ft²</span>
                <strong>New total: {option.combinedSqft}</strong>
              </div>
              <div className="areaTrackDark">
                <div style={{ width: option.barPct }} />
              </div>
            </div>

            <div className="buildSpecList">
              <div>
                <span>Estimated build range</span>
                <strong>{option.costRange}</strong>
              </div>
              <div>
                <span>Utilities &amp; structure</span>
                <strong>{option.utilities}</strong>
              </div>
              <div>
                <span>Best buyer fit</span>
                <strong>{option.bestFor}</strong>
              </div>
              <div>
                <span>Permit path</span>
                <strong>{option.permitNote}</strong>
              </div>
            </div>

            <div className="buildDarkNote">
              <Icon name="Sparkles" />
              <div>
                <b>Pilot AI comparison note</b>
                <p>{option.pilotNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full Side-by-Side Comparison Matrix */}
      <section className="buildMatrixSection">
        <div className="agentSectionHead">
          <div>
            <small>At-a-glance matrix</small>
            <h2>All three options side by side.</h2>
          </div>
          <p>
            Give buyers a clear comparison table they can review with their partner
            or lender after the tour.
          </p>
        </div>

        <div className="compareTableWrap">
          <table className="compareTable buildMatrixTable">
            <thead>
              <tr>
                <th>Dimension</th>
                {BUILD_OPTIONS_DATA.map((item, idx) => (
                  <th
                    key={item.id}
                    className={selectedIdx === idx ? 'colFeatured' : undefined}
                  >
                    {item.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Added living area</td>
                {BUILD_OPTIONS_DATA.map((item, idx) => (
                  <td
                    key={item.id}
                    className={selectedIdx === idx ? 'colFeatured' : undefined}
                  >
                    <strong>+{item.addedSqft} ft²</strong>
                  </td>
                ))}
              </tr>
              <tr>
                <td>Estimated build range</td>
                {BUILD_OPTIONS_DATA.map((item, idx) => (
                  <td
                    key={item.id}
                    className={selectedIdx === idx ? 'colFeatured' : undefined}
                  >
                    {item.costRange}
                  </td>
                ))}
              </tr>
              <tr>
                <td>Timeline</td>
                {BUILD_OPTIONS_DATA.map((item, idx) => (
                  <td
                    key={item.id}
                    className={selectedIdx === idx ? 'colFeatured' : undefined}
                  >
                    {item.timeline}
                  </td>
                ))}
              </tr>
              <tr>
                <td>Utilities &amp; tie-in</td>
                {BUILD_OPTIONS_DATA.map((item, idx) => (
                  <td
                    key={item.id}
                    className={selectedIdx === idx ? 'colFeatured' : undefined}
                  >
                    {item.utilities}
                  </td>
                ))}
              </tr>
              <tr>
                <td>Best buyer fit</td>
                {BUILD_OPTIONS_DATA.map((item, idx) => (
                  <td
                    key={item.id}
                    className={selectedIdx === idx ? 'colFeatured' : undefined}
                  >
                    {item.bestFor}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Asymmetric 2-Column Split: Field Scenarios + Verification Scope */}
      <section className="buildSplitSection">
        <div className="buildSplitLeft">
          <small>In the field</small>
          <h2>How agents use build comparisons.</h2>
          <div className="buildScenarioList">
            {BUILD_OPTIONS_WORKFLOW.map((card) => (
              <div key={card.step} className="buildScenarioItem">
                <small>{card.step}</small>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="buildSplitRight">
          <small>Scope &amp; trade-offs</small>
          <h3>What Pilot checks before you recommend a layout</h3>
          <div className="buildCheckGroups">
            {BUILD_OPTIONS_CHECKS.map((col) => (
              <div key={col.group} className="buildCheckGroup">
                <span className="planTag">{col.badge} · {col.group}</span>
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
        </div>
      </section>
    </>
  );
}
