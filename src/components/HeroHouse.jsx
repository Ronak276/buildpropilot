import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Icon } from './Icon';

/*
 * Hero artwork: a house is built once on the highlighted plot, then stays finished.
 *
 * Every picture was rendered from the same camera on a 2000 x 1000 canvas, so the
 * layers line up exactly. BASE fills the canvas; the others share the CROP window.
 */
const DIR = '/assets/hero-house';
const BASE = `${DIR}/street.webp`;
const LAYERS = {
  shade: `${DIR}/shade.webp`,
  slab: `${DIR}/slab.webp`,
  ground: `${DIR}/ground.webp`,
  upper: `${DIR}/upper.webp`,
  roof: `${DIR}/roof.webp`,
  home: `${DIR}/home.webp`,
  garden: `${DIR}/garden.webp`,
};
const CROP = 'absolute left-[48%] top-[30%] h-[64%] w-[48%] max-w-none';

const EASE = [0.22, 1, 0.36, 1];

// Seconds after the pictures have loaded.
const AT = { plan: 0.2, slab: 1.2, ground: 1.6, upper: 2.6, roof: 3.5, lights: 5.1, garden: 5.3, labels: 5.7 };

// Points on the canvas where the crane cable starts and where it meets the roof.
const CABLE = { x: 1457, top: 281, roof: 420 };
const ROOF_LIFT = 96;

const FOOTPRINT =
  'M1331.8 487.5L1632.1 632L1739.4 683.6L1595.4 782L1327.3 653L1264.3 696.1L1146.3 639.3L1209.3 596.2L1187.9 585.9Z';
const ROOMS =
  'M1632.1 632L1488.2 730.4M1259.9 536.7L1367.1 588.3M1359.5 668.5L1503.4 570.1M1431.4 619.3L1560.1 681.2M1209.3 596.2L1327.3 653';

const LABELS = [
  { text: 'Zoning checked', place: 'left-[47.5%] top-[74%]' },
  { text: 'Buildable area', place: 'left-[82%] top-[45%]' },
  { text: 'Estimated cost', place: 'left-[76%] top-[16%]' },
];

export function HeroHouse({ reducedMotion }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.allSettled(
      [BASE, ...Object.values(LAYERS)].map((src) => {
        const img = new Image();
        img.src = src;
        return img.decode();
      })
    ).then(() => {
      if (!cancelled) setLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const build = reducedMotion || (loaded && inView);
  const state = build ? 'built' : 'empty';

  // With motion off every step jumps straight to the finished house.
  const step = (delay, duration, extra) =>
    reducedMotion ? { duration: 0 } : { delay, duration, ease: EASE, ...extra };

  const layer = (src, empty, built, transition) => (
    <motion.img
      src={src}
      alt=""
      draggable={false}
      className={CROP}
      initial="empty"
      animate={state}
      variants={{ empty, built: { ...built, transition } }}
    />
  );

  const cableDown = CABLE.roof;
  const cableUp = CABLE.roof - ROOF_LIFT;
  const cable = {
    opacity: 1,
    transition: step(AT.roof, 0.2),
  };

  return (
    <div
      ref={ref}
      role="img"
      aria-label="A modern house being built on a highlighted plot in a neighborhood"
      className="hero-house"
    >
      {/* A new key restarts the scene: pausing shows the finished house, playing builds it again. */}
      <div key={reducedMotion ? 'still' : 'moving'} className="hero-house-art">
        <img src={BASE} alt="" draggable={false} fetchPriority="high" className="absolute inset-0 size-full max-w-none" />

        {layer(LAYERS.shade, { opacity: 0 }, { opacity: 1 }, step(AT.ground, 3, { ease: 'linear' }))}

        <svg viewBox="0 0 2000 1000" className="absolute inset-0 size-full" fill="none" stroke="#fff" strokeLinejoin="round">
          {[FOOTPRINT, ROOMS].map((d, i) => (
            <motion.path
              key={d}
              d={d}
              strokeWidth={i ? 2.5 : 4}
              initial="empty"
              animate={state}
              variants={{
                empty: { pathLength: 0, opacity: 0 },
                built: {
                  pathLength: 1,
                  opacity: 1,
                  transition: step(AT.plan + i * 0.35, 1, { opacity: { delay: AT.plan + i * 0.35, duration: 0.01 } }),
                },
              }}
            />
          ))}
        </svg>

        {layer(LAYERS.slab, { opacity: 0 }, { opacity: 1 }, step(AT.slab, 0.5))}
        {layer(
          LAYERS.ground,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)' },
          step(AT.ground, 1.1, { ease: 'easeInOut' })
        )}
        {layer(LAYERS.upper, { opacity: 0, y: '-9%' }, { opacity: 1, y: '0%' }, step(AT.upper, 0.8))}
        {layer(
          LAYERS.roof,
          { opacity: 0, y: `${(-ROOF_LIFT / 640) * 100}%` },
          { opacity: 1, y: '0%' },
          step(AT.roof, 1.4, { ease: 'easeInOut', opacity: { delay: AT.roof, duration: 0.3 } })
        )}
        {layer(LAYERS.home, { opacity: 0 }, { opacity: 1 }, step(AT.lights, 0.9, { ease: 'easeOut' }))}
        {layer(LAYERS.garden, { opacity: 0, y: '1.5%' }, { opacity: 1, y: '0%' }, step(AT.garden, 0.8))}

        {/* Crane cable and hook: carries the roof down, then goes back up. */}
        <svg viewBox="0 0 2000 1000" className="absolute inset-0 size-full">
          <motion.g initial="empty" animate={state} variants={{ empty: { opacity: 0 }, built: cable }}>
            <motion.line
              x1={CABLE.x}
              x2={CABLE.x}
              y1={CABLE.top}
              stroke="#0c1937"
              strokeWidth="2"
              initial={{ y2: cableUp }}
              animate={{ y2: build ? (reducedMotion ? cableUp : [cableUp, cableDown, cableDown, cableUp]) : cableUp }}
              transition={reducedMotion ? { duration: 0 } : { delay: AT.roof, duration: 3, times: [0, 0.467, 0.6, 1], ease: 'easeInOut' }}
            />
            <motion.g
              initial={{ y: 0 }}
              animate={{ y: build && !reducedMotion ? [0, ROOF_LIFT, ROOF_LIFT, 0] : 0 }}
              transition={reducedMotion ? { duration: 0 } : { delay: AT.roof, duration: 3, times: [0, 0.467, 0.6, 1], ease: 'easeInOut' }}
            >
              <rect x={CABLE.x - 7} y={cableUp - 16} width="14" height="12" fill="#424afa" />
              <path d={`M${CABLE.x} ${cableUp - 4}v6a5 5 0 1 1-6 5`} fill="none" stroke="#0c1937" strokeWidth="2.5" />
            </motion.g>
          </motion.g>
        </svg>

        {LABELS.map(({ text, place }, i) => (
          <motion.span
            key={text}
            className={`absolute ${place} hidden items-center gap-2 bg-white py-2 pr-3.5 pl-2 text-[13px] font-semibold whitespace-nowrap text-[#0c1937] shadow-[0_10px_30px_#12215b2e] lg:flex [@media(max-aspect-ratio:1)]:hidden`}
            initial="empty"
            animate={state}
            variants={{
              empty: { opacity: 0, y: 10 },
              built: { opacity: 1, y: 0, transition: step(AT.labels + i * 0.18, 0.5) },
            }}
          >
            <span className="grid size-6 place-items-center bg-[#ccf2e7] text-[#106955]">
              <Icon name="Check" className="size-3.5" />
            </span>
            {text}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
