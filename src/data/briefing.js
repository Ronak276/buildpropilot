const ITEM_PLUMBING = [
  'Maple Lane',
  'Plumbing question overdue',
  'The plumber needs a sink location before rough-in can start.',
  'Confirm the sink location',
  'Reply to RFI 04 with the approved kitchen plan.',
  'Kitchen remodel · RFI 04',
  'The fixture schedule and drawing show different locations. Ask the designer to confirm the final layout before replying.',
];

const ITEM_ROOF = [
  'Oak Street',
  'Roof quote still missing',
  'The estimate was due yesterday. The buyer’s repair budget is incomplete.',
  'Follow up on the roof quote',
  'Ask the roofer for an itemized estimate by 10 AM.',
  'Inspection · Task 18',
  'Request separate labor and material costs so your buyer can compare the estimate with the seller’s allowance.',
];

const ITEM_TILE = [
  'Maple Lane',
  'Tile approval due by noon',
  'A late finish selection could push installation back a week.',
  'Review the tile sample',
  'Choose the kitchen finish before the supplier’s cutoff.',
  'Kitchen remodel · Submittal 08',
  'Compare matte porcelain with the approved sample. Confirm the finish and quantity with the installer.',
];

const ITEM_INSURANCE = [
  'Lake Road',
  'Coverage expires in three days',
  'The electrician’s insurance may lapse before the next visit.',
  'Request updated insurance',
  'Ask Cedar Electric for a renewed certificate.',
  'Contractor records · Insurance',
  'Check that the policy dates cover the scheduled visit and that the business name matches the contract.',
];

export const BRIEFING_DAYS = [
  {
    counts: [3, 12, 4, 2, 2],
    items: [ITEM_PLUMBING, ITEM_ROOF, ITEM_TILE],
    urgent: 2,
    lead: 'Two overdue items need attention before noon.',
    review:
      'Maple Lane is waiting on a plumbing decision, and the missing roof quote leaves Oak Street’s repair budget open. Lake Road is on schedule. Review the tile sample by noon to keep next week’s installation on track.',
  },
  {
    counts: [3, 15, 5, 1, 3],
    items: [ITEM_PLUMBING, ITEM_ROOF, ITEM_INSURANCE],
    urgent: 1,
    lead: 'One open question is holding up the Maple Lane kitchen.',
    review:
      'The sink location is overdue. Oak Street still needs a roof estimate, and the Lake Road electrician needs to renew coverage before the next visit.',
  },
  {
    counts: [3, 18, 6, 1, 4],
    items: [
      [
        'Maple Lane',
        'Permit drawings incomplete',
        'The reviewer requested a revised kitchen layout.',
        'Send the revised floor plan',
        'Confirm dimensions with the designer before submission.',
        'Permit application · Revision 02',
        'Include the cabinet dimensions and plumbing locations in the revised set.',
      ],
      [
        'Oak Street',
        'Inspection notes missing',
        'The buyer needs repair details before the second viewing.',
        'Collect inspection notes',
        'Ask the inspector for the photos and repair list.',
        'Buyer checklist · Task 12',
        'Include the roof condition and any signs of moisture around the kitchen sink.',
      ],
      ITEM_INSURANCE,
    ],
    urgent: 1,
    lead: 'The permit review is the biggest risk to this week’s schedule.',
    review:
      'Maple Lane needs a revised drawing before the permit review can continue. Collect the inspection notes for Oak Street and check the insurance file for Lake Road.',
  },
];

export const METRIC_LABELS = [
  'Active projects',
  'Open tasks',
  'Open RFIs',
  'Overdue items',
  'Pending approvals',
];

export const STORY_TABS = [
  {
    num: '01',
    title: 'Morning summary',
    desc: 'A single update across all three properties.',
  },
  {
    num: '02',
    title: 'Priority alerts',
    desc: 'See what could hold up the work and why.',
  },
  {
    num: '03',
    title: 'Suggested actions',
    desc: 'Know who to contact and what to ask for.',
  },
];

export const TASK_TIMES = ['9:00 AM', '10:00 AM', '12:00 PM'];
export const ALERT_ICONS = ['MessagesSquare', 'FileText', 'Layers'];
