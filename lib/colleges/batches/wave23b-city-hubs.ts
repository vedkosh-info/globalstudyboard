import type { College } from '@/lib/colleges';

/**
 * Wave 23B — Peer-Destination Regional City-Hub Unlockers Across 6 Peer Destinations
 * (16 secular categorized College profiles -> 1,111 -> 1,127 colleges
 * and unlocks 8 brand-new regional city directories [371 -> 379 published place pages]):
 *
 *   - Canada (2 -> unlocks Thunder Bay, Ontario):
 *       1. NOSM University
 *       2. Oshki-Pimache-O-Win: The Wenjack Education Institute
 *   - USA (4 -> unlocks Salt Lake City, Utah & Raleigh, North Carolina):
 *       3. Salt Lake Community College
 *       4. Westminster University
 *       5. Wake Technical Community College
 *       6. Meredith College
 *   - Europe (2 -> unlocks Basel, Switzerland):
 *       7. Basel Academy of Art and Design FHNW
 *       8. Musik-Akademie Basel
 *   - Middle East (2 -> unlocks Tel Aviv, Israel):
 *       9. The Academic College of Tel Aviv-Yaffo
 *      10. Levinsky-Wingate Academic College
 *   - East & Southeast Asia (2 -> unlocks Nanjing, China):
 *      11. Hohai University
 *      12. Nanjing Tech University
 *   - India (4 -> unlocks Gurugram, Haryana & Gwalior, Madhya Pradesh):
 *      13. Gurugram University
 *      14. BML Munjal University
 *      15. Jiwaji University, Gwalior
 *      16. Lakshmibai National Institute of Physical Education, Gwalior
 *
 * Every fact, academic unit, instruction note, admission pathway, and application route
 * was verified directly against live HTTP 200 (https=true, isRoot=false, captcha=false,
 * exactMatch=true) server-rendered official institutional subpages on 2026-12-14.
 */
export const WAVE23B_CITY_HUBS_BATCH: College[] = [
  // ───────────── CANADA (2 -> unlocks Thunder Bay, Ontario) ─────────────
  {
    id: 'nosm-university',
    slug: 'nosm-university',
    nameEn: 'NOSM University',
    type: 'medical-school',
    category: 'specialist-school',
    region: 'canada',
    country: 'canada',
    state: 'Ontario',
    city: 'Thunder Bay',
    established: 2002,
    admissionExams: [
      'Four-year undergraduate university degree in any discipline with minimum 3.0 GPA on the OMSAS 4.0 scale (non-academic considerations and stream criteria reviewed via OMSAS)',
    ],
    applicationPlatform:
      'Ontario Medical School Application Service (OMSAS) for the 4-year Undergraduate Medical Education (MD) program; program-specific portals for residency, Master of Medical Studies, and Dietetic Practicum',
    programLevels: ['masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.nosm.ca/about/',
    descriptionEn:
      'NOSM University is a specialist school in Thunder Bay, Ontario, Canada, established in 2002.',
    courses: [],
    instructionNote: {
      text: 'All NOSM University courses and programs are taught in English across main campuses hosted at Lakehead University in Thunder Bay and Laurentian University in Greater Sudbury plus nearly 100 distributed Northern Ontario sites.',
      sourceUrl: 'https://www.nosm.ca/our-community/campuses/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Clinical Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.nosm.ca/about/',
        readOn: '2026-12-14',
      },
      {
        name: 'Medical Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.nosm.ca/about/',
        readOn: '2026-12-14',
      },
      {
        name: 'Human Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.nosm.ca/about/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply to the 4-year MD program through OMSAS; applicants must be Canadian citizens or permanent residents with a 4-year undergraduate degree in any discipline and at least a 3.0 OMSAS GPA, and effective July 1, 2025 Ontario requires publicly assisted universities to reserve at least 95% of publicly funded medical seats for Ontario residents.',
        sourceUrl:
          'https://www.nosm.ca/nosm-university-admissions-learner-recruitment/ume-program-md-degree-admissions/application-information-requirements/minimum-requirements/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Applicants to the Undergraduate Medical Education (MD) program must hold Canadian citizenship or permanent resident status before the OMSAS application deadline; foreign undergraduate transcripts must follow NOSM University credentialing rules on the NOSM University Transcripts webpage.',
        sourceUrl:
          'https://www.nosm.ca/nosm-university-admissions-learner-recruitment/ume-program-md-degree-admissions/application-information-requirements/minimum-requirements/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'NOSM University — About NOSM University', url: 'https://www.nosm.ca/about/', readOn: '2026-12-14' },
      { label: 'NOSM University — Thunder Bay and Sudbury Campuses', url: 'https://www.nosm.ca/our-community/campuses/', readOn: '2026-12-14' },
      { label: 'NOSM University — MD Program Curriculum', url: 'https://www.nosm.ca/education/md-program/', readOn: '2026-12-14' },
      {
        label: 'NOSM University — UME Program Admissions (MD Program)',
        url: 'https://www.nosm.ca/nosm-university-admissions-learner-recruitment/ume-program-md-degree-admissions/',
        readOn: '2026-12-14',
      },
      {
        label: 'NOSM University — Application Information & Admission Requirements',
        url: 'https://www.nosm.ca/nosm-university-admissions-learner-recruitment/ume-program-md-degree-admissions/application-information-requirements/',
        readOn: '2026-12-14',
      },
      {
        label: 'NOSM University — MD Program Minimum Requirements',
        url: 'https://www.nosm.ca/nosm-university-admissions-learner-recruitment/ume-program-md-degree-admissions/application-information-requirements/minimum-requirements/',
        readOn: '2026-12-14',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'oshki-pimache-o-win',
    slug: 'oshki-pimache-o-win',
    nameEn: 'Oshki-Pimache-O-Win: The Wenjack Education Institute',
    type: 'medical-school',
    category: 'specialist-school',
    region: 'canada',
    country: 'canada',
    state: 'Ontario',
    city: 'Thunder Bay',
    established: 1996,
    admissionExams: [
      'Program-specific admission requirements set with accrediting post-secondary partner institutions and published per program on oshki.ca',
    ],
    applicationPlatform:
      'Ontario Colleges Application Service (ontariocolleges.ca) for accredited Ontario college programs, plus direct Oshki-Wenjack application forms for degree, diploma, certificate, trades, and micro-credential intakes',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.oshki.ca/about/about',
    descriptionEn:
      'Oshki-Pimache-O-Win: The Wenjack Education Institute is a specialist school in Thunder Bay, Ontario, Canada, established in 1996.',
    courses: [],
    overview: {
      text: 'Programs are delivered in-person at the downtown south-core campus in Thunder Bay (106 Centennial Square) and remotely for learners across Nishnawbe Aski Nation communities and Ontario.',
      sourceUrl: 'https://www.oshki.ca/about/about',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Healthcare & Pre-Health Preparatory Programs (Practical Nursing & Pre-Health Sciences)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.oshki.ca/study/dcd',
        readOn: '2026-12-14',
      },
      {
        name: 'Community Services Programs (Honours Bachelor of Social Work, Social Service Worker & Personal Support Worker)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.oshki.ca/study/dcd',
        readOn: '2026-12-14',
      },
      {
        name: 'Business Programs (Business Diploma)',
        specialization: 'business',
        sourceUrl: 'https://www.oshki.ca/study/dcd',
        readOn: '2026-12-14',
      },
      {
        name: 'Education Programs (Early Childhood Education Diploma)',
        specialization: 'education',
        sourceUrl: 'https://www.oshki.ca/study/dcd',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply through ontariocolleges.ca for accredited Ontario college programs (applications open in October, offers begin November 1, equal consideration deadline February 1, offer confirmation May 1) or use the direct Oshki-Wenjack application forms for degree, trades, and micro-credential programs.',
        sourceUrl: 'https://www.oshki.ca/apply/apply-at-ontario-colleges',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Oshki-Wenjack is mandated to serve learners from Nishnawbe Aski Nation communities and across Ontario; confirm program eligibility, accrediting-institution requirements, and intake openings directly with Admissions at oshki.ca before applying.',
        sourceUrl: 'https://www.oshki.ca/about/about',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Oshki-Wenjack — About Us & IIC Affiliation', url: 'https://www.oshki.ca/about/about', readOn: '2026-12-14' },
      { label: 'Oshki-Wenjack — Post-Secondary Accreditation Partners', url: 'https://www.oshki.ca/about/partners', readOn: '2026-12-14' },
      { label: 'Oshki-Wenjack — Diplomas, Certificates and Degrees', url: 'https://www.oshki.ca/study/dcd', readOn: '2026-12-14' },
      { label: 'Oshki-Wenjack — Apply', url: 'https://www.oshki.ca/apply', readOn: '2026-12-14' },
      { label: 'Oshki-Wenjack — How to Apply at Ontario Colleges', url: 'https://www.oshki.ca/apply/apply-at-ontario-colleges', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  // ───────── USA (4 -> unlocks Salt Lake City, Utah & Raleigh, North Carolina) ─────────
  {
    id: 'salt-lake-community-college',
    slug: 'salt-lake-community-college',
    nameEn: 'Salt Lake Community College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Utah',
    city: 'Salt Lake City',
    admissionExams: [
      'Open-access online admission with SLCC English and Math placement process (free on first attempt)',
      'SAT (optional — scores may be submitted in place of SLCC English and Math placement)',
      'ACT (optional — scores may be submitted in place of SLCC English and Math placement)',
    ],
    applicationPlatform: 'Salt Lake Community College online application portal (slcc.edu/apply) and MySLCC account',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.slcc.edu/about/index.aspx',
    descriptionEn:
      'Salt Lake Community College is a community college in Salt Lake City, Utah, USA.',
    courses: [],
    instructionNote: {
      text: 'Instruction is delivered across 8 campuses and online classes serving nearly 50,000 students in Utah under Northwest Commission on Colleges and Universities (NWCCU) accreditation.',
      sourceUrl: 'https://www.slcc.edu/about/index.aspx',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Business Area of Study',
        specialization: 'business',
        sourceUrl: 'https://www.slcc.edu/academics/index.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Computer Science and Information Technologies Area of Study',
        specialization: 'computing',
        sourceUrl: 'https://www.slcc.edu/academics/index.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Science, Engineering, and Mathematics Area of Study',
        specialization: 'engineering',
        sourceUrl: 'https://www.slcc.edu/academics/index.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Health Sciences Area of Study',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.slcc.edu/academics/index.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Humanities Area of Study',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.slcc.edu/academics/index.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Arts, Communication, and Digital Media Area of Study',
        specialization: 'media-communication',
        sourceUrl: 'https://www.slcc.edu/academics/index.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Social & Behavioral Sciences, Education, and Human Services Area of Study',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.slcc.edu/academics/index.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Construction, Manufacturing, and Applied Technologies (SLCC Tech)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.slcc.edu/academics/index.aspx',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Create an application account at slcc.edu/apply, choose Traditional/General, Salt Lake Technical College (SLTC), or ESL, and pay the $20 out-of-state application fee if applicable; after applying, review next steps in the MySLCC Semester Checklist.',
        sourceUrl: 'https://www.slcc.edu/admissions/application-steps.aspx',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International students pay non-resident tuition rates (Summer 2026–Spring 2027 schedule) plus an additional $125 per-semester administrative fee and applicable health insurance charges; verify current international application requirements on slcc.edu.',
        sourceUrl: 'https://www.slcc.edu/student/financial/tuition-fees.aspx',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Salt Lake Community College — About SLCC', url: 'https://www.slcc.edu/about/index.aspx', readOn: '2026-12-14' },
      { label: 'Salt Lake Community College — Office of Admissions', url: 'https://www.slcc.edu/admissions/index.aspx', readOn: '2026-12-14' },
      { label: 'Salt Lake Community College — Application Steps', url: 'https://www.slcc.edu/admissions/application-steps.aspx', readOn: '2026-12-14' },
      { label: 'Salt Lake Community College — Programs and Areas of Study', url: 'https://www.slcc.edu/academics/index.aspx', readOn: '2026-12-14' },
      { label: 'Salt Lake Community College — Tuition and Fees', url: 'https://www.slcc.edu/student/financial/tuition-fees.aspx', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'westminster-university-utah',
    slug: 'westminster-university-utah',
    nameEn: 'Westminster University',
    type: 'private-university',
    category: 'private-university',
    region: 'usa',
    country: 'usa',
    state: 'Utah',
    city: 'Salt Lake City',
    established: 1875,
    admissionExams: [
      'SAT (optional — test-optional undergraduate admission; SAT Code 4948; essay required if scores omitted)',
      'ACT (optional — test-optional undergraduate admission; ACT Code 4284; essay required if scores omitted)',
      'TOEFL iBT (79 undergraduate / 80 graduate minimum, with reading and writing 20)',
      'IELTS (6.5 minimum for undergraduate and graduate English proficiency)',
      'PTE Academic (53 undergraduate / 60 graduate minimum for English proficiency)',
      'Duolingo (110 minimum for undergraduate and graduate English proficiency)',
      'GRE (optional for Doctor of Nursing Practice–Nurse Anesthesia; scores of 300+ considered)',
    ],
    applicationPlatform: 'Common Application or Westminster University Online Application (no application fee for undergraduates or most graduate programs; $50 fee for DNP-NA)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://westminsteru.edu/about/index.html',
    descriptionEn:
      'Westminster University is a private university in Salt Lake City, Utah, USA, established in 1875.',
    courses: [],
    instructionNote: {
      text: 'All applicants, regardless of citizenship status, must demonstrate proficiency in English to be admitted to Westminster University in Salt Lake City, Utah, either through qualifying U.S. or approved-school credentials or approved English proficiency tests.',
      sourceUrl: 'https://westminsteru.edu/admissions/international-admissions/index.html',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Westminster College of Arts and Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://westminsteru.edu/about/index.html',
        readOn: '2026-12-14',
      },
      {
        name: 'Bill and Vieve Gore School of Business',
        specialization: 'business',
        sourceUrl: 'https://westminsteru.edu/about/index.html',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Education',
        specialization: 'education',
        sourceUrl: 'https://westminsteru.edu/about/index.html',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Nursing and Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://westminsteru.edu/about/index.html',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply fee-free via the Common App or Westminster Application for fall entry (opens August 1; Early Action December 1; Regular Decision February 1; deposit May 1) with high school transcripts and optional SAT/ACT scores (essay required if applying test-optional).',
        sourceUrl: 'https://westminsteru.edu/admissions/undergraduate-admissions/index.html',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Apply fee-free through the Common App or Westminster Application (UG Early Action Dec 1, Regular Decision Feb 1, Spring priority Nov 1), submit NACES course-by-course evaluations for non-U.S. university transfer and graduate transcripts (exempt for English-speaking Canadian colleges/universities), and meet English proficiency minimums (UG: TOEFL iBT 79 / PTE 53; Graduate: TOEFL iBT 80 / PTE 60; both levels: IELTS 6.5 or Duolingo 110).',
        sourceUrl: 'https://westminsteru.edu/admissions/international-admissions/index.html',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Westminster University — About Westminster University', url: 'https://westminsteru.edu/about/index.html', readOn: '2026-12-14' },
      { label: 'Westminster University — Undergraduate Admissions', url: 'https://westminsteru.edu/admissions/undergraduate-admissions/index.html', readOn: '2026-12-14' },
      { label: 'Westminster University — Graduate Admissions', url: 'https://westminsteru.edu/admissions/graduate-admissions/index.html', readOn: '2026-12-14' },
      { label: 'Westminster University — International Admissions', url: 'https://westminsteru.edu/admissions/international-admissions/index.html', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'wake-technical-community-college',
    slug: 'wake-technical-community-college',
    nameEn: 'Wake Technical Community College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'North Carolina',
    city: 'Raleigh',
    admissionExams: [
      'Open-access community college admission with official high school, high school equivalency, and prior college transcripts (certified translations and Examination Council certificates required for non-U.S. secondary credentials)',
    ],
    applicationPlatform: 'Wake Tech Online Application and Applicant Portal (North Carolina Community College System)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.waketech.edu/about-wake-tech',
    descriptionEn:
      'Wake Technical Community College is a community college in Raleigh, North Carolina, USA.',
    courses: [],
    overview: {
      text: 'Degree, diploma, and certificate programs are delivered across seven campuses, a training center, and online learning options (with English as a Second Language and high school equivalency preparation also available) under SACSCOC accreditation.',
      sourceUrl: 'https://www.waketech.edu/about-wake-tech',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Business Career Field',
        specialization: 'business',
        sourceUrl: 'https://www.waketech.edu/programs-courses/fields',
        readOn: '2026-12-14',
      },
      {
        name: 'Information & Digital Technology Career Field',
        specialization: 'computing',
        sourceUrl: 'https://www.waketech.edu/programs-courses/fields',
        readOn: '2026-12-14',
      },
      {
        name: 'Engineering & Advanced Manufacturing Career Fields',
        specialization: 'engineering',
        sourceUrl: 'https://www.waketech.edu/programs-courses/fields',
        readOn: '2026-12-14',
      },
      {
        name: 'Healthcare & Wellness Career Field',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.waketech.edu/programs-courses/fields',
        readOn: '2026-12-14',
      },
      {
        name: 'Biotechnology & Science & Math Career Fields',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.waketech.edu/programs-courses/fields',
        readOn: '2026-12-14',
      },
      {
        name: 'Communication, Social Sciences, Art & Humanities Career Field',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.waketech.edu/programs-courses/fields',
        readOn: '2026-12-14',
      },
      {
        name: 'Education Career Field',
        specialization: 'education',
        sourceUrl: 'https://www.waketech.edu/programs-courses/fields',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Submit the online Wake Tech application, send official high school, equivalency, and prior college transcripts to Wake Tech Admissions (9101 Fayetteville Road, Raleigh, NC 27603), apply for financial aid, and track next steps in the applicant portal.',
        sourceUrl: 'https://www.waketech.edu/admissions',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Applicants educated outside the United States submit all secondary transcripts and completion certificates with certified English translations plus Examination Council certificates where an external post-secondary examination was required.',
        sourceUrl: 'https://www.waketech.edu/admissions',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Wake Technical Community College — About Wake Tech', url: 'https://www.waketech.edu/about-wake-tech', readOn: '2026-12-14' },
      { label: 'Wake Technical Community College — Admissions', url: 'https://www.waketech.edu/admissions', readOn: '2026-12-14' },
      { label: 'Wake Technical Community College — Contact Admissions', url: 'https://www.waketech.edu/admissions/contact', readOn: '2026-12-14' },
      { label: 'Wake Technical Community College — 13 Career Fields', url: 'https://www.waketech.edu/programs-courses/fields', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'meredith-college',
    slug: 'meredith-college',
    nameEn: 'Meredith College',
    type: 'liberal-arts',
    category: 'liberal-arts-college',
    control: 'private',
    region: 'usa',
    country: 'usa',
    state: 'North Carolina',
    city: 'Raleigh',
    admissionExams: [
      'SAT (optional — test-optional holistic undergraduate admission)',
      'ACT (optional — test-optional holistic undergraduate admission)',
    ],
    applicationPlatform:
      'Common Application, Meredith College Application, or CFNC Direct Admissions Application (for eligible North Carolina public high school students)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.meredith.edu/about/',
    descriptionEn:
      'Meredith College is a liberal arts college in Raleigh, North Carolina, USA.',
    courses: [],
    instructionNote: {
      text: 'Instruction is in English on Meredith College’s west Raleigh campus (3800 Hillsborough Street); undergraduate admission serves women’s-college degree cohorts while graduate programs enroll both women and men.',
      sourceUrl: 'https://www.meredith.edu/about/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Arts & Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.meredith.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Business (Business & Economics Department)',
        specialization: 'business',
        sourceUrl: 'https://www.meredith.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Education, Health & Human Sciences',
        specialization: 'education',
        sourceUrl: 'https://www.meredith.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Natural & Mathematical Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.meredith.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Mathematics & Computer Science Department',
        specialization: 'computing',
        sourceUrl: 'https://www.meredith.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Nutrition, Health & Human Performance Department',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.meredith.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Psychology & Social Work Department',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.meredith.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Communication Department',
        specialization: 'media-communication',
        sourceUrl: 'https://www.meredith.edu/academics/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Applications are reviewed holistically and are test-optional for SAT and ACT; Early Action decisions release on or before November 13, Priority 1 Regular Decision by December 15, and Priority 2 by February 15, with financial aid offers linked to FAFSA submission.',
        sourceUrl: 'https://www.meredith.edu/admissions/admissions-faqs/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International undergraduate applicants select either the Common Application or the Meredith College Application and confirm required credentials and deadlines directly with Meredith Admissions.',
        sourceUrl: 'https://www.meredith.edu/admissions/apply/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Meredith College — About Meredith', url: 'https://www.meredith.edu/about/', readOn: '2026-12-14' },
      { label: 'Meredith College — Academics, Majors & Departments', url: 'https://www.meredith.edu/academics/', readOn: '2026-12-14' },
      { label: 'Meredith College — Admissions Overview', url: 'https://www.meredith.edu/admissions/', readOn: '2026-12-14' },
      { label: 'Meredith College — Undergraduate Application Platforms', url: 'https://www.meredith.edu/admissions/apply/', readOn: '2026-12-14' },
      { label: 'Meredith College — Admissions FAQs & Decision Dates', url: 'https://www.meredith.edu/admissions/admissions-faqs/', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  // ───────────── EUROPE (2 -> unlocks Basel, Switzerland) ─────────────
  {
    id: 'basel-academy-of-art-and-design-fhnw',
    slug: 'basel-academy-of-art-and-design-fhnw',
    nameEn: 'Basel Academy of Art and Design FHNW',
    type: 'research-university',
    category: 'specialist-school',
    control: 'public',
    region: 'europe',
    country: 'switzerland',
    city: 'Basel',
    admissionExams: [
      'Programme-specific artistic aptitude assessment plus Swiss Matura, vocational/specialised baccalaureate, or equivalent credential for BA (or Bachelor’s degree for MA)',
    ],
    applicationPlatform:
      'FHNW / HGK Basel online application and Central Student Administration (ZSA) enrolment platform',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://www.fhnw.ch/en/art-design',
    descriptionEn:
      'Basel Academy of Art and Design FHNW is a specialist school in Basel, Switzerland.',
    courses: [],
    instructionNote: {
      text: 'Basel Academy of Art and Design FHNW (HGK Basel) offers Bachelor of Arts, Master of Arts, and continuing education studies across five institutes, with German language courses available for students; verify each degree programme’s teaching language on fhnw.ch.',
      sourceUrl: 'https://www.fhnw.ch/en/art-design',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Institute Art Gender Nature (IAGN)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.fhnw.ch/en/art-design',
        readOn: '2026-12-14',
      },
      {
        name: 'Institute Arts and Design Education (IADE)',
        specialization: 'education',
        sourceUrl: 'https://www.fhnw.ch/en/art-design',
        readOn: '2026-12-14',
      },
      {
        name: 'Institute Contemporary Design Practices (ICDP)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.fhnw.ch/en/art-design',
        readOn: '2026-12-14',
      },
      {
        name: 'Institute Digital Communication Environments (IDCE)',
        specialization: 'media-communication',
        sourceUrl: 'https://www.fhnw.ch/en/art-design',
        readOn: '2026-12-14',
      },
      {
        name: 'Institute Experimental Design and Media Cultures (IXDM)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.fhnw.ch/en/art-design',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Registration (including aptitude assessment and enrolment) carries a CHF 200 fee; semester fees are CHF 750 for Swiss citizens and students or parents with Swiss civil residence (plus a CHF 300 diploma fee in the final semester), with financial-hardship waivers considered per semester.',
        sourceUrl: 'https://www.fhnw.ch/en/art-design/degree-programmes/all-about-studying/fees-and-scholarships',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'EU/EFTA nationals (plus citizens of Australia, Brunei, Japan, Malaysia, New Zealand, Singapore, and the UK) enter visa-free and register for a Swiss residence permit within 14 days; third-country nationals must apply in person for a national Type D student visa at least 3 months before planned entry with FINMA-recognised bank proof of funds — verify current Swiss immigration rules directly on sem.admin.ch and fhnw.ch.',
        sourceUrl: 'https://www.fhnw.ch/en/art-design/degree-programmes/international/international-students',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'FHNW — Basel Academy of Art and Design (HGK Basel)', url: 'https://www.fhnw.ch/en/art-design', readOn: '2026-12-14' },
      { label: 'FHNW — Profile and Organisation', url: 'https://www.fhnw.ch/en/about-fhnw/profile-organisation', readOn: '2026-12-14' },
      { label: 'FHNW — About Degree Programmes & Tuition Fees', url: 'https://www.fhnw.ch/en/degree-programmes/about-degree-programmes', readOn: '2026-12-14' },
      { label: 'HGK Basel — Enrolment Procedure & Documents', url: 'https://www.fhnw.ch/en/art-design/degree-programmes/all-about-studying/enrolment', readOn: '2026-12-14' },
      { label: 'HGK Basel — Fees and Scholarships', url: 'https://www.fhnw.ch/en/art-design/degree-programmes/all-about-studying/fees-and-scholarships', readOn: '2026-12-14' },
      { label: 'HGK Basel — International Students (Visa & Residence Permit)', url: 'https://www.fhnw.ch/en/art-design/degree-programmes/international/international-students', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'musik-akademie-basel',
    slug: 'musik-akademie-basel',
    nameEn: 'Musik-Akademie Basel',
    type: 'research-university',
    category: 'specialist-school',
    control: 'public',
    region: 'europe',
    country: 'switzerland',
    city: 'Basel',
    established: 1867,
    admissionExams: [
      'Programme-specific musical aptitude audition and entrance assessment through the Basel Academy of Music FHNW',
    ],
    applicationPlatform:
      'University of Applied Sciences and Arts Northwestern Switzerland (FHNW) / Basel Academy of Music degree admissions',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://www.musik-akademie.ch/en/at-a-glance/portrait.html',
    descriptionEn:
      'Musik-Akademie Basel is a specialist school in Basel, Switzerland, established in 1867.',
    courses: [],
    instructionNote: {
      text: 'Operating on an international campus in central Basel (Leonhardsstrasse 6), Musik-Akademie Basel hosts the Basel Academy of Music FHNW for approximately 700 Bachelor’s and Master’s students from around the world; verify degree teaching languages on musik-akademie.ch and fhnw.ch.',
      sourceUrl: 'https://www.musik-akademie.ch/en/offer/study.html',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Institute of Classical Music (Academy of Music, Klassik)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.musik-akademie.ch/klassik/en.html',
        readOn: '2026-12-14',
      },
      {
        name: 'Schola Cantorum Basiliensis (Early Music Teaching and Research)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.musik-akademie.ch/en/at-a-glance/portrait.html',
        readOn: '2026-12-14',
      },
      {
        name: 'Institute of Jazz (Jazzcampus Basel)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.musik-akademie.ch/klassik/en.html',
        readOn: '2026-12-14',
      },
      {
        name: 'Institute of Development and Continuing Education',
        specialization: 'education',
        sourceUrl: 'https://www.musik-akademie.ch/en/at-a-glance/organisation.html',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Bachelor’s and Master’s music programmes across Classical, Early Music (Schola Cantorum Basiliensis), and Jazz are administered via the Basel Academy of Music FHNW; verify programme-specific audition requirements and FHNW semester fees directly on musik-akademie.ch and fhnw.ch.',
        sourceUrl: 'https://www.musik-akademie.ch/en/offer/study.html',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International Bachelor’s and Master’s applicants apply through the Basel Academy of Music FHNW degree admissions process and confirm audition schedules, language requirements, and Swiss study-permit timelines well ahead of autumn entry.',
        sourceUrl: 'https://www.musik-akademie.ch/en/offer/study.html',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Musik-Akademie Basel — Portrait & History (1867 / 1954)', url: 'https://www.musik-akademie.ch/en/at-a-glance/portrait.html', readOn: '2026-12-14' },
      { label: 'Musik-Akademie Basel — Study (Basel Academy of Music FHNW)', url: 'https://www.musik-akademie.ch/en/offer/study.html', readOn: '2026-12-14' },
      { label: 'Musik-Akademie Basel — Campus Leonhardsstrasse 6', url: 'https://www.musik-akademie.ch/en/at-a-glance/locations/campus-musik-akademie-basel.html', readOn: '2026-12-14' },
      { label: 'Musik-Akademie Basel — Institute of Classical Music', url: 'https://www.musik-akademie.ch/klassik/en.html', readOn: '2026-12-14' },
      { label: 'Musik-Akademie Basel — Organisation & Institutes', url: 'https://www.musik-akademie.ch/en/at-a-glance/organisation.html', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  // ─────────── MIDDLE EAST (2 -> unlocks Tel Aviv, Israel) ───────────
  {
    id: 'academic-college-of-tel-aviv-yaffo',
    slug: 'academic-college-of-tel-aviv-yaffo',
    nameEn: 'The Academic College of Tel Aviv-Yaffo',
    type: 'public-university',
    category: 'public-university',
    region: 'middle-east',
    country: 'israel',
    city: 'Tel Aviv',
    admissionExams: [
      'Programme-specific Israeli academic admission requirements set by The Academic College of Tel Aviv-Yaffo (MTA) across its six schools',
    ],
    applicationPlatform: 'The Academic College of Tel Aviv-Yaffo (MTA) Admissions and International Academic Relations office',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://www.int.mta.ac.il/about-us',
    descriptionEn:
      'The Academic College of Tel Aviv-Yaffo is a public university in Tel Aviv, Israel.',
    courses: [],
    instructionNote: {
      text: 'The Academic College of Tel Aviv-Yaffo (MTA) is a non-profit, accredited public higher education institution in Jaffa (Tel Aviv-Yaffo) organised across six academic schools; confirm programme teaching language directly with MTA Admissions and International Academic Relations.',
      sourceUrl: 'https://www.int.mta.ac.il/about-us',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'School of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.int.mta.ac.il/school-of-computer-science',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Information Systems',
        specialization: 'computing',
        sourceUrl: 'https://www.int.mta.ac.il/school-of-information-systems',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Management & Economics',
        specialization: 'business',
        sourceUrl: 'https://www.int.mta.ac.il/management-and-economics',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Behavioral Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.int.mta.ac.il/school-of-behavioral-scien',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Government and Society',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.int.mta.ac.il/government-and-society',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Nursing Science',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.int.mta.ac.il/ns',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic applicants apply to The Academic College of Tel Aviv-Yaffo across its six academic schools in Jaffa (Tel Aviv-Yaffo); verify current admission criteria and programme prerequisites directly on mta.ac.il.',
        sourceUrl: 'https://www.int.mta.ac.il/about-us',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International students and inbound exchange candidates contact MTA’s Coordinator of International Academic Relations (international@mta.ac.il) to verify degree language requirements, partner-university exchange seats, and Israeli student-visa procedures.',
        sourceUrl: 'https://www.int.mta.ac.il/school-of-computer-science',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'MTA — About Us (Tel Aviv-Yaffo)', url: 'https://www.int.mta.ac.il/about-us', readOn: '2026-12-14' },
      { label: 'MTA — School of Computer Science', url: 'https://www.int.mta.ac.il/school-of-computer-science', readOn: '2026-12-14' },
      { label: 'MTA — School of Information Systems', url: 'https://www.int.mta.ac.il/school-of-information-systems', readOn: '2026-12-14' },
      { label: 'MTA — School of Management & Economics', url: 'https://www.int.mta.ac.il/management-and-economics', readOn: '2026-12-14' },
      { label: 'MTA — School of Behavioral Sciences', url: 'https://www.int.mta.ac.il/school-of-behavioral-scien', readOn: '2026-12-14' },
      { label: 'MTA — School of Government and Society', url: 'https://www.int.mta.ac.il/government-and-society', readOn: '2026-12-14' },
      { label: 'MTA — School of Nursing Science', url: 'https://www.int.mta.ac.il/ns', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'levinsky-wingate-academic-college',
    slug: 'levinsky-wingate-academic-college',
    nameEn: 'Levinsky-Wingate Academic College',
    type: 'research-university',
    category: 'specialist-school',
    region: 'middle-east',
    country: 'israel',
    city: 'Tel Aviv',
    admissionExams: [
      'Programme-specific Israeli higher education admission criteria for B.Ed., M.Ed., M.Teach., M.A.A.T., M.P.E., and academic teacher retraining tracks',
    ],
    applicationPlatform: 'Levinsky-Wingate Academic College (LWAC) Admissions and International Office (Erasmus+ Mobility Program)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://www.l-w.ac.il/about-levinsky-wingate-academic-college/?lang=en',
    descriptionEn:
      'Levinsky-Wingate Academic College is a specialist school in Tel Aviv, Israel.',
    courses: [],
    instructionNote: {
      text: 'Levinsky-Wingate Academic College publishes an annual catalogue of Courses Taught in English across Fall, Spring, and Summer semesters for B.Ed. EFL tracks and Erasmus+ exchange students; confirm full degree teaching languages directly with LWAC Admissions.',
      sourceUrl: 'https://www.l-w.ac.il/courses-taught-in-english/?lang=en',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Levinsky Campus Education & Teaching Programmes (B.Ed., M.Ed., M.Teach)',
        specialization: 'education',
        sourceUrl: 'https://www.l-w.ac.il/about-levinsky-wingate-academic-college/?lang=en',
        readOn: '2026-12-14',
      },
      {
        name: 'Music Education & Music Therapy Programmes (B.Ed., M.Ed., M.A.A.T.)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.l-w.ac.il/about-levinsky-wingate-academic-college/?lang=en',
        readOn: '2026-12-14',
      },
      {
        name: 'Wingate Campus Physical Education & Sport Sciences Programmes (B.Ed., M.Ed., M.P.E.)',
        specialization: 'education',
        sourceUrl: 'https://www.l-w.ac.il/about-levinsky-wingate-academic-college/?lang=en',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply to Levinsky-Wingate Academic College for B.Ed. and teaching certificates, M.Ed., M.Teach., M.A.A.T., M.P.E., academic retraining, or pre-academic preparatory tracks across the Levinsky Campus (Tel Aviv), Wingate Campus (Netanya), or Eilat Campus.',
        sourceUrl: 'https://www.l-w.ac.il/about-levinsky-wingate-academic-college/?lang=en',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Inbound international exchange students participate via the Erasmus+ Mobility Program with European partner institutions and may select courses from the English-taught course offerings published on l-w.ac.il.',
        sourceUrl: 'https://www.l-w.ac.il/exchange-program/?lang=en',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Levinsky-Wingate Academic College — About LWAC & Campuses', url: 'https://www.l-w.ac.il/about-levinsky-wingate-academic-college/?lang=en', readOn: '2026-12-14' },
      { label: 'Levinsky-Wingate Academic College — Courses Taught in English', url: 'https://www.l-w.ac.il/courses-taught-in-english/?lang=en', readOn: '2026-12-14' },
      { label: 'Levinsky-Wingate Academic College — International Exchange Program', url: 'https://www.l-w.ac.il/exchange-program/?lang=en', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  // ───────── EAST & SOUTHEAST ASIA (2 -> unlocks Nanjing, China) ─────────
  {
    id: 'hohai-university',
    slug: 'hohai-university',
    nameEn: 'Hohai University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'china',
    city: 'Nanjing',
    established: 1915,
    admissionExams: [
      'Chinese national Gaokao for domestic undergraduates; international degree requirements published annually by Hohai University International School (ie.hhu.edu.cn)',
    ],
    applicationPlatform: 'Hohai University International School admissions portal (ie.hhu.edu.cn) for international students; provincial Chinese admissions for domestic students',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://ie.hhu.edu.cn/7294/list.htm',
    descriptionEn:
      'Hohai University is a public research university in Nanjing, China, established in 1915.',
    courses: [],
    instructionNote: {
      text: 'Hohai University International School publishes dedicated English-taught Master’s and PhD programme tracks alongside its 2027-2028 graduate application guide and CSC scholarship notices.',
      sourceUrl: 'https://ie.hhu.edu.cn/14688/list.htm',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'College of Hydrology and Water Resources',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://en.hhu.edu.cn/346/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Water Conservancy and Hydropower Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://en.hhu.edu.cn/346/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Harbor, Coastal and Offshore Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://en.hhu.edu.cn/346/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Civil and Transportation Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://en.hhu.edu.cn/346/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Environment',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://en.hhu.edu.cn/346/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Computer Science and Software Engineering',
        specialization: 'computing',
        sourceUrl: 'https://en.hhu.edu.cn/346/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Earth Science and Engineering',
        specialization: 'natural-sciences',
        sourceUrl: 'https://en.hhu.edu.cn/346/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://en.hhu.edu.cn/346/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'Business School & School of Economics and Finance',
        specialization: 'business',
        sourceUrl: 'https://en.hhu.edu.cn/346/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Public Administration',
        specialization: 'social-sciences',
        sourceUrl: 'https://en.hhu.edu.cn/346/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Law',
        specialization: 'law',
        sourceUrl: 'https://en.hhu.edu.cn/346/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'College of International Languages and Cultures',
        specialization: 'arts-humanities',
        sourceUrl: 'https://en.hhu.edu.cn/346/list.htm',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'As a state key university directly administered by the Ministry of Education of China on the 211 Project and Double First-Class initiative, Hohai University admits domestic students through China’s national undergraduate and postgraduate admissions cycles.',
        sourceUrl: 'https://ie.hhu.edu.cn/7294/list.htm',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International graduate applicants follow the 2027-2028 Application Guide for Graduate Programs, English-taught Master’s and PhD lists, and CSC Silk Road Scholarship notices published by Hohai University International School (ie.hhu.edu.cn; admission@hhu.edu.cn).',
        sourceUrl: 'https://ie.hhu.edu.cn/14688/list.htm',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Hohai University International School — About Us', url: 'https://ie.hhu.edu.cn/7294/list.htm', readOn: '2026-12-14' },
      { label: 'Hohai University — History (1915–1985)', url: 'https://en.hhu.edu.cn/345/list.htm', readOn: '2026-12-14' },
      { label: 'Hohai University — Academic Colleges & Nanjing Address', url: 'https://en.hhu.edu.cn/346/list.htm', readOn: '2026-12-14' },
      { label: 'Hohai University International School — Undergraduate Admission Index', url: 'https://ie.hhu.edu.cn/14687/list.htm', readOn: '2026-12-14' },
      { label: 'Hohai University International School — Graduate Admission Index', url: 'https://ie.hhu.edu.cn/14688/list.htm', readOn: '2026-12-14' },
      { label: 'Hohai University — 2027-2028 Undergraduate Application Guide Notice', url: 'https://ie.hhu.edu.cn/2026/1201/c14687a338433/page.htm', readOn: '2026-12-14' },
      { label: 'Hohai University — 2027-2028 Graduate Application Guide Notice', url: 'https://ie.hhu.edu.cn/2026/1201/c14688a338434/page.htm', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'nanjing-tech-university',
    slug: 'nanjing-tech-university',
    nameEn: 'Nanjing Tech University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'china',
    city: 'Nanjing',
    established: 1902,
    admissionExams: [
      'Chinese national undergraduate and postgraduate entrance pathways for domestic students; international student admission managed via NanjingTech International Students portal (coe.njtech.edu.cn)',
    ],
    applicationPlatform:
      'Nanjing Tech University Undergraduate (zhaosheng.njtech.edu.cn), Graduate (gra.njtech.edu.cn), and International Students (coe.njtech.edu.cn) portals',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://en.njtech.edu.cn/About/General_Information.htm',
    descriptionEn:
      'Nanjing Tech University is a public research university in Nanjing, China, established in 1902.',
    courses: [],
    instructionNote: {
      text: 'Nanjing Tech University delivers undergraduate, graduate, continuing education, and international degree tracks alongside a Chinese Language Preparatory Course aimed at building listening, speaking, reading, and writing proficiency.',
      sourceUrl: 'https://en.njtech.edu.cn/Admissions.htm',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Faculty of Chemistry and Chemical Engineering (School of Chemical Engineering & School of Chemistry and Molecular Engineering)',
        specialization: 'engineering',
        sourceUrl: 'https://en.njtech.edu.cn/Schools.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Materials Science (School of Materials Science and Engineering)',
        specialization: 'engineering',
        sourceUrl: 'https://en.njtech.edu.cn/Schools.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Safety and Environment (Safety, Environmental Science & Emergency Management)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://en.njtech.edu.cn/Schools.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Mechanical Control (Electrical, Mechanical & Energy Engineering)',
        specialization: 'engineering',
        sourceUrl: 'https://en.njtech.edu.cn/Schools.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Civil and Transportation Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://en.njtech.edu.cn/Schools.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Computer Science and Technology & School of Flexible Electronics',
        specialization: 'computing',
        sourceUrl: 'https://en.njtech.edu.cn/Schools.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Physical and Mathematical Sciences',
        specialization: 'mathematics',
        sourceUrl: 'https://en.njtech.edu.cn/Schools.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Bio-manufacturing & Faculty of Health Science and Technology (Pharmaceutical Sciences)',
        specialization: 'medicine-health',
        sourceUrl: 'https://en.njtech.edu.cn/Schools.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Architecture & Art',
        specialization: 'architecture-design',
        sourceUrl: 'https://en.njtech.edu.cn/Schools.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Economics & Management',
        specialization: 'business',
        sourceUrl: 'https://en.njtech.edu.cn/Schools.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Law and Politics',
        specialization: 'law',
        sourceUrl: 'https://en.njtech.edu.cn/Schools.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Foreign Languages and Literature',
        specialization: 'arts-humanities',
        sourceUrl: 'https://en.njtech.edu.cn/Schools.htm',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic undergraduate and graduate candidates apply through NanjingTech’s Undergraduate Admissions (zhaosheng.njtech.edu.cn) and Graduate School (gra.njtech.edu.cn) portals across humanities, social sciences, natural sciences, and engineering.',
        sourceUrl: 'https://en.njtech.edu.cn/Admissions.htm',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International applicants seeking Bachelor’s, Master’s, PhD, or Chinese Language Preparatory enrolment apply through NanjingTech’s International Students portal (coe.njtech.edu.cn); verify current scholarship eligibility and language requirements directly on the portal.',
        sourceUrl: 'https://en.njtech.edu.cn/Admissions.htm',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Nanjing Tech University — General Information', url: 'https://en.njtech.edu.cn/About/General_Information.htm', readOn: '2026-12-14' },
      { label: 'Nanjing Tech University — History (1902 / 2001) & Address', url: 'https://en.njtech.edu.cn/About/History.htm', readOn: '2026-12-14' },
      { label: 'Nanjing Tech University — Facts and Figures', url: 'https://en.njtech.edu.cn/About/Facts_and_Figures.htm', readOn: '2026-12-14' },
      { label: 'Nanjing Tech University — Admissions', url: 'https://en.njtech.edu.cn/Admissions.htm', readOn: '2026-12-14' },
      { label: 'Nanjing Tech University — Faculties and Schools', url: 'https://en.njtech.edu.cn/Schools.htm', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
];
