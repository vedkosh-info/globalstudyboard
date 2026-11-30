// Check editorial photo evidence, placements and the files actually served.
import { existsSync, lstatSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { PHOTO_REGISTRY } from '../lib/photo-registry';
import { GUIDE_PHOTOS, REGION_PHOTOS, TOPIC_PHOTOS } from '../lib/images';
import { COLLEGES } from '../lib/colleges';
import { GUIDES } from '../lib/guides';
import { TOPICS } from '../lib/topics';

// Parse dimensions from the formats emitted by our encoder. No decompression is needed.
type Dimensions = { width: number; height: number };
function dimensions(buf: Buffer, format: '.avif' | '.webp'): Dimensions | null {
  if (format === '.webp') {
    if (buf.length < 20 || buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;
    for (let pos = 12; pos + 8 <= buf.length;) {
      const tag = buf.toString('ascii', pos, pos + 4);
      const size = buf.readUInt32LE(pos + 4);
      const p = pos + 8;
      if (p + size > buf.length) return null;
      if (tag === 'VP8X' && size >= 10) return { width: buf.readUIntLE(p + 4, 3) + 1, height: buf.readUIntLE(p + 7, 3) + 1 };
      if (tag === 'VP8 ' && size >= 10 && buf[p + 3] === 0x9d && buf[p + 4] === 0x01 && buf[p + 5] === 0x2a) return { width: buf.readUInt16LE(p + 6) & 0x3fff, height: buf.readUInt16LE(p + 8) & 0x3fff };
      if (tag === 'VP8L' && size >= 5 && buf[p] === 0x2f) return { width: 1 + buf[p + 1] + ((buf[p + 2] & 0x3f) << 8), height: 1 + (buf[p + 2] >> 6) + (buf[p + 3] << 2) + ((buf[p + 4] & 0x0f) << 10) };
      pos = p + size + (size % 2);
    }
    return null;
  }
  if (buf.length < 16 || buf.toString('ascii', 4, 8) !== 'ftyp' || !['avif', 'avis'].includes(buf.toString('ascii', 8, 12))) return null;
  const boxes = (start: number, end: number): Dimensions | null => {
    for (let pos = start; pos + 8 <= end;) {
      let size = buf.readUInt32BE(pos);
      const tag = buf.toString('ascii', pos + 4, pos + 8);
      let header = 8;
      if (size === 1) {
        if (pos + 16 > end) return null;
        const large = buf.readBigUInt64BE(pos + 8);
        if (large > BigInt(Number.MAX_SAFE_INTEGER)) return null;
        size = Number(large); header = 16;
      }
      if (size === 0) size = end - pos;
      if (size < header || pos + size > end) return null;
      const body = pos + header;
      if (tag === 'ispe' && size >= header + 12) return { width: buf.readUInt32BE(body + 4), height: buf.readUInt32BE(body + 8) };
      if (['meta', 'iprp', 'ipco'].includes(tag)) {
        const found = boxes(body + (tag === 'meta' ? 4 : 0), pos + size);
        if (found) return found;
      }
      pos += size;
    }
    return null;
  };
  return boxes(0, buf.length);
}

const CAPS = { src: 100 * 1024, srcWebp: 180 * 1024, srcSm: 30 * 1024, srcSmWebp: 45 * 1024 } as const;
const problems: string[] = [];
const knownFiles = new Set<string>();
const institutions = new Set<string>();
const colleges = new Map(COLLEGES.map((college) => [college.slug, college]));
const usedKeys = new Set<string>();
const cc0 = 'https://creativecommons.org/publicdomain/zero/1.0/';
const publicDomainMark = 'https://creativecommons.org/publicdomain/mark/1.0/';
// Editorial review dates use the project's calendar day on every build host.
const editorialToday = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
}).format(new Date());

for (const [placements, slugs] of [
  [GUIDE_PHOTOS, new Set(GUIDES.map((guide) => guide.slug))],
  [TOPIC_PHOTOS, new Set(TOPICS.map((topic) => topic.slug))],
] as const) {
  for (const [slug, key] of Object.entries(placements)) {
    if (!slugs.has(slug) || !Object.hasOwn(PHOTO_REGISTRY, key) || PHOTO_REGISTRY[key].provenance.institutionSlug) {
      problems.push(`PLACEMENT: ${slug} must use a registered contextual photo`);
    }
    usedKeys.add(key);
  }
}
for (const [region, key] of Object.entries(REGION_PHOTOS)) {
  if (!Object.hasOwn(PHOTO_REGISTRY, key) || !key.startsWith(`regions/${region}/`)) {
    problems.push(`PLACEMENT: ${region} must use a registered photo of that destination`);
  }
  usedKeys.add(key);
}

for (const [key, entry] of Object.entries(PHOTO_REGISTRY)) {
  const { provenance: photo } = entry;
  const date = new Date(photo.verifiedAt);
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(photo.verifiedAt) && !Number.isNaN(+date) &&
    date.toISOString().slice(0, 10) === photo.verifiedAt && photo.verifiedAt <= editorialToday;
  const validLicense = (photo.license === 'CC0-1.0' && photo.licenseUrl === cc0) ||
    (photo.license === 'public-domain' && photo.licenseUrl === publicDomainMark);
  if (photo.kind !== 'photo' || !validDate || !validLicense || !entry.alt.trim() ||
      !photo.author.trim() || !photo.subject.trim() || !photo.evidence.trim() ||
      !photo.sourceUrl.startsWith('https://') || !photo.originalUrl.startsWith('https://') ||
      photo.sourceUrl === photo.originalUrl) {
    problems.push(`PROVENANCE: ${key} needs a real photograph with file-level source, credit and rights evidence`);
  }

  if (photo.institutionSlug) {
    const college = colleges.get(photo.institutionSlug);
    if (!college || !key.startsWith(`regions/${college.region}/`) || institutions.has(photo.institutionSlug)) {
      problems.push(`INSTITUTION: ${key} must match one named institution and its destination`);
    }
    institutions.add(photo.institutionSlug);
  } else if (!usedKeys.has(key)) {
    problems.push(`UNUSED PHOTO: ${key} needs a reviewed placement`);
  }

  const base = entry.src.replace(/\.avif$/, '');
  if (!base.startsWith(`/images/${key}-photo-`) || !/^[a-z0-9/-]+-photo-[a-f0-9]{8,64}$/.test(base)) {
    problems.push(`PATH: ${key} must use a versioned local photo URL`);
    continue;
  }
  for (const slot of Object.keys(CAPS) as (keyof typeof CAPS)[]) {
    const small = slot === 'srcSm' || slot === 'srcSmWebp';
    const format = slot.endsWith('Webp') ? '.webp' : '.avif';
    const path = `${base}${small ? '-sm' : ''}${format}`;
    const file = join('public', path);
    if (entry[slot] !== path || knownFiles.has(file) || !existsSync(file) || !lstatSync(file).isFile()) {
      problems.push(`FILE: ${key} is missing a unique local variant at ${path}`);
      continue;
    }
    knownFiles.add(file);
    const bytes = readFileSync(file);
    const actual = dimensions(bytes, format);
    const width = small ? entry.widthSm : entry.width;
    const height = small ? entry.heightSm : entry.height;
    if (bytes.length > CAPS[slot]) problems.push(`BYTE CAP: ${path} exceeds ${CAPS[slot]} bytes`);
    if (!actual || actual.width !== width || actual.height !== height || width < 1 ||
        width > (small ? 560 : 1400) || Math.abs(width * 9 - height * 16) > 8) {
      problems.push(`DIMENSIONS: ${path} must match the registry and its 16:9 size limit`);
    }
  }
}

function checkDirectory(directory: string) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) checkDirectory(file);
    else if (!knownFiles.has(file)) problems.push(`UNREGISTERED FILE: ${file}`);
  }
}
if (existsSync('public/images')) checkDirectory('public/images');

if (problems.length) {
  console.error(problems.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`check-images: ${Object.keys(PHOTO_REGISTRY).length} photographs, ${knownFiles.size} registered files. Provenance fields, placement, dimensions and budgets pass.`);
}
