import { useCallback, useEffect, useRef, useState } from 'react';
import { DEFAULT_CONSENT_PREFERENCES } from '../data/cookieConsent';
import { applyConsentScripts } from '../services/consentScripts';
import { getStoredConsent, saveConsent } from '../utils/cookieStorage';

function toEditablePreferences(consent) {
  if (!consent) {
    return { ...DEFAULT_CONSENT_PREFERENCES };
  }

  return {
    necessary: true,
    analytics: Boolean(consent.analytics),
    marketing: Boolean(consent.marketing),
  };
}

export function useCookieConsent() {
  const [consent, setConsent] = useState(() => getStoredConsent());
  const [preferences, setPreferences] = useState(() =>
    toEditablePreferences(consent)
  );
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const previousConsentRef = useRef(null);

  useEffect(() => {
    if (!consent) return;

    applyConsentScripts(consent, previousConsentRef.current);
    previousConsentRef.current = consent;
  }, [consent]);

  useEffect(() => {
    if (!isSettingsOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsSettingsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSettingsOpen]);

  const persistPreferences = useCallback((nextPreferences) => {
    const savedConsent = saveConsent(nextPreferences);
    setConsent(savedConsent);
    setPreferences(toEditablePreferences(savedConsent));
    setIsSettingsOpen(false);
  }, []);

  const acceptAll = useCallback(() => {
    persistPreferences({
      necessary: true,
      analytics: true,
      marketing: true,
    });
  }, [persistPreferences]);

  const rejectOptional = useCallback(() => {
    persistPreferences({
      necessary: true,
      analytics: false,
      marketing: false,
    });
  }, [persistPreferences]);

  const savePreferences = useCallback(() => {
    persistPreferences(preferences);
  }, [persistPreferences, preferences]);

  const toggleCategory = useCallback((categoryId) => {
    if (categoryId === 'necessary') return;

    setPreferences((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  }, []);

  const openSettings = useCallback(() => {
    setPreferences(toEditablePreferences(consent));
    setIsSettingsOpen(true);
  }, [consent]);

  const closeSettings = useCallback(() => {
    setIsSettingsOpen(false);
  }, []);

  return {
    consent,
    preferences,
    isBannerVisible: consent === null && !isSettingsOpen,
    isSettingsOpen,
    acceptAll,
    rejectOptional,
    savePreferences,
    toggleCategory,
    openSettings,
    closeSettings,
  };
}