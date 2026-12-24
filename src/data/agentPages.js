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
