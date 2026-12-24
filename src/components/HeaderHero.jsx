import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { FEATURES } from '../data/features';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Icon } from './Icon';
import { PlatformMenu } from './PlatformMenu';

const MAP_IMG = '/assets/map-base-Deh6w6ZF.webp';
const BUDDY_IMG = '/assets/buddy-CW-5mRYf.webp';

export function HeaderHero({
  reducedMotion,
  onToggleMotion,
  onOpenDemo,
  onOpenContact,
  onOpenSignup,
  onOpenTour,
  onOpenFeature,
  onSubmitAddress,
  parcelInputRef,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const compactMenu = useMediaQuery('(max-width: 950px)'); // same width as #menu in main.css
  const [pilotReady, setPilotReady] = useState(false);
  const [signalIndex, setSignalIndex] = useState(10);
  const [address, setAddress] = useState('');

  const sceneRef = useRef(null);
  const shoulderRef = useRef(null);
  const elbowRef = useRef(null);
  const balanceArmRef = useRef(null);
  const fanRef = useRef(null);
  const raysRef = useRef(null);
  const scanEdgeRef = useRef(null);
  const signalRef = useRef(null);
  const statusRef = useRef(null);

  // Preload hero images and run SVG pilot scan animation
  useEffect(() => {
    let cancelled = false;
    let inView = false;
    let rafId = 0;
    let lastTime = performance.now();
    let angle = Math.PI / 2;

    const updatePose = (theta) => {
      const cosT = Math.cos(theta);
      const shoulderAngle = 4 * cosT;
      const elbowAngle = 9 * cosT + 1.6 * Math.sin(theta);

      shoulderRef.current?.setAttribute('transform', `rotate(${shoulderAngle} 1282 395)`);
      elbowRef.current?.setAttribute('transform', `rotate(${elbowAngle} 1243 406)`);
      balanceArmRef.current?.setAttribute(
        'transform',
        `rotate(${-6 * Math.cos(theta - 0.4) + 2 * Math.sin(2 * theta)} 1502 420)`
      );

      const tip = new DOMPoint(1127, 561).matrixTransform(
        new DOMMatrix()
          .translate(1282, 395)
          .rotate(shoulderAngle)
          .translate(-1282, -395)
          .translate(1243, 406)
          .rotate(elbowAngle)
          .translate(-1243, -406)
      );

      const t = (1 - cosT) / 2;
      const x1 = 883 + 301 * t;
      const y1 = 676 + 113 * t;
      const x2 = 1018 + 292 * t;
      const y2 = 578 + 96 * t;
      const origin = `M${tip.x} ${tip.y}`;

      fanRef.current?.setAttribute('d', `${origin}L${x1} ${y1} ${x2} ${y2}Z`);
      scanEdgeRef.current?.setAttribute('d', `M${x1} ${y1}L${x2} ${y2}`);

      let rays = '';
      for (let i = 0; i <= 7; i++) {
        rays += `${origin}L${x1 + ((x2 - x1) * i) / 7} ${y1 + ((y2 - y1) * i) / 7}`;
      }
      raysRef.current?.setAttribute('d', rays);
    };

    const tick = (now) => {
      angle += (Math.min(now - lastTime, 50) * Math.PI) / 3100;
      lastTime = now;
      updatePose(angle);
      rafId = requestAnimationFrame(tick);
    };

    const syncAnim = () => {
      cancelAnimationFrame(rafId);
      if (
        inView &&
        !document.hidden &&
        !document.documentElement.classList.contains('stop')
      ) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    let io;
    let mo;

    Promise.all(
      [MAP_IMG, BUDDY_IMG].map((src) => {
        const img = new Image();
        img.src = src;
        return img.decode();
      })
    )
      .then(() => {
        if (cancelled) return;
        updatePose(angle);
        setPilotReady(true);

        if (sceneRef.current) {
          io = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            syncAnim();
          });
          io.observe(sceneRef.current);
        }

        mo = new MutationObserver(syncAnim);
        mo.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ['class'],
        });
        document.addEventListener('visibilitychange', syncAnim);
      })
      .catch(() => {
        if (!cancelled) setPilotReady(false);
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      io?.disconnect();
      mo?.disconnect();
      document.removeEventListener('visibilitychange', syncAnim);
    };
  }, []);

  // Cycle floating property signal card
  useEffect(() => {
    const id = setInterval(() => {
      if (
        reducedMotion ||
        document.hidden ||
        signalRef.current?.matches(':hover,:focus')
      ) {
        return;
      }
      setSignalIndex((prev) => (prev + 1) % FEATURES.length);
    }, 5200);
    return () => clearInterval(id);
  }, [reducedMotion]);

  useEffect(() => {
    if (!reducedMotion && statusRef.current) {
      statusRef.current.animate([{ opacity: 0 }, {}], 500);
    }
  }, [signalIndex, reducedMotion]);

  const currentSignal = FEATURES[signalIndex];

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = address.trim();
    if (!trimmed) {
      parcelInputRef.current?.focus();
      return;
    }
    onSubmitAddress(trimmed);
  };

  return (
    <header id="top">
      <div
        ref={sceneRef}
        className={`scene${pilotReady ? ' pilotReady' : ''}`}
        role="img"
        aria-label="Pilot scanning a highlighted lot on a neighborhood map"
      >
        <svg viewBox="0 0 1774 887" preserveAspectRatio="none">
          <defs>
            <image id="pilotParts" href={BUDDY_IMG} width="1774" height="887" />
            <clipPath id="upper">
              <path d="M1295 378Q1299 412 1261 433L1241 436L1215 401Q1215 367 1264 358Z" />
            </clipPath>
            <clipPath id="pointer">
              <path d="M1222 385C1188 388 1133 424 1136 457Q1112 477 1108 497Q1103 523 1128 537L1119 555Q1116 567 1129 568Q1137 569 1150 548Q1162 551 1170 546Q1180 558 1198 535Q1208 523 1206 495Q1235 475 1254 433Q1260 395 1222 385Z" />
            </clipPath>
            <clipPath id="balance">
              <path d="M1503 401Q1510 392 1520 397L1565 412Q1589 406 1609 430Q1623 446 1618 473Q1624 494 1609 515Q1601 546 1583 548Q1572 547 1575 530Q1561 548 1550 538Q1546 533 1551 521Q1534 536 1524 522Q1522 516 1534 495Q1526 492 1514 503Q1496 508 1497 494Q1496 486 1533 463L1495 442Q1484 431 1503 401Z" />
            </clipPath>
          </defs>
          <path ref={fanRef} id="fan" fill="#6efaff" opacity=".28" />
          <path ref={raysRef} id="rays" stroke="#dcffff" strokeWidth="1.5" opacity=".85" />
          <path
            ref={scanEdgeRef}
            id="scanEdge"
            stroke="#bfffff"
            strokeWidth="5"
            style={{ filter: 'drop-shadow(0 0 8px cyan)' }}
          />
          <g ref={shoulderRef} id="shoulder">
            <use href="#pilotParts" clipPath="url(#upper)" />
            <g ref={elbowRef} id="elbow">
              <use href="#pilotParts" clipPath="url(#pointer)" />
              <circle className="tip" cx="1127" cy="561" r="8" fill="white" />
            </g>
          </g>
          <g ref={balanceArmRef} id="balanceArm">
            <use href="#pilotParts" clipPath="url(#balance)" />
          </g>
        </svg>
      </div>

      <nav>
        <a className="brand shrink-0" href="#top">
          <img className="pilotLogo" src="/buildpropilot-logo.svg" alt="BuildProPilot" />
        </a>
        <div
          id="links"
          className={menuOpen ? 'open' : undefined}
          onClick={() => setMenuOpen(false)}
        >
          <PlatformMenu compact={compactMenu} />
          <Link to="/homeowners/daily-briefing">Daily briefing</Link>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onOpenContact();
            }}
          >
            Contact
          </a>
          <a
            href="/signup"
            className="sm:hidden font-semibold text-[#424afa]"
            onClick={(e) => {
              e.preventDefault();
              onOpenSignup();
            }}
          >
            Create your account →
          </a>
        </div>
        <div className="flex items-center gap-2.5 max-[950px]:ml-auto">
          <a
            href="/signup"
            className="group hidden sm:inline-flex h-12 items-center gap-2 bg-linear-90 from-[#424afa] to-[#7940ef] px-4 text-[14px] font-semibold whitespace-nowrap text-white shadow-[0_10px_30px_#414bf94d] hover:text-white hover:brightness-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary lg:px-5 lg:text-[15px]"
            onClick={(e) => {
              e.preventDefault();
              onOpenSignup();
            }}
          >
            Create your account
            <Icon name="ArrowRight" className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <button className="navcta demo max-[950px]:ml-0! whitespace-nowrap" onClick={onOpenDemo}>
            Book a demo <Icon name="ArrowUpRight" />
          </button>
        </div>
        <button
          id="menu"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <Icon name="Menu" />
        </button>
      </nav>

      <div className="copy">
        <small>
          <Icon name="Sparkles" /> AI for homeowners &amp; real estate agents
        </small>
        <h1>
          See what&rsquo;s
          <br />
          <em>possible.</em>
        </h1>
        <p>Check zoning, buildable space and renovation costs for any address.</p>
        <form className="lookup" onSubmit={handleSubmit}>
          <Icon name="ScanLine" />
          <input
            ref={parcelInputRef}
            id="parcel"
            type="text"
            aria-label="Property address"
            placeholder="Property address"
            autoComplete="off"
            maxLength={250}
            required
            pattern=".*\S.*"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          <button className="primary" id="analyze">
            Check feasibility <Icon name="ArrowRight" />
          </button>
        </form>
        <div className="actions">
          <button
            type="button"
            className="tour group h-[46px]! sm:h-[50px]! gap-0! border! border-solid! border-[#dfe1fb]! bg-white! p-0! text-[13px]! sm:text-[14px]! font-semibold whitespace-nowrap shadow-[0_6px_20px_#36318c0d] transition-colors hover:border-primary! hover:text-primary! focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
            onClick={onOpenTour}
          >
            <span className="grid h-full w-11 sm:w-12 place-items-center bg-linear-135 from-[#424afa] to-[#7940ef] text-white">
              <Icon name="Play" className="size-4! fill-current transition-transform duration-300 group-hover:scale-115" />
            </span>
            <span className="px-4 sm:px-5">Watch overview</span>
          </button>
        </div>
      </div>

      <button
        ref={signalRef}
        className="signal"
        aria-label="Explore this property insight"
        onClick={() => onOpenFeature(signalIndex, true)}
      >
        <span className="icon">
          <Icon name={currentSignal[0]} />
        </span>
        <span ref={statusRef} id="status">
          {currentSignal[1]}
          <span>{currentSignal[2]}</span>
        </span>
        <b></b>
      </button>

      <a className="down" href="#platform">
        <Icon name="ArrowDown" /> Scroll to explore
      </a>

      <button
        id="pause"
        aria-label={reducedMotion ? 'Play motion' : 'Pause motion'}
        onClick={onToggleMotion}
      >
        {reducedMotion ? '▶' : 'Ⅱ'}
      </button>
    </header>
  );
}
