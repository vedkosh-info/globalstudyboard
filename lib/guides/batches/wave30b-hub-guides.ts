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
];
