import { useEffect, useRef, useState } from 'react';
import {
  DOCUMENT_HIGHLIGHTS,
  DOCUMENT_STACK_CARDS,
} from '../../data/agentPages';
import { Icon } from '../Icon';

export function DocumentAnalysisPage({
  onOpenSignup,
  onOpenDemo,
  onSubmitAddress,
}) {
  const [activeHighlightIdx, setActiveHighlightIdx] = useState(0);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [heroAddress, setHeroAddress] = useState('');
  const stackCardRefs = useRef([]);

  const highlight = DOCUMENT_HIGHLIGHTS[activeHighlightIdx];

  // Skiper17-inspired scroll-driven scale & subtle rotation on sticky stack cards
  useEffect(() => {
    let rafId = 0;

    const updateStack = () => {
      rafId = 0;
      const reduced = document.documentElement.classList.contains('stop');
      const cards = stackCardRefs.current;
      cards.forEach((card, idx) => {
        if (!card) return;
        if (reduced) {
          card.style.transform = 'none';
          return;
        }
        const nextCard = cards[idx + 1];
        if (!nextCard) {
          card.style.transform = 'scale(1) rotate(0deg)';
          return;
        }
        const cardRect = card.getBoundingClientRect();
        const nextRect = nextCard.getBoundingClientRect();
        const overlap = Math.max(
          0,
          Math.min(1, (cardRect.bottom - nextRect.top) / Math.max(1, cardRect.height))
        );
        const scale = 1 - overlap * 0.055;
        const rotate = (idx % 2 === 0 ? -1 : 1) * overlap * 1.4;
        card.style.transform = `scale(${scale.toFixed(4)}) rotate(${rotate.toFixed(2)}deg)`;
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateStack);
    };

    updateStack();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(highlight.draft);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Ignore clipboard permission errors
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
      {/* 1. Split Hero with Live Cross-Check Card */}
      <section className="agentHero">
        <div className="agentHeroCopy">
          <small>
            <Icon name="ScanLine" /> Real estate agents &nbsp;·&nbsp; 06 / 09
          </small>
          <h1>
            Catch missing <em>details</em> before contingency expires.
          </h1>
          <p>
            Stop skimming 40-page inspection PDFs and contractor bids by hand.
            Explore how a document review can connect inspection findings, quotes,
            disclosures, and contractor records to practical follow-up questions.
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
              Sign up free to upload PDFs →
            </button>
            <button type="button" className="agentLinkBtn" onClick={onOpenDemo}>
              <Icon name="CirclePlay" /> Book a live demo
            </button>
          </div>
        </div>

        <div className="docHeroCard">
          <div className="docHeroTop">
            <span>Inspection.pdf · Page 8</span>
            <span className="zoningStatusBadge danger">1 missing receipt</span>
          </div>
          <mark className="docHeroExcerpt">
            “Moisture staining observed beneath kitchen sink. Seller states repair is complete.”
          </mark>
          <div className="docHeroChecks">
            <div>
              <span>Seller disclosure</span>
              <strong>Repair noted</strong>
            </div>
            <div>
              <span>Attached invoice</span>
              <strong className="flagWarn">Missing</strong>
            </div>
            <div>
              <span>Suggested action</span>
              <strong>Request plumber’s receipt</strong>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Skiper17-Inspired Sticky Scroll Card Stack */}
      <section className="docStackSection">
        <div className="agentSectionHead">
          <div>
            <small>Sample file review · 4 example documents</small>
            <h2>Connect the finding to the next question.</h2>
          </div>
          <p>
            These examples show how a finding, its source, and a useful follow-up can
            sit together for an agent to review.
          </p>
        </div>

        <div className="docStickyStack">
          {DOCUMENT_STACK_CARDS.map((card, idx) => (
            <article
              key={card.num}
              ref={(el) => {
                stackCardRefs.current[idx] = el;
              }}
              className="docStackCard"
              style={{ '--stack-top': `${92 + idx * 18}px` }}
            >
              <div className="docStackCardHead">
                <div className="docStackTitle">
                  <span className="agentCheckStep">{card.num}</span>
                  <div>
                    <small>{card.property}</small>
                    <strong>{card.type}</strong>
                  </div>
                </div>
                <span className={`zoningStatusBadge ${card.severityCls}`}>
                  {card.severity}
                </span>
              </div>

              <div className="docStackBody">
                <div className="docStackPaper">
                  <small>Document excerpt</small>
                  <mark>{card.excerpt}</mark>
                </div>
                <div className="docStackFinding">
                  <small>✦ Pilot AI finding</small>
                  <h3>{card.finding}</h3>
                  <p>{card.detail}</p>
                  <div className="docStackAction">
                    <b>Next step:</b> {card.followUp}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Interactive PDF Highlighter + Copyable Follow-Up */}
      <section className="agentShowcase">
        <div className="agentSectionHead">
          <div>
            <small>Interactive sample review</small>
            <h2>Click any highlighted line to see the follow-up.</h2>
          </div>
          <p>
            Select a flagged line inside the sample inspection report to generate a
            client- or agent-ready follow-up message.
          </p>
        </div>

        <div className="docHighlighterGrid">
          <div className="docPaperPanel">
            <div className="docPaperBar">
              <strong>418_Maple_Inspection.pdf</strong>
              <span>3 flagged lines</span>
            </div>
            <div className="docPaperLines">
              {DOCUMENT_HIGHLIGHTS.map((item, idx) => {
                const active = activeHighlightIdx === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`docHighlightBtn${active ? ' active' : ''}`}
                    aria-pressed={active}
                    onClick={() => {
                      setActiveHighlightIdx(idx);
                      setCopiedDraft(false);
                    }}
                  >
                    <small>{item.label}</small>
                    <span>{item.text}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="zoningDataCard">
            <div className="zoningCardTop">
              <div>
                <small>Pilot AI review</small>
                <strong>{highlight.findingTitle}</strong>
              </div>
              <span className="zoningStatusBadge warn">Flagged</span>
            </div>

            <p className="docFindingDesc">{highlight.findingBody}</p>

            <div className="docDraftBox">
              <div className="docDraftHead">
                <small>Suggested follow-up message</small>
                <button
                  type="button"
                  className="agentResetBtn"
                  onClick={handleCopyDraft}
                >
                  {copiedDraft ? 'Copied ✓' : 'Copy text'}
                </button>
              </div>
              <p>“{highlight.draft}”</p>
            </div>
          </div>
        </div>
      </section>
      <section className="agentChecksNote docReviewNote">
        <Icon name="TriangleAlert" />
        <p><strong>Review assistant, not a professional determination.</strong> Examples are illustrative. Confirm document details with the author, contractor, insurer, or relevant authority. Do not treat an automated flag as a legal, engineering, insurance, or inspection conclusion.</p>
      </section>
    </>
  );
}
