import { Check, ClipboardList, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroText } from '@/components/tools/HeroText';
import { StillKitchen } from '@/components/tools/KitchenBlueprint';
import { cn } from '@/lib/utils';
import { APPLICATION, HERO, STAGES } from '../data';

const EASE = [0.22, 1, 0.36, 1];

/** Blank page behind the application. It slides out to form a small stack. */
function BackSheet({ rotate, x, className }) {
  return (
    <motion.div
      aria-hidden="true"
      className={cn('absolute inset-0 border shadow-[0_16px_40px_#1a2c6314]', className)}
      initial={{ opacity: 0, rotate: 0, x: 0 }}
      animate={{ opacity: 1, rotate, x }}
      transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
    />
  );
}

function ApplicationSheet() {
  return (
    <motion.div
      className="relative bg-white p-5 shadow-[0_30px_80px_#3f3f9a2e] sm:p-8"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
    >
      <div className="flex items-center justify-between gap-4 border-b-2 border-foreground pb-4">
        <span className="text-xl font-semibold tracking-[-0.04em]">{APPLICATION.name}</span>
        <span className="bg-[#e6ebff] px-2.5 py-1 text-sm text-[#4a55a0]">Sample</span>
      </div>
      <dl className="grid grid-cols-2 gap-4 py-5 sm:grid-cols-3">
        {APPLICATION.fields.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="relative overflow-hidden bg-[#f6f8ff] p-3 sm:p-5">
        <StillKitchen className="mx-auto max-h-[300px] w-full text-primary" />
        {/* The reviewer checks the drawing: a light passes over it three times. */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1/3 border-r-2 border-primary bg-linear-90 from-transparent to-primary/20"
          initial={{ x: '-110%' }}
          animate={{ x: '310%' }}
          transition={{ duration: 2.4, delay: 1.4, ease: 'easeInOut', repeat: 2, repeatDelay: 0.5 }}
        />
      </div>
    </motion.div>
  );
}

function StageRail() {
  return (
    <ol className="grid grid-cols-2 gap-px border bg-border lg:grid-cols-4">
      {STAGES.map((stage, index) => (
        <motion.li
          key={stage.name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.7 + index * 0.18 }}
          aria-current={stage.state === 'now' ? 'step' : undefined}
          className={cn(
            'flex items-center gap-3 px-4 py-4 font-medium sm:px-6',
            stage.state === 'now' ? 'bg-primary text-white' : 'bg-white',
            stage.state === 'next' && 'text-muted-foreground'
          )}
        >
          {stage.state === 'done' && <Check className="size-5 shrink-0 text-success" aria-hidden="true" />}
          {stage.state === 'now' && <Clock className="size-5 shrink-0" aria-hidden="true" />}
          {stage.name}
        </motion.li>
      ))}
    </ol>
  );
}

export function PermitHero() {
  return (
    <section className="tp-wash overflow-x-clip">
      <div className="tp-shell grid content-between gap-12 py-[clamp(44px,4vw,64px)] lg:min-h-[min(calc(100svh-80px),960px)]">
        <div className="grid items-center gap-14 self-center lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <HeroText {...HERO} icon={ClipboardList} />
          <div className="relative mb-14 sm:mb-9">
            <BackSheet rotate={3.5} x={14} className="bg-[#e3e6ff]" />
            <BackSheet rotate={-2} x={-8} className="bg-[#f4f5ff]" />
            <ApplicationSheet />
            <motion.div
              className="absolute -bottom-14 left-4 sm:-bottom-9 flex items-center gap-3.5 bg-foreground px-5 py-4 text-white shadow-[0_16px_40px_#0c193740] sm:-left-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 1.5 }}
            >
              <span className="grid size-10 place-items-center bg-primary font-semibold">1</span>
              <span>
                <span className="block text-sm text-[#cdd4f2]">Your next move</span>
                <span className="font-medium">{APPLICATION.nextMove}</span>
              </span>
            </motion.div>
          </div>
        </div>
        <StageRail />
      </div>
    </section>
  );
}
