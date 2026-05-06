export const CONSENT_STORAGE_KEY = "jeesitiimi_cookie_consent_v1";
export const CONSENT_VERSION = 1;
export const CONSENT_TTL_DAYS = 365;

export type ConsentState = {
  necessary: true;
  analytics: boolean;
  marketing: false;
  version: number;
  updatedAt: string;
  expiresAt: string;
};

export type AnalyticsProvider = "ga4" | "cloudflare";

export type AnalyticsConfig = {
  enabled: boolean;
  providers: AnalyticsProvider[];
  ga4MeasurementId?: string;
  cloudflareToken?: string;
};

function getEnvValue(key: string): string | undefined {
  const value = import.meta.env[key];

  return typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined;
}

export function getAnalyticsConfig(): AnalyticsConfig {
  const ga4MeasurementId = getEnvValue("VITE_GA4_MEASUREMENT_ID");
  const cloudflareToken = getEnvValue("VITE_CLOUDFLARE_WEB_ANALYTICS_TOKEN");
  const providers: AnalyticsProvider[] = [];

  if (ga4MeasurementId) {
    providers.push("ga4");
  }

  if (cloudflareToken) {
    providers.push("cloudflare");
  }

  return {
    enabled: providers.length > 0,
    providers,
    ga4MeasurementId,
    cloudflareToken,
  };
}

export function createConsentState(analytics: boolean): ConsentState {
  const now = new Date();
  const expiresAt = new Date(now);

  expiresAt.setDate(expiresAt.getDate() + CONSENT_TTL_DAYS);

  return {
    necessary: true,
    analytics,
    marketing: false,
    version: CONSENT_VERSION,
    updatedAt: now.toISOString(),
    expiresAt: expiresAt.toISOString(),
  };
}

export function isConsentValid(consent: ConsentState | null): consent is ConsentState {
  if (!consent) {
    return false;
  }

  return consent.version === CONSENT_VERSION && Date.parse(consent.expiresAt) > Date.now();
}
