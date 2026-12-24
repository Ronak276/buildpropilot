import { MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { StillKitchen } from '@/components/tools/KitchenBlueprint';
import { Reveal } from '@/components/tools/Reveal';
import { RowHighlight } from '@/components/tools/RowTab';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { cn } from '@/lib/utils';
import { COMMENTS } from '../data';

const ZOOM = 1.5;

/** Moves the zoomed drawing toward a pin without showing past its edge. */
function offset(position) {
  const limit = ((ZOOM - 1) / 2) * 100;
  return `${Math.max(-limit, Math.min(limit, (50 - position) * ZOOM))}%`;
}

export function ReviewerComments() {
  const [active, setActive] = useState(2);
  const current = COMMENTS.find((comment) => comment.id === active);

  return (
    <section className="tp-wash">
      <div className="tp-shell tp-section">
        <SectionHeading
          icon={MessageSquare}
          label="Reviewer comments"
          title="Comments stay on the drawing."
          text="Choose a comment and the drawing moves to that part of the kitchen."
        />
        <Reveal className="tp-card mt-12 grid lg:grid-cols-[1.7fr_1fr]">
          <div className="overflow-hidden">
            <motion.div
              className="relative bg-[linear-gradient(#edf1ff_1px,#0000_1px),linear-gradient(90deg,#edf1ff_1px,#0000_1px)] bg-size-[28px_28px]"
              initial={false}
              animate={{ scale: ZOOM, x: offset(current.x), y: offset(current.y) }}
              transition={{ type: 'spring', stiffness: 90, damping: 20 }}
            >
              <StillKitchen className="w-full text-primary" />
              {COMMENTS.map((comment) => (
                <span
                  key={comment.id}
                  aria-hidden="true"
                  style={{ left: `${comment.x}%`, top: `${comment.y}%` }}
                  className={cn(
                    'absolute grid size-6 -translate-1/2 place-items-center rounded-full border-2 border-white text-xs font-semibold shadow-md transition-colors sm:size-8 sm:text-sm',
                    comment.id === active ? 'bg-primary text-white' : 'bg-[#dfe3ff] text-primary'
                  )}
                >
                  {comment.id}
                </span>
              ))}
            </motion.div>
          </div>
          <ul className="relative grid border-t bg-white lg:border-t-0 lg:border-l">
            {COMMENTS.map((comment) => (
              <li key={comment.id} className="border-b last:border-b-0">
                <button
                  type="button"
                  aria-pressed={comment.id === active}
                  onClick={() => setActive(comment.id)}
                  className="relative block size-full px-6 py-7 text-left transition-colors hover:bg-[#f8f9ff]"
                >
                  {comment.id === active && <RowHighlight group="active-comment" />}
                  <span className="relative flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        'text-xl font-semibold tracking-tight transition-colors',
                        comment.id === active && 'text-primary'
                      )}
                    >
                      {comment.id}. {comment.title}
                    </span>
                    <span
                      className={cn(
                        'px-2.5 py-1 text-sm font-medium',
                        comment.answered ? 'bg-[#def6eb] text-success' : 'bg-[#fff1d9] text-warning'
                      )}
                    >
                      {comment.answered ? 'Answered' : 'Your turn'}
                    </span>
                  </span>
                  <span className="relative mt-2 block text-[17px] text-muted-foreground">{comment.text}</span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
