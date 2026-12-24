import { CircleHelp } from 'lucide-react';
import { motion } from 'motion/react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { useState } from 'react';
import { Reveal } from '@/components/tools/Reveal';
import { RowTab } from '@/components/tools/RowTab';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { QUESTIONS } from '../data';

function Answer({ name, text, order }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: order * 0.1 }}
      className="bg-white/10 p-6"
    >
      <dt className="text-[15px] text-[#cdd4f2]">{name}</dt>
      <dd className="mt-1 text-2xl font-semibold tracking-[-0.04em]">{text}</dd>
    </motion.div>
  );
}

export function BidQuestions() {
  const [active, setActive] = useState(QUESTIONS[0].question);

  return (
    <section className="tp-shell tp-section">
      <SectionHeading
        icon={CircleHelp}
        label="Before you sign"
        title="Ask both. Compare the answers."
        text="Choose a question to see what each sample contractor says."
      />
      <Reveal>
        <Tabs
          value={active}
          onValueChange={setActive}
          orientation="vertical"
          className="tp-card mt-12 grid gap-0 lg:grid-cols-[1.15fr_1fr]"
        >
          <TabsPrimitive.List aria-label="Questions for contractors" className="grid">
            {QUESTIONS.map((item) => (
              <RowTab
                key={item.question}
                value={item.question}
                active={item.question === active}
                group="active-bid-question"
                className="block px-5 py-7 sm:px-9"
              >
                <span
                  className={cn(
                    'block text-xl font-semibold tracking-[-0.035em] transition-colors',
                    item.question === active && 'text-primary'
                  )}
                >
                  {item.question}
                </span>
                <span className="mt-1.5 block text-[17px] text-muted-foreground">{item.why}</span>
              </RowTab>
            ))}
          </TabsPrimitive.List>
          <div className="grid bg-linear-145 from-[#1b2a6b] to-[#0c1937] text-white">
            {QUESTIONS.map((item) => (
              <TabsContent
                key={item.question}
                value={item.question}
                className="p-5 focus-visible:ring-3 focus-visible:ring-ring sm:p-9"
              >
                <dl className="grid h-full content-center gap-4">
                  <Answer name="Quote A" text={item.a} order={0} />
                  <Answer name="Quote B" text={item.b} order={1} />
                </dl>
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </Reveal>
    </section>
  );
}
