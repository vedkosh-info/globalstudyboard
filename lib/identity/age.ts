/**
 * Age rules (design doc §5.2), local to GlobalStudyBoard until @sites/auth ships.
 * The database (identity.age_status / is_member) is the real gate; this only
 * decides what the sign-in screen shows.
 *
 * TODO(sites-identity): replace with the shared package's age helpers.
 */
export type AgeCheck = 'adult' | 'needs_full_date' | 'minor' | 'invalid';

const IST_OFFSET_MS = 330 * 60 * 1000;

/** Today's date in India (IST), as y/m/d numbers. */
export function todayIST(now: Date = new Date()): { y: number; m: number; d: number } {
  const ist = new Date(now.getTime() + IST_OFFSET_MS);
  return { y: ist.getUTCFullYear(), m: ist.getUTCMonth() + 1, d: ist.getUTCDate() };
}

export function checkBirthYear(year: number, now: Date = new Date()): AgeCheck {
  const { y } = todayIST(now);
  if (!Number.isInteger(year) || year < y - 120 || year > y) return 'invalid';
  const diff = y - year;
  if (diff > 18) return 'adult';
  if (diff === 18) return 'needs_full_date';
  return 'minor';
}

function isRealDate(y: number, m: number, d: number): boolean {
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

/** Exact to the day in IST. 29 February birthdays become adults on 1 March in non-leap years. */
export function checkBirthDate(y: number, m: number, d: number, now: Date = new Date()): AgeCheck {
  if (!isRealDate(y, m, d)) return 'invalid';
  const today = todayIST(now);
  if (y > today.y || (y === today.y && (m > today.m || (m === today.m && d > today.d)))) return 'invalid';
  let birthdayM = m;
  let birthdayD = d;
  if (m === 2 && d === 29 && !isRealDate(today.y, 2, 29)) {
    birthdayM = 3;
    birthdayD = 1;
  }
  let age = today.y - y;
  if (today.m < birthdayM || (today.m === birthdayM && today.d < birthdayD)) age -= 1;
  return age >= 18 ? 'adult' : 'minor';
}

export function isoDate(y: number, m: number, d: number): string {
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}
