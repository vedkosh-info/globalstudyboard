import type { Guide } from '@/lib/guides';

/**
 * Wave 30B — 16 Net-New 1:1 Paired Institutional Admission Guides (3,916 -> 3,932 guides)
 * paired with the 16 Wave 30B city-hub unlocker colleges across USA (8) & India (8).
 *
 * Every fact, academic unit, fee, requirement, test score, and URL was verified verbatim
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-15.
 */
export const WAVE30B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. Austin Community College District (ACC) — Austin, TX ────────────────
  {
    slug: 'austin-community-college-district-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Austin Community College District (ACC) Admission Guide',
    descriptionEn:
      'Austin Community College District (ACC) admissions: SACSCOC associate and baccalaureate degrees, 100+ programmes, TSI steps, and F-1 deadlines.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & accreditation', value: 'Austin, Texas, USA; accredited by SACSCOC to award associate and baccalaureate degrees' },
      { label: 'Scale & credentials', value: '79,000+ students annually (43,891 credit students in fall 2025); certificates, associate & applied baccalaureate degrees' },
      { label: 'Domestic application', value: 'Online account at admissions.austincc.edu (Traditional, Dual Credit, Continuing Ed, Adult Ed) + TSI & meningitis compliance' },
      { label: 'F-1 international deadlines', value: 'New F-1: July 1 (Fall) / October 15 (Spring); Transfer F-1: July 15 (Fall) / November 15 (Spring); no new/transfer F-1 summer intake' },
    ],
    sections: [
      {
        headingEn: 'Accreditation, applied baccalaureate scope, and 100+ programmes',
        bodyEn:
          '**Austin Community College District (ACC)** serves Central Texas from **Austin**, educating more than **79,000 students** annually (including **43,891 credit students** in fall 2025 — 72% part-time and 28% full-time — and **7,313 graduates** across level 1–4 certificates, associate degrees, and bachelor’s degree plans in the 2025 academic year). ACC is accredited by the **Southern Association of Colleges and Schools Commission on Colleges (SACSCOC)** to award associate and baccalaureate degrees, with additional programmatic accreditation in fields including Nursing and Advanced Manufacturing.\n\n- **Academic & career areas:** Across more than **100 programmes** (plus over **200 non-credit courses**), ACC groups offerings into **Advanced Manufacturing**, **Applied Technologies**, **Arts & Creative Industries**, **Business**, **Computer Science & Information Technology**, **Humanities & Communications**, **Health Sciences**, **Nursing**, **Public & Social Services**, **Science, Engineering & Mathematics**, and **Social & Behavioral Sciences**.\n- **Transfer & readiness options:** ACC’s mission encompasses freshman- and sophomore-level transfer courses leading toward four-year degrees, career-technical certificates, appropriate applied baccalaureate degrees, Honors coursework, internships, faculty-led study abroad, Dual Credit / Early College High School (7,859 students), and College Readiness / GED preparation.',
        sourceUrls: [
          'https://www.austincc.edu/about-acc/',
          'https://www.austincc.edu/about-acc/mission-vision-values/',
          'https://www.austincc.edu/academic-and-career-programs/',
        ],
      },
      {
        headingEn: 'New student workflow, TSI assessment, and F-1 international deadlines',
        bodyEn:
          'First-time applicants create an online application account through **admissions.austincc.edu** (returning credit students do not reapply and instead meet an advisor before registering through **MyACC**).\n\n- **Application tracks:** Candidates choose **Traditional degrees** (certificates, associate degrees, or transfer credits — also used by non-U.S. citizens who do not hold or seek F-1 status), **Dual Credit**, **International** (required for applicants holding or seeking F-1 nonimmigrant status), **Continuing Education**, or **Adult Education**. Applicants without a U.S.-issued Social Security Number may request an alternate ID via the embedded application form.\n- **Compliance & placement:** Domestic and credit-seeking applicants submit official academic transcripts and review **TSI Assessment** placement, Texas residency documentation, and meningitis compliance rules on ACC’s admissions site.\n- **F-1 international deadlines:** ACC’s International Student Office publishes fixed academic-program cutoffs: **Fall (August–December)** closes **July 1** for new F-1 students, **July 15** for F-1 transfer students, and **August 5** for F-1 co-enrollment (required arrival August 1); **Spring (January–May)** closes **October 15** for new F-1, **November 15** for F-1 transfer, and **December 15** for co-enrollment (required arrival January 2); **Summer** permits F-1 co-enrollment only (deadline **May 5**) and does not accept new or transfer F-1 applicants.\n\nThis guide provides general educational guidance, not U.S. immigration or legal advice — verify current tuition, TSI exemptions, and F-1 SEVIS/I-20 instructions directly on admissions.austincc.edu and official U.S. government visa portals.',
        sourceUrls: [
          'https://admissions.austincc.edu/new-student-application/',
          'https://admissions.austincc.edu/international-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Austin Community College District award bachelor’s degrees?',
        answerEn:
          'Yes. ACC is accredited by SACSCOC to award both associate and baccalaureate degrees alongside career-technical level 1–4 certificates, and its mission includes appropriate applied baccalaureate degrees.',
        sourceUrls: [
          'https://www.austincc.edu/about-acc/',
          'https://www.austincc.edu/about-acc/mission-vision-values/',
        ],
      },
      {
        questionEn: 'What are ACC’s F-1 international application deadlines?',
        answerEn:
          'For Fall, new F-1 applications close July 1 and F-1 transfers July 15; for Spring, new F-1 applications close October 15 and F-1 transfers November 15. ACC does not accept new or transfer F-1 students for Summer (co-enrollment only, May 5).',
        sourceUrls: ['https://admissions.austincc.edu/international-students/'],
      },
    ],
    relatedExamSlugs: ['ged'],
    relatedCollegeSlugs: ['austin-community-college-district'],
    relatedGuideSlugs: [
      'texas-health-and-science-university-admission-guide',
      'how-to-get-into-ut-austin',
      'ds-160-form-for-f1-student-visa',
    ],
    sources: [
      { label: 'Austin Community College District — About ACC & SACSCOC Accreditation', url: 'https://www.austincc.edu/about-acc/' },
      { label: 'Austin Community College District — Mission, Vision & Values', url: 'https://www.austincc.edu/about-acc/mission-vision-values/' },
      { label: 'Austin Community College District — Academic & Career Programs', url: 'https://www.austincc.edu/academic-and-career-programs/' },
      { label: 'ACC Admissions — New Student Application', url: 'https://admissions.austincc.edu/new-student-application/' },
      { label: 'ACC Admissions — International Students & F-1 Deadlines', url: 'https://admissions.austincc.edu/international-students/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Austin Community College District ACC admission guide', 'ACC Texas F-1 international deadlines SACSCOC'],
  },

  // ── 2. Texas Health and Science University (THSU) — Austin, TX ─────────────
  {
    slug: 'texas-health-and-science-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Texas Health and Science University (THSU) Admission Guide',
    descriptionEn:
      'Texas Health and Science University (THSU) Austin admissions: ACAHM-accredited MAc degree, 60-credit prerequisites, USD 75 fee, and IELTS/TOEFL rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: '2015 S. I-35 Frontage Rd, Suite 250, Austin, TX (founded 1990; relocated May 1, 2024; plus San Antonio location)' },
      { label: 'Accredited programme', value: 'ACAHM-accredited Master of Acupuncture with a Chinese herbal medicine specialization (10 trimesters, 155 credits, 900 clinical hours)' },
      { label: 'Accreditation disclosure', value: 'DAcCHM is approved to enrol while seeking ACAHM accreditation and is not currently ACAHM-accredited (verify ACAHM Directory)' },
      { label: 'Intakes, fee & tests', value: 'January, May & September starts; USD 75 domestic fee (21 days pre-class); TOEFL iBT 61 / IELTS 6 / Duolingo 90 for international students' },
    ],
    sections: [
      {
        headingEn: 'Founding history, ACAHM accreditation disclosure, and MAc structure',
        bodyEn:
          '**Texas Health and Science University (THSU)** began in **1990** as the Texas Institute of Traditional Chinese Medicine, received Texas State Board of Acupuncture Examiners approval in 1993 and continuous **ACAHM** accreditation since 1996, adopted its current university name in **2013**, and moved its main Austin campus and student intern clinic to **2015 South I-35 Frontage Road, Suite 250** on **May 1, 2024** (alongside an additional campus in San Antonio).\n\n- **ACAHM-accredited Master’s degree:** THSU’s **Master of Acupuncture with a Chinese herbal medicine specialization (MAc)** is accredited by the **Accreditation Commission for Acupuncture and Herbal Medicine (ACAHM)** (courses may include distance education). Spanning **10 trimesters** (3 years and 4 months) with intakes in **January, May, and September**, graduation requires **155 credits** (49 Acupuncture/Related Didactic, 35 Biomedical/Western Medical Science, 31 Herbal Didactic, 32 Clinical Training, and 8 Ethics/Business/Communication), a minimum **2.5 GPA**, completion within 15 attempted trimesters, and a clinical internship of **900 hours** and **350 patients treated**. Graduates are eligible to apply for Texas licensure after passing **NCBAHM** national board examinations.\n- **Important doctoral disclosure:** THSU’s public accreditation disclosure explicitly states that its **Doctor of Acupuncture with Chinese Herbal Medicine Specialization (DAcCHM)** is approved to begin enrolling students but is **not accredited by ACAHM** while seeking accreditation; THSU provides no assurance accreditation will be granted, and graduates of an unaccredited programme may not rely on ACAHM accreditation for professional licensure.',
        sourceUrls: [
          'https://thsu.edu/about/',
          'https://thsu.edu/accreditations/',
          'https://thsu.edu/mac/',
          'https://thsu.edu/austin-campus/',
          'https://thsu.edu/frequently-asked-questions/',
        ],
      },
      {
        headingEn: 'Entry prerequisites, USD 75 application fee, and international I-20 steps',
        bodyEn:
          'Admission to THSU’s graduate acupuncture degree requires **60 college credits** (minimum **2.0 GPA**) from an institution accredited by a U.S. Department of Education-recognized agency (or verified foreign transcript equivalency), including at least **36 U.S. credits in General Education** with at least one course each in **Humanities**, **Math and Science**, and **Social Sciences**.\n\n- **U.S. applicants:** Applications and all documentation must arrive at least **21 days before the first day of class**, accompanied by a **USD 75 application fee**, official transcripts sent directly from each issuing school (photocopies are not accepted as official), and an **interview with the Academic Dean** (Admissions Office: **admissions@thsu.edu** / 512-952-9868).\n- **International applicants:** Non-U.S. applicants follow THSU’s four published steps: submit the online application and official transcripts (Step 1), demonstrate English proficiency (**TOEFL iBT 61**, **IELTS overall band 6**, or **Duolingo English Test 90** unless exempt — Step 2), submit required documents — native-language and English transcripts with a **course-by-course foreign evaluation**, proof of financial resources (FAQ notes estimated total yearly expense of **USD 44,523**, including roughly **USD 17,000** for living expenses; THSU does not provide campus housing), one-page letter of interest, two recommendation letters, passport copy, diploma copies, enrollment forms, and tuition deposit, after which an **I-20** is provided (Step 3) — and complete an **interview with the Academic Dean** (Step 4).\n\nThis guide provides general educational guidance, not U.S. immigration, medical, or licensing advice — verify current ACAHM status, NCBAHM/Texas licensure rules, and F-1 procedures directly on thsu.edu and official regulatory portals.',
        sourceUrls: [
          'https://thsu.edu/mac/',
          'https://thsu.edu/admissions-us-students/',
          'https://thsu.edu/admissions-international-students/',
          'https://thsu.edu/frequently-asked-questions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What English test scores does THSU require for international applicants?',
        answerEn:
          'THSU lists minimum international English proficiency scores of TOEFL iBT 61, IELTS overall band 6, or Duolingo English Test 90, unless the applicant meets published native-English or U.S./English-institution exemption criteria.',
        sourceUrls: ['https://thsu.edu/admissions-international-students/'],
      },
      {
        questionEn: 'What college credits are required to enter THSU’s MAc programme?',
        answerEn:
          'Applicants need at least 60 college credits with a minimum 2.0 GPA from a U.S. Department of Education-recognized accredited institution (or evaluated foreign equivalent), including 36 credits in General Education with at least one course each in Humanities, Math & Sciences, and Social Sciences.',
        sourceUrls: ['https://thsu.edu/mac/'],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['texas-health-and-science-university'],
    relatedGuideSlugs: [
      'austin-community-college-district-admission-guide',
      'how-to-get-into-ut-austin',
      'ds-160-form-for-f1-student-visa',
    ],
    sources: [
      { label: 'THSU — About Texas Health and Science University', url: 'https://thsu.edu/about/' },
      { label: 'THSU — ACAHM Accreditation Public Disclosure', url: 'https://thsu.edu/accreditations/' },
      { label: 'THSU — Master of Acupuncture (MAc) Curriculum & Admissions Requirements', url: 'https://thsu.edu/mac/' },
      { label: 'THSU — Austin Campus & Student Intern Clinic', url: 'https://thsu.edu/austin-campus/' },
      { label: 'THSU — Admissions: US Students', url: 'https://thsu.edu/admissions-us-students/' },
      { label: 'THSU — Admissions: International Students', url: 'https://thsu.edu/admissions-international-students/' },
      { label: 'THSU — Admissions Frequently Asked Questions', url: 'https://thsu.edu/frequently-asked-questions/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Texas Health and Science University THSU Austin admission', 'THSU ACAHM MAc TOEFL IELTS USD 75'],
  },

  // ── 3. Pima Community College — Tucson, AZ ─────────────────────────────────
  {
    slug: 'pima-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Pima Community College Admission Guide',
    descriptionEn:
      'Pima Community College Tucson admissions: two-year associate and transfer degrees, Centers of Excellence, PimaOnline, placement testing, and Connect U.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & scope', value: 'Tucson / Pima County, Arizona, USA — comprehensive two-year institution' },
      { label: 'Centers of Excellence', value: 'Applied Technology, Information Technology, and Health Professions (regional aerospace, healthcare & high-tech)' },
      { label: 'Delivery & credit routes', value: 'On-campus, PimaOnline fully online programmes, Dual Enrollment, Adult Education, and Credit for Prior Learning' },
      { label: 'Onboarding sequence', value: 'Online application -> degree/certificate choice -> Placement Testing -> Connect U Orientation -> advising & registration' },
    ],
    sections: [
      {
        headingEn: 'Centers of Excellence, transfer pathways, and PimaOnline offerings',
        bodyEn:
          '**Pima Community College (PCC)** is a comprehensive two-year institution serving students and employers throughout **Pima County, Arizona** and beyond. Students enrol either to gain direct workforce skills or to earn lower-cost credits before transferring into four-year university programmes — including **associate-to-bachelor’s transfer programmes** with the **University of Arizona**, **Arizona State University**, and **Northern Arizona University**.\n\n- **Centers of Excellence:** Serving regional aerospace, healthcare, and high-tech employers, Pima is developing dedicated **Centers of Excellence** in **Applied Technology**, **Information Technology**, and **Health Professions**.\n- **Academic & learning pathways:** Pima’s Academics & Programs portal organizes credentials by **Areas of Interest (AoI)** across **Degrees & Certificates**, **Transfer Degrees & Partners**, **Workforce Education**, **PimaOnline** (including fully online programmes), **Credit for Prior Learning**, and **Adult Education** (including High School Equivalency preparation), supported by tutoring, libraries, and testing centers.',
        sourceUrls: [
          'https://pima.edu/about-pima',
          'https://pima.edu/academics-programs',
          'https://pima.edu/academics-programs/transfer-degrees-partners',
        ],
      },
      {
        headingEn: 'Admissions steps, placement testing, and Connect U orientation',
        bodyEn:
          'New, returning, dual-enrollment, and personal-enrichment students follow the structured onboarding workflow published on **pima.edu/admission**.\n\n- **Application & programme choice:** Applicants submit the online application via **Apply to Pima** and select a certificate or degree programme from the College Catalog.\n- **Placement testing & orientation:** Incoming students complete **Placement Testing** as required for course sequencing, attend **Connect U Orientation**, review **Key Dates & Deadlines** on the Academic Calendar, and register through **Student Services Centers** or academic advising.\n- **Financial support:** Students seeking tuition funding consult Pima’s **Financial Aid** and **Scholarships** links directly from the admissions portal.\n\nThis guide provides general educational guidance — always verify current tuition rates, transfer articulation rules, and any international F-1 enrolment requirements directly on pima.edu.',
        sourceUrls: [
          'https://pima.edu/admission',
          'https://pima.edu/academics-programs',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Centers of Excellence does Pima Community College highlight?',
        answerEn:
          'Pima Community College highlights workforce-focused Centers of Excellence in Applied Technology, Information Technology, and Health Professions serving regional aerospace, healthcare, and high-tech employers.',
        sourceUrls: ['https://pima.edu/about-pima'],
      },
      {
        questionEn: 'What steps follow submitting an application to Pima Community College?',
        answerEn:
          'Pima’s Admission page outlines choosing a degree or certificate programme, completing Placement Testing, attending Connect U Orientation, consulting an advisor or Student Services Center, and registering according to Academic Calendar dates.',
        sourceUrls: ['https://pima.edu/admission'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['pima-community-college'],
    relatedGuideSlugs: [
      'pima-medical-institute-tucson-admission-guide',
      'university-of-arizona-admission-guide',
    ],
    sources: [
      { label: 'Pima Community College — About Pima & Centers of Excellence', url: 'https://pima.edu/about-pima' },
      { label: 'Pima Community College — Academics & Programs', url: 'https://pima.edu/academics-programs' },
      { label: 'Pima Community College — Associate-to-Bachelor’s Transfer Degrees & Partners', url: 'https://pima.edu/academics-programs/transfer-degrees-partners' },
      { label: 'Pima Community College — Admission Steps & Placement Testing', url: 'https://pima.edu/admission' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Pima Community College Tucson admission guide', 'PimaOnline transfer degrees Centers of Excellence Arizona'],
  },

  // ── 4. Pima Medical Institute, Tucson — Tucson, AZ ─────────────────────────
  {
    slug: 'pima-medical-institute-tucson-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Pima Medical Institute, Tucson Admission Guide',
    descriptionEn:
      'Pima Medical Institute Tucson admissions: ABHES accreditation, flagship campus healthcare certificates and associate degrees, entrance exam, and interview.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Flagship campus & founding', value: '2121 N. Craycroft Rd, Bldg 1, Tucson, AZ 85712 (founded in Tucson in 1972; 50,000 sq ft facility)' },
      { label: 'Accreditation', value: 'Nationally accredited by the Accrediting Bureau of Health Education Schools (ABHES)' },
      { label: 'Tucson on-campus awards', value: '5 certificate tracks (~3–9 months) & 8 associate degrees (~18–24 months) incl. Nursing, Sonography, Radiography & Vet Tech' },
      { label: 'Admissions requirements', value: 'High school diploma or GED, PMI entrance exam (unless waived per catalog), mandatory pre-acceptance interview; ACT optional' },
    ],
    sections: [
      {
        headingEn: 'Flagship Tucson campus, ABHES accreditation, and healthcare programmes',
        bodyEn:
          'Founded in **Tucson in 1972** and nationally accredited by the **Accrediting Bureau of Health Education Schools (ABHES)**, **Pima Medical Institute (PMI)** operates its flagship **50,000-square-foot** Tucson campus (with a 25,000-square-foot courtyard and arena-seating nursing simulation lab) at **2121 N. Craycroft Road, Building 1, Tucson, AZ 85712**. Across 16 locations in 7 states and online, PMI awards credentials ranging from certificates to master’s degrees.\n\n- **Tucson on-campus certificates:** **Dental Assistant** (~9 months), **Medical Assistant** (~9 months), **Pharmacy Technician** (~9 months), **Phlebotomy Technician** (~3 months), and **Veterinary Assistant** (~9 months).\n- **Tucson on-campus associate degrees:** **Diagnostic Medical Sonography** (~22 months), **Nursing** (~20 months, preparing graduates to sit for the National Council Licensing Examination for Registered Nurses), **Occupational Therapy Assistant** (~20 months), **Physical Therapist Assistant** (~18 months), **Radiography** (~24 months), **Respiratory Therapy** (~24 months), **Surgical Technology** (~18 months), and blended **Veterinary Technician** (~18 months).',
        sourceUrls: ['https://pmi.edu/locations/arizona/tucson/'],
      },
      {
        headingEn: 'Admission requirements, entrance exam, and on-campus application workflow',
        bodyEn:
          'PMI publishes standard institutional eligibility rules alongside a three-step onboarding process for on-campus and online applicants.\n\n- **Academic & testing criteria:** Applicants must hold a **high school diploma or recognized GED equivalent** (transcript or GED proof is required prior to starting class; minors require written parent/guardian approval). All applicants must pass an **entrance exam** with a minimum score unless waived under the Academic Catalog, and every medical degree and certificate applicant must complete a **pre-acceptance interview**. **ACT** scores are not required but may optionally be sent to PMI.\n- **Three-step application sequence:** Candidates first contact admissions (online form or **1-800-477-7462**), then attend an **on-campus tour/appointment** (or virtual tour for online tracks) with a medical career specialist to review programme-specific criteria and student support services, and finally meet with **Financial Services** after enrollment.\n\nThis guide provides general educational guidance, not licensure or financial advice — verify current Academic Catalog exam waivers, programme-specific prerequisites, and Arizona clinical licensure rules directly on pmi.edu.',
        sourceUrls: [
          'https://pmi.edu/admissions-financial-aid/admission-requirements/',
          'https://pmi.edu/admissions-financial-aid/how-to-apply/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Pima Medical Institute require an entrance exam and interview?',
        answerEn:
          'Yes. PMI’s Admission Requirements page states that all applicants must take an entrance exam and pass with a minimum score (unless waived under the Academic Catalog) and that all medical degree and certificate applicants must be interviewed prior to acceptance.',
        sourceUrls: ['https://pmi.edu/admissions-financial-aid/admission-requirements/'],
      },
      {
        questionEn: 'Which associate degrees are offered on Pima Medical Institute’s Tucson campus?',
        answerEn:
          'The Tucson flagship campus page lists associate degrees in Diagnostic Medical Sonography, Nursing, Occupational Therapy Assistant, Physical Therapist Assistant, Radiography, Respiratory Therapy, Surgical Technology, and Veterinary Technician (blended).',
        sourceUrls: ['https://pmi.edu/locations/arizona/tucson/'],
      },
    ],
    relatedExamSlugs: ['ged', 'act', 'nclex-rn'],
    relatedCollegeSlugs: ['pima-medical-institute-tucson'],
    relatedGuideSlugs: [
      'pima-community-college-admission-guide',
      'university-of-arizona-admission-guide',
    ],
    sources: [
      { label: 'Pima Medical Institute — Tucson Flagship Campus & Programmes', url: 'https://pmi.edu/locations/arizona/tucson/' },
      { label: 'Pima Medical Institute — Admission Requirements & Enrollment Procedures', url: 'https://pmi.edu/admissions-financial-aid/admission-requirements/' },
      { label: 'Pima Medical Institute — How to Apply', url: 'https://pmi.edu/admissions-financial-aid/how-to-apply/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Pima Medical Institute Tucson admission guide', 'PMI ABHES nursing radiography sonography Arizona'],
  },

  // ── 5. Bluegrass Community and Technical College (BCTC) — Lexington, KY ────
  {
    slug: 'bluegrass-community-and-technical-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Bluegrass Community and Technical College (BCTC) Admission Guide',
    descriptionEn:
      'Bluegrass Community and Technical College (BCTC) Lexington admissions: KCTCS 2005 consolidation, 40+ transfer and technical programmes, and NARA.',
    readMinutes: 4,
    keyFacts: [
      { label: 'System & formation', value: 'Lexington, Kentucky — one of 16 two-year KCTCS colleges, formed in 2005 by consolidating Lexington CC & Central Kentucky Technical College' },
      { label: 'Campuses', value: '6 Central Kentucky campuses (Leestown & Newtown in Lexington + Danville, Georgetown-Scott County, Lawrenceburg, Winchester) & NARA' },
      { label: 'Credentials & breadth', value: 'Associate degrees (AA, AS, AFA), diplomas, and certificates across 40+ areas of study' },
      { label: 'Admissions portal', value: 'Enrollment Checklist, Admissions Guidelines, Kentucky Residency & programme-specific entry links on bluegrass.kctcs.edu' },
    ],
    sections: [
      {
        headingEn: 'KCTCS campus network, 40+ areas of study, and NARA equine training',
        bodyEn:
          '**Bluegrass Community and Technical College (BCTC)** is one of 16 two-year colleges within the **Kentucky Community and Technical College System (KCTCS)**, created in **2005** through the consolidation of Lexington Community College and Central Kentucky Technical College. BCTC teaches across **six Central Kentucky campuses** — **Leestown** and **Newtown** in Lexington plus regional sites in **Danville**, **Georgetown-Scott County**, **Lawrenceburg**, and **Winchester-Clark County** — alongside the **North American Racing Academy (NARA)** at Lexington’s Thoroughbred Training Center for thoroughbred riding and training.\n\n- **Transfer degrees:** BCTC’s Program Finder lists four-year university transfer credentials in **Associate in Arts**, **Associate in Science**, **Associate in Fine Arts — Filmmaking and Cinematic Arts**, and **Associate in Fine Arts — Theatre Arts**.\n- **Technical & allied-health programmes:** Over **40 areas of study** cover **Applied Engineering Technology**, **Architectural Technology**, **Computer and Information Technologies**, **Cybersecurity**, **Business Administration**, **Supply Chain Management**, **Education**, **Equine**, **Nursing**, **Practical Nursing**, **Dental Hygiene**, **Diagnostic Medical Sonography**, **Radiography**, **Respiratory Care**, **Surgical Technology**, **Orthotics and Prosthetics Technology**, **Paramedic**, and industrial/skilled trades.',
        sourceUrls: [
          'https://bluegrass.kctcs.edu/about/index.aspx',
          'https://bluegrass.kctcs.edu/about/college-at-a-glance/index.aspx',
          'https://bluegrass.kctcs.edu/education-training/program-finder/index.aspx',
        ],
      },
      {
        headingEn: 'Admissions checklist, programme-specific admissions, and licensure notices',
        bodyEn:
          'High school graduates, returning adults, and non-degree learners begin through BCTC’s **Admissions** hub on **bluegrass.kctcs.edu**.\n\n- **Application & residency:** Prospective students review the **Enrollment Checklist** and **Admissions Guidelines**, submit the online application, verify **Kentucky Residency** status where eligible, and book campus visits or advising appointments.\n- **Designated programme admissions & licensure:** BCTC’s Admissions menu links separate admission guidelines for designated programmes with additional entry criteria. Because KCTCS licensure-leading programmes are mapped to **Kentucky** state board standards, students living or planning to work outside Kentucky must consult their target state’s licensing board before enrolling.\n\nThis guide provides general educational guidance, not state licensing or legal advice — verify current programme prerequisites, tuition, and KCTCS dates directly on bluegrass.kctcs.edu.',
        sourceUrls: [
          'https://bluegrass.kctcs.edu/admissions/index.aspx',
          'https://bluegrass.kctcs.edu/education-training/program-finder/index.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where are Bluegrass Community and Technical College’s campuses located?',
        answerEn:
          'BCTC holds classes at two Lexington campuses (Leestown and Newtown), four regional Central Kentucky campuses (Danville, Georgetown-Scott County, Lawrenceburg, and Winchester-Clark County), and the North American Racing Academy (NARA) at Lexington’s Thoroughbred Training Center.',
        sourceUrls: [
          'https://bluegrass.kctcs.edu/about/index.aspx',
          'https://bluegrass.kctcs.edu/about/college-at-a-glance/index.aspx',
        ],
      },
      {
        questionEn: 'Does BCTC offer both university transfer degrees and healthcare technical programmes?',
        answerEn:
          'Yes. BCTC offers Associate in Arts, Associate in Science, and Associate in Fine Arts transfer degrees alongside technical certificates, diplomas, and associate degrees including Nursing, Dental Hygiene, Radiography, Sonography, Respiratory Care, Cybersecurity, and Applied Engineering.',
        sourceUrls: ['https://bluegrass.kctcs.edu/education-training/program-finder/index.aspx'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['bluegrass-community-and-technical-college'],
    relatedGuideSlugs: [
      'transylvania-university-admission-guide',
      'university-of-kentucky-admission-guide',
    ],
    sources: [
      { label: 'BCTC — About & Campus Locations', url: 'https://bluegrass.kctcs.edu/about/index.aspx' },
      { label: 'BCTC — College at a Glance (2005 Consolidation & 40+ Programmes)', url: 'https://bluegrass.kctcs.edu/about/college-at-a-glance/index.aspx' },
      { label: 'BCTC — Program Finder & Licensure Disclosures', url: 'https://bluegrass.kctcs.edu/education-training/program-finder/index.aspx' },
      { label: 'BCTC — Admissions & Enrollment Checklist', url: 'https://bluegrass.kctcs.edu/admissions/index.aspx' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Bluegrass Community and Technical College BCTC admission guide', 'BCTC Lexington Kentucky KCTCS NARA'],
  },

  // ── 6. Transylvania University — Lexington, KY ─────────────────────────────
  {
    slug: 'transylvania-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Transylvania University Admission Guide',
    descriptionEn:
      'Transylvania University Lexington admissions: founded 1780, 40+ liberal arts majors, May Term, pre-professional tracks, and campus visits.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & founding', value: '300 North Broadway, Lexington, Kentucky (70-acre downtown campus; established in 1780)' },
      { label: 'Institution type', value: 'Private liberal arts university — oldest university west of the Allegheny Mountains' },
      { label: 'Academic breadth', value: '40+ majors and minors, self-designed majors, immersive May Term, and pre-professional tracks (Pre-Med, Pre-Law, Pre-Engineering)' },
      { label: 'Admissions & fee', value: 'Free Transy or Common Application (test-optional SAT/ACT); admissions@transy.edu | 859-233-8242' },
    ],
    sections: [
      {
        headingEn: '1780 heritage, downtown Lexington campus, and 40+ academic majors',
        bodyEn:
          'Established in **1780** and recognized as the oldest university west of the Allegheny Mountains, **Transylvania University** is a private liberal arts university situated on a **70-acre campus** at **300 North Broadway** in downtown **Lexington, Kentucky**.\n\n- **Undergraduate majors & tracks:** Across more than **40 majors and minors** (plus **self-designed majors**), Transylvania offers programmes in **Accounting**, **Business Administration** (Entrepreneurship, Finance, Management, Marketing, Sport Management), **Economics**, **Biology** (Ecology/Evolution and Molecular/Cellular tracks), **Chemistry** (incl. Biochemistry), **Computer Science**, **Data Analytics**, **Mathematics**, **Neuroscience**, **Physics**, **Health and Exercise Science**, **Education**, **History**, **English**, **Philosophy, Politics & Economics**, **Political Science**, **International Affairs**, **Psychology**, **Sociology/Anthropology**, **Digital Arts and Media**, **Music**, **Studio Art**, and **Theater Arts**.\n- **Pre-professional & experiential pathways:** Transylvania publishes dedicated advising tracks for **Pre-Engineering**, **Pre-Law**, **Pre-Medical**, **Pre-Dental**, **Pre-Nursing**, **Pre-Occupational Therapy**, **Pre-Pharmacy**, **Pre-Physical Therapy**, **Pre-Physician Assistant/Associate**, **Pre-Public Health**, and **Pre-Veterinary Medicine**, paired with **May Term** courses, undergraduate research, internships, study abroad, and graduate partnerships.',
        sourceUrls: [
          'https://www.transy.edu/about/',
          'https://www.transy.edu/academics/',
          'https://www.transy.edu/admission/',
        ],
      },
      {
        headingEn: 'Free application, test-optional policy, and international English rules',
        bodyEn:
          'Prospective first-year, transfer, and international students apply free of charge (**no application fee, no waiver required**) through either the **Transylvania Application** or the **Common Application**, both receiving full holistic review.\n\n- **Materials & test-optional policy:** Required items include the application and high school transcript, while **SAT/ACT** scores and recommendations are **optional** (Transylvania is test-optional). Transfer credits are evaluated individually after admission, and financial aid applicants complete the FAFSA and use Transylvania’s Net Price Calculator.\n- **International applicants & contact:** International students typically submit **TOEFL or IELTS** scores depending on background and review Transylvania’s International Students and Visas and Immigration resources. For current deadlines and guidance, contact Admissions at **admissions@transy.edu** or **859-233-8242** (main university switchboard: 859-233-8300).\n\nThis guide provides general educational guidance, not U.S. immigration or legal advice — verify all deadlines, costs, and visa procedures directly with Transylvania University and official U.S. government sources.',
        sourceUrls: [
          'https://www.transy.edu/admission/',
          'https://www.transy.edu/about/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When was Transylvania University founded and where is its campus?',
        answerEn:
          'Transylvania University was established in 1780 and occupies a 70-acre downtown campus at 300 North Broadway in Lexington, Kentucky.',
        sourceUrls: ['https://www.transy.edu/about/'],
      },
      {
        questionEn: 'Which pre-professional tracks does Transylvania University publish?',
        answerEn:
          'Transylvania’s Academics page lists Pre-Engineering, Pre-Law, Pre-Medical, Pre-Dental, Pre-Nursing, Pre-Occupational Therapy, Pre-Pharmacy, Pre-Physical Therapy, Pre-Physician Assistant/Associate, Pre-Public Health, and Pre-Veterinary Medicine.',
        sourceUrls: ['https://www.transy.edu/academics/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['transylvania-university'],
    relatedGuideSlugs: [
      'bluegrass-community-and-technical-college-admission-guide',
      'university-of-kentucky-admission-guide',
    ],
    sources: [
      { label: 'Transylvania University — About (Founded 1780 & Campus)', url: 'https://www.transy.edu/about/' },
      { label: 'Transylvania University — Academics, Majors & Pre-Professional Tracks', url: 'https://www.transy.edu/academics/' },
      { label: 'Transylvania University — Admissions & Aid', url: 'https://www.transy.edu/admission/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Transylvania University Lexington Kentucky admission guide', 'Transy 1780 liberal arts May Term pre-med'],
  },

  // ── 7. Alaska Pacific University (APU) — Anchorage, AK ─────────────────────
  {
    slug: 'alaska-pacific-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Alaska Pacific University (APU) Admission Guide',
    descriptionEn:
      'Alaska Pacific University (APU) Anchorage admissions: NWCCU accreditation, USD 35 fee, Fall/Spring deadlines, PsyD/MFA cutoffs, and IELTS 6.5 / TOEFL.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & accreditation', value: 'Anchorage, Alaska — NWCCU institutional, ACPE/SARA authorized; IACBE business, ACEN nursing & CAEP/DEED K-8 education' },
      { label: 'Degree levels & aid', value: 'Certificates, Associate (ADN), Bachelor’s, Master’s (MBA, EMBA, MFA, MSCP, MSES) & PsyD; 97% receive institutional grant aid' },
      { label: 'Fee & standard deadlines', value: 'USD 35 fee (or waiver) via Slate (apply.alaskapacific.edu); Fall May 1 / Aug 1, Spring Nov 1 / Dec 1 (MSCP/PsyD Feb 15; MFA Apr 1)' },
      { label: 'International English rules', value: 'WES foreign credential evaluation recommended; IELTS Academic 6.5 or TOEFL (reporting code 4201; scores valid 3 years)' },
    ],
    sections: [
      {
        headingEn: 'Accreditation, Alaska Native orientation, and experiential degree programmes',
        bodyEn:
          '**Alaska Pacific University (APU)** in **Anchorage, Alaska** — classified by U.S. Department of Education NCES College Navigator as a **private not-for-profit** institution awarding certificates through professional doctorates — integrates hands-on field education with Alaska Native knowledge and community partnerships — including collaborations with the Alaska Native Tribal Health Consortium, the Nordic Ski Center, the Bering School District, the Nuna Center, and Spring Creek Farm at the Kellogg Campus. **97% of students** receive institutional grant aid.\n\n- **Institutional & programmatic approvals:** APU is institutionally accredited by the **Northwest Commission on Colleges and Universities (NWCCU)**, authorized in Alaska by **ACPE** with **SARA** distance-education reciprocity, and holds specialized approvals from **IACBE** (BA Business Administration & Management, Accelerated BA/MBA, MBA, Executive MBA in Strategic Leadership), **ACEN** and the **Alaska Board of Nursing** (LPN, ADN, and RN to BSN), and **CAEP / Alaska DEED** (K-8 Teacher Education certification).\n- **Published academic areas:** Majors and graduate programmes span **Alaska Native Governance & Indigenous Studies**, **Business Administration**, **Community & Place-Based Education**, **Counseling Psychology** (MSCP & PsyD), **Creative & Professional Writing** (incl. MFA), **Environmental Public Health**, **Health Sciences**, **Liberal Studies**, **Marine & Environmental Sciences**, **Environmental Studies**, **Nursing**, and **Outdoor Studies**.',
        sourceUrls: [
          'https://www.alaskapacific.edu/about/',
          'https://www.alaskapacific.edu/about/profile-data/',
          'https://www.alaskapacific.edu/academics/',
          'https://www.alaskapacific.edu/admissions-aid/',
          'https://www.alaskapacific.edu/admissions-aid/applying-to-apu/',
          'https://nces.ed.gov/collegenavigator/?id=102669',
        ],
      },
      {
        headingEn: 'Application deadlines, USD 35 fee, and international WES/English requirements',
        bodyEn:
          'Applicants apply online (via APU’s Slate portal at **apply.alaskapacific.edu**; inquiries **admissions@alaskapacific.edu** / **907-564-8248**) with a **USD 35 application fee or fee waiver**.\n\n- **Published deadlines:** Standard undergraduate (rolling admission also available) and most graduate programmes (MBA, Executive MBA, MSES, MAP, MSOEE, Graduate Certificates, Teacher Education K-8) observe **Fall May 1 (Priority) / August 1 (Late)** and **Spring November 1 (Priority) / December 1 (Late)**, plus **Summer May 1** for limited graduate courses. Program-specific cutoffs are **February 15** for **Counseling Psychology (MSCP & PsyD)** (no late applications) and **April 1** for **Creative Writing (MFA)**.\n- **Undergraduate & graduate documents:** Undergraduates submit an official high school transcript or **GED** score report plus any post-secondary transcripts. Graduate applicants hold a bachelor’s degree (waived for Executive MBA in Strategic Leadership and ANELP) and add programme-specific statements, resumes, recommendations, or test scores (Marine & Environmental Science adds a Faculty Advisor Request Form).\n- **International applicants:** Submit the Supplemental Application for International Students, official transcripts with a foreign credential evaluation (**World Education Services / WES** recommended), and **TOEFL** (APU reporting code **4201**) or **IELTS Academic 6.5** (valid for **3 years**), unless granted an English Proficiency Waiver.\n\nThis guide provides general educational guidance, not U.S. immigration or licensure advice — verify current APU Catalog requirements and F-1 procedures directly on alaskapacific.edu.',
        sourceUrls: [
          'https://www.alaskapacific.edu/about/profile-data/',
          'https://www.alaskapacific.edu/admissions-aid/applying-to-apu/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are Alaska Pacific University’s application fee and graduate deadlines?',
        answerEn:
          'APU charges a USD 35 application fee (with fee waivers available). Standard Fall deadlines are May 1 (Priority) and August 1 (Late) and Spring November 1 / December 1; Counseling Psychology (MSCP & PsyD) closes February 15 with no late applications, and Creative Writing (MFA) closes April 1.',
        sourceUrls: ['https://www.alaskapacific.edu/admissions-aid/applying-to-apu/'],
      },
      {
        questionEn: 'Which English tests and credential evaluations does APU accept for international students?',
        answerEn:
          'APU recommends World Education Services (WES) for foreign transcript evaluation/translation and accepts official TOEFL (reporting code 4201) or IELTS Academic 6.5 scores valid for three years, alongside published English Proficiency Waiver pathways.',
        sourceUrls: ['https://www.alaskapacific.edu/admissions-aid/applying-to-apu/'],
      },
    ],
    relatedExamSlugs: ['ged', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['alaska-pacific-university'],
    relatedGuideSlugs: [
      'charter-college-anchorage-admission-guide',
      'university-of-alaska-anchorage-admission-guide',
      'ds-160-form-for-f1-student-visa',
    ],
    sources: [
      { label: 'Alaska Pacific University — About APU', url: 'https://www.alaskapacific.edu/about/' },
      { label: 'Alaska Pacific University — Profile & Data (NWCCU, IACBE, ACEN & CAEP)', url: 'https://www.alaskapacific.edu/about/profile-data/' },
      { label: 'Alaska Pacific University — Academics, Majors & Programs', url: 'https://www.alaskapacific.edu/academics/' },
      { label: 'Alaska Pacific University — Admissions & Aid', url: 'https://www.alaskapacific.edu/admissions-aid/' },
      { label: 'Alaska Pacific University — Applying to APU', url: 'https://www.alaskapacific.edu/admissions-aid/applying-to-apu/' },
      { label: 'U.S. Dept. of Education NCES College Navigator — Alaska Pacific University', url: 'https://nces.ed.gov/collegenavigator/?id=102669' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Alaska Pacific University APU Anchorage admission guide', 'APU deadlines USD 35 IELTS 6.5 PsyD NWCCU'],
  },

  // ── 8. Charter College, Anchorage — Anchorage, AK ──────────────────────────
  {
    slug: 'charter-college-anchorage-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Charter College, Anchorage Admission Guide',
    descriptionEn:
      'Charter College Anchorage admissions: founded 1985, zero application fee, on-campus nursing, sonography, HVAC/R & welding, plus online/blended tracks.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Anchorage locations & founding', value: 'Founded in Anchorage in 1985 — Health Care & Business (2221 E. Northern Lights Blvd #120) & Trades Annex (5911 Old Seward Hwy)' },
      { label: 'On-campus Anchorage tracks', value: 'Nursing (A.A.S.), Diagnostic Medical Sonography (A.A.S.), Practical Nursing, Medical Assistant, Vascular Sonography, HVAC/R & Welding' },
      { label: 'Online & system-wide tracks', value: 'Online business curriculum plus system-wide B.S. and A.A.S. blended/online offerings in IT, healthcare, business & paralegal studies' },
      { label: 'Application fee & steps', value: 'No application fee; personal interview with an Admissions Representative, enrollment agreement & official transfer transcripts' },
    ],
    sections: [
      {
        headingEn: '1985 Anchorage founding, campus facilities, and career training tracks',
        bodyEn:
          'Founded in **Anchorage in 1985**, **Charter College** delivers hands-on, blended, and online career training designed around Alaskan employer demand across two Anchorage facilities: **Health Care & Business** at **2221 East Northern Lights Blvd #120** (907-277-1000) and the **Trades Annex** at **5911 Old Seward Hwy** for HVAC/R and Welding.\n\n- **On-campus Anchorage programmes:** **Nursing (A.A.S.)**, **Diagnostic Medical Sonography (A.A.S.)**, **Medical Assistant (Certificate)**, **Practical Nursing (Certificate)**, **Vascular Sonography (Certificate)**, **Heating, Ventilation, Air Conditioning & Refrigeration (Certificate)**, and **Welding (Certificate)**.\n- **Online business & system-wide programmes:** Alongside Anchorage’s on-campus healthcare and trades tracks, the Anchorage campus page highlights an **online curriculum in business**. Across Charter College’s wider campus network and online division (where availability varies by campus and blended vs. online delivery), Charter’s programme catalogue lists **B.S.** degrees (Business Administration, Computer Information Systems, Health Care Administration, Health Technology Management), **A.A.S.** degrees (Allied Health, Applied Technology, Business Management, Computer Networking Systems, Paralegal, Radiologic Technology, Respiratory Therapy), and additional healthcare/office certificates.',
        sourceUrls: [
          'https://chartercollege.edu/locations/alaska/anchorage-ak/',
          'https://chartercollege.edu/programs/',
        ],
      },
      {
        headingEn: 'Zero-fee admissions interview, transfer credit, and high school completion',
        bodyEn:
          'Charter College states directly on its Admissions page that it **does not charge an application fee**.\n\n- **Enrollment steps:** Prospective learners submit an inquiry online, call **888-200-9942**, or visit the Anchorage campus to tour facilities, complete a **personal interview with an Admissions Representative**, sign an **enrollment agreement**, and review financial aid options.\n- **Prior credits & high school pathway:** Transfer students arrange electronic or mailed official transcripts from previously attended institutions. For adult learners who have not yet earned a high school diploma, Charter College partners with **C4L Academy** to allow enrollees in any Charter College Certificate programme to earn an accredited online high school diploma at no additional cost.\n\nThis guide provides general educational guidance — verify current programme availability at the Anchorage campus, accreditation, tuition, and state licensure rules directly on chartercollege.edu.',
        sourceUrls: ['https://chartercollege.edu/admissions/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Charter College charge an application fee?',
        answerEn:
          'No. Charter College’s Admissions page explicitly states that it does not charge an application fee; applicants complete a personal interview with an Admissions Representative and an enrollment agreement.',
        sourceUrls: ['https://chartercollege.edu/admissions/'],
      },
      {
        questionEn: 'Which programmes are offered on campus at Charter College Anchorage?',
        answerEn:
          'The Anchorage campus page lists Nursing (A.A.S.), Diagnostic Medical Sonography (A.A.S.), Medical Assistant (Certificate), Practical Nursing (Certificate), Vascular Sonography (Certificate), HVAC & Refrigeration (Certificate), and Welding (Certificate), alongside an online curriculum in business.',
        sourceUrls: ['https://chartercollege.edu/locations/alaska/anchorage-ak/'],
      },
    ],
    relatedExamSlugs: ['ged'],
    relatedCollegeSlugs: ['charter-college-anchorage'],
    relatedGuideSlugs: [
      'alaska-pacific-university-admission-guide',
      'university-of-alaska-anchorage-admission-guide',
    ],
    sources: [
      { label: 'Charter College — Anchorage Campus (Founded 1985 & On-Campus Programmes)', url: 'https://chartercollege.edu/locations/alaska/anchorage-ak/' },
      { label: 'Charter College — Career Training Programs', url: 'https://chartercollege.edu/programs/' },
      { label: 'Charter College — Admissions (No Fee & Enrollment Steps)', url: 'https://chartercollege.edu/admissions/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Charter College Anchorage Alaska admission guide', 'Charter College nursing sonography HVAC welding no fee'],
  },

  // ── 9. Central University of Punjab (CUP), Bathinda — Bathinda, Punjab ─────
  {
    slug: 'central-university-of-punjab-bathinda-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Central University of Punjab (CUP), Bathinda Admission Guide',
    descriptionEn:
      'Central University of Punjab (CUP) Bathinda admissions: Parliament Act 2009, NAAC A+, 31 departments, UG/PG/Ph.D. programmes, and CUET counselling.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Status & campus', value: 'Central University established by Parliament Act No. 25 of 2009; 500-acre campus at Ghudda village, Bathinda, Punjab' },
      { label: 'Accreditation & scale', value: 'NAAC Grade A+ (2023 second cycle); 31 departments & 11 schools; 1,595 master’s, 366 doctoral & 21 international students reported' },
      { label: 'Degree portfolio', value: '5 UG programmes (ITEP B.A./B.Sc. B.Ed., B.Tech CSE, B.A. LL.B. Hons., B.Pharmacy), 30+ PG degrees & Ph.D. tracks' },
      { label: 'Entrance & counselling', value: 'Purely CUET merit (cuet.nta.nic.in) + mandatory separate online counselling registration on cup.edu.in' },
    ],
    sections: [
      {
        headingEn: 'Parliamentary charter, 500-acre campus, and UG, PG & Ph.D. departments',
        bodyEn:
          '**Central University of Punjab (CUP), Bathinda** was established in **2009** by an **Act of Parliament (No. 25 of 2009)** and holds **NAAC Grade A+** accreditation (second cycle, 2023; its Accreditation/Ranking page also records NIRF University 77th, Pharmacy 20th, and Law 40th alongside historical NIRF 2019–2024 positions on its profile). Located on a **500-acre campus** in **Ghudda village, Bathinda** (master plan provisionally certified GRIHA five-star), CUP operates **31 departments across 11 schools**.\n\n- **Undergraduate programmes:** CUP’s Undergraduate Programmes page lists five tracks: **Integrated Teacher Education Programme (ITEP) — B.A. B.Ed. (Secondary)**, **ITEP — B.Sc. B.Ed. (Secondary)**, **B.Tech Computer Science & Engineering**, **B.A. LL.B. (Hons.)**, and **B. Pharmacy**.\n- **Postgraduate & doctoral departments:** Postgraduate and Ph.D. offerings span **Applied Agriculture** (M.Sc. Food Science & Technology, MBA Agribusiness), **Biochemistry**, **Botany**, **Chemistry**, **Computational Sciences** (Bioinformatics, Computational Physics, Theoretical & Computational Chemistry), **Computer Science & Technology** (**M.Tech Computer Science & Technology** and **M.Tech Computer Science & Technology (Cyber Security)**), **Mathematics & Statistics**, **Microbiology**, **Physics**, **Zoology**, **Environmental Science**, **Geography**, **Geology**, **Human Genetics & Molecular Medicine**, **Pharmaceutical Sciences & Pharmacology** (M.Pharm.), **Law** (LL.M.), **Education & Physical Education** (M.A., M.Ed., M.P.Ed.), **Financial Administration** (M.Com.), **Economic Studies**, **South & Central Asian Studies**, **English, Hindi, Punjabi, History, Psychology, Sociology**, **Performing & Fine Arts**, **Library & Information Sciences**, and **Mass Communication**.',
        sourceUrls: [
          'https://www.cup.edu.in/about_1',
          'https://www.cup.edu.in/accreditation_ranking.php',
          'https://www.cup.edu.in/programmes_offered/UG_programme.php',
          'https://www.cup.edu.in/programmes_offered/pg_programmes',
          'https://www.cup.edu.in/programmes_offered/doctoral-programmes',
        ],
      },
      {
        headingEn: 'CUET merit selection, separate CUP online counselling, and document checks',
        bodyEn:
          'CUP Bathinda’s **Admission Process & Guidelines** outline a two-stage national-test and university-counselling pathway.\n\n- **Stage 1 — NTA CUET:** CUP’s guidelines state that admission to all Master’s degree programmes — and across all programmes offered by Central University of Punjab — is based strictly on **Common University Entrance Test (CUET)** merit administered by the **National Testing Agency (NTA)** at **cuet.nta.nic.in**, where candidates check syllabus, exam pattern, test centres, dates, and test fees (corresponding to NTA’s CUET UG and CUET PG tracks).\n- **Stage 2 — Mandatory CUP online counselling:** Appearing in CUET alone does not trigger seat allotment. After NTA declares CUET results, candidates must submit a **separate online counselling application** directly on **cup.edu.in** (offline applications are not accepted).\n- **Eligibility & document verification:** Candidates bear sole responsibility for satisfying programme-specific eligibility on the date of registration/document verification and must present **original qualifying examination documents** and deposit prescribed fees by the announced deadline; ineligible admissions are cancelled without fee refund.\n\nThis guide provides general educational guidance — verify current CUET subject-paper mappings, UG/Ph.D. prospectuses, and fee schedules directly on cup.edu.in and cuet.nta.nic.in.',
        sourceUrls: ['https://www.cup.edu.in/cup_student-corner.php/admission_guidelines'],
      },
    ],
    faqs: [
      {
        questionEn: 'Do CUET candidates need to apply separately to Central University of Punjab?',
        answerEn:
          'Yes. CUP’s Admission Guidelines explicitly state that candidates who appear in CUET must fill out a separate online application form to participate in Central University of Punjab’s online counselling after CUET results are declared.',
        sourceUrls: ['https://www.cup.edu.in/cup_student-corner.php/admission_guidelines'],
      },
      {
        questionEn: 'Which undergraduate programmes are listed at Central University of Punjab?',
        answerEn:
          'CUP’s Undergraduate Programmes page lists B.A. B.Ed. (ITEP-Secondary), B.Sc. B.Ed. (ITEP-Secondary), B.Tech Computer Science & Engineering, B.A. LL.B. (Hons.), and B. Pharmacy.',
        sourceUrls: ['https://www.cup.edu.in/programmes_offered/UG_programme.php'],
      },
    ],
    relatedExamSlugs: ['cuet-pg', 'cuet-ug'],
    relatedCollegeSlugs: ['central-university-of-punjab-bathinda'],
    relatedGuideSlugs: [
      'mrsptu-bathinda-admission-guide',
      'how-to-get-admission-in-aiims-bathinda',
      'cuet-ug-eligibility-and-exam-pattern',
    ],
    sources: [
      { label: 'Central University of Punjab — About CUP (2009 Act & NAAC A+)', url: 'https://www.cup.edu.in/about_1' },
      { label: 'Central University of Punjab — Accreditation & Rankings', url: 'https://www.cup.edu.in/accreditation_ranking.php' },
      { label: 'Central University of Punjab — Undergraduate Programmes', url: 'https://www.cup.edu.in/programmes_offered/UG_programme.php' },
      { label: 'Central University of Punjab — Postgraduate Programmes', url: 'https://www.cup.edu.in/programmes_offered/pg_programmes' },
      { label: 'Central University of Punjab — Doctoral Programmes', url: 'https://www.cup.edu.in/programmes_offered/doctoral-programmes' },
      { label: 'Central University of Punjab — Admission Process & CUET Guidelines', url: 'https://www.cup.edu.in/cup_student-corner.php/admission_guidelines' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Central University of Punjab CUP Bathinda admission guide', 'CUP Bathinda CUET PG UG counselling NAAC A+'],
  },

  // ── 10. MRSPTU Bathinda — Bathinda, Punjab ─────────────────────────────────
  {
    slug: 'mrsptu-bathinda-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'MRSPTU Bathinda Admission Guide',
    descriptionEn:
      'Maharaja Ranjit Singh Punjab Technical University (MRSPTU) Bathinda admissions: Punjab Act 2015, 11 Malwa districts, GZSCCET & 2026–27 counselling.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Establishment & jurisdiction', value: 'Punjab Act No. 5 of 2015 (UGC Section 2(f)); affiliating technical university for 11 Malwa-region districts from Bathinda' },
      { label: 'Campus & colleges', value: 'Main Campus, GZSCCET MRSPTU Bathinda, constituent PITs/PSAEC Patiala & affiliated technical colleges' },
      { label: 'Degree tracks', value: 'B.Tech (+ Lateral Entry), B.Arch (COA), B.Sc. (Hons.) Agriculture, Bachelor of Medical Laboratory Science, BCA (Hons.), M.Tech, MBA, MCA, M.Pharmacy, Pharm.D & Ph.D.' },
      { label: 'Counselling & aid', value: 'Centralised Online & Direct Counselling on mrsptu.ac.in; Tuition Fee Waiver (TFW) & Chief Minister Scholarship Scheme' },
    ],
    sections: [
      {
        headingEn: '2015 statutory mandate, 11-district jurisdiction, and academic faculties',
        bodyEn:
          '**Maharaja Ranjit Singh Punjab Technical University (MRSPTU), Bathinda** was established by the **Government of Punjab** under **Punjab Act No. 5 of 2015** (notified 12 February 2015) and is registered with the **UGC under Section 2(f)**. Created to expand technical education across the Malwa region, MRSPTU affiliates technical institutions across **eleven Punjab districts** (effective 1 July 2015): **Barnala, Bathinda, Faridkot, Fatehgarh Sahib, Fazilka, Ferozepur, Mansa, Moga, Patiala, Sangrur, and Sri Muktsar Sahib**.\n\n- **Academic governance & approvals:** Programmes operate in alignment with **AICTE**, **UGC**, **COA**, and **NCAHP** norms across university faculties including the **Faculty of Engineering & Technology** and the **Faculty of Sciences**.\n- **Programmes listed for 2026–27:** MRSPTU’s admission portal publishes counselling schedules covering **B.Tech.** (including AICTE-approved tracks at **GZSCCET MRSPTU Bathinda** and 2nd-year Lateral Entry), **B.Arch. (COA)**, **B.Sc. (Hons.) Agriculture**, **Bachelor of Medical Laboratory Science**, **BCA (Hons.)**, **M.Tech.**, **MBA**, **MCA**, **M.Pharmacy**, **Pharm.D.**, **Ph.D.**, and engineering/pharmacy skill-development certificates.',
        sourceUrls: [
          'https://mrsptu.ac.in/about_univ.php',
          'https://mrsptu.ac.in/admissions2026_2027.php',
          'https://mrsptu.ac.in/dean_faculty_engineering.php',
          'https://mrsptu.ac.in/dean_faculty_sciences.php',
        ],
      },
      {
        headingEn: '2026–27 centralised & direct counselling, brochures, and scholarships',
        bodyEn:
          'MRSPTU coordinates admissions for its Main Campus, constituent campuses (**GZSCCET**, **PITs**, **PSAEC**), and affiliated colleges through **mrsptu.ac.in/admissions2026_2027.php**.\n\n- **Counselling tracks:** Candidates register online for **Centralised Online Counselling** (covering UG 1st-year, UG 2nd-year lateral entry, NCAHP-approved UG programmes, B.Arch., B.Sc. Hons. Agriculture, Bachelor of Medical Laboratory Science, and PG M.Tech./MBA/MCA/M.Pharmacy/Pharm.D.) or **Direct Counselling** conducted by MRSPTU (including AICTE B.Tech. at GZSCCET Bathinda and vacant Tuition Fee Waiver seats in BCA Hons.).\n- **Multi-volume brochure & scholarships:** The official **2026–27 Information Brochure** splits disclosures into Volume-I (sanctioned intake), Volume-II (eligibility), Volume-III Part-IV(A)/(B) (fee structures for Main Campus/constituents vs. affiliated colleges), Volume-IV (**Tuition Fee Waiver Seat Matrix**), and Volume-VI (DTE & Punjab Government notifications), alongside **Fee Refund Rules** and the **University Chief Minister Scholarship Scheme** plus PIT counselling/security fee relaxations.\n\nThis guide provides general educational guidance — verify active counselling rounds, fee structures, and brochure notifications directly on mrsptu.ac.in.',
        sourceUrls: ['https://mrsptu.ac.in/admissions2026_2027.php'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Punjab districts fall under MRSPTU Bathinda’s affiliating jurisdiction?',
        answerEn:
          'MRSPTU affiliates technical institutions across eleven Malwa-region districts: Barnala, Bathinda, Faridkot, Fatehgarh Sahib, Fazilka, Ferozepur, Mansa, Moga, Patiala, Sangrur, and Sri Muktsar Sahib.',
        sourceUrls: ['https://mrsptu.ac.in/about_univ.php'],
      },
      {
        questionEn: 'Does MRSPTU publish Tuition Fee Waiver and scholarship notifications on its admission portal?',
        answerEn:
          'Yes. MRSPTU’s 2026–27 admission page publishes a Tuition Fee Waiver Seat Matrix (Volume-IV), Fee Refund Rules, the University Chief Minister Scholarship Scheme notification, and PIT counselling/security fee relaxation notices.',
        sourceUrls: ['https://mrsptu.ac.in/admissions2026_2027.php'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['mrsptu-bathinda'],
    relatedGuideSlugs: [
      'central-university-of-punjab-bathinda-admission-guide',
      'how-to-get-admission-in-aiims-bathinda',
    ],
    sources: [
      { label: 'MRSPTU Bathinda — About the University', url: 'https://mrsptu.ac.in/about_univ.php' },
      { label: 'MRSPTU Bathinda — Admission Session 2026–27 Portal', url: 'https://mrsptu.ac.in/admissions2026_2027.php' },
      { label: 'MRSPTU Bathinda — Faculty of Engineering & Technology', url: 'https://mrsptu.ac.in/dean_faculty_engineering.php' },
      { label: 'MRSPTU Bathinda — Faculty of Sciences', url: 'https://mrsptu.ac.in/dean_faculty_sciences.php' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['MRSPTU Bathinda admission guide 2026-27', 'Maharaja Ranjit Singh Punjab Technical University GZSCCET counselling'],
  },

  // ── 11. Punjab Institute of Medical Sciences (PIMS), Jalandhar ─────────────
  {
    slug: 'punjab-institute-of-medical-sciences-jalandhar-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Punjab Institute of Medical Sciences (PIMS), Jalandhar Admission Guide',
    descriptionEn:
      'Punjab Institute of Medical Sciences (PIMS) Jalandhar admissions: 1999 PPP medical college, MBBS, NBEMS-accredited DNB/DMRD, and paramedical diplomas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Founding & model', value: 'Established by the Government of Punjab in 1999 under Public-Private Partnership (PPP); 55-acre campus in Jalandhar' },
      { label: 'Undergraduate & NRI', value: 'MBBS programme with dedicated general and NRI information notices on pimsj.com/college/' },
      { label: 'NBEMS DNB / DMRD', value: 'NBEMS-accredited Post-MBBS & Post-Diploma DNB tracks (Medicine, Surgery, Paediatrics, OBG, Anaesthesia, Psychiatry, etc.) + DMRD' },
      { label: 'Paramedical courses', value: 'DMLT, DMRT, Operation Theatre, Dialysis, X-Ray & Imaging diplomas plus Blood Bank and CT & MRI certificates' },
    ],
    sections: [
      {
        headingEn: 'PPP teaching hospital, MBBS departments, and paramedical courses',
        bodyEn:
          '**Punjab Institute of Medical Sciences (PIMS), Jalandhar** was established by the **Government of Punjab in 1999** under a **Public-Private Partnership (PPP)** model as the first medical college and multi-specialty teaching hospital in Punjab’s Doaba region, set on a **55-acre campus** (also described as 56 acres on the college landing page) with lecture theatres, laboratories, museums, and a central library.\n\n- **MBBS & clinical departments:** PIMS publishes undergraduate **MBBS** details (including a dedicated **NRI** section) backed by pre-clinical, para-clinical, and clinical departments spanning **Anatomy, Anesthesia, Biochemistry, Blood Bank, Chest & TB, Community Medicine, Dentistry, Dietetics, Emergency, ENT, Forensic Medicine, Medical Oncology, Medicine & Allied, Microbiology, Nephrology, Neurology, Neurosurgery, OB-GYN, Ophthalmology, Orthopedics, Pathology, Pediatrics, Pharmacology, Physiology, Physiotherapy, Psychiatry, Radiology, Skin & VD, Surgery & Allied, and Urology**.\n- **Paramedical training:** PIMS also offers hospital-based diplomas (**DMLT**, **DMRT**, **Operation Theatre Technology**, **Dialysis Technology**, and **X-Ray & Imaging Technology**) and certificates (**Blood Bank Technology** and **CT & MRI**).',
        sourceUrls: [
          'https://pimsj.com/college/',
          'https://pimsj.com/college/about-us/',
          'https://pimsj.com/college/paramedical-course/',
        ],
      },
      {
        headingEn: 'NBEMS-accredited DNB and DMRD residencies and mandatory disclosures',
        bodyEn:
          'At the postgraduate level, PIMS Jalandhar runs tertiary-hospital residency training accredited by **NBEMS**.\n\n- **NBEMS accreditation letters & seats:** Published accreditation tables cover **DNB General Medicine** (2 Post-MBBS seats, valid to Dec 2028), **DNB General Surgery** (2 Post-MBBS seats, valid to Dec 2028), **DNB Paediatrics** (1 Post-MBBS + 1 Post-Diploma, valid to Dec 2028), **DNB Obstetrics & Gynaecology** (1 Post-MBBS + 1 Post-Diploma, valid to Dec 2028), **Diploma in Medical Radio Diagnosis (DMRD)** (2 Post-MBBS seats, valid to Dec 2027), **DNB Anaesthesiology**, **DNB Psychiatry**, **DNB Respiratory Medicine** (valid to Dec 2026), and **DNB Immunohematology & Blood Transfusion** (check current renewal status past Dec 2025).\n- **NBEMS fee & reporting rules:** PIMS posts NBEMS mandatory disclosures noting that first-year DNB/Diploma course fees are paid directly to **NBEMS** upon joining, alongside DGHS/MoHFW hybrid-reporting notices and Director Principal contact details (**principal.pims@pimsj.com**).\n\nThis guide provides general educational guidance, not medical licensing or counselling advice — always confirm current MBBS/NRI and NBEMS DNB seat approvals and counselling schedules on pimsj.com and official regulatory portals.',
        sourceUrls: ['https://pimsj.com/college/dnb-course/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which postgraduate DNB specialities carry NBEMS accreditation letters at PIMS Jalandhar?',
        answerEn:
          'PIMS Jalandhar’s DNB page lists NBEMS accreditation letters for General Medicine, General Surgery, Paediatrics, Obstetrics & Gynaecology, Diploma in Medical Radio Diagnosis (DMRD), Anaesthesiology, Psychiatry, Respiratory Medicine, and Immunohematology & Blood Transfusion (verify active validity periods with NBEMS).',
        sourceUrls: ['https://pimsj.com/college/dnb-course/'],
      },
      {
        questionEn: 'What paramedical courses does PIMS Jalandhar offer?',
        answerEn:
          'PIMS lists five diplomas (DMLT, DMRT, Operation Theatre Technology, Dialysis Technology, and X-Ray & Imaging Technology) and two certificate courses (Blood Bank Technology and CT & MRI).',
        sourceUrls: ['https://pimsj.com/college/paramedical-course/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['punjab-institute-of-medical-sciences-jalandhar'],
    relatedGuideSlugs: [
      'kanya-maha-vidyalaya-jalandhar-admission-guide',
      'how-to-get-admission-in-nit-jalandhar',
    ],
    sources: [
      { label: 'PIMS Jalandhar — College Overview, MBBS & Departments', url: 'https://pimsj.com/college/' },
      { label: 'PIMS Jalandhar — About Us (1999 PPP Medical College)', url: 'https://pimsj.com/college/about-us/' },
      { label: 'PIMS Jalandhar — NBEMS-Accredited DNB & DMRD Courses', url: 'https://pimsj.com/college/dnb-course/' },
      { label: 'PIMS Jalandhar — Paramedical Diploma & Certificate Courses', url: 'https://pimsj.com/college/paramedical-course/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Punjab Institute of Medical Sciences PIMS Jalandhar admission', 'PIMS Jalandhar MBBS NBEMS DNB paramedical'],
  },

  // ── 12. Kanya Maha Vidyalaya (KMV), Jalandhar — Jalandhar, Punjab ──────────
  {
    slug: 'kanya-maha-vidyalaya-jalandhar-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Kanya Maha Vidyalaya (KMV), Jalandhar Admission Guide',
    descriptionEn:
      'Kanya Maha Vidyalaya (KMV) Jalandhar admissions: 3/4/5-year FYIP exit pathways, AICTE-approved BBA/BCA/MBA, merit rules, and required documents.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & facilities', value: 'Jalandhar, Punjab — Arts, Commerce, Science, IT, PG, and Vocational Studies blocks plus 2,000-seat auditorium & hostel' },
      { label: 'Degree framework', value: 'Flexible exit after 3-year Degree, 4-year Honours & 5-year Integrated PG (FYIP) + 2-year PG, B.Voc/M.Voc & diplomas' },
      { label: 'AICTE-approved tracks', value: 'BBA (3-year & 4-year Honours), BCA (3-year & 4-year Honours), and 2-year MBA' },
      { label: 'Admission basis', value: 'Strict merit & first-come-first-served online/prospectus entry (kmvjalandhar.ac.in); GNDU / Punjab Govt. reservation rules' },
    ],
    sections: [
      {
        headingEn: 'Academic faculties, FYIP exit structure, and AICTE-approved degrees',
        bodyEn:
          '**Kanya Maha Vidyalaya (KMV), Jalandhar** operates dedicated **Arts, Commerce, Science, Information Technology, Postgraduate, and Vocational Studies** blocks alongside smart classrooms, a 2,000-seat auditorium, language labs, and student hostel facilities.\n\n- **Multi-exit & AICTE programmes:** KMV offers programmes with exit options after a **3-Year Degree**, **4-Year Honours**, and **5-Year Integrated PG (FYIP)**, alongside 2-year postgraduate degrees (including 1-year PG entry for 4-year Honours graduates in listed subjects), **B.Voc/M.Voc** tracks, PG diplomas, and certificates. **AICTE-approved** programmes include **BBA** (3-year and 4-year Honours), **BCA** (3-year and 4-year Honours), and **MBA** (2 years; graduation with 50% aggregate).\n- **Faculties & schools:** Offerings span the **Faculty of Business and Commerce**, **Faculty of Computer Science and IT** (incl. Artificial Intelligence & Data Science), **Faculty of Sciences** (Physics, Chemistry, Mathematics, Botany, Zoology, Biotechnology, Environmental Studies), **Faculty of Social Sciences**, **Faculty of Languages**, **Faculty of Visual and Performing Arts**, **School of Fashion Designing & Beauty & Wellness**, **School of Aviation, Hospitality and Tourism Management**, and **Journalism & Mass Communication**.',
        sourceUrls: [
          'https://www.kmvjalandhar.ac.in/sitepages/campus-profile/',
          'https://www.kmvjalandhar.ac.in/sitepages/programmes/',
          'https://www.kmvjalandhar.ac.in/departments/',
        ],
      },
      {
        headingEn: 'Merit admissions, required documents, attendance, and hostel rules',
        bodyEn:
          'Admissions at KMV Jalandhar are conducted **strictly on merit** and on a **first-come-first-served** basis as class seat limits fill.\n\n- **How to apply:** Candidates obtain the **college prospectus** (which contains the admission form) or use the **online admission facility** at **kmvjalandhar.ac.in**. Reservation of seats follows **GNDU and Punjab Government** rules. Published late-fee tiers range from **INR 100** (Principal approval) and **INR 200** (Dean, Academic Affairs) to **INR 1,000** and **INR 5,000** (Vice Chancellor permission), subject to seat availability.\n- **Required documents:** Original certificate of the last University/Board examination passed with an attested photograph, character certificate attested by the head of the previous institution, sports/co-curricular merit certificates where applicable, and a copy of the **Aadhaar card**.\n- **Academic & hostel policies:** Course changes are allowed within **one month** of Semester I start; students must maintain **75% lecture attendance** and appear in house exams to sit final examinations. Hostel seats are limited and require a separate hostel prospectus (merit preference applies).\n\nThis guide provides general educational guidance — verify active programme cutoffs, exact admission dates, and fee schedules directly on kmvjalandhar.ac.in.',
        sourceUrls: ['https://www.kmvjalandhar.ac.in/sitepages/admission-guidelines/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which documents are required at the time of admission to KMV Jalandhar?',
        answerEn:
          'KMV’s Admission Guidelines require the original certificate of the last University/Board exam passed with an attested photograph, an attested character certificate from the previous institution, any sports/co-curricular merit certificates, and an Aadhaar card copy.',
        sourceUrls: ['https://www.kmvjalandhar.ac.in/sitepages/admission-guidelines/'],
      },
      {
        questionEn: 'Does KMV Jalandhar offer AICTE-approved management and computing degrees?',
        answerEn:
          'Yes. KMV’s Programmes page lists AICTE-approved BBA (3-year and 4-year Honours), BCA (3-year and 4-year Honours), and 2-year MBA programmes alongside FYIP integrated, B.Sc., B.Com., B.A., B.Voc., and postgraduate degrees.',
        sourceUrls: ['https://www.kmvjalandhar.ac.in/sitepages/programmes/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['kanya-maha-vidyalaya-jalandhar'],
    relatedGuideSlugs: [
      'punjab-institute-of-medical-sciences-jalandhar-admission-guide',
      'how-to-get-admission-in-nit-jalandhar',
    ],
    sources: [
      { label: 'KMV Jalandhar — Campus Profile', url: 'https://www.kmvjalandhar.ac.in/sitepages/campus-profile/' },
      { label: 'KMV Jalandhar — Programmes, FYIP Exit Options & Eligibility', url: 'https://www.kmvjalandhar.ac.in/sitepages/programmes/' },
      { label: 'KMV Jalandhar — Academic Departments', url: 'https://www.kmvjalandhar.ac.in/departments/' },
      { label: 'KMV Jalandhar — Admission Guidelines', url: 'https://www.kmvjalandhar.ac.in/sitepages/admission-guidelines/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Kanya Maha Vidyalaya KMV Jalandhar admission guide', 'KMV Jalandhar FYIP BBA BCA MBA merit guidelines'],
  },

  // ── 13. Himachal Pradesh Technical University (HPTU), Hamirpur ─────────────
  {
    slug: 'himachal-pradesh-technical-university-hamirpur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Himachal Pradesh Technical University (HPTU) Admission Guide',
    descriptionEn:
      'Himachal Pradesh Technical University (HPTU) Hamirpur admissions: Act 16 of 2010, permanent Daruhi campus, B.Tech/B.Arch/MBA/MCA/Pharmacy & M.Sc. tracks.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Establishment & campus', value: 'Himachal Pradesh Technical University Act, 2010 (Act No. 16 of 2010); permanent campus at Daruhi village, Hamirpur (since Aug 2020)' },
      { label: 'Curriculum milestones', value: 'First university in Himachal Pradesh to implement Choice Based Credit System (CBCS); NEP 2020 alignment across university schools' },
      { label: 'Degree breadth', value: 'B.Tech (incl. AI & ML, AI & DS), B.Arch., B.Pharmacy, BBA, BCA, BHM, M.Tech., MBA, MCA (2-year), M.Pharmacy, Pharm.D., M.Sc. & Ph.D.' },
      { label: 'Sample campus intakes', value: 'MBA (73 seats, 2 years: Finance, HR, Marketing); M.Sc. Physics (30 seats, 2 years; 50% B.Sc. PCM / 45% reserved)' },
    ],
    sections: [
      {
        headingEn: 'State technical university charter, Daruhi campus, and academic departments',
        bodyEn:
          '**Himachal Pradesh Technical University (HPTU)** in **Hamirpur** was established by the **Government of Himachal Pradesh** under **Act No. 16 of 2010** (in force 21 August 2010) to advance technical and professional education statewide. After implementing the **Choice Based Credit System (CBCS)** and participating in the World Bank-assisted **TEQIP** initiative, HPTU moved to its permanent campus at **Daruhi village, Hamirpur** in **August 2020**.\n\n- **Undergraduate programmes:** HPTU’s All Academic Program directory lists **B.Tech.** (CSE, CSE AI & ML, CSE AI & DS, Civil, Electrical, Electrical & Electronics, Electronics & Communication, Mechanical, and Textile Engineering), **B.Arch.**, **B.Pharmacy** (including Practice and Ayurveda tracks), **BBA**, **BCA**, **Bachelor of Hotel Management (BHM)**, and **B.Sc. in Hotel Management & Catering Technology**.\n- **Postgraduate & doctoral programmes:** Listed graduate offerings include **M.Tech.** (CSE, Electric Vehicle Technology, Electrical, Mechanical, Electronics & Communication, Civil Construction Engineering & Management, and Water Resources Engineering), **MCA**, **MBA** (including Tourism & Hospitality Management), **M.Pharmacy** (Pharmacognosy, Pharmacology, Pharmaceutics, Pharmaceutical Chemistry, PA&QA, Industrial Pharmacy), **Pharm.D.**, **M.Sc. Physics**, **M.Sc. Environmental Sciences**, and **Ph.D. in Pharmaceutical Sciences**.',
        sourceUrls: [
          'https://himtu.ac.in/en/about-us',
          'https://himtu.ac.in/en/all-academic-program',
        ],
      },
      {
        headingEn: 'University Schools at Hamirpur: CSE, MCA, MBA, and M.Sc. Physics details',
        bodyEn:
          'Beyond affiliating technical colleges across Himachal Pradesh, HPTU runs dedicated **University School of Studies (USS)** programmes on its Hamirpur campus.\n\n- **School of Engineering & Technology:** Delivers a 4-year **B.Tech. in Computer Science & Engineering**, **M.Tech. in CSE**, and a **2-year MCA** (introduced at the Hamirpur main campus in 2018 and updated from 3 years to 2 years in 2020).\n- **School of Commerce & Management:** Offers a **2-year MBA** with **73 seats** and specializations in **Finance**, **Human Resource Management (HR)**, and **Marketing**, framed in alignment with **NEP 2020**.\n- **School of Basic & Applied Sciences:** Offers a **2-year (semester-system) M.Sc. Physics** with **30 seats**, requiring a **B.Sc. with Physics, Chemistry, and Mathematics** and at least **50% aggregate marks** (**45%** for reserved categories) in the three-year degree or Honours in Physics.\n\nThis guide provides general educational guidance — verify active entrance/counselling notifications, fee schedules, and seat matrices directly on himtu.ac.in.',
        sourceUrls: [
          'https://himtu.ac.in/en/uss/school-engineering-and-technology',
          'https://himtu.ac.in/en/uss/school-commerce-and-management',
          'https://himtu.ac.in/en/uss/school-basic-and-applied-sciences',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the intake and eligibility requirements for HPTU’s M.Sc. Physics and MBA programmes?',
        answerEn:
          'HPTU’s School of Basic and Applied Sciences lists 30 seats for the 2-year M.Sc. Physics (requiring B.Sc. PCM with 50% aggregate, or 45% for reserved categories), while the School of Commerce and Management lists 73 seats for its 2-year MBA (Finance, HR, Marketing).',
        sourceUrls: [
          'https://himtu.ac.in/en/uss/school-basic-and-applied-sciences',
          'https://himtu.ac.in/en/uss/school-commerce-and-management',
        ],
      },
      {
        questionEn: 'What is the duration of the MCA programme at HPTU’s Hamirpur campus?',
        answerEn:
          'HPTU’s School of Engineering and Technology states that its MCA programme was introduced at the Hamirpur main campus in 2018 and reduced from 3 years to a 2-year postgraduate duration from 2020.',
        sourceUrls: ['https://himtu.ac.in/en/uss/school-engineering-and-technology'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['himachal-pradesh-technical-university-hamirpur'],
    relatedGuideSlugs: [
      'career-point-university-hamirpur-admission-guide',
      'nit-hamirpur-admission-guide',
    ],
    sources: [
      { label: 'HPTU Hamirpur — About Us (Act No. 16 of 2010 & Daruhi Campus)', url: 'https://himtu.ac.in/en/about-us' },
      { label: 'HPTU Hamirpur — All Academic Programs', url: 'https://himtu.ac.in/en/all-academic-program' },
      { label: 'HPTU Hamirpur — School of Engineering and Technology', url: 'https://himtu.ac.in/en/uss/school-engineering-and-technology' },
      { label: 'HPTU Hamirpur — School of Commerce and Management', url: 'https://himtu.ac.in/en/uss/school-commerce-and-management' },
      { label: 'HPTU Hamirpur — School of Basic and Applied Sciences', url: 'https://himtu.ac.in/en/uss/school-basic-and-applied-sciences' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Himachal Pradesh Technical University HPTU Hamirpur admission', 'HPTU B.Tech MCA MBA M.Sc Physics Hamirpur'],
  },

  // ── 14. Career Point University, Hamirpur — Hamirpur, HP ───────────────────
  {
    slug: 'career-point-university-hamirpur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Career Point University, Hamirpur Admission Guide',
    descriptionEn:
      'Career Point University Hamirpur (CPUH) admissions: HP Act 12 of 2012, UGC 2(f)/22 recognition, five academic schools, and 55+ degree branches.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Establishment & recognition', value: 'Government of Himachal Pradesh Act No. 12 of 2012; UGC Section 2(f) & Section 22 degree authority, NAAC accredited & AIU member' },
      { label: 'Campus & scale', value: 'Hamirpur, Himachal Pradesh (facing the Dhauladhar range); 10 departments, 5 divisions, 55+ branches & 135 faculty/staff' },
      { label: 'Research centres', value: 'DST Govt. of India Technology Enabling Centre (TEC) & HP CM Startup Scheme Pioneer Incubator' },
      { label: 'Entry levels', value: 'After 12th / A-Level (Diploma, UG, Integrated), After Graduation (PG) & After Post-Graduation (Doctoral) across five schools' },
    ],
    sections: [
      {
        headingEn: 'Statutory recognition, 2012 founding, and DST Technology Enabling Centre',
        bodyEn:
          '**Career Point University, Hamirpur (CPUH)** was established in **2012** by the **Government of Himachal Pradesh** under **Act No. 12 of 2012** as an initiative of the Career Point Group. Empowered by the **University Grants Commission (UGC)** to confer degrees under **Section 2(f)** and **Section 22** of the UGC Act, 1956, CPUH is **NAAC-accredited**, a member of the **Association of Indian Universities (AIU)**, and regulated under the **H.P. Private Educational Institutions Regulatory Commission**.\n\n- **Institutional scale:** Situated in Hamirpur facing the Dhauladhar range, CPUH operates **10 departments across 5 divisions** offering courses in **55+ branches** with **135 faculty and staff** and more than **3,000 alumni**.\n- **Innovation infrastructure:** The university hosts a **Technology Enabling Centre (TEC)** established by the **Department of Science & Technology, Government of India**, alongside a **Pioneer Incubator** under the Himachal Pradesh Department of Industries’ **CM Startup Scheme**.',
        sourceUrls: [
          'https://www.cpuh.in/about-cpuh',
          'https://www.cpuh.in/ugc-approval-cpu',
        ],
      },
      {
        headingEn: 'Five academic schools and degree tracks from 10+2 to doctoral level',
        bodyEn:
          'CPUH organizes academic programmes across five dedicated school portals, listing entry tabs for **After 12th Pass / A-Level / Equivalent**, **After Graduation**, and **After Post-Graduation**.\n\n- **School of Engineering & Technology:** Lists **B.Tech. CSE**, **B.Tech. AI & Data Science**, **B.Tech. Civil Engineering** (plus 2nd-year Lateral Entry for CSE and Civil), **BCA**, **B.Sc. (IT)**, **B.Sc. Computer Science**, **DCA**, and **BCA + MCA Integrated**.\n- **School of Basic & Applied Sciences:** Lists **B.Sc.**, **B.Sc. (Honours)**, and **B.Sc. (Honours with Research)** in **Chemistry, Botany, Zoology, Mathematics, and Physics**, alongside **B.Sc. Biochemistry**, **B.Sc. Biotechnology**, and **B.Tech. Bioinformatics**.\n- **School of Management & Liberal Arts:** Lists **BBA / BBA (Honours / Research)**, **BBA Travel & Tourism Management**, **B.Com. (General / Honours / Research)**, **BA (General / Honours / Research)**, **BA/B.Sc. Psychology**, **Fashion Designing**, **BHMCT**, culinary diplomas, and **BBA + MBA Integrated**.\n- **School of Pharmaceutical Sciences & School of Legal Studies:** Pharmaceutical Sciences covers **D.Pharmacy** and **B.Pharmacy** (Allopathy & Ayurveda, including Lateral Entry), **B.Sc. Microbiology**, **AOTT**, **Medical Laboratory Sciences**, **Medical Radiology & Imaging Technology**, **Dialysis Therapy**, and **Optometry**; Legal Studies & Governance covers **BA + LLB Integrated** and **LLB** with moot-court training.\n- **Postgraduate & doctoral pathways:** CPUH’s Postgraduate Programmes portal lists 5 postgraduate school groups — including **M.Tech. CSE**, **M.Tech. Civil Engineering**, **MCA** (incl. AI & Data Science and Lateral Entry), **M.Sc. (IT)**, **MBA**, **M.Com.**, **M.A.** (English, Hindi, History, Geography, Sociology, Political Science), **M.Pharmacy** (Pharmaceutics, Pharmacognosy, Ayurveda), **M.Sc.** (Chemistry, Botany, Zoology, Physics, Mathematics, Maths & Computing, Pharmaceutical Chemistry, Microbiology, Medical Microbiology, Medical Laboratory Sciences), and **LL.M.** — alongside 5 **Doctoral** categories.\n\nThis guide provides general educational guidance — verify active regulatory approvals, eligibility percentages, and current tuition schedules directly on cpuh.in.',
        sourceUrls: [
          'https://www.cpuh.in/schools/engineering-and-technology',
          'https://www.cpuh.in/schools/basic-applied-science',
          'https://www.cpuh.in/schools/school-of-management-liberal-arts',
          'https://www.cpuh.in/schools/school-of-pharmaceutical-sciences',
          'https://www.cpuh.in/schools/legal-studies',
          'https://www.cpuh.in/programmes?type=Post+Graduate',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Under which Act and UGC provisions is Career Point University Hamirpur recognized?',
        answerEn:
          'CPUH was established by the Government of Himachal Pradesh under Act No. 12 of 2012 and is empowered by the UGC to award degrees under Section 2(f) and Section 22 of the UGC Act, 1956, with NAAC accreditation and AIU membership.',
        sourceUrls: ['https://www.cpuh.in/about-cpuh'],
      },
      {
        questionEn: 'Which five academic schools are published on CPUH’s website?',
        answerEn:
          'CPUH publishes five schools: School of Engineering & Technology, School of Basic & Applied Sciences, School of Management & Liberal Arts, School of Pharmaceutical Sciences, and School of Legal Studies & Governance.',
        sourceUrls: [
          'https://www.cpuh.in/schools/engineering-and-technology',
          'https://www.cpuh.in/schools/basic-applied-science',
          'https://www.cpuh.in/schools/school-of-management-liberal-arts',
          'https://www.cpuh.in/schools/school-of-pharmaceutical-sciences',
          'https://www.cpuh.in/schools/legal-studies',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['career-point-university-hamirpur'],
    relatedGuideSlugs: [
      'himachal-pradesh-technical-university-hamirpur-admission-guide',
      'nit-hamirpur-admission-guide',
    ],
    sources: [
      { label: 'CPUH Hamirpur — About CPUH (Act No. 12 of 2012 & UGC Recognition)', url: 'https://www.cpuh.in/about-cpuh' },
      { label: 'CPUH Hamirpur — UGC Approval & Regulatory Disclosures', url: 'https://www.cpuh.in/ugc-approval-cpu' },
      { label: 'CPUH Hamirpur — School of Engineering & Technology', url: 'https://www.cpuh.in/schools/engineering-and-technology' },
      { label: 'CPUH Hamirpur — School of Basic & Applied Sciences', url: 'https://www.cpuh.in/schools/basic-applied-science' },
      { label: 'CPUH Hamirpur — School of Management & Liberal Arts', url: 'https://www.cpuh.in/schools/school-of-management-liberal-arts' },
      { label: 'CPUH Hamirpur — School of Pharmaceutical Sciences', url: 'https://www.cpuh.in/schools/school-of-pharmaceutical-sciences' },
      { label: 'CPUH Hamirpur — School of Legal Studies & Governance', url: 'https://www.cpuh.in/schools/legal-studies' },
      { label: 'CPUH Hamirpur — Postgraduate & Doctoral Programme Categories', url: 'https://www.cpuh.in/programmes?type=Post+Graduate' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Career Point University Hamirpur CPUH admission guide', 'CPUH Himachal Pradesh UGC B.Tech Pharmacy Law'],
  },

  // ── 15. Kurnool Medical College — Kurnool, Andhra Pradesh ──────────────────
  {
    slug: 'kurnool-medical-college-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Kurnool Medical College Admission Guide',
    descriptionEn:
      'Kurnool Medical College Andhra Pradesh admissions: founded 1956, General Hospital clinical training, MBBS/MD/Super Speciality, and drntr.uhsap.in.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & founding', value: 'Kurnool, Andhra Pradesh — started in 1956 with 50 students; 200 annual graduates & 14,000 graduates recorded by 2017 Diamond Jubilee' },
      { label: 'Clinical teaching base', value: 'General Hospital clinical partners serving the Rayalaseema region alongside neighbouring Telangana and Karnataka areas' },
      { label: 'Degree categories', value: 'MBBS, PG Broad Speciality (MD/PG), PG Super Speciality, B.Sc. Paramedical, and Diploma Paramedical' },
      { label: 'Admissions & results portal', value: 'Official admissions & results links published on kurnoolmedicalcollege.ac.in/admissions (drntr.uhsap.in)' },
    ],
    sections: [
      {
        headingEn: '1956 establishment, clinical affiliates, and medical education scope',
        bodyEn:
          '**Kurnool Medical College (KMC)** in **Andhra Pradesh** began in **1956** with an inaugural batch of **50 students** and has expanded to **200 students graduating annually** (with **14,000 graduates** recorded by its Diamond Jubilee milestones — Silver Jubilee 1979, Golden Jubilee 2006, and Diamond Jubilee 2017).\n\n- **Clinical & research mission:** Partnering with its **General Hospital** clinical affiliates, KMC trains physicians, surgeons, public health specialists, and allied healthcare practitioners while delivering primary and specialty clinical care across the **Rayalaseema region** and parts of neighbouring Telangana and Karnataka.\n- **Published academic scope:** Alongside undergraduate medical education, KMC highlights postgraduate medical education leading to **MD / PG degrees**, biomedical and population-based clinical research, and allied paramedical training.',
        sourceUrls: [
          'https://kurnoolmedicalcollege.ac.in/mission-vision',
          'https://kurnoolmedicalcollege.ac.in/diamond-jubliee.php',
        ],
      },
      {
        headingEn: 'Admissions portal links, seat disclosures, and fee verification',
        bodyEn:
          'Kurnool Medical College’s **Admissions & Results** page routes applicants to the external admissions and results portals published directly on its site.\n\n- **Official admissions & results links:** Candidates follow the published Admission Process link (**drntr.uhsap.in/index/Admissions/index.html**) for admission procedures and **drntr.uhsap.in/ntruhsresults/** for official results.\n- **Course categories disclosed:** KMC publishes course-wise seat capacity, recognition status, and fee-structure sections across five streams: **MBBS**, **PG Broad Speciality**, **PG Super Speciality**, **B.Sc. Paramedical**, and **Diploma Paramedical**.\n\nThis guide provides general educational guidance, not medical counselling advice — verify current medical entrance counselling eligibility, annual seat matrix approvals, and tuition notifications directly on drntr.uhsap.in, kurnoolmedicalcollege.ac.in, and official regulatory portals.',
        sourceUrls: ['https://kurnoolmedicalcollege.ac.in/admissions'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which admissions and results links are published on Kurnool Medical College’s website?',
        answerEn:
          'Kurnool Medical College’s Admissions page links directly to drntr.uhsap.in/index/Admissions/index.html for admissions and drntr.uhsap.in/ntruhsresults/ for official results.',
        sourceUrls: ['https://kurnoolmedicalcollege.ac.in/admissions'],
      },
      {
        questionEn: 'Which course categories are listed on Kurnool Medical College’s Admissions page?',
        answerEn:
          'KMC lists five categories: MBBS, PG Broad Speciality, PG Super Speciality, B.Sc. Paramedical, and Diploma Paramedical, along with recognition status and fee structure links.',
        sourceUrls: ['https://kurnoolmedicalcollege.ac.in/admissions'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['kurnool-medical-college'],
    relatedGuideSlugs: [
      'g-pulla-reddy-engineering-college-kurnool-admission-guide',
      'how-to-get-admission-in-iiitdm-kurnool',
    ],
    sources: [
      { label: 'Kurnool Medical College — Mission & Vision', url: 'https://kurnoolmedicalcollege.ac.in/mission-vision' },
      { label: 'Kurnool Medical College — Admissions, drntr.uhsap.in Links & Courses', url: 'https://kurnoolmedicalcollege.ac.in/admissions' },
      { label: 'Kurnool Medical College — 1956 Founding & Jubilee History', url: 'https://kurnoolmedicalcollege.ac.in/diamond-jubliee.php' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Kurnool Medical College Andhra Pradesh admission guide', 'KMC Kurnool 1956 MBBS MD paramedical'],
  },

  // ── 16. G. Pulla Reddy Engineering College (GPREC), Kurnool ────────────────
  {
    slug: 'g-pulla-reddy-engineering-college-kurnool-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'G. Pulla Reddy Engineering College (GPREC), Kurnool Admission Guide',
    descriptionEn:
      'GPREC Kurnool admissions: JNTUA autonomous engineering college (1984), NAAC A & NBA branches, AP EAPCET/ECET/GATE 70% Category-A & 30% Category-B rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Status & accreditation', value: 'Established 1984–85; private autonomous college since 2006, permanently affiliated to JNTUA Anantapuramu; AICTE, NAAC A & NBA (5 UG)' },
      { label: 'Active B.Tech branches', value: 'Civil, EEE, Mechanical, ECE, CSE, Computer Science & Business Systems (CSBS), and CSE (AI & ML)' },
      { label: 'PG & Ph.D. tracks', value: '5 M.Tech specialisations (Structural, CSE, VLSI, Automation & Robotics, Advanced Manufacturing) + Ph.D. (All Branches)' },
      { label: 'Seat split & tests', value: '70% Category-A Convener (AP EAPCET for B.Tech; GATE/PGECET for M.Tech) + 30% APSCHE Category-B; 10% ECET lateral entry' },
    ],
    sections: [
      {
        headingEn: 'Autonomous status, NBA accreditation, and B.Tech, M.Tech & Ph.D. branches',
        bodyEn:
          '**G. Pulla Reddy Engineering College (GPREC), Kurnool** was established in **1984–85** as one of Andhra Pradesh’s earliest private engineering colleges (managed by G. Pulla Reddy Charities Trust, Hyderabad) and has operated as an **autonomous institution since 2006**.\n\n- **Affiliation & accreditation:** GPREC holds **permanent affiliation to JNTUA, Anantapuramu**, **AICTE** approval, **UGC Section 2(f) & 12(B)** recognition, **NAAC Grade A** accreditation, **UGC College with Potential for Excellence (CPE)** status, **JNTUA-recognized Research Centres**, and **NBA accreditation** across five UG branches (**CE, CSE, ECE, EEE, and ME**).\n- **Active programmes:** Active **B.Tech.** branches cover **Civil Engineering**, **Electrical and Electronics Engineering**, **Mechanical Engineering**, **Electronics and Communications Engineering**, **Computer Science & Engineering**, **Computer Science and Business Systems (CSBS)**, and **CSE (Artificial Intelligence and Machine Learning)** (note: CSE Data Science is explicitly marked not offered from the current academic year). **M.Tech.** programmes span **Structural Engineering**, **Computer Science & Engineering**, **VLSI and Embedded Systems**, **Automation and Robotics**, and **Advanced Manufacturing Technology**, alongside **Ph.D. (All Branches)**.',
        sourceUrls: [
          'https://www.gprec.ac.in/about-us/',
          'https://www.gprec.ac.in/about-us/affiliation-accreditation/',
          'https://www.gprec.ac.in/programs-offered/',
        ],
      },
      {
        headingEn: 'Category-A Convener (AP EAPCET / GATE / ECET) vs. Category-B quotas',
        bodyEn:
          'GPREC’s **Admissions** page details exact statutory seat splits governed by **APSCHE** and **JNTUA Anantapur** across undergraduate, lateral-entry, and postgraduate engineering intakes.\n\n- **4-Year B.Tech.:** **70%** of sanctioned intake consists of **Category-A (Convener) seats** allotted via **AP EAPCET** web counselling according to rank and Andhra Pradesh reservation rules. The remaining **30%** are **Category-B (Management Quota) seats** filled by the college following **APSCHE** guidelines.\n- **Diploma Lateral Entry (3-Year B.Tech.):** **10% supernumerary seats** admit Diploma holders directly into II Year B.Tech. exclusively through **ECET** Convener web counselling — **there are no Category-B Management Quota seats** for lateral entry.\n- **M.Tech.:** **70% Category-A Convener seats** are filled via **PGECET** web counselling based on **GATE / PGECET** ranks and JNTUA course-wise eligibility; **30% Category-B seats** are filled by college management under APSCHE rules subject to **APSCHE and JNTUA ratification**.\n\nThis guide provides general educational guidance — verify current AP EAPCET/ECET/PGECET counselling dates, sanctioned seat intakes, and tuition notifications directly on gprec.ac.in and APSCHE portals.',
        sourceUrls: ['https://www.gprec.ac.in/admissions/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How are B.Tech. seats divided between AP EAPCET Convener and Category-B quotas at GPREC?',
        answerEn:
          'For 4-year B.Tech. programmes, 70% of sanctioned intake is filled as Category-A Convener seats via AP EAPCET web counselling and 30% as Category-B Management Quota seats under APSCHE guidelines. For Diploma lateral entry (10% supernumerary seats), 100% are filled via ECET with no Category-B quota.',
        sourceUrls: ['https://www.gprec.ac.in/admissions/'],
      },
      {
        questionEn: 'Which GPREC Kurnool undergraduate engineering branches hold NBA accreditation?',
        answerEn:
          'GPREC’s Affiliation & Accreditation page lists five NBA-accredited undergraduate programmes: Civil Engineering (CE), Computer Science & Engineering (CSE), Electronics & Communications Engineering (ECE), Electrical & Electronics Engineering (EEE), and Mechanical Engineering (ME).',
        sourceUrls: [
          'https://www.gprec.ac.in/about-us/affiliation-accreditation/',
          'https://www.gprec.ac.in/programs-offered/',
        ],
      },
    ],
    relatedExamSlugs: ['ap-eapcet', 'gate'],
    relatedCollegeSlugs: ['g-pulla-reddy-engineering-college-kurnool'],
    relatedGuideSlugs: [
      'kurnool-medical-college-admission-guide',
      'how-to-get-admission-in-iiitdm-kurnool',
    ],
    sources: [
      { label: 'GPREC Kurnool — About Us', url: 'https://www.gprec.ac.in/about-us/' },
      { label: 'GPREC Kurnool — Affiliation & Accreditation (JNTUA, NAAC A & NBA)', url: 'https://www.gprec.ac.in/about-us/affiliation-accreditation/' },
      { label: 'GPREC Kurnool — Programs Offered (B.Tech., M.Tech. & Ph.D.)', url: 'https://www.gprec.ac.in/programs-offered/' },
      { label: 'GPREC Kurnool — Admissions (AP EAPCET, ECET, GATE/PGECET)', url: 'https://www.gprec.ac.in/admissions/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['G Pulla Reddy Engineering College GPREC Kurnool admission', 'GPREC Kurnool AP EAPCET GATE JNTUA autonomous'],
  },
];
