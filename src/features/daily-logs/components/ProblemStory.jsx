import { Check, TriangleAlert } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Money } from '@/components/tools/Money';
import { Reveal } from '@/components/tools/Reveal';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { Button } from '@/components/ui/button';
import { formatMoney } from '@/lib/format';
import { cn } from '@/lib/utils';
import { REPAIR } from '../data';

function Amount({ label, value }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b py-4 text-lg">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-2xl font-semibold tracking-[-0.04em]">
        <Money value={value} />
      </span>
    </div>
  );
}

export function ProblemStory() {
  const [approved, setApproved] = useState(false);

  return (
    <section className="tp-wash">
      <div className="tp-shell tp-section grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        <div>
          <SectionHeading
            icon={TriangleAlert}
            label="When something goes wrong"
            title="Hear about it the same day."
          />
          <div className="mt-6 grid max-w-[58ch] gap-5 text-lg leading-[1.7] text-[#3b4763]">
            <p>
              On Tuesday the crew found an uneven floor. In many remodels you would learn about it from an
              invoice. Here it was in the log that afternoon, with a photo, the reason it matters and a price.
            </p>
            <p>
              That gives you a real choice. You can ask for a second opinion, check your reserve or say yes.
              Whatever you decide, the answer is saved next to the problem, so nobody has to remember who said
              what.
            </p>
          </div>
        </div>
        <Reveal className="tp-card p-6 shadow-[0_30px_80px_#3f3f9a24] sm:p-10">
          <div className="flex items-center justify-between gap-4">
            <span className="text-2xl font-semibold tracking-[-0.045em]">Floor leveling</span>
            <span
              className={cn(
                'px-3 py-1.5 text-sm font-medium transition-colors duration-300',
                approved ? 'bg-[#ccf2e7] text-[#106955]' : 'bg-[#ffe6b8] text-[#704300]'
              )}
            >
              {approved ? 'Approved' : 'Waiting for you'}
            </span>
          </div>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The floor dips along the sink wall. It has to be flat before the cabinets go in.
          </p>
          <div aria-live="polite" className="mt-5 border-t">
            <Amount label="Repair quote" value={REPAIR.cost} />
            <Amount label="Your reserve" value={approved ? REPAIR.reserve - REPAIR.cost : REPAIR.reserve} />
          </div>
          <div aria-hidden="true" className="mt-6 h-3 bg-[#ffe0a8]">
            <motion.div
              className="h-full bg-primary"
              initial={false}
              animate={{ width: approved ? `${(1 - REPAIR.cost / REPAIR.reserve) * 100}%` : '100%' }}
              transition={{ type: 'spring', stiffness: 120, damping: 22 }}
            />
          </div>
          <Button
            type="button"
            aria-pressed={approved}
            onClick={() => setApproved((value) => !value)}
            className={cn('mt-7 h-14 w-full text-base', approved && 'bg-[#0f7a55] hover:bg-[#0c6648]')}
          >
            {approved ? (
              <>
                <Check aria-hidden="true" /> Repair approved
              </>
            ) : (
              `Approve ${formatMoney(REPAIR.cost)} repair`
            )}
          </Button>
          <p className="mt-4 text-center text-[15px] text-muted-foreground">
            {approved ? 'The crew can start today. Click again to undo.' : 'Try it. This is only a sample.'}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
