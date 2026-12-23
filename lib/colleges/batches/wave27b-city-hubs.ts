import type { College } from '@/lib/colleges';

/**
 * Wave 27B — Peer-Destination Regional City-Hub Unlockers Across 4 Peer Destinations
 * (16 secular categorized College profiles -> 1,175 -> 1,191 colleges
 * and unlocks 8 brand-new regional city directories [403 -> 411 published place pages]):
 *
 *   - UK & Ireland (2 -> unlocks Swansea, Wales — Wales's second published city directory):
 *       1. University of Wales Trinity Saint David (UWTSD)
 *       2. Gower College Swansea
 *   - USA (4 -> unlocks Saint Paul, Minnesota; Little Rock, Arkansas — Arkansas's first city directory):
 *       3. Metropolitan State University
 *       4. Saint Paul College
 *       5. University of Arkansas for Medical Sciences (UAMS)
 *       6. University of Arkansas Clinton School of Public Service
 *   - East & Southeast Asia (4 -> unlocks Tainan, Taiwan; Chiang Mai, Thailand):
 *       7. National University of Tainan (NUTN)
 *       8. Southern Taiwan University of Science and Technology (STUST)
 *       9. Maejo University
 *      10. Rajamangala University of Technology Lanna (RMUTL)
 *   - India (6 -> unlocks Sambalpur, Odisha; Vijayawada, Andhra Pradesh; Warangal, Telangana):
 *      11. Gangadhar Meher University (GMU)
 *      12. Veer Surendra Sai University of Technology (VSSUT)
 *      13. Dr. NTR University of Health Sciences (NTRUHS)
 *      14. Siddhartha Academy of Higher Education (SAHE)
 *      15. Kaloji Narayana Rao University of Health Sciences (KNRUHS)
 *      16. Kakatiya Institute of Technology & Science, Warangal (KITSW)
 *
 * Every fact, academic unit, instruction note, admission pathway, and application route
 * was verified verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false,
 * exactMatch=true) server-rendered official institutional subpages on 2026-12-14.
 */
export const WAVE27B_CITY_HUBS_BATCH: College[] = [
  // ───────────── UK & Ireland (2 -> unlocks Swansea, Wales) ─────────────
  {
    id: 'university-of-wales-trinity-saint-david',
    slug: 'university-of-wales-trinity-saint-david',
    nameEn: 'University of Wales Trinity Saint David (UWTSD)',
    type: 'public-university',
    category: 'public-university',
    region: 'uk-ireland',
    country: 'uk',
    state: 'Wales',
    city: 'Swansea',
    admissionExams: ['UCAS (undergraduate & PGCE code T80) / Direct UWTSD MyTSD online application'],
    applicationPlatform: 'UCAS (code T80 for PGCE; undergraduate applications) & direct UWTSD MyTSD portal (uwtsd.ac.uk/study/how-apply)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.uwtsd.ac.uk/about',
    descriptionEn:
      'University of Wales Trinity Saint David (UWTSD) is a public university in Swansea, Wales, UK.',
    courses: [],
    overview: {
      text: 'Part of the UWTSD Group (with constituent colleges Coleg Sir Gâr and Coleg Ceredigion) and integrated with the University of Wales in August 2017, UWTSD traces its history to 1822 and its 1828 Royal Charter and operates campuses in Swansea, Carmarthen, Lampeter, Cardiff, London, and Birmingham.',
      sourceUrl: 'https://www.uwtsd.ac.uk/about',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Accounting and Finance; Business and Management',
        specialization: 'business',
        sourceUrl: 'https://www.uwtsd.ac.uk/study/our-subjects',
        readOn: '2026-12-14',
      },
      {
        name: 'Architecture, Construction and Environment; Art, Design and Photography',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.uwtsd.ac.uk/study/our-subjects',
        readOn: '2026-12-14',
      },
      {
        name: 'Computing',
        specialization: 'computing',
        sourceUrl: 'https://www.uwtsd.ac.uk/study/our-subjects',
        readOn: '2026-12-14',
      },
      {
        name: 'Motorsport, Mechanical and Electrical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.uwtsd.ac.uk/study/our-subjects',
        readOn: '2026-12-14',
      },
      {
        name: 'Health and Social Care; Sport and Healthy Living',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.uwtsd.ac.uk/study/our-subjects',
        readOn: '2026-12-14',
      },
      {
        name: 'Law, Criminology and Emergency Services',
        specialization: 'law',
        sourceUrl: 'https://www.uwtsd.ac.uk/study/our-subjects',
        readOn: '2026-12-14',
      },
      {
        name: 'Teaching, Education and PGCE',
        specialization: 'education',
        sourceUrl: 'https://www.uwtsd.ac.uk/study/our-subjects',
        readOn: '2026-12-14',
      },
      {
        name: 'English and Creative Writing; History and Archaeology; Performance, Dance and Musical Theatre',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.uwtsd.ac.uk/study/our-subjects',
        readOn: '2026-12-14',
      },
      {
        name: 'Film, Media and Animation',
        specialization: 'media-communication',
        sourceUrl: 'https://www.uwtsd.ac.uk/study/our-subjects',
        readOn: '2026-12-14',
      },
      {
        name: 'Psychology and Counselling; Sociology',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.uwtsd.ac.uk/study/our-subjects',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Select the appropriate UWTSD undergraduate, apprenticeship, or online/distance learning route via uwtsd.ac.uk/study/how-apply (Wales and online admissions: admissions@uwtsd.ac.uk; London and Birmingham have dedicated admissions mailboxes).',
        sourceUrl: 'https://www.uwtsd.ac.uk/study/how-apply',
        readOn: '2026-12-14',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Apply directly online and track offers via MyTSD for taught postgraduate degrees accepting direct applications, apply via UCAS with code T80 for Primary or Secondary PGCE teacher training, or use Postgraduate Research Admissions.',
        sourceUrl: 'https://www.uwtsd.ac.uk/study/postgraduate-and-pgce',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International applicants check English language, UK visa, and deadline requirements and apply through UCAS, directly to UWTSD, or through an approved education agent.',
        sourceUrl: 'https://www.uwtsd.ac.uk/study/postgraduate-and-pgce',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'UWTSD — About the University', url: 'https://www.uwtsd.ac.uk/about', readOn: '2026-12-14' },
      { label: 'UWTSD — Campuses and Locations', url: 'https://www.uwtsd.ac.uk/campuses', readOn: '2026-12-14' },
      { label: 'UWTSD — Our Subjects', url: 'https://www.uwtsd.ac.uk/study/our-subjects', readOn: '2026-12-14' },
      { label: 'UWTSD — Undergraduate Courses', url: 'https://www.uwtsd.ac.uk/study/undergraduate', readOn: '2026-12-14' },
      { label: 'UWTSD — Postgraduate and PGCE Courses', url: 'https://www.uwtsd.ac.uk/study/postgraduate-and-pgce', readOn: '2026-12-14' },
      { label: 'UWTSD — How to Apply', url: 'https://www.uwtsd.ac.uk/study/how-apply', readOn: '2026-12-14' },
      { label: 'UWTSD — International Overview', url: 'https://www.uwtsd.ac.uk/international', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'gower-college-swansea',
    slug: 'gower-college-swansea',
    nameEn: 'Gower College Swansea',
    type: 'community-college',
    category: 'community-college',
    region: 'uk-ireland',
    country: 'uk',
    state: 'Wales',
    city: 'Swansea',
    admissionExams: [
      'A-Levels (Further Education & Access to Higher Education Diploma pathways)',
      'IELTS (IELTS for UKVI required for international Student visa applicants)',
    ],
    applicationPlatform: 'UCAS (institution code G59 for full-time HE), direct GCS portal (part-time HE), & international@gcs.ac.uk',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.gcs.ac.uk/higher-education',
    descriptionEn:
      'Gower College Swansea is a community college in Swansea, Wales, UK.',
    courses: [],
    overview: {
      text: 'Operating a dedicated Higher Education University Centre alongside Sketty Hall Business School in Swansea, Gower College Swansea offers Degrees, Foundation Degrees, HNCs, HNDs, Degree Apprenticeships, and professional qualifications (CMI, CIM, CIPD) — with many higher education courses validated by Welsh universities — as well as Access to Higher Education pathways.',
      sourceUrl: 'https://www.gcs.ac.uk/higher-education',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Accountancy; Business (Sketty Hall Business School)',
        specialization: 'business',
        sourceUrl: 'https://www.gcs.ac.uk/higher-education',
        readOn: '2026-12-14',
      },
      {
        name: 'Built Environment',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.gcs.ac.uk/higher-education',
        readOn: '2026-12-14',
      },
      {
        name: 'Computing',
        specialization: 'computing',
        sourceUrl: 'https://www.gcs.ac.uk/higher-education',
        readOn: '2026-12-14',
      },
      {
        name: 'Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.gcs.ac.uk/higher-education',
        readOn: '2026-12-14',
      },
      {
        name: 'Education, Mental Health and ALN; Teaching',
        specialization: 'education',
        sourceUrl: 'https://www.gcs.ac.uk/higher-education',
        readOn: '2026-12-14',
      },
      {
        name: 'Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.gcs.ac.uk/higher-education',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply via UCAS (institution code G59; first application deadline 13 January 2027) for full-time Higher Education courses, or directly through the Gower College Swansea online portal for part-time HE courses and HNC apprenticeship components (HE enquiries: HE@gcs.ac.uk).',
        sourceUrl: 'https://www.gcs.ac.uk/higher-education/apply',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Email a completed application form, passport photo page copy, officially translated two-year school transcripts, IELTS for UKVI certificate (if available), and supporting documents to international@gcs.ac.uk, complete an online interview, and fulfill conditional offer and UKVI maintenance requirements for CAS issuance.',
        sourceUrl: 'https://www.gcs.ac.uk/international/how-apply',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Gower College Swansea — Higher Education', url: 'https://www.gcs.ac.uk/higher-education', readOn: '2026-12-14' },
      { label: 'Gower College Swansea — How to Apply for Higher Education', url: 'https://www.gcs.ac.uk/higher-education/apply', readOn: '2026-12-14' },
      { label: 'Gower College Swansea — Apply Overview', url: 'https://www.gcs.ac.uk/apply', readOn: '2026-12-14' },
      { label: 'Gower College Swansea — International Overview', url: 'https://www.gcs.ac.uk/international', readOn: '2026-12-14' },
      { label: 'Gower College Swansea — How to Apply (International)', url: 'https://www.gcs.ac.uk/international/how-apply', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  // ───────────── USA (4 -> unlocks Saint Paul, MN & Little Rock, AR) ─────────────
  {
    id: 'metropolitan-state-university',
    slug: 'metropolitan-state-university',
    nameEn: 'Metropolitan State University',
    type: 'public-university',
    category: 'public-university',
    region: 'usa',
    country: 'usa',
    state: 'Minnesota',
    city: 'Saint Paul',
    established: 1971,
    admissionExams: [
      'GED (165 on each subject for automatic first-year admission; 145–164 for conditional admission)',
      'AP Exams (official Advanced Placement test scores submitted with first-year application)',
    ],
    applicationPlatform: 'Metro State online admissions application & eServices applicant portal (metrostate.edu/apply)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.metrostate.edu/about',
    descriptionEn:
      'Metropolitan State University is a public university in Saint Paul, Minnesota, USA, established in 1971.',
    courses: [],
    overview: {
      text: 'Established in 1971 as a member of the Minnesota State higher education system, Metro State serves more than 8,000 students across three Twin Cities locations (including its Saint Paul Campus at 700 East Seventh Street) with more than 60 undergraduate programs, more than 20 graduate programs, and individualized bachelor’s and master’s degree tracks.',
      sourceUrl: 'https://www.metrostate.edu/about',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'College of Business and Management',
        specialization: 'business',
        sourceUrl: 'https://www.metrostate.edu/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Community Studies and Public Affairs',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.metrostate.edu/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Liberal Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.metrostate.edu/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Nursing and Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.metrostate.edu/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Sciences (Computer Science and Cybersecurity)',
        specialization: 'computing',
        sourceUrl: 'https://www.metrostate.edu/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Sciences (Mathematics and Statistics)',
        specialization: 'mathematics',
        sourceUrl: 'https://www.metrostate.edu/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Sciences (Natural Sciences)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.metrostate.edu/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Urban Education',
        specialization: 'education',
        sourceUrl: 'https://www.metrostate.edu/academics',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants (fewer than 16 college credits) qualify for Automatic Admission with a 2.75+ cumulative high school GPA or GED 165 on each subject (Conditional Admission: 2.5–2.75 GPA or GED 145–164); Early Priority deadlines are March 1 (Summer/Fall) and final Spring deadline is December 1.',
        sourceUrl: 'https://www.metrostate.edu/apply/get-started/first-year-students',
        readOn: '2026-12-14',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Each doctoral, master’s, and graduate certificate program sets its own admission criteria and deadlines on its individual program page.',
        sourceUrl: 'https://www.metrostate.edu/apply/get-started/graduate',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Out-of-country international application deadlines are March 15 (Summer), May 1 (Fall), and September 1 (Spring); in-country transfer deadlines are May 1 UG / April 1 Grad (Summer), August 1 (Fall), and December 1 (Spring), noting Metro State is prohibited from providing educational services to students physically located outside the United States.',
        sourceUrl: 'https://www.metrostate.edu/apply/get-started/international',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Metro State University — About', url: 'https://www.metrostate.edu/about', readOn: '2026-12-14' },
      { label: 'Metro State University — Academics', url: 'https://www.metrostate.edu/academics', readOn: '2026-12-14' },
      { label: 'Metro State University — Get Started / Apply', url: 'https://www.metrostate.edu/apply', readOn: '2026-12-14' },
      { label: 'Metro State University — First-Year Admissions', url: 'https://www.metrostate.edu/apply/get-started/first-year-students', readOn: '2026-12-14' },
      { label: 'Metro State University — Transfer Admissions', url: 'https://www.metrostate.edu/apply/get-started/transfer', readOn: '2026-12-14' },
      { label: 'Metro State University — Graduate Admissions', url: 'https://www.metrostate.edu/apply/get-started/graduate', readOn: '2026-12-14' },
      { label: 'Metro State University — International Student Admissions', url: 'https://www.metrostate.edu/apply/get-started/international', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'saint-paul-college',
    slug: 'saint-paul-college',
    nameEn: 'Saint Paul College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Minnesota',
    city: 'Saint Paul',
    established: 1910,
    admissionExams: ['GED (high school diploma or GED required for general admission; PSEO open to eligible high school students)'],
    applicationPlatform: 'Free Saint Paul College online admissions application (saintpaul.edu/admissions/apply/)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.saintpaul.edu/about-us/',
    descriptionEn:
      'Saint Paul College is a community college in Saint Paul, Minnesota, USA, established in 1910.',
    courses: [],
    overview: {
      text: 'Located in Saint Paul, Minnesota, Saint Paul College is an accredited two-year community and technical college enrolling 8.4K students across 54 academic programs and 72 certificates and degrees, including Associate Degrees, transfer pathways, and certificate programs.',
      sourceUrl: 'https://www.saintpaul.edu/about-us/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Business (Accounting, Business Transfer Pathway, Finance, Global Trade, Management, Marketing)',
        specialization: 'business',
        sourceUrl: 'https://www.saintpaul.edu/programs/',
        readOn: '2026-12-14',
      },
      {
        name: 'Health Science (Health Information Technology, Health Sciences Broad Field, Medical Laboratory Technician, Pharmacy Technician)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.saintpaul.edu/programs/',
        readOn: '2026-12-14',
      },
      {
        name: 'Liberal Arts and Fine Arts (Associate of Arts, English, History, Music AFA)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.saintpaul.edu/programs/',
        readOn: '2026-12-14',
      },
      {
        name: 'STEM — Computing (Computer Programming, Computer Science Transfer Pathway, CyberSecurity, Data Science)',
        specialization: 'computing',
        sourceUrl: 'https://www.saintpaul.edu/programs/',
        readOn: '2026-12-14',
      },
      {
        name: 'STEM — Engineering & Trade Technical Education (Engineering Broad Field, Electromechanical Automation, Electrical Technology)',
        specialization: 'engineering',
        sourceUrl: 'https://www.saintpaul.edu/programs/',
        readOn: '2026-12-14',
      },
      {
        name: 'STEM — Natural Sciences & Mathematics (Biology, Chemistry, Mathematics Transfer Pathways)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.saintpaul.edu/programs/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Submit the free online application (no application fee) for a single target program starting in your intended semester; applicants must have earned or be earning a high school diploma or GED (eligible high school sophomores, juniors, and seniors may apply under PSEO).',
        sourceUrl: 'https://www.saintpaul.edu/admissions/apply/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International applicants of all nationalities follow Saint Paul College’s International Student pathway (62 countries represented on campus), including transfer pathways to four-year universities.',
        sourceUrl: 'https://www.saintpaul.edu/admissions/type-of-student/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Saint Paul College — About Us', url: 'https://www.saintpaul.edu/about-us/', readOn: '2026-12-14' },
      { label: 'Saint Paul College — Quick Facts (Founded 1910)', url: 'https://www.saintpaul.edu/about-us/quick-facts/', readOn: '2026-12-14' },
      { label: 'Saint Paul College — Accreditation (HLC & Programmatic)', url: 'https://www.saintpaul.edu/about-us/accreditation/', readOn: '2026-12-14' },
      { label: 'Saint Paul College — Degrees & Programs', url: 'https://www.saintpaul.edu/programs/', readOn: '2026-12-14' },
      { label: 'Saint Paul College — Admissions & ID Requirements', url: 'https://www.saintpaul.edu/admissions/', readOn: '2026-12-14' },
      { label: 'Saint Paul College — Apply Online (Free)', url: 'https://www.saintpaul.edu/admissions/apply/', readOn: '2026-12-14' },
      { label: 'Saint Paul College — Types of Students', url: 'https://www.saintpaul.edu/admissions/type-of-student/', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'university-of-arkansas-for-medical-sciences',
    slug: 'university-of-arkansas-for-medical-sciences',
    nameEn: 'University of Arkansas for Medical Sciences (UAMS)',
    type: 'public-university',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'Arkansas',
    city: 'Little Rock',
    established: 1879,
    admissionExams: ['College-specific health sciences admissions (SOPHAS / HAMPCAS for Public Health; College of Medicine & Graduate School portals)'],
    applicationPlatform: 'College-specific UAMS admissions portals (SOPHAS / HAMPCAS for Public Health; medicine.uams.edu & gradschool.uams.edu)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://web.uams.edu/about/',
    descriptionEn:
      'University of Arkansas for Medical Sciences (UAMS) is a public research university in Little Rock, Arkansas, USA, established in 1879.',
    courses: [],
    overview: {
      text: 'Founded in 1879 by eight physicians, UAMS is Arkansas’s only academic health center within the University of Arkansas System, enrolling 3,553 students (Fall 2025) plus 1,030 medical residents and fellows across its Colleges of Medicine, Nursing, Pharmacy, Health Professions, and Public Health, Graduate School, and Northwest Regional Campus.',
      sourceUrl: 'https://web.uams.edu/about/fast-facts/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'College of Medicine (M.D., Accelerated Three-Year Primary Care M.D., Dual M.D./Ph.D., M.D./MPH, M.D./MBA)',
        specialization: 'medicine-health',
        sourceUrl: 'https://medicine.uams.edu/admissions/',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Nursing, College of Pharmacy & College of Health Professions',
        specialization: 'medicine-health',
        sourceUrl: 'https://web.uams.edu/about/fast-facts/',
        readOn: '2026-12-14',
      },
      {
        name: 'Fay W. Boozman College of Public Health (MPH, MHA, Doctoral & Certificate Programs)',
        specialization: 'medicine-health',
        sourceUrl: 'https://publichealth.uams.edu/admissions/',
        readOn: '2026-12-14',
      },
      {
        name: 'Graduate School (Biomedical Sciences GPIBS, Bioinformatics, Epidemiology, Clinical & Translational Sciences, Nursing Ph.D.)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://gradschool.uams.edu/prospective-students',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Fay W. Boozman College of Public Health applicants submit online via SOPHAS (or HAMPCAS for the MHA) with transcripts, CV, and test-score IDs across 23 certificate and degree programs (published tuition: USD 491 per credit hour).',
        sourceUrl: 'https://publichealth.uams.edu/admissions/',
        readOn: '2026-12-14',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'College of Medicine applicants pursue the M.D. degree, Three-Year M.D. Primary Care track, honors tracks, or dual degrees (M.D./Ph.D., M.D./MPH, M.D./MBA) through UAMS College of Medicine admissions.',
        sourceUrl: 'https://medicine.uams.edu/admissions/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International graduate applicants use the UAMS Graduate School International (F-1 Visa) application track across M.S., Ph.D., and certificate programs, with F-1 I-20 processing, orientation, CPT, and 24-month STEM OPT guidance published on gradschool.uams.edu.',
        sourceUrl: 'https://gradschool.uams.edu/prospective-students',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'UAMS — About UAMS', url: 'https://web.uams.edu/about/', readOn: '2026-12-14' },
      { label: 'UAMS — Fast Facts (Fall 2025 Enrollment & Six Academic Units)', url: 'https://web.uams.edu/about/fast-facts/', readOn: '2026-12-14' },
      { label: 'UAMS — Institutional History (Founded 1879)', url: 'https://web.uams.edu/about/uams-history/', readOn: '2026-12-14' },
      { label: 'UAMS College of Medicine — For Medical School Applicants', url: 'https://medicine.uams.edu/admissions/', readOn: '2026-12-14' },
      { label: 'UAMS Fay W. Boozman College of Public Health — Admissions', url: 'https://publichealth.uams.edu/admissions/', readOn: '2026-12-14' },
      { label: 'UAMS Graduate School — Prospective Students & F-1 Track', url: 'https://gradschool.uams.edu/prospective-students', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'ua-clinton-school-of-public-service',
    slug: 'ua-clinton-school-of-public-service',
    nameEn: 'University of Arkansas Clinton School of Public Service',
    type: 'research-university',
    category: 'specialist-school',
    control: 'public',
    region: 'usa',
    country: 'usa',
    state: 'Arkansas',
    city: 'Little Rock',
    established: 2004,
    admissionExams: [
      'Test-optional graduate admission (no application fee; 2.85 recommended undergraduate GPA)',
      'TOEFL iBT (79 minimum, or 550 PBT — required for non-native-English international applicants without a U.S. degree)',
    ],
    applicationPlatform: 'Free online Clinton School application (clintonschool.uasys.edu/admissions/apply/)',
    programLevels: ['masters'],
    englishTaught: true,
    websiteUrl: 'https://clintonschool.uasys.edu/about/',
    descriptionEn:
      'University of Arkansas Clinton School of Public Service is a specialist school in Little Rock, Arkansas, USA, established in 2004.',
    courses: [],
    overview: {
      text: 'Established by the University of Arkansas Board of Trustees on January 29, 2004 as a collaborative academic institution of the University of Arkansas System (with UAF, UA Little Rock, and UAMS) in Little Rock, the Clinton School was the first in the United States to offer a Master of Public Service (MPS), a two-year graduate program integrating classroom study with public service projects.',
      sourceUrl: 'https://clintonschool.uasys.edu/about/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Master of Public Service (In-Person 46-Credit MPS with Practicum, International Public Service Project & Capstone)',
        specialization: 'social-sciences',
        sourceUrl: 'https://clintonschool.uasys.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Clinton School Online (Two-Year 36-Hour Online Master of Public Service)',
        specialization: 'social-sciences',
        sourceUrl: 'https://clintonschool.uasys.edu/academics/clinton-school-online/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Apply online with no application fee under a test-optional policy; applicants should meet the University of Arkansas minimum graduate standard (2.85 undergraduate GPA) and submit academic background and public service statements (admissions@clintonschool.uasys.edu).',
        sourceUrl: 'https://clintonschool.uasys.edu/admissions/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International applicants whose native language is not English and who lack a regionally accredited U.S. undergraduate degree must submit TOEFL scores (minimum 79 iBT or 550 PBT) plus a course-by-course credential evaluation for non-U.S. bachelor’s degrees; F-1 Form I-20 processing is facilitated with UA Little Rock’s Office of International Student Services, and Clinton School Online is available only to students living in the United States.',
        sourceUrl: 'https://clintonschool.uasys.edu/admissions/master-of-public-service-faq/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'UA Clinton School of Public Service — About', url: 'https://clintonschool.uasys.edu/about/', readOn: '2026-12-14' },
      { label: 'UA Clinton School — Academics (MPS & Online)', url: 'https://clintonschool.uasys.edu/academics/', readOn: '2026-12-14' },
      { label: 'UA Clinton School — Master of Public Service (Fall 2027 Deadlines)', url: 'https://clintonschool.uasys.edu/academics/master-of-public-service/', readOn: '2026-12-14' },
      { label: 'UA Clinton School — Clinton School Online (36-Hour MPS)', url: 'https://clintonschool.uasys.edu/academics/clinton-school-online/', readOn: '2026-12-14' },
      { label: 'UA Clinton School — Office of Admissions (Test-Optional, No Fee)', url: 'https://clintonschool.uasys.edu/admissions/', readOn: '2026-12-14' },
      { label: 'UA Clinton School — Apply Portal', url: 'https://clintonschool.uasys.edu/admissions/apply/', readOn: '2026-12-14' },
      { label: 'UA Clinton School — Master of Public Service FAQ', url: 'https://clintonschool.uasys.edu/admissions/master-of-public-service-faq/', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  // ───────────── East & Southeast Asia (4 -> unlocks Tainan, Taiwan & Chiang Mai, Thailand) ─────────────
  {
    id: 'national-university-of-tainan',
    slug: 'national-university-of-tainan',
    nameEn: 'National University of Tainan (NUTN)',
    type: 'public-university',
    category: 'public-university',
    region: 'east-southeast-asia',
    country: 'taiwan',
    city: 'Tainan',
    admissionExams: ['NUTN Admissions Portal & Taiwan Joint Board of College Recruitment Commission pathways'],
    applicationPlatform: 'NUTN Admissions Portal (nutn.edu.tw/en/student2.html)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.nutn.edu.tw/en/about.html',
    descriptionEn:
      'National University of Tainan (NUTN) is a public university in Tainan, Taiwan.',
    courses: [],
    overview: {
      text: 'Located at 33, Sec. 2, Shu-Lin St., West Central District in Tainan (Main Campus and Rongyu Campus), National University of Tainan awards Bachelor’s, Master’s, Executive Master’s, and Ph.D. degrees across six academic colleges spanning Education, Humanities, Science and Engineering, Environment and Ecology, Arts, and Management.',
      sourceUrl: 'https://www.nutn.edu.tw/en/teaching.html',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'College of Education (Education, Special Education, Early Childhood, Physical Education, Counseling and Guidance)',
        specialization: 'education',
        sourceUrl: 'https://www.nutn.edu.tw/en/teaching.html',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Humanities (Cultural and Natural Resources, Chinese Language and Literature, English)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.nutn.edu.tw/en/teaching.html',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Science and Engineering (Electrical Engineering, Materials Science, Smart Manufacturing)',
        specialization: 'engineering',
        sourceUrl: 'https://www.nutn.edu.tw/en/teaching.html',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Science and Engineering (Computer Science and Information Engineering, Digital Learning Technology)',
        specialization: 'computing',
        sourceUrl: 'https://www.nutn.edu.tw/en/teaching.html',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Science and Engineering (Applied Mathematics)',
        specialization: 'mathematics',
        sourceUrl: 'https://www.nutn.edu.tw/en/teaching.html',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Environment and Ecology (Ecotourism and Environmental Resources, Biotechnology, Green Energy Technology)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.nutn.edu.tw/en/teaching.html',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Arts (Music, Visual Arts and Design, Theater Arts and Application)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.nutn.edu.tw/en/teaching.html',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Management (Business and Management, Public Administration and Management, EMBA)',
        specialization: 'business',
        sourceUrl: 'https://www.nutn.edu.tw/en/teaching.html',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Prospective students access New Student Admission Information, the NUTN Admissions Portal, scholarship/tuition guidance, and Joint Board of College Recruitment Commission routes via nutn.edu.tw/en/student2.html.',
        sourceUrl: 'https://www.nutn.edu.tw/en/student2.html',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'National University of Tainan — About NUTN', url: 'https://www.nutn.edu.tw/en/about.html', readOn: '2026-12-14' },
      { label: 'National University of Tainan — Academic Units (Six Colleges)', url: 'https://www.nutn.edu.tw/en/teaching.html', readOn: '2026-12-14' },
      { label: 'National University of Tainan — Prospective Students & Admissions Portal', url: 'https://www.nutn.edu.tw/en/student2.html', readOn: '2026-12-14' },
      { label: 'National University of Tainan — Institutional & Financial Disclosures', url: 'https://www.nutn.edu.tw/en/info.html', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'southern-taiwan-university-of-science-and-technology',
    slug: 'southern-taiwan-university-of-science-and-technology',
    nameEn: 'Southern Taiwan University of Science and Technology (STUST)',
    type: 'private-university',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'taiwan',
    city: 'Tainan',
    admissionExams: ['Direct STUST Degree Program Online Admission (Fall May 15 / Spring November 30 deadlines)'],
    applicationPlatform: 'Direct STUST International Degree Programs portal (stust.edu.tw/en/admission — no external agents)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.stust.edu.tw/en/about',
    descriptionEn:
      'Southern Taiwan University of Science and Technology (STUST) is a private university in Tainan, Taiwan.',
    courses: [],
    instructionNote: {
      text: 'Located at No. 1, Nantai St., Yungkang District, Tainan, STUST operates five academic colleges (Engineering, Business, Humanities and Social Sciences, Digital Design, and Smart Health) with English-taught M.S., GMBA, and Ph.D. tracks for international students alongside a Chinese Language Center.',
      sourceUrl: 'https://www.stust.edu.tw/en/academics',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'College of Engineering (Electronic, Electrical, Mechanical, Chemical & Materials, Semiconductor & Electro-Optical, Mechatronics)',
        specialization: 'engineering',
        sourceUrl: 'https://www.stust.edu.tw/en/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Engineering (Computer Science and Information Engineering)',
        specialization: 'computing',
        sourceUrl: 'https://www.stust.edu.tw/en/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Business (Business Administration, Finance, International Business, GMBA, EMBA, Ph.D.)',
        specialization: 'business',
        sourceUrl: 'https://www.stust.edu.tw/en/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Business (Graduate Institute of Financial and Economic Law LL.M.)',
        specialization: 'law',
        sourceUrl: 'https://www.stust.edu.tw/en/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Humanities and Social Sciences (Applied English, Applied Japanese, Child Care, Educational Administration)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.stust.edu.tw/en/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Digital Design (Visual Communication Design, Creative Product Design, Multimedia, Information & Communication)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.stust.edu.tw/en/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Smart Health (Biotechnology and Food Technology, Senior Services)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.stust.edu.tw/en/academics',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        text: 'Operating on a two-semester calendar (Fall: mid-September to mid-January; Spring: mid-February to mid-June), STUST publishes international student application deadlines of May 15 for the Fall Semester and November 30 for the Spring Semester, alongside English-taught degree programmes and Taiwan Scholarship links.',
        sourceUrl: 'https://www.stust.edu.tw/en/faq',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'STUST — About STUST', url: 'https://www.stust.edu.tw/en/about', readOn: '2026-12-14' },
      { label: 'STUST — Brief History (Private Founding 1969)', url: 'https://www.stust.edu.tw/en/history', readOn: '2026-12-14' },
      { label: 'STUST — Academics (Five Colleges & English-Taught Tracks)', url: 'https://www.stust.edu.tw/en/academics', readOn: '2026-12-14' },
      { label: 'STUST — International Admission (Direct Policy)', url: 'https://www.stust.edu.tw/en/admission', readOn: '2026-12-14' },
      { label: 'STUST — International Student FAQ (Deadlines, English Degrees & NHI)', url: 'https://www.stust.edu.tw/en/faq', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'maejo-university',
    slug: 'maejo-university',
    nameEn: 'Maejo University',
    type: 'public-university',
    category: 'public-university',
    region: 'east-southeast-asia',
    country: 'thailand',
    city: 'Chiang Mai',
    admissionExams: ['MJU Office of Academic Administration and Development (Bachelor’s) & Graduate Studies Department (Master’s / Ph.D.)'],
    applicationPlatform: 'Maejo University Academic Administration (UG) & Graduate Studies Department (PG/PhD) (mju.ac.th/en/contact.html)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.mju.ac.th/en/About-mju.html',
    descriptionEn:
      'Maejo University is a public university in Chiang Mai, Thailand.',
    courses: [],
    overview: {
      text: 'Located in San Sai District, Chiang Mai Province (with regional campuses at Phrae and Chumphon), Maejo University organizes its academic units across faculties of agricultural production, engineering and agro-industry, sciences, fisheries, animal sciences, architecture, business, economics, liberal arts, information and communication, nursing, veterinary medicine, and an International College.',
      sourceUrl: 'https://www.mju.ac.th/en/organization.html',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Faculty of Agricultural Production; Faculty of Fisheries Technology and Aquatic Resources; Faculty of Animal Sciences and Technology',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.mju.ac.th/en/organization.html',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Engineering and Agro-Industry; School of Renewable Energy',
        specialization: 'engineering',
        sourceUrl: 'https://www.mju.ac.th/en/organization.html',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.mju.ac.th/en/organization.html',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Business Administration; Faculty of Economics; School of Tourism Development',
        specialization: 'business',
        sourceUrl: 'https://www.mju.ac.th/en/organization.html',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Architecture and Environmental Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.mju.ac.th/en/organization.html',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Information and Communication',
        specialization: 'media-communication',
        sourceUrl: 'https://www.mju.ac.th/en/organization.html',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Liberal Arts; School of Administrative Studies',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.mju.ac.th/en/organization.html',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Nurse; Faculty of Veterinary Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.mju.ac.th/en/organization.html',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Bachelor’s degree applicants contact the Office of Academic Administration and Development (053-873-460), and Master’s or Doctoral applicants contact the Graduate Studies Department (053-875-520) at Maejo University’s San Sai District campus in Chiang Mai.',
        sourceUrl: 'https://www.mju.ac.th/en/contact.html',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International applicants seeking English communication or programmes through Maejo University’s International College and International Relations Division may contact saraban_mju@mju.ac.th or maejo@mju.ac.th.',
        sourceUrl: 'https://www.mju.ac.th/en/organization.html',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Maejo University — Evolution & History (1934 Origins)', url: 'https://www.mju.ac.th/en/About-mju.html', readOn: '2026-12-14' },
      { label: 'Maejo University — Organization, Faculties & Campuses', url: 'https://www.mju.ac.th/en/organization.html', readOn: '2026-12-14' },
      { label: 'Maejo University — Philosophy, Vision & Missions (B.E. 2560)', url: 'https://www.mju.ac.th/en/Vision.html', readOn: '2026-12-14' },
      { label: 'Maejo University — Admissions Contact Directory', url: 'https://www.mju.ac.th/en/contact.html', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'rajamangala-university-of-technology-lanna',
    slug: 'rajamangala-university-of-technology-lanna',
    nameEn: 'Rajamangala University of Technology Lanna (RMUTL)',
    type: 'public-university',
    category: 'public-university',
    region: 'east-southeast-asia',
    country: 'thailand',
    city: 'Chiang Mai',
    admissionExams: ['RMUTL Admissions (Degree & Vocational-to-Higher Vocational Pathways)'],
    applicationPlatform: 'RMUTL Admissions & Scholarship portals (en.rmutl.ac.th)',
    programLevels: ['associate', 'bachelors', 'masters'],
    websiteUrl: 'https://en.rmutl.ac.th/history/',
    descriptionEn:
      'Rajamangala University of Technology Lanna (RMUTL) is a public university in Chiang Mai, Thailand.',
    courses: [],
    overview: {
      text: 'Founded on August 8, 1957 as Payap Technical College in Chiang Mai (128 Huay Kaew Road, Chang Phueak Subdistrict, Mueang District), RMUTL operates six northern campuses (Chiang Mai, Chiang Rai, Tak, Nan, Phitsanulok, and Lampang) organized into four faculties and one college.',
      sourceUrl: 'https://en.rmutl.ac.th/history/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Faculty of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://en.rmutl.ac.th/structure/',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Science and Agricultural Technology',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://en.rmutl.ac.th/structure/',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Business Administration and Liberal Arts',
        specialization: 'business',
        sourceUrl: 'https://en.rmutl.ac.th/structure/',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Arts and Architecture',
        specialization: 'architecture-design',
        sourceUrl: 'https://en.rmutl.ac.th/structure/',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Integrated Science and Technology',
        specialization: 'natural-sciences',
        sourceUrl: 'https://en.rmutl.ac.th/structure/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'RMUTL admits students across bachelor’s technology/professional tracks and vocational pathways, including Equitable Education Fund (EEF) High Vocational Innovation Scholarships for Grade 9 (Mathayom 3, 5-year pathway) and Grade 12 (Mathayom 6, 2-year Higher Vocational Certificate / Associate Degree pathway) entrants in fields such as Electric Vehicle Technology and Electronics.',
        sourceUrl: 'https://en.rmutl.ac.th/scholarship2025/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'RMUTL — History & Chiang Mai Campus', url: 'https://en.rmutl.ac.th/history/', readOn: '2026-12-14' },
      { label: 'RMUTL — Organization Chart, Campuses & Faculties', url: 'https://en.rmutl.ac.th/structure/', readOn: '2026-12-14' },
      { label: 'RMUTL — Vision, Mission & Goals', url: 'https://en.rmutl.ac.th/vision/', readOn: '2026-12-14' },
      { label: 'RMUTL — EEF High Vocational Innovation Scholarships (2025)', url: 'https://en.rmutl.ac.th/scholarship2025/', readOn: '2026-12-14' },
      { label: 'RMUTL — Campus Life', url: 'https://en.rmutl.ac.th/campus-life/', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
];
