/**
 * The visitor's cookie choice, kept in this browser only (localStorage). Necessary storage is always allowed;
 * the other categories only run after an explicit yes. A choice expires after a year and is asked again.
 */
export type Consent = { v: 2; functional: boolean; stats: boolean; marketing: boolean; ts: number };

export const CONSENT_KEY = "kfk-cookies";
/** fired to open the preferences panel from anywhere (footer link) */
export const OPEN_EVENT = "kfk:cookie-prefs";
/** fired after a choice is saved, with the Consent as `detail` */
export const CHANGE_EVENT = "kfk:consent";

/** Bump when the categories change: older choices are ignored and the notice is shown again. */
export const CONSENT_VERSION = 2;

const YEAR = 365 * 24 * 60 * 60 * 1000;

export function readConsent(): Consent | null {
  try {
    const c = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "null") as Consent | null;
    if (!c || c.v !== CONSENT_VERSION || typeof c.ts !== "number" || Date.now() - c.ts > YEAR) return null;
    return { v: 2, functional: !!c.functional, stats: !!c.stats, marketing: !!c.marketing, ts: c.ts };
  } catch {
    return null;
  }
}

export function saveConsent(choice: Pick<Consent, "functional" | "stats" | "marketing">): Consent {
  const c: Consent = { v: 2, functional: choice.functional, stats: choice.stats, marketing: choice.marketing, ts: Date.now() };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(c));
  } catch {
    /* storage blocked: the choice only lasts for this page */
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: c }));
  return c;
}

export const openCookiePrefs = () => window.dispatchEvent(new Event(OPEN_EVENT));

/** Tag Manager container (public id, not a secret). NEXT_PUBLIC_GTM_ID overrides it; an empty/invalid value turns Tag Manager off. */
const gtm = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-MVK38X3L";
export const GTM_ID = /^GTM-[A-Z0-9]+$/.test(gtm) ? gtm : "";
