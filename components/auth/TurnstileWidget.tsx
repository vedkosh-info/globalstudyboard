'use client';

/**
 * Cloudflare Turnstile security check for the sign-in form.
 *
 * The shared sign-in project has CAPTCHA protection switched on (Supabase Auth →
 * Attack Protection), so every email sign-in request must carry a fresh Turnstile
 * token or Supabase answers "captcha_failed". With no site key set, this renders
 * nothing and no token is sent (the old, single-site sign-in).
 *
 * Tokens are single use: bump `resetKey` after every attempt to get a new one.
 * `interaction-only` keeps the widget invisible unless Cloudflare wants a click.
 * The site key's allowed hostnames (Cloudflare dashboard) must include every
 * host this form runs on, or the widget fails and no token arrives.
 */
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { TURNSTILE_SITE_KEY } from '@/lib/supabase/config';

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

type TurnstileOptions = {
  sitekey: string;
  callback: (token: string) => void;
  'error-callback'?: () => void;
  'expired-callback'?: () => void;
  theme?: 'light';
  size?: 'flexible';
  appearance?: 'interaction-only';
};

declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, opts: TurnstileOptions) => string; remove: (id: string) => void };
  }
}

type Props = { onToken: (token: string) => void; resetKey?: number };

export default function TurnstileWidget({ onToken, resetKey = 0 }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const tokenRef = useRef(onToken);
  tokenRef.current = onToken;

  useEffect(() => {
    // The script may already be on the page from an earlier visit to this form.
    if (window.turnstile) setReady(true);
  }, []);

  useEffect(() => {
    const box = boxRef.current;
    const api = window.turnstile;
    if (!TURNSTILE_SITE_KEY || !ready || !box || !api) return;
    let id: string | null = null;
    try {
      id = api.render(box, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: (token) => tokenRef.current(token),
        'error-callback': () => tokenRef.current(''),
        'expired-callback': () => tokenRef.current(''),
        theme: 'light',
        size: 'flexible',
        appearance: 'interaction-only',
      });
    } catch {
      tokenRef.current('');
    }
    return () => {
      if (id) {
        try {
          api.remove(id);
        } catch {
          /* already removed */
        }
      }
    };
  }, [ready, resetKey]);

  if (!TURNSTILE_SITE_KEY) return null;
  return (
    <>
      <Script src={SCRIPT_SRC} strategy="afterInteractive" onReady={() => setReady(true)} onError={() => tokenRef.current('')} />
      <div ref={boxRef} className="mt-3 empty:mt-0" aria-label="Security check" />
    </>
  );
}
