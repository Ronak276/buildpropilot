import { ArrowRight, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Popover } from 'radix-ui';
import { useCallback, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { PLATFORM_MENU } from '@/config/platformMenu';
import { cn } from '@/lib/utils';
import { Icon } from './Icon';

const EASE = [0.22, 1, 0.36, 1];

const TRIGGER =
  'flex items-center gap-1.5 text-[15px] font-medium tracking-[-0.025em] whitespace-nowrap transition-colors hover:transform-none hover:text-primary hover:filter-none';

function Chevron({ open }) {
  return (
    <ChevronDown
      aria-hidden="true"
      className={cn('size-4! transition-transform duration-300', open && 'rotate-180')}
    />
  );
}

/** True for the page the visitor is on. Links to home page examples are never "current". */
function useIsCurrent() {
  const { pathname } = useLocation();
  return (link) => !link.state && link.to === pathname;
}

function GroupLinks({ group, onNavigate }) {
  const isCurrent = useIsCurrent();

  return (
    <ul className="grid grid-cols-3 gap-x-1 p-3">
      {group.links.map((link) => {
        const current = isCurrent(link);
        return (
          <li key={link.name}>
            <Link
              to={link.to}
              state={link.state}
              aria-current={current ? 'page' : undefined}
              onClick={onNavigate}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 text-[15px] font-medium tracking-tight transition-colors duration-200 hover:bg-[#f1f2ff] hover:text-primary focus-visible:ring-2 focus-visible:ring-ring',
                current && 'bg-[#f1f2ff] text-primary'
              )}
            >
              <Icon name={link.icon} className="size-4.5 shrink-0 text-primary" />
              {link.name}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Wide panel under the menu bar. */
function DesktopMenu() {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  // Must stay the same function between renders, or the panel keeps repositioning.
  const findNav = useCallback((node) => {
    navRef.current = node?.closest('nav') ?? null;
  }, []);
  // After a link is used, focus must not jump back to the button:
  // that would stop the page from scrolling to the example.
  const linkUsed = useRef(false);
  const close = () => {
    linkUsed.current = true;
    setOpen(false);
  };

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      {/* The panel is centered under the whole menu bar, not under the button. */}
      <Popover.Anchor virtualRef={navRef} />
      <Popover.Trigger
        ref={findNav}
        className={cn(TRIGGER, open && 'text-primary')}
      >
        Platform <Chevron open={open} />
      </Popover.Trigger>
      <AnimatePresence>
        {open && (
          <Popover.Portal forceMount>
            <Popover.Content
              forceMount
              asChild
              align="center"
              collisionPadding={12}
              aria-label="Platform"
              onCloseAutoFocus={(e) => {
                if (linkUsed.current) e.preventDefault();
                linkUsed.current = false;
              }}
            >
              <motion.div
                data-lenis-prevent
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
                transition={{ duration: 0.32, ease: EASE }}
                className="tool-page z-50 max-h-(--radix-popover-content-available-height) min-h-0 w-[min(900px,94vw)] overflow-y-auto border border-border shadow-[0_20px_50px_#1a2c6324] outline-none"
              >
                {PLATFORM_MENU.map((group) => (
                  <section
                    key={group.id}
                    aria-labelledby={`platform-${group.id}`}
                    className="grid grid-cols-[220px_1fr] border-b border-border"
                  >
                    <div
                      className={cn(
                        'flex flex-col justify-center px-6 py-4 text-white',
                        group.id === 'homeowners'
                          ? 'bg-linear-145 from-[#4a51fb] to-[#7940ef]'
                          : 'bg-linear-145 from-[#1b2a6b] to-[#0c1937]'
                      )}
                    >
                      <h2 id={`platform-${group.id}`} className="font-semibold tracking-[-0.03em]">
                        {group.title}
                      </h2>
                      <p className="mt-1 text-sm leading-snug">{group.text}</p>
                    </div>
                    <GroupLinks group={group} onNavigate={close} />
                  </section>
                ))}
                <div className="flex items-center justify-between gap-6 bg-[#f6f7ff] px-6 py-3 text-sm font-medium">
                  <Link
                    to="/#platform"
                    onClick={close}
                    className="transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    See the platform overview
                  </Link>
                  <Link
                    to="/signup"
                    onClick={close}
                    className="group flex items-center gap-2 text-primary focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Create your account
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4! transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </motion.div>
            </Popover.Content>
          </Popover.Portal>
        )}
      </AnimatePresence>
    </Popover.Root>
  );
}

/** Opens inside the phone menu. One group at a time, so the list stays short. */
function CompactMenu() {
  const [open, setOpen] = useState(false);
  const [groupId, setGroupId] = useState(PLATFORM_MENU[0].id);
  const isCurrent = useIsCurrent();
  const group = PLATFORM_MENU.find((item) => item.id === groupId);

  return (
    <div className="tool-page min-h-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="platform-compact"
        // The phone menu closes on any click, so keep this one to ourselves.
        onClick={(e) => {
          e.stopPropagation();
          setOpen((value) => !value);
        }}
        className={cn(TRIGGER, 'w-full justify-between py-3 focus-visible:ring-2 focus-visible:ring-ring', open && 'text-primary')}
      >
        Platform <Chevron open={open} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="platform-compact"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden"
          >
            <div role="group" aria-label="Show tools for" className="grid grid-cols-2 bg-[#eceeff] p-1">
              {PLATFORM_MENU.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === groupId}
                  onClick={(e) => {
                    e.stopPropagation();
                    setGroupId(item.id);
                  }}
                  className={cn(
                    'min-h-11 px-1 text-sm font-semibold tracking-tight transition-colors focus-visible:ring-2 focus-visible:ring-ring',
                    item.id === groupId && 'bg-primary text-white'
                  )}
                >
                  {item.id === 'homeowners' ? 'Homeowners' : 'Real estate agents'}
                </button>
              ))}
            </div>
            <ul className="grid grid-cols-2 gap-x-3 py-2">
              {group.links.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    state={link.state}
                    aria-current={isCurrent(link) ? 'page' : undefined}
                    className={cn(
                      'flex min-h-11 items-center border-b text-[15px] leading-tight font-medium tracking-tight focus-visible:ring-2 focus-visible:ring-ring',
                      isCurrent(link) && 'text-primary'
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** "Platform" in the main menu. Pass `compact` while the phone menu is in use. */
export function PlatformMenu({ compact }) {
  return <MotionConfig reducedMotion="user">{compact ? <CompactMenu /> : <DesktopMenu />}</MotionConfig>;
}
