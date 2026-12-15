"use client";

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ChevronDown, Clock, Trash2 } from 'lucide-react';
import { useHistory, type HistoryItem } from '@/hooks/useHistory';
import IntentLink from '@/components/IntentLink';

function pathType(path: string): string {
  if (path.startsWith('/colleges')) return 'University';
  if (path.startsWith('/exams')) return 'Exam';
  if (path.startsWith('/guides')) return 'Guide';
  if (path.startsWith('/scholarships')) return 'Scholarship';
  if (path.startsWith('/regions')) return 'Destination';
  if (path.startsWith('/tools')) return 'Tool';
  if (path.startsWith('/ask')) return 'Ask GSB';
  return 'Page';
}

function relativeTime(ts: number): string {
  const sec = Math.floor((Date.now() - ts) / 1000);
  if (sec < 60) return 'just now';
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min} min ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const days = Math.floor(hr / 24);
  return days === 1 ? 'yesterday' : `${days} days ago`;
}

function getPageTitle(): string {
  if (typeof document === 'undefined') return '';
  const h1 = document.querySelector('h1');
  if (h1?.textContent) return h1.textContent.trim().substring(0, 80);
  const title = document.title.replace(/\s*[·|–—]\s*GlobalStudyBoard.*$/i, '').trim();
  return title || 'Page';
}

/**
 * "Recently viewed" — a footer section on every page, collapsed by default
 * (December 2026; it replaces the slide-in drawer the quick-links dock used to
 * open). The list lives in localStorage on this device only (hooks/useHistory,
 * disclosed on /cookies) and never records the account pages.
 *
 * A native <details>: closed by default, keyboard-operable, and its links are
 * not rendered while it is closed, so IntentLink prefetches nothing until the
 * visitor opens it. The list loads after hydration, so the server HTML is the
 * same on every page.
 */
export default function RecentPages() {
  const pathname = usePathname();
  const { history, addToHistory, clearHistory } = useHistory();
  const [cleared, setCleared] = useState(false);
  const [, setTick] = useState(0);
  const [open, setOpen] = useState(false);

  // Record the visit after each navigation.
  useEffect(() => {
    if (!pathname || pathname === '/') return;
    // Account surfaces are per-person and noindex: never list them.
    if (/^\/(login|account|admin|auth)(\/|$)/.test(pathname)) return;
    const title = getPageTitle();
    if (title) addToHistory(pathname, title);
  }, [pathname, addToHistory]);

  // Keep "x min ago" current while the section is open.
  useEffect(() => {
    if (!open) return;
    const id = setInterval(() => setTick((t) => t + 1), 60_000);
    return () => clearInterval(id);
  }, [open]);

  const items = history.filter((p: HistoryItem) => p.path !== '/');

  const handleClear = () => {
    clearHistory();
    setCleared(true);
    window.setTimeout(() => setCleared(false), 2000);
  };

  return (
    <details
      className="group mb-6 rounded-lg border border-forest-700 bg-forest-800/40"
      onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-5 py-3 text-sm font-semibold text-cream-50/90 hover:text-cream-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream-50 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2">
          <Clock className="h-4 w-4" aria-hidden="true" />
          Recently viewed
          {items.length > 0 && (
            <span className="text-xs font-normal text-cream-50/60">({items.length})</span>
          )}
        </span>
        <ChevronDown
          className="h-4 w-4 transition-transform group-open:rotate-180 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </summary>

      <div className="border-t border-forest-700 px-5 pb-4 pt-3">
        {items.length > 0 ? (
          <>
            <ul className="grid list-none gap-x-6 gap-y-1 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <li key={item.path} className="min-w-0">
                  <IntentLink
                    href={item.path}
                    aria-current={pathname === item.path ? 'page' : undefined}
                    className="block rounded px-1 py-1.5 no-underline hover:bg-forest-800"
                  >
                    <span className="block truncate text-sm text-cream-50/90">{item.title}</span>
                    <span className="block text-[11px] uppercase tracking-wide text-cream-50/60">
                      {pathType(item.path)}
                      {pathname === item.path
                        ? ' · this page'
                        : item.visitedAt > 0
                          ? ` · ${relativeTime(item.visitedAt)}`
                          : ''}
                    </span>
                  </IntentLink>
                </li>
              ))}
            </ul>
            <p className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-cream-50/60">
              <span>Saved on this device only.</span>
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex min-h-11 items-center gap-1.5 border-0 bg-transparent px-0 text-cream-50/80 underline underline-offset-4 hover:text-cream-50"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Clear list
              </button>
            </p>
          </>
        ) : (
          <p className="text-sm text-cream-50/70" role="status">
            {cleared ? 'List cleared.' : 'Pages you open will appear here. Saved on this device only.'}
          </p>
        )}
      </div>
    </details>
  );
}
