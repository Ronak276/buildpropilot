import { Scale, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { useState } from 'react';
import { Money } from '@/components/tools/Money';
import { Reveal } from '@/components/tools/Reveal';
import { RowTab } from '@/components/tools/RowTab';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { formatMoney } from '@/lib/format';
import { cn } from '@/lib/utils';
import { LINES, MISSING_INSTALLATION } from '../data';

const COLUMNS = 'grid grid-cols-[1.15fr_1fr_1fr] items-center gap-3 px-4 sm:px-8 md:grid-cols-[1.6fr_1fr_1fr]';

function PriceBar({ name, price, max }) {
  return (
    <div>
      <div className="flex justify-between gap-4">
        <span className="text-muted-foreground">{name}</span>
        <span className={cn('font-semibold', price === null && 'text-warning')}>
          {price === null ? 'Not included' : formatMoney(price)}
        </span>
      </div>
      <div className="mt-2.5 h-3 bg-[#e6eaf6]">
        <motion.div
          className="h-full bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${((price ?? 0) / max) * 100}%` }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

function LineDetails({ line, priceB }) {
  const max = Math.max(line.a, priceB ?? 0);
  const added = line.b === null && priceB !== null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="grid gap-9 p-5 sm:p-8 md:grid-cols-2 lg:gap-16 lg:p-10"
    >
      <div>
        <h3 className="text-[28px] leading-tight font-semibold tracking-[-0.045em]">
          {added ? 'Now both quotes include it.' : line.summary}
        </h3>
        <div className="mt-6 border-l-2 border-[#cfd4ff] pl-4">
          <div className="text-sm text-muted-foreground">Ask the contractor</div>
          <p className="mt-1 max-w-[42ch] text-[17px] font-medium">{line.ask}</p>
        </div>
      </div>
      <div className="grid content-center gap-6">
        <PriceBar name="Quote A" price={line.a} max={max} />
        <PriceBar name="Quote B" price={priceB} max={max} />
      </div>
    </motion.div>
  );
}

export function BidTable() {
  const [active, setActive] = useState('Installation');
  const [addMissing, setAddMissing] = useState(false);

  const priceB = (line) => line.b ?? (addMissing ? MISSING_INSTALLATION : null);
  const totalA = LINES.reduce((sum, line) => sum + line.a, 0);
  const totalB = LINES.reduce((sum, line) => sum + (priceB(line) ?? 0), 0);
  const cheaper = totalA < totalB ? 'Quote A' : 'Quote B';
  const gap = formatMoney(Math.abs(totalA - totalB));

  return (
    <section className="tp-shell tp-section">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <SectionHeading
          icon={Scale}
          label="Side by side"
          title="Open any line and compare."
          text="Choose a row to see the difference. Then add the missing installation and watch the totals."
        />
        <label className="flex cursor-pointer items-center gap-3.5 border bg-white px-5 py-4 font-medium transition-colors hover:border-primary has-checked:border-primary has-checked:bg-primary has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-primary">
          <input
            type="checkbox"
            checked={addMissing}
            onChange={(e) => {
              setAddMissing(e.target.checked);
              setActive('Installation');
            }}
            className="size-5 accent-[#232a5c]"
          />
          Add {formatMoney(MISSING_INSTALLATION)} installation to Quote B
        </label>
      </div>

      <Reveal>
        <Tabs value={active} onValueChange={setActive} orientation="vertical" className="tp-card mt-12 block">
          <div aria-hidden="true" className={cn('border-b bg-[#f4f6fb] py-3.5 text-sm text-muted-foreground', COLUMNS)}>
            <span>Item</span>
            <span className="text-right">Quote A</span>
            <span className="text-right">Quote B</span>
          </div>
          <TabsPrimitive.List aria-label="Lines in the quotes">
            {LINES.map((line) => {
              const b = priceB(line);
              return (
                <RowTab
                  key={line.name}
                  value={line.name}
                  active={line.name === active}
                  group="active-bid-line"
                  className={cn('py-5 text-[15px] tabular-nums sm:text-lg md:py-6', COLUMNS)}
                >
                  <span
                    className={cn(
                      'font-semibold tracking-tight transition-colors',
                      line.name === active && 'text-primary'
                    )}
                  >
                    {line.name}
                  </span>
                  <span className="text-right">
                    <span className="sr-only">Quote A </span>
                    {formatMoney(line.a)}
                  </span>
                  <span className="text-right">
                    <span className="sr-only">Quote B </span>
                    {b === null ? (
                      <span className="inline-block bg-[#fff1d9] px-2.5 py-1 text-sm font-medium text-warning">
                        Not included
                      </span>
                    ) : (
                      formatMoney(b)
                    )}
                  </span>
                </RowTab>
              );
            })}
          </TabsPrimitive.List>
          <div className="border-b bg-[#f8faff]">
            {LINES.map((line) => (
              <TabsContent
                key={line.name}
                value={line.name}
                className="focus-visible:ring-3 focus-visible:ring-ring"
              >
                <LineDetails line={line} priceB={priceB(line)} />
              </TabsContent>
            ))}
          </div>
          <div className={cn('py-6 text-xl font-semibold tracking-tight sm:text-[30px]', COLUMNS)}>
            <span>Total</span>
            <span className="text-right">
              <Money value={totalA} />
            </span>
            <span className="text-right">
              <Money value={totalB} />
            </span>
          </div>
          <div className="flex gap-3 bg-linear-110 from-[#e7eaff] to-[#eeeaff] px-4 py-4.5 text-[#354474] sm:px-8">
            <Sparkles className="mt-0.5 size-4.5 shrink-0 text-primary" aria-hidden="true" />
            <p aria-live="polite">
              {addMissing
                ? `With the same work in both bids, ${cheaper} costs ${gap} less.`
                : `${cheaper} looks ${gap} cheaper, but the bids do not cover the same work.`}
            </p>
          </div>
        </Tabs>
      </Reveal>
    </section>
  );
}
