import { FileSearch } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Reveal } from '@/components/tools/Reveal';
import { RowHighlight } from '@/components/tools/RowTab';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { cn } from '@/lib/utils';
import { DOCUMENT_PARTS } from '../data';

export function ChangeDocument() {
  const [active, setActive] = useState(DOCUMENT_PARTS[0]);

  return (
    <section className="tp-shell tp-section">
      <SectionHeading
        icon={FileSearch}
        label="Inside a change order"
        title="Five lines to read closely."
        text="A change order does not have to be long. It has to answer five questions. Click a line on the document to see what to look for."
      />
      <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <Reveal className="border bg-white shadow-[0_30px_80px_#3f3f9a24]">
          <div className="flex items-end justify-between gap-4 border-b-2 border-foreground px-5 pt-8 pb-5 sm:px-9">
            <div>
              <p className="text-[15px] text-muted-foreground">Maple Lane kitchen</p>
              <p className="text-[28px] leading-tight font-semibold tracking-[-0.05em]">Change order 1</p>
            </div>
            <span className="bg-[#e6ebff] px-2.5 py-1 text-sm text-[#4a55a0]">Sample</span>
          </div>
          {DOCUMENT_PARTS.map((part) => (
            <button
              key={part.id}
              type="button"
              aria-pressed={part === active}
              onClick={() => setActive(part)}
              className="relative block w-full border-b text-left transition-colors last:border-b-0 hover:bg-[#f8f9ff]"
            >
              {part === active && <RowHighlight group="active-document-part" />}
              <span className="relative grid gap-x-6 px-5 py-5 sm:grid-cols-[110px_1fr] sm:px-9 sm:py-6">
                <span className="text-muted-foreground">{part.label}</span>
                <span
                  className={cn(
                    'text-lg font-medium tracking-tight transition-colors',
                    part === active && 'text-primary'
                  )}
                >
                  {part.value}
                </span>
              </span>
            </button>
          ))}
        </Reveal>
        <div aria-live="polite" className="lg:min-h-[320px]">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-medium text-primary">{active.label}</p>
            <h3 className="mt-3 text-[clamp(32px,3.4vw,54px)] leading-[1.05] font-semibold tracking-[-0.06em]">
              {active.title}
            </h3>
            <p className="mt-5 max-w-[48ch] text-lg leading-[1.7] text-[#3b4763]">{active.text}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
