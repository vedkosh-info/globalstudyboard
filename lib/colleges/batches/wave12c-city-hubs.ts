import type { College } from '@/lib/colleges';

/**
 * Wave 12C — Peer-Destination City-Hub Unlockers Across 8 Peer Destinations
 * (13 secular categorized College profiles -> unlocks 8 new regional city directories:
 * 281 -> 289 published place pages):
 *
 *   - UK & Ireland (1 new city hub — Coventry, England):
 *       1. Arden University
 *   - Canada (1 new city hub — Sudbury, Ontario):
 *       2. Cambrian College
 *       3. Collège Boréal
 *   - USA (1 new city hub — Buffalo, New York):
 *       4. SUNY Buffalo State University
 *       5. SUNY Erie Community College
 *   - Europe (1 new city hub — Geneva, Switzerland):
 *       6. Geneva Graduate Institute
 *       7. HES-SO Genève
 *   - Australia & New Zealand (1 new city hub — Hamilton, New Zealand):
 *       8. Te Wānanga o Aotearoa
 *   - East & Southeast Asia (1 new city hub — Hsinchu, Taiwan):
 *       9. Chung Hua University
 *   - Russia & CIS (1 new city hub — Kazan, Russia):
 *      10. Kazan National Research Technical University named after A.N. Tupolev – KAI
 *      11. Kazan State Medical University
 *   - India (1 new city hub — Thiruvananthapuram, Kerala):
 *      12. Indian Institute of Space Science and Technology
 *      13. University of Kerala
 *
 * Every fact, academic unit, instruction note, admission exam, and application route
 * was verified directly against live HTTP 200 server-rendered official institutional
 * subpages on 2026-12-07. Thin client-only SPA shells (keyin.com, fchs.ac.ae, csca.cn)
 * and proof-of-work/WAF-gated portals (france-education-international.fr, coventrycollege.ac.uk,
 * confederationcollege.ca) were strictly withheld per Rule A and behavioural guidelines.
 */
export const WAVE12C_CITY_HUBS_BATCH: College[] = [
  // ─────────────────── UK & IRELAND (1 -> unlocks Coventry, England) ───────────────────
  {
    id: 'arden-university',
    slug: 'arden-university',
    nameEn: 'Arden University',
    type: 'private-university',
    category: 'private-university',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Coventry',
    established: 2015,
    admissionExams: [
      'A-Levels (undergraduate honours & integrated foundation year entry)',
      'BTEC Nationals (Level 3 vocational entry route)',
      'IELTS (international blended & online English proficiency)',
      'TOEFL iBT (international English proficiency)',
    ],
    applicationPlatform:
      'Direct Online Application via arden.ac.uk (eVision applicant portal for online and UK/Berlin campus blended degrees)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://arden.ac.uk/our-courses',
    descriptionEn: 'Arden University is a private university in Coventry, England, UK, established in 2015.',
    courses: [],
    instructionNote: {
      text: 'Headquartered at Arden House, Middlemarch Park, Coventry (CV3 4FJ) after receiving UK university title in 2015 (with distance-learning heritage dating to 1990), Arden University delivers English-taught Foundation Year, BA/BSc/LLB undergraduate, and MA/MSc/MBA postgraduate degrees online worldwide and via blended study centres in London (Ealing, Holborn, Stratford), Birmingham, Manchester, Leeds, Nottingham, Newcastle, and Berlin.',
      sourceUrl: 'https://arden.ac.uk/contact-us',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Business and Management, Finance and Accounting, Human Resource Management, Marketing, and Project Management & Supply Chain',
        specialization: 'business',
        sourceUrl: 'https://arden.ac.uk/our-courses',
        readOn: '2026-12-07',
      },
      {
        name: 'Computing and Data Science',
        specialization: 'computing',
        sourceUrl: 'https://arden.ac.uk/our-courses',
        readOn: '2026-12-07',
      },
      {
        name: 'Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://arden.ac.uk/our-courses',
        readOn: '2026-12-07',
      },
      {
        name: 'Law, Criminology, and Forensics & Criminal Investigation',
        specialization: 'law',
        sourceUrl: 'https://arden.ac.uk/our-courses',
        readOn: '2026-12-07',
      },
      {
        name: 'Psychology and Health & Social Care',
        specialization: 'medicine-health',
        sourceUrl: 'https://arden.ac.uk/our-courses',
        readOn: '2026-12-07',
      },
      {
        name: 'Graphic Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://arden.ac.uk/our-courses',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'UK applicants apply directly through arden.ac.uk (eVision portal) across multiple annual intakes for online or two-day-per-week UK study-centre blended degrees, including standard A-Level/BTEC entry, integrated Foundation Year routes, and non-standard work-experience entry pathways.',
        sourceUrl: 'https://arden.ac.uk/our-courses',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International students apply directly via arden.ac.uk either for 100% online distance degrees from abroad or for full-time on-campus UK study-centre programmes (confirming CAS sponsorship, English proficiency thresholds, and UKVI Student visa maintenance rules prior to deposit payment).',
        sourceUrl: 'https://arden.ac.uk/international-students',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://arden.ac.uk/contact-us',
        label: 'Arden University Head Office (Arden House, Middlemarch Park, Coventry CV3 4FJ) & Study Centres — Arden University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://arden.ac.uk/our-courses',
        label: 'Online & Blended Undergraduate, Foundation Year, MBA & Postgraduate Degree Subjects — Arden University',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://arden.ac.uk/about-us/accreditations',
        label: 'Partner and Professional Accreditations — Arden University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://arden.ac.uk/about-us/our-policies-standards',
        label: 'Regulatory Framework, Policies & Academic Standards — Arden University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://arden.ac.uk/international-students',
        label: 'International Students: Full-Time UK Campus, Berlin & Online Entry — Arden University',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────────── CANADA (2 -> unlocks Sudbury, Ontario) ───────────────────
  {
    id: 'cambrian-college',
    slug: 'cambrian-college',
    nameEn: 'Cambrian College',
    type: 'community-college',
    category: 'community-college',
    region: 'canada',
    country: 'canada',
    state: 'Ontario',
    city: 'Sudbury',
    established: 1967,
    admissionExams: [
      'IELTS (6.0 diploma/certificate; 6.5 degree & graduate certificate)',
      'TOEFL iBT (accepted international English proficiency)',
      'PTE Academic (58 diploma/degree; 61 graduate certificate)',
      'Duolingo English Test (105–115 diploma/certificate; 120+ graduate certificate)',
    ],
    applicationPlatform:
      'Ontario Colleges Application Service (ontariocolleges.ca, college code CAMB) for domestic applicants; OCAS International Applicant Portal (international.ocas.ca) for international applicants',
    programLevels: ['associate', 'bachelors', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://cambriancollege.ca/about-cambrian',
    descriptionEn: 'Cambrian College is a community college in Sudbury, Ontario, Canada, established in 1967.',
    courses: [],
    instructionNote: {
      text: 'Established in 1967 at 1400 Barry Downe Road in Greater Sudbury (with regional sites in Espanola, Little Current, and Val Caron), Cambrian College teaches all 80+ certificate, diploma, advanced diploma, honours bachelor degree, and Ontario college graduate certificate programmes in English, plus an on-campus English for Academic Purposes (EAP) bridging pathway.',
      sourceUrl: 'https://cambriancollege.ca/admissions/international-admissions/english-requirements',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Engineering Technology, Mining, Skilled Trades & Industrial Training Programmes',
        specialization: 'engineering',
        sourceUrl: 'https://cambriancollege.ca/about-cambrian',
        readOn: '2026-12-07',
      },
      {
        name: 'Information Technology, Artificial Intelligence & Machine Learning, and Computer Systems Technology – Security',
        specialization: 'computing',
        sourceUrl: 'https://cambriancollege.ca/programs',
        readOn: '2026-12-07',
      },
      {
        name: 'Health Sciences, Nursing & Medical Laboratory Technology Programmes',
        specialization: 'medicine-health',
        sourceUrl: 'https://cambriancollege.ca/programs',
        readOn: '2026-12-07',
      },
      {
        name: 'Business, Accounting, Supply Chain & Hospitality Programmes',
        specialization: 'business',
        sourceUrl: 'https://cambriancollege.ca/programs',
        readOn: '2026-12-07',
      },
      {
        name: 'Community Services, Social Service Worker & Law and Justice Programmes',
        specialization: 'social-sciences',
        sourceUrl: 'https://cambriancollege.ca/admissions/international-admissions/english-requirements',
        readOn: '2026-12-07',
      },
      {
        name: 'Creative Arts, Design & General Arts and Science (including English for Academic Purposes)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://cambriancollege.ca/admissions/international-admissions/how-to-apply',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Canadian citizens and Permanent Residents apply centrally through ontariocolleges.ca (college code CAMB) using Ontario Secondary School Diploma (OSSD) or mature-student/post-secondary transcripts meeting programme-specific Grade 12 English, mathematics, or science prerequisites.',
        sourceUrl: 'https://cambriancollege.ca/admissions',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply online via the OCAS International portal (international.ocas.ca, referring college CAMB) with notarized/translated academic transcripts, passport scan, and IELTS Academic, TOEFL iBT, PTE Academic, or Duolingo scores (or conditional EAP packaging), then verify DLI/PAL and IRCC Study Permit rules on canada.ca.',
        sourceUrl: 'https://cambriancollege.ca/admissions/international-admissions/how-to-apply',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://cambriancollege.ca/about-cambrian',
        label: 'About Cambrian College (Founded 1967; 1400 Barry Downe Rd., Greater Sudbury, Ontario) — Cambrian College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://cambriancollege.ca/programs',
        label: 'Degrees, Graduate Certificates, Diplomas & Certificates — Cambrian College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://cambriancollege.ca/admissions',
        label: 'Domestic & General Admissions (ontariocolleges.ca Code CAMB) — Cambrian College',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://cambriancollege.ca/admissions/international-admissions/how-to-apply',
        label: 'How to Apply as an International Student — Cambrian College',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://cambriancollege.ca/admissions/international-admissions/english-requirements',
        label: 'Minimum English Proficiency Requirements (IELTS, TOEFL iBT, PTE & Duolingo) — Cambrian College',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'college-boreal',
    slug: 'college-boreal',
    nameEn: 'Collège Boréal',
    type: 'community-college',
    category: 'community-college',
    region: 'canada',
    country: 'canada',
    state: 'Ontario',
    city: 'Sudbury',
    established: 1995,
    admissionExams: [
      'TEF Canada (French-language proficiency for francophone post-secondary programmes where required)',
      'DELF / DALF (recognised French-language proficiency diplomas for international applicants)',
      'IELTS (where bilingual or English-component prerequisites apply)',
    ],
    applicationPlatform:
      'ontariocolleges.ca for domestic applicants; Collège Boréal International Applicant Portal via collegeboreal.ca for international applicants',
    programLevels: ['associate', 'bachelors', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://collegeboreal.ca/en/about-us/',
    descriptionEn: 'Collège Boréal is a community college in Sudbury, Ontario, Canada, established in 1995.',
    courses: [],
    instructionNote: {
      text: 'Established in Greater Sudbury in 1995 as a publicly funded French-language Ontario College of Applied Arts and Technology, Collège Boréal delivers 70+ post-secondary certificates, diplomas, apprenticeships, honours bachelor’s degrees, and graduate certificates primarily in French from its main Sudbury campus and regional Ontario sites.',
      sourceUrl: 'https://collegeboreal.ca/en/about-us/',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Health Sciences, Nursing, Paramedicine & Medical Diagnostics Programmes',
        specialization: 'medicine-health',
        sourceUrl: 'https://collegeboreal.ca/en/programs-and-courses/post-secondary-programs/',
        readOn: '2026-12-07',
      },
      {
        name: 'Trades, Engineering Technology, Mining & Construction Apprenticeships',
        specialization: 'engineering',
        sourceUrl: 'https://collegeboreal.ca/en/programs-and-courses/post-secondary-programs/',
        readOn: '2026-12-07',
      },
      {
        name: 'Environment, Forestry, Agriculture & Natural Resources Programmes',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://collegeboreal.ca/en/programs-and-courses/post-secondary-programs/',
        readOn: '2026-12-07',
      },
      {
        name: 'Business, Administration & Management Post-Secondary Programmes',
        specialization: 'business',
        sourceUrl: 'https://collegeboreal.ca/en/programs-and-courses/post-secondary-programs/',
        readOn: '2026-12-07',
      },
      {
        name: 'Community Services, Early Childhood Education & Social Work Programmes',
        specialization: 'education',
        sourceUrl: 'https://collegeboreal.ca/en/programs-and-courses/post-secondary-programs/',
        readOn: '2026-12-07',
      },
      {
        name: 'Computer Systems & Digital Information Technology Programmes',
        specialization: 'computing',
        sourceUrl: 'https://collegeboreal.ca/en/programs-and-courses/post-secondary-programs/',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Domestic Ontario and Canadian applicants apply through ontariocolleges.ca (or Ontario’s Francophone application interface) presenting an OSSD or equivalent secondary credential plus programme-specific French, mathematics, and science prerequisites.',
        sourceUrl: 'https://collegeboreal.ca/en/current-students-and-graduates/admission-and-registration-process/',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants submit certified secondary/post-secondary records, passport identification, and French-language proficiency documentation through Collège Boréal’s international admissions portal before obtaining an Ontario Provincial Attestation Letter (PAL) and applying to IRCC for a Canadian Study Permit.',
        sourceUrl: 'https://collegeboreal.ca/en/future-students/international-applicants/',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://collegeboreal.ca/en/about-us/',
        label: 'About Collège Boréal (Established in Sudbury, Ontario in 1995) — Collège Boréal',
        readOn: '2026-12-07',
      },
      {
        url: 'https://collegeboreal.ca/en/programs-and-courses/post-secondary-programs/',
        label: 'Post-Secondary Certificates, Diplomas, Apprenticeships, Bachelor’s Degrees & Graduate Certificates — Collège Boréal',
        readOn: '2026-12-07',
      },
      {
        url: 'https://collegeboreal.ca/en/current-students-and-graduates/admission-and-registration-process/',
        label: 'Admission and Registration Process — Collège Boréal',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://collegeboreal.ca/en/future-students/international-applicants/',
        label: 'International Applicants Guide & French-Language Study Requirements — Collège Boréal',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────────── USA (2 -> unlocks Buffalo, New York) ───────────────────
  {
    id: 'buffalo-state-university',
    slug: 'buffalo-state-university',
    nameEn: 'SUNY Buffalo State University',
    type: 'public-university',
    category: 'public-university',
    region: 'usa',
    country: 'usa',
    state: 'New York',
    city: 'Buffalo',
    established: 1871,
    admissionExams: [
      'SAT (test-optional first-year SUNY undergraduate review)',
      'ACT (test-optional first-year SUNY undergraduate review)',
      'TOEFL iBT (international undergraduate & graduate English proficiency)',
      'IELTS (international undergraduate & graduate English proficiency)',
      'Duolingo English Test (accepted international English proficiency option)',
    ],
    applicationPlatform:
      'SUNY Application or Common Application for undergraduate entry; Buffalo State Graduate School Online Portal for master’s & graduate certificates',
    programLevels: ['bachelors', 'masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://suny.buffalostate.edu/about',
    descriptionEn: 'SUNY Buffalo State University is a public university in Buffalo, New York, USA, established in 1871.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1871 on a 125-acre urban campus at 1300 Elmwood Avenue in Buffalo’s Museum District as a comprehensive public university of the State University of New York (SUNY), Buffalo State delivers all bachelor’s, 4+1 accelerated master’s, and graduate programmes in English.',
      sourceUrl: 'https://suny.buffalostate.edu/about',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'School of Arts and Sciences (Art Conservation, Art & Design, Natural Sciences, Mathematics, Humanities & Social Sciences)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://suny.buffalostate.edu/academics',
        readOn: '2026-12-07',
      },
      {
        name: 'School of Education and Applied Professions (Elementary, Career, Technical, Science & Exceptional Education)',
        specialization: 'education',
        sourceUrl: 'https://suny.buffalostate.edu/academics',
        readOn: '2026-12-07',
      },
      {
        name: 'Engineering Technology and Computer Information Systems Departments',
        specialization: 'engineering',
        sourceUrl: 'https://suny.buffalostate.edu/academics',
        readOn: '2026-12-07',
      },
      {
        name: 'Business, Economics, Public Administration & Hospitality Departments',
        specialization: 'business',
        sourceUrl: 'https://suny.buffalostate.edu/academics',
        readOn: '2026-12-07',
      },
      {
        name: 'Health, Nutrition & Dietetics, Speech-Language Pathology, and Social Work Departments',
        specialization: 'medicine-health',
        sourceUrl: 'https://suny.buffalostate.edu/academics',
        readOn: '2026-12-07',
      },
      {
        name: 'Criminal Justice, Psychology, Sociology & Government and Planning Departments',
        specialization: 'social-sciences',
        sourceUrl: 'https://suny.buffalostate.edu/academics',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'U.S. first-year and transfer undergraduates apply via the SUNY Application or Common Application (with SUNY test-optional SAT/ACT review and FAFSA/New York TAP financial-aid filing), while master’s and graduate-certificate applicants apply through Buffalo State’s Graduate School portal.',
        sourceUrl: 'https://suny.buffalostate.edu/admissions',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants submit evaluated secondary or university transcripts, English proficiency scores (TOEFL iBT, IELTS, or Duolingo), and financial documentation for SEVP Form I-20 issuance ahead of F-1 student visa interviews.',
        sourceUrl: 'https://suny.buffalostate.edu/admissions/international',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://suny.buffalostate.edu/about',
        label: 'About Buffalo State University (Founded 1871; 125-Acre Elmwood Avenue Campus, Buffalo, NY) — SUNY Buffalo State',
        readOn: '2026-12-07',
      },
      {
        url: 'https://suny.buffalostate.edu/academics',
        label: 'Academic Schools, Departments & 4+1 Accelerated Pathways — SUNY Buffalo State',
        readOn: '2026-12-07',
      },
      {
        url: 'https://suny.buffalostate.edu/admissions',
        label: 'Undergraduate Admissions (SUNY Application & Common App) — SUNY Buffalo State',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://suny.buffalostate.edu/admissions/international',
        label: 'International Admissions, English Proficiency & F-1 I-20 Documentation — SUNY Buffalo State',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'suny-erie-community-college',
    slug: 'suny-erie-community-college',
    nameEn: 'SUNY Erie Community College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'New York',
    city: 'Buffalo',
    established: 1946,
    admissionExams: [
      'GED (accepted high-school equivalency credential for open-access Associate & certificate entry)',
      'ACCUPLACER (course placement assessment for English and mathematics)',
      'TOEFL iBT (international F-1 applicant English proficiency)',
      'IELTS (international F-1 applicant English proficiency)',
    ],
    applicationPlatform:
      'Direct SUNY Erie Online Application via ecc.edu (no application fee for standard domestic Associate & certificate admission)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.ecc.edu/about/mission.html',
    descriptionEn: 'SUNY Erie Community College is a community college in Buffalo, New York, USA, established in 1946.',
    courses: [],
    instructionNote: {
      text: 'Chartered in 1946 within the State University of New York system and anchored by its City Campus at 121 Ellicott Street in downtown Buffalo alongside North (Williamsville) and South (Orchard Park) Erie County campuses, SUNY Erie teaches all Associate degrees, certificates, and microcredentials in English.',
      sourceUrl: 'https://www.ecc.edu/about/mission.html',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Engineering Science, Industrial Technology, Automotive & Skilled Trades Associate Tracks',
        specialization: 'engineering',
        sourceUrl: 'https://www.ecc.edu/academics/index.html',
        readOn: '2026-12-07',
      },
      {
        name: 'Nursing, Dental Hygiene, Health Sciences & Allied Health Clinical Programmes',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ecc.edu/academics/index.html',
        readOn: '2026-12-07',
      },
      {
        name: 'Computer Science, Information Technology & Cybersecurity Programmes',
        specialization: 'computing',
        sourceUrl: 'https://www.ecc.edu/academics/index.html',
        readOn: '2026-12-07',
      },
      {
        name: 'Business Administration, Accounting & Hospitality Workforce Programmes',
        specialization: 'business',
        sourceUrl: 'https://www.ecc.edu/academics/index.html',
        readOn: '2026-12-07',
      },
      {
        name: 'Liberal Arts, Humanities, Criminal Justice & SUNY 2+2 Transfer Pathways',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ecc.edu/admissions-and-aid/transfer.html',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'U.S. applicants holding a high-school diploma or GED apply directly through SUNY Erie’s online application on ecc.edu (observing competitive prerequisite cut-offs on capped clinical health programmes and SUNY 2+2 junior-standing transfer agreements across four-year SUNY campuses).',
        sourceUrl: 'https://www.ecc.edu/admissions-and-aid/how-to-apply.html',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants submit translated secondary transcripts, proof of English proficiency (such as TOEFL iBT or IELTS), passport identification, and certified financial support statements to receive a SUNY Erie Form I-20 for F-1 visa processing.',
        sourceUrl: 'https://www.ecc.edu/admissions-and-aid/how-to-apply.html',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.ecc.edu/about/mission.html',
        label: 'Mission, Vision & SUNY Erie Overview (Buffalo, NY) — SUNY Erie Community College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.ecc.edu/academics/index.html',
        label: 'Academic Programs, Certificates & Microcredentials — SUNY Erie Community College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.ecc.edu/admissions-and-aid/how-to-apply.html',
        label: 'How to Apply (First-Year, Health Sciences & International Steps) — SUNY Erie Community College',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://www.ecc.edu/admissions-and-aid/transfer.html',
        label: 'Transfer Pathways & SUNY Articulation Agreements — SUNY Erie Community College',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────────── EUROPE (2 -> unlocks Geneva, Switzerland) ───────────────────
  {
    id: 'geneva-graduate-institute',
    slug: 'geneva-graduate-institute',
    nameEn: 'Geneva Graduate Institute',
    type: 'law-school',
    category: 'specialist-school',
    control: 'private',
    region: 'europe',
    country: 'switzerland',
    city: 'Geneva',
    established: 1927,
    admissionExams: [
      'IELTS (accepted graduate English proficiency certificate for non-native speakers)',
      'TOEFL iBT (accepted graduate English proficiency certificate for non-native speakers)',
      'C1 Advanced (Cambridge English proficiency certificate accepted for non-native speakers)',
      'C2 Proficiency (Cambridge English proficiency certificate accepted for non-native speakers)',
    ],
    applicationPlatform:
      'Geneva Graduate Institute Online Application Portal (graduateinstitute.ch/admissions — November priority & January general annual deadlines for September entry)',
    programLevels: ['masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.graduateinstitute.ch/about-us',
    descriptionEn: 'Geneva Graduate Institute is a specialist school in Geneva, Switzerland, established in 1927.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1927 and located at Maison de la Paix (Chemin Eugène-Rigot 2A, CH-1211 Geneva 1) in Geneva’s international organisations district, the Swiss federally accredited Geneva Graduate Institute (IHEID) teaches its Interdisciplinary Master and five disciplinary Master and PhD programmes primarily in English within a bilingual English-French research environment.',
      sourceUrl: 'https://www.graduateinstitute.ch/master-phd-programmes',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Interdisciplinary Master in International and Development Studies (MINT)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.graduateinstitute.ch/master-phd-programmes',
        readOn: '2026-12-07',
      },
      {
        name: 'Department of International Law (Master & PhD in International Law)',
        specialization: 'law',
        sourceUrl: 'https://www.graduateinstitute.ch/master-phd-programmes',
        readOn: '2026-12-07',
      },
      {
        name: 'Department of International Economics (Master & PhD in International Economics)',
        specialization: 'business',
        sourceUrl: 'https://www.graduateinstitute.ch/master-phd-programmes',
        readOn: '2026-12-07',
      },
      {
        name: 'Department of International Relations / Political Science (Master & PhD)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.graduateinstitute.ch/master-phd-programmes',
        readOn: '2026-12-07',
      },
      {
        name: 'Department of International History and Politics & Department of Anthropology and Sociology (Master & PhD)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.graduateinstitute.ch/master-phd-programmes',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Swiss and resident applicants holding a recognised 180-ECTS Bachelor’s degree (for Master’s entry) or relevant Master’s degree (for PhD entry) submit academic transcripts, motivation statement, CV, academic references, and English proficiency proof via graduateinstitute.ch/admissions.',
        sourceUrl: 'https://www.graduateinstitute.ch/admissions',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International Master’s and PhD applicants apply through the same single online dossier on graduateinstitute.ch/admissions (with optional need- and merit-based financial-aid submissions), and non-EU/EFTA admittees arrange a Swiss National Visa D and Canton of Geneva student residence permit prior to arrival.',
        sourceUrl: 'https://www.graduateinstitute.ch/fees-financial-aid',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.graduateinstitute.ch/about-us',
        label: 'Discover the Geneva Graduate Institute (Maison de la Paix, Chemin Eugène-Rigot 2A, Geneva) — IHEID',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.graduateinstitute.ch/master-phd-programmes',
        label: 'Interdisciplinary & Disciplinary Master and PhD Programmes — Geneva Graduate Institute',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.graduateinstitute.ch/admissions',
        label: 'How to Apply: Master & PhD Admissions Criteria and Deadlines — Geneva Graduate Institute',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
      {
        url: 'https://www.graduateinstitute.ch/fees-financial-aid',
        label: 'Tuition Fees, Scholarships & Financial Aid — Geneva Graduate Institute',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'hes-so-geneve',
    slug: 'hes-so-geneve',
    nameEn: 'HES-SO Genève',
    type: 'public-university',
    category: 'public-university',
    region: 'europe',
    country: 'switzerland',
    city: 'Geneva',
    established: 1998,
    admissionExams: [
      'DELF / DALF (French B2+ proficiency for non-francophone applicants to French-taught Geneva UAS tracks)',
      'IB (International Baccalaureate accepted alongside a mandatory 1-year domain-relevant practical internship where Maturité professionnelle is not held)',
      'IELTS (selected bilingual or English-track Master’s specialisations)',
    ],
    applicationPlatform:
      'Direct Online Registration through the respective Geneva constituent school of HES-SO Genève via hesge.ch',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://www.hesge.ch/formations',
    descriptionEn: 'HES-SO Genève is a public university in Geneva, Switzerland, established in 1998.',
    courses: [],
    instructionNote: {
      text: 'Coordinated from Campus Battelle (Rue de la Tambourine 2, 1227 Carouge, Canton of Geneva), HES-SO Genève unites Geneva’s six public universities of applied sciences and arts (HEPIA, HEG, HEAD, HETS, HEdS, and HEM) within the HES-SO network; Bachelor’s teaching is predominantly in French with bilingual/English options in designated Master’s and International Business tracks.',
      sourceUrl: 'https://www.hesge.ch/formations',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'HEPIA — Haute école du paysage, d’ingénierie et d’architecture de Genève (Engineering, Architecture & Agronomy)',
        specialization: 'engineering',
        sourceUrl: 'https://www.hesge.ch/formations/bachelors',
        readOn: '2026-12-07',
      },
      {
        name: 'HEG — Haute école de gestion de Genève (Business Administration, International Business Management & Information Science)',
        specialization: 'business',
        sourceUrl: 'https://www.hesge.ch/formations/bachelors',
        readOn: '2026-12-07',
      },
      {
        name: 'HEAD — Haute école d’art et de design – Genève (Visual Arts, Interior Architecture, Fashion, Cinema & Visual Communication)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.hesge.ch/formations/bachelors',
        readOn: '2026-12-07',
      },
      {
        name: 'HEdS — Haute école de santé de Genève (Nursing, Midwifery, Physiotherapy, Nutrition & Dietetics, and Medical Radiology)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.hesge.ch/formations/bachelors',
        readOn: '2026-12-07',
      },
      {
        name: 'HETS — Haute école de travail social de Genève & HEM — Haute école de musique de Genève',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.hesge.ch/formations/bachelors',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Swiss applicants enter Bachelor’s tracks directly with a domain-aligned Maturité professionnelle + CFC or Maturité spécialisée — or with a Maturité gymnasiale paired with one year of verified practical work experience (plus competitive auditions/portfolios at HEAD and HEM or regulated-health aptitude checks at HEdS).',
        sourceUrl: 'https://www.hesge.ch/formations/admissions-inscriptions-cout-des-etudes',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants must hold an upper-secondary diploma recognised as equivalent to a Swiss Maturité plus the statutory one-year practical workplace experience in the chosen field, CEFR B2+ French (or English for English-taught tracks), any artistic/health selection tests, and Canton of Geneva student residence clearance.',
        sourceUrl: 'https://www.hesge.ch/formations/admissions-inscriptions-cout-des-etudes',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.hesge.ch/formations',
        label: 'Formations & Campus Battelle Headquarters (Geneva) — HES-SO Genève',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.hesge.ch/formations/bachelors',
        label: 'Bachelor’s Degree Domains (Engineering, Architecture, Business, Design, Health, Social Work & Music) — HES-SO Genève',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.hesge.ch/formations/masters',
        label: 'Master’s Degree Programmes — HES-SO Genève',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.hesge.ch/formations/admissions-inscriptions-cout-des-etudes',
        label: 'Intercantonal HES-SO Admission Titles (Maturité Professionnelle, Spécialisée & Gymnasiale + Internship) and Fees — HES-SO Genève',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://www.hesge.ch/formations/la-formation-la-hes-so-geneve',
        label: 'Applied University Degree Structure at HES-SO Genève',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────────── AUSTRALIA & NZ (1 -> unlocks Hamilton, New Zealand) ───────────────────
  {
    id: 'te-wananga-o-aotearoa',
    slug: 'te-wananga-o-aotearoa',
    nameEn: 'Te Wānanga o Aotearoa',
    type: 'public-university',
    category: 'public-university',
    region: 'australia-nz',
    country: 'new-zealand',
    city: 'Hamilton',
    established: 1984,
    admissionExams: [
      'NCEA University Entrance (undergraduate NZQF Level 7 degree entry for applicants under 20, alongside adult 20+ special admission & interviews)',
    ],
    applicationPlatform:
      'Direct Online Enrolment via twoa.ac.nz (Uru Tauira portal; governed by the NZ Education (Domestic Student) Notice)',
    programLevels: ['associate', 'bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.twoa.ac.nz/te-whare',
    descriptionEn: 'Te Wānanga o Aotearoa is a public university in Hamilton, New Zealand, established in 1984.',
    courses: [],
    instructionNote: {
      text: 'Originating in Waikato in 1984 and operating major Hamilton campuses at Mangakōtukutuku (254 Ohaupo Road, Glenview, Hamilton 3206) and Raroera (510 Te Rapa Road, Te Rapa, Hamilton 3200) as a statutory public Wānanga under the Education and Training Act 2020, Te Wānanga o Aotearoa delivers certificates, diplomas, and NZQF Level 7–9 degrees in English and te reo Māori across classroom, noho marae, and home-based modes.',
      sourceUrl: 'https://www.twoa.ac.nz/nga-akoranga/degrees',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'He Korowai Ākonga — Bachelor of Education (Primary Teaching, NZQF Level 7)',
        specialization: 'education',
        sourceUrl: 'https://www.twoa.ac.nz/nga-akoranga/degrees',
        readOn: '2026-12-07',
      },
      {
        name: 'Ngā Poutoko Whakarara Oranga — Bachelor of Bicultural Social Work (Level 7) & Kaitiakitanga PGDip in Bicultural Professional Supervision (Level 8)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.twoa.ac.nz/nga-akoranga/degrees',
        readOn: '2026-12-07',
      },
      {
        name: 'Maunga Kura Toi (Bachelor of Māori Art: Raranga Weaving & Rauangi Visual Arts, Level 7), He Waka Hiringa Master of Applied Indigenous Knowledge & Master of Māori Language Excellence (Level 9)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.twoa.ac.nz/nga-akoranga/degrees',
        readOn: '2026-12-07',
      },
      {
        name: 'Pakihi Business & Ārahi Kaupapa Leadership and Management Programmes',
        specialization: 'business',
        sourceUrl: 'https://www.twoa.ac.nz/te-whare/our-history',
        readOn: '2026-12-07',
      },
      {
        name: 'Hauora Health, Wellbeing, Tākaro Sport & Exercise Programmes',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.twoa.ac.nz/te-whare/our-history',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'New Zealand citizens and residents (including Cook Islands, Tokelau, and Niue citizens, plus onshore Australian citizens/PRs) apply directly online via twoa.ac.nz with verified NSI/residency ID, meeting NCEA UE or 20+ adult entry plus Teaching Council / Social Workers Registration Board police, referee, and interview checks on professional degrees.',
        sourceUrl: 'https://www.twoa.ac.nz/terms-conditions-of-enrolment',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Per Te Wānanga o Aotearoa’s published Terms and Conditions of Enrolment, government-subsidised enrolment is restricted to domestic-eligible learners residing in New Zealand (plus narrow statutory categories under the Education (Domestic Student) Notice 2025); overseas citizens outside those categories must confirm eligibility with the provider and Immigration New Zealand first.',
        sourceUrl: 'https://www.twoa.ac.nz/terms-conditions-of-enrolment',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.twoa.ac.nz/te-whare/our-history',
        label: 'Ō Mātou Kōrero: History of Te Wānanga o Aotearoa & Waikato Origins — Te Wānanga o Aotearoa',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.twoa.ac.nz/nga-rohe/waikato/hamoha-mangakotukutuku-campus-hamilton',
        label: 'Mangakōtukutuku Campus (254 Ohaupo Road, Glenview, Hamilton 3206) — Te Wānanga o Aotearoa',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.twoa.ac.nz/nga-rohe/waikato/hamter-raroera-campus-hamilton',
        label: 'Raroera Campus (510 Te Rapa Road, Te Rapa, Hamilton 3200) — Te Wānanga o Aotearoa',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.twoa.ac.nz/nga-akoranga/degrees',
        label: 'NZQF Levels 7–9 Bachelor, Postgraduate Diploma & Master’s Degrees — Te Wānanga o Aotearoa',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
      {
        url: 'https://www.twoa.ac.nz/terms-conditions-of-enrolment',
        label: 'Terms and Conditions of Enrolment & Domestic Student Eligibility Rules (Updated Jan 2026) — Te Wānanga o Aotearoa',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────────── EAST & SOUTHEAST ASIA (1 -> unlocks Hsinchu, Taiwan) ───────────────────
  {
    id: 'chung-hua-university',
    slug: 'chung-hua-university',
    nameEn: 'Chung Hua University',
    type: 'private-university',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'taiwan',
    city: 'Hsinchu',
    established: 1990,
    admissionExams: [
      'TOCFL (historical Mandarin-medium proficiency benchmark; new degree intakes halted from ROC 114-2 / Spring 2026 under Taiwan MOE-approved NTHU merger)',
      'TOEFL iBT (EMI & outbound exchange proficiency benchmark; new degree intakes halted from ROC 114-2 under Taiwan MOE-approved NTHU merger)',
      'IELTS (EMI & outbound exchange proficiency benchmark; new degree intakes halted from ROC 114-2 under Taiwan MOE-approved NTHU merger)',
      'TOEIC (campus English proficiency benchmark; new degree intakes halted from ROC 114-2 under Taiwan MOE-approved NTHU merger)',
    ],
    applicationPlatform:
      'New degree student enrolment halted starting ROC 114-2 (Spring 2026) under the Taiwan MOE-approved merger with National Tsing Hua University (NTHU); CHU teaches continuing cohorts to graduation while new Hsinchu applicants apply to NTHU or NYCU',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www1.chu.edu.tw/p/404-1000-22278.php?Lang=en',
    descriptionEn: 'Chung Hua University is a private university in Hsinchu, Taiwan, established in 1990.',
    courses: [],
    instructionNote: {
      text: 'Founded in March 1990 at 707, Sec. 2, WuFu Road, Xiangshan District, Hsinchu City 30012 near the Hsinchu Science Park, Chung Hua University delivers Mandarin-taught and English-Medium Instruction (EMI) bachelor’s, master’s, and doctoral programmes across six colleges for its enrolled cohorts; following Taiwan Ministry of Education approval of CHU’s merger with National Tsing Hua University, CHU halted new degree student enrolment starting in the second semester of the 2025 academic year (ROC year 114-2).',
      sourceUrl: 'https://www.chu.edu.tw/p/406-1000-47285,r1340.php?Lang=en',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'College of Computer Science and Electrical Engineering (IEET-accredited Electrical, Computer, Mechanical, Optoelectronics & Semiconductor, and Electronic Engineering + PhD in Engineering Science)',
        specialization: 'engineering',
        sourceUrl: 'https://www.chu.edu.tw/p/412-1000-565.php?Lang=zh-tw',
        readOn: '2026-12-07',
      },
      {
        name: 'College of Computer Science and Electrical Engineering — Department of Computer Science and Information Engineering & AI+ Center',
        specialization: 'computing',
        sourceUrl: 'https://www.chu.edu.tw/p/412-1000-565.php?Lang=zh-tw',
        readOn: '2026-12-07',
      },
      {
        name: 'College of Management (AACSB-accredited Industrial Management, Information Management, Business Administration & PhD in Management)',
        specialization: 'business',
        sourceUrl: 'https://www1.chu.edu.tw/p/404-1000-22278.php?Lang=en',
        readOn: '2026-12-07',
      },
      {
        name: 'College of Architecture and Design (Architecture & Urban Planning, Civil Engineering, and Industrial Product Design)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.chu.edu.tw/p/412-1000-565.php?Lang=zh-tw',
        readOn: '2026-12-07',
      },
      {
        name: 'College of International Humanities, Social Sciences and Smart Commerce & College of Tourism',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.chu.edu.tw/p/412-1000-565.php?Lang=zh-tw',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Following Taiwan Ministry of Education approval of Chung Hua University’s merger with National Tsing Hua University (NTHU), CHU stopped enrolling new students starting in the second semester of the 2025 academic year (ROC year 114-2) while continuing teaching for enrolled cohorts; prospective domestic Taiwan applicants targeting Hsinchu should apply instead to NTHU or NYCU and verify post-merger announcements on chu.edu.tw and moe.gov.tw.',
        sourceUrl: 'https://www.chu.edu.tw/p/406-1000-47285,r1340.php?Lang=en',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Under CHU’s Taiwan MOE-approved merger with National Tsing Hua University, new international degree enrolment at CHU halted starting ROC 114-2 (Spring 2026) while CHU continues educating and supporting outbound exchange mobility for its currently enrolled international students; prospective foreign applicants seeking new Hsinchu degree admission should apply directly to NTHU or NYCU rather than paying deposits for closed CHU intakes.',
        sourceUrl: 'https://www.chu.edu.tw/p/406-1000-47285,r1340.php?Lang=en',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.chu.edu.tw/p/406-1000-47285,r1340.php?Lang=en',
        label: 'Secretariat Announcement (11 Nov 2026): Taiwan MOE-Approved NTHU Merger, Enrolment Halt from ROC 114-2 & Continuing Student Support — Chung Hua University',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://www1.chu.edu.tw/p/404-1000-22278.php?Lang=en',
        label: 'About Chung Hua University (Founded March 1990 in Hsinchu City; IEET & AACSB Accreditations) — Chung Hua University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.chu.edu.tw/p/412-1000-565.php?Lang=zh-tw',
        label: 'Academic Units & Six Constituent Colleges (707, Sec. 2, WuFu Rd., Hsinchu 30012) — Chung Hua University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www1.chu.edu.tw/p/404-1000-22325.php?Lang=en',
        label: 'International Student Portal & Historical Degree Programme Framework — Chung Hua University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://international.chu.edu.tw/p/412-1054-889.php?Lang=en',
        label: 'Office of International & Cross-Strait Affairs — Chung Hua University',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
      {
        url: 'https://www.chu.edu.tw/p/412-1000-82.php?Lang=zh-tw',
        label: 'University Profile, AI+ Center & Interdisciplinary Study Overview — Chung Hua University',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────────── RUSSIA & CIS (2 -> unlocks Kazan, Russia) ───────────────────
  {
    id: 'knrtu-kai',
    slug: 'knrtu-kai',
    nameEn: 'Kazan National Research Technical University named after A.N. Tupolev – KAI',
    type: 'public-university',
    category: 'public-research-university',
    region: 'russia',
    country: 'russia',
    city: 'Kazan',
    established: 1932,
    admissionExams: [
      'TORFL (Russian-language proficiency / International Preparatory Department entry for Russian-taught tracks)',
      'IELTS (accepted English-proficiency option for designated English-medium engineering & master’s tracks)',
      'TOEFL iBT (accepted English-proficiency option for designated English-medium tracks)',
    ],
    applicationPlatform:
      'Gosuslugi / KNRTU-KAI Admissions Portal (kai.ru) for Russian citizens; KNRTU-KAI International Admissions & Rossotrudnichestvo (education-in-russia.com) for foreign citizens',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://kai.ru/sveden/common',
    descriptionEn:
      'Kazan National Research Technical University named after A.N. Tupolev – KAI is a public research university in Kazan, Russia, established in 1932.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1932 as the Kazan Aviation Institute and headquartered at 10 Karl Marx Street in central Kazan, KNRTU-KAI teaches Bakalavriat, five-to-five-and-a-half-year engineering Spetsialitet, Magistratura, and Aspirantura degrees primarily in Russian (with an on-campus International Preparatory Department / Podfak and designated English-medium modules).',
      sourceUrl: 'https://kai.ru/sveden/common',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Institute of Aviation, Land Transportation and Energetics & Institute of Automation and Electronic Instrumentation',
        specialization: 'engineering',
        sourceUrl: 'https://kai.ru/sveden/struct',
        readOn: '2026-12-07',
      },
      {
        name: 'Institute of Computer Technologies and Information Protection & Institute of Radio-Electronics, Photonics and Digital Technologies',
        specialization: 'computing',
        sourceUrl: 'https://kai.ru/sveden/struct',
        readOn: '2026-12-07',
      },
      {
        name: 'Faculty of Physics and Mathematics / Institute of Physics, Mathematics and Advanced Technologies',
        specialization: 'natural-sciences',
        sourceUrl: 'https://kai.ru/sveden/struct',
        readOn: '2026-12-07',
      },
      {
        name: 'Institute of Engineering Economics and Entrepreneurship',
        specialization: 'business',
        sourceUrl: 'https://kai.ru/sveden/struct',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Russian Federation applicants apply via Gosuslugi’s online university service or kai.ru presenting Unified State Examination (EGE) scores in Mathematics, Physics/Informatics, and Russian Language (or internal university exams for eligible vocational graduates).',
        sourceUrl: 'https://kai.ru/sveden/education',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Foreign applicants apply either for Russian Government quota scholarships on education-in-russia.com or on a fee-paying contract via KNRTU-KAI’s International Affairs Directorate (passing internal subject entrance tests in Mathematics/Physics or enrolling first in the 1-year International Preparatory Department, followed by MVD student visa invitation and Glavexcenter recognition where required).',
        sourceUrl: 'https://kai.ru/sveden/inter',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://kai.ru/sveden/common',
        label: 'Official Statutory Disclosures: Full Name, Charter & Kazan Headquarters (10 Karl Marx St.) — KNRTU-KAI',
        readOn: '2026-12-07',
      },
      {
        url: 'https://kai.ru/sveden/struct',
        label: 'Academic Structure, Constituent Institutes & International Preparatory Department — KNRTU-KAI',
        readOn: '2026-12-07',
      },
      {
        url: 'https://kai.ru/sveden/education',
        label: 'Accredited Bakalavriat, Spetsialitet, Magistratura & Aspirantura Programmes — KNRTU-KAI',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://kai.ru/sveden/inter',
        label: 'International Cooperation & Foreign Student Education Framework — KNRTU-KAI',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'kazan-state-medical-university',
    slug: 'kazan-state-medical-university',
    nameEn: 'Kazan State Medical University',
    type: 'medical-school',
    category: 'specialist-school',
    control: 'public',
    region: 'russia',
    country: 'russia',
    city: 'Kazan',
    established: 1814,
    admissionExams: [
      'Unified State Examination — EGE (Chemistry, Biology & Russian Language for domestic Spetsialitet/Bakalavriat entry)',
      'KSMU Entrance Examinations in Chemistry, Biology & English or Russian (foreign applicants)',
      'TORFL (Russian-language proficiency for Russian-medium Spetsialitet & bedside clinical communication)',
    ],
    applicationPlatform:
      'Gosuslugi / KSMU Admissions Committee (kazangmu.ru) for domestic applicants; KSMU Foreign Applicants Portal & Rossotrudnichestvo (education-in-russia.com) for international medical applicants',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://kazangmu.ru/sveden/common',
    descriptionEn: 'Kazan State Medical University is a specialist school in Kazan, Russia, established in 1814.',
    courses: [],
    instructionNote: {
      text: 'Tracing its founding to 14 May 1814 under the Russian Ministry of Healthcare at 49 Butlerov Street in Kazan, Kazan State Medical University teaches six-year General Medicine (31.05.01 Lechebnoe delo) and five-year Dentistry/Pharmacy Spetsialitet tracks in both Russian and English medium (with compulsory clinical Russian training for hospital patient clerkships).',
      sourceUrl: 'https://kazangmu.ru/postupayushchim/postuplenie-v-kgmu/for-foreign-applicants',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'General Medicine (Lechebnoe delo), Paediatrics, Dentistry (Stomatologiya), Preventive Medicine, Pharmacy & Medical Biochemistry/Biophysics Faculties',
        specialization: 'medicine-health',
        sourceUrl: 'https://kazangmu.ru/sveden/struct',
        readOn: '2026-12-07',
      },
      {
        name: 'Social Work & Clinical Psychology Programmes',
        specialization: 'social-sciences',
        sourceUrl: 'https://kazangmu.ru/universitet/ob-universitete/ob-universitete',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Russian citizens apply through Gosuslugi or the KSMU Admissions Committee (49 Butlerov St., Office 222) using EGE scores in Chemistry, Biology, and Russian Language for Spetsialitet/Bakalavriat entry, or national accreditation results for Ordinatura clinical residency.',
        sourceUrl: 'https://kazangmu.ru/postupayushchim/priemnaya-komissiya',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Foreign applicants submit legalised/apostilled secondary science transcripts with notarised Russian translations and sit KSMU’s entrance tests in Chemistry and Biology (plus English or Russian language assessment; Indian citizens intending to practise in India must also hold a valid NEET-UG score and verify NMC FMGL 2021 duration, internship, and licensing compliance).',
        sourceUrl: 'https://kazangmu.ru/postupayushchim/postuplenie-v-kgmu/for-foreign-applicants',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://kazangmu.ru/sveden/common',
        label: 'Statutory Disclosures: Federal State Budgetary Institution Founded 14 May 1814 (49 Butlerov St., Kazan) — Kazan State Medical University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://kazangmu.ru/universitet/ob-universitete/ob-universitete',
        label: 'About Kazan State Medical University, Academic Structure & Clinics — Kazan State Medical University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://kazangmu.ru/sveden/struct',
        label: 'Clinical Departments & Teaching Hospital Structure — Kazan State Medical University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://kazangmu.ru/postupayushchim/priemnaya-komissiya',
        label: 'Admissions Committee (Bakalavriat, Spetsialitet, Magistratura, Ordinatura & Aspirantura) — Kazan State Medical University',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://kazangmu.ru/postupayushchim/postuplenie-v-kgmu/for-foreign-applicants',
        label: 'For Foreign Applicants: Entrance Examinations & Enrolment Rules — Kazan State Medical University',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────────── INDIA (2 -> unlocks Thiruvananthapuram, Kerala) ───────────────────
  {
    id: 'iist-thiruvananthapuram',
    slug: 'iist-thiruvananthapuram',
    nameEn: 'Indian Institute of Space Science and Technology',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'india',
    country: 'india',
    state: 'Kerala',
    city: 'Thiruvananthapuram',
    established: 2007,
    admissionExams: [
      'JEE Advanced (4-year B.Tech. & 5-year B.Tech. + MS/M.Tech. Dual Degree admission rank list)',
      'GATE (M.Tech. / Master of Science regular postgraduate engineering & science admissions)',
      'UGC NET (Ph.D. research fellowship eligibility in applicable sciences & humanities)',
      'CSIR NET (Ph.D. JRF research eligibility in Physics, Chemistry, Mathematics & Earth Sciences)',
      'JEST (Joint Entrance Screening Test score accepted for designated MS/Ph.D. physics & astronomy streams)',
    ],
    applicationPlatform:
      'IIST Online Admission Portal via iist.ac.in (separate IIST rank list/registration using JEE Advanced scores for UG, GATE for M.Tech./MS, and national fellowship exams + interview for Ph.D.)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.iist.ac.in/about-iist',
    descriptionEn:
      'Indian Institute of Space Science and Technology is an institute of technology in Thiruvananthapuram, Kerala, India, established in 2007.',
    courses: [],
    instructionNote: {
      text: 'Established in 2007 at Valiamala, Thiruvananthapuram (695547) as an autonomous Deemed to be University under the Department of Space, Government of India, IIST conducts all B.Tech., 5-year Engineering Physics Dual Degree, M.Tech./MS, and Ph.D. teaching and research in English.',
      sourceUrl: 'https://www.iist.ac.in/about-iist',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Department of Aerospace Engineering & Department of Avionics (B.Tech. Aerospace Engineering & B.Tech. Electronics and Communication Engineering – Avionics)',
        specialization: 'engineering',
        sourceUrl: 'https://www.iist.ac.in/admission/undergraduate-admission-overview',
        readOn: '2026-12-07',
      },
      {
        name: 'B.Tech. in Computer Science and Engineering (Data Science) & Multidisciplinary Space Computing',
        specialization: 'computing',
        sourceUrl: 'https://www.iist.ac.in/admission/undergraduate-admission-overview',
        readOn: '2026-12-07',
      },
      {
        name: 'Departments of Physics, Earth and Space Sciences, and Chemistry (5-Year B.Tech. Engineering Physics + MS/M.Tech. in Astronomy & Astrophysics, Earth System Science, Solid State Physics & Optical Engineering)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.iist.ac.in/admission/undergraduate-admission-overview',
        readOn: '2026-12-07',
      },
      {
        name: 'Department of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.iist.ac.in/about-iist',
        readOn: '2026-12-07',
      },
      {
        name: 'Department of Humanities and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.iist.ac.in/about-iist',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Indian citizens apply directly on IIST’s admission portal (iist.ac.in — separate from JoSAA) using valid current-year JEE (Advanced) scores and Class XII Physics/Chemistry/Mathematics aggregates for B.Tech. and 5-year Dual Degree seats, valid GATE scores for 4-semester M.Tech./MS programmes, and GATE/UGC-CSIR-NET/JEST qualifications plus interviews for Ph.D. seats.',
        sourceUrl: 'https://www.iist.ac.in/admission/undergraduate-admission-overview',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Because IIST operates under the Department of Space, Government of India, core JEE (Advanced)-based undergraduate admissions and ISRO-linked assistantships carry strict Indian citizenship stipulations in the annual brochure; foreign nationals seeking collaborative postgraduate/research visits must verify eligibility and MHA/DoS clearance directly with IIST beforehand.',
        sourceUrl: 'https://www.iist.ac.in/admission/postgraduate-admission-overview',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.iist.ac.in/about-iist',
        label: 'About IIST (Established 2007 at Valiamala, Thiruvananthapuram under Department of Space, Govt. of India) — IIST',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.iist.ac.in/admission/undergraduate-admission-overview',
        label: 'Undergraduate 4-Year B.Tech. & 5-Year Engineering Physics Dual Degree Admission Overview — IIST',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
      {
        url: 'https://www.iist.ac.in/admission/postgraduate-admission-overview',
        label: 'Postgraduate 4-Semester M.Tech. & Master of Science Admission Overview — IIST',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://www.iist.ac.in/admission/phd-admission-overview',
        label: 'Ph.D. Research Admission Overview across Space Science, Engineering & Sciences — IIST',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.iist.ac.in/institute/contact-us',
        label: 'Campus Address (Valiamala, Thiruvananthapuram, Kerala 695547) & Contact Directory — IIST',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'university-of-kerala',
    slug: 'university-of-kerala',
    nameEn: 'University of Kerala',
    type: 'public-university',
    category: 'public-research-university',
    region: 'india',
    country: 'india',
    state: 'Kerala',
    city: 'Thiruvananthapuram',
    established: 1937,
    admissionExams: [
      'KEAM (B.Tech. admissions across University College of Engineering Kariavattom & affiliated engineering colleges)',
      'CEE KMAT Kerala (MBA admissions across Institute of Management in Kerala & affiliated management departments)',
      'CAT (accepted national management test score alongside CMAT and CEE KMAT Kerala for MBA entry)',
      'CMAT (accepted national management test score for MBA entry)',
      'UGC NET (Ph.D. doctoral research eligibility across Arts, Social Sciences, Commerce, Law & Management)',
      'CSIR NET (Ph.D. doctoral research eligibility across Science & Applied Science faculties)',
    ],
    applicationPlatform:
      'University of Kerala FYUGP & CSS Online Admission Portals (admissions.keralauniversity.ac.in) for domestic UG/PG entry; Study in India / International Students Centre for foreign nationals',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.keralauniversity.ac.in/deans-faculty',
    descriptionEn: 'University of Kerala is a public research university in Thiruvananthapuram, Kerala, India, established in 1937.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1937 as the University of Travancore and operating from its Senate House Campus at Palayam and its 350+-acre Kariavattom Teaching & Research Campus in Thiruvananthapuram, the University of Kerala teaches 4-year Honours FYUGP undergraduate, Credit and Semester System (CSS) postgraduate, and Ph.D. programmes primarily in English (alongside modern Indian and classical language departments).',
      sourceUrl: 'https://admissions.keralauniversity.ac.in/fyugpHome.php',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Faculty of Science & Faculty of Applied Sciences and Technology (Kariavattom Teaching Departments including Optoelectronics, Computational Biology & Sciences)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.keralauniversity.ac.in/deans-faculty',
        readOn: '2026-12-07',
      },
      {
        name: 'Faculty of Engineering & Technology',
        specialization: 'engineering',
        sourceUrl: 'https://www.keralauniversity.ac.in/deans-faculty',
        readOn: '2026-12-07',
      },
      {
        name: 'Faculty of Commerce & Faculty of Management Studies (Institute of Management in Kerala)',
        specialization: 'business',
        sourceUrl: 'https://www.keralauniversity.ac.in/deans-faculty',
        readOn: '2026-12-07',
      },
      {
        name: 'Faculty of Arts, Faculty of Oriental Studies & Faculty of Fine Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.keralauniversity.ac.in/deans-faculty',
        readOn: '2026-12-07',
      },
      {
        name: 'Faculty of Social Sciences & Faculty of Education',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.keralauniversity.ac.in/deans-faculty',
        readOn: '2026-12-07',
      },
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://www.keralauniversity.ac.in/deans-faculty',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Indian applicants apply via admissions.keralauniversity.ac.in for Four-Year Undergraduate Programmes (FYUGP — centralised allotment for affiliated colleges and the FYUGP-CSS entrance test for Kariavattom campus departments) and PG CSS entrance examinations, while B.Tech. and MBA seats use CEE Kerala KEAM and CEE KMAT Kerala / CAT / CMAT scores.',
        sourceUrl: 'https://admissions.keralauniversity.ac.in/cssug2026/',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Foreign nationals and ICCR / Study in India applicants apply through the University of Kerala’s Centre for Global Academics (keralauniversity.ac.in/CGA — exempt from domestic state entrance tests where notified, subject to AIU equivalence, Indian Student Visa clearance, and FRRO registration in Thiruvananthapuram).',
        sourceUrl: 'https://www.keralauniversity.ac.in/CGA',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.keralauniversity.ac.in/deans-faculty',
        label: 'Academic Faculties, Deans & Kariavattom / Palayam Campuses (Thiruvananthapuram) — University of Kerala',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.keralauniversity.ac.in/academic-council',
        label: 'Academic Council & Statutory University Governance — University of Kerala',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.keralauniversity.ac.in/CGA',
        label: 'Centre for Global Academics & Facilities Provided to International Students — University of Kerala',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://admissions.keralauniversity.ac.in/fyugpHome.php',
        label: 'Four-Year Undergraduate Programme (FYUGP 2026–27) Online Admissions Portal — University of Kerala',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://admissions.keralauniversity.ac.in/cssug2026/',
        label: 'FYUGP-CSS & PG CSS 2026–27 Campus Entrance Examination Portal — University of Kerala',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
      {
        url: 'https://iqac.keralauniversity.ac.in/about-iqac',
        label: 'Internal Quality Assurance Cell (IQAC) & NAAC Institutional Reports — University of Kerala',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },
];
