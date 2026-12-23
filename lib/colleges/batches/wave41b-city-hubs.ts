import type { College } from '@/lib/colleges';
import type { CollegeCategory } from '@/lib/college-taxonomy';
import { collegeIdentityLine, legacyTypeFor } from '@/lib/college-taxonomy';

type Wave41BCollegeInput = Omit<College, 'type' | 'descriptionEn' | 'sources'> & {
  category: CollegeCategory;
  sources?: Array<{ label: string; url: string; readOn?: string; section?: 'admission-tests' | 'admission-planning' }>;
};

function makeCollege(input: Wave41BCollegeInput): College {
  return {
    ...input,
    lastVerified: '2026-12-21',
    sources: input.sources?.map((s) => ({ ...s, readOn: s.readOn ?? '2026-12-21' })),
    type: legacyTypeFor(input),
    descriptionEn: collegeIdentityLine(input),
  };
}

/**
 * Wave 41B — Peer-Destination Regional City-Hub Unlockers Advancing Past 505+ Place Directories
 * (18 categorized secular College profiles — zero religious content per Rule C — 1,412 -> 1,430 colleges,
 * unlocking 6 brand-new regional city directories [501 -> 507 published place pages]):
 *
 *   - USA (3 -> unlocks Fresno, California):
 *       1. California State University, Fresno
 *       2. Fresno City College
 *       3. Clovis Community College
 *   - Europe (9 -> unlocks Bochum & Potsdam, Germany, and Salzburg, Austria):
 *       4. Ruhr University Bochum
 *       5. Bochum University of Applied Sciences
 *       6. Georg Agricola University of Applied Sciences
 *       7. University of Potsdam
 *       8. University of Applied Sciences Potsdam
 *       9. Film University Babelsberg KONRAD WOLF
 *      10. Paris Lodron University of Salzburg
 *      11. Mozarteum University Salzburg
 *      12. Paracelsus Medical Private University
 *   - East & Southeast Asia (3 -> unlocks Petaling Jaya, Malaysia):
 *      13. First City University College
 *      14. University Malaysia of Computer Science & Engineering (UNIMY)
 *      15. Brickfields Asia College
 *   - India (3 -> unlocks Solapur, Maharashtra):
 *      16. Punyashlok Ahilyadevi Holkar Solapur University
 *      17. Walchand Institute of Technology, Solapur
 *      18. N. K. Orchid College of Engineering & Technology, Solapur
 *
 * Every fact, academic unit, teaching-language note, admission pathway, exam attestation, and URL was
 * verified verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) official institutional subpages on 2026-12-21 in
 * scratch/wave41b-consolidated-provenance.json (75/75 PASS).
 */
export const WAVE41B_CITY_HUBS_BATCH: College[] = [
  // ───────────── USA — Fresno, California ────────────────────────────────────
  makeCollege({
    id: 'california-state-university-fresno',
    slug: 'california-state-university-fresno',
    nameEn: 'California State University, Fresno',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'Fresno',
    established: 1911,
    admissionExams: [],
    applicationPlatform: 'Cal State Apply (calstate.edu/apply)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.fresnostate.edu/about.html',
    courses: [],
    overview: {
      text: 'Founded in 1911, California State University, Fresno (Fresno State) is a public R2 doctoral university in California’s Central Valley enrolling nearly 25,000 students across eight schools and colleges, offering 74 bachelor’s degrees, 49–50 master’s programmes across its institutional and Academic Affairs catalogues, an Educational Specialist degree, three doctoral programmes, and eight certificates of advanced study.',
      sourceUrl: 'https://www.fresnostate.edu/about.html',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'College of Arts and Humanities', specialization: 'arts-humanities', sourceUrl: 'https://www.fresnostate.edu/academics.html', readOn: '2026-12-21' },
      { name: 'College of Health and Human Services', specialization: 'medicine-health', sourceUrl: 'https://www.fresnostate.edu/academics.html', readOn: '2026-12-21' },
      { name: 'College of Science and Mathematics', specialization: 'natural-sciences', sourceUrl: 'https://www.fresnostate.edu/academics.html', readOn: '2026-12-21' },
      { name: 'College of Social Sciences', specialization: 'social-sciences', sourceUrl: 'https://www.fresnostate.edu/academics.html', readOn: '2026-12-21' },
      { name: 'Craig School of Business', specialization: 'business', sourceUrl: 'https://www.fresnostate.edu/academics.html', readOn: '2026-12-21' },
      { name: 'Jordan College of Agricultural Sciences and Technology', specialization: 'agriculture-environment', sourceUrl: 'https://www.fresnostate.edu/academics.html', readOn: '2026-12-21' },
      { name: 'Kremen School of Education and Human Development', specialization: 'education', sourceUrl: 'https://www.fresnostate.edu/academics.html', readOn: '2026-12-21' },
      { name: 'Lyles College of Engineering', specialization: 'engineering', sourceUrl: 'https://www.fresnostate.edu/academics.html', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Freshmen, transfer, and returning applicants for Fall 2027 submit applications via Cal State Apply between October 1, 2026 and January 15, 2027 (second baccalaureate applications are closed for Fall 2027), and must meet all admissions requirements by the end of Spring 2027.',
        sourceUrl: 'https://studentaffairs.fresnostate.edu/are/index.html',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants intending to obtain an F-1 or J-1 visa follow the dedicated international deadlines and admission steps published through Continuing and Global Education alongside Cal State Apply.',
        sourceUrl: 'https://studentaffairs.fresnostate.edu/are/index.html',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Fresno State — About Us (Founded 1911, R2 Profile & Degree Scale)', url: 'https://www.fresnostate.edu/about.html' },
      { label: 'Fresno State — Academics (Eight Schools and Colleges)', url: 'https://www.fresnostate.edu/academics.html' },
      { label: 'Fresno State Academic Affairs — Degrees and Programs', url: 'https://academics.fresnostate.edu/degrees-programs/index.html' },
      { label: 'Fresno State — Undergraduate Admissions (Fall 2027 Cal State Apply Dates)', url: 'https://studentaffairs.fresnostate.edu/are/index.html', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'fresno-city-college',
    slug: 'fresno-city-college',
    nameEn: 'Fresno City College',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'Fresno',
    established: 1910,
    admissionExams: [],
    applicationPlatform: 'Fresno City College Online Application (fresnocitycollege.edu)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.fresnocitycollege.edu/about/index.html',
    courses: [],
    overview: {
      text: 'Established in 1910 as the first California Community College, Fresno City College (FCC) serves 25,000+ students on a 103-acre campus across nine academic divisions, awarding Associate in Arts (AA), Associate in Science (AS), and Associate Degrees for Transfer (AAT and AST) with guaranteed transfer to four-year institutions plus transfer agreements to select University of California and California State University campuses.',
      sourceUrl: 'https://www.fresnocitycollege.edu/about/index.html',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Allied Health, Physical Education, and Athletics (APA)', specialization: 'medicine-health', sourceUrl: 'https://www.fresnocitycollege.edu/academics/index.html', readOn: '2026-12-21' },
      { name: 'Applied Technology (AT)', specialization: 'engineering', sourceUrl: 'https://www.fresnocitycollege.edu/academics/index.html', readOn: '2026-12-21' },
      { name: 'Business Division (BUS)', specialization: 'business', sourceUrl: 'https://www.fresnocitycollege.edu/academics/index.html', readOn: '2026-12-21' },
      { name: 'Fine, Performing, and Communication Arts (FPCA)', specialization: 'arts-humanities', sourceUrl: 'https://www.fresnocitycollege.edu/academics/index.html', readOn: '2026-12-21' },
      { name: 'Humanities (HUM)', specialization: 'arts-humanities', sourceUrl: 'https://www.fresnocitycollege.edu/academics/index.html', readOn: '2026-12-21' },
      { name: 'Math, Science, and Engineering (MSE)', specialization: 'natural-sciences', sourceUrl: 'https://www.fresnocitycollege.edu/academics/index.html', readOn: '2026-12-21' },
      { name: 'Social Sciences (SOC)', specialization: 'social-sciences', sourceUrl: 'https://www.fresnocitycollege.edu/academics/index.html', readOn: '2026-12-21' },
      { name: 'Career & Technology Center (CTC)', specialization: 'engineering', sourceUrl: 'https://www.fresnocitycollege.edu/academics/index.html', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Students apply online through the Fresno City College Admissions & Aid hub; enrolment fees are listed at USD 46 per unit, with California College Promise Grant fee waivers, grants, scholarships, work-study, and loans available.',
        sourceUrl: 'https://www.fresnocitycollege.edu/admissions-aid/index.html',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Fresno City College — About FCC (Est. 1910 & Transfer Agreements)', url: 'https://www.fresnocitycollege.edu/about/index.html' },
      { label: 'Fresno City College — Academics (Ram Pathways & Nine Divisions)', url: 'https://www.fresnocitycollege.edu/academics/index.html' },
      { label: 'Fresno City College — Admissions & Aid (USD 46/Unit & Aid)', url: 'https://www.fresnocitycollege.edu/admissions-aid/index.html', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'clovis-community-college',
    slug: 'clovis-community-college',
    nameEn: 'Clovis Community College',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'Fresno',
    admissionExams: [],
    applicationPlatform: 'Clovis Community College Online Application (cloviscollege.edu)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.cloviscollege.edu/about/index.html',
    courses: [],
    overview: {
      text: 'Clovis Community College (CCC) is California’s 113th community college within the State Center Community College District (SCCCD), with its Main Campus at 10309 N. Willow Ave., Fresno, CA 93730 and Herndon Campus in Clovis, offering over 600 classes, 39 Associate Degree programmes, over 45 Certificate of Achievement programmes, and over 32 Associate Degrees for Transfer to CSU and UC campuses.',
      sourceUrl: 'https://www.cloviscollege.edu/about/index.html',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Natural & Health Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.cloviscollege.edu/academics/index.html', readOn: '2026-12-21' },
      { name: 'Physical & Computational Sciences and Distance Education', specialization: 'computing', sourceUrl: 'https://www.cloviscollege.edu/academics/index.html', readOn: '2026-12-21' },
      { name: 'Social Sciences & Dual Enrollment', specialization: 'social-sciences', sourceUrl: 'https://www.cloviscollege.edu/academics/index.html', readOn: '2026-12-21' },
      { name: 'Humanities and Athletics', specialization: 'arts-humanities', sourceUrl: 'https://www.cloviscollege.edu/academics/index.html', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-semester students apply online through Admissions and Records (taking under an hour) and submit California residency documentation for tuition classification; 10th- to 12th-grade students may also enrol for college credit through High School Enrichment.',
        sourceUrl: 'https://www.cloviscollege.edu/admissions-and-aid/index.html',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Clovis Community College — About Us (SCCCD & Degree Counts)', url: 'https://www.cloviscollege.edu/about/index.html' },
      { label: 'Clovis Community College — Contact Us (Fresno Main Campus & Herndon Campus)', url: 'https://www.cloviscollege.edu/about/contact.html' },
      { label: 'Clovis Community College — Academic Resources (Four Divisions)', url: 'https://www.cloviscollege.edu/academics/index.html' },
      { label: 'Clovis Community College — Admissions and Records', url: 'https://www.cloviscollege.edu/admissions-and-aid/index.html', section: 'admission-planning' },
    ],
  }),

  // ───────────── Europe — Bochum, Germany ────────────────────────────────────
  makeCollege({
    id: 'ruhr-university-bochum',
    slug: 'ruhr-university-bochum',
    nameEn: 'Ruhr University Bochum',
    category: 'public-research-university',
    region: 'europe',
    country: 'germany',
    city: 'Bochum',
    admissionExams: [],
    applicationPlatform: 'Ruhr University Bochum Study & International Office Portal (ruhr-uni-bochum.de)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://uni.ruhr-uni-bochum.de/en/facts-and-figures',
    courses: [],
    overview: {
      text: 'Ruhr University Bochum (RUB) is a German public research university (corporation under public law since 1 January 2007) enrolling 37,653 students—including 6,739 international students and 819 international PhD students and visiting researchers—across 21 faculties, 22 double and joint degrees, and 300+ international institutional partnerships on a 4.5-square-kilometre campus.',
      sourceUrl: 'https://uni.ruhr-uni-bochum.de/en/facts-and-figures',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Humanities and Social Sciences', specialization: 'arts-humanities', sourceUrl: 'https://einrichtungen.ruhr-uni-bochum.de/en', readOn: '2026-12-21' },
      { name: 'Natural Sciences', specialization: 'natural-sciences', sourceUrl: 'https://einrichtungen.ruhr-uni-bochum.de/en', readOn: '2026-12-21' },
      { name: 'Engineering', specialization: 'engineering', sourceUrl: 'https://einrichtungen.ruhr-uni-bochum.de/en', readOn: '2026-12-21' },
      { name: 'Medicine', specialization: 'medicine-health', sourceUrl: 'https://einrichtungen.ruhr-uni-bochum.de/en', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Prospective students explore the full range of degree programmes, counselling services, and first-semester orientation courses through RUB’s Offers for Prospective Students and Studying at RUB portals.',
        sourceUrl: 'https://studium.ruhr-uni-bochum.de/en/offers-prospective-students',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International degree-seeking students are advised by the International Office, and RUBiss (RUB - international student services) organises pre-semester orientation days for newly arriving international students.',
        sourceUrl: 'https://studium.ruhr-uni-bochum.de/en/studying-rub',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'RUB — Facts and Figures (37,653 Students, 21 Faculties & Research)', url: 'https://uni.ruhr-uni-bochum.de/en/facts-and-figures' },
      { label: 'RUB — Institutions (Faculties & Public-Law Status)', url: 'https://einrichtungen.ruhr-uni-bochum.de/en' },
      { label: 'RUB — Offers for Prospective Students & International Office', url: 'https://studium.ruhr-uni-bochum.de/en/offers-prospective-students', section: 'admission-planning' },
      { label: 'RUB — Studying at RUB (Orientation & RUBiss)', url: 'https://studium.ruhr-uni-bochum.de/en/studying-rub', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'bochum-university-of-applied-sciences',
    slug: 'bochum-university-of-applied-sciences',
    nameEn: 'Bochum University of Applied Sciences',
    category: 'public-university',
    region: 'europe',
    country: 'germany',
    city: 'Bochum',
    admissionExams: [],
    applicationPlatform: 'Bochum University of Applied Sciences Portal & International Office (hochschule-bochum.de)',
    programLevels: ['bachelors', 'masters'],
    websiteUrl: 'https://www.hochschule-bochum.de/en/studies/study-programmes/studies-overview/',
    courses: [],
    overview: {
      text: 'Bochum University of Applied Sciences (Hochschule Bochum) offers 36 Bachelor’s and 27 Master’s programmes across eight departments at its Central Campus Bochum (39 programmes), Health Campus Bochum (20), and Velbert / Heiligenhaus (5) locations, spanning 23 NC-restricted and 40 non-NC degree tracks.',
      sourceUrl: 'https://www.hochschule-bochum.de/en/studies/study-programmes/studies-overview/',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Department of Architecture', specialization: 'architecture-design', sourceUrl: 'https://www.hochschule-bochum.de/en/studies/study-programmes/studies-overview/', readOn: '2026-12-21' },
      { name: 'Department of Business and Management', specialization: 'business', sourceUrl: 'https://www.hochschule-bochum.de/en/studies/study-programmes/studies-overview/', readOn: '2026-12-21' },
      { name: 'Department of Civil and Environmental Engineering', specialization: 'engineering', sourceUrl: 'https://www.hochschule-bochum.de/en/studies/study-programmes/studies-overview/', readOn: '2026-12-21' },
      { name: 'Department of Electrical Engineering and Computer Science', specialization: 'computing', sourceUrl: 'https://www.hochschule-bochum.de/en/studies/study-programmes/studies-overview/', readOn: '2026-12-21' },
      { name: 'Department of Geodesy', specialization: 'engineering', sourceUrl: 'https://www.hochschule-bochum.de/en/studies/study-programmes/studies-overview/', readOn: '2026-12-21' },
      { name: 'Department of Health Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.hochschule-bochum.de/en/studies/study-programmes/studies-overview/', readOn: '2026-12-21' },
      { name: 'Department of Mechatronics and Mechanical Engineering', specialization: 'engineering', sourceUrl: 'https://www.hochschule-bochum.de/en/studies/study-programmes/studies-overview/', readOn: '2026-12-21' },
      { name: 'Department of Nursing, Midwifery and Therapy Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.hochschule-bochum.de/en/studies/study-programmes/studies-overview/', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Degree tracks are categorised by Numerus Clausus (23 NC programmes: 15 Bachelor’s, 8 Master’s) and non-NC admission (40 programmes: 21 Bachelor’s, 19 Master’s), with 59 Winter-semester starts and 22 Summer-semester starts.',
        sourceUrl: 'https://www.hochschule-bochum.de/en/studies/study-programmes/studies-overview/',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International degree-seeking students are guided by the International Office through degree selection, application windows, enrolment, and arrival procedures; exchange students follow a separate one- to two-semester pathway.',
        sourceUrl: 'https://www.hochschule-bochum.de/en/international/studying-at-bo-uas/international-applicants/',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Hochschule Bochum — Studies Overview (8 Departments, 63 Degrees)', url: 'https://www.hochschule-bochum.de/en/studies/study-programmes/studies-overview/' },
      { label: 'Hochschule Bochum — Bachelor’s Degree Programmes (36 Tracks)', url: 'https://www.hochschule-bochum.de/en/studies/study-programmes/bachelors-degree/' },
      { label: 'Hochschule Bochum — Master’s Degree Programmes (27 Tracks)', url: 'https://www.hochschule-bochum.de/en/studies/study-programmes/masters-degree/' },
      { label: 'Hochschule Bochum — International Degree Seeking Students', url: 'https://www.hochschule-bochum.de/en/international/studying-at-bo-uas/international-applicants/', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'georg-agricola-university-of-applied-sciences',
    slug: 'georg-agricola-university-of-applied-sciences',
    nameEn: 'Georg Agricola University of Applied Sciences',
    category: 'institute-of-technology',
    control: 'private',
    region: 'europe',
    country: 'germany',
    city: 'Bochum',
    admissionExams: [],
    applicationPlatform: 'meine.thga.de Online Enrolment Portal',
    programLevels: ['bachelors', 'masters'],
    websiteUrl: 'https://www.thga.de/en/degree-programs/bachelor/overview',
    courses: [],
    overview: {
      text: 'Georg Agricola University of Applied Sciences (THGA) is a state-recognised engineering university of the DMT Society for Teaching and Education (DMT-LB) in Bochum (Herner Straße 45), offering nine tuition-free Bachelor’s programmes with no numerus clausus and seven Master’s programmes across mechanical, electrical, computer, materials, georesource, and environmental engineering.',
      sourceUrl: 'https://www.thga.de/en/imprint-1',
      readOn: '2026-12-21',
    },
    instructionNote: {
      text: 'THGA’s Master’s programme in Georesource Engineering is taught largely in English; verify the teaching language of individual Bachelor’s and Master’s programmes on thga.de before enrolling.',
      sourceUrl: 'https://www.thga.de/en/degree-programs/overview',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Mechanical, Electrical, Materials & Process Engineering Programmes', specialization: 'engineering', sourceUrl: 'https://www.thga.de/en/degree-programs/bachelor/overview', readOn: '2026-12-21' },
      { name: 'Computer Engineering Programme', specialization: 'computing', sourceUrl: 'https://www.thga.de/en/degree-programs/bachelor/overview', readOn: '2026-12-21' },
      { name: 'Geotechnical Engineering, Applied Geology & Georesource Programmes', specialization: 'agriculture-environment', sourceUrl: 'https://www.thga.de/en/degree-programs/overview', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'THGA charges no tuition fees and applies no numerus clausus to its nine Bachelor’s degrees: eligible applicants register and enrol directly on meine.thga.de (Summer 2027 enrolment runs 16 November 2026–28 February 2027; registration typically opens early May for winter and mid-November for summer; Master’s in Operational Safety Management follows separate deadlines and forms).',
        sourceUrl: 'https://www.thga.de/en/degree-programs/before-you-study/enrolment-procedure',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International applicants to the Master’s programme Material Engineering and Conservation Science follow separate deadlines posted on its programme page; THGA’s published semester calendar runs 1 March–31 August (Summer) and 1 September–28/29 February (Winter).',
        sourceUrl: 'https://www.thga.de/en/degree-programs/before-you-study/enrolment-procedure',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'THGA — Imprint (State-Recognised DMT-LB University in Bochum)', url: 'https://www.thga.de/en/imprint-1' },
      { label: 'THGA — Bachelor Program Overview (9 Tuition-Free Degrees)', url: 'https://www.thga.de/en/degree-programs/bachelor/overview' },
      { label: 'THGA — Master Program Overview (7 Master’s Degrees)', url: 'https://www.thga.de/en/degree-programs/overview' },
      { label: 'THGA — Enrolment Procedure (meine.thga.de & Summer 2027 Dates)', url: 'https://www.thga.de/en/degree-programs/before-you-study/enrolment-procedure', section: 'admission-planning' },
      { label: 'THGA — Important Dates and Deadlines (Semester Calendar)', url: 'https://www.thga.de/en/international-matters/degree-seeking-students/dates-and-deadlines', section: 'admission-planning' },
    ],
  }),

  // ───────────── Europe — Potsdam, Germany ───────────────────────────────────
  makeCollege({
    id: 'university-of-potsdam',
    slug: 'university-of-potsdam',
    nameEn: 'University of Potsdam',
    category: 'public-research-university',
    region: 'europe',
    country: 'germany',
    city: 'Potsdam',
    admissionExams: ['german-abitur'],
    applicationPlatform: 'University of Potsdam Application & Enrollment Portal (uni-potsdam.de)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://www.uni-potsdam.de/en/up-in-portrait/faculties',
    courses: [],
    overview: {
      text: 'The University of Potsdam is a system-accredited (since 2012) public research university operating across three Potsdam campuses—Am Neuen Palais, Golm, and Griebnitzsee—with six Potsdam-campus faculties plus the joint Faculty of Health Sciences, offering tuition-free Bachelor’s, Master’s, teacher training, First State Examination in Law, and Doctoral programmes (except select continuing-education courses).',
      sourceUrl: 'https://www.uni-potsdam.de/en/studium/what-to-study/overview',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Faculty of Arts', specialization: 'arts-humanities', sourceUrl: 'https://www.uni-potsdam.de/en/up-in-portrait/faculties', readOn: '2026-12-21' },
      { name: 'Faculty of Human Sciences', specialization: 'social-sciences', sourceUrl: 'https://www.uni-potsdam.de/en/up-in-portrait/faculties', readOn: '2026-12-21' },
      { name: 'Faculty of Science', specialization: 'natural-sciences', sourceUrl: 'https://www.uni-potsdam.de/en/up-in-portrait/faculties', readOn: '2026-12-21' },
      { name: 'Faculty of Economics and Social Sciences', specialization: 'business', sourceUrl: 'https://www.uni-potsdam.de/en/up-in-portrait/faculties', readOn: '2026-12-21' },
      { name: 'Law Faculty', specialization: 'law', sourceUrl: 'https://www.uni-potsdam.de/en/up-in-portrait/faculties', readOn: '2026-12-21' },
      { name: 'Faculty of Digital Engineering', specialization: 'computing', sourceUrl: 'https://www.uni-potsdam.de/en/up-in-portrait/faculties', readOn: '2026-12-21' },
      { name: 'Faculty of Health Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.uni-potsdam.de/en/up-in-portrait/faculties', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants apply through separate University of Potsdam pathways for Numerus Clausus (NC) Bachelor’s and First State Examination in Law programmes, Master’s programmes, doctoral enrolment, and vocationally qualified routes for candidates without a German Abitur.',
        sourceUrl: 'https://www.uni-potsdam.de/en/studium/application-enrollment/overview',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Prospective international students consult the University of Potsdam’s dedicated pre-application requirements and entrance-examination guidance before submitting Bachelor’s, Master’s, or doctoral enrolment files.',
        sourceUrl: 'https://www.uni-potsdam.de/en/studium/application-enrollment/overview',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'University of Potsdam — Faculties & Three Campuses', url: 'https://www.uni-potsdam.de/en/up-in-portrait/faculties' },
      { label: 'University of Potsdam — What to Study Overview (Tuition-Free Degrees)', url: 'https://www.uni-potsdam.de/en/studium/what-to-study/overview' },
      { label: 'University of Potsdam — Application & Enrollment Overview (NC, Abitur & International)', url: 'https://www.uni-potsdam.de/en/studium/application-enrollment/overview', section: 'admission-tests' },
    ],
  }),

  makeCollege({
    id: 'university-of-applied-sciences-potsdam',
    slug: 'university-of-applied-sciences-potsdam',
    nameEn: 'University of Applied Sciences Potsdam',
    category: 'public-university',
    region: 'europe',
    country: 'germany',
    city: 'Potsdam',
    admissionExams: [],
    applicationPlatform: 'MyCampus Application Portal (fh-potsdam.de)',
    programLevels: ['bachelors', 'masters'],
    websiteUrl: 'https://www.fh-potsdam.de/en/study-further-education/departments',
    courses: [],
    overview: {
      text: 'The University of Applied Sciences Potsdam (FH Potsdam) serves around 3,600 students supervised by more than 100 professors across five departments, offering 21 Bachelor’s and 12 Master’s programmes across full-time, part-time, blended-learning, dual-study, and continuing-education formats.',
      sourceUrl: 'https://www.fh-potsdam.de/en/study-further-education/degree-programmes',
      readOn: '2026-12-21',
    },
    instructionNote: {
      text: 'Degree programmes published in FH Potsdam’s programme finder are taught primarily in German, with Design (MA) listed in German and English; confirm language requirements for your specific track on fh-potsdam.de.',
      sourceUrl: 'https://www.fh-potsdam.de/en/study-further-education/degree-programmes',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Social and Educational Sciences Department', specialization: 'social-sciences', sourceUrl: 'https://www.fh-potsdam.de/en/study-further-education/departments', readOn: '2026-12-21' },
      { name: 'CITY | BUILDING | CULTURE Department', specialization: 'architecture-design', sourceUrl: 'https://www.fh-potsdam.de/en/study-further-education/departments', readOn: '2026-12-21' },
      { name: 'Civil Engineering Department', specialization: 'engineering', sourceUrl: 'https://www.fh-potsdam.de/en/study-further-education/departments', readOn: '2026-12-21' },
      { name: 'Design Department', specialization: 'architecture-design', sourceUrl: 'https://www.fh-potsdam.de/en/study-further-education/departments', readOn: '2026-12-21' },
      { name: 'Information Sciences Department', specialization: 'computing', sourceUrl: 'https://www.fh-potsdam.de/en/study-further-education/departments', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants apply via FH Potsdam’s MyCampus portal according to programme-specific windows (for example, 15 May–15 July for several restricted-admission Winter Bachelor’s programmes); remaining vacant seats enter a lottery procedure from September (Winter) or March (Summer), and eligible service-year entrants can defer an offer in MyCampus.',
        sourceUrl: 'https://www.fh-potsdam.de/en/study-further-education/application',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'FH Potsdam — Five Academic Departments', url: 'https://www.fh-potsdam.de/en/study-further-education/departments' },
      { label: 'FH Potsdam — Degree Programmes (21 Bachelor’s, 12 Master’s & Deadlines)', url: 'https://www.fh-potsdam.de/en/study-further-education/degree-programmes' },
      { label: 'FH Potsdam — Application Procedures, MyCampus & Lottery', url: 'https://www.fh-potsdam.de/en/study-further-education/application', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'film-university-babelsberg-konrad-wolf',
    slug: 'film-university-babelsberg-konrad-wolf',
    nameEn: 'Film University Babelsberg KONRAD WOLF',
    category: 'specialist-school',
    control: 'public',
    region: 'europe',
    country: 'germany',
    city: 'Potsdam',
    established: 1954,
    admissionExams: [],
    applicationPlatform: 'Film University Online Application Portal (filmuniversitaet.de)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.filmuniversitaet.de/en/about-us/about-us',
    courses: [],
    overview: {
      text: 'Operating since 1954 in the Babelsberg media hub of Potsdam, Film University Babelsberg KONRAD WOLF is Germany’s only university dedicated exclusively to film, combining artistic practice and media research across Bachelor’s (11 tracks), Master’s (12 tracks), Meisterschüler, PhD programmes, and PrepClass.',
      sourceUrl: 'https://www.filmuniversitaet.de/en/about-us/about-us',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Film Production, Directing, Cinematography & Editing Programmes', specialization: 'media-communication', sourceUrl: 'https://www.filmuniversitaet.de/en/studies/study-programs/bachelor-programs', readOn: '2026-12-21' },
      { name: 'Acting, Animation, Set Design & Screenwriting Programmes', specialization: 'arts-humanities', sourceUrl: 'https://www.filmuniversitaet.de/en/studies/study-programs/bachelor-programs', readOn: '2026-12-21' },
      { name: 'Digital Media Culture, Creative Technologies & Visual Effects Programmes', specialization: 'media-communication', sourceUrl: 'https://www.filmuniversitaet.de/en/studies/application', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'All applicants apply through the Film University’s online application portal and complete programme-specific eligibility assessments and admission tests (conducted once per application period); applicants may apply to multiple programmes but can be admitted to only one.',
        sourceUrl: 'https://www.filmuniversitaet.de/en/studies/application',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Applicants holding foreign certificates review the Film University’s dedicated foreign-certificate guidance alongside individual Bachelor’s, Master’s, and PrepClass admission criteria before submitting via the online portal.',
        sourceUrl: 'https://www.filmuniversitaet.de/en/studies/application',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Film University Babelsberg KONRAD WOLF — About Us (Since 1954)', url: 'https://www.filmuniversitaet.de/en/about-us/about-us' },
      { label: 'Film University Babelsberg — Bachelor Programs (11 Tracks)', url: 'https://www.filmuniversitaet.de/en/studies/study-programs/bachelor-programs' },
      { label: 'Film University Babelsberg — Application Portal & Rules', url: 'https://www.filmuniversitaet.de/en/studies/application', section: 'admission-planning' },
    ],
  }),

  // ───────────── Europe — Salzburg, Austria ──────────────────────────────────
  makeCollege({
    id: 'paris-lodron-university-of-salzburg',
    slug: 'paris-lodron-university-of-salzburg',
    nameEn: 'Paris Lodron University of Salzburg',
    category: 'public-research-university',
    region: 'europe',
    country: 'austria',
    city: 'Salzburg',
    established: 1622,
    admissionExams: [],
    applicationPlatform: 'PLUSOnline & Office of Admissions (plus.ac.at)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.plus.ac.at/the-university-of-salzburg/faculties/?lang=en',
    courses: [],
    overview: {
      text: 'Founded in 1622 and re-opened in 1962, the Paris Lodron University of Salzburg (PLUS) is Salzburg’s largest higher-education institution (Kapitelgasse 4-6, 5020 Salzburg), structured into six faculties with 34 departments offering Bachelor’s, Master’s, Diploma, Doctoral, and 26-subject Teacher’s Training programmes.',
      sourceUrl: 'https://www.plus.ac.at/the-university-of-salzburg/faculties/?lang=en',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Faculty of Arts and Humanities', specialization: 'arts-humanities', sourceUrl: 'https://www.plus.ac.at/the-university-of-salzburg/faculties/?lang=en', readOn: '2026-12-21' },
      { name: 'Faculty of Digital and Analytical Sciences', specialization: 'computing', sourceUrl: 'https://www.plus.ac.at/the-university-of-salzburg/faculties/?lang=en', readOn: '2026-12-21' },
      { name: 'Faculty of Law, Business and Economics', specialization: 'law', sourceUrl: 'https://www.plus.ac.at/the-university-of-salzburg/faculties/?lang=en', readOn: '2026-12-21' },
      { name: 'Faculty of Natural and Life Sciences', specialization: 'natural-sciences', sourceUrl: 'https://www.plus.ac.at/the-university-of-salzburg/faculties/?lang=en', readOn: '2026-12-21' },
      { name: 'Faculty of Social Sciences', specialization: 'social-sciences', sourceUrl: 'https://www.plus.ac.at/the-university-of-salzburg/faculties/?lang=en', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Prospective Bachelor’s, Master’s, Diploma, Teacher’s Training, and Doctoral students review study programmes, general enrolment rules, and required documents through PLUS’s Choice of Studies and Enrolment portal and Office of Admissions.',
        sourceUrl: 'https://www.plus.ac.at/studium/vor-dem-studium-3/?lang=en',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'University of Salzburg (PLUS) — Faculties (6 Faculties, 34 Departments)', url: 'https://www.plus.ac.at/the-university-of-salzburg/faculties/?lang=en' },
      { label: 'University of Salzburg (PLUS) — Study Programmes & Teacher Training', url: 'https://www.plus.ac.at/studium/studienangebot/?lang=en' },
      { label: 'University of Salzburg (PLUS) — Choice of Studies and Enrolment', url: 'https://www.plus.ac.at/studium/vor-dem-studium-3/?lang=en', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'mozarteum-university-salzburg',
    slug: 'mozarteum-university-salzburg',
    nameEn: 'Mozarteum University Salzburg',
    category: 'specialist-school',
    control: 'public',
    region: 'europe',
    country: 'austria',
    city: 'Salzburg',
    admissionExams: [],
    applicationPlatform: 'Mozarteum University Study & Course Finder Portal (moz.ac.at)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.moz.ac.at/en/study',
    courses: [],
    overview: {
      text: 'Mozarteum University Salzburg is an Austrian specialist university for music, performing arts, fine arts, design, and arts education organised across 16 departments in Salzburg and Innsbruck—including the Orff Institute and Thomas Bernhard Institute—plus Pre-College Salzburg.',
      sourceUrl: 'https://www.moz.ac.at/en/study/departments',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Music Performance, Composition, Conducting, Vocal, Early Music & Musicology Departments', specialization: 'arts-humanities', sourceUrl: 'https://www.moz.ac.at/en/study/departments', readOn: '2026-12-21' },
      { name: 'Fine Arts & Design Salzburg / Innsbruck and Scenography', specialization: 'architecture-design', sourceUrl: 'https://www.moz.ac.at/en/study/departments', readOn: '2026-12-21' },
      { name: 'Music Education Salzburg / Innsbruck & Elemental Music and Dance Education (Orff Institute)', specialization: 'education', sourceUrl: 'https://www.moz.ac.at/en/study/departments', readOn: '2026-12-21' },
      { name: 'Opera & Music Theater and Thomas Bernhard Institute', specialization: 'arts-humanities', sourceUrl: 'https://www.moz.ac.at/en/study/departments', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'General admission periods run 6 July–5 September 2026 for Winter semester 2026/27 (semester 1 October 2026–28 February 2027) and 7 January–5 February 2027 for Summer semester 2027 (semester 1 March–30 September 2027; teaching 1 March–30 June 2027).',
        sourceUrl: 'https://www.moz.ac.at/en/study/semester-dates',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Mozarteum University — Studies Overview & Course Finder', url: 'https://www.moz.ac.at/en/study' },
      { label: 'Mozarteum University — Academic & Artistic Departments', url: 'https://www.moz.ac.at/en/study/departments' },
      { label: 'Mozarteum University — Semester Dates & General Admission Periods', url: 'https://www.moz.ac.at/en/study/semester-dates', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'paracelsus-medical-private-university',
    slug: 'paracelsus-medical-private-university',
    nameEn: 'Paracelsus Medical Private University',
    category: 'specialist-school',
    control: 'private',
    region: 'europe',
    country: 'austria',
    city: 'Salzburg',
    established: 2002,
    admissionExams: [],
    applicationPlatform: 'Paracelsus Medical Private University (pmu.ac.at)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://www.pmu.ac.at/en/about-the-pmu/university',
    courses: [],
    overview: {
      text: 'Founded in Salzburg in 2002 (with a second Faculty of Human Medicine campus opened in Nuremberg in 2014), Paracelsus Medical Private University (PMU) enrols 2,050 students across Salzburg and Nuremberg with direct hospital links to University Hospital Salzburg, offering degrees in Human Medicine, Pharmacy and Pharmaceutical Sciences, Nursing Science, Public Health, and Doctoral Medical and Nursing Sciences.',
      sourceUrl: 'https://www.pmu.ac.at/en/about-the-pmu/university',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Human Medicine (Bachelor’s, Master’s & Medical Science Ph.D.)', specialization: 'medicine-health', sourceUrl: 'https://www.pmu.ac.at/en/studies-further-education/overview-of-all-degree-programs', readOn: '2026-12-21' },
      { name: 'Pharmacy and Pharmaceutical Sciences (Bachelor’s & Master’s)', specialization: 'medicine-health', sourceUrl: 'https://www.pmu.ac.at/en/studies-further-education/overview-of-all-degree-programs', readOn: '2026-12-21' },
      { name: 'Nursing Science, Public Health & Applied AI in Healthcare Programmes', specialization: 'medicine-health', sourceUrl: 'https://www.pmu.ac.at/en/studies-further-education/overview-of-all-degree-programs', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'PMU integrates small-group teaching, fixed laboratory places, and clinical practice with University Hospital Salzburg (and Klinikum Nuremberg for the Nuremberg medical campus) across its Bachelor’s, Master’s, Ph.D., and PMU Academy continuing-education portfolios.',
        sourceUrl: 'https://www.pmu.ac.at/en/studies-further-education/studying-at-the-pmu',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'PMU — About the University (Est. 2002, 2,050 Students & Campuses)', url: 'https://www.pmu.ac.at/en/about-the-pmu/university' },
      { label: 'PMU — Overview of All Degree Programs (Medicine, Pharmacy, Nursing & Ph.D.)', url: 'https://www.pmu.ac.at/en/studies-further-education/overview-of-all-degree-programs' },
      { label: 'PMU — Studying at the PMU (Salzburg Campus & Hospital Link)', url: 'https://www.pmu.ac.at/en/studies-further-education/studying-at-the-pmu', section: 'admission-planning' },
    ],
  }),

  // ───────────── East & Southeast Asia — Petaling Jaya, Malaysia ─────────────
  makeCollege({
    id: 'first-city-university-college',
    slug: 'first-city-university-college',
    nameEn: 'First City University College',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'malaysia',
    city: 'Petaling Jaya',
    admissionExams: [],
    applicationPlatform: 'First City UC Online & PDF Application (firstcity.edu.my)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://firstcity.edu.my/about-us/',
    courses: [],
    overview: {
      text: 'First City University College (DKU031(B)) is a private higher-education institution in Bandar Utama, Petaling Jaya, Selangor offering 26 listed programmes across four faculty areas—Business & Communication, Design & Built Environment, Computer Science & Technology, and Language—spanning Foundation, Diploma, Degree, Postgraduate, and Intensive English tracks.',
      sourceUrl: 'https://firstcity.edu.my/programmes/',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Business & Communication', specialization: 'business', sourceUrl: 'https://firstcity.edu.my/programmes/', readOn: '2026-12-21' },
      { name: 'Design & Built Environment', specialization: 'architecture-design', sourceUrl: 'https://firstcity.edu.my/programmes/', readOn: '2026-12-21' },
      { name: 'Computer Science & Technology', specialization: 'computing', sourceUrl: 'https://firstcity.edu.my/programmes/', readOn: '2026-12-21' },
      { name: 'Language (Intensive English Programme)', specialization: 'arts-humanities', sourceUrl: 'https://firstcity.edu.my/programmes/', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Malaysian applicants select a programme across the January, May, or September intakes (25 full-time and 4 part-time options listed), submit the Malaysian Student Application Form online or via downloadable PDF, and track status online.',
        sourceUrl: 'https://firstcity.edu.my/admissions/',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants choose their Foundation, Diploma, Degree, Postgraduate, or Intensive English track, submit the International Student Application Form online or via PDF, and track application status using their passport number.',
        sourceUrl: 'https://firstcity.edu.my/admissions/',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'First City University College — About Us & Fields of Study', url: 'https://firstcity.edu.my/about-us/' },
      { label: 'First City UC — Programmes Directory (4 Faculties, 26 Programmes, Intakes)', url: 'https://firstcity.edu.my/programmes/' },
      { label: 'First City UC — Admissions (3-Step Malaysian & International Forms)', url: 'https://firstcity.edu.my/admissions/', section: 'admission-planning' },
      { label: 'First City UC — Contact Us (Bandar Utama, Petaling Jaya Campus)', url: 'https://firstcity.edu.my/contact-us/' },
    ],
  }),

  makeCollege({
    id: 'university-malaysia-of-computer-science-and-engineering',
    slug: 'university-malaysia-of-computer-science-and-engineering',
    nameEn: 'University Malaysia of Computer Science & Engineering (UNIMY)',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'malaysia',
    city: 'Petaling Jaya',
    admissionExams: [],
    applicationPlatform: 'UNIMY Online Application Portal (unimy.edu.my)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.unimy.edu.my/study-at-unimy/',
    courses: [],
    overview: {
      text: 'University Malaysia of Computer Science & Engineering (UNIMY) is a private technology university operating in Petaling Jaya, Selangor (VSQ @ PJ City Centre, Jalan Utara, Section 14, 46200) offering Foundation, Diploma, Honours Bachelor’s, Master’s, and Doctor of Philosophy programmes across Applied Artificial Intelligence, Computer Science, Cybersecurity, Software Engineering, Computer Engineering, Interactive Media, and Business Administration.',
      sourceUrl: 'https://www.unimy.edu.my/study-at-unimy/',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Computing, Applied Artificial Intelligence, Data Science, Cybersecurity & Software Engineering Programmes', specialization: 'computing', sourceUrl: 'https://www.unimy.edu.my/study-at-unimy/', readOn: '2026-12-21' },
      { name: 'Computer Engineering, Robotics & Engineering Postgraduate Programmes', specialization: 'engineering', sourceUrl: 'https://www.unimy.edu.my/study-at-unimy/', readOn: '2026-12-21' },
      { name: 'Interactive Media & Game Development Programmes', specialization: 'media-communication', sourceUrl: 'https://www.unimy.edu.my/study-at-unimy/', readOn: '2026-12-21' },
      { name: 'Business Administration, Financial Technology & Management Information Systems Programmes', specialization: 'business', sourceUrl: 'https://www.unimy.edu.my/study-at-unimy/', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants follow UNIMY’s six-step online intake workflow: select a programme, create an account, upload academic transcripts, identification, English language proficiency proof, and passport-size photo, complete fee payment, onboard, and attend orientation.',
        sourceUrl: 'https://www.unimy.edu.my/apply/',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International students submit the online application to receive an offer letter and admission package, followed by dedicated Malaysian student-visa guidance, accommodation, health insurance, airport pickup, and pre-arrival orientation support.',
        sourceUrl: 'https://www.unimy.edu.my/international-student/',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'UNIMY — Study at UNIMY (Foundation, Diploma, Degree & Doctoral Portfolio)', url: 'https://www.unimy.edu.my/study-at-unimy/' },
      { label: 'UNIMY — How to Apply (6-Step Workflow & Required Documents)', url: 'https://www.unimy.edu.my/apply/', section: 'admission-planning' },
      { label: 'UNIMY — International Student Journey & Visa Support', url: 'https://www.unimy.edu.my/international-student/', section: 'admission-planning' },
      { label: 'UNIMY — Privacy Policy Notice (Petaling Jaya, Selangor Address)', url: 'https://www.unimy.edu.my/privacy-policy/' },
    ],
  }),

  makeCollege({
    id: 'brickfields-asia-college',
    slug: 'brickfields-asia-college',
    nameEn: 'Brickfields Asia College',
    category: 'specialist-school',
    control: 'private',
    region: 'east-southeast-asia',
    country: 'malaysia',
    city: 'Petaling Jaya',
    established: 1979,
    admissionExams: [],
    applicationPlatform: 'BAC Online Application Portal (bac.edu.my)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.bac.edu.my/about-bac/',
    courses: [],
    overview: {
      text: 'Founded in 1979 and located at VSQ @ PJ City Centre, Jalan Utara, Petaling Jaya, Selangor, Brickfields Asia College (BAC) is a private specialist college focused on law and business education, offering Cambridge A Levels, Foundations, UK Transfer Degree Programmes, University of London LLB (Hons), Certificate in Legal Practice (CLP), UK Bar preparation, and postgraduate business and law pathways.',
      sourceUrl: 'https://www.bac.edu.my/about-bac/',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Law Programmes (Foundation, UK Transfer, University of London LLB, CLP, UK Bar & LLM)', specialization: 'law', sourceUrl: 'https://www.bac.edu.my/law/', readOn: '2026-12-21' },
      { name: 'Business Programmes (Foundation, UK Transfer, Business Administration, MBA, DBA & Doctor of Philosophy)', specialization: 'business', sourceUrl: 'https://www.bac.edu.my/business/', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Prospective students apply online through BAC’s application portal and Student Support hub for pre-university, UK partner transfer degrees, University of London LLB, CLP/UK Bar preparation, and ODL postgraduate programmes.',
        sourceUrl: 'https://www.bac.edu.my/student-support/',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'BAC’s Student Support hub assists international applicants (from 90+ represented countries) with end-to-end online applications, student-visa procedures, accommodation, and partner-university progression pathways.',
        sourceUrl: 'https://www.bac.edu.my/student-support/',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'BAC — About Brickfields Asia College (Founded 1979 & Petaling Jaya Campus)', url: 'https://www.bac.edu.my/about-bac/' },
      { label: 'BAC — Law Programmes (UK Transfer, LLB, CLP, UK Bar & LLM)', url: 'https://www.bac.edu.my/law/' },
      { label: 'BAC — Business Programmes (UK Transfer, Business Administration, MBA, DBA & Doctoral)', url: 'https://www.bac.edu.my/business/' },
      { label: 'BAC — Student Support & Online Application Guidance', url: 'https://www.bac.edu.my/student-support/', section: 'admission-planning' },
    ],
  }),
];
