const isDev = process.env.NODE_ENV !== 'production';

/**
 * Indian college content moved to bharatgrad.com, a separate site. Every old
 * address forwards permanently to its page there. The slugs are grouped into
 * patterns: Vercel allows about 1,000 redirect rules and 4,096 characters each.
 */
const BHARATGRAD = 'https://www.bharatgrad.com';
// eslint-disable-next-line @typescript-eslint/no-require-imports -- this config is CommonJS
const moved = require('./lib/bharatgrad-moved.json');
const movedRedirects = Object.entries(moved).flatMap(([type, slugs]) => {
  const groups = [[]];
  for (const slug of slugs) {
    if (groups.at(-1).join('|').length + slug.length > 3500) groups.push([]);
    groups.at(-1).push(slug);
  }
  return groups.map((group) => ({
    source: `/${type}/:slug(${group.join('|')})`,
    destination: `${BHARATGRAD}/${type}/:slug`,
    permanent: true,
  }));
});
const bharatGradRedirects = [
  ...movedRedirects,
  { source: '/regions/india', destination: BHARATGRAD, permanent: true },
  { source: '/regions/india/universities', destination: `${BHARATGRAD}/colleges`, permanent: true },
  { source: '/regions/india/universities/:place*', destination: `${BHARATGRAD}/states/:place*`, permanent: true },
  { source: '/regions/india/track/:track', destination: `${BHARATGRAD}/explore/:track`, permanent: true },
  { source: '/regions/india/fields/:field', destination: `${BHARATGRAD}/fields/:field`, permanent: true },
  { source: '/regions/india/:section(calendar|exams|guides|scholarships)', destination: `${BHARATGRAD}/:section`, permanent: true },
  { source: '/regions/india/:rest*', destination: BHARATGRAD, permanent: true },
  // First-release /colleges/india/* addresses, sent straight to the final page.
  { source: '/colleges/india/iits', destination: `${BHARATGRAD}/guides/list-of-all-iits-in-india`, permanent: true },
  { source: '/colleges/india/iims', destination: `${BHARATGRAD}/guides/top-iims-in-india-list`, permanent: true },
  { source: '/colleges/india/nlus', destination: `${BHARATGRAD}/guides/list-of-national-law-universities`, permanent: true },
  { source: '/colleges/india/aiims', destination: `${BHARATGRAD}/colleges/aiims-delhi`, permanent: true },
  { source: '/colleges/india/:slug*', destination: `${BHARATGRAD}/colleges`, permanent: true },
];

// CSP for a statically-generated site (do NOT switch to a nonce here).
// Every page on GlobalStudyBoard is statically prerendered for speed/SEO/cost.
// A per-request nonce CANNOT coexist with static HTML: the nonce in the CSP
// header is regenerated each request, but the prerendered <script> tags are
// baked once at build time with no nonce — so a nonce + 'strict-dynamic' policy
// blocks 100% of the page's own scripts (external chunks AND inline hydration),
// React never hydrates, and every interactive control (region picker, menu,
// search) silently dies. We therefore allow same-origin + inline scripts. There
// is no user-injected HTML on the site (all dangerouslySetInnerHTML uses are
// trusted JSON-LD), and React escapes all rendered output, so 'unsafe-inline'
// is an acceptable posture. If a true nonce is ever wanted, every route must
// first be moved to dynamic rendering (force-dynamic) — otherwise it WILL break.
//
// Lives here rather than in middleware.ts (deleted Aug 2026): the output was
// byte-identical on every production request, so a 92-line edge function ran on
// every page hit purely to set static headers. headers() applies these at the
// CDN with zero function invocations.
const scriptSrcParts = [
  "'self'",
  "'unsafe-inline'",
  'https://www.googletagmanager.com',
  // Google AdSense / Auto ads — loader + the supporting scripts it pulls into
  // the top frame. Google does NOT publish a stable allowlist (they officially
  // support only a nonce/'strict-dynamic' policy, which a statically-prerendered
  // site cannot use — see the note above), so we allow the well-known Google
  // ad-serving domains. Ad *creatives* load INSIDE the ad iframe under its own
  // origin, not this CSP, so the rotating creative domains don't need listing.
  'https://*.googlesyndication.com',
  'https://partner.googleadservices.com',
  'https://adservice.google.com',
  'https://www.googletagservices.com',
  'https://googleads.g.doubleclick.net',
  'https://*.adtrafficquality.google',
  'https://adtrafficquality.google',
  'https://fundingchoicesmessages.google.com',
  'https://va.vercel-scripts.com',
  'https://vitals.vercel-insights.com',
  "'wasm-unsafe-eval'",
  'blob:',
];
// Next.js compiles dev bundles with `eval-source-map`, so `next dev` needs
// 'unsafe-eval' or React never boots locally. headers() runs in dev too.
if (isDev) scriptSrcParts.push("'unsafe-eval'");

// Accounts (Supabase Auth). The browser client talks to the project's own
// origin only (auth + PostgREST over HTTPS, no realtime), so `connect-src` gains
// exactly that origin — derived from NEXT_PUBLIC_SUPABASE_URL at config load,
// which on Vercel is present at build time. With the env unset nothing is
// appended and the header is byte-identical to before. Google Sign-In is a
// full-page redirect (never an iframe or popup), so frame-src is untouched.
const supabaseOrigin = (() => {
  try {
    return process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).origin : '';
  } catch {
    return '';
  }
})();
const connectSrcParts = [
  "'self'",
  'https://www.googletagmanager.com',
  'https://vitals.vercel-insights.com',
  'https://*.googlesyndication.com',
  'https://googleads.g.doubleclick.net',
  'https://*.g.doubleclick.net',
  'https://adservice.google.com',
  'https://*.adtrafficquality.google',
  'https://adtrafficquality.google',
  'https://fundingchoicesmessages.google.com',
  'https://www.google.com',
  'https://csi.gstatic.com',
];
if (supabaseOrigin) connectSrcParts.push(supabaseOrigin);

// Allow GA4 collection only in builds with a valid measurement ID. The
// analytics runtime still requires adult opt-in and a canonical public page.
if (/^G-[A-Z0-9]{6,16}$/.test(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? '')) {
  connectSrcParts.push('https://*.google-analytics.com');
}

// Cloudflare Turnstile (the shared sign-in requires it; owner approved 18 Dec
// 2026). Its script and challenge iframe load from challenges.cloudflare.com.
// Added only when a site key is set, so without one the header is unchanged.
const frameSrcParts = [
  "'self'",
  'https://*.googlesyndication.com',
  'https://googleads.g.doubleclick.net',
  'https://www.google.com',
  'https://*.adtrafficquality.google',
  'https://adtrafficquality.google',
  'https://fundingchoicesmessages.google.com',
];
if (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) {
  scriptSrcParts.push('https://challenges.cloudflare.com');
  frameSrcParts.push('https://challenges.cloudflare.com');
}

const cspDirectives = [
  "default-src 'self'",
  `script-src ${scriptSrcParts.join(' ')}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: https: blob:",
  "font-src 'self' data: https://fonts.gstatic.com",
  `connect-src ${connectSrcParts.join(' ')}`,
  `frame-src ${frameSrcParts.join(' ')}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "worker-src 'self' blob:",
];
// middleware gated this on request hostname (!isLocalhost). headers() has no
// request object, so gate on build mode instead: byte-identical in production
// and under `next dev`; `next start` on localhost now also emits it, which is
// inert (http://localhost is a potentially-trustworthy origin, never upgraded).
if (!isDev) cspDirectives.push('upgrade-insecure-requests');

const CSP = cspDirectives.join('; ');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Vercel Edge Network applies Brotli/gzip; double-compressing wastes CPU.
  compress: false,
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },

  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
        pathname: '/wikipedia/commons/**',
      },
    ],
  },

  async redirects() {
    return [
      // Non-www → www canonical redirect (CDN-level).
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'globalstudyboard.com' }],
        destination: 'https://www.globalstudyboard.com/:path*',
        permanent: true,
      },
      // The production *.vercel.app alias served the full site as a duplicate
      // origin; a sign-in started there would send a redirect URL Supabase
      // does not allow-list (live IQA, 19 Sep 2026). Preview deployments keep
      // their own hashed hosts and are unaffected.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'globalstudyboard.vercel.app' }],
        destination: 'https://www.globalstudyboard.com/:path*',
        permanent: true,
      },
      // Legacy locale prefixes retired (single-language English site).
      // Handled here at routing level.
      { source: '/hi', destination: '/', permanent: true },
      { source: '/en', destination: '/', permanent: true },
      { source: '/hi/:path*', destination: '/:path*', permanent: true },
      { source: '/en/:path*', destination: '/:path*', permanent: true },
      // Legacy /colleges/abroad/* links from the first release (now 404 in GSC).
      // The site is region-first — map each old destination to its region hub.
      { source: '/colleges/abroad/usa', destination: '/regions/usa', permanent: true },
      { source: '/colleges/abroad/uk', destination: '/regions/uk-ireland', permanent: true },
      { source: '/colleges/abroad/canada', destination: '/regions/canada', permanent: true },
      { source: '/colleges/abroad/australia', destination: '/regions/australia-nz', permanent: true },
      { source: '/colleges/abroad/germany', destination: '/regions/europe', permanent: true },
      // Base + any other old abroad path → the destinations index.
      { source: '/colleges/abroad', destination: '/regions', permanent: true },
      { source: '/colleges/abroad/:slug*', destination: '/regions', permanent: true },
      ...bharatGradRedirects,
      // /gsb-ai, including /gsb-ai?q=..., is a route handler. A redirect here
      // would keep the query and land on /ask?q=, which robots.txt blocks, so
      // Google could never see the move. The handler drops the query.
      // Withheld under the content constitution; preserve old links by sending
      // readers to the existing general finance degree guide for this destination.
      {
        source: '/guides/islamic-finance-as-an-academic-specialisation-in-the-gulf',
        destination: '/guides/finance-and-accounting-degrees-in-the-gulf',
        permanent: true,
      },
      {
        source: '/guides/vegetarian-jain-and-halal-food-for-students-in-asia',
        destination: '/guides/student-life-in-southeast-asia-malaysia-thailand-philippines',
        permanent: true,
      },
      // Search Console's "Not found (404)" examples are stale social-card
      // URLs. The live pages point at /opengraph-image, which returns the
      // picture. These older paths do not. More specific track rules first.
      { source: '/twitter-image', destination: '/opengraph-image', permanent: true },
      { source: '/regions/:region/twitter-image', destination: '/regions/:region/opengraph-image', permanent: true },
      { source: '/regions/:region/track/:track/opengraph-image', destination: '/regions/:region/opengraph-image', permanent: true },
      { source: '/regions/:region/track/:track/twitter-image', destination: '/regions/:region/opengraph-image', permanent: true },
      { source: '/regions/:region/:category/opengraph-image', destination: '/regions/:region/opengraph-image', permanent: true },
      { source: '/regions/:region/:category/twitter-image', destination: '/regions/:region/opengraph-image', permanent: true },
      // Old generated-image filenames. The photographs that replaced them use a
      // content hash in the name, so these exact URLs 404. Search Console still
      // lists them under Not found.
      { source: '/images/regions/canada/maple-campus-autumn.avif', destination: '/images/regions/canada/maple-campus-autumn-photo-13122720.avif', permanent: true },
      { source: '/images/regions/canada/maple-campus-autumn.webp', destination: '/images/regions/canada/maple-campus-autumn-photo-13122720.webp', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value:
              'geolocation=(), microphone=(), camera=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=(), interest-cohort=()',
          },
          { key: 'X-DNS-Prefetch-Control', value: 'off' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          // Migrated from middleware.ts (deleted Aug 2026) — the only two headers
          // it set that this block did not already cover.
          { key: 'Content-Security-Policy', value: CSP },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
        ],
      },
      // Static image library (public/images). Immutable + 1 year: filenames are
      // evergreen and an image is never edited in place (re-generate = new file), so
      // repeat views and guide-to-guide navigation never re-validate the LCP hero.
      // `images.minimumCacheTTL` above only governs the /_next/image optimizer, which
      // <ContentImage> deliberately bypasses. This block is cache-only — it does not
      // touch the security headers/CSP above.
      {
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      // Region flag artwork (public/flags, rendered by components/RegionFlag.tsx).
      // Same rule as /images: a flag file is never edited in place (new art = new
      // file name), so browsers fetch each flag once instead of re-validating it on
      // every page view. Cache-only — the security headers/CSP above are untouched.
      {
        source: '/flags/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

module.exports = nextConfig;
