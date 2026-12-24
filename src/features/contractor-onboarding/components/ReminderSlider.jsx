import { BellRing } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Reveal } from '@/components/tools/Reveal';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { cn } from '@/lib/utils';
import { REMINDERS } from '../data';

const MAX_DAYS = 45;

const TONES = {
  good: 'bg-[#def6eb] text-[#0b5c40]',
  soon: 'bg-[#ffe9c4] text-[#5e3900]',
  late: 'bg-[#ffe0dc] text-[#8f1d12]',
};

export function ReminderSlider() {
  const [days, setDays] = useState(12);
  const reminder = REMINDERS.find((item) => days >= item.from);

  return (
    <section className="tp-wash">
      <div className="tp-shell tp-section grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <div>
          <SectionHeading
            icon={BellRing}
            label="Insurance reminders"
            title="Hear about it before it ends."
            text="Insurance is easy to check on the first day and easy to forget on the fortieth. A renovation often runs longer than the policy."
          />
          <p className="mt-5 max-w-[56ch] text-lg leading-[1.65] text-[#45516b]">
            The reminder comes while there is still time to act. Move the slider to see what you would hear as the
            last day gets closer.
          </p>
        </div>
        <Reveal className="tp-card p-6 shadow-[0_30px_80px_#3f3f9a24] sm:p-10">
          <div className="flex items-end justify-between gap-4">
            <label htmlFor="days-left" className="text-lg font-medium">
              Insurance days left
            </label>
            <output
              htmlFor="days-left"
              className="text-[clamp(56px,6vw,92px)] leading-none font-[585] tracking-[-0.07em] tabular-nums"
            >
              {days}
            </output>
          </div>
          <input
            id="days-left"
            type="range"
            min="0"
            max={MAX_DAYS}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="mt-7 h-8 w-full cursor-pointer accent-primary"
          />
          <div aria-hidden="true" className="flex justify-between text-sm text-muted-foreground">
            <span>Last day</span>
            <span>{MAX_DAYS} days</span>
          </div>
          <div
            aria-live="polite"
            className={cn('mt-7 min-h-[176px] p-6 transition-colors duration-300 sm:min-h-[150px] sm:p-7', TONES[reminder.tone])}
          >
            <motion.div
              key={reminder.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-2xl font-semibold tracking-[-0.045em]">{reminder.title}</p>
              <p className="mt-2 text-[17px] leading-relaxed">{reminder.text}</p>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
