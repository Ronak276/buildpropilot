import { ArrowRight, RotateCcw, X } from 'lucide-react';
import { Dialog } from 'radix-ui';
import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { OVERVIEW_VIDEO } from '@/config/overviewVideo';

/** Covers the film when it has ended or could not be loaded. */
export function VideoEndScreen({ failed = false, onWatchAgain }) {
  return (
    <div className="absolute inset-0 grid place-content-center justify-items-center gap-3 bg-linear-140 from-[#1b2a6b] to-[#0c1937] p-4 text-center text-white sm:gap-5">
      <p className="text-[clamp(22px,3.4vw,44px)] leading-[1.05] font-[585] tracking-[-0.05em] text-balance">
        {failed ? 'The video could not be loaded' : 'Ready to check your own property?'}
      </p>
      {failed && <p>Check your connection and open it again.</p>}
      <Button
        asChild
        className="h-13 bg-linear-90 from-[#424afa] to-[#7940ef] px-6! text-base hover:brightness-110 max-sm:h-11 max-sm:text-sm"
      >
        <Link to="/signup">
          Create your account <ArrowRight aria-hidden="true" />
        </Link>
      </Button>
      {!failed && (
        <button
          type="button"
          onClick={onWatchAgain}
          className="inline-flex h-11 items-center gap-2 px-4 text-[15px] font-medium transition-colors hover:text-[#b9bfff] focus-visible:ring-2 focus-visible:ring-white"
        >
          <RotateCcw aria-hidden="true" className="size-4!" /> Watch again
        </button>
      )}
    </div>
  );
}

/** Mounted only while the dialog is open, so nothing downloads before that. */
function Player() {
  const videoRef = useRef(null);
  const [ended, setEnded] = useState(false);
  const [failed, setFailed] = useState(false);

  const playAgain = () => {
    const video = videoRef.current;
    setEnded(false);
    video.currentTime = 0;
    video.play().catch(() => {}); // Blocked by the browser: its play button stays visible.
  };

  return (
    <div className="relative aspect-video bg-[#0c1937]">
      {!failed && (
        <video
          ref={videoRef}
          className="absolute inset-0 size-full"
          poster={OVERVIEW_VIDEO.poster}
          aria-label="BuildProPilot overview"
          controls
          autoPlay
          playsInline
          onPlay={() => setEnded(false)}
          onEnded={() => {
            // The end screen lies under a video that fills the screen.
            if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
            setEnded(true);
          }}
        >
          <source src={OVERVIEW_VIDEO.small} type="video/mp4" media="(max-width: 767px)" />
          <source
            src={OVERVIEW_VIDEO.large}
            type="video/mp4"
            onError={() => setFailed(true)}
          />
        </video>
      )}

      {(ended || failed) && <VideoEndScreen failed={failed} onWatchAgain={playAgain} />}
    </div>
  );
}

/** The overview film. It ends with a way to sign up. */
export function OverviewVideo({ open, onClose }) {
  const openerRef = useRef(null);

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay data-lenis-prevent className="fixed inset-0 z-50 bg-[#081737]/80" />
        <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center p-3 sm:p-5">
          <Dialog.Content
            data-lenis-prevent
            aria-describedby={undefined}
            // Focus the dialog itself, not its first button.
            onOpenAutoFocus={(e) => {
              e.preventDefault();
              openerRef.current = document.activeElement;
              e.currentTarget.focus();
            }}
            onCloseAutoFocus={() => openerRef.current?.focus({ preventScroll: true })}
            // The width also keeps the whole player inside low windows.
            className="tool-page pointer-events-auto max-h-[calc(100svh-24px)] min-h-0 w-full max-w-[min(1240px,calc((100svh-96px)*1.7778))] overflow-y-auto bg-white shadow-[0_30px_90px_#08173780] outline-none"
          >
            <div className="flex h-14 items-center justify-between pl-5">
              <Dialog.Title className="text-[17px] font-semibold tracking-[-0.02em]">
                See how BuildProPilot works
              </Dialog.Title>
              <Dialog.Close
                aria-label="Close video"
                className="grid size-14 place-items-center transition-colors hover:bg-[#eceeff] hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
              >
                <X aria-hidden="true" className="size-5!" />
              </Dialog.Close>
            </div>
            <Player />
          </Dialog.Content>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
