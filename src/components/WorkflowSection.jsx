import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ALERT_ICONS,
  BRIEFING_DAYS,
  METRIC_LABELS,
  STORY_TABS,
  TASK_TIMES,
} from '../data/briefing';
import { Icon } from './Icon';

function formatDate(date, options) {
  return date.toLocaleDateString('en-US', options);
}

export function WorkflowSection({ reducedMotion }) {
  const [chapter, setChapter] = useState(0);
  const [autoPlay, setAutoPlay] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [inView, setInView] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [dayOffset, setDayOffset] = useState(0);
  const [updatedTime, setUpdatedTime] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [checkedTasks, setCheckedTasks] = useState([false, false, false]);
  const [sheetState, setSheetState] = useState(null); // { index, isProperty }

  const sectionRef = useRef(null);
  const handsetRef = useRef(null);
  const phoneWindowRef = useRef(null);
  const phoneFeedRef = useRef(null);
  const tabRefs = useRef([]);
  const fullBriefRef = useRef(null);
  const briefPanelRef = useRef(null);
  const sheetCloseRef = useRef(null);

  const todayFormatted = useMemo(
    () => formatDate(new Date(), { weekday: 'long', month: 'short', day: 'numeric' }),
    []
  );

  const switchChapter = useCallback((idx) => {
    setSheetState(null);
    setChapter(idx);
  }, []);

  // Sync phoneFeed vertical scroll & tab progress CSS vars
  useEffect(() => {
    const feed = phoneFeedRef.current;
    if (feed && feed.children[chapter]) {
      feed.style.transform = `translateY(-${feed.children[chapter].offsetTop}px)`;
    }
    tabRefs.current.forEach((btn, idx) => {
      btn?.style.setProperty('--fill', idx < chapter ? '100%' : '0%');
    });
  }, [chapter]);

  // Sync autoPlay when global pause button toggles reducedMotion
  useEffect(() => {
    setAutoPlay(!reducedMotion);
  }, [reducedMotion]);

  // Auto-advance timer using requestAnimationFrame
  useEffect(() => {
    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const shouldRun = autoPlay && inView && !briefOpen && !document.hidden;
    sectionRef.current?.classList.toggle('resting', !shouldRun);

    if (!shouldRun) return;

    const tick = (now) => {
      elapsed += Math.min(80, now - lastTime);
      lastTime = now;
      if (elapsed >= 8200) {
        elapsed = 0;
        setChapter((prev) => (prev + 1) % STORY_TABS.length);
        return;
      }
      tabRefs.current[chapter]?.style.setProperty('--fill', `${elapsed / 82}%`);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoPlay, inView, briefOpen, chapter]);

  // IntersectionObserver, ResizeObserver, visibilitychange
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        sectionRef.current?.classList.add('resting');
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    let io;
    if (handsetRef.current) {
      io = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.35 }
      );
      io.observe(handsetRef.current);
    }

    let ro;
    if (phoneWindowRef.current) {
      ro = new ResizeObserver(() => {
        const feed = phoneFeedRef.current;
        if (feed && feed.children[chapter]) {
          feed.style.transform = `translateY(-${feed.children[chapter].offsetTop}px)`;
        }
      });
      ro.observe(phoneWindowRef.current);
    }

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      io?.disconnect();
      ro?.disconnect();
    };
  }, [chapter]);

  // Focus close button when phone sheet opens
  useEffect(() => {
    if (sheetState) {
      sheetCloseRef.current?.focus({ preventScroll: true });
    }
  }, [sheetState]);

  // Animate briefing rows/metrics when dayOffset or updatedTime changes
  useEffect(() => {
    if (!briefOpen || document.documentElement.classList.contains('stop')) return;
    briefPanelRef.current
      ?.querySelectorAll('.briefMetrics>div,.briefRow')
      .forEach((el, idx) => {
        el.animate([{ opacity: 0, translate: '0 9px' }, {}], {
          duration: 380,
          delay: idx * 32,
          fill: 'backwards',
        });
      });
  }, [briefOpen, dayOffset, updatedTime]);

  const stopAutoPlay = () => {
    setAutoPlay(false);
  };

  const openFullBrief = () => {
    const dlg = fullBriefRef.current;
    if (!dlg) return;
    dlg.showModal();
    dlg.scrollTop = 0;
    setBriefOpen(true);
  };

  const closeFullBrief = () => {
    fullBriefRef.current?.close();
    setBriefOpen(false);
  };

  const handleRunBrief = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setDayOffset(0);
      setUpdatedTime(
        new Date().toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        })
      );
      setIsRefreshing(false);
    }, 950);
  };

  const toggleTask = (idx) => {
    stopAutoPlay();
    setCheckedTasks((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const doneCount = checkedTasks.filter(Boolean).length;
  const firstDay = BRIEFING_DAYS[0];
  const activeBriefDay = BRIEFING_DAYS[dayOffset];
  const briefDateObj = new Date();
  briefDateObj.setDate(briefDateObj.getDate() - dayOffset);

  return (
    <section ref={sectionRef} id="workflow" aria-label="AI daily briefing">
      <div className="morningShow">
        <div className="morningCopy">
          <small>
            <Icon name="Sunrise" /> 02 &nbsp; / &nbsp; AI daily briefing
          </small>
          <h2>
            Wake up to
            <br />
            <em>a clear plan.</em>
          </h2>
          <p>
            Every morning, Pilot reads your project updates, flags delays and puts the
            decisions that need you first.
          </p>

          <div className="storyTabs" aria-label="App preview chapters">
            {STORY_TABS.map((tab, idx) => (
              <button
                key={tab.num}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                aria-pressed={chapter === idx}
                onClick={() => switchChapter(idx)}
              >
                <span>{tab.num}</span>
                {tab.title}
                <small>{tab.desc}</small>
              </button>
            ))}
          </div>

          <div className="demoBar">
            <button id="openBrief" onClick={openFullBrief}>
              Read sample briefing ↗
            </button>
            <button id="toggleBrief" onClick={() => setAutoPlay((p) => !p)}>
              {autoPlay ? 'Ⅱ   Pause demo' : '▷   Play demo'}
            </button>
          </div>
        </div>

        <div className="appStage">
          <div className="aura"></div>
          <div
            ref={handsetRef}
            className="handset"
            aria-label="BuildProPilot mobile app preview"
          >
            <div
              className="deviceScreen"
              onKeyDown={(e) => {
                if (e.key === 'Escape') setSheetState(null);
              }}
            >
              <div className="phoneStatus">
                <b>7:00</b>
                <i></i>
                <span>
                  <Icon name="Signal" />
                  <Icon name="Wifi" />
                  <Icon name="BatteryFull" />
                </span>
              </div>

              <div className="phoneBrand">
                <img
                  className="pilotLogo"
                  src="/buildpropilot-logo.svg"
                  alt="BuildProPilot"
                  width={325}
                  height={66}
                />
                <button
                  data-view="1"
                  aria-label="View notifications"
                  onClick={() => {
                    stopAutoPlay();
                    switchChapter(1);
                  }}
                >
                  <Icon name="Bell" />
                </button>
                <span>JD</span>
              </div>

              <div ref={phoneWindowRef} className="phoneWindow">
                <div ref={phoneFeedRef} id="phoneFeed">
                  <div className="phoneChapter" inert={chapter !== 0 ? '' : undefined}>
                    <div className="appDate">{todayFormatted}</div>
                    <div className="appTitle">Good morning, Jamie.</div>
                    <button
                      className="aiDigest"
                      data-view="1"
                      onClick={() => {
                        stopAutoPlay();
                        switchChapter(1);
                      }}
                    >
                      <span>
                        <Icon name="Sparkles" />
                        AI briefing
                      </span>
                      <strong>
                        2 overdue items
                        <br />
                        need your attention.
                      </strong>
                      <span>
                        Review alerts <Icon name="ArrowRight" />
                      </span>
                    </button>
                    <div className="quickStats">
                      <span>
                        <b>3</b>Projects
                      </span>
                      <span>
                        <b>12</b>Open tasks
                      </span>
                      <span>
                        <b>4</b>Open RFIs
                      </span>
                    </div>
                    <div className="appSub">Around your portfolio</div>
                    {['Maple Lane', 'Oak Street', 'Lake Road'].map((prop, idx) => (
                      <button
                        key={prop}
                        className="propRow"
                        data-property={idx}
                        onClick={() => {
                          stopAutoPlay();
                          setSheetState({ index: idx, isProperty: true });
                        }}
                      >
                        <span className="thumb"></span>
                        <span>
                          <strong>{prop}</strong>
                          {
                            [
                              'Plumbing decision due',
                              'Missing roof estimate',
                              'On schedule',
                            ][idx]
                          }
                        </span>
                        <Icon name="ChevronRight" />
                      </button>
                    ))}
                  </div>

                  <div className="phoneChapter" inert={chapter !== 1 ? '' : undefined}>
                    <div className="appDate">Daily briefing &nbsp; / &nbsp; 7:00 AM</div>
                    <div className="appTitle">Priority alerts</div>
                    <div className="alertCount">
                      <span>2 overdue</span>
                      <span>1 due today</span>
                    </div>
                    {firstDay.items.map(([prop, title, desc], idx) => (
                      <button
                        key={title}
                        className="alertRow"
                        data-alert={idx}
                        onClick={() => {
                          stopAutoPlay();
                          setSheetState({ index: idx, isProperty: false });
                        }}
                      >
                        <span className="alertMark">
                          <Icon name={ALERT_ICONS[idx]} />
                        </span>
                        <span>
                          <small>{prop}</small>
                          <strong>{title}</strong>
                          <span>{desc}</span>
                        </span>
                        <Icon name="ChevronRight" />
                      </button>
                    ))}
                    <button
                      className="appCTA"
                      data-view="2"
                      onClick={() => {
                        stopAutoPlay();
                        switchChapter(2);
                      }}
                    >
                      View today’s tasks <Icon name="ArrowRight" />
                    </button>
                  </div>

                  <div className="phoneChapter" inert={chapter !== 2 ? '' : undefined}>
                    <div className="appDate">{todayFormatted}</div>
                    <div className="appTitle">Today’s tasks</div>
                    <div className="taskProgress">
                      <div
                        id="taskRing"
                        style={{ '--done': `${doneCount * 120}deg` }}
                      >
                        <b>{doneCount}/3</b>
                      </div>
                      <div>
                        <strong>Morning priorities</strong>
                        <span id="taskStatus">
                          {doneCount === 3
                            ? 'All caught up!'
                            : `${3 - doneCount} ${doneCount === 2 ? 'task' : 'tasks'} left before noon`}
                        </span>
                      </div>
                    </div>
                    {firstDay.items.map(([prop, , , taskTitle, taskDesc], idx) => (
                      <button
                        key={taskTitle}
                        className="checkRow"
                        aria-pressed={checkedTasks[idx]}
                        onClick={() => toggleTask(idx)}
                      >
                        <span className="checkMark">
                          <Icon name="Check" />
                        </span>
                        <span>
                          <strong>{taskTitle}</strong>
                          <span>{taskDesc}</span>
                          <small>
                            <Icon name="Clock" />
                            {TASK_TIMES[idx]} &nbsp; · &nbsp; {prop}
                          </small>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="phoneBottom" aria-label="App navigation">
                <button
                  data-view="0"
                  aria-pressed={chapter === 0}
                  onClick={() => {
                    stopAutoPlay();
                    switchChapter(0);
                  }}
                >
                  <Icon name="Sunrise" />
                  Today
                </button>
                <button
                  data-view="1"
                  aria-pressed={chapter === 1}
                  onClick={() => {
                    stopAutoPlay();
                    switchChapter(1);
                  }}
                >
                  <Icon name="Bell" />
                  Alerts
                </button>
                <button
                  data-view="2"
                  aria-pressed={chapter === 2}
                  onClick={() => {
                    stopAutoPlay();
                    switchChapter(2);
                  }}
                >
                  <Icon name="ListChecks" />
                  Tasks
                </button>
                <button
                  id="phoneMore"
                  onClick={() => {
                    stopAutoPlay();
                    openFullBrief();
                  }}
                >
                  <Icon name="Files" />
                  Reports
                </button>
              </div>

              <div
                className="appSheet"
                hidden={!sheetState}
                onClick={(e) => {
                  if (e.target === e.currentTarget || e.target.closest('button')) {
                    setSheetState(null);
                  }
                }}
              >
                {sheetState && (() => {
                  const [prop, title, , , , source, detail] =
                    firstDay.items[sheetState.index];
                  const onSchedule = sheetState.isProperty && sheetState.index === 2;
                  return (
                    <div>
                      <small>{prop}</small>
                      <button
                        ref={sheetCloseRef}
                        aria-label="Close details"
                        onClick={() => setSheetState(null)}
                      >
                        ×
                      </button>
                      <strong>{onSchedule ? 'On schedule' : title}</strong>
                      <p>
                        {onSchedule
                          ? 'No overdue items. Your next scheduled update is tomorrow morning.'
                          : detail}
                      </p>
                      {!onSchedule && (
                        <>
                          <small>{source}</small>
                          <button
                            className="appCTA"
                            onClick={() => {
                              setSheetState(null);
                              switchChapter(2);
                            }}
                          >
                            See tasks →
                          </button>
                        </>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={fullBriefRef}
        id="fullBrief"
        aria-label="Full daily briefing"
        onClose={() => setBriefOpen(false)}
      >
        <button className="close" aria-label="Close briefing" onClick={closeFullBrief}>
          ×
        </button>
        <div className="briefToolbar">
          <div>
            <h2>
              <Icon name="Sparkles" />
              BuildProPilot AI Daily Briefing
            </h2>
            <p>Every morning, Pilot reviews your projects, tasks, RFIs and approvals.</p>
          </div>
          <div className="briefTools">
            <div className="datePicker">
              <button
                id="older"
                aria-label="Previous morning"
                disabled={dayOffset === BRIEFING_DAYS.length - 1}
                onClick={() => {
                  setUpdatedTime(null);
                  setDayOffset((d) => d + 1);
                }}
              >
                ‹
              </button>
              <span id="briefDate">
                {formatDate(briefDateObj, {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
              <button
                id="newer"
                aria-label="Next morning"
                disabled={dayOffset === 0}
                onClick={() => {
                  setUpdatedTime(null);
                  setDayOffset((d) => d - 1);
                }}
              >
                ›
              </button>
            </div>
            <button
              id="runBrief"
              disabled={isRefreshing}
              onClick={handleRunBrief}
            >
              <Icon name="RefreshCw" />
              <span>{isRefreshing ? 'Reviewing…' : 'Run now'}</span>
            </button>
          </div>
        </div>

        <div
          ref={briefPanelRef}
          id="briefPanel"
          aria-busy={isRefreshing ? 'true' : undefined}
        >
          <div className="briefHeader">
            <span className="sunIcon">
              <Icon name="Sunrise" />
            </span>
            <div>
              <div className="sender">
                BuildProPilot AI <span>Sample data</span>
              </div>
              <h3>
                Daily portfolio review{' '}
                <span>
                  —{' '}
                  {formatDate(briefDateObj, {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </h3>
            </div>
            <div className="briefTime" role="status">
              <Icon name="Clock" />
              {updatedTime ? `Updated ${updatedTime}` : '7:00 AM'}
            </div>
          </div>

          <div className="briefBody">
            <strong className="morning">Good morning. {activeBriefDay.lead}</strong>
            <p>{activeBriefDay.review}</p>
            <div className="briefMetrics">
              {METRIC_LABELS.map((label, idx) => (
                <div key={label}>
                  <b>{activeBriefDay.counts[idx]}</b>
                  {label}
                </div>
              ))}
            </div>
            <div className="briefColumns">
              {['Top alerts', 'Suggested actions'].map((colTitle, colIdx) => (
                <div key={colTitle}>
                  <h4>
                    {colTitle} <span>03</span>
                  </h4>
                  {activeBriefDay.items.map((item, rowIdx) => {
                    const [prop, alertTitle, alertDesc, actionTitle, actionDesc, source, detail] =
                      item;
                    const isUrgent = rowIdx < activeBriefDay.urgent;
                    return (
                      <details
                        key={`${dayOffset}-${colIdx}-${rowIdx}`}
                        className={`briefRow ${isUrgent ? 'urgent' : 'watch'}`}
                      >
                        <summary>
                          <span className="rowGlyph">
                            {colIdx ? rowIdx + 1 : <Icon name="TriangleAlert" />}
                          </span>
                          <span>
                            <span className="briefLine">
                              <strong>{colIdx ? actionTitle : alertTitle}</strong>
                              <em>
                                {isUrgent
                                  ? colIdx
                                    ? 'High'
                                    : 'Critical'
                                  : colIdx
                                    ? 'Medium'
                                    : 'Watch'}
                              </em>
                            </span>
                            <span className="rowCopy">
                              {colIdx ? actionDesc : alertDesc}
                            </span>
                            <span className="rowSource">
                              {prop} · {source}
                            </span>
                          </span>
                          <Icon name="ChevronRight" />
                        </summary>
                        <div className="moreInfo">
                          {colIdx ? (
                            detail
                          ) : (
                            <>
                              <b>Next step</b> &nbsp;{actionDesc}
                            </>
                          )}
                        </div>
                      </details>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}
