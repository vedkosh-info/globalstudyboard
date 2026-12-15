'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import CollegeDirectoryRow from '@/components/CollegeDirectoryRow';
import { CATEGORY_ROW_LABELS, COLLEGE_CATEGORIES, SPECIALIZATION_LABELS, SPECIALIZATIONS } from '@/lib/college-taxonomy';
import { collegeFiltersHash, parseCollegeFilters, type CollegeFilters } from '@/lib/college-directory-filters';
import type { DirectoryGroup, DirectoryRow } from '@/lib/college-directory';

const allFilters: CollegeFilters = { category: 'all', field: 'all', place: 'all' };

function matches(row: DirectoryRow, { category, field }: CollegeFilters): boolean {
  if (category !== 'all' && row.category !== category) return false;
  if (field !== 'all' && !row.fields?.includes(field)) return false;
  return true;
}

/**
 * University rows grouped under place headings, with the optional category and
 * field filter. The server passes compact rows (lib/college-directory.ts); the
 * first render shows every row, so the static HTML is the full list.
 *
 * Filters live in the URL fragment (#cat=, #field=), never a query string. A
 * link to a section (#place-…) that the current filters hide clears them and
 * scrolls to it. With a single group the heading is dropped.
 */
export default function CollegeDirectory({
  groups,
  label,
  filterable,
  placeKind,
  defaultPlace,
}: {
  groups: DirectoryGroup[];
  label: string;
  filterable: boolean;
  /** "state", "province", "country"… — shows a place filter when set. */
  placeKind?: { one: string; many: string };
  /** The place shown first (its group key); the others are one tap away. */
  defaultPlace?: string;
}) {
  const startPlace = defaultPlace && groups.some((g) => g.key === defaultPlace) ? defaultPlace : 'all';
  const initialFilters: CollegeFilters = { ...allFilters, place: startPlace };
  const [filters, setFilters] = useState(initialFilters);
  const pendingScroll = useRef<string | null>(null);
  const { category, field, place } = filters;
  const totalCount = useMemo(() => groups.reduce((n, g) => n + g.rows.length, 0), [groups]);

  // Offer only the categories and fields that occur in this list.
  const { categoryOptions, fieldOptions } = useMemo(() => {
    const cats = new Set<string>();
    const flds = new Set<string>();
    for (const g of groups) {
      for (const r of g.rows) {
        if (r.category) cats.add(r.category);
        for (const f of r.fields ?? []) flds.add(f);
      }
    }
    return {
      categoryOptions: COLLEGE_CATEGORIES.filter((c) => cats.has(c)).map((value) => ({
        value,
        label: CATEGORY_ROW_LABELS[value],
      })),
      fieldOptions: SPECIALIZATIONS.filter((f) => flds.has(f)).map((value) => ({
        value,
        label: SPECIALIZATION_LABELS[value],
      })),
    };
  }, [groups]);

  // Every group stays in the HTML (crawlers and no-JS readers get the full
  // list); groups outside the chosen place, or emptied by a filter, are hidden.
  const renderedGroups = useMemo(
    () =>
      groups.map((g) => {
        const rows = g.rows.filter((r) => matches(r, filters));
        return { ...g, rows, shown: rows.length > 0 && (place === 'all' || g.key === place) };
      }),
    [groups, filters, place],
  );
  const visibleGroups = renderedGroups.filter((g) => g.shown);
  const visibleCount = visibleGroups.reduce((n, g) => n + g.rows.length, 0);

  useEffect(() => {
    if (!filterable) return;
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#place-')) {
        const key = hash.slice('#place-'.length);
        if (groups.some((g) => g.key === key)) setFilters({ ...allFilters, place: key });
        else setFilters({ ...allFilters, place: startPlace });
        return;
      }
      const parsed = parseCollegeFilters(hash);
      // No place in the link: keep the default place.
      const hasPlace = new URLSearchParams(hash.replace(/^#/, '')).has('place');
      setFilters(
        groups.some((g) => g.key === parsed.place)
          ? parsed
          : { ...parsed, place: hasPlace ? 'all' : startPlace },
      );
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [filterable, groups, startPlace]);

  useEffect(() => {
    if (!pendingScroll.current) return;
    document.getElementById(pendingScroll.current)?.scrollIntoView({ block: 'start' });
    pendingScroll.current = null;
  }, [filters]);

  function updateFilters(next: CollegeFilters, scrollToList = false) {
    setFilters(next);
    if (scrollToList) pendingScroll.current = 'college-directory-filters';
    const hash =
      next.place === 'all' && startPlace !== 'all'
        ? collegeFiltersHash(next).replace(/^#?/, '#place=all&').replace(/&$/, '')
        : collegeFiltersHash(next);
    window.history.replaceState(null, '', window.location.pathname + window.location.search + hash);
  }

  const single = groups.length === 1;
  const list = (
    <div className="flex flex-col gap-8">
      {renderedGroups.map((g) => (
        <section
          key={g.key}
          hidden={!g.shown}
          id={`place-${g.key}`}
          aria-labelledby={single ? undefined : `place-heading-${g.key}`}
          aria-label={single ? label : undefined}
          className="scroll-mt-24"
        >
          {!single && (
            <div className="mb-1 flex items-baseline justify-between gap-3 border-b border-stone-300 pb-2">
              <h2
                id={`place-heading-${g.key}`}
                className="m-0 font-display text-lg font-bold tracking-editorial text-ink md:text-xl"
              >
                {g.href ? (
                  <Link href={g.href} prefetch={false} className="text-ink no-underline hover:text-forest-700">
                    {g.heading}
                  </Link>
                ) : (
                  g.heading
                )}
              </h2>
              <span className="shrink-0 text-sm text-stone-600">
                {g.rows.length} {g.rows.length === 1 ? 'profile' : 'profiles'}
              </span>
            </div>
          )}
          <div className="rounded-2xl border border-stone-200 bg-white px-5 py-1 sm:px-6">
            <ul className="m-0 list-none p-0">
              {g.rows.map((row) => (
                <CollegeDirectoryRow key={row.slug} row={row} />
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );

  if (!filterable) return list;

  const chipBase =
    'inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-500 focus-visible:ring-offset-1';
  const chipActive = `${chipBase} border-forest-700 bg-forest-700 text-cream-50`;
  const chipIdle = `${chipBase} border-stone-300 bg-white text-stone-700 hover:border-forest-300 hover:text-forest-800`;

  return (
    <div className="space-y-8">
      <div id="college-directory-filters" className="scroll-mt-24 space-y-4 rounded-2xl border border-stone-200 bg-white p-5">
        <div className="space-y-3">
          {placeKind && groups.length > 1 && (
            <div>
              <p className="m-0 mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-600">
                {placeKind.one.charAt(0).toUpperCase() + placeKind.one.slice(1)}
              </p>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label={`Show one ${placeKind.one}`}>
                <button
                  type="button"
                  aria-pressed={place === 'all'}
                  onClick={() => updateFilters({ category, field, place: 'all' })}
                  className={place === 'all' ? chipActive : chipIdle}
                >
                  All {placeKind.many}
                </button>
                {groups.map((g) => (
                  <button
                    key={g.key}
                    type="button"
                    aria-pressed={place === g.key}
                    onClick={() => updateFilters({ category, field, place: g.key }, true)}
                    className={place === g.key ? chipActive : chipIdle}
                  >
                    {g.heading}
                    <span className="ml-1.5 font-normal opacity-75">{g.rows.length}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {categoryOptions.length > 1 && (
            <div>
              <p className="m-0 mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-600">Category</p>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by institution category">
                <button
                  type="button"
                  aria-pressed={category === 'all'}
                  onClick={() => updateFilters({ category: 'all', field, place })}
                  className={category === 'all' ? chipActive : chipIdle}
                >
                  All categories
                </button>
                {categoryOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={category === opt.value}
                    onClick={() => updateFilters({ category: opt.value, field, place })}
                    className={category === opt.value ? chipActive : chipIdle}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {fieldOptions.length > 0 && (
            <div>
              <p className="m-0 mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-600">Field</p>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by academic field">
                <button
                  type="button"
                  aria-pressed={field === 'all'}
                  onClick={() => updateFilters({ category, field: 'all', place })}
                  className={field === 'all' ? chipActive : chipIdle}
                >
                  All fields
                </button>
                {fieldOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={field === opt.value}
                    onClick={() => updateFilters({ category, field: opt.value, place })}
                    className={field === opt.value ? chipActive : chipIdle}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-3">
          <p aria-live="polite" className="m-0 text-xs font-medium text-stone-600">
            Showing {visibleCount} of {totalCount} {totalCount === 1 ? 'university' : 'universities'}.
          </p>
          {(category !== 'all' || field !== 'all' || place !== 'all') && (
            <button
              type="button"
              onClick={() => updateFilters(allFilters)}
              className="rounded text-xs font-semibold text-forest-700 underline underline-offset-2 hover:text-forest-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-500"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {visibleCount === 0 && (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center">
          <p className="m-0 text-stone-700">
            {field !== 'all'
              ? 'No profile in this view has that field recorded yet.'
              : category !== 'all'
                ? 'No profile in this view has that category recorded yet.'
                : 'No university profiles are listed here yet.'}
          </p>
        </div>
      )}

      {list}
    </div>
  );
}
