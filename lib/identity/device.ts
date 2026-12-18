'use client';

/**
 * Device-only memory for the sign-in screen (design doc §5.1). Nothing here is
 * sent to a server and no cookie is set.
 * - "returning": this device has signed in before (never the year itself).
 * - "age block": an under-18 answer blocks a new attempt for 24 hours.
 * - "pending birth": the year (and optional date) held for the Google round trip,
 *   in session storage only, cleared once saved.
 */
const RETURNING_KEY = 'gsb-id-returning';
const BLOCK_KEY = 'gsb-id-age-block';
const PENDING_KEY = 'gsb-id-pending-birth';
const BLOCK_MS = 24 * 60 * 60 * 1000;

function safe<T>(fn: () => T, fallback: T): T {
  try {
    return fn();
  } catch {
    return fallback;
  }
}

export function isReturningDevice(): boolean {
  return safe(() => window.localStorage.getItem(RETURNING_KEY) === '1', false);
}

export function markReturningDevice(): void {
  safe(() => window.localStorage.setItem(RETURNING_KEY, '1'), undefined);
}

export function isAgeBlocked(): boolean {
  return safe(() => {
    const until = Number(window.localStorage.getItem(BLOCK_KEY) ?? 0);
    if (until > Date.now()) return true;
    if (until) window.localStorage.removeItem(BLOCK_KEY);
    return false;
  }, false);
}

export function blockAgeAttempts(): void {
  safe(() => window.localStorage.setItem(BLOCK_KEY, String(Date.now() + BLOCK_MS)), undefined);
}

export type PendingBirth = { birthYear: number; birthDate?: string };

export function holdPendingBirth(value: PendingBirth): void {
  safe(() => window.sessionStorage.setItem(PENDING_KEY, JSON.stringify(value)), undefined);
}

export function takePendingBirth(): PendingBirth | null {
  return safe(() => {
    const raw = window.sessionStorage.getItem(PENDING_KEY);
    window.sessionStorage.removeItem(PENDING_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PendingBirth;
    return Number.isInteger(parsed.birthYear) ? parsed : null;
  }, null);
}

export function hasPendingBirth(): boolean {
  return safe(() => Boolean(window.sessionStorage.getItem(PENDING_KEY)), false);
}
