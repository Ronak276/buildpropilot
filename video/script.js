/**
 * The single source for the overview video: what is said, and when.
 * All times are in seconds from the start of the film.
 *
 * `until` is when the line ends; `npm run voice` prints how long each line takes.
 * `say` is only for words the voice would read wrongly; `text` is what subtitles show, with \n between two lines.
 */
export const FPS = 30;
export const VOICE = 'af_heart';

export const LINES = [
  { id: 'intro', at: 1.5, until: 4.9, text: 'Plan your next home project with BuildProPilot.', say: 'Plan your next home project with Build Pro Pilot.' },
  { id: 'address', at: 5.4, until: 8.8, text: 'What can you build on your property? Start with the address.' },
  { id: 'lot', at: 10, until: 15.2, text: 'See the lot, how far to stay from each property line,\nand the layouts that could fit.' },
  { id: 'costs', at: 16, until: 20.6, text: 'Then compare rough costs side by side, and get one clear report.' },
  { id: 'rules', at: 22, until: 25.3, text: 'Always confirm local rules before you build.' },
  { id: 'dashboard', at: 27.6, until: 33.4, text: 'Once you have a plan, everything lives on one dashboard.\nHomes, costs, permits and people.' },
  { id: 'roadmap', at: 34.6, until: 37.9, text: 'Project roadmap shows each stage and what comes next.' },
  { id: 'bids', at: 39, until: 42, text: 'Bid comparison shows what a quote leaves out.' },
  { id: 'permits', at: 43.4, until: 48, text: 'And permit tracker follows your application, from submitted to approved.' },
  { id: 'briefing', at: 50, until: 52.5, text: 'Start the day with a short briefing.' },
  { id: 'logs', at: 53.9, until: 57.2, text: 'Daily logs show the work done while you were away.' },
  { id: 'approvals', at: 58.3, until: 63, text: 'Questions and approvals stay together,\nso you decide before anything is ordered.' },
  { id: 'payments', at: 65.1, until: 68.6, text: 'Payment schedule matches each payment to finished work.' },
  { id: 'onboarding', at: 69.7, until: 73.8, text: 'Contractor onboarding keeps documents and insurance dates in view.' },
  { id: 'changes', at: 74.9, until: 78.9, text: 'And change orders show the cost of an extra before you say yes.' },
  { id: 'agents', at: 80.2, until: 86.8, text: 'Working with buyers? Check zoning, compare build options,\ntest cost and return, and keep a shortlist.' },
  { id: 'client', at: 87.4, until: 90.6, text: 'Then give each client a clear property report.' },
  { id: 'end', at: 92.6, until: 97.4, text: 'Know what is possible before you spend. Create your account today.' },
];

/** When the film's later parts begin. */
export const REPORT_OUT = 26.9; // The report shrinks into the dashboard.
export const AGENTS_IN = 79.3;
export const ENDING_IN = 91.3;
export const FILM_END = 101;

/** When each dashboard module fills the frame, in the order of the dashboard, row by row. */
export const MODULE_TIMES = ['roadmap', 'bids', 'permits', 'briefing', 'logs', 'approvals', 'payments', 'onboarding', 'changes']
  .map((id) => LINES.find((item) => item.id === id).at);

/** Sounds that belong to something on screen. `name` is a sound in audio/sounds.mjs. */
export const CUES = [
  { at: 0.05, name: 'rise' },
  { at: 1.2, name: 'logo' },
  ...Array.from({ length: 14 }, (_, i) => ({ at: 6.4 + i * 0.12, name: 'key' })),
  { at: 8.75, name: 'click' },
  { at: 8.9, name: 'swoosh' },
  { at: 11.35, name: 'pop' },
  { at: 13.2, name: 'pop' },
  { at: 14.35, name: 'pop' },
  { at: 15.7, name: 'swoosh' },
  { at: 19.35, name: 'swoosh' },
  { at: 20.5, name: 'done' },
  { at: 22.1, name: 'pop' },
  { at: REPORT_OUT + 0.1, name: 'swoosh' },
  ...MODULE_TIMES.map((at) => ({ at: at - 1, name: 'swoosh' })),
  { at: MODULE_TIMES[1] + 1.5, name: 'pop' },
  { at: MODULE_TIMES[2] + 1.3, name: 'pop' },
  { at: MODULE_TIMES[5] + 2.95, name: 'click' },
  { at: MODULE_TIMES[5] + 3.1, name: 'done' },
  { at: MODULE_TIMES[7] + 2.4, name: 'pop' },
  { at: MODULE_TIMES[8] + 1.2, name: 'pop' },
  { at: AGENTS_IN, name: 'swoosh' },
  { at: ENDING_IN, name: 'swoosh' },
  { at: ENDING_IN + 1.1, name: 'logo' },
  { at: 96.9, name: 'click' },
];
