import { CalendarCheck, CircleAlert, Hammer, Sunrise } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroText } from '@/components/tools/HeroText';
import { cn } from '@/lib/utils';
import { HERO, HERO_LINES } from '../data';

const EASE = [0.22, 1, 0.36, 1];

const TONES = {
  you: { icon: CircleAlert, className: 'bg-primary text-white' },
  news: { icon: Hammer, className: 'bg-[#e8eaff] text-primary' },
  good: { icon: CalendarCheck, className: 'bg-[#def6eb] text-success' },
};

/** The sky goes from early lavender to morning light while the sun comes up. */
function Morning() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div className="absolute inset-0 bg-linear-180 from-[#f7f7ff] via-[#eeeaff] to-[#ffe9d6]" />
      <motion.div
        className="absolute inset-0 bg-linear-180 from-[#b7b5f6] to-[#d9cdfa]"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 2.4, delay: 0.2, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-20 left-[44%] size-[clamp(180px,22vw,340px)] rounded-full bg-linear-180 from-[#ffd27a] to-[#ffb08a] shadow-[0_0_140px_60px_#ffd9a680]"
        initial={{ y: '75%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 2.6, delay: 0.2, ease: EASE }}
      />
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 h-[clamp(130px,17vw,250px)] w-full"
      >
        <path d="M0 120Q240 40 520 108T1010 84T1440 110V240H0Z" fill="#cfc8fa" />
        <path d="M0 172Q320 100 700 158T1440 146V240H0Z" fill="#a9a3f3" />
        {/* Three homes on the street. The first has its lights on. */}
        <g fill="#5a56cf">
          <path d="M150 196V146L200 108L250 146V196Z" />
          <path d="M226 116h13v26h-13Z" />
          <path d="M330 200V160L372 130L414 160V200Z" />
          <path d="M600 200V158H640V130H704V200Z" />
        </g>
        <g fill="#ffd98a">
          <path d="M168 154h20v18h-20ZM210 154h20v18h-20Z" />
        </g>
        <path d="M0 196Q420 172 820 200T1440 188V240H0Z" fill="#6f69e2" />
      </svg>
    </div>
  );
}

function BriefingCard() {
  return (
    <motion.div
      className="relative bg-white p-6 shadow-[0_30px_80px_#3f3f9a38] sm:p-9"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
    >
      <div className="flex items-center justify-between gap-4 text-[15px] text-muted-foreground">
        <span>Tuesday, 7:00 AM</span>
        <span className="bg-[#e6ebff] px-2.5 py-1 text-sm text-[#4a55a0]">Sample</span>
      </div>
      <p className="mt-3 text-[clamp(28px,2.6vw,40px)] leading-tight font-semibold tracking-[-0.05em]">
        Good morning, Jamie.
      </p>
      <ul className="mt-5 border-t">
        {HERO_LINES.map((line, index) => {
          const { icon: LineIcon, className } = TONES[line.tone];
          return (
            <motion.li
              key={line.title}
              className="flex gap-4 border-b py-5 last:border-b-0 last:pb-0"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1.3 + index * 0.25, ease: EASE }}
            >
              <span className={cn('grid size-11 shrink-0 place-items-center', className)}>
                <LineIcon className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-lg font-semibold tracking-tight">{line.title}</span>
                <span className="text-muted-foreground">{line.text}</span>
              </span>
            </motion.li>
          );
        })}
      </ul>
    </motion.div>
  );
}

export function BriefingHero() {
  return (
    <section className="relative overflow-hidden">
      <Morning />
      <div className="tp-shell relative grid items-center gap-12 pt-[clamp(44px,5vw,80px)] pb-[clamp(150px,16vw,230px)] lg:min-h-[min(calc(100svh-80px),960px)] lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <HeroText {...HERO} icon={Sunrise} />
        <BriefingCard />
      </div>
    </section>
  );
}
