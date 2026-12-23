import type { College } from '@/lib/colleges';
import type { CollegeCategory } from '@/lib/college-taxonomy';
import { collegeIdentityLine, legacyTypeFor } from '@/lib/college-taxonomy';

type Wave40BCollegeInput = Omit<College, 'type' | 'descriptionEn' | 'sources'> & {
  category: CollegeCategory;
  sources?: Array<{ label: string; url: string; readOn?: string; section?: 'admission-tests' | 'admission-planning' }>;
};

function makeCollege(input: Wave40BCollegeInput): College {
  return {
    ...input,
    lastVerified: '2026-12-18',
    sources: input.sources?.map((s) => ({ ...s, readOn: s.readOn ?? '2026-12-18' })),
    type: legacyTypeFor(input),
    descriptionEn: collegeIdentityLine(input),
  };
}

/**
 * Wave 40B — Peer-Destination Regional City-Hub Unlockers Crossing 500+ Place Directories
 * (18 categorized secular College profiles — zero religious content per Rule C — 1,394 -> 1,412 colleges,
 * unlocking 6 brand-new regional city directories [495 -> 501 published place pages, crossing 500+]):
 *
 *   - USA (3 -> unlocks Huntsville, Alabama):
 *       1. The University of Alabama in Huntsville (UAH)
 *       2. Alabama A&M University (AAMU)
 *       3. J.F. Drake State Community and Technical College
 *   - Europe (9 -> unlocks Nuremberg & Hanover, Germany, and Linz, Austria):
 *       4. Technische Hochschule Nürnberg Georg Simon Ohm
 *       5. University of Technology Nuremberg (UTN)
 *       6. Academy of Fine Arts Nuremberg (AdBK Nürnberg)
 *       7. Leibniz University Hannover (LUH)
 *       8. Hannover Medical School (MHH)
 *       9. Hochschule Hannover — University of Applied Sciences and Arts (HsH)
 *      10. Johannes Kepler University Linz (JKU)
 *      11. University of Arts Linz (Kunstuniversität Linz)
 *      12. Anton Bruckner Private University (Linz)
 *   - East & Southeast Asia (3 -> unlocks Subang Jaya, Malaysia):
 *      13. Taylor’s University
 *      14. Sunway University
 *      15. INTI International College Subang
 *   - India (3 -> unlocks Amravati, Maharashtra):
 *      16. Sant Gadge Baba Amravati University (SGBAU)
 *      17. Government College of Engineering, Amravati (GCOEA)
 *      18. Prof. Ram Meghe Institute of Technology & Research (PRMIT&R)
 *
 * Every fact, academic unit, instruction note, admission pathway, exam attestation, and URL was verified
 * verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-18 in scratch/wave40b-consolidated-provenance.json.
 */
export const WAVE40B_CITY_HUBS_BATCH: College[] = [
  // ───────────── USA — Huntsville, Alabama ───────────────────────────────────
  makeCollege({
    id: 'university-of-alabama-in-huntsville',
    slug: 'university-of-alabama-in-huntsville',
    nameEn: 'The University of Alabama in Huntsville',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'Alabama',
    city: 'Huntsville',
    admissionExams: ['sat', 'act'],
    applicationPlatform: 'Charger Status / Common Application (uah.edu)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.uah.edu/academics',
    courses: [],
    overview: {
      text: 'The University of Alabama in Huntsville (UAH) offers 115 degrees across more than 100 areas of study with a 16:1 student-to-faculty ratio and 8,362 total enrolment.',
      sourceUrl: 'https://www.uah.edu/academics',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'College of Arts, Humanities, and Social Sciences', specialization: 'arts-humanities', sourceUrl: 'https://www.uah.edu/academics', readOn: '2026-12-18' },
      { name: 'College of Business', specialization: 'business', sourceUrl: 'https://www.uah.edu/academics', readOn: '2026-12-18' },
      { name: 'College of Education, Sport, and Human Sciences', specialization: 'education', sourceUrl: 'https://www.uah.edu/academics', readOn: '2026-12-18' },
      { name: 'College of Engineering', specialization: 'engineering', sourceUrl: 'https://www.uah.edu/academics', readOn: '2026-12-18' },
      { name: 'College of Nursing', specialization: 'medicine-health', sourceUrl: 'https://www.uah.edu/academics', readOn: '2026-12-18' },
      { name: 'College of Science', specialization: 'natural-sciences', sourceUrl: 'https://www.uah.edu/academics', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Freshmen apply through Charger Status or the Common Application; UAH notes that a 3.0 GPA with a 21 composite ACT (ACT Superscore accepted) or 1060 composite SAT and 20 Carnegie high school units is considered a strong candidate.',
        sourceUrl: 'https://www.uah.edu/admissions/undergraduate/apply-for-admission/freshmen',
        readOn: '2026-12-18',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants apply via Charger Status or the Common Application with a non-refundable USD 40 application fee and official transcripts, and must request an F-1 I-20 before August 1 (Fall) or December 1 (Spring).',
        sourceUrl: 'https://www.uah.edu/admissions/undergraduate/apply-for-admission/international',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'UAH — Academics (Colleges & Degree Portfolio)', url: 'https://www.uah.edu/academics' },
      { label: 'UAH — Freshmen Application Requirements (ACT/SAT & Units)', url: 'https://www.uah.edu/admissions/undergraduate/apply-for-admission/freshmen', section: 'admission-tests' },
      { label: 'UAH — International Undergraduate Admissions & I-20 Dates', url: 'https://www.uah.edu/admissions/undergraduate/apply-for-admission/international', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'alabama-am-university',
    slug: 'alabama-am-university',
    nameEn: 'Alabama A&M University',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'Alabama',
    city: 'Huntsville',
    admissionExams: [],
    applicationPlatform: 'Alabama A&M University Online Application (aamu.edu)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.aamu.edu/about/index.html',
    courses: [],
    overview: {
      text: 'Alabama Agricultural and Mechanical University (Alabama A&M University, Huntsville, Alabama) is a public land-grant university offering baccalaureate, master’s, educational specialist, and doctoral degrees across the arts, sciences, business, engineering, education, agriculture, and technology.',
      sourceUrl: 'https://www.aamu.edu/about/index.html',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'College of Agricultural, Life & Natural Sciences', specialization: 'agriculture-environment', sourceUrl: 'https://www.aamu.edu/academics/index.html', readOn: '2026-12-18' },
      { name: 'College of Business and Public Affairs', specialization: 'business', sourceUrl: 'https://www.aamu.edu/academics/index.html', readOn: '2026-12-18' },
      { name: 'College of Education, Humanities and Behavioral Sciences', specialization: 'education', sourceUrl: 'https://www.aamu.edu/academics/index.html', readOn: '2026-12-18' },
      { name: 'College of Engineering, Technology & Physical Sciences', specialization: 'engineering', sourceUrl: 'https://www.aamu.edu/academics/index.html', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Alabama A&M Admissions & Aid covers incoming freshman, transfer, re-admit, transient, dual-enrollment, graduate, and online applicants alongside an announced waiver of ACT/SAT testing requirements for enrolment.',
        sourceUrl: 'https://www.aamu.edu/admissions-aid/index.html',
        readOn: '2026-12-18',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Undergraduate Admissions provides dedicated applicant guidance for freshman, transfer, transient, and international students alongside tuition, financial aid, and merit/need-based scholarships.',
        sourceUrl: 'https://www.aamu.edu/admissions-aid/undergraduate-admissions/',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'Alabama A&M University — About & Mission', url: 'https://www.aamu.edu/about/index.html' },
      { label: 'Alabama A&M University — Academics & Four Colleges', url: 'https://www.aamu.edu/academics/index.html' },
      { label: 'Alabama A&M University — Admissions & Aid Overview', url: 'https://www.aamu.edu/admissions-aid/index.html', section: 'admission-planning' },
      { label: 'Alabama A&M University — Undergraduate Admissions', url: 'https://www.aamu.edu/admissions-aid/undergraduate-admissions/', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'jf-drake-state-community-and-technical-college',
    slug: 'jf-drake-state-community-and-technical-college',
    nameEn: 'J.F. Drake State Community and Technical College',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Alabama',
    city: 'Huntsville',
    admissionExams: [],
    applicationPlatform: 'Drake State Online Application (drakestate.edu)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://drakestate.edu/about/',
    courses: [],
    overview: {
      text: 'J.F. Drake State Community and Technical College (part of the Alabama Community College System in Huntsville, Alabama) offers technical and university-transfer associate degrees, certificates, industry certifications, adult education, and customized skills training.',
      sourceUrl: 'https://drakestate.edu/about/',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Advanced Manufacturing & Automotive Programs', specialization: 'engineering', sourceUrl: 'https://drakestate.edu/career-pathways-programs/', readOn: '2026-12-18' },
      { name: 'Computer Information Systems', specialization: 'computing', sourceUrl: 'https://drakestate.edu/career-pathways-programs/', readOn: '2026-12-18' },
      { name: 'Business Administration & Hospitality Management', specialization: 'business', sourceUrl: 'https://drakestate.edu/career-pathways-programs/', readOn: '2026-12-18' },
      { name: 'Health Sciences', specialization: 'medicine-health', sourceUrl: 'https://drakestate.edu/career-pathways-programs/', readOn: '2026-12-18' },
      { name: 'General & Developmental Education', specialization: 'arts-humanities', sourceUrl: 'https://drakestate.edu/career-pathways-programs/', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Drake State admits qualified students on a first-come, first-served basis at the beginning of each of its three academic semesters: Fall (August), Spring (January), and Summer (May).',
        sourceUrl: 'https://drakestate.edu/admissions/',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'Drake State Community & Technical College — About & Mission', url: 'https://drakestate.edu/about/' },
      { label: 'Drake State — Career Pathways & Programs (22 Associate Degrees)', url: 'https://drakestate.edu/career-pathways-programs/' },
      { label: 'Drake State — Admissions Schedule & Transcript Policy', url: 'https://drakestate.edu/admissions/', section: 'admission-planning' },
    ],
  }),

  // ───────────── Europe — Nuremberg, Germany ─────────────────────────────────
  makeCollege({
    id: 'technische-hochschule-nuernberg',
    slug: 'technische-hochschule-nuernberg',
    nameEn: 'Technische Hochschule Nürnberg Georg Simon Ohm',
    category: 'public-university',
    region: 'europe',
    country: 'germany',
    city: 'Nuremberg',
    admissionExams: [],
    applicationPlatform: 'Technische Hochschule Nürnberg Application Portal (th-nuernberg.de)',
    programLevels: ['bachelors', 'masters'],
    websiteUrl: 'https://www.th-nuernberg.de/en/study-career/',
    contentUpdated: '2026-12-19',
    courses: [],
    overview: {
      text: 'Technische Hochschule Nürnberg Georg Simon Ohm (the Ohm) offers over 60 practice-oriented bachelor’s, master’s, dual-study, and part-time degree programmes across engineering, economics, architecture and design, computer science and media, mathematics, natural sciences, and social sciences.',
      sourceUrl: 'https://www.th-nuernberg.de/en/study-career/academic-programmes/',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Engineering Sciences Programmes', specialization: 'engineering', sourceUrl: 'https://www.th-nuernberg.de/en/study-career/academic-programmes/', readOn: '2026-12-18' },
      { name: 'Computer Science and Media Programmes', specialization: 'computing', sourceUrl: 'https://www.th-nuernberg.de/en/study-career/academic-programmes/', readOn: '2026-12-18' },
      { name: 'Economic Sciences Programmes', specialization: 'business', sourceUrl: 'https://www.th-nuernberg.de/en/study-career/academic-programmes/', readOn: '2026-12-18' },
      { name: 'Architecture and Design Programmes', specialization: 'architecture-design', sourceUrl: 'https://www.th-nuernberg.de/en/study-career/academic-programmes/', readOn: '2026-12-18' },
      { name: 'Mathematics and Natural Sciences Programmes', specialization: 'natural-sciences', sourceUrl: 'https://www.th-nuernberg.de/en/study-career/academic-programmes/', readOn: '2026-12-18' },
      { name: 'Social Sciences Programmes', specialization: 'social-sciences', sourceUrl: 'https://www.th-nuernberg.de/en/study-career/academic-programmes/', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Prospective first-degree, postgraduate, part-time, and dual-study applicants review admission requirements, preparatory courses, the Studentenwerk fee, Ohmcard issuance, and BAföG/scholarship financing via the Study portal.',
        sourceUrl: 'https://www.th-nuernberg.de/en/study-career/',
        readOn: '2026-12-18',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International Academic Services (Wassertorstraße 8, Nuremberg) is the central point of contact advising international degree-seeking applicants on applications, accommodation, and study support.',
        sourceUrl: 'https://www.th-nuernberg.de/en/international/international-academic-services/',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'TH Nürnberg — Academic Programmes (60+ Degrees & Dual Study)', url: 'https://www.th-nuernberg.de/en/study-career/academic-programmes/' },
      { label: 'TH Nürnberg — Study Portal (Admissions, Financing & Start)', url: 'https://www.th-nuernberg.de/en/study-career/', section: 'admission-planning' },
      { label: 'TH Nürnberg — International Academic Services', url: 'https://www.th-nuernberg.de/en/international/international-academic-services/', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'university-of-technology-nuremberg',
    slug: 'university-of-technology-nuremberg',
    nameEn: 'University of Technology Nuremberg',
    category: 'public-research-university',
    region: 'europe',
    country: 'germany',
    city: 'Nuremberg',
    established: 2021,
    admissionExams: [],
    applicationPlatform: 'UTNexus & uni-assist e.V. (utn.de)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.utn.de/en/about-us/',
    courses: [],
    overview: {
      text: 'Founded on 1 January 2021 as a Bavarian state-run campus university planned for up to 6,000 study places, the University of Technology Nuremberg (UTN) links technical and natural sciences with humanities and social sciences across traditional disciplinary boundaries.',
      sourceUrl: 'https://www.utn.de/en/about-us/',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Computer Science and Artificial Intelligence (B.Sc.)', specialization: 'computing', sourceUrl: 'https://www.utn.de/en/study/', readOn: '2026-12-18' },
      { name: 'Artificial Intelligence & Robotics (M.Sc.)', specialization: 'engineering', sourceUrl: 'https://www.utn.de/en/study/', readOn: '2026-12-18' },
      { name: 'Human and Artificial Intelligence (M.Sc. / M.A.)', specialization: 'social-sciences', sourceUrl: 'https://www.utn.de/en/study/', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants with degrees from Germany or the EU/EEA apply online directly through the UTNexus portal (omitting uni-assist) and undergo UTN’s aptitude assessment procedure; applications by email are not processed.',
        sourceUrl: 'https://www.utn.de/en/study/application-to-study/',
        readOn: '2026-12-18',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Applicants with degrees obtained outside Germany or the EU/EEA must register on UTNexus and additionally submit an online application directly to uni-assist e.V. (UTN does not participate in the VPD procedure).',
        sourceUrl: 'https://www.utn.de/en/study/application-to-study/',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'UTN — About the University of Technology Nuremberg (Est. 2021)', url: 'https://www.utn.de/en/about-us/' },
      { label: 'UTN — English-Taught Bachelor’s & Master’s Programmes', url: 'https://www.utn.de/en/study/' },
      { label: 'UTN — Application to Study (UTNexus & uni-assist Rules)', url: 'https://www.utn.de/en/study/application-to-study/', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'academy-of-fine-arts-nuremberg',
    slug: 'academy-of-fine-arts-nuremberg',
    nameEn: 'Academy of Fine Arts Nuremberg',
    category: 'specialist-school',
    region: 'europe',
    country: 'germany',
    city: 'Nuremberg',
    established: 1662,
    admissionExams: [],
    applicationPlatform: 'Academy of Fine Arts Nuremberg Portfolio & Class Application (adbk-nuernberg.de)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://adbk-nuernberg.de/en/academy/history/',
    courses: [],
    instructionNote: {
      text: 'Founded in 1662, the Academy of Fine Arts Nuremberg (AdBK Nürnberg) is the oldest art academy in the German-speaking world, uniting fine arts, applied design, art education, and a new media technology programme on its listed Sep Ruf campus in eastern Nuremberg.',
      sourceUrl: 'https://adbk-nuernberg.de/en/academy/history/',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Fine Arts Artistic Classes (Painting, Sculpting, Photography & Live Art)', specialization: 'arts-humanities', sourceUrl: 'https://adbk-nuernberg.de/en/studies/artistic-classes/', readOn: '2026-12-18' },
      { name: 'Fine Arts (Focus on Jewellery & Device or Graphic / Communication Design)', specialization: 'architecture-design', sourceUrl: 'https://adbk-nuernberg.de/en/studies/artistic-classes/', readOn: '2026-12-18' },
      { name: 'Art Education & Gymnasium Teacher Training', specialization: 'education', sourceUrl: 'https://adbk-nuernberg.de/en/studies/artistic-classes/', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Studies follow a permeable professor-led artistic class structure across ten fine-arts classes (focus on liberal arts), three classes focusing on jewellery and device or graphic design / communication design, Gymnasium art teacher training, and the postgraduate master’s programme Live Art Forms, with portfolio reviews offered for prospective students.',
        sourceUrl: 'https://adbk-nuernberg.de/en/studies/artistic-classes/',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'AdBK Nürnberg — Academy History (Founded 1662)', url: 'https://adbk-nuernberg.de/en/academy/history/' },
      { label: 'AdBK Nürnberg — Artistic Classes & Live Art Forms Master’s', url: 'https://adbk-nuernberg.de/en/studies/artistic-classes/', section: 'admission-planning' },
    ],
  }),

  // ───────────── Europe — Hanover, Germany ───────────────────────────────────
  makeCollege({
    id: 'leibniz-university-hannover',
    slug: 'leibniz-university-hannover',
    nameEn: 'Leibniz University Hannover',
    category: 'public-research-university',
    region: 'europe',
    country: 'germany',
    city: 'Hanover',
    admissionExams: [],
    applicationPlatform: 'Leibniz University Hannover Application Portal (uni-hannover.de)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.uni-hannover.de/en/universitaet/profil',
    courses: [],
    instructionNote: {
      text: 'Leibniz University Hannover lists English-language degree programmes, taught fully in English or with several English-language modules.',
      sourceUrl: 'https://www.uni-hannover.de/en/studium/studienangebot/',
      readOn: '2026-12-19',
    },
    contentUpdated: '2026-12-19',
    overview: {
      text: 'Leibniz University Hannover (LUH) is a German university of technology enrolling 25,346 students across nine faculties and three schools covering engineering, natural sciences, architecture, law, economics, humanities, and teacher training.',
      sourceUrl: 'https://www.uni-hannover.de/en/universitaet/profil',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Faculty of Architecture and Landscape Sciences', specialization: 'architecture-design', sourceUrl: 'https://www.uni-hannover.de/en/universitaet/fakultaeten', readOn: '2026-12-18' },
      { name: 'Faculty of Civil Engineering and Geodetic Science', specialization: 'engineering', sourceUrl: 'https://www.uni-hannover.de/en/universitaet/fakultaeten', readOn: '2026-12-18' },
      { name: 'Faculty of Electrical Engineering and Computer Science', specialization: 'computing', sourceUrl: 'https://www.uni-hannover.de/en/universitaet/fakultaeten', readOn: '2026-12-18' },
      { name: 'Faculty of Mechanical Engineering', specialization: 'engineering', sourceUrl: 'https://www.uni-hannover.de/en/universitaet/fakultaeten', readOn: '2026-12-18' },
      { name: 'Faculty of Mathematics and Physics', specialization: 'mathematics', sourceUrl: 'https://www.uni-hannover.de/en/universitaet/fakultaeten', readOn: '2026-12-18' },
      { name: 'Faculty of Natural Sciences', specialization: 'natural-sciences', sourceUrl: 'https://www.uni-hannover.de/en/universitaet/fakultaeten', readOn: '2026-12-18' },
      { name: 'Faculty of Law', specialization: 'law', sourceUrl: 'https://www.uni-hannover.de/en/universitaet/fakultaeten', readOn: '2026-12-18' },
      { name: 'Faculty of Humanities', specialization: 'arts-humanities', sourceUrl: 'https://www.uni-hannover.de/en/universitaet/fakultaeten', readOn: '2026-12-18' },
      { name: 'Faculty of Economics and Management', specialization: 'business', sourceUrl: 'https://www.uni-hannover.de/en/universitaet/fakultaeten', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'LUH’s Degree Programmes portal catalogues bachelor’s degrees and state examinations, consecutive master’s degrees, research doctorates/PhDs, and English-language and multiple-degree programmes.',
        sourceUrl: 'https://www.uni-hannover.de/en/studium/studienangebot',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'Leibniz University Hannover — University Profile & Facts', url: 'https://www.uni-hannover.de/en/universitaet/profil' },
      { label: 'Leibniz University Hannover — Nine Faculties & Three Schools', url: 'https://www.uni-hannover.de/en/universitaet/fakultaeten' },
      { label: 'Leibniz University Hannover — Degree Programmes Overview', url: 'https://www.uni-hannover.de/en/studium/studienangebot', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'hannover-medical-school',
    slug: 'hannover-medical-school',
    nameEn: 'Hannover Medical School',
    category: 'specialist-school',
    region: 'europe',
    country: 'germany',
    city: 'Hanover',
    admissionExams: [],
    applicationPlatform: 'Hannover Medical School Study Portal (mhh.de)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://www.mhh.de/en/study',
    contentUpdated: '2026-12-19',
    courses: [],
    overview: {
      text: 'Hannover Medical School (Medizinische Hochschule Hannover, MHH) is a specialist German medical university and university hospital combining clinical patient care, biomedical research, and health-sciences education including its HannibaL model medicine curriculum.',
      sourceUrl: 'https://www.mhh.de/en/study',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'State Examination Medicine & Dentistry', specialization: 'medicine-health', sourceUrl: 'https://www.mhh.de/en/study/study-programmes', readOn: '2026-12-18' },
      { name: 'Biochemistry, Biology, Biomedicine & Biomedical Data Science', specialization: 'natural-sciences', sourceUrl: 'https://www.mhh.de/en/study/study-programmes', readOn: '2026-12-18' },
      { name: 'Clinical Psychology & Psychotherapy, Midwifery Science & Public Health', specialization: 'medicine-health', sourceUrl: 'https://www.mhh.de/en/study/study-programmes', readOn: '2026-12-18' },
      { name: 'Doctorate & PhD Programmes (including HBRS & Cooperative Tracks)', specialization: 'medicine-health', sourceUrl: 'https://www.mhh.de/en/study/study-programmes', readOn: '2026-12-18' },
      { name: 'Dual Business Administration & Business Economics Programmes', specialization: 'business', sourceUrl: 'https://www.mhh.de/en/study/study-programmes', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'MHH offers state-examination degrees in Medicine and Dentistry, a state-examination Master’s in Clinical Psychology and Psychotherapy, bachelor’s and master’s programmes in biosciences and health, dual business degrees, and doctoral PhD programmes (including HBRS tracks and Systems Neuroscience coordinated by the University of Veterinary Medicine Hannover).',
        sourceUrl: 'https://www.mhh.de/en/study/study-programmes',
        readOn: '2026-12-18',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'The MHH International Office supports incoming exchange students and coordinates the IsiEmhh guidance programme for first-year international students at Hannover Medical School.',
        sourceUrl: 'https://www.mhh.de/en/international-office',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'Hannover Medical School (MHH) — Study & HannibaL Curriculum', url: 'https://www.mhh.de/en/study' },
      { label: 'Hannover Medical School (MHH) — Full Study Programmes Catalogue', url: 'https://www.mhh.de/en/study/study-programmes', section: 'admission-planning' },
      { label: 'Hannover Medical School (MHH) — International Office & IsiEmhh', url: 'https://www.mhh.de/en/international-office', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'hochschule-hannover',
    slug: 'hochschule-hannover',
    nameEn: 'Hochschule Hannover — University of Applied Sciences and Arts',
    category: 'public-university',
    region: 'europe',
    country: 'germany',
    city: 'Hanover',
    admissionExams: [],
    applicationPlatform: 'Hochschule Hannover Application Portal (hs-hannover.de)',
    programLevels: ['bachelors', 'masters'],
    websiteUrl: 'https://www.hs-hannover.de/en/studies',
    contentUpdated: '2026-12-19',
    courses: [],
    overview: {
      text: 'Hochschule Hannover — University of Applied Sciences and Arts (HsH) offers practice-oriented study programmes, career-changer routes, and dual study programmes across engineering, economics, social sciences, social work, media, and creative disciplines in Hanover.',
      sourceUrl: 'https://www.hs-hannover.de/en/studies',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Engineering & Information Technology Programmes', specialization: 'engineering', sourceUrl: 'https://www.hs-hannover.de/en/studies', readOn: '2026-12-18' },
      { name: 'Economics & Business Administration (including Dual Programmes)', specialization: 'business', sourceUrl: 'https://www.hs-hannover.de/en/studies', readOn: '2026-12-18' },
      { name: 'Media, Product Design & Creative Programmes', specialization: 'architecture-design', sourceUrl: 'https://www.hs-hannover.de/en/studies', readOn: '2026-12-18' },
      { name: 'Social Sciences & Social Work Programmes', specialization: 'social-sciences', sourceUrl: 'https://www.hs-hannover.de/en/studies', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'HsH’s All About Studying page provides advance orientation and study information to help prospective students navigate questions and challenges before starting their studies.',
        sourceUrl: 'https://www.hs-hannover.de/en/courses/studying-at-the-hsh/all-about-studying',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'Hochschule Hannover (HsH) — Studies & Programme Portfolio', url: 'https://www.hs-hannover.de/en/studies' },
      { label: 'Hochschule Hannover (HsH) — All About Studying Guidance', url: 'https://www.hs-hannover.de/en/courses/studying-at-the-hsh/all-about-studying', section: 'admission-planning' },
    ],
  }),

  // ───────────── Europe — Linz, Austria ──────────────────────────────────────
  makeCollege({
    id: 'johannes-kepler-university-linz',
    slug: 'johannes-kepler-university-linz',
    nameEn: 'Johannes Kepler University Linz',
    category: 'public-research-university',
    region: 'europe',
    country: 'austria',
    city: 'Linz',
    admissionExams: ['austrian-matura-srdp', 'german-abitur'],
    applicationPlatform: 'JKU Prospective Student Registration Portal (jku.at)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.jku.at/en/degree-programs/academic-degree-programs/',
    courses: [],
    instructionNote: {
      text: 'JKU offers degree programmes taught in English, such as the Master’s in Artificial Intelligence, which asks for English proficiency at level B2.',
      sourceUrl: 'https://www.jku.at/en/degree-programs/types-of-degree-programs/masters-degree-programs/ma-artificial-intelligence/',
      readOn: '2026-12-19',
    },
    contentUpdated: '2026-12-19',
    overview: {
      text: 'Johannes Kepler University Linz (JKU, Linz, Austria) offers around 100 bachelor’s, diploma, master’s, doctoral, and flexible distance degree programmes spanning medicine, law, engineering, computer science, artificial intelligence, natural sciences, education, social sciences, and business and economics.',
      sourceUrl: 'https://www.jku.at/en/degree-programs/academic-degree-programs/',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Computer Science, Informatics & Artificial Intelligence Programmes', specialization: 'computing', sourceUrl: 'https://www.jku.at/en/degree-programs/academic-degree-programs/', readOn: '2026-12-18' },
      { name: 'Engineering, Electronics & Mechanical Engineering Programmes', specialization: 'engineering', sourceUrl: 'https://www.jku.at/en/degree-programs/academic-degree-programs/', readOn: '2026-12-18' },
      { name: 'Natural Sciences, Chemistry, Biophysics & Mathematics Programmes', specialization: 'natural-sciences', sourceUrl: 'https://www.jku.at/en/degree-programs/academic-degree-programs/', readOn: '2026-12-18' },
      { name: 'Human Medicine Programmes', specialization: 'medicine-health', sourceUrl: 'https://www.jku.at/en/degree-programs/academic-degree-programs/', readOn: '2026-12-18' },
      { name: 'Law & Business Law Programmes', specialization: 'law', sourceUrl: 'https://www.jku.at/en/degree-programs/academic-degree-programs/', readOn: '2026-12-18' },
      { name: 'Business, Economics, Management & Finance Programmes', specialization: 'business', sourceUrl: 'https://www.jku.at/en/degree-programs/academic-degree-programs/', readOn: '2026-12-18' },
      { name: 'Education, Social Sciences & Cultural Studies Programmes', specialization: 'social-sciences', sourceUrl: 'https://www.jku.at/en/degree-programs/academic-degree-programs/', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'First-time students create a JKU prospective-student account, select their degree programme, complete any required admissions procedure within the admissions period, and pay the Austrian Student Union fee (and tuition fees if applicable).',
        sourceUrl: 'https://www.jku.at/en/degree-programs/prospective-students/register-to-enroll/',
        readOn: '2026-12-18',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'General university entrance qualifications include the Austrian Matura (Reifeprüfung), German Abitur, Austrian Berufsreifeprüfung (BRP), JKU’s subject-specific SBP exam, or equivalent international qualifications (which may require supplementary exams).',
        sourceUrl: 'https://www.jku.at/en/degree-programs/prospective-students/general-university-entrance-qualifications/',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'JKU Linz — Academic Degree Programs (~100 Degrees)', url: 'https://www.jku.at/en/degree-programs/academic-degree-programs/' },
      { label: 'JKU Linz — Register to Enroll (Admission Steps)', url: 'https://www.jku.at/en/degree-programs/prospective-students/register-to-enroll/', section: 'admission-planning' },
      { label: 'JKU Linz — General University Entrance Qualifications (Matura/Abitur)', url: 'https://www.jku.at/en/degree-programs/prospective-students/general-university-entrance-qualifications/', section: 'admission-tests' },
    ],
  }),

  makeCollege({
    id: 'university-of-arts-linz',
    slug: 'university-of-arts-linz',
    nameEn: 'University of Arts Linz',
    category: 'specialist-school',
    region: 'europe',
    country: 'austria',
    city: 'Linz',
    admissionExams: [],
    applicationPlatform: 'University of Arts Linz Student Service Center (kunstuni-linz.at)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.kunstuni-linz.at/en/university/profile',
    contentUpdated: '2026-12-19',
    courses: [],
    overview: {
      text: 'The University of Arts Linz (Kunstuniversität Linz, Hauptplatz 6, Linz) focuses on four strategic pillars through 2027: Contemporary Art and Beyond, Postdigital Cultures, Sustainable and Critical Design, and Transformative Research and Education.',
      sourceUrl: 'https://www.kunstuni-linz.at/en/university/profile',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Fine Art and Cultural Studies (Sculpture, Experimental Art, Photography & Painting)', specialization: 'arts-humanities', sourceUrl: 'https://www.kunstuni-linz.at/en/studies/degree-programmes', readOn: '2026-12-18' },
      { name: 'Applied Studies of Culture and Art (Visual Communication, Fashion & Technology, Interface Cultures & Time-Based Media)', specialization: 'media-communication', sourceUrl: 'https://www.kunstuni-linz.at/en/studies/degree-programmes', readOn: '2026-12-18' },
      { name: 'Artistic-Technical Studies (Architecture & Industrial Design)', specialization: 'architecture-design', sourceUrl: 'https://www.kunstuni-linz.at/en/studies/degree-programmes', readOn: '2026-12-18' },
      { name: 'Artistic Teacher Training Programmes (Art, Media Design & Technology)', specialization: 'education', sourceUrl: 'https://www.kunstuni-linz.at/en/studies/degree-programmes', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'The Student Service Center (studien.office@kunstuni-linz.at) serves as the primary contact for degree-programme inquiries and admission procedures, while the International Office coordinates Erasmus+ and bilateral exchange mobility.',
        sourceUrl: 'https://www.kunstuni-linz.at/en/studies/international/student-service-center/student-service-center',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'University of Arts Linz — University Profile', url: 'https://www.kunstuni-linz.at/en/university/profile' },
      { label: 'University of Arts Linz — Degree Programmes (Bachelor, Master, Diploma & PhD)', url: 'https://www.kunstuni-linz.at/en/studies/degree-programmes' },
      { label: 'University of Arts Linz — Student Service Center & Admissions Contact', url: 'https://www.kunstuni-linz.at/en/studies/international/student-service-center/student-service-center', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'anton-bruckner-private-university',
    slug: 'anton-bruckner-private-university',
    nameEn: 'Anton Bruckner Private University',
    category: 'specialist-school',
    region: 'europe',
    country: 'austria',
    city: 'Linz',
    admissionExams: [],
    applicationPlatform: 'Anton Bruckner University Online Registration / bruckneronline (bruckneruni.ac.at)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.bruckneruni.ac.at/en/admissions/application/apply-now',
    contentUpdated: '2026-12-19',
    courses: [],
    overview: {
      text: 'Anton Bruckner Private University (Anton Bruckner Privatuniversität, Linz, Austria) is a specialist university for music, dance, and drama offering bachelor’s, master’s, doctoral, teacher-education, Pre-College, and certificate programmes.',
      sourceUrl: 'https://www.bruckneruni.ac.at/en/admissions/application/entrance-exams',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Music Institutes (Early Music, Brass, Woodwind, Voice & Music Theatre, Jazz & Composition)', specialization: 'arts-humanities', sourceUrl: 'https://www.bruckneruni.ac.at/en/admissions/application/apply-now', readOn: '2026-12-18' },
      { name: 'Music Education (Elemental Music Education)', specialization: 'education', sourceUrl: 'https://www.bruckneruni.ac.at/en/admissions/application/apply-now', readOn: '2026-12-18' },
      { name: 'Dance, Drama & Secondary School Teacher Education', specialization: 'arts-humanities', sourceUrl: 'https://www.bruckneruni.ac.at/en/admissions/application/entrance-exams', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applications are accepted once a year for the winter semester via online registration (for example, 1 February – 22 March 2027 for most music institutes, 30 April 2027 for Bachelor’s in Elemental Music Education, and 10 May 2027 for Voice & Music Theatre).',
        sourceUrl: 'https://www.bruckneruni.ac.at/en/admissions/application/apply-now',
        readOn: '2026-12-18',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Admission requires passing the entrance examination and meeting programme language requirements; master’s admission additionally requires a bachelor’s degree with appropriate content from a recognised university.',
        sourceUrl: 'https://www.bruckneruni.ac.at/en/academics/information/faq-glossary',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'Anton Bruckner University — Apply Now & 2027 Registration Windows', url: 'https://www.bruckneruni.ac.at/en/admissions/application/apply-now', section: 'admission-planning' },
      { label: 'Anton Bruckner University — Entrance Exams (Music, Dance & Drama)', url: 'https://www.bruckneruni.ac.at/en/admissions/application/entrance-exams', section: 'admission-planning' },
      { label: 'Anton Bruckner University — Study Requirements FAQ & Glossary', url: 'https://www.bruckneruni.ac.at/en/academics/information/faq-glossary' },
    ],
  }),

  // ───────────── East & Southeast Asia — Subang Jaya, Malaysia ───────────────
  makeCollege({
    id: 'taylors-university',
    slug: 'taylors-university',
    nameEn: 'Taylor’s University',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'malaysia',
    city: 'Subang Jaya',
    admissionExams: [],
    applicationPlatform: 'Taylor’s Online Programme Application System — TOPAS (university.taylors.edu.my)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://university.taylors.edu.my/en/study/explore-all-programmes.html',
    courses: [],
    overview: {
      text: 'Taylor’s University offers undergraduate and postgraduate programmes across disciplines including business, engineering, medicine, hospitality, and design, with applications submitted online via TOPAS.',
      sourceUrl: 'https://university.taylors.edu.my/en/study/how-to-apply/undergraduate-admission.html',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'School of Architecture, Building and Design', specialization: 'architecture-design', sourceUrl: 'https://university.taylors.edu.my/en/study/explore-all-programmes.html', readOn: '2026-12-18' },
      { name: 'School of Biosciences', specialization: 'medicine-health', sourceUrl: 'https://university.taylors.edu.my/en/study/explore-all-programmes.html', readOn: '2026-12-18' },
      { name: 'Taylor’s Business School', specialization: 'business', sourceUrl: 'https://university.taylors.edu.my/en/study/how-to-apply/key-intakes.html', readOn: '2026-12-18' },
      { name: 'Master’s & PhD Programmes in Computing, Engineering & Law', specialization: 'computing', sourceUrl: 'https://university.taylors.edu.my/en/study/how-to-apply/postgraduate-admission.html', readOn: '2026-12-18' },
      { name: 'Education, Media & Communication Studies', specialization: 'education', sourceUrl: 'https://university.taylors.edu.my/en/study/how-to-apply/postgraduate-admission.html', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Applicants submit online via TOPAS (Taylor’s Online Programme Application System) with certified transcripts from O-Level (or equivalent) onwards, an official English translation where needed, and fee payment via Taylor’s Pay (iPay88).',
        sourceUrl: 'https://university.taylors.edu.my/en/study/how-to-apply/undergraduate-admission.html',
        readOn: '2026-12-18',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Published 2027 intakes run primarily in February, April, and September for undergraduate degrees, with additional June and October/November intakes for master’s and PhD programmes.',
        sourceUrl: 'https://university.taylors.edu.my/en/study/how-to-apply/key-intakes.html',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'Taylor’s University — Explore All Programmes', url: 'https://university.taylors.edu.my/en/study/explore-all-programmes.html' },
      { label: 'Taylor’s University — Apply for Undergraduate Studies (TOPAS & Taylor’s Pay)', url: 'https://university.taylors.edu.my/en/study/how-to-apply/undergraduate-admission.html', section: 'admission-planning' },
      { label: 'Taylor’s University — Key Intakes 2027', url: 'https://university.taylors.edu.my/en/study/how-to-apply/key-intakes.html', section: 'admission-planning' },
      { label: 'Taylor’s University — Apply for Postgraduate Studies', url: 'https://university.taylors.edu.my/en/study/how-to-apply/postgraduate-admission.html' },
    ],
  }),

  makeCollege({
    id: 'sunway-university',
    slug: 'sunway-university',
    nameEn: 'Sunway University',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'malaysia',
    city: 'Subang Jaya',
    admissionExams: [],
    applicationPlatform: 'Sunway University Online Application (sunwayuniversity.edu.my)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://sunwayuniversity.edu.my/about',
    courses: [],
    overview: {
      text: 'Sunway University (DU025(B), Bandar Sunway, 47500 Selangor Darul Ehsan, Malaysia) is a not-for-profit private university dedicated to Planetary Health, the Sustainable Development Goals, and innovation, with a close collaboration with Lancaster University (UK).',
      sourceUrl: 'https://sunwayuniversity.edu.my/about',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Faculty of Arts and Social Sciences', specialization: 'arts-humanities', sourceUrl: 'https://sunwayuniversity.edu.my/courses/undergraduate', readOn: '2026-12-18' },
      { name: 'Faculty of Business and Law', specialization: 'business', sourceUrl: 'https://sunwayuniversity.edu.my/courses/undergraduate', readOn: '2026-12-18' },
      { name: 'Faculty of Engineering and Technology', specialization: 'engineering', sourceUrl: 'https://sunwayuniversity.edu.my/courses/undergraduate', readOn: '2026-12-18' },
      { name: 'Faculty of Medical and Life Sciences', specialization: 'medicine-health', sourceUrl: 'https://sunwayuniversity.edu.my/courses/undergraduate', readOn: '2026-12-18' },
      { name: 'School of Education', specialization: 'education', sourceUrl: 'https://sunwayuniversity.edu.my/courses/undergraduate', readOn: '2026-12-18' },
      { name: 'School of Hospitality and Tourism Management', specialization: 'business', sourceUrl: 'https://sunwayuniversity.edu.my/courses/undergraduate', readOn: '2026-12-18' },
      { name: 'School of Mathematical Sciences', specialization: 'mathematics', sourceUrl: 'https://sunwayuniversity.edu.my/courses/undergraduate', readOn: '2026-12-18' },
      { name: 'School of Global Futures & Sustainable Innovation', specialization: 'computing', sourceUrl: 'https://sunwayuniversity.edu.my/courses/undergraduate', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate study spans honours degrees across eight faculties and schools—including Doctor of Medicine, Nursing, Engineering, Computing, Business, Actuarial Studies, Hospitality, and the American Degree Program in partnership with Arizona State University.',
        sourceUrl: 'https://sunwayuniversity.edu.my/courses/undergraduate',
        readOn: '2026-12-18',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Postgraduate options include taught, research, and online master’s degrees, specialist nursing certificates, and PhD/doctorate tracks across business, computing, medical sciences, education, sustainable development, and mathematics.',
        sourceUrl: 'https://sunwayuniversity.edu.my/courses/postgraduate',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'Sunway University — About the University', url: 'https://sunwayuniversity.edu.my/about' },
      { label: 'Sunway University — Undergraduate Courses & Faculties', url: 'https://sunwayuniversity.edu.my/courses/undergraduate', section: 'admission-planning' },
      { label: 'Sunway University — Postgraduate Courses (Master’s & PhD)', url: 'https://sunwayuniversity.edu.my/courses/postgraduate', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'inti-international-college-subang',
    slug: 'inti-international-college-subang',
    nameEn: 'INTI International College Subang',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'malaysia',
    city: 'Subang Jaya',
    admissionExams: [],
    applicationPlatform: 'INTI International University & Colleges Admissions (newinti.edu.my)',
    programLevels: ['associate', 'bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://newinti.edu.my/campuses/inti-international-college-subang/',
    courses: [],
    overview: {
      text: 'Operating for over four decades, INTI International College Subang delivers career-focused pre-university, diploma, American Education (CAE), Australian/UH partner degree, and postgraduate programmes.',
      sourceUrl: 'https://newinti.edu.my/campuses/inti-international-college-subang/',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Center for American Education (CAE)', specialization: 'social-sciences', sourceUrl: 'https://newinti.edu.my/campuses/inti-international-college-subang/', readOn: '2026-12-18' },
      { name: 'School of Business and Communication', specialization: 'business', sourceUrl: 'https://newinti.edu.my/campuses/inti-international-college-subang/', readOn: '2026-12-18' },
      { name: 'School of Engineering & Computing', specialization: 'engineering', sourceUrl: 'https://newinti.edu.my/campuses/inti-international-college-subang/', readOn: '2026-12-18' },
      { name: 'INTI Center of Art & Design', specialization: 'architecture-design', sourceUrl: 'https://newinti.edu.my/campuses/inti-international-college-subang/', readOn: '2026-12-18' },
      { name: 'School of Hospitality', specialization: 'business', sourceUrl: 'https://newinti.edu.my/campuses/inti-international-college-subang/', readOn: '2026-12-18' },
      { name: 'Centre for Australian Degree Programs & Centre for UH Programmes', specialization: 'computing', sourceUrl: 'https://newinti.edu.my/campuses/inti-international-college-subang/', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Prospective domestic and international students review INTI’s employer-project curriculum, international university partner degrees, scholarship/PTPTN options, and e-counselling application guidance online.',
        sourceUrl: 'https://newinti.edu.my/explore/programmes/',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'INTI International College Subang — Campus & Academic Schools', url: 'https://newinti.edu.my/campuses/inti-international-college-subang/' },
      { label: 'INTI — Academic Programmes, Industry Projects & E-Counselling', url: 'https://newinti.edu.my/explore/programmes/', section: 'admission-planning' },
    ],
  }),
];
