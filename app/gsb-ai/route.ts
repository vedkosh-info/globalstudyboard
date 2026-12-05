import { NextResponse } from 'next/server';

/**
 * The old Ask URL. Query strings such as /gsb-ai?q=... are not forwarded:
 * each one would become a separate /ask?q= URL, and robots.txt blocks those,
 * so Google could never record the move. Every old URL lands on /ask.
 */
function redirectToAsk(request: Request): NextResponse {
  const url = new URL(request.url);
  url.pathname = '/ask';
  url.search = '';
  url.hash = '';
  return NextResponse.redirect(url, 308);
}

export function GET(request: Request): NextResponse {
  return redirectToAsk(request);
}

export function HEAD(request: Request): NextResponse {
  return redirectToAsk(request);
}
