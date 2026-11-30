import type { RegionSlug } from '@/lib/regions';

/**
 * Region flag — renders identically on every platform. (Emoji flags like 🇺🇸 do
 * NOT render on Windows, which ships no flag font and shows the country-code
 * letters instead.)
 *
 * The artwork is a static, same-origin SVG file in /public/flags (generated
 * once from `country-flag-icons/react/3x2`, the component this used to render
 * inline). Inline, every flag was paid for twice on every page — in the HTML
 * and again in the RSC payload — and a page can carry 20+ flags, so a static
 * file the browser caches once is several KB lighter per page with the same
 * picture. Decorative only: `alt=""` + `aria-hidden` (as before). width/height
 * give the 3:2 box before the file arrives, so there is no layout shift.
 * Cached immutable via next.config.js `headers()` — if the art ever changes,
 * publish it under a new file name rather than editing a file in place.
 *
 * Pass a Tailwind height (`h-4`, `h-5`, …); width is derived from the 3:2 box.
 */
const FLAG_FILE: Record<RegionSlug, string> = {
  usa: 'US',
  canada: 'CA',
  'uk-ireland': 'GB',
  europe: 'EU',
  'australia-nz': 'AU',
  russia: 'RU',
  'middle-east': 'AE',
  india: 'IN',
  'east-southeast-asia': 'JP',
};

export default function RegionFlag({
  slug,
  className = 'h-4',
}: {
  slug: RegionSlug;
  className?: string;
}) {
  const code = FLAG_FILE[slug];
  if (!code) return null;
  return (
    <span aria-hidden="true" className={`gsb-flag ${className}`}>
      {/* Plain <img> on purpose: a 0.2–1.5 KB static SVG gains nothing from next/image. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/flags/${code}.svg`} alt="" width={3} height={2} decoding="async" className="h-full w-auto" />
    </span>
  );
}
