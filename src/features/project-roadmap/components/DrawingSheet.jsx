import { AnimatePresence, motion } from 'motion/react';
import { Icon } from '@/components/Icon';
import { cn } from '@/lib/utils';

/** White drafting sheet around the kitchen, with a small status card on its corner. */
export function DrawingSheet({ status, className, children }) {
  return (
    <div className={cn('relative', className)}>
      <div
        aria-hidden="true"
        className="absolute -inset-[12%] bg-[radial-gradient(closest-side_at_72%_30%,#ffb88c66,#0000),radial-gradient(closest-side_at_35%_65%,#808aff88,#0000)]"
      />
      <div className="relative border border-white bg-white shadow-[0_20px_50px_#242b532b]">
        <div className="flex items-center justify-between border-b px-4 py-3 text-sm sm:px-6">
          <span className="font-semibold tracking-tight">Maple Lane kitchen</span>
          <span className="bg-[#e6ebff] px-2.5 py-1 text-[#4a55a0]">Sample</span>
        </div>
        <div className="bg-[linear-gradient(#edf1ff_1px,#0000_1px),linear-gradient(90deg,#edf1ff_1px,#0000_1px)] bg-size-[28px_28px] px-3 pt-4 pb-16 sm:px-6">
          {children}
        </div>
      </div>
      <div className="absolute -bottom-6 left-4 sm:left-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={status.title}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="flex items-center gap-3.5 bg-white p-3.5 pr-6 shadow-[0_15px_50px_#12215b40]"
          >
            <span className="grid size-11 place-items-center bg-[#e8eaff] text-primary">
              <Icon name={status.icon} className="size-5.5" />
            </span>
            <span>
              <span className="block text-[15px] font-semibold tracking-tight">{status.title}</span>
              <span className="block text-[13px] text-muted-foreground">{status.text}</span>
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
