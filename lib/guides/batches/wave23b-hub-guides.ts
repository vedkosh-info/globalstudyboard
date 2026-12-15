import type { Guide } from '@/lib/guides';

/**
 * Wave 23B — 16 Net-New Dedicated Admission Guides Paired 1:1 with Wave 23B Institutions
 * across 6 Peer Destinations (unlocking 8 brand-new regional city directories:
 * Thunder Bay, Salt Lake City, Raleigh, Basel, Tel Aviv, Nanjing, Gurugram, Gwalior).
 *
 * Every fact, date, fee, campus address, academic division, and admission step was verified
 * verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, exactMatch=true)
 * official institutional subpages on 2026-12-14.
 */
export const WAVE23B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. Canada — NOSM University (Thunder Bay, Ontario) ───────────────────
  {
    slug: 'nosm-university-thunder-bay-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'NOSM University Thunder Bay Admission Guide',
    descriptionEn:
      'NOSM University (Thunder Bay & Sudbury): OMSAS MD deadlines, 95% Ontario resident rule, 3.0 GPA minimum, 92 seats, and distributed clinical curriculum.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Main campuses',
        value: 'Hosted at Lakehead University (Thunder Bay) and Laurentian University (Greater Sudbury), plus nearly 100 Northern Ontario clinical sites',
      },
      {
        label: 'MD application route',
        value: 'OMSAS only (opens mid-July; closes first week of October for following September entry); all courses taught in English',
      },
      {
        label: 'Eligibility & residency',
        value: 'Canadian citizen or permanent resident; 4-year university degree in any discipline; 3.0 minimum OMSAS GPA; 95% Ontario-resident seat rule (effective July 1, 2025)',
      },
      {
        label: 'Cohort & curriculum',
        value: '92 MD seats across Thunder Bay and Sudbury (expanding toward 108); 4-year, 3-phase distributed curriculum with Year 3 eight-month community clerkship',
      },
    ],
    sections: [
      {
        headingEn: 'Independent medical university status, Thunder Bay campus, and 4-year MD phases',
        bodyEn:
          'Created in **2002** as the Northern Ontario School of Medicine, **NOSM University** became Canada’s first independent medical university on **April 1, 2022**. Its two main campus sites are hosted at **Lakehead University in Thunder Bay** (on the shores of Lake Superior) and **Laurentian University in Greater Sudbury**, linked with more than **500 partner organizations**, over **90 communities**, and **1,800+ faculty** across Clinical Sciences, Human Sciences, and Medical Sciences. All NOSM University courses and programs are taught in **English**.\n\n- **Degrees & training scope:** Alongside its CACMS-accredited four-year **MD (UME) program**, NOSM University offers postgraduate residency programs accredited by the Royal College of Physicians and Surgeons of Canada and the College of Family Physicians of Canada, a **Master of Medical Studies**, a **Dietetic Practicum Program**, a **Medical Physics Residency Education Program**, and a **Physician Assistant** pathway.\n- **Three-phase distributed MD curriculum:** **Phase 1 (Years 1–2)** centres on the assigned Thunder Bay or Sudbury campus across eleven case-based modules plus a mandatory four-week Year 1 Indigenous community placement and a two-week Year 2 rural or remote Northern Ontario placement. **Phase 2 (Year 3)** consists of an eight-month longitudinal **Comprehensive Community Clerkship (CCC)** in nearly twenty Northern Ontario community hospital contexts, and **Phase 3 (Year 4)** completes specialty clerkships (Emergency Medicine, Internal Medicine, Obstetrics and Gynecology, Pediatrics, Psychiatry, and Surgery) in Thunder Bay or Sudbury academic health science centres.',
        sourceUrls: [
          'https://www.nosm.ca/about/',
          'https://www.nosm.ca/our-community/campuses/',
          'https://www.nosm.ca/education/md-program/',
        ],
      },
      {
        headingEn: 'OMSAS timelines, minimum GPA, Ontario residency rule, and admission streams',
        bodyEn:
          'All applications to NOSM University’s **92-seat** Undergraduate Medical Education (MD) program (with planned expansion toward **108 seats**) are submitted exclusively through the **Ontario Medical School Application Service (OMSAS)**. Applications open in **mid-July** and close in the **first week of October** for September entry; supplemental materials mailed directly to NOSM University are not accepted and applications do not carry over across cycles.\n\n- **Citizenship & Ontario residency rule:** Applicants must be **Canadian citizens or permanent residents** before the application deadline. Effective **July 1, 2025**, Ontario regulations require publicly assisted Ontario universities to reserve at least **95%** of publicly funded medical seats for applicants who are **ordinarily resident in Ontario** (defined by 12 consecutive months of residence after age 14 meeting statutory criteria, self-assessed inside OMSAS).\n- **Degree, GPA & transfer rules:** The minimum academic requirement is a **4-year undergraduate university degree** (or Quebec DEC plus 3-year bachelor’s degree) in any discipline—with proof of degree completion due by **June 30** of the enrolment year—and a minimum **3.0 overall GPA** on the OMSAS 4.0 conversion scale across all converted undergraduate grades (graduate course grades are excluded from the GPA calculation). NOSM University does not accept transfer students into advanced standing.\n- **Admission streams & fee waiver:** Applicants enter the **General Admission Stream** unless also applying through the **Indigenous**, **Francophone**, or **Black** admission streams (the Military Medical Training Program stream is currently paused). Eligible Ontario applicants may apply to the **Ontario Medical School Application Fee Waiver Pilot Program** (late June to late August) to save approximately **CAD 610** across up to three Ontario medical schools.\n\nThis guide provides general educational information, not legal or immigration advice — verify active OMSAS deadlines, residency rules, and document tracking directly on nosm.ca (admissions@nosm.ca) and ouac.on.ca.',
        sourceUrls: [
          'https://www.nosm.ca/education/md-program/',
          'https://www.nosm.ca/nosm-university-admissions-learner-recruitment/ume-program-md-degree-admissions/',
          'https://www.nosm.ca/nosm-university-admissions-learner-recruitment/ume-program-md-degree-admissions/application-information-requirements/',
          'https://www.nosm.ca/nosm-university-admissions-learner-recruitment/ume-program-md-degree-admissions/application-information-requirements/minimum-requirements/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students on a study permit apply to the NOSM University MD program?',
        answerEn:
          'No. NOSM University’s minimum requirements state that applicants to the Undergraduate Medical Education (MD) program must be Canadian citizens or permanent residents (landed immigrants) of Canada before the OMSAS application deadline.',
        sourceUrls: [
          'https://www.nosm.ca/nosm-university-admissions-learner-recruitment/ume-program-md-degree-admissions/application-information-requirements/minimum-requirements/',
        ],
      },
      {
        questionEn: 'When does the NOSM University OMSAS medical application open and close?',
        answerEn:
          'OMSAS applications for NOSM University open in mid-July and close in the first week of October for admission the following September, with all supporting materials submitted strictly through OMSAS by the published deadlines.',
        sourceUrls: [
          'https://www.nosm.ca/nosm-university-admissions-learner-recruitment/ume-program-md-degree-admissions/application-information-requirements/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['nosm-university', 'lakehead-university', 'oshki-pimache-o-win'],
    relatedGuideSlugs: [
      'lakehead-university-admission-guide',
      'oshki-pimache-o-win-thunder-bay-admission-guide',
      'omsas-ontario-medical-school-application-explained',
    ],
    sources: [
      { label: 'NOSM University — About NOSM University', url: 'https://www.nosm.ca/about/' },
      { label: 'NOSM University — Thunder Bay and Sudbury Campuses', url: 'https://www.nosm.ca/our-community/campuses/' },
      { label: 'NOSM University — MD Program Curriculum', url: 'https://www.nosm.ca/education/md-program/' },
      {
        label: 'NOSM University — UME Program Admissions (MD Program)',
        url: 'https://www.nosm.ca/nosm-university-admissions-learner-recruitment/ume-program-md-degree-admissions/',
      },
      {
        label: 'NOSM University — Application Information & Admission Requirements',
        url: 'https://www.nosm.ca/nosm-university-admissions-learner-recruitment/ume-program-md-degree-admissions/application-information-requirements/',
      },
      {
        label: 'NOSM University — MD Program Minimum Requirements',
        url: 'https://www.nosm.ca/nosm-university-admissions-learner-recruitment/ume-program-md-degree-admissions/application-information-requirements/minimum-requirements/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'NOSM University Thunder Bay admission',
      'NOSM MD OMSAS deadline October',
      'NOSM University 95% Ontario resident medical rule',
    ],
  },

  // ── 2. Canada — Oshki-Pimache-O-Win: The Wenjack Education Institute ─────
  {
    slug: 'oshki-pimache-o-win-thunder-bay-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'Oshki-Wenjack Thunder Bay Admission Guide',
    descriptionEn:
      'Oshki-Pimache-O-Win: The Wenjack Education Institute (Thunder Bay): IIC accreditation partners, degree/diploma intakes, and ontariocolleges.ca dates.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Institute & campus',
        value: '106 Centennial Square, downtown south core, Thunder Bay, Ontario (mandated by Nishnawbe Aski Nation Chiefs in 1996; member of Ontario’s IIC)',
      },
      {
        label: 'Accredited pathways',
        value: 'Honours Bachelor of Social Work (7 semesters), Practical Nursing, Business, Early Childhood Education, Social Service Worker, PSW, Pre-Health, trades, and micro-credentials',
      },
      {
        label: 'Ontario Colleges cycle',
        value: 'Opens October; offers begin Nov 1; Equal Consideration Date Feb 1; offer confirmation May 1; tuition deposit mid-June (up to 5 choices)',
      },
      {
        label: 'Admissions contact',
        value: 'admissions@oshki.ca · (807) 626-1880 · toll-free 1-866-63-OSHKI (67454)',
      },
    ],
    sections: [
      {
        headingEn: 'Mandate, Thunder Bay campus, and accredited degree, diploma, and certificate catalogue',
        bodyEn:
          'Mandated in **1996** by the Chiefs of the **Nishnawbe Aski Nation (NAN)** territory—representing 49 First Nations across James Bay Treaty 9 and Ontario’s portion of Treaty 5—**Oshki-Pimache-O-Win: The Wenjack Education Institute (Oshki-Wenjack)** is one of the seven Indigenous post-secondary institutes in Ontario represented by the **Indigenous Institutes’ Consortium (IIC)**. Its accessible downtown south-core campus at **106 Centennial Square, Thunder Bay** houses classrooms, a computer lab, kitchen amenities, and a student lounge, alongside remote delivery for learners across NAN communities and Ontario.\n\n- **Partner-accredited credentials:** Oshki-Wenjack collaborates with accredited regional colleges and universities to deliver degrees, diplomas, certificates, in-community 12-week trades preparation, and short micro-credentials.\n- **Active core programmes:** Published intakes include the **Honours Bachelor of Social Work** (7 semesters, Fall intake), **Practical Nursing** diploma (5 semesters), **Business** diploma (2 years / 5 semesters), **Early Childhood Education** diploma (2 years / 5 semesters), **Social Service Worker – Indigenous Specialization** diploma (2 years / 5 semesters), **Personal Support Worker** Ontario College Certificate (1 year / 2 semesters, online), and **Pre-Health Sciences – Pathway to Certificates and Diplomas** (1 year / 2 semesters), plus self-paced micro-credentials in Indigenous Birthworker modules and Security Guard Training.',
        sourceUrls: [
          'https://www.oshki.ca/about/about',
          'https://www.oshki.ca/about/partners',
          'https://www.oshki.ca/study/dcd',
        ],
      },
      {
        headingEn: 'Applying via ontariocolleges.ca vs direct Oshki-Wenjack forms and key dates',
        bodyEn:
          'Application procedures vary by credential and accrediting partner. Applicants targeting accredited Ontario college diploma and certificate programmes apply online through **ontariocolleges.ca** by searching for the Oshki-Wenjack course code, while degree, skilled-trades, and micro-credential applicants follow the dedicated Oshki-Wenjack application links on oshki.ca.\n\n- **ontariocolleges.ca rules:** One application processing fee covers up to **5 program choices** (with no more than **3 choices at the same college**) starting within the same August–July academic year. Applicants request transcripts (automatically transmitted for most current Ontario high school students) and must pay the application fee before an offer of admission can be issued. Because a formal acceptance letter is required for funding applications, Oshki-Wenjack advises submitting early.\n- **Key Ontario Colleges dates:** Applications open in **October** for the following fall; colleges may begin issuing offers on **November 1**; **February 1** is the **Equal Consideration Date** for competitive programmes (program changes after February 1 are assessed first-come, first-served); **May 1** is the deadline to confirm offers; and tuition deposits are typically due in **mid-June**.\n\nThis guide provides general educational information — verify active intake status, accrediting-institution prerequisites, and current fees directly with Oshki-Wenjack Admissions (admissions@oshki.ca) and ontariocolleges.ca.',
        sourceUrls: [
          'https://www.oshki.ca/apply',
          'https://www.oshki.ca/apply/apply-at-ontario-colleges',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many program choices are included in an ontariocolleges.ca application for Oshki-Wenjack?',
        answerEn:
          'The ontariocolleges.ca processing fee covers up to 5 program choices starting in the same August–July academic year, with a maximum of 3 choices at any single college.',
        sourceUrls: ['https://www.oshki.ca/apply/apply-at-ontario-colleges'],
      },
      {
        questionEn: 'What is the Equal Consideration Date for Oshki-Wenjack college programs via ontariocolleges.ca?',
        answerEn:
          'February 1 is the Equal Consideration Date for competitive Ontario college programs, with applications opening in October, offers starting November 1, and offer confirmations due May 1.',
        sourceUrls: ['https://www.oshki.ca/apply/apply-at-ontario-colleges'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['oshki-pimache-o-win', 'lakehead-university', 'nosm-university'],
    relatedGuideSlugs: [
      'lakehead-university-admission-guide',
      'nosm-university-thunder-bay-admission-guide',
      'applying-to-canadian-universities-as-a-domestic-student',
    ],
    sources: [
      { label: 'Oshki-Wenjack — About Us & IIC Affiliation', url: 'https://www.oshki.ca/about/about' },
      { label: 'Oshki-Wenjack — Post-Secondary Accreditation Partners', url: 'https://www.oshki.ca/about/partners' },
      { label: 'Oshki-Wenjack — Diplomas, Certificates and Degrees', url: 'https://www.oshki.ca/study/dcd' },
      { label: 'Oshki-Wenjack — Apply', url: 'https://www.oshki.ca/apply' },
      { label: 'Oshki-Wenjack — How to Apply at Ontario Colleges', url: 'https://www.oshki.ca/apply/apply-at-ontario-colleges' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Oshki-Wenjack Thunder Bay admission',
      'Oshki-Pimache-O-Win ontariocolleges.ca',
      'Indigenous post-secondary institute Thunder Bay Ontario',
    ],
  },

  // ── 3. USA — Salt Lake Community College (Salt Lake City, Utah) ──────────
  {
    slug: 'salt-lake-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Salt Lake Community College Admission Guide',
    descriptionEn:
      'Salt Lake Community College (SLCC): 173 associate & certificate programs, MySLCC steps, placement/ACT/SAT options, and 2026–27 Utah/non-resident fees.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Scale & accreditation',
        value: 'Nearly 50,000 students across 8 Salt Lake Valley campuses and SLCC Online (1:19 faculty-to-student ratio); accredited by NWCCU',
      },
      {
        label: 'Academic catalogue',
        value: '173 programs: 78 associate degrees (AS, AA, APE, AAS), 55 certificates, and 40 Salt Lake Technical College (SLTC) workforce microcredentials',
      },
      {
        label: 'Application & fees',
        value: 'Online at slcc.edu/apply; USD 20 out-of-state application fee; USD 75 international application fee; placement free on first attempt (or ACT/SAT)',
      },
      {
        label: '2026–27 full-time tuition',
        value: 'Resident USD 2,323.75/semester (USD 4,647.50/year for 12–18 credits); Non-resident USD 7,614.50/semester (+ USD 125 international fee/semester); WICHE WUE eligible',
      },
    ],
    sections: [
      {
        headingEn: 'Open-access transfer degrees, Salt Lake Technical College, and eight areas of study',
        bodyEn:
          '**Salt Lake Community College (SLCC)** is an open-access public college accredited by the **Northwest Commission on Colleges and Universities (NWCCU)** serving nearly **50,000 students** across **8 campuses** in the Salt Lake Valley (including Taylorsville Redwood at **4600 South Redwood Road, Salt Lake City, UT 84123**, South City, Jordan, Miller, Westpointe, Herriman, and West Valley Center) plus **SLCC Online**, with a **1:19 faculty-to-student ratio**.\n\n- **173 credentials across 8 areas of study:** SLCC lists **78 associate degrees** (34 Associate of Science, 6 Associate of Arts, 1 Associate of Pre-Engineering, and 37 Associate of Applied Science), **55 certificates** (25 Academic Certificates and 30 Technical Certificates), ESL courses, and **40 workforce microcredentials** under **Salt Lake Technical College (SLTC)**.\n- **Eight areas of study:** Business; Computer Science and Information Technologies; Science, Engineering, and Mathematics; Health Sciences; Humanities; Arts, Communication, and Digital Media; Social & Behavioral Sciences, Education, and Human Services; and Construction, Manufacturing, and Applied Technologies (SLTC). Credits earned in transfer-track associate degrees transfer to four-year universities.',
        sourceUrls: [
          'https://www.slcc.edu/about/index.aspx',
          'https://www.slcc.edu/academics/index.aspx',
          'https://www.slcc.edu/admissions/application-steps.aspx',
        ],
      },
      {
        headingEn: 'MySLCC application steps, English/Math placement, and Summer 2026–Spring 2027 tuition',
        bodyEn:
          'Applications are completed entirely online at **slcc.edu/apply**, where applicants select **Traditional/General**, **SLTC**, or **ESL** status and choose their area and program of study.\n\n- **Fees & post-application steps:** Out-of-state applicants pay a **USD 20** application fee and international applicants pay **USD 75**. After applying, students activate their **MySLCC** account, follow the **Semester Checklist**, complete SLCC’s English and Math placement process (offered daily and **free on the first attempt**, or satisfied with **ACT/SAT** scores), finish **New Student Orientation**, and register through Banner or College Scheduler. Students who sit out three or more consecutive semesters submit a free **Admissions Application Update**.\n- **Summer 2026–Spring 2027 tuition rates:** Full-time (12–18 credits) **Utah resident** tuition and student fees are **USD 2,323.75 per semester** (**USD 4,647.50** for fall and spring combined), while **non-resident** full-time tuition and fees are **USD 7,614.50 per semester** (non-residents pay the resident rate during summer semester, and residents of 15 western states may qualify for reduced **WICHE WUE** rates). International students are also assessed an additional **USD 125 per-semester administrative fee** and applicable health insurance charges.\n\nThis guide provides general educational information, not U.S. immigration or financial advice — verify current semester deadlines, residency rules, and F-1 international requirements directly on slcc.edu (801-957-4073).',
        sourceUrls: [
          'https://www.slcc.edu/admissions/index.aspx',
          'https://www.slcc.edu/admissions/application-steps.aspx',
          'https://www.slcc.edu/student/financial/tuition-fees.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Salt Lake Community College require SAT or ACT scores for admission?',
        answerEn:
          'No. SLCC is an open-access institution; English and Math course placement uses the SLCC placement process (available daily and free the first time), though ACT or SAT scores may be submitted instead.',
        sourceUrls: [
          'https://www.slcc.edu/about/index.aspx',
          'https://www.slcc.edu/admissions/index.aspx',
        ],
      },
      {
        questionEn: 'What are SLCC’s full-time resident and non-resident tuition rates for 2026–2027?',
        answerEn:
          'Under the Summer 2026–Spring 2027 schedule, full-time (12–18 credit hours) tuition and student fees are USD 2,323.75 per semester (USD 4,647.50 for fall and spring) for Utah residents and USD 7,614.50 per semester for non-residents, plus USD 125 per semester for international students.',
        sourceUrls: ['https://www.slcc.edu/student/financial/tuition-fees.aspx'],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: [
      'salt-lake-community-college',
      'university-of-utah',
      'westminster-university-utah',
    ],
    relatedGuideSlugs: [
      'university-of-utah-admission-guide',
      'westminster-university-salt-lake-city-admission-guide',
      'fafsa-explained-how-to-apply',
    ],
    sources: [
      { label: 'Salt Lake Community College — About SLCC', url: 'https://www.slcc.edu/about/index.aspx' },
      { label: 'Salt Lake Community College — Office of Admissions', url: 'https://www.slcc.edu/admissions/index.aspx' },
      { label: 'Salt Lake Community College — Application Steps', url: 'https://www.slcc.edu/admissions/application-steps.aspx' },
      { label: 'Salt Lake Community College — Programs and Areas of Study', url: 'https://www.slcc.edu/academics/index.aspx' },
      { label: 'Salt Lake Community College — Tuition and Fees', url: 'https://www.slcc.edu/student/financial/tuition-fees.aspx' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Salt Lake Community College admission guide',
      'SLCC 2026-2027 tuition fees Utah',
      'SLCC MySLCC placement ACT SAT',
    ],
  },

  // ── 4. USA — Westminster University (Salt Lake City, Utah) ───────────────
  {
    slug: 'westminster-university-salt-lake-city-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Westminster University Utah Admission Guide',
    descriptionEn:
      'Westminster University (Salt Lake City): fee-free Common App/direct entry, Dec 1 EA / Feb 1 RD dates, test-optional essay, English cutoffs, and graduate deadlines.',
    readMinutes: 6,
    keyFacts: [
      {
        label: 'Campus & scale',
        value: 'Private, independent university founded 1875 on a 27-acre Sugar House campus (1840 South 1300 East, Salt Lake City, UT 84105); 1,152 students; 8:1 ratio',
      },
      {
        label: 'Undergraduate deadlines',
        value: 'Fee-free Common App or Westminster App (opens Aug 1); Early Action Dec 1 (notified early Jan); Regular Decision Feb 1 (mid-March); deposit May 1',
      },
      {
        label: 'English proficiency',
        value: 'UG: TOEFL iBT 79 (R/W 20), PTE 53, IELTS 6.5, Duolingo 110, CEFR B2, SAT-EBRW 560, ACT 22; Graduate: TOEFL iBT 80 (R/W 20), PTE 60, IELTS 6.5, Duolingo 110, CEFR B2',
      },
      {
        label: 'Published 2026–27 charges',
        value: 'Undergraduate tuition & fees USD 47,126 + room & board USD 15,408 (before financial aid); USD 0 application fee (except USD 50 for DNP-NA)',
      },
    ],
    sections: [
      {
        headingEn: 'Four academic schools, Sugar House campus profile, and undergraduate test-optional entry',
        bodyEn:
          'Founded in **1875** in the Sugar House neighbourhood of **Salt Lake City, Utah**, **Westminster University** is a private, independent, comprehensive university enrolling **1,152 students** with an **8:1 student-to-faculty ratio** (average class sizes of 12 undergraduate and 9 graduate students). Academic programmes operate across four schools: the **Westminster College of Arts and Sciences**, the **Bill and Vieve Gore School of Business**, the **School of Education**, and the **School of Nursing and Health Sciences**.\n\n- **Fee-free undergraduate application & deadlines:** Both the **Common Application** and the **Westminster Application** carry **no application fee**. Fall applications open **August 1**, with **Early Action on December 1** (decisions by the first week of January), **Regular Decision on February 1** (decisions by mid-March), and the enrollment deposit due **May 1** (Spring applicants submit all materials by **December 1**; international Spring priority is **November 1**).\n- **Test-optional rule & supplemental pathways:** Westminster does not require **SAT (Code 4948)** or **ACT (Code 4284)** scores for admission, merit aid, Nursing, or Honors College; applicants opting out of test scores submit an essay instead. Additional applications or auditions apply for the **Honors College**, competitive **Nursing** pathways (direct-entry, transfer, and lateral entry), and **Performing Arts** music majors/scholarships.\n- **2026–27 published sticker prices:** Before grants and scholarships, Westminster publishes **2026–27** undergraduate tuition and fees of **USD 47,126** plus room and board of **USD 15,408** (eligible Utah residents may also review the Westminster Commitment tuition-coverage programme).',
        sourceUrls: [
          'https://westminsteru.edu/about/index.html',
          'https://westminsteru.edu/admissions/undergraduate-admissions/index.html',
          'https://westminsteru.edu/admissions/international-admissions/index.html',
        ],
      },
      {
        headingEn: 'Graduate admissions calendar, DNP-NA requirements, and international credentials',
        bodyEn:
          'Graduate admission at Westminster University requires a bachelor’s degree from a regionally accredited institution, official transcripts from all post-secondary schools attended, and programme-specific materials—with **no standardized test score required** across graduate programmes and **no application fee** except for the **USD 50** DNP-NA fee.\n\n- **Rolling vs fixed graduate deadlines:** Rolling admission applies to **DNP** (August 1 priority), **MAcc**, **MACOL**, **MAT**, **MBA**, **MBATC**, **MEd**, and **MPH**. Fixed final deadlines apply to **Doctor of Nursing Practice–Nurse Anesthesia (DNP-NA)** (**September 15**, with optional **GRE** 300+ considered, 3.0 cumulative and core-science GPA, active RN license, CCRN certification, and 1 year full-time ICU experience) and **MS in Clinical Mental Health Counseling (MSCMHC)** (**November 1**). **MSN–Family Nurse Practitioner (MSN-FNP)** uses a **January 15** priority deadline.\n- **International transcripts & English proof:** Both international undergraduate transfer applicants and international graduate applicants from institutions outside the United States (except English-speaking colleges and universities in Canada) must submit a course-by-course **NACES** transcript evaluation. Unless exempt—for undergraduates, three years at a U.S.-accredited, American International, Cambridge, or IB school or 15 transferable U.S. college credits at C- or above; for graduate applicants, an accredited U.S. high school diploma/degree or U.S. bachelor’s equivalent in an approved country (with Level 8 University of Utah ELI B+ also accepted for MAT, MACOL, MEd, and MPH)—applicants must meet **TOEFL iBT 79** (undergraduate) or **TOEFL iBT 80** (graduate), each with reading and writing **20** (superscores and Home Edition accepted); **PTE 53** (undergraduate) or **PTE 60** (graduate); **IELTS 6.5** (IELTS Indicator considered); **Duolingo 110**; or **CEFR B2** (undergraduates may also qualify with **SAT-EBRW 560** or **ACT English & Reading 22**).\n\nThis guide provides general educational information, not U.S. immigration or financial advice — verify current programme prerequisites, tuition, and F-1 I-20 timelines directly on westminsteru.edu (admission@westminsteru.edu, 801-832-2200).',
        sourceUrls: [
          'https://westminsteru.edu/admissions/graduate-admissions/index.html',
          'https://westminsteru.edu/admissions/international-admissions/index.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Westminster University in Salt Lake City charge an application fee?',
        answerEn:
          'Undergraduate admission (via Common App or Westminster Application) and most graduate applications have no application fee; only the Doctor of Nursing Practice–Nurse Anesthesia (DNP-NA) program charges a USD 50 application fee.',
        sourceUrls: [
          'https://westminsteru.edu/admissions/undergraduate-admissions/index.html',
          'https://westminsteru.edu/admissions/graduate-admissions/index.html',
        ],
      },
      {
        questionEn: 'What English test scores does Westminster University require for international applicants?',
        answerEn:
          'For undergraduate admission, minimums are TOEFL iBT 79 (reading and writing 20), PTE 53, IELTS 6.5, Duolingo 110, CEFR B2, SAT-EBRW 560, or ACT English & Reading 22. For graduate admission, minimums are TOEFL iBT 80 (reading and writing 20), PTE 60, IELTS 6.5, Duolingo 110, or CEFR B2, unless an applicant meets a published U.S. or approved-country exemption.',
        sourceUrls: ['https://westminsteru.edu/admissions/international-admissions/index.html'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'pte-academic', 'duolingo-english-test', 'gre'],
    relatedCollegeSlugs: [
      'westminster-university-utah',
      'university-of-utah',
      'salt-lake-community-college',
    ],
    relatedGuideSlugs: [
      'university-of-utah-admission-guide',
      'salt-lake-community-college-admission-guide',
      'fafsa-explained-how-to-apply',
    ],
    sources: [
      { label: 'Westminster University — About Westminster University', url: 'https://westminsteru.edu/about/index.html' },
      { label: 'Westminster University — Undergraduate Admissions', url: 'https://westminsteru.edu/admissions/undergraduate-admissions/index.html' },
      { label: 'Westminster University — Graduate Admissions', url: 'https://westminsteru.edu/admissions/graduate-admissions/index.html' },
      { label: 'Westminster University — International Admissions', url: 'https://westminsteru.edu/admissions/international-admissions/index.html' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Westminster University Salt Lake City admission',
      'Westminster University Utah deadlines December 1',
      'Westminster University TOEFL IELTS DNP-NA requirements',
    ],
  },

  // ── 5. USA — Wake Technical Community College (Raleigh, North Carolina) ──
  {
    slug: 'wake-technical-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Wake Tech Raleigh Admission Guide',
    descriptionEn:
      'Wake Technical Community College (Raleigh, NC): 250+ associate, diploma & certificate programs across 13 career fields, transcript rules, and 7 campuses.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'System & accreditation',
        value: 'North Carolina’s largest community college (76,000+ adults served annually) in the NC Community College System; accredited by SACSCOC',
      },
      {
        label: 'Campuses & online scale',
        value: 'Seven campuses (incl. Southern Wake at 9101 Fayetteville Rd, Raleigh, Scott Northern Wake, Perry Health Sciences, RTP, Eastern Wake) + nearly 100 online programs',
      },
      {
        label: 'Credentials & pathways',
        value: '250+ associate degree, diploma, and certificate programs organized across 13 career fields, plus non-degree workforce training and ESL',
      },
      {
        label: 'Admissions contact',
        value: 'Wake Tech Admissions, 9101 Fayetteville Road, Raleigh, NC 27603-5696 · 919-866-5420 (in-person offices weekdays 8 a.m.–5 p.m.)',
      },
    ],
    sections: [
      {
        headingEn: 'Seven Raleigh-area campuses, SACSCOC accreditation, and 13 career fields',
        bodyEn:
          '**Wake Technical Community College (Wake Tech)** is a member of the **North Carolina Community College System** and North Carolina’s largest community college, serving more than **76,000 adults annually** across **seven campuses**, a training center, and **nearly 100 fully online programs**. Wake Tech is accredited by the **Southern Association of Colleges and Schools Commission on Colleges (SACSCOC)** to award associate degrees alongside approved diplomas and certificates.\n\n- **250+ programmes in 13 career fields:** Students can ladder from short-term workforce training into certificates, diplomas, associate degrees, and four-year university transfer across **13 career fields**: Advanced Manufacturing; Biotechnology; Business; Communication, Social Sciences, Art & Humanities; Construction & Maintenance; Education; Engineering; Healthcare & Wellness; Hospitality & Personal Services; Information & Digital Technology; Public Safety; Science & Math; and Transportation.\n- **High school & continuing options:** Wake Tech also partners with the Wake County Public School System on four early-college and career academies, and offers non-degree workforce courses, English as a Second Language (ESL), and high school equivalency preparation.',
        sourceUrls: [
          'https://www.waketech.edu/about-wake-tech',
          'https://www.waketech.edu/admissions',
          'https://www.waketech.edu/programs-courses/fields',
        ],
      },
      {
        headingEn: 'Application workflow, domestic vs foreign transcripts, and five in-person offices',
        bodyEn:
          'Degree-, diploma-, and certificate-seeking students begin by submitting the online **Wake Tech** application and requesting official academic records.\n\n- **Transcript submission:** Official transcripts from high school, high school equivalency programmes, and all prior colleges are sent electronically through secure transcript providers or mailed to **Wake Tech Admissions, 9101 Fayetteville Road, Raleigh, NC 27603-5696**. Unofficial student copies may be uploaded to expedite initial review.\n- **Foreign secondary credentials:** Applicants who completed secondary schooling outside the United States must submit all secondary transcripts and completion certificates accompanied by **certified English translations** (when not issued in English), plus official **Examination Council certificates** whenever a post-secondary examination was required to complete secondary schooling.\n- **Applicant portal & advising:** After applying, Admissions sends access instructions for the **applicant portal** to track requirements, documents, financial aid (or veterans’ benefits), and admission decisions. Counselors are available weekdays **8 a.m.–5 p.m.** at five campus offices (**Southern Wake**, **Scott Northern Wake**, **Perry Health Sciences**, **RTP**, and **Eastern Wake**) or by phone at **919-866-5420**.\n\nThis guide provides general educational information — verify active curriculum deadlines, selective health-science prerequisites, and international visa eligibility directly on waketech.edu.',
        sourceUrls: [
          'https://www.waketech.edu/admissions',
          'https://www.waketech.edu/admissions/contact',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What documents must students educated outside the U.S. submit to Wake Tech Admissions?',
        answerEn:
          'Applicants who completed secondary education outside the United States must submit all secondary transcripts and completion certificates with certified English translations (if not in English), along with official Examination Council certificates if an external examination was required for completion.',
        sourceUrls: ['https://www.waketech.edu/admissions'],
      },
      {
        questionEn: 'Where can applicants meet Wake Tech Admissions counselors in person?',
        answerEn:
          'In-person Admissions offices operate weekdays from 8 a.m. to 5 p.m. at five campuses: Southern Wake (Bldg L, Ste 121), Scott Northern Wake (Bldg B, Ste 225), Perry Health Sciences (Bldg A, Ste 102), RTP (Bldg 1, Ste 105), and Eastern Wake (Bldg C, Ste 136), or via 919-866-5420.',
        sourceUrls: ['https://www.waketech.edu/admissions/contact'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'wake-technical-community-college',
      'north-carolina-state-university',
      'meredith-college',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-nc-state',
      'meredith-college-raleigh-admission-guide',
      'fafsa-explained-how-to-apply',
    ],
    sources: [
      { label: 'Wake Technical Community College — About Wake Tech', url: 'https://www.waketech.edu/about-wake-tech' },
      { label: 'Wake Technical Community College — Admissions', url: 'https://www.waketech.edu/admissions' },
      { label: 'Wake Technical Community College — Contact Admissions', url: 'https://www.waketech.edu/admissions/contact' },
      { label: 'Wake Technical Community College — 13 Career Fields', url: 'https://www.waketech.edu/programs-courses/fields' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Wake Technical Community College Raleigh admission',
      'Wake Tech 13 career fields associate degrees',
      'Wake Tech foreign transcript certified translation',
    ],
  },

  // ── 6. USA — Meredith College (Raleigh, North Carolina) ──────────────────
  {
    slug: 'meredith-college-raleigh-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Meredith College Raleigh Admission Guide',
    descriptionEn:
      'Meredith College (Raleigh, NC): Common App, Meredith App & CFNC Direct Admissions, test-optional holistic review, decision release dates, and NC State dual engineering.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Campus & profile',
        value: 'Private liberal arts college at 3800 Hillsborough Street, west Raleigh, NC 27607 (~1,400 students; women’s undergraduate college + co-educational graduate degrees)',
      },
      {
        label: 'Application platforms',
        value: 'Common Application, Meredith College Application, or CFNC Direct Admissions (NC public high school students with 2.8+ weighted GPA meeting NC College Connect rules)',
      },
      {
        label: 'Testing & decision dates',
        value: 'Test-optional (SAT/ACT optional); Early Action released by Nov 13; Priority 1 RD by Dec 15; Priority 2 RD by Feb 15',
      },
      {
        label: 'Raleigh academic links',
        value: 'Dual-degree Engineering partnership with NC State University + Cooperating Raleigh Colleges consortium + 7 master’s degrees',
      },
    ],
    sections: [
      {
        headingEn: 'West Raleigh liberal arts campus, academic divisions, and NC State dual-degree engineering',
        bodyEn:
          'Located at **3800 Hillsborough Street in west Raleigh, North Carolina** (eight miles from Raleigh-Durham International Airport), **Meredith College** enrolls approximately **1,400 students** across a women’s undergraduate liberal arts college and co-educational graduate degree and certificate programmes. According to Meredith Academics, **92%** of students complete an applied learning experience such as internships, undergraduate research, study abroad, or community-based learning.\n\n- **Four academic areas & departments:** Undergraduate majors and minors span **Arts & Humanities** (Art & Design, Communication, Dance & Theatre, English, World Languages and Cultures, Music, Sociology & Criminology), **Business** (Business & Economics), **Education, Health & Human Sciences** (Education & Human Environmental Sciences, Nutrition, Health & Human Performance, Psychology & Social Work), and **Natural & Mathematical Sciences** (Biological Sciences, Chemistry, Physics & Geoscience, Mathematics & Computer Science).\n- **NC State Engineering partnership & graduate degrees:** Meredith offers a **dual-degree Engineering pathway** pairing Chemistry, Computer Science, or Mathematics majors with **NC State University** across aerospace, biological, biomedical, chemical, civil, computer, electrical, environmental, industrial, mechanical, and textile engineering, plus **Cooperating Raleigh Colleges** cross-registration. Graduate programmes include **MBA**, **MA in Biomedical Sciences**, **MA in Criminal Justice**, **MEd**, **MS in Nutrition**, **MA in Industrial-Organizational Psychology**, and **MAT**.',
        sourceUrls: [
          'https://www.meredith.edu/about/',
          'https://www.meredith.edu/academics/',
        ],
      },
      {
        headingEn: 'Three undergraduate application routes, holistic test-optional review, and release dates',
        bodyEn:
          'First-year domestic applicants may apply through the **Common Application**, the shorter **Meredith College Application**, or the **CFNC Direct Admissions Application** (for North Carolina public high school students with a **2.8+ weighted GPA** meeting NC College Connect requirements). Transfer, adult (WINGS), and **international** applicants use either the **Common Application** or the **Meredith College Application**.\n\n- **Holistic, test-optional evaluation:** Admission is holistic, weighing high school course rigour in local school context and the applicant’s **essay** (Meredith emphasizes strong writing preparation). **SAT and ACT scores are optional**; applicants select their test submission plan inside the application with no advantage or disadvantage either way.\n- **Published notification dates & aid:** Offers of admission release on or before **November 13** (**Early Action**), **December 15** (**Priority 1 Regular Decision**), and **February 15** (**Priority 2 Regular Decision**), accompanied by academic merit scholarship notifications in the applicant portal. Competitive Scholars and talent scholarships (art, music, theatre, interior design) require separate applications. Financial aid offers use the **FAFSA** or the **Institutional Aid Application for International and Undocumented Students**.\n\nThis guide provides general educational information — confirm current application deadlines, graduate prerequisites, and international visa steps directly on meredith.edu (admissions@meredith.edu, 919-760-8581).',
        sourceUrls: [
          'https://www.meredith.edu/admissions/',
          'https://www.meredith.edu/admissions/apply/',
          'https://www.meredith.edu/admissions/admissions-faqs/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Meredith College require SAT or ACT scores for undergraduate admission?',
        answerEn:
          'No. Meredith College is test-optional for undergraduate admission; applicants choose on the application whether to submit SAT/ACT scores and are neither advantaged nor disadvantaged by applying test-optional.',
        sourceUrls: ['https://www.meredith.edu/admissions/admissions-faqs/'],
      },
      {
        questionEn: 'When are Meredith College admission decisions released?',
        answerEn:
          'Meredith College states that Early Action offers are delivered on or before November 13, Priority 1 Regular Decision offers on or before December 15, and Priority 2 Regular Decision offers on or before February 15.',
        sourceUrls: ['https://www.meredith.edu/admissions/admissions-faqs/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: [
      'meredith-college',
      'north-carolina-state-university',
      'wake-technical-community-college',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-nc-state',
      'wake-technical-community-college-admission-guide',
      'fafsa-explained-how-to-apply',
    ],
    sources: [
      { label: 'Meredith College — About Meredith', url: 'https://www.meredith.edu/about/' },
      { label: 'Meredith College — Academics, Majors & Departments', url: 'https://www.meredith.edu/academics/' },
      { label: 'Meredith College — Admissions Overview', url: 'https://www.meredith.edu/admissions/' },
      { label: 'Meredith College — Undergraduate Application Platforms', url: 'https://www.meredith.edu/admissions/apply/' },
      { label: 'Meredith College — Admissions FAQs & Decision Dates', url: 'https://www.meredith.edu/admissions/admissions-faqs/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Meredith College Raleigh admission guide',
      'Meredith College test-optional decision dates',
      'Meredith College NC State dual degree engineering',
    ],
  },

  // ── 7. Europe — Basel Academy of Art and Design FHNW (Basel, Switzerland) ─
  {
    slug: 'basel-academy-of-art-and-design-fhnw-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Basel Academy of Art and Design FHNW Guide',
    descriptionEn:
      'Basel Academy of Art and Design FHNW (HGK Basel): five art/design institutes, aptitude test & ZSA enrolment, CHF 750–1,250 semester fees, and Swiss Type D visa rules.',
    readMinutes: 6,
    keyFacts: [
      {
        label: 'Status & location',
        value: 'One of 10 schools of intercantonal public FHNW (owned by Aargau, Basel-Landschaft, Basel-Stadt & Solothurn); postal PO Box CH-4002 Basel; Dreispitz campus at Freilager-Platz 1, Münchenstein near Basel',
      },
      {
        label: 'Five academic institutes',
        value: 'IAGN (Art Gender Nature), IADE (Arts & Design Education), ICDP (Contemporary Design Practices), IDCE (Digital Communication Environments), IXDM (Experimental Design & Media Cultures)',
      },
      {
        label: 'Published semester fees',
        value: 'CHF 200 registration/aptitude fee; CHF 750/sem (Swiss residents), CHF 1,000/sem (EU/EFTA), CHF 1,250/sem (non-EU/EFTA); CHF 300 final diploma fee',
      },
      {
        label: 'Visa & residence permit',
        value: 'Type D student visa in person >=3 months prior for third-country nationals (FINMA bank proof); all international students register for a Swiss residence permit within 14 days',
      },
    ],
    sections: [
      {
        headingEn: 'FHNW public governance, Dreispitz campus, and five art and design institutes',
        bodyEn:
          'The **Basel Academy of Art and Design FHNW (HGK Basel)** is one of the ten schools of the **University of Applied Sciences and Arts Northwestern Switzerland (FHNW)**—an intercantonal public institution jointly operated by the cantons of **Aargau, Basel-Landschaft, Basel-Stadt, and Solothurn** (~15,000 students across FHNW). HGK Basel holds a **Basel postal address (CH-4002 Basel)** and sits on the **Dreispitz / Freilager-Platz 1** campus in adjacent **Münchenstein** (Canton Basel-Landschaft), directly linked to Basel SBB via BLT tram line 11.\n\n- **Five specialised institutes:** Bachelor of Arts, Master of Arts, continuing education (CAS/SAS), and applied research run through five institutes: **Institute Art Gender Nature (IAGN)**, **Institute Arts and Design Education (IADE)**, **Institute Contemporary Design Practices (ICDP)**, **Institute Digital Communication Environments (IDCE)**, and **Institute Experimental Design and Media Cultures (IXDM)**.\n- **Studio & workshop infrastructure:** Students receive round-the-clock studio access, **Campus.Workshops** (wood, metal, plastics, digital fabrication, sculpture, screen printing, bookbinding, photo/video/audio labs, darkroom), the **Media Library Basel**, and exhibition spaces (**CIVIC** and **der TANK**).',
        sourceUrls: [
          'https://www.fhnw.ch/en/art-design',
          'https://www.fhnw.ch/en/about-fhnw/profile-organisation',
        ],
      },
      {
        headingEn: 'Aptitude test, ZSA enrolment documents, CHF tuition tiers, and Swiss visa steps',
        bodyEn:
          'Admission to HGK Basel begins with a **programme-specific aptitude test**. Roughly three months before studies start, successful candidates receive enrolment instructions from the **Central Student Administration (ZSA)**.\n\n- **Document submission:** Prospective BA students submit their **original Matura / vocational or specialised baccalaureate / equivalent certificate** (returned at semester start) plus the printed online personal data form by post or in person to ZSA (**Freilager-Platz 1, CH-4142 Münchenstein**); MA students not previously enrolled at a Swiss higher education institution submit their original Bachelor’s or Master’s diploma. Prior higher-education transcripts/exmatriculation records and the HGK declaration of consent upload online.\n- **Official HGK Basel fee schedule:** Registration (including aptitude assessment and enrolment) costs **CHF 200**. Semester fees (including student-organisation, material, and licence contributions) are **CHF 750** for Swiss citizens and students/parents with Swiss civil residence (plus eligible refugees/stateless residents), **CHF 1,000** for **EU/EFTA** residents, and **CHF 1,250** for residents **outside Switzerland and EU/EFTA**, with a **CHF 300 diploma fee** payable in the final semester (hardship waivers are available semester by semester). Scholarships include cantonal grants, the **Foundation for Art and Design in Basel (FAB)**, Hirschmann Foundation, Vontobel Foundation, and **Swiss Government Excellence Scholarships** (Art MA for eligible countries).\n- **Visas & residence permits:** Citizens of EU/EFTA states plus Australia, Brunei, Japan, Malaysia, New Zealand, Singapore, and the UK enter visa-free and apply for a **Swiss residence permit within 14 days of arrival** (Basel-Stadt and Basel-Landschaft advise applying for provisional confirmation at least two months before term). Third-country nationals must apply in person at the responsible Swiss embassy/consulate general for a **national Type D visa** at least **3 months before entry** (never enter on a tourist visa) with admission confirmation, housing plans, and financial proof from a **FINMA-recognised bank**. HGK Basel does not operate student housing.\n\nThis guide provides general educational information, not Swiss immigration advice — verify active programme language requirements, fees, and cantonal migration rules directly on fhnw.ch (info.hgk@fhnw.ch) and sem.admin.ch.',
        sourceUrls: [
          'https://www.fhnw.ch/en/degree-programmes/about-degree-programmes',
          'https://www.fhnw.ch/en/art-design/degree-programmes/all-about-studying/enrolment',
          'https://www.fhnw.ch/en/art-design/degree-programmes/all-about-studying/fees-and-scholarships',
          'https://www.fhnw.ch/en/art-design/degree-programmes/international/international-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the semester tuition fees at the Basel Academy of Art and Design FHNW?',
        answerEn:
          'HGK Basel charges a CHF 200 registration/aptitude fee, semester fees of CHF 750 for Swiss residents, CHF 1,000 for EU/EFTA residents, and CHF 1,250 for students residing outside Switzerland and EU/EFTA, plus a CHF 300 diploma fee in the final semester.',
        sourceUrls: [
          'https://www.fhnw.ch/en/art-design/degree-programmes/all-about-studying/fees-and-scholarships',
        ],
      },
      {
        questionEn: 'When should non-EU/EFTA students apply for a Swiss student visa for HGK Basel?',
        answerEn:
          'HGK Basel advises third-country nationals to apply in person at the Swiss embassy or consulate general for a national Type D visa at least 3 months before planned entry, noting that a tourist visa cannot be converted into a residence permit after arrival.',
        sourceUrls: [
          'https://www.fhnw.ch/en/art-design/degree-programmes/international/international-students',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'basel-academy-of-art-and-design-fhnw',
      'university-of-basel',
      'musik-akademie-basel',
    ],
    relatedGuideSlugs: [
      'university-of-basel-admission-guide',
      'musik-akademie-basel-admission-guide',
      'swiss-government-excellence-scholarships-guide',
    ],
    sources: [
      { label: 'FHNW — Basel Academy of Art and Design (HGK Basel)', url: 'https://www.fhnw.ch/en/art-design' },
      { label: 'FHNW — Profile and Organisation', url: 'https://www.fhnw.ch/en/about-fhnw/profile-organisation' },
      { label: 'FHNW — About Degree Programmes & Tuition Fees', url: 'https://www.fhnw.ch/en/degree-programmes/about-degree-programmes' },
      { label: 'HGK Basel — Enrolment Procedure & Documents', url: 'https://www.fhnw.ch/en/art-design/degree-programmes/all-about-studying/enrolment' },
      { label: 'HGK Basel — Fees and Scholarships', url: 'https://www.fhnw.ch/en/art-design/degree-programmes/all-about-studying/fees-and-scholarships' },
      { label: 'HGK Basel — International Students (Visa & Residence Permit)', url: 'https://www.fhnw.ch/en/art-design/degree-programmes/international/international-students' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Basel Academy of Art and Design FHNW admission',
      'HGK Basel CHF semester tuition fees',
      'FHNW Basel art design Swiss student visa',
    ],
  },

  // ── 8. Europe — Musik-Akademie Basel (Basel, Switzerland) ────────────────
  {
    slug: 'musik-akademie-basel-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Musik-Akademie Basel Admission Guide',
    descriptionEn:
      'Musik-Akademie Basel & Basel Academy of Music FHNW: Classical, Schola Cantorum Basiliensis & Jazzcampus pillars, ~700 degree students, and central Basel campus.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Heritage & governance',
        value: 'Roots in Allgemeine Musikschule Basel (1867), Conservatory (1905), and Schola Cantorum Basiliensis (1933), united as Musik-Akademie Basel in 1954; partners with FHNW',
      },
      {
        label: 'Three higher-education pillars',
        value: 'Institute of Classical Music (20+ BA/MA programmes), Schola Cantorum Basiliensis (Early Music), and Institute of Jazz (Jazzcampus Basel)',
      },
      {
        label: 'Degree scale & venues',
        value: '~700 international Bachelor’s and Master’s students across Leonhardsstrasse 6 (4051 Basel) and Jazzcampus Basel; 4 concert halls, Vera Oeri Library, ~1,000 concerts/year',
      },
      {
        label: 'Admissions channel',
        value: 'Degree programmes administered via the Basel Academy of Music FHNW (fhnw.ch) and Musik-Akademie Basel (mab@mab-bs.ch, +41 61 264 57 57)',
      },
    ],
    sections: [
      {
        headingEn: '1867 conservatory roots, Leonhardsstrasse campus, and the three FHNW Academy pillars',
        bodyEn:
          '**Musik-Akademie Basel** traces its origins to the **1867** founding of the Allgemeine Musikschule Basel, the **1905** music conservatory, and **Paul Sacher’s 1933** Schola Cantorum Basiliensis, all incorporated into the Musik-Akademie Basel in **1954**. Operating from its historic central campus at **Leonhardsstrasse 6, 4051 Basel** alongside **Jazzcampus Basel**, the institution hosts roughly **1,000 public concerts each year** across four main concert halls, a jazz club, recording studios, and the **Vera Oeri Library**.\n\n- **Higher education partnership with FHNW:** Through its formal cooperation with the **University of Applied Sciences and Arts Northwestern Switzerland (FHNW)**, the campus delivers degree study as the **Basel Academy of Music FHNW** for roughly **700 students from around the world**.\n- **Three academic pillars:** Degree training divides into the **Institute of Classical Music** (over **20 Bachelor’s to Specialised Master’s programmes** in music pedagogy, performance, music theory, composition, and sonic space / Elektronisches Studio Basel), the **Schola Cantorum Basiliensis** (Early Music teaching and research), and the **Institute of Jazz** at Jazzcampus Basel, supplemented by the **Institute of Development and Continuing Education** and **PreCollege** talent pathways.',
        sourceUrls: [
          'https://www.musik-akademie.ch/en/at-a-glance/portrait.html',
          'https://www.musik-akademie.ch/en/at-a-glance/locations/campus-musik-akademie-basel.html',
          'https://www.musik-akademie.ch/en/offer/study.html',
          'https://www.musik-akademie.ch/klassik/en.html',
          'https://www.musik-akademie.ch/en/at-a-glance/organisation.html',
        ],
      },
      {
        headingEn: 'Degree admissions via Basel Academy of Music FHNW, auditions, and planning tips',
        bodyEn:
          'All Bachelor’s and Master’s programmes at the **Basel Academy of Music FHNW** combine artistic performance, teaching pedagogy, and solid music-theory grounding, with programme specifications and formal degree enrolment published through **FHNW**.\n\n- **Selecting the right institute:** Prospective applicants identify whether their instrument or discipline sits under **Academy of Music, Klassik**, **Schola Cantorum Basiliensis** (historical performance practice), or **Academy of Music, Jazz** before preparing repertoire and theoretical assessments.\n- **PreCollege & info days:** Students preparing for competitive conservatory entrance may review **PreCollege Basel** pathways and attend annual **Info Days** advertised on musik-akademie.ch. International applicants should align audition schedules with Swiss visa and cantonal residence-permit lead times well before the autumn semester.\n\nThis guide provides general educational information, not Swiss immigration advice — confirm active audition dates, portfolio/repertoire lists, and FHNW semester fees directly on musik-akademie.ch (mab@mab-bs.ch) and fhnw.ch.',
        sourceUrls: [
          'https://www.musik-akademie.ch/en/offer/study.html',
          'https://www.musik-akademie.ch/klassik/en.html',
          'https://www.musik-akademie.ch/en/at-a-glance/organisation.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the three degree-granting pillars of the Basel Academy of Music FHNW?',
        answerEn:
          'The Basel Academy of Music FHNW (hosted on the Musik-Akademie Basel and Jazzcampus sites) comprises three pillars: the Institute of Classical Music (over 20 BA/MA programmes), the Schola Cantorum Basiliensis (Early Music), and the Institute of Jazz.',
        sourceUrls: [
          'https://www.musik-akademie.ch/klassik/en.html',
          'https://www.musik-akademie.ch/en/at-a-glance/portrait.html',
        ],
      },
      {
        questionEn: 'Where is the main Musik-Akademie Basel campus located?',
        answerEn:
          'The main Campus Musik-Akademie Basel is located in central Basel at Leonhardsstrasse 6 (4051 Basel), complemented by Jazzcampus Basel and the Vera Oeri Library.',
        sourceUrls: [
          'https://www.musik-akademie.ch/en/at-a-glance/locations/campus-musik-akademie-basel.html',
          'https://www.musik-akademie.ch/en/at-a-glance/organisation.html',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'musik-akademie-basel',
      'university-of-basel',
      'basel-academy-of-art-and-design-fhnw',
    ],
    relatedGuideSlugs: [
      'university-of-basel-admission-guide',
      'basel-academy-of-art-and-design-fhnw-admission-guide',
      'swiss-government-excellence-scholarships-guide',
    ],
    sources: [
      { label: 'Musik-Akademie Basel — Portrait & History (1867 / 1954)', url: 'https://www.musik-akademie.ch/en/at-a-glance/portrait.html' },
      { label: 'Musik-Akademie Basel — Study (Basel Academy of Music FHNW)', url: 'https://www.musik-akademie.ch/en/offer/study.html' },
      { label: 'Musik-Akademie Basel — Campus Leonhardsstrasse 6', url: 'https://www.musik-akademie.ch/en/at-a-glance/locations/campus-musik-akademie-basel.html' },
      { label: 'Musik-Akademie Basel — Institute of Classical Music', url: 'https://www.musik-akademie.ch/klassik/en.html' },
      { label: 'Musik-Akademie Basel — Organisation & Institutes', url: 'https://www.musik-akademie.ch/en/at-a-glance/organisation.html' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Musik-Akademie Basel admission guide',
      'Basel Academy of Music FHNW Classical Jazz',
      'Schola Cantorum Basiliensis Basel study',
    ],
  },

  // ── 9. Middle East — The Academic College of Tel Aviv-Yaffo (Tel Aviv) ───
  {
    slug: 'academic-college-of-tel-aviv-yaffo-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Academic College of Tel Aviv-Yaffo Guide',
    descriptionEn:
      'The Academic College of Tel Aviv-Yaffo (MTA): accredited public college in Jaffa across 6 schools — Computer Science, Info Systems, Management, Psychology, Government & Nursing.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Status & location',
        value: 'Non-profit, accredited public higher education institution situated in Jaffa (Tel Aviv-Yaffo), Israel',
      },
      {
        label: 'Six academic schools',
        value: 'Computer Science; Information Systems; Management & Economics; Behavioral Sciences; Government and Society; Nursing Science',
      },
      {
        label: 'Degree levels',
        value: 'Undergraduate B.Sc., B.A., and B.S.N. degrees plus graduate M.Sc., M.A., and MBA tracks with applied research and internships',
      },
      {
        label: 'International office',
        value: 'International Academic Relations: international@mta.ac.il · +972-3-6802556 (inbound/outbound exchange & collaborative programmes)',
      },
    ],
    sections: [
      {
        headingEn: 'Public non-profit mission in Jaffa and MTA’s six academic schools',
        bodyEn:
          '**The Academic College of Tel Aviv-Yaffo (MTA)** is a non-profit, accredited public higher education institution located in **Jaffa (Tel Aviv-Yaffo)**. Its academic model combines experiential learning, applied research, and community engagement across **six schools**.\n\n- **Technology & business schools:** The **School of Computer Science** offers a **B.Sc. in Computer Science** (specialisations in Data Science, Communication and Internet, and Software and Systems Engineering) and an **M.Sc. in Computer Science** (research thesis or final project, structured to accommodate working students). The **School of Information Systems** offers a **B.Sc. in Information Systems** (Cybersecurity and Digital Innovation tracks) and an **M.Sc. in Information Systems**. The **School of Management & Economics** delivers a **B.A. in Economics & Management** (Capital Market with Real Estate, Marketing and Entrepreneurship, or Applied Data Science, with third-year internships), an **MBA**, and an **M.A. in Consulting and Organizational Development**.\n- **Psychology, governance & healthcare:** The **School of Behavioral Sciences** awards a **B.A. in Psychology** (UX, Occupational Psychology, or Sport and Exercise Psychology tracks) plus **M.A. degrees** across Clinical, Developmental, Educational, Medical, Rehabilitative Neuropsychology, and Occupational Psychology alongside the **SEED Center** and **Mifrasim Institute**. The **School of Government and Society** offers **B.A.** degrees in Philosophy, Economics & Political Science and in Sociology & Political Science plus an **M.A. in Family Studies**, while the **School of Nursing Science** offers a **Bachelor of Science in Nursing (B.S.N.)** combining theoretical instruction and clinical hospital practice.',
        sourceUrls: [
          'https://www.int.mta.ac.il/about-us',
          'https://www.int.mta.ac.il/school-of-computer-science',
          'https://www.int.mta.ac.il/school-of-information-systems',
          'https://www.int.mta.ac.il/management-and-economics',
          'https://www.int.mta.ac.il/school-of-behavioral-scien',
          'https://www.int.mta.ac.il/government-and-society',
          'https://www.int.mta.ac.il/ns',
        ],
      },
      {
        headingEn: 'Admissions planning for Israeli and international exchange students',
        bodyEn:
          'Domestic degree candidates apply to MTA according to programme-specific Israeli academic prerequisites across its six schools, while international students and visiting exchange scholars coordinate through MTA’s **International Academic Relations** office.\n\n- **Programme-level checkpoints:** Graduate tracks such as the **M.Sc. in Computer Science** and **M.A. in Psychology** specialisations follow distinct departmental entry criteria, seminar structures, and thesis or project options. Third-year **Economics & Management** undergraduates can apply for industry and public-sector internships integrated into the curriculum.\n- **International inquiries:** Prospective international degree applicants, inbound exchange nominees from partner universities, and Erasmus+ collaborators should verify current teaching languages, academic calendars, tuition schedules, and Israeli student-visa requirements directly with MTA International Academic Relations (**international@mta.ac.il**, **+972-3-6802556**).\n\nThis guide provides general educational information, not legal or immigration advice — confirm active admission cutoffs, deadlines, and visa procedures directly on mta.ac.il and official Israeli government portals.',
        sourceUrls: [
          'https://www.int.mta.ac.il/about-us',
          'https://www.int.mta.ac.il/school-of-computer-science',
          'https://www.int.mta.ac.il/management-and-economics',
          'https://www.int.mta.ac.il/school-of-behavioral-scien',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which six academic schools make up The Academic College of Tel Aviv-Yaffo (MTA)?',
        answerEn:
          'MTA is organised into six schools: School of Computer Science, School of Information Systems, School of Management & Economics, School of Behavioral Sciences, School of Government and Society, and School of Nursing Science.',
        sourceUrls: ['https://www.int.mta.ac.il/about-us'],
      },
      {
        questionEn: 'Does MTA offer master’s degrees alongside bachelor’s degrees?',
        answerEn:
          'Yes. Alongside B.Sc., B.A., and B.S.N. degrees, MTA offers M.Sc. degrees in Computer Science and Information Systems, an MBA, an M.A. in Consulting and Organizational Development, an M.A. in Family Studies, and multiple M.A. Psychology specialisations.',
        sourceUrls: [
          'https://www.int.mta.ac.il/school-of-computer-science',
          'https://www.int.mta.ac.il/school-of-information-systems',
          'https://www.int.mta.ac.il/management-and-economics',
          'https://www.int.mta.ac.il/school-of-behavioral-scien',
          'https://www.int.mta.ac.il/government-and-society',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'academic-college-of-tel-aviv-yaffo',
      'tel-aviv-university',
      'levinsky-wingate-academic-college',
    ],
    relatedGuideSlugs: [
      'tel-aviv-university-admission-guide',
      'levinsky-wingate-academic-college-tel-aviv-admission-guide',
      'technion-israel-institute-admission-guide',
    ],
    sources: [
      { label: 'MTA — About Us (Tel Aviv-Yaffo)', url: 'https://www.int.mta.ac.il/about-us' },
      { label: 'MTA — School of Computer Science', url: 'https://www.int.mta.ac.il/school-of-computer-science' },
      { label: 'MTA — School of Information Systems', url: 'https://www.int.mta.ac.il/school-of-information-systems' },
      { label: 'MTA — School of Management & Economics', url: 'https://www.int.mta.ac.il/management-and-economics' },
      { label: 'MTA — School of Behavioral Sciences', url: 'https://www.int.mta.ac.il/school-of-behavioral-scien' },
      { label: 'MTA — School of Government and Society', url: 'https://www.int.mta.ac.il/government-and-society' },
      { label: 'MTA — School of Nursing Science', url: 'https://www.int.mta.ac.il/ns' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Academic College of Tel Aviv-Yaffo MTA admission',
      'MTA Tel Aviv computer science psychology nursing',
      'public academic college Tel Aviv-Yaffo Israel',
    ],
  },

  // ── 10. Middle East — Levinsky-Wingate Academic College (Tel Aviv) ───────
  {
    slug: 'levinsky-wingate-academic-college-tel-aviv-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Levinsky-Wingate Academic College Guide',
    descriptionEn:
      'Levinsky-Wingate Academic College (Tel Aviv main campus): B.Ed., M.Ed., M.Teach, music therapy & sport-science degrees, English-taught courses, and Erasmus+ mobility.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Three campuses',
        value: 'Main Levinsky Campus in Tel Aviv, plus Wingate Campus (south of Netanya, ~20 km north of Tel Aviv) and Eilat Campus',
      },
      {
        label: 'Tel Aviv degree scope',
        value: 'B.Ed. + teaching certificate (early childhood, elementary, high school, special education, musical education), M.Ed., M.Teach, and M.A.A.T. (music therapy)',
      },
      {
        label: 'Wingate sport sciences',
        value: 'B.Ed. in physical education (sports therapy, cardiac rehab, posture, sports management, marine sports), M.Ed. in sport training sciences, and M.P.E. (thesis option)',
      },
      {
        label: 'Exchange & living budget',
        value: 'Erasmus+ Mobility Program with published Courses Taught in English; estimated USD 800–900/month for food, travel, and incidentals',
      },
    ],
    sections: [
      {
        headingEn: 'Main Levinsky Campus in Tel Aviv, Wingate sport sciences, and teacher retraining',
        bodyEn:
          '**Levinsky-Wingate Academic College (LWAC)** is an accredited Israeli higher education institution training educators, musicians, music therapists, and physical-education and sport-science professionals across **three campuses**: the main **Levinsky Campus in Tel Aviv**, the **Wingate Campus** (south of Netanya, about 20 km north of Tel Aviv), and the **Eilat Campus**.\n\n- **Levinsky Campus (Tel Aviv) degrees:** Undergraduate **B.Ed. with teaching certificate** covers early childhood, elementary, high school, special education, and musical education. Graduate programmes include **M.Ed.** (Teaching and Learning, Early Childhood Education, Special Education, Language Education in a Multicultural Society, Mathematical Education in the Digital Age, and Music Education — with thesis options in Musical Education and Teaching and Learning), **M.Teach** (high school teaching certificate), and **M.A.A.T.** (Master’s in Art Therapy specialising in Music Therapy). The Tel Aviv campus also houses music practice rooms, STEM and teaching laboratories, and the **Accelerator** (Authority for Innovation and Excellence in Teaching).\n- **Wingate & Eilat + career retraining:** The **Wingate Campus** offers a **B.Ed.** in Physical Education across seven tracks (including sports therapy, rehabilitative activity, cardiac rehabilitation, sports management, and marine sports), **M.Ed.** tracks in Active and Healthy Lifestyle and Training Sciences in Sport, and an **M.P.E.** (thesis option). All three campuses also offer **Academic Retraining to Education** for degree holders seeking a teaching certificate, expanded certification, and a **Pre-Academic Preparatory Program**.',
        sourceUrls: [
          'https://www.l-w.ac.il/about-levinsky-wingate-academic-college/?lang=en',
          'https://www.l-w.ac.il/exchange-program/?lang=en',
        ],
      },
      {
        headingEn: 'Courses taught in English, Erasmus+ exchange mobility, and Tel Aviv living notes',
        bodyEn:
          'International exchange students participate in LWAC through the **Erasmus+ Mobility Program** (including KA107 partnerships with European institutions such as the University of Schwäbisch Gmünd, University of Hildesheim, Heidelberg University of Education, FAU Erlangen-Nuremberg, PH Bern, VMU Kaunas, RTU Liepāja, and Lithuanian Sports University).\n\n- **Published English-taught courses:** LWAC maintains an annual **Courses Taught in English** schedule across Fall, Spring, and Summer semesters covering EFL pedagogy, grammar, literature, foreign language acquisition, techno-pedagogy, translation, intercultural competence through sports, and B.Ed. seminar papers (combining in-person and asynchronous online modules).\n- **Housing & monthly budget:** LWAC assists incoming exchange students and faculty in locating hostel or apartment housing across its campuses (noting higher living costs in Tel Aviv compared with Netanya and Eilat) and recommends budgeting roughly **USD 800–900 per month** for food, travel, and routine expenses (excluding initial setup and housing).\n\nThis guide provides general educational information, not legal or immigration advice — confirm active Hebrew/English degree admission rules, Erasmus+ nomination deadlines, and Israeli visa requirements directly on l-w.ac.il.',
        sourceUrls: [
          'https://www.l-w.ac.il/courses-taught-in-english/?lang=en',
          'https://www.l-w.ac.il/exchange-program/?lang=en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is the main campus of Levinsky-Wingate Academic College located?',
        answerEn:
          'LWAC’s main campus is the Levinsky Campus in Tel Aviv, complemented by the Wingate Campus south of Netanya (physical education and sport sciences) and the Eilat Campus.',
        sourceUrls: [
          'https://www.l-w.ac.il/about-levinsky-wingate-academic-college/?lang=en',
          'https://www.l-w.ac.il/exchange-program/?lang=en',
        ],
      },
      {
        questionEn: 'Does Levinsky-Wingate Academic College offer courses taught in English?',
        answerEn:
          'Yes. LWAC publishes a dedicated Courses Taught in English schedule across Fall, Spring, and Summer semesters spanning EFL pedagogy, literature, intercultural sports, and education seminars for B.Ed. and Erasmus+ exchange students.',
        sourceUrls: ['https://www.l-w.ac.il/courses-taught-in-english/?lang=en'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'levinsky-wingate-academic-college',
      'tel-aviv-university',
      'academic-college-of-tel-aviv-yaffo',
    ],
    relatedGuideSlugs: [
      'tel-aviv-university-admission-guide',
      'academic-college-of-tel-aviv-yaffo-admission-guide',
      'technion-israel-institute-admission-guide',
    ],
    sources: [
      { label: 'Levinsky-Wingate Academic College — About LWAC & Campuses', url: 'https://www.l-w.ac.il/about-levinsky-wingate-academic-college/?lang=en' },
      { label: 'Levinsky-Wingate Academic College — Courses Taught in English', url: 'https://www.l-w.ac.il/courses-taught-in-english/?lang=en' },
      { label: 'Levinsky-Wingate Academic College — International Exchange Program', url: 'https://www.l-w.ac.il/exchange-program/?lang=en' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Levinsky-Wingate Academic College Tel Aviv admission',
      'LWAC Israel B.Ed M.Ed music therapy sport sciences',
      'Levinsky-Wingate Erasmus exchange English courses',
    ],
  },

  // ── 11. East & SE Asia — Hohai University (Nanjing, China) ───────────────
  {
    slug: 'hohai-university-nanjing-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Hohai University Nanjing Admission Guide',
    descriptionEn:
      'Hohai University (Nanjing, est. 1915): 211 Project & Double First-Class water/engineering university, 30+ colleges, and 2027–2028 International School guides.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Status & Nanjing address',
        value: 'Ministry of Education state key university (211 Project & Double First-Class in Hydraulic and Environmental Engineering); founded 1915; 1 Xikang Road, Nanjing 210098',
      },
      {
        label: 'Academic structure',
        value: '30+ colleges and schools spanning hydrology, hydropower, coastal/civil/computer engineering, earth sciences, mathematics, business, law, and Hohai-Lille College',
      },
      {
        label: 'International admissions',
        value: 'Managed by Hohai University International School (ie.hhu.edu.cn); 2027–2028 Undergraduate & Graduate Application Guides published Dec 1, 2026',
      },
      {
        label: 'Teaching languages & CSC',
        value: 'Chinese-taught undergraduate programmes plus English-taught Master’s and PhD tracks, Chinese Language Program, and CSC Silk Road / High Level Graduate scholarship routes',
      },
    ],
    sections: [
      {
        headingEn: '1915 water-engineering heritage, Double First-Class standing, and Nanjing colleges',
        bodyEn:
          'Founded in **1915** as Hohai Civil Engineering School (and resuming the name **Hohai University** in **1985**), **Hohai University** is a state key university under China’s **Ministry of Education** located at **1 Xikang Road, Nanjing, Jiangsu (210098)**. It holds **211 Project** standing and **Double First-Class** designation (2017) in **Hydraulic Engineering** and **Environmental Science and Engineering**.\n\n- **Engineering-led multidisciplinary colleges:** Academic delivery spans more than 30 colleges and schools, including the **College of Hydrology and Water Resources**, **College of Water Conservancy and Hydropower Engineering**, **College of Harbor, Coastal and Offshore Engineering**, **College of Civil and Transportation Engineering**, **College of Environment**, **College of Electrical and Power Engineering**, **College of Computer Science and Software Engineering**, **College of Artificial Intelligence and Automation**, **School of Earth Science and Engineering**, **School of Mathematics**, **Business School**, **School of Economics and Finance**, **School of Public Administration**, **School of Law**, **College of International Languages and Cultures**, and **Hohai-Lille College**.',
        sourceUrls: [
          'https://en.hhu.edu.cn/345/list.htm',
          'https://en.hhu.edu.cn/346/list.htm',
          'https://ie.hhu.edu.cn/7294/list.htm',
        ],
      },
      {
        headingEn: '2027–2028 International School guides, English-taught postgraduate tracks, and CSC routes',
        bodyEn:
          '**Hohai University International School** manages international student admissions, scholarship reviews, physical examination, insurance, and visa/residence services from its Nanjing campus (**admission@hhu.edu.cn**, **+86-25-83787981 / 83787955**).\n\n- **Undergraduate international tracks:** The International School published the **2027-2028 Application Guide for Undergraduate Programs** (updated **December 1, 2026**) alongside its **2027 Undergraduate Programs Taught in Chinese** directory and non-degree **Chinese Language Program** / HSK support.\n- **Master’s, PhD & CSC scholarship routes:** Graduate listings include the **2027-2028 Application Guide for Graduate Programs** (updated **December 1, 2026**), dedicated **2027 Master’s Programs Taught in English** and **2027 PhD Programs Taught in English** catalogues, plus **China Scholarship Council (CSC)** tracks such as the **HHU CSC Silk Road Scholarship Program** and the **High Level Graduate Student** programme. Domestic Chinese applicants apply through China’s national Gaokao and postgraduate entrance cycles.\n\nThis guide provides general educational information, not Chinese immigration advice — verify active PDF prospectuses, HSK/English thresholds, tuition, and X1 student-visa rules directly on ie.hhu.edu.cn.',
        sourceUrls: [
          'https://ie.hhu.edu.cn/7294/list.htm',
          'https://ie.hhu.edu.cn/14687/list.htm',
          'https://ie.hhu.edu.cn/14688/list.htm',
          'https://ie.hhu.edu.cn/2026/1201/c14687a338433/page.htm',
          'https://ie.hhu.edu.cn/2026/1201/c14688a338434/page.htm',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Hohai University offer degree programmes taught in English for international students?',
        answerEn:
          'Yes. Hohai University International School publishes dedicated 2027 Master’s Programs Taught in English and 2027 PhD Programs Taught in English lists alongside its Chinese-taught undergraduate tracks.',
        sourceUrls: [
          'https://ie.hhu.edu.cn/14687/list.htm',
          'https://ie.hhu.edu.cn/14688/list.htm',
        ],
      },
      {
        questionEn: 'Which office handles international student admissions at Hohai University?',
        answerEn:
          'Hohai University International School (ie.hhu.edu.cn; email admission@hhu.edu.cn; 1 Xikang Road, Nanjing 210098) manages international undergraduate, graduate, exchange, Chinese-language, and CSC scholarship admissions.',
        sourceUrls: [
          'https://ie.hhu.edu.cn/7294/list.htm',
          'https://ie.hhu.edu.cn/2026/1201/c14688a338434/page.htm',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['hohai-university', 'nanjing-university', 'southeast-university', 'nanjing-tech-university'],
    relatedGuideSlugs: [
      'nanjing-university-admission-for-international-students',
      'southeast-university-nanjing-admission-for-international-students',
      'nanjing-tech-university-admission-guide',
      'china-university-intakes-and-application-deadline-planning',
    ],
    sources: [
      { label: 'Hohai University International School — About Us', url: 'https://ie.hhu.edu.cn/7294/list.htm' },
      { label: 'Hohai University — History (1915–1985)', url: 'https://en.hhu.edu.cn/345/list.htm' },
      { label: 'Hohai University — Academic Colleges & Nanjing Address', url: 'https://en.hhu.edu.cn/346/list.htm' },
      { label: 'Hohai University International School — Undergraduate Admission Index', url: 'https://ie.hhu.edu.cn/14687/list.htm' },
      { label: 'Hohai University International School — Graduate Admission Index', url: 'https://ie.hhu.edu.cn/14688/list.htm' },
      { label: 'Hohai University — 2027-2028 Undergraduate Application Guide Notice', url: 'https://ie.hhu.edu.cn/2026/1201/c14687a338433/page.htm' },
      { label: 'Hohai University — 2027-2028 Graduate Application Guide Notice', url: 'https://ie.hhu.edu.cn/2026/1201/c14688a338434/page.htm' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Hohai University Nanjing admission guide',
      'Hohai University 2027-2028 international students',
      'Hohai University English taught Masters PhD CSC',
    ],
  },

  // ── 12. East & SE Asia — Nanjing Tech University (Nanjing, China) ────────
  {
    slug: 'nanjing-tech-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Nanjing Tech University Admission Guide',
    descriptionEn:
      'Nanjing Tech University (NanjingTech): 11 faculties, 28 schools, 38,000+ students across 3 Nanjing campuses, Sino-foreign joint programmes, and admission portals.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Heritage & campuses',
        value: 'Roots to 1902 (Sanjiang Normal School) & 1915; merged as Nanjing Tech University in 2001; Jiangpu (2.17 km²), Dingjiaqiao & Hongqiao campuses (30 South Puzhu Rd, Nanjing 211816)',
      },
      {
        label: 'Academic scale',
        value: '11 faculties, 28 schools, 38,000+ students, 101 undergraduate programmes (54 in engineering), 112 master’s, 38–39 doctoral, and 7 postdoctoral stations',
      },
      {
        label: 'Sino-foreign links',
        value: 'Joint programmes with Technological University Dublin (four 3+1 UG), University of Queensland (two 2+2 UG), Macquarie University (2+2 Accounting), and University of Burgundy (Master’s)',
      },
      {
        label: 'Admissions portals',
        value: 'Undergraduate (zhaosheng.njtech.edu.cn), Graduate (gra.njtech.edu.cn), International Students portal (coe.njtech.edu.cn), and Chinese Language Preparatory Course',
      },
    ],
    sections: [
      {
        headingEn: 'Three Nanjing campuses, 11 faculties, and engineering-anchored research profile',
        bodyEn:
          'Tracing its academic lineage to **Sanjiang Normal School (1902)** and **Tongji Medical and Engineering School (1915)** before forming **Nanjing Tech University (NanjingTech)** in **2001**, this Jiangsu provincial key public university sits at **30 South Puzhu Road, Nanjing 211816** across three campuses: **Jiangpu** (2.17 km²), **Dingjiaqiao** (0.11 km²), and **Hongqiao** (0.06 km²). NanjingTech enrols over **38,000 students** (including 3,138 academic staff and 603 overseas students reported on Facts and Figures) across **11 faculties and 28 schools**.\n\n- **Disciplinary breadth:** General Information lists **101 undergraduate programmes**, **112 master’s programmes**, and **38 doctoral programmes** (while Facts and Figures tabulates **39** doctoral programmes and a **91-programme** undergraduate discipline breakdown: 54 engineering, 11 management, 9 science, 5 art, 4 literature, 3 law, 2 medicine, 2 economics, and 1 architecture), spanning Chemical Engineering, Materials Science, Safety and Environment, Bio-manufacturing, Pharmaceutical Sciences, Mechanical Control, Civil and Transportation Engineering, Computer Science, Flexible Electronics, Physical and Mathematical Sciences, Architecture and Art, Economics and Management, Law and Politics, and Foreign Languages.\n- **National labs & international joint degrees:** Research infrastructure includes **7 national scientific research platforms** (such as the State Key Laboratory of Materials-Oriented Chemical Engineering and National Engineering Research Center for Biotechnology) alongside Sino-foreign cooperative programmes with **Technological University Dublin**, **University of Queensland**, **Macquarie University**, and **University of Burgundy**.',
        sourceUrls: [
          'https://en.njtech.edu.cn/About/General_Information.htm',
          'https://en.njtech.edu.cn/About/History.htm',
          'https://en.njtech.edu.cn/About/Facts_and_Figures.htm',
          'https://en.njtech.edu.cn/Schools.htm',
        ],
      },
      {
        headingEn: 'Undergraduate, graduate, international, and Chinese Language Preparatory pathways',
        bodyEn:
          'Nanjing Tech University routes applications through four dedicated offices published on its Admissions hub:\n\n- **Domestic undergraduate & graduate portals:** Undergraduate admissions operate through **zhaosheng.njtech.edu.cn**, and Master’s and PhD admissions run through **gra.njtech.edu.cn**. NanjingTech states that it supports regularly enrolled degree-seeking PhD candidates with tuition, fee, and stipend packages contingent on satisfactory academic progress.\n- **International students & preparatory Chinese:** International Bachelor’s, Master’s, PhD, and non-degree applicants apply via NanjingTech’s **International Students portal (coe.njtech.edu.cn)**, which coordinates International @NanjingTech student support services and a **Chinese Language Preparatory Course** developing listening, speaking, reading, and writing proficiency alongside cross-cultural communication.\n\nThis guide provides general educational information, not Chinese immigration advice — verify active international admission brochures, language proficiency cutoffs, tuition, and X1/X2 student-visa requirements directly on en.njtech.edu.cn and coe.njtech.edu.cn.',
        sourceUrls: ['https://en.njtech.edu.cn/Admissions.htm'],
      },
    ],
    faqs: [
      {
        questionEn: 'How many faculties and schools operate at Nanjing Tech University?',
        answerEn:
          'Nanjing Tech University is organised into 11 faculties and 28 schools across its Jiangpu, Dingjiaqiao, and Hongqiao campuses in Nanjing, offering 101 undergraduate and 112 master’s programmes.',
        sourceUrls: [
          'https://en.njtech.edu.cn/About/General_Information.htm',
          'https://en.njtech.edu.cn/About/Facts_and_Figures.htm',
          'https://en.njtech.edu.cn/Schools.htm',
        ],
      },
      {
        questionEn: 'Does Nanjing Tech University offer a Chinese Language Preparatory Course for international students?',
        answerEn:
          'Yes. Alongside Bachelor’s, Master’s, and PhD degree admission through the International Students portal (coe.njtech.edu.cn), NanjingTech offers a Chinese Language Preparatory Course to build Chinese listening, speaking, reading, and writing skills.',
        sourceUrls: ['https://en.njtech.edu.cn/Admissions.htm'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['nanjing-tech-university', 'nanjing-university', 'southeast-university', 'hohai-university'],
    relatedGuideSlugs: [
      'nanjing-university-admission-for-international-students',
      'southeast-university-nanjing-admission-for-international-students',
      'hohai-university-nanjing-admission-guide',
      'china-university-intakes-and-application-deadline-planning',
    ],
    sources: [
      { label: 'Nanjing Tech University — General Information', url: 'https://en.njtech.edu.cn/About/General_Information.htm' },
      { label: 'Nanjing Tech University — History (1902 / 2001) & Address', url: 'https://en.njtech.edu.cn/About/History.htm' },
      { label: 'Nanjing Tech University — Facts and Figures', url: 'https://en.njtech.edu.cn/About/Facts_and_Figures.htm' },
      { label: 'Nanjing Tech University — Admissions', url: 'https://en.njtech.edu.cn/Admissions.htm' },
      { label: 'Nanjing Tech University — Faculties and Schools', url: 'https://en.njtech.edu.cn/Schools.htm' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Nanjing Tech University admission guide',
      'NanjingTech international students coe.njtech.edu.cn',
      'Nanjing Tech University faculties schools engineering',
    ],
  },

  // ── 13. India — Gurugram University (Gurugram, Haryana) ──────────────────
  {
    slug: 'gurugram-university-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Gurugram University Admission Guide',
    descriptionEn:
      'Gurugram University (Haryana State University): Sector-51 & Sector-87 campuses, 5 faculties (Engineering, Management, Law, Life & Social Sciences), and counselling notices.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Status & campuses',
        value: 'State University established by the Government of Haryana with campuses at Sector-51 and Sector-87, Gurugram (plus 2 offsite campuses)',
      },
      {
        label: 'Five academic faculties',
        value: 'Science & Technology; Commerce & Management; Law & Humanities; Life Sciences; Social Sciences & Education',
      },
      {
        label: 'Representative degrees',
        value: 'AICTE-approved B.Tech (AI, IoT, Cyber Security, VLSI), B.Arch, B.Pharm/M.Pharm, BPT/MPT, LLB/LLM, MBA/B.Com/M.Com, B.Ed/M.Ed, MA, MSc, and PhD',
      },
      {
        label: 'Official contact',
        value: 'gurugramuniversity.ac.in · helpdesk@gurugramuniversity.ac.in · 0124-2788000',
      },
    ],
    sections: [
      {
        headingEn: 'Government of Haryana state university campuses and five faculties',
        bodyEn:
          '**Gurugram University** is a public **State University established by the Government of Haryana** operating across campuses at **Sector-51** and **Sector-87** in **Gurugram** alongside affiliated colleges and University Teaching Departments (UTDs). Academic administration is structured into **five faculties**:\n\n- **Faculty of Science & Technology:** Houses the Departments of **Engineering and Technology** (established 2018; offering AICTE-approved **B.Tech** tracks in Artificial Intelligence, Internet of Things, Cyber Security, and Electronics Engineering–VLSI), **Physics**, **Chemistry**, **Mathematics**, and **Architecture**.\n- **Faculty of Commerce & Management & Faculty of Life Sciences:** Commerce & Management runs Management (including MBA Business Analytics and Integrated MBA) and Commerce (B.Com Global, M.Com Integrated, and 2-year M.Com) aligned with **NEP-2020**. Life Sciences runs **B.Pharmacy**, **M.Pharmacy** (Pharmacology and Pharmaceutical Chemistry), **B.Physiotherapy**, **Master in Physiotherapy** (Orthopedics and Cardiopulmonary), **B.Sc. Neuroscience**, and **M.Sc. Public Health**.\n- **Faculty of Law & Humanities & Faculty of Social Sciences & Education:** Law & Humanities covers **Law (LLB / LLM)**, **Media Studies** (Journalism & Mass Communication), **English & Foreign Languages** (English, German, Japanese), **Art & Culture**, and **Developmental Studies**. Social Sciences & Education (established 2018) covers six departments—**Psychology, Economics, Education, Social Work, Public Policy Administration & Governance, and Political Science**—offering postgraduate and full-time PhD programmes.',
        sourceUrls: [
          'https://gurugramuniversity.ac.in/aboutUniversity/about.php',
          'https://gurugramuniversity.ac.in/academics/facultiesDepartments/scienceTechnology/dean.php',
          'https://gurugramuniversity.ac.in/academics/facultiesDepartments/scienceTechnology/engg/about.php',
          'https://gurugramuniversity.ac.in/academics/facultiesDepartments/managementCommerce/dean.php',
          'https://gurugramuniversity.ac.in/academics/facultiesDepartments/lawHumanities/dean.php',
          'https://gurugramuniversity.ac.in/academics/facultiesDepartments/lifeSciences/dean.php',
          'https://gurugramuniversity.ac.in/academics/facultiesDepartments/socialsciencesEducation/dean.php',
        ],
      },
      {
        headingEn: 'Admission notices, OCET pharmacy lists, and multi-round open counselling',
        bodyEn:
          'Gurugram University publishes programme-level admission schedules, merit lists, and open counselling notices directly in the **Admissions** notice board on **gurugramuniversity.ac.in**.\n\n- **Programme-specific admission channels:** Recent **2026–27** notices document **OCET-based merit lists** for **B.Pharmacy**, published merit lists for **M.A. Theatre Studies** and **MBA Business Analytics**, scheduled **open counselling rounds** for vacant seats in **M.Pharmacy**, **Physiotherapy**, **LL.B. (3 Years)**, **LL.M. (2 Years)**, **Commerce**, and **MBA Integrated**, plus dedicated admission calendars and open counselling for **B.Ed. & M.Ed.** programmes.\n- **Registration & affiliated colleges:** Both University Teaching Departments (UTDs) and affiliated colleges follow annual online registration-return schedules issued by the university under NEP UG/PG rules. Applicants should monitor the live notice board rather than relying on prior-year dates.\n\nThis guide provides general educational information — verify active 2026–27 / 2027–28 eligibility criteria, entrance tests, fee structures, and counselling dates directly on gurugramuniversity.ac.in (helpdesk@gurugramuniversity.ac.in, 0124-2788000).',
        sourceUrls: [
          'https://gurugramuniversity.ac.in/aboutUniversity/about.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the five academic faculties at Gurugram University?',
        answerEn:
          'Gurugram University operates five faculties: Science & Technology, Commerce & Management, Law & Humanities, Life Sciences, and Social Sciences & Education across its Sector-51 and Sector-87 campuses in Gurugram.',
        sourceUrls: [
          'https://gurugramuniversity.ac.in/aboutUniversity/about.php',
          'https://gurugramuniversity.ac.in/academics/facultiesDepartments/scienceTechnology/dean.php',
          'https://gurugramuniversity.ac.in/academics/facultiesDepartments/managementCommerce/dean.php',
          'https://gurugramuniversity.ac.in/academics/facultiesDepartments/lawHumanities/dean.php',
          'https://gurugramuniversity.ac.in/academics/facultiesDepartments/lifeSciences/dean.php',
          'https://gurugramuniversity.ac.in/academics/facultiesDepartments/socialsciencesEducation/dean.php',
        ],
      },
      {
        questionEn: 'Which B.Tech specialisations are listed by Gurugram University’s Department of Engineering and Technology?',
        answerEn:
          'The Department of Engineering and Technology lists AICTE-approved B.Tech programmes in Artificial Intelligence, Internet of Things, Cyber Security, and Electronics Engineering (VLSI).',
        sourceUrls: [
          'https://gurugramuniversity.ac.in/academics/facultiesDepartments/scienceTechnology/engg/about.php',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['gurugram-university', 'mdi-gurgaon', 'bml-munjal-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-mdi-gurgaon',
      'bml-munjal-university-gurugram-admission-guide',
      'study-in-india-programme-explained',
    ],
    sources: [
      { label: 'Gurugram University — Overview & Admission Notices', url: 'https://gurugramuniversity.ac.in/aboutUniversity/about.php' },
      { label: 'Gurugram University — Faculty of Science & Technology', url: 'https://gurugramuniversity.ac.in/academics/facultiesDepartments/scienceTechnology/dean.php' },
      { label: 'Gurugram University — Department of Engineering & Technology', url: 'https://gurugramuniversity.ac.in/academics/facultiesDepartments/scienceTechnology/engg/about.php' },
      { label: 'Gurugram University — Faculty of Commerce & Management', url: 'https://gurugramuniversity.ac.in/academics/facultiesDepartments/managementCommerce/dean.php' },
      { label: 'Gurugram University — Faculty of Law & Humanities', url: 'https://gurugramuniversity.ac.in/academics/facultiesDepartments/lawHumanities/dean.php' },
      { label: 'Gurugram University — Faculty of Life Sciences', url: 'https://gurugramuniversity.ac.in/academics/facultiesDepartments/lifeSciences/dean.php' },
      { label: 'Gurugram University — Faculty of Social Sciences & Education', url: 'https://gurugramuniversity.ac.in/academics/facultiesDepartments/socialsciencesEducation/dean.php' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Gurugram University admission guide',
      'Gurugram University faculties B.Tech B.Pharm LLB MBA',
      'Gurugram University Sector 51 Sector 87 Haryana',
    ],
  },

  // ── 14. India — BML Munjal University (Gurugram, Haryana) ────────────────
  {
    slug: 'bml-munjal-university-gurugram-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'BML Munjal University Gurugram Admission Guide',
    descriptionEn:
      'BML Munjal University (BMU, Gurugram): 4 schools, B.Tech/BMU-SAT, BCI-accredited BA LLB (CLAT/CUET/SAT), MBA (CAT/GMAT/XAT/CMAT/GRE/NMAT), and international fees.',
    readMinutes: 6,
    keyFacts: [
      {
        label: 'Status & campus',
        value: 'Private university launched in 2014 under Haryana Private Universities Act (2014); 67th Milestone, NH 48, Kapriwas, Gurugram, Haryana – 122413',
      },
      {
        label: 'Four schools',
        value: 'School of Engineering & Technology (SoET), School of Management (SoM), School of Law (SoL), and School of Liberal Studies (SoLS)',
      },
      {
        label: 'Accepted entrance tests',
        value: 'MBA: CAT/NMAT/GMAT/CMAT/XAT/GRE or BMU-MAT (+ PI & Case Discussion); BA LLB (Hons): CLAT/BMU-SAT/SAT/CUET (+ Faculty Interaction); B.Tech: standardised test or BMU-SAT',
      },
      {
        label: 'International admissions',
        value: 'Open until August 2027 via online application + AI interview/test/FI/PI; 2027–28 INR & USD fee tables published (internationaladmissions@bmu.edu.in)',
      },
    ],
    sections: [
      {
        headingEn: 'Four academic schools, Gurugram campus, and undergraduate and postgraduate scope',
        bodyEn:
          'Launched in **2014** by the promoters of the Hero Group under the **Haryana Private Universities Act (2014)**, **BML Munjal University (BMU)** operates at **67th Milestone, NH 48, Kapriwas, Gurugram, Haryana – 122413**.\n\n- **Four academic schools:** Programmes run across the **School of Engineering & Technology** (**B.Tech** in Computer Science & Engineering, Mechanical Engineering, and Electronics & Computer Engineering, plus B.Tech for Working Professionals), the **School of Management** (**BBA / BBA (Hons)**, **Integrated BBA-MBA**, **B.Com (Hons)**, **Portfolio-First MBA**, Executive MBA, and Online MBA), the **School of Law** (BCI-accredited 5-year integrated **BA LLB (Hons)** and **BBA LLB (Hons)** plus 3-year **LLB**), and the **School of Liberal Studies** (**BA (Hons)** in Sociology, Psychology, Economics, Literature, and History plus **MA Public Policy**), alongside **PhD** research programmes.',
        sourceUrls: [
          'https://www.bmu.edu.in/university/overview/',
          'https://www.bmu.edu.in/schools/',
          'https://www.bmu.edu.in/courses/',
          'https://www.bmu.edu.in/courses/mba/',
          'https://www.bmu.edu.in/courses/ba-llb/',
          'https://www.bmu.edu.in/contact-us/',
        ],
      },
      {
        headingEn: 'Entrance tests, selection interviews, and international admission structure',
        bodyEn:
          'Admission criteria at BMU are programme-specific and combine online applications, standardised or BMU-administered tests, and interviews:\n\n- **B.Tech process:** Applicants submit the online application, certificates, and application fee; shortlisted candidates attend counselling, and candidates who have not appeared in a standardised test sit the **BMU-SAT**. Provisional offers are available to Class 12 candidates pending final results.\n- **BA LLB (Hons) process:** Eligibility requires **10+2 (or equivalent) with at least 45% marks**, a score from **CLAT**, **BMU-SAT**, **SAT**, or **CUET**, and a **Faculty Interaction**.\n- **MBA process:** Eligibility requires a bachelor’s degree in any discipline with **50% or more**. BMU accepts **CAT, NMAT, GMAT, CMAT, XAT, GRE, or BMU-MAT** (application fee **INR 2,000**; applicants awaiting scores or final-year graduation results may apply and add test scores later), followed by a **Personal Interview (PI) including a Case Discussion**.\n- **International admissions:** International applications remain open until **August 2027** (UG candidates may apply with Class 10 results and submit Class 12 results when available; final-year PG candidates may also apply), followed by programme-dependent AI interview, test, Faculty Interaction, and Personal Interview stages. The **2027–28** international fee schedule lists a non-refundable one-time registration fee (**INR 35,000**) and refundable security deposit (**INR 25,000**) alongside multi-year INR/USD tuition schedules.\n\nThis guide provides general educational information — confirm current entrance-exam cutoffs, scholarship rules, and fee schedules directly on bmu.edu.in (admissions@bmu.edu.in, toll-free 1800-103-6888).',
        sourceUrls: [
          'https://www.bmu.edu.in/courses/b-tech/b-tech-admissions-process/',
          'https://www.bmu.edu.in/courses/mba/',
          'https://www.bmu.edu.in/courses/mba/mba-admission-process/',
          'https://www.bmu.edu.in/courses/ba-llb/',
          'https://www.bmu.edu.in/admission/international-admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance exams does BML Munjal University accept for MBA admission?',
        answerEn:
          'BMU accepts CAT, NMAT, GMAT, CMAT, XAT, GRE, or BMU-MAT scores for its 2-year MBA (requiring a bachelor’s degree with 50%+ marks and a INR 2,000 application fee), followed by a Personal Interview including a Case Discussion.',
        sourceUrls: [
          'https://www.bmu.edu.in/courses/mba/',
          'https://www.bmu.edu.in/courses/mba/mba-admission-process/',
        ],
      },
      {
        questionEn: 'Which entrance tests are accepted for the 5-year BA LLB (Hons) at BMU?',
        answerEn:
          'For its BCI-accredited 5-year BA LLB (Hons) programme (10+2 with at least 45%), BMU accepts CLAT, BMU-SAT, SAT, or CUET scores combined with a Faculty Interaction.',
        sourceUrls: ['https://www.bmu.edu.in/courses/ba-llb/'],
      },
    ],
    relatedExamSlugs: ['cat', 'gmat', 'cmat', 'xat', 'gre', 'clat', 'cuet-ug', 'sat'],
    relatedCollegeSlugs: ['bml-munjal-university', 'mdi-gurgaon', 'gurugram-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-mdi-gurgaon',
      'gurugram-university-admission-guide',
      'clat-eligibility-and-exam-pattern',
    ],
    sources: [
      { label: 'BML Munjal University — Overview (Launched 2014)', url: 'https://www.bmu.edu.in/university/overview/' },
      { label: 'BML Munjal University — Four Academic Schools', url: 'https://www.bmu.edu.in/schools/' },
      { label: 'BML Munjal University — Programmes Offered', url: 'https://www.bmu.edu.in/courses/' },
      { label: 'BML Munjal University — B.Tech Admissions Process', url: 'https://www.bmu.edu.in/courses/b-tech/b-tech-admissions-process/' },
      { label: 'BML Munjal University — MBA Overview', url: 'https://www.bmu.edu.in/courses/mba/' },
      { label: 'BML Munjal University — MBA Admissions Process', url: 'https://www.bmu.edu.in/courses/mba/mba-admission-process/' },
      { label: 'BML Munjal University — BA LLB (Hons) Overview & Entrance Exams', url: 'https://www.bmu.edu.in/courses/ba-llb/' },
      { label: 'BML Munjal University — International Admissions', url: 'https://www.bmu.edu.in/admission/international-admissions/' },
      { label: 'BML Munjal University — Contact & Gurugram Campus Address', url: 'https://www.bmu.edu.in/contact-us/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'BML Munjal University Gurugram admission guide',
      'BMU MBA CAT GMAT XAT CMAT BMU-MAT',
      'BMU BA LLB CLAT CUET B.Tech BMU-SAT',
    ],
  },

  // ── 15. India — Jiwaji University, Gwalior (Madhya Pradesh) ──────────────
  {
    slug: 'jiwaji-university-gwalior-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Jiwaji University Gwalior Admission Guide',
    descriptionEn:
      'Jiwaji University, Gwalior (est. 1964, NAAC A++): 225+ acre campus, 14 faculties, 401 affiliated colleges across 8 MP districts, and Samarth/MP admission notices.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Establishment & campus',
        value: 'Established May 23, 1964 under M.P. Govt. Ordinance No. 15 of 1963; 225+ acre campus at Naulakha Parade Ground, Gwalior, Madhya Pradesh',
      },
      {
        label: 'Accreditation & jurisdiction',
        value: 'NAAC Accredited A++ Grade University; affiliates 401 Government, Government-aided, and Private colleges across 8 Madhya Pradesh districts',
      },
      {
        label: 'Academic faculties',
        value: '14 faculties spanning Arts, Commerce, Education, Engineering, Engineering Science, Home Science, Law, Life Science, Management, Nonformal Education, Physical Education, Science, Social Science, and Technology',
      },
      {
        label: 'Helpdesk & portals',
        value: 'jiwaji.edu · studenthelpcentre@jiwaji.edu · toll-free 1800-233-1964 (linked with MP Higher Education & Samarth portals)',
      },
    ],
    sections: [
      {
        headingEn: '1964 state university charter, NAAC A++ status, and 14 academic faculties',
        bodyEn:
          '**Jiwaji University, Gwalior** came into existence on **May 23, 1964** through **Madhya Pradesh Government Ordinance No. 15 of 1963**, with its foundation stone laid on December 11, 1964 on a campus of **over 225 acres** at Naulakha Parade Ground in **Gwalior**. On its accreditation page, Jiwaji University records **NAAC Accredited A++ Grade University** status.\n\n- **Eight-district territorial jurisdiction:** Expanding from 25 colleges at inception to **401 Government, Government-aided, and Private affiliated colleges**, Jiwaji University serves **Gwalior, Bhind, Morena, Sheopur Kalan, Datia, Shivpuri, Guna, and Ashoknagar** across medical, engineering, science, education, nursing, management, arts, and commerce disciplines.\n- **Fourteen campus faculties:** University academic governance encompasses **14 faculties**: Arts, Commerce, Education, Engineering, Engineering Science, Home Science, Law, Life Science, Management, Nonformal Education, Physical Education, Science, Social Science, and Technology, supported by an Incubation Centre, Central Instrumentation Facility, hostels, and NEP-aligned UG/PG syllabi.',
        sourceUrls: [
          'https://jiwaji.edu/About/About-Us',
          'https://jiwaji.edu/About/accreditation-or-ranking',
          'https://jiwaji.edu/About/Vision-and-Mission',
        ],
      },
      {
        headingEn: 'Navigating 2026–27 admission notifications, Samarth portal, and NEP syllabi',
        bodyEn:
          'Admissions to Jiwaji University campus faculties and departments and affiliated colleges follow the annual **Admission Notification** and **Admission Rules** (including separate paramedical admission notices) published under **Admissions & Fee** on **jiwaji.edu**.\n\n- **Online application & academic compliance:** Prospective applicants use Jiwaji University’s **Apply Online / Samarth** and **MP Higher Education** links, register an **Academic Bank of Credits (ABCID)** / **National Academic Depository (NAD)** profile as required under **NEP** UG and PG ordinances, and verify course-specific contact persons listed on the university website.\n- **Enquiries & verification:** General admission and student queries can be directed to **studenthelpcentre@jiwaji.edu** or the university toll-free helpline **1800-233-1964**.\n\nThis guide provides general educational information — verify active seat intake, entrance or merit selection rules, and annual fee structures directly in the current Admission Rules on jiwaji.edu.',
        sourceUrls: [
          'https://jiwaji.edu/About/About-Us',
          'https://jiwaji.edu/About/accreditation-or-ranking',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Madhya Pradesh districts fall under Jiwaji University’s affiliating jurisdiction?',
        answerEn:
          'Jiwaji University’s territorial jurisdiction covers eight Madhya Pradesh districts: Gwalior, Bhind, Morena, Sheopur Kalan, Datia, Shivpuri, Guna, and Ashoknagar, encompassing 401 affiliated colleges.',
        sourceUrls: ['https://jiwaji.edu/About/About-Us'],
      },
      {
        questionEn: 'What NAAC accreditation grade is published on Jiwaji University’s official site?',
        answerEn:
          'Jiwaji University’s official Accreditation or Ranking page records NAAC Accredited A++ Grade University status.',
        sourceUrls: ['https://jiwaji.edu/About/accreditation-or-ranking'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['jiwaji-university-gwalior', 'iiitm-gwalior', 'lnipe-gwalior'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iiitm-gwalior',
      'lnipe-gwalior-admission-guide',
      'study-in-india-programme-explained',
    ],
    sources: [
      { label: 'Jiwaji University, Gwalior — About Us (Est. May 23, 1964)', url: 'https://jiwaji.edu/About/About-Us' },
      { label: 'Jiwaji University, Gwalior — Accreditation (NAAC A++) & Student Help Centre', url: 'https://jiwaji.edu/About/accreditation-or-ranking' },
      { label: 'Jiwaji University, Gwalior — Vision, Mission & Institute Development Plan', url: 'https://jiwaji.edu/About/Vision-and-Mission' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Jiwaji University Gwalior admission guide',
      'Jiwaji University NAAC A++ 14 faculties',
      'Jiwaji University Madhya Pradesh Samarth admission',
    ],
  },

  // ── 16. India — LNIPE Gwalior (Madhya Pradesh) ───────────────────────────
  {
    slug: 'lnipe-gwalior-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'LNIPE Gwalior Admission Guide',
    descriptionEn:
      'Lakshmibai National Institute of Physical Education (LNIPE Gwalior): Deemed University (est. 1957), CUET UG/PG B.P.Ed./M.P.Ed./M.S.M., physical fitness & skill tests.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Status & campus',
        value: 'Deemed to be University (Section 3 UGC Act 1995; Section 12B 2018) under Ministry of Youth Affairs & Sports, Govt. of India; est. Aug 1957; 153-acre residential campus at Shakti Nagar, Mela Road, Gwalior – 474002',
      },
      {
        label: 'Seven departments',
        value: 'Physical Education Pedagogy; Kinesiology & Sports Biomechanics; Exercise Physiology; Health Sciences; Sports Psychology; Sports Management & Coaching; Yogic Sciences',
      },
      {
        label: 'CUET & physical tests',
        value: 'CUET UG (4-year integrated B.P.Ed.) and CUET PG (M.P.Ed., M.S.M.) combined with LNIPE Physical Fitness Test, Sports Skill Proficiency Test, and multi-phase counselling',
      },
      {
        label: 'Admissions helpline',
        value: 'lnipe.edu.in · Admission queries: +91-7512440911 (dedicated Foreign Students / PIO / NRI admission notice also published)',
      },
    ],
    sections: [
      {
        headingEn: '1957 national heritage, 153-acre Gwalior residential campus, and seven departments',
        bodyEn:
          'Established in **August 1957** as Lakshmibai College of Physical Education by the Government of India, **Lakshmibai National Institute of Physical Education (LNIPE), Gwalior** was conferred **Deemed to be University** status under Section 3 of the UGC Act in **1995** (and Section 12B status in **2018**) under the **Department of Sports, Ministry of Youth Affairs & Sports, Government of India**. Its **153-acre residential campus** at **Shakti Nagar, Mela Road, Gwalior – 474002** (paired with its North East Regional Centre in Guwahati) features Olympic-sized swimming pools, synthetic hockey fields, athletic tracks, multipurpose indoor halls, hostels, and the Dr. P.M. Joseph Central Library.\n\n- **Seven academic departments:** Teaching and doctoral research span **Physical Education Pedagogy**, **Kinesiology and Sports Biomechanics**, **Exercise Physiology**, **Health Sciences**, **Sports Psychology**, **Sports Management & Coaching**, and **Yogic Sciences**.\n- **Active degree & diploma structure:** Core NCTE- and UGC-recognised degrees include India’s first four-year integrated **B.P.Ed.**, two-year **M.P.Ed.** (introduced 1963), **Master in Sports Management (M.S.M.)**, **Master of Sports Sciences (M.S.S.)**, **Diploma in Sports Coaching (D.S.C.)**, **PG Diploma in Sports Coaching (P.G.D.S.C.)**, **PG Diploma in Strength & Sports Conditioning (P.G.D.S.S.C.)**, **Ph.D.** programmes, and UGC-approved Open & Distance Learning (ODL). Note: LNIPE’s 2026 admission notice board explicitly posted a discontinuation notice for M.A. Sports Journalism, M.A. Yoga, and PGDFM — always confirm active courses in the current cycle’s Revised Prospectus before applying.',
        sourceUrls: [
          'https://www.lnipe.edu.in/about.php',
          'https://www.lnipe.edu.in/courses.php',
          'https://www.lnipe.edu.in/sp_admission_info.php',
        ],
      },
      {
        headingEn: 'CUET UG/PG admissions, physical fitness & skill tests, and Foreign/PIO/NRI entry',
        bodyEn:
          'LNIPE combines national **CUET** scores (or institute proctored tests for non-CUET tracks) with mandatory practical fitness and sports-skill evaluations at its Gwalior campus.\n\n- **CUET-based programmes:** Admissions to **B.P.Ed.** use **CUET UG**, while **M.P.Ed.** and **M.S.M.** use **CUET PG** (in the 2026 cycle, LNIPE portal registration closed June 18 for B.P.Ed., June 24 for M.P.Ed., and June 30 for M.S.M.), followed by campus **Physical Fitness Tests**, **Sports Skill Proficiency Tests**, merit-list publication, and multi-phase online counselling (including on-spot registration rounds where seats remain).\n- **Non-CUET & coaching diplomas:** **M.S.S.** and **D.N.** courses use LNIPE’s **online (proctor mode) entrance test**, while **D.S.C.**, **P.G.D.S.C.**, and **P.G.D.S.S.C.** follow LNIPE’s published entrance test schedule, written/physical fitness, and sports-skill proficiency assessments.\n- **Foreign Students / PIO / NRI route:** LNIPE publishes a dedicated **Foreign Students / Persons of Indian Origin (PIO) / Non-Resident Indians (NRI)** admission notice covering eligible programmes.\n\nThis guide provides general educational information — verify active CUET subject-paper mappings, medical fitness norms, and revised prospectus schedules directly on lnipe.edu.in (+91-7512440911).',
        sourceUrls: [
          'https://www.lnipe.edu.in/courses.php',
          'https://www.lnipe.edu.in/sp_admission_info.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does LNIPE Gwalior use CUET UG and CUET PG for B.P.Ed. and M.P.Ed. admissions?',
        answerEn:
          'Yes. LNIPE Gwalior invites CUET-based applications for B.P.Ed. (CUET UG) and M.P.Ed. and M.S.M. (CUET PG), followed by campus Physical Fitness Tests, Sports Skill Proficiency Tests, and online counselling.',
        sourceUrls: ['https://www.lnipe.edu.in/sp_admission_info.php'],
      },
      {
        questionEn: 'Does LNIPE Gwalior have a Foreign Students, PIO, and NRI admission category?',
        answerEn:
          'Yes. LNIPE publishes a dedicated Foreign Students / Persons of Indian Origin (PIO) / Non-Resident Indians (NRI) admission notice on its official admission information page (lnipe.edu.in/sp_admission_info.php).',
        sourceUrls: ['https://www.lnipe.edu.in/sp_admission_info.php'],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'cuet-pg'],
    relatedCollegeSlugs: ['lnipe-gwalior', 'iiitm-gwalior', 'jiwaji-university-gwalior'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iiitm-gwalior',
      'jiwaji-university-gwalior-admission-guide',
      'cuet-ug-eligibility-and-exam-pattern',
    ],
    sources: [
      { label: 'LNIPE Gwalior — About LNIPE (Est. August 1957, Deemed University)', url: 'https://www.lnipe.edu.in/about.php' },
      { label: 'LNIPE Gwalior — All Courses & Gwalior Campus Address', url: 'https://www.lnipe.edu.in/courses.php' },
      { label: 'LNIPE Gwalior — Admission Information, CUET Notices & Skill Tests', url: 'https://www.lnipe.edu.in/sp_admission_info.php' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'LNIPE Gwalior admission guide',
      'LNIPE B.P.Ed M.P.Ed CUET physical fitness test',
      'Lakshmibai National Institute of Physical Education Gwalior',
    ],
  },
];
