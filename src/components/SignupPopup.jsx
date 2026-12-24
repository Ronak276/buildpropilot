import { ArrowRight, Check, X } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Dialog } from 'radix-ui';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Button } from '@/components/ui/button';
import { getSignups } from '@/data/adminStorage';

/** Seconds a visitor spends on the site before the popup opens. */
const SHOW_AFTER = 12;
/** Quiet seconds needed after typing or closing a menu, so the popup never cuts in. */
const QUIET = 5;
/** Days before someone who has seen the popup sees it again. */
const REST_DAYS = 3;
const SEEN_KEY = 'buildpropilot_signup_popup_seen';
/** No popup here: these visitors are already filling in a form. */
const FORM_PAGES = ['/signup', '/contact', '/admin'];

const POINTS = [
  'Check what you can build at any address',
  'Follow bids, permits and payments',
  'Plan a remodel before you spend',
];

const EASE = [0.22, 1, 0.36, 1];

function shouldRest() {
  try {
    const seen = Number(localStorage.getItem(SEEN_KEY));
    return getSignups().length > 0 || Date.now() - seen < REST_DAYS * 24 * 60 * 60 * 1000;
  } catch {
    return true; // Storage is blocked, so we could not remember a "no".
  }
}

function markSeen() {
  try {
    localStorage.setItem(SEEN_KEY, String(Date.now()));
  } catch {
    // Nothing to do: shouldRest() already returns true in this case.
  }
}

/** True while the visitor is typing, watching the film, or has another window or menu open. */
function isBusy() {
  return Boolean(
    document.activeElement?.matches('input, textarea, select') ||
      document.querySelector('dialog[open], [role="dialog"], video[data-watching], #links.open, #tool-menu.grid')
  );
}

function useSignupTimer(pathname, onTime) {
  const seconds = useRef(0);

  useEffect(() => {
    if (FORM_PAGES.includes(pathname) || shouldRest()) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      seconds.current += 1;
      if (isBusy()) seconds.current = Math.min(seconds.current, SHOW_AFTER - QUIET);
      if (seconds.current < SHOW_AFTER) return;
      clearInterval(id);
      if (shouldRest()) return; // Seen in another tab meanwhile.
      markSeen();
      onTime();
    }, 1000);
    return () => clearInterval(id);
  }, [pathname, onTime]);
}

/** Invites visitors to sign up once they have looked around for a few seconds. */
export function SignupPopup() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const openPopup = useCallback(() => setOpen(true), []);
  useSignupTimer(pathname, openPopup);

  return (
    <MotionConfig reducedMotion="user">
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <AnimatePresence>
          {open && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay forceMount asChild>
                <motion.div
                  data-lenis-prevent
                  className="fixed inset-0 z-50 bg-[#081737]/70"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                />
              </Dialog.Overlay>
              <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center p-4">
                <Dialog.Content
                  forceMount
                  asChild
                  // Focus the popup itself, not the "Not now" button.
                  onOpenAutoFocus={(e) => {
                    e.preventDefault();
                    e.currentTarget.focus();
                  }}
                >
                  <motion.div
                    data-lenis-prevent
                    initial={{ opacity: 0, y: 36, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 16, transition: { duration: 0.18 } }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="tool-page pointer-events-auto relative grid max-h-[calc(100svh-32px)] min-h-0 w-full max-w-[860px] overflow-y-auto shadow-[0_30px_90px_#08173780] outline-none md:grid-cols-[1fr_1.15fr]"
                  >
                    {/* One of the three homes in the photo. */}
                    <div
                      aria-hidden="true"
                      className="h-36 max-md:[@media(max-height:700px)]:h-18 bg-[url(/assets/homes-C7l_ILeR.webp)] bg-size-[300%_auto] bg-position-[50%_62%] md:h-auto md:bg-size-[auto_100%] md:bg-position-[50%_50%]"
                    />
                    <div className="p-6 max-md:[@media(max-height:700px)]:py-5 sm:p-10">
                      <Dialog.Title className="text-[clamp(30px,4vw,42px)] leading-[1.05] font-[585] tracking-[-0.06em] text-balance md:pr-8">
                        Plan your home project with confidence.
                      </Dialog.Title>
                      <Dialog.Description className="mt-4 text-[17px] leading-relaxed text-[#45516b]">
                        Create an account and keep costs, permits and work updates in one place.
                      </Dialog.Description>
                      <ul className="mt-5 grid gap-2.5">
                        {POINTS.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span className="mt-0.5 grid size-5 shrink-0 place-items-center bg-primary text-white">
                              <Check aria-hidden="true" className="size-3.5!" />
                            </span>
                            {point}
                          </li>
                        ))}
                      </ul>
                      <Button
                        asChild
                        className="mt-7 h-14 w-full bg-linear-90 from-[#424afa] to-[#7940ef] text-base shadow-[0_8px_30px_#414bf940] hover:brightness-110"
                      >
                        <Link to="/signup" onClick={() => setOpen(false)}>
                          Create your account <ArrowRight aria-hidden="true" />
                        </Link>
                      </Button>
                      <Dialog.Close className="mt-2 h-11 w-full text-[15px] font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring">
                        Not now
                      </Dialog.Close>
                    </div>
                    <Dialog.Close
                      aria-label="Close"
                      className="absolute top-3 right-3 grid size-11 place-items-center bg-white transition-colors hover:bg-[#eceeff] hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <X aria-hidden="true" className="size-5!" />
                    </Dialog.Close>
                  </motion.div>
                </Dialog.Content>
              </div>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </MotionConfig>
  );
}
