import { useCallback, useEffect, useRef, useState } from 'react';
import { AdminPage } from './components/AdminPage';
import { AgentPageShell } from './components/AgentPageShell';
import { AddressZoningPage } from './components/agents/AddressZoningPage';
import { BuildOptionsPage } from './components/agents/BuildOptionsPage';
import { CostReturnPage } from './components/agents/CostReturnPage';
import { PropertyFeasibilityPage } from './components/agents/PropertyFeasibilityPage';
import { PropertyShortlistPage } from './components/agents/PropertyShortlistPage';
import { CompareBudgetDocsSection } from './components/CompareBudgetDocsSection';
import { ComparisonSection } from './components/ComparisonSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection, Footer } from './components/FaqAndFooter';
import { FeasibilityReport } from './components/FeasibilityReport';
import { HeaderHero } from './components/HeaderHero';
import { PlatformSection } from './components/PlatformSection';
import { PricingSection } from './components/PricingSection';
import { ViewerDialog } from './components/ViewerDialog';
import { WorkflowSection } from './components/WorkflowSection';
import { getAgentCategoryBySlug } from './data/agentPages';

const DEFAULT_TITLE = 'BuildProPilot — AI for homeowners and real estate agents';

function getReportFromHistory() {
  const params = new URLSearchParams(window.location.search);
  const queryAddr = params.get('address');
  if (queryAddr && window.location.hash === '#feasibility') {
    return {
      address: queryAddr,
      option: params.get('option') === '1' ? 1 : 0,
    };
  }
  const addr = window.history.state?.address;
  if (window.location.hash === '#feasibility' && typeof addr === 'string') {
    return {
      address: addr,
      option: window.history.state?.option === 1 ? 1 : 0,
    };
  }
  return { address: null, option: 0 };
}

function getRouteFromPath(path) {
  if (path === '/admin') return { type: 'admin' };
  if (path === '/contact') return { type: 'contact' };
  if (path === '/signup') return { type: 'signup' };
  if (path.startsWith('/agents/')) {
    const slug = path.slice('/agents/'.length).replace(/\/+$/, '');
    const cat = getAgentCategoryBySlug(slug);
    if (cat) return { type: 'agent', slug: cat.slug };
  }
  return { type: 'home' };
}

export function App() {
  const [routeState, setRouteState] = useState(() =>
    getRouteFromPath(window.location.pathname)
  );
  const route = routeState.type;
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [activeFeature, setActiveFeature] = useState(16);
  const [modalState, setModalState] = useState(null);
  const [reportState, setReportState] = useState(getReportFromHistory);

  const parcelInputRef = useRef(null);
  const scrollToFeatureRef = useRef(null);

  // Sync html.stop class for global motion pause
  useEffect(() => {
    document.documentElement.classList.toggle('stop', reducedMotion);
  }, [reducedMotion]);

  // IntersectionObserver for section reveal animations
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            if (!reducedMotion) {
              target.animate(
                [{ opacity: 0, translate: '0 28px' }, {}],
                { duration: 700, easing: 'cubic-bezier(.22,1,.36,1)' }
              );
            }
            io.unobserve(target);
          }
        });
      },
      { threshold: 0.08 }
    );

    document
      .querySelectorAll(
        'h2,.film,.steps,details,.agentHeroCopy,.agentSectionHead,.agentCheckCard,.agentWorkflowCard,.zoningMapCard,.zoningDataCard,.agentCtaBanner,.buildHeroCentered,.buildSpotlight,.buildOptionCard,.buildSplitLeft,.buildSplitRight,.feasibilityHeroCard,.feasibilityPillarCard,.costWaterfallHero,.shortlistCard,.shortlistDrawer'
      )
      .forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, [reducedMotion, routeState]);

  // Sync feasibility report with browser history (popstate) and document title
  useEffect(() => {
    document.title = reportState.address
      ? 'Property feasibility report | BuildProPilot'
      : DEFAULT_TITLE;
  }, [reportState.address]);

  useEffect(() => {
    const onPopState = () => {
      setRouteState(getRouteFromPath(window.location.pathname));
      setReportState(getReportFromHistory());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Keep URL clean (no #hash) on load and when clicking section/top anchor links
  useEffect(() => {
    if (['/admin', '/contact', '/signup'].includes(window.location.pathname)) {
      return;
    }
    if (window.location.hash && window.location.hash !== '#feasibility') {
      const target =
        window.location.hash === '#top'
          ? null
          : document.querySelector(window.location.hash);
      window.history.replaceState(null, '', window.location.pathname);
      if (target) {
        target.scrollIntoView({ behavior: 'instant' });
      }
    }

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
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname);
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
    const params = new URLSearchParams({ address, option: '0' });
    window.history.pushState(
      { address, option: 0 },
      '',
      `${window.location.pathname}?${params.toString()}#feasibility`
    );
    setReportState({ address, option: 0 });
  }, []);

  const handleSelectReportOption = useCallback((option) => {
    const address = reportState.address || window.history.state?.address || '';
    const params = new URLSearchParams({ address, option: String(option) });
    window.history.replaceState(
      { ...window.history.state, address, option },
      '',
      `${window.location.pathname}?${params.toString()}#feasibility`
    );
    setReportState((prev) => ({ ...prev, option }));
  }, [reportState.address]);

  const handleNewSearch = useCallback(() => {
    window.history.replaceState(null, '', window.location.pathname);
    setReportState({ address: null, option: 0 });
    window.scrollTo({ top: 0, behavior: 'instant' });
    setTimeout(() => {
      parcelInputRef.current?.focus({ preventScroll: true });
      parcelInputRef.current?.select();
    }, 0);
  }, []);

  const openContactPage = useCallback(() => {
    window.history.pushState(null, '', '/contact');
    setRouteState({ type: 'contact' });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const openSignupPage = useCallback(() => {
    window.history.pushState(null, '', '/signup');
    setRouteState({ type: 'signup' });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const openAgentPage = useCallback((slug) => {
    const cat = getAgentCategoryBySlug(slug);
    if (!cat) return;
    window.history.pushState(null, '', `/agents/${cat.slug}`);
    setRouteState({ type: 'agent', slug: cat.slug });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const goHome = useCallback(() => {
    window.history.pushState(null, '', '/');
    setRouteState({ type: 'home' });
    document.title = DEFAULT_TITLE;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  if (route === 'admin' || route === 'contact' || route === 'signup') {
    return (
      <AdminPage
        contactOnly={route === 'contact'}
        signupOnly={route === 'signup'}
        onBack={goHome}
      />
    );
  }

  const renderAgentContent = () => {
    const sharedProps = {
      onOpenSignup: openSignupPage,
      onOpenDemo: () => setModalState({ type: 'demo' }),
      onSubmitAddress: (address) => setModalState({ type: 'signup', address }),
    };

    switch (routeState.slug) {
      case 'address-and-zoning':
        return <AddressZoningPage {...sharedProps} />;
      case 'build-options':
        return <BuildOptionsPage {...sharedProps} />;
      case 'property-feasibility':
        return <PropertyFeasibilityPage {...sharedProps} />;
      case 'cost-and-return-analysis':
        return <CostReturnPage {...sharedProps} />;
      case 'property-shortlist':
        return <PropertyShortlistPage {...sharedProps} />;
      default: {
        const cat = getAgentCategoryBySlug(routeState.slug);
        return (
          <section className="agentHero">
            <div className="agentHeroCopy">
              <small>Real estate agents &nbsp;·&nbsp; {cat?.num} / 09</small>
              <h1>{cat?.title}</h1>
              <p>{cat?.tagline} Full page coming next.</p>
              <div className="agentHeroMeta">
                <button type="button" className="primary" onClick={openSignupPage}>
                  Sign up free →
                </button>
                <button
                  type="button"
                  className="agentLinkBtn"
                  onClick={() => openAgentPage('address-and-zoning')}
                >
                  View 01 · Address &amp; zoning
                </button>
              </div>
            </div>
          </section>
        );
      }
    }
  };

  return (
    <>
      {route === 'agent' ? (
        <AgentPageShell
          activeSlug={routeState.slug}
          onBack={goHome}
          onOpenContact={openContactPage}
          onOpenSignup={openSignupPage}
          onOpenDemo={() => setModalState({ type: 'demo' })}
          onJumpToFeature={(idx, scroll) => {
            goHome();
            setTimeout(() => handleJumpToFeature(idx, scroll), 60);
          }}
          onSubmitAddress={(address) =>
            setModalState({ type: 'signup', address })
          }
        >
          {renderAgentContent()}
        </AgentPageShell>
      ) : (
        <>
          <HeaderHero
            reducedMotion={reducedMotion}
            onToggleMotion={() => setReducedMotion((m) => !m)}
            onOpenDemo={() => setModalState({ type: 'demo' })}
            onOpenContact={openContactPage}
            onOpenSignup={openSignupPage}
            onOpenTour={() => setModalState({ type: 'tour' })}
            onOpenFeature={handleJumpToFeature}
            onSubmitAddress={(address) =>
              setModalState({ type: 'signup', address })
            }
            parcelInputRef={parcelInputRef}
          />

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
            <PricingSection onOpenDemo={() => setModalState({ type: 'demo' })} />
            <FaqSection />
            <ContactSection />
          </main>

          <Footer
            onOpenDemo={() => setModalState({ type: 'demo' })}
            onOpenContact={openContactPage}
            onJumpToFeature={handleJumpToFeature}
          />
        </>
      )}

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
        onExplorePlatform={() => {
          setModalState(null);
          if (route !== 'home') {
            goHome();
            setTimeout(() => document.querySelector('#platform')?.scrollIntoView(), 50);
          } else {
            document.querySelector('#platform')?.scrollIntoView();
          }
        }}
      />

      <FeasibilityReport
        address={reportState.address}
        option={reportState.option}
        onSelectOption={handleSelectReportOption}
        onNewSearch={handleNewSearch}
      />
    </>
  );
}
export default App;
