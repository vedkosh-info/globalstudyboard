'use client';

import IntentLink from '@/components/IntentLink';

/**
 * One university card on a destination's field-of-study page, as compact plain
 * data. The list renders in a client component so the page's React payload
 * carries these records once, not every card's markup a second time: the
 * largest pages passed 1 MB, the size above which Bing may not read a page in
 * full. The cards themselves are still in the static HTML.
 */
export interface FieldCollegeCard {
  slug: string;
  name: string;
  qs?: string;
  meta: string;
  /** [unit name, official URL] */
  units: Array<[string, string]>;
  exams: string[];
}

export default function FieldCollegeCards({ cards }: { cards: FieldCollegeCard[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {cards.map((c) => (
        <article
          key={c.slug}
          className="flex flex-col rounded-2xl border border-stone-200 bg-white p-5"
        >
          <div className="mb-1 flex items-start justify-between gap-3">
            <h3 className="m-0 font-display text-lg font-bold leading-snug text-ink">
              <IntentLink
                href={`/colleges/${c.slug}`}
                className="text-ink no-underline hover:text-forest-700"
              >
                {c.name}
              </IntentLink>
            </h3>
            {c.qs && (
              <span className="shrink-0 text-[11px] font-semibold text-stone-500">{c.qs}</span>
            )}
          </div>
          <p className="m-0 mb-3 text-xs text-stone-500">{c.meta}</p>

          {c.units.length > 0 && (
            <div className="mb-3 rounded-xl bg-cream-50/70 px-3.5 py-2.5">
              <p className="m-0 mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                Official {c.units.length === 1 ? 'unit' : 'units'}
              </p>
              <ul className="m-0 list-none space-y-1 p-0 text-xs leading-relaxed text-stone-800">
                {c.units.map(([name, url]) => (
                  <li key={name}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block min-h-6 py-0.5 font-medium text-forest-700 underline decoration-stone-300 underline-offset-2 hover:text-forest-800"
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {c.exams.length > 0 && (
            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-3">
              <div className="flex flex-wrap gap-1.5">
                {c.exams.map((ex) => (
                  <span
                    key={ex}
                    className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-medium text-stone-700"
                  >
                    {ex}
                  </span>
                ))}
              </div>
              <IntentLink
                href={`/colleges/${c.slug}`}
                className="shrink-0 text-xs font-semibold text-forest-700 no-underline hover:text-forest-800"
              >
                Profile →
              </IntentLink>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
