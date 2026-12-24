import { TriangleAlert, Wallet } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroText } from '@/components/tools/HeroText';
import { formatMoney } from '@/lib/format';
import { HERO, LINES, MISSING_INSTALLATION } from '../data';

const total = (key) => LINES.reduce((sum, line) => sum + (line[key] ?? 0), 0);

/** Both bars share one scale: the full price of Quote B, with installation. */
const SCALE = total('b') + MISSING_INSTALLATION;
const START = 0.5;
const STEP = 0.28;

function Part({ index, price, className, style, children }) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ delay: START + index * STEP, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={{ width: `${(price / SCALE) * 100}%`, originX: 0, ...style }}
    >
      {children}
    </motion.div>
  );
}

function QuoteBar({ name, priceKey }) {
  return (
    <div className="grid items-center gap-x-8 gap-y-3 md:grid-cols-[170px_1fr]">
      <div className="flex items-baseline justify-between gap-4 md:block">
        <div className="text-[15px] text-muted-foreground">{name}</div>
        <div className="text-[clamp(32px,3vw,46px)] leading-tight font-[585] tracking-[-0.06em]">
          {formatMoney(total(priceKey))}
        </div>
      </div>
      <div className="flex h-16 sm:h-[76px]">
        {LINES.map((line, index) =>
          line[priceKey] === null ? (
            <Part
              key={line.name}
              index={index + 0.6}
              price={MISSING_INSTALLATION}
              className="grid place-items-center border-2 border-dashed border-[#e0a13c] bg-[#fff6e6] text-warning"
            >
              <span className="flex items-center gap-2 text-[15px] font-medium">
                <TriangleAlert className="size-4.5" aria-hidden="true" />
                <span className="max-lg:hidden">Installation missing</span>
              </span>
            </Part>
          ) : (
            <Part
              key={line.name}
              index={index}
              price={line[priceKey]}
              className="border-r-2 border-white"
              style={{ backgroundColor: line.color }}
            />
          )
        )}
      </div>
    </div>
  );
}

export function BidHero() {
  return (
    <section className="tp-wash">
      <div className="tp-shell flex flex-col justify-center gap-12 py-[clamp(44px,4vw,72px)] lg:min-h-[min(calc(100svh-80px),960px)]">
        <HeroText {...HERO} icon={Wallet} layout="center" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="tp-card mx-auto w-full max-w-[1180px] p-6 shadow-[0_30px_80px_#3f3f9a24] sm:p-10"
        >
          <div className="grid gap-7">
            <QuoteBar name="Quote A" priceKey="a" />
            <QuoteBar name="Quote B" priceKey="b" />
          </div>
          <p className="mt-4 font-medium text-warning lg:hidden">Quote B: installation missing</p>
          <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2.5 border-t pt-5 text-[15px] text-muted-foreground">
            {LINES.map((line) => (
              <li key={line.name} className="flex items-center gap-2.5">
                <span className="size-3" style={{ backgroundColor: line.color }} /> {line.name}
              </li>
            ))}
            <li className="md:ml-auto">Sample cabinet quotes</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
