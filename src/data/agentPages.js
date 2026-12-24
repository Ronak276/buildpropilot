export const AGENT_CATEGORIES = [
  {
    slug: 'address-and-zoning',
    featureIndex: 10,
    num: '01',
    icon: 'ScanLine',
    title: 'Address & zoning',
    tagline: 'Check lot size, setbacks, and easements before your client commits.',
  },
  {
    slug: 'build-options',
    featureIndex: 11,
    num: '02',
    icon: 'Layers',
    title: 'Build options',
    tagline: 'Compare an addition with a detached ADU on the same parcel.',
  },
  {
    slug: 'property-feasibility',
    featureIndex: 2,
    num: '03',
    icon: 'ChartColumn',
    title: 'Property feasibility',
    tagline: 'Test purchase + remodel costs against after-repair value.',
  },
  {
    slug: 'cost-and-return-analysis',
    featureIndex: 17,
    num: '04',
    icon: 'ChartColumn',
    title: 'Cost & return analysis',
    tagline: 'Stress-test deal margins, soft costs, and resale spread.',
  },
  {
    slug: 'property-shortlist',
    featureIndex: 15,
    num: '05',
    icon: 'Files',
    title: 'Property shortlist',
    tagline: 'Track active homes, cost assumptions, and open questions.',
  },
  {
    slug: 'document-analysis',
    featureIndex: 0,
    num: '06',
    icon: 'ScanLine',
    title: 'Document analysis',
    tagline: 'Flag inspection risks, missing invoices, and quote gaps.',
  },
  {
    slug: 'renovation-estimates',
    featureIndex: 3,
    num: '07',
    icon: 'Wallet',
    title: 'Renovation estimates',
    tagline: 'Break down materials, labor, and reserve for buyer tours.',
  },
  {
    slug: 'listing-schedule',
    featureIndex: 7,
    num: '08',
    icon: 'CalendarDays',
    title: 'Listing schedule',
    tagline: 'Coordinate repairs, staging, photos, and open house dates.',
  },
  {
    slug: 'property-reports',
    featureIndex: 9,
    num: '09',
    icon: 'Layers',
    title: 'Property reports',
    tagline: 'Share a clean, client-ready cost and feasibility summary.',
  },
];

export function getAgentCategoryBySlug(slug) {
  return AGENT_CATEGORIES.find((cat) => cat.slug === slug) || null;
}

export const ADDRESS_ZONING_SAMPLES = [
  {
    id: 'maple',
    address: '418 Maple Lane',
    neighborhood: 'Westside Residential · Sample parcel',
    zoning: 'R-1 Single-Family',
    lotArea: '7,500 ft²',
    dimensions: '60 ft × 125 ft',
    existingHome: '1,650 ft²',
    frontSetback: '25 ft',
    sideSetback: '6 ft / 6 ft',
    rearSetback: '20 ft',
    maxCoverage: '40% (3,000 ft²)',
    usedCoverage: '22% (1,650 ft²)',
    coverageHeadroom: '1,350 ft²',
    maxHeight: '30 ft (2 stories)',
    easement: '10 ft rear utility easement',
    easementStatus: 'To verify',
    floodZone: 'Zone X (Minimal risk)',
    aduEligible: 'Yes — up to 800 ft² detached',
    pilotNote:
      'A 600 ft² detached unit is shown as one concept within the illustrative envelope. Confirm local ADU rules and locate any utility easement before relying on this layout.',
    svg: {
      house: { x: 64, y: 120, w: 112, h: 78 },
      buildable: { x: 56, y: 48, w: 188, h: 162 },
      proposed: { x: 146, y: 60, w: 88, h: 48, label: '600 ft² zone' },
      easementY: 204,
      easementH: 28,
    },
  },
  {
    id: 'oak',
    address: '724 Oak Street',
    neighborhood: 'Northcrest · Corner lot sample',
    zoning: 'R-2 Low-Density',
    lotArea: '8,400 ft²',
    dimensions: '70 ft × 120 ft',
    existingHome: '1,820 ft²',
    frontSetback: '20 ft',
    sideSetback: '5 ft / 15 ft (corner)',
    rearSetback: '18 ft',
    maxCoverage: '45% (3,780 ft²)',
    usedCoverage: '21.6% (1,820 ft²)',
    coverageHeadroom: '1,960 ft²',
    maxHeight: '32 ft',
    easement: 'None recorded on front/rear',
    easementStatus: 'Clear',
    floodZone: 'Zone X (Minimal risk)',
    aduEligible: 'Yes — street-side access',
    pilotNote:
      'Corner-lot setbacks and access rules can change the usable yard. Verify the street-side setback, access, and parcel dimensions with local records.',
    svg: {
      house: { x: 74, y: 124, w: 108, h: 74 },
      buildable: { x: 64, y: 46, w: 170, h: 164 },
      proposed: { x: 138, y: 58, w: 86, h: 52, label: '750 ft² zone' },
      easementY: null,
      easementH: 0,
    },
  },
  {
    id: 'lake',
    address: '109 Lake Road',
    neighborhood: 'Shoreline District · Sample parcel',
    zoning: 'R-1S Shoreline Overlay',
    lotArea: '6,200 ft²',
    dimensions: '50 ft × 124 ft',
    existingHome: '1,540 ft²',
    frontSetback: '25 ft',
    sideSetback: '5 ft / 5 ft',
    rearSetback: '25 ft (shoreline buffer)',
    maxCoverage: '35% (2,170 ft²)',
    usedCoverage: '24.8% (1,540 ft²)',
    coverageHeadroom: '630 ft²',
    maxHeight: '28 ft',
    easement: '25 ft shoreline & drainage buffer',
    easementStatus: 'Restricted',
    floodZone: 'Zone AE — Elevation check needed',
    aduEligible: 'Conditional — attached preferred',
    pilotNote:
      'The shoreline buffer and coverage limit may constrain detached footprints. Treat an attached 350 ft² addition as a scenario to discuss with local planning staff.',
    svg: {
      house: { x: 68, y: 118, w: 104, h: 78 },
      buildable: { x: 54, y: 62, w: 192, h: 148 },
      proposed: { x: 176, y: 122, w: 58, h: 48, label: '350 ft² add' },
      easementY: 10,
      easementH: 48,
    },
  },
];

export const ADDRESS_ZONING_CHECKS = [
  {
    group: 'Parcel & Zoning Basics',
    badge: 'Core',
    items: [
      ['Zoning classification', 'Check whether the lot is zoned R-1, R-2, or mixed-use and what uses are allowed.'],
      ['Lot size & shape', 'Review total square footage alongside street frontage and parcel depth.'],
      ['Coverage & floor area', 'Compare the current home footprint against maximum lot coverage limits.'],
      ['Height restrictions', 'Note story and ridge-height caps before suggesting a second-story build.'],
    ],
  },
  {
    group: 'Setbacks & Building Envelope',
    badge: 'Layout',
    items: [
      ['Property-line setbacks', 'See required front, side, and rear clearances, including corner-lot rules.'],
      ['Available build space', 'Estimate how much open yard remains for an addition or backyard unit.'],
      ['Side-yard access', 'Check passage width for construction crews, utilities, and fire clearance.'],
      ['Off-street parking', 'Spot when extra living space or an ADU may require an added parking stall.'],
    ],
  },
  {
    group: 'Easements & Site Limits',
    badge: 'Risk flags',
    items: [
      ['Utility & drainage lines', 'Flag recorded easements or overhead corridors where foundations cannot sit.'],
      ['Flood & overlay districts', 'Check FEMA flood zones, shoreline buffers, or historic-district rules.'],
      ['Trees & lot grading', 'Surface protected-tree ordinances or steep slopes that raise site-work costs.'],
      ['City review checklist', 'Give buyers a focused list of items to verify with the local planning desk.'],
    ],
  },
];

export const ADDRESS_ZONING_WORKFLOW = [
  {
    step: '01 · Before the showing',
    title: 'Prepare for expansion questions',
    desc: 'Use parcel size, setbacks, and coverage as a starting point before touring a home.',
    bullets: [
      'Check R-1 / R-2 classification & max lot coverage',
      'Estimate remaining buildable yard for an addition or ADU',
      'Flag corner-lot or alley-access constraints early',
    ],
  },
  {
    step: '02 · During offer prep',
    title: 'Surface risks before contingencies',
    desc: 'Review possible easements, flood zones, and overlays before your buyer waives inspection.',
    bullets: [
      'Spot 10 ft rear utility easements on recorded plats',
      'Identify Zone AE floodplains or shoreline buffers',
      'Send a focused checklist to the local planning desk',
    ],
  },
  {
    step: '03 · Listing presentations',
    title: 'Explain site potential clearly',
    desc: 'Show sellers how remaining buildable area adds appeal without overpromising approvals.',
    bullets: [
      'Pair existing floor area with illustrative expansion room',
      'Clarify what needs formal city or HOA sign-off',
      'Give incoming buyers transparent lot facts upfront',
    ],
  },
  {
    step: '04 · Client follow-up',
    title: 'Share a clean lot summary',
    desc: 'Send buyers a structured zoning snapshot they can review with their architect or contractor.',
    bullets: [
      'Keep parcel dimensions, height caps & setbacks in one place',
      'Highlight exact items to verify during due diligence',
      'Build trust with clear, verifiable property notes',
    ],
  },
];


export const BUILD_OPTIONS_DATA = [
  {
    id: 'addition',
    label: 'Home addition',
    tag: 'Attached',
    addedSqft: 350,
    combinedSqft: '2,000 ft²',
    barPct: '17.5%',
    costRange: '$98,000 – $118,000',
    costPerSqft: '$280 – $335 / ft²',
    timeline: '14 – 18 weeks',
    utilities: 'Tie into existing HVAC, plumbing & main panel',
    bestFor: 'Primary suite or expanded kitchen/living',
    permitNote: 'Standard building permit; verify foundation & roofline tie-in.',
    pilotNote:
      'An attached 350 ft² addition keeps utility trenching minimal and integrates directly into the main floor plan, making it easier for appraisers to value as primary living area.',
    svg: {
      x: 78,
      y: 78,
      w: 94,
      h: 40,
      label: '+350 ft²',
    },
  },
  {
    id: 'adu',
    label: 'Detached ADU',
    tag: 'Backyard unit',
    addedSqft: 600,
    combinedSqft: '2,250 ft²',
    barPct: '26.7%',
    costRange: '$168,000 – $205,000',
    costPerSqft: '$280 – $340 / ft²',
    timeline: '22 – 28 weeks',
    utilities: 'New sewer/water trenching & dedicated sub-panel',
    bestFor: 'Rental income, guest house, or multigenerational living',
    permitNote: 'ADU permit path; confirm rear setback & utility easement.',
    pilotNote:
      'A detached 600 ft² ADU adds 250 ft² more than the addition and unlocks rental flexibility, though trenching and separate utility hookups raise upfront soft costs.',
    svg: {
      x: 146,
      y: 56,
      w: 88,
      h: 50,
      label: '+600 ft²',
    },
  },
  {
    id: 'garage',
    label: 'Garage conversion',
    tag: 'Interior reuse',
    addedSqft: 420,
    combinedSqft: '2,070 ft²',
    barPct: '20.3%',
    costRange: '$72,000 – $92,000',
    costPerSqft: '$170 – $220 / ft²',
    timeline: '10 – 14 weeks',
    utilities: 'Existing slab; add mini-split HVAC & bath drain',
    bestFor: 'Fastest budget-friendly studio or home office',
    permitNote: 'Change-of-use permit; check off-street replacement parking.',
    pilotNote:
      'Converting the existing 420 ft² garage avoids new foundation and roof framing, cutting both cost and timeline—just verify whether local code requires replacement driveway parking.',
    svg: {
      x: 162,
      y: 136,
      w: 44,
      h: 62,
      label: '+420 ft²',
    },
  },
];

export const BUILD_OPTIONS_CHECKS = [
  {
    group: 'Structure & Footprint',
    badge: 'Design',
    items: [
      ['Roof & foundation tie-in', 'See whether new framing connects to the main house or stands independently.'],
      ['Lot coverage impact', 'Check how much open yard remains after placing the new footprint.'],
      ['Privacy & light', 'Compare shared walls and window orientation against a detached backyard unit.'],
      ['Construction disruption', 'Flag whether the family can stay in the home during framing and tie-in.'],
    ],
  },
  {
    group: 'Utilities & Permitting',
    badge: 'Scope',
    items: [
      ['Water & sewer routing', 'Identify when long trenching runs or ejector pumps add hidden site cost.'],
      ['Electrical capacity', 'Check if a 100A/200A main panel needs an upgrade for an all-electric ADU.'],
      ['Permit & review path', 'Separate streamlined ADU approvals from standard addition plan checks.'],
      ['Parking replacement', 'Verify if converting a garage triggers extra off-street parking requirements.'],
    ],
  },
  {
    group: 'Resale & Income Fit',
    badge: 'Value',
    items: [
      ['Appraised living area', 'Compare primary-home sq ft valuation vs. accessory-unit appraisal treatment.'],
      ['Rental income potential', 'Model whether a separate entrance and kitchen can offset monthly mortgage costs.'],
      ['Target buyer pool', 'Match the layout to future resale demand in that specific neighborhood.'],
      ['Schedule to move-in', 'Align realistic build timelines with your buyer’s lease or school-year dates.'],
    ],
  },
];

export const BUILD_OPTIONS_WORKFLOW = [
  {
    step: '01 · During buyer tours',
    title: 'Turn "too small" into a clear plan',
    desc: 'When a buyer loves the neighborhood but wants one more bedroom or an office, show them the exact footprint and cost difference on the spot.',
  },
  {
    step: '02 · House-hacking & multigen',
    title: 'Quantify the ADU trade-off',
    desc: 'Walk through why a detached ADU costs more upfront than a garage conversion—and how rental flexibility changes the long-term math.',
  },
  {
    step: '03 · Pre-offer confidence',
    title: 'Align expectations with reality',
    desc: 'Give clients realistic timelines and utility scope before they submit an offer assuming a quick, cheap expansion.',
  },
];

export const FEASIBILITY_PRESETS = [
  {
    id: 'maple',
    name: '418 Maple Lane',
    project: 'Kitchen & bath refresh',
    offer: 540000,
    remodel: 35000,
    contingency: 10,
    arv: 595000,
  },
  {
    id: 'oak',
    name: '724 Oak Street',
    project: 'Roof, HVAC & flooring',
    offer: 515000,
    remodel: 48000,
    contingency: 15,
    arv: 585000,
  },
  {
    id: 'lake',
    name: '109 Lake Road',
    project: 'Full gut & guest suite',
    offer: 560000,
    remodel: 85000,
    contingency: 12,
    arv: 650000,
  },
];

export const FEASIBILITY_CHECKS = [
  {
    group: 'Acquisition & Scope',
    badge: 'Inputs',
    items: [
      ['Offer vs. ask sensitivity', 'Test how bidding $15k–$25k over asking changes your total project basis.'],
      ['Essential vs. cosmetic work', 'Separate urgent inspection repairs from optional kitchen and finish upgrades.'],
      ['Contingency reserve', 'Hold 10–15% in reserve so hidden plumbing or subfloor issues don’t break the budget.'],
      ['Seller credit offset', 'Model how a repair credit at closing reduces out-of-pocket cash needed.'],
    ],
  },
  {
    group: 'After-Repair Ceiling',
    badge: 'Comps',
    items: [
      ['Neighborhood price ceiling', 'Check that your total basis stays below the highest recent turnkey sales.'],
      ['Price-per-sq-ft check', 'Compare post-remodel cost per ft² against updated homes on the same street.'],
      ['Appraisal gap risk', 'Spot early if total spend exceeds what a conservative lender appraisal will support.'],
      ['Over-improvement flag', 'Warn buyers before pouring luxury finishes into an entry-level block.'],
    ],
  },
  {
    group: 'Deal Readiness',
    badge: 'Decision',
    items: [
      ['Renovation loan fit', 'See whether 203(k), HomeStyle, or cash-after-close fits the remodel size.'],
      ['Carrying & overlap costs', 'Account for 2–4 months of double housing while work is underway.'],
      ['Walk-away threshold', 'Set a clear max offer price before negotiations get emotional.'],
      ['Client-ready summary', 'Export a clean scenario breakdown buyers can review with their lender.'],
    ],
  },
];

export const FEASIBILITY_WORKFLOW = [
  {
    step: '01 · Fixer-upper showings',
    title: 'Replace guesswork with a deal scorecard',
    desc: 'Stop buyers from underestimating remodel costs by showing the all-in number right next to the asking price.',
  },
  {
    step: '02 · Inspection negotiations',
    title: 'Back up credit requests with real math',
    desc: 'Show the listing side exactly how a $25,000 roof or foundation finding compresses the buyer’s feasibility margin.',
  },
  {
    step: '03 · Investor & move-up clients',
    title: 'Filter out bad deals in 60 seconds',
    desc: 'Screen multiple listings before booking tours so you only spend time on properties where the spread makes sense.',
  },
];


export const COST_RETURN_SCENARIOS = [
  {
    id: 'base',
    label: 'Base case',
    tag: 'Planned',
    purchase: 540000,
    remodel: 35000,
    softCosts: 6500,
    carrying: 3500,
    resale: 590000,
    pilotNote:
      'At $540,000 purchase and $35,000 remodel, $10,000 in soft and carrying costs leaves a $5,000 buffer below the $590,000 modeled resale.',
  },
  {
    id: 'overrun',
    label: '+10% cost overrun',
    tag: 'Stress test',
    purchase: 540000,
    remodel: 38500,
    softCosts: 7200,
    carrying: 4300,
    resale: 590000,
    pilotNote:
      'A 10% remodel overrun plus extra holding time erases the $5,000 buffer—bringing total basis right up to the $590,000 ceiling.',
  },
  {
    id: 'credit',
    label: 'Seller $8k credit',
    tag: 'Negotiated',
    purchase: 532000,
    remodel: 35000,
    softCosts: 6500,
    carrying: 3500,
    resale: 590000,
    pilotNote:
      'An $8,000 seller credit or price reduction restores a $13,000 cushion, protecting the buyer against minor inspection surprises.',
  },
];

export const COST_RETURN_COMPARE = [
  ['Purchase + remodel', 'Asking price + rough contractor guess', 'Offer price + itemized remodel & reserve'],
  ['Permits & design fees', 'Often left out until after closing', 'Included as modeled soft costs'],
  ['Holding & overlap', 'Overlooked double mortgage / rent months', 'Built into carrying-cost line item'],
  ['Price-drop protection', 'No stress test for 10% overruns', 'Instant sensitivity check against ARV'],
];

export const COST_RETURN_STEPS = [
  {
    step: '01 · Before the offer',
    title: 'Set a realistic max bid',
    desc: 'Work backward from the neighborhood resale ceiling so your buyer knows their walk-away number.',
    bullets: [
      'Anchor the bid to verified turnkey neighborhood comps',
      'Include 10–15% remodel contingency from day one',
      'Avoid bidding into negative equity on fixer-uppers',
    ],
  },
  {
    step: '02 · During inspection',
    title: 'Price repair credits accurately',
    desc: 'Turn inspection findings into exact dollar adjustments instead of round-number guesses.',
    bullets: [
      'Separate urgent structural/roof repairs from finishes',
      'Model how an $8k–$15k seller credit restores margin',
      'Give the listing side clear, itemized math',
    ],
  },
  {
    step: '03 · Contractor bidding',
    title: 'Stress-test for cost overruns',
    desc: 'Check whether a 10% material or labor increase still keeps total basis below resale value.',
    bullets: [
      'Include permit, design, and engineering soft costs',
      'Account for 2–4 months of carrying/overlap costs',
      'Keep a clear buffer before signing a construction contract',
    ],
  },
  {
    step: '04 · Pre-closing review',
    title: 'Confirm cash-to-close + reserve',
    desc: 'Verify that down payment, closing costs, and remodel reserve all fit comfortably.',
    bullets: [
      'Review lender draw requirements for renovation loans',
      'Keep emergency reserve separate from committed scope',
      'Close with confidence in the all-in financial plan',
    ],
  },
];

export const SHORTLIST_PROPERTIES = [
  {
    id: 'maple',
    address: '418 Maple Lane',
    area: 'Westside · 3 bd / 2 ba · 1,650 ft²',
    asking: 540000,
    reno: 35000,
    status: 'Second viewing',
    project: 'Kitchen remodel & floor repair',
    openCount: 2,
    questions: [
      'Request plumber’s invoice for under-sink repair (Inspection, p. 8)',
      'Confirm tile finish cutoff before ordering',
    ],
    nextStep: 'Schedule second tour after seller sends plumbing receipt.',
    pilotNote:
      'Strongest overall layout; resolve the missing plumbing invoice before drafting an offer.',
  },
  {
    id: 'oak',
    address: '724 Oak Street',
    area: 'Northcrest · 4 bd / 2.5 ba · 1,820 ft²',
    asking: 515000,
    reno: 45000,
    status: 'Awaiting bids',
    project: 'Full roof replacement',
    openCount: 1,
    questions: [
      'Follow up with roofer for itemized labor + disposal quote',
    ],
    nextStep: 'Compare itemized roof bid against seller’s $12,000 allowance.',
    pilotNote:
      'Lowest asking price on the shortlist, but the missing roof disposal cost could narrow the margin.',
  },
  {
    id: 'cedar',
    address: '215 Cedar Court',
    area: 'Elmwood · 3 bd / 2 ba · 1,580 ft²',
    asking: 528000,
    reno: 22000,
    status: 'Offer prep',
    project: 'Bath refresh & paint',
    openCount: 0,
    questions: [
      'All inspection disclosures & contractor estimates reviewed',
    ],
    nextStep: 'Finalize offer terms with $5,000 closing credit request.',
    pilotNote:
      'Cleanest file on the shortlist—lowest remodel risk and fastest move-in timeline.',
  },
  {
    id: 'lake',
    address: '109 Lake Road',
    area: 'Shoreline · 3 bd / 2 ba · 1,540 ft²',
    asking: 560000,
    reno: 68000,
    status: 'Passed',
    project: 'Guest suite + shoreline buffer',
    openCount: 3,
    questions: [
      '25 ft shoreline buffer restricts detached ADU',
      'Zone AE flood elevation check required',
    ],
    nextStep: 'Ruled out—keep archived for neighborhood comp reference.',
    pilotNote:
      'Passed due to shoreline setback limits and $628,000 all-in basis before fees.',
  },
];

export const SHORTLIST_BENEFITS = [
  {
    tag: '01 · Clarity',
    title: 'Every home on one apples-to-apples board',
    desc: 'Stop digging through text threads and email attachments—compare asking price, remodel scope, and all-in cost side by side.',
  },
  {
    tag: '02 · Accountability',
    title: 'Track open questions per property',
    desc: 'Keep missing seller invoices, pending roofer bids, and setback checks tied directly to the address that needs them.',
  },
  {
    tag: '03 · Momentum',
    title: 'Move buyers from browsing to offer-ready',
    desc: 'Mark homes for a second viewing, hold for bids, or archive passed listings so every tour leads to a clear decision.',
  },
];


export const DOCUMENT_STACK_CARDS = [
  {
    num: '01',
    type: 'Inspection report · Page 8',
    property: '418 Maple Lane',
    severity: 'Critical',
    severityCls: 'danger',
    excerpt: 'Active moisture staining observed beneath the kitchen sink trap.',
    finding: 'Repair claimed without proof',
    detail:
      'Seller disclosure notes "plumbing repaired," but no licensed plumber invoice or permit sign-off is attached to the file.',
    followUp: 'Request the paid plumber’s invoice and repair date before removing inspection contingencies.',
  },
  {
    num: '02',
    type: 'Contractor quote · Roof',
    property: '724 Oak Street',
    severity: 'Watch',
    severityCls: 'warn',
    excerpt: 'Scope includes architectural shingles, underlayment, and labor.',
    finding: 'Disposal & hauling excluded',
    detail:
      'Tear-off debris hauling and dumpster fees are listed under exclusions, which can add $1,400–$2,200 to the final bill.',
    followUp: 'Ask the roofer for an all-in revised bid including tear-off disposal before comparing quotes.',
  },
  {
    num: '03',
    type: 'Insurance certificate · COI',
    property: '109 Lake Road',
    severity: 'Critical',
    severityCls: 'danger',
    excerpt: 'General liability policy expires July 31; electrical rough-in starts August 15.',
    finding: 'Coverage gap before start',
    detail:
      'The uploaded certificate lapses 15 days before scheduled electrical work begins on site.',
    followUp: 'Request a renewed certificate naming the property owner and covering the full project window.',
  },
  {
    num: '04',
    type: 'Seller disclosure · HVAC',
    property: '215 Cedar Court',
    severity: 'Verified',
    severityCls: 'clear',
    excerpt: 'Heat pump condenser replaced in 2023; 10-year manufacturer warranty transferred.',
    finding: 'Warranty & permit matched',
    detail:
      'Serial number and final mechanical inspection sign-off match the city permit record on file.',
    followUp: 'No action needed—include warranty transfer paperwork in the closing packet.',
  },
];

export const DOCUMENT_HIGHLIGHTS = [
  {
    id: 'sink',
    label: 'Line 14 · Kitchen plumbing',
    text: 'Moisture reading elevated (24%) at cabinet base; seller states trap was tightened.',
    findingTitle: 'Unverified plumbing repair',
    findingBody: 'Moisture readings suggest an active or recent leak. A verbal repair note is not enough for lender or buyer protection.',
    draft: 'Hi — could you share the plumber’s invoice and date of repair for the kitchen sink noted on page 8 of the inspection?',
  },
  {
    id: 'panel',
    label: 'Line 29 · Main electrical panel',
    text: '100A service panel with double-tapped neutral breakers observed in garage.',
    findingTitle: 'Panel capacity & safety flag',
    findingBody: 'A 100A panel limits future EV charger or ADU sub-panel additions unless upgraded to 200A.',
    draft: 'Hi — we’d like a licensed electrician to quote correcting the double-tapped breakers and confirm 200A upgrade feasibility.',
  },
  {
    id: 'roof',
    label: 'Line 42 · Roof flashing',
    text: 'Lifted step flashing near chimney; minor granule loss on south-facing slope.',
    findingTitle: 'Preventive flashing repair',
    findingBody: 'Caught early, flashing resealing is a low-cost fix; left open, it risks attic moisture.',
    draft: 'Hi — please confirm if the chimney flashing was addressed or if the seller can provide a $1,200 repair credit.',
  },
];

export const RENOVATION_PRESETS = [
  {
    id: 'kitchen',
    name: 'Kitchen remodel',
    subtitle: '418 Maple Lane · Mid-range finish',
    allowance: 28000,
    items: [
      { id: 'cabs', label: 'Shaker cabinetry & hardware', materials: 9500, labor: 4500, checked: true },
      { id: 'counters', label: 'Quartz countertops & backsplash', materials: 4800, labor: 2400, checked: true },
      { id: 'floor', label: 'Subfloor leveling & LVP', materials: 2600, labor: 2200, checked: true },
      { id: 'plumb', label: 'Sink, disposal & rough-in', materials: 1400, labor: 2100, checked: true },
      { id: 'appliances', label: 'Appliance package & hookup', materials: 3900, labor: 900, checked: false },
    ],
  },
  {
    id: 'bath',
    name: 'Primary bath refresh',
    subtitle: '215 Cedar Court · Wet-area update',
    allowance: 18000,
    items: [
      { id: 'tile', label: 'Porcelain shower tile & pan', materials: 3400, labor: 4600, checked: true },
      { id: 'vanity', label: 'Double vanity & quartz top', materials: 2600, labor: 1200, checked: true },
      { id: 'glass', label: 'Frameless glass enclosure', materials: 1800, labor: 900, checked: true },
      { id: 'vent', label: 'Exhaust fan & GFCI circuit', materials: 450, labor: 850, checked: true },
      { id: 'heated', label: 'Radiant heated floor mat', materials: 950, labor: 1100, checked: false },
    ],
  },
  {
    id: 'roof',
    name: 'Roof replacement',
    subtitle: '724 Oak Street · 1,820 ft² footprint',
    allowance: 12000,
    items: [
      { id: 'shingles', label: 'Architectural shingles & ridge vent', materials: 6200, labor: 4100, checked: true },
      { id: 'underlay', label: 'Ice & water shield + synthetic felt', materials: 1400, labor: 1200, checked: true },
      { id: 'disposal', label: 'Tear-off & debris hauling', materials: 650, labor: 1350, checked: true },
      { id: 'gutters', label: 'Seamless aluminum gutters', materials: 1300, labor: 950, checked: false },
    ],
  },
];


export const RENOVATION_ALLOWANCE_ROWS = [
  ['Kitchen refresh', '$15,000 credit', '$28,000 – $38,000', 'Cabinetry, counters & plumbing rough-in'],
  ['Roof replacement', '$8,500 allowance', '$13,500 – $17,000', 'Tear-off disposal & decking replacement'],
  ['Primary bath update', '$10,000 credit', '$18,000 – $26,000', 'Waterproofing, tile labor & glass'],
  ['200A electrical upgrade', '$2,000 credit', '$3,800 – $5,500', 'Permit, meter base & trenching if needed'],
  ['Subfloor & leveling', 'Often unquoted', '$1,800 – $4,200', 'Joist sistering & moisture barrier'],
];

export const RENOVATION_PILLARS = [
  {
    badge: 'Hard costs',
    title: 'Materials vs. labor split',
    items: [
      ['Supply-only traps', 'Spot when a low quote covers cabinets or tile but excludes installation labor.'],
      ['Finish tier impact', 'Show buyers how mid-range quartz vs. custom stone shifts the total by 20–30%.'],
    ],
  },
  {
    badge: 'Exclusions',
    title: 'Hidden costs to confirm',
    items: [
      ['Hauling & permits', 'Verify dumpster fees, city permit charges, and rough-in inspections are included.'],
      ['Behind-the-wall surprises', 'Flag older galvanized plumbing or uneven subfloors before demo begins.'],
    ],
  },
  {
    badge: 'Strategy',
    title: 'Seller credit vs. price cut',
    items: [
      ['Cash-to-close relief', 'A $10,000 closing credit frees up cash for Day-1 repairs better than a $10k price drop.'],
      ['Keep reserve separate', 'Hold 10–15% outside committed contractor bids so change orders don’t stall work.'],
    ],
  },
];


export const LISTING_SCHEDULE_MILESTONES = [
  {
    id: 'paint',
    day: 'Mon · May 12',
    title: 'Paint touch-ups & hardware',
    owner: 'Handyman · 9:00 AM',
    status: 'Complete',
    detail: 'Living room baseboards, front door trim, and cabinet pulls finished.',
  },
  {
    id: 'staging',
    day: 'Tue · May 13',
    title: 'Deep clean & staging install',
    owner: 'Staging team · 10:30 AM',
    status: 'Complete',
    detail: 'Primary living, dining, and backyard patio staged before photo day.',
  },
  {
    id: 'photos',
    day: 'Wed · May 14',
    title: 'Listing photography & floor plan',
    owner: 'Media crew · 1:00 PM',
    status: 'Scheduled',
    detail: 'Interior, twilight exterior, and laser-measured 2D floor plan.',
  },
  {
    id: 'mls',
    day: 'Thu · May 15',
    title: 'MLS draft & disclosure packet',
    owner: 'Listing agent · 11:00 AM',
    status: 'Scheduled',
    detail: 'Upload seller disclosures, inspection summary, and property report.',
  },
  {
    id: 'openhouse',
    day: 'Sat · May 17',
    title: 'First open house launch',
    owner: 'Listing team · 1:00 PM',
    status: 'Pending',
    detail: 'Printed property summaries and QR code sign-in ready at entry.',
  },
];

export const LISTING_COORDINATION_CARDS = [
  {
    badge: 'Trades',
    title: 'Sequence repairs before photos',
    desc: 'Never book photography before paint touch-ups and yard cleanup are signed off—Pilot flags overlapping visits automatically.',
  },
  {
    badge: 'Sellers',
    title: 'One shared pre-listing checklist',
    desc: 'Give homeowners clear daily expectations for decluttering, utility access, and staging arrival without endless text threads.',
  },
  {
    badge: 'Launch',
    title: 'Hit MLS live on schedule',
    desc: 'Keep disclosures, receipts, and media assets tied to the launch timeline so Saturday’s open house starts smoothly.',
  },
];

export const PROPERTY_REPORT_TOGGLES = [
  {
    id: 'site',
    label: 'Site plan & setbacks',
    summary: '7,500 ft² parcel · 20 ft rear setback · 600 ft² ADU zone',
  },
  {
    id: 'budget',
    label: 'Purchase + remodel math',
    summary: '$540,000 ask + $35,000 remodel = $575,000 before fees',
  },
  {
    id: 'risks',
    label: 'Inspection & doc flags',
    summary: '1 missing plumber’s invoice noted on Inspection p. 8',
  },
];

export const AGENT_FAQS = {
  'address-and-zoning': [
    {
      q: 'Are the zoning and setback figures official municipal records?',
      a: 'They are illustrative planning summaries to help start the conversation. Always verify lot boundaries, easements, and overlays with the local planning department or a licensed surveyor.',
    },
    {
      q: 'Can I check corner lots and shoreline or flood overlays?',
      a: 'Yes. Address & zoning surfaces corner-lot street-side setbacks, FEMA flood zones, and recorded easement flags so buyers spot constraints before waiving contingencies.',
    },
    {
      q: 'How fast can I pull up a lot summary before a showing?',
      a: 'Enter any street address in seconds to view parcel size, coverage headroom, and ADU eligibility right on your phone or laptop.',
    },
    {
      q: 'Can I share the zoning snapshot with my buyer or their architect?',
      a: 'Yes—you can save properties to your account and export a clean, client-ready summary.',
    },
  ],
  'build-options': [
    {
      q: 'What is the difference between an attached addition and a detached ADU?',
      a: 'An attached addition ties into the existing roofline and utilities, while a detached ADU sits separately in the yard with its own utility trenching, setback rules, and rental potential.',
    },
    {
      q: 'Does a garage conversion require replacement parking?',
      a: 'In many cities, yes—though local ADU rules often waive replacement parking near transit. Pilot flags parking rules so you know to check local code early.',
    },
    {
      q: 'Are the build cost ranges fixed contractor quotes?',
      a: 'No. They are regional planning ranges based on square footage and scope. Use them to set realistic expectations before requesting itemized contractor bids.',
    },
    {
      q: 'Which option adds the most appraised value?',
      a: 'Attached additions are typically valued at the same price-per-square-foot as the main home, while detached ADUs add flexible rental or multigenerational appeal.',
    },
  ],
  'property-feasibility': [
    {
      q: 'Is the modeled after-repair value (ARV) an appraisal?',
      a: 'No. It is a planning estimate based on property details and improvement assumptions. Always rely on a licensed appraisal for formal lending or valuation.',
    },
    {
      q: 'Why does Pilot include a 10–15% contingency reserve?',
      a: 'Older homes frequently reveal hidden plumbing, electrical, or subfloor issues once walls open. Holding a reserve keeps buyers from running out of cash mid-project.',
    },
    {
      q: 'Are closing costs and carrying expenses included in the scorecard?',
      a: 'The quick feasibility scorecard shows purchase + remodel + reserve before closing fees and financing. Use Cost & return analysis to model soft and holding costs.',
    },
    {
      q: 'How do agents use this during inspection negotiations?',
      a: 'You can adjust the remodel slider live to show how a newly discovered $20k roof or sewer repair compresses the buyer’s deal margin.',
    },
  ],
  'cost-and-return-analysis': [
    {
      q: 'What soft costs should buyers expect beyond contractor bids?',
      a: 'Typically architectural drawings, structural engineering, city plan-check and permit fees, and 2–4 months of carrying or double-housing costs.',
    },
    {
      q: 'How does the +10% cost overrun stress test help buyers?',
      a: 'It shows immediately whether a modest material or labor increase would push the total project basis above the neighborhood’s resale ceiling.',
    },
    {
      q: 'Why model a seller credit separately from a price reduction?',
      a: 'A closing credit reduces the buyer’s cash-to-close immediately, leaving more liquidity on Day 1 for repairs and contractor deposits.',
    },
    {
      q: 'Can I save multiple scenarios for the same address?',
      a: 'Yes—with a free agent account, you can compare base-case, overrun, and negotiated-credit scenarios side by side.',
    },
  ],
  'property-shortlist': [
    {
      q: 'How many properties can I track on a buyer’s shortlist?',
      a: 'Pro Agent and Brokerage plans support unlimited properties per buyer shortlist, complete with asking price, remodel assumptions, and status tags.',
    },
    {
      q: 'Can I track open inspection questions per home?',
      a: 'Yes. Each property card keeps its own checklist of missing invoices, pending roofer bids, and setback checks so nothing gets lost between weekend tours.',
    },
    {
      q: 'What statuses are available on the shortlist board?',
      a: 'You can tag homes as Second viewing, Awaiting bids, Offer prep, or Passed—and filter the board in one click.',
    },
    {
      q: 'Can buyers view the shortlist too?',
      a: 'Yes, you can export or share a clean property summary after each tour so your client sees the exact same numbers.',
    },
  ],
  'document-analysis': [
    {
      q: 'What file types can Pilot AI review?',
      a: 'Inspection PDFs, seller disclosures, itemized contractor quotes, and contractor insurance certificates.',
    },
    {
      q: 'How does cross-checking catch missing receipts?',
      a: 'Pilot compares claims in the seller disclosure (such as "sink leak repaired") against attached receipts and flags when proof or dates are missing.',
    },
    {
      q: 'What does Pilot look for in contractor quotes?',
      a: 'It highlights scope exclusions—like missing demolition, debris hauling, permit fees, or supply-only cabinet pricing—so you can compare bids apples-to-apples.',
    },
    {
      q: 'Does Pilot replace a licensed home inspector or attorney?',
      a: 'No. Pilot summarizes and flags items for faster review, but licensed inspectors, contractors, and legal counsel should advise on final decisions.',
    },
  ],
  'renovation-estimates': [
    {
      q: 'Why split estimates into Materials, Labor, and Reserve?',
      a: 'Buyers often mistake a supply-only cabinet or tile quote for an installed price. Separating labor and keeping a 10% reserve prevents budget shock.',
    },
    {
      q: 'How accurate are the room presets?',
      a: 'Presets reflect typical mid-range regional benchmarks for planning. Once a buyer is under contract, replace them with itemized local contractor bids.',
    },
    {
      q: 'How do I use the Allowance Reality Check with a seller?',
      a: 'Show the realistic installed range alongside common exclusions (like tear-off disposal or subfloor leveling) to justify a fair repair credit.',
    },
    {
      q: 'Can I toggle individual scope items on a phone during a showing?',
      a: 'Yes—check or uncheck line items live to match the exact rooms your buyer wants to update.',
    },
  ],
  'listing-schedule': [
    {
      q: 'How does Pilot prevent photo-day delays?',
      a: 'It sequences paint touch-ups, staging, and cleaning ahead of photography and flags any overdue trade task 48 hours before media arrival.',
    },
    {
      q: 'Can sellers see their pre-listing checklist?',
      a: 'Yes—you can share the milestone timeline so homeowners know exactly when trades, stagers, and photographers are scheduled.',
    },
    {
      q: 'What happens if a repair runs late?',
      a: 'Marking a task At risk immediately highlights downstream milestones (like photography or MLS live) so you can adjust before open house weekend.',
    },
    {
      q: 'Can I reuse the same launch template across listings?',
      a: 'Yes, save your standard 7-day or 14-day pre-listing sequence and apply it to every new seller onboarding.',
    },
  ],
  'property-reports': [
    {
      q: 'What is included in a client-ready property report?',
      a: 'You can include the parcel/setback diagram, build option comparison, purchase + remodel cost breakdown, and key inspection flags on one clean page.',
    },
    {
      q: 'Can I share a link or export a PDF?',
      a: 'Yes—every report supports a 1-click Copy share link button as well as Print / Save PDF formatting.',
    },
    {
      q: 'Can I hide sections that aren’t relevant to a specific buyer?',
      a: 'Yes, toggle individual sections on or off before sharing so turnkey buyers only see what matters to them.',
    },
    {
      q: 'Is my branding included on the report?',
      a: 'Pro Agent and Brokerage accounts include your contact details and clean client presentation formatting.',
    },
  ],
};
