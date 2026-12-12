/* Lightweight analytics layer with automatic UTM attribution.
 * Trackers only load when their IDs are provided at build time
 * (GitHub repo Variables → VITE_GA4_ID, VITE_META_PIXEL_ID, VITE_CLARITY_ID).
 * Without IDs, events still go to window.dataLayer (useful for GTM later). */

type Params = Record<string, string | number | boolean | null | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: unknown;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: unknown;
    };
    _fbq?: unknown;
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
  }
}

const GA4_ID = import.meta.env.VITE_GA4_ID as string | undefined;
const PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID as string | undefined;
const CLARITY_ID = import.meta.env.VITE_CLARITY_ID as string | undefined;

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;

let initialized = false;
let cachedUtm: Record<string, string> = {};

function captureUtm() {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams(window.location.search);
  const found: Record<string, string> = {};
  for (const key of UTM_KEYS) {
    const v = params.get(key)?.trim();
    if (v) found[key] = v;
  }
  try {
    if (Object.keys(found).length > 0) {
      sessionStorage.setItem('almaahira_utm', JSON.stringify(found));
      cachedUtm = found;
    } else {
      const saved = sessionStorage.getItem('almaahira_utm');
      if (saved) cachedUtm = JSON.parse(saved) as Record<string, string>;
    }
  } catch {
    cachedUtm = found;
  }
}

function loadScript(src: string) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

export function initAnalytics() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  captureUtm();
  window.dataLayer = window.dataLayer || [];

  if (GA4_ID) {
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`);
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA4_ID);
  }

  if (PIXEL_ID) {
    const fbq = function (...args: unknown[]) {
      const f = fbq as unknown as { callMethod?: (...a: unknown[]) => void; queue: unknown[] };
      if (f.callMethod) f.callMethod(...args);
      else f.queue.push(args);
    } as NonNullable<Window['fbq']>;
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.push = fbq;
    window.fbq = fbq;
    window._fbq = fbq;
    loadScript('https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
  }

  if (CLARITY_ID) {
    const c = function (...args: unknown[]) {
      (c.q = c.q || []).push(args);
    } as NonNullable<Window['clarity']>;
    window.clarity = c;
    loadScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);
  }

  // One-time scroll depth event (75%)
  let fired = false;
  const onScroll = () => {
    if (fired) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max > 0 && window.scrollY / max >= 0.75) {
      fired = true;
      track('scroll_75');
      window.removeEventListener('scroll', onScroll);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

export function track(event: string, params: Params = {}) {
  if (typeof window === 'undefined') return;
  const payload = { ...cachedUtm, ...params };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...payload });
  window.gtag?.('event', event, payload);
  if (window.fbq) {
    if (event === 'wa_click') window.fbq('track', 'Contact', payload);
    else if (event === 'daftar_click') window.fbq('track', 'Lead', payload);
    else window.fbq('trackCustom', event, payload);
  }
}
