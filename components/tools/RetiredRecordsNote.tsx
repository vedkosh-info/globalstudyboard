import { REGION_SLUGS } from '@/lib/regions';

const COVERED = new Set<string>(REGION_SLUGS);

/**
 * Records saved for a destination this site no longer covers (India moved to
 * bharatgrad.com) stay in the student's account and data download. Say so
 * rather than letting them vanish from the tool without a word.
 */
export default function RetiredRecordsNote({ regions, noun }: { regions: readonly string[]; noun: [one: string, many: string] }) {
  const n = regions.filter((region) => !COVERED.has(region)).length;
  if (n === 0) return null;
  return (
    <p className="m-0 mt-1 text-sm text-stone-700">
      {n} {n === 1 ? `${noun[0]} you saved for India is` : `${noun[1]} you saved for India are`} still in your account. This tool no longer covers India, so{' '}
      <a href="/account?tab=data" className="font-semibold text-forest-700">download your data</a> to see {n === 1 ? 'it' : 'them'}.
    </p>
  );
}
