import { ChevronRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { SampleRows } from '@/components/tools/SampleRows';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { cn } from '@/lib/utils';
import { PHASES, PILOT_QUESTIONS } from '../data';

function Conversation({ item }) {
  const phase = PHASES.find((p) => p.id === item.phase);

  return (
    <motion.div
      key={item.question}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="grid gap-6 p-5 sm:p-8"
    >
      <p className="max-w-[85%] justify-self-end bg-primary px-5 py-3.5 text-white">{item.question}</p>
      <div className="flex gap-4">
        <span className="grid size-10 shrink-0 place-items-center bg-[#e8eaff] text-primary max-sm:hidden">
          <Sparkles className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          {item.answer.map((line) => (
            <p key={line} className="mb-2 text-xl leading-snug font-medium tracking-[-0.03em]">
              {line}
            </p>
          ))}
          <SampleRows
            className="mt-5"
            title="From your roadmap"
            rows={[
              ['Phase', phase.name],
              ['Status', phase.status],
              ['Waiting on', phase.waitingOn],
            ]}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function PilotAnswer() {
  const [index, setIndex] = useState(0);

  return (
    <section className="tp-shell tp-section grid items-center gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20">
      <div>
        <SectionHeading
          icon={Sparkles}
          label="Pilot AI"
          title="Ask about your roadmap."
          text="Pick a question. Pilot answers and shows which part of the roadmap the answer comes from."
        />
        <div className="mt-9 border-t">
          {PILOT_QUESTIONS.map((item, i) => (
            <button
              key={item.question}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={cn(
                'flex w-full items-center justify-between gap-4 border-b px-4 py-5 text-left text-lg font-medium tracking-tight transition-colors hover:text-primary',
                i === index && 'bg-[#eceeff] text-primary'
              )}
            >
              {item.question}
              <ChevronRight className="size-5 shrink-0" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      <div className="tp-card bg-linear-140 from-[#f6f9ff] to-[#f1efff]">
        <div className="flex items-center justify-between border-b bg-white px-5 py-4 sm:px-8">
          <span className="font-semibold tracking-tight">Maple Lane kitchen</span>
          <span className="bg-[#e6ebff] px-2.5 py-1 text-sm text-[#4a55a0]">Sample chat</span>
        </div>
        <div aria-live="polite" className="lg:min-h-[470px]">
          <Conversation key={index} item={PILOT_QUESTIONS[index]} />
        </div>
      </div>
    </section>
  );
}
