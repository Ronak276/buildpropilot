import NumberFlow from '@number-flow/react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  LISTING_COORDINATION_CARDS,
  LISTING_SCHEDULE_MILESTONES,
} from '../../data/agentPages';
import { Icon } from '../Icon';

const STATUS_CYCLE = ['Complete', 'Scheduled', 'At risk', 'Pending'];

function statusBadgeCls(st) {
  if (st === 'Complete') return 'clear';
  if (st === 'At risk') return 'danger';
  if (st === 'Scheduled') return 'info';
  return 'warn';
}

export function ListingSchedulePage({
  onOpenSignup,
  onOpenDemo,
  onSubmitAddress,
}) {
  const [milestones, setMilestones] = useState(LISTING_SCHEDULE_MILESTONES);
  const [heroAddress, setHeroAddress] = useState('');

  const cycleStatus = (id) => {
    setMilestones((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        const next =
          STATUS_CYCLE[(STATUS_CYCLE.indexOf(m.status) + 1) % STATUS_CYCLE.length];
        return { ...m, status: next };
      })
    );
  };

  const completedCount = milestones.filter((m) => m.status === 'Complete').length;
  const atRiskCount = milestones.filter((m) => m.status === 'At risk').length;
  const readinessPct = Math.round((completedCount / milestones.length) * 100);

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
      {/* 1. Split Hero with Animated Readiness Counter */}
      <section className="agentHero">
        <div className="agentHeroCopy">
          <small>
            <Icon name="CalendarDays" /> Real estate agents &nbsp;·&nbsp; 08 / 09
          </small>
          <h1>
            Keep every <em>listing launch</em> on schedule.
          </h1>
          <p>
            Coordinate final paint touch-ups, staging, photography, and your first
            open house on one shared timeline—so nothing slips during launch week.
          </p>

          <form className="lookup agentHeroLookup" onSubmit={handleHeroSubmit}>
            <Icon name="ScanLine" />
            <input
              type="text"
              placeholder="Enter listing address to build timeline"
              aria-label="Property address"
              value={heroAddress}
              onChange={(e) => setHeroAddress(e.target.value)}
            />
            <button type="submit" className="primary">
              Plan launch <Icon name="ArrowRight" />
            </button>
          </form>

          <div className="agentHeroMeta">
            <button type="button" className="agentLinkBtn" onClick={onOpenSignup}>
              Sign up free to save timelines →
            </button>
            <button type="button" className="agentLinkBtn" onClick={onOpenDemo}>
              <Icon name="CirclePlay" /> Book a live demo
            </button>
          </div>
        </div>

        <motion.div
          className="scheduleHeroCard"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="zoningCardTop">
            <div>
              <small>418 Maple Lane · Launch week</small>
              <strong>Open house readiness</strong>
            </div>
            <span
              className={`zoningStatusBadge ${
                atRiskCount > 0 ? 'danger' : readinessPct === 100 ? 'clear' : 'info'
              }`}
            >
              {atRiskCount > 0 ? (
                `${atRiskCount} at risk`
              ) : (
                <>
                  <NumberFlow value={readinessPct} />% ready
                </>
              )}
            </span>
          </div>

          <div className="scheduleMeterTrack">
            <motion.div
              animate={{ width: `${readinessPct}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            />
          </div>

          <div className="scheduleHeroSummary">
            <div>
              <small>Completed</small>
              <strong>
                <NumberFlow value={completedCount} /> / {milestones.length} milestones
              </strong>
            </div>
            <div>
              <small>Target open house</small>
              <strong>Sat · May 17</strong>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. Animated Week-to-Launch Timeline */}
      <section className="agentShowcase">
        <div className="agentSectionHead">
          <div>
            <small>Interactive launch sequence</small>
            <h2>Click any milestone to update launch status.</h2>
          </div>
          <p>
            Cycle milestones between Complete, Scheduled, At risk, and Pending to
            watch the launch readiness meter update live.
          </p>
        </div>

        <div className="scheduleTimelineWrap">
          <div className="scheduleRail" aria-hidden="true">
            <motion.div
              className="scheduleRailFill"
              animate={{ height: `${readinessPct}%` }}
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            />
          </div>

          <div className="scheduleTimeline">
            {milestones.map((m, idx) => (
              <motion.button
                key={m.id}
                type="button"
                layout
                whileHover={{ x: 6 }}
                whileTap={{ scale: 0.992 }}
                transition={{ duration: 0.2 }}
                className={`scheduleStepCard${m.status === 'At risk' ? ' risk' : ''}${
                  m.status === 'Complete' ? ' done' : ''
                }`}
                onClick={() => cycleStatus(m.id)}
              >
                <div className="scheduleStepLeft">
                  <span className="agentCheckStep">
                    {m.status === 'Complete' ? <Icon name="Check" /> : `0${idx + 1}`}
                  </span>
                  <div>
                    <small>{m.day} · {m.owner}</small>
                    <strong>{m.title}</strong>
                    <p>{m.detail}</p>
                  </div>
                </div>
                <span className={`zoningStatusBadge ${statusBadgeCls(m.status)}`}>
                  {m.status}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="assistantNote" style={{ marginTop: '20px' }}>
          <Icon name="Sparkles" />
          <div>
            <b>Pilot AI schedule note</b>
            {atRiskCount > 0
              ? 'An upstream task is marked At risk. Confirm completion before Wednesday’s photography crew arrives to avoid rescheduling fees.'
              : completedCount === milestones.length
                ? 'All pre-listing milestones are complete—your MLS packet and open house handouts are ready.'
                : 'Leave a 24-hour buffer between paint touch-ups and photography so staging and lighting prep stay on track.'}
          </div>
        </div>
      </section>

      {/* 3. 3-Column Coordination Strip */}
      <section className="agentWorkflowSection">
        <div className="agentSectionHead">
          <div>
            <small>Seller &amp; trade coordination</small>
            <h2>Smooth launch weeks without the text chaos.</h2>
          </div>
        </div>

        <div className="agentWorkflowGrid">
          {LISTING_COORDINATION_CARDS.map((card) => (
            <div key={card.title} className="agentWorkflowCard">
              <small>{card.badge}</small>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
