import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { saveContact, saveSignup } from '../data/adminStorage';
import { FEATURES } from '../data/features';
import { trackEvent } from '../lib/analytics';
import { sendFormNotification } from '../lib/formsApi';
import { submitFeasibilityLead } from '../lib/supabase';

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
}) {
  const dialogRef = useRef(null);
  const skipBtnRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadError, setLeadError] = useState(null);
  const [demoSubmitting, setDemoSubmitting] = useState(false);
  const [demoSent, setDemoSent] = useState(false);

  // Open/close native <dialog>
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    if (modalState) {
      if (!dlg.open) dlg.showModal();
      dlg.scrollTop = 0;
      setDemoSent(false);
      setLeadError(null);
    } else if (dlg.open) {
      dlg.close();
    }
  }, [modalState]);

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

  const handleDemoSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const topic = String(formData.get('topic') || '');
    const email = String(formData.get('email') || '');
    const person = String(formData.get('person') || '');
    setDemoSubmitting(true);
    try {
      await sendFormNotification({
        name: person,
        email,
        message: `Demo request: ${topic}`,
      }).catch((err) => console.warn('Demo notification failed:', err));
      saveContact({ name: person, email, topic: `Demo: ${topic}` });
      trackEvent('generate_lead', { form: 'demo' });
      setDemoSent(true);
    } finally {
      setDemoSubmitting(false);
    }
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
            width={325}
            height={66}
          />
          <h3>Book a demo</h3>
          {demoSent ? (
            <div className="adminNotice" role="status">
              Demo request received! We’ll reply within 1 working day.
            </div>
          ) : (
            <form onSubmit={handleDemoSubmit}>
              <label>
                Your name
                <input name="person" autoComplete="name" required maxLength={80} />
              </label>
              <label>
                Email
                <input type="email" name="email" autoComplete="email" required />
              </label>
              <label>
                What would you like to explore?
                <select name="topic">
                  {FEATURES.map((f) => (
                    <option key={f[1]}>{f[1]}</option>
                  ))}
                </select>
              </label>
              <button className="primary" disabled={demoSubmitting}>
                {demoSubmitting ? 'Sending...' : 'Request a demo →'}
              </button>
              <p>We reply within 1 working day.</p>
            </form>
          )}
        </>
      );
    }

    if (modalState.type === 'signup') {
      return (
        <form
          id="signup"
          onSubmit={async (e) => {
            e.preventDefault();
            setLeadError(null);
            const formData = new FormData(e.target);
            const fullName = String(formData.get('name') || '');
            const email = String(formData.get('email') || '');
            setLeadSubmitting(true);
            try {
              await submitFeasibilityLead({
                fullName,
                email,
                address: modalState.address,
              });
              await sendFormNotification({
                name: fullName,
                email,
                message: `Feasibility report request for: ${modalState.address}`,
              }).catch((err) => console.warn('Feasibility notification failed:', err));
              saveSignup({
                name: fullName,
                email,
                address: modalState.address,
              });
              trackEvent('generate_lead', { form: 'feasibility' });
              onStartProcessing(modalState.address);
            } catch (err) {
              setLeadError(err?.message || 'Could not send. Please try again.');
            } finally {
              setLeadSubmitting(false);
            }
          }}
        >
          <img
            className="pilotLogo"
            src="/buildpropilot-logo.svg"
            alt="BuildProPilot"
            width={325}
            height={66}
          />
          <h3 id="signupTitle">Get your feasibility report</h3>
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
          {leadError && (
            <div className="adminError" role="alert">
              {leadError}
            </div>
          )}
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
          <button className="primary" disabled={leadSubmitting}>
            {leadSubmitting ? 'Sending...' : 'Get my report →'}
          </button>
          <p>
            We’ll open your sample report now and follow up within 1 working day.{' '}
            <Link to="/privacy" onClick={onClose}>Privacy Policy</Link>
          </p>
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
