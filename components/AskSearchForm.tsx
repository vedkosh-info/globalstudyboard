'use client';

import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { useRegion } from '@/components/RegionProvider';
import { DEFAULT_REGION, getRegionBySlug } from '@/lib/regions';

export default function AskSearchForm() {
  const { region, setPageRegion } = useRegion();
  const [query, setQuery] = useState('');
  const [hint, setHint] = useState<typeof region>(null);

  useEffect(() => {
    function readPrefill() {
      const fragment = new URLSearchParams(window.location.hash.slice(1));
      const legacy = new URLSearchParams(window.location.search);
      const destination = fragment.get('region') ?? legacy.get('region');
      setQuery((fragment.get('q') ?? legacy.get('q') ?? '').slice(0, 200));
      setHint(getRegionBySlug(destination ?? '')?.slug ?? null);
    }

    readPrefill();
    window.addEventListener('hashchange', readPrefill);
    window.addEventListener('popstate', readPrefill);
    return () => {
      window.removeEventListener('hashchange', readPrefill);
      window.removeEventListener('popstate', readPrefill);
    };
  }, []);

  useEffect(() => {
    setPageRegion(hint);
    return () => setPageRegion(null);
  }, [hint, setPageRegion]);

  return (
    <form action="/search" role="search" aria-label="Search GlobalStudyBoard guides" className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
      <label htmlFor="ask-search" className="block font-semibold text-ink">What are you looking for?</label>
      <p id="ask-search-hint" className="mb-3 mt-1 text-sm text-stone-600">
        Use a few keywords, such as “SAT” or “student visa”.
      </p>
      <input type="hidden" name="region" value={region ?? hint ?? DEFAULT_REGION} />
      <div className="flex flex-wrap gap-3">
        <input
          id="ask-search"
          name="q"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-describedby="ask-search-hint"
          className="min-h-12 min-w-0 flex-1 rounded-xl border border-stone-400 px-3 text-base text-ink focus-visible:outline-2 focus-visible:outline-forest-700"
          maxLength={200}
          required
        />
        <button className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-forest-700 px-4 text-base font-semibold text-white hover:bg-forest-800" type="submit">
          <Search className="h-4 w-4" aria-hidden="true" />
          Search
        </button>
      </div>
    </form>
  );
}
