'use client';

import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { usePathname, useSelectedLayoutSegments } from 'next/navigation';
import { REGION_SLUGS, DEFAULT_REGION, getRegionBySlug, type RegionSlug } from '@/lib/regions';
import { announceRegionChanged } from '@/lib/preference-events';

const REGION_KEY = 'gsb_region';
/** Optional country inside the remembered destination. Not an account field. */
const COUNTRY_KEY = 'gsb_country';

/**
 * A year. The destination is a preference the visitor set deliberately, so it is
 * remembered on the device until they change it or clear their browser data —
 * a returning student should not have to re-pick every time. (It replaces the
 * old session cookie, which forgot the choice the moment the browser closed and
 * so had to re-prompt on every visit.) The value is a region slug: no personal
 * data, no identifier, first-party only. Described in /cookies.
 */
const REMEMBER_SECONDS = 60 * 60 * 24 * 365;

interface RegionContextValue {
  /** The student's chosen destination, remembered on this device, or null if never set. */
  region: RegionSlug | null;
  /**
   * The destination of the page currently being viewed, when that page belongs to
   * a single destination (a country guide, a college, a region hub). Lets a visitor
   * who lands deep from search see the whole site skinned to that destination
   * before they have ever chosen one. Null on destination-neutral pages.
   */
  pageRegion: RegionSlug | null;
  /**
   * The region the whole site is tuned to right now: the remembered choice if there
   * is one, otherwise the destination of the current page, otherwise the default
   * (India). Always a real region, so every surface personalises without a null check.
   */
  effectiveRegion: RegionSlug;
  /** Remember a destination choice on this device. A country from another destination is cleared. */
  setRegion: (slug: RegionSlug) => void;
  /**
   * Optional country inside the destination on screen. Null is the whole
   * destination. A name that is not one of that destination's countries is ignored.
   */
  country: string | null;
  setCountry: (name: string | null) => void;
  /** Forget the remembered destination (back to the India default). */
  clearRegion: () => void;
  /** Record the destination of the current page (provisional skin; never persisted). */
  setPageRegion: (slug: RegionSlug | null) => void;
  /** True once the client has read any stored preference (avoids an SSR flash). */
  ready: boolean;
}

const RegionContext = createContext<RegionContextValue | null>(null);

function isRegionSlug(value: string | null | undefined): value is RegionSlug {
  return !!value && (REGION_SLUGS as readonly string[]).includes(value);
}

/**
 * The destination a route declares in its own segments (/regions/{slug}/…).
 * Known synchronously — on the server and on the first client render alike — so
 * the region-scoped hub, category and track pages (123 of them) prerender their
 * chrome already tuned to their destination instead of to the India default.
 * Content pages (a guide, a college) declare theirs via <PageRegion> instead.
 *
 * Read from the router TREE (useSelectedLayoutSegments), not the URL: the static
 * 404 page is prerendered at /_not-found but served at any missing URL, so a
 * pathname-based read differed between server and client and forced a full
 * client re-render on every 404. The tree is identical on both sides.
 */
function regionFromSegments(segments: string[]): RegionSlug | null {
  return segments[0] === 'regions' && isRegionSlug(segments[1]) ? segments[1] : null;
}

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : null;
}

function writeCookie(name: string, value: string) {
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${REMEMBER_SECONDS}; SameSite=Lax`;
}

function expireCookie(name: string) {
  document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax`;
}

/**
 * The destination engine.
 *
 * The site always SHOWS a destination — India by default — and never asks the
 * visitor to choose before they can read anything. Choosing is a one-tap action
 * in the header control whenever they want it, and the choice is then remembered
 * on the device, so the next visit opens where they left off.
 */
export function RegionProvider({ children }: { children: ReactNode }) {
  const segments = useSelectedLayoutSegments();
  const pathname = usePathname();
  const [region, setRegionState] = useState<RegionSlug | null>(null);
  const [countryState, setCountryState] = useState<string | null>(null);
  const [declaredPageRegion, setPageRegionState] = useState<RegionSlug | null>(null);
  const [ready, setReady] = useState(false);
  // A page's own destination: declared by <PageRegion> (content pages) or read
  // off the URL (/regions/{slug}/…), the latter being available at SSR time.
  const pageRegion = declaredPageRegion ?? regionFromSegments(segments);

  // Hydrate the remembered choice on first client render. Reading it here (not on
  // the server) is what keeps every page statically renderable.
  useEffect(() => {
    const stored = readCookie(REGION_KEY);
    if (isRegionSlug(stored)) setRegionState(stored);
    const storedCountry = readCookie(COUNTRY_KEY);
    if (storedCountry) setCountryState(storedCountry);
    setReady(true);
  }, []);

  const setRegion = useCallback((slug: RegionSlug) => {
    setRegionState(slug);
    writeCookie(REGION_KEY, slug);
    // A country belongs to the destination it was picked in. Changing destination clears it.
    setCountryState(null);
    expireCookie(COUNTRY_KEY);
    // Lets a signed-in account remember the choice too (see lib/preference-events).
    announceRegionChanged(slug);
  }, []);

  // Opening a destination hub is a choice. Remember it when nothing is saved
  // yet, so leaving that page does not snap the header and search back to India.
  // An existing choice is left alone: a remembered destination still wins over
  // the page being read.
  useEffect(() => {
    if (!ready || region !== null) return;
    const slug = pathname.match(/^\/regions\/([^/]+)/)?.[1];
    if (isRegionSlug(slug)) setRegion(slug);
  }, [pathname, ready, region, setRegion]);

  const clearRegion = useCallback(() => {
    setRegionState(null);
    expireCookie(REGION_KEY);
    setCountryState(null);
    expireCookie(COUNTRY_KEY);
    announceRegionChanged(null);
  }, []);

  const setPageRegion = useCallback((slug: RegionSlug | null) => {
    setPageRegionState(slug);
  }, []);

  const effectiveRegion = region ?? pageRegion ?? DEFAULT_REGION;
  const allowed = useMemo(() => getRegionBySlug(effectiveRegion)?.countries ?? [], [effectiveRegion]);
  const country = countryState && allowed.includes(countryState) ? countryState : null;

  const setCountry = useCallback(
    (name: string | null) => {
      if (name && !allowed.includes(name)) return;
      setCountryState(name);
      if (name) writeCookie(COUNTRY_KEY, name);
      else expireCookie(COUNTRY_KEY);
    },
    [allowed],
  );

  const value = useMemo<RegionContextValue>(
    () => ({
      region,
      pageRegion,
      effectiveRegion,
      setRegion,
      country,
      setCountry,
      clearRegion,
      setPageRegion,
      ready,
    }),
    [region, pageRegion, effectiveRegion, setRegion, country, setCountry, clearRegion, setPageRegion, ready],
  );

  return <RegionContext.Provider value={value}>{children}</RegionContext.Provider>;
}

export function useRegion(): RegionContextValue {
  const ctx = useContext(RegionContext);
  if (!ctx) throw new Error('useRegion must be used within a RegionProvider');
  return ctx;
}
