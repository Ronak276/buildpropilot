import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1];

/** Fades in after the item before it. `order` starts at 0. */
function Enter({ order, className, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: order * 0.09, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Title (two lines), intro and buttons for the top of a tool page.
 * `layout`: "left", "center", or "split" (title on the left, the rest on the right).
 */
export function HeroText({ icon: LabelIcon, label, title, text, layout = 'left' }) {
  const center = layout === 'center';

  return (
    <div
      className={cn(
        center && 'flex flex-col items-center text-center',
        layout === 'split' && 'grid items-end gap-x-16 lg:grid-cols-[1.25fr_1fr]'
      )}
    >
      <div>
        <Enter order={0} className={cn('tp-label', center && 'justify-center')}>
          <LabelIcon className="size-4" aria-hidden="true" /> {label}
        </Enter>
        <Enter order={1}>
          <h1 className="tp-h1 mt-5">
            {title[0]} <span className="tp-gradient-text block">{title[1]}</span>
          </h1>
        </Enter>
      </div>
      <div className={cn(center && 'flex flex-col items-center')}>
        <Enter order={2}>
          <p className="tp-lead mt-4 max-w-[44ch]">{text}</p>
        </Enter>
        <Enter order={3} className="mt-7 flex flex-wrap gap-3">
          <Button asChild className="h-14 px-7 text-[15px] shadow-[0_8px_30px_#414bf933]">
            <Link to="/signup">Start planning</Link>
          </Button>
          <Button asChild variant="outline" className="h-14 px-7 text-[15px]">
            <Link to="/contact">Book a demo</Link>
          </Button>
        </Enter>
      </div>
    </div>
  );
}
