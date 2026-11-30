import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from '@/components/icons/SpriteIcons';

import { SPECIALIZATIONS, COLLEGE_COUNTRY_INFO, identityPlace } from '@/lib/college-taxonomy';
import { qsChip } from '@/lib/college-labels';
import {
  FIELD_META,
  collegesForField,
  examsForField,
  fieldHref,
  guidesForField,
  isFieldSlug,
  regionFieldHref,
} from '@/lib/fields';
import { REGIONS_ALPHABETICAL } from '@/lib/regions';
import { itemListLd } from '@/lib/structured-data';
import BreadcrumbsView from '@/components/BreadcrumbsView';
import IntentLink from '@/components/IntentLink';
import LastUpdated from '@/components/LastUpdated';
import RegionFlag from '@/components/RegionFlag';
import ToolLink from '@/components/tools/ToolLink';
import { breadcrumbsFor } from '@/lib/cmi';
import { SITE_REVIEWED } from '@/lib/site-meta';
import { pageMetadata } from '@/lib/seo';
import { toolsIndexHref } from '@/lib/tool-hint';

const BASE = 'https://www.globalstudyboard.com';

export const dynamicParams = false;

interface Props {
  params: Promise<{ field: string }>;
}

export function generateStaticParams() {
  return SPECIALIZATIONS.map((field) => ({ field }));
}

function globalFieldTitle(titleLabel: string): string {
  const full = `Study ${titleLabel} Worldwide: Universities, Exams & Guides`;
  if (full.length <= 70) return full;
  const medium = `Study ${titleLabel} Worldwide: Universities & Exams`;
  if (medium.length <= 70) return medium;
  return `${titleLabel} Worldwide: Universities & Exams`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { field } = await params;
  if (!isFieldSlug(field)) {
    return { title: 'Field not found', robots: { index: false, follow: false } };
  }
  const meta = FIELD_META[field];
  const count = collegesForField(field).length;
  return pageMetadata({
    title: globalFieldTitle(meta.titleLabel),
    description: `Explore ${count} universities worldwide with official faculties or schools in ${meta.label}, plus accepted entrance exams and destination guides across 9 regions.`,
    path: fieldHref(field),
    keywords: [
      `study ${meta.label} worldwide`,
      `${meta.label} universities`,
      `${meta.label} entrance exams`,
      `${meta.label} admissions`,
    ],
  });
}

export default async function GlobalFieldHubPage({ params }: Props) {
  const { field } = await params;
  if (!isFieldSlug(field)) notFound();

  const meta = FIELD_META[field];
  const colleges = collegesForField(field);
  const exams = examsForField(field).slice(0, 12);
  const guides = guidesForField(field, undefined, 9);
  const byRegion = REGIONS_ALPHABETICAL.map((r) => ({
    region: r,
    colleges: collegesForField(field, r.slug),
  })).filter((entry) => entry.colleges.length > 0);

  const pageTitle = globalFieldTitle(meta.titleLabel);
  const collectionLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${BASE}${fieldHref(field)}`,
    name: pageTitle,
    description: meta.summary,
    inLanguage: 'en',
    url: `${BASE}${fieldHref(field)}`,
    isPartOf: { '@type': 'WebSite', '@id': `${BASE}/#website` },
  };
  const listLd = itemListLd({
    name: pageTitle,
    items: byRegion.map(({ region }) => ({
      name: `${meta.titleLabel} in ${region.proseName}`,
      url: `${BASE}${regionFieldHref(region.slug, field)}`,
    })),
  });

  return (
    <div className="mx-auto max-w-7xl space-y-12">
      <BreadcrumbsView crumbs={breadcrumbsFor(fieldHref(field))} />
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
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
          <IntentLink href="/fields" className="text-forest-700 no-underline hover:text-forest-800">
            Fields of study
          </IntentLink>
          <span className="mx-2 text-stone-300">/</span>
          Worldwide overview
        </p>
        <h1 className="mb-4 font-display text-4xl font-bold tracking-editorial text-ink md:text-5xl">
          {meta.titleLabel} worldwide
        </h1>
        <p className="m-0 text-lg leading-relaxed text-stone-700">
          {meta.summary} Across our catalogue, {colleges.length} university{' '}
          {colleges.length === 1 ? 'profile records' : 'profiles record'} an official unit in{' '}
          {meta.label} across {byRegion.length} study{' '}
          {byRegion.length === 1 ? 'destination' : 'destinations'}. Always verify individual degree
          programmes, language of instruction and entry requirements on the university’s official
          website.
        </p>
        <LastUpdated date={SITE_REVIEWED} className="mt-5" />
      </header>

      {/* Sibling field pills */}
      <nav aria-label="Other academic fields" className="flex flex-wrap gap-2">
        {SPECIALIZATIONS.map((other) => {
          const active = other === field;
          return (
            <IntentLink
              key={other}
              href={fieldHref(other)}
              aria-current={active ? 'page' : undefined}
              className={
                active
                  ? 'inline-flex items-center rounded-full border border-forest-600 bg-forest-700 px-3.5 py-1.5 text-xs font-semibold text-cream-50 no-underline'
                  : 'inline-flex items-center rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-700 no-underline transition-colors hover:border-forest-300 hover:text-forest-700'
              }
            >
              {FIELD_META[other].label}
            </IntentLink>
          );
        })}
      </nav>

      {/* Destination breakdown */}
      <section aria-labelledby="field-destinations-heading">
        <div className="mb-6">
          <h2
            id="field-destinations-heading"
            className="m-0 mb-1 font-display text-3xl font-bold tracking-editorial text-ink"
          >
            Choose a study destination for {meta.label}
          </h2>
          <p className="m-0 text-sm text-stone-600">
            Open a destination hub to inspect every university’s exact official faculty or school in{' '}
            {meta.label}, along with domestic and international entry routes.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {byRegion.map(({ region, colleges: regionColleges }) => (
            <IntentLink
              key={region.slug}
              href={regionFieldHref(region.slug, field)}
              className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-5 no-underline transition-colors hover:border-forest-300"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-display text-lg font-bold text-ink group-hover:text-forest-700">
                  <RegionFlag slug={region.slug} className="h-4" />
                  {region.displayName}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-stone-400 group-hover:text-forest-700" />
              </div>
              <p className="m-0 text-xs font-semibold text-forest-700">
                {regionColleges.length}{' '}
                {region.slug === 'india'
                  ? regionColleges.length === 1
                    ? 'college'
                    : 'colleges'
                  : regionColleges.length === 1
                    ? 'university'
                    : 'universities'}
              </p>
              <p className="m-0 mt-2 line-clamp-2 text-xs leading-relaxed text-stone-600">
                Includes{' '}
                {regionColleges
                  .slice(0, 3)
                  .map((c) => c.nameEn)
                  .join(', ')}
                {regionColleges.length > 3 ? ` and ${regionColleges.length - 3} more` : ''}.
              </p>
            </IntentLink>
          ))}
        </div>
      </section>

      {/* Entrance & standardized exams */}
      {exams.length > 0 && (
        <section aria-labelledby="field-exams-heading">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2
                id="field-exams-heading"
                className="m-0 mb-1 font-display text-3xl font-bold tracking-editorial text-ink"
              >
                Entrance &amp; standardized tests for {meta.label}
              </h2>
              <p className="m-0 text-sm text-stone-600">
                Subject-specific, aptitude and language tests commonly required or accepted across
                universities offering {meta.label}.
              </p>
            </div>
            <IntentLink
              href="/exams"
              className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-forest-700 no-underline hover:text-forest-800 sm:inline-flex"
            >
              All exams <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
                <p className="m-0 mt-auto text-xs text-stone-500 line-clamp-1">
                  {exam.conductingBody}
                </p>
              </IntentLink>
            ))}
          </div>
        </section>
      )}

      {/* Sample universities worldwide */}
      <section aria-labelledby="field-colleges-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="field-colleges-heading"
              className="m-0 mb-1 font-display text-3xl font-bold tracking-editorial text-ink"
            >
              Universities organised around {meta.label}
            </h2>
            <p className="m-0 text-sm text-stone-600">
              Showing {Math.min(18, colleges.length)} of {colleges.length} profiles worldwide — pick
              a destination above to see every institution in that region.
            </p>
          </div>
          <Link
            href={`/colleges#field=${field}`}
            prefetch={false}
            className="inline-flex items-center gap-1 text-sm font-semibold text-forest-700 no-underline hover:text-forest-800"
          >
            Filter all {colleges.length} in the global directory{' '}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {colleges.slice(0, 18).map((c) => {
            const units = (c.organisation ?? []).filter((u) => u.specialization === field);
            return (
              <article
                key={c.slug}
                className="flex flex-col rounded-2xl border border-stone-200 bg-white p-5"
              >
                <div className="mb-1.5 flex items-start justify-between gap-2">
                  <h3 className="m-0 font-display text-base font-bold leading-snug text-ink">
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
                  {identityPlace(c)}
                  {COLLEGE_COUNTRY_INFO[c.country] ? '' : ''}
                </p>
                {units.length > 0 && (
                  <ul className="m-0 mb-3 list-none space-y-1 p-0 text-xs text-stone-700">
                    {units.slice(0, 2).map((u) => (
                      <li key={u.name} className="truncate">
                        <a
                          href={u.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-forest-700 underline decoration-stone-300 underline-offset-2 hover:text-forest-800"
                        >
                          {u.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto border-t border-stone-100 pt-2.5">
                  <IntentLink
                    href={regionFieldHref(c.region, field)}
                    className="text-xs font-medium text-stone-600 no-underline hover:text-forest-700"
                  >
                    More in {COLLEGE_COUNTRY_INFO[c.country]?.label ?? c.region} →
                  </IntentLink>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Guides */}
      {guides.length > 0 && (
        <section aria-labelledby="field-guides-heading">
          <div className="mb-6">
            <h2
              id="field-guides-heading"
              className="m-0 mb-1 font-display text-3xl font-bold tracking-editorial text-ink"
            >
              Related admissions guides
            </h2>
            <p className="m-0 text-sm text-stone-600">
              Official-source guides covering degrees, entrance tests, eligibility and study routes
              connected to {meta.label}.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <IntentLink
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-5 no-underline transition-colors hover:border-forest-300"
              >
                <span className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                  <RegionFlag slug={g.region} className="h-3" />
                  {g.category.replace(/-/g, ' ')}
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

      {/* Next steps */}
      <section className="rounded-3xl border border-forest-200/70 bg-forest-50/60 p-6 sm:p-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-stone-600">
          Related / Next steps
        </p>
        <h2 className="m-0 font-display text-2xl font-bold tracking-editorial text-ink">
          Shortlist and compare {meta.label} options
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-700">
          Use our student tools to compare universities side by side, check reviewed programme
          requirements, or track application tasks and test scores. Always verify fees, deadlines
          and eligibility on the official university website before applying.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <IntentLink
            href="/fields"
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-800 no-underline hover:border-forest-300 hover:text-forest-700"
          >
            ← All 13 fields of study
          </IntentLink>
          <ToolLink
            href={toolsIndexHref(null)}
            className="inline-flex items-center gap-1.5 rounded-full bg-forest-700 px-5 py-2 text-sm font-semibold text-cream-50 no-underline hover:bg-forest-800"
          >
            Open student tools <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ToolLink>
        </div>
      </section>
    </div>
  );
}
