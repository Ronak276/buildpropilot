import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router';

const SignupPopup = lazy(() =>
  import('@/components/SignupPopup').then((m) => ({ default: m.SignupPopup }))
);

/**
 * Wraps every page and manages scroll position:
 * new pages open at the top, Back and Forward return to where the visitor was.
 * Pass `state: { keepScroll: true }` to navigate() to leave the scroll alone.
 */
export function RootLayout() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map());
  const currentKey = useRef(location.key);
  const firstRender = useRef(true);
  const [mountPopup, setMountPopup] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setMountPopup(true), 4000);
    return () => clearTimeout(id);
  }, []);

  useLayoutEffect(() => {
    currentKey.current = location.key;
    // On first load the browser restores its own position.
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (navigationType === 'POP') {
      window.scrollTo({
        top: positions.current.get(location.key) ?? 0,
        behavior: 'instant',
      });
    } else if (!location.state?.keepScroll) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location, navigationType]);

  useEffect(() => {
    const savePosition = () => {
      positions.current.set(currentKey.current, window.scrollY);
    };
    window.addEventListener('scroll', savePosition, { passive: true });
    return () => window.removeEventListener('scroll', savePosition);
  }, []);

  return (
    <>
      <Outlet />
      {mountPopup && (
        <Suspense fallback={null}>
          <SignupPopup />
        </Suspense>
      )}
    </>
  );
}
