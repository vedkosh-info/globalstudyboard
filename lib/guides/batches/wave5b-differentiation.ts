import type { Guide } from '../../guides';
import { RESERVED_GUIDE_ANCHORS, sectionAnchors } from '../../section-anchors';
import {
  WAVE5B_RUSSIA_ME_PATCHES,
  type GuideDifferentiationPatch,
} from './wave5b-differentiation-russia-me';
import { WAVE5B_ASIA_INDIA_PATCHES } from './wave5b-differentiation-asia-india';
import { WAVE5B_PEERS_PATCHES } from './wave5b-differentiation-peers';
import { WAVE6B_INDIA_PATCHES } from './wave6b-differentiation-india';
import { WAVE6B_ASIA_PATCHES } from './wave6b-differentiation-asia';
import { WAVE6B_PEERS_PATCHES } from './wave6b-differentiation-peers';
import { WAVE7B_INDIA_PATCHES } from './wave7b-differentiation-india';
import { WAVE7B_ASIA_PATCHES } from './wave7b-differentiation-asia';
import { WAVE7B_PEERS_PATCHES } from './wave7b-differentiation-peers';
import { WAVE8B_INDIA_PATCHES } from './wave8b-differentiation-india';
import { WAVE8B_ASIA_PATCHES } from './wave8b-differentiation-asia';
import { WAVE8B_AMERICAS_ANZ_PATCHES } from './wave8b-differentiation-americas-anz';
import { WAVE8B_EMEA_PATCHES } from './wave8b-differentiation-emea';
import { WAVE9B_INDIA_PATCHES } from './wave9b-differentiation-india';
import { WAVE9B_ASIA_PATCHES } from './wave9b-differentiation-asia';
import { WAVE9B_AMERICAS_ANZ_PATCHES } from './wave9b-differentiation-americas-anz';
import { WAVE9B_RUSSIA_EMEA_PATCHES } from './wave9b-differentiation-russia-emea';
import { WAVE10B_INDIA_PATCHES } from './wave10b-differentiation-india';
import { WAVE10B_ASIA_PATCHES } from './wave10b-differentiation-asia';
import { WAVE10B_AMERICAS_ANZ_PATCHES } from './wave10b-differentiation-americas-anz';
import { WAVE10B_RUSSIA_EMEA_PATCHES } from './wave10b-differentiation-russia-emea';
import { WAVE11B_INDIA_PATCHES } from './wave11b-differentiation-india';
import { WAVE11B_ASIA_PATCHES } from './wave11b-differentiation-asia';
import { WAVE11B_AMERICAS_ANZ_PATCHES } from './wave11b-differentiation-americas-anz';
import { WAVE11B_RUSSIA_EMEA_PATCHES } from './wave11b-differentiation-russia-emea';
import { WAVE12B_INDIA_PATCHES } from './wave12b-differentiation-india';
import { WAVE12B_ASIA_PATCHES } from './wave12b-differentiation-asia';
import { WAVE12B_USA_PATCHES } from './wave12b-differentiation-usa';
import { WAVE12B_CANADA_ANZ_PATCHES } from './wave12b-differentiation-canada-anz';
import { WAVE12B_EUROPE_UK_PATCHES } from './wave12b-differentiation-europe-uk';
import { WAVE12B_RUSSIA_ME_PATCHES } from './wave12b-differentiation-russia-me';

export const WAVE6B_DIFFERENTIATION_PATCHES: Record<string, GuideDifferentiationPatch> = {
  ...WAVE6B_INDIA_PATCHES,
  ...WAVE6B_ASIA_PATCHES,
  ...WAVE6B_PEERS_PATCHES,
};

export const WAVE7B_DIFFERENTIATION_PATCHES: Record<string, GuideDifferentiationPatch> = {
  ...WAVE7B_INDIA_PATCHES,
  ...WAVE7B_ASIA_PATCHES,
  ...WAVE7B_PEERS_PATCHES,
};

export const WAVE8B_DIFFERENTIATION_PATCHES: Record<string, GuideDifferentiationPatch> = {
  ...WAVE8B_INDIA_PATCHES,
  ...WAVE8B_ASIA_PATCHES,
  ...WAVE8B_AMERICAS_ANZ_PATCHES,
  ...WAVE8B_EMEA_PATCHES,
};

export const WAVE9B_DIFFERENTIATION_PATCHES: Record<string, GuideDifferentiationPatch> = {
  ...WAVE9B_INDIA_PATCHES,
  ...WAVE9B_ASIA_PATCHES,
  ...WAVE9B_AMERICAS_ANZ_PATCHES,
  ...WAVE9B_RUSSIA_EMEA_PATCHES,
};

export const WAVE10B_DIFFERENTIATION_PATCHES: Record<string, GuideDifferentiationPatch> = {
  ...WAVE10B_INDIA_PATCHES,
  ...WAVE10B_ASIA_PATCHES,
  ...WAVE10B_AMERICAS_ANZ_PATCHES,
  ...WAVE10B_RUSSIA_EMEA_PATCHES,
};

export const WAVE11B_DIFFERENTIATION_PATCHES: Record<string, GuideDifferentiationPatch> = {
  ...WAVE11B_INDIA_PATCHES,
  ...WAVE11B_ASIA_PATCHES,
  ...WAVE11B_AMERICAS_ANZ_PATCHES,
  ...WAVE11B_RUSSIA_EMEA_PATCHES,
};

export const WAVE12B_DIFFERENTIATION_PATCHES: Record<string, GuideDifferentiationPatch> = {
  ...WAVE12B_INDIA_PATCHES,
  ...WAVE12B_ASIA_PATCHES,
  ...WAVE12B_USA_PATCHES,
  ...WAVE12B_CANADA_ANZ_PATCHES,
  ...WAVE12B_EUROPE_UK_PATCHES,
  ...WAVE12B_RUSSIA_ME_PATCHES,
};

export const WAVE5B_DIFFERENTIATION_PATCHES: Record<string, GuideDifferentiationPatch> = {
  ...WAVE5B_RUSSIA_ME_PATCHES,
  ...WAVE5B_ASIA_INDIA_PATCHES,
  ...WAVE5B_PEERS_PATCHES,
  ...WAVE6B_DIFFERENTIATION_PATCHES,
  ...WAVE7B_DIFFERENTIATION_PATCHES,
  ...WAVE8B_DIFFERENTIATION_PATCHES,
  ...WAVE9B_DIFFERENTIATION_PATCHES,
  ...WAVE10B_DIFFERENTIATION_PATCHES,
  ...WAVE11B_DIFFERENTIATION_PATCHES,
  ...WAVE12B_DIFFERENTIATION_PATCHES,
};

/**
 * Applies Wave 5B–6B (2026-12-04), Wave 7B–10B (2026-12-06), and Wave 11B–12B (2026-12-07) subject- and jurisdiction-specific differentiation
 * to legacy overlap guides across all 9 peer destinations while strictly preserving:
 * - `lastVerified` (unchanged; stamps `contentUpdated: '2026-12-04'` on Wave 5B–6B, `'2026-12-06'` on Wave 7B–10B, and `'2026-12-07'` on Wave 11B–12B per Constitution §5)
 * - `sources`, section/FAQ `sourceUrls`, `region`, `regions`, `category`, and all CMI relationship arrays
 * - every section's original `#anchor` ID (`sectionAnchors`) so deep links never break (§13.1a)
 * - every section's and FAQ's `audience` tag (§16.7)
 */
export function applyWave5BDifferentiation(guide: Guide): Guide {
  const patch = WAVE5B_DIFFERENTIATION_PATCHES[guide.slug];
  if (!patch) return guide;

  if (patch.sections.length !== guide.sections.length) {
    throw new Error(
      `Wave 5B patch section count mismatch for ${guide.slug}: expected ${guide.sections.length}, got ${patch.sections.length}`
    );
  }

  const origAnchors = sectionAnchors(guide.sections, RESERVED_GUIDE_ANCHORS);
  const origFaqs = guide.faqs ?? [];

  const nextSections = patch.sections.map((sec, idx) => {
    const orig = guide.sections[idx];
    return {
      ...sec,
      id: orig.id ?? origAnchors[idx],
      ...(orig.audience ? { audience: orig.audience } : {}),
      ...(orig.sourceUrls && !sec.sourceUrls ? { sourceUrls: orig.sourceUrls } : {}),
    };
  });

  const nextFaqs = patch.faqs.map((faq, idx) => {
    const orig = origFaqs[idx];
    return {
      ...faq,
      ...(orig?.audience ? { audience: orig.audience } : {}),
      ...(orig?.sourceUrls && !faq.sourceUrls ? { sourceUrls: orig.sourceUrls } : {}),
    };
  });

  const contentUpdated =
    guide.slug === 'scholarships-to-study-in-new-zealand' ||
    guide.slug in WAVE11B_DIFFERENTIATION_PATCHES ||
    guide.slug in WAVE12B_DIFFERENTIATION_PATCHES
      ? '2026-12-07'
      : guide.slug in WAVE7B_DIFFERENTIATION_PATCHES ||
          guide.slug in WAVE8B_DIFFERENTIATION_PATCHES ||
          guide.slug in WAVE9B_DIFFERENTIATION_PATCHES ||
          guide.slug in WAVE10B_DIFFERENTIATION_PATCHES
        ? '2026-12-06'
        : '2026-12-04';

  const effectiveUpdated =
    guide.contentUpdated && guide.contentUpdated > contentUpdated
      ? guide.contentUpdated
      : contentUpdated;

  return {
    ...guide,
    descriptionEn: patch.descriptionEn,
    sections: nextSections,
    faqs: nextFaqs,
    ...(effectiveUpdated > guide.lastVerified ? { contentUpdated: effectiveUpdated } : {}),
  };
}
