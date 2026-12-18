'use client';

import Link from 'next/link';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useRegion } from '@/components/RegionProvider';
import { useAudience } from '@/components/AudienceProvider';
import { safeNextPath } from '@/lib/security/safe-next';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { clearLocalAuthCookies } from '@/lib/supabase/config';
import { ensureProfile } from '@/lib/supabase/profile';
import { announceAuthChanged } from '@/lib/auth-events';
import { CONTACT_EMAIL } from '@/lib/site-meta';
import { checkBirthDate, checkBirthYear, isoDate } from '@/lib/identity/age';
import { completeProfile, getAccountStatus, joinSite } from '@/lib/identity/client';
import { JOIN_OPTIONAL_CONSENTS, NOTICE_VERSION } from '@/lib/identity/config';
import { FULL_DATE_PROMPT, UNDER_18_MESSAGE } from '@/lib/identity/strings';
import { blockAgeAttempts, markReturningDevice, takePendingBirth } from '@/lib/identity/device';

type View = 'loading' | 'profile' | 'join' | 'minor' | 'error';

const CARD = 'rounded-2xl border border-stone-200 bg-white p-5 sm:p-6';
const INPUT =
  'mt-1.5 w-full rounded-xl border border-stone-450 bg-white px-3 py-2.5 font-sans text-base sm:text-sm text-stone-800 placeholder:text-stone-500 focus:border-forest-600 focus:outline-none';
const LABEL = 'block text-xs font-semibold text-stone-700 uppercase tracking-wide';
const PRIMARY =
  'mt-4 w-full rounded-xl bg-forest-700 text-cream-50 text-sm font-medium py-2.5 hover:bg-forest-800 disabled:bg-stone-200 disabled:text-stone-500 disabled:cursor-not-allowed';
const LINK = 'font-semibold text-forest-800 underline underline-offset-2';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/**
 * After every sign-in on the shared login: confirm age (design §5.1), then the
 * Join screen (§11.4). A member with current consent goes straight on to the
 * page they came from. The GSB profile row (display name, destination, view)
 * is created after joining, because RLS needs the membership first.
 */
export default function JoinClient() {
  const params = useSearchParams();
  const uid = useId();
  const { region } = useRegion();
  const { chosenAudience } = useAudience();
  const [view, setView] = useState<View>('loading');
  const [needDate, setNeedDate] = useState(false);
  const [year, setYear] = useState('');
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [optional, setOptional] = useState<string[]>([]);
  const [noticeVersion, setNoticeVersion] = useState(NOTICE_VERSION);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const headingRef = useRef<HTMLHeadingElement>(null);
  const prefs = useRef({ region, chosenAudience });
  prefs.current = { region, chosenAudience };

  const next = () => safeNextPath(params.get('next'), window.location.origin);

  /** Member: make sure the GSB profile exists, then go on. */
  const finish = useCallback(async () => {
    const client = getSupabaseBrowserClient();
    const { data } = (await client?.auth.getUser()) ?? { data: { user: null } };
    if (client && data.user) {
      try {
        await ensureProfile(client, data.user, {
          preferredRegion: prefs.current.region,
          preferredAudience: prefs.current.chosenAudience,
          consentVersion: null,
        });
      } catch {
        // Not fatal: /account retries on load.
      }
    }
    announceAuthChanged();
    window.location.replace(next());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toMinor = useCallback(async () => {
    blockAgeAttempts();
    await getSupabaseBrowserClient()?.auth.signOut({ scope: 'local' }).catch(() => undefined);
    clearLocalAuthCookies();
    setView('minor');
  }, []);

  const route = useCallback(async (): Promise<void> => {
    const status = await getAccountStatus();
    setNoticeVersion(status.noticeVersion);
    if (status.ageStatus === 'minor') return toMinor();
    if (status.ageStatus !== 'adult') {
      const pending = takePendingBirth();
      if (pending) {
        try {
          await completeProfile(pending.birthYear, pending.birthDate);
        } catch (e) {
          if (e instanceof Error && e.message.includes('under_18')) return toMinor();
          throw e;
        }
        return route();
      }
      setNeedDate(status.ageStatus === 'needs_full_date');
      setView('profile');
      return;
    }
    if (status.member) return finish();
    setView('join');
  }, [toMinor, finish]);

  useEffect(() => {
    const client = getSupabaseBrowserClient();
    if (!client) {
      setView('error');
      return;
    }
    void client.auth.getUser().then(async ({ data }) => {
      if (!data.user) {
        window.location.replace(`/login?next=${encodeURIComponent(next())}`);
        return;
      }
      markReturningDevice();
      try {
        await route();
      } catch {
        setView('error');
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route]);

  // Move focus to each step's heading as it appears (WCAG 2.4.3).
  useEffect(() => {
    if (view !== 'loading') headingRef.current?.focus();
  }, [view]);

  async function saveProfile() {
    setError('');
    const y = Number(year);
    const byYear = /^\d{4}$/.test(year) ? checkBirthYear(y) : 'invalid';
    if (byYear === 'invalid') return setError('Enter your year of birth as four digits.');
    if (byYear === 'minor') return toMinor();
    let birthDate: string | undefined;
    if (byYear === 'needs_full_date' || needDate) {
      if (!day || !month) {
        setNeedDate(true);
        return setError(FULL_DATE_PROMPT);
      }
      const byDate = checkBirthDate(y, Number(month), Number(day));
      if (byDate === 'invalid') return setError('Enter a real date of birth.');
      if (byDate === 'minor') return toMinor();
      birthDate = isoDate(y, Number(month), Number(day));
    }
    setBusy(true);
    try {
      await completeProfile(y, birthDate);
      await route();
    } catch (e) {
      const message = e instanceof Error ? e.message : '';
      if (message.includes('under_18')) return toMinor();
      setError(/birth_date/.test(message) ? 'Enter a real date of birth.' : 'That could not be saved. Please try again.');
    }
    setBusy(false);
  }

  async function join() {
    if (!agreed || busy) return;
    setBusy(true);
    setError('');
    try {
      await joinSite(noticeVersion, optional);
      await finish();
    } catch (e) {
      const message = e instanceof Error ? e.message : '';
      setBusy(false);
      // The notice changed while this page was open: reload the status and version.
      const reload = () => void route().catch(() => setView('error'));
      if (message.includes('stale_notice_version')) return reload();
      if (message.includes('age_minor')) return void toMinor();
      if (message.includes('age_')) return reload();
      setError(
        message.includes('signups_closed') || message.includes('site_not_ready')
          ? 'New accounts are paused for the moment. Every guide and page still works without one.'
          : `Joining did not work. Please try again, or e-mail ${CONTACT_EMAIL}.`,
      );
    }
  }

  const status = error ? (
    <p role="status" className="mt-3 text-sm font-medium text-red-600">
      {error}
    </p>
  ) : null;

  if (view === 'loading') return <div className="h-40 animate-pulse rounded-2xl bg-stone-200" />;

  if (view === 'minor' || view === 'error') {
    return (
      <div className={CARD} role="status">
        <h2 ref={headingRef} tabIndex={-1} className="sr-only outline-none">
          {view === 'minor' ? 'Accounts are for adults' : 'Sign-in unavailable'}
        </h2>
        <p className="text-sm text-stone-800 leading-relaxed">
          {view === 'minor' ? UNDER_18_MESSAGE : 'Sign-in is not available right now. Every guide and page still works without an account.'}
        </p>
        <Link href="/guides" className="mt-4 inline-flex rounded-xl bg-forest-700 px-4 py-2 text-sm font-medium text-cream-50 hover:bg-forest-800">
          Browse the guides
        </Link>
      </div>
    );
  }

  if (view === 'profile') {
    return (
      <div className={CARD}>
        <h2 ref={headingRef} tabIndex={-1} className="font-display text-lg text-forest-800 outline-none">
          Confirm your year of birth
        </h2>
        <p className="mt-1 text-sm text-stone-700 leading-relaxed">Accounts are for adults (18+). We use it only to check that.</p>
        {status}
        <label htmlFor={`${uid}-year`} className={`mt-4 ${LABEL}`}>
          Year of birth
        </label>
        <input
          id={`${uid}-year`}
          inputMode="numeric"
          autoComplete="bday-year"
          placeholder="YYYY"
          value={year}
          onChange={(e) => setYear(e.target.value.replace(/\D/g, '').slice(0, 4))}
          className={INPUT}
        />
        {needDate && (
          <fieldset className="mt-4">
            <legend className={LABEL}>Date of birth</legend>
            <div className="mt-1.5 flex gap-2">
              <input
                aria-label="Day"
                inputMode="numeric"
                autoComplete="bday-day"
                placeholder="DD"
                value={day}
                onChange={(e) => setDay(e.target.value.replace(/\D/g, '').slice(0, 2))}
                className={`${INPUT} mt-0 w-20`}
              />
              <select aria-label="Month" autoComplete="bday-month" value={month} onChange={(e) => setMonth(e.target.value)} className={`${INPUT} mt-0 flex-1`}>
                <option value="">Month</option>
                {MONTHS.map((m, i) => (
                  <option key={m} value={String(i + 1)}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </fieldset>
        )}
        <button type="button" onClick={() => void saveProfile()} aria-busy={busy || undefined} disabled={busy} className={PRIMARY}>
          {busy ? 'Saving…' : 'Continue'}
        </button>
      </div>
    );
  }

  return (
    <div className={CARD}>
      <h2 ref={headingRef} tabIndex={-1} className="font-display text-lg text-forest-800 outline-none">
        One last step
      </h2>
      <p className="mt-1 text-sm text-stone-700 leading-relaxed">
        GlobalStudyBoard uses one sign-in account shared with other sites run by the same operator, Bcode8 AI Labs. Joining
        lets GlobalStudyBoard keep your saved pages and tool records. The other sites never see that you joined.
      </p>
      {status}
      <label className="mt-4 flex items-start gap-2 text-sm text-stone-800 leading-relaxed">
        <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-forest-700" />
        <span>
          I am 18 or older, and I agree to GlobalStudyBoard&rsquo;s{' '}
          <Link className={LINK} href="/terms">
            Terms of Use
          </Link>{' '}
          and{' '}
          <Link className={LINK} href="/privacy">
            Privacy Policy
          </Link>{' '}
          (version {noticeVersion}).
        </span>
      </label>
      {JOIN_OPTIONAL_CONSENTS.map((item) => (
        <label key={item.purpose} className="mt-3 flex items-start gap-2 text-sm text-stone-700">
          <input
            type="checkbox"
            checked={optional.includes(item.purpose)}
            onChange={(e) => setOptional((list) => (e.target.checked ? [...list, item.purpose] : list.filter((p) => p !== item.purpose)))}
            className="mt-0.5 h-4 w-4 shrink-0 accent-forest-700"
          />
          <span>{item.label} (optional)</span>
        </label>
      ))}
      <button type="button" onClick={() => void join()} aria-busy={busy || undefined} disabled={busy || !agreed} className={PRIMARY}>
        {busy ? 'Joining…' : 'Join GlobalStudyBoard'}
      </button>
    </div>
  );
}
