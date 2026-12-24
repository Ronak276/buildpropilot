import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { AgentPageShell } from '@/components/AgentPageShell';
import { ViewerDialog } from '@/components/ViewerDialog';
import { AddressZoningPage } from '@/components/agents/AddressZoningPage';
import { BuildOptionsPage } from '@/components/agents/BuildOptionsPage';
import { CostReturnPage } from '@/components/agents/CostReturnPage';
import { DocumentAnalysisPage } from '@/components/agents/DocumentAnalysisPage';
import { ListingSchedulePage } from '@/components/agents/ListingSchedulePage';
import { PropertyFeasibilityPage } from '@/components/agents/PropertyFeasibilityPage';
import { PropertyReportsPage } from '@/components/agents/PropertyReportsPage';
import { PropertyShortlistPage } from '@/components/agents/PropertyShortlistPage';
import { RenovationEstimatesPage } from '@/components/agents/RenovationEstimatesPage';

const AGENT_COMPONENTS = {
  'address-and-zoning': AddressZoningPage,
  'build-options': BuildOptionsPage,
  'property-feasibility': PropertyFeasibilityPage,
  'cost-and-return-analysis': CostReturnPage,
  'property-shortlist': PropertyShortlistPage,
  'document-analysis': DocumentAnalysisPage,
  'renovation-estimates': RenovationEstimatesPage,
  'listing-schedule': ListingSchedulePage,
  'property-reports': PropertyReportsPage,
};

export function AgentToolPage({ slug }) {
  const navigate = useNavigate();
  const [modalState, setModalState] = useState(null);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
        'h2,.agentHeroCopy,.agentSectionHead,.agentCheckCard,.agentWorkflowCard,.zoningMapCard,.zoningDataCard,.agentCtaBanner,.buildHeroCentered,.buildSpotlight,.buildOptionCard,.buildSplitLeft,.buildSplitRight,.feasibilityHeroCard,.feasibilityPillarCard,.costWaterfallHero,.shortlistCard,.shortlistDrawer,.docHeroCard,.docPaperPanel,.scheduleHeroCard,.scheduleStepCard,.reportPreviewSheet'
      )
      .forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, [slug, reducedMotion]);

  const PageComponent = AGENT_COMPONENTS[slug];
  if (!PageComponent) return null;

  const sharedProps = {
    onOpenSignup: () => navigate('/signup'),
    onOpenDemo: () => setModalState({ type: 'demo' }),
    onSubmitAddress: (address) => setModalState({ type: 'signup', address }),
  };

  return (
    <>
      <AgentPageShell
        activeSlug={slug}
        onBack={() => navigate('/')}
        onOpenContact={() => navigate('/contact')}
        onOpenSignup={() => navigate('/signup')}
        onOpenDemo={() => setModalState({ type: 'demo' })}
        onJumpToFeature={() => navigate('/#agents')}
        onSubmitAddress={(address) => setModalState({ type: 'signup', address })}
      >
        <PageComponent {...sharedProps} />
      </AgentPageShell>

      <ViewerDialog
        modalState={modalState}
        reducedMotion={reducedMotion}
        onClose={() => setModalState(null)}
        onEditAddress={() => setModalState(null)}
        onStartProcessing={(address) =>
          setModalState({ type: 'processing', address })
        }
        onFinishProcessing={(address) => {
          setModalState(null);
          const params = new URLSearchParams({ address, option: '0' });
          navigate(`/?${params.toString()}#feasibility`);
        }}
        onExplorePlatform={() => {
          setModalState(null);
          navigate('/#platform');
        }}
      />
    </>
  );
}
