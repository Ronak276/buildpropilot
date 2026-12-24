import 'lenis/dist/lenis.css';
import { ReactLenis } from 'lenis/react';
import { MotionConfig } from 'motion/react';
import { Outlet } from 'react-router';
import { Footer } from '@/components/FaqAndFooter';
import { ToolNavbar } from '@/components/tools/ToolNavbar';
import { useMediaQuery } from '@/hooks/useMediaQuery';

/**
 * Shared frame for all tool pages. Smooth scrolling runs once, here:
 * do not add another <ReactLenis> inside a page or component.
 */
export function ToolLayout() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  return (
    <MotionConfig reducedMotion="user">
      {!reducedMotion && <ReactLenis root />}
      <div className="tool-page">
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-20 bg-background px-4 py-3 font-medium text-primary focus:translate-y-0"
        >
          Skip to content
        </a>
        <ToolNavbar />
        <main id="main" tabIndex={-1} className="outline-none">
          <Outlet />
        </main>
      </div>
      <Footer />
    </MotionConfig>
  );
}
