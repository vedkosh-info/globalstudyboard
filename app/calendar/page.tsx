import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendarDays } from 'lucide-react';
import { ArrowUpRight } from '@/components/icons/SpriteIcons';

import { ADMISSIONS_CALENDARS, calendarHref } from '@/lib/admissions-calendar';
import { REGIONS_ALPHABETICAL } from '@/lib/regions';
import { itemListLd } from '@/lib/structured-data';
import IntentLink from '@/components/IntentLink';
import LastUpdated from '@/components/LastUpdated';
import RegionFlag from '@/components/RegionFlag';
import ToolLink from '@/components/tools/ToolLink';
import { SITE_REVIEWED } from '@/lib/site-meta';
import { pageMetadata } from '@/lib/seo';
import { toolHref } from '@/lib/tools';

const BASE = 'https://www.globalstudyboard.com';
const TITLE = 'Global University Admissions & Exam Calendar by Destination';
const DESCRIPTION =
  'Month-by-month university application, entrance exam, scholarship and student-visa calendars across all nine study destinations — for domestic and international students.';

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/calendar',
  keywords: [
    'university admissions calendar',
    'study abroad timeline month by month',
    'entrance exam calendar',
    'scholarship and student visa timeline',
  ],
});

export default function GlobalCalendarIndexPage() {
  const cards = REGIONS_ALPHABETICAL.map((r) => ({
    region: r,
    calendar: ADMISSIONS_CALENDARS[r.slug],
  }));

  const collectionLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${BASE}/calendar`,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: 'en',
    url: `${BASE}/calendar`,
    isPartOf: { '@type': 'WebSite', '@id': `${BASE}/#website` },
  };
  const listLd = itemListLd({
    name: TITLE,
    items: cards.map(({ region }) => ({
      name: `Admissions & Exam Calendar for ${region.proseName}`,
      url: `${BASE}${calendarHref(region.slug)}`,
    })),
  });

  return (
    <div className="mx-auto max-w-7xl space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }}
      />

      <header className="max-w-3xl">
        <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
          <CalendarDays className="h-4 w-4 text-forest-700" aria-hidden="true" />
          Cycle planning · 9 destinations
        </p>
        <h1 className="mb-4 font-display text-4xl font-bold tracking-editorial text-ink md:text-5xl">
          Admissions &amp; exam calendars worldwide
        </h1>
        <p className="m-0 text-lg leading-relaxed text-stone-700">
          University intakes, entrance-exam registration windows, government scholarships and
          student-visa timelines run on completely different schedules across hemispheres. Pick a
          study destination below to view its month-by-month calendar — tailored to both domestic
          and international applicants — with direct links to official portals.
        </p>
        <LastUpdated date={SITE_REVIEWED} className="mt-5" />
      </header>

      <section aria-label="Destination calendars" className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ region, calendar }) => (
          <IntentLink
            key={region.slug}
            href={calendarHref(region.slug)}
            className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-6 no-underline transition-colors hover:border-forest-300"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-display text-xl font-bold text-ink group-hover:text-forest-700">
                <RegionFlag slug={region.slug} className="h-4" />
                {region.displayName}
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-stone-400 group-hover:text-forest-700" />
            </div>
            <p className="m-0 mb-3 text-xs font-semibold text-forest-700">
              Intakes: {region.intakes.join(' · ')}
            </p>
            <p className="m-0 mb-4 line-clamp-3 text-sm leading-relaxed text-stone-700">
              {calendar.cycleNote}
            </p>
            <p className="m-0 mt-auto border-t border-stone-100 pt-3 text-xs font-medium text-stone-500">
              {calendar.milestones.length} monthly milestones · Domestic &amp; international
            </p>
          </IntentLink>
        ))}
      </section>

      <section className="rounded-3xl border border-forest-200/70 bg-forest-50/60 p-6 sm:p-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-stone-600">
          Turn milestones into your personal timeline
        </p>
        <h2 className="m-0 font-display text-2xl font-bold tracking-editorial text-ink">
          Track exact deadlines and post-offer tasks in Application Planner
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-700">
          Once you confirm exact dates on your shortlisted universities’ websites, record your
          application deadlines, test sittings and post-offer enrolment or visa steps inside our
          free Application Planner.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <ToolLink
            href={toolHref('application-planner', null)}
            className="inline-flex items-center gap-1.5 rounded-full bg-forest-700 px-5 py-2.5 text-sm font-semibold text-cream-50 no-underline hover:bg-forest-800"
          >
            Open Application Planner <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ToolLink>
          <Link
            href="/exams"
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 no-underline hover:border-forest-300 hover:text-forest-700"
          >
            Browse all entrance exams
          </Link>
        </div>
      </section>
    </div>
  );
}
