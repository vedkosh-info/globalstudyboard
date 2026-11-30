import type { ContentType } from './cmi';
import type { RegionSlug } from './regions';

export type SearchResultType = ContentType | 'field' | 'calendar';

/** The selected destination only; the full catalogue never becomes a page prop. */
export interface SearchEntry {
  type: SearchResultType;
  slug: string;
  title: string;
  subtitle: string;
  url: string;
  keywords: string;
  sections?: { h: string; a: string }[];
}

export interface SearchCatalogue {
  region: RegionSlug;
  items: SearchEntry[];
  places?: SearchEntry[];
  fields?: SearchEntry[];
  calendars?: SearchEntry[];
}

type SliceKind = 'core' | 'place' | 'field' | 'calendar';

const SLICE_TYPES: Record<SliceKind, readonly string[]> = {
  core: ['college', 'exam', 'guide', 'region'],
  place: ['place'],
  field: ['field'],
  calendar: ['calendar'],
};

const SLICE_PATH: Record<SliceKind, RegExp> = {
  core: /^\/(colleges|exams|guides|regions)\/[a-z0-9-]+$/,
  place: /^\/regions\/[a-z0-9-]+\/universities(?:\/[a-z0-9-]+){1,3}$/,
  field: /^\/regions\/[a-z0-9-]+\/fields\/[a-z0-9-]+$/,
  calendar: /^\/regions\/[a-z0-9-]+\/calendar$/,
};

/** A failed or malformed response must produce the retry card, not a render error. */
export function isSearchCatalogue(value: unknown, region: RegionSlug): value is SearchCatalogue {
  if (!value || typeof value !== 'object' || !('region' in value) || value.region !== region || !('items' in value) || !Array.isArray(value.items)) return false;
  const validEntry = (item: unknown, kind: SliceKind) => {
    if (!item || typeof item !== 'object') return false;
    const entry = item as Record<string, unknown>;
    if (!SLICE_TYPES[kind].includes(String(entry.type))) return false;
    if (!['slug', 'title', 'subtitle', 'url', 'keywords'].every((key) => typeof entry[key] === 'string')) return false;
    if (typeof entry.url !== 'string' || !SLICE_PATH[kind].test(entry.url)) return false;
    return entry.sections === undefined || (Array.isArray(entry.sections) && entry.sections.every((section: unknown) => {
      if (!section || typeof section !== 'object') return false;
      return 'h' in section && typeof section.h === 'string' && 'a' in section && typeof section.a === 'string';
    }));
  };
  const optSlice = (key: 'places' | 'fields' | 'calendars', kind: SliceKind) => {
    if (!(key in value) || (value as Record<string, unknown>)[key] === undefined) return true;
    const arr = (value as Record<string, unknown>)[key];
    return Array.isArray(arr) && arr.every((item) => validEntry(item, kind));
  };
  return (
    value.items.every((item) => validEntry(item, 'core')) &&
    optSlice('places', 'place') &&
    optSlice('fields', 'field') &&
    optSlice('calendars', 'calendar')
  );
}
