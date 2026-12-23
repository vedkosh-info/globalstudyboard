import type { College, CollegeCountry } from './colleges';

/**
 * How a profile words its teaching language — one rule for the profile page and
 * the Compare tool, so the two never disagree.
 *
 * `instructionNote` is ONLY for the teaching language. A sentence that describes
 * the institution belongs in `overview`. IQA (December 2026) found 283 profiles
 * whose "Instruction" row printed a general description, so check-colleges now
 * refuses an `instructionNote` that does not match INSTRUCTION_NOTE_RE.
 */

const LANGUAGES =
  '(English|German|French|Dutch|Russian|Japanese|Korean|Chinese|Mandarin|Cantonese|Spanish|Italian|Arabic|Portuguese|Thai|Polish|Czech|Hungarian|Swedish|Finnish|Norwegian|Danish|Kazakh|Uzbek|Armenian|Georgian|Hebrew|Malay|Bahasa|Filipino|Hindi|Romanian|Bulgarian|Greek|Turkish|Catalan|Basque|Welsh|Irish|Gaelic|Estonian|Kyrgyz)';

/** True when a sentence states something about the language of teaching. */
export const INSTRUCTION_NOTE_RE = new RegExp(
  [
    '\\b(taught|instruction|instructed|teaching languages?|medium of|-medium|bilingual|trilingual|multilingual|institutional language|foreign-language|languages? of (study|teaching))\\b',
    `\\b${LANGUAGES}[- ](language|medium|taught|speaking|track|stream|proficiency|programmes?|programs?|courses?|degrees?|tracks|only)\\b`,
    `\\b(in|into|and|or) ${LANGUAGES}\\b`,
    `\\b${LANGUAGES}(,| and| or) ${LANGUAGES}\\b`,
    '\\blanguage (requirement|proficiency|of)\\b',
  ].join('|'),
  'i',
);

/**
 * Countries where English is the national language of university teaching, so
 * `englishTaught: true` can read as plainly "English-taught". Everywhere else a
 * true flag means the university offers English-taught programmes, not that all
 * teaching is in English (Tokyo, Heidelberg, the Sorbonne…).
 */
const ENGLISH_TEACHING_COUNTRIES: ReadonlySet<CollegeCountry> = new Set<CollegeCountry>([
  'usa',
  'canada',
  'uk',
  'ireland',
  'australia',
  'new-zealand',
]);

/** The "Instruction" line for a profile, or null when the profile states nothing. */
export function instructionLine(c: Pick<College, 'instructionNote' | 'englishTaught' | 'country'>): string | null {
  if (c.instructionNote) return c.instructionNote.text;
  if (c.englishTaught === undefined) return null;
  if (!c.englishTaught) return 'Local language';
  return ENGLISH_TEACHING_COUNTRIES.has(c.country) ? 'English-taught' : 'Offers English-taught programmes';
}
