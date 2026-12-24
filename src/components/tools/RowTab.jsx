import { motion } from 'motion/react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { cn } from '@/lib/utils';

/** Color that slides to the selected row. Use one `group` name per list. */
export function RowHighlight({ group }) {
  return (
    <motion.span
      layoutId={group}
      className="absolute inset-0 border-l-3 border-primary bg-[#eceeff]"
      transition={{ type: 'spring', stiffness: 380, damping: 36 }}
    />
  );
}

/** A clickable table row. Put it inside <Tabs> and <TabsPrimitive.List>. */
export function RowTab({ value, active, group, className, children }) {
  return (
    <TabsPrimitive.Trigger
      value={value}
      className="relative block w-full border-b text-left transition-colors hover:bg-[#f8f9ff]"
    >
      {active && <RowHighlight group={group} />}
      <span className={cn('relative', className)}>{children}</span>
    </TabsPrimitive.Trigger>
  );
}
