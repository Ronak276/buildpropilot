import { PiggyBank } from 'lucide-react';
import { motion } from 'motion/react';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { formatMoney } from '@/lib/format';
import { EXTRA_REPAIR, RESERVE } from '../data';

const LEFT = RESERVE.amount - EXTRA_REPAIR.amount;

function Amount({ value, label }) {
  return (
    <>
      <div className="text-[clamp(28px,4.4vw,68px)] leading-none font-[585] tracking-[-0.06em]">
        {formatMoney(value)}
      </div>
      <div className="mt-2.5 text-[15px] sm:text-[17px]">{label}</div>
    </>
  );
}

export function ReserveExample() {
  return (
    <section className="tp-wash overflow-x-clip">
      <div className="tp-shell tp-section">
        <SectionHeading
          icon={PiggyBank}
          label="The reserve"
          title="A reserve covers surprises."
          text="The crew finds an uneven floor. The repair comes out of the $3,000 reserve, so the planned payments stay the same."
        />
        {/* The repair breaks away from the reserve when the bar comes into view. */}
        <motion.div
          className="mt-14 flex"
          initial="whole"
          whileInView="split"
          viewport={{ once: true, amount: 0.8 }}
        >
          <div
            className="bg-primary px-5 py-8 text-white sm:px-9 sm:py-12"
            style={{ width: `${(LEFT / RESERVE.amount) * 100}%` }}
          >
            <Amount value={LEFT} label="Left in reserve" />
          </div>
          <motion.div
            className="flex-1 px-4 py-8 sm:px-7 sm:py-12"
            variants={{
              whole: { marginLeft: 0, y: 0, backgroundColor: '#424afa', color: '#ffffff' },
              split: { marginLeft: 12, y: 18, backgroundColor: '#ffe3b0', color: '#5e3900' },
            }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <Amount value={EXTRA_REPAIR.amount} label={EXTRA_REPAIR.name} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
