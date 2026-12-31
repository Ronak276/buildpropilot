import { useEffect, useRef, useState } from 'react';

export function FeasibilityReport({
  address,
  option,
  onSelectOption,
  onNewSearch,
}) {
  const placeRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (address) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      placeRef.current?.focus({ preventScroll: true });
    }
  }, [address]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for older browsers
      window.prompt('Copy this shareable report link:', window.location.href);
    }
  };

  const isAdu = option === 1;
  const [rx, ry, rw, rh] = isAdu ? [143, 55, 92, 50] : [88, 85, 92, 33];

  return (
    <main id="feasibility" hidden={!address}>
      {address && (
        <div className="propertyReport">
          <div className="reportBar">
            <div id="reportBrand">
              <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); onNewSearch(); }}>
                <img
                  className="pilotLogo"
                  src="/buildpropilot-logo.svg"
                  alt="BuildProPilot"
                  width={325}
                  height={66}
                />
              </a>
            </div>
            <button id="another" onClick={onNewSearch}>
              ← New search
            </button>
            <button id="shareReport" onClick={handleCopyLink}>
              {copied ? 'Link copied ✓' : 'Copy share link'}
            </button>
            <button
              className="primary"
              id="printReport"
              onClick={() => window.print()}
            >
              Print / Save PDF
            </button>
          </div>

          <div className="reportHead">
            <small>Property feasibility &nbsp; / &nbsp; Sample report</small>
            <h1 ref={placeRef} className="place" tabIndex={-1}>
              {address}
            </h1>
            <p>
              Illustrative figures only. No property records were checked for this
              address.
            </p>
          </div>

          <div className="reportBody">
            <div className="metrics">
              <div>
                Lot area<strong>7,500 ft²</strong>
              </div>
              <div>
                Existing home<strong>1,650 ft²</strong>
              </div>
              <div>
                Rear setback<strong>20 ft</strong>
              </div>
            </div>

            <div className="compare">
              <div className="sitePlan">
                <svg
                  viewBox="0 0 300 252"
                  role="img"
                  aria-label="Illustrative lot with existing house and proposed floor area"
                >
                  <defs>
                    <pattern
                      id="stripes"
                      width="6"
                      height="6"
                      patternUnits="userSpaceOnUse"
                      patternTransform="rotate(45)"
                    >
                      <rect width="6" height="6" fill="#4548ef" />
                      <path d="M0 0V6" stroke="#888aff" strokeWidth="2" />
                    </pattern>
                  </defs>
                  <path
                    d="M40 10H260V232H40Z"
                    fill="#ffffffaa"
                    stroke="#8696ba"
                  />
                  <path
                    d="M56 48H244V210H56Z"
                    fill="none"
                    stroke="#91a2d0"
                    strokeDasharray="4 4"
                  />
                  <text x="150" y="33">
                    20 ft setback
                  </text>
                  <path
                    d="M69 118H180V199H69Z"
                    fill="#c6d3ee"
                    stroke="#869dc6"
                  />
                  <text x="124" y="163">
                    Existing home
                  </text>
                  <g id="proposed">
                    <rect
                      x={rx}
                      y={ry}
                      width={rw}
                      height={rh}
                      fill="url(#stripes)"
                    />
                    <text
                      x={rx + rw / 2}
                      y={ry + rh / 2 + 4}
                      fill="white"
                    >
                      {isAdu ? '600 ft²' : '350 ft²'}
                    </text>
                  </g>
                  <g fill="#c7e4dc" stroke="#83b8af">
                    <circle cx="221" cy="181" r="13" />
                    <circle cx="229" cy="160" r="9" />
                    <circle cx="79" cy="72" r="11" />
                  </g>
                </svg>
                <div>Illustrative site plan · Not to scale</div>
              </div>

              <div className="scenario">
                <small>Compare improvements</small>
                <div className="choices">
                  <button
                    aria-pressed={option === 0}
                    onClick={() => onSelectOption(0)}
                  >
                    Home addition
                  </button>
                  <button
                    aria-pressed={option === 1}
                    onClick={() => onSelectOption(1)}
                  >
                    Backyard ADU
                  </button>
                </div>
                <div className="estimateLabel">Estimated project cost</div>
                <div className="cost" aria-live="polite">
                  {isAdu ? '$180,000' : '$98,000'}
                </div>
                <div className="basis">
                  {isAdu ? '600 ft² × $300 per ft²' : '350 ft² × $280 per ft²'}
                </div>
                <div className="areaSummary">
                  <div>
                    Existing area <strong>1,650 ft²</strong>
                  </div>
                  <div>
                    Combined area{' '}
                    <strong id="combined">{isAdu ? '2,250 ft²' : '2,000 ft²'}</strong>
                  </div>
                </div>
                <div className="areaTrack">
                  <div style={{ width: isAdu ? '26.67%' : '17.5%' }}></div>
                </div>
                <p className="insight">
                  {isAdu
                    ? 'A detached accessory dwelling unit adds 250 ft² more than the addition. Verify access, utility connections and local ADU rules.'
                    : 'An attached addition could extend the living area to 2,000 ft². Confirm the foundation and setback requirements before pricing the work.'}
                </p>
              </div>
            </div>

            <div className="verify">
              <small>Before you build</small>
              <p>
                Confirm the lot boundaries and setbacks with your planning office. Ask a
                local contractor for a quote that includes design, permits and site work.
              </p>
            </div>

            <div className="reportShareCTA">
              <div>
                <small>BuildProPilot</small>
                <strong>Want to check another property?</strong>
              </div>
              <button type="button" className="primary" onClick={onNewSearch}>
                Check your own address →
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
