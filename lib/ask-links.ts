import type { RegionSlug } from '@/lib/regions';

/** Keep prefilled links on a single canonical URL and out of search indexing. */
export function askHref(opts: { q?: string; region?: RegionSlug | string } = {}): string {
  const params = new URLSearchParams();
  if (opts.q?.trim()) params.set('q', opts.q.trim());
  if (opts.region) params.set('region', opts.region);
  const fragment = params.toString();
  return fragment ? `/ask#${fragment}` : '/ask';
}
