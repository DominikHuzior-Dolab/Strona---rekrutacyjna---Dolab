/*
 * Zgoda na cookies wspólna ze stroną główną dolnyslask.tech: ta sama nazwa ciasteczka,
 * wersja, format i domena. Zmiana tutaj wymaga takiej samej zmiany na stronie głównej.
 */
const COOKIE_NAME = "dolab_consent";
const CONSENT_VERSION = 1;
const MAX_AGE_SECONDS = 15552000; // 180 dni, jak w polityce prywatności
const SHARED_DOMAIN = "dolnyslask.tech";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/** Bez analityki nie ma o co pytać, więc baner i link w stopce są ukryte. */
export const COOKIES_ENABLED = Boolean(GA_ID);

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
  } catch {
    // Uszkodzone ciasteczko traktujemy jak brak wyboru.
  }
  return null;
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
    ad_personalization: state(ads),
  };
}

/** Skrypt Google wczytuje się dopiero po zgodzie. Bez NEXT_PUBLIC_GA_ID nie wczytuje się wcale. */
export function applyConsent(consent: Consent) {
  if (window.gtag) {
    window.gtag("consent", "update", googleConsent(consent));
    return;
  }
  if (!GA_ID || (!consent.analytics && !consent.ads)) return;

  const dataLayer = (window.dataLayer ??= []);
  window.gtag = function gtag() {
    // Google wymaga obiektu `arguments`, zwykła tablica nie zadziała.
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  };
  window.gtag("consent", "default", googleConsent({ analytics: false, ads: false }));
  window.gtag("consent", "update", googleConsent(consent));
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);
}

export const OPEN_SETTINGS_EVENT = "dolab:open-cookie-settings";
