import { motion } from 'motion/react';
import { Reveal } from '@/components/tools/Reveal';
import { STEPS } from '../data';

export function BidSteps() {
  return (
    <section className="tp-wash">
      <div className="tp-shell py-[clamp(64px,7vw,104px)]">
        <div className="relative">
          {/* Line that joins the three numbers */}
          <motion.div
            aria-hidden="true"
            className="absolute top-6 left-0 hidden h-0.5 w-2/3 bg-primary/30 md:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 'all' }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
            style={{ originX: 0 }}
          />
          <ol className="relative grid gap-11 md:grid-cols-3 md:gap-14">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.25}>
                  <div className="grid size-12 place-items-center bg-primary text-lg font-semibold text-white">
                    {index + 1}
                  </div>
                  <h2 className="mt-6 text-[26px] font-semibold tracking-[-0.05em]">{step.title}</h2>
                  <p className="mt-2.5 max-w-[34ch] text-[17px] leading-relaxed text-muted-foreground">
                    {step.text}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
