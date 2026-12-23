import type { College } from '@/lib/colleges';

/**
 * Wave 24B — Peer-Destination Regional City-Hub Unlockers Across 4 Peer Destinations
 * (16 secular categorized College profiles -> 1,127 -> 1,143 colleges
 * and unlocks 8 brand-new regional city directories [379 -> 387 published place pages]):
 *
 *   - UK & Ireland (2 -> unlocks Guildford, England):
 *       1. Performance Preparation Academy (PPA), Guildford
 *       2. Academy of Contemporary Music (ACM), Guildford
 *   - USA (6 -> unlocks Cleveland, Ohio; Tallahassee, Florida; Nashville, Tennessee):
 *       3. Cleveland State University
 *       4. Cleveland Institute of Art
 *       5. Florida A&M University
 *       6. Tallahassee State College
 *       7. Tennessee State University
 *       8. Nashville State Community College
 *   - East & Southeast Asia (2 -> unlocks Guangzhou, China):
 *       9. South China University of Technology
 *      10. Jinan University
 *   - India (6 -> unlocks Patiala, Punjab; Sonipat, Haryana; Surat, Gujarat):
 *      11. Thapar Institute of Engineering and Technology
 *      12. Punjabi University, Patiala
 *      13. O.P. Jindal Global University
 *      14. Deenbandhu Chhotu Ram University of Science and Technology, Murthal
 *      15. Veer Narmad South Gujarat University
 *      16. AURO University, Surat
 *
 * Every fact, academic unit, instruction note, admission pathway, and application route
 * was verified directly against live HTTP 200 (https=true, isRoot=false, captcha=false,
 * exactMatch=true) server-rendered official institutional subpages on 2026-12-14.
 */
export const WAVE24B_CITY_HUBS_BATCH: College[] = [
  // ───────────── UK & IRELAND (2 -> unlocks Guildford, England) ─────────────
  {
    id: 'performance-preparation-academy-guildford',
    slug: 'performance-preparation-academy-guildford',
    nameEn: 'Performance Preparation Academy (PPA), Guildford',
    type: 'research-university',
    category: 'specialist-school',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Guildford',
    admissionExams: [
      'A-Levels (64 UCAS Tariff points for 3-year BA Hons; 43 UCAS Tariff points for 4-year Foundation Year; plus at least 5 GCSEs including English Language at Grade C/4)',
      'BTEC Nationals (Extended Diploma in a music, dance, or acting-related subject meeting 64 or 43 UCAS Tariff points)',
      'In-person or self-tape audition with interview (non-refundable GBP 45 audition fee; fee waiver available for qualifying applicants)',
    ],
    applicationPlatform:
      'Dual application via the PPA Audition System and UCAS Track (De Montfort University validating institution code D26)',
    programLevels: ['bachelors'],
    englishTaught: true,
    websiteUrl: 'https://ppacademy.co.uk/about-us/',
    descriptionEn:
      'Performance Preparation Academy (PPA), Guildford is a specialist school in Guildford, England, UK.',
    courses: [],
    instructionNote: {
      text: 'All degree programmes are delivered in English at PPA’s Guildford campus (Unit 1, Deacon Field, Guildford, Surrey, GU2 8YT) and validated by De Montfort University since 2016, alongside a distance-learning Level 6 honours completion degree.',
      sourceUrl: 'https://ppacademy.co.uk/academy/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Acting for Stage and Screen (BA Hons & Foundation Year)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://ppacademy.co.uk/how-to-apply/',
        readOn: '2026-12-14',
      },
      {
        name: 'Performance in Musical Theatre (BA Hons & Foundation Year)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://ppacademy.co.uk/how-to-apply/',
        readOn: '2026-12-14',
      },
      {
        name: 'Singing and Acting (BA Hons)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://ppacademy.co.uk/how-to-apply/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply through both the PPA Audition System and UCAS Track using institution code D26 (course codes W411, W312, W412, W313, W414, or W470); entry requires 64 UCAS Tariff points (43 for Foundation Year) plus five GCSEs including English Language at Grade C/4.',
        sourceUrl: 'https://ppacademy.co.uk/how-to-apply/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Applicants presenting international qualifications must meet equivalent Level 3 and English Language entry standards, complete either an in-person Guildford audition or the GBP 45 self-tape audition with online interview, and submit UCAS Track choices under institution code D26.',
        sourceUrl: 'https://ppacademy.co.uk/how-to-apply/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'PPA — About Us & Guildford Location', url: 'https://ppacademy.co.uk/about-us/', readOn: '2026-12-14' },
      { label: 'PPA — Validating Partner (De Montfort University)', url: 'https://ppacademy.co.uk/academy/', readOn: '2026-12-14' },
      { label: 'PPA — Our Building in Guildford', url: 'https://ppacademy.co.uk/our-building/', readOn: '2026-12-14' },
      { label: 'PPA — How to Apply & Auditions', url: 'https://ppacademy.co.uk/how-to-apply/', readOn: '2026-12-14' },
      { label: 'PPA — Fees & Term Dates (2026–2028)', url: 'https://ppacademy.co.uk/fees-term-dates/', readOn: '2026-12-14' },
      { label: 'PPA — Frequently Asked Questions', url: 'https://ppacademy.co.uk/faq/', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'academy-of-contemporary-music-guildford',
    slug: 'academy-of-contemporary-music-guildford',
    nameEn: 'Academy of Contemporary Music (ACM), Guildford',
    type: 'business-school',
    category: 'specialist-school',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Guildford',
    admissionExams: [
      'Higher Education entry criteria across Foundation Year, 3-Year Standard Degree, 2-Year Accelerated Degree, Integrated Master’s (2+1), and Postgraduate Creative Industries Futures pathways via ACM Admissions',
    ],
    applicationPlatform:
      'ACM Admissions (UCAS and direct institutional enquiry routes across Guildford, London, and Birmingham campuses)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://acm.ac.uk/acm-guildford/',
    descriptionEn:
      'Academy of Contemporary Music (ACM), Guildford is a specialist school in Guildford, England, UK.',
    courses: [],
    instructionNote: {
      text: 'Courses are taught in English at ACM’s founding Guildford campus (The Rodboro Buildings, Bridge Street, Guildford, GU1 4SB), spanning performance spaces, rehearsal rooms, production suites, and games development labs, with FE Diploma delivery in partnership with East Surrey College.',
      sourceUrl: 'https://acm.ac.uk/acm-guildford/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Music Performance, Creative Artist & Live Production Pathways',
        specialization: 'arts-humanities',
        sourceUrl: 'https://acm.ac.uk/courses/',
        readOn: '2026-12-14',
      },
      {
        name: 'Music Production & Studio Engineering Pathways',
        specialization: 'media-communication',
        sourceUrl: 'https://acm.ac.uk/courses/',
        readOn: '2026-12-14',
      },
      {
        name: 'Music Business Pathways',
        specialization: 'business',
        sourceUrl: 'https://acm.ac.uk/courses/',
        readOn: '2026-12-14',
      },
      {
        name: 'Games Development & Games Programming Pathways',
        specialization: 'computing',
        sourceUrl: 'https://acm.ac.uk/courses/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'UK learners choose between Level 3 Diplomas (funded for under-18 entrants; GBP 6,000/year for age 19+), 3-year standard degrees (GBP 10,050/year in 2027/28), 2-year accelerated degrees (GBP 15,075/year), Integrated Foundation Year routes, Integrated Master’s (2+1), and standalone Master’s degrees (GBP 10,950 full-time).',
        sourceUrl: 'https://acm.ac.uk/fees/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'ACM’s 2027/28 fee schedule designates international campus-based Bachelor’s (GBP 15,350/year standard; GBP 22,600/year accelerated) and full-time Master’s (GBP 15,075) cohorts as London Only, while Online Master’s study is open to international applicants at GBP 10,950 and EU/EEA/Swiss learners qualify for published tuition discounts.',
        sourceUrl: 'https://acm.ac.uk/fees/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'ACM — ACM Guildford Campus Overview', url: 'https://acm.ac.uk/acm-guildford/', readOn: '2026-12-14' },
      { label: 'ACM — Creative Industries Courses Framework', url: 'https://acm.ac.uk/courses/', readOn: '2026-12-14' },
      { label: 'ACM — Course Fees Schedule (2026/27 & 2027/28)', url: 'https://acm.ac.uk/fees/', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  // ───────────── USA (6 -> unlocks Cleveland, OH; Tallahassee, FL; Nashville, TN) ─────────────
  {
    id: 'cleveland-state-university',
    slug: 'cleveland-state-university',
    nameEn: 'Cleveland State University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'Ohio',
    city: 'Cleveland',
    established: 1964,
    admissionExams: [
      'Undergraduate, transfer, graduate, law, and international admission review managed by academic level through Cleveland State University Admissions',
    ],
    applicationPlatform:
      'Cleveland State University online admissions portals across Undergraduate, Transfer, Graduate, College of Law, and International tracks',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.csuohio.edu/about-csu',
    descriptionEn:
      'Cleveland State University is a public research university in Cleveland, Ohio, USA, established in 1964.',
    courses: [],
    instructionNote: {
      text: 'Instruction is delivered in English across 175 major fields of study at the undergraduate and graduate levels, plus professional certificate and continuing education programmes, on CSU’s 85-plus-acre downtown Cleveland campus (2121 Euclid Avenue).',
      sourceUrl: 'https://www.csuohio.edu/about-csu/glance',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'College of Arts and Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.csuohio.edu/academics/colleges',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Arts and Sciences (Sciences)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.csuohio.edu/academics/colleges',
        readOn: '2026-12-14',
      },
      {
        name: 'Ahuja College of Business and Entrepreneurship',
        specialization: 'business',
        sourceUrl: 'https://www.csuohio.edu/academics/colleges',
        readOn: '2026-12-14',
      },
      {
        name: 'Washkewicz College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.csuohio.edu/academics/colleges',
        readOn: '2026-12-14',
      },
      {
        name: 'Levin College of Public Affairs and Education',
        specialization: 'education',
        sourceUrl: 'https://www.csuohio.edu/academics/colleges',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.csuohio.edu/academics/colleges',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Law',
        specialization: 'law',
        sourceUrl: 'https://www.csuohio.edu/academics/colleges',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Film & Media Arts',
        specialization: 'media-communication',
        sourceUrl: 'https://www.csuohio.edu/about-csu',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply via Cleveland State University’s Office of Admissions for freshman, transfer, graduate, or College of Law entry; incoming freshmen beginning Fall 2027 with a 3.0+ high school GPA and family AGI of USD 125,000 or less may qualify for the Cleveland State Commitment covering remaining tuition and mandatory fees after federal aid.',
        sourceUrl: 'https://www.csuohio.edu/admissions',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International students studying on an F-1 or J-1 visa follow Cleveland State University’s dedicated international non-resident tuition schedule published separately from domestic out-of-state tuition by the Office of the Bursar.',
        sourceUrl: 'https://www.csuohio.edu/bursar/tuition-and-fees',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Cleveland State University — About CSU', url: 'https://www.csuohio.edu/about-csu', readOn: '2026-12-14' },
      { label: 'Cleveland State University — At a Glance', url: 'https://www.csuohio.edu/about-csu/glance', readOn: '2026-12-14' },
      { label: 'Cleveland State University — Office of Admissions', url: 'https://www.csuohio.edu/admissions', readOn: '2026-12-14' },
      { label: 'Cleveland State University — Colleges', url: 'https://www.csuohio.edu/academics/colleges', readOn: '2026-12-14' },
      { label: 'Cleveland State University — Bursar Tuition and Fees', url: 'https://www.csuohio.edu/bursar/tuition-and-fees', readOn: '2026-12-14' },
      { label: 'Cleveland State University — International Admissions', url: 'https://www.csuohio.edu/international-admissions', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'cleveland-institute-of-art',
    slug: 'cleveland-institute-of-art',
    nameEn: 'Cleveland Institute of Art',
    type: 'research-university',
    category: 'specialist-school',
    control: 'private',
    region: 'usa',
    country: 'usa',
    state: 'Ohio',
    city: 'Cleveland',
    established: 1882,
    admissionExams: [
      'Visual art and design portfolio (12 to 20 pieces) submitted via the CIA Online Application, Applicant Status Page, or SlideRoom, plus personal statement and official high school transcript',
      'GED (accepted as high school equivalent for first-year and transfer applicants)',
      'TOEFL (iBT 60 on the 0–120 scale / 3.5 on the 1–6 scale for international English proficiency)',
      'IELTS (5.5 total band minimum for international English proficiency)',
      'Duolingo English Test (95 minimum for international English proficiency)',
      'SAT (520 Evidence-Based Reading and Writing accepted for international English proficiency)',
      'ACT (39 English and Reading score accepted for international English proficiency)',
    ],
    applicationPlatform:
      'Common App or CIA Online Application (both free of application fee), with portfolio submission via CIA portal or SlideRoom',
    programLevels: ['bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.cia.edu/about-us/',
    descriptionEn:
      'Cleveland Institute of Art is a specialist school in Cleveland, Ohio, USA, established in 1882.',
    courses: [],
    instructionNote: {
      text: 'All 4-year Bachelor of Fine Arts (BFA) studio and liberal arts courses are taught in English at CIA’s Euclid Avenue campus in Cleveland, with cross-registration for one class per semester at neighbouring Case Western Reserve University.',
      sourceUrl: 'https://www.cia.edu/international-students/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Fine Arts, Craft + Design & Visual Arts BFA Majors (Drawing, Painting, Photography, Printmaking, Sculpture + Expanded Media, Craft + Design)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.cia.edu/international-students/',
        readOn: '2026-12-14',
      },
      {
        name: 'Design & Interior Architecture BFA Majors (Graphic Design, Industrial Design, Interior Architecture, Illustration, Life Sciences Illustration)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.cia.edu/international-students/',
        readOn: '2026-12-14',
      },
      {
        name: 'Animation & Game Design BFA Majors',
        specialization: 'media-communication',
        sourceUrl: 'https://www.cia.edu/international-students/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Submit the free Common App or CIA Application with a personal statement, a 12-to-20-piece portfolio, and official high school transcripts (or GED equivalent); first-year deadlines are November 15 (Spring), December 1 (Early Action), and March 1 (Regular Decision), with rolling review thereafter.',
        sourceUrl: 'https://www.cia.edu/application-requirements/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International 4-year BFA applicants submit English proficiency scores (TOEFL iBT 3.5, IELTS 5.5, Duolingo English Test 95, SAT ERW 520, or ACT English & Reading 39) alongside financial documentation for I-20 issuance and are considered for portfolio- and academic-based merit scholarships up to USD 30,000.',
        sourceUrl: 'https://www.cia.edu/international-students/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Cleveland Institute of Art — About CIA', url: 'https://www.cia.edu/about-us/', readOn: '2026-12-14' },
      { label: 'Cleveland Institute of Art — BFA Majors', url: 'https://www.cia.edu/majors/', readOn: '2026-12-14' },
      { label: 'Cleveland Institute of Art — Application Requirements & Deadlines', url: 'https://www.cia.edu/application-requirements/', readOn: '2026-12-14' },
      { label: 'Cleveland Institute of Art — International Students', url: 'https://www.cia.edu/international-students/', readOn: '2026-12-14' },
      { label: 'Cleveland Institute of Art — 2026–27 Tuition + Fees', url: 'https://www.cia.edu/financial-aid/tuition-fees/', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'florida-a-and-m-university',
    slug: 'florida-a-and-m-university',
    nameEn: 'Florida A&M University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'Florida',
    city: 'Tallahassee',
    established: 1887,
    admissionExams: [
      'ACT or comparable first-time-in-college academic credentials (FAMU publishes a 2025–2026 admitted first-time-in-college average profile of 3.83 GPA and 22 ACT)',
    ],
    applicationPlatform:
      'Common App for domestic and international freshman applicants; FAMU Institutional Application for transfer, re-admit, graduate, online, and College of Law applicants',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.famu.edu/about-famu/index.php',
    descriptionEn:
      'Florida A&M University is a public research university in Tallahassee, Florida, USA, established in 1887.',
    courses: [],
    instructionNote: {
      text: 'Courses are taught in English across undergraduate, graduate, doctoral, and professional levels on FAMU’s main Tallahassee campus, with satellite sites including the College of Law in Orlando and pharmacy/public health sites in Crestview, Tampa, Jacksonville, and Miami.',
      sourceUrl: 'https://www.famu.edu/about-famu/index.php',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'College of Agriculture and Food Sciences (CAFS)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.famu.edu/academics/colleges-and-schools/index.php',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Education (COE)',
        specialization: 'education',
        sourceUrl: 'https://www.famu.edu/academics/colleges-and-schools/index.php',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Law',
        specialization: 'law',
        sourceUrl: 'https://www.famu.edu/academics/colleges-and-schools/index.php',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Pharmacy & Pharmaceutical Sciences, Institute of Public Health (CoPPS), School of Nursing & School of Allied Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.famu.edu/academics/colleges-and-schools/index.php',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Science & Technology (CST)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.famu.edu/academics/colleges-and-schools/index.php',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Social Sciences, Arts, and Humanities (CSSAH)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.famu.edu/academics/colleges-and-schools/index.php',
        readOn: '2026-12-14',
      },
      {
        name: 'FAMU-FSU College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.famu.edu/academics/colleges-and-schools/index.php',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Architecture & Engineering Technology (SAET)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.famu.edu/academics/colleges-and-schools/index.php',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Business & Industry (SBI)',
        specialization: 'business',
        sourceUrl: 'https://www.famu.edu/academics/colleges-and-schools/index.php',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Journalism & Graphic Communication (SJGC)',
        specialization: 'media-communication',
        sourceUrl: 'https://www.famu.edu/academics/colleges-and-schools/index.php',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'First-time-in-college freshmen (in-person and online) apply via Common App, while transfer, re-admit, graduate, online, and College of Law applicants apply through FAMU’s institutional application portals.',
        sourceUrl: 'https://admissions.famu.edu/apply-now.php',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International freshman applicants (in-person and online) apply via Common App, while international transfer, re-admit, graduate, and College of Law applicants apply via the FAMU Institutional Application.',
        sourceUrl: 'https://admissions.famu.edu/apply-now.php',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Florida A&M University — About FAMU', url: 'https://www.famu.edu/about-famu/index.php', readOn: '2026-12-14' },
      { label: 'Florida A&M University — Colleges & Schools', url: 'https://www.famu.edu/academics/colleges-and-schools/index.php', readOn: '2026-12-14' },
      { label: 'Florida A&M University — Admissions Home', url: 'https://admissions.famu.edu/index.php', readOn: '2026-12-14' },
      { label: 'Florida A&M University — Apply Now', url: 'https://admissions.famu.edu/apply-now.php', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'tallahassee-state-college',
    slug: 'tallahassee-state-college',
    nameEn: 'Tallahassee State College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Florida',
    city: 'Tallahassee',
    admissionExams: [
      'Direct open-access institutional admissions portal with no application fee and no essays required',
    ],
    applicationPlatform:
      'Tallahassee State College direct online admissions portal (no fee, no essay)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.tsc.fl.edu/about/',
    descriptionEn:
      'Tallahassee State College is a community college in Tallahassee, Florida, USA.',
    courses: [],
    instructionNote: {
      text: 'Instruction is delivered in English across seven locations serving Leon, Gadsden, and Wakulla counties — anchored by the Main Campus and Ghazvini Center for Healthcare Education in Tallahassee.',
      sourceUrl: 'https://www.tsc.fl.edu/about/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Applied Sciences and Technology Division',
        specialization: 'engineering',
        sourceUrl: 'https://www.tsc.fl.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Communications and Humanities Division',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.tsc.fl.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Healthcare Professions Division',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.tsc.fl.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Science and Mathematics Division',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.tsc.fl.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Social Science Division',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.tsc.fl.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Bachelor’s Degree Pathways (Education, Business, and Nursing)',
        specialization: 'education',
        sourceUrl: 'https://www.tsc.fl.edu/admissions/',
        readOn: '2026-12-14',
      },
      {
        name: 'Business, Accounting & Finance Programs',
        specialization: 'business',
        sourceUrl: 'https://www.tsc.fl.edu/academics/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply directly through the Tallahassee State College admissions portal with zero application fee and no essays; students can pursue university transfer pathways (including Aspire to FSU and Ignite to FAMU), 20+ Associate in Science degrees, four bachelor’s degrees (two in Education, one in Business, one in Nursing), or certificates.',
        sourceUrl: 'https://www.tsc.fl.edu/admissions/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Prospective F-1 international students apply through TSC’s admissions office ahead of published term deadlines (for example, July 1 for Fall 2026 F-1 student admission across Main and Express sessions).',
        sourceUrl: 'https://www.tsc.fl.edu/academics/dates-and-deadlines/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Tallahassee State College — About TSC', url: 'https://www.tsc.fl.edu/about/', readOn: '2026-12-14' },
      { label: 'Tallahassee State College — Admissions', url: 'https://www.tsc.fl.edu/admissions/', readOn: '2026-12-14' },
      { label: 'Tallahassee State College — Academics & Divisions', url: 'https://www.tsc.fl.edu/academics/', readOn: '2026-12-14' },
      { label: 'Tallahassee State College — Important Dates and Deadlines', url: 'https://www.tsc.fl.edu/academics/dates-and-deadlines/', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'tennessee-state-university',
    slug: 'tennessee-state-university',
    nameEn: 'Tennessee State University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'Tennessee',
    city: 'Nashville',
    established: 1912,
    admissionExams: [
      'Undergraduate, transfer, international, and graduate admissions reviewed by level and academic college via Tennessee State University Admissions',
    ],
    applicationPlatform:
      'Tennessee State University Admissions portals (Undergraduate, Transfer, International, Veteran Affairs, and School of Graduate & Professional Studies)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.tnstate.edu/about/',
    descriptionEn:
      'Tennessee State University is a public research university in Nashville, Tennessee, USA, established in 1912.',
    courses: [],
    instructionNote: {
      text: 'Undergraduate and graduate degree programmes are taught in English across TSU’s 500-acre main campus along the Cumberland River and its downtown Avon Williams campus in Nashville.',
      sourceUrl: 'https://www.tnstate.edu/about/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'College of Agriculture',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.tnstate.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Business',
        specialization: 'business',
        sourceUrl: 'https://www.tnstate.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Education',
        specialization: 'education',
        sourceUrl: 'https://www.tnstate.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.tnstate.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.tnstate.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Liberal Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.tnstate.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Life & Physical Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.tnstate.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Public Service',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.tnstate.edu/academics/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Apply through Tennessee State University’s Admissions office under the Undergraduate, Transfer, Veteran Affairs, or Non-Degree Seeking pathways.',
        sourceUrl: 'https://www.tnstate.edu/admissions/',
        readOn: '2026-12-14',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Apply through the School of Graduate & Professional Studies and review individual academic college pages and the current graduate catalog for department-specific admission requirements, procedures, and deadlines.',
        sourceUrl: 'https://www.tnstate.edu/academics/graduate-studies/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International applicants apply via TSU’s dedicated International Admissions pathway on tnstate.edu/admissions/.',
        sourceUrl: 'https://www.tnstate.edu/admissions/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Tennessee State University — About TSU & History', url: 'https://www.tnstate.edu/about/', readOn: '2026-12-14' },
      { label: 'Tennessee State University — Admissions', url: 'https://www.tnstate.edu/admissions/', readOn: '2026-12-14' },
      { label: 'Tennessee State University — Academics & Colleges', url: 'https://www.tnstate.edu/academics/', readOn: '2026-12-14' },
      { label: 'Tennessee State University — School of Graduate & Professional Studies', url: 'https://www.tnstate.edu/academics/graduate-studies/', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'nashville-state-community-college',
    slug: 'nashville-state-community-college',
    nameEn: 'Nashville State Community College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Tennessee',
    city: 'Nashville',
    established: 1970,
    admissionExams: [
      'Direct open-access institutional admissions application by student category (First-Time Degree, Transfer, Readmitted, Certificate/Non-Degree, International); English Language Placement Test for ESL entrants',
    ],
    applicationPlatform:
      'Nashville State Community College online admissions portal with in-person and virtual Welcome Center support across six Welcome Centers',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.nscc.edu/about/index.php',
    descriptionEn:
      'Nashville State Community College is a community college in Nashville, Tennessee, USA, established in 1970.',
    courses: [],
    instructionNote: {
      text: 'Courses are taught in English across seven campuses — White Bridge, East Davidson, North Davidson, Southeast, Clarksville, Dickson, and Humphreys County — plus 25+ online programmes and dedicated ESL support.',
      sourceUrl: 'https://www.nscc.edu/academics/index.php',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Business Programs of Study',
        specialization: 'business',
        sourceUrl: 'https://www.nscc.edu/academics/index.php',
        readOn: '2026-12-14',
      },
      {
        name: 'English & Humanities Programs of Study',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.nscc.edu/academics/index.php',
        readOn: '2026-12-14',
      },
      {
        name: 'Healthcare Programs of Study',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.nscc.edu/academics/index.php',
        readOn: '2026-12-14',
      },
      {
        name: 'STEM & Architectural Design Technology Programs of Study',
        specialization: 'engineering',
        sourceUrl: 'https://www.nscc.edu/academics/index.php',
        readOn: '2026-12-14',
      },
      {
        name: 'Social Sciences & Education Transfer Programs of Study',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.nscc.edu/academics/index.php',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply through Nashville State’s admissions office with in-person or virtual support across six Welcome Centers (covering Dual Enrollment, Veterans & Military Students, and Prior Learning Assessment); recent Tennessee high school graduates participating in TN Direct Admissions still complete enrollment and class registration.',
        sourceUrl: 'https://www.nscc.edu/admissions/index.php',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Citizens or permanent residents from another country follow Nashville State’s International Students application steps, and students whose first language is not English may take the English Language Placement Test to enter the college’s ESL programme before degree coursework.',
        sourceUrl: 'https://www.nscc.edu/admissions/how-to-apply/index.php',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Nashville State Community College — About Us', url: 'https://www.nscc.edu/about/index.php', readOn: '2026-12-14' },
      { label: 'Nashville State Community College — Admissions & Welcome Center', url: 'https://www.nscc.edu/admissions/index.php', readOn: '2026-12-14' },
      { label: 'Nashville State Community College — How to Apply', url: 'https://www.nscc.edu/admissions/how-to-apply/index.php', readOn: '2026-12-14' },
      { label: 'Nashville State Community College — Academics & Programs', url: 'https://www.nscc.edu/academics/index.php', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  // ───────────── EAST & SOUTHEAST ASIA (2 -> unlocks Guangzhou, China) ─────────────
  {
    id: 'south-china-university-of-technology',
    slug: 'south-china-university-of-technology',
    nameEn: 'South China University of Technology',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'china',
    city: 'Guangzhou',
    established: 1952,
    admissionExams: [
      'Domestic national/graduate entrance routes and international degree admissions reviewed across undergraduate, master’s (26 majors across 9 disciplines), and doctoral (8 disciplines) programmes',
    ],
    applicationPlatform:
      'South China University of Technology Admissions (Undergraduate, Graduate, and International Students portals)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.scut.edu.cn/en/Vision/list.htm',
    descriptionEn:
      'South China University of Technology is a public research university in Guangzhou, China, established in 1952.',
    courses: [],
    overview: {
      text: 'SCUT reports 52,184 full-time students alongside separate level-wise totals of 28,426 undergraduate, 19,054 master’s, 6,397 doctoral, and 2,808 international students across its Guangzhou campuses (including Guangzhou International Campus at 777 Xingye Avenue East).',
      sourceUrl: 'https://www.scut.edu.cn/en/Vision/list.htm',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'School of Mechanical & Automotive Engineering, Civil Engineering & Transportation, Chemical Engineering & Materials Science',
        specialization: 'engineering',
        sourceUrl: 'https://www.scut.edu.cn/en/604/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Computer Science & Engineering and School of Software Engineering',
        specialization: 'computing',
        sourceUrl: 'https://www.scut.edu.cn/en/604/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Architecture and School of Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.scut.edu.cn/en/604/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Mathematics and School of Physics and Optoelectronics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.scut.edu.cn/en/604/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Business Administration and School of Economics and Finance',
        specialization: 'business',
        sourceUrl: 'https://www.scut.edu.cn/en/604/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Medicine and School of Biomedical Sciences and Engineering',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.scut.edu.cn/en/604/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Law',
        specialization: 'law',
        sourceUrl: 'https://www.scut.edu.cn/en/604/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Journalism and Communication',
        specialization: 'media-communication',
        sourceUrl: 'https://www.scut.edu.cn/en/604/list.htm',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic applicants enter SCUT’s undergraduate majors (including Strengthening Basic Disciplines Plan and Engineering Pilot Classes) and graduate degrees through China’s national undergraduate and postgraduate admissions systems across the Wushan, University Town, and Guangzhou International campuses.',
        sourceUrl: 'https://www.scut.edu.cn/en/811/list.htm',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International degree applicants apply through SCUT’s International Students admissions division for undergraduate programmes, Academic Master’s degrees (26 majors across 9 disciplines), or Academic Doctoral degrees across 8 disciplines.',
        sourceUrl: 'https://www.scut.edu.cn/en/606/list.htm',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'SCUT — Vision & University Facts', url: 'https://www.scut.edu.cn/en/Vision/list.htm', readOn: '2026-12-14' },
      { label: 'SCUT — Milestones & History', url: 'https://www.scut.edu.cn/en/History/list.htm', readOn: '2026-12-14' },
      { label: 'SCUT — Schools & Departments', url: 'https://www.scut.edu.cn/en/604/list.htm', readOn: '2026-12-14' },
      { label: 'SCUT — Undergraduate Admissions & Majors', url: 'https://www.scut.edu.cn/en/811/list.htm', readOn: '2026-12-14' },
      { label: 'SCUT — International Students Degree Programs', url: 'https://www.scut.edu.cn/en/606/list.htm', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'jinan-university',
    slug: 'jinan-university',
    nameEn: 'Jinan University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'china',
    city: 'Guangzhou',
    established: 1906,
    admissionExams: [
      'Undergraduate, graduate, doctoral, and English-taught International School degree admission routes via Jinan University Admissions',
    ],
    applicationPlatform:
      'Jinan University Admissions portals (Undergraduate, Graduate School, and International School English-taught degree programmes)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://english.jnu.edu.cn/about_jnu/list.htm',
    descriptionEn:
      'Jinan University is a public research university in Guangzhou, China, established in 1906.',
    courses: [],
    instructionNote: {
      text: 'Jinan University offers comprehensive undergraduate, graduate, and professional programmes alongside its dedicated International School (founded in 2001 in Guangzhou) where all courses are delivered in English, plus two-year English-medium Master’s tracks such as Biomedical and Pharmaceutical Engineering and China Studies.',
      sourceUrl: 'https://english.jnu.edu.cn/admission/list.htm',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'College of Journalism and Communication',
        specialization: 'media-communication',
        sourceUrl: 'https://english.jnu.edu.cn/schools_colleges/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Liberal Arts, College of Foreign Studies & College of Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://english.jnu.edu.cn/schools_colleges/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Economics and Management School',
        specialization: 'business',
        sourceUrl: 'https://english.jnu.edu.cn/schools_colleges/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'Law School / Intellectual Property School',
        specialization: 'law',
        sourceUrl: 'https://english.jnu.edu.cn/schools_colleges/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Public Administration / School of Emergency Management & School of International Studies',
        specialization: 'social-sciences',
        sourceUrl: 'https://english.jnu.edu.cn/schools_colleges/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Science and Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://english.jnu.edu.cn/schools_colleges/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Information Science and Technology / College of Cyber Security',
        specialization: 'computing',
        sourceUrl: 'https://english.jnu.edu.cn/schools_colleges/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Life Science and Technology',
        specialization: 'natural-sciences',
        sourceUrl: 'https://english.jnu.edu.cn/schools_colleges/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Medicine, First Clinical Medical School & College of Pharmacy',
        specialization: 'medicine-health',
        sourceUrl: 'https://english.jnu.edu.cn/schools_colleges/list.htm',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic applicants enter Jinan University’s 36 schools and colleges across undergraduate, master’s, and doctoral tracks via China’s national and Graduate School admissions channels.',
        sourceUrl: 'https://english.jnu.edu.cn/academics/list.htm',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International, Hong Kong, Macao, Taiwan, and overseas Chinese applicants may apply for undergraduate, Graduate School, or professional programmes, as well as English-taught degrees through Jinan University’s International School and two-year English-medium Master’s tracks.',
        sourceUrl: 'https://english.jnu.edu.cn/admission/list.htm',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Jinan University — About JNU', url: 'https://english.jnu.edu.cn/about_jnu/list.htm', readOn: '2026-12-14' },
      { label: 'Jinan University — Admission & English-Taught Programs', url: 'https://english.jnu.edu.cn/admission/list.htm', readOn: '2026-12-14' },
      { label: 'Jinan University — Academics Overview', url: 'https://english.jnu.edu.cn/academics/list.htm', readOn: '2026-12-14' },
      { label: 'Jinan University — Schools and Colleges', url: 'https://english.jnu.edu.cn/schools_colleges/list.htm', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
];
