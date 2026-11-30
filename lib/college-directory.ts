import type { College } from '@/lib/colleges';
import { categoryForFilter, type CollegeCategory, type Specialization } from '@/lib/college-taxonomy';
import { categoryRowLabel, qsChip } from '@/lib/college-labels';

/**
 * One university row as the directory lists render it.
 *
 * Why a compact record (30 November 2026): the destination and place lists
 * used to render every row on the server. The App Router then shipped each
 * row twice: once as HTML and once, in full, inside the page's React payload.
 * The USA list was 898 KB, two thirds of it in that payload. The list is now
 * a client component that receives these records, so the HTML is unchanged
 * and the payload carries a few fields per row instead of the rendered tree.
 *
 * Optional keys are omitted, never set to `undefined`: React serialises an
 * explicit `undefined` prop as a string in the payload.
 */
export interface DirectoryRow {
  slug: string;
  name: string;
  /** "Auburn, Alabama · Est. 1856" */
  place: string;
  /** Filter key; null for a legacy record without a category. */
  category: CollegeCategory | null;
  /** Visible category label for the row. */
  label: string;
  /** Dated QS chip ("QS 2026 #12"), only when the year is recorded. */
  qs?: string;
  fields?: Specialization[];
  /** First three admission tests, as written on the profile. */
  tests?: string[];
}

export interface DirectoryGroup {
  /** Stable id for the section (`place-{key}`). */
  key: string;
  heading: string;
  /** Present only when the place has its own published page. */
  href?: string;
  rows: DirectoryRow[];
}

export function directoryRow(c: College): DirectoryRow {
  const established = c.established !== undefined ? ` · ${c.establishmentLabel ?? 'Est.'} ${c.established}` : '';
  const row: DirectoryRow = {
    slug: c.slug,
    name: c.nameEn,
    place: `${c.city}${c.state ? `, ${c.state}` : ''}${established}`,
    category: categoryForFilter(c),
    label: categoryRowLabel(c),
  };
  const qs = c.ranking?.qsYear ? qsChip(c.ranking) : null;
  if (qs) row.qs = qs;
  if (c.specializations && c.specializations.length > 0) row.fields = c.specializations;
  if (c.admissionExams.length > 0) row.tests = c.admissionExams.slice(0, 3);
  return row;
}

export function directoryGroup(
  key: string,
  heading: string,
  colleges: College[],
  href?: string,
): DirectoryGroup {
  return { key, heading, ...(href ? { href } : {}), rows: colleges.map(directoryRow) };
}
