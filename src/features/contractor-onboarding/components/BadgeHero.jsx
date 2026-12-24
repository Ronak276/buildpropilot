import { Check, Clock, RotateCw, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { HeroText } from '@/components/tools/HeroText';
import { cn } from '@/lib/utils';
import { CONTRACTORS, HERO } from '../data';

const CEDAR = CONTRACTORS[0];

const CHECKS = [
  { text: 'Invite accepted', icon: Check, className: 'bg-[#def6eb] text-success' },
  { text: 'Business name matches', icon: Check, className: 'bg-[#def6eb] text-success' },
  { text: `Insurance ends in ${CEDAR.daysLeft} days`, icon: Clock, className: 'bg-[#ffe6b8] text-[#704300]' },
];

const FACE = 'col-start-1 row-start-1 flex flex-col bg-white backface-hidden';

function Front() {
  return (
    <>
      <span className="block bg-linear-135 from-[#4a51fb] to-[#7940ef] px-7 pt-12 pb-16 text-center text-white">
        <span className="text-[15px]">Contractor</span>
      </span>
      <span className="mx-auto -mt-12 grid size-24 place-items-center border-4 border-white bg-[#0c1937] text-3xl font-semibold tracking-tight text-white">
        {CEDAR.initials}
      </span>
      <span className="mt-4 block text-center text-[30px] leading-tight font-semibold tracking-[-0.05em]">
        {CEDAR.name}
      </span>
      <span className="mt-1 block text-center text-muted-foreground">{CEDAR.trade}</span>
      <span className="mt-6 grid gap-2.5 px-6 pb-7">
        {CHECKS.map((check, index) => (
          <motion.span
            key={check.text}
            className={cn('flex items-center gap-3 px-4 py-3 font-medium', check.className)}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 1.1 + index * 0.25 }}
          >
            <check.icon className="size-5 shrink-0" aria-hidden="true" /> {check.text}
          </motion.span>
        ))}
      </span>
    </>
  );
}

function Back() {
  return (
    <span className="flex h-full flex-col p-7 pt-14">
      <span className="text-[28px] leading-tight font-semibold tracking-[-0.05em]">Documents</span>
      <span className="mt-5 grid">
        {CEDAR.documents.map(([name, status]) => (
          <span key={name} className="block border-b py-4">
            <span className="block text-sm text-muted-foreground">{name}</span>
            <span className="text-lg font-medium">{status}</span>
          </span>
        ))}
      </span>
      <span className="mt-auto block pt-5 text-[15px] text-muted-foreground">Sample contractor</span>
    </span>
  );
}

/** ID badge on a strap. It drops in, swings to a stop, and turns over on click. */
function Badge() {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      className="mx-auto w-full max-w-[370px]"
      style={{ originX: 0.5, originY: 0 }}
      initial={{ y: -520, rotate: 9 }}
      animate={{ y: 0, rotate: [9, -6, 4, -2, 0] }}
      transition={{
        y: { type: 'spring', stiffness: 70, damping: 14 },
        rotate: { duration: 2.8, ease: 'easeInOut' },
      }}
    >
      <div aria-hidden="true" className="mx-auto h-[clamp(56px,11svh,120px)] w-7 bg-linear-180 from-[#4a51fb] to-[#5d49f3]" />
      <div aria-hidden="true" className="relative z-10 mx-auto -mb-3 h-7 w-14 border-4 border-[#b9bfda] bg-white" />
      <button
        type="button"
        aria-pressed={flipped}
        aria-label={flipped ? 'Show the front of the badge' : 'Show the documents on the back of the badge'}
        onClick={() => setFlipped((value) => !value)}
        className="block w-full text-left perspective-[1400px]"
      >
        <motion.span
          className="grid shadow-[0_34px_80px_#3f3f9a38] transform-3d"
          initial={false}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={FACE}>
            <Front />
          </span>
          <span className={cn(FACE, 'rotate-y-180')}>
            <Back />
          </span>
        </motion.span>
      </button>
      <p className="mt-6 flex items-center justify-center gap-2 text-[15px] font-medium text-primary">
        <RotateCw className="size-4" aria-hidden="true" /> Click the badge to turn it over
      </p>
    </motion.div>
  );
}

export function BadgeHero() {
  return (
    <section className="tp-wash overflow-hidden">
      <div className="tp-shell grid items-center gap-x-20 gap-y-10 pt-[clamp(44px,5vw,80px)] pb-10 lg:min-h-[min(calc(100svh-80px),900px)] lg:grid-cols-[1.15fr_1fr] lg:pt-0">
        <HeroText {...HERO} icon={ShieldCheck} />
        <div className="lg:self-start">
          <Badge />
        </div>
      </div>
    </section>
  );
}
