// Server-only projection. The browser requests just its destination's static JSON.
import { CONTENT_INDEX } from './cmi';
import { GUIDES } from './guides';
import { ENTRANCE_EXAMS } from './admission-guides';
import { FIELD_META, fieldsForRegion, regionFieldHref } from './fields';
import { ADMISSIONS_CALENDARS, calendarHref } from './admissions-calendar';
import { getRegionBySlug, resolveDisplayRegions, type RegionSlug } from './regions';
import type { SearchCatalogue, SearchEntry } from './search-types';

const guideRegions = new Map(GUIDES.map((guide) => [guide.slug, resolveDisplayRegions(guide.region, guide.regions)]));
const examRegions = new Map(ENTRANCE_EXAMS.map((exam) => [exam.slug, resolveDisplayRegions(exam.region, exam.regions)]));

export function searchCatalogue(region: RegionSlug): SearchCatalogue {
  const items: SearchEntry[] = CONTENT_INDEX.filter((unit) => {
    if (unit.type === 'guide') return guideRegions.get(unit.slug)?.includes(region) ?? false;
    if (unit.type === 'exam') return examRegions.get(unit.slug)?.includes(region) ?? false;
    return unit.region === null || resolveDisplayRegions(unit.region).includes(region);
  }).map(({ type, slug, title, subtitle, url, keywords, sections }) => ({
    type,
    slug,
    title,
    subtitle,
    url,
    keywords,
    ...(sections?.length ? { sections } : {}),
  }));

  const r = getRegionBySlug(region);
  const proseName = r?.proseName ?? region;
  const displayName = r?.displayName ?? region;
  const shortName = r?.shortName ?? region;
  const instSingular = region === 'india' ? 'college' : 'university';
  const instPlural = region === 'india' ? 'colleges' : 'universities';

  const fields: SearchEntry[] = fieldsForRegion(region).map((entry) => {
    const meta = FIELD_META[entry.field];
    const noun = entry.count === 1 ? instSingular : instPlural;
    return {
      type: 'field',
      slug: `${region}-${entry.field}`,
      title: `${meta.titleLabel} in ${proseName}`,
      subtitle: `${entry.count} ${noun} with official ${meta.label} faculties, accepted exams and admission routes.`,
      url: regionFieldHref(region, entry.field),
      keywords: [
        meta.titleLabel,
        meta.label,
        entry.field.replace(/-/g, ' '),
        meta.summary,
        'field of study fields of study subject subjects specialization major degree faculty school',
        displayName,
        proseName,
        shortName,
      ]
        .join(' ')
        .toLowerCase(),
    };
  });

  const cal = ADMISSIONS_CALENDARS[region];
  const calendars: SearchEntry[] = cal
    ? [
        {
          type: 'calendar',
          slug: `${region}-calendar`,
          title: `Admissions & Exam Calendar for ${proseName}`,
          subtitle: cal.cycleNote,
          url: calendarHref(region),
          keywords: [
            `admissions and exam calendar for ${proseName}`,
            'admissions calendar exam calendar intake timeline month by month schedule when to apply deadlines',
            displayName,
            proseName,
            shortName,
            cal.cycleNote,
            ...cal.milestones.map((m) => `${m.month} ${m.title} ${m.detail}`),
          ]
            .join(' ')
            .toLowerCase(),
        },
      ]
    : [];

  // Keep place, field, and calendar slices separate so clients loaded before
  // these slices existed still read the original result types cleanly.
  return {
    region,
    items: items.filter((item) => item.type !== 'place'),
    places: items.filter((item) => item.type === 'place'),
    fields,
    calendars,
  };
}
