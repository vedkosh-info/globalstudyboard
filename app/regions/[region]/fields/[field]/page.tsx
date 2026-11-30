import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from '@/components/icons/SpriteIcons';

import { identityPlace } from '@/lib/college-taxonomy';
import { categoryLabel as collegeCategoryLabel, qsChip } from '@/lib/college-labels';
import {
  FIELD_META,
  collegesForField,
  examsForField,
  fieldHref,
  fieldsForRegion,
  guidesForField,
  isFieldSlug,
  publishedRegionFields,
  regionFieldHref,
} from '@/lib/fields';
import { getRegionBySlug, REGIONS_ALPHABETICAL, type RegionSlug } from '@/lib/regions';
import { regionCategoryPath, categoryLabel } from '@/lib/region-nav';
import { defaultAudienceFor } from '@/lib/audience';
import { itemListLd } from '@/lib/structured-data';
import AudienceGate from '@/components/AudienceGate';
import BreadcrumbsView from '@/components/BreadcrumbsView';
import IntentLink from '@/components/IntentLink';
import LastUpdated from '@/components/LastUpdated';
import PageRegion from '@/components/PageRegion';
import RegionFlag from '@/components/RegionFlag';
import RegionRail from '@/components/RegionRail';
import ToolLink from '@/components/tools/ToolLink';
import { breadcrumbsFor } from '@/lib/cmi';
import { SITE_REVIEWED } from '@/lib/site-meta';
import { pageMetadata, regionOgImage } from '@/lib/seo';
import { toolHref } from '@/lib/tools';

const BASE = 'https://www.globalstudyboard.com';

export const dynamicParams = false;

interface Props {
  params: Promise<{ region: string; field: string }>;
}

export function generateStaticParams() {
  return publishedRegionFields();
}

function regionFieldTitle(fieldTitle: string, proseName: string, isIndia: boolean): string {
  const inst = isIndia ? 'Colleges' : 'Universities';
  const withExams = `${fieldTitle} in ${proseName}: ${inst} & Exams`;
  if (withExams.length <= 70) return withExams;
  const compact = `${fieldTitle} in ${proseName}: ${inst}`;
  if (compact.length <= 70) return compact;
  // Fallback for ultra-long label + proseName combinations
  return `${fieldTitle} (${proseName}): ${inst}`.slice(0, 70);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region, field } = await params;
  const r = getRegionBySlug(region);
  if (!r || !isFieldSlug(field)) {
    return { title: 'Not found', robots: { index: false, follow: false } };
  }
  const colleges = collegesForField(field, r.slug);
  if (colleges.length === 0) {
    return { title: 'Not found', robots: { index: false, follow: false } };
  }
  const meta = FIELD_META[field];
  const title = regionFieldTitle(meta.titleLabel, r.proseName, r.slug === 'india');
  const noun = r.slug === 'india' ? 'colleges' : 'universities';

  return pageMetadata({
    title,
    description: `Compare ${colleges.length} ${noun} in ${r.proseName} with official faculties or schools in ${meta.label}, accepted entrance exams, and domestic & international admission routes.`,
    path: regionFieldHref(r.slug, field),
    image: regionOgImage(r.slug),
    keywords: [
      `${meta.label} in ${r.proseName}`,
      `study ${meta.label} in ${r.proseName}`,
      `${r.shortName} ${meta.label} ${noun}`,
      `${meta.label} entrance exams ${r.shortName}`,
    ],
  });
}

export default async function RegionFieldHubPage({ params }: Props) {
  const { region, field } = await params;
  const r = getRegionBySlug(region);
  if (!r || !isFieldSlug(field)) notFound();

  const colleges = collegesForField(field, r.slug);
  if (colleges.length === 0) notFound();

  const meta = FIELD_META[field];
  const siblingFields = fieldsForRegion(r.slug);
  const exams = examsForRegionField(field, r.slug);
  const guides = guidesForField(field, r.slug, 6);
  const pageDefault = defaultAudienceFor(r.slug);
  const isIndia = r.slug === 'india';
  const instPlural = isIndia ? 'colleges' : 'universities';
  const instSingular = isIndia ? 'college' : 'university';
  const pageTitle = regionFieldTitle(meta.titleLabel, r.proseName, isIndia);
  const pagePath = regionFieldHref(r.slug, field);

  const otherRegionsWithField = REGIONS_ALPHABETICAL.filter(
    (other) => other.slug !== r.slug && collegesForField(field, other.slug).length > 0,
  );

  const collectionLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${BASE}${pagePath}`,
    name: pageTitle,
    description: meta.summary,
    inLanguage: 'en',
    url: `${BASE}${pagePath}`,
    isPartOf: { '@type': 'WebSite', '@id': `${BASE}/#website` },
  };
  const listLd = itemListLd({
    name: pageTitle,
    items: colleges.map((c) => ({
      name: c.nameEn,
      url: `${BASE}/colleges/${c.slug}`,
    })),
  });

  return (
    <div className="-mx-4 md:-mx-0">
      <PageRegion slug={r.slug as RegionSlug} />
      <RegionRail activeSlug={r.slug as RegionSlug} sticky />

      <div className="mx-auto mt-6 max-w-7xl px-4 md:px-0">
        <BreadcrumbsView crumbs={breadcrumbsFor(pagePath)} className="mb-0" />
      </div>

      <div className="mx-auto mt-10 max-w-7xl space-y-12 px-4 md:px-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }}
        />

        {/* Hero */}
        <header className="max-w-3xl">
          <p className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
            <RegionFlag slug={r.slug} className="h-4" />
            <IntentLink
              href={`/regions/${r.slug}`}
              className="text-forest-700 no-underline hover:text-forest-800"
            >
              {r.displayName}
            </IntentLink>
            <span className="text-stone-300">/</span>
            <IntentLink
              href={fieldHref(field)}
              className="text-forest-700 no-underline hover:text-forest-800"
            >
              {meta.titleLabel}
            </IntentLink>
          </p>
          <h1 className="mb-4 font-display text-4xl font-bold tracking-editorial text-ink md:text-5xl">
            {meta.titleLabel} in {r.proseName}
          </h1>
          <p className="m-0 text-lg leading-relaxed text-stone-700">
            {colleges.length} {colleges.length === 1 ? instSingular : instPlural} in {r.proseName}{' '}
            record an official faculty, school, college or academic division in {meta.label}. Each
            entry links directly to the institution’s profile and its official academic unit page so
            you can verify specific courses, entry requirements, tuition fees and deadlines before
            applying.
          </p>
          <LastUpdated date={SITE_REVIEWED} className="mt-5" />
        </header>

        {/* Sibling fields in this destination */}
        <nav aria-label={`Fields of study in ${r.displayName}`} className="flex flex-wrap gap-2">
          {siblingFields.map((entry) => {
            const active = entry.field === field;
            return (
              <IntentLink
                key={entry.field}
                href={regionFieldHref(r.slug, entry.field)}
                aria-current={active ? 'page' : undefined}
                className={
                  active
                    ? 'inline-flex items-center gap-1.5 rounded-full border border-forest-600 bg-forest-700 px-3.5 py-1.5 text-xs font-semibold text-cream-50 no-underline'
                    : 'inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-700 no-underline transition-colors hover:border-forest-300 hover:text-forest-700'
                }
              >
                <span>{entry.label}</span>
                <span className={active ? 'text-cream-100/90' : 'text-stone-400'}>
                  ({entry.count})
                </span>
              </IntentLink>
            );
          })}
        </nav>

        {/* Domestic vs International route context */}
        <section aria-label="Applicant status guidance">
          <AudienceGate audience="domestic" pageDefault={pageDefault}>
            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <p className="m-0 mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-700">
                Domestic students · {r.displayName}
              </p>
              <p className="m-0 text-sm leading-relaxed text-stone-700">
                Home students applying for {meta.label} in {r.proseName} typically apply via{' '}
                {r.primaryApplicationPlatform} and are assessed under domestic fee and seat
                schedules. Subject prerequisites, admissions tests and funding rules vary by
                institution and academic year — always verify on the official university and
                government portals before applying.
              </p>
            </div>
          </AudienceGate>
          <AudienceGate audience="international" pageDefault={pageDefault}>
            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <p className="m-0 mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-700">
                International students · applying to {r.proseName}
              </p>
              <p className="m-0 text-sm leading-relaxed text-stone-700">
                International applicants for {meta.label} in {r.proseName} typically apply via{' '}
                {r.primaryApplicationPlatform}, meet language-of-instruction and qualification
                equivalency rules set by each faculty, and — where studying on campus as a foreign
                national — obtain the relevant student visa ({r.visaName ?? 'check official portal'}
                ). Rules, fees and visa requirements change frequently — verify on the official
                university and government websites before acting.
              </p>
            </div>
          </AudienceGate>
        </section>

        {/* Universities in this destination with exact official organisation units */}
        <section aria-labelledby="region-field-colleges-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="region-field-colleges-heading"
                className="m-0 mb-1 font-display text-3xl font-bold tracking-editorial text-ink"
              >
                {isIndia ? 'Colleges & institutes' : 'Universities'} for {meta.label} in{' '}
                {r.proseName}
              </h2>
              <p className="m-0 text-sm text-stone-600">
                All {colleges.length} {colleges.length === 1 ? instSingular : instPlural} below list
                their official {meta.label} faculty, school or academic unit.
              </p>
            </div>
            <Link
              href={`${regionCategoryPath(r.slug, 'universities')}#field=${field}`}
              prefetch={false}
              className="inline-flex items-center gap-1 text-sm font-semibold text-forest-700 no-underline hover:text-forest-800"
            >
              Filter in full {categoryLabel('universities', r.slug).toLowerCase()} directory{' '}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {colleges.map((c) => {
              const units = (c.organisation ?? []).filter((u) => u.specialization === field);
              return (
                <article
                  key={c.slug}
                  className="flex flex-col rounded-2xl border border-stone-200 bg-white p-5"
                >
                  <div className="mb-1 flex items-start justify-between gap-3">
                    <h3 className="m-0 font-display text-lg font-bold leading-snug text-ink">
                      <IntentLink
                        href={`/colleges/${c.slug}`}
                        className="text-ink no-underline hover:text-forest-700"
                      >
                        {c.nameEn}
                      </IntentLink>
                    </h3>
                    {qsChip(c.ranking) && (
                      <span className="shrink-0 text-[11px] font-semibold text-stone-500">
                        {qsChip(c.ranking)}
                      </span>
                    )}
                  </div>
                  <p className="m-0 mb-3 text-xs text-stone-500">
                    {identityPlace(c)} · {collegeCategoryLabel(c)}
                  </p>

                  {units.length > 0 && (
                    <div className="mb-3 rounded-xl bg-cream-50/70 px-3.5 py-2.5">
                      <p className="m-0 mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                        Official {units.length === 1 ? 'unit' : 'units'}
                      </p>
                      <ul className="m-0 list-none space-y-1 p-0 text-xs leading-relaxed text-stone-800">
                        {units.map((u) => (
                          <li key={u.name}>
                            <a
                              href={u.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-forest-700 underline decoration-stone-300 underline-offset-2 hover:text-forest-800"
                            >
                              {u.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {c.admissionExams.length > 0 && (
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {c.admissionExams.slice(0, 3).map((ex) => (
                          <span
                            key={ex}
                            className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-medium text-stone-700"
                          >
                            {ex}
                          </span>
                        ))}
                      </div>
                      <IntentLink
                        href={`/colleges/${c.slug}`}
                        className="shrink-0 text-xs font-semibold text-forest-700 no-underline hover:text-forest-800"
                      >
                        Profile →
                      </IntentLink>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* Entrance exams in this destination */}
        {exams.length > 0 && (
          <section aria-labelledby="region-field-exams-heading">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <h2
                  id="region-field-exams-heading"
                  className="m-0 mb-1 font-display text-3xl font-bold tracking-editorial text-ink"
                >
                  Entrance &amp; language exams used in {r.proseName}
                </h2>
                <p className="m-0 text-sm text-stone-600">
                  Standardised tests accepted or required by {instPlural} in {r.proseName} for{' '}
                  {meta.label} and general admission.
                </p>
              </div>
              <IntentLink
                href={regionCategoryPath(r.slug, 'exams')}
                className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-forest-700 no-underline hover:text-forest-800 sm:inline-flex"
              >
                All {r.shortName} exams <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </IntentLink>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {exams.map((exam) => (
                <IntentLink
                  key={exam.slug}
                  href={`/exams/${exam.slug}`}
                  className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-5 no-underline transition-colors hover:border-forest-300"
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-bold text-ink group-hover:text-forest-700">
                      {exam.shortName}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                      {exam.domain.replace(/-/g, ' ')}
                    </span>
                  </div>
                  <p className="m-0 mb-2 text-sm text-stone-700">{exam.fullName}</p>
                  <p className="m-0 mt-auto line-clamp-2 text-xs text-stone-500">
                    {exam.frequency}
                  </p>
                </IntentLink>
              ))}
            </div>
          </section>
        )}

        {/* Guides */}
        {guides.length > 0 && (
          <section aria-labelledby="region-field-guides-heading">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <h2
                  id="region-field-guides-heading"
                  className="m-0 mb-1 font-display text-3xl font-bold tracking-editorial text-ink"
                >
                  Guides for {r.proseName}
                </h2>
                <p className="m-0 text-sm text-stone-600">
                  Step-by-step admissions, exam and funding guides verified against Tier-1 sources.
                </p>
              </div>
              <IntentLink
                href={regionCategoryPath(r.slug, 'guides')}
                className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-forest-700 no-underline hover:text-forest-800 sm:inline-flex"
              >
                All {r.shortName} guides <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </IntentLink>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((g) => (
                <IntentLink
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-5 no-underline transition-colors hover:border-forest-300"
                >
                  <span className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                    {g.category.replace(/-/g, ' ')} · {g.readMinutes} min read
                  </span>
                  <h3 className="m-0 mb-2 font-display text-base font-bold leading-snug text-ink group-hover:text-forest-700">
                    {g.titleEn}
                  </h3>
                  <p className="m-0 line-clamp-2 text-xs leading-relaxed text-stone-600">
                    {g.descriptionEn}
                  </p>
                </IntentLink>
              ))}
            </div>
          </section>
        )}

        {/* Related / Next steps + cross-region comparison */}
        <section className="rounded-3xl border border-forest-200/70 bg-forest-50/60 p-6 sm:p-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-stone-600">
            Related / Next steps
          </p>
          <h2 className="m-0 font-display text-2xl font-bold tracking-editorial text-ink">
            Compare {meta.label} options in {r.proseName}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-700">
            Put up to four {instPlural} in {r.proseName} side by side, estimate your annual budget,
            or track deadlines and entrance test dates in one place.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <ToolLink
              href={toolHref('compare-universities', r.slug)}
              className="inline-flex items-center gap-1.5 rounded-full bg-forest-700 px-5 py-2.5 text-sm font-semibold text-cream-50 no-underline hover:bg-forest-800"
            >
              Compare {instPlural} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ToolLink>
            <ToolLink
              href={toolHref('application-planner', r.slug)}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-forest-700 no-underline hover:border-forest-300"
            >
              Application Planner
            </ToolLink>
            <ToolLink
              href={toolHref('cost-planner', r.slug)}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-forest-700 no-underline hover:border-forest-300"
            >
              Cost &amp; Funding Planner
            </ToolLink>
            <IntentLink
              href={fieldHref(field)}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 no-underline hover:border-forest-300 hover:text-forest-700"
            >
              {meta.titleLabel} worldwide →
            </IntentLink>
          </div>

          {otherRegionsWithField.length > 0 && (
            <div className="mt-6 border-t border-forest-200/70 pt-5">
              <p className="m-0 mb-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-stone-600">
                {meta.titleLabel} in other destinations
              </p>
              <div className="flex flex-wrap gap-2">
                {otherRegionsWithField.map((other) => (
                  <IntentLink
                    key={other.slug}
                    href={regionFieldHref(other.slug, field)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-700 no-underline hover:border-forest-300 hover:text-forest-700"
                  >
                    <RegionFlag slug={other.slug} className="h-3" />
                    {other.displayName}
                  </IntentLink>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function examsForRegionField(field: Parameters<typeof examsForField>[0], region: RegionSlug) {
  return examsForField(field, region).slice(0, 9);
}
