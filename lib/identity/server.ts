/**
 * Thin server adapter for the shared identity flow (design §5.1, §7). Route
 * handlers only (it is handed clients from lib/supabase/server.ts).
 *
 * TODO(sites-identity): replace with @sites/auth (makeAuthCallback, leave and
 * delete helpers) once the package is released. Do not copy its internals here.
 */
import type { SupabaseClient } from '@supabase/supabase-js';
import { IDENTITY_SITE_ID } from './config';

/**
 * Records the visit and binds this login session to GSB (so the access-token
 * `sites` claim names only GSB). Called once per sign-in, never per page.
 */
export async function touchSite(client: SupabaseClient): Promise<void> {
  const { error } = await client.schema('identity').rpc('touch_site', { p_site: IDENTITY_SITE_ID });
  if (error) console.error('[identity] touch_site failed', error.code ?? '');
}

export type LeaveResult = { ok: false } | { ok: true; accountDeletionAfter: string | null };

/**
 * Leave GlobalStudyBoard only, in the caller's own name (cookie-bound client):
 * membership becomes "left" and globalstudyboard.erase_user runs in the same
 * transaction. When it was the user's last site, leave_site returns
 * account_deletion_after: the whole account is deleted after that date unless
 * they join a site again.
 */
export async function leaveSite(client: SupabaseClient): Promise<LeaveResult> {
  const { data, error } = await client.schema('identity').rpc('leave_site', { p_site: IDENTITY_SITE_ID });
  if (error) {
    console.error('[identity] leave_site failed', error.code ?? '');
    return { ok: false };
  }
  const after = (data as { account_deletion_after?: string | null } | null)?.account_deletion_after ?? null;
  return { ok: true, accountDeletionAfter: after };
}

/**
 * Delete the whole account on every site (design §7): every site's erase
 * function runs first (identity.erase_all_sites, service role only), then the
 * auth user is deleted, which cascades through identity.
 */
export async function deleteWholeAccount(service: SupabaseClient, userId: string): Promise<boolean> {
  const erased = await service.schema('identity').rpc('erase_all_sites', { p_uid: userId });
  if (erased.error) {
    console.error('[identity] erase_all_sites failed', erased.error.code ?? '');
    return false;
  }
  const { error } = await service.auth.admin.deleteUser(userId);
  if (error) console.error('[identity] delete user failed');
  return !error;
}

/** The account record as GSB may see it (membership, consents, history for GSB only; design D8). */
export async function myAccountForSite(client: SupabaseClient): Promise<unknown> {
  const { data, error } = await client.schema('identity').rpc('my_account', { p_site: IDENTITY_SITE_ID });
  if (error) throw new Error('identity_export_failed');
  return data;
}
