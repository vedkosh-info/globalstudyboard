import '../styles/globals.css';
import type { Metadata, Viewport } from 'next';
import { CHROME_UI } from '@/lib/chrome-ui';
import { Inter, Fraunces } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { RegionProvider } from '@/components/RegionProvider';
import RegionContextBar from '@/components/RegionContextBar';
import RegionAnnouncer from '@/components/RegionAnnouncer';
import { AudienceProvider } from '@/components/AudienceProvider';
import AudienceAnnouncer from '@/components/AudienceAnnouncer';
import PageUtilities from '@/components/PageUtilities';
import FabDock from '@/components/FabDock';
import RecentPages from '@/components/RecentPages';
import TesterInviteModal from '@/components/TesterInviteModal';
import { AuthProvider } from '@/components/auth/AuthProvider';
import SignInHost from '@/components/auth/SignInHost';
import FeedbackHost from '@/components/FeedbackHost';
import { IconSprite } from '@/components/icons/SpriteIcons';
import { REGIONS } from '@/lib/regions';
import { ENTRANCE_EXAMS } from '@/lib/admission-guides';
import { ADSENSE_CLIENT_ID } from '@/lib/adsense';
import AdsLoader from '@/components/AdsLoader';
import VignetteOptOut from '@/components/VignetteOptOut';
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics';
import { CONTACT_EMAIL, ORG_LOGO, SITE_DESCRIPTION } from '@/lib/site-meta';
import { ROOT_OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/seo';

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const display = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  // `opsz` only. The `SOFT` axis was loaded but never set anywhere in CSS, and
  // it made the preloaded display font 120 KB instead of 67 KB on every page —
  // the largest first-party bytes in the LCP window.
  axes: ['opsz'],
});


export const viewport: Viewport = {
  themeColor: '#14532D',
  width: 'device-width',
  initialScale: 1,
  // Extend under the notch / Dynamic Island and home indicator on iPhone so the
  // page fills the screen edge-to-edge; the `env(safe-area-inset-*)` padding in
  // globals.css then keeps the floating buttons clear of the home indicator.
  viewportFit: 'cover',
};

/**
 * Root metadata. Deliberately NO `alternates.canonical` here: `alternates` is
 * replaced (not merged) per segment, so a root canonical was inherited verbatim
 * by every page that did not set its own — the 404 page and any new route
 * declared the HOME page as its canonical. Every page sets canonical + the RSS
 * alternate through `pageMetadata()` / `alternatesFor()` in lib/seo.ts.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'University Admissions, Entrance Exams & Study Abroad Guide | GlobalStudyBoard',
    template: '%s · GlobalStudyBoard',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'study abroad',
    'university admissions guide',
    'international students',
    'entrance exams',
    'scholarships for international students',
    'student visa guide',
    'study in USA',
    'study in UK',
    'study in Canada',
    'study in Europe',
    'study in Australia',
    'study in Japan',
    'study in Singapore',
    'study in the Middle East',
    'study in India',
    'SAT ACT GRE GMAT IELTS TOEFL',
  ],
  authors: [{ name: SITE_NAME }],
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_US',
    title: 'University Admissions, Entrance Exams & Study Abroad Guide',
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [ROOT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'University Admissions, Entrance Exams & Study Abroad Guide',
    description: SITE_DESCRIPTION,
    images: [ROOT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  // Ownership tags. The codes are public. An env value overrides one so a
  // later console rotation does not require a code edit, and the fallback
  // still verifies if that env var is unset.
  other: {
    'google-adsense-account': ADSENSE_CLIENT_ID,
    'yandex-verification': process.env.NEXT_PUBLIC_YANDEX_SITE_VERIFICATION || '4738b5d2174496bc',
    'naver-site-verification': process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION || '1ce14383a3a4268646a40dd8c6c769a145d22897',
  },
};

/**
 * Site-wide Organization + WebSite graph. WebSite is what Google's site-name
 * system reads (name + url); the SearchAction it used to carry was dropped —
 * the sitelinks search box was retired by Google in November 2024 and the
 * template pointed at the robots-blocked /gsb-ai?q= pattern. The logo is the
 * 512×512 PNG (Google's Organization guidance wants ≥112×112; the old 64×64
 * SVG glyph was below that floor). `publishingPrinciples` links the editorial
 * policy every Article on the site inherits via `publisher: {@id}`.
 */
const websiteJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.globalstudyboard.com/#organization',
      name: 'GlobalStudyBoard',
      url: 'https://www.globalstudyboard.com',
      logo: {
        '@type': 'ImageObject',
        '@id': 'https://www.globalstudyboard.com/#logo',
        url: ORG_LOGO.url,
        contentUrl: ORG_LOGO.url,
        width: ORG_LOGO.width,
        height: ORG_LOGO.height,
      },
      description:
        'Independent, official-source guides to universities, entrance exams, scholarships and student visas across nine study destinations.',
      email: CONTACT_EMAIL,
      publishingPrinciples: 'https://www.globalstudyboard.com/editorial-policy',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: CONTACT_EMAIL,
        availableLanguage: 'English',
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.globalstudyboard.com/#website',
      name: 'GlobalStudyBoard',
      url: 'https://www.globalstudyboard.com',
      inLanguage: 'en',
      description:
        'Independent, official-source guides to universities, entrance exams, scholarships and student visas across nine study destinations.',
      publisher: { '@id': 'https://www.globalstudyboard.com/#organization' },
    },
  ],
});

/**
 * Compact slug→short-name map for every test referenced by a region's
 * `keyExamSlugs`, computed once at build time so the region-aware footer can
 * label its links without shipping the full exam catalogue to the browser.
 */
const FOOTER_EXAM_LABELS: Record<string, string> = (() => {
  const slugs = Array.from(new Set(REGIONS.flatMap((r) => r.keyExamSlugs)));
  const map: Record<string, string> = {};
  for (const slug of slugs) {
    const exam = ENTRANCE_EXAMS.find((e) => e.slug === slug);
    if (exam) map[slug] = exam.shortName;
  }
  return map;
})();

/**
 * Copyright year computed once at build time so the prerendered static HTML and
 * the client agree (avoids a year-boundary hydration mismatch from a client-side
 * new Date()).
 */
const COPYRIGHT_YEAR = new Date().getFullYear();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <body>
        <a data-gsb-skip-link href="#main-content" className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-xl bg-forest-800 px-5 py-3 font-semibold text-cream-50 shadow-lg no-underline focus:translate-y-0 focus:text-cream-50">
          {CHROME_UI.skipToContent}
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: websiteJsonLd }} />
        <IconSprite />
        <RegionProvider>
          <AudienceProvider>
          <AuthProvider>
          {/* The Topics menu fetches its tracks on intent (lib/topics-menu.ts) —
              never pass catalogue data through the layout: it lands in every
              page's HTML + RSC payload. */}
          <Header />
          <RegionContextBar />
          <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-7xl px-4 py-6 focus:outline-none md:py-8">
            <PageUtilities />
            {children}
          </main>
          <Footer examLabels={FOOTER_EXAM_LABELS} year={COPYRIGHT_YEAR} />
          <RegionAnnouncer />
          <AudienceAnnouncer />
          <RecentPages />
          <TesterInviteModal />
          {/* Sign-in sheet host: a flat sibling (never inside <header>, which the
              dialogs make inert); loads its chunk on first open only. */}
          <SignInHost />
          <FeedbackHost />
          <FabDock />
          </AuthProvider>
          </AudienceProvider>
        </RegionProvider>
        {/* Google AdSense Auto-ads loader — see components/AdsLoader.tsx for why
            it is a client component (no ads on the account surfaces) and lazyOnload. */}
        <VignetteOptOut />
        <AdsLoader />
        <Analytics />
        <GoogleAnalytics />
        {/* Sampled at 50% on purpose (18 Nov 2026): the team's free Speed Insights
            allowance is 10,000 data points per billing cycle, shared by every project,
            and GSB alone had used 75% of it by 14 Nov with traffic still growing.
            At 100% Vercel PAUSES collection for the rest of the cycle, so the score
            would go blank instead of merely noisier. Raise it only with Speed
            Insights Plus. Does not affect rendering, SEO or Web Analytics. */}
        <SpeedInsights sampleRate={0.5} />
      </body>
    </html>
  );
}
