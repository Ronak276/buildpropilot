import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { CompareBudgetDocsSection } from '../components/CompareBudgetDocsSection';
import { ComparisonSection } from '../components/ComparisonSection';
import { ContactSection } from '../components/ContactSection';
import { FaqSection, Footer } from '../components/FaqAndFooter';
import { HeaderHero } from '../components/HeaderHero';
import { PlatformSection } from '../components/PlatformSection';
import { PricingSection } from '../components/PricingSection';
import { VideoSection } from '../components/VideoSection';
import { WorkflowSection } from '../components/WorkflowSection';

const FeasibilityReport = lazy(() =>
  import('../components/FeasibilityReport').then((m) => ({ default: m.FeasibilityReport }))
);
const OverviewVideo = lazy(() =>
  import('../components/OverviewVideo').then((m) => ({ default: m.OverviewVideo }))
);
const ViewerDialog = lazy(() =>
  import('../components/ViewerDialog').then((m) => ({ default: m.ViewerDialog }))
);

const DEFAULT_TITLE = 'BuildProPilot — AI for homeowners and real estate agents';

function getReport({ hash, search }) {
  const params = new URLSearchParams(search);
  return {
    address: hash === '#feasibility' ? params.get('address') : null,
    option: params.get('option') === '1' ? 1 : 0,
  };
}

function reportUrl(address, option) {
  const params = new URLSearchParams({ address, option: String(option) });
  return `/?${params.toString()}#feasibility`;
}

export function HomePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const reportState = getReport(location);

  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [activeFeature, setActiveFeature] = useState(16);
  const [modalState, setModalState] = useState(null);
  const [videoOpen, setVideoOpen] = useState(false);

  const parcelInputRef = useRef(null);
  const scrollToFeatureRef = useRef(null);
  const focusAddressRef = useRef(false);

  // Sync html.stop class for global motion pause
  useEffect(() => {
    document.documentElement.classList.toggle('stop', reducedMotion);
    return () => document.documentElement.classList.remove('stop');
  }, [reducedMotion]);

  // IntersectionObserver for section reveal animations
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          if (!reducedMotion) {
            target.animate(
              [{ opacity: 0, translate: '0 32px' }, {}],
              { duration: 750, easing: 'ease-out' }
            );
          }
          io.unobserve(target);
        }
      });
    });

    document
      .querySelectorAll('h2,.film,.steps,details')
      .forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    document.title = reportState.address
      ? 'Property feasibility report | BuildProPilot'
      : DEFAULT_TITLE;
  }, [reportState.address]);

  // After "New search", focus the address box once the report has closed
  useEffect(() => {
    if (reportState.address || !focusAddressRef.current) return;
    focusAddressRef.current = false;
    parcelInputRef.current?.focus({ preventScroll: true });
    parcelInputRef.current?.select();
  }, [reportState.address]);

  // Arriving from another page at a section link such as /#pricing:
  // scroll there, then drop the hash.
  useEffect(() => {
    const { hash } = location;
    if (!hash || hash === '#feasibility') return;
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    navigate('/', { replace: true, state: { keepScroll: true } });
  }, [location, navigate]);

  // Arriving from the Platform menu: show that example, then forget it,
  // so that Back and refresh do not scroll there again.
  useEffect(() => {
    const feature = location.state?.feature;
    if (feature === undefined) return;
    scrollToFeatureRef.current?.(feature, true);
    navigate('/', { replace: true, state: { keepScroll: true } });
  }, [location, navigate]);

  // Section links scroll without adding a hash to the URL
  useEffect(() => {
    const onAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#feasibility') return;

      e.preventDefault();
      if (hash === '#top') {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
      } else {
        document.querySelector(hash)?.scrollIntoView({
          behavior: reducedMotion ? 'instant' : 'smooth',
        });
      }
    };

    document.addEventListener('click', onAnchorClick);
    return () => document.removeEventListener('click', onAnchorClick);
  }, [reducedMotion]);

  const registerScrollToFeature = useCallback((fn) => {
    scrollToFeatureRef.current = fn;
  }, []);

  const handleJumpToFeature = useCallback((idx, scroll = false) => {
    scrollToFeatureRef.current?.(idx, scroll);
  }, []);

  const handleFinishProcessing = useCallback((address) => {
    setModalState(null);
    navigate(reportUrl(address, 0));
  }, [navigate]);

  const handleSelectReportOption = useCallback((option) => {
    navigate(reportUrl(reportState.address || '', option), {
      replace: true,
      state: { keepScroll: true },
    });
  }, [navigate, reportState.address]);

  const handleNewSearch = useCallback(() => {
    focusAddressRef.current = true;
    navigate('/', { replace: true });
  }, [navigate]);

  const openContactPage = useCallback(() => navigate('/contact'), [navigate]);
  const openSignupPage = useCallback(() => navigate('/signup'), [navigate]);

  return (
    <>
      <HeaderHero
        reducedMotion={reducedMotion}
        onToggleMotion={() => setReducedMotion((m) => !m)}
        onOpenDemo={() => setModalState({ type: 'demo' })}
        onOpenContact={openContactPage}
        onOpenSignup={openSignupPage}
        onOpenTour={() => setVideoOpen(true)}
        onOpenFeature={handleJumpToFeature}
        onSubmitAddress={(address) =>
          setModalState({ type: 'signup', address })
        }
        parcelInputRef={parcelInputRef}
      />

      <VideoSection reducedMotion={reducedMotion} blocked={videoOpen} />

      <main>
        <PlatformSection
          activeFeature={activeFeature}
          reducedMotion={reducedMotion}
          onSelectFeature={setActiveFeature}
          registerScrollToFeature={registerScrollToFeature}
        />
        <WorkflowSection reducedMotion={reducedMotion} />
        <ComparisonSection />
        <CompareBudgetDocsSection />
        <PricingSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer
        onOpenDemo={() => setModalState({ type: 'demo' })}
      />

      <Suspense fallback={null}>
        {modalState && (
          <ViewerDialog
            modalState={modalState}
            reducedMotion={reducedMotion}
            onClose={() => setModalState(null)}
            onEditAddress={() => {
              setModalState(null);
              parcelInputRef.current?.focus();
            }}
            onStartProcessing={(address) =>
              setModalState({ type: 'processing', address })
            }
            onFinishProcessing={handleFinishProcessing}
          />
        )}

        {videoOpen && (
          <OverviewVideo open={videoOpen} onClose={() => setVideoOpen(false)} />
        )}

        {reportState.address && (
          <FeasibilityReport
            address={reportState.address}
            option={reportState.option}
            onSelectOption={handleSelectReportOption}
            onNewSearch={handleNewSearch}
          />
        )}
      </Suspense>
    </>
  );
}
