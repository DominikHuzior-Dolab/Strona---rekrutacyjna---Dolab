const COOKIE_NAME = "dolab_consent";
const CONSENT_VERSION = 1;
const MAX_AGE_SECONDS = 180 * 24 * 60 * 60;
const SHARED_DOMAIN = "dolnyslask.tech";
const ADS_ID = "AW-18469638637";
const CONVERSION_ID = `${ADS_ID}/gEntCO_m59gdEO2jgedE`;
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export type Consent = { analytics: boolean; ads: boolean };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function readRawConsent(): string | null {
  return document.cookie.match(new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`))?.[1] ?? null;
}

export function parseConsent(raw: string | null): Consent | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(decodeURIComponent(raw));
    if (
      value?.v === CONSENT_VERSION &&
      typeof value.analytics === "boolean" &&
      typeof value.ads === "boolean"
    ) {
      return { analytics: value.analytics, ads: value.ads };
    }
    return null;
  } catch {
    return null;
  }
}

const listeners = new Set<() => void>();

export function subscribeConsent(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function saveConsent({ analytics, ads }: Consent) {
  const value = encodeURIComponent(
    JSON.stringify({ v: CONSENT_VERSION, analytics, ads, ts: new Date().toISOString() }),
  );
  const host = window.location.hostname.toLowerCase();
  const domain =
    host === SHARED_DOMAIN || host.endsWith(`.${SHARED_DOMAIN}`) ? `; domain=.${SHARED_DOMAIN}` : "";
  document.cookie = `${COOKIE_NAME}=${value}; path=/; max-age=${MAX_AGE_SECONDS}${domain}; SameSite=Lax; Secure`;
  listeners.forEach((listener) => listener());
}

function googleConsent({ analytics, ads }: Consent) {
  const state = (granted: boolean) => (granted ? "granted" : "denied");
  return {
    analytics_storage: state(analytics),
    ad_storage: state(ads),
    ad_user_data: state(ads),
    ad_personalization: state(false),
  };
}

const configuredTags = new Set<string>();

function configureTag(id: string) {
  if (configuredTags.has(id)) return;
  if (configuredTags.size === 0) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(script);
  }
  configuredTags.add(id);
  window.gtag?.("config", id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
}

export function applyConsent(consent: Consent) {
  const tags: string[] = [];
  if (consent.ads) tags.push(ADS_ID);
  if (consent.analytics && GA_ID) tags.push(GA_ID);

  if (!window.gtag) {
    if (tags.length === 0) return;
    const dataLayer = (window.dataLayer ??= []);
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      dataLayer.push(arguments);
    };
    window.gtag("consent", "default", googleConsent({ analytics: false, ads: false }));
    window.gtag("js", new Date());
  }

  window.gtag("consent", "update", googleConsent(consent));
  tags.forEach(configureTag);
}

export function trackApplicationSent() {
  if (!parseConsent(readRawConsent())?.ads) return;
  window.gtag?.("event", "conversion", { send_to: CONVERSION_ID });
}

export const OPEN_SETTINGS_EVENT = "dolab:open-cookie-settings";
