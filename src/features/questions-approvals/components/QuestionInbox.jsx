import { Inbox, Lightbulb } from 'lucide-react';
import { motion } from 'motion/react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { useState } from 'react';
import { Reveal } from '@/components/tools/Reveal';
import { RowTab } from '@/components/tools/RowTab';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { QUESTIONS } from '../data';

function Bubble({ from, mine = false, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={cn('max-w-[88%]', mine ? 'justify-self-end' : 'justify-self-start')}
    >
      <p className={cn('mb-1.5 text-sm text-muted-foreground', mine && 'text-right')}>{from}</p>
      <div className={cn('px-5 py-4 text-[17px] leading-[1.6]', mine ? 'bg-primary text-white' : 'border bg-white')}>
        {children}
      </div>
    </motion.div>
  );
}

function Thread({ item, answer, onAnswer }) {
  return (
    <div className="flex h-full flex-col gap-6 p-5 sm:p-9">
      <div className="grid gap-5">
        <Bubble from={item.from}>{item.message}</Bubble>
        {answer && (
          <Bubble from="You" mine>
            {answer}
          </Bubble>
        )}
        {answer && <Bubble from={item.from}>{item.reply}</Bubble>}
      </div>
      <div className="mt-auto">
        <p className="flex gap-3 text-muted-foreground">
          <Lightbulb className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" /> {item.detail}
        </p>
        <div role="group" aria-label="Your answer" className="mt-5 grid gap-3 sm:grid-cols-2">
          {item.options.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={answer === option}
              onClick={() => onAnswer(option)}
              className={cn(
                'border px-5 py-4 text-left font-semibold transition-colors',
                answer === option
                  ? 'border-primary bg-[#eceeff] text-primary'
                  : 'bg-white hover:border-primary hover:text-primary'
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function QuestionInbox() {
  const [active, setActive] = useState(QUESTIONS[0].id);
  const [answers, setAnswers] = useState({});
  const waiting = QUESTIONS.length - Object.keys(answers).length;

  return (
    <section className="tp-shell tp-section">
      <SectionHeading
        icon={Inbox}
        label="Try a sample inbox"
        title="Answer in a minute."
        text="A good question tells you what the choice is, why it matters and when it is due. Open one, pick an answer and see what the contractor gets."
      />
      <Reveal>
        <Tabs
          value={active}
          onValueChange={setActive}
          orientation="vertical"
          className="tp-card mt-12 grid gap-0 lg:grid-cols-[1fr_1.45fr]"
        >
          <div className="lg:border-r">
            <p aria-live="polite" className="border-b bg-[#f4f6fb] px-5 py-4 font-medium sm:px-8">
              {waiting ? `${waiting} waiting for you` : 'Everything is answered'}
            </p>
            <TabsPrimitive.List aria-label="Contractor questions">
              {QUESTIONS.map((item) => (
                <RowTab
                  key={item.id}
                  value={item.id}
                  active={item.id === active}
                  group="active-question"
                  className="flex items-center justify-between gap-4 px-5 py-6 sm:px-8"
                >
                  <span>
                    <span
                      className={cn(
                        'block text-lg leading-snug font-semibold tracking-tight transition-colors',
                        item.id === active && 'text-primary'
                      )}
                    >
                      {item.title}
                    </span>
                    <span className="mt-1 block text-muted-foreground">{item.from}</span>
                  </span>
                  <span
                    className={cn(
                      'shrink-0 px-2.5 py-1 text-sm font-medium',
                      answers[item.id] ? 'bg-[#ccf2e7] text-[#106955]' : 'bg-[#ffe6b8] text-[#704300]'
                    )}
                  >
                    {answers[item.id] ? 'Answered' : item.due}
                  </span>
                </RowTab>
              ))}
            </TabsPrimitive.List>
          </div>
          <div className="grid bg-[#f8f9ff] lg:min-h-[560px]">
            {QUESTIONS.map((item) => (
              <TabsContent
                key={item.id}
                value={item.id}
                className="focus-visible:ring-3 focus-visible:ring-ring"
              >
                <Thread
                  item={item}
                  answer={answers[item.id]}
                  onAnswer={(option) => setAnswers((all) => ({ ...all, [item.id]: option }))}
                />
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </Reveal>
    </section>
  );
}
