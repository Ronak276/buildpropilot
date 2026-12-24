import { ClipboardList } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroText } from '@/components/tools/HeroText';
import { HERO } from '../data';
import { DayDashboard } from './DayDashboard';

export function LogsHero() {
  return (
    <section className="tp-wash">
      <div className="tp-shell grid items-center gap-12 py-[clamp(36px,4vw,64px)] lg:min-h-[min(calc(100svh-80px),900px)] lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <HeroText {...HERO} icon={ClipboardList} />
        <motion.div
          className="min-w-0"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <DayDashboard />
        </motion.div>
      </div>
    </section>
  );
}
