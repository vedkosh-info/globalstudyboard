import type { College } from '@/lib/colleges';

/**
 * Wave 21B — Peer-Destination Regional City-Hub Unlockers Across 7 Peer Destinations
 * (16 secular categorized College profiles -> 1,079 -> 1,095 colleges
 * and unlocks 9 brand-new regional city directories [354 -> 363 published place pages]):
 *
 *   - UK & Ireland (2 -> unlocks Lancaster, England):
 *       1. University of Cumbria
 *       2. Lancaster & Morecambe College
 *   - Europe (4 -> unlocks Gif-sur-Yvette, France & Espoo, Finland):
 *       3. CentraleSupélec
 *       4. ENS Paris-Saclay
 *       5. Laurea University of Applied Sciences
 *       6. Metropolia University of Applied Sciences – Karamalmi Campus
 *   - Canada (1 -> unlocks St. John's, Newfoundland and Labrador):
 *       7. College of the North Atlantic – Prince Philip Drive Campus
 *   - Middle East (1 -> unlocks Al Ain, UAE):
 *       8. Higher Colleges of Technology – Al Ain Campuses
 *   - USA (4 -> unlocks Newark, New Jersey & San Jose, California):
 *       9. Rutgers University–Newark
 *      10. Essex County College
 *      11. San José City College
 *      12. Evergreen Valley College
 *   - East & Southeast Asia (2 -> unlocks Shanghai, China):
 *      13. Shanghai Jiao Tong University
 *      14. NYU Shanghai
 *   - India (2 -> unlocks Mohali, Punjab):
 *      15. Plaksha University
 *      16. Amity University Punjab
 *
 * Every fact, academic unit, instruction note, admission pathway, and application route
 * was verified directly against live HTTP 200 (https=true, isRoot=false, captcha=false,
 * exactMatch=true) server-rendered official institutional subpages on 2026-12-14.
 */
export const WAVE21B_CITY_HUBS_BATCH: College[] = [
  // ───────────────── UK & IRELAND (2 -> unlocks Lancaster, England) ─────────────
  {
    id: 'university-of-cumbria',
    slug: 'university-of-cumbria',
    nameEn: 'University of Cumbria',
    type: 'public-university',
    category: 'public-university',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Lancaster',
    established: 2007,
    admissionExams: [
      'Course- and country-specific undergraduate or postgraduate academic entry qualifications (verified on cumbria.ac.uk)',
      'IELTS (generally IELTS 6.0 equivalent for undergraduate Level 4–6 entry) or the University of Cumbria online Password English Test (UKVI majority English-speaking country exemptions apply)',
    ],
    applicationPlatform:
      'University of Cumbria online undergraduate, postgraduate, international, and research application portals (PGCE teacher-training routes via the UK Department for Education)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.cumbria.ac.uk/about/',
    descriptionEn:
      'University of Cumbria is a public university in Lancaster, England, UK, established in 2007.',
    courses: [],
    instructionNote: {
      text: 'Established in 2007 from legacy institutions dating back to 1882, the University of Cumbria operates campuses across Lancaster, Carlisle, Ambleside, Barrow-in-Furness, Workington, and London, delivering undergraduate, postgraduate, apprenticeship, and research degrees in English.',
      sourceUrl: 'https://www.cumbria.ac.uk/about/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Faculty of Business, Industry and Leadership',
        specialization: 'business',
        sourceUrl: 'https://www.cumbria.ac.uk/about/',
        readOn: '2026-12-14',
      },
      {
        name: 'Institute of Engineering, Computing and Advanced Manufacturing',
        specialization: 'engineering',
        sourceUrl: 'https://www.cumbria.ac.uk/study/international-students/how-to-apply/',
        readOn: '2026-12-14',
      },
      {
        name: 'Institute of Engineering, Computing and Advanced Manufacturing (Computing)',
        specialization: 'computing',
        sourceUrl: 'https://www.cumbria.ac.uk/study/international-students/how-to-apply/',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Science, Environment, Education and Art (Sciences & Environment)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.cumbria.ac.uk/study/international-students/how-to-apply/',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Science, Environment, Education and Art (Education & Teacher Training)',
        specialization: 'education',
        sourceUrl: 'https://www.cumbria.ac.uk/study/international-students/how-to-apply/',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Science, Environment, Education and Art (Art & Design)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.cumbria.ac.uk/study/international-students/how-to-apply/',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.cumbria.ac.uk/study/international-students/how-to-apply/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply through the University of Cumbria’s application routes across undergraduate degrees, foundation years, postgraduate taught courses, PGCE teacher training, apprenticeships, and postgraduate research.',
        sourceUrl: 'https://www.cumbria.ac.uk/study/how-to-apply/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International undergraduate and postgraduate applicants apply directly online via cumbria.ac.uk, generally meeting IELTS 6.0 equivalent for undergraduate study (or taking the University’s online Password English Test or pre-sessional English), paying the required deposit to receive a Confirmation of Acceptance for Studies (CAS) for a UK Student visa.',
        sourceUrl: 'https://www.cumbria.ac.uk/study/international-students/how-to-apply/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'University of Cumbria — About Us', url: 'https://www.cumbria.ac.uk/about/', readOn: '2026-12-14' },
      { label: 'University of Cumbria — Student Life in Lancaster', url: 'https://www.cumbria.ac.uk/student-life/locations/lancaster/', readOn: '2026-12-14' },
      { label: 'University of Cumbria — How to Apply', url: 'https://www.cumbria.ac.uk/study/how-to-apply/', readOn: '2026-12-14' },
      { label: 'University of Cumbria — International Students: How to Apply', url: 'https://www.cumbria.ac.uk/study/international-students/how-to-apply/', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'lancaster-and-morecambe-college',
    slug: 'lancaster-and-morecambe-college',
    nameEn: 'Lancaster & Morecambe College',
    type: 'community-college',
    category: 'community-college',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Lancaster',
    admissionExams: [
      'Course-specific further education, T Level, apprenticeship, or Level 4/5 Higher National Certificate/Diploma (HNC/HND) entry prerequisites published on lmc.ac.uk',
    ],
    applicationPlatform:
      'Lancaster & Morecambe College online course and apprenticeship application routes on lmc.ac.uk',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.lmc.ac.uk/about',
    descriptionEn:
      'Lancaster & Morecambe College is a community college in Lancaster, England, UK.',
    courses: [],
    instructionNote: {
      text: 'Located on Morecambe Road, Lancaster (LA1 2TY) with more than 50 years of technical, professional, and creative education, Lancaster & Morecambe College delivers full-time, part-time, T Level, Higher Education, and apprenticeship programmes (linked with over 700 employers across 30 occupational areas) in English.',
      sourceUrl: 'https://www.lmc.ac.uk/about',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Business Higher National Certificate (HNC — Level 4)',
        specialization: 'business',
        sourceUrl: 'https://www.lmc.ac.uk/courses/higher-education',
        readOn: '2026-12-14',
      },
      {
        name: 'Engineering Higher National Certificate (HNC — Level 4)',
        specialization: 'engineering',
        sourceUrl: 'https://www.lmc.ac.uk/courses/higher-education',
        readOn: '2026-12-14',
      },
      {
        name: 'Fine Art Higher National Certificate (HNC — Level 4) & Diploma (HND — Level 5)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.lmc.ac.uk/courses/higher-education',
        readOn: '2026-12-14',
      },
      {
        name: 'Public Services HNC (Level 4), Community Sport & Physical Activity HNC & Sport HND (Level 5)',
        specialization: 'education',
        sourceUrl: 'https://www.lmc.ac.uk/courses/higher-education',
        readOn: '2026-12-14',
      },
      {
        name: 'AAT Accounting & Business Administrator Apprenticeships (Levels 2–4)',
        specialization: 'business',
        sourceUrl: 'https://www.lmc.ac.uk/courses/apprenticeship',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply directly on lmc.ac.uk for Level 4/5 Higher Education HNC/HND courses (delivered in partnership with The Lakes College, awarded by Pearson, at GBP 5,750 per course across full-time and part-time study).',
        sourceUrl: 'https://www.lmc.ac.uk/courses/higher-education',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Lancaster & Morecambe College primarily serves local and UK technical, vocational, apprenticeship, and Level 4–5 HNC/HND learners; overseas applicants should confirm residency and UK visa sponsorship eligibility with the college before applying.',
        sourceUrl: 'https://www.lmc.ac.uk/about',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Lancaster & Morecambe College — About Us', url: 'https://www.lmc.ac.uk/about', readOn: '2026-12-14' },
      { label: 'Lancaster & Morecambe College — Higher Education Courses (HNC/HND)', url: 'https://www.lmc.ac.uk/courses/higher-education', readOn: '2026-12-14' },
      { label: 'Lancaster & Morecambe College — Apprenticeship Courses', url: 'https://www.lmc.ac.uk/courses/apprenticeship', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  // ───────────────── EUROPE #1 (2 -> unlocks Gif-sur-Yvette, France) ────────────
  {
    id: 'centralesupelec',
    slug: 'centralesupelec',
    nameEn: 'CentraleSupélec',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'europe',
    country: 'france',
    city: 'Gif-sur-Yvette',
    admissionExams: [
      'Programme-specific admission file review and interviews for international Bachelor double/joint degrees and English-taught MSc / Master programmes (M1 or M2 entry based on ECTS/degree background)',
      'French-track Diplôme d’Ingénieur admission routes published on centralesupelec.fr',
    ],
    applicationPlatform:
      'CentraleSupélec online application portal (applicants enrolled at French institutions applying to the joint MSc in DataSciences and Business Analytics apply via the ESSEC platform)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.centralesupelec.fr/en/programmes/bachelor-computer-science-and-artificial-intelligence',
    descriptionEn:
      'CentraleSupélec is an institute of technology in Gif-sur-Yvette, France.',
    courses: [],
    instructionNote: {
      text: 'CentraleSupélec is a public engineering school headquartered at the Paris-Saclay campus (3 Rue Joliot Curie, 91190 Gif-sur-Yvette) that co-founded Université Paris-Saclay in 2020; it comprises four campuses in France (Paris-Saclay, Metz, Rennes, and Reims) with over 5,000 students (including 3,800 engineering students) and 18 research units, teaching in French and English.',
      sourceUrl: 'https://www.centralesupelec.fr/en/programmes/bachelor-computer-science-and-artificial-intelligence',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Engineering Sciences, Bachelor in Computer Science & AI (BITS Pilani) & International Bachelor Double Degrees (McGill, CityU HK, Korea Univ.)',
        specialization: 'engineering',
        sourceUrl: 'https://www.centralesupelec.fr/en/programmes/bachelor-computer-science-and-artificial-intelligence',
        readOn: '2026-12-14',
      },
      {
        name: 'Master of Science in Artificial Intelligence Applied to Society',
        specialization: 'computing',
        sourceUrl: 'https://www.centralesupelec.fr/en/programmes/master-science-artificial-intelligence',
        readOn: '2026-12-14',
      },
      {
        name: 'MSc in DataSciences and Business Analytics & Bachelor in AI, Data and Management Sciences (with ESSEC)',
        specialization: 'business',
        sourceUrl: 'https://www.centralesupelec.fr/en/programmes/msc-datasciences-and-business-analytics',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Candidates enrolled at a French higher education institution applying to the joint CentraleSupélec–ESSEC MSc in DataSciences and Business Analytics apply through the ESSEC platform; national engineering candidates follow CentraleSupélec’s French-track Diplôme d’Ingénieur routes.',
        sourceUrl: 'https://www.centralesupelec.fr/en/programmes/msc-datasciences-and-business-analytics',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International candidates apply directly via CentraleSupélec for English-taught Master of Science degrees such as the bac+5 MSc in Artificial Intelligence Applied to Society (1 year in M2 after a 4-year Bachelor’s / 240 ECTS or Master’s degree, or 2 years starting in M1; 2027 intake applications open).',
        sourceUrl: 'https://www.centralesupelec.fr/en/programmes/master-science-artificial-intelligence',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'CentraleSupélec — Bachelor in Computer Science and Artificial Intelligence (School Profile)', url: 'https://www.centralesupelec.fr/en/programmes/bachelor-computer-science-and-artificial-intelligence', readOn: '2026-12-14' },
      { label: 'CentraleSupélec — MSc in Artificial Intelligence Applied to Society', url: 'https://www.centralesupelec.fr/en/programmes/master-science-artificial-intelligence', readOn: '2026-12-14' },
      { label: 'CentraleSupélec — MSc in DataSciences and Business Analytics (with ESSEC)', url: 'https://www.centralesupelec.fr/en/programmes/msc-datasciences-and-business-analytics', readOn: '2026-12-14' },
      { label: 'CentraleSupélec — Paris Campus (Sébastienne Guyot) & Paris-Saclay Address', url: 'https://www.centralesupelec.fr/en/paris-campus-sebastienne-guyot', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'ens-paris-saclay',
    slug: 'ens-paris-saclay',
    nameEn: 'ENS Paris-Saclay',
    type: 'public-university',
    category: 'public-university',
    region: 'europe',
    country: 'france',
    city: 'Gif-sur-Yvette',
    admissionExams: [
      'First-year Competitive Examination (Concours) for civil-servant normalien status (second-year competitive entrance exam abolished on 1 September 2025 under MESR Official Bulletin No. 32)',
      'Academic-record file review and oral admission test (if required) for the normalien-student diploma pathway (L2/L3 entry) and Master/PhD programmes',
    ],
    applicationPlatform:
      'ENS Paris-Saclay Competitive Examination registration (first-year civil-servant route) and application-on-file portal (normalien-student Master & international routes)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://ens-paris-saclay.fr/en/school-higher-education-and-research',
    descriptionEn:
      'ENS Paris-Saclay is a public university in Gif-sur-Yvette, France.',
    courses: [],
    instructionNote: {
      text: 'Located at 4, avenue des Sciences, 91190 Gif-sur-Yvette, École normale supérieure Paris-Saclay trains future professors and researchers through a research-led multidisciplinary diploma spanning science, engineering, the social sciences, and design, with 80% of normalien students pursuing a PhD.',
      sourceUrl: 'https://ens-paris-saclay.fr/en/studying-ens-paris-saclay',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Sciences Teaching & Research Departments',
        specialization: 'natural-sciences',
        sourceUrl: 'https://ens-paris-saclay.fr/en/studying-ens-paris-saclay',
        readOn: '2026-12-14',
      },
      {
        name: 'Engineering Teaching & Research Departments',
        specialization: 'engineering',
        sourceUrl: 'https://ens-paris-saclay.fr/en/studying-ens-paris-saclay',
        readOn: '2026-12-14',
      },
      {
        name: 'Humanities and Social Sciences (SHS) Departments',
        specialization: 'social-sciences',
        sourceUrl: 'https://ens-paris-saclay.fr/en/application/master-admission-file',
        readOn: '2026-12-14',
      },
      {
        name: 'Design Department',
        specialization: 'architecture-design',
        sourceUrl: 'https://ens-paris-saclay.fr/en/studying-ens-paris-saclay',
        readOn: '2026-12-14',
      },
      {
        name: 'Languages (English) Department',
        specialization: 'arts-humanities',
        sourceUrl: 'https://ens-paris-saclay.fr/en/application/master-admission-file',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Candidates enter the first year as civil-servant normalien students via the Competitive Examination route; the second-year competitive entrance exam was abolished on 1 September 2025 under MESR Official Bulletin No. 32 of 28 August 2025, leaving second-year entry strictly through the student application pathway.',
        sourceUrl: 'https://ens-paris-saclay.fr/en/application/competitive-admission',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Foreign applicants apply according to degree level (Bachelor, Master on file, or PhD) via ens-paris-saclay.fr (exchange students coordinate through their home university); a strong level of French is required to follow courses taught in French.',
        sourceUrl: 'https://ens-paris-saclay.fr/en/application-international-students',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'ENS Paris-Saclay — A School for Higher Education and Research', url: 'https://ens-paris-saclay.fr/en/school-higher-education-and-research', readOn: '2026-12-14' },
      { label: 'ENS Paris-Saclay — Studying at ENS Paris-Saclay', url: 'https://ens-paris-saclay.fr/en/studying-ens-paris-saclay', readOn: '2026-12-14' },
      { label: 'ENS Paris-Saclay — Application for International Students', url: 'https://ens-paris-saclay.fr/en/application-international-students', readOn: '2026-12-14' },
      { label: 'ENS Paris-Saclay — Master: Admission on File', url: 'https://ens-paris-saclay.fr/en/application/master-admission-file', readOn: '2026-12-14' },
      { label: 'ENS Paris-Saclay — Competitive Admission', url: 'https://ens-paris-saclay.fr/en/application/competitive-admission', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  // ───────────────── EUROPE #2 (2 -> unlocks Espoo, Finland) ────────────────────
  {
    id: 'laurea-university-of-applied-sciences',
    slug: 'laurea-university-of-applied-sciences',
    nameEn: 'Laurea University of Applied Sciences',
    type: 'public-university',
    category: 'public-university',
    region: 'europe',
    country: 'finland',
    city: 'Espoo',
    admissionExams: [
      'Ylioppilastutkinto (Finnish Matriculation Examination), IB, European Baccalaureate (EB), RP/DIA, Finnish vocational qualification (120 credits / 180 competence points), or eligible foreign higher-education qualification for Bachelor’s UAS entry',
      'Bachelor’s or Master’s degree plus at least 24 months of subsequent post-graduation work experience for Master’s (UAS) entry',
      'YKI Finnish language skills test (A2 or B2) for annual tuition scholarship eligibility',
    ],
    applicationPlatform:
      'Studyinfo.fi national Finnish Joint Application (7–21 January 2027) and Laurea Separate / International Separate Application routes',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.laurea.fi/en/education/',
    descriptionEn:
      'Laurea University of Applied Sciences is a public university in Espoo, Finland.',
    courses: [],
    instructionNote: {
      text: 'Laurea University of Applied Sciences operates two campuses in Espoo — Leppävaara (near Sello Shopping Centre) and Otaniemi (in Northern Tapiola) — alongside campuses in Tikkurila (Vantaa), Hyvinkää, Porvoo, and Lohja, delivering Bachelor’s and Master’s (UAS) programmes in English and Finnish.',
      sourceUrl: 'https://www.laurea.fi/en/about-us/campuses/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Social Service and Nursing (Nursing, Physiotherapy, Social Services & Correctional Services)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.laurea.fi/en/education/',
        readOn: '2026-12-14',
      },
      {
        name: 'Service Business (Hospitality Management, Beauty & Cosmetics, Safety, Security & Risk Management)',
        specialization: 'business',
        sourceUrl: 'https://www.laurea.fi/en/education/',
        readOn: '2026-12-14',
      },
      {
        name: 'Business Management and Information Technology (Cyber Security & Developing Digital Services BIT)',
        specialization: 'computing',
        sourceUrl: 'https://www.laurea.fi/en/education/',
        readOn: '2026-12-14',
      },
      {
        name: 'Legal Expertise & Technology Law (Master School)',
        specialization: 'law',
        sourceUrl: 'https://www.laurea.fi/en/education/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply via Studyinfo.fi during the national Joint Application; Bachelor’s eligibility covers Finnish Matriculation, IB, European Baccalaureate (EB), RP/DIA, and Finnish vocational qualifications (120 credits / 180 competence points), while Master’s (UAS) applicants require a prior degree plus at least 24 months of subsequent post-graduation work experience.',
        sourceUrl: 'https://www.laurea.fi/en/education/apply-to-laurea/joint-application/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Non-EU/EEA students in English-taught programmes without an exemption document pay EUR 9,500 per academic year for Bachelor’s degrees (3.5 years) and EUR 11,000 per academic year for Master’s degrees (1.5–2.5 years), with up to 15% annual tuition scholarships available for completing 60 credits/year or passing the YKI Finnish test at A2 or B2.',
        sourceUrl: 'https://www.laurea.fi/en/education/apply-to-laurea/tuition-fees-and-scholarships/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Laurea UAS — Campuses (Leppävaara & Otaniemi in Espoo)', url: 'https://www.laurea.fi/en/about-us/campuses/', readOn: '2026-12-14' },
      { label: 'Laurea UAS — Education & Study Fields', url: 'https://www.laurea.fi/en/education/', readOn: '2026-12-14' },
      { label: 'Laurea UAS — Joint Application & General Eligibility', url: 'https://www.laurea.fi/en/education/apply-to-laurea/joint-application/', readOn: '2026-12-14' },
      { label: 'Laurea UAS — Tuition Fees and Scholarships', url: 'https://www.laurea.fi/en/education/apply-to-laurea/tuition-fees-and-scholarships/', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'metropolia-university-of-applied-sciences-karamalmi',
    slug: 'metropolia-university-of-applied-sciences-karamalmi',
    nameEn: 'Metropolia University of Applied Sciences – Karamalmi Campus',
    type: 'public-university',
    category: 'public-university',
    region: 'europe',
    country: 'finland',
    city: 'Espoo',
    admissionExams: [
      'National Finnish Studyinfo.fi Joint Application entrance examinations or rolling Separate Application selection methods published per programme on metropolia.fi',
    ],
    applicationPlatform:
      'Studyinfo.fi national Joint Application (Spring 7–21 Jan 2027; Autumn 30 Aug–9 Sep 2027; up to 6 programmes) and Metropolia Separate Rolling Application (1 Dec–31 Mar / 1 Apr–31 Jul)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.metropolia.fi/en/about-us/campuses/karamalmi-campus',
    descriptionEn:
      'Metropolia University of Applied Sciences – Karamalmi Campus is a public university in Espoo, Finland.',
    courses: [],
    instructionNote: {
      text: 'Karamalmi Campus in Espoo is Metropolia University of Applied Sciences’ technology and business campus (alongside Arabia and Myllypuro in Helsinki and Myyrmäki in Vantaa), delivering Bachelor’s and Master’s degrees in English and Finnish.',
      sourceUrl: 'https://www.metropolia.fi/en/about-us/campuses/karamalmi-campus',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Information Technology (Smart IoT Systems & Software Engineering) — Karamalmi Campus',
        specialization: 'computing',
        sourceUrl: 'https://www.metropolia.fi/en/about-us/campuses/karamalmi-campus',
        readOn: '2026-12-14',
      },
      {
        name: 'Industrial Management (Bachelor of Engineering) — Karamalmi Campus',
        specialization: 'engineering',
        sourceUrl: 'https://www.metropolia.fi/en/about-us/campuses/karamalmi-campus',
        readOn: '2026-12-14',
      },
      {
        name: 'European Business Administration, International Business & Analytics, Logistics & Business Management (Metropolia-wide)',
        specialization: 'business',
        sourceUrl: 'https://www.metropolia.fi/en/study-at-metropolia/tuition-fees',
        readOn: '2026-12-14',
      },
      {
        name: 'Nursing, Physiotherapy, Occupational Therapy, Paramedic Nursing & Social Services (Metropolia-wide)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.metropolia.fi/en/study-at-metropolia/tuition-fees',
        readOn: '2026-12-14',
      },
      {
        name: '3D Game Art, Game Design & XR Design (Metropolia-wide)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.metropolia.fi/en/study-at-metropolia/tuition-fees',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply to up to six Finnish higher-education programmes via Studyinfo.fi during Spring Joint Application I (7–21 January 2027 at 3 pm Finnish time) or Autumn Joint Application (30 August–9 September 2027), or via Metropolia’s rolling Separate Application (1 Dec–31 Mar and 1 Apr–31 Jul), noting Finland’s one-study-place-per-term rule.',
        sourceUrl: 'https://www.metropolia.fi/en/study-at-metropolia/applying',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Non-EU/EEA applicants without a qualifying exemption document valid on 1 August (autumn) or 1 January (spring) uploaded to Studyinfo.fi pay published annual tuition for studies starting after 31 July 2027 of EUR 11,500–12,000 for Bachelor’s degrees and EUR 12,500 for Master’s degrees, with Finnish-language-test scholarships available.',
        sourceUrl: 'https://www.metropolia.fi/en/study-at-metropolia/tuition-fees',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Metropolia UAS — Karamalmi Campus (Espoo)', url: 'https://www.metropolia.fi/en/about-us/campuses/karamalmi-campus', readOn: '2026-12-14' },
      { label: 'Metropolia UAS — Study at Metropolia', url: 'https://www.metropolia.fi/en/study-at-metropolia', readOn: '2026-12-14' },
      { label: 'Metropolia UAS — How to Apply (Joint & Separate Applications)', url: 'https://www.metropolia.fi/en/study-at-metropolia/applying', readOn: '2026-12-14' },
      { label: 'Metropolia UAS — Tuition Fees for Non-EU/EEA Students', url: 'https://www.metropolia.fi/en/study-at-metropolia/tuition-fees', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  // ───────────────── CANADA (1 -> unlocks St. John's, NL) ───────────────────────
  {
    id: 'college-of-the-north-atlantic-st-johns',
    slug: 'college-of-the-north-atlantic-st-johns',
    nameEn: 'College of the North Atlantic – Prince Philip Drive Campus',
    type: 'community-college',
    category: 'community-college',
    region: 'canada',
    country: 'canada',
    state: 'Newfoundland and Labrador',
    city: "St. John's",
    admissionExams: [
      'Programme-specific entrance requirements, age, and English language eligibility published on cna.nl.ca (confirm study-permit and IRCC requirements for international applicants)',
    ],
    applicationPlatform:
      'College of the North Atlantic online application portal on cna.nl.ca (CAD 30 non-refundable application fee for Canadian applicants)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.cna.nl.ca/explore-our-campuses/prince-philip-drive',
    descriptionEn:
      "College of the North Atlantic – Prince Philip Drive Campus is a community college in St. John's, Newfoundland and Labrador, Canada.",
    courses: [],
    instructionNote: {
      text: 'Located at 1 Prince Philip Drive (P.O. Box 1693, St. John’s, NL A1C 5P7) in Newfoundland and Labrador’s capital city, College of the North Atlantic’s Prince Philip Drive campus delivers English-taught career-focused programmes and has no on-campus student housing, partnering with SpacesShared and Memorial University Student Residences (Paton College, Macpherson College, and Burton’s Pond Apartments).',
      sourceUrl: 'https://www.cna.nl.ca/explore-our-campuses/prince-philip-drive',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'School of Academics, Applied Arts & Tourism',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.cna.nl.ca/programs-courses/our-schools',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Business & Information Technology (Business)',
        specialization: 'business',
        sourceUrl: 'https://www.cna.nl.ca/programs-courses/our-schools',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Business & Information Technology (Information Technology)',
        specialization: 'computing',
        sourceUrl: 'https://www.cna.nl.ca/programs-courses/our-schools',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Engineering Technology',
        specialization: 'engineering',
        sourceUrl: 'https://www.cna.nl.ca/programs-courses/our-schools',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.cna.nl.ca/programs-courses/our-schools',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Natural Resources & Industrial Trades & School of Sustainable Development',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.cna.nl.ca/programs-courses/our-schools',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Canadian applicants confirm programme entrance requirements in the CNA Program Guide and apply online via cna.nl.ca with a CAD 30 non-refundable application fee.',
        sourceUrl: 'https://www.cna.nl.ca/admissions/canadian-students',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International applicants review eligibility, language requirements, estimated program costs, PayMyTuition payment instructions, and active IRCC study-permit announcements through cna.nl.ca/admissions/international-students before applying.',
        sourceUrl: 'https://www.cna.nl.ca/admissions/international-students',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'College of the North Atlantic — Prince Philip Drive Campus (St. John’s)', url: 'https://www.cna.nl.ca/explore-our-campuses/prince-philip-drive', readOn: '2026-12-14' },
      { label: 'College of the North Atlantic — Admissions Overview', url: 'https://www.cna.nl.ca/admissions/', readOn: '2026-12-14' },
      { label: 'College of the North Atlantic — Canadian Students Admissions', url: 'https://www.cna.nl.ca/admissions/canadian-students', readOn: '2026-12-14' },
      { label: 'College of the North Atlantic — International Students Admissions', url: 'https://www.cna.nl.ca/admissions/international-students', readOn: '2026-12-14' },
      { label: 'College of the North Atlantic — Explore Our Six Schools', url: 'https://www.cna.nl.ca/programs-courses/our-schools', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  // ───────────────── MIDDLE EAST (1 -> unlocks Al Ain, UAE) ─────────────────────
  {
    id: 'higher-colleges-of-technology-al-ain',
    slug: 'higher-colleges-of-technology-al-ain',
    nameEn: 'Higher Colleges of Technology – Al Ain Campuses',
    type: 'public-university',
    category: 'public-university',
    region: 'middle-east',
    country: 'uae',
    city: 'Al Ain',
    admissionExams: [
      'Grade 12 high school completion and HCT placement/credential criteria via the National Admissions and Placement Office (NAPO)',
      'EmSAT (referenced on HCT Admissions)',
      'IELTS (at HCT-approved English language test centres where applicable)',
    ],
    applicationPlatform:
      'UAE National Admissions and Placement Office (NAPO) and HCT Portal (OneHCT toll-free 800663428; communication@hct.ac.ae)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://hct.ac.ae/en/campuses/hct-al-ain-campuses/',
    descriptionEn:
      'Higher Colleges of Technology – Al Ain Campuses is a public university in Al Ain, UAE.',
    courses: [],
    instructionNote: {
      text: 'Higher Colleges of Technology operates two campuses in Al Ain — Zakhir Campus and Falaj Hazaa Campus — delivering English-taught Bachelor and competency-based Diploma degrees across Education, Engineering Technology & Science, Health Sciences, Computer Information Science, and Business.',
      sourceUrl: 'https://hct.ac.ae/en/campuses/hct-al-ain-campuses/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Education (Bachelor of Education Early Childhood & Diploma in Teaching Assistant — Zakhir Campus)',
        specialization: 'education',
        sourceUrl: 'https://hct.ac.ae/en/campuses/hct-al-ain-campuses/',
        readOn: '2026-12-14',
      },
      {
        name: 'Engineering Technology & Science (Bachelor of Mechanical Engineering Technology — Zakhir Campus)',
        specialization: 'engineering',
        sourceUrl: 'https://hct.ac.ae/en/campuses/hct-al-ain-campuses/',
        readOn: '2026-12-14',
      },
      {
        name: 'Health Sciences (Zakhir Campus)',
        specialization: 'medicine-health',
        sourceUrl: 'https://hct.ac.ae/en/campuses/hct-al-ain-campuses/',
        readOn: '2026-12-14',
      },
      {
        name: 'Computer Information Science (Bachelor of Information Technology & Diploma in Applied Digital Transformation)',
        specialization: 'computing',
        sourceUrl: 'https://hct.ac.ae/en/campuses/hct-al-ain-campuses/',
        readOn: '2026-12-14',
      },
      {
        name: 'Business (Accounting, Finance, Tourism Management, Human Resource Management & Marketing — Falaj Hazaa Campus)',
        specialization: 'business',
        sourceUrl: 'https://hct.ac.ae/en/programs/business/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Eligible Grade 12 graduates, returning National Service students, and prior high school graduates apply during published admission windows (e.g., Fall 2026: 29 October 2025–7 August 2026) through NAPO and the HCT Portal, meeting EmSAT and IELTS placement benchmarks.',
        sourceUrl: 'https://hct.ac.ae/en/admissions/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Prospective international applicants should verify eligibility, tuition-paying seat availability, English test centre rules, and UAE student-visa sponsorship directly through HCT’s International Admissions portal on hct.ac.ae/en/admissions/.',
        sourceUrl: 'https://hct.ac.ae/en/admissions/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Higher Colleges of Technology — Al Ain Campuses (Zakhir & Falaj Hazaa)', url: 'https://hct.ac.ae/en/campuses/hct-al-ain-campuses/', readOn: '2026-12-14' },
      { label: 'Higher Colleges of Technology — Admissions & Dates', url: 'https://hct.ac.ae/en/admissions/', readOn: '2026-12-14' },
      { label: 'Higher Colleges of Technology — Business Programmes (Falaj Hazaa Campus)', url: 'https://hct.ac.ae/en/programs/business/', readOn: '2026-12-14' },
      { label: 'Higher Colleges of Technology — Campuses Network', url: 'https://hct.ac.ae/en/campuses/', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  // ───────────────── USA #1 (2 -> unlocks Newark, New Jersey) ───────────────────
  {
    id: 'rutgers-university-newark',
    slug: 'rutgers-university-newark',
    nameEn: 'Rutgers University–Newark',
    type: 'public-university',
    category: 'public-university',
    region: 'usa',
    country: 'usa',
    state: 'New Jersey',
    city: 'Newark',
    admissionExams: [
      'Holistic first-year review of high school academic record, essay, extracurriculars, and school choice (verify optional standardised testing and international English credentials on admissions.rutgers.edu)',
    ],
    applicationPlatform:
      'Rutgers Application or Common App for first-year applicants (select one only); Rutgers Application exclusively for transfer applicants',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.newark.rutgers.edu/academics',
    descriptionEn:
      'Rutgers University–Newark is a public university in Newark, New Jersey, USA.',
    courses: [],
    instructionNote: {
      text: 'An urban campus of Rutgers, The State University of New Jersey (MSCHE-accredited), Rutgers University–Newark teaches in English across six schools and colleges offering over 40 undergraduate majors and over 50 graduate and professional programmes, with a 13:1 student-to-faculty ratio and 99% of professors holding Ph.D. or J.D. degrees.',
      sourceUrl: 'https://www.newark.rutgers.edu/academics',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'School of Arts and Sciences–Newark & Graduate School–Newark',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.newark.rutgers.edu/academics/schools-colleges',
        readOn: '2026-12-14',
      },
      {
        name: 'Rutgers Business School–Newark',
        specialization: 'business',
        sourceUrl: 'https://www.newark.rutgers.edu/academics/schools-colleges',
        readOn: '2026-12-14',
      },
      {
        name: 'Rutgers Law School',
        specialization: 'law',
        sourceUrl: 'https://www.newark.rutgers.edu/academics/schools-colleges',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Criminal Justice & School of Public Affairs and Administration',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.newark.rutgers.edu/academics/schools-colleges',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'First-year applicants submit either the Rutgers Application or Common App by 1 November (Early Action) or 1 December (Regular Decision); transfer applicants must use the Rutgers Application by 1 October (Spring) or 1 February (Fall).',
        sourceUrl: 'https://admissions.rutgers.edu/apply',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International first-year applicants apply via the Rutgers Application or Common App (international transfers via the Rutgers Application) by the same published deadlines, reviewing campus-specific credential and English requirements under International Applicants on admissions.rutgers.edu/apply.',
        sourceUrl: 'https://admissions.rutgers.edu/apply',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Rutgers University–Newark — Academics Overview', url: 'https://www.newark.rutgers.edu/academics', readOn: '2026-12-14' },
      { label: 'Rutgers University–Newark — Schools and Colleges', url: 'https://www.newark.rutgers.edu/academics/schools-colleges', readOn: '2026-12-14' },
      { label: 'Rutgers University–Newark — Newark By The Numbers (2025–2026 Tuition & Research)', url: 'https://www.newark.rutgers.edu/meet-rutgers-newark/newark-numbers', readOn: '2026-12-14' },
      { label: 'Rutgers University — How to Apply (Deadlines & Platforms)', url: 'https://admissions.rutgers.edu/apply', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'essex-county-college',
    slug: 'essex-county-college',
    nameEn: 'Essex County College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'New Jersey',
    city: 'Newark',
    admissionExams: [
      'Open-access community college admission plus mandatory English and Mathematics placement testing prior to first-time registration',
      'IELTS (accepted English proficiency proof for F-1 international applicants prior to admission)',
      'TOEFL',
    ],
    applicationPlatform:
      'Essex County College online admissions portal and Enrollment Services Office (303 University Ave, Newark, NJ 07102; International Student Services Office for F-1 packets)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.essex.edu/about-essex-county-college/',
    descriptionEn:
      'Essex County College is a community college in Newark, New Jersey, USA.',
    courses: [],
    instructionNote: {
      text: 'Accredited since 1974 by the Middle States Commission on Higher Education (reaffirmed 22 June 2023) and licensed by the New Jersey Commission on Higher Education, Essex County College operates its main campus at 303 University Ave, Newark (NJ 07102) and its West Essex campus in West Caldwell, delivering associate degrees and certificates in English.',
      sourceUrl: 'https://www.essex.edu/about-essex-county-college/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Biology, Chemistry & Physics Division',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.essex.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Business Division',
        specialization: 'business',
        sourceUrl: 'https://www.essex.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Mathematics, Engineering Technologies & Computer Sciences (METCS) Division',
        specialization: 'engineering',
        sourceUrl: 'https://www.essex.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Mathematics, Engineering Technologies & Computer Sciences (Computer Sciences)',
        specialization: 'computing',
        sourceUrl: 'https://www.essex.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Nursing & Health Sciences Division',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.essex.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Humanities & Bilingual Studies & Social Sciences Divisions',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.essex.edu/academics/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply online or in person through Enrollment Services (303 University Ave, Room 4122B, Newark, NJ 07102; phone 973-877-3100), submitting transcripts and registration forms via MyECC / Web Services (allow 8 business days for Action Request form processing).',
        sourceUrl: 'https://www.essex.edu/enrollment/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'F-1 international applicants must submit complete packages by 1 May (Fall) or 1 August (Spring; no Summer F-1 entry), including a passing IELTS or TOEFL score, evaluated transcripts from an ECC-approved credential evaluator, immunization and I-20 forms, and bank statements showing at least USD 22,700 estimated annual cost of attendance / personal balance, or official sponsor bank statements showing at least USD 55,000 (general F-1 sponsor FAQ) or USD 30,000 (U.S. F-1 transfer checklist — confirm active ISSO threshold before applying).',
        sourceUrl: 'https://www.essex.edu/international-students/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Essex County College — About Essex County College & MSCHE Accreditation', url: 'https://www.essex.edu/about-essex-county-college/', readOn: '2026-12-14' },
      { label: 'Essex County College — Academic Divisions', url: 'https://www.essex.edu/academics/', readOn: '2026-12-14' },
      { label: 'Essex County College — Enrollment Services', url: 'https://www.essex.edu/enrollment/', readOn: '2026-12-14' },
      { label: 'Essex County College — International Students (F-1 Requirements & Deadlines)', url: 'https://www.essex.edu/international-students/', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  // ───────────────── USA #2 (2 -> unlocks San Jose, California) ─────────────────
  {
    id: 'san-jose-city-college',
    slug: 'san-jose-city-college',
    nameEn: 'San José City College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'San Jose',
    admissionExams: [
      'Open-access California community college admission via free Open CCCApply with Self-Guided Placement',
      'IELTS (accepted English proficiency proof for international student applicants alongside financial documentation)',
      'TOEFL',
    ],
    applicationPlatform:
      'Open CCCApply (free application; Admissions & Records at 408-288-3700 / sjcc.admissions@sjcc.edu)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.sjcc.edu/admissions-records/',
    descriptionEn:
      'San José City College is a community college in San Jose, California, USA.',
    courses: [],
    instructionNote: {
      text: 'Part of the San José-Evergreen Community College District (SJECCD) at 2100 Moorpark Avenue, San José (CA 95128), San José City College offers English-taught Associate of Arts (AA), Associate of Science (AS), Associate Degrees for Transfer (AA-T, AS-T), and Certificates of Achievement across seven academic divisions.',
      sourceUrl: 'https://www.sjcc.edu/counseling/degrees-certificates.aspx',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Allied Health & Wellness Division',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.sjcc.edu/counseling/degrees-certificates.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Business & Workforce Development Division',
        specialization: 'business',
        sourceUrl: 'https://www.sjcc.edu/counseling/degrees-certificates.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Mathematics & Science Division',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.sjcc.edu/counseling/degrees-certificates.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Computer Technology & Engineering Pathway',
        specialization: 'computing',
        sourceUrl: 'https://www.sjcc.edu/counseling/degrees-certificates.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Humanities, Language Arts & Library & Social Science Divisions',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.sjcc.edu/counseling/degrees-certificates.aspx',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Submit the free Open CCCApply application (with DMV Wallet or ID.me identity verification), receive your Student ID from sjcc.admissions@sjcc.edu, and complete Self-Guided Placement, orientation, counseling, registration, and FAFSA or California Dream Act financial aid steps.',
        sourceUrl: 'https://www.sjcc.edu/admissions-records/apply.aspx',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International students submit an online application via CCCApply, complete the International Student Application Form, provide English proficiency proof (such as TOEFL or IELTS), and submit financial documentation before class registration.',
        sourceUrl: 'https://www.sjcc.edu/admissions-records/apply.aspx',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'San José City College — Admissions & Records', url: 'https://www.sjcc.edu/admissions-records/', readOn: '2026-12-14' },
      { label: 'San José City College — Get Started / How to Apply', url: 'https://www.sjcc.edu/admissions-records/apply.aspx', readOn: '2026-12-14' },
      { label: 'San José City College — Degrees & Certificates Finder', url: 'https://www.sjcc.edu/counseling/degrees-certificates.aspx', readOn: '2026-12-14' },
      { label: 'San José City College — Fees, Refunds & Drop for Nonpayment Policy', url: 'https://www.sjcc.edu/admissions-records/fees-refunds.aspx', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'evergreen-valley-college',
    slug: 'evergreen-valley-college',
    nameEn: 'Evergreen Valley College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'San Jose',
    admissionExams: [
      'Open-access California community college admission via CCCApply (Guided Self-Placement exam available for ESL learners; AP scores and Credit for Prior Learning also accepted)',
    ],
    applicationPlatform:
      'CCCApply five-step online admission workflow (EVC Admissions & Records, S-1000T, evcar@evc.edu, 408-270-6441)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.evc.edu/about/index.html',
    descriptionEn:
      'Evergreen Valley College is a community college in San Jose, California, USA.',
    courses: [],
    instructionNote: {
      text: 'Located at 3095 Yerba Buena Road, San José (CA 95135) within the San José-Evergreen Community College District (SJECCD), Evergreen Valley College delivers English-taught Associate degrees, certificates, and transfer pathways where 63% of Associate degrees awarded are Associate Degree for Transfer awards.',
      sourceUrl: 'https://www.evc.edu/academics/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Guided Pathways & Associate Degrees for Transfer (AD-T — 63% of Associate Awards)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.evc.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Academic Divisions — Degrees, Programs & General Education Certification',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.evc.edu/services/admissions/index.html',
        readOn: '2026-12-14',
      },
      {
        name: 'Noncredit Education (Digital Literacy & ESL with Guided Self-Placement)',
        specialization: 'education',
        sourceUrl: 'https://www.evc.edu/services/admissions/apply.html',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Follow EVC’s five-step onboarding via CCCApply (Apply, Financial Aid, Orientation, Counseling, and Register for Classes); returning students away for more than a year reactivate their CCCApply account, and high school students may apply under Dual Enrollment.',
        sourceUrl: 'https://www.evc.edu/services/admissions/apply.html',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Applicants living outside the United States or residing in California for less than one year apply through EVC’s dedicated International Students application route (non-native English speakers take the Guided Self-Placement exam for ESL placement where needed).',
        sourceUrl: 'https://www.evc.edu/services/admissions/apply.html',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Evergreen Valley College — About EVC', url: 'https://www.evc.edu/about/index.html', readOn: '2026-12-14' },
      { label: 'Evergreen Valley College — Academics & Quick Facts', url: 'https://www.evc.edu/academics/', readOn: '2026-12-14' },
      { label: 'Evergreen Valley College — Admissions & Records', url: 'https://www.evc.edu/services/admissions/index.html', readOn: '2026-12-14' },
      { label: 'Evergreen Valley College — Apply to EVC (CCCApply 5 Steps)', url: 'https://www.evc.edu/services/admissions/apply.html', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  // ───────────────── EAST & SE ASIA (2 -> unlocks Shanghai, China) ──────────────
  {
    id: 'shanghai-jiao-tong-university',
    slug: 'shanghai-jiao-tong-university',
    nameEn: 'Shanghai Jiao Tong University',
    type: 'public-university',
    category: 'public-university',
    region: 'east-southeast-asia',
    country: 'china',
    city: 'Shanghai',
    admissionExams: [
      'China Scholastic Competency Assessment (CSCA — mandatory for formal international undergraduate admission)',
      'SAT (code 9184 — accepted for conditional pre-admission alongside CSCA submission by 30 June 2027)',
      'ACT (code 3038 — accepted for conditional pre-admission alongside CSCA submission by 30 June 2027)',
      'A-Levels (accepted alongside IB code N010601, UEC, or STPM for conditional pre-admission prior to CSCA submission)',
      'HSK Level 5 (200+) or HSK Level 6 (180+) for Chinese-taught undergraduate programmes',
      'IELTS (accepted English proficiency proof)',
      'TOEFL',
      'Duolingo English Test (accepted English proficiency proof)',
    ],
    applicationPlatform:
      'SJTU International Student Online Application System (apply.sjtu.edu.cn; RMB 800 non-refundable application fee; School of Medicine via shsmu.edu.cn/iso)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective',
    descriptionEn:
      'Shanghai Jiao Tong University is a public university in Shanghai, China.',
    courses: [],
    instructionNote: {
      text: 'Operating major campuses in Minhang (800 Dongchuan Road, Shanghai 200240) and Xuhui (1954 Huashan Road, Shanghai 200030), Shanghai Jiao Tong University offers international undergraduate, Master’s, and Ph.D. programmes taught in Chinese, English, and French (Engineering Cluster) alongside non-degree language and exchange tracks.',
      sourceUrl: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Undergraduate Chinese-Taught, English-Taught & French-Taught Engineering Cluster Programmes',
        specialization: 'engineering',
        sourceUrl: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective/application',
        readOn: '2026-12-14',
      },
      {
        name: 'Shanghai Jiao Tong University School of Medicine (Pudong)',
        specialization: 'medicine-health',
        sourceUrl: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective/degree-programs/387',
        readOn: '2026-12-14',
      },
      {
        name: 'Graduate School (Chinese- & English-Taught Master’s and Ph.D. Programmes)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective/application',
        readOn: '2026-12-14',
      },
      {
        name: 'International Chinese Education Center, School of Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'SJTU’s global portal coordinates international degree, pre-undergraduate, exchange, and language programmes (isc.d@sjtu.edu.cn for UG; gs.admission@sjtu.edu.cn for graduate); PRC nationals follow national admission channels on sjtu.edu.cn.',
        sourceUrl: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'For SJTU’s 2027 Chinese-taught international undergraduate brochure (apply.sjtu.edu.cn; English-taught, graduate, and School of Medicine tracks follow separate schedules/rules), non-Chinese applicants apply across three rounds (18 Nov 2026–5 Jan 2027, 6 Jan–28 Feb 2027, and 1–31 Mar 2027) with an RMB 800 fee, submitting CSCA (or SAT/ACT/A-Level/IB/UEC/STPM + CSCA by 30 June 2027), HSK 5 (200+)/HSK 6 (180+), and TOEFL/IELTS/Duolingo; published tuition is RMB 50,000/year plus RMB 800/year mandatory insurance.',
        sourceUrl: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective/degree-programs/387',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Shanghai Jiao Tong University — Prospective International Students Hub', url: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective', readOn: '2026-12-14' },
      { label: 'Shanghai Jiao Tong University — International Degree Application Routes', url: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective/application', readOn: '2026-12-14' },
      { label: 'Shanghai Jiao Tong University — 2027 International Undergraduate Programs, CSCA & Fees', url: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective/degree-programs/387', readOn: '2026-12-14' },
      { label: 'Shanghai Jiao Tong University — International Scholarships Overview', url: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective/scholarships', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'nyu-shanghai',
    slug: 'nyu-shanghai',
    nameEn: 'NYU Shanghai',
    type: 'private-university',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'china',
    city: 'Shanghai',
    admissionExams: [
      'NYU Shanghai undergraduate and graduate admission review (verify domestic Chinese vs international application deadlines and testing requirements on shanghai.nyu.edu/admissions)',
    ],
    applicationPlatform:
      'NYU Shanghai Undergraduate, Graduate, and Visiting Student admissions portals on shanghai.nyu.edu/admissions',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://shanghai.nyu.edu/page/who-we-are',
    descriptionEn:
      'NYU Shanghai is a private university in Shanghai, China.',
    courses: [],
    instructionNote: {
      text: 'One of New York University’s three portal campuses (alongside New York and Abu Dhabi), NYU Shanghai uses English as its language of instruction while requiring international undergraduates to achieve Mandarin Chinese proficiency; students pursue 19 majors, are encouraged to study away for up to two semesters across NYU’s global network, and earn both an NYU degree and a Chinese-accredited NYU Shanghai diploma.',
      sourceUrl: 'https://shanghai.nyu.edu/page/who-we-are',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Undergraduate Arts & Sciences & Core Curriculum (Social & Cultural Foundations, Writing, Language)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://shanghai.nyu.edu/undergraduate',
        readOn: '2026-12-14',
      },
      {
        name: 'Business & Business Honors Program',
        specialization: 'business',
        sourceUrl: 'https://shanghai.nyu.edu/undergraduate',
        readOn: '2026-12-14',
      },
      {
        name: 'Data Science, Computer Science & Algorithmic Thinking',
        specialization: 'computing',
        sourceUrl: 'https://shanghai.nyu.edu/undergraduate',
        readOn: '2026-12-14',
      },
      {
        name: 'Electrical Engineering & Transportation Systems (Graduate & Undergraduate Engineering)',
        specialization: 'engineering',
        sourceUrl: 'https://shanghai.nyu.edu/undergraduate',
        readOn: '2026-12-14',
      },
      {
        name: 'Chemistry, Mathematics, Neural Science & Physics (Graduate & Undergraduate Sciences)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://shanghai.nyu.edu/undergraduate',
        readOn: '2026-12-14',
      },
      {
        name: 'Public Administration & Sociology (Graduate Programmes)',
        specialization: 'social-sciences',
        sourceUrl: 'https://shanghai.nyu.edu/undergraduate',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Students from 30 provinces across China apply via NYU Shanghai’s four-year liberal arts and sciences undergraduate pathway (1:8 faculty-to-student ratio) or via NYU Shanghai’s international master’s and Ph.D. programmes.',
        sourceUrl: 'https://shanghai.nyu.edu/admissions',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International students representing more than 70 countries apply through NYU Shanghai’s Undergraduate (including Early Decision), Graduate, or Visiting Student routes on shanghai.nyu.edu/admissions, earning an NYU degree within NYU’s global network.',
        sourceUrl: 'https://shanghai.nyu.edu/admissions',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'NYU Shanghai — Who We Are (Dual Diploma, 19 Majors, 6 Master’s & 10 PhD)', url: 'https://shanghai.nyu.edu/page/who-we-are', readOn: '2026-12-14' },
      { label: 'NYU Shanghai — Admissions Overview', url: 'https://shanghai.nyu.edu/admissions', readOn: '2026-12-14' },
      { label: 'NYU Shanghai — Undergraduate Education & Study Away', url: 'https://shanghai.nyu.edu/undergraduate', readOn: '2026-12-14' },
      { label: 'NYU Shanghai — Graduate Education', url: 'https://shanghai.nyu.edu/academics/graduate-education', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  // ───────────────── INDIA (2 -> unlocks Mohali, Punjab) ────────────────────────
  {
    id: 'plaksha-university',
    slug: 'plaksha-university',
    nameEn: 'Plaksha University',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'private',
    region: 'india',
    country: 'india',
    state: 'Punjab',
    city: 'Mohali',
    admissionExams: [
      'Holistic Grade 12 (10+2) review from a recognized national or international board (AIU-recognized for international students) plus shortlisted Virtual Interaction (personal interview and technical assessment)',
      'English proficiency (school English-as-Medium-of-Instruction letter or English proficiency test score for international undergraduate applicants)',
    ],
    applicationPlatform:
      'Plaksha University online application portals on plaksha.edu.in (5 undergraduate rounds from Nov 2026 to Jun 2027)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://plaksha.edu.in/about-us',
    descriptionEn:
      'Plaksha University is an institute of technology in Mohali, Punjab, India.',
    courses: [],
    instructionNote: {
      text: 'Established by the Government of Punjab under the Punjab Private Universities Policy, 2010 and recognized under Section 2(f) of the UGC Act, 1956 at Alpha, Sector 101, IT City Rd, Sahibzada Ajit Singh Nagar (Mohali), Punjab 140306, Plaksha University delivers English-taught interdisciplinary BTech, Master of Science in Artificial Intelligence, Master of Science (Research), and PhD programmes.',
      sourceUrl: 'https://plaksha.edu.in/about-us',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Harish and Bina Shah School of AI & Computer Science; BTech in Computer Science & Artificial Intelligence',
        specialization: 'computing',
        sourceUrl: 'https://plaksha.edu.in/about-us',
        readOn: '2026-12-14',
      },
      {
        name: 'Binny Bansal Institute for Inventing the Future; BTech in Robotics & Autonomous Systems & Biological Systems Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://plaksha.edu.in/about-us',
        readOn: '2026-12-14',
      },
      {
        name: 'BTech in Data Science, Economics & Business',
        specialization: 'business',
        sourceUrl: 'https://plaksha.edu.in/about-us',
        readOn: '2026-12-14',
      },
      {
        name: '1-Year MS in AI, 2-Year Part-Time MS (Research) (40 Credits incl. 28 Research Credits) & Interdisciplinary PhD',
        specialization: 'natural-sciences',
        sourceUrl: 'https://plaksha.edu.in/programs/postgraduate',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Indian citizens and NRIs holding an Indian passport apply online across five undergraduate rounds (Round 1 opens 14 Nov 2026 through Round 5 opening 3 May 2027 and closing 6 June 2027; single form only; 15% Punjab domicile seats and 25%–100% tuition waivers available); Aug 2027 first-year BTech tuition is INR 8,82,000 plus hostel (INR 1,63,000), meal plan (INR 75,000), one-time admission fee (INR 55,000), and security deposit (INR 50,000).',
        sourceUrl: 'https://plaksha.edu.in/admissions/undergraduate/domestic',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Foreign nationals (including OCI/PIO) with AIU-recognized Grade 12 credentials, an English-medium letter or English test score, and age at least 18 as of 31 July of the admission year apply through Plaksha’s holistic international route (shortlisted candidates complete a two-part personal interview and technical assessment); Aug 2027 first-year tuition is INR 8,82,000 plus a INR 1,50,000 international supplementary fee alongside hostel, meal, admission, and refundable deposit charges.',
        sourceUrl: 'https://plaksha.edu.in/admissions/undergraduate/international',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Plaksha University — About Us (UGC Section 2(f) & Mohali Campus)', url: 'https://plaksha.edu.in/about-us', readOn: '2026-12-14' },
      { label: 'Plaksha University — BTech & Undergraduate Programs', url: 'https://plaksha.edu.in/programs/undergraduate', readOn: '2026-12-14' },
      { label: 'Plaksha University — Domestic Undergraduate Admissions & Aug 2027 Fees', url: 'https://plaksha.edu.in/admissions/undergraduate/domestic', readOn: '2026-12-14' },
      { label: 'Plaksha University — International Undergraduate Admissions & Aug 2027 Fees', url: 'https://plaksha.edu.in/admissions/undergraduate/international', readOn: '2026-12-14' },
      { label: 'Plaksha University — Postgraduate Programs (MS in AI & MS by Research)', url: 'https://plaksha.edu.in/programs/postgraduate', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'amity-university-punjab',
    slug: 'amity-university-punjab',
    nameEn: 'Amity University Punjab',
    type: 'private-university',
    category: 'private-university',
    region: 'india',
    country: 'india',
    state: 'Punjab',
    city: 'Mohali',
    admissionExams: [
      'Programme-specific Class XII / undergraduate eligibility and Amity University Punjab admission evaluation published on mohali.amity.edu (confirm programme-level entrance test and interview criteria per degree)',
    ],
    applicationPlatform:
      'Amity University Punjab online admission portal & Admission Microsite on mohali.amity.edu (toll-free 1800-20-26489; admissions@pb.amity.edu)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://mohali.amity.edu/about.aspx',
    descriptionEn:
      'Amity University Punjab is a private university in Mohali, Punjab, India.',
    courses: [],
    instructionNote: {
      text: 'Set on a 40-acre campus at Sector 82A, IT City, International Airport Road, Mohali, Punjab (140306), Amity University Punjab delivers English-taught undergraduate and postgraduate programmes across 13 academic schools including Engineering & Technology, Business Administration, Law, Architecture & Planning, Pharmacy, Health Sciences, Sciences, and Social Sciences.',
      sourceUrl: 'https://mohali.amity.edu/campus-infrastructure.aspx',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Amity School of Engineering and Technology',
        specialization: 'engineering',
        sourceUrl: 'https://mohali.amity.edu/about.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Amity School of Business Administration',
        specialization: 'business',
        sourceUrl: 'https://mohali.amity.edu/about.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Amity Law School (LLB & LL.M.)',
        specialization: 'law',
        sourceUrl: 'https://mohali.amity.edu/pg-programe.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Amity School of Architecture and Planning',
        specialization: 'architecture-design',
        sourceUrl: 'https://mohali.amity.edu/about.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Amity School of Health Sciences & Amity Institute of Pharmacy (B.Pharm)',
        specialization: 'medicine-health',
        sourceUrl: 'https://mohali.amity.edu/ug-programe.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Amity School of Biological Sciences, Chemical Sciences, Physical Sciences, Forensic Sciences & Earth & Environmental Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://mohali.amity.edu/about.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Amity School of Languages and Culture & Amity School of Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://mohali.amity.edu/about.aspx',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply online via Amity University Punjab’s admission portal for postgraduate degrees including MBA, MCA, M.Tech Computer Science & Engineering (AI & Machine Learning), LLB, LL.M., M.Sc., M.A., and M.Phil (Clinical Psychology) under a Choice Based Credit System, with an optional simultaneous online second degree (admissions@pb.amity.edu; 1800-20-26489).',
        sourceUrl: 'https://mohali.amity.edu/pg-programe.aspx',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International applicants apply through Amity University Punjab’s International Students admissions channel (admissions@pb.amity.edu), confirming degree equivalence, eligibility, hostel availability, and Indian student visa requirements directly on mohali.amity.edu.',
        sourceUrl: 'https://mohali.amity.edu/about.aspx',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Amity University Punjab — About Us & 13 Schools (Mohali)', url: 'https://mohali.amity.edu/about.aspx', readOn: '2026-12-14' },
      { label: 'Amity University Punjab — Undergraduate Programs', url: 'https://mohali.amity.edu/ug-programe.aspx', readOn: '2026-12-14' },
      { label: 'Amity University Punjab — Postgraduate Programs', url: 'https://mohali.amity.edu/pg-programe.aspx', readOn: '2026-12-14' },
      { label: 'Amity University Punjab — Campus Infrastructure (40-Acre Mohali Campus)', url: 'https://mohali.amity.edu/campus-infrastructure.aspx', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
];
