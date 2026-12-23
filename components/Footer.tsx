'use client';

import { Smartphone } from 'lucide-react';
import { REGIONS, REGIONS_ALPHABETICAL, getRegionBySlug, type RegionSlug } from '@/lib/regions';
import { ADMISSIONS_CYCLE } from '@/lib/site-meta';
import { useRegion } from '@/components/RegionProvider';
import RegionFlag from '@/components/RegionFlag';
import GetAppButton from '@/components/GetAppButton';
import FeedbackButton from '@/components/FeedbackButton';
import ToolLink from '@/components/tools/ToolLink';
import AnalyticsPreferencesButton from '@/components/analytics/AnalyticsPreferencesButton';
import { toolsIndexHref } from '@/lib/tool-hint';
import IntentLink from '@/components/IntentLink';
import RecentPages from '@/components/RecentPages';

const REGION_LINKS = REGIONS_ALPHABETICAL.map((r) => ({
  label: r.displayName,
  href: `/regions/${r.slug}`,
  slug: r.slug,
}));

const SITE_LINKS = [
  { label: 'Ask GSB', href: '/ask' },
  { label: 'Tools', href: '/tools' },
  { label: 'About', href: '/about' },
  { label: 'Editorial policy', href: '/editorial-policy' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Disclaimer', href: '/disclaimer' },
  { label: 'Sources', href: '/sources' },
];

/** Worldwide admissions tests — the footer's neutral "Tests" column. */
const NEUTRAL_TEST_SLUGS = ['ielts', 'toefl', 'sat', 'gre', 'gmat'];

function FooterCol({
  heading,
  links,
  children,
}: {
  heading: string;
  links: { label: string; href: string; slug?: RegionSlug }[];
  /** Extra list items (e.g. buttons that open a dialog rather than navigate). */
  children?: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="text-cream-50/80 font-semibold text-xs mb-4 uppercase tracking-[0.16em]">
        {heading}
      </h2>
      <ul className="space-y-0.5 list-none p-0 m-0">
        {links.map((link) => (
          <li key={`${link.href}-${link.label}`}>
            {/* ToolLink = next/link unless the href carries a tool fragment (the
                Tools link's #region=), which it hands over without scrolling. */}
            <ToolLink
              href={link.href}
              className="inline-flex items-center gap-2 py-1 text-cream-50/60 text-sm hover:text-terracotta-300 no-underline transition-colors"
            >
              {link.slug && <RegionFlag slug={link.slug} className="h-3" />}
              {link.label}
            </ToolLink>
          </li>
        ))}
        {children}
      </ul>
    </div>
  );
}

/** Footer link look, for the two feedback buttons in the "Site" column. */
const FOOTER_BUTTON_CLS =
  'inline-flex items-center gap-2 px-0 py-1 bg-transparent text-left text-cream-50/60 text-sm hover:text-terracotta-300 transition-colors';

/**
 * Site footer. The disclaimer + region directory are constant; the "Tests" and
 * "Study in …" columns re-tune to the destination the visitor is exploring
 * (their chosen region, the region of the page they landed on, or India by
 * default). `examLabels` is a compact slug→short-name map passed from the server
 * layout so the full exam catalogue never ships to the browser.
 */
export default function Footer({
  examLabels,
  year,
}: {
  examLabels: Record<string, string>;
  year: number;
}) {
  const { effectiveRegion, pageRegion, ready } = useRegion();
  // The remembered destination is only known on the client. Until then (and in
  // the prerendered HTML of every page whose URL does not name a destination)
  // the two tuned columns are destination-NEUTRAL — the worldwide tests and the
  // global sections — instead of baking India's exams and section pages into the
  // footer of Harvard's page. Region-scoped URLs (/regions/{slug}/…) are known at
  // SSR time and render tuned from the start.
  const tunedIsKnown = ready || pageRegion !== null;
  const r = tunedIsKnown ? getRegionBySlug(effectiveRegion) : undefined;

  const regionExamLinks = (r ? r.keyExamSlugs : NEUTRAL_TEST_SLUGS).slice(0, 5).map((slug) => ({
    label: examLabels[slug] ?? slug.toUpperCase(),
    href: `/exams/${slug}`,
  }));

  const studyLinks = r
    ? [
        { label: `Universities in ${r.proseName}`, href: `/regions/${r.slug}/universities` },
        { label: 'Entrance exams', href: `/regions/${r.slug}/exams` },
        { label: 'Admission guides', href: `/regions/${r.slug}/guides` },
        { label: 'Scholarships', href: `/regions/${r.slug}/scholarships` },
        { label: 'Admissions calendar', href: `/regions/${r.slug}/calendar` },
        { label: 'Fields of study', href: '/fields' },
        { label: 'Visa & costs', href: `/regions/${r.slug}` },
      ]
    : [
        { label: 'Universities worldwide', href: '/colleges' },
        { label: 'Fields of study', href: '/fields' },
        { label: 'Entrance exams', href: '/exams' },
        { label: 'Admission guides', href: '/guides' },
        { label: 'Scholarships', href: '/scholarships' },
        { label: 'Admissions calendar', href: '/calendar' },
        { label: 'All destinations', href: '/regions' },
      ];

  return (
    <footer className="bg-forest-900 text-cream-50 mt-24">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <IntentLink href="/" className="no-underline">
              <span className="font-display text-xl font-bold block mb-3 text-cream-100 tracking-editorial">
                GlobalStudyBoard
              </span>
            </IntentLink>
            <p className="text-cream-50/70 text-sm leading-relaxed mb-4">
              A complete guide to universities, entrance exams, and scholarships worldwide.
            </p>
            <p className="text-cream-50/60 text-xs leading-relaxed">
              Independent, student-first guidance for {REGIONS.length} study destinations — pick yours
              and the whole site tunes to it.
            </p>
            {/*
              "Every fact linked to its official source" is the same class of claim that got the
              Android app rejected under Play's Misleading Claims policy when the store listing
              made it without listing the sources. It now links to /sources, the generated index
              of every official source cited, so the claim is verifiable rather than assertive.
            */}
            <p className="text-cream-50/50 text-[11px] leading-relaxed mt-4 font-medium tracking-wide">
              Updated for the {ADMISSIONS_CYCLE} admissions cycle · Independent ·{' '}
              <IntentLink
                href="/sources"
                className="text-cream-50/70 underline underline-offset-2 hover:text-cream-50/90"
              >
                Every fact linked to its official source
              </IntentLink>
              .
            </p>

            {/* Android app. In closed beta this opens the tester-invite dialog;
                once the Play listing is public it becomes a plain store link. */}
            <GetAppButton className="mt-5 inline-flex items-center gap-2 rounded-full border border-cream-50/25 bg-forest-800/60 px-4 py-2 text-xs font-semibold text-cream-50/90 transition-colors hover:border-cream-50/40 hover:bg-forest-800">
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              Get the Android app
            </GetAppButton>
          </div>

          <FooterCol heading="Destinations" links={REGION_LINKS.slice(0, 4)} />
          <FooterCol heading="More Destinations" links={REGION_LINKS.slice(4)} />

          {regionExamLinks.length > 0 && (
            <FooterCol
              heading="Admissions Tests"
              links={[...regionExamLinks, { label: 'All exams', href: '/exams' }]}
            />
          )}

          {studyLinks.length > 0 && (
            <FooterCol heading="Study by Destination" links={studyLinks}>
              {/* The site's one link to its separate sister site for colleges in India. */}
              <li>
                <a
                  href="https://www.bharatgrad.com"
                  className="inline-flex items-center gap-2 py-1 text-cream-50/60 text-sm hover:text-terracotta-300 no-underline transition-colors"
                >
                  Colleges in India: BharatGrad
                </a>
              </li>
            </FooterCol>
          )}

          <FooterCol heading="Site" links={SITE_LINKS.map((l) => (l.href === '/tools' ? { ...l, href: toolsIndexHref(pageRegion) } : l))}>
            {/* Feedback quick links — buttons, not links: they open the global
                feedback dialog on the matching tab (see FeedbackButton). */}
            <li>
              <FeedbackButton kind="suggestion" className={FOOTER_BUTTON_CLS}>
                Share feedback
              </FeedbackButton>
            </li>
            <li>
              <FeedbackButton kind="issue" className={FOOTER_BUTTON_CLS}>
                Report an issue
              </FeedbackButton>
            </li>
          </FooterCol>
        </div>

        {/* Recently viewed — collapsed by default, this device only. */}
        <RecentPages />

        {/* Disclaimer */}
        <div className="bg-forest-800/60 border border-forest-700 rounded-lg px-5 py-4 mb-6">
          <p className="text-cream-50/70 text-xs leading-relaxed text-center max-w-3xl mx-auto">
            <strong className="text-cream-50/90 font-semibold">Disclaimer: </strong>
            Information provided on GlobalStudyBoard is for guidance only. Tuition fees, application
            deadlines, rankings, and eligibility requirements change every academic year. Always
            verify all details with the official university, the examination website, or the
            official representative of that country before applying.
          </p>
          {/*
            Non-affiliation notice — GLOBAL on purpose, do not move to a sub-page.
            Google Play rejected the Android app twice under the Misleading Claims
            policy. Its required remedy had two halves: (1) a clear official source
            for all government information — satisfied by /sources, generated from
            the corpus, plus per-guide `sources`; and (2) "an easy-to-see disclaimer
            stating that the app doesn't represent a government entity". Half (2)
            existed only on /about, /disclaimer, /terms and /sources — pages a
            reviewer has to go looking for — so the home screen and all ~2,900 guide
            pages, including the visa guides that explain government rules and cite
            gov.uk / travel.state.gov, carried no such statement. It lives here, in
            the footer the root layout renders, so every page carries it.
            The paragraph above is the separately-protected site disclaimer: its
            wording must not change without the owner's approval (CLAUDE.md).
          */}
          <p className="mt-3 pt-3 border-t border-cream-50/10 text-cream-50/70 text-xs leading-relaxed text-center max-w-3xl mx-auto">
            <strong className="text-cream-50/90 font-semibold">
              GlobalStudyBoard is an independent publisher and does not represent a government
              entity.
            </strong>{' '}
            It is not affiliated with, endorsed by, or acting on behalf of any government,
            government agency, university, examination board or scholarship provider. See the{' '}
            <IntentLink href="/sources" className="text-cream-50/90 underline underline-offset-2">
              official sources we cite
            </IntentLink>
            .
          </p>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream-50/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-cream-50/60 text-xs">
            &copy; {year} 🔱 ParvatiPatiMahadev 🚩
          </p>
          <nav className="flex items-center gap-4 flex-wrap justify-center" aria-label="Legal">
            {[
              { label: 'Privacy', href: '/privacy' },
              { label: 'Terms', href: '/terms' },
              { label: 'Disclaimer', href: '/disclaimer' },
              { label: 'Cookies', href: '/cookies' },
              // Public account-deletion page — Google Play's User Data policy
              // requires it to be reachable without the app or a sign-in.
              { label: 'Delete account', href: '/delete-account' },
              { label: 'Contact', href: '/contact' },
            ].map((link) => (
              <IntentLink
                key={link.href}
                href={link.href}
                className="text-cream-50/60 text-xs hover:text-cream-50/90 no-underline transition-colors"
              >
                {link.label}
              </IntentLink>
            ))}
            <AnalyticsPreferencesButton className="min-h-11 border-0 bg-transparent px-0 text-cream-50/80 text-xs underline underline-offset-4 hover:text-cream-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream-50" />
          </nav>
        </div>
      </div>
    </footer>
  );
}
