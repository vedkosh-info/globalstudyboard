import type { College } from '@/lib/colleges';

/**
 * Wave 16B — Peer-Destination Regional City-Hub Unlockers Across 7 Peer Destinations
 * (16 secular categorized College profiles -> crosses 1,000+ universities [999 -> 1,015]
 * and unlocks 8 brand-new regional city directories [314 -> 322 published place pages]):
 *
 *   - UK & Ireland (2 -> unlocks Norwich, England):
 *       1. Norwich University of the Arts
 *       2. City College Norwich
 *   - Europe (4 -> unlocks Freiburg, Germany & Bologna, Italy):
 *       3. University of Education Freiburg (PH Freiburg)
 *       4. University of Music Freiburg (HfM Freiburg)
 *       5. Accademia di Belle Arti di Bologna (ABABO)
 *       6. Conservatorio di Musica Giovan Battista Martini di Bologna
 *   - Canada (1 -> unlocks Hamilton, Ontario):
 *       7. triOS College (Hamilton Campus)
 *   - USA (3 -> unlocks San Antonio, Texas):
 *       8. The University of Texas at San Antonio (UT San Antonio)
 *       9. Texas A&M University–San Antonio (A&M–SA)
 *      10. San Antonio College (SAC)
 *   - East & Southeast Asia (2 -> unlocks Sapporo, Japan):
 *      11. Sapporo City University
 *      12. Sapporo Medical University
 *   - Russia & CIS (2 -> unlocks Bukhara, Uzbekistan):
 *      13. Bukhara State University (BSU)
 *      14. Bukhara State Pedagogical Institute (BuxDPI)
 *   - India (2 -> unlocks Dhanbad, Jharkhand):
 *      15. BIT Sindri
 *      16. Binod Bihari Mahto Koyalanchal University (BBMKU)
 *
 * Every fact, academic unit, instruction note, admission exam, and application route
 * was verified directly against live HTTP 200 (captcha=false) server-rendered official
 * institutional subpages on 2026-12-13.
 */
export const WAVE16B_CITY_HUBS_BATCH: College[] = [
  // ───────────────── UK & IRELAND (2 -> unlocks Norwich, England) ─────────────────
  {
    id: 'norwich-university-of-the-arts',
    slug: 'norwich-university-of-the-arts',
    nameEn: 'Norwich University of the Arts',
    type: 'public-university',
    category: 'public-university',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Norwich',
    admissionExams: [
      'A-Levels or equivalent Level 3 qualifications via UCAS (institution code N39)',
      'Course-specific portfolio review or interview; English language proficiency (verify on norwichuni.ac.uk)',
      '2:1 UK Honours degree or equivalent (MA / MSc / MArch postgraduate entry)',
    ],
    applicationPlatform:
      'UCAS (institution code N39) for UK and international undergraduate degrees (international applicants may also apply directly); direct email/form application for MA, MSc and MArch postgraduate study',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://norwichuni.ac.uk/courses/undergraduate/how-to-apply/',
    descriptionEn:
      'Norwich University of the Arts is a public university in Norwich, England, UK.',
    courses: [],
    instructionNote: {
      text: 'Operating in Norwich, England, Norwich University of the Arts teaches in English across undergraduate BA (Hons) and BSc (Hons) degrees, Integrated Foundation (Year 0) pathways, and postgraduate MA, MSc, and MArch programmes spanning fine art, design, animation, architecture, games development, film, computing, AI and robotics, psychology, and creative business.',
      sourceUrl: 'https://norwichuni.ac.uk/courses/find-your-course/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Fine Art, Fashion, Photography & Acting',
        specialization: 'arts-humanities',
        sourceUrl: 'https://norwichuni.ac.uk/courses/find-your-course/',
        readOn: '2026-12-13',
      },
      {
        name: 'Architecture, Interior, Graphic, Textile & UX Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://norwichuni.ac.uk/courses/find-your-course/',
        readOn: '2026-12-13',
      },
      {
        name: 'Computer Science, Creative Computing, AI & Robotics, Games Development',
        specialization: 'computing',
        sourceUrl: 'https://norwichuni.ac.uk/courses/find-your-course/',
        readOn: '2026-12-13',
      },
      {
        name: 'Film, Animation, Visual Effects & Communication Design',
        specialization: 'media-communication',
        sourceUrl: 'https://norwichuni.ac.uk/courses/find-your-course/',
        readOn: '2026-12-13',
      },
      {
        name: 'Business Management, Marketing & Advertising',
        specialization: 'business',
        sourceUrl: 'https://norwichuni.ac.uk/courses/find-your-course/',
        readOn: '2026-12-13',
      },
      {
        name: 'Psychology & Creative Education',
        specialization: 'social-sciences',
        sourceUrl: 'https://norwichuni.ac.uk/courses/find-your-course/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'UK undergraduate applicants apply via UCAS using institution code N39 (2027 equal-consideration cutoff: 13 January 2027; UCAS Extra opens 25 February 2027).',
        sourceUrl: 'https://norwichuni.ac.uk/courses/undergraduate/how-to-apply/',
        readOn: '2026-12-13',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'MA, MSc, and MArch candidates submit the direct postgraduate form by email to admissions@norwichuni.ac.uk alongside a separate referee form (recommended by 25 August; typical response within two weeks).',
        sourceUrl: 'https://norwichuni.ac.uk/courses/postgraduate/how-to-apply-pg/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International undergraduate candidates may apply via UCAS (code N39) or directly to Norwich, submitting required portfolios or interviews alongside qualifications.',
        sourceUrl: 'https://norwichuni.ac.uk/courses/undergraduate/how-to-apply/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International postgraduate candidates email direct forms to admissions@norwichuni.ac.uk (international enquiries: international@norwichuni.ac.uk) well ahead of the recommended 25 August window and verify UK Student visa rules on gov.uk.',
        sourceUrl: 'https://norwichuni.ac.uk/courses/postgraduate/how-to-apply-pg/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Norwich University of the Arts — Undergraduate How to Apply (UCAS N39 & 2027 Dates)', url: 'https://norwichuni.ac.uk/courses/undergraduate/how-to-apply/', readOn: '2026-12-13' },
      { label: 'Norwich University of the Arts — Postgraduate How to Apply (MA, MSc, MArch)', url: 'https://norwichuni.ac.uk/courses/postgraduate/how-to-apply-pg/', readOn: '2026-12-13' },
      { label: 'Norwich University of the Arts — Course Search Directory', url: 'https://norwichuni.ac.uk/courses/find-your-course/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'city-college-norwich',
    slug: 'city-college-norwich',
    nameEn: 'City College Norwich',
    type: 'community-college',
    category: 'community-college',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Norwich',
    admissionExams: [
      'A-Levels, BTECs, T Levels or equivalent Level 3 qualifications (Higher Education at Norfolk House)',
      'GCSEs & course-specific progression rules for Sixth Form, V Levels (from Sep 2027) and Apprenticeships',
    ],
    applicationPlatform:
      'City College Norwich direct application and employer-sponsored Higher Education pathways published on ccn.ac.uk',
    programLevels: ['bachelors', 'associate', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.ccn.ac.uk/our-college/city-college-norwich-campus/',
    descriptionEn:
      'City College Norwich is a community college in Norwich, England, UK.',
    courses: [],
    instructionNote: {
      text: 'City College Norwich teaches in English across two Norwich locations — its main Ipswich Road campus and its dedicated city-centre Higher Education hub at Norfolk House on Exchange Street — delivering A-Levels, BTECs, T Levels, V Levels (launching September 2027 in Digital, Education & Early Years, and Finance & Accounting), apprenticeships up to degree level, HNCs, and undergraduate degrees.',
      sourceUrl: 'https://www.ccn.ac.uk/our-college/city-college-norwich-campus/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Norfolk House Higher Education & Chartered Management Institute Degree Apprenticeships',
        specialization: 'business',
        sourceUrl: 'https://www.ccn.ac.uk/employers/employer-sponsored-degrees-and-higher-education-courses/',
        readOn: '2026-12-13',
      },
      {
        name: 'Engineering, Construction & Digital Technical Pathways',
        specialization: 'engineering',
        sourceUrl: 'https://www.ccn.ac.uk/support-and-advice/study-options/',
        readOn: '2026-12-13',
      },
      {
        name: 'Education, Early Years & EMSOL Progression',
        specialization: 'education',
        sourceUrl: 'https://www.ccn.ac.uk/support-and-advice/study-options/',
        readOn: '2026-12-13',
      },
      {
        name: 'Performing Arts & Creative Provision',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.ccn.ac.uk/support-and-advice/study-options/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'UK learners apply for Sixth Form A-Levels, BTECs, T Levels, September 2027 V Levels, EMSOL bridges, and Norfolk House Higher Education or CMI Degree Apprenticeships via ccn.ac.uk (impartial guidance from the Advice and Guidance team at information@ccn.ac.uk or 01603 773773).',
        sourceUrl: 'https://www.ccn.ac.uk/support-and-advice/study-options/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Prospective international learners should contact the Advice and Guidance team at information@ccn.ac.uk (or 01603 773773) and verify UK right-to-study and visa eligibility on gov.uk before applying for Sixth Form or Norfolk House Higher Education courses.',
        sourceUrl: 'https://www.ccn.ac.uk/support-and-advice/study-options/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'City College Norwich — Ipswich Road & Norfolk House HE Campuses', url: 'https://www.ccn.ac.uk/our-college/city-college-norwich-campus/', readOn: '2026-12-13' },
      { label: 'City College Norwich — Employer-Sponsored Degrees & CMI Apprenticeships', url: 'https://www.ccn.ac.uk/employers/employer-sponsored-degrees-and-higher-education-courses/', readOn: '2026-12-13' },
      { label: 'City College Norwich — Your Study Options (A-Levels, T Levels, V Levels & EMSOL)', url: 'https://www.ccn.ac.uk/support-and-advice/study-options/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ─────────────── EUROPE (4 -> unlocks Freiburg, Germany & Bologna, Italy) ───────
  {
    id: 'university-of-education-freiburg',
    slug: 'university-of-education-freiburg',
    nameEn: 'University of Education Freiburg',
    type: 'public-university',
    category: 'public-university',
    region: 'europe',
    country: 'germany',
    city: 'Freiburg',
    admissionExams: [
      'Abitur (German general higher-education entrance qualification or recognised equivalent)',
      'German language proficiency (all Bachelor’s and nearly all Master’s programmes are taught in German; MA E-LINGO is offered in English)',
    ],
    applicationPlatform:
      'University of Education Freiburg (PH Freiburg) online admissions portal and International Office channels on ph-freiburg.de',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.ph-freiburg.de/en/index.html',
    descriptionEn:
      'University of Education Freiburg is a public university in Freiburg, Germany.',
    courses: [],
    instructionNote: {
      text: 'The University of Education Freiburg (Pädagogische Hochschule Freiburg) holds full doctoral and post-doctoral degree-awarding rights in educational science. All Bachelor’s degrees and consecutive Master’s degrees are taught in German — including primary, secondary, special-needs, bilingual European, and Franco-German Freiburg–Alsace teacher-training tracks plus joint Gymnasium and vocational-engineering tracks with the University of Freiburg and Offenburg UAS — with the continuing-education MA E-LINGO taught in English.',
      sourceUrl: 'https://www.ph-freiburg.de/en/studies/masters-degree-programmes.html',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Primary, Secondary, Special-Needs & Bilingual Teacher Training (FACE School of Education)',
        specialization: 'education',
        sourceUrl: 'https://www.ph-freiburg.de/en/studies/bachelors-degree-programmes.html',
        readOn: '2026-12-13',
      },
      {
        name: 'Joint Engineering Education Vocational Teacher Training (with Offenburg UAS)',
        specialization: 'engineering',
        sourceUrl: 'https://www.ph-freiburg.de/en/studies/masters-degree-programmes.html',
        readOn: '2026-12-13',
      },
      {
        name: 'Center for Interdisciplinary Research on Digital Education (CIRDE)',
        specialization: 'computing',
        sourceUrl: 'https://www.ph-freiburg.de/en/university/topics-in-focus.html',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Applicants with a German general university entrance qualification apply through PH Freiburg for German-taught Bachelor’s and consecutive Master’s degrees, or with a relevant degree plus one year of professional experience for continuing-education Master’s programmes.',
        sourceUrl: 'https://www.ph-freiburg.de/en/studies/bachelors-degree-programmes.html',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants must prove recognised university-entrance credentials and German proficiency for all Bachelor’s and consecutive Master’s degrees (MA E-LINGO is English-taught), and may coordinate exchange or Erasmus+/DAAD/Baden-Württemberg STIPENDIUM queries with the International Office.',
        sourceUrl: 'https://www.ph-freiburg.de/en/international/international-office.html',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'University of Education Freiburg — Institutional Profile', url: 'https://www.ph-freiburg.de/en/index.html', readOn: '2026-12-13' },
      { label: 'University of Education Freiburg — Bachelor’s Degree Programmes', url: 'https://www.ph-freiburg.de/en/studies/bachelors-degree-programmes.html', readOn: '2026-12-13' },
      { label: 'University of Education Freiburg — Master’s Degree Programmes & MA E-LINGO', url: 'https://www.ph-freiburg.de/en/studies/masters-degree-programmes.html', readOn: '2026-12-13' },
      { label: 'University of Education Freiburg — Topics in Focus (CIRDE, BiwAk & FINK)', url: 'https://www.ph-freiburg.de/en/university/topics-in-focus.html', readOn: '2026-12-13' },
      { label: 'University of Education Freiburg — International Office', url: 'https://www.ph-freiburg.de/en/international/international-office.html', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'university-of-music-freiburg',
    slug: 'university-of-music-freiburg',
    nameEn: 'University of Music Freiburg',
    type: 'research-university',
    category: 'specialist-school',
    region: 'europe',
    country: 'germany',
    city: 'Freiburg',
    control: 'public',
    admissionExams: [
      'Artistic & practical entrance examination (15–20 min major-field audition, mandatory piano, ear training & theory)',
      'Recognised secondary qualification or artistic talent assessment (Bachelor) / recognised Bachelor of Music (Master)',
    ],
    applicationPlatform:
      'University of Music Freiburg (Hochschule für Musik Freiburg) online entrance-examination registration on mh-freiburg.de (EUR 50 registration fee)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.mh-freiburg.de/en/university/general-information/about-the-university',
    descriptionEn:
      'University of Music Freiburg is a specialist school in Freiburg, Germany.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1946 in Freiburg, the Hochschule für Musik Freiburg trains roughly 700 degree students and over 60 doctoral candidates in German across 35 major fields, spanning Bachelor of Music, Master of Music, Concert Exam / Master Class, School Music, and doctoral programmes in musicology and music education, alongside joint FACE and Freiburg Centre for Music Research (FZM) partnerships with the University of Freiburg and PH Freiburg.',
      sourceUrl: 'https://www.mh-freiburg.de/en/university/general-information/about-the-university',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Instrumental, Vocal, Composition, Conducting, Jazz & Pop Performance Studies',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.mh-freiburg.de/en/study/courses/bachelor-of-music',
        readOn: '2026-12-13',
      },
      {
        name: 'School Music, Elemental Music Pedagogy & Joint Musicology Research (FZM / Collège Glarean)',
        specialization: 'education',
        sourceUrl: 'https://www.mh-freiburg.de/en/university/general-information/about-the-university',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic candidates register for the artistic and theory entrance examination on mh-freiburg.de (EUR 50 fee; winter deadline 1 April; summer deadlines published as 1 November / 1 December — confirm exact Matriculation Regulations per major).',
        sourceUrl: 'https://www.mh-freiburg.de/en/study/courses/bachelor-of-music',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants sit the same artistic entrance examination (EUR 50 fee; winter 1 April / summer 1 November or 1 December) and should verify German language requirements and Baden-Württemberg non-EU tuition rules directly on mh-freiburg.de.',
        sourceUrl: 'https://www.mh-freiburg.de/en/study/international/welcome',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'University of Music Freiburg — About the University', url: 'https://www.mh-freiburg.de/en/university/general-information/about-the-university', readOn: '2026-12-13' },
      { label: 'University of Music Freiburg — International Welcome & Degree Overview', url: 'https://www.mh-freiburg.de/en/study/international/welcome', readOn: '2026-12-13' },
      { label: 'University of Music Freiburg — Bachelor of Music Audition Rules', url: 'https://www.mh-freiburg.de/en/study/courses/bachelor-of-music', readOn: '2026-12-13' },
      { label: 'University of Music Freiburg — Master of Music Audition & Fee Rules', url: 'https://www.mh-freiburg.de/en/study/courses/master-of-music', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'accademia-di-belle-arti-di-bologna',
    slug: 'accademia-di-belle-arti-di-bologna',
    nameEn: 'Accademia di Belle Arti di Bologna',
    type: 'research-university',
    category: 'specialist-school',
    region: 'europe',
    country: 'italy',
    city: 'Bologna',
    control: 'public',
    admissionExams: [
      'Academy admission test (test di ammissione) with secondary-school diploma (Triennio) or Bachelor’s/Triennio degree (Biennio)',
      'Italian language proficiency (B1 requirement / assessment for international applicants)',
    ],
    applicationPlatform:
      'Accademia di Belle Arti di Bologna online admission-test portal on ababo.it (verify non-EU pre-enrolment and visa procedures with official Italian authorities)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.ababo.it/academy-of-arts',
    descriptionEn:
      'Accademia di Belle Arti di Bologna is a specialist school in Bologna, Italy.',
    courses: [],
    instructionNote: {
      text: 'Inaugurated in 1804 at Via delle Belle Arti 54 in Bologna, the state AFAM Accademia di Belle Arti di Bologna teaches primarily in Italian across 3-year First-Cycle (Triennio) and 2-year Second-Cycle (Biennio) academic diplomas, 5-year single-cycle Conservation and Restoration degrees, and experimental doctoral research programmes.',
      sourceUrl: 'https://www.ababo.it/academy-of-arts',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Visual Arts — Painting, Sculpture, Decoration, Printmaking & Scenography',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.ababo.it/academy-of-arts',
        readOn: '2026-12-13',
      },
      {
        name: 'Graphic Design, Product Design, Fashion Design, Comics & Restoration',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.ababo.it/academy-of-arts',
        readOn: '2026-12-13',
      },
      {
        name: 'Cinema, Audiovisual Languages, Photography & Art Communication',
        specialization: 'media-communication',
        sourceUrl: 'https://www.ababo.it/academy-of-arts',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Italian and EU applicants hold an upper-secondary diploma (Triennio / 5-year Restoration) or Bachelor’s/Triennio degree (Biennio) and register online for ABABO’s admission test on ababo.it (orientamento@ababo.it).',
        sourceUrl: 'https://www.ababo.it/courses-and-subjects',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Non-EU and international applicants register for ABABO’s admission test and satisfy Italian Level B1 language verification (or the B1 make-up exam) alongside official Italian pre-enrolment and visa procedures.',
        sourceUrl: 'https://www.ababo.it/courses-and-subjects',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Accademia di Belle Arti di Bologna — History, Heritage & Bologna Campuses', url: 'https://www.ababo.it/academy-of-arts', readOn: '2026-12-13' },
      { label: 'Accademia di Belle Arti di Bologna — Studiare, Admission Tests, PhD & B1 Italian', url: 'https://www.ababo.it/courses-and-subjects', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'conservatorio-di-musica-di-bologna',
    slug: 'conservatorio-di-musica-di-bologna',
    nameEn: 'Conservatorio di Musica Giovan Battista Martini di Bologna',
    type: 'research-university',
    category: 'specialist-school',
    region: 'europe',
    country: 'italy',
    city: 'Bologna',
    control: 'public',
    admissionExams: [
      'Conservatory entrance audition & music theory screening (First-Cycle 3-year Bachelor & Second-Cycle 2-year Master)',
      'Secondary-school diploma (Bachelor) or First-Cycle academic degree (Master) & Italian language readiness',
    ],
    applicationPlatform:
      'Conservatorio di Musica G.B. Martini di Bologna admission portal on consbo.it (verify non-EU pre-enrolment and visa procedures with official Italian authorities)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://consbo.it/international/students-guide-course-catalogue/about-our-conservatoire/',
    descriptionEn:
      'Conservatorio di Musica Giovan Battista Martini di Bologna is a specialist school in Bologna, Italy.',
    courses: [],
    instructionNote: {
      text: 'Located at Piazza Rossini 2 in central Bologna, the state AFAM Conservatorio di Musica Giovan Battista Martini delivers First-Cycle 3-year Academic Degrees (Bachelor), Second-Cycle 2-year Academic Degrees (Master), and First-Level Master courses primarily in Italian across early music, classical instruments, voice and musical theatre, jazz, electronic music, conducting, composition, and music pedagogy.',
      sourceUrl: 'https://consbo.it/international/students-guide-course-catalogue/course-catalogue/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Voice, Strings, Winds, Keyboard, Percussion, Early Music, Jazz, Electronic Music & Composition',
        specialization: 'arts-humanities',
        sourceUrl: 'https://consbo.it/international/students-guide-course-catalogue/course-catalogue/',
        readOn: '2026-12-13',
      },
      {
        name: 'Music Pedagogy (Didattica della musica)',
        specialization: 'education',
        sourceUrl: 'https://consbo.it/international/students-guide-course-catalogue/course-catalogue/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Prospective degree students review First-Cycle (3-year) and Second-Cycle (2-year) ECTS catalogues on consbo.it and complete instrument auditions ahead of the November academic-year start.',
        sourceUrl: 'https://consbo.it/international/students-guide-course-catalogue/course-catalogue/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International degree applicants and Erasmus+ incoming students coordinate through Ufficio International on consbo.it and consult the Practical Information guide for arrival, housing, and medical assistance.',
        sourceUrl: 'https://consbo.it/international/students-guide-course-catalogue/practical-information/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Conservatorio di Musica G.B. Martini di Bologna — About Our Conservatoire & Calendar', url: 'https://consbo.it/international/students-guide-course-catalogue/about-our-conservatoire/', readOn: '2026-12-13' },
      { label: 'Conservatorio di Musica G.B. Martini di Bologna — Course Catalogue & ECTS Tiers', url: 'https://consbo.it/international/students-guide-course-catalogue/course-catalogue/', readOn: '2026-12-13' },
      { label: 'Conservatorio di Musica G.B. Martini di Bologna — Practical Information', url: 'https://consbo.it/international/students-guide-course-catalogue/practical-information/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ────────────── CANADA (1 -> unlocks Hamilton, Ontario) ────────────────────────
  {
    id: 'trios-college-hamilton',
    slug: 'trios-college-hamilton',
    nameEn: 'triOS College',
    type: 'community-college',
    category: 'community-college',
    institutionLabel: 'private career college',
    region: 'canada',
    country: 'canada',
    state: 'Ontario',
    city: 'Hamilton',
    admissionExams: [
      'Secondary-school diploma or mature-student assessment & programme-specific admission prerequisites under the Ontario Career Colleges Act, 2005',
      'International applicant screening & English proficiency rules (verify on trios.com)',
    ],
    applicationPlatform:
      'triOS College direct domestic and international online inquiry & admission application on trios.com (Hamilton campus: 20 Hughson St. S., Suite 800)',
    programLevels: ['associate', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.trios.com/locations/hamilton/',
    descriptionEn:
      'triOS College is a private career college in Hamilton, Ontario, Canada.',
    courses: [],
    instructionNote: {
      text: 'Operating across nine Ontario cities since 1992, triOS College Business Technology Healthcare is registered under the Ontario Career Colleges Act, 2005 and teaches in English across career-focused diploma programmes in six faculties (Business, Education, Technology, Healthcare, Law, and Supply Chain) delivered on-campus, hybrid, or online with half-day scheduling and practical internships.',
      sourceUrl: 'https://www.trios.com/about/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Faculty of Business & Faculty of Supply Chain',
        specialization: 'business',
        sourceUrl: 'https://www.trios.com/programs-courses/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Technology (Cloud, Cybersecurity, Data Analysis & AI, Web/Mobile Development)',
        specialization: 'computing',
        sourceUrl: 'https://www.trios.com/programs-courses/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Healthcare (Addiction & Mental Health, Massage Therapy, Pharmacy Assistant, PSW & Acupuncture)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.trios.com/programs-courses/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Law (Paralegal, Law Clerk, Legal Assistant & Police Foundations)',
        specialization: 'law',
        sourceUrl: 'https://www.trios.com/programs-courses/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Education (Early Childhood Education)',
        specialization: 'education',
        sourceUrl: 'https://www.trios.com/programs-courses/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Canadian citizens and permanent residents apply directly through triOS College’s domestic intake stream on trios.com (downtown Hamilton campus at 20 Hughson Street South, Suite 800; tel. 905-528-8972; verify current OSAP funding rules under the 9 October 2026 notice before enrolling).',
        sourceUrl: 'https://www.trios.com/locations/hamilton/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants use the dedicated international intake form on trios.com and must verify active Designated Learning Institution (DLI), study-permit, and Post-Graduation Work Permit (PGWP) rules for private career colleges on canada.ca.',
        sourceUrl: 'https://www.trios.com/programs-courses/business/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'triOS College — About Us & Ontario Career Colleges Act, 2005 Registration', url: 'https://www.trios.com/about/', readOn: '2026-12-13' },
      { label: 'triOS College — Hamilton Campus (20 Hughson St. S., Suite 800)', url: 'https://www.trios.com/locations/hamilton/', readOn: '2026-12-13' },
      { label: 'triOS College — 37 Career Diploma Programmes & Six Faculties', url: 'https://www.trios.com/programs-courses/', readOn: '2026-12-13' },
      { label: 'triOS College — Business Diploma Programmes & Domestic/International Intake Forms', url: 'https://www.trios.com/programs-courses/business/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ─────────────── USA (3 -> unlocks San Antonio, Texas) ─────────────────────────
  {
    id: 'university-of-texas-at-san-antonio',
    slug: 'university-of-texas-at-san-antonio',
    nameEn: 'The University of Texas at San Antonio',
    type: 'public-university',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'Texas',
    city: 'San Antonio',
    admissionExams: [
      'Student-type admission requirements (Freshman, Transfer, Graduate, International) published on future.utsa.edu/admissions/',
      'Individual Health Science Center school admission criteria for Medicine, Nursing, Dentistry, Biomedical Sciences, Health Professions & Public Health',
    ],
    applicationPlatform:
      'UT San Antonio online admissions portal (rolling undergraduate & graduate review); individual Health Science Center school portals on uthscsa.edu',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.utsa.edu/about/',
    descriptionEn:
      'The University of Texas at San Antonio is a public research university in San Antonio, Texas, USA.',
    courses: [],
    instructionNote: {
      text: 'The University of Texas at San Antonio (UT San Antonio) is Texas’s third-largest public research university, uniting its comprehensive undergraduate and graduate colleges (AI, cybersecurity, manufacturing, energy, and liberal studies) with its integrated Health Science Center (UT Health San Antonio — six professional schools covering Medicine, Nursing, Dentistry, Biomedical Sciences, Health Professions, and Public Health), all taught in English.',
      sourceUrl: 'https://www.utsa.edu/about/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'AI, Cybersecurity & Cybersecure Manufacturing Research and Computing Programmes',
        specialization: 'computing',
        sourceUrl: 'https://www.utsa.edu/about/',
        readOn: '2026-12-13',
      },
      {
        name: 'Joe R. & Teresa Lozano Long School of Medicine, School of Nursing, School of Dentistry & School of Health Professions',
        specialization: 'medicine-health',
        sourceUrl: 'https://uthscsa.edu/academics',
        readOn: '2026-12-13',
      },
      {
        name: 'Graduate School of Biomedical Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://uthscsa.edu/academics',
        readOn: '2026-12-13',
      },
      {
        name: 'Kate Marmion School of Public Health',
        specialization: 'social-sciences',
        sourceUrl: 'https://uthscsa.edu/academics',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic undergraduate applicants apply under rolling admissions (no Early Decision or Early Action; priority deadline aligns with financial-aid priority), while graduate and each of the six Health Science Center schools publish programme-specific deadlines.',
        sourceUrl: 'https://future.utsa.edu/admissions/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International undergraduate, graduate, and Health Science Center applicants follow the dedicated International requirements on future.utsa.edu/admissions/ and individual Health Science school portals.',
        sourceUrl: 'https://future.utsa.edu/admissions/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'UT San Antonio — Admissions Overview, Rolling Timeline & Health Science Schools', url: 'https://future.utsa.edu/admissions/', readOn: '2026-12-13' },
      { label: 'UT San Antonio — About UT San Antonio', url: 'https://www.utsa.edu/about/', readOn: '2026-12-13' },
      { label: 'UT Health San Antonio — Six Health Science Schools', url: 'https://uthscsa.edu/academics', readOn: '2026-12-13' },
      { label: 'UT Health San Antonio — About the Academic Health Center', url: 'https://uthscsa.edu/university/about-us', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'texas-a-and-m-university-san-antonio',
    slug: 'texas-a-and-m-university-san-antonio',
    nameEn: 'Texas A&M University–San Antonio',
    type: 'public-university',
    category: 'public-university',
    region: 'usa',
    country: 'usa',
    state: 'Texas',
    city: 'San Antonio',
    admissionExams: [
      'SAT (not required for first-year applicants meeting automatic upper-35% class rank or >= 3.0/4.0 GPA criteria)',
      'ACT (not required for first-year applicants meeting automatic upper-35% class rank or >= 3.0/4.0 GPA criteria)',
      'English language proficiency for international applicants (verify requirements on tamusa.edu/admissions/)',
    ],
    applicationPlatform:
      'ApplyTexas ($30 undergraduate first-year and transfer application fee; fee waivers accepted via ApplyTexas with documentation)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.tamusa.edu/admissions/index.html',
    descriptionEn:
      'Texas A&M University–San Antonio is a public university in San Antonio, Texas, USA.',
    courses: [],
    instructionNote: {
      text: 'Part of the Texas A&M University System in San Antonio, Texas A&M University–San Antonio teaches in English across 39 undergraduate and 24 graduate degree programmes (including an Ed.D. in Educational Leadership) organised under four academic colleges, plus the Program for System Admission (PSA) pathway to Texas A&M College Station.',
      sourceUrl: 'https://www.tamusa.edu/academics/index.html',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'College of Arts and Sciences (Science, Mathematics, Social Sciences & Humanities)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.tamusa.edu/academics/index.html',
        readOn: '2026-12-13',
      },
      {
        name: 'College of Business (Accounting, Finance, Management, Marketing, MBA & MPA)',
        specialization: 'business',
        sourceUrl: 'https://www.tamusa.edu/academics/index.html',
        readOn: '2026-12-13',
      },
      {
        name: 'College of Business — Computer Science & Computer Information Systems',
        specialization: 'computing',
        sourceUrl: 'https://www.tamusa.edu/academics/index.html',
        readOn: '2026-12-13',
      },
      {
        name: 'College of Education and Human Development (incl. Ed.D. Educational Leadership)',
        specialization: 'education',
        sourceUrl: 'https://www.tamusa.edu/academics/index.html',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'First-year and transfer undergraduates apply via ApplyTexas ($30 fee; documented waivers accepted). Accredited U.S. high school graduates in the upper 35% of their class or with >= 3.0/4.0 GPA qualify automatically without SAT/ACT; transfers with 30+ credits qualify automatically with >= 2.0/4.0 GPA.',
        sourceUrl: 'https://www.tamusa.edu/admissions/index.html',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International first-year, transfer, and graduate applicants follow the dedicated International Students category on tamusa.edu/admissions/index.html to confirm credential evaluation, English proof, and term deadlines.',
        sourceUrl: 'https://www.tamusa.edu/admissions/index.html',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Texas A&M University–San Antonio — Admissions Pathways & Automatic Criteria', url: 'https://www.tamusa.edu/admissions/index.html', readOn: '2026-12-13' },
      { label: 'Texas A&M University–San Antonio — Four Academic Colleges & 63 Programmes', url: 'https://www.tamusa.edu/academics/index.html', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'san-antonio-college',
    slug: 'san-antonio-college',
    nameEn: 'San Antonio College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Texas',
    city: 'San Antonio',
    admissionExams: [
      'Open-access Texas community-college admission via GoApplyTexas.org (free application; advising & registration via ACES)',
      'Dedicated international student admission requirements published on alamo.edu/sac/',
    ],
    applicationPlatform:
      'GoApplyTexas.org (free admission application) followed by ACES student portal advising and class registration',
    programLevels: ['associate', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.alamo.edu/sac/about-sac/',
    descriptionEn:
      'San Antonio College is a community college in San Antonio, Texas, USA.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1925 as part of the Alamo Colleges District, San Antonio College (SAC) is Texas’s oldest continually operating two-year public college and teaches in English across associate degrees, workforce certificates, digital badges, dual credit, and university-transfer core curricula in 3-week to 16-week in-person, online, and hybrid sessions.',
      sourceUrl: 'https://www.alamo.edu/sac/about-sac/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Arts & Sciences Transfer Core Curriculum',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.alamo.edu/sac/about-sac/',
        readOn: '2026-12-13',
      },
      {
        name: 'Professional, Technical & Workforce Certificate Programmes',
        specialization: 'engineering',
        sourceUrl: 'https://www.alamo.edu/sac/about-sac/',
        readOn: '2026-12-13',
      },
      {
        name: 'Business, Career & Continuing Education Pathways',
        specialization: 'business',
        sourceUrl: 'https://www.alamo.edu/sac/academics/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic students submit a free application on GoApplyTexas.org, meet Certified Enrollment Coaches and Academic Advisors, register in ACES across 3- to 16-week sessions, and meet 2026–2027 Payment Calendar deadlines.',
        sourceUrl: 'https://www.alamo.edu/sac/admissions-aid/enrollment-checklists/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants follow the dedicated international student application link on alamo.edu/sac/admissions-aid/enrollment-checklists/ and confirm F-1 documentation and payment calendars before term start.',
        sourceUrl: 'https://www.alamo.edu/sac/admissions-aid/enrollment-checklists/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'San Antonio College — About SAC (Founded 1925, Aspen Prize & Veterans)', url: 'https://www.alamo.edu/sac/about-sac/', readOn: '2026-12-13' },
      { label: 'San Antonio College — Academics & AlamoONLINE', url: 'https://www.alamo.edu/sac/academics/', readOn: '2026-12-13' },
      { label: 'San Antonio College — How to Enroll, GoApplyTexas & ACES', url: 'https://www.alamo.edu/sac/admissions-aid/enrollment-checklists/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ────────── EAST & SOUTHEAST ASIA (2 -> unlocks Sapporo, Japan) ────────────────
  {
    id: 'sapporo-city-university',
    slug: 'sapporo-city-university',
    nameEn: 'Sapporo City University',
    type: 'public-university',
    category: 'public-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Sapporo',
    admissionExams: [
      'Sapporo City University entrance examinations & selection guidelines (verify current academic-year handbook on scu.ac.jp)',
      'Japanese-language academic readiness for Japanese-taught Design, Nursing & graduate programmes',
    ],
    applicationPlatform:
      'Sapporo City University Admissions Center application process on scu.ac.jp',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.scu.ac.jp/about/outline/feature/',
    descriptionEn:
      'Sapporo City University is a public university in Sapporo, Japan.',
    courses: [],
    instructionNote: {
      text: 'Opened in April 2006 as a municipal public university corporation in Sapporo (tracing its predecessor nursing and design colleges back to 1965 and 1991), Sapporo City University teaches in Japanese across two interdisciplinary faculties — School of Design and School of Nursing — plus Master’s and Doctoral graduate schools, an AIT Center, and Post-Graduate Nursing Specialised Programmes in Midwifery and Public Health Nursing.',
      sourceUrl: 'https://www.scu.ac.jp/about/outline/history/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'School of Design & Graduate School of Design (Master’s & Doctoral)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.scu.ac.jp/about/outline/organization/',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Nursing, Graduate School of Nursing & Public Health / Midwifery Specialised Course',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.scu.ac.jp/about/outline/organization/',
        readOn: '2026-12-13',
      },
      {
        name: 'AIT Center (Artificial Intelligence & Information Technology)',
        specialization: 'computing',
        sourceUrl: 'https://www.scu.ac.jp/about/outline/organization/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Applications for SCU’s School of Design (90 annual intake), School of Nursing (85 annual intake), Master’s/Doctoral schools, and Post-Graduate Nursing Specialised Course follow annual Admissions Center guidelines published in Japanese on scu.ac.jp.',
        sourceUrl: 'https://www.scu.ac.jp/about/outline/organization/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Sapporo City University — Philosophy & Design–Nursing Mission', url: 'https://www.scu.ac.jp/about/outline/feature/', readOn: '2026-12-13' },
      { label: 'Sapporo City University — University History & 2026 Nursing Specialised Course', url: 'https://www.scu.ac.jp/about/outline/history/', readOn: '2026-12-13' },
      { label: 'Sapporo City University — Organisation & 1 May 2026 Enrolment Statistics', url: 'https://www.scu.ac.jp/about/outline/organization/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'sapporo-medical-university',
    slug: 'sapporo-medical-university',
    nameEn: 'Sapporo Medical University',
    type: 'medical-school',
    category: 'specialist-school',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Sapporo',
    control: 'public',
    admissionExams: [
      'Sapporo Medical University entrance examinations & selection guidelines (verify current handbook on web.sapmed.ac.jp)',
      'Japanese-language academic and clinical readiness for 6-year Medicine and 4-year Health Sciences programmes',
    ],
    applicationPlatform:
      'Sapporo Medical University official entrance-examination application on web.sapmed.ac.jp',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://web.sapmed.ac.jp/jp/aboutus/',
    descriptionEn:
      'Sapporo Medical University is a specialist school in Sapporo, Japan.',
    courses: [],
    instructionNote: {
      text: 'Established in 1950 (succeeding Hokkaido Prefectural Women’s Medical College, founded 1945), Hokkaido Public University Corporation Sapporo Medical University is Hokkaido’s sole public medical university. Operating in central Sapporo near Nishi-18-chome Station alongside its Ministry-designated University Hospital, it teaches in Japanese across its School of Medicine (6-year MD plus MD-PhD track from Year 2) and School of Health Sciences (Nursing, Physical Therapy, Occupational Therapy) with graduate research schools.',
      sourceUrl: 'https://web.sapmed.ac.jp/jp/aboutus/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'School of Medicine & Graduate School of Medicine (incl. MD-PhD Programme)',
        specialization: 'medicine-health',
        sourceUrl: 'https://web.sapmed.ac.jp/jp/school/medicine/index.html',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Health Sciences (Nursing, Physical Therapy & Occupational Therapy)',
        specialization: 'medicine-health',
        sourceUrl: 'https://web.sapmed.ac.jp/jp/aboutus/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Candidates apply to the 6-year School of Medicine, 4-year School of Health Sciences (Nursing, Physical Therapy, Occupational Therapy), and graduate research programmes under Japanese-language entrance-examination handbooks published on web.sapmed.ac.jp.',
        sourceUrl: 'https://web.sapmed.ac.jp/jp/aboutus/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Sapporo Medical University — Institutional Profile, Hospital & 2022 Campus', url: 'https://web.sapmed.ac.jp/jp/aboutus/', readOn: '2026-12-13' },
      { label: 'Sapporo Medical University — School of Medicine 6-Year Curriculum', url: 'https://web.sapmed.ac.jp/jp/school/medicine/index.html', readOn: '2026-12-13' },
      { label: 'Sapporo Medical University — Official Website & Governance Notice', url: 'https://web.sapmed.ac.jp/jp/info/about.html', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ────────── RUSSIA & CIS (2 -> unlocks Bukhara, Uzbekistan) ────────────────────
  {
    id: 'bukhara-state-university',
    slug: 'bukhara-state-university',
    nameEn: 'Bukhara State University',
    type: 'public-university',
    category: 'public-university',
    region: 'russia',
    country: 'uzbekistan',
    city: 'Bukhara',
    admissionExams: [
      'Uzbekistan national university entrance testing (Bachelor’s) / state Master’s admissions & daraja.ilmiy.uz doctoral screening',
      'International applicant interviews & credential recognition (verify on buxdu.uz)',
    ],
    applicationPlatform:
      'Uzbekistan national higher-education admission portals, daraja.ilmiy.uz (doctoral admission) & Bukhara State University international office on buxdu.uz',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://buxdu.uz/en/about/',
    descriptionEn:
      'Bukhara State University is a public university in Bukhara, Uzbekistan.',
    courses: [],
    instructionNote: {
      text: 'Bukhara State University (BSU) is a multidisciplinary public university in Bukhara, Uzbekistan, teaching primarily in Uzbek and Russian alongside foreign-language faculties and joint international degree programmes across exact sciences and intelligent engineering technologies, natural sciences and agro-innovations, economics and tourism, law, public audit, philology, history, and sports and arts.',
      sourceUrl: 'https://buxdu.uz/en/about/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Research Institute of Exact Sciences and Intelligent Engineering Technologies',
        specialization: 'computing',
        sourceUrl: 'https://buxdu.uz/en/4-faculties/78/78-faculty-of-physics-mathematics-and-information-technologies/',
        readOn: '2026-12-13',
      },
      {
        name: 'Research Institute of Natural Sciences and Agro-Innovations',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://buxdu.uz/en/about/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Economics and Tourism & Faculty of Public Audit',
        specialization: 'business',
        sourceUrl: 'https://buxdu.uz/en/14-faculty-of-economics-and-tourism/91/91-faculty-of-economics-and-tourism/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://buxdu.uz/en/4-faculties/9102/9102-faculty-of-law/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Philology, Faculty of Foreign Languages, Faculty of History & Faculty of Sports and Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://buxdu.uz/en/about/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic Bachelor’s and Master’s seats are allocated through Uzbekistan’s national admission cycle (with grant redistribution governed by academic achievement), and 2027 doctoral candidates file via daraja.ilmiy.uz.',
        sourceUrl: 'https://buxdu.uz/en/about/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants pursuing regular or joint foreign-university degree tracks coordinate credential recognition and admission through BSU’s Department of International Cooperation on buxdu.uz.',
        sourceUrl: 'https://buxdu.uz/en/about/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Bukhara State University — Institutional Structure & 2027 Doctoral Admission', url: 'https://buxdu.uz/en/about/', readOn: '2026-12-13' },
      { label: 'Bukhara State University — Exact Sciences & Intelligent Engineering Technologies', url: 'https://buxdu.uz/en/4-faculties/78/78-faculty-of-physics-mathematics-and-information-technologies/', readOn: '2026-12-13' },
      { label: 'Bukhara State University — Faculty of Economics and Tourism', url: 'https://buxdu.uz/en/14-faculty-of-economics-and-tourism/91/91-faculty-of-economics-and-tourism/', readOn: '2026-12-13' },
      { label: 'Bukhara State University — Faculty of Law', url: 'https://buxdu.uz/en/4-faculties/9102/9102-faculty-of-law/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'bukhara-state-pedagogical-institute',
    slug: 'bukhara-state-pedagogical-institute',
    nameEn: 'Bukhara State Pedagogical Institute',
    type: 'public-university',
    category: 'public-university',
    region: 'russia',
    country: 'uzbekistan',
    city: 'Bukhara',
    admissionExams: [
      'Uzbekistan national university entrance testing (Bachelor’s) & state Master’s / PhD-DSc doctoral entrance examinations',
      'International applicant interviews & credential recognition (verify on buxdpi.uz)',
    ],
    applicationPlatform:
      'Uzbekistan national higher-education admission system, HEMIS student portal & Bukhara State Pedagogical Institute admissions on buxdpi.uz/en/',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://buxdpi.uz/en/',
    descriptionEn:
      'Bukhara State Pedagogical Institute is a public university in Bukhara, Uzbekistan.',
    courses: [],
    instructionNote: {
      text: 'Bukhara State Pedagogical Institute (BuxDPI) is a public teacher-training and educational-sciences higher education institution in Bukhara, Uzbekistan, operating primarily in Uzbek and Russian with English-language methodology departments across six faculties covering exact and natural sciences, preschool and primary education, pedagogy and social sciences, languages, physical culture, and pre-conscription military education, plus Master’s, Basic Doctoral (PhD), and Doctoral (DSc) tracks.',
      sourceUrl: 'https://buxdpi.uz/en/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Faculty of Preschool and Primary Education & Faculty of Pedagogy and Social Sciences',
        specialization: 'education',
        sourceUrl: 'https://buxdpi.uz/en/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Exact and Natural Sciences (Mathematics & Informatics, Physics, Chemistry, Biology & Geography)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://buxdpi.uz/en/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Languages (Uzbek, Russian & English Language and Literature / Methodology)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://buxdpi.uz/en/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Physical Culture',
        specialization: 'social-sciences',
        sourceUrl: 'https://buxdpi.uz/en/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic Bachelor’s and Master’s students apply under Uzbekistan’s state admission cycle and 2026/2027 educational grant competition on buxdpi.uz/en/, while 2027 PhD and DSc doctoral applicants follow published OAK entrance-exam syllabi.',
        sourceUrl: 'https://buxdpi.uz/en/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants coordinate language availability, foreign-diploma verification, and student-residence steps through BuxDPI’s International Cooperation Department and Registrar’s Office.',
        sourceUrl: 'https://buxdpi.uz/en/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Bukhara State Pedagogical Institute — Official Portal, Six Faculties, Grants & 2027 PhD/DSc', url: 'https://buxdpi.uz/en/', readOn: '2026-12-13' },
      { label: 'Bukhara State Pedagogical Institute — Institutional Structure & Administration', url: 'https://buxdpi.uz/en/structure/department/7cb4d906-4780-4639-b6cf-2d758333e7d3/detail', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ─────────────────── INDIA (2 -> unlocks Dhanbad, Jharkhand) ────────────────────
  {
    id: 'bit-sindri',
    slug: 'bit-sindri',
    nameEn: 'BIT Sindri',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    region: 'india',
    country: 'india',
    state: 'Jharkhand',
    city: 'Dhanbad',
    control: 'public',
    admissionExams: [
      'JCECEB Jharkhand Combined Entrance Competitive Examination counselling (B.Tech 1st Sem & 3rd Sem Lateral Entry)',
      'GATE (preferred for AICTE/Govt stipend) or BIT Sindri written test / interview (M.Tech & Ph.D. Engineering)',
    ],
    applicationPlatform:
      'Jharkhand Combined Entrance Competitive Examination Board (JCECEB) counselling for B.Tech and Lateral Entry; BIT Sindri direct institute applications for M.Tech and Ph.D.',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.bitsindri.ac.in/admission-procedure/',
    descriptionEn:
      'BIT Sindri is an institute of technology in Dhanbad, Jharkhand, India.',
    courses: [],
    instructionNote: {
      text: 'A Government of Jharkhand public engineering institute in Sindri, Dhanbad, BIT Sindri teaches in English across ten engineering and technology departments (Mechanical, Production & Industrial, Electrical, Metallurgical, Chemical, Civil, Electronics & Communication, Mining, Computer Science & Engineering, and Information Technology) plus Physics, Chemistry, Mathematics, Geology, and Humanities, awarding B.Tech, M.Tech, and Ph.D. degrees.',
      sourceUrl: 'https://www.bitsindri.ac.in/admission-procedure/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Mechanical, Production & Industrial, Electrical, Metallurgical, Chemical, Civil, ECE & Mining Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.bitsindri.ac.in/admission-procedure/',
        readOn: '2026-12-13',
      },
      {
        name: 'Computer Science & Engineering and Information Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.bitsindri.ac.in/admission-procedure/',
        readOn: '2026-12-13',
      },
      {
        name: 'Departments of Physics, Chemistry & Geology',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.bitsindri.ac.in/admission-procedure/',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.bitsindri.ac.in/admission-procedure/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'All B.Tech seats and 10% diploma Lateral Entry seats (3rd semester) are filled via JCECEB Ranchi counselling; M.Tech and Ph.D. (Engineering) candidates apply directly to BIT Sindri with 60% marks/CGPA (55% SC/ST) and institute written test/interview (valid GATE holders receive AICTE/Government stipend priority).',
        sourceUrl: 'https://www.bitsindri.ac.in/admission-procedure/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'BIT Sindri — B.Tech, Lateral Entry, M.Tech & Ph.D. Admission Procedure', url: 'https://www.bitsindri.ac.in/admission-procedure/', readOn: '2026-12-13' },
      { label: 'BIT Sindri — Admissions & JCECEB 2026–27 Counselling Notices', url: 'https://www.bitsindri.ac.in/admission/', readOn: '2026-12-13' },
      { label: 'BIT Sindri — B.Tech & M.Tech Fee Structure (incl. Session 2026–27)', url: 'https://www.bitsindri.ac.in/fee-structure/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'binod-bihari-mahto-koyalanchal-university',
    slug: 'binod-bihari-mahto-koyalanchal-university',
    nameEn: 'Binod Bihari Mahto Koyalanchal University',
    type: 'public-university',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Jharkhand',
    city: 'Dhanbad',
    admissionExams: [
      'University UG & PG eligibility criteria (B.Sc/B.Com Honours prerequisites for M.Sc and M.Com departments)',
      'UGC NET (or equivalent NET qualification) or BBMKU Ph.D. Entrance Test (doctoral admissions)',
    ],
    applicationPlatform:
      'Binod Bihari Mahto Koyalanchal University (BBMKU) official admission notifications on bbmku.ac.in',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://bbmku.ac.in/about',
    descriptionEn:
      'Binod Bihari Mahto Koyalanchal University is a public university in Dhanbad, Jharkhand, India.',
    courses: [],
    instructionNote: {
      text: 'Established by Government of Jharkhand Gazette Notification No. 216 (11 April 2017) with its headquarters in Dhanbad, Binod Bihari Mahto Koyalanchal University (BBMKU) enrols over 30,000 students annually across 28 postgraduate departments plus 13 constituent colleges, 23 affiliated colleges, 23 B.Ed. colleges, 3 law colleges, 2 nursing colleges, 1 medical college, and 1 pharmacy college spanning Dhanbad and Bokaro districts, with instruction in English and Hindi.',
      sourceUrl: 'https://bbmku.ac.in/about',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Faculty of Science (Chemistry, Physics, Geology, Life Science, Botany, Environmental Science & Disaster Management)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://bbmku.ac.in/faculty_details/Science',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of Mathematics (Faculty of Science)',
        specialization: 'mathematics',
        sourceUrl: 'https://bbmku.ac.in/faculty_details/Science',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Commerce & Management (M.Com & Management)',
        specialization: 'business',
        sourceUrl: 'https://bbmku.ac.in/faculty_details/Commerce',
        readOn: '2026-12-13',
      },
      {
        name: 'Affiliated Education (23 B.Ed.), Law (3), Medical (1), Nursing (2) & Pharmacy (1) Colleges',
        specialization: 'education',
        sourceUrl: 'https://bbmku.ac.in/about',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Prospective UG, PG (2-year / 4-semester M.Sc and M.Com programmes requiring matching Honours bachelor’s degrees), and Ph.D. candidates (via NET or university Ph.D. Entrance Test) follow admission notifications published on bbmku.ac.in.',
        sourceUrl: 'https://bbmku.ac.in/faculty_details/Science',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'BBMKU Dhanbad — About University, Gazette Notification 2017 & College Network', url: 'https://bbmku.ac.in/about', readOn: '2026-12-13' },
      { label: 'BBMKU Dhanbad — Faculty of Science M.Sc Intakes & Ph.D. Criteria', url: 'https://bbmku.ac.in/faculty_details/Science', readOn: '2026-12-13' },
      { label: 'BBMKU Dhanbad — Faculty of Commerce & Management M.Com Intake & Ph.D. Criteria', url: 'https://bbmku.ac.in/faculty_details/Commerce', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
];
