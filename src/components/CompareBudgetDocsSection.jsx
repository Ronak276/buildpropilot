import { useState } from 'react';
import { formatUSD, SAMPLE_DOCUMENTS, SAMPLE_HOMES } from '../data/budgetAndDocs';

export function CompareBudgetDocsSection() {
  const [selectedHome, setSelectedHome] = useState(0);
  const [offerPrice, setOfferPrice] = useState(SAMPLE_HOMES[0].price);
  const [renoEstimate, setRenoEstimate] = useState(SAMPLE_HOMES[0].reno);
  const [contingencyPct, setContingencyPct] = useState(SAMPLE_HOMES[0].contingency);
  const [selectedDoc, setSelectedDoc] = useState(0);

  const selectHome = (idx) => {
    const home = SAMPLE_HOMES[idx];
    setSelectedHome(idx);
    setOfferPrice(home.price);
    setRenoEstimate(home.reno);
    setContingencyPct(home.contingency);
    setSelectedDoc(idx);
  };

  const contingencyAmount = (renoEstimate * contingencyPct) / 100;
  const totalCost = offerPrice + renoEstimate + contingencyAmount;
  const activeHome = SAMPLE_HOMES[selectedHome];
  const activeDoc = SAMPLE_DOCUMENTS[selectedDoc];

  return (
    <>
      {/* <section id="compareHomes" className="extra">
        <small>03 / Property comparison</small>
        <h2>Look beyond the listing price.</h2>
        <p>Choose a sample home to see how its renovation plans affect your budget.</p>
        <div id="homeCards">
          {SAMPLE_HOMES.map((home, idx) => (
            <a
              key={home.name}
              href="#budget"
              aria-current={selectedHome === idx}
              onClick={() => selectHome(idx)}
            >
              <div className="houseImage" style={{ '--x': `${idx * 50}%` }}></div>
              <h3>{home.name}</h3>
              <div>
                Asking price <b>{formatUSD(home.price)}</b>
              </div>
              <div>
                {home.project} <b>{formatUSD(home.reno)}</b>
              </div>
              <strong>Explore budget ↓</strong>
            </a>
          ))}
        </div>
      </section> */}

      {/* <section id="budget" className="extra">
        <div>
          <small>04 / Renovation calculator</small>
          <h2>What would it cost?</h2>
          <p id="budgetName">
            {activeHome.name} · {activeHome.project}
          </p>
          <div id="sliders">
            <label>
              Offer price
              <output>{formatUSD(offerPrice)}</output>
              <input
                type="range"
                min={400000}
                max={750000}
                step={1000}
                aria-label="Offer price"
                value={offerPrice}
                onChange={(e) => setOfferPrice(Number(e.target.value))}
              />
            </label>
            <label>
              Renovation estimate
              <output>{formatUSD(renoEstimate)}</output>
              <input
                type="range"
                min={0}
                max={150000}
                step={500}
                aria-label="Renovation estimate"
                value={renoEstimate}
                onChange={(e) => setRenoEstimate(Number(e.target.value))}
              />
            </label>
            <label>
              Contingency
              <output>{contingencyPct}%</output>
              <input
                type="range"
                min={0}
                max={30}
                step={1}
                aria-label="Contingency"
                value={contingencyPct}
                onChange={(e) => setContingencyPct(Number(e.target.value))}
              />
            </label>
          </div>
          <button id="resetBudget" onClick={() => selectHome(selectedHome)}>
            Reset sample figures ↺
          </button>
        </div>

        <div className="costSheet">
          <small>Purchase + renovation</small>
          <output id="allIn">{formatUSD(totalCost)}</output>
          <div id="costBars">
            {[offerPrice, renoEstimate, contingencyAmount].map((val, idx) => (
              <i key={idx} style={{ width: `${(100 * val) / totalCost}%` }}></i>
            ))}
          </div>
          <div id="costLines">
            <div>
              Offer price<strong>{formatUSD(offerPrice)}</strong>
            </div>
            <div>
              Renovation estimate<strong>{formatUSD(renoEstimate)}</strong>
            </div>
            <div>
              Contingency<strong>{formatUSD(contingencyAmount)}</strong>
            </div>
          </div>
          <p>Illustrative USD figures. Excludes closing costs, taxes and financing.</p>
          <a href="#compareHomes">Compare another property ↑</a>
        </div>
      </section> */}

      <section id="documents" className="extra">
        <small>04 / AI document review</small>
        <h2>Catch the details that matter.</h2>
        <p>See what Pilot flags in three sample documents before you sign.</p>
        <div id="fileTabs">
          {SAMPLE_DOCUMENTS.map((doc, idx) => (
            <button
              key={doc.title}
              aria-pressed={selectedDoc === idx}
              onClick={() => setSelectedDoc(idx)}
            >
              {doc.title}
            </button>
          ))}
        </div>
        <div id="filePreview">
          <div className="paperStage">
            <div className="samplePaper">
              <small>Sample document &nbsp; / &nbsp; 0{selectedDoc + 1}</small>
              <h3>{activeDoc.title}</h3>
              <b>
                {activeDoc.property} · {activeDoc.topic}
              </b>
              <p>{activeDoc.excerpt}</p>
              <mark>{activeDoc.highlight}</mark>
              <div className="paperLines"></div>
            </div>
          </div>
          <div className="finding">
            <small>✦ &nbsp; Pilot AI review</small>
            <h3>{activeDoc.findingTitle}</h3>
            <p>{activeDoc.findingBody}</p>
            <hr />
            <b>Suggested follow-up</b>
            <p>{activeDoc.followUp}</p>
          </div>
        </div>
      </section>
    </>
  );
}
