import { motion, useMotionValue, useTransform } from 'motion/react';

/*
 * Front view of the sample kitchen, drawn in code.
 * Each part has outlines (always visible once drawn) and fills (the finished look).
 * To change the kitchen, edit PARTS. Order matters: later parts sit in front.
 */
const rect = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}Z`;

const TILE_LINES = [
  ...[318, 348].map((y) => `M90 ${y}H980`),
  ...Array.from({ length: 14 }, (_, i) => `M${150 + i * 60} 288V380`),
].join('');

export const PARTS = [
  {
    id: 'room',
    lines: [rect(40, 40, 1120, 520)],
    fills: [
      { d: rect(40, 40, 1120, 520), color: '#f0efff' },
      { d: rect(40, 560, 1120, 26), color: '#cfc6f6' },
    ],
  },
  {
    id: 'window',
    lines: [rect(430, 92, 300, 180), 'M580 92V272', 'M416 272H744'],
    fills: [
      { d: rect(430, 92, 300, 180), color: '#d9e6ff' },
      { d: 'M430 272V226Q480 190 530 222T640 214T730 224V272Z', color: '#b9acf0' },
      { d: 'M422 84h316v196h-316ZM438 100v164h134v-164ZM588 100v164h134v-164Z', color: '#ffffff', evenOdd: true },
    ],
  },
  {
    id: 'tile',
    lines: [TILE_LINES],
    fills: [{ d: rect(90, 288, 890, 92), color: '#f9faff' }],
    faint: true,
  },
  {
    id: 'base-cabinets',
    lines: [
      rect(90, 396, 670, 148),
      rect(880, 396, 100, 148),
      'M223 396V544M356 396V544M490 396V544M625 396V544',
      'M90 436H490M880 436H980',
      'M142 416h30M275 416h30M408 416h30M914 416h32',
      'M604 456v34M646 456v34',
    ],
    fills: [
      { d: rect(90, 396, 670, 148), color: '#5a61f6' },
      { d: rect(880, 396, 100, 148), color: '#5a61f6' },
      { d: rect(90, 544, 890, 16), color: '#2f3590' },
    ],
  },
  {
    id: 'counter',
    lines: [rect(82, 380, 906, 16)],
    fills: [{ d: rect(82, 380, 906, 16), color: '#ffffff' }],
  },
  {
    id: 'wall-cabinets',
    lines: [
      rect(90, 92, 300, 180),
      'M190 92V272M290 92V272',
      'M178 236v22M202 236v22M302 236v22',
      rect(900, 92, 80, 180),
      'M912 236v22',
    ],
    fills: [
      { d: rect(90, 92, 300, 180), color: '#ffffff' },
      { d: rect(900, 92, 80, 180), color: '#ffffff' },
    ],
  },
  {
    id: 'range',
    lines: [
      'M790 92H850V190L886 250V272H754V250L790 190Z',
      rect(760, 396, 120, 148),
      rect(776, 446, 88, 72),
      'M776 432H864',
      'M782 414h.1M806 414h.1M834 414h.1M858 414h.1',
    ],
    fills: [
      { d: 'M790 92H850V190L886 250V272H754V250L790 190Z', color: '#dcdcf5' },
      { d: rect(760, 396, 120, 148), color: '#dcdcf5' },
      { d: rect(776, 446, 88, 72), color: '#232a5c' },
    ],
  },
  {
    id: 'fridge',
    lines: [rect(1000, 128, 130, 432), 'M1000 300H1130', 'M1018 236v44M1018 320v70'],
    fills: [{ d: rect(1000, 128, 130, 432), color: '#e3e3f8' }],
  },
  {
    id: 'faucet',
    lines: ['M580 380V326Q580 304 600 304T620 326V336', 'M566 380h28'],
    fills: [],
  },
];

const DIMENSIONS = [
  { d: 'M90 612H980M90 604v16M980 604v16', x: 535, y: 638, text: '14 ft 10 in' },
  { d: 'M1000 612H1130M1000 604v16M1130 604v16', x: 1065, y: 638, text: '26 in' },
];

function Part({ part, index, draw, build }) {
  // Parts start one after another and overlap a little.
  const start = (index / PARTS.length) * 0.7;
  const pathLength = useTransform(draw, [start, start + 0.3], [0, 1]);
  const lineOpacity = useTransform(draw, [start, start + 0.02], [0, part.faint ? 0.4 : 1]);
  const fillOpacity = useTransform(build, [start, start + 0.18], [0, 1]);
  const fillY = useTransform(build, [start, start + 0.3], [part.id === 'room' ? 0 : -26, 0]);

  return (
    <g>
      <motion.g style={{ opacity: fillOpacity, y: fillY }}>
        {part.fills.map((fill) => (
          <path key={fill.d} d={fill.d} fill={fill.color} fillRule={fill.evenOdd ? 'evenodd' : undefined} />
        ))}
      </motion.g>
      {part.lines.map((d) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          style={{ pathLength, opacity: lineOpacity }}
        />
      ))}
    </g>
  );
}

/**
 * All three props are motion values from 0 to 1:
 * draw = outlines, build = colors and materials, finish = lights and plants.
 */
export function KitchenBlueprint({ draw, build, finish, className }) {
  const dimensionOpacity = useTransform(() => Math.max(0, draw.get() * 5 - 4) * (1 - build.get()));
  const lampDraw = useTransform(draw, [0.7, 1], [0, 1]);

  return (
    <svg
      viewBox="24 20 1152 632"
      className={className}
      role="img"
      aria-label="Front view of the sample kitchen: cabinets, window above the sink, range and fridge"
    >
      {PARTS.map((part, index) => (
        <Part key={part.id} part={part} index={index} draw={draw} build={build} />
      ))}

      <motion.g style={{ opacity: finish }}>
        {/* Plant, bowl and light from the lamps */}
        <path d="M250 380l-7-34h44l-7 34Z" fill="#7a5cf0" />
        <path
          d="M265 346Q232 330 236 300Q262 312 265 346Q262 306 282 288Q294 318 265 346Q286 322 306 322Q296 346 265 346Z"
          fill="#26ba87"
        />
        <path d="M380 362h76q-6 18 -20 18h-36q-14 0 -20 -18Z" fill="#f4f6ff" stroke="#232a5c" strokeWidth="2" />
        <circle cx="404" cy="355" r="10" fill="#e8a33d" />
        <circle cx="424" cy="352" r="11" fill="#d9603f" />
        <path d="M500 176L420 380H580ZM660 176L580 380H740Z" fill="#ffd98a" opacity="0.35" />
        <path d="M478 172a22 22 0 0 1 44 0ZM638 172a22 22 0 0 1 44 0Z" fill="#ffc34d" />
      </motion.g>
      {['M500 40V150M478 172a22 22 0 0 1 44 0Z', 'M660 40V150M638 172a22 22 0 0 1 44 0Z'].map((d) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          style={{ pathLength: lampDraw, opacity: lampDraw }}
        />
      ))}

      <motion.g style={{ opacity: dimensionOpacity }}>
        {DIMENSIONS.map((line) => (
          <g key={line.text}>
            <path d={line.d} stroke="currentColor" strokeWidth="1.5" fill="none" />
            <text x={line.x} y={line.y} textAnchor="middle" fill="currentColor" fontSize="17" fontWeight="500">
              {line.text}
            </text>
          </g>
        ))}
      </motion.g>
    </svg>
  );
}

/** The same drawing without animation. */
export function StillKitchen({ build = 0, finish = 0, className }) {
  return (
    <KitchenBlueprint
      draw={useMotionValue(1)}
      build={useMotionValue(build)}
      finish={useMotionValue(finish)}
      className={className}
    />
  );
}
