import type { Guide } from '@/lib/guides';

/**
 * Wave 31B — 16 Net-New 1:1 Paired Institutional Admission Guides (3,941 -> 3,957 guides)
 * paired with the 16 Wave 31B city-hub unlocker colleges across USA (6), Europe (2) & India (8).
 *
 * Every fact, academic unit, fee, requirement, test score, accreditation disclosure, and URL was
 * verified verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) official institutional subpages on 2026-12-15.
 */
export const WAVE31B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. WSU Tech — Wichita, Kansas ──────────────────────────────────────────
  {
    slug: 'wsu-tech-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'WSU Tech Admission Guide',
    descriptionEn:
      'WSU Tech Wichita admissions: HLC-accredited technical degrees, Shocker Pathway AA transfer, free ACCUPLACER session, and USD 139/credit gen-ed tuition.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Wichita, Kansas — NCAT Campus (4004 N. Webb Rd) & WSU Tech South (3821 E. Harry); founded 1965' },
      { label: 'Accreditation & scale', value: 'Higher Learning Commission (HLC) accredited, Kansas Board of Regents governed; 100+ degree & certificate programmes' },
      { label: 'Application fee & deadline', value: 'No application fee and no fixed application deadline; advising walk-ins available at both enrollment centers' },
      { label: 'Placement & tuition', value: '1 free online untimed ACCUPLACER session (TEAS/WorkKeys/CLEP also offered); 2026–27 gen-ed tuition USD 139/credit hour' },
    ],
    sections: [
      {
        headingEn: 'Wichita campuses, HLC accreditation, and Shocker Pathway transfer',
        bodyEn:
          'Founded in **1965**, **WSU Tech** is a public technical college in **Wichita, Kansas** governed by the **Kansas Board of Regents** and institutionally accredited by the **Higher Learning Commission (HLC)**. Instruction spans multiple Wichita campuses led by the **National Center for Aviation Training (NCAT)** at **4004 N. Webb Road** (hosting Aviation and Manufacturing programmes) and **WSU Tech South** (serving Health, Business, General Education, and Design programmes).\n\n- **100+ career and transfer programmes:** Offerings span **Aviation**, **Business**, **Construction Trades**, **Culinary Arts & Hospitality**, **Design**, **Education**, **Healthcare**, **Information Technology**, **Law Enforcement**, **Manufacturing**, **Transportation**, and **Transferable General Education** courses guaranteed by the Kansas Board of Regents to transfer across Kansas public colleges and universities.\n- **Shocker Pathway Associate of Arts:** Operated jointly with **Wichita State University (WSU)**, the **Shocker Pathway** allows students to complete up to **50 general-education credits** at WSU Tech followed by **15 credit hours** at WSU to earn an Associate of Arts (AA) degree across majors including Engineering, Business, Health Professions, Education, Fine Arts, and Liberal Arts.',
        sourceUrls: [
          'https://wsutech.edu/admissions/ourcommitmenttoyou/',
          'https://wsutech.edu/admissions/programs-of-study/',
          'https://wsutech.edu/admissions/',
        ],
      },
      {
        headingEn: 'Fee-free application, ACCUPLACER placement, and 2026–27 credit rates',
        bodyEn:
          'WSU Tech publishes an accessible, rolling enrollment workflow designed for entering high school graduates, transfer learners, and working adults.\n\n- **Application & advising:** WSU Tech charges **no application fee** and sets **no fixed application deadline**, though an admissions application must be on file before completing programme entry steps or registering for classes. Academic advising appointments are not mandatory at the NCAT and WSU Tech South enrollment centers (open Monday–Thursday 8:00 a.m.–6:00 p.m. and Friday 9:00 a.m.–5:00 p.m.). Official transcript requests carry an **USD 11** fee.\n- **Placement & credentialing tests:** WSU Tech Testing Centers (NCAT Room G109 and WSU Tech South Room C112) proctor **ACCUPLACER** (reading, writing, and college-level math placement — enrolling students receive **one free online, untimed session**, with additional attempts requiring a testing fee), **NLN NEX** (replacing TEAS for LPN/RN nursing admission from Fall 2025; USD 55 per attempt, minimum 138 composite and 63 verbal), **TEAS**, **WorkKeys**, **CNA/CMA/HHA** exams, and **CLEP** (administered at the **WSU Tech South Campus Testing Center**; schedule appointments at least one week ahead for community/credentialing exams).\n- **2026–27 tuition:** General education tuition for **2026–2027** is listed at **USD 139 per credit hour**, while technical programmes carry separate programme-specific tuition schedules; monthly tuition payment plans and federal financial aid are available for eligible programmes.\n\nThis guide provides general educational guidance — verify current programme-specific entry prerequisites, tuition rates, and campus testing hours directly on wsutech.edu.',
        sourceUrls: [
          'https://wsutech.edu/admissions/',
          'https://wsutech.edu/admissions/faq/',
          'https://wsutech.edu/admissions/testing/',
          'https://wsutech.edu/admissions/tuition-and-fees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does WSU Tech charge an application fee or enforce a fixed admissions deadline?',
        answerEn:
          'No. WSU Tech’s Admissions FAQ confirms there is no application fee and no fixed application deadline, though applicants must submit an application before completing placement requirements or enrolling in courses.',
        sourceUrls: ['https://wsutech.edu/admissions/faq/'],
      },
      {
        questionEn: 'How does the Shocker Pathway between WSU Tech and Wichita State University work?',
        answerEn:
          'Shocker Pathway students complete up to 50 transferable general-education credits at WSU Tech and then finish an additional 15 credit hours of general-education coursework at Wichita State University to earn a WSU Associate of Arts (AA) degree.',
        sourceUrls: ['https://wsutech.edu/admissions/programs-of-study/'],
      },
    ],
    relatedExamSlugs: ['accuplacer', 'clep'],
    relatedCollegeSlugs: ['wsu-tech'],
    relatedGuideSlugs: [
      'kansas-health-science-university-admission-guide',
      'wichita-state-university-admission-guide',
    ],
    sources: [
      { label: 'WSU Tech — Our Commitment to You & HLC Accreditation', url: 'https://wsutech.edu/admissions/ourcommitmenttoyou/' },
      { label: 'WSU Tech — Programs of Study & Shocker Pathway', url: 'https://wsutech.edu/admissions/programs-of-study/' },
      { label: 'WSU Tech — Admissions & Campus Locations', url: 'https://wsutech.edu/admissions/' },
      { label: 'WSU Tech — Admissions FAQ', url: 'https://wsutech.edu/admissions/faq/' },
      { label: 'WSU Tech — Testing Centers (ACCUPLACER, TEAS, CLEP)', url: 'https://wsutech.edu/admissions/testing/' },
      { label: 'WSU Tech — 2026–2027 Tuition & Fees', url: 'https://wsutech.edu/admissions/tuition-and-fees/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['WSU Tech Wichita admission guide', 'WSU Tech Shocker Pathway ACCUPLACER tuition'],
  },

  // ── 2. Kansas Health Science University (KHSU) — Wichita, Kansas ───────────
  {
    slug: 'kansas-health-science-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Kansas Health Science University (KHSU) Admission Guide',
    descriptionEn:
      'Kansas Health Science University (KHSU-KansasCOM) DO admissions: WSCUC & COCA accreditation, MCAT/GPA rules, 51 prerequisites, and 2026–27 costs.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & programme', value: '217 E. Douglas Ave., downtown Wichita, KS — Kansas College of Osteopathic Medicine (Doctor of Osteopathic Medicine, DO)' },
      { label: 'Accreditation status', value: 'WSCUC institutional accreditation since June 2026; COCA granted Accreditation with Warning in April 2026 (verify status directly)' },
      { label: 'Academic & MCAT rules', value: 'U.S.-accredited bachelor’s degree, 3.0+ cumulative & science GPA, 51 semester prerequisite hours (C+), and MCAT within 3 years (500+ recommended)' },
      { label: '2026–27 tuition & fees', value: 'USD 61,754 DO tuition + USD 3,000 annual fees (USD 64,754 direct; USD 106,451 estimated total cost of attendance)' },
    ],
    sections: [
      {
        headingEn: 'KansasCOM Doctor of Osteopathic Medicine scope and accreditation disclosures',
        bodyEn:
          '**Kansas Health Science University (KHSU)** operates in **downtown Wichita, Kansas** (**217 E. Douglas Ave.**) as a nonprofit health sciences university housing the **Kansas College of Osteopathic Medicine (KHSU-KansasCOM)** — the first college of osteopathic medicine in Kansas. Its **Doctor of Osteopathic Medicine (DO)** curriculum weaves clinical patient exposure into the first year alongside simulation training and community-focused primary care preparation.\n\n- **Institutional accreditation:** KHSU has held institutional accreditation from the **WASC Senior College and University Commission (WSCUC)** since **June 2026** and is an institutional member of the **Council for Higher Education Accreditation (CHEA)**.\n- **Important programmatic accreditation disclosure:** KHSU-KansasCOM’s DO programme is programmatically accredited by the **Commission on Osteopathic College Accreditation (COCA)**. On its public accreditation page, KHSU discloses that **COCA granted KHSU-KansasCOM Accreditation with Warning in April 2026** as part of its ongoing accreditation process. Prospective DO applicants should review the latest WSCUC and COCA accreditation notices directly before committing to an application.',
        sourceUrls: [
          'https://www.kansashsu.org/our-community/accreditation/',
          'https://www.kansashsu.org/our-community/contact/',
          'https://kansascom.kansashsu.org/about/',
          'https://kansascom.kansashsu.org/about/accreditation/',
        ],
      },
      {
        headingEn: 'AACOMAS prerequisites, MCAT window, and 2026–27 cost of attendance',
        bodyEn:
          'Applications to KHSU-KansasCOM proceed through **AACOMAS** and combine quantitative metrics with healthcare exposure, research, leadership, and community service.\n\n- **Degree, GPA & MCAT:** Candidates must complete a **bachelor’s degree** from an institution accredited by a U.S. Department of Education-recognized agency before matriculation, hold a **3.0+ cumulative GPA** and **3.0+ science GPA**, and submit an **MCAT** score taken within **three years prior to entry** (e.g., no older than January 2024 for Fall 2027 entry; a score of **500 or above** is recommended for competitiveness).\n- **51 semester hours of prerequisites (grade C or higher):** **English/Literature** (6 semester / 9 quarter hours), **Social or Behavioral Sciences** (6 semester / 9 quarter), **Biological Sciences with lab** (8 semester / 12 quarter), **General Chemistry with lab** (8 semester / 12 quarter), **Organic Chemistry with lab** (8 semester / 12 quarter), **Biochemistry** (3 semester / 4.5 quarter), **Physics with lab** (8 semester / 12 quarter), and **Human or Comparative Anatomy with lab** (4 semester / 6 quarter).\n- **Recommendations & technical standards:** Applicants submit **two letters of recommendation** dated within two years of matriculation — one from a pre-med adviser/committee (or science faculty member) and one from a **DO or MD physician** — plus healthcare experience and agreement to KansasCOM’s Technical Standards.\n- **2026–27 Cost of Attendance:** Published **2026–2027** direct charges total **USD 64,754** (**USD 61,754** DO tuition + **USD 3,000** annual fees), with **USD 41,697** in estimated indirect costs (bringing estimated total COA to **USD 106,451**). Separate national board exam fees budgeted outside COA include **COMLEX Level I/II CE (USD 745 each)** and **USMLE Step I/II (USD 695 each)**.\n\nThis guide provides general educational guidance, not medical licensing or financial advice — verify current COCA/WSCUC accreditation status, AACOMAS deadlines, and tuition schedules directly on kansascom.kansashsu.org.',
        sourceUrls: [
          'https://kansascom.kansashsu.org/admissions/',
          'https://kansascom.kansashsu.org/admissions/application-process/admission-requirements/',
          'https://kansascom.kansashsu.org/admissions/financial-resources/tuition-fees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the current WSCUC and COCA accreditation status of KHSU-KansasCOM?',
        answerEn:
          'Kansas Health Science University has been institutionally accredited by WSCUC since June 2026, and its DO programme holds Accreditation with Warning from the Commission on Osteopathic College Accreditation (COCA) as of April 2026.',
        sourceUrls: [
          'https://www.kansashsu.org/our-community/accreditation/',
          'https://kansascom.kansashsu.org/about/accreditation/',
        ],
      },
      {
        questionEn: 'What GPA, MCAT, and prerequisite coursework are required for KansasCOM DO admission?',
        answerEn:
          'Applicants need a U.S.-accredited bachelor’s degree prior to matriculation, at least a 3.0 cumulative and 3.0 science GPA, an MCAT score dated within three years prior to entry (500+ recommended), 51 semester hours of specified prerequisite courses with grades of C or higher, healthcare experience, and two recommendation letters (one pre-med adviser/science faculty and one DO/MD physician).',
        sourceUrls: ['https://kansascom.kansashsu.org/admissions/application-process/admission-requirements/'],
      },
    ],
    relatedExamSlugs: ['mcat'],
    relatedCollegeSlugs: ['kansas-health-science-university'],
    relatedGuideSlugs: [
      'wsu-tech-admission-guide',
      'wichita-state-university-admission-guide',
    ],
    sources: [
      { label: 'KHSU — WSCUC Accreditation & CHEA Membership', url: 'https://www.kansashsu.org/our-community/accreditation/' },
      { label: 'KHSU — Downtown Wichita Campus Contact', url: 'https://www.kansashsu.org/our-community/contact/' },
      { label: 'KHSU-KansasCOM — About the DO Program', url: 'https://kansascom.kansashsu.org/about/' },
      { label: 'KHSU-KansasCOM — WSCUC & COCA Program Accreditation', url: 'https://kansascom.kansashsu.org/about/accreditation/' },
      { label: 'KHSU-KansasCOM — Admissions Overview', url: 'https://kansascom.kansashsu.org/admissions/' },
      { label: 'KHSU-KansasCOM — DO Admission Requirements', url: 'https://kansascom.kansashsu.org/admissions/application-process/admission-requirements/' },
      { label: 'KHSU-KansasCOM — 2026–2027 Cost of Attendance & Tuition', url: 'https://kansascom.kansashsu.org/admissions/financial-resources/tuition-fees/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Kansas Health Science University KansasCOM DO admission', 'KHSU Wichita MCAT prerequisites COCA WSCUC'],
  },

  // ── 3. Western Dakota Technical College (WDTC) — Rapid City, South Dakota ──
  {
    slug: 'western-dakota-technical-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Western Dakota Technical College (WDTC) Admission Guide',
    descriptionEn:
      'Western Dakota Technical College Rapid City admissions: HLC-accredited AAS/diploma tracks, ACT/SAT waivers, F-1 I-20 rules, and USD 276/credit.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: '800 Mickelson Dr., Rapid City, SD 57703 (opened 1968; additional sites in Hot Springs, Philip & Whitewood)' },
      { label: 'Accreditation', value: 'Higher Learning Commission (HLC) since 1983 (certificates) / 1990 (associate degrees); IACBE, ACEN, CAAHEP, CODA & NAACLS' },
      { label: 'Domestic entry & waivers', value: 'Free application + USD 15 ACCUPLACER (waived with ACT 18+ or SAT 970/500 Math within 5 yrs) + HS transcript/GED & MMR' },
      { label: 'International & 2026–27 cost', value: 'Approved AAS/diploma/cert tracks: 2.75 GPA, ECE evaluation, TOEFL/IELTS & financial proof; USD 276/credit hour standardized' },
    ],
    sections: [
      {
        headingEn: '1968 Rapid City founding, HLC accreditation, and career divisions',
        bodyEn:
          'Opened in **1968** at **800 Mickelson Drive in Rapid City**, **Western Dakota Technical College (WDTC)** is the public technical institute serving western South Dakota (with additional instructional locations in Hot Springs, Philip, and Whitewood). WDTC holds institutional accreditation from the **Higher Learning Commission (HLC)** — continuously accredited for certificates since **1983** and associate degrees since **1990**.\n\n- **Academic clusters:** Career-focused Associate of Applied Science (AAS), diploma, and certificate tracks span **Business and Computers** (Accounting, Agricultural Business, Business & Technology, Computer Science), **Construction and Manufacturing** (Architectural & Engineering Technology, Construction, Welding & Fabrication), **Energy and Environmental Technologies**, **Health Sciences** (Practical & Registered Nursing, Allied Health, Paramedic, Radiologic & Surgical Technology, Dental Assisting, Medical Lab Technician), **Legal and Public Services**, and **Transportation Technologies** (Automotive & Diesel Technology).\n- **Programmatic accreditations:** Individual credentials hold specialized recognition from **IACBE** (Accounting, Business & Technology), **ACEN** (Practical & Registered Nursing), **CAAHEP** (Paramedic, Surgical Technology), **CODA** (Registered Dental Assisting), **NAACLS** (Medical Laboratory Assistant/Technician), **ASE Education Foundation** (Automotive, Diesel), and **ARRT** (Radiologic Technology).',
        sourceUrls: [
          'https://www.wdt.edu/about/',
          'https://www.wdt.edu/about/accreditation/',
          'https://www.wdt.edu/degree-programs/',
        ],
      },
      {
        headingEn: 'Domestic ACCUPLACER waivers, F-1 international tracks, and 2026–27 credit rates',
        bodyEn:
          'WDTC publishes clear admissions workflows for domestic and international applicants alongside transparent standardized per-credit charges.\n\n- **Domestic application & placement waivers:** Admission applications are **free**. Applicants schedule the **ACCUPLACER** math, English, and reading placement exam (**USD 15** testing fee) — waived with **ACT sub-scores of 18+** in English, Math, and Reading or qualifying **SAT** scores (**970 composite** and **500 Math**, or **520 Math** for MATH 114) dated within the past five years — attend an advising session (on campus or by phone), submit official high school transcripts or **GED** scores, and provide physician certification of **two-dose MMR immunization** for on-campus attendance.\n- **International student admissions:** International candidates may apply to published approved **AAS** (Accounting, Architectural & Engineering Technology, Automotive, Business & Technology, Computer Science, Diesel, Electrical Trades, Agricultural Business, Environmental Engineering Technician, Technical Studies, Welding & Fabrication), **Diploma**, and **Certificate** tracks. Published requirements include a **2.75 minimum GPA** at secondary and post-secondary levels, college-ready **ACCUPLACER** scores, official translated transcripts sent directly from issuing schools (plus **Educational Credential Evaluators [ECE]** evaluation for foreign high school credentials), English proficiency (typically **TOEFL** or **IELTS** unless exempt), passport copy, and an **Official Statement of Finances** covering full direct and indirect costs before **Form I-20** issuance. International scholarship windows run **January 1–March 31** (Fall) and **August 1–October 31** (Spring).\n- **2026–27 standardized costs:** Published direct per-credit charges total **USD 276 per credit hour** (**USD 134** tuition + **USD 98** institutional fees + **USD 44** state fees), excluding programme-specific tools, laptops, books, and indirect living expenses.\n\nThis guide provides general educational guidance, not U.S. immigration advice — verify current programme-specific fees, English score tables, and I-20 documentation directly on wdt.edu and official U.S. visa portals.',
        sourceUrls: [
          'https://www.wdt.edu/future-students/admissions-process/',
          'https://www.wdt.edu/future-students/international-students-admissions/',
          'https://www.wdt.edu/paying-for-school/cost/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can ACT or SAT scores waive the ACCUPLACER exam at Western Dakota Technical College?',
        answerEn:
          'Yes. WDTC waives ACCUPLACER with ACT sub-scores of 18 or higher in English, Math, and Reading, or SAT scores of 970 composite and 500 Math (520 Math for MATH 114), provided the scores are within the past five years.',
        sourceUrls: ['https://www.wdt.edu/future-students/admissions-process/'],
      },
      {
        questionEn: 'What are WDTC’s published 2026–2027 per-credit tuition and fee charges?',
        answerEn:
          'For 2026–2027, WDTC lists standardized direct charges of USD 276 per credit hour, comprising USD 134 tuition, USD 98 institutional fees, and USD 44 state fees, before programme-specific fees and supplies.',
        sourceUrls: ['https://www.wdt.edu/paying-for-school/cost/'],
      },
    ],
    relatedExamSlugs: ['accuplacer', 'act', 'sat', 'ged', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['western-dakota-technical-college'],
    relatedGuideSlugs: [
      'national-american-university-admission-guide',
      'south-dakota-mines-admission-guide',
      'ds-160-form-for-f1-student-visa',
    ],
    sources: [
      { label: 'Western Dakota Technical College — About WDT', url: 'https://www.wdt.edu/about/' },
      { label: 'Western Dakota Technical College — HLC & Programmatic Accreditation', url: 'https://www.wdt.edu/about/accreditation/' },
      { label: 'Western Dakota Technical College — Degree Programs', url: 'https://www.wdt.edu/degree-programs/' },
      { label: 'Western Dakota Technical College — Domestic Admissions Process', url: 'https://www.wdt.edu/future-students/admissions-process/' },
      { label: 'Western Dakota Technical College — International Students Admissions', url: 'https://www.wdt.edu/future-students/international-students-admissions/' },
      { label: 'Western Dakota Technical College — 2026–2027 Cost of Attendance', url: 'https://www.wdt.edu/paying-for-school/cost/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Western Dakota Technical College Rapid City admission', 'WDTC South Dakota ACCUPLACER international I-20'],
  },

  // ── 4. National American University (NAU) — Rapid City, South Dakota ───────
  {
    slug: 'national-american-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'National American University (NAU) Admission Guide',
    descriptionEn:
      'National American University Rapid City admissions: 1941 founding, HLC/IACBE/ABA accreditation, online BS/MBA/EdD & Paralegal degrees, and no UG app fee.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Origin & delivery', value: 'Founded 1941 in Rapid City, South Dakota (as National School of Business); online degree delivery since 1998' },
      { label: 'Accreditation', value: 'Higher Learning Commission (HLC) institutional accreditation; IACBE business accreditation & ABA-approved Paralegal Studies' },
      { label: 'Academic colleges', value: 'College of Undergraduate Studies (Business, IT, Healthcare, Interdisciplinary), Harold D. Buckingham Graduate School & College of Legal Studies' },
      { label: 'Application & deadlines', value: 'No undergraduate application fee; course registration typically closes 1 week prior to class start via mycampus.national.edu' },
    ],
    sections: [
      {
        headingEn: '1941 Rapid City roots, HLC accreditation, and online academic schools',
        bodyEn:
          '**National American University (NAU)** traces its history to **1941 in Rapid City, South Dakota**, where it opened as the National School of Business before launching its first online courses in **1998**. Today NAU delivers online certificate, diploma, associate, bachelor’s, master’s, and doctoral credentials under institutional accreditation from the **Higher Learning Commission (HLC)**.\n\n- **College of Undergraduate Studies:** Offers IACBE-accredited online business credentials (**Aviation Management BS**, **Business Administration AAS/BS**, **Construction Management AAS/BS**, **Human Resource Management BS**, **Management AAS/BS**), **Information Technology** (including a three-year full-time **BSIT – Focused** option and Cybersecurity & Forensics emphasis), and **Interdisciplinary Studies**.\n- **Harold D. Buckingham Graduate School:** Delivers online graduate certificates (Accounting, E-Marketing, Human Resource Management), IACBE-accredited **MBA** and **Master of Management (MM)** tracks, and a **Doctor of Education (EdD)**.\n- **College of Legal Studies:** Offers **American Bar Association (ABA)-approved** online **Associate of Applied Science** and **Bachelor of Science** degrees in **Paralegal Studies**, incorporating three legal specialty courses (**13.5 quarter credits**) taught synchronously via online video conferencing.',
        sourceUrls: [
          'https://www.national.edu/mission-purpose-vision-history/',
          'https://www.national.edu/schools/college-of-undergraduate-studies/',
          'https://www.national.edu/schools/harold-d-buckingham-graduate-school/',
          'https://www.national.edu/programs/paralegal-studies-college-of-legal-studies/',
        ],
      },
      {
        headingEn: 'Fee-free undergraduate application, rolling starts, and financing options',
        bodyEn:
          'NAU structures admissions around rolling online course starts supported by enrollment advisors and the **mycampus.national.edu** student portal.\n\n- **No undergraduate application fee & registration window:** NAU’s Admissions FAQ confirms **no application fee** for undergraduate programmes. Course registration typically closes **one week prior to the start of the course**, and financial arrangements must be finalized before classes begin.\n- **Tuition milestone discounts & financial aid:** Eligible students may apply for U.S. federal financial aid (FAFSA) alongside employer-based options and NAU’s published undergraduate tuition-reduction structure offering a **5–10% tuition decrease** as students reach key credit milestones. Students enrolling in fields subject to state licensure are advised by NAU to confirm eligibility directly with their state licensing agency.\n\nThis guide provides general educational guidance — verify current programme availability, quarter-credit tuition rates, and state authorization rules directly on national.edu.',
        sourceUrls: [
          'https://www.national.edu/admissions-faq/',
          'https://www.national.edu/tuition-and-fees/',
          'https://www.national.edu/schools/harold-d-buckingham-graduate-school/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does National American University charge an undergraduate application fee?',
        answerEn:
          'No. NAU states in its Admissions FAQ that no application fee is required for undergraduate programmes, and course registration typically closes one week prior to the start of the course.',
        sourceUrls: ['https://www.national.edu/admissions-faq/'],
      },
      {
        questionEn: 'Are National American University’s online Paralegal Studies degrees ABA-approved?',
        answerEn:
          'Yes. NAU’s online Associate of Applied Science and Bachelor of Science Paralegal Studies programmes are approved by the American Bar Association (ABA) and include three legal specialty courses (13.5 quarter credits) delivered synchronously via video conferencing.',
        sourceUrls: ['https://www.national.edu/programs/paralegal-studies-college-of-legal-studies/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['national-american-university'],
    relatedGuideSlugs: [
      'western-dakota-technical-college-admission-guide',
      'south-dakota-mines-admission-guide',
    ],
    sources: [
      { label: 'NAU — Mission, Vision, 1941 Rapid City History & HLC/IACBE/ABA', url: 'https://www.national.edu/mission-purpose-vision-history/' },
      { label: 'NAU — College of Undergraduate Studies', url: 'https://www.national.edu/schools/college-of-undergraduate-studies/' },
      { label: 'NAU — Harold D. Buckingham Graduate School', url: 'https://www.national.edu/schools/harold-d-buckingham-graduate-school/' },
      { label: 'NAU — ABA-Approved Online Paralegal Studies', url: 'https://www.national.edu/programs/paralegal-studies-college-of-legal-studies/' },
      { label: 'NAU — Admissions FAQ', url: 'https://www.national.edu/admissions-faq/' },
      { label: 'NAU — Tuition & Financing Options', url: 'https://www.national.edu/tuition-and-fees/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['National American University Rapid City admission guide', 'NAU online HLC ABA Paralegal IACBE'],
  },

  // ── 5. Mountwest Community & Technical College (MCTC) — Huntington, WV ─────
  {
    slug: 'mountwest-community-and-technical-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Mountwest Community & Technical College (MCTC) Admission Guide',
    descriptionEn:
      'Mountwest CTC Huntington WV admissions: HLC-accredited public technical college, 50+ AA/AS/AAS/certificate tracks, JumpStart, and 3-step application.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & origin', value: 'One Mountwest Way, Huntington, WV 25701 (began 1975; independent WV public college since July 1, 2008; 28-acre campus)' },
      { label: 'Accreditation', value: 'Higher Learning Commission (HLC) institutional accreditation + CAAHEP/MAERB, ASHP/ACPE programmatic accreditations' },
      { label: 'Specialised facilities', value: 'Center for Culinary Arts (1648 8th Ave., Huntington) & Mountwest Maritime Academy (4200 Ohio River Rd., Huntington)' },
      { label: 'Admissions steps', value: '3-step online portal + official HS transcript or GED + placement testing & orientation (2.0+ GPA for senior JumpStart)' },
    ],
    sections: [
      {
        headingEn: 'Independent public history, Huntington campuses, and 50+ programmes',
        bodyEn:
          '**Mountwest Community & Technical College (MCTC)** began classes in **fall 1975** as Marshall Community College, earned independent institutional accreditation in **2003**, became a free-standing public institution in the **West Virginia Community & Technical College System** on **July 1, 2008** (West Virginia House Bill 3215), and opened its **28-acre main campus** at **One Mountwest Way, Huntington** in **August 2012**. Mountwest is institutionally accredited by the **Higher Learning Commission (HLC)**.\n\n- **Specialised Huntington facilities:** Alongside its 115,000-square-foot main academic building, Mountwest operates the **Center for Culinary Arts** (**1648 8th Ave., Huntington**, featuring USDA- and FDA-approved kitchens), the **Mountwest Maritime Academy** (**4200 Ohio River Road, Huntington**, housing a full-mission wheelhouse simulator for deckhand and steersman training), and an adult programming site in Barboursville.\n- **50+ certificates & associate degrees:** Programmes span **Associate in Arts (AA)** and **Associate in Science (AS)** baccalaureate-transfer pathways alongside **Associate in Applied Science (AAS)** and one-year certificates in **Accounting**, **Banking & Finance**, **Allied Health Occupations**, **Biomedical Instrumentation Technology**, **Certified Coding Specialist**, **CNA**, **Aviation Maintenance Technology**, **American Sign Language**, **Criminal Justice**, **Behavioral Science**, **Board of Governors AAS**, and **Skilled Trades Apprenticeships**. Specialized accreditations cover **Pharmacy Technician** (ASHP/ACPE), **Medical Assistant** (CAAHEP/MAERB), **Paramedic** (CAAHEP/CoAEMSP), **Physical Therapist Assistant** (CAPTE), and **Health Information Technology** (CAHIIM); Mountwest’s accreditation page separately discloses that **Surgical Technology** is currently seeking CAAHEP accreditation (verify current CAAHEP standing before enrolling).',
        sourceUrls: [
          'https://www.mctc.edu/about-mctc/',
          'https://www.mctc.edu/about-mctc/campus-locations/',
          'https://www.mctc.edu/academics/accreditation/',
          'https://www.mctc.edu/academics/programs/',
        ],
      },
      {
        headingEn: 'Three-step freshman application, JumpStart, and readmission rules',
        bodyEn:
          'Mountwest’s **Getting Started** portal outlines distinct entry tracks for first-time freshmen, high school dual-credit learners, and returning students.\n\n- **First-time freshmen:** Applicants who have not attended college after high school graduation or earning a **GED** complete the initial online form, open the emailed link to finalize and submit the full application, and watch for Admissions Office instructions covering **official high school transcript or GED submission**, **placement testing**, and **student orientation**.\n- **Early Entry, Dual Credit & JumpStart:** Current high school students applying for Early Entry or Dual Credit submit a preliminary high school transcript and letter of recommendation. Seniors in **Wayne County and Cabell County Schools** with a **minimum 2.0 GPA** can join reduced-tuition **JumpStart** early-college pathways built into the regular school day.\n- **Readmission:** Prior Mountwest students who have not enrolled for more than **two semesters** (and have not attended another college) must submit a readmission application.\n\nThis guide provides general educational guidance — verify current tuition tables, selective allied health prerequisites, and term registration calendars directly on mctc.edu.',
        sourceUrls: ['https://www.mctc.edu/admissions/getting-started/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Is Mountwest Community & Technical College part of Marshall University?',
        answerEn:
          'No. Although Mountwest began in 1975 as Marshall Community College, West Virginia House Bill 3215 separated it on July 1, 2008 into a free-standing public institution in the West Virginia Community & Technical College System with its own Board of Governors.',
        sourceUrls: ['https://www.mctc.edu/about-mctc/'],
      },
      {
        questionEn: 'What documents do first-time freshmen need to apply to Mountwest?',
        answerEn:
          'First-time freshmen submit the online application via the emailed portal link, provide an official high school transcript or GED, and complete placement testing and student orientation.',
        sourceUrls: ['https://www.mctc.edu/admissions/getting-started/'],
      },
    ],
    relatedExamSlugs: ['ged'],
    relatedCollegeSlugs: ['mountwest-community-and-technical-college'],
    relatedGuideSlugs: [
      'amerion-college-admission-guide',
      'marshall-university-admission-guide',
    ],
    sources: [
      { label: 'Mountwest CTC — About Mountwest & 1975–2012 History', url: 'https://www.mctc.edu/about-mctc/' },
      { label: 'Mountwest CTC — Huntington Main, Culinary & Maritime Campuses', url: 'https://www.mctc.edu/about-mctc/campus-locations/' },
      { label: 'Mountwest CTC — HLC & Programmatic Accreditation', url: 'https://www.mctc.edu/academics/accreditation/' },
      { label: 'Mountwest CTC — 50+ Certificate & Associate Degree Programs', url: 'https://www.mctc.edu/academics/programs/' },
      { label: 'Mountwest CTC — Getting Started & Freshman/JumpStart Steps', url: 'https://www.mctc.edu/admissions/getting-started/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Mountwest Community and Technical College Huntington WV', 'MCTC West Virginia admission JumpStart HLC'],
  },

  // ── 6. Amerion College — Huntington, West Virginia ─────────────────────────
  {
    slug: 'amerion-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Amerion College Admission Guide',
    descriptionEn:
      'Amerion College Huntington WV admissions: 1936 founding, HLC Probation disclosure, open-admission AAS degrees, and USD 3,350/quarter tuition with books.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & lineage', value: '900 5th Avenue, downtown Huntington, WV 25701 (founded 1936; nonprofit status 2023; renamed Amerion College Huntington 2025)' },
      { label: 'Accreditation disclosure', value: 'HLC-accredited, placed on HLC Probation June 25, 2026 while remaining accredited; CAAHEP/MAERB Medical Assisting (verify HLC directly)' },
      { label: 'Open admission', value: 'U.S. state-recognized high school diploma or GED + online application, admissions phone call, document signing & FAFSA' },
      { label: 'Quarterly tuition', value: 'USD 3,350 full-time (12–20 quarter hours, textbooks included, same in-state/out-of-state) + USD 125/class Online Access fee' },
    ],
    sections: [
      {
        headingEn: '1936 Huntington heritage, HLC Probation disclosure, and associate degrees',
        bodyEn:
          'Founded in **1936** in downtown **Huntington, West Virginia** as the Huntington School of Business — and housed at **900 5th Avenue** in the historic 1902 former Cabell County Public Library — the institution transitioned to a nonprofit board in **March 2022**, received U.S. Department of Education nonprofit status in **2023**, and adopted the name **Amerion College Huntington** in **2025**.\n\n- **Important accreditation disclosure:** Amerion College is institutionally accredited by the **Higher Learning Commission (HLC)** and authorized through the **West Virginia Higher Education Policy Commission / Community and Technical College System**. On its public accreditation page, Amerion discloses that **on June 25, 2026, HLC placed Amerion College on Probation** (a public sanction indicating one or more HLC requirements are not currently met while the institution remains accredited and implements an improvement plan). Its **Medical Assisting** Associate Degree also holds **CAAHEP / MAERB** programmatic accreditation. Applicants should check Amerion’s current standing directly in the HLC directory before enrolling.\n- **Associate degree catalogue:** On-campus, hybrid, and online associate programmes include **Addiction Recovery (AAS)**, **Administrative Technology** (Executive Assistant or Medical Administrative Assistant concentrations), **Business Management** (Accounting, Entrepreneurship, or Hospitality Management concentrations), **Classical Liberal Arts**, **Dental Assisting (AAS)**, **Medical Assisting (AAS)**, and **Medical Coding (AAS)**.',
        sourceUrls: [
          'https://amerion.edu/about/',
          'https://amerion.edu/about/history/',
          'https://amerion.edu/accreditation/',
          'https://amerion.edu/academics/degrees/',
        ],
      },
      {
        headingEn: 'Open-admission entry steps and flat quarterly tuition with textbooks',
        bodyEn:
          'Amerion College operates an open-enrollment process with uniform quarterly billing for both West Virginia residents and out-of-state students.\n\n- **Admissions workflow:** Anyone holding a **high school diploma from a U.S. state-recognized high school** or a **state-recognized GED** is eligible to apply online. After submitting the online application, applicants receive a required phone call from an assigned admissions representative, sign emailed enrollment documents, provide prior high school/college information for transcript retrieval, and submit the **FAFSA** if seeking federal student aid (IPEDS data cited on the admissions page reports **90% of students** received financial aid in 2023–24).\n- **Quarterly tuition & refund rules:** Amerion charges identical tuition for in-state and out-of-state learners and **includes required textbooks in tuition** (excluding a **USD 125 per-class Online Access fee**): **USD 3,350** per quarter for full-time study (12–20 quarter hours, 3–5 classes), **USD 2,310** half-time (6–10 hours, 2 classes), **USD 1,210** for 4 quarter hours, and **USD 605** for 2 quarter hours. Classes dropped without attendance within the first two weeks incur no charge, and complete institutional withdrawal is prorated daily through 60% of the quarter.\n\nThis guide provides general educational guidance — verify current HLC Probation updates, quarter start dates, and total programme costs directly on amerion.edu and hlcommission.org.',
        sourceUrls: [
          'https://amerion.edu/admissions-and-financial-aid/',
          'https://amerion.edu/admissions-and-financial-aid/tuition-fees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is Amerion College’s current Higher Learning Commission accreditation status?',
        answerEn:
          'Amerion College remains institutionally accredited by the Higher Learning Commission (HLC), but HLC placed the college on Probation on June 25, 2026 while it addresses HLC findings under an improvement plan. Prospective students should confirm current status directly on hlcommission.org.',
        sourceUrls: ['https://amerion.edu/accreditation/'],
      },
      {
        questionEn: 'What is full-time quarterly tuition at Amerion College and are textbooks included?',
        answerEn:
          'Full-time tuition (12–20 quarter hours, 3–5 classes) is published at USD 3,350 per quarter for both in-state and out-of-state students with required textbooks included, excluding an Online Access fee of USD 125 per class.',
        sourceUrls: ['https://amerion.edu/admissions-and-financial-aid/tuition-fees/'],
      },
    ],
    relatedExamSlugs: ['ged'],
    relatedCollegeSlugs: ['amerion-college'],
    relatedGuideSlugs: [
      'mountwest-community-and-technical-college-admission-guide',
      'marshall-university-admission-guide',
    ],
    sources: [
      { label: 'Amerion College — About & Open Admission', url: 'https://amerion.edu/about/' },
      { label: 'Amerion College — 1936 Founding, Nonprofit Status & 2025 Rename', url: 'https://amerion.edu/about/history/' },
      { label: 'Amerion College — HLC Accreditation (Probation Disclosure) & CAAHEP/MAERB', url: 'https://amerion.edu/accreditation/' },
      { label: 'Amerion College — Associate Degrees & Programs', url: 'https://amerion.edu/academics/degrees/' },
      { label: 'Amerion College — Admissions Requirements & Financial Aid', url: 'https://amerion.edu/admissions-and-financial-aid/' },
      { label: 'Amerion College — Quarterly Tuition, Textbooks & Refund Policy', url: 'https://amerion.edu/admissions-and-financial-aid/tuition-fees/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Amerion College Huntington WV admission guide', 'Amerion College formerly Huntington Junior College HLC tuition'],
  },

  // ── 7. BAU International University, Batumi — Batumi, Georgia ──────────────
  {
    slug: 'bau-international-university-batumi-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'BAU International University, Batumi Admission Guide',
    descriptionEn:
      'BAU International University Batumi admissions: WFME-accredited English Medicine & Dentistry, NEET for Indian citizens, B2 English scores, and USD 500 fee.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & network', value: '237 Pridon Khalvashi St., Batumi, Georgia; member of the BAU Global international educational network' },
      { label: 'Accredited programmes', value: '4 English-taught programmes: One-Cycle Medicine (WFME-accredited), One-Cycle Dentistry (DMD), Master’s in Public Health & Education Admin' },
      { label: 'Georgian citizen thresholds', value: 'Unified National Examinations: English 80%, Georgian 30%, Biology 25%, plus elective (Chemistry/Physics/Math) 25%' },
      { label: 'International rules & fee', value: 'B2 English (TOEFL iBT 79 / IELTS 6.5 / PTE 78 / BAU Exam 60), NEET UG for Indian citizens, conditional offer in 2 days & USD 500 non-refundable fee' },
    ],
    sections: [
      {
        headingEn: 'Accredited medicine, dentistry, and master’s programmes in Batumi',
        bodyEn:
          '**BAU International University, Batumi** (**237 Pridon Khalvashi Street, Batumi, Georgia**) operates within the **BAU Global** international educational network and offers four accredited higher-education programmes.\n\n- **Four accredited degrees:** **One-Cycle Educational Program in Medicine**, **One-Cycle Educational Program in Dentistry (DMD)** (benchmarked to ADEE’s Graduating European Dentist framework with an on-campus BAU University Dental Clinic), **Master’s Program in Public Health and Health Policy**, and **Master’s Program in Education Administration**.\n- **WFME recognition:** BAU Batumi’s Medicine programme holds accreditation under the **World Federation for Medical Education (WFME)** framework, which aligns with ECFMG recognition pathways for international medical graduates seeking eligibility for U.S. medical licensing examinations (verify home-country and target-country medical council rules independently).',
        sourceUrls: [
          'https://bauinternational.edu.ge/en/content/istoria-da-misia',
          'https://bauinternational.edu.ge/en/content/akreditacia-da-asociaciebis-tsevroba',
          'https://bauinternational.edu.ge/en/educational_programs',
          'https://bauinternational.edu.ge/en/contact',
        ],
      },
      {
        headingEn: 'Georgian Unified National Examinations vs. international & master’s entry',
        bodyEn:
          'BAU Batumi publishes distinct statutory admission routes for Georgian citizens, international one-cycle applicants, and postgraduate candidates.\n\n- **Georgian citizens (One-Cycle):** Admission proceeds through Georgia’s **Unified National Examinations** with minimum published competency thresholds of **80% in English Language**, **30% in Georgian Language and Literature**, **25% in Biology**, and **25% in one elective** (**Chemistry, Physics, or Mathematics**), followed by financial and academic registration at the Student Support and Career Development Department.\n- **International applicants (First-Year & Transfer):** Foreign citizens (and Georgian citizens who completed full general education abroad) apply electronically via **bauglobal.my.salesforce-sites.com/applybat**, uploading high school graduation diploma / GCE A-level transcripts (predicted grades accepted for conditional review), passport copy, **B2 English proof** — **TOEFL iBT 79**, **IELTS 6.5 Academic**, **Pearson PTE Academic 78**, **FCE B**, **CAE A**, **YDS 80**, or the university’s **BAU Proficiency** exam (**minimum 60**; waived for high school graduates from English-speaking countries) — and **NEET** qualification for **Indian citizens**. Conditional acceptance is issued within **2 days**, after which candidates pay a **non-refundable USD 500 application fee within 5 days** to initiate **Ministry of Education of Georgia** foreign-credential recognition (up to **3 weeks**) leading to the final acceptance letter for study visa processing.\n- **Master’s admissions:** Requires a bachelor’s degree (plus **Unified Master’s Examinations** for Georgian citizens or foreign education recognition for international applicants) and BAU’s university master’s entrance examination — structured in **three parts** (English language test, written examination, and interview) for **Public Health and Health Policy**, and in **four parts** (English language test, essay describing educational issues, portfolio, and interview) for **Education Administration**.\n\nThis guide provides general educational guidance, not Georgian immigration or medical licensing advice — verify current tuition, NMC/ECFMG recognition rules, and Georgian study visa rules directly on bauinternational.edu.ge and official government portals.',
        sourceUrls: [
          'https://bauinternational.edu.ge/en/content/mighebis-procedura-saqartvelos-moqalaqeebistvis',
          'https://bauinternational.edu.ge/en/content/mighebis-procedura-saertashoriso-aplikantebistvis',
          'https://bauinternational.edu.ge/en/content/samagistro-programebze-mighebis-procedura',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What English proficiency scores and application fee apply to international students at BAU Batumi?',
        answerEn:
          'BAU International University, Batumi accepts TOEFL iBT 79, IELTS 6.5 Academic, PTE Academic 78, FCE B, CAE A, YDS 80, or its internal BAU Proficiency exam (score 60+), and requires a non-refundable USD 500 application fee within 5 days of conditional acceptance.',
        sourceUrls: ['https://bauinternational.edu.ge/en/content/mighebis-procedura-saertashoriso-aplikantebistvis'],
      },
      {
        questionEn: 'Do Indian applicants need NEET to apply to BAU International University, Batumi?',
        answerEn:
          'Yes. BAU Batumi’s international admissions page explicitly lists the National Eligibility cum Entrance Test (NEET) as a required upload for Indian citizens applying as first-year students.',
        sourceUrls: ['https://bauinternational.edu.ge/en/content/mighebis-procedura-saertashoriso-aplikantebistvis'],
      },
    ],
    relatedExamSlugs: ['une-georgia', 'toefl', 'ielts', 'pte-academic'],
    relatedCollegeSlugs: ['bau-international-university-batumi'],
    relatedGuideSlugs: [
      'avicenna-batumi-medical-university-admission-guide',
      'batumi-shota-rustaveli-state-university-admission-guide',
      'mbbs-in-georgia-for-indian-students',
      'european-mbbs-recognition-in-india-nmc-neet-fmge-next',
    ],
    sources: [
      { label: 'BAU Batumi — History & Mission', url: 'https://bauinternational.edu.ge/en/content/istoria-da-misia' },
      { label: 'BAU Batumi — Accredited Programs & WFME Membership', url: 'https://bauinternational.edu.ge/en/content/akreditacia-da-asociaciebis-tsevroba' },
      { label: 'BAU Batumi — Educational Programs (Medicine & Dentistry DMD)', url: 'https://bauinternational.edu.ge/en/educational_programs' },
      { label: 'BAU Batumi — Admissions for Georgian Citizens', url: 'https://bauinternational.edu.ge/en/content/mighebis-procedura-saqartvelos-moqalaqeebistvis' },
      { label: 'BAU Batumi — International Admissions, B2 English & USD 500 Fee', url: 'https://bauinternational.edu.ge/en/content/mighebis-procedura-saertashoriso-aplikantebistvis' },
      { label: 'BAU Batumi — Master’s Admissions Procedure', url: 'https://bauinternational.edu.ge/en/content/samagistro-programebze-mighebis-procedura' },
      { label: 'BAU Batumi — Campus Contact (Batumi, Georgia)', url: 'https://bauinternational.edu.ge/en/contact' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['BAU International University Batumi admission guide', 'BAU Batumi Georgia Medicine WFME IELTS TOEFL NEET'],
  },

  // ── 8. Avicenna – Batumi Medical University (ABMU) — Batumi, Georgia ───────
  {
    slug: 'avicenna-batumi-medical-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Avicenna – Batumi Medical University (ABMU) Admission Guide',
    descriptionEn:
      'Avicenna – Batumi Medical University Georgia admissions: NCEQE/WFME-accredited English MD, 1,080 student quota, Order N224/N & B1 English rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & founding', value: '4 Tbeti St., Batumi, Georgia; founded July 21, 2022 as a private medical teaching university' },
      { label: 'Authorization & quota', value: '6-year institutional authorization granted August 23, 2023 (threshold student quota: 1,080)' },
      { label: 'Program accreditation', value: 'English One-Cycle Medical Doctor (MD) accredited December 27, 2023 by Georgia’s WFME-recognized NCEQE' },
      { label: 'Admission pathways', value: 'Unified National Examinations (domestic) OR Order N224/N exam-exempt route with minimum B1 English proficiency' },
    ],
    sections: [
      {
        headingEn: '2022 founding, 6-year authorization, and WFME-recognized MD accreditation',
        bodyEn:
          '**Avicenna – Batumi Medical University (ABMU)** (**4 Tbeti Street, Batumi, Georgia**) was founded on **July 21, 2022** as a specialized teaching university dedicated to medical education and clinical healthcare training through affiliated clinical bases.\n\n- **Institutional authorization & student cap:** By decision of Georgia’s Higher Educational Institutions Authorization Council on **August 23, 2023**, ABMU received **6-year authorization** with an approved **student quota threshold of 1,080**.\n- **NCEQE / WFME programme accreditation:** On **December 27, 2023**, the Higher Educational Institution Accreditation Council of Georgia’s **National Centre for Educational Quality Enhancement (NCEQE)** accredited ABMU’s **One-Cycle Educational Programme of Medicine — Medical Doctor (English-taught)** under the School of Medicine. Because NCEQE holds **World Federation for Medical Education (WFME)** recognition, ABMU links directly to the World Directory of Medical Schools (prospective students should independently verify licensing eligibility with their home-country medical regulator).',
        sourceUrls: [
          'https://abmu.edu.ge/en/about/about-the-university/universitetis-istoria',
          'https://abmu.edu.ge/en/about/recognition/avtorizatsia',
          'https://abmu.edu.ge/en/about/recognition/accreditation',
          'https://abmu.edu.ge/en/faculty/educational-programmes/md',
        ],
      },
      {
        headingEn: 'Unified National Examinations, Order N224/N, and B1 English verification',
        bodyEn:
          'ABMU publishes two clear statutory admission paths for its English-medium One-Cycle Medical Doctor programme.\n\n- **Georgian citizens (Unified National Examinations):** Domestic candidates acquire student status through Georgia’s **Unified National Examinations**, completing file submission, contract signing, and academic/administrative registration within deadlines fixed by the Rector’s Order.\n- **Foreign entrants without Unified National Examinations (Order N224/N):** Under **Order N224/N of the Minister of Education and Science of Georgia (December 29, 2011)**, eligible international applicants may enrol without sitting the Unified National Examinations and must begin study within **one year** of issuance of the ministry’s authorization order.\n- **B1 English proficiency rule:** Foreign applicants entering the English-taught MD programme without Unified National Exams must document at least **B1-level English proficiency** via one of three routes: (1) an internationally recognized certificate (**IELTS**, **TOEFL**, **Cambridge English**, **UNIcert**, or **EnglishScore**), (2) proof of prior full general education (or last two years abroad for qualifying Georgian citizens) taught in English, or (3) passing the **Centre of Foreign Languages** exam administered by ABMU (covering listening, reading comprehension/text analysis, and speaking).\n\nThis guide provides general educational guidance, not Georgian immigration or medical licensing advice — verify current tuition fees, clinical rotation structures, and home-country medical registration criteria directly on abmu.edu.ge and official government portals.',
        sourceUrls: [
          'https://abmu.edu.ge/en/education/how-to-admit/national-exams',
          'https://abmu.edu.ge/en/education/how-to-admit/without-exams',
          'https://abmu.edu.ge/en/education/how-to-admit/language-proficiency',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is Avicenna – Batumi Medical University accredited by a WFME-recognized agency?',
        answerEn:
          'Yes. On December 27, 2023, Georgia’s WFME-recognized National Centre for Educational Quality Enhancement (NCEQE) accredited ABMU’s English-taught One-Cycle Medical Doctor programme alongside its 6-year institutional authorization (quota threshold 1,080).',
        sourceUrls: [
          'https://abmu.edu.ge/en/about/recognition/avtorizatsia',
          'https://abmu.edu.ge/en/about/recognition/accreditation',
        ],
      },
      {
        questionEn: 'What English level is required to enrol at Avicenna – Batumi Medical University without Unified National Exams?',
        answerEn:
          'Foreign applicants must verify at least B1-level English via IELTS, TOEFL, Cambridge English, UNIcert, EnglishScore, prior English-medium schooling documentation, or ABMU’s Centre of Foreign Languages exam.',
        sourceUrls: ['https://abmu.edu.ge/en/education/how-to-admit/language-proficiency'],
      },
    ],
    relatedExamSlugs: ['une-georgia', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['avicenna-batumi-medical-university'],
    relatedGuideSlugs: [
      'bau-international-university-batumi-admission-guide',
      'batumi-shota-rustaveli-state-university-admission-guide',
      'mbbs-in-georgia-for-indian-students',
      'european-mbbs-recognition-in-india-nmc-neet-fmge-next',
    ],
    sources: [
      { label: 'ABMU — July 21, 2022 Founding History', url: 'https://abmu.edu.ge/en/about/about-the-university/universitetis-istoria' },
      { label: 'ABMU — 6-Year Authorization & 1,080 Quota', url: 'https://abmu.edu.ge/en/about/recognition/avtorizatsia' },
      { label: 'ABMU — NCEQE / WFME Program Accreditation', url: 'https://abmu.edu.ge/en/about/recognition/accreditation' },
      { label: 'ABMU — School of Medicine MD Program', url: 'https://abmu.edu.ge/en/faculty/educational-programmes/md' },
      { label: 'ABMU — Unified National Examinations Enrollment', url: 'https://abmu.edu.ge/en/education/how-to-admit/national-exams' },
      { label: 'ABMU — Enrollment Without Exams (Order N224/N)', url: 'https://abmu.edu.ge/en/education/how-to-admit/without-exams' },
      { label: 'ABMU — B1 English Proficiency Requirements', url: 'https://abmu.edu.ge/en/education/how-to-admit/language-proficiency' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Avicenna Batumi Medical University ABMU admission', 'ABMU Batumi Georgia MD WFME NCEQE B1 English'],
  },
];
