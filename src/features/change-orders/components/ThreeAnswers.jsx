import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { useState } from 'react';
import { Reveal } from '@/components/tools/Reveal';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { ANSWERS } from '../data';

export function ThreeAnswers() {
  const [active, setActive] = useState('ask');

  return (
    <section className="tp-wash">
      <div className="tp-shell tp-section">
        <div className="mx-auto max-w-[820px] text-center">
          <h2 className="tp-h2">You always have three answers.</h2>
          <p className="tp-lead mx-auto mt-5">
            It can feel like the crew is waiting for a yes. A good contractor would rather wait a day than argue
            about it later. Try each answer.
          </p>
        </div>
        <Reveal className="mx-auto mt-12 max-w-[980px]">
          <Tabs value={active} onValueChange={setActive} className="tp-card gap-0 shadow-[0_30px_80px_#3f3f9a24]">
            <TabsPrimitive.List aria-label="Possible answers" className="grid grid-cols-3 border-b bg-[#f4f6fb] p-1.5">
              {ANSWERS.map((answer) => (
                <TabsPrimitive.Trigger
                  key={answer.id}
                  value={answer.id}
                  className="relative px-2 py-4 text-center font-semibold tracking-tight sm:text-lg"
                >
                  {answer.id === active && (
                    <motion.span
                      layoutId="active-answer"
                      className="absolute inset-0 bg-primary"
                      transition={{ type: 'spring', stiffness: 380, damping: 36 }}
                    />
                  )}
                  <span className={cn('relative transition-colors', answer.id === active && 'text-white')}>
                    {answer.name}
                  </span>
                </TabsPrimitive.Trigger>
              ))}
            </TabsPrimitive.List>
            {ANSWERS.map((answer) => (
              <TabsContent
                key={answer.id}
                value={answer.id}
                className="focus-visible:ring-3 focus-visible:ring-ring"
              >
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 sm:p-12"
                >
                  <h3 className="text-[clamp(30px,3.2vw,50px)] leading-tight font-semibold tracking-[-0.06em]">
                    {answer.title}
                  </h3>
                  <p className="mt-4 max-w-[62ch] text-lg leading-[1.7] text-[#3b4763] sm:min-h-[3lh]">{answer.text}</p>
                  <p className="mt-7 flex items-center gap-3 bg-[#eceeff] px-5 py-4 font-medium text-primary">
                    <ArrowRight className="size-5 shrink-0" aria-hidden="true" /> {answer.next}
                  </p>
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>
      </div>
    </section>
  );
}
