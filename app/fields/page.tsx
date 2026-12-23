import type { Metadata } from 'next';
import { ArrowUpRight } from '@/components/icons/SpriteIcons';

import { SPECIALIZATIONS } from '@/lib/college-taxonomy';
import {
  FIELD_META,
  collegesForField,
  examsForField,
  fieldHref,
  regionFieldHref,
} from '@/lib/fields';
import { REGIONS_ALPHABETICAL } from '@/lib/regions';
import { itemListLd } from '@/lib/structured-data';
import IntentLink from '@/components/IntentLink';
import LastUpdated from '@/components/LastUpdated';
import RegionFlag from '@/components/RegionFlag';
import ToolLink from '@/components/tools/ToolLink';
import { SITE_REVIEWED } from '@/lib/site-meta';
import { pageMetadata } from '@/lib/seo';
import { toolsIndexHref } from '@/lib/tool-hint';

const BASE = 'https://www.globalstudyboard.com';
const TITLE = 'Fields of Study Worldwide: Universities, Entrance Exams & Guides';
const DESCRIPTION =
  'Browse 13 academic fields across eight study destinations — university faculties linked to official sources, entrance exams, and admissions guides.';

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/fields',
  keywords: [
    'fields of study worldwide',
    'universities by subject',
    'study engineering abroad',
    'study computer science worldwide',
    'study medicine worldwide',
    'study business and law',
  ],
});

export default function FieldsIndexPage() {
  const cards = SPECIALIZATIONS.map((spec) => {
    const meta = FIELD_META[spec];
    const totalColleges = collegesForField(spec).length;
    const totalExams = examsForField(spec).length;
    const byRegion = REGIONS_ALPHABETICAL.map((r) => ({
      region: r,
      count: collegesForField(spec, r.slug).length,
    })).filter((entry) => entry.count > 0);
    return { meta, totalColleges, totalExams, byRegion };
  });

  const collectionLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${BASE}/fields`,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: 'en',
    url: `${BASE}/fields`,
    isPartOf: { '@type': 'WebSite', '@id': `${BASE}/#website` },
  };
  const listLd = itemListLd({
    name: TITLE,
    items: cards.map(({ meta }) => ({
      name: meta.titleLabel,
      url: `${BASE}${fieldHref(meta.slug)}`,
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
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
          Academic disciplines · 9 destinations
        </p>
        <h1 className="mb-4 font-display text-4xl font-bold tracking-editorial text-ink md:text-5xl">
          Fields of study worldwide
        </h1>
        <p className="m-0 text-lg leading-relaxed text-stone-700">
          Explore universities organised around 13 academic fields across all eight study
          destinations. Every university listed in a field records a verified faculty, school,
          college or academic division on its official website, paired with the entrance tests and
          admissions guides that apply.
        </p>
        <LastUpdated date={SITE_REVIEWED} className="mt-5" />
      </header>

      <section aria-label="All academic fields" className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {cards.map(({ meta, totalColleges, totalExams, byRegion }) => (
          <article
            key={meta.slug}
            className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6"
          >
            <div className="mb-2 flex items-start justify-between gap-3">
              <h2 className="m-0 font-display text-2xl font-bold tracking-editorial text-ink">
                <IntentLink
                  href={fieldHref(meta.slug)}
                  className="text-ink no-underline transition-colors hover:text-forest-700"
                >
                  {meta.titleLabel}
                </IntentLink>
              </h2>
              <IntentLink
                href={fieldHref(meta.slug)}
                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-forest-700 no-underline hover:text-forest-800"
              >
                Overview <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </IntentLink>
            </div>

            <p className="m-0 mb-3 text-xs font-medium text-stone-500">
              {totalColleges} university {totalColleges === 1 ? 'profile' : 'profiles'} ·{' '}
              {byRegion.length} {byRegion.length === 1 ? 'destination' : 'destinations'} ·{' '}
              {totalExams} related {totalExams === 1 ? 'exam' : 'exams'}
            </p>

            <p className="m-0 mb-5 text-sm leading-relaxed text-stone-700">{meta.summary}</p>

            <div className="mt-auto border-t border-stone-100 pt-4">
              <p className="m-0 mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                Browse by destination
              </p>
              <div className="flex flex-wrap gap-1.5">
                {byRegion.map(({ region, count }) => (
                  <IntentLink
                    key={region.slug}
                    href={regionFieldHref(region.slug, meta.slug)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-cream-50/70 px-3 py-1 text-xs font-medium text-stone-700 no-underline transition-colors hover:border-forest-300 hover:text-forest-700"
                  >
                    <RegionFlag slug={region.slug} className="h-3" />
                    <span>{region.shortName}</span>
                    <span className="text-stone-500">({count})</span>
                  </IntentLink>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border border-forest-200/70 bg-forest-50/60 p-6 sm:p-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-stone-600">
          Next steps
        </p>
        <h2 className="m-0 font-display text-2xl font-bold tracking-editorial text-ink">
          Compare universities and plan your applications
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-700">
          Once you narrow down a field and study destination, compare universities side by side,
          estimate tuition and living costs, or track deadlines and entrance test scores with a free
          account. Always confirm programme availability and entry rules on each university’s
          official website.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <IntentLink
            href="/colleges"
            className="inline-flex items-center gap-1.5 rounded-full bg-forest-700 px-5 py-2.5 text-sm font-semibold text-cream-50 no-underline transition-colors hover:bg-forest-800"
          >
            All universities worldwide <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </IntentLink>
          <IntentLink
            href="/exams"
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 no-underline transition-colors hover:border-forest-300 hover:text-forest-700"
          >
            All entrance exams
          </IntentLink>
          <ToolLink
            href={toolsIndexHref(null)}
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-forest-700 no-underline transition-colors hover:border-forest-300"
          >
            Open student tools <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ToolLink>
        </div>
      </section>
    </div>
  );
}
