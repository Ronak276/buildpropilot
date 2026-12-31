import { useEffect, useRef } from 'react';
import {
  DOCK_ICONS,
  DOCK_LABELS,
  FEATURE_TO_DOCK,
  FEATURES,
  PILOT_NOTES,
  ROLE_GROUPS,
} from '../data/features';
import { Icon } from './Icon';

function MiniPlot({ detached }) {
  return (
    <div className="miniPlot">
      <b></b>
      <i className={detached ? 'detached' : 'attached'}></i>
    </div>
  );
}

function ProgressSteps({ steps, current }) {
  return (
    <div className="progressSteps">
      {steps.map((label, idx) => (
        <span
          key={label}
          className={idx < current ? 'done' : idx === current ? 'now' : ''}
        >
          <b>{idx < current ? '✓' : `0${idx + 1}`}</b>
          {label}
        </span>
      ))}
    </div>
  );
}

function Bars({ rows, widths }) {
  return (
    <div className="bars">
      {rows.map(([label, val], idx) => (
        <div key={label}>
          {label}
          <strong>{val}</strong>
          <div>
            <b style={{ width: `${widths[idx]}%` }}></b>
          </div>
        </div>
      ))}
    </div>
  );
}

function Records({ title, rows }) {
  return (
    <div className="records">
      <div>{title}</div>
      {rows.map(([label, val], idx) => (
        <div key={label}>
          <span>{label}</span>
          <strong className={`flag f${idx}`}>{val}</strong>
        </div>
      ))}
    </div>
  );
}

function FeaturePanelBody({ featureIndex, rows }) {
  switch (featureIndex) {
    case 0:
      return (
        <>
          <div className="paper">
            <b>Inspection.pdf &nbsp; / &nbsp; Page 8</b>
            <hr />
            <mark>Water leak below kitchen sink</mark>
            <hr />
          </div>
          <Records title="Document cross-check" rows={rows.slice(1)} />
        </>
      );
    case 1:
      return <Records title="Daily portfolio review  ·  7:00 AM" rows={rows} />;
    case 2:
      return <Bars rows={rows} widths={[91.5, 6, 100]} />;
    case 3:
      return (
        <>
          <div className="total">
            Kitchen budget <b>$35,000</b>
          </div>
          <Bars rows={rows} widths={[54, 37, 9]} />
        </>
      );
    case 4:
      return (
        <>
          <div className="photoLog"></div>
          <Records title="Site journal  /  Kitchen" rows={rows} />
        </>
      );
    case 5:
      return (
        <>
          <div className="tileSample">
            <i></i>Submittal 08 &nbsp; / &nbsp; Kitchen tile
          </div>
          <Records title="Review queue" rows={rows} />
        </>
      );
    case 6:
      return (
        <>
          <ProgressSteps steps={['Invited', 'Verified', 'Renewal']} current={2} />
          <Records title="Document checks" rows={rows} />
        </>
      );
    case 7:
      return (
        <>
          <div className="week">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => (
              <span key={idx}>
                {day}
                <b className={[0, 2, 5].includes(idx) ? 'event' : ''}>{8 + idx}</b>
              </span>
            ))}
          </div>
          <Records title="Listing week" rows={rows} />
        </>
      );
    case 8:
      return (
        <>
          <div className="total">
            Change order 03 <b>+$850</b>
          </div>
          <Bars rows={rows} widths={[100, 28, 72]} />
        </>
      );
    case 9:
      return (
        <>
          <div className="propertyPhoto">Maple Lane &nbsp; / &nbsp; Buyer summary</div>
          <Records title="Purchase breakdown" rows={rows} />
        </>
      );
    case 10:
      return (
        <div className="mapView">
          <MiniPlot detached />
          <Records title="Parcel details" rows={rows} />
        </div>
      );
    case 11:
      return (
        <>
          <div className="duo">
            <div>
              <MiniPlot detached={false} />
              Addition · 350 ft²
            </div>
            <div>
              <MiniPlot detached />
              Detached ADU · 600 ft²
            </div>
          </div>
          <div className="total">
            Existing area <b>1,650 ft²</b>
          </div>
        </>
      );
    case 12:
      return (
        <>
          <div className="duo">
            <div>
              Quote A<b>$8,400</b>Includes installation
            </div>
            <div>
              Quote B<b>$7,200</b>Supply only
            </div>
          </div>
          <div className="total">
            Price difference <b>$1,200</b>
          </div>
        </>
      );
    case 13:
      return (
        <>
          <ProgressSteps steps={['Submitted', 'Review', 'Issued']} current={1} />
          <Records title="Permit  /  Kitchen remodel" rows={rows} />
        </>
      );
    case 14:
      return (
        <>
          <div className="total">
            Draw schedule <b>$35,000</b>
          </div>
          <div className="draws"></div>
          <Records title="Funding milestones" rows={rows} />
        </>
      );
    case 15:
      return (
        <div className="shortlist">
          {rows.map(([title, status]) => (
            <div key={title}>
              <div className="listing"></div>
              <b>{title}</b>
              {status}
            </div>
          ))}
        </div>
      );
    case 16:
      return (
        <div className="gantt">
          <div>
            <b>Project phase</b>
            <span>Week 1</span>
            <span>Week 2</span>
            <span>Week 3</span>
            <span>Week 4</span>
          </div>
          {rows.map(([phase, label], idx) => (
            <div key={phase}>
              <b>{phase}</b>
              <span className={`phase p${idx}`}>{label}</span>
            </div>
          ))}
        </div>
      );
    case 17:
      return (
        <>
          <div className="total">
            Estimated resale <b>$590,000</b>
          </div>
          <Records title="Scenario breakdown" rows={rows} />
        </>
      );
    default:
      return null;
  }
}

export function PlatformSection({
  activeFeature,
  reducedMotion,
  onSelectFeature,
  registerScrollToFeature,
}) {
  const trackRef = useRef(null);
  const agentsRef = useRef(null);
  const tasksRef = useRef(null);
  const workspaceRef = useRef(null);
  const captionRef = useRef(null);
  const taskButtonRefs = useRef([]);
  const prevFeatureRef = useRef(activeFeature);
  const activeFeatureRef = useRef(activeFeature);
  const programmaticScrollRef = useRef(false);
  const scrollTimerRef = useRef(null);

  activeFeatureRef.current = activeFeature;

  const activeRole = ROLE_GROUPS[0].includes(activeFeature) ? 0 : 1;
  const flatOrder = ROLE_GROUPS.flat();
  const flatIndex = flatOrder.indexOf(activeFeature);
  const stepNum = (flatIndex % 9) + 1;

  // Scroll-to-feature helper exposed to parent (Hero signal & Footer links)
  useEffect(() => {
    const scrollToFeature = (idx, shouldScrollIntoView = false) => {
      onSelectFeature(idx);
      const track = trackRef.current;
      const agents = agentsRef.current;
      if (!track || !agents) return;

      if (track.offsetHeight <= agents.offsetHeight) {
        if (shouldScrollIntoView) agents.scrollIntoView();
        return;
      }

      const stepIdx = flatOrder.indexOf(idx) % 9;
      const targetY =
        track.getBoundingClientRect().top +
        window.scrollY +
        ((track.offsetHeight - agents.offsetHeight) * stepIdx) / 8;

      programmaticScrollRef.current = true;
      clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = setTimeout(() => {
        programmaticScrollRef.current = false;
      }, 1400);

      window.scrollTo({
        top: targetY,
        behavior: reducedMotion ? 'instant' : 'smooth',
      });
    };

    registerScrollToFeature(scrollToFeature);
  }, [onSelectFeature, reducedMotion, registerScrollToFeature, flatOrder]);

  // Sticky scroll-scrubbing through the 9 features of the active role
  useEffect(() => {
    let rafId = 0;

    const clearProgrammatic = () => {
      programmaticScrollRef.current = false;
      clearTimeout(scrollTimerRef.current);
    };

    const syncOnScroll = () => {
      rafId = 0;
      const track = trackRef.current;
      const agents = agentsRef.current;
      if (
        programmaticScrollRef.current ||
        !track ||
        !agents ||
        track.offsetHeight <= agents.offsetHeight ||
        !track.offsetHeight
      ) {
        return;
      }

      const { top, bottom } = track.getBoundingClientRect();
      if (top > window.innerHeight || bottom < 0) return;

      const progress = Math.min(
        1,
        Math.max(0, -top / (track.offsetHeight - agents.offsetHeight))
      );
      const current = activeFeatureRef.current;
      const group = ROLE_GROUPS.find((g) => g.includes(current)) || ROLE_GROUPS[0];
      const next = group[Math.round(progress * 8)];
      if (next !== current) {
        onSelectFeature(next);
      }
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(syncOnScroll);
      }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);
    window.addEventListener('wheel', clearProgrammatic, { passive: true });
    window.addEventListener('touchstart', clearProgrammatic, { passive: true });
    window.addEventListener('keydown', clearProgrammatic, { passive: true });
    window.addEventListener('scrollend', clearProgrammatic);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      window.removeEventListener('wheel', clearProgrammatic);
      window.removeEventListener('touchstart', clearProgrammatic);
      window.removeEventListener('keydown', clearProgrammatic);
      window.removeEventListener('scrollend', clearProgrammatic);
    };
  }, [onSelectFeature]);

  // Center active task pill horizontally on narrow screens & animate workspace swap
  useEffect(() => {
    const tasksEl = tasksRef.current;
    const btnEl = taskButtonRefs.current[activeFeature];
    if (tasksEl && btnEl && tasksEl.scrollWidth > tasksEl.clientWidth) {
      tasksEl.scrollLeft +=
        btnEl.getBoundingClientRect().left -
        tasksEl.getBoundingClientRect().left -
        (tasksEl.clientWidth - btnEl.offsetWidth) / 2;
    }

    const prev = prevFeatureRef.current;
    prevFeatureRef.current = activeFeature;

    if (prev !== activeFeature && !reducedMotion) {
      const dir = Math.sign(
        flatOrder.indexOf(activeFeature) - flatOrder.indexOf(prev)
      );
      if (dir && workspaceRef.current && captionRef.current) {
        [...workspaceRef.current.children, captionRef.current].forEach((el, idx) => {
          el.animate(
            [
              { opacity: 0, transform: `translateY(${dir * 26}px)` },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            {
              duration: 490,
              easing: 'cubic-bezier(.22,1,.36,1)',
              delay: 55 + idx * 48,
              fill: 'backwards',
            }
          );
        });
      }
    }
  }, [activeFeature, reducedMotion, flatOrder]);

  const [, title, panelTitle, caption, ...rawRows] = FEATURES[activeFeature];
  const rows = rawRows.map((r) => r.split('|'));

  const handleNext = () => {
    const group = ROLE_GROUPS.find((g) => g.includes(activeFeature)) || ROLE_GROUPS[0];
    const nextIdx = group[(group.indexOf(activeFeature) + 1) % group.length];
    taskButtonRefs.current[nextIdx]?.click();
  };

  const handleRoleSwitch = (roleIdx) => {
    if (!ROLE_GROUPS[roleIdx].includes(activeFeature)) {
      taskButtonRefs.current[ROLE_GROUPS[roleIdx][0]]?.click();
    }
  };

  return (
    <section id="platform">
      <small>01 / Platform</small>
      <h2>One home, two perspectives.</h2>
      <p>
        Explore Maple Lane from a buyer’s first questions to a homeowner’s renovation. Each
        example shows a different stage or scenario.
      </p>

      <div ref={trackRef} className="featureTrack">
        <div
          ref={agentsRef}
          id="agents"
          style={{ '--step': `${(stepNum / 9) * 100}%` }}
        >
          <div id="roles" role="group" aria-label="Show examples for">
            <button
              aria-pressed={activeRole === 0}
              onClick={() => handleRoleSwitch(0)}
            >
              Homeowners
            </button>
            <button
              aria-pressed={activeRole === 1}
              onClick={() => handleRoleSwitch(1)}
            >
              Real estate agents
            </button>
            <span className="stepInfo">
              <span>Scroll to explore</span>
              <b id="featureStep">{String(stepNum).padStart(2, '0')} / 09</b>
            </span>
          </div>

          <div ref={tasksRef} id="tasks">
            {flatOrder.map((featIdx) => {
              const [iconName, featTitle] = FEATURES[featIdx];
              const isHidden = !ROLE_GROUPS[activeRole].includes(featIdx);
              return (
                <button
                  key={featIdx}
                  ref={(el) => {
                    taskButtonRefs.current[featIdx] = el;
                  }}
                  hidden={isHidden}
                  aria-pressed={featIdx === activeFeature}
                  onClick={() => {
                    const track = trackRef.current;
                    const agents = agentsRef.current;
                    onSelectFeature(featIdx);
                    if (track && agents && track.offsetHeight > agents.offsetHeight) {
                      const stepIdx = flatOrder.indexOf(featIdx) % 9;
                      const targetY =
                        track.getBoundingClientRect().top +
                        window.scrollY +
                        ((track.offsetHeight - agents.offsetHeight) * stepIdx) / 8;
                      programmaticScrollRef.current = true;
                      clearTimeout(scrollTimerRef.current);
                      scrollTimerRef.current = setTimeout(() => {
                        programmaticScrollRef.current = false;
                      }, 1400);
                      window.scrollTo({
                        top: targetY,
                        behavior: reducedMotion ? 'instant' : 'smooth',
                      });
                    }
                  }}
                >
                  <Icon name={iconName} />
                  {featTitle}
                </button>
              );
            })}
          </div>

          <article>
            <div className="previewLabel">Desktop preview &nbsp; / &nbsp; Sample project</div>
            <div id="report">
              <div className="monitor">
                <div className="deskTop">
                  <b>
                    <img
                      className="pilotLogo"
                      src="/buildpropilot-logo.svg"
                      alt="BuildProPilot"
                      width={325}
                      height={66}
                    />
                  </b>
                  <span>Maple Lane &nbsp; / &nbsp; Sample project</span>
                  <Icon name="Bell" />
                  <strong>JD</strong>
                </div>
                <div className="deskBody">
                  <div className="dock" aria-hidden="true">
                    {DOCK_LABELS.map((label, dockIdx) => (
                      <div
                        key={label}
                        className={FEATURE_TO_DOCK[activeFeature] === dockIdx ? 'current' : ''}
                      >
                        <Icon name={DOCK_ICONS[dockIdx]} />
                        {label}
                      </div>
                    ))}
                  </div>
                  <div ref={workspaceRef} className="workspace" key={activeFeature}>
                    <div className="deskHeading">
                      <h3>{title}</h3>
                      <span>Demo</span>
                    </div>
                    <div className="deskPanel">
                      <b>{panelTitle}</b>
                      <FeaturePanelBody featureIndex={activeFeature} rows={rows} />
                    </div>
                    <div className="assistantNote">
                      <Icon name="Sparkles" />
                      <div>
                        <b>Pilot AI</b>
                        {PILOT_NOTES[activeFeature]}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="stand"></div>
              <p ref={captionRef} className="featureCaption">
                {caption}
              </p>
            </div>
            <button id="next" onClick={handleNext}>
              Next feature <Icon name="ArrowRight" />
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
