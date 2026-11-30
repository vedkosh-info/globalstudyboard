import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CalendarDays } from 'lucide-react';
import { ArrowUpRight } from '@/components/icons/SpriteIcons';

import {
  ADMISSIONS_CALENDARS,
  calendarHref,
  type CalendarMonth,
  type CalendarMilestone,
} from '@/lib/admissions-calendar';
import { TASK_KIND_LABEL } from '@/lib/planner';
import { getExamBySlug } from '@/lib/admission-guides';
import { getGuideBySlug } from '@/lib/guides';
import {
  REGIONS_ALPHABETICAL,
  REGION_SLUGS,
  getRegionBySlug,
  type RegionSlug,
} from '@/lib/regions';
import { regionCategoryPath, categoryLabel, REGION_CATEGORIES } from '@/lib/region-nav';
import { defaultAudienceFor, type Audience } from '@/lib/audience';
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
  params: Promise<{ region: string }>;
}

export function generateStaticParams() {
  return REGION_SLUGS.map((region) => ({ region }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = await params;
  const r = getRegionBySlug(region);
  if (!r) return { title: 'Not found', robots: { index: false, follow: false } };

  const title = `Admissions & Exam Calendar for ${r.proseName}`;
  return pageMetadata({
    title,
    description: `Month-by-month university application, entrance exam, scholarship and student-visa planning calendar for ${r.proseName} — for domestic and international students.`,
    path: calendarHref(r.slug),
    image: regionOgImage(r.slug),
    keywords: [
      `${r.shortName} university admissions calendar`,
      `when to apply to universities in ${r.proseName}`,
      `${r.shortName} entrance exam dates`,
      `${r.shortName} scholarship and visa timeline`,
    ],
  });
}

export default async function RegionCalendarPage({ params }: Props) {
  const { region } = await params;
  const r = getRegionBySlug(region);
  if (!r) notFound();

  const calendar = ADMISSIONS_CALENDARS[r.slug];
  const pageDefault = defaultAudienceFor(r.slug);
  const pagePath = calendarHref(r.slug);
  const pageTitle = `Admissions & Exam Calendar for ${r.proseName}`;

  // Preserve the authored chronological intake order of months while grouping multiple items in the same month.
  const rawMonthGroups: { month: CalendarMonth; items: CalendarMilestone[] }[] = [];
  for (const m of calendar.milestones) {
    const existing = rawMonthGroups.find((g) => g.month === m.month);
    if (existing) existing.items.push(m);
    else rawMonthGroups.push({ month: m.month, items: [m] });
  }
  const monthGroups = rawMonthGroups.map(({ month, items }) => {
    const groupAudience: Audience = items.every((i) => i.audience === 'domestic')
      ? 'domestic'
      : items.every((i) => i.audience === 'international')
        ? 'international'
        : 'common';
    return { month, items, groupAudience };
  });

  const collectionLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${BASE}${pagePath}`,
    name: pageTitle,
    description: calendar.cycleNote,
    inLanguage: 'en',
    url: `${BASE}${pagePath}`,
    isPartOf: { '@type': 'WebSite', '@id': `${BASE}/#website` },
  };

  const chip =
    'inline-flex items-center rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-sm font-medium text-stone-700 no-underline transition-colors hover:border-forest-300 hover:text-forest-700';

  return (
    <div className="-mx-4 md:-mx-0">
      <PageRegion slug={r.slug as RegionSlug} />
      <RegionRail activeSlug={r.slug as RegionSlug} sticky />

      <div className="mx-auto mt-6 max-w-7xl px-4 md:px-0">
        <BreadcrumbsView crumbs={breadcrumbsFor(pagePath)} className="mb-0" />
      </div>

      <div className="mx-auto mt-10 max-w-7xl space-y-10 px-4 md:px-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }}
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
            Admissions calendar
          </p>
          <h1 className="mb-4 font-display text-4xl font-bold tracking-editorial text-ink md:text-5xl">
            {pageTitle}
          </h1>
          <p className="m-0 text-lg leading-relaxed text-stone-700">{calendar.cycleNote}</p>
          <p className="m-0 mt-3 text-sm text-stone-600">
            <strong>Main intakes:</strong> {r.intakes.join(' · ')} ·{' '}
            <strong>Primary platform:</strong> {r.primaryApplicationPlatform}
          </p>
          <LastUpdated date={SITE_REVIEWED} className="mt-5" />
        </header>

        {/* Sibling destination section nav */}
        <nav aria-label={`${r.displayName} sections`} className="flex flex-wrap gap-2">
          <IntentLink href={`/regions/${r.slug}`} className={chip}>
            Overview
          </IntentLink>
          {REGION_CATEGORIES.map((cat) => (
            <IntentLink key={cat} href={regionCategoryPath(r.slug, cat)} className={chip}>
              {categoryLabel(cat, r.slug)}
            </IntentLink>
          ))}
          <span
            aria-current="page"
            className="inline-flex items-center rounded-full border border-forest-600 bg-forest-700 px-3.5 py-1.5 text-sm font-semibold text-cream-50"
          >
            Admissions calendar
          </span>
        </nav>

        {/* Audience & official-date safeguard banner */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-forest-200/80 bg-forest-50/60 p-5 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <p className="m-0 text-sm font-semibold text-ink">
              Personalised by the Domestic / International toggle in the header
            </p>
            <p className="m-0 mt-1 text-xs leading-relaxed text-stone-700">
              Switch between <strong>Domestic</strong> and <strong>International</strong> at the top
              of the page to highlight statutory home-student finance or international scholarship
              and student-visa windows. Exact deadlines change every academic year — always confirm
              on the linked official website before acting.
            </p>
          </div>
          <ToolLink
            href={toolHref('application-planner', r.slug)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-forest-700 px-4 py-2 text-xs font-semibold text-cream-50 no-underline hover:bg-forest-800"
          >
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            Track your dates in Planner
          </ToolLink>
        </div>

        {/* Month jump bar */}
        <nav aria-label="Jump to month" className="flex flex-wrap gap-1.5">
          {monthGroups.map(({ month, groupAudience }) => {
            const pill = (
              <a
                href={`#month-${month.toLowerCase()}`}
                className="inline-block rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-semibold text-stone-700 no-underline hover:border-forest-300 hover:text-forest-700"
              >
                {month}
              </a>
            );
            return groupAudience === 'common' ? (
              <span key={month}>{pill}</span>
            ) : (
              <AudienceGate key={month} audience={groupAudience} pageDefault={pageDefault}>
                {pill}
              </AudienceGate>
            );
          })}
        </nav>

        {/* Month-by-month timeline */}
        <div className="space-y-8">
          {monthGroups.map(({ month, items, groupAudience }) => {
            const sectionEl = (
              <section
                id={`month-${month.toLowerCase()}`}
                aria-labelledby={`heading-${month.toLowerCase()}`}
                className="rounded-2xl border border-stone-200 bg-white p-6"
              >
                <h2
                  id={`heading-${month.toLowerCase()}`}
                  className="m-0 mb-4 font-display text-2xl font-bold tracking-editorial text-ink"
                >
                  {month}
                </h2>
                <div className="space-y-4">
                  {items.map((item) => {
                    const exam = item.examSlug ? getExamBySlug(item.examSlug) : undefined;
                    const guide = item.guideSlug ? getGuideBySlug(item.guideSlug) : undefined;
                    return (
                      <AudienceGate
                        key={`${month}-${item.title}`}
                        audience={item.audience}
                        pageDefault={pageDefault}
                      >
                        <article className="rounded-xl border border-stone-200/80 bg-cream-50/40 p-4">
                          <div className="mb-1.5 flex flex-wrap items-center gap-2">
                            <span className="rounded-full border border-stone-300 bg-white px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-stone-700">
                              {TASK_KIND_LABEL[item.kind]}
                            </span>
                            {item.audience === 'domestic' && (
                              <span className="rounded-full bg-forest-50 px-2.5 py-0.5 text-[11px] font-semibold text-forest-800">
                                Domestic students
                              </span>
                            )}
                            {item.audience === 'international' && (
                              <span className="rounded-full bg-forest-50 px-2.5 py-0.5 text-[11px] font-semibold text-forest-800">
                                International students
                              </span>
                            )}
                          </div>
                          <h3 className="m-0 mb-1.5 font-display text-lg font-bold text-ink">
                            {item.title}
                          </h3>
                          <p className="m-0 text-sm leading-relaxed text-stone-700">{item.detail}</p>
                          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                            <a
                              href={item.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-forest-700 underline underline-offset-2 hover:text-forest-800"
                            >
                              Confirm on {item.sourceLabel} ↗
                            </a>
                            {exam && (
                              <IntentLink
                                href={`/exams/${exam.slug}`}
                                className="font-medium text-stone-700 no-underline hover:text-forest-700"
                              >
                                {exam.shortName} exam profile →
                              </IntentLink>
                            )}
                            {guide && (
                              <IntentLink
                                href={`/guides/${guide.slug}`}
                                className="font-medium text-stone-700 no-underline hover:text-forest-700"
                              >
                                Read guide: {guide.titleEn} →
                              </IntentLink>
                            )}
                          </div>
                        </article>
                      </AudienceGate>
                    );
                  })}
                </div>
              </section>
            );
            return groupAudience === 'common' ? (
              <div key={month}>{sectionEl}</div>
            ) : (
              <AudienceGate key={month} audience={groupAudience} pageDefault={pageDefault}>
                {sectionEl}
              </AudienceGate>
            );
          })}
        </div>

        {/* Next steps + other destination calendars */}
        <section className="rounded-3xl border border-forest-200/70 bg-forest-50/60 p-6 sm:p-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-stone-600">
            Related / Next steps
          </p>
          <h2 className="m-0 font-display text-2xl font-bold tracking-editorial text-ink">
            Build your checklist for {r.proseName}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-700">
            Shortlist universities in {r.proseName}, add your confirmed application and test dates,
            and unlock Domestic or International post-offer arrival checklists once an offer arrives.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <ToolLink
              href={toolHref('application-planner', r.slug)}
              className="inline-flex items-center gap-1.5 rounded-full bg-forest-700 px-5 py-2.5 text-sm font-semibold text-cream-50 no-underline hover:bg-forest-800"
            >
              Open Application Planner <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ToolLink>
            <ToolLink
              href={toolHref('scholarship-tracker', r.slug)}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-forest-700 no-underline hover:border-forest-300"
            >
              Scholarship Tracker
            </ToolLink>
            <IntentLink
              href="/calendar"
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 no-underline hover:border-forest-300 hover:text-forest-700"
            >
              All 9 destination calendars →
            </IntentLink>
          </div>

          <div className="mt-6 border-t border-forest-200/70 pt-5">
            <p className="m-0 mb-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-stone-600">
              Calendars for other study destinations
            </p>
            <div className="flex flex-wrap gap-2">
              {REGIONS_ALPHABETICAL.filter((other) => other.slug !== r.slug).map((other) => (
                <IntentLink
                  key={other.slug}
                  href={calendarHref(other.slug)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-700 no-underline hover:border-forest-300 hover:text-forest-700"
                >
                  <RegionFlag slug={other.slug} className="h-3" />
                  {other.displayName}
                </IntentLink>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
