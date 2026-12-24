import { useEffect, useRef, useState } from 'react';
import { saveContact, saveSignup } from '../data/adminStorage';
import { FEATURES, TOUR_INDICES } from '../data/features';

const PROCESSING_STEPS = [
  'Locating the parcel',
  'Checking setbacks',
  'Comparing layouts',
  'Estimating costs',
];

export function ViewerDialog({
  modalState,
  reducedMotion,
  onClose,
  onEditAddress,
  onStartProcessing,
  onFinishProcessing,
  onExplorePlatform,
}) {
  const dialogRef = useRef(null);
  const skipBtnRef = useRef(null);
  const [tourStep, setTourStep] = useState(0);
  const [tourPlaying, setTourPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  // Open/close native <dialog>
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    if (modalState) {
      if (!dlg.open) dlg.showModal();
      dlg.scrollTop = 0;
      if (modalState.type === 'tour') {
        setTourStep(0);
        setTourPlaying(!reducedMotion);
      }
    } else if (dlg.open) {
      dlg.close();
    }
  }, [modalState, reducedMotion]);

  // Tour auto-advance
  useEffect(() => {
    if (modalState?.type !== 'tour' || !tourPlaying) return;
    const id = setTimeout(() => {
      if (tourStep === 4) {
        setTourPlaying(false);
        setTourStep(0);
      } else {
        setTourStep((s) => s + 1);
      }
    }, 5500);
    return () => clearTimeout(id);
  }, [modalState, tourStep, tourPlaying]);

  // Processing progress animation
  useEffect(() => {
    if (modalState?.type !== 'processing') return;
    setProgress(0);
    skipBtnRef.current?.focus({ preventScroll: true });

    const start = performance.now();
    const divisor = reducedMotion ? 16 : 56;
    let timerId = 0;
    let cancelled = false;

    const tick = () => {
      if (cancelled) return;
      const pct = Math.min(100, Math.floor((performance.now() - start) / divisor));
      setProgress(pct);
      if (pct === 100) {
        onFinishProcessing(modalState.address);
      } else {
        timerId = setTimeout(tick, 56);
      }
    };

    tick();
    return () => {
      cancelled = true;
      clearTimeout(timerId);
    };
  }, [modalState, reducedMotion, onFinishProcessing]);

  const handleDemoSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const topic = String(formData.get('topic') || '');
    const email = String(formData.get('email') || '');
    const person = String(formData.get('person') || '');
    saveContact({ name: person, email, topic });
    window.location.href =
      'mailto:hello@buildpropilot.com?subject=BuildProPilot%20demo&body=' +
      encodeURIComponent(
        `I would like to schedule a demo covering ${topic}. Please contact me at ${email}.\n${person}`
      );
  };

  const renderContent = () => {
    if (!modalState) return null;

    if (modalState.type === 'demo') {
      return (
        <>
          <img
            className="pilotLogo"
            src="/buildpropilot-logo.svg"
            alt="BuildProPilot"
          />
          <h3>Book a demo</h3>
          <form onSubmit={handleDemoSubmit}>
            <label>
              Your name
              <input name="person" required maxLength={80} />
            </label>
            <label>
              Email
              <input type="email" name="email" required />
            </label>
            <label>
              What would you like to explore?
              <select name="topic">
                {FEATURES.map((f) => (
                  <option key={f[1]}>{f[1]}</option>
                ))}
              </select>
            </label>
            <button className="primary">Create email draft ↗</button>
            <p>Send the draft from your email app to request a time.</p>
          </form>
        </>
      );
    }

    if (modalState.type === 'tour') {
      const feature = FEATURES[TOUR_INDICES[tourStep]];
      const imgSrc =
        tourStep % 2
          ? '/assets/home-DSk4Nbnm.webp'
          : '/assets/plan-Djl_KUBy.webp';
      return (
        <>
          <small>Overview &nbsp; {tourStep + 1} / 5</small>
          <div className="film">
            <img src={imgSrc} alt="" />
          </div>
          <h3>{feature[1]}</h3>
          <p>{feature[3]}</p>
          <div className="actions">
            <button
              id="prev"
              disabled={tourStep === 0}
              onClick={() => setTourStep((s) => s - 1)}
            >
              ← Back
            </button>
            <button id="play" onClick={() => setTourPlaying((p) => !p)}>
              {tourPlaying ? 'Pause' : 'Play'}
            </button>
            <button
              className="primary"
              id="forward"
              onClick={() => {
                if (tourStep === 4) {
                  onExplorePlatform();
                } else {
                  setTourStep((s) => s + 1);
                }
              }}
            >
              {tourStep === 4 ? 'Explore' : 'Next →'}
            </button>
          </div>
        </>
      );
    }

    if (modalState.type === 'signup') {
      return (
        <form
          id="signup"
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            saveSignup({
              name: String(formData.get('name') || ''),
              email: String(formData.get('email') || ''),
              address: modalState.address,
            });
            onStartProcessing(modalState.address);
          }}
        >
          <img
            className="pilotLogo"
            src="/buildpropilot-logo.svg"
            alt="BuildProPilot"
          />
          <h3 id="signupTitle">Sign up to check feasibility</h3>
          <div className="address">
            <strong>{modalState.address}</strong>
            <button
              type="button"
              id="edit"
              onClick={() => onEditAddress()}
            >
              Edit
            </button>
          </div>
          <label>
            Full name
            <input
              name="name"
              autoComplete="name"
              required
              pattern=".*\S.*"
              autoFocus
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
            />
          </label>
          <button className="primary">Sign up →</button>
          <p>Preview only. No account is created or personal details sent.</p>
        </form>
      );
    }

    if (modalState.type === 'processing') {
      const stepText = PROCESSING_STEPS[Math.min(3, Math.floor(progress / 25))];
      return (
        <div className="processing">
          <div className="buddyStage" aria-hidden="true">
            <div className="buddyArt">
              <div className="radar"></div>
              <div className="spark"></div>
              <div className="laser"></div>
            </div>
          </div>
          <div className="processText">
            <small>BuildProPilot AI &nbsp; / &nbsp; Demo</small>
            <h3>Pilot is analyzing your property</h3>
            <div className="place">{modalState.address}</div>
            <div className="readout">
              <span aria-live="polite">{stepText}</span>
              <strong>{progress}%</strong>
            </div>
            <div className="meter">
              <div style={{ width: `${progress}%` }}></div>
            </div>
            <button
              ref={skipBtnRef}
              id="skip"
              onClick={() => onFinishProcessing(modalState.address)}
            >
              Skip to sample report →
            </button>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <dialog
      ref={dialogRef}
      id="viewer"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <button className="close" aria-label="Close" onClick={onClose}>
        ×
      </button>
      <div id="content">{renderContent()}</div>
    </dialog>
  );
}
