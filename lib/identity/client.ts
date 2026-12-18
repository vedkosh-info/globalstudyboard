'use client';

/**
 * Thin browser adapter for the shared identity functions (design doc §4, §5, §7).
 * Each call names one user-callable function in the identity schema.
 *
 * TODO(sites-identity): replace this file with the @sites/auth client helpers once
 * the package is published and applied. Do not copy its internals here. The function
 * names and arguments below match sites-identity 0001_identity.sql (checked on
 * 17 Dec 2026, before it was committed or applied); re-check when it is pinned.
 */
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { IDENTITY_SITE_ID, NOTICE_VERSION } from './config';

export type AgeStatus = 'adult' | 'needs_full_date' | 'minor' | 'missing';
export type AccountStatus = { ageStatus: AgeStatus; member: boolean; noticeVersion: string };

function identity() {
  const client = getSupabaseBrowserClient();
  if (!client) throw new Error('unavailable');
  // TODO(sites-identity): the package decides how identity functions are reached
  // (an exposed schema or public wrappers). This is the one place to change.
  return client.schema('identity');
}

/** Shape returned by identity.touch_site (sites-identity 0001_identity.sql). */
type TouchResult = {
  membership?: 'active' | 'left' | 'suspended' | 'pending_guardian' | 'none';
  age_status?: AgeStatus;
  member?: boolean;
  needs_consent?: boolean;
  notice_version?: string;
};

/**
 * Age, membership and consent in one call. touch_site also records the visit
 * (last_seen_at) and binds the session to this site; it is called once per
 * sign-in, never per page.
 */
export async function getAccountStatus(): Promise<AccountStatus> {
  const { data, error } = await identity().rpc('touch_site', { p_site: IDENTITY_SITE_ID });
  if (error) throw new Error(error.message);
  const t = (data ?? {}) as TouchResult;
  return {
    ageStatus: t.age_status ?? 'missing',
    member: t.member === true && t.needs_consent !== true,
    noticeVersion: t.notice_version ?? NOTICE_VERSION,
  };
}

export async function completeProfile(birthYear: number, birthDate?: string): Promise<void> {
  const { error } = await identity().rpc('complete_profile', {
    p_birth_year: birthYear,
    p_birth_date: birthDate ?? null,
  });
  if (error) throw new Error(error.message);
}

/** The server refuses any version but its current one, so pass the one touch_site returned. */
export async function joinSite(noticeVersion: string, optional: string[]): Promise<void> {
  const { error } = await identity().rpc('join_site', {
    p_site: IDENTITY_SITE_ID,
    p_notice_version: noticeVersion,
    p_optional: optional,
  });
  if (error) throw new Error(error.message);
}
