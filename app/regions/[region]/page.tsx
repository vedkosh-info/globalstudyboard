import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Calendar, DollarSign, GraduationCap, Briefcase } from 'lucide-react';
import { ArrowUpRight } from '@/components/icons/SpriteIcons';

import {
  REGIONS_ALPHABETICAL,
  REGION_TAGLINES,
  getRegionBySlug,
  matchesRegion,
  REGION_SLUGS,
  type RegionSlug,
} from '@/lib/regions';
import { pageMetadata, regionOgImage } from '@/lib/seo';
import { COLLEGES } from '@/lib/colleges';
import { qsChip } from '@/lib/college-labels';
import { ENTRANCE_EXAMS } from '@/lib/admission-guides';
import { GUIDES, getGuideBySlug } from '@/lib/guides';
import { askHref } from '@/lib/ask-links';
import { tracksForRegion, trackHref, isMultiHubTrack, topicsForTrack } from '@/lib/tracks';
import { fieldsForRegion, regionFieldHref } from '@/lib/fields';
import { DOMESTIC_REGION_GUIDANCE } from '@/lib/domestic-routes';
import { calendarHref } from '@/lib/admissions-calendar';
import AudienceGate from '@/components/AudienceGate';
import IntentLink from '@/components/IntentLink';
import { defaultAudienceFor, isAudienceVisible, type Audience } from '@/lib/audience';
import { REGION_CATEGORIES, categoryLabel, categoryNoun, regionCategoryPath } from '@/lib/region-nav';
import RegionRail from '@/components/RegionRail';
import PageRegion from '@/components/PageRegion';
import RegionFlag from '@/components/RegionFlag';
import LastUpdated from '@/components/LastUpdated';
import ContentImage from '@/components/ContentImage';
import { regionImage } from '@/lib/images';
import BreadcrumbsView from '@/components/BreadcrumbsView';
import { breadcrumbsFor } from '@/lib/cmi';
import { SITE_REVIEWED } from '@/lib/site-meta';
import { TOOLS, toolHref } from '@/lib/tools';
import ToolLink from '@/components/tools/ToolLink';
import { DESTINATION_BUDGETS } from '@/lib/cost-planner';
import Prose from '@/components/Prose';

interface Props {
  params: Promise<{ region: string }>;
}

// generateStaticParams lists every valid URL (the lookup below is an exact match
// on the same list), so any other path is served as a static 404 instead of
// being rendered on demand.
export const dynamicParams = false;

export function generateStaticParams() {
  return REGION_SLUGS.map((region) => ({ region }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = await params;
  const r = getRegionBySlug(region);
  if (!r) return { title: 'Region not found', robots: { index: false, follow: false } };
  const universities = COLLEGES.filter((c) => matchesRegion(r.slug, c.region, c.regions)).length;
  return pageMetadata({
    title: `Study in ${r.proseName}: Universities, Exams, Scholarships & Visas`,
    // Built from verified fields, not the degree-structure blurb that used to be
    // truncated into this snippet on the nine most-linked pages of the site.
    description: `Study in ${r.proseName}: ${universities} university profiles, entrance exams, domestic and international admissions, scholarships and student-visa facts — apply via ${r.primaryApplicationPlatform}. ${REGION_TAGLINES[r.slug]}`,
    path: `/regions/${r.slug}`,
    image: regionOgImage(r.slug),
    keywords: [
      `study in ${r.proseName}`,
      `universities in ${r.proseName}`,
      `${r.shortName} student visa`,
      `scholarships in ${r.proseName}`,
      `apply to university in ${r.proseName}`,
      r.primaryApplicationPlatform.split('/')[0].split('(')[0].trim(),
      ...r.keyExamSlugs.map((s) => s.toUpperCase()),
    ],
  });
}

export default async function RegionHubPage({ params }: Props) {
  const { region } = await params;
  const r = getRegionBySlug(region);
  if (!r) notFound();

  const universities = COLLEGES.filter((c) => matchesRegion(r.slug, c.region, c.regions));
  const examsForRegion = ENTRANCE_EXAMS.filter((e) => matchesRegion(r.slug, e.region, e.regions));
  /*
    Lead with the exams this destination actually declares. ENTRANCE_EXAMS is in
    catalogue order, so an unordered slice(0, 6) returned whatever sits at the top
    of the array — GRE, GMAT, IB, IELTS, TOEFL, Duolingo — on EVERY hub. India, under
    a heading reading "Standardised tests used by universities in India", showed not
    one of JEE Main, JEE Advanced, NEET UG, CAT, CLAT or GATE, the exams its own
    keyExamSlugs names and that 427 of its guides are built around. Same bug buried
    SAT on Canada and PTE on ANZ/UK.
  */
  const keyExams = r.keyExamSlugs
    .map((slug) => examsForRegion.find((e) => e.slug === slug))
    .filter((e): e is (typeof examsForRegion)[number] => Boolean(e));
  const examPreview = [
    ...keyExams,
    ...examsForRegion.filter((e) => !r.keyExamSlugs.includes(e.slug)),
  ];
  const guidesForRegion = GUIDES.filter((g) => matchesRegion(r.slug, g.region, g.regions));
  const categoryCount: Record<string, number> = {
    universities: universities.length,
    exams: examsForRegion.length,
    guides: guidesForRegion.length,
    scholarships: guidesForRegion.filter((g) => g.category === 'scholarships').length,
  };
  const tracks = tracksForRegion(r.slug);
  const regionFields = fieldsForRegion(r.slug);
  const pageDefault = defaultAudienceFor(r.slug);

  // Real Q&A from pre-audited region data (lib/regions.ts) — backs the visible FAQ
  // section AND the FAQPage JSON-LD; every answer keeps the verify-on-official nudge.
  const faqItems: { q: string; a: string; audience?: Audience }[] = [
    {
      q: `How do you apply to universities in ${r.proseName}?`,
      a: `Most applicants apply via ${r.primaryApplicationPlatform}. Confirm current requirements on the official university or application-platform website before applying.`,
    },
    {
      q: `When are the main intakes in ${r.proseName}?`,
      a: `The main intake${r.intakes.length > 1 ? 's are' : ' is'} ${r.intakes.join(', ')}. Application deadlines vary by university — always verify on the official source.`,
    },
    ...(r.averageTuitionRangeUsd
      ? [
          {
            q: `How much does it cost to study in ${r.proseName}?`,
            a: `Undergraduate tuition is roughly $${r.averageTuitionRangeUsd.undergrad[0].toLocaleString()}–$${r.averageTuitionRangeUsd.undergrad[1].toLocaleString()} per year (USD). Fees change every academic year — verify on the official university website.`,
          },
        ]
      : []),
    ...(r.visaName
      ? [
          {
            q: `What student visa do you need for ${r.proseName}?`,
            a: `${r.visaName}. Immigration rules change frequently — verify on the official government source before applying.`,
            // Student visa is an international-applicant concern — hidden for home students.
            audience: 'international' as const,
          },
        ]
      : []),
    {
      q: `Can you work while studying in ${r.proseName}?`,
      // Work/visa rules are policy facts (Rule D / §5): keep the verify-nudge.
      // Skip if the source string already carries one (Europe, Russia) — no doubles.
      a: /verify/i.test(r.worksWhileStudying)
        ? r.worksWhileStudying
        : `${r.worksWhileStudying} Work rules can change — verify on the official source before relying on them.`,
    },
  ];
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `https://www.globalstudyboard.com/regions/${r.slug}#faq`,
    mainEntity: faqItems.filter((f) => isAudienceVisible(f.audience, pageDefault)).map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <div className="-mx-4 md:-mx-0">
      <PageRegion slug={r.slug as RegionSlug} />
      <RegionRail activeSlug={r.slug as RegionSlug} sticky />

      <div className="mx-auto max-w-7xl px-4 md:px-0 mt-6">
        <BreadcrumbsView crumbs={breadcrumbsFor(`/regions/${r.slug}`)} className="mb-0" />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-0 space-y-14 mt-10">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

        {/* Hero */}
        <header>
          <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-4">
            <RegionFlag slug={r.slug} className="h-10" />
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-stone-500">
              {r.countries.length === 1 ? 'Region guide' : `${r.countries.length} countries & territories`}
            </p>
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-editorial leading-[1.05] text-ink mb-5">
            Study in {r.proseName}
          </h1>
          </div>

        <ContentImage asset={regionImage(r.slug)} layout="section" priority className="my-6" />

          <div className="max-w-4xl">
          <div className="flex flex-col gap-3">
            <Prose
              text={r.educationSystemSummary}
              firstClassName="editorial-lede text-stone-700 text-lg leading-relaxed m-0"
              className="text-stone-700 text-base leading-relaxed m-0"
            />
          </div>
          {/*
            The places this destination actually covers, named in full. The
            eyebrow above says "N countries & territories" — the neutral phrasing
            ranking bodies use, because the list includes Hong Kong and Taiwan and
            §4.D forbids asserting a political status — but never said WHICH, and for a
            grouping like Europe or the Middle East that is the first thing a
            student needs to know. The destination menu shows a clipped preview;
            this is the complete list it defers to.
          */}
          {r.countries.length > 1 && (
            <p className="mt-4 text-sm leading-relaxed text-stone-600">
              <span className="font-semibold text-stone-700">Covers:</span>{' '}
              {r.countries.join(' · ')}
            </p>
          )}
          <LastUpdated date={SITE_REVIEWED} className="mt-4" />

          </div>
        </header>



        {/* Key facts */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <FactCard
            icon={<GraduationCap className="w-5 h-5" />}
            label="Application platform"
            value={r.primaryApplicationPlatform}
          />
          <FactCard
            icon={<Calendar className="w-5 h-5" />}
            label="Intakes"
            value={r.intakes.join(' · ')}
          />
          <FactCard
            icon={<DollarSign className="w-5 h-5" />}
            label="Tuition (USD/yr, undergrad)"
            value={
              r.averageTuitionRangeUsd
                ? `$${r.averageTuitionRangeUsd.undergrad[0].toLocaleString()}–$${r.averageTuitionRangeUsd.undergrad[1].toLocaleString()}`
                : '—'
            }
          />
          <FactCard
            icon={<Briefcase className="w-5 h-5" />}
            label="Student visa"
            value={r.visaName ?? 'N/A'}
          />
        </section>

        {/* How admission works for you — domestic vs international across all 9 peer destinations */}
        <section>
          <div className="mb-5">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-editorial text-ink mb-1">
              How admission works for you
            </h2>
            <p className="text-stone-600 text-sm">
              Switch the <strong>Domestic / International</strong> toggle at the top of the page. Your
              route, eligibility and fees differ — always verify on the official source.
            </p>
          </div>
          {r.slug === 'india' ? (
            <div className="grid grid-cols-1 gap-4">
              <AudienceGate audience="domestic" pageDefault={pageDefault}>
                <div className="rounded-2xl border border-stone-200 bg-white p-5">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-700">
                    Domestic students · Indian citizens
                  </p>
                  <p className="m-0 text-sm leading-relaxed text-stone-700">
                    Indian citizens apply through the entrance exams each institution accepts — for most
                    engineering institutes that is JEE Main (and JEE Advanced for the IITs) followed by
                    centralised counselling such as JoSAA or CSAB; medicine runs through NEET and MCC or
                    state counselling; many universities now use CUET. Confirm the exact route,
                    eligibility, category provisions and fees on the official institute or counselling
                    website each year.
                  </p>
                </div>
              </AudienceGate>
              <AudienceGate audience="international" pageDefault={pageDefault}>
                <div className="rounded-2xl border border-stone-200 bg-white p-5">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-700">
                    International students · foreign nationals, NRI / OCI
                  </p>
                  <p className="m-0 text-sm leading-relaxed text-stone-700">
                    Foreign nationals, PIO/OCI and many NRI applicants apply through a separate channel
                    with its own eligibility, seats and fees. For many centrally-funded technical
                    institutes (NITs, IIITs, SPAs and other CFTIs) this is the DASA (Direct Admission of
                    Students Abroad) scheme; some institutes offer supernumerary or international quotas,
                    and a student visa is required to study in India. Schemes, seat numbers and fees are
                    set afresh each year — verify on the official institute, DASA and Government of India
                    sources before applying.
                  </p>
                </div>
              </AudienceGate>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              <AudienceGate audience="domestic" pageDefault={pageDefault}>
                {(() => {
                  const dom = DOMESTIC_REGION_GUIDANCE[r.slug];
                  const domGuides = dom.guideSlugs
                    .map((gs) => getGuideBySlug(gs))
                    .filter((g): g is NonNullable<typeof g> => Boolean(g));
                  return (
                    <div className="rounded-2xl border border-stone-200 bg-white p-5 space-y-4">
                      <div>
                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-700">
                          {dom.eyebrow}
                        </p>
                        <p className="m-0 text-sm leading-relaxed text-stone-700">{dom.summary}</p>
                      </div>
                      {domGuides.length > 0 && (
                        <div>
                          <p className="m-0 mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
                            Domestic admission &amp; funding guides
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {domGuides.map((g) => (
                              <IntentLink
                                key={g.slug}
                                href={`/guides/${g.slug}`}
                                className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-cream-50/70 px-3.5 py-1.5 text-xs font-semibold text-stone-800 no-underline transition-colors hover:border-forest-300 hover:text-forest-700"
                              >
                                {g.titleEn}
                                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-forest-700" />
                              </IntentLink>
                            ))}
                          </div>
                        </div>
                      )}
                      {dom.officialLinks.length > 0 && (
                        <div className="border-t border-stone-100 pt-3">
                          <p className="m-0 mb-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
                            Official domestic portals
                          </p>
                          <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-xs">
                            {dom.officialLinks.map((lnk) => (
                              <li key={lnk.url}>
                                <a
                                  href={lnk.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-forest-700 underline underline-offset-2 hover:text-forest-800"
                                >
                                  {lnk.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </AudienceGate>
              <AudienceGate audience="international" pageDefault={pageDefault}>
                <div className="rounded-2xl border border-stone-200 bg-white p-5">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-700">
                    International students · applying to {r.proseName}
                  </p>
                  <p className="m-0 text-sm leading-relaxed text-stone-700">
                    International applicants to {r.proseName} typically apply via{' '}
                    {r.primaryApplicationPlatform}, meet qualification-equivalency and language
                    requirements set by each institution, and apply for the required student visa (
                    {r.visaName ?? 'check official government portal'}). Tuition schedules, funding
                    eligibility and immigration rules change frequently — verify on the official
                    university and government websites before acting.
                  </p>
                </div>
              </AudienceGate>
            </div>
          )}
        </section>

        {/* Explore sections — region-scoped category pages */}
        <section>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {REGION_CATEGORIES.map((cat) => (
              <IntentLink
                key={cat}
                href={regionCategoryPath(r.slug, cat)}
                className="group flex items-center justify-between gap-2 rounded-2xl border border-stone-200 bg-white p-4 no-underline transition-colors hover:border-forest-300"
              >
                <span className="min-w-0">
                  <span className="block font-display text-base font-bold text-ink group-hover:text-forest-700">
                    {categoryLabel(cat, r.slug)}
                  </span>
                  <span className="text-xs text-stone-500">
                    {categoryCount[cat]} {categoryNoun(cat, r.slug)}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-stone-400 transition-colors group-hover:text-forest-700" />
              </IntentLink>
            ))}
          </div>
          <div className="mt-3">
            <IntentLink
              href={calendarHref(r.slug)}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-cream-50/70 px-4 py-3.5 no-underline transition-colors hover:border-forest-300"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Calendar className="h-4 w-4 shrink-0 text-forest-700" aria-hidden="true" />
                <span className="text-sm font-semibold text-ink group-hover:text-forest-700">
                  Month-by-month admissions &amp; exam calendar for {r.proseName}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-stone-400 transition-colors group-hover:text-forest-700" />
            </IntentLink>
          </div>
        </section>

        {/* Universities */}
        {universities.length > 0 && (
          <section>
            <div className="flex items-end justify-between mb-7">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-editorial text-ink mb-1">
                  Top universities
                </h2>
                <p className="text-stone-600 text-sm">
                  {universities.length} institution{universities.length === 1 ? '' : 's'} we cover in {r.proseName}.
                </p>
              </div>
              {universities.length > 6 && (
                <IntentLink
                  href={regionCategoryPath(r.slug, 'universities')}
                  className="hidden shrink-0 items-center gap-1 text-sm font-medium text-forest-700 no-underline hover:text-forest-800 sm:inline-flex"
                >
                  See all {universities.length}
                  <ArrowUpRight className="h-4 w-4" />
                </IntentLink>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {universities.slice(0, 6).map((c) => (
                <article
                  key={c.id}
                  className="bg-white border border-stone-200 rounded-2xl p-5 flex flex-col"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-display text-lg font-bold text-ink leading-snug m-0">
                      <IntentLink
                        href={`/colleges/${c.slug}`}
                        className="no-underline text-ink hover:text-forest-700 transition-colors"
                      >
                        {c.nameEn}
                      </IntentLink>
                    </h3>
                    {qsChip(c.ranking) && (
                      <span className="text-[11px] font-semibold text-stone-500 shrink-0 mt-1">
                        {qsChip(c.ranking)}
                      </span>
                    )}
                  </div>
                  <p className="text-stone-500 text-xs mb-3">
                    {c.city}{c.state ? `, ${c.state}` : ''}
                    {c.established !== undefined ? ` · Est. ${c.established}` : ''}
                  </p>
                  <p className="text-stone-700 text-sm leading-relaxed mb-4 line-clamp-3">
                    {c.descriptionEn}
                  </p>
                  <div className="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {c.admissionExams.slice(0, 2).map((e) => (
                        <span
                          key={e}
                          className="text-[10px] font-medium bg-stone-100 text-stone-700 px-2 py-0.5 rounded-full"
                        >
                          {e}
                        </span>
                      ))}
                    </div>
                    {c.websiteUrl && (
                      <a
                        href={c.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-forest-700 hover:text-forest-800 inline-flex items-center gap-1 shrink-0"
                      >
                        Visit <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Browse by field of study */}
        {regionFields.length > 0 && (
          <section>
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-editorial text-ink mb-1">
                  Browse by field of study
                </h2>
                <p className="text-stone-600 text-sm">
                  {r.slug === 'india' ? 'Colleges and institutes' : 'Universities'} in {r.proseName} grouped by official academic faculty or school.
                </p>
              </div>
              <IntentLink
                href="/fields"
                className="hidden shrink-0 items-center gap-1 text-sm font-medium text-forest-700 no-underline hover:text-forest-800 sm:inline-flex"
              >
                All fields worldwide <ArrowUpRight className="h-4 w-4" />
              </IntentLink>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {regionFields.map((entry) => (
                <IntentLink
                  key={entry.field}
                  href={regionFieldHref(r.slug, entry.field)}
                  className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-800 no-underline transition-colors hover:border-forest-300 hover:text-forest-700"
                >
                  <span>{entry.label}</span>
                  <span className="text-xs font-semibold text-stone-500">({entry.count})</span>
                </IntentLink>
              ))}
            </div>
          </section>
        )}

        {/* Exams */}
        {examsForRegion.length > 0 && (
          <section>
            <div className="flex items-end justify-between mb-7">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-editorial text-ink mb-1">
                  Entrance exams
                </h2>
                <p className="text-stone-600 text-sm">
                  Standardised tests used by universities in {r.proseName}.
                </p>
              </div>
              {examsForRegion.length > 6 && (
                <IntentLink
                  href={regionCategoryPath(r.slug, 'exams')}
                  className="hidden shrink-0 items-center gap-1 text-sm font-medium text-forest-700 no-underline hover:text-forest-800 sm:inline-flex"
                >
                  See all {examsForRegion.length}
                  <ArrowUpRight className="h-4 w-4" />
                </IntentLink>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {examPreview.slice(0, 6).map((exam) => (
                <IntentLink
                  key={exam.id}
                  href={`/exams/${exam.slug}`}
                  className="bg-white border border-stone-200 rounded-2xl p-5 no-underline hover:border-forest-300 transition-colors group flex flex-col"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-display text-xl font-bold text-ink group-hover:text-forest-700 transition-colors">
                      {exam.shortName}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                      {exam.domain.replace('-', ' ')}
                    </span>
                  </div>
                  <p className="text-stone-600 text-sm leading-relaxed line-clamp-2 mb-3">
                    {exam.fullName}
                  </p>
                  <div className="mt-auto pt-3 text-xs text-stone-500">
                    {exam.frequency.split('(')[0].trim()}
                  </div>
                </IntentLink>
              ))}
            </div>
          </section>
        )}

        {/* Explore by track — the region-shaped spine (region → track → hub → guide) */}
        {tracks.length > 0 && (
          <section>
            <div className="mb-7">
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-editorial text-ink mb-1">
                Explore {r.proseName} by track
              </h2>
              <p className="text-stone-600 text-sm">
                {tracks.length} curated tracks — pick a path, then go deep hub by hub.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tracks.map((t) => {
                const hubs = topicsForTrack(t);
                const preview = hubs.slice(0, 4).map((h) => h.label).join(' · ');
                return (
                  <IntentLink
                    key={t.slug}
                    href={trackHref(t)}
                    className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-5 no-underline transition-colors hover:border-forest-300"
                  >
                    <h3 className="font-display text-lg font-bold text-ink leading-snug mb-1 group-hover:text-forest-700 m-0">
                      {t.label}
                    </h3>
                    <p className="text-stone-600 text-sm leading-relaxed m-0 mt-1 flex-1 line-clamp-2">
                      {preview}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-forest-700">
                      {isMultiHubTrack(t) ? `${hubs.length} topic hubs` : 'Explore'}
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </IntentLink>
                );
              })}
            </div>
          </section>
        )}

        {/* Common questions — visible Q&A backing the FAQPage JSON-LD */}
        <section>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-editorial text-ink mb-6">
            Common questions about {r.proseName}
          </h2>
          <div className="flex flex-col gap-3">
            {faqItems.map((f) => (
              <AudienceGate key={f.q} audience={f.audience} pageDefault={pageDefault}>
                <details className="group rounded-2xl border border-stone-200 bg-white p-5 open:border-forest-300">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-display text-lg font-bold text-ink">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-2xl leading-none text-stone-400 transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <div className="mt-3 flex flex-col gap-2">
                    <Prose text={f.a} className="m-0 text-base leading-relaxed text-stone-700" />
                  </div>
                </details>
              </AudienceGate>
            ))}
          </div>
          {/*
            The official sources behind the visa and work-rule facts above. The
            FAQ used to say "verify on the official source" without linking one —
            government information with no source, which is exactly what Play's
            Misleading Claims policy rejects. Rendered as a visible list, not a
            footnote, so a reviewer or student can reach the authority in one tap.
          */}
          <p className="mt-6 mb-2 text-xs font-semibold uppercase tracking-wide text-stone-600">
            Official sources for the visa and work rules above
          </p>
          <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1.5 p-0">
            {r.sources.map((src) => (
              <li key={src.url} className="text-sm">
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-forest-700 underline underline-offset-2 hover:text-forest-800"
                >
                  {src.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Tools for this destination — every account-only tool re-tunes to the
            chosen destination (constitution §18); a real, crawlable entrance from
            every hub, with this destination's own cost lines named. The copy
            claims only what the tools do: they record the student's own entries
            (which link nowhere), and link a source for what WE add only where we
            have one — of a destination's 13 suggested cost and funding lines, one
            to three carry an official page and six to nine carry no link at all
            (independent review, 29 Sep 2026).
            Each card hands THIS hub's destination to the tool (`#region=`, see
            toolHref), so a visitor who has not chosen one opens "Budget for the
            United States" on the United States, not on the India default (CRIT2-2).
            ToolLink, not next/link: Next scrolls a fragment navigation to the
            page's first element, which hid the header (G8-SK-5). The eyebrow is
            stone-600 — stone-500 on this tint measured 4.45:1 (G8-SK-7).
            The heading is audience-neutral (§16.7): India's hub defaults to
            domestic students, for whom there is no "move". Cost-line labels are
            shown exactly as written — lowercasing them broke SEVIS, UK, NZ, ID. */}
        <section aria-labelledby="region-tools-heading" className="rounded-3xl border border-forest-200/70 bg-forest-50/60 p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-stone-600 mb-2">Free tools</p>
          <h2 id="region-tools-heading" className="font-display text-2xl font-bold tracking-editorial text-ink m-0">
            Plan your studies in {r.proseName}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-700">
            Each tool opens on {r.proseName} unless you pick another destination in the header. Use a free
            account to keep your plans, and confirm requirements, dates and costs on the official site.
          </p>
          <ul className="mt-5 grid list-none gap-4 p-0 m-0 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((tool) => (
              <li key={tool.slug}>
                <ToolLink
                  href={toolHref(tool.slug, r.slug)}
                  className="block h-full rounded-2xl border border-stone-200 bg-white p-5 no-underline transition-colors hover:border-forest-300"
                >
                  <span className="block font-display text-lg font-bold tracking-editorial text-ink">{tool.name}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-stone-700">
                    {tool.slug === 'cost-planner'
                      ? `Budget for ${r.proseName}, starting from suggested lines: ${DESTINATION_BUDGETS[r.slug].costs
                          .slice(0, 4)
                          .map((c) => c.label)
                          .join(' · ')} · and more. The official page or our guide is linked where we have one.`
                      : tool.slug === 'test-score-tracker'
                        ? `Record your test scores as received and see any validity rule each test body publishes. Then see which tests named by your shortlist in ${r.proseName} still have no score — for every test the tracker records.`
                        : tool.slug === 'compare-universities'
                        ? `Put up to four universities in ${r.proseName} side by side — our verified facts, then your own criteria, weights and scores.`
                        : tool.slug === 'application-planner'
                          ? `Shortlist universities in ${r.proseName}, then track every deadline, document and test date in one place.`
                          : tool.tagline}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-forest-700">
                    Open the tool <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </ToolLink>
              </li>
            ))}
          </ul>
        </section>

        {/* Popular questions — each resolves to the guide that answers it when
            one exists (a real, crawlable link with the guide's own title), and
            only falls back to an Ask GSB prefill when no guide covers it. */}
        {r.popularQueries.length > 0 && (
          <section>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-stone-500 mb-4">
              Questions students ask
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {r.popularQueries.map((q) => {
                const g = getGuideBySlug(q);
                const href = g ? `/guides/${g.slug}` : askHref({ q: q.replace(/-/g, ' '), region: r.slug });
                const label = g
                  ? g.titleEn
                  : q.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
                return (
                  <IntentLink
                    key={q}
                    href={href}
                    className="bg-cream-50 border border-stone-200 hover:border-terracotta-300 rounded-xl p-4 no-underline transition-colors group flex items-center justify-between gap-3"
                  >
                    <span className="text-stone-700 text-sm group-hover:text-forest-700 transition-colors">
                      {label}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-forest-700 transition-colors shrink-0" />
                  </IntentLink>
                );
              })}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="on-dark bg-forest-700 text-cream-50 rounded-3xl px-6 sm:px-12 py-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-editorial mb-3">
              Got a specific question about {r.proseName}?
            </h2>
            <p className="text-cream-50/85 mb-5 m-0">
              Find published guidance on applications, scholarships, visas and choosing a course.
            </p>
            <IntentLink
              href={askHref({ region: r.slug })}
              className="inline-flex items-center justify-center bg-cream-50 hover:bg-cream-100 text-forest-900 font-semibold px-6 py-3 rounded-full no-underline transition-colors"
            >
              Ask GSB →
            </IntentLink>
          </div>
        </section>

        {/* Other regions */}
        <section>
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-stone-500 mb-4">
            Compare with other regions
          </p>
          <div className="flex flex-wrap gap-2">
            {REGIONS_ALPHABETICAL.filter((other) => other.slug !== r.slug).map((other) => (
              <IntentLink
                key={other.slug}
                href={`/regions/${other.slug}`}
                className="bg-white border border-stone-200 hover:border-forest-300 hover:text-forest-700 text-stone-700 text-sm px-3.5 py-1.5 rounded-full no-underline transition-colors inline-flex items-center gap-2"
              >
                <RegionFlag slug={other.slug} className="h-3.5" />
                {other.displayName}
              </IntentLink>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

function FactCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-5">
      <div className="text-forest-700 mb-2">{icon}</div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500 mb-1">
        {label}
      </p>
      <p className="text-stone-800 text-sm font-medium leading-snug m-0">{value}</p>
    </div>
  );
}
