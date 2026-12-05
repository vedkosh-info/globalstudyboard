import IntentLink from '@/components/IntentLink';

export interface PlaceLink {
  key: string;
  label: string;
  href: string;
  count: number;
}

/**
 * Place links to published directories or sections within the current directory.
 */
export function PlaceChips({ title, places }: { title: string; places: PlaceLink[] }) {
  if (places.length === 0) return null;
  return (
    <nav aria-label={title}>
      <h2 className="mb-3 font-sans text-sm font-semibold uppercase tracking-[0.18em] text-stone-600">
        {title}
      </h2>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
        {places.map((p) => {
          const PlaceAnchor = p.href.startsWith('#') ? 'a' : IntentLink;
          return (
            <li key={p.key} className="m-0">
              <PlaceAnchor
                href={p.href}
                className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-sm font-medium text-stone-700 no-underline transition-colors hover:border-forest-300 hover:text-forest-700"
              >
                {p.label}
                <span className="text-xs text-stone-600">{p.count}</span>
              </PlaceAnchor>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
