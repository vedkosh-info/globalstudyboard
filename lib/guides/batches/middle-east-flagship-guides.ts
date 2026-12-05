import type { Guide } from '@/lib/guides';

const UAE_STUDENT_VISA_URL =
  'https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/residence-visa-for-studying-in-the-uae';
const QATAR_STUDENT_VISA_URL =
  'https://hukoomi.gov.qa/en/service/apply-for-educational-residence-visa';
const BAHRAIN_MOE_URL = 'https://www.moe.gov.bh/en/';
const SAUDI_MOE_URL = 'https://www.moe.gov.sa/en';
const ISRAEL_CONSULAR_VISA_URL = 'https://embassies.gov.il/unitedstates/en/services/visas';

export const MIDDLE_EAST_FLAGSHIP_GUIDES: Guide[] = [
  {
    slug: 'united-arab-emirates-university-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'UAEU (Al Ain) Admission: 8 Colleges, CGS Graduate & Visas',
    descriptionEn:
      'Step-by-step admissions guide to United Arab Emirates University (UAEU) in Al Ain: eight colleges including Medicine and Computing/AI, undergraduate vs College of Graduate Studies entry, IELTS/TOEFL rules, and UAE visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Main campus', value: 'Al Ain, Emirate of Abu Dhabi, UAE (founded 1976 — federal public research university)' },
      { label: 'Academic colleges', value: 'Engineering, Computing & AI, Science, Medicine & Health Sciences, Business & Economics, Law, Education, Humanities & Social Sciences' },
      { label: 'Undergraduate channel', value: 'Direct online application via UAEU Admissions (NAPO for UAE nationals)' },
      { label: 'Postgraduate channel', value: 'College of Graduate Studies (`uaeu.ac.ae/en/cgs`) + IELTS Academic / TOEFL iBT' },
    ],
    sections: [
      {
        headingEn: 'Federal research campus in Al Ain across eight academic colleges',
        bodyEn:
          'Founded in 1976 in Al Ain within the Emirate of Abu Dhabi, United Arab Emirates University (UAEU) is a federal public research university spanning eight colleges: Engineering; Computing and Artificial Intelligence; Science; Medicine and Health Sciences; Business and Economics; Law; Education; and Humanities and Social Sciences.\n\nMost STEM, computing, business, and health tracks teach in English, while selected law, education, and humanities tracks incorporate Arabic instruction — verify the medium of instruction per major before submitting test scores.',
        sourceUrls: [
          'https://www.uaeu.ac.ae/en/about/',
          'https://www.uaeu.ac.ae/en/colleges/index.shtml',
        ],
      },
      {
        headingEn: 'Domestic UAE undergraduate & graduate admissions',
        audience: 'domestic',
        bodyEn:
          'UAE nationals and local secondary graduates review college-by-college high school percentage and subject prerequisites through UAEU Admissions (with Emirati school-leavers coordinating federal placement via NAPO where applicable).\n\nDomestic master’s and doctoral candidates apply directly through the College of Graduate Studies (CGS) with accredited bachelor’s or master’s transcripts and required English proficiency scores.',
        sourceUrls: [
          'https://www.uaeu.ac.ae/en/admission/',
          'https://www.uaeu.ac.ae/en/cgs/admission.shtml',
        ],
      },
      {
        headingEn: 'International online portal, graduate fellowships & UAE student visas',
        audience: 'international',
        bodyEn:
          'International undergraduate and postgraduate applicants apply online via UAEU Admissions and the College of Graduate Studies, uploading attested academic transcripts, UAE Ministry Equivalency documentation (for non-UAE secondary certificates), and IELTS Academic or TOEFL iBT scores unless exempt under UAEU’s English-speaking degree rules.\n\nProspective master’s and PhD researchers can check CGS graduate assistantships and tuition fellowships during application. Admitted international students complete UAE Student Residence Visa sponsorship and Emirates ID medical screening; rules change frequently, so verify current requirements on `uaeu.ac.ae` and the official UAE Government portal (`u.ae`) before acting.',
        sourceUrls: [
          'https://www.uaeu.ac.ae/en/admission/',
          'https://www.uaeu.ac.ae/en/cgs/admission.shtml',
          UAE_STUDENT_VISA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where do master’s and PhD applicants apply at United Arab Emirates University?',
        answerEn:
          'Postgraduate applicants submit master’s, doctoral, and professional graduate applications through UAEU’s College of Graduate Studies (uaeu.ac.ae/en/cgs/admission.shtml) rather than the undergraduate admissions form.',
        sourceUrls: ['https://www.uaeu.ac.ae/en/cgs/admission.shtml'],
      },
      {
        questionEn: 'Can international graduate applicants waive IELTS at UAEU?',
        answerEn:
          'UAEU’s College of Graduate Studies permits English test exemptions only under defined conditions — such as holding a prior degree from a recognised native-English-country institution; confirm exact eligibility on CGS’s admissions page.',
        sourceUrls: ['https://www.uaeu.ac.ae/en/cgs/admission.shtml'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'emsat', 'gre', 'gmat'],
    relatedCollegeSlugs: ['united-arab-emirates-university', 'khalifa-university', 'zayed-university', 'university-of-sharjah'],
    relatedGuideSlugs: [
      'uae-university-zayed-and-sharjah-strengths-compared',
      'scholarships-for-international-students-in-the-uae',
      'uae-student-visa-guide',
    ],
    sources: [
      { label: 'UAEU — About United Arab Emirates University (Founded 1976)', url: 'https://www.uaeu.ac.ae/en/about/' },
      { label: 'UAEU — Academic Colleges Directory', url: 'https://www.uaeu.ac.ae/en/colleges/index.shtml' },
      { label: 'UAEU — Undergraduate & International Admissions Portal', url: 'https://www.uaeu.ac.ae/en/admission/' },
      { label: 'UAEU — College of Graduate Studies Admission Requirements', url: 'https://www.uaeu.ac.ae/en/cgs/admission.shtml' },
      { label: 'UAE Government — Residence Visa for Studying in the UAE', url: UAE_STUDENT_VISA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['UAEU admission', 'United Arab Emirates University Al Ain apply', 'UAEU College of Graduate Studies'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'uae-national-and-private-universities-in-depth'],
  },
  {
    slug: 'zayed-university-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Zayed University Admission: Abu Dhabi & Dubai, SAT Math & Visas',
    descriptionEn:
      'Complete admissions guide to Zayed University in Abu Dhabi and Dubai: six colleges across tech, business, media, and design, IELTS/TOEFL & SAT Math criteria, Graduate Studies Deanship, and UAE visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Dual UAE campuses', value: 'Abu Dhabi & Dubai campuses (founded 1998; federal public university)' },
      { label: 'Six academic colleges', value: 'Technological Innovation, Business, Natural & Health Sciences, Arts & Creative Enterprises, Communication & Media, Humanities & Social Sciences' },
      { label: 'Undergraduate benchmarks', value: 'Secondary average + IELTS Academic or TOEFL iBT + Grade 12 Math or SAT Math option' },
      { label: 'Graduate entry', value: 'Zayed University Graduate Studies Deanship (`zu.ac.ae`)' },
    ],
    sections: [
      {
        headingEn: 'Abu Dhabi and Dubai campuses across six interdisciplinary colleges',
        bodyEn:
          'Established in 1998 as a federal UAE university operating purpose-built campuses in both Abu Dhabi and Dubai, Zayed University delivers accredited bachelor’s and master’s programmes across six colleges: Technological Innovation; Business; Natural and Health Sciences; Arts and Creative Enterprises; Communication and Media Sciences; and Humanities and Social Sciences.',
        sourceUrls: [
          'https://www.zu.ac.ae/main/en/explore_zu/index',
          'https://www.zu.ac.ae/main/en/colleges/index',
        ],
      },
      {
        headingEn: 'Domestic UAE undergraduate criteria and Graduate Studies Deanship',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants verify Grade 12 stream averages, English proficiency (Grade 12 English benchmark, IELTS Academic, or TOEFL iBT), and mathematics readiness (Grade 12 Mathematics or an accepted SAT Math alternative) before lodging an online application.\n\nMaster’s applicants apply through Zayed University’s Graduate Studies Deanship with accredited bachelor’s transcripts and English proficiency proof.',
        sourceUrls: [
          'https://www.zu.ac.ae/main/en/undergraduate-programs/admission-criteria',
          'https://www.zu.ac.ae/main/en/gsd/_extlinks/admissions',
        ],
      },
      {
        headingEn: 'International curriculum equivalency, merit aid & UAE residence visas',
        audience: 'international',
        bodyEn:
          'International students completing British (IGCSE/A-Level), American, IB, Indian (CBSE/ISC), or other foreign secondary systems apply directly through Zayed University’s online undergraduate portal, supplying UAE Ministry of Education equivalency, valid IELTS Academic or TOEFL iBT scores, and SAT Math where required for quantitative tracks.\n\nInternational graduate candidates apply via the Graduate Studies Deanship. Admitted non-resident students coordinate UAE Student Residence Visa sponsorship and medical fitness steps; rules change frequently, so verify current tuition, scholarship, and visa procedures on `zu.ac.ae` and `u.ae` before acting.',
        sourceUrls: [
          'https://www.zu.ac.ae/main/en/undergraduate-programs/undergraduate-application',
          'https://www.zu.ac.ae/main/en/gsd/_extlinks/admissions',
          UAE_STUDENT_VISA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can SAT Math substitute for Grade 12 math thresholds at Zayed University?',
        answerEn:
          'Zayed University’s published undergraduate admission criteria list an SAT Math score option alongside Grade 12 Mathematics thresholds for designated programmes; confirm exact cutoffs for your intake on zu.ac.ae.',
        sourceUrls: ['https://www.zu.ac.ae/main/en/undergraduate-programs/admission-criteria'],
      },
      {
        questionEn: 'Do international high-school graduates need UAE Ministry of Education equivalency for Zayed University?',
        answerEn:
          'Yes. Applicants holding foreign or private-curriculum secondary diplomas must obtain UAE Ministry of Education certificate equivalency as part of Zayed University’s undergraduate document checklist.',
        sourceUrls: ['https://www.zu.ac.ae/main/en/undergraduate-programs/undergraduate-application'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat', 'emsat'],
    relatedCollegeSlugs: ['zayed-university', 'united-arab-emirates-university', 'khalifa-university', 'american-university-in-dubai'],
    relatedGuideSlugs: [
      'uae-university-zayed-and-sharjah-strengths-compared',
      'uae-university-accreditation-caa-mohesr-explained',
      'uae-student-visa-guide',
    ],
    sources: [
      { label: 'Zayed University — About ZU (Founded 1998)', url: 'https://www.zu.ac.ae/main/en/explore_zu/index' },
      { label: 'Zayed University — Colleges & Institutes', url: 'https://www.zu.ac.ae/main/en/colleges/index' },
      { label: 'Zayed University — Undergraduate Admission Criteria', url: 'https://www.zu.ac.ae/main/en/undergraduate-programs/admission-criteria' },
      { label: 'Zayed University — Undergraduate Application & Document Checklist', url: 'https://www.zu.ac.ae/main/en/undergraduate-programs/undergraduate-application' },
      { label: 'Zayed University — Admission to Master’s Degree Programs', url: 'https://www.zu.ac.ae/main/en/gsd/_extlinks/admissions' },
      { label: 'UAE Government — Residence Visa for Studying in the UAE', url: UAE_STUDENT_VISA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Zayed University admission', 'ZU Abu Dhabi Dubai international application', 'Zayed University SAT IELTS'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'uae-national-and-private-universities-in-depth'],
  },
  {
    slug: 'american-university-in-dubai-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'American University in Dubai (AUD) Admission: 6 Schools & Visas',
    descriptionEn:
      'Admissions guide to American University in Dubai (AUD): six schools including Engineering, Architecture/Design, Business, and MBRSC Media, US-accredited & UAE CAA dual recognition, SAT/GMAT, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus location', value: 'Media City / Sheikh Zayed Road corridor, Dubai, UAE (established 1995)' },
      { label: 'Six academic schools', value: 'Engineering, Business, Architecture/Art & Design, Arts & Sciences, Mohammed Bin Rashid School for Communication, Education' },
      { label: 'Undergraduate tests', value: 'IELTS Academic or TOEFL (iBT / AUD-administered ITP) + Math placement or SAT exemption' },
      { label: 'Graduate / MBA tests', value: 'IELTS / TOEFL / EmSAT English + GMAT or MBA admissions interview' },
    ],
    sections: [
      {
        headingEn: 'Six Dubai schools with dual US regional and UAE CAA accreditation',
        bodyEn:
          'Founded in 1995 adjacent to Dubai Media City and Dubai Internet City, the American University in Dubai (AUD) operates on an American semester-credit curriculum accredited both in the United States (SACSCOC) and in the UAE (CAA). Degree programmes sit across six schools: Engineering; Business; Architecture, Art & Design; Arts & Sciences; the Mohammed Bin Rashid School for Communication (MBRSC); and the Graduate School of Education.',
        sourceUrls: [
          'https://www.aud.edu/university-overview/history/',
          'https://www.aud.edu/admissions/',
        ],
      },
      {
        headingEn: 'UAE resident undergraduate & master’s direct admissions',
        audience: 'domestic',
        bodyEn:
          'UAE-based secondary graduates apply directly online to AUD with attested high-school transcripts, UAE Ministry equivalency, official IELTS Academic or TOEFL (iBT or on-campus ITP) scores, and AUD math placement (or qualifying SAT Math exemption).\n\nMaster’s candidates apply directly to AUD Graduate Admissions with accredited bachelor’s transcripts, English proficiency (IELTS, TOEFL, or EmSAT English where accepted), and either a GMAT score or formal MBA interview.',
        sourceUrls: [
          'https://www.aud.edu/admissions/undergraduate/undergraduate-admissions/',
          'https://www.aud.edu/admissions/graduate/graduate-admissions/',
        ],
      },
      {
        headingEn: 'International transcripts, scholarships & AUD-sponsored Dubai student visas',
        audience: 'international',
        bodyEn:
          'International applicants apply online via AUD’s admissions portal ahead of the Fall (September), Spring (January), or Summer intakes, submitting official secondary or bachelor’s transcripts, IELTS Academic or TOEFL iBT results prior to matriculation, and portfolios where required for creative tracks.\n\nAUD offers merit-based undergraduate scholarships (such as the H.H. Sheikh Mohammed Bin Rashid Al Maktoum Scholarship) and sponsors full-time international students for a one-year renewable Dubai Student Residence Visa; rules change frequently, so verify current deadlines and visa rules on `aud.edu` and `u.ae`.',
        sourceUrls: [
          'https://www.aud.edu/admissions/undergraduate/undergraduate-admissions/',
          'https://www.aud.edu/admissions/graduate/graduate-admissions/',
          UAE_STUDENT_VISA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is the SAT mandatory for all undergraduate applicants at American University in Dubai?',
        answerEn:
          'AUD uses math placement testing alongside secondary records, allowing qualifying SAT Math scores to exempt engineering, business, and science students from the internal math placement test; check programme-specific rules on aud.edu.',
        sourceUrls: ['https://www.aud.edu/admissions/undergraduate/undergraduate-admissions/'],
      },
      {
        questionEn: 'Does AUD require the GMAT for every MBA applicant?',
        answerEn:
          'AUD’s graduate admissions policy evaluates MBA candidates via undergraduate GPA, English proficiency, professional experience, and either a GMAT score or a structured MBA admissions interview.',
        sourceUrls: ['https://www.aud.edu/admissions/graduate/graduate-admissions/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat', 'gmat', 'emsat'],
    relatedCollegeSlugs: [
      'american-university-in-dubai',
      'american-university-of-sharjah',
      'heriot-watt-university-dubai',
      'university-of-birmingham-dubai',
    ],
    relatedGuideSlugs: [
      'how-to-apply-to-universities-in-the-uae',
      'scholarships-for-international-students-in-the-uae',
      'uae-student-visa-guide',
    ],
    sources: [
      { label: 'American University in Dubai — Institutional History (Founded 1995)', url: 'https://www.aud.edu/university-overview/history/' },
      { label: 'AUD — Admissions & Academic Schools Overview', url: 'https://www.aud.edu/admissions/' },
      { label: 'AUD — Undergraduate Admissions Requirements', url: 'https://www.aud.edu/admissions/undergraduate/undergraduate-admissions/' },
      { label: 'AUD — Graduate Admissions & MBA Requirements', url: 'https://www.aud.edu/admissions/graduate/graduate-admissions/' },
      { label: 'UAE Government — Residence Visa for Studying in the UAE', url: UAE_STUDENT_VISA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['American University in Dubai admission', 'AUD Dubai undergraduate MBA requirements', 'study in Dubai AUD'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'uae-national-and-private-universities-in-depth'],
  },
  {
    slug: 'sorbonne-university-abu-dhabi-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Sorbonne University Abu Dhabi (SUAD) Admission: NAPO & Visas',
    descriptionEn:
      'Complete admissions guide to Sorbonne University Abu Dhabi (SUAD) on Al Reem Island: three Bologna-aligned schools, French (DELF B2 / Intensive French) vs English-taught tracks, NAPO, and UAE visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Island campus', value: 'Al Reem Island, Abu Dhabi, UAE (established 2006; dual French Hcéres & UAE CAA/ADEK accreditation)' },
      { label: 'Three schools', value: 'Data, Science & Engineering; Law, Economics & Business; Arts & Humanities' },
      { label: 'Language tracks', value: 'English-taught sciences/records/masters + French-taught degrees (DELF/DALF/TCF/TEF B2 or 1-year Intensive French)' },
      { label: 'Application portals', value: 'SUAD Online Portal (`sorbonne.ae`) or UAE NAPO for Emirati citizens' },
    ],
    sections: [
      {
        headingEn: 'European Bologna degrees in Abu Dhabi across three schools',
        bodyEn:
          'Established in 2006 under an agreement between Sorbonne University in Paris and the Government of Abu Dhabi, Sorbonne University Abu Dhabi (SUAD) awards French state degrees accredited simultaneously in France (Hcéres) and the UAE (Commission for Academic Accreditation / ADEK).\n\nProgrammes on Al Reem Island are grouped into three schools: Data, Science and Engineering (including Physics, Mathematics, Data Science & AI); Law, Economics and Business; and Arts and Humanities.',
        sourceUrls: [
          'https://www.sorbonne.ae/about-us/history',
          'https://www.sorbonne.ae/about-us',
          'https://www.sorbonne.ae/about-us/excellence/accreditation',
        ],
      },
      {
        headingEn: 'UAE national (NAPO) and local resident admission pathways',
        audience: 'domestic',
        bodyEn:
          'Emirati citizens apply to undergraduate bachelor’s programmes via the UAE National Admissions and Placement Office (NAPO) or SUAD’s portal, while UAE-resident expatriates apply directly online through `sorbonne.ae`.\n\nApplicants targeting French-medium bachelor’s degrees without a French Baccalaureate either present B2 French certification (DELF, DALF, SELFEE, TCF, or TEF) or enrol first in SUAD’s one-year Intensive French Foundation track.',
        sourceUrls: [
          'https://www.sorbonne.ae/education/apply-now/undergraduate',
          'https://www.sorbonne.ae/education/apply-now/postgraduate',
        ],
      },
      {
        headingEn: 'International English & French tracks, scholarships & Abu Dhabi visas',
        audience: 'international',
        bodyEn:
          'International undergraduate and postgraduate candidates apply directly through SUAD’s online application portals, submitting secondary diplomas (IB, A-Levels, French Baccalaureate, American, CBSE, or national equivalents) or recognized bachelor’s transcripts, a CV and personal statement, and IELTS/TOEFL (for English-taught degrees such as Physics, Data Science, Records Management, or English-medium master’s) or B2 French proof.\n\nSUAD awards academic-excellence scholarships across semesters and facilitates Abu Dhabi Student Residence Visas for admitted international students; rules change frequently, so verify current requirements on `sorbonne.ae` and `u.ae`.',
        sourceUrls: [
          'https://www.sorbonne.ae/education/apply-now/undergraduate',
          'https://www.sorbonne.ae/education/apply-now/postgraduate',
          UAE_STUDENT_VISA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I have to speak French before applying to Sorbonne University Abu Dhabi?',
        answerEn:
          'Not for English-taught bachelor’s and master’s programmes (which require IELTS or TOEFL), and even for French-taught bachelor’s degrees, non-Francophone students can enter via SUAD’s Intensive French foundation year before starting Year 1.',
        sourceUrls: ['https://www.sorbonne.ae/education/apply-now/undergraduate', 'https://www.sorbonne.ae/education/apply-now/postgraduate'],
      },
      {
        questionEn: 'Are Sorbonne University Abu Dhabi diplomas recognised in both Europe and the UAE?',
        answerEn:
          'Yes. SUAD degrees follow the European Bologna ECTS structure and hold dual institutional recognition from France’s Hcéres and the UAE Ministry’s Commission for Academic Accreditation (CAA).',
        sourceUrls: ['https://www.sorbonne.ae/about-us/excellence/accreditation'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'international-baccalaureate', 'a-levels'],
    relatedCollegeSlugs: ['sorbonne-university-abu-dhabi', 'nyu-abu-dhabi', 'khalifa-university', 'zayed-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-nyu-abu-dhabi',
      'scholarships-for-international-students-in-the-uae',
      'uae-student-visa-guide',
    ],
    sources: [
      { label: 'Sorbonne University Abu Dhabi — Institutional History (Founded 2006)', url: 'https://www.sorbonne.ae/about-us/history' },
      { label: 'Sorbonne University Abu Dhabi — About & Three Schools', url: 'https://www.sorbonne.ae/about-us' },
      { label: 'Sorbonne University Abu Dhabi — French & UAE Dual Accreditation', url: 'https://www.sorbonne.ae/about-us/excellence/accreditation' },
      { label: 'SUAD — Undergraduate Application Requirements', url: 'https://www.sorbonne.ae/education/apply-now/undergraduate' },
      { label: 'SUAD — Postgraduate Application Requirements', url: 'https://www.sorbonne.ae/education/apply-now/postgraduate' },
      { label: 'UAE Government — Residence Visa for Studying in the UAE', url: UAE_STUDENT_VISA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Sorbonne University Abu Dhabi admission', 'SUAD Al Reem Island apply', 'Sorbonne Abu Dhabi English programs'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'middle-east-branch-campuses'],
  },
  {
    slug: 'technion-israel-institute-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Technion (Haifa) Admission: BSc Engineering, Jacobs Grad & SAT',
    descriptionEn:
      'Step-by-step admissions guide to Technion — Israel Institute of Technology in Haifa: CS, Viterbi ECE, Aerospace & Medicine faculties, Psychometric Test vs Technion International SAT/ACT BSc route, and Jacobs Graduate School.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Main campus', value: 'Technion City, Mount Carmel, Haifa (founded 1912; public institute of technology)' },
      { label: 'Core faculties', value: 'Computer Science, Viterbi Electrical & Computer Engineering, Aerospace, Data & Decision Sciences, Architecture, Math, Physics, Medicine' },
      { label: 'Domestic route', value: 'Israeli Bagrut + NITE Psychometric Entrance Test (`technion.ac.il/en/admission/`)' },
      { label: 'International route', value: 'Technion International BSc 1st-Year-in-English (SAT, ACT, or Psychometric) & Jacobs Graduate School advisor match' },
    ],
    sections: [
      {
        headingEn: 'Haifa STEM, architecture & medical faculties since 1912',
        bodyEn:
          'Founded in Haifa in 1912, Technion — Israel Institute of Technology is a public science and engineering research university organised across 17+ academic faculties and departments, including Computer Science, the Andrew and Erna Viterbi Faculty of Electrical and Computer Engineering, Aerospace Engineering, Data and Decision Sciences, Architecture and Town Planning, Mathematics, Physics, and Medicine.',
        sourceUrls: [
          'https://int.technion.ac.il/about-technion/',
          'https://www.technion.ac.il/en/about/',
        ],
      },
      {
        headingEn: 'Domestic Hebrew undergraduate (Sekhem) and Jacobs Graduate registration',
        audience: 'domestic',
        bodyEn:
          'Domestic undergraduate applicants apply directly through Technion Admissions (`technion.ac.il/en/admission/`), where composite admission scores combine secondary matriculation (Bagrut, heavily weighting 5-unit mathematics and physics) with the National Institute for Testing and Evaluation (NITE) Psychometric Entrance Test.\n\nDomestic MSc and PhD researchers identify a faculty supervisor in their field and register through the Irwin & Joan Jacobs Graduate School (`graduate.technion.ac.il`).',
        sourceUrls: [
          'https://www.technion.ac.il/en/admission/',
          'https://graduate.technion.ac.il/en/',
        ],
      },
      {
        headingEn: 'Technion International BSc (SAT/ACT), English MSc/PhD & student visas',
        audience: 'international',
        bodyEn:
          'International undergraduate candidates apply through Technion International (`int.technion.ac.il`) to the BSc in Mechanical Engineering or the First-Year-in-English engineering/science tracks (which combine English STEM coursework with intensive Hebrew preparation for transition into Technion’s faculties), submitting secondary transcripts plus an SAT, ACT, or NITE Psychometric score and TOEFL/IELTS where required.\n\nInternational MSc and PhD applicants contact a prospective faculty advisor first and submit an online application via Technion International and the Jacobs Graduate School (most research master’s and doctoral degrees include tuition fellowships and stipends). Admitted students apply for an A/2 Student Visa through their nearest diplomatic mission before arrival; rules change frequently, so verify current admission and consular requirements on official portals before acting.',
        sourceUrls: [
          'https://int.technion.ac.il/programs/bsc-in-engineering-1st-year-in-english/admission-and-costs/',
          'https://int.technion.ac.il/programs/graduate-school/',
          ISRAEL_CONSULAR_VISA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international BSc applicants apply to Technion with the SAT or ACT instead of the Psychometric Entrance Test?',
        answerEn:
          'Yes. Technion International accepts official SAT or ACT scores alongside recognised secondary transcripts as a direct alternative to the Israeli Psychometric Entrance Test for international BSc engineering and science tracks.',
        sourceUrls: ['https://int.technion.ac.il/programs/bsc-in-engineering-1st-year-in-english/admission-and-costs/'],
      },
      {
        questionEn: 'Should international MSc and PhD applicants contact a Technion professor before applying?',
        answerEn:
          'Yes. Thesis-track MSc and PhD admission through the Jacobs Graduate School and Technion International centres on securing research supervision from a Technion faculty member in your target laboratory.',
        sourceUrls: ['https://int.technion.ac.il/programs/graduate-school/', 'https://graduate.technion.ac.il/en/'],
      },
    ],
    relatedExamSlugs: ['pet-israel', 'sat', 'act', 'gre', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['technion-israel-institute', 'tel-aviv-university', 'weizmann-institute-of-science'],
    relatedGuideSlugs: [
      'tel-aviv-university-admission-guide',
      'weizmann-institute-of-science-admission-guide',
      'how-to-write-statement-of-purpose',
    ],
    sources: [
      { label: 'Technion International — About Technion (Founded 1912)', url: 'https://int.technion.ac.il/about-technion/' },
      { label: 'Technion — Institutional Overview & Faculties', url: 'https://www.technion.ac.il/en/about/' },
      { label: 'Technion — Domestic Undergraduate Admissions', url: 'https://www.technion.ac.il/en/admission/' },
      { label: 'Technion International — BSc Engineering First-Year-in-English Admission', url: 'https://int.technion.ac.il/programs/bsc-in-engineering-1st-year-in-english/admission-and-costs/' },
      { label: 'Irwin & Joan Jacobs Graduate School — Technion', url: 'https://graduate.technion.ac.il/en/' },
      { label: 'Technion International — English-Taught Graduate School Tracks', url: 'https://int.technion.ac.il/programs/graduate-school/' },
      { label: 'Israel Consular Services — Student Visas (`embassies.gov.il`)', url: ISRAEL_CONSULAR_VISA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Technion admission', 'Technion International BSc SAT ACT', 'Jacobs Graduate School Technion'],
    tags: ['middle-east-admissions', 'middle-east-universities'],
  },
  {
    slug: 'tel-aviv-university-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Tel Aviv University (TAU) Admission: TAU International & Visas',
    descriptionEn:
      'Admissions guide to Tel Aviv University (TAU): nine faculties plus AI & Data Science, Hebrew domestic entry vs TAU International English-taught degrees (no psychometric exam for BA/BSc tracks), and strict IELTS/TOEFL rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & roots', value: 'Ramat Aviv campus, Tel Aviv (established 1956; comprehensive public research university)' },
      { label: 'Academic units', value: 'Engineering, Exact Sciences, AI & Data Science, Life Sciences, Medicine, Management, Law, Social Sciences, Humanities, Arts' },
      { label: 'International BA/BSc', value: 'Direct via The Lowy International School (`international.tau.ac.il`) — no Israeli psychometric exam required' },
      { label: 'Accepted English tests', value: 'IELTS Academic, TOEFL iBT, or Cambridge English only (IELTS General, TOEFL ITP & Essentials not accepted)' },
    ],
    sections: [
      {
        headingEn: 'Comprehensive Ramat Aviv faculties from Engineering & AI to Law & Arts',
        bodyEn:
          'Established in 1956 in Ramat Aviv, Tel Aviv University (TAU) is a single-campus public research university encompassing nine faculties and interdisciplinary centres across Engineering, Exact Sciences, AI & Data Science, Life Sciences, Medical & Health Sciences, Management, Law, Social Sciences, Humanities, and the Arts.',
        sourceUrls: [
          'https://english.tau.ac.il/tau_history',
          'https://english.tau.ac.il/academic-units-view',
        ],
      },
      {
        headingEn: 'Domestic Hebrew-taught degree registration',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants for Hebrew-medium bachelor’s, master’s, and professional degrees apply through TAU’s central registration system, combining Bagrut matriculation averages and NITE Psychometric Entrance Test scores (plus MOR/MIRKAM assessments for medicine where required).',
        sourceUrls: [
          'https://english.tau.ac.il/faculty-administration_2022',
        ],
      },
      {
        headingEn: 'TAU International English degrees, accepted English tests & A/2 visas',
        audience: 'international',
        bodyEn:
          'International students apply directly through TAU International (The Lowy International School, `international.tau.ac.il`) for four full English-taught undergraduate programmes — a BA in Liberal Arts, a Dual Degree Liberal Arts BA with Columbia University, a BA in Management and Liberal Arts, and a B.Mus. at the Buchmann-Mehta School of Music — alongside English-to-Hebrew engineering integration tracks for eligible New Olim, plus English-taught MA, MSc, MBA, and PhD degrees; TAU International notes that its English-taught international undergraduate tracks do not require the Israeli Psychometric Entrance Test.\n\nWatch TAU’s strict English-proficiency rule: non-exempt applicants must submit IELTS Academic, TOEFL iBT, or Cambridge English — IELTS General Training, TOEFL ITP, and TOEFL Essentials are not accepted. Admitted international students obtain an A/2 Student Visa prior to travel (`embassies.gov.il`); rules change frequently, so verify current criteria on official university and consular portals before acting.',
        sourceUrls: [
          'https://international.tau.ac.il/Undergraduate_Degrees_Overview',
          'https://international.tau.ac.il/english_proficiency',
          ISRAEL_CONSULAR_VISA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is the Israeli Psychometric Entrance Test required for TAU International’s English-taught bachelor’s degrees?',
        answerEn:
          'No. TAU International evaluates international English-taught bachelor’s applicants on secondary school transcripts, essays, recommendations, and programme-specific rules rather than the Hebrew psychometric exam.',
        sourceUrls: ['https://international.tau.ac.il/Undergraduate_Degrees_Overview'],
      },
      {
        questionEn: 'Does Tel Aviv University accept IELTS General Training or TOEFL Essentials?',
        answerEn:
          'No. TAU International explicitly accepts only IELTS Academic, TOEFL iBT, or Cambridge English qualifications, excluding IELTS General Training, TOEFL ITP, and TOEFL Essentials.',
        sourceUrls: ['https://international.tau.ac.il/english_proficiency'],
      },
    ],
    relatedExamSlugs: ['pet-israel', 'ielts', 'toefl', 'sat', 'gmat', 'gre'],
    relatedCollegeSlugs: ['tel-aviv-university', 'technion-israel-institute', 'weizmann-institute-of-science'],
    relatedGuideSlugs: [
      'technion-israel-institute-admission-guide',
      'weizmann-institute-of-science-admission-guide',
      'how-to-write-statement-of-purpose',
    ],
    sources: [
      { label: 'Tel Aviv University — Institutional History (1956)', url: 'https://english.tau.ac.il/tau_history' },
      { label: 'Tel Aviv University — Faculties & Academic Units', url: 'https://english.tau.ac.il/academic-units-view' },
      { label: 'Tel Aviv University — Faculty Administration Overview', url: 'https://english.tau.ac.il/faculty-administration_2022' },
      { label: 'TAU International — English-Taught Undergraduate Degrees Overview', url: 'https://international.tau.ac.il/Undergraduate_Degrees_Overview' },
      { label: 'TAU International — Official Proof of English Proficiency Rules', url: 'https://international.tau.ac.il/english_proficiency' },
      { label: 'Israel Consular Services — Student Visas (`embassies.gov.il`)', url: ISRAEL_CONSULAR_VISA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Tel Aviv University admission', 'TAU International English degrees', 'TAU IELTS Academic TOEFL rules'],
    tags: ['middle-east-admissions', 'middle-east-universities'],
  },
  {
    slug: 'weizmann-institute-of-science-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Weizmann Institute (Rehovot) Admission: WISsE MSc & PhD Guide',
    descriptionEn:
      'Postgraduate admissions guide to the Weizmann Institute of Science in Rehovot: graduate-only MSc & PhD research via Weizmann School of Science (WISsE), tuition-free fellowship model, lab rotations, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & scope', value: 'Rehovot (origins 1934 Sieff Institute, renamed 1949; postgraduate-only research university)' },
      { label: 'Five study boards', value: 'Mathematics & Computer Science, Physical Sciences, Chemical Sciences, Life Sciences, Science Teaching' },
      { label: 'Language of instruction', value: 'English across MSc & PhD research boards (Science Teaching MSc tracks taught in Hebrew only)' },
      { label: 'Application portal', value: 'Direct online via Weizmann School of Science (`weizmann.ac.il/wsos/admissions/how-apply`)' },
    ],
    sections: [
      {
        headingEn: 'Postgraduate-only basic science research institute in Rehovot',
        bodyEn:
          'Tracing its roots to the 1934 Daniel Sieff Research Institute and formally named the Weizmann Institute of Science in 1949, Weizmann in Rehovot is dedicated exclusively to postgraduate MSc, PhD, and MD-PhD scientific education and postdoctoral research — it does not enrol bachelor’s students.\n\nAll graduate degrees are administered by the Weizmann School of Science (WISsE, formerly the Feinberg Graduate School) across five Boards of Studies: Mathematics & Computer Science; Physical Sciences; Chemical Sciences; Life Sciences; and Science Teaching.',
        sourceUrls: [
          'https://www.weizmann.ac.il/pages/the-institute/history',
          'https://www.weizmann.ac.il/wsos/about/general-information',
        ],
      },
      {
        headingEn: 'Domestic Israeli MSc, PhD & Science Teaching applications',
        audience: 'domestic',
        bodyEn:
          'Domestic BSc and MSc graduates apply online directly to the Weizmann School of Science (`weizmann.ac.il/wsos/admissions/how-apply`) with official transcripts, CVs, references, and board-level scientific interviews; Hebrew-taught MSc tracks in Science Teaching are additionally open to qualified educators.',
        sourceUrls: [
          'https://www.weizmann.ac.il/wsos/admissions/how-apply',
          'https://www.weizmann.ac.il/wsos/admissions/about-msc-tracks',
        ],
      },
      {
        headingEn: 'International English-medium MSc/PhD selection, fellowships & visas',
        audience: 'international',
        bodyEn:
          'International applicants holding strong BSc or MSc degrees in physics, chemistry, biology, mathematics, or computer science submit a free online application through WISsE (note that the four research boards teach entirely in English, whereas Science Teaching MSc tracks are Hebrew-only). Shortlisted MSc candidates complete scientific interviews with faculty committees and, upon admission, typically undertake laboratory rotations before choosing a thesis group, while PhD applicants secure a host Principal Investigator alongside Board approval.\n\nEnrolled MSc and PhD research students at Weizmann pay no tuition and receive a living fellowship, with WISsE assisting international researchers with A/2 Student Visa documentation; rules change frequently, so verify current fellowship terms and consular rules on `weizmann.ac.il` before acting.',
        sourceUrls: [
          'https://www.weizmann.ac.il/wsos/admissions/how-apply',
          'https://www.weizmann.ac.il/wsos/admissions/about-msc-tracks',
          ISRAEL_CONSULAR_VISA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the Weizmann Institute of Science offer undergraduate bachelor’s degrees?',
        answerEn:
          'No. The Weizmann Institute of Science is a postgraduate-only research institution awarding MSc and PhD degrees through the Weizmann School of Science (plus short summer undergraduate research internships).',
        sourceUrls: ['https://www.weizmann.ac.il/wsos/about/general-information'],
      },
      {
        questionEn: 'Are MSc and PhD courses at Weizmann taught in English?',
        answerEn:
          'All MSc and PhD research programmes in Physical Sciences, Chemical Sciences, Life Sciences, and Mathematics & Computer Science are taught in English; only the Science Teaching MSc tracks are taught in Hebrew.',
        sourceUrls: ['https://www.weizmann.ac.il/wsos/admissions/about-msc-tracks'],
      },
    ],
    relatedExamSlugs: ['gre', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['weizmann-institute-of-science', 'technion-israel-institute', 'tel-aviv-university', 'kaust'],
    relatedGuideSlugs: [
      'technion-israel-institute-admission-guide',
      'kaust-fellowship-guide',
      'how-to-write-statement-of-purpose',
    ],
    sources: [
      { label: 'Weizmann Institute of Science — Institutional History (1934 / 1949)', url: 'https://www.weizmann.ac.il/pages/the-institute/history' },
      { label: 'Weizmann School of Science (WISsE) — General Information', url: 'https://www.weizmann.ac.il/wsos/about/general-information' },
      { label: 'Weizmann School of Science — How to Apply (MSc & PhD)', url: 'https://www.weizmann.ac.il/wsos/admissions/how-apply' },
      { label: 'Weizmann School of Science — About MSc Tracks & English Instruction', url: 'https://www.weizmann.ac.il/wsos/admissions/about-msc-tracks' },
      { label: 'Israel Consular Services — Student Visas (`embassies.gov.il`)', url: ISRAEL_CONSULAR_VISA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Weizmann Institute of Science admission', 'Feinberg WISsE MSc PhD fellowship', 'study science in Rehovot Weizmann'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'middle-east-scholarships'],
  },
  {
    slug: 'university-of-bahrain-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'University of Bahrain (UoB Sakhir) Admission: SIS Portal & Prep',
    descriptionEn:
      'Admissions guide to the University of Bahrain (UoB) in Sakhir: eight colleges including Engineering, IT, Business & Teachers College, Bahrain.bh vs UoB Electronic Admission System, IELTS/TOEFL prep exemption, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Main campus', value: 'Sakhir & Isa Town campuses, Kingdom of Bahrain (established 1986; national public university)' },
      { label: 'Eight colleges', value: 'Engineering, Information Technology, Science, Business Administration, Law, Health & Sport Sciences, Arts, Bahrain Teachers College' },
      { label: 'Domestic portals', value: '`bahrain.bh` (Bahraini & non-Bahraini public-school graduates) or UoB SIS (private schools)' },
      { label: 'International portal', value: 'UoB Electronic Admission System + IELTS / TOEFL for Preparatory Program exemption' },
    ],
    sections: [
      {
        headingEn: 'Bahrain’s national public university across eight colleges in Sakhir',
        bodyEn:
          'Founded by Amiri Decree in 1986, the University of Bahrain (UoB) is the Kingdom of Bahrain’s national public university, headquartered on its Sakhir campus alongside health and engineering facilities. Academic programmes span eight colleges: Engineering; Information Technology; Science; Business Administration; Law; Health and Sport Sciences; Arts; and Bahrain Teachers College.',
        sourceUrls: [
          'https://www.uob.edu.bh/study/',
          'https://www.uob.edu.bh/colleges-2/',
        ],
      },
      {
        headingEn: 'Government-school (`bahrain.bh`) vs private-school admission channels',
        audience: 'domestic',
        bodyEn:
          'Bahraini and non-Bahraini applicants who graduated from Bahrain government (public) secondary schools in the current or previous academic year submit undergraduate preferences via the Kingdom of Bahrain’s National Portal (`bahrain.bh`), whereas graduates of private secondary schools inside Bahrain apply via UoB’s Electronic Admission System (SIS), followed by aptitude assessments and IELTS/TOEFL screening for English Preparatory Program exemption.\n\nDomestic postgraduate applicants apply online under the Deanship of Graduate Studies and Scientific Research.',
        sourceUrls: [
          'https://www.uob.edu.bh/study/undergraduate-programs/useful-resources/',
          'https://www.uob.edu.bh/deanship-of-graduate-studies-scientific-research/',
        ],
      },
      {
        headingEn: 'International SIS applications, Preparatory exemption & Bahrain visas',
        audience: 'international',
        bodyEn:
          'Applicants who completed secondary or bachelor’s education outside Bahrain apply online through the University of Bahrain Electronic Admission System (`uob.edu.bh`), providing attested transcripts, passport records, and official IELTS Academic or TOEFL iBT results to qualify for direct faculty entry without the English Preparatory Program.\n\nNon-GCC international admits coordinate Higher Education Council attestation (`moe.gov.bh`) and Bahrain student residency sponsorship through UoB; rules change frequently, so verify current dates, fees, and visa steps on official Bahraini portals before acting.',
        sourceUrls: [
          'https://www.uob.edu.bh/study/undergraduate-programs/useful-resources/',
          'https://www.uob.edu.bh/deanship-of-graduate-studies-scientific-research/',
          BAHRAIN_MOE_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which portal do private-school and international students use to apply to the University of Bahrain?',
        answerEn:
          'Bahraini and non-Bahraini graduates of Bahrain government (public) schools from the current or previous academic year apply on bahrain.bh, whereas private-school graduates and applicants educated outside Bahrain apply directly via UoB’s Electronic Admission System (SIS).',
        sourceUrls: ['https://www.uob.edu.bh/study/undergraduate-programs/useful-resources/'],
      },
      {
        questionEn: 'Can IELTS or TOEFL exempt freshmen from UoB’s Orientation / Preparatory Program?',
        answerEn:
          'Yes. Presenting a qualifying official IELTS or TOEFL score during UoB admission registration exempts eligible undergraduate admits from the English Preparatory Program.',
        sourceUrls: ['https://www.uob.edu.bh/study/undergraduate-programs/useful-resources/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat', 'gmat'],
    relatedCollegeSlugs: [
      'university-of-bahrain',
      'bahrain-polytechnic',
      'rcsi-medical-university-of-bahrain',
      'ahlia-university',
    ],
    relatedGuideSlugs: [
      'how-to-apply-to-universities-in-bahrain',
      'universities-in-oman-bahrain-and-kuwait',
      'oman-bahrain-and-kuwait-student-visa-guide',
    ],
    sources: [
      { label: 'University of Bahrain — Study Overview (Established 1986)', url: 'https://www.uob.edu.bh/study/' },
      { label: 'University of Bahrain — Academic Colleges Directory', url: 'https://www.uob.edu.bh/colleges-2/' },
      { label: 'University of Bahrain — Undergraduate Admission Portals & IELTS/TOEFL Exemption', url: 'https://www.uob.edu.bh/study/undergraduate-programs/useful-resources/' },
      { label: 'University of Bahrain — Deanship of Graduate Studies & Scientific Research', url: 'https://www.uob.edu.bh/deanship-of-graduate-studies-scientific-research/' },
      { label: 'Ministry of Education & Higher Education Council — Kingdom of Bahrain', url: BAHRAIN_MOE_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['University of Bahrain admission', 'UoB Sakhir apply international', 'Bahrain.bh vs UoB SIS portal'],
    tags: ['middle-east-admissions', 'middle-east-universities'],
  },
  {
    slug: 'alfaisal-university-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Alfaisal University (Riyadh) Admission: Medicine, SAT & Qiyas',
    descriptionEn:
      'Complete admissions guide to Alfaisal University in Riyadh, Saudi Arabia: six English-medium colleges including Medicine, Pharmacy & Engineering/Computing, SAT/ACT/MCAT/UCAT vs Qiyas Qudurat/Tahseely, and Saudi visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Riyadh campus', value: 'Diplomatic Quarter / Al Zahrawi corridor, Riyadh, Saudi Arabia (founded 2002; private non-profit university)' },
      { label: 'Six colleges', value: 'Medicine, Pharmacy, Engineering & Advanced Computing, Business, Science & General Studies, Law & International Relations' },
      { label: 'Accepted undergrad tests', value: 'SAT, ACT, IB, A-Levels, MCAT/UCAT (Medicine), or Saudi ETEC Qudurat & Tahseely + IELTS/TOEFL' },
      { label: 'Postgraduate portal', value: 'Alfaisal Graduate School (`gradschool.alfaisal.edu`)' },
    ],
    sections: [
      {
        headingEn: 'Non-profit English-medium research & medical campus in central Riyadh',
        bodyEn:
          'Founded in 2002 by the King Faisal Foundation in central Riyadh, Alfaisal University is a private non-profit English-medium research university enrolling both Saudi and international students across six colleges: Medicine (partnered clinically with King Faisal Specialist Hospital & Research Centre); Pharmacy; Engineering & Advanced Computing; Business; Science & General Studies; and Law & International Relations.',
        sourceUrls: [
          'https://www.alfaisal.edu/en/about',
          'https://oise.alfaisal.edu/ug-programs',
        ],
      },
      {
        headingEn: 'Domestic Saudi & Iqama-resident admission via Qiyas or SAT/ACT',
        audience: 'domestic',
        bodyEn:
          'Saudi citizens and Iqama-holding residents in the Kingdom apply directly through Alfaisal’s online portal (`oise.alfaisal.edu/ug-programs`), combining high-school GPA with either Saudi ETEC Qudurat and Tahseely scores or international equivalents (SAT, ACT, A-Levels, IB) plus IELTS Academic or TOEFL iBT.\n\nGraduate applicants for Master’s, MBA, MPH, Biomedical Sciences, and PhD tracks apply via `gradschool.alfaisal.edu`.',
        sourceUrls: [
          'https://oise.alfaisal.edu/ug-programs',
          'https://gradschool.alfaisal.edu/faq',
        ],
      },
      {
        headingEn: 'Out-of-Kingdom international admissions, MBBS/MD tests & Saudi visas',
        audience: 'international',
        bodyEn:
          'International applicants applying from outside Saudi Arabia lodge online applications directly with Alfaisal University, presenting secondary transcripts along with SAT, ACT, IB, British A-Levels, or MCAT/UCAT (for clinical medicine candidates) and official IELTS Academic or TOEFL iBT results unless exempt; students needing academic bridging can also be placed into Alfaisal’s University Preparatory Program (UPP).\n\nAdmitted out-of-Kingdom students coordinate Saudi Educational Visa issuance through Alfaisal and Saudi Ministry of Education / diplomatic channels; rules change frequently, so verify current tuition, merit scholarships, and visa requirements on `alfaisal.edu` and `moe.gov.sa` before acting.',
        sourceUrls: [
          'https://oise.alfaisal.edu/ug-programs',
          'https://gradschool.alfaisal.edu/faq',
          SAUDI_MOE_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international applicants apply to Alfaisal University’s College of Medicine without sitting Saudi Qiyas exams in Arabic?',
        answerEn:
          'Yes. Alfaisal’s international undergraduate admissions framework accepts SAT, ACT, A-Levels, IB, MCAT, or UCAT scores paired with IELTS Academic or TOEFL iBT in place of Arabic-medium Qudurat/Tahseely exams.',
        sourceUrls: ['https://oise.alfaisal.edu/ug-programs'],
      },
      {
        questionEn: 'What language are degrees taught in at Alfaisal University?',
        answerEn:
          'Alfaisal University delivers its medicine, pharmacy, engineering, computing, science, and business curricula in English (with selected law modules following Saudi regulatory requirements); confirm per-programme details on oise.alfaisal.edu.',
        sourceUrls: ['https://www.alfaisal.edu/en/about', 'https://oise.alfaisal.edu/ug-programs'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat', 'act', 'mcat', 'ucat'],
    relatedCollegeSlugs: ['alfaisal-university', 'king-saud-university', 'kaust', 'king-fahd-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-king-saud-university',
      'how-to-get-admission-in-kfupm',
      'cost-of-living-for-students-in-qatar-and-saudi-arabia',
    ],
    sources: [
      { label: 'Alfaisal University — About & Six Colleges (Founded 2002)', url: 'https://www.alfaisal.edu/en/about' },
      { label: 'Alfaisal University — Undergraduate Admissions & Accepted Tests', url: 'https://oise.alfaisal.edu/ug-programs' },
      { label: 'Alfaisal University — Graduate School Admissions FAQs', url: 'https://gradschool.alfaisal.edu/faq' },
      { label: 'Saudi Ministry of Education — Official Portal', url: SAUDI_MOE_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Alfaisal University admission', 'Alfaisal College of Medicine Riyadh international', 'Alfaisal SAT Qudurat'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'saudi-higher-education-system-and-recognition'],
  },
  {
    slug: 'carnegie-mellon-university-in-qatar-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'CMU-Q (Doha) Admission: Common App, CS, AI & Business Majors',
    descriptionEn:
      'Step-by-step admissions guide to Carnegie Mellon University in Qatar (CMU-Q) in Doha Education City: CS, AI, Information Systems, Business & Biological Sciences, Common App deadlines, SAT/ACT, QF aid, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus location', value: 'Education City, Doha, Qatar (opened 2004; branch campus awarding Pittsburgh CMU BS degrees)' },
      { label: 'Undergraduate majors', value: 'Computer Science, Artificial Intelligence, Information Systems, Business Administration, Biological Sciences' },
      { label: 'Application platform', value: 'Common Application (`Common App`) — Early Decision & Regular Decision' },
      { label: 'Testing rules', value: 'TOEFL iBT, IELTS Academic, or Duolingo English Test + major/curriculum-specific SAT or ACT rules' },
    ],
    sections: [
      {
        headingEn: 'Pittsburgh Carnegie Mellon BS degrees in Doha’s Education City',
        bodyEn:
          'Opened in 2004 in partnership with Qatar Foundation, Carnegie Mellon University in Qatar (CMU-Q) delivers Carnegie Mellon’s undergraduate curricula in Doha’s Education City, awarding identical Carnegie Mellon Bachelor of Science diplomas across Computer Science, Artificial Intelligence, Information Systems, Business Administration, and Biological Sciences (supported by Humanities and Sciences faculty).\n\nStudents can also cross-register for courses across neighbouring Education City campuses including Georgetown, Northwestern, and HBKU.',
        sourceUrls: [
          'https://www.qatar.cmu.edu/about/history-and-traditions/',
          'https://www.qatar.cmu.edu/academics/',
        ],
      },
      {
        headingEn: 'Qatari citizen and resident Common App admission & QF sponsorships',
        audience: 'domestic',
        bodyEn:
          'Qatari citizens and Qatar-based secondary students apply exclusively through the Common Application under Early Decision or Regular Decision, submitting high-school transcripts, counsellor/teacher recommendations, essays, TOEFL/IELTS/Duolingo scores (unless waived), and SAT/ACT scores where required for quantitative majors; Qatari nationals can pair admission with government scholarship sponsorship.',
        sourceUrls: [
          'https://www.qatar.cmu.edu/admission/how-to-apply/',
        ],
      },
      {
        headingEn: 'International Common App holistic review, Qatar Foundation aid & visas',
        audience: 'international',
        bodyEn:
          'International applicants worldwide submit the Common Application directly to Carnegie Mellon University in Qatar (selecting CMU-Q separately from Pittsburgh on the Common App), attaching official secondary transcripts, teacher evaluations, official TOEFL iBT, IELTS Academic, or Duolingo English Test scores (unless meeting CMU-Q’s waiver criteria), and SAT or ACT results per first-choice major and curriculum rules.\n\nAdmitted international students can apply for Qatar Foundation need-based financial aid and Grants/Loans, and CMU-Q coordinates Qatar Educational Residence Visa sponsorship upon enrolment; rules change frequently, so verify current testing policies and visa steps on `qatar.cmu.edu` and `hukoomi.gov.qa` before acting.',
        sourceUrls: [
          'https://www.qatar.cmu.edu/admission/how-to-apply/',
          QATAR_STUDENT_VISA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I apply to both Carnegie Mellon Pittsburgh and CMU-Q in the same cycle?',
        answerEn:
          'CMU-Q uses its own Common App listing and holistic Doha admissions committee; check CMU-Q’s current Early Decision binding rules and dual-campus policy on qatar.cmu.edu/admission/how-to-apply/ before submitting.',
        sourceUrls: ['https://www.qatar.cmu.edu/admission/how-to-apply/'],
      },
      {
        questionEn: 'Which English proficiency exams does Carnegie Mellon University in Qatar accept?',
        answerEn:
          'CMU-Q accepts official TOEFL iBT, IELTS Academic, and Duolingo English Test results from applicants who do not qualify for an English-medium curriculum waiver.',
        sourceUrls: ['https://www.qatar.cmu.edu/admission/how-to-apply/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'carnegie-mellon-university-in-qatar',
      'georgetown-university-in-qatar',
      'hamad-bin-khalifa-university',
      'qatar-university',
    ],
    relatedGuideSlugs: [
      'qatar-education-city-universities-guide',
      'qatar-university-and-education-city-scholarships',
      'qatar-student-visa-guide',
    ],
    sources: [
      { label: 'CMU-Q — History and Traditions (Opened 2004)', url: 'https://www.qatar.cmu.edu/about/history-and-traditions/' },
      { label: 'CMU-Q — Undergraduate Degree Programmes', url: 'https://www.qatar.cmu.edu/academics/' },
      { label: 'CMU-Q — How to Apply (Common App & Testing Rules)', url: 'https://www.qatar.cmu.edu/admission/how-to-apply/' },
      { label: 'Qatar Hukoomi — Educational Residence Visa Service', url: QATAR_STUDENT_VISA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['CMU-Q admission', 'Carnegie Mellon Qatar Common App Computer Science', 'Education City Doha CMU'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'middle-east-branch-campuses'],
  },
  {
    slug: 'georgetown-university-in-qatar-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Georgetown in Qatar (GU-Q) Admission: BSFS, Common App & MA',
    descriptionEn:
      'Admissions guide to Georgetown University in Qatar (GU-Q) in Doha Education City: Walsh School of Foreign Service BSFS majors & MA in International Politics and Security, Common App / GU-Q portal, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & school', value: 'Education City, Doha, Qatar (established 2005; Walsh School of Foreign Service campus)' },
      { label: 'Degrees awarded', value: 'Bachelor of Science in Foreign Service (BSFS) & MA in International Politics and Security' },
      { label: 'Undergrad portals', value: 'Common Application or GU-Q Application (SAT/ACT test-flexible; TOEFL/IELTS/Duolingo)' },
      { label: 'Graduate MA route', value: 'Direct online GU-Q graduate portal (TOEFL iBT / IELTS; GRE optional)' },
    ],
    sections: [
      {
        headingEn: 'Walsh School of Foreign Service BSFS & graduate diplomacy in Doha',
        bodyEn:
          'Established in Doha’s Education City in 2005 in partnership with Qatar Foundation, Georgetown University in Qatar (GU-Q) delivers Georgetown’s Bachelor of Science in Foreign Service (BSFS) — covering Culture and Politics, International Economics, International History, and International Politics — alongside executive and graduate degrees including the Master of Arts in International Politics and Security.',
        sourceUrls: [
          'https://www.qatar.georgetown.edu/about/',
          'https://guq.qatar.georgetown.edu/academics/master-of-arts-in-international-politics-and-security/',
        ],
      },
      {
        headingEn: 'Qatari domestic & resident BSFS and MA applications',
        audience: 'domestic',
        bodyEn:
          'Qatari citizens and local secondary-school students apply for the four-year BSFS via either the Common Application or the standalone GU-Q Application under GU-Q’s test-flexible SAT/ACT policy, submitting official TOEFL, IELTS, or Duolingo scores unless waived; local graduates apply directly online for the MA in International Politics and Security.',
        sourceUrls: [
          'https://www.qatar.georgetown.edu/admissions/how-to-apply/',
          'https://guq.qatar.georgetown.edu/academics/master-of-arts-in-international-politics-and-security/',
        ],
      },
      {
        headingEn: 'International holistic admissions, need-blind/QF financial aid & visas',
        audience: 'international',
        bodyEn:
          'International undergraduate candidates apply through the Common App or GU-Q Application with certified English translations of secondary transcripts, recommendations, essays, and official TOEFL iBT, IELTS Academic, or Duolingo English Test scores (waivable via qualifying SAT/ACT Reading & Writing scores under GU-Q rules). International MA applicants submit bachelor’s transcripts, statements, references, and TOEFL/IELTS scores (GRE is optional).\n\nEligible international students access GU-Q and Qatar Foundation financial aid packages, and admitted full-time students receive Qatar Educational Residence Visa sponsorship; rules change frequently, so verify current deadlines and visa rules on `qatar.georgetown.edu` and `hukoomi.gov.qa`.',
        sourceUrls: [
          'https://www.qatar.georgetown.edu/admissions/how-to-apply/',
          'https://guq.qatar.georgetown.edu/academics/master-of-arts-in-international-politics-and-security/',
          QATAR_STUDENT_VISA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Georgetown University in Qatar accept the Common Application?',
        answerEn:
          'Yes. First-year BSFS applicants can submit either the Common Application or Georgetown University in Qatar’s own online application — both are reviewed equally.',
        sourceUrls: ['https://www.qatar.georgetown.edu/admissions/how-to-apply/'],
      },
      {
        questionEn: 'Is the GRE required for GU-Q’s Master of Arts in International Politics and Security?',
        answerEn:
          'No. GRE scores are optional for the MA in International Politics and Security, though applicants without an English-medium bachelor’s degree must submit official TOEFL iBT or IELTS scores.',
        sourceUrls: ['https://guq.qatar.georgetown.edu/academics/master-of-arts-in-international-politics-and-security/'],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'duolingo-english-test', 'sat', 'act', 'gre'],
    relatedCollegeSlugs: [
      'georgetown-university-in-qatar',
      'carnegie-mellon-university-in-qatar',
      'northwestern-university-in-qatar',
      'hamad-bin-khalifa-university',
    ],
    relatedGuideSlugs: [
      'qatar-education-city-universities-guide',
      'qatar-university-and-education-city-scholarships',
      'qatar-student-visa-guide',
    ],
    sources: [
      { label: 'Georgetown University in Qatar — About GU-Q (Established 2005)', url: 'https://www.qatar.georgetown.edu/about/' },
      { label: 'GU-Q — Undergraduate How to Apply (Common App & Test-Flexible Rules)', url: 'https://www.qatar.georgetown.edu/admissions/how-to-apply/' },
      { label: 'GU-Q — MA in International Politics and Security Admissions', url: 'https://guq.qatar.georgetown.edu/academics/master-of-arts-in-international-politics-and-security/' },
      { label: 'Qatar Hukoomi — Educational Residence Visa Service', url: QATAR_STUDENT_VISA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Georgetown University in Qatar admission', 'GU-Q BSFS Common App Doha', 'Georgetown Qatar Foreign Service'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'middle-east-branch-campuses'],
  },
  {
    slug: 'university-of-doha-for-science-and-technology-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'UDST (Doha) Admission: 5 Applied Colleges, Placement & Visas',
    descriptionEn:
      'Complete admissions guide to University of Doha for Science and Technology (UDST): Qatar’s national applied university across Engineering, Computing/IT, Business & Health Sciences, placement exemptions, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Doha campus', value: 'Al Tarfa, Doha, Qatar (established 2022 by Amiri Decision No. 13; national applied university)' },
      { label: 'Five colleges', value: 'Engineering & Technology, Computing & Information Technology, Business, Health Sciences, General Education' },
      { label: 'Placement & waivers', value: 'UDST English & Math Placement Tests — exempted via qualifying IELTS Academic, TOEFL iBT, SAT, or ACT' },
      { label: 'Degree levels', value: 'Applied Diplomas, Applied Bachelor’s & Applied Master’s degrees (`udst.edu.qa`)' },
    ],
    sections: [
      {
        headingEn: 'Qatar’s national applied university across five practice-led colleges',
        bodyEn:
          'Established in 2022 by Amiri Decision No. 13 (building on two decades as College of the North Atlantic – Qatar), the University of Doha for Science and Technology (UDST) is a national public applied university in Doha. UDST delivers lab-intensive diplomas, applied bachelor’s, and applied master’s programmes across five colleges: Engineering and Technology; Computing and Information Technology; Business; Health Sciences; and General Education.',
        sourceUrls: [
          'https://www.udst.edu.qa/about-udst',
        ],
      },
      {
        headingEn: 'Qatari citizen and resident direct online admissions & placement tests',
        audience: 'domestic',
        bodyEn:
          'Qatari citizens (who qualify for tuition-exempt undergraduate policy per national rules) and children of Qatari mothers or Doha residents apply directly online on `udst.edu.qa`, booking UDST’s on-campus English and Mathematics Placement Tests unless presenting valid IELTS Academic, TOEFL iBT, SAT, or ACT exemption scores.',
        sourceUrls: [
          'https://www.udst.edu.qa/admissions-requirements',
          'https://www.udst.edu.qa/admissions/how-apply-0',
        ],
      },
      {
        headingEn: 'International applicant deadlines, test exemptions & Qatar student visas',
        audience: 'international',
        bodyEn:
          'International applicants outside Qatar submit an earlier offshore online application window via `udst.edu.qa/admissions/how-apply-0`, uploading certified secondary or undergraduate transcripts (with official English translations where applicable) and official IELTS Academic, TOEFL iBT, SAT, or ACT scores to meet placement thresholds remotely.\n\nAdmitted international students complete UDST student sponsorship steps for a Qatar Educational Residence Visa and medical/QID issuance upon arrival in Doha; rules change frequently, so verify current international intake windows, Amiri/merit scholarships, and visa requirements on `udst.edu.qa` and `hukoomi.gov.qa` before acting.',
        sourceUrls: [
          'https://www.udst.edu.qa/admissions-requirements',
          'https://www.udst.edu.qa/admissions/how-apply-0',
          QATAR_STUDENT_VISA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which standardised tests exempt UDST applicants from sitting internal placement exams?',
        answerEn:
          'UDST grants English placement exemptions for qualifying IELTS Academic or TOEFL iBT scores and Mathematics placement exemptions for qualifying SAT or ACT math scores submitted within their validity window.',
        sourceUrls: ['https://www.udst.edu.qa/admissions-requirements'],
      },
      {
        questionEn: 'Is UDST part of Qatar University or an independent public institution?',
        answerEn:
          'UDST is a separate national public applied university in Doha established under Amiri Decision No. 13 of 2022, distinct from Qatar University and Education City branch campuses.',
        sourceUrls: ['https://www.udst.edu.qa/about-udst'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat', 'act'],
    relatedCollegeSlugs: [
      'university-of-doha-for-science-and-technology',
      'qatar-university',
      'hamad-bin-khalifa-university',
      'carnegie-mellon-university-in-qatar',
    ],
    relatedGuideSlugs: [
      'how-to-apply-to-universities-in-qatar',
      'scholarships-for-international-students-in-qatar',
      'qatar-student-visa-guide',
    ],
    sources: [
      { label: 'UDST — About University of Doha for Science and Technology (2022)', url: 'https://www.udst.edu.qa/about-udst' },
      { label: 'UDST — Admissions & Placement Test Exemption Requirements', url: 'https://www.udst.edu.qa/admissions-requirements' },
      { label: 'UDST — Step-by-Step How to Apply Guide', url: 'https://www.udst.edu.qa/admissions/how-apply-0' },
      { label: 'Qatar Hukoomi — Educational Residence Visa Service', url: QATAR_STUDENT_VISA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['UDST Doha admission', 'University of Doha for Science and Technology apply', 'UDST placement test exemption'],
    tags: ['middle-east-admissions', 'middle-east-universities'],
  },
];
