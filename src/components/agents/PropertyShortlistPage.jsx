import { useState } from 'react';
import {
  SHORTLIST_BENEFITS,
  SHORTLIST_PROPERTIES,
} from '../../data/agentPages';
import { formatUSD } from '../../data/budgetAndDocs';
import { Icon } from '../Icon';

const STATUS_FILTERS = [
  'All',
  'Second viewing',
  'Awaiting bids',
  'Offer prep',
  'Passed',
];

function getStatusClass(status) {
  if (status === 'Offer prep') return 'clear';
  if (status === 'Awaiting bids') return 'warn';
  if (status === 'Passed') return 'danger';
  return 'info';
}

export function PropertyShortlistPage({
  onOpenSignup,
  onOpenDemo,
}) {
  const [filter, setFilter] = useState('All');
  const [items, setItems] = useState(
    SHORTLIST_PROPERTIES.map((p) => ({
      ...p,
      resolved: p.questions.map(() => false),
    }))
  );
  const [selectedId, setSelectedId] = useState(SHORTLIST_PROPERTIES[0].id);
  const [heroAddress, setHeroAddress] = useState('');

  const filtered =
    filter === 'All' ? items : items.filter((p) => p.status === filter);
  const activeProp =
    items.find((p) => p.id === selectedId) || filtered[0] || items[0];

  const handleStatusChange = (id, nextStatus) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item
      )
    );
  };

  const toggleQuestion = (propId, qIdx) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== propId) return item;
        const nextResolved = item.resolved.map((v, i) => (i === qIdx ? !v : v));
        const openCount = nextResolved.filter((v) => !v).length;
        return { ...item, resolved: nextResolved, openCount };
      })
    );
  };

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    const trimmed = heroAddress.trim();
    if (!trimmed) {
      onOpenSignup();
      return;
    }
    const newId = `custom-${Date.now()}`;
    const newProp = {
      id: newId,
      address: trimmed,
      area: 'New listing · 3 bd / 2 ba · 1,600 ft²',
      asking: 535000,
      reno: 30000,
      status: 'Second viewing',
      project: 'Initial walkthrough',
      openCount: 2,
      questions: [
        'Request seller disclosure & recent utility bills',
        'Verify setback & lot coverage on parcel map',
      ],
      resolved: [false, false],
      nextStep: 'Schedule first showing and attach inspection PDF.',
      pilotNote:
        'Added to your sample shortlist. Click questions below to mark items resolved.',
    };
    setItems((prev) => [newProp, ...prev]);
    setFilter('All');
    setSelectedId(newId);
    setHeroAddress('');
    document.querySelector('#shortlistBoard')?.scrollIntoView({ behavior: 'smooth' });
  };

  const selectFromTicker = (id) => {
    setFilter('All');
    setSelectedId(id);
    document.querySelector('#shortlistBoard')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* 1. Hero with Interactive Shortlist Marquee Ticker */}
      <section className="buildHeroCentered shortlistHero">
        <small>
          <Icon name="Files" /> Real estate agents &nbsp;·&nbsp; 05 / 09
        </small>
        <h1>
          Keep every <em>shortlist</em> home in one view.
        </h1>
        <p>
          Organize each buyer’s top properties with asking price, remodel
          assumptions, open questions, and next steps—so nothing slips between tours.
        </p>

        <form className="lookup buildHeroLookup" onSubmit={handleHeroSubmit}>
          <Icon name="ScanLine" />
          <input
            type="text"
            placeholder="Try typing an address to add live (e.g. 812 Birch Ave)"
            aria-label="Property address"
            value={heroAddress}
            onChange={(e) => setHeroAddress(e.target.value)}
          />
          <button type="submit" className="primary">
            Add to shortlist <Icon name="ArrowRight" />
          </button>
        </form>

        <div className="buildHeroLinks">
          <button type="button" className="agentLinkBtn" onClick={onOpenSignup}>
            Sign up free to save buyer shortlists →
          </button>
          <button type="button" className="agentLinkBtn" onClick={onOpenDemo}>
            <Icon name="CirclePlay" /> Book a live demo
          </button>
        </div>

        {/* Unique Skiper-style horizontal marquee ticker */}
        <div className="shortlistTickerWrap" aria-label="Live shortlist preview">
          <div className="shortlistTickerTrack">
            {[...items, ...items].map((prop, idx) => (
              <button
                key={`${prop.id}-${idx}`}
                type="button"
                className={`shortlistTickerChip${prop.id === activeProp.id ? ' active' : ''}`}
                onClick={() => selectFromTicker(prop.id)}
              >
                <span className={`tickerDot ${getStatusClass(prop.status)}`} />
                <strong>{prop.address}</strong>
                <span>{formatUSD(prop.asking)}</span>
                <em>{prop.status}</em>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Interactive Filterable Shortlist Board + Live Checkable Detail Drawer */}
      <section id="shortlistBoard" className="agentShowcase">
        <div className="agentSectionHead">
          <div>
            <small>Interactive buyer board · {items.length} homes</small>
            <h2>Which home needs a follow-up?</h2>
          </div>
          <div className="agentPresetTabs" role="group" aria-label="Filter shortlist by status">
            {STATUS_FILTERS.map((tab) => (
              <button
                key={tab}
                type="button"
                aria-pressed={filter === tab}
                onClick={() => setFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="shortlistBoard">
          <div className="shortlistCards">
            {filtered.map((prop) => {
              const isSelected = prop.id === activeProp.id;
              return (
                <button
                  key={prop.id}
                  type="button"
                  className={`shortlistCard${isSelected ? ' selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(prop.id)}
                >
                  <div className="shortlistCardTop">
                    <div>
                      <strong>{prop.address}</strong>
                      <span>{prop.area}</span>
                    </div>
                    <span
                      className={`zoningStatusBadge ${getStatusClass(prop.status)}`}
                    >
                      {prop.status}
                    </span>
                  </div>

                  <div className="shortlistCardNums">
                    <div>
                      <small>Asking</small>
                      <b>{formatUSD(prop.asking)}</b>
                    </div>
                    <div>
                      <small>Est. remodel</small>
                      <b>{formatUSD(prop.reno)}</b>
                    </div>
                    <div>
                      <small>All-in</small>
                      <b>{formatUSD(prop.asking + prop.reno)}</b>
                    </div>
                  </div>

                  <div className="shortlistCardFoot">
                    <span>{prop.project}</span>
                    <strong>
                      {prop.openCount === 0
                        ? 'All resolved ✓'
                        : `${prop.openCount} open ${prop.openCount === 1 ? 'item' : 'items'}`}
                    </strong>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="shortlistDrawer" key={activeProp.id}>
            <div className="zoningCardTop">
              <div>
                <strong>{activeProp.address}</strong>
                <span>{activeProp.area}</span>
              </div>
              <span
                className={`zoningStatusBadge ${getStatusClass(activeProp.status)}`}
              >
                {activeProp.status}
              </span>
            </div>

            <div className="shortlistStatusRow">
              <small>Update status</small>
              <div className="shortlistStatusPills">
                {STATUS_FILTERS.slice(1).map((st) => (
                  <button
                    key={st}
                    type="button"
                    aria-pressed={activeProp.status === st}
                    onClick={() => handleStatusChange(activeProp.id, st)}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="shortlistQuestions">
              <small>Open questions &amp; follow-ups (click to resolve)</small>
              <ul>
                {activeProp.questions.map((q, qIdx) => {
                  const done = activeProp.resolved?.[qIdx];
                  return (
                    <li key={q}>
                      <button
                        type="button"
                        className={`shortlistCheckBtn${done ? ' done' : ''}`}
                        aria-pressed={done}
                        onClick={() => toggleQuestion(activeProp.id, qIdx)}
                      >
                        <span className="shortlistCheckBox">
                          {done && <Icon name="Check" />}
                        </span>
                        <span>{q}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="shortlistNextBox">
              <small>Recommended next step</small>
              <p>{activeProp.nextStep}</p>
            </div>

            <div className="assistantNote">
              <Icon name="Sparkles" />
              <div>
                <b>Pilot AI shortlist note</b>
                {activeProp.pilotNote}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 3-Column Benefits Strip */}
      <section className="agentWorkflowSection">
        <div className="agentSectionHead">
          <div>
            <small>Why agents use shortlists</small>
            <h2>Turn weekend tours into clear decisions.</h2>
          </div>
        </div>

        <div className="agentWorkflowGrid">
          {SHORTLIST_BENEFITS.map((item) => (
            <div key={item.tag} className="agentWorkflowCard">
              <small>{item.tag}</small>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
