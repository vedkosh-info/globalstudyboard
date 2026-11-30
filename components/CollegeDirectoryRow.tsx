import { SPECIALIZATION_LABELS } from '@/lib/college-taxonomy';
import type { DirectoryRow } from '@/lib/college-directory';
import IntentLink from '@/components/IntentLink';

/** One scannable university row. Rendered by the client list in CollegeDirectory. */
export default function CollegeDirectoryRow({ row }: { row: DirectoryRow }) {
  const fields = row.fields ?? [];
  const visibleFields = fields.slice(0, 3);
  const extraFieldCount = fields.length - visibleFields.length;
  const tests = row.tests ?? [];

  return (
    <li id={`college-${row.slug}`} className="m-0 border-b border-stone-200 py-4 last:border-b-0">
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <IntentLink
            href={`/colleges/${row.slug}`}
            className="text-base font-semibold leading-snug text-ink no-underline transition-colors hover:text-forest-700"
          >
            {row.name}
          </IntentLink>
          <span className="mt-0.5 block text-sm text-stone-600 sm:mt-0 sm:ml-2.5 sm:inline">{row.place}</span>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
          <span className="rounded-full border border-stone-200 bg-stone-50 px-2.5 py-0.5 text-xs font-medium text-stone-700">
            {row.label}
          </span>
          {row.qs && (
            <span className="rounded-full border border-stone-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-stone-600">
              {row.qs}
            </span>
          )}
        </div>
      </div>
      {(visibleFields.length > 0 || tests.length > 0) && (
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {visibleFields.map((s) => (
            <span key={s} className="rounded-full bg-forest-50 px-2.5 py-0.5 text-xs font-medium text-forest-800">
              {SPECIALIZATION_LABELS[s]}
            </span>
          ))}
          {extraFieldCount > 0 && (
            <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600">
              +{extraFieldCount}
            </span>
          )}
          {tests.map((e) => (
            <span key={e} className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-700">
              {e}
            </span>
          ))}
        </div>
      )}
    </li>
  );
}
