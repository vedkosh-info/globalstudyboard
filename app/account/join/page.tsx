import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { pageMetadata } from '@/lib/seo';
import { SHARED_IDENTITY_ENABLED } from '@/lib/identity/config';
import JoinClient from './JoinClient';

export const metadata: Metadata = pageMetadata({
  title: 'Join GlobalStudyBoard',
  description: 'Confirm your account details and join GlobalStudyBoard.',
  path: '/account/join',
  robots: { index: false, follow: false },
});

/**
 * Join screen for the shared account system (sites-identity design §11.4): age
 * check, then one required consent against the notice version the server
 * returns. Members with current consent pass straight through. A static shell;
 * absent (404) while NEXT_PUBLIC_SHARED_IDENTITY is off.
 */
export default function JoinPage() {
  if (!SHARED_IDENTITY_ENABLED) notFound();
  return (
    <div className="mx-auto max-w-md">
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-editorial text-ink mb-5">Join GlobalStudyBoard</h1>
      <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-stone-200" />}>
        <JoinClient />
      </Suspense>
    </div>
  );
}
