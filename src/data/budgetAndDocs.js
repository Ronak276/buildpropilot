export const SAMPLE_HOMES = [
  { name: 'Maple Lane', project: 'Kitchen remodel', price: 540000, reno: 32000, contingency: 10 },
  { name: 'Oak Street', project: 'Roof replacement', price: 515000, reno: 45000, contingency: 15 },
  { name: 'Lake Road', project: 'Guest suite', price: 560000, reno: 68000, contingency: 12 },
];

export const SAMPLE_DOCUMENTS = [
  {
    title: 'Inspection report',
    property: 'Maple Lane',
    topic: 'Kitchen plumbing',
    excerpt: 'Moisture was observed beneath the sink.',
    highlight: 'Seller reports repairs are complete. No receipt attached.',
    findingTitle: 'Repair evidence missing',
    findingBody: 'The disclosure mentions a repair, but the file contains no invoice.',
    followUp: 'Ask the seller for the plumber’s invoice and the date of the repair.',
  },
  {
    title: 'Contractor quote',
    property: 'Oak Street',
    topic: 'Roof replacement',
    excerpt: 'Tear-off, shingles and installation are included.',
    highlight: 'Disposal and hauling are excluded from this quote.',
    findingTitle: 'An extra cost to confirm',
    findingBody: 'The quoted total leaves out the cost of removing roofing debris.',
    followUp: 'Request an updated price including hauling and disposal before comparing bids.',
  },
  {
    title: 'Insurance certificate',
    property: 'Lake Road',
    topic: 'Electrical contractor',
    excerpt: 'Project start date: August 15',
    highlight: 'Coverage ends July 31 of the same year.',
    findingTitle: 'Coverage gap',
    findingBody: 'The certificate expires before the scheduled start of electrical work.',
    followUp: 'Request a renewed certificate covering the planned work dates.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'What can I ask BuildProPilot AI?',
    a: 'Ask which contractor quote includes installation, what changed in a revised estimate or which permit is still pending. For a client viewing, ask for a summary of property risks and estimated costs.',
  },
  {
    q: 'Can I explore a backyard home or lot split?',
    a: 'Compare the space and costs for different layouts. Local rules determine whether an extra home or a lot split is possible. Confirm eligibility with the planning office before committing to a design.',
  },
  {
    q: 'How can I plan a renovation for my own home?',
    a: 'Start with a budget and the work you have in mind. Compare the estimate with contractor quotes, then track approved changes and payments as work progresses.',
  },
  {
    q: 'What can I show a client after a viewing?',
    a: 'Walk through repair items from the inspection, compare estimated costs with the asking price and share a property report with your client.',
  },
  {
    q: 'Is the estimated home value an appraisal?',
    a: 'No. It’s a planning estimate based on property details and assumptions about the improvements. Use a professional appraisal when you need a formal valuation.',
  },
  {
    q: 'Can I keep track of contractor insurance?',
    a: 'Invite contractors to upload their paperwork. BuildProPilot flags missing details and upcoming expiration dates so you can request updated documents.',
  },
];

export function formatUSD(value) {
  return '$' + Math.round(value).toLocaleString('en-US');
}
