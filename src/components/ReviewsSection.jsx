import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';
import { Link } from 'react-router';
import { REVIEWS } from '@/data/reviews';
import { cn } from '@/lib/utils';

const SECONDS_PER_REVIEW = 7;
const CARDS_SHOWN = 3;
const SWIPE_DISTANCE = 90;
const SWIPE_SPEED = 500;

/** Where a card sits in the deck. 0 is the front card. */
const deckPosition = (depth) => ({
  x: 0,
  y: depth * 22,
  scale: 1 - depth * 0.05,
  rotate: 0,
  opacity: 1,
});

const CARD_MOTION = {
  // direction: 1 throws the front card to the right, -1 to the left
  exit: (direction) => ({
    x: `${direction * 70}%`,
    rotate: direction * 9,
    opacity: 0,
    transition: { duration: 0.38, ease: [0.4, 0, 0.7, 0.4] },
  }),
};

const CONTROL =
  'grid size-11 place-items-center border border-border bg-white transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary';

function ReviewCard({ review, depth, direction, onSwipe }) {
  const isFront = depth === 0;
  return (
    <motion.li
      custom={direction}
      variants={CARD_MOTION}
      initial={{ ...deckPosition(CARDS_SHOWN), opacity: 0 }}
      animate={deckPosition(depth)}
      exit="exit"
      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      style={{ zIndex: CARDS_SHOWN - depth }}
      drag={isFront ? 'x' : false}
      dragSnapToOrigin
      dragElastic={0.7}
      dragConstraints={{ left: 0, right: 0 }}
      whileDrag={{ rotate: 2, cursor: 'grabbing' }}
      onDragEnd={(_, { offset, velocity }) => {
        if (Math.abs(offset.x) > SWIPE_DISTANCE || Math.abs(velocity.x) > SWIPE_SPEED) {
          onSwipe(offset.x > 0 ? 1 : -1);
        }
      }}
      aria-hidden={!isFront}
      inert={!isFront}
      className={cn(
        'relative col-start-1 row-start-1 flex origin-bottom flex-col overflow-hidden p-7 text-white select-none sm:p-10 lg:p-12',
        isFront && 'cursor-grab shadow-[0_30px_70px_#424afa3d]'
      )}
    >
      {/* Every card has the gradient; cards further back are covered by a lighter tint. */}
      <span aria-hidden="true" className="absolute inset-0 -z-20 bg-linear-120 from-[#424afa] to-[#7940ef]" />
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[#dfe3ff]"
        initial={false}
        animate={{ opacity: [0, 0.72, 0.9][depth] ?? 1 }}
      />

      <motion.div
        className="flex flex-1 flex-col"
        initial={false}
        animate={{ opacity: isFront ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center justify-between gap-4">
          <Quote className="size-10 fill-white/25 stroke-none sm:size-12" aria-hidden="true" />
          {review.rating && (
            <span role="img" aria-label={`${review.rating} out of 5 stars`} className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  aria-hidden="true"
                  className={cn('size-5', star <= review.rating ? 'fill-white' : 'opacity-50')}
                />
              ))}
            </span>
          )}
        </div>

        <blockquote className="mx-0 my-8 text-[clamp(24px,2.5vw,38px)] leading-[1.25] font-medium tracking-[-0.035em] text-balance">
          {review.quote}
        </blockquote>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-6 gap-y-5 border-t border-white/30 pt-6">
          <p className="text-[15px] leading-normal">
            <span className="block text-[17px] font-semibold">{review.name}</span>
            {review.role}
          </p>
          <Link
            to={review.tool.to}
            draggable={false}
            className="group flex h-11 items-center gap-2 bg-white px-4 text-[15px] font-semibold text-[#0c1937] transition-colors hover:bg-[#0c1937] hover:text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {review.tool.label}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </motion.div>
    </motion.li>
  );
}

/** Customer reviews on the home page. The reviews are in src/data/reviews.js */
export function ReviewsSection() {
  const [{ active, direction }, setCurrent] = useState({ active: 0, direction: 1 });
  // Cards change by themselves until the visitor picks one
  const [playing, setPlaying] = useState(true);
  const [holding, setHolding] = useState(false);
  const stageRef = useRef(null);
  const inView = useInView(stageRef, { amount: 0.35 });
  const reducedMotion = useReducedMotion();
  const progress = useMotionValue(0);

  const autoPlay = playing && !reducedMotion;

  const show = (index, nextDirection = 1) => {
    progress.set(0);
    setCurrent({ active: (index + REVIEWS.length) % REVIEWS.length, direction: nextDirection });
  };

  const choose = (index, nextDirection) => {
    setPlaying(false);
    show(index, nextDirection);
  };

  useAnimationFrame((_, delta) => {
    if (!autoPlay || holding || !inView) return;
    // A tab that was in the background reports one very long frame
    const next = progress.get() + Math.min(delta, 100) / 1000 / SECONDS_PER_REVIEW;
    if (next >= 1) show(active + 1);
    else progress.set(next);
  });

  const deck = Array.from({ length: Math.min(CARDS_SHOWN, REVIEWS.length) }, (_, depth) => ({
    review: REVIEWS[(active + depth) % REVIEWS.length],
    depth,
  }));

  return (
    <section id="reviews" className="extra">
      <small>05 / Reviews</small>
      <h2>Less guessing. Better decisions.</h2>
      <p>How homeowners and agents use BuildProPilot.</p>

      {/* Bleeds into the page margin so a swiped card is cut at the screen edge, not before it */}
      <div className="tool-page -mx-[5vw] mt-12 min-h-0 overflow-x-clip overflow-y-visible bg-transparent px-[5vw]">
        <MotionConfig reducedMotion="user">
          <div
            ref={stageRef}
            className="grid gap-x-[5vw] gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]"
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHolding(true)}
            onPointerLeave={() => setHolding(false)}
            onFocus={(e) => e.target.matches(':focus-visible') && setHolding(true)}
            onBlur={() => setHolding(false)}
          >
            <ul
              aria-live={autoPlay ? 'off' : 'polite'}
              className="isolate grid min-h-[400px] pb-11 sm:min-h-[440px] lg:order-last lg:min-h-[500px]"
            >
              <AnimatePresence initial={false} custom={direction}>
                {deck.map(({ review, depth }) => (
                  <ReviewCard
                    key={review.id}
                    review={review}
                    depth={depth}
                    direction={direction}
                    onSwipe={(side) => choose(active + 1, side)}
                  />
                ))}
              </AnimatePresence>
            </ul>

            <div className="flex flex-col justify-between gap-8 lg:pb-11">
              <ul className="border-t">
                {REVIEWS.map((review, index) => {
                  const isActive = index === active;
                  const TopicIcon = review.icon;
                  return (
                    <li key={review.id} className="relative border-b">
                      <button
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => !isActive && choose(index)}
                        className={cn(
                          'group flex w-full items-center gap-4 px-4 py-4 text-left transition-colors focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-primary sm:py-5',
                          isActive ? 'bg-[#eceeff]' : 'hover:bg-[#f6f7ff]'
                        )}
                      >
                        <span
                          className={cn(
                            'grid size-11 shrink-0 place-items-center transition-colors',
                            isActive
                              ? 'bg-linear-120 from-[#424afa] to-[#7940ef] text-white'
                              : 'bg-[#eceeff] text-primary'
                          )}
                        >
                          <TopicIcon className="size-5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span
                            className={cn(
                              'block text-[17px] leading-snug font-semibold tracking-[-0.025em] transition-colors',
                              isActive ? 'text-primary' : 'group-hover:text-primary'
                            )}
                          >
                            {review.topic}
                          </span>
                          <span className="mt-0.5 block text-sm text-muted-foreground">{review.role}</span>
                        </span>
                      </button>
                      {isActive && autoPlay && (
                        <motion.span
                          aria-hidden="true"
                          style={{ scaleX: progress }}
                          className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-primary"
                        />
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center gap-2">
                <button type="button" className={CONTROL} aria-label="Previous review" onClick={() => choose(active - 1, -1)}>
                  <ArrowLeft className="size-5" aria-hidden="true" />
                </button>
                <button type="button" className={CONTROL} aria-label="Next review" onClick={() => choose(active + 1)}>
                  <ArrowRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </MotionConfig>
      </div>
    </section>
  );
}
