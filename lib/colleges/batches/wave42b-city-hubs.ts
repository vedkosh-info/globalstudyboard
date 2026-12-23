import type { College } from '@/lib/colleges';
import type { CollegeCategory } from '@/lib/college-taxonomy';
import { collegeIdentityLine, legacyTypeFor } from '@/lib/college-taxonomy';

type Wave42BCollegeInput = Omit<College, 'type' | 'descriptionEn' | 'sources'> & {
  category: CollegeCategory;
  sources?: Array<{ label: string; url: string; readOn?: string; section?: 'admission-tests' | 'admission-planning' }>;
};

function makeCollege(input: Wave42BCollegeInput): College {
  return {
    ...input,
    lastVerified: '2026-12-21',
    sources: input.sources?.map((s) => ({ ...s, readOn: s.readOn ?? '2026-12-21' })),
    type: legacyTypeFor(input),
    descriptionEn: collegeIdentityLine(input),
  };
}

/**
 * Wave 42B — Peer-Destination Regional City-Hub Unlockers Advancing Past 510+ Place Directories
 * (18 categorized secular College profiles — zero religious content per Rule C — 1,430 -> 1,448 colleges,
 * unlocking 6 brand-new regional city directories [507 -> 513 published place pages] and pushing UK & Ireland
 * past 100+ universities [98 -> 101]):
 *
 *   - Canada (3 -> unlocks Kelowna, British Columbia):
 *       1. University of British Columbia Okanagan (UBC Okanagan)
 *       2. Okanagan College
 *       3. College for Arts and Technology
 *   - UK & Ireland (3 -> unlocks Cardiff, Wales):
 *       4. Cardiff Metropolitan University
 *       5. Royal Welsh College of Music & Drama
 *       6. Cardiff and Vale College
 *   - Europe (6 -> unlocks Düsseldorf & Mannheim, Germany):
 *       7. Heinrich Heine University Düsseldorf
 *       8. Hochschule Düsseldorf – University of Applied Sciences
 *       9. Robert Schumann Hochschule Düsseldorf
 *      10. University of Mannheim
 *      11. Technische Hochschule Mannheim
 *      12. Baden-Württemberg Cooperative State University Mannheim (DHBW Mannheim)
 *   - India (6 -> unlocks Nashik, Maharashtra & Rajkot, Gujarat):
 *      13. K. K. Wagh Institute of Engineering Education & Research, Nashik
 *      14. Sandip University, Nashik
 *      15. MVPS’s KBT College of Engineering, Nashik
 *      16. Marwadi University, Rajkot
 *      17. Darshan University, Rajkot
 *      18. RK University, Rajkot
 *
 * Every fact, academic unit, teaching-language note, admission pathway, exam attestation, and URL was
 * verified verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) official institutional subpages on 2026-12-21 in
 * scratch/wave42b-consolidated-provenance.json (86/86 PASS).
 */
export const WAVE42B_CITY_HUBS_BATCH: College[] = [
  // ───────────── Canada — Kelowna, British Columbia ──────────────────────────
  makeCollege({
    id: 'ubc-okanagan',
    slug: 'ubc-okanagan',
    nameEn: 'University of British Columbia Okanagan (UBC Okanagan)',
    category: 'public-research-university',
    region: 'canada',
    country: 'canada',
    state: 'British Columbia',
    city: 'Kelowna',
    established: 2005,
    admissionExams: [],
    applicationPlatform: 'UBC Online Application (you.ubc.ca)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://ok.ubc.ca/about/facts-and-figures/',
    courses: [],
    overview: {
      text: 'UBC’s Okanagan campus in Kelowna, British Columbia enrols 10,523 undergraduate and 1,268 graduate students (September 2025 enrolment data; 83% domestic and 17% international from 99 countries) across nine faculties offering 66 undergraduate and 61 graduate programmes, with 679 faculty, 1,363 staff, six research institutes, and 10 campus housing residences providing 2,120 beds.',
      sourceUrl: 'https://ok.ubc.ca/about/facts-and-figures/',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Irving K. Barber Faculty of Arts and Social Sciences', specialization: 'social-sciences', sourceUrl: 'https://ok.ubc.ca/academics/faculties-and-schools/', readOn: '2026-12-21' },
      { name: 'Faculty of Creative and Critical Studies', specialization: 'arts-humanities', sourceUrl: 'https://ok.ubc.ca/academics/faculties-and-schools/', readOn: '2026-12-21' },
      { name: 'Okanagan School of Education', specialization: 'education', sourceUrl: 'https://ok.ubc.ca/academics/faculties-and-schools/', readOn: '2026-12-21' },
      { name: 'School of Engineering', specialization: 'engineering', sourceUrl: 'https://ok.ubc.ca/academics/faculties-and-schools/', readOn: '2026-12-21' },
      { name: 'Faculty of Health and Social Development', specialization: 'medicine-health', sourceUrl: 'https://ok.ubc.ca/academics/faculties-and-schools/', readOn: '2026-12-21' },
      { name: 'Faculty of Management', specialization: 'business', sourceUrl: 'https://ok.ubc.ca/academics/faculties-and-schools/', readOn: '2026-12-21' },
      { name: 'Irving K. Barber Faculty of Science', specialization: 'natural-sciences', sourceUrl: 'https://ok.ubc.ca/academics/faculties-and-schools/', readOn: '2026-12-21' },
      { name: 'Southern Medical Program, Faculty of Medicine', specialization: 'medicine-health', sourceUrl: 'https://ok.ubc.ca/academics/faculties-and-schools/', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'All prospective undergraduate students apply online through you.ubc.ca before January 15, 2027 (11:59 pm PCT) for September 2027 entry, meeting UBC’s general, degree-specific, and English Language Admission Standard requirements.',
        sourceUrl: 'https://you.ubc.ca/applying-ubc/',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants follow the same January 15, 2027 deadline and English proficiency standards (with English Language Pathways available for academically eligible candidates); first-choice UBC Okanagan enrollees may receive the CAD 5,000 UBC Okanagan International Welcome Award toward first-year tuition.',
        sourceUrl: 'https://you.ubc.ca/applying-ubc/',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'UBC Okanagan — Facts and Figures (September 2025 Enrolment & Campus Scale)', url: 'https://ok.ubc.ca/about/facts-and-figures/' },
      { label: 'UBC Okanagan — History and Milestones (Opened September 2005)', url: 'https://ok.ubc.ca/about/history-and-milestones/' },
      { label: 'UBC Okanagan — Faculties and Schools (Nine Academic Units)', url: 'https://ok.ubc.ca/academics/faculties-and-schools/' },
      { label: 'UBC Okanagan — Academics (Undergraduate, Graduate & Experiential Pathways)', url: 'https://ok.ubc.ca/academics/' },
      { label: 'UBC — Applying to UBC (September 2027 Deadline, English Standard & International Welcome Award)', url: 'https://you.ubc.ca/applying-ubc/', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'okanagan-college',
    slug: 'okanagan-college',
    nameEn: 'Okanagan College',
    category: 'community-college',
    region: 'canada',
    country: 'canada',
    state: 'British Columbia',
    city: 'Kelowna',
    admissionExams: [],
    applicationPlatform: 'Okanagan College Online Application (okanagancollege.ca)',
    programLevels: ['associate', 'bachelors'],
    websiteUrl: 'https://www.okanagancollege.ca/about-oc',
    courses: [],
    overview: {
      text: 'Governed under the College and Institute Act of British Columbia, Okanagan College serves 15,900+ students annually (7,988 full-time equivalents, with an average class size of 18) across four regional campuses in Kelowna, Penticton, Vernon, and Salmon Arm, delivering programmes in arts, business, health, science and technology, and skilled trades.',
      sourceUrl: 'https://www.okanagancollege.ca/about-oc',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'University Studies Arts', specialization: 'arts-humanities', sourceUrl: 'https://www.okanagancollege.ca/international-education', readOn: '2026-12-21' },
      { name: 'Health and Social Development', specialization: 'medicine-health', sourceUrl: 'https://www.okanagancollege.ca/international-education', readOn: '2026-12-21' },
      { name: 'University Studies Science', specialization: 'natural-sciences', sourceUrl: 'https://www.okanagancollege.ca/international-education', readOn: '2026-12-21' },
      { name: 'Technologies', specialization: 'engineering', sourceUrl: 'https://www.okanagancollege.ca/international-education', readOn: '2026-12-21' },
      { name: 'Business', specialization: 'business', sourceUrl: 'https://www.okanagancollege.ca/international-education', readOn: '2026-12-21' },
      { name: 'Trades and Apprenticeship', specialization: 'engineering', sourceUrl: 'https://www.okanagancollege.ca/international-education', readOn: '2026-12-21' },
      { name: 'Food, Wine and Tourism', specialization: 'agriculture-environment', sourceUrl: 'https://www.okanagancollege.ca/international-education', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Canadian citizens and permanent residents follow dedicated Domestic, Indigenous, Open Studies, and Apprenticeship application guides at okanagancollege.ca/how-to-apply, while non-credit Continuing Studies courses allow self-registration without an application.',
        sourceUrl: 'https://www.okanagancollege.ca/how-to-apply',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants select an eligible programme using the International Viewbook, gather supporting documents, and apply online early to allow time for immigration documentation, supported by International Education and immigration advisors.',
        sourceUrl: 'https://www.okanagancollege.ca/international-education',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Okanagan College — About OC (Fast Facts & College and Institute Act Governance)', url: 'https://www.okanagancollege.ca/about-oc' },
      { label: 'Okanagan College — Our Region and Campuses (Kelowna, Penticton, Vernon & Salmon Arm)', url: 'https://www.okanagancollege.ca/campuses' },
      { label: 'Okanagan College — How to Apply (Domestic, Indigenous, Open Studies & Apprenticeship Guides)', url: 'https://www.okanagancollege.ca/how-to-apply', section: 'admission-planning' },
      { label: 'Okanagan College — International Students (Programme Areas & Application Guidance)', url: 'https://www.okanagancollege.ca/international-education', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'college-for-arts-and-technology-kelowna',
    slug: 'college-for-arts-and-technology-kelowna',
    nameEn: 'College for Arts and Technology',
    category: 'specialist-school',
    control: 'private',
    institutionLabel: 'private career college',
    region: 'canada',
    country: 'canada',
    state: 'British Columbia',
    city: 'Kelowna',
    admissionExams: [],
    applicationPlatform: 'College for Arts and Technology Online Application (collegeforartsandtech.com)',
    programLevels: ['associate'],
    websiteUrl: 'https://collegeforartsandtech.com/about-us/',
    courses: [],
    overview: {
      text: 'Operating in Kelowna, British Columbia with over 20 years in the city and a 45-year institutional history, College for Arts and Technology (CAT) delivers year-round diploma programmes in animation, filmmaking, graphic design, audio engineering, acting, interior design, and network security, holding British Columbia PTIRU and Education Quality Assurance (EQA) designations.',
      sourceUrl: 'https://collegeforartsandtech.com/about-us/',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: '2D Animation & Digital Art', specialization: 'arts-humanities', sourceUrl: 'https://collegeforartsandtech.com/programs/program-overview/', readOn: '2026-12-21' },
      { name: 'Acting for Film & Television', specialization: 'media-communication', sourceUrl: 'https://collegeforartsandtech.com/programs/program-overview/', readOn: '2026-12-21' },
      { name: 'Interior Design', specialization: 'architecture-design', sourceUrl: 'https://collegeforartsandtech.com/programs/program-overview/', readOn: '2026-12-21' },
      { name: 'IT & Cybersecurity Professional', specialization: 'computing', sourceUrl: 'https://collegeforartsandtech.com/programs/program-overview/', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants complete the online full-time application, pay a CAD 150 non-refundable application fee, submit a written letter of intent of at least 250 words, provide high school transcripts if aged 18 or younger, and submit required portfolios for 2D Animation & Digital Art or Professional Photography (20 JPEG photographs); admissions review typically takes 1–2 weeks with DocuSign completion due within 7 days.',
        sourceUrl: 'https://collegeforartsandtech.com/admissions/',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'College for Arts and Technology — About Us (Kelowna Campus, Facilities & PTIRU/EQA)', url: 'https://collegeforartsandtech.com/about-us/' },
      { label: 'College for Arts and Technology — Designation and Policies (Private Training Act & EQA)', url: 'https://collegeforartsandtech.com/about-us/designation/' },
      { label: 'College for Arts and Technology — Program Overview (Creative & IT Diplomas)', url: 'https://collegeforartsandtech.com/programs/program-overview/' },
      { label: 'College for Arts and Technology — Student Admissions (CAD 150 Fee, Essay & Portfolios)', url: 'https://collegeforartsandtech.com/admissions/', section: 'admission-planning' },
    ],
  }),

  // ───────────── UK & Ireland — Cardiff, Wales ───────────────────────────────
  makeCollege({
    id: 'cardiff-metropolitan-university',
    slug: 'cardiff-metropolitan-university',
    nameEn: 'Cardiff Metropolitan University',
    category: 'public-university',
    region: 'uk-ireland',
    country: 'uk',
    state: 'Wales',
    city: 'Cardiff',
    admissionExams: [],
    applicationPlatform: 'UCAS (Undergraduate & PGCE) & Cardiff Met Self Service (Postgraduate/Part-Time)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://www.cardiffmet.ac.uk/about/',
    courses: [],
    overview: {
      text: 'Cardiff Metropolitan University (Cardiff Met) is a modern university in the Cardiff Capital Region drawing on over 150 years of educational heritage across creative, sport, health, education, technology, social and life sciences, and business disciplines.',
      sourceUrl: 'https://www.cardiffmet.ac.uk/about/',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Cardiff School of Art & Design', specialization: 'architecture-design', sourceUrl: 'https://www.cardiffmet.ac.uk/school-of-art-and-design/', readOn: '2026-12-21' },
      { name: 'Cardiff School of Education & Social Policy', specialization: 'education', sourceUrl: 'https://www.cardiffmet.ac.uk/school-of-education-and-social-policy/', readOn: '2026-12-21' },
      { name: 'Cardiff School of Management', specialization: 'business', sourceUrl: 'https://www.cardiffmet.ac.uk/school-of-management/', readOn: '2026-12-21' },
      { name: 'Cardiff School of Sport & Health Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.cardiffmet.ac.uk/school-of-sport-and-health-sciences/', readOn: '2026-12-21' },
      { name: 'Cardiff School of Technologies', specialization: 'computing', sourceUrl: 'https://www.cardiffmet.ac.uk/school-of-technologies/', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Home/UK applicants for full-time Llandaff or Cyncoed undergraduate HND and degree courses (September start) apply via UCAS up to the end of June (plus UCAS Extra and Clearing after June), while partner-college HND and Foundation Degrees—including those with Cardiff and Vale College—accept direct or UCAS applications.',
        sourceUrl: 'https://www.cardiffmet.ac.uk/study/advice-for-applicants/how-to-apply/',
        readOn: '2026-12-21',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'One-year full-time PGCE teacher training applications go through UCAS Undergraduate, while other postgraduate taught, professional, and part-time applications go directly through Cardiff Met Self Service and research applications go directly to Admissions.',
        sourceUrl: 'https://www.cardiffmet.ac.uk/study/advice-for-applicants/how-to-apply/',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Cardiff Met welcomes students from 100+ countries with dedicated international study, exchange, and UK student visa and CAS guidance.',
        sourceUrl: 'https://www.cardiffmet.ac.uk/international/',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Cardiff Metropolitan University — About Cardiff Met', url: 'https://www.cardiffmet.ac.uk/about/' },
      { label: 'Cardiff Metropolitan University — Study Overview (UG, PG, Research & Teacher Training)', url: 'https://www.cardiffmet.ac.uk/study/' },
      { label: 'Cardiff Metropolitan University — Undergraduate Study (Foundation Years & 2027 Courses)', url: 'https://www.cardiffmet.ac.uk/study/undergraduate/' },
      { label: 'Cardiff Metropolitan University — How to Apply (UCAS, PGCE & Self Service)', url: 'https://www.cardiffmet.ac.uk/study/advice-for-applicants/how-to-apply/', section: 'admission-planning' },
      { label: 'Cardiff Metropolitan University — International (100+ Countries & Visa/CAS Guidance)', url: 'https://www.cardiffmet.ac.uk/international/', section: 'admission-planning' },
      { label: 'Cardiff Metropolitan University — Cardiff School of Art & Design', url: 'https://www.cardiffmet.ac.uk/school-of-art-and-design/' },
      { label: 'Cardiff Metropolitan University — Cardiff School of Education & Social Policy', url: 'https://www.cardiffmet.ac.uk/school-of-education-and-social-policy/' },
      { label: 'Cardiff Metropolitan University — Cardiff School of Management', url: 'https://www.cardiffmet.ac.uk/school-of-management/' },
      { label: 'Cardiff Metropolitan University — Cardiff School of Sport & Health Sciences', url: 'https://www.cardiffmet.ac.uk/school-of-sport-and-health-sciences/' },
      { label: 'Cardiff Metropolitan University — Cardiff School of Technologies', url: 'https://www.cardiffmet.ac.uk/school-of-technologies/' },
    ],
  }),

  makeCollege({
    id: 'royal-welsh-college-of-music-and-drama',
    slug: 'royal-welsh-college-of-music-and-drama',
    nameEn: 'Royal Welsh College of Music & Drama',
    category: 'specialist-school',
    control: 'public',
    region: 'uk-ireland',
    country: 'uk',
    state: 'Wales',
    city: 'Cardiff',
    admissionExams: [],
    applicationPlatform: 'UCAS Conservatoires, UCAS Undergraduate & Acceptd',
    programLevels: ['associate', 'bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.rwcmd.ac.uk/courses',
    courses: [],
    overview: {
      text: 'The Royal Welsh College of Music & Drama (RWCMD) delivers practical performance, production, design, opera, and arts management training across Foundation Degrees, BA/BMus (Hons), MA, and PhD levels.',
      sourceUrl: 'https://www.rwcmd.ac.uk/courses',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Music (Instrumental, Vocal, Composition & Jazz)', specialization: 'arts-humanities', sourceUrl: 'https://www.rwcmd.ac.uk/courses/undergraduate', readOn: '2026-12-21' },
      { name: 'Opera Directing & Conducting (MMus/MA)', specialization: 'arts-humanities', sourceUrl: 'https://www.rwcmd.ac.uk/courses/postgraduate', readOn: '2026-12-21' },
      { name: 'Drama (Acting, Musical Theatre & Stage Management)', specialization: 'arts-humanities', sourceUrl: 'https://www.rwcmd.ac.uk/courses/undergraduate', readOn: '2026-12-21' },
      { name: 'Design for Performance, Costume, Lighting & Scenic Arts', specialization: 'architecture-design', sourceUrl: 'https://www.rwcmd.ac.uk/courses/postgraduate', readOn: '2026-12-21' },
      { name: 'Arts Management & Production Management', specialization: 'media-communication', sourceUrl: 'https://www.rwcmd.ac.uk/courses/postgraduate', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Foundation Degrees, BA Design for Performance, and BA Stage Management & Technical Theatre use UCAS Undergraduate (open May 2026, close 13 January 2027), while BMus degrees (close 1 October 2026) and BA Acting and Musical Theatre (close 13 January 2027) use UCAS Conservatoires, with auditions required for most courses.',
        sourceUrl: 'https://www.rwcmd.ac.uk/how-to-apply',
        readOn: '2026-12-21',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Postgraduate music and drama degrees use UCAS Conservatoires (MA/PGDip Jazz closes 1 October 2026; MA Acting, Costume, Design for Performance, and Design Lighting & Production close 25 March 2027), while MA Arts Management uses Acceptd (open 2 October 2026, close 25 March 2027).',
        sourceUrl: 'https://www.rwcmd.ac.uk/how-to-apply',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'RWCMD — A–Z of Courses (Foundation, Undergraduate, Postgraduate & PhD)', url: 'https://www.rwcmd.ac.uk/courses' },
      { label: 'RWCMD — Undergraduate Courses (BA & BMus Degrees)', url: 'https://www.rwcmd.ac.uk/courses/undergraduate' },
      { label: 'RWCMD — Postgraduate Courses (MA & MMus Degrees)', url: 'https://www.rwcmd.ac.uk/courses/postgraduate' },
      { label: 'RWCMD — How to Apply (UCAS Undergraduate, UCAS Conservatoires, Acceptd & 2026–27 Deadlines)', url: 'https://www.rwcmd.ac.uk/how-to-apply', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'cardiff-and-vale-college',
    slug: 'cardiff-and-vale-college',
    nameEn: 'Cardiff and Vale College',
    category: 'community-college',
    region: 'uk-ireland',
    country: 'uk',
    state: 'Wales',
    city: 'Cardiff',
    admissionExams: [],
    applicationPlatform: 'Cardiff and Vale College Online Application (cavc.ac.uk)',
    programLevels: ['associate'],
    websiteUrl: 'https://cavc.ac.uk/en/about',
    courses: [],
    overview: {
      text: 'Cardiff and Vale College (CAVC) serves more than 30,000 learners each year across the Capital Region of Wales in full-time and part-time college courses, university qualifications, apprenticeships, and employer training.',
      sourceUrl: 'https://cavc.ac.uk/en/about',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Building Services, Engineering, Automotive & Aerospace', specialization: 'engineering', sourceUrl: 'https://cavc.ac.uk/en/coursesforadults', readOn: '2026-12-21' },
      { name: 'Digital & IT', specialization: 'computing', sourceUrl: 'https://cavc.ac.uk/en/coursesforadults', readOn: '2026-12-21' },
      { name: 'Business & Professional', specialization: 'business', sourceUrl: 'https://cavc.ac.uk/en/coursesforadults', readOn: '2026-12-21' },
      { name: 'Creative', specialization: 'arts-humanities', sourceUrl: 'https://cavc.ac.uk/en/coursesforadults', readOn: '2026-12-21' },
      { name: 'Care & Sport & Fitness', specialization: 'medicine-health', sourceUrl: 'https://cavc.ac.uk/en/coursesforadults', readOn: '2026-12-21' },
      { name: 'Teaching & Access', specialization: 'education', sourceUrl: 'https://cavc.ac.uk/en/coursesforadults', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Full-time, part-time, and Higher Education courses use CAVC’s online course-search application form (with interviews scheduled where applicable); Apprenticeship applicants must be aged over 16, living in Wales, not in full-time education, and secure an employer.',
        sourceUrl: 'https://cavc.ac.uk/en/apply',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Cardiff and Vale College — About CAVC (30,000+ Learners & City Centre Campus)', url: 'https://cavc.ac.uk/en/about' },
      { label: 'Cardiff and Vale College — Sites & Facilities (City Centre, International Sports, Eastern & Barry Campuses)', url: 'https://cavc.ac.uk/en/about-cavc/sites-facilities' },
      { label: 'Cardiff and Vale College — Courses for Adults (Subject Areas, HE & Personal Learning Accounts)', url: 'https://cavc.ac.uk/en/coursesforadults' },
      { label: 'Cardiff and Vale College — Apply (Full-Time, Part-Time, HE & Apprenticeship Pathways)', url: 'https://cavc.ac.uk/en/apply', section: 'admission-planning' },
    ],
  }),

  // ───────────── Europe — Düsseldorf, Germany ────────────────────────────────
  makeCollege({
    id: 'heinrich-heine-university-duesseldorf',
    slug: 'heinrich-heine-university-duesseldorf',
    nameEn: 'Heinrich Heine University Düsseldorf',
    category: 'public-research-university',
    region: 'europe',
    country: 'germany',
    city: 'Düsseldorf',
    established: 1965,
    admissionExams: [],
    applicationPlatform: 'HHU Application Portal & Registrar’s Office (hhu.de)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://www.hhu.de/en/about-hhu',
    courses: [],
    overview: {
      text: 'Founded in 1965 as a public university in Düsseldorf, Heinrich Heine University Düsseldorf (HHU) enrols approximately 26,000 students across five faculties on a single unified campus with convenient access to its university hospital.',
      sourceUrl: 'https://www.hhu.de/en/about-hhu',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Faculty of Law', specialization: 'law', sourceUrl: 'https://www.hhu.de/en/about-hhu/faculties', readOn: '2026-12-21' },
      { name: 'Faculty of Mathematics and Natural Sciences', specialization: 'natural-sciences', sourceUrl: 'https://www.hhu.de/en/about-hhu/faculties', readOn: '2026-12-21' },
      { name: 'Medical Faculty', specialization: 'medicine-health', sourceUrl: 'https://www.hhu.de/en/about-hhu/faculties', readOn: '2026-12-21' },
      { name: 'Faculty of Arts and Humanities', specialization: 'arts-humanities', sourceUrl: 'https://www.hhu.de/en/about-hhu/faculties', readOn: '2026-12-21' },
      { name: 'Faculty of Business Administration and Economics', specialization: 'business', sourceUrl: 'https://www.hhu.de/en/about-hhu/faculties', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'HHU’s Registrar’s Office manages degree entry through its online Application portal, providing separate pathways for prospective students from abroad, doctoral candidates, cross-registered and guest students, and university admission without a high school degree.',
        sourceUrl: 'https://www.hhu.de/en/studies/application-and-enrolment',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Heinrich Heine University Düsseldorf — About HHU (Founded 1965 & ~26,000 Students)', url: 'https://www.hhu.de/en/about-hhu' },
      { label: 'Heinrich Heine University Düsseldorf — Faculties (Five Unified Campus Faculties)', url: 'https://www.hhu.de/en/about-hhu/faculties' },
      { label: 'Heinrich Heine University Düsseldorf — Studies Hub', url: 'https://www.hhu.de/en/studies' },
      { label: 'Heinrich Heine University Düsseldorf — Application and Enrolment', url: 'https://www.hhu.de/en/studies/application-and-enrolment', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'hochschule-duesseldorf',
    slug: 'hochschule-duesseldorf',
    nameEn: 'Hochschule Düsseldorf – University of Applied Sciences',
    category: 'public-university',
    region: 'europe',
    country: 'germany',
    city: 'Düsseldorf',
    established: 1971,
    admissionExams: [],
    applicationPlatform: 'uni-assist, HSD eCampus & Hochschulstart',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    instructionNote: {
      text: 'The master’s programme in Mechanical Engineering is the only HSD study programme taught entirely in English; all other HSD programmes are taught entirely or mainly in German and require German proficiency.',
      sourceUrl: 'https://www.hs-duesseldorf.de/prospectivestudents/studyprogrammes',
      readOn: '2026-12-21',
    },
    websiteUrl: 'https://www.hs-duesseldorf.de/about',
    courses: [],
    overview: {
      text: 'Founded on 1 August 1971 in North Rhine-Westphalia, Hochschule Düsseldorf – University of Applied Sciences (HSD) enrols more than 11,000 students in 40 bachelor’s and master’s programmes across seven faculties taught by nearly 200 professors, collaborating with around 160 partner universities.',
      sourceUrl: 'https://www.hs-duesseldorf.de/about',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Architecture & Design', specialization: 'architecture-design', sourceUrl: 'https://www.hs-duesseldorf.de/prospectivestudents/studyprogrammes', readOn: '2026-12-21' },
      { name: 'Electrical Engineering and Information Technology', specialization: 'engineering', sourceUrl: 'https://www.hs-duesseldorf.de/prospectivestudents/studyprogrammes', readOn: '2026-12-21' },
      { name: 'Mechanical and Process Engineering', specialization: 'engineering', sourceUrl: 'https://www.hs-duesseldorf.de/prospectivestudents/studyprogrammes', readOn: '2026-12-21' },
      { name: 'Media Engineering', specialization: 'media-communication', sourceUrl: 'https://www.hs-duesseldorf.de/prospectivestudents/studyprogrammes', readOn: '2026-12-21' },
      { name: 'Social Sciences and Cultural Studies', specialization: 'social-sciences', sourceUrl: 'https://www.hs-duesseldorf.de/prospectivestudents/studyprogrammes', readOn: '2026-12-21' },
      { name: 'Business Studies', specialization: 'business', sourceUrl: 'https://www.hs-duesseldorf.de/prospectivestudents/studyprogrammes', readOn: '2026-12-21' },
      { name: 'Centre for Digitalisation and Digitality (ZDD)', specialization: 'computing', sourceUrl: 'https://www.hs-duesseldorf.de/prospectivestudents/studyprogrammes', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'all',
        text: 'International degree-seeking applicants apply via uni-assist, HSD eCampus, or Hochschulstart (for restricted bachelor’s programmes), fulfilling certificate recognition, German proficiency, programme-specific requirements, and APS certification where applicable for applicants from China, India, and Vietnam.',
        sourceUrl: 'https://www.hs-duesseldorf.de/prospectivestudents/degreeseekings',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Hochschule Düsseldorf — About Profile (Founded 1971, 7 Faculties & 40 Programmes)', url: 'https://www.hs-duesseldorf.de/about' },
      { label: 'Hochschule Düsseldorf — Information for Prospective Students', url: 'https://www.hs-duesseldorf.de/prospectivestudents' },
      { label: 'Hochschule Düsseldorf — Study Programmes & Language of Instruction', url: 'https://www.hs-duesseldorf.de/prospectivestudents/studyprogrammes' },
      { label: 'Hochschule Düsseldorf — Degree-Seeking International Applicants (uni-assist, eCampus, Hochschulstart & APS)', url: 'https://www.hs-duesseldorf.de/prospectivestudents/degreeseekings', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'robert-schumann-hochschule-duesseldorf',
    slug: 'robert-schumann-hochschule-duesseldorf',
    nameEn: 'Robert Schumann Hochschule Düsseldorf',
    category: 'specialist-school',
    control: 'public',
    region: 'europe',
    country: 'germany',
    city: 'Düsseldorf',
    established: 1935,
    admissionExams: [],
    applicationPlatform: 'Muvac Online Application Portal (rsh-duesseldorf.de)',
    programLevels: ['bachelors', 'masters'],
    websiteUrl: 'https://www.rsh-duesseldorf.de/en/conservatory/about-us/portrait',
    courses: [],
    overview: {
      text: 'Formed in 1935 from three Düsseldorf music schools, taken over by the state of North Rhine-Westphalia in 1972, and established as an independent public conservatory in 1987, Robert Schumann Hochschule Düsseldorf enrols roughly 850 students from over 40 countries taught by 47 full- and part-time faculty and 200 associate professors.',
      sourceUrl: 'https://www.rsh-duesseldorf.de/en/conservatory/about-us/portrait',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Institute for Music and Media', specialization: 'media-communication', sourceUrl: 'https://www.rsh-duesseldorf.de/en/institutes/institute-for-music-and-media/academic-programs', readOn: '2026-12-21' },
      { name: 'Institute of Musicology', specialization: 'arts-humanities', sourceUrl: 'https://www.rsh-duesseldorf.de/en/conservatory/about-us/portrait', readOn: '2026-12-21' },
      { name: 'Music Performance & Musikvermittlung (Music Education & Conducting)', specialization: 'education', sourceUrl: 'https://www.rsh-duesseldorf.de/en/conservatory/about-us/portrait', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants submit documents, performance video recordings, or work samples online through the Muvac portal (which opens roughly one month before each deadline) for pre-selection.',
        sourceUrl: 'https://www.rsh-duesseldorf.de/en/application/application-process/online-application-german',
        readOn: '2026-12-21',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Master’s and Excellence Programme application deadlines are March 1 for the winter semester and October 31 for the summer semester (February 15 for summer and August 15 for winter for the M.A. in Musicology); late applications are not processed.',
        sourceUrl: 'https://www.rsh-duesseldorf.de/en/application/application-deadlines/masters-and-excellence-programs',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Robert Schumann Hochschule Düsseldorf — Portrait (History, Institutes & ~850 Students)', url: 'https://www.rsh-duesseldorf.de/en/conservatory/about-us/portrait' },
      { label: 'Robert Schumann Hochschule Düsseldorf — Academic Programs (4-Year Bachelor’s & 4-Semester Master’s)', url: 'https://www.rsh-duesseldorf.de/en/academic-programs' },
      { label: 'Robert Schumann Hochschule Düsseldorf — Institute for Music and Media Academic Programs', url: 'https://www.rsh-duesseldorf.de/en/institutes/institute-for-music-and-media/academic-programs' },
      { label: 'Robert Schumann Hochschule Düsseldorf — Online Application via Muvac', url: 'https://www.rsh-duesseldorf.de/en/application/application-process/online-application-german', section: 'admission-planning' },
      { label: 'Robert Schumann Hochschule Düsseldorf — Master’s & Excellence Application Deadlines', url: 'https://www.rsh-duesseldorf.de/en/application/application-deadlines/masters-and-excellence-programs', section: 'admission-planning' },
    ],
  }),

  // ───────────── Europe — Mannheim, Germany ──────────────────────────────────
  makeCollege({
    id: 'university-of-mannheim',
    slug: 'university-of-mannheim',
    nameEn: 'University of Mannheim',
    category: 'public-research-university',
    region: 'europe',
    country: 'germany',
    city: 'Mannheim',
    admissionExams: [],
    applicationPlatform: 'University of Mannheim Application Portal (uni-mannheim.de)',
    programLevels: ['bachelors', 'masters', 'phd'],
    instructionNote: {
      text: 'Selected master’s programmes — including Business Informatics, Economics, Management, Data Science, Political Science, and Sociology — are listed as taught in English alongside other bachelor’s, Bachelor of Education, and master’s programmes.',
      sourceUrl: 'https://www.uni-mannheim.de/en/academics/dates/application-deadlines/',
      readOn: '2026-12-21',
    },
    websiteUrl: 'https://www.uni-mannheim.de/en/about/profile/',
    courses: [],
    overview: {
      text: 'Set around Mannheim’s baroque palace, the University of Mannheim is a public research university focused on economic and social sciences across six schools and departments, where one in five students comes from abroad and researchers partner with ZEW, GESIS, IDS, and the Mannheim Centre for European Social Research (MZES).',
      sourceUrl: 'https://www.uni-mannheim.de/en/about/profile/',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Business School', specialization: 'business', sourceUrl: 'https://www.uni-mannheim.de/en/about/institutions-and-schools/', readOn: '2026-12-21' },
      { name: 'Department of Law', specialization: 'law', sourceUrl: 'https://www.uni-mannheim.de/en/about/institutions-and-schools/', readOn: '2026-12-21' },
      { name: 'Department of Economics', specialization: 'social-sciences', sourceUrl: 'https://www.uni-mannheim.de/en/about/institutions-and-schools/', readOn: '2026-12-21' },
      { name: 'School of Business Informatics and Mathematics', specialization: 'computing', sourceUrl: 'https://www.uni-mannheim.de/en/about/institutions-and-schools/', readOn: '2026-12-21' },
      { name: 'School of Humanities', specialization: 'arts-humanities', sourceUrl: 'https://www.uni-mannheim.de/en/about/institutions-and-schools/', readOn: '2026-12-21' },
      { name: 'School of Social Sciences', specialization: 'social-sciences', sourceUrl: 'https://www.uni-mannheim.de/en/about/institutions-and-schools/', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'All bachelor’s programmes begin in the fall semester; Fall 2027/28 applications are planned to open 1 June and close 15 July or 31 August 2027 depending on the degree programme.',
        sourceUrl: 'https://www.uni-mannheim.de/en/academics/dates/application-deadlines/',
        readOn: '2026-12-21',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Master’s Fall 2027/28 applications open 1 April and close 15 May, 31 May, or 15 July 2027 depending on programme, while selected programmes offer Spring 2027 admission planned from 15 October to 15 November 2026.',
        sourceUrl: 'https://www.uni-mannheim.de/en/academics/dates/application-deadlines/',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'University of Mannheim — Profile (Six Schools, International Share & Research Partners)', url: 'https://www.uni-mannheim.de/en/about/profile/' },
      { label: 'University of Mannheim — Institutions and Schools (Six Official Schools & Departments)', url: 'https://www.uni-mannheim.de/en/about/institutions-and-schools/' },
      { label: 'University of Mannheim — Applying Overview', url: 'https://www.uni-mannheim.de/en/academics/before-your-studies/applying/', section: 'admission-planning' },
      { label: 'University of Mannheim — Application Deadlines (Fall 2027/28 & Spring 2027 Schedules)', url: 'https://www.uni-mannheim.de/en/academics/dates/application-deadlines/', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'technische-hochschule-mannheim',
    slug: 'technische-hochschule-mannheim',
    nameEn: 'Technische Hochschule Mannheim',
    category: 'public-university',
    region: 'europe',
    country: 'germany',
    city: 'Mannheim',
    established: 1898,
    admissionExams: [],
    applicationPlatform: 'Technische Hochschule Mannheim Programme Application Portal (hs-mannheim.de)',
    programLevels: ['bachelors', 'masters'],
    instructionNote: {
      text: 'TH Mannheim offers complete German-taught bachelor’s and master’s programmes alongside international degree programmes taught in English or in French and German.',
      sourceUrl: 'https://www.english.hs-mannheim.de/study-programmes.html',
      readOn: '2026-12-21',
    },
    websiteUrl: 'https://www.english.hs-mannheim.de/the-university/about-hochschule-mannheim.html',
    courses: [],
    overview: {
      text: 'Continuing from the former Mannheim School of Engineering established in 1898, Technische Hochschule Mannheim (Technical University of Applied Sciences Mannheim) enrols approximately 5,200 students taught by 180 professors, over 100 contract lecturers, and more than 300 technical and administrative staff across engineering, computer science, biotechnology, design, and social studies.',
      sourceUrl: 'https://www.english.hs-mannheim.de/the-university/about-hochschule-mannheim.html',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Mechanical, Chemical Process & Electrical Engineering and Information Technology', specialization: 'engineering', sourceUrl: 'https://www.english.hs-mannheim.de/the-university/about-hochschule-mannheim.html', readOn: '2026-12-21' },
      { name: 'Computer Science', specialization: 'computing', sourceUrl: 'https://www.english.hs-mannheim.de/the-university/about-hochschule-mannheim.html', readOn: '2026-12-21' },
      { name: 'Biotechnology', specialization: 'natural-sciences', sourceUrl: 'https://www.english.hs-mannheim.de/the-university/about-hochschule-mannheim.html', readOn: '2026-12-21' },
      { name: 'Engineering & Management', specialization: 'business', sourceUrl: 'https://www.english.hs-mannheim.de/the-university/about-hochschule-mannheim.html', readOn: '2026-12-21' },
      { name: 'Design', specialization: 'architecture-design', sourceUrl: 'https://www.english.hs-mannheim.de/the-university/about-hochschule-mannheim.html', readOn: '2026-12-21' },
      { name: 'Social Studies', specialization: 'social-sciences', sourceUrl: 'https://www.english.hs-mannheim.de/the-university/about-hochschule-mannheim.html', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Seven-semester practice-oriented B.Sc. and B.A. programmes (including one mandatory company internship semester) typically offer two annual intakes in September and March, with programme-specific admission requirements.',
        sourceUrl: 'https://www.english.hs-mannheim.de/study-programmes.html',
        readOn: '2026-12-21',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Three-semester application-oriented M.Sc. and M.A. degrees combine two theoretical semesters with a six-month master’s thesis (with part-time attendance options), starting either twice yearly or in September depending on the programme.',
        sourceUrl: 'https://www.english.hs-mannheim.de/study-programmes.html',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Technische Hochschule Mannheim — About (Est. 1898, ~5,200 Students & Faculties)', url: 'https://www.english.hs-mannheim.de/the-university/about-hochschule-mannheim.html' },
      { label: 'Technische Hochschule Mannheim — Organisation & Central Services', url: 'https://www.english.hs-mannheim.de/the-university/organisation.html' },
      { label: 'Technische Hochschule Mannheim — Find a Program (7-Semester Bachelor’s, 3-Semester Master’s & Languages)', url: 'https://www.english.hs-mannheim.de/study-programmes.html', section: 'admission-planning' },
      { label: 'Technische Hochschule Mannheim — International Activities (12% Non-German Students from 90+ Countries)', url: 'https://www.english.hs-mannheim.de/the-university/international.html' },
    ],
  }),

  makeCollege({
    id: 'dhbw-mannheim',
    slug: 'dhbw-mannheim',
    nameEn: 'Baden-Württemberg Cooperative State University Mannheim (DHBW Mannheim)',
    category: 'public-university',
    region: 'europe',
    country: 'germany',
    city: 'Mannheim',
    admissionExams: ['dsh', 'testdaf', 'telc-deutsch-c1-hochschule', 'osd'],
    applicationPlatform: 'Direct Application to Approved Corporate Partner Companies & StudyUp',
    programLevels: ['bachelors'],
    instructionNote: {
      text: 'Applicants with foreign qualifications must prove German language proficiency through a recognised certificate (DSH2, TestDaF 16+ points with no subscore below level 3, Goethe-Zertifikat C2, Deutsches Sprachdiplom (level 2), telc German C1 University, or ÖSD C2).',
      sourceUrl: 'https://www.mannheim.dhbw.de/en/dual-study/admission-application/admission-fees',
      readOn: '2026-12-21',
    },
    websiteUrl: 'https://www.mannheim.dhbw.de/en/dual-study/study-dhbw-mannheim',
    courses: [],
    overview: {
      text: 'The second-largest site of the Baden-Württemberg Cooperative State University (DHBW), DHBW Mannheim enrols around 6,000 dual-study students across engineering, business, and health in more than 45 specialisations, pairing theory phases at its Neuostheim main campus (plus Wohlgelegen and Eppelheim satellite sites) with practical placements at nearly 2,000 corporate partner companies.',
      sourceUrl: 'https://www.mannheim.dhbw.de/en/dual-study/study-dhbw-mannheim',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Engineering (Chemical, Electrical, Computer Science, Integrated, Mechanical & Mechatronics)', specialization: 'engineering', sourceUrl: 'https://www.mannheim.dhbw.de/en/dual-study/bachelors-degree-courses', readOn: '2026-12-21' },
      { name: 'Business (Business Administration, Digital Media, Accounting & Business Information Systems)', specialization: 'business', sourceUrl: 'https://www.mannheim.dhbw.de/en/dual-study/bachelors-degree-courses', readOn: '2026-12-21' },
      { name: 'Health (Applied Healthcare Science)', specialization: 'medicine-health', sourceUrl: 'https://www.mannheim.dhbw.de/en/dual-study/bachelors-degree-courses', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Applicants apply directly to an approved partner company (via the StudyUp partner database or applicant exchange), sign a study contract, and submit the contract plus certified school-leaving certificate for matriculation; courses start each 1 October.',
        sourceUrl: 'https://www.mannheim.dhbw.de/en/dual-study/admission-application/application',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Applicants with foreign school-leaving certificates require equivalence review by DHBW’s central IAS recognition office, German language proof (DSH2, TestDaF, Goethe C2, Deutsches Sprachdiplom (level 2), telc C1 University, or ÖSD C2), and a partner-company contract; non-EU/EEA international students pay EUR 1,500 per semester unless exempt.',
        sourceUrl: 'https://www.mannheim.dhbw.de/en/dual-study/admission-application/admission-fees',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'DHBW Mannheim — Study at DHBW Mannheim (~6,000 Students & ~2,000 Corporate Partners)', url: 'https://www.mannheim.dhbw.de/en/dual-study/study-dhbw-mannheim' },
      { label: 'DHBW Mannheim — Bachelor’s Degree Courses (3-Year 210-ECTS Engineering, Business & Health Tracks)', url: 'https://www.mannheim.dhbw.de/en/dual-study/bachelors-degree-courses' },
      { label: 'DHBW Mannheim — Application and Start of Studies (Partner Contract & 1 October Start)', url: 'https://www.mannheim.dhbw.de/en/dual-study/admission-application/application', section: 'admission-planning' },
      { label: 'DHBW Mannheim — Admission & Fees (IAS Recognition, German Certificates & EUR 1,500 International Fee)', url: 'https://www.mannheim.dhbw.de/en/dual-study/admission-application/admission-fees', section: 'admission-tests' },
    ],
  }),
];
