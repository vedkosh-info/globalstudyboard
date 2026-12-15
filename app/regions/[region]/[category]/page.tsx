import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Clock } from 'lucide-react';
import { ArrowUpRight } from '@/components/icons/SpriteIcons';

import { getRegionBySlug, matchesRegion, REGION_SLUGS, type RegionSlug } from '@/lib/regions';
import {
  REGION_CATEGORIES,
  isRegionCategory,
  categoryLabel,
  categoryNoun,
  regionCategoryPath,
  type RegionCategory,
} from '@/lib/region-nav';
import { COLLEGES } from '@/lib/colleges';
import { ENTRANCE_EXAMS, type EntranceExam } from '@/lib/admission-guides';
import { GUIDES, type Guide } from '@/lib/guides';
import { topicsForGuide } from '@/lib/topic-guides';
import { tracksForRegion, trackForTopic, trackHref } from '@/lib/tracks';
import { itemListLd } from '@/lib/structured-data';
import CollegeDirectory from '@/components/CollegeDirectory';
import IntentLink from '@/components/IntentLink';
import { PlaceChips } from '@/components/PlaceDirectory';
import { directoryGroup, type DirectoryGroup } from '@/lib/college-directory';
import { placeHref, placeKind, placeRoots } from '@/lib/college-places';
import { USA_CENSUS_REGIONS } from '@/lib/place-registry';
import RegionRail from '@/components/RegionRail';
import PageRegion from '@/components/PageRegion';
import RegionFlag from '@/components/RegionFlag';
import LastUpdated from '@/components/LastUpdated';
import BreadcrumbsView from '@/components/BreadcrumbsView';
import { breadcrumbsFor } from '@/lib/cmi';
import { SITE_REVIEWED } from '@/lib/site-meta';
import { pageMetadata, regionOgImage, CYCLE_SHORT } from '@/lib/seo';
import { askHref } from '@/lib/ask-links';
import { DIRECTORY_UI } from '@/lib/directory-ui';

const BASE = 'https://www.globalstudyboard.com';

interface Props {
  params: Promise<{ region: string; category: string }>;
}

// generateStaticParams lists every valid URL (the lookup below is an exact match
// on the same list), so any other path is served as a static 404 instead of
// being rendered on demand.
export const dynamicParams = false;

/** All nine destinations × four categories = 36 static section pages. */
export function generateStaticParams() {
  return REGION_SLUGS.flatMap((region) =>
    REGION_CATEGORIES.map((category) => ({ region, category })),
  );
}

/**
 * Titles use the region's prose name ("in the United States", not "in United
 * States") and, for exams, the admissions cycle — every exam record carries a
 * verified date or falls back to the site review date. H1 = title.
 */
function metaFor(category: RegionCategory, name: string, isIndia: boolean) {
  switch (category) {
    case 'universities':
      return {
        title: `${isIndia ? 'Colleges' : 'Universities'} in ${name}: Profiles, Rankings & How to Apply`,
        description: `Explore ${isIndia ? 'colleges' : 'universities'} in ${name}: profiles, rankings where available, the entrance tests they accept, and how to apply — each linked to its official source.`,
      };
    case 'exams':
      return {
        title: `Entrance Exams for Studying in ${name} (${CYCLE_SHORT})`,
        description: `The standardised tests and entrance exams used by universities in ${name} — what they assess, eligibility, and official registration links. Free and verified.`,
      };
    case 'guides':
      return {
        title: `Guides to Studying in ${name}: Admissions, Visas, Costs & Careers`,
        description: `Plain-language, official-source guides for studying in ${name}: admissions, applications, student visas, costs, scholarships and careers.`,
      };
    case 'scholarships':
      return {
        title: isIndia
          ? `Scholarships & Funding for Students in ${name}`
          : `Scholarships & Funding for Studying in ${name}`,
        description: `Scholarships and funding routes for ${name}: who they are for, official links, and how to apply. Always verify amounts and deadlines on the official source.`,
      };
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region, category } = await params;
  const r = getRegionBySlug(region);
  if (!r || !isRegionCategory(category)) return { title: 'Not found', robots: { index: false, follow: false } };
  const m = metaFor(category, r.proseName, r.slug === 'india');
  return pageMetadata({
    title: m.title,
    description: m.description,
    path: `/regions/${r.slug}/${category}`,
    image: regionOgImage(r.slug),
    keywords: [
      `${categoryLabel(category, r.slug)} ${r.proseName}`,
      `study in ${r.proseName}`,
      `${r.shortName} ${categoryNoun(category, r.slug)}`,
      `${categoryNoun(category, r.slug)} for international students ${r.proseName}`,
    ],
  });
}

export default async function RegionCategoryPage({ params }: Props) {
  const { region, category } = await params;
  const r = getRegionBySlug(region);
  if (!r || !isRegionCategory(category)) notFound();

  const slug = r.slug;
  const label = categoryLabel(category, slug);
  const noun = categoryNoun(category, slug);
  const m = metaFor(category, r.proseName, slug === 'india');

  const universities =
    category === 'universities'
      ? [...COLLEGES.filter((c) => matchesRegion(slug, c.region, c.regions))].sort((a, b) =>
          a.nameEn.localeCompare(b.nameEn),
        )
      : [];
  // Rows grouped by the first place level: countries for a multi-country
  // destination, states for a one-country one. A college listed here from
  // another destination (`regions[]`) sits in a trailing group.
  const placeRootsHere = category === 'universities' ? placeRoots(slug) : [];
  const placedSlugs = new Set(placeRootsHere.flatMap((p) => p.colleges.map((c) => c.slug)));
  const unplaced = universities.filter((c) => !placedSlugs.has(c.slug));
  const universityGroups: DirectoryGroup[] = [
    ...placeRootsHere.map((p) =>
      directoryGroup(p.segments.join('-'), p.label, p.colleges, p.published ? placeHref(p) : undefined),
    ),
    ...(unplaced.length > 0 ? [directoryGroup('more', `Also listed for ${r.proseName}`, unplaced)] : []),
  ];
  // The place a destination's university list opens on: Delhi for India,
  // otherwise the place with the most profiles. The others are one tap away.
  const defaultPlaceKey =
    placeRootsHere.find((p) => slug === 'india' && p.segments.join('-') === 'delhi')?.segments.join('-') ??
    [...placeRootsHere].sort((a, b) => b.colleges.length - a.colleges.length)[0]?.segments.join('-');
  const placeChips = placeRootsHere
    .filter((p) => p.published || slug === 'usa')
    .map((p) => {
      const key = p.segments.join('-');
      return { key, label: p.name, href: p.published ? placeHref(p) : `#place-${key}`, count: p.colleges.length };
    });

  const exams =
    category === 'exams' ? ENTRANCE_EXAMS.filter((e) => matchesRegion(slug, e.region, e.regions)) : [];
  const guides =
    category === 'guides' ? GUIDES.filter((g) => matchesRegion(slug, g.region, g.regions)) : [];
  const scholarships =
    category === 'scholarships'
      ? GUIDES.filter((g) => matchesRegion(slug, g.region, g.regions) && g.category === 'scholarships')
      : [];

  const count =
    category === 'universities'
      ? universities.length
      : category === 'exams'
        ? exams.length
        : category === 'scholarships'
          ? scholarships.length
          : guides.length;

  const itemListItems: { name: string; url: string }[] =
    category === 'universities'
      ? universities.map((c) => ({ name: c.nameEn, url: `${BASE}/colleges/${c.slug}` }))
      : category === 'exams'
        ? exams.map((e) => ({ name: e.shortName, url: `${BASE}/exams/${e.slug}` }))
        : category === 'scholarships'
          ? scholarships.map((g) => ({ name: g.titleEn, url: `${BASE}/guides/${g.slug}` }))
          : guides.map((g) => ({ name: g.titleEn, url: `${BASE}/guides/${g.slug}` }));

  const collectionLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${BASE}/regions/${slug}/${category}`,
    name: m.title,
    description: m.description,
    inLanguage: 'en',
    url: `${BASE}/regions/${slug}/${category}`,
    isPartOf: { '@type': 'WebSite', '@id': `${BASE}/#website` },
  };
  const listLd = itemListLd({ name: m.title, items: itemListItems });

  // Guides grouped by TRACK — the region's spine — de-duplicated to each guide's
  // primary track; anything not tagged to a track falls into a trailing group.
  const guideGroups: { key: string; label: string; href?: string; items: Guide[] }[] =
    category !== 'guides'
      ? []
      : (() => {
          const regionTracks = tracksForRegion(slug);
          const trackKeys = new Set(regionTracks.map((t) => t.slug));
          const buckets = new Map<string, Guide[]>();
          const leftover: Guide[] = [];
          for (const g of guides) {
            let placed = false;
            for (const topic of topicsForGuide(g)) {
              const tr = trackForTopic(topic.slug);
              if (tr && tr.region === slug && trackKeys.has(tr.slug)) {
                if (!buckets.has(tr.slug)) buckets.set(tr.slug, []);
                buckets.get(tr.slug)!.push(g);
                placed = true;
                break;
              }
            }
            if (!placed) leftover.push(g);
          }
          const groups: { key: string; label: string; href?: string; items: Guide[] }[] = regionTracks
            .map((t) => ({ key: t.slug, label: t.label, href: trackHref(t), items: buckets.get(t.slug) ?? [] }))
            .filter((grp) => grp.items.length > 0);
          if (leftover.length > 0) {
            groups.push({ key: '_more', label: `More guides for ${r.proseName}`, items: leftover });
          }
          return groups;
        })();

  const chip =
    'inline-flex items-center rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-sm font-medium text-stone-700 no-underline transition-colors hover:border-forest-300 hover:text-forest-700';
  const activeChip =
    'inline-flex items-center rounded-full border border-forest-600 bg-forest-700 px-3.5 py-1.5 text-sm font-semibold text-cream-50 no-underline';

  return (
    <div className="-mx-4 md:-mx-0">
      <PageRegion slug={slug as RegionSlug} />
      <RegionRail activeSlug={slug as RegionSlug} sticky />

      <div className="mx-auto max-w-7xl px-4 md:px-0 mt-6">
        <BreadcrumbsView crumbs={breadcrumbsFor(`/regions/${slug}/${category}`)} className="mb-0" />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-0 space-y-10 mt-10">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />

        {/* Hero */}
        <header className="max-w-3xl">
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
            <RegionFlag slug={r.slug} className="h-4" />
            <IntentLink
              href={`/regions/${slug}`}
              className="text-forest-700 no-underline hover:text-forest-800"
            >
              {r.displayName}
            </IntentLink>
            <span className="text-stone-300">/</span>
            {label}
          </p>
          <h1 className="mb-4 font-display text-4xl font-bold tracking-editorial text-ink md:text-5xl">
            {m.title}
          </h1>
          <p className="text-lg leading-relaxed text-stone-700">{m.description}</p>
          <LastUpdated date={SITE_REVIEWED} className="mt-5" />
        </header>

        {/* Sibling section nav */}
        <nav aria-label={`${r.displayName} sections`} className="flex flex-wrap gap-2">
          <IntentLink href={`/regions/${slug}`} className={chip}>
            Overview
          </IntentLink>
          {REGION_CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <IntentLink
                key={cat}
                href={regionCategoryPath(slug, cat)}
                aria-current={active ? 'page' : undefined}
                className={active ? activeChip : chip}
              >
                {categoryLabel(cat, slug)}
              </IntentLink>
            );
          })}
        </nav>

        {category !== 'universities' && (
          <p className="text-sm text-stone-500">
            {count} {noun} for {r.proseName}.
          </p>
        )}

        {/* Universities */}
        {category === 'universities' && count > 0 && (
          slug === 'usa' ? (
            <details className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5">
              <summary className="cursor-pointer text-base font-semibold text-ink">Browse states and D.C.</summary>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {USA_CENSUS_REGIONS.map(({ label: censusRegion, subdivisions }) => (
                  <PlaceChips
                    key={censusRegion}
                    title={censusRegion}
                    places={placeChips.filter((place) => subdivisions.includes(place.key))}
                  />
                ))}
              </div>
              <a
                href="https://www.census.gov/data/data-tools/survey-explorer/geo.html"
                className="mt-4 inline-block text-sm text-forest-700 underline underline-offset-2"
              >
                U.S. Census regions
              </a>
            </details>
          ) : (
            // Non-USA: the place filter lives inside the university list below.
            null
          )
        )}

        {category === 'universities' && count > 0 && (
          <div id={`universities-${slug}`}>
            <CollegeDirectory
              key={slug}
              groups={universityGroups}
              label={`${label} in ${r.displayName}`}
              filterable
              placeKind={slug === 'usa' || placeRootsHere.length < 2 ? undefined : placeKind(placeRootsHere)}
              defaultPlace={slug === 'usa' ? undefined : defaultPlaceKey}
            />
          </div>
        )}

        {/* Exams */}
        {category === 'exams' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {exams.map((e) => (
              <ExamCard key={e.id} e={e} />
            ))}
          </div>
        )}

        {/* A directory rather than hundreds of repeated cards: every guide link
            remains in static HTML, grouped by its existing track, while titles
            stay readable and the full descriptions belong on the guide pages. */}
        {category === 'guides' && (
          <div className="space-y-10">
            <nav aria-label={DIRECTORY_UI.guideTrackNavigation} className="flex flex-wrap gap-2">
              {guideGroups.map((grp) => (
                <a key={grp.key} href={`#guide-track-${grp.key}`} className={chip}>
                  {grp.label} <span className="text-xs text-stone-600">{grp.items.length}</span>
                </a>
              ))}
            </nav>
            {guideGroups.map((grp) => (
              <section key={grp.key} id={`guide-track-${grp.key}`} aria-labelledby={`guide-track-heading-${grp.key}`} className="scroll-mt-2">
                {/* The track label is a real heading (page outline) AND a link up to
                    the track landing page — the Track layer was only ever linked
                    downward from hubs, never upward from these listings. */}
                <div className="section-rule mb-5">
                  <h2 id={`guide-track-heading-${grp.key}`} className="m-0 font-sans text-[length:inherit] font-semibold leading-[inherit] tracking-[inherit] text-inherit">
                    {grp.href ? (
                      <IntentLink href={grp.href} className="no-underline hover:text-forest-700">{grp.label}</IntentLink>
                    ) : grp.label}
                  </h2>
                </div>
                <ul className="m-0 grid list-none grid-cols-1 gap-x-8 p-0 lg:grid-cols-2">
                  {grp.items.map((g) => (
                    <li key={g.slug} className="m-0 border-b border-stone-200">
                      <IntentLink href={`/guides/${g.slug}`} className="block py-4 text-base font-medium leading-relaxed text-ink no-underline transition-colors hover:text-forest-700">
                        {g.titleEn}
                      </IntentLink>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        {/* Scholarships */}
        {category === 'scholarships' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {scholarships.map((g) => (
              <GuideCard key={g.slug} g={g} />
            ))}
          </div>
        )}

        {count === 0 && (
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center">
            <p className="m-0 text-stone-600">
              We don&rsquo;t cover {noun} for {r.proseName} yet.{' '}
              <IntentLink href={`/regions/${slug}`} className="font-semibold text-forest-700">
                Back to the {r.displayName} overview
              </IntentLink>
              .
            </p>
          </div>
        )}

        {/* CTA */}
        <section className="on-dark rounded-3xl bg-forest-700 px-6 py-10 text-cream-50 sm:px-12">
          <div className="max-w-2xl">
            <h2 className="mb-3 font-display text-2xl font-bold tracking-editorial md:text-3xl">
              Planning your application to {r.proseName}?
            </h2>
            <p className="m-0 mb-5 text-cream-50/85">
              See the full {r.displayName} overview — application platform, intakes, costs and visa
              facts, or search for related guides.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <IntentLink
                href={`/regions/${slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cream-50 px-6 py-3 font-semibold text-forest-900 no-underline transition-colors hover:bg-cream-100"
              >
                {r.displayName} overview
              </IntentLink>
              <IntentLink
                href={askHref({ region: slug })}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream-50/30 bg-transparent px-6 py-3 font-semibold text-cream-50 no-underline transition-colors hover:bg-cream-50/10"
              >
                Ask GSB about {r.proseName}
              </IntentLink>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function ExamCard({ e }: { e: EntranceExam }) {
  return (
    <IntentLink
      href={`/exams/${e.slug}`}
      className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-5 no-underline transition-colors hover:border-forest-300"
    >
      <div className="mb-2 flex items-center justify-between">
        <h2 className="m-0 font-display text-xl font-bold text-ink transition-colors group-hover:text-forest-700">
          {e.shortName}
        </h2>
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
          {e.domain.replace('-', ' ')}
        </span>
      </div>
      <p className="mb-3 line-clamp-3 text-base leading-relaxed text-stone-600">{e.fullName}</p>
      <div className="mt-auto pt-3 text-xs text-stone-500">{e.frequency.split('(')[0].trim()}</div>
    </IntentLink>
  );
}

function GuideCard({ g }: { g: Guide }) {
  return (
    <IntentLink
      href={`/guides/${g.slug}`}
      className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-5 no-underline transition-colors hover:border-forest-300"
    >
      <span className="mb-2 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        {g.readMinutes} min read
      </span>
      <h2 className="mb-2 font-display text-xl font-bold leading-snug tracking-editorial text-ink group-hover:text-forest-700">
        {g.titleEn}
      </h2>
      <p className="m-0 flex-1 text-base leading-relaxed text-stone-600">{g.descriptionEn}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-forest-700">
        Read guide <ArrowUpRight className="h-4 w-4" />
      </span>
    </IntentLink>
  );
}
