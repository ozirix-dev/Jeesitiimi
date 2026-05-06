import type { AnalyticsConfig } from "./consentConfig";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA4_SCRIPT_ID = "jeesitiimi-ga4-script";
const CLOUDFLARE_SCRIPT_ID = "jeesitiimi-cloudflare-analytics-script";

function loadGa4(measurementId: string): void {
  if (document.getElementById(GA4_SCRIPT_ID)) {
    return;
  }

  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    anonymize_ip: true,
  });

  const script = document.createElement("script");
  script.id = GA4_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;

  document.head.append(script);
}

function loadCloudflareWebAnalytics(token: string): void {
  if (document.getElementById(CLOUDFLARE_SCRIPT_ID)) {
    return;
  }

  const script = document.createElement("script");
  script.id = CLOUDFLARE_SCRIPT_ID;
  script.defer = true;
  script.src = "https://static.cloudflareinsights.com/beacon.min.js";
  script.setAttribute("data-cf-beacon", JSON.stringify({ token }));

  document.head.append(script);
}

export function loadAnalytics(config: AnalyticsConfig): void {
  if (config.ga4MeasurementId) {
    loadGa4(config.ga4MeasurementId);
  }

  if (config.cloudflareToken) {
    loadCloudflareWebAnalytics(config.cloudflareToken);
  }
}
