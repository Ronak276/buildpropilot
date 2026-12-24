import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react';
import { useEffect, useState } from 'react';
import { KitchenBlueprint, StillKitchen } from '@/components/tools/KitchenBlueprint';
import { cn } from '@/lib/utils';
import { PERMIT_ISSUED_CARD, STATUS_CARDS, STORY_STEPS } from '../data';
import { DrawingSheet } from './DrawingSheet';
import { HeroCopy } from './HeroCopy';

/** Scroll position (0 to 1) where the permit changes from "under review" to "issued". */
const PERMIT_ISSUED_AT = 0.47;

/** Index of the current step, or -1 while the hero text is showing. */
function getStep(progress) {
  return STORY_STEPS.findLastIndex((step) => progress >= step.at);
}

function StepCopy({ step }) {
  return (
    <>
      <div className="tp-label">{step.name}</div>
      <h2 className="tp-h1 mt-4 max-w-[12ch]">{step.title}</h2>
      <p className="tp-lead mt-5 max-w-[38ch]">{step.text}</p>
    </>
  );
}

function Panel({ active, children }) {
  return (
    <motion.div
      className="col-start-1 row-start-1 self-end lg:self-center"
      initial={false}
      animate={{ opacity: active ? 1 : 0, y: active ? 0 : 16 }}
      transition={{ duration: 0.35 }}
      inert={!active}
    >
      {children}
    </motion.div>
  );
}

/** Line along the bottom that reaches each step as the visitor scrolls. */
function StoryTimeline({ progress, step }) {
  const lineProgress = useTransform(
    progress,
    [0, ...STORY_STEPS.map((s) => s.at), 0.95],
    [0, 0.125, 0.375, 0.625, 0.875, 1]
  );

  return (
    <div className="tp-shell">
      <div aria-hidden="true" className="relative mb-3 grid h-4 grid-cols-4 items-center justify-items-center">
        <span className="absolute inset-x-0 h-[3px] bg-primary/20" />
        <motion.span
          className="absolute inset-x-0 h-[3px] origin-left bg-primary"
          style={{ scaleX: lineProgress }}
        />
        {STORY_STEPS.map((s, index) => (
          <span
            key={s.name}
            className={cn(
              'relative size-4 border-3 border-primary transition-colors duration-300',
              index <= step ? 'bg-primary' : 'bg-white'
            )}
          />
        ))}
      </div>
      <ol className="grid grid-cols-4 text-center text-[15px]">
        {STORY_STEPS.map((s, index) => (
          <li
            key={s.name}
            aria-current={index === step ? 'step' : undefined}
            className={cn(
              'font-medium transition-colors duration-300',
              index === step ? 'text-primary' : 'text-muted-foreground'
            )}
          >
            {s.name}
          </li>
        ))}
      </ol>
    </div>
  );
}

function ScrollStory({ sectionRef }) {
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const [step, setStep] = useState(() => getStep(scrollYProgress.get()));
  const [permitIssued, setPermitIssued] = useState(false);

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setStep(getStep(value));
    setPermitIssued(value > PERMIT_ISSUED_AT);
  });

  const draw = useMotionValue(0);
  useEffect(() => {
    const controls = animate(draw, 1, { duration: 2.6, delay: 0.2, ease: 'easeInOut' });
    return () => controls.stop();
  }, [draw]);

  const build = useTransform(scrollYProgress, [0.56, 0.78], [0, 1]);
  const finish = useTransform(scrollYProgress, [0.8, 0.88], [0, 1]);
  const lineColor = useTransform(scrollYProgress, [0.56, 0.78], ['#424afa', '#232a5c']);

  const status =
    STORY_STEPS[step]?.name === 'Permits' && permitIssued
      ? PERMIT_ISSUED_CARD
      : STATUS_CARDS[step + 1];

  return (
    <div className="tp-wash sticky top-20 grid h-[calc(100svh-80px)] grid-rows-[1fr_auto] overflow-hidden pb-6">
      <div className="tp-shell grid min-h-0 items-center gap-10 py-6 max-lg:grid-rows-[auto_1fr] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div className="grid">
          <Panel active={step === -1}>
            <HeroCopy />
          </Panel>
          {STORY_STEPS.map((s, index) => (
            <Panel key={s.name} active={index === step}>
              <StepCopy step={s} />
            </Panel>
          ))}
        </div>
        <DrawingSheet status={status}>
          <motion.div style={{ color: lineColor }}>
            <KitchenBlueprint
              draw={draw}
              build={build}
              finish={finish}
              className="mx-auto max-h-[calc(100svh-390px)] w-full max-lg:max-h-[calc(100svh-720px)]"
            />
          </motion.div>
        </DrawingSheet>
      </div>
      <StoryTimeline progress={scrollYProgress} step={step} />
    </div>
  );
}

/** Same story as a plain list, for phones, short windows and reduced motion. */
function StillStory() {
  return (
    <>
      <div className="tp-wash overflow-hidden pt-12 pb-20">
        <div className="tp-shell grid items-center gap-12 lg:grid-cols-[5fr_7fr]">
          <div>
            <HeroCopy />
          </div>
          <DrawingSheet status={STATUS_CARDS[0]}>
            <StillKitchen className="w-full text-primary" />
          </DrawingSheet>
        </div>
      </div>
      <div className="overflow-x-clip">
        <ol className="tp-shell grid gap-20 pt-20 pb-10">
          {STORY_STEPS.map((s, index) => (
            <li key={s.name} className="grid items-center gap-10 lg:grid-cols-[5fr_7fr]">
              <div>
                <StepCopy step={s} />
              </div>
              <DrawingSheet status={STATUS_CARDS[index + 1]}>
                <StillKitchen
                  build={s.drawing.build}
                  finish={s.drawing.finish}
                  className={cn('w-full', s.drawing.build ? 'text-[#232a5c]' : 'text-primary')}
                />
              </DrawingSheet>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

/** Hero and scroll story in one: a drawing that turns into the finished kitchen. */
export function BuildStory({ ref, still }) {
  return (
    <section
      ref={ref}
      aria-label="How a remodel moves along the roadmap"
      className={still ? undefined : 'relative h-[560vh]'}
    >
      {still ? <StillStory /> : <ScrollStory sectionRef={ref} />}
    </section>
  );
}
