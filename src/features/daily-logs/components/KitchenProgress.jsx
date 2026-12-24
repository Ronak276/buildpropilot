import { motion } from 'motion/react';
import { PARTS } from '@/components/tools/KitchenBlueprint';

/** The sample kitchen on one day: finished parts in color, planned parts as light outlines. */
export function KitchenProgress({ installed, unevenFloor = false, className }) {
  return (
    <svg viewBox="24 20 1152 590" className={className} aria-hidden="true">
      {PARTS.map((part) => {
        const done = installed.includes(part.id);
        return (
          <g key={part.id}>
            <motion.g
              initial={false}
              animate={{ opacity: done ? 1 : 0, y: done ? 0 : -26 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {part.fills.map((fill) => (
                <path key={fill.d} d={fill.d} fill={fill.color} fillRule={fill.evenOdd ? 'evenodd' : undefined} />
              ))}
            </motion.g>
            {part.lines.map((d) => (
              <path
                key={d}
                d={d}
                fill="none"
                stroke={done ? '#232a5c' : '#b4baf0'}
                strokeWidth="2"
                strokeDasharray={done ? undefined : '6 6'}
                opacity={part.faint ? 0.5 : 1}
              />
            ))}
          </g>
        );
      })}
      <motion.path
        d="M60 560Q250 562 420 578T760 566T1140 560"
        fill="none"
        stroke="#e08a00"
        strokeWidth="9"
        initial={false}
        animate={{ opacity: unevenFloor ? 1 : 0 }}
      />
    </svg>
  );
}
