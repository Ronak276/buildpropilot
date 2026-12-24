import { motion, useScroll } from 'motion/react';

/** Thin line under the menu that fills up as the visitor reads the page. */
export function ReadingBar({ visible }) {
  const { scrollYProgress } = useScroll();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-20 z-30 h-[3px] transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className="h-full origin-left bg-linear-90 from-[#424afa] to-[#7940ef]"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}
