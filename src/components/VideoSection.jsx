import { Play, Volume2 } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { OVERVIEW_VIDEO } from '@/config/overviewVideo';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/lib/utils';
import { VideoEndScreen } from './OverviewVideo';

/**
 * The overview film below the hero. It grows to full size as the page scrolls and
 * plays without sound, because browsers block sound until the visitor clicks.
 * The click starts the film again from the beginning, with sound.
 *
 * `blocked`: the same film is open in the "Watch overview" window.
 */
export function VideoSection({ reducedMotion, blocked }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const wide = useMediaQuery('(min-width: 768px)');
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [sound, setSound] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);

  // 0 when the section enters the screen, 1 when its end reaches the bottom of the screen.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end end'] });
  const range = wide ? [0.3, 0.9] : [0.35, 1];
  const scale = useTransform(scrollYProgress, range, [wide ? 0.5 : 0.7, 1]);
  const titleOpacity = useTransform(scrollYProgress, [0.6, 0.72], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0.5, 0.75], [0, -60]);

  // Download only when the visitor is about to reach the film, play only while it is seen.
  useEffect(() => {
    const video = videoRef.current;
    const nearby = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), {
      rootMargin: '200px',
    });
    const seen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.5,
    });
    nearby.observe(video);
    seen.observe(video);
    return () => {
      nearby.disconnect();
      seen.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!near) return;
    if (!visible || blocked) video.pause();
    else if (!sound && !reducedMotion) video.play().catch(() => {});
  }, [near, visible, blocked, sound, reducedMotion]);

  const playWithSound = () => {
    const video = videoRef.current;
    setNear(true);
    setSound(true);
    setEnded(false);
    video.muted = false;
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  return (
    <section
      ref={sectionRef}
      id="overview-video"
      aria-label="Overview video"
      className={cn(
        'tool-page min-h-0 overflow-clip border-0 bg-white p-0',
        !reducedMotion && 'md:h-[200svh]'
      )}
    >
      <div
        className={cn(
          'flex flex-col items-center gap-8 px-4 py-14 md:px-6',
          !reducedMotion && 'md:sticky md:top-0 md:h-svh md:justify-end md:py-6'
        )}
      >
        <motion.div
          style={wide && !reducedMotion ? { opacity: titleOpacity, y: titleY } : undefined}
          className={cn('text-center', !reducedMotion && 'md:absolute md:inset-x-6 md:top-[11svh]')}
        >
          <h2 className="m-0 text-[clamp(34px,5vw,84px)] leading-none font-[585] tracking-[-0.06em] text-balance">
            See how it works
          </h2>
          <p className="mx-auto mt-4 max-w-[34ch] text-[clamp(16px,1.4vw,21px)] leading-normal text-[#45516b]">
            From the first address check to the last payment, in under two minutes.
          </p>
        </motion.div>

        <motion.div
          style={reducedMotion ? undefined : { scale }}
          className="relative aspect-video w-full max-w-[calc((100svh-48px)*1.7778)] origin-bottom bg-[#f6f7ff] shadow-[0_0_0_1px_#d9def5,0_24px_70px_#1a2c6326]"
        >
          <video
            ref={videoRef}
            className="absolute inset-0 size-full"
            poster={OVERVIEW_VIDEO.poster}
            preload={near && !reducedMotion ? 'auto' : 'none'}
            aria-label="BuildProPilot overview"
            muted={!sound}
            loop={!sound}
            controls={sound}
            playsInline
            data-watching={(sound && playing) || undefined}
            onPlay={() => {
              setPlaying(true);
              setEnded(false);
            }}
            onPause={() => setPlaying(false)}
            onEnded={() => {
              // The end screen lies under a video that fills the screen.
              if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
              setEnded(true);
            }}
          >
            <source src={OVERVIEW_VIDEO.small} type="video/mp4" media="(max-width: 767px)" />
            <source src={OVERVIEW_VIDEO.large} type="video/mp4" />
          </video>

          {!sound && (
            <button
              type="button"
              onClick={playWithSound}
              aria-label="Play the video with sound"
              className="group absolute inset-0 cursor-pointer focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-inset"
            >
              <span
                className={
                  playing
                    ? 'absolute top-2 right-2 inline-flex size-11 items-center justify-center bg-linear-90 from-[#424afa] to-[#7940ef] text-white shadow-[0_10px_30px_#0c193766] transition-[filter] group-hover:brightness-110 md:top-5 md:right-5 md:size-12'
                    : 'absolute top-2 right-2 inline-flex h-11 items-center gap-2.5 bg-linear-90 from-[#424afa] to-[#7940ef] px-4 text-sm font-semibold text-white shadow-[0_10px_30px_#0c193766] transition-[filter] group-hover:brightness-110 md:top-5 md:right-5 md:h-14 md:px-6 md:text-base'
                }
              >
                {playing ? (
                  <Volume2 aria-hidden="true" className="size-5!" />
                ) : (
                  <>
                    <Play aria-hidden="true" className="size-4! fill-current" />
                    Play video
                  </>
                )}
              </span>
            </button>
          )}
          {ended && sound && <VideoEndScreen onWatchAgain={playWithSound} />}
        </motion.div>
      </div>
    </section>
  );
}
