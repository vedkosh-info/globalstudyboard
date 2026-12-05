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

export const WAVE6B_DIFFERENTIATION_PATCHES: Record<string, GuideDifferentiationPatch> = {
  ...WAVE6B_INDIA_PATCHES,
  ...WAVE6B_ASIA_PATCHES,
  ...WAVE6B_PEERS_PATCHES,
};

export const WAVE5B_DIFFERENTIATION_PATCHES: Record<string, GuideDifferentiationPatch> = {
  ...WAVE5B_RUSSIA_ME_PATCHES,
  ...WAVE5B_ASIA_INDIA_PATCHES,
  ...WAVE5B_PEERS_PATCHES,
  ...WAVE6B_DIFFERENTIATION_PATCHES,
};

/**
 * Applies Wave 5B–6B (2026-12-04) subject- and jurisdiction-specific differentiation
 * to legacy overlap guides across all 9 peer destinations while strictly preserving:
 * - `lastVerified` (unchanged; stamps `contentUpdated: '2026-12-04'` per Constitution §5)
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

  return {
    ...guide,
    descriptionEn: patch.descriptionEn,
    sections: nextSections,
    faqs: nextFaqs,
    contentUpdated: '2026-12-04',
  };
}
