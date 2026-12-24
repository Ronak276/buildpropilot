import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { PROPERTY_REPORT_TOGGLES } from '../../data/agentPages';
import { Icon } from '../Icon';

export function PropertyReportsPage({
  onOpenSignup,
  onOpenDemo,
  onSubmitAddress,
}) {
  const [included, setIncluded] = useState({
    site: true,
    budget: true,
    risks: true,
  });
  const [copied, setCopied] = useState(false);
  const [heroAddress, setHeroAddress] = useState('');
  const canvasRef = useRef(null);

  // Skiper39-inspired interactive HTML5 <canvas> architectural blueprint grid + sweep
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let mouse = { x: -999, y: -999 };
    let t = 0;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    const draw = () => {
      t += 0.018;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const step = 44;
      ctx.strokeStyle = 'rgba(66, 74, 250, 0.13)';
      ctx.lineWidth = 1;

      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Animated blueprint scan sweep across hero
      const sweepX = ((t * 90) % (w + 200)) - 100;
      const grad = ctx.createLinearGradient(sweepX - 80, 0, sweepX + 80, 0);
      grad.addColorStop(0, 'rgba(66, 74, 250, 0)');
      grad.addColorStop(0.5, 'rgba(66, 74, 250, 0.12)');
      grad.addColorStop(1, 'rgba(66, 74, 250, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(sweepX - 80, 0, 160, h);

      // Glowing parcel nodes reacting to cursor & scan sweep
      for (let x = step; x < w; x += step * 2) {
        for (let y = step; y < h; y += step * 2) {
          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const dist = Math.hypot(dx, dy);
          const nearMouse = Math.max(0, 1 - dist / 200);
          const nearSweep = Math.max(0, 1 - Math.abs(sweepX - x) / 110);
          const pulse = 0.5 + 0.5 * Math.sin(t + x * 0.015 + y * 0.015);
          const intensity = Math.max(nearMouse, nearSweep * 0.65);
          const radius = 2.2 + intensity * 4 + pulse * 0.9;

          if (nearMouse > 0.25) {
            ctx.strokeStyle = `rgba(66, 74, 250, ${nearMouse * 0.35})`;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }

          ctx.fillStyle =
            intensity > 0.1
              ? `rgba(66, 74, 250, ${0.28 + intensity * 0.62})`
              : `rgba(66, 74, 250, ${0.18 + pulse * 0.15})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!document.documentElement.classList.contains('stop')) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onLeave = () => {
      mouse = { x: -999, y: -999 };
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    canvas.parentElement?.addEventListener('mousemove', onMove);
    canvas.parentElement?.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.parentElement?.removeEventListener('mousemove', onMove);
      canvas.parentElement?.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const toggleSection = (id) => {
    setIncluded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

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
      {/* 1. Skiper39-Inspired Interactive Blueprint Canvas Hero */}
      <section className="reportCanvasHero">
        <canvas ref={canvasRef} className="reportBgCanvas" aria-hidden="true" />
        <motion.div
          className="reportCanvasInner"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <small>
            <Icon name="Layers" /> Real estate agents &nbsp;·&nbsp; 09 / 09
          </small>
          <h1>
            Send a <em>client-ready</em> property report in one click.
          </h1>
          <p>
            Give buyers and sellers a clean post-viewing summary with purchase +
            remodel numbers, site setbacks, and inspection flags—ready to share or
            save as a PDF.
          </p>

          <form className="lookup buildHeroLookup" onSubmit={handleHeroSubmit}>
            <Icon name="ScanLine" />
            <input
              type="text"
              placeholder="Enter any property address for a sample report"
              aria-label="Property address"
              value={heroAddress}
              onChange={(e) => setHeroAddress(e.target.value)}
            />
            <button type="submit" className="primary">
              Generate report <Icon name="ArrowRight" />
            </button>
          </form>

          <div className="buildHeroLinks">
            <button type="button" className="agentLinkBtn" onClick={onOpenSignup}>
              Sign up free to export branded PDFs →
            </button>
            <button type="button" className="agentLinkBtn" onClick={onOpenDemo}>
              <Icon name="CirclePlay" /> Book a live demo
            </button>
          </div>
        </motion.div>
      </section>

      {/* 2. Interactive Report Builder & Animated Live Preview */}
      <section className="agentShowcase">
        <div className="agentSectionHead">
          <div>
            <small>Interactive report customizer</small>
            <h2>Choose what your client sees after a viewing.</h2>
          </div>
          <p>
            Toggle report sections on or off to tailor the summary for a turnkey
            buyer, a fixer-upper client, or a listing presentation.
          </p>
        </div>

        <div className="reportBuilderGrid">
          <div className="zoningMapCard">
            <div className="zoningCardTop">
              <div>
                <strong>Report sections</strong>
                <span>418 Maple Lane · Buyer summary</span>
              </div>
              <span className="zoningStatusBadge info">
                {Object.values(included).filter(Boolean).length} active
              </span>
            </div>

            <div className="scopeItemsList">
              {PROPERTY_REPORT_TOGGLES.map((sec) => {
                const isOn = !!included[sec.id];
                return (
                  <motion.button
                    key={sec.id}
                    type="button"
                    whileTap={{ scale: 0.99 }}
                    className={`scopeItemBtn${isOn ? ' active' : ''}`}
                    aria-pressed={isOn}
                    onClick={() => toggleSection(sec.id)}
                  >
                    <span className="scopeCheck">
                      {isOn && <Icon name="Check" />}
                    </span>
                    <div className="scopeItemInfo">
                      <strong>{sec.label}</strong>
                      <span>{sec.summary}</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <div className="reportActionRow">
              <button type="button" className="agentBackBtn" onClick={handleCopy}>
                {copied ? 'Share link copied ✓' : 'Copy share link'}
              </button>
              <button
                type="button"
                className="primary agentSignupBtn"
                onClick={() => window.print()}
              >
                Print / Save PDF
              </button>
            </div>
          </div>

          <motion.div layout className="reportPreviewSheet">
            <div className="reportPreviewHead">
              <div>
                <small>BuildProPilot · Client summary</small>
                <h3>418 Maple Lane</h3>
              </div>
              <span className="planTag">Sample PDF</span>
            </div>

            <AnimatePresence initial={false}>
              {included.site && (
                <motion.div
                  key="site"
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="reportPreviewBlock"
                >
                  <strong>01 · Site plan &amp; setbacks</strong>
                  <p>
                    7,500 ft² R-1 parcel with 1,650 ft² existing home and 20 ft rear
                    setback. Room for a 600 ft² detached ADU (verify 10 ft utility
                    easement).
                  </p>
                </motion.div>
              )}

              {included.budget && (
                <motion.div
                  key="budget"
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="reportPreviewBlock"
                >
                  <strong>02 · Purchase + remodel summary</strong>
                  <p>
                    Asking price <b>$540,000</b> + planned kitchen remodel{' '}
                    <b>$35,000</b> = <b>$575,000</b> total before closing costs and
                    financing.
                  </p>
                </motion.div>
              )}

              {included.risks && (
                <motion.div
                  key="risks"
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="reportPreviewBlock warn"
                >
                  <strong>03 · Inspection &amp; document flags</strong>
                  <p>
                    Inspection p. 8 notes under-sink moisture; seller disclosure claims
                    repair is complete, but plumber’s invoice is missing.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {!included.site && !included.budget && !included.risks && (
              <p className="reportEmptyMsg">
                Select at least one section on the left to preview the client report.
              </p>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
