import { motion } from 'motion/react';
import { STATEMENT } from '../data';

/** One large sentence between two sections. It fades in once. */
export function Statement() {
  return (
    <section className="tp-wash">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6 }}
        className="tp-shell py-[clamp(88px,10vw,160px)] text-center text-[clamp(38px,6vw,96px)] leading-[1.05] font-[585] tracking-[-0.065em]"
      >
        {STATEMENT[0]} <span className="tp-gradient-text block">{STATEMENT[1]}</span>
      </motion.p>
    </section>
  );
}
