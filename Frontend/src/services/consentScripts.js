import { OPTIONAL_COOKIE_PREFIXES } from '../data/cookieConsent';
import { removeCookiesByPrefix } from '../utils/cookieStorage';

function loadExternalScript(src, id) {
  if (typeof document === 'undefined') return;
  if (document.getElementById(id)) return;

  const script = document.createElement('script');
  script.id = id;
  script.src = src;
  script.async = true;
  document.head.appendChild(script);
}

export function applyConsentScripts(consent, previousConsent = null) {
  if (!consent) return;

  if (consent.analytics) {
    // Plug in your analytics script here once you have an ID, e.g.:
    // const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID;
    // if (gaId) {
    //   loadExternalScript(`https://www.googletagmanager.com/gtag/js?id=${gaId}`, 'kgi360-ga-script');
    // }
  } else if (previousConsent?.analytics) {
    removeCookiesByPrefix(OPTIONAL_COOKIE_PREFIXES.analytics);
  }

  if (consent.marketing) {
    // Plug in marketing scripts (e.g., Meta Pixel) here when needed.
  } else if (previousConsent?.marketing) {
    removeCookiesByPrefix(OPTIONAL_COOKIE_PREFIXES.marketing);
  }
}

export { loadExternalScript };