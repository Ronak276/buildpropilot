import { createBrowserRouter } from 'react-router';
import { FormPage } from '@/pages/FormPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { RouteErrorPage } from '@/pages/RouteErrorPage';
import { RootLayout } from './layouts/RootLayout';

/** Route for one tool page. `load` imports the file, `name` is the exported component. */
function toolPage(slug, load, name) {
  return {
    path: `/homeowners/${slug}`,
    lazy: async () => ({ Component: (await load())[name] }),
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
      { path: '/', element: <HomePage /> },
      { path: '/contact', element: <FormPage key="contact" contactOnly /> },
      { path: '/signup', element: <FormPage key="signup" signupOnly /> },
      { path: '/admin', element: <FormPage key="admin" /> },
      {
        lazy: async () => ({
          Component: (await import('./layouts/ToolLayout')).ToolLayout,
        }),
        children: [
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
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
