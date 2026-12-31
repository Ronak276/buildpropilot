import { createBrowserRouter } from 'react-router';
import { RouteErrorPage } from '@/pages/RouteErrorPage';
import { RootLayout } from './layouts/RootLayout';

/** Route for one homeowner tool page. `load` imports the file, `name` is the exported component. */
function toolPage(slug, load, name) {
  return {
    path: `/homeowners/${slug}`,
    lazy: async () => ({ Component: (await load())[name] }),
  };
}

/** Route for one real estate agent tool page. */
function agentPage(slug) {
  return {
    path: `/agents/${slug}`,
    lazy: async () => {
      const { AgentToolPage } = await import('@/pages/AgentToolPage');
      return { Component: () => <AgentToolPage slug={slug} /> };
    },
  };
}

/**
 * Every page of the site is listed here.
 * Tool pages use `lazy`, so their code downloads only when someone opens them.
 */
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteErrorPage />,
    hydrateFallbackElement: <></>,
    children: [
      {
        path: '/',
        lazy: async () => ({ Component: (await import('@/pages/HomePage')).HomePage }),
      },
      {
        path: '/contact',
        lazy: async () => {
          const { FormPage } = await import('@/pages/FormPage');
          return { Component: () => <FormPage key="contact" contactOnly /> };
        },
      },
      {
        path: '/signup',
        lazy: async () => {
          const { FormPage } = await import('@/pages/FormPage');
          return { Component: () => <FormPage key="signup" signupOnly /> };
        },
      },
      {
        path: '/about',
        lazy: async () => ({ Component: (await import('@/pages/LegalPages')).AboutPage }),
      },
      {
        path: '/privacy',
        lazy: async () => ({ Component: (await import('@/pages/LegalPages')).PrivacyPage }),
      },
      {
        path: '/terms',
        lazy: async () => ({ Component: (await import('@/pages/LegalPages')).TermsPage }),
      },
      {
        path: '/admin',
        lazy: async () => {
          const { AdminDashboardPage } = await import('@/pages/AdminDashboardPage');
          return { Component: () => <AdminDashboardPage key="admin" section="signups" /> };
        },
      },
      {
        path: '/admin/signups',
        lazy: async () => {
          const { AdminDashboardPage } = await import('@/pages/AdminDashboardPage');
          return { Component: () => <AdminDashboardPage key="admin-signups" section="signups" /> };
        },
      },
      {
        path: '/admin/contacts',
        lazy: async () => {
          const { AdminDashboardPage } = await import('@/pages/AdminDashboardPage');
          return { Component: () => <AdminDashboardPage key="admin-contacts" section="contacts" /> };
        },
      },
      agentPage('address-and-zoning'),
      agentPage('build-options'),
      agentPage('property-feasibility'),
      agentPage('cost-and-return-analysis'),
      agentPage('property-shortlist'),
      agentPage('document-analysis'),
      agentPage('renovation-estimates'),
      agentPage('listing-schedule'),
      agentPage('property-reports'),
      {
        lazy: async () => ({
          Component: (await import('./layouts/ToolLayout')).ToolLayout,
        }),
        children: [
          {
            path: '/pricing',
            lazy: async () => ({ Component: (await import('@/pages/PricingPage')).PricingPage }),
          },
          toolPage(
            'project-roadmap',
            () => import('@/pages/homeowners/ProjectRoadmapPage'),
            'ProjectRoadmapPage'
          ),
          toolPage(
            'bid-comparison',
            () => import('@/pages/homeowners/BidComparisonPage'),
            'BidComparisonPage'
          ),
          toolPage(
            'permit-tracker',
            () => import('@/pages/homeowners/PermitTrackerPage'),
            'PermitTrackerPage'
          ),
          toolPage(
            'payment-schedule',
            () => import('@/pages/homeowners/PaymentSchedulePage'),
            'PaymentSchedulePage'
          ),
          toolPage(
            'daily-briefing',
            () => import('@/pages/homeowners/DailyBriefingPage'),
            'DailyBriefingPage'
          ),
          toolPage(
            'daily-logs',
            () => import('@/pages/homeowners/DailyLogsPage'),
            'DailyLogsPage'
          ),
          toolPage(
            'questions-approvals',
            () => import('@/pages/homeowners/QuestionsApprovalsPage'),
            'QuestionsApprovalsPage'
          ),
          toolPage(
            'contractor-onboarding',
            () => import('@/pages/homeowners/ContractorOnboardingPage'),
            'ContractorOnboardingPage'
          ),
          toolPage(
            'change-orders',
            () => import('@/pages/homeowners/ChangeOrdersPage'),
            'ChangeOrdersPage'
          ),
        ],
      },
      {
        path: '*',
        lazy: async () => ({ Component: (await import('@/pages/NotFoundPage')).NotFoundPage }),
      },
    ],
  },
]);
