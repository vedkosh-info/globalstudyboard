import { PHOTO_REGISTRY, type PhotoAsset } from './photo-registry';
import type { RegionSlug } from './regions';

const REGION_PHOTOS: Partial<Record<RegionSlug, string>> = {
  india: 'regions/india/campus-quad-golden-hour',
  usa: 'regions/usa/collegiate-brick-autumn',
  canada: 'regions/canada/maple-campus-autumn',
  'uk-ireland': 'regions/uk-ireland/honey-stone-quad',
  europe: 'regions/europe/continental-courtyard',
  'australia-nz': 'regions/australia-nz/anu-campus',
  'east-southeast-asia': 'regions/east-southeast-asia/tokyo-hongo-campus',
};

const COLLEGE_PHOTOS = new Map<string, PhotoAsset>();
for (const photo of Object.values(PHOTO_REGISTRY)) {
  const slug = photo.provenance.institutionSlug;
  if (slug) COLLEGE_PHOTOS.set(slug, photo);
}

// Each instructional photograph has an explicit placement. Pages without a
// matching subject render directly into the content flow.
export const GUIDE_PHOTOS: Readonly<Record<string, string>> = {
  'biotechnology-and-bioengineering-degrees-across-asia': 'common/fields/biotechnology-lab',
};
export const TOPIC_PHOTOS: Readonly<Record<string, string>> = {
  'asia-computing-ai-and-data-in-depth': 'common/fields/computer-science-lab',
};

function photoFor(key: string | undefined): PhotoAsset | null {
  return key && Object.hasOwn(PHOTO_REGISTRY, key) ? PHOTO_REGISTRY[key] : null;
}

export { REGION_PHOTOS };
export const regionImage = (slug: RegionSlug) => photoFor(REGION_PHOTOS[slug]);
export const collegeImage = (slug: string) => COLLEGE_PHOTOS.get(slug) ?? null;
export const guideImage = (slug: string) => photoFor(Object.hasOwn(GUIDE_PHOTOS, slug) ? GUIDE_PHOTOS[slug] : undefined);
export const topicImage = (slug: string) => photoFor(Object.hasOwn(TOPIC_PHOTOS, slug) ? TOPIC_PHOTOS[slug] : undefined);
