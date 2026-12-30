/**
 * Lightweight conversion event tracker.
 * Forwards events to GA4 (`window.gtag`), GTM (`window.dataLayer`), and dispatches
 * a `buildpropilot:track` CustomEvent for local/custom listeners.
 */
export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params);
    }
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: name, ...params });
    }
    window.dispatchEvent(
      new CustomEvent('buildpropilot:track', { detail: { name, ...params } })
    );
  } catch {
    // Never let analytics block user actions
  }
}
