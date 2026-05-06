import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  CONSENT_STORAGE_KEY,
  createConsentState,
  getAnalyticsConfig,
  isConsentValid,
  type AnalyticsConfig,
  type ConsentState,
} from "./consentConfig";
import { loadAnalytics } from "./analytics";

type ConsentContextValue = {
  analyticsConfig: AnalyticsConfig;
  consent: ConsentState | null;
  isSettingsOpen: boolean;
  shouldShowBanner: boolean;
  acceptAnalytics: () => void;
  rejectAnalytics: () => void;
  saveAnalyticsPreference: (analytics: boolean) => void;
  openSettings: () => void;
  closeSettings: () => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

function readStoredConsent(): ConsentState | null {
  if (typeof window === "undefined") {
    return null;
  }

  let raw: string | null = null;

  try {
    raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    return null;
  }

  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as ConsentState;

    return isConsentValid(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeStoredConsent(consent: ConsentState): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent));
  } catch {
    // Consent still applies for the current page view even if storage is unavailable.
  }
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentState | null>(() => readStoredConsent());
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const analyticsConfig = useMemo(() => getAnalyticsConfig(), []);

  const saveAnalyticsPreference = useCallback((analytics: boolean) => {
    const nextConsent = createConsentState(analytics);

    writeStoredConsent(nextConsent);
    setConsent(nextConsent);
    setIsSettingsOpen(false);
  }, []);

  const acceptAnalytics = useCallback(() => {
    saveAnalyticsPreference(true);
  }, [saveAnalyticsPreference]);

  const rejectAnalytics = useCallback(() => {
    saveAnalyticsPreference(false);
  }, [saveAnalyticsPreference]);

  const openSettings = useCallback(() => {
    setIsSettingsOpen(true);
  }, []);

  const closeSettings = useCallback(() => {
    setIsSettingsOpen(false);
  }, []);

  useEffect(() => {
    if (analyticsConfig.enabled && consent?.analytics) {
      loadAnalytics(analyticsConfig);
    }
  }, [analyticsConfig, consent?.analytics]);

  const value = useMemo<ConsentContextValue>(
    () => ({
      analyticsConfig,
      consent,
      isSettingsOpen,
      shouldShowBanner: analyticsConfig.enabled && consent === null,
      acceptAnalytics,
      rejectAnalytics,
      saveAnalyticsPreference,
      openSettings,
      closeSettings,
    }),
    [
      acceptAnalytics,
      analyticsConfig,
      closeSettings,
      consent,
      isSettingsOpen,
      openSettings,
      rejectAnalytics,
      saveAnalyticsPreference,
    ],
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export function useConsent() {
  const context = useContext(ConsentContext);

  if (!context) {
    throw new Error("useConsent must be used within ConsentProvider");
  }

  return context;
}
