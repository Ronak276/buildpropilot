import { ListChecks } from 'lucide-react';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { SampleRows } from '@/components/tools/SampleRows';
import { cn } from '@/lib/utils';
import { ANSWER_CARDS } from '../data';

export function AnswerCards({ still }) {
  return (
    <section className="tp-wash">
      <div className="tp-shell tp-section">
        <SectionHeading
          icon={ListChecks}
          label="At a glance"
          title="Three questions, answered every day."
        />
        <ul className="mt-12 grid gap-5">
          {ANSWER_CARDS.map((card) => (
            <li
              key={card.question}
              className={cn(
                'grid items-center gap-10 p-6 shadow-[0_22px_50px_#0c193726] sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:p-14',
                !still && 'sticky top-32 min-h-[min(58vh,500px)]',
                card.className
              )}
            >
              <div>
                <h3 className="text-xl font-medium tracking-tight">{card.question}</h3>
                <p className="mt-3 text-[clamp(44px,6vw,96px)] leading-none font-[585] tracking-[-0.07em]">
                  {card.answer}
                </p>
                <p className="mt-6 max-w-[40ch] text-lg leading-relaxed">{card.text}</p>
              </div>
              <SampleRows rows={card.rows} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
