import type { Guide } from '@/lib/guides';

/**
 * Wave 22A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations):
 *   1. uk-ireland          — Imperial College London President’s PhD Scholarships (London, UK)
 *   2. europe              — University of Helsinki Scholarship Programme (Helsinki, Finland)
 *   3. canada              — Simon Fraser University Undergraduate Scholars Entrance Scholarships (USES) (Burnaby, BC)
 *   4. usa                 — Boston University Presidential Scholarship (Boston, Massachusetts)
 *   5. australia-nz        — University of Wollongong University Excellence Scholarships (Wollongong, NSW)
 *   6. middle-east         — Heriot-Watt University Dubai Undergraduate Merit Scholarship (Dubai, UAE)
 *   7. east-southeast-asia — CUHK Undergraduate Admission Scholarships (Hong Kong SAR)
 *   8. russia              — Skoltech MSc & PhD Scholarship and Stipend (Moscow, Russia)
 *   9. india               — Plaksha University Undergraduate Scholarships & Financial Aid (Mohali, Punjab)
 *
 * Every award value, eligibility criterion, deadline, exclusion, and URL verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true, text/html) official Tier-1 pages on 2026-12-14.
 */
export const WAVE22A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Imperial College London President’s PhD Scholarships ─
  {
    slug: 'imperial-college-london-presidents-phd-scholarships-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Imperial President’s PhD Scholarships Guide',
    descriptionEn:
      'Imperial College London President’s PhD Scholarships: 50 awards, full fees, £27,036 (2027–28) stipend, £2,000 consumables, and 3 deadlines.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Imperial College London, London, United Kingdom' },
      { label: 'Award package (3.5 years)', value: 'Full tuition fees + £27,036/year stipend (2027–28 rate) + £2,000/year consumables (Years 1–3) + ECRI programme' },
      { label: '2027–28 application rounds', value: '2 November 2026 (notify 31 Jan 2027), 11 January 2027 (notify 15 Apr 2027), 1 March 2027 (notify 31 May 2027)' },
      { label: 'Number of awards & nationality', value: '50 scholarships; open to UK and international new PhD applicants (full- or part-time)' },
    ],
    sections: [
      {
        headingEn: 'Full tuition, £27,036 stipend (2027–28), consumables fund, and eligibility rules',
        bodyEn:
          'The **President’s PhD Scholarships** at **Imperial College London** fund **50 new doctoral scholars** for **3.5 years** across full-time and part-time PhD study, with no nationality restrictions (although individual departments may occasionally be unable to support international candidates).\n\n- **Funding package:** Each award covers **full tuition fees**, a living-cost stipend of **£27,036 per annum (2027–28 rate)**, a **£2,000 per annum consumables fund** for the first **3 years** of study, and bespoke cohort development delivered by the **Early Career Researcher Institute (ECRI)**.\n- **Academic criteria:** Applicants must hold (or be predicted to achieve) a **first-class** undergraduate or integrated Master’s degree (or equivalent), or a **distinction** in a standalone Master’s qualification. Candidates with extenuating circumstances may be nominated as a **Department Special Case**, and the College Selection Panel maintains a ring-fenced strategic allocation for **Alternate Pathways** candidates with non-traditional backgrounds.\n- **New applicants only:** Currently registered Imperial PhD students are **not eligible**. For the 2027–28 academic year, funded places must start between **1 August 2027** and **1 November 2027**.',
        sourceUrls: [
          'https://www.imperial.ac.uk/study/fees-and-funding/postgraduate-doctoral/grants-scholarships/presidents-phd/',
        ],
      },
      {
        headingEn: 'Supervisor agreement, 2-page statement format, and three 2026–27 submission rounds',
        bodyEn:
          'There is **no separate scholarship form**. Before applying through Imperial’s online admissions system, you must secure agreement from an eligible Imperial academic supervisor (supervisors may hold only **one** President’s PhD Scholar at a time — check Imperial’s Unavailable Supervisors list).\n\n- **Required application format:** Select the **President’s PhD Scholarship** option in the funding section of the additional questions tab, upload a **2-page personal statement document** (page 1 covering motivations; page 2 presenting your research proposal), and list **two academic referees** (excluding your proposed PhD supervisor; Imperial recommends sharing guidance on gender-neutral they/them referee language).\n- **Two-stage review & three rounds:** Departments shortlist applicants for Faculty allocation and the **College Selection Panel** (Vice-Provost for Research, Director of the Graduate School, and Faculty Vice-Deans for Research). Deadlines close at **23:59 UK time** on **2 November 2026** (notified by **31 January 2027**), **11 January 2027** (notified by **15 April 2027**), and **1 March 2027** (notified by **31 May 2027**). Unsuccessful scholarship candidates are automatically considered for a standard PhD place.\n\nThis guide provides general educational information, not financial or UK immigration advice — verify active departmental funding rules, stipend updates, and UKVI Student route requirements on imperial.ac.uk and gov.uk.',
        sourceUrls: [
          'https://www.imperial.ac.uk/study/fees-and-funding/postgraduate-doctoral/grants-scholarships/presidents-phd/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need a confirmed Imperial supervisor before applying for the President’s PhD Scholarship?',
        answerEn:
          'Yes. Imperial requires applicants to have contacted a supervisor in an academic department who has agreed to supervise the research project before submitting the online PhD application, and each supervisor can supervise only one President’s PhD Scholar at any time.',
        sourceUrls: [
          'https://www.imperial.ac.uk/study/fees-and-funding/postgraduate-doctoral/grants-scholarships/presidents-phd/',
        ],
      },
      {
        questionEn: 'Can I still receive a standard PhD offer if I am not awarded a President’s PhD Scholarship?',
        answerEn:
          'Yes. Imperial states that applicants who are not selected for the President’s PhD Scholarship are automatically considered for a standard PhD place, with any offer conditional on achieving predicted qualifications.',
        sourceUrls: [
          'https://www.imperial.ac.uk/study/fees-and-funding/postgraduate-doctoral/grants-scholarships/presidents-phd/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['imperial-college-london'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-imperial-college-london',
      'edinburgh-global-undergraduate-mathematics-scholarships-guide',
    ],
    sources: [
      {
        label: 'Imperial College London — President’s PhD Scholarships (2027–28 Stipend, Eligibility & Deadlines)',
        url: 'https://www.imperial.ac.uk/study/fees-and-funding/postgraduate-doctoral/grants-scholarships/presidents-phd/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Imperial President PhD Scholarships 2027',
      'Imperial College London PhD funding £27036',
      'UK fully funded PhD scholarship Imperial',
    ],
  },

  // ── 2. Europe — University of Helsinki Scholarship Programme ──────────────
  {
    slug: 'university-of-helsinki-scholarship-programme-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'University of Helsinki Scholarship Programme Guide',
    descriptionEn:
      'University of Helsinki Scholarship Programme (2027): 50% and 100% Master’s tuition fee waivers, 55 ECTS renewal, and Bachelor’s rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Helsinki, Helsinki, Finland' },
      { label: '2027 Master’s waiver tiers', value: '50% or 100% tuition fee waiver (majority are 50%; tuition ranges EUR 13,000–18,000/yr); no living stipend' },
      { label: 'Duration & Year 2 renewal', value: 'Two years; full-time study earning at least 55 ECTS credits per year to continue' },
      { label: 'English Bachelor’s rule', value: 'No entry tuition waivers (EUR 13,000/yr); Year 2–3 Dean’s Award EUR 1,000; progression Master’s waiver by GPA' },
    ],
    sections: [
      {
        headingEn: '50% and 100% Master’s tuition waivers, 55 ECTS progression, and Bachelor’s exclusions',
        bodyEn:
          'The **University of Helsinki Scholarship Programme** is designed specifically for **tuition fee-liable non-EU/EEA and non-Swiss citizens** applying to **English-taught Master’s programmes** (annual fees of **EUR 13,000**, **EUR 15,000**, or **EUR 18,000**, depending on the programme).\n\n- **Two waiver tiers (2027 round):** Admitted Master’s applicants can receive either a **50% tuition fee waiver** or a **100% tuition fee waiver** for **two years** — the University explicitly notes that only a very limited number of waivers are awarded, the **majority are 50% waivers**, and some programmes offer only 50% waivers. Waivers do **not** include living costs, which students must finance independently alongside the compulsory Student Union (**HYY**) fee.\n- **Annual credit check & forfeiture:** Recipients must study full-time and earn **at least 55 ECTS credits per year**; study progress is checked after Year 1 before Year 2 continues. If a recipient’s residence-permit status changes so they are no longer fee-liable, the scholarship ends from the following term (false information or academic misconduct also revokes the award).\n- **English Bachelor’s rule:** There are **no entry tuition fee waivers** for English-language Bachelor’s programmes (**EUR 13,000/year**). However, programmes may grant a **EUR 1,000 Dean’s Award** in Years 2–3, and graduates who finish within target duration qualify for a continuing Master’s waiver (**100%** with minimum GPA **3.8/5**, or **50%** with GPA **3.4–3.7/5**).',
        sourceUrls: [
          'https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/tuition-fees-and-scholarship-programme',
        ],
      },
      {
        headingEn: 'One-form application, Finnish residence-permit liability rules, and 31 August 2027 payment',
        bodyEn:
          'Applicants apply for the **50%** or **100%** tuition waiver inside the **same online application form** used to apply for the Master’s degree — there is no separate portal. Selection is carried out by each Master’s programme based on overall academic assessment, prior performance, motivation, grant-application grounds, and strategic goals.\n\n- **Acceptance & registration:** Waiver outcomes arrive inside the official acceptance email (which also serves as documentation for Finnish residence-permit applications). Recipients must formally accept the **scholarship agreement**; 100% waiver holders register after accepting the agreement, while 50% waiver holders must also pay the remaining tuition share by **31 August 2027** (the first-year tuition payment due date, with the second academic year due **31 August**).\n- **December 2024 statutory liability rules:** Under Finland’s Universities Act amendments effective **1 December 2024**, a Type A continuous residence permit exempts a student from tuition **only** if their first Finnish residence permit was **not** granted for studying (and exemption documents must be valid on **1 August 2027**). Fee-exempt students cannot apply for the Scholarship Programme.\n\nThis guide provides general educational information, not financial or Finnish immigration advice — verify active programme fees, residence-permit financial thresholds, and application deadlines on helsinki.fi and migri.fi.',
        sourceUrls: [
          'https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/tuition-fees-and-scholarship-programme',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of Helsinki Scholarship Programme cover living expenses in Finland?',
        answerEn:
          'No. For the 2027 application round, the University of Helsinki Scholarship Programme consists strictly of 50% or 100% tuition fee waivers (with the majority being 50% waivers), and recipients must cover their own rent, meals, insurance, HYY Student Union fee, and living costs.',
        sourceUrls: [
          'https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/tuition-fees-and-scholarship-programme',
        ],
      },
      {
        questionEn: 'Are tuition fee waivers offered for English-taught Bachelor’s degrees at the University of Helsinki?',
        answerEn:
          'No entry tuition waivers are available for English-taught Bachelor’s programmes (EUR 13,000/year). Instead, continuing Bachelor’s students may earn a EUR 1,000 Dean’s Award in Years 2–3, and fee-liable graduates who finish on time qualify for a 100% (GPA 3.8+/5) or 50% (GPA 3.4–3.7/5) waiver if progressing to an eligible Helsinki Master’s degree.',
        sourceUrls: [
          'https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/tuition-fees-and-scholarship-programme',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-helsinki'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-helsinki',
      'epfl-master-excellence-fellowships-guide',
    ],
    sources: [
      {
        label: 'University of Helsinki — Tuition Fees and Scholarship Programme (2027 Round & Exemption Rules)',
        url: 'https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/tuition-fees-and-scholarship-programme',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'University of Helsinki Scholarship Programme 2027',
      'Finland Master tuition fee waiver 50 100 percent',
      'Helsinki 55 ECTS scholarship renewal',
    ],
  },

  // ── 3. Canada — Simon Fraser University USES Entrance Scholarships ───────
  {
    slug: 'simon-fraser-university-uses-entrance-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'SFU Undergraduate Scholars Entrance Scholarships',
    descriptionEn:
      'Simon Fraser University USES (Fall 2027): CAD 20,000–60,000 domestic & CAD 140,000 international awards, 90%/31 IB floor, and Dec 20 deadline.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Simon Fraser University (SFU), Burnaby / Surrey / Vancouver, BC, Canada' },
      { label: 'Flagship award values', value: 'Domestic: CAD 20,000–60,000 (standard USES CAD 40,000 = 8 × CAD 5,000); International: CAD 140,000 (8 × CAD 17,500)' },
      { label: 'Optional living supplement', value: 'In limited cases, an additional CAD 8,000/term living allowance for demonstrated financial need' },
      { label: 'Fall 2027 deadlines', value: 'Application extended to 20 December 2026 (11:59 pm PCT); references & admission To-Do items due 31 January 2027' },
    ],
    sections: [
      {
        headingEn: 'CAD 40,000 domestic vs. CAD 140,000 international USES awards and 90% / 31 IB floor',
        bodyEn:
          '**Simon Fraser University’s Undergraduate Scholars Entrance Scholarships (USES)** make up the majority of SFU’s over **150 annual entrance scholarships** for incoming **Fall** high-school applicants, open to both **Canadian citizens/permanent residents** and **international students**.\n\n- **Canadian & Permanent Resident awards:** One complete USES application automatically covers multiple domestic tiers paid across **8 instalments**: **CAD 20,000** (8 × CAD 2,500, Surrey Close to Home), the standard **CAD 40,000** Undergraduate Scholars Entrance Scholarship (8 × CAD 5,000, alongside faculty-specific CAD 40,000 Computing Science awards), **CAD 50,000** (8 × CAD 6,250, Sustainable Energy Engineering), and **CAD 60,000** (8 × CAD 7,500).\n- **International student award:** The **International Undergraduate Scholars Entrance Scholarship** provides **CAD 140,000** paid in **8 × CAD 17,500** instalments. In limited cases, both the standard domestic USES and the international USES may also include an extra **CAD 8,000 per term living allowance** for exceptionally talented applicants with demonstrated financial need.\n- **Minimum eligibility floor:** Applicants must apply to SFU for the **Fall term**, be graduating high school (or have graduated the previous year with **no post-secondary coursework**), and hold a minimum **90% admission average** or **31 IB points** (excluding bonus points) in required primary-program courses as of **31 January 2027**.',
        sourceUrls: [
          'https://www.sfu.ca/students/financial-aid/entrance/highschool.html',
          'https://www.sfu.ca/students/financial-aid/entrance/highschool/uses.html',
        ],
      },
      {
        headingEn: '20 December 2026 extended deadline, 500-word essay, and two direct referee links',
        bodyEn:
          'You must submit your SFU admission application **first** to receive your **SFU student number**, which unlocks the separate USES scholarship application.\n\n- **Fall 2027 timeline:** Applications opened **1 October 2026** and the submission deadline was extended to **20 December 2026 (11:59 pm PCT)**. Supporting documents — including **two completed references** and every admission item on your Student Centre To-Do List so your status reads **“Complete”** — are due **31 January 2027 (11:59 pm PCT)**. Reviews run **February–March 2027**, with winners announced **mid-March to May 2027**.\n- **Application components:** The form requires up to **5 extracurricular activities/achievements**, a **500-word personal essay**, an optional financial-circumstances section, and contact details for **two referees** (one **Academic Reference** such as a teacher, counsellor, principal, or IB Coordinator, and one supervisory **Community Involvement Reference** — never a peer or family member). SFU emails referees an online link directly after submission.\n\nThis guide provides general educational information, not financial or Canadian immigration advice — verify active USES recipient regulations, renewal CGPA rules, and IRCC study-permit proof-of-funds rules on sfu.ca and canada.ca.',
        sourceUrls: [
          'https://www.sfu.ca/students/financial-aid/entrance/highschool/uses.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much is the SFU International Undergraduate Scholars Entrance Scholarship worth?',
        answerEn:
          'For Fall 2027, SFU publishes the International Undergraduate Scholars Entrance Scholarship at CAD 140,000 paid across 8 instalments of CAD 17,500, with a limited optional CAD 8,000/term living allowance available in cases of demonstrated financial need.',
        sourceUrls: [
          'https://www.sfu.ca/students/financial-aid/entrance/highschool/uses.html',
        ],
      },
      {
        questionEn: 'Are my referees required to upload letters before the December 20 USES deadline?',
        answerEn:
          'No. You enter your two referees’ contact details when submitting your USES form by 20 December 2026 (11:59 pm PCT); SFU emails them online reference links directly, and both completed references (plus all Student Centre admission To-Do items) are due by 31 January 2027 (11:59 pm PCT).',
        sourceUrls: [
          'https://www.sfu.ca/students/financial-aid/entrance/highschool/uses.html',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test'],
    relatedCollegeSlugs: ['simon-fraser-university'],
    relatedGuideSlugs: [
      'simon-fraser-university-admission-guide',
      'queens-university-major-admission-awards-guide',
    ],
    sources: [
      {
        label: 'Simon Fraser University — Undergraduate Scholars Entrance Scholarships (USES, Fall 2027)',
        url: 'https://www.sfu.ca/students/financial-aid/entrance/highschool/uses.html',
      },
      {
        label: 'Simon Fraser University — High School Entrance Financial Aid Overview',
        url: 'https://www.sfu.ca/students/financial-aid/entrance/highschool.html',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'SFU USES scholarship 2027',
      'Simon Fraser University CAD 140000 international scholarship',
      'SFU Undergraduate Scholars Entrance Scholarships deadline',
    ],
  },

  // ── 4. USA — Boston University Presidential Scholarship ──────────────────
  {
    slug: 'boston-university-presidential-scholarship-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'Boston University Presidential Scholarship Guide',
    descriptionEn:
      'Boston University Presidential Scholarship: half-tuition merit award renewable for 4 years, no extra essays, and 1 December deadline.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Boston University (Board of Admissions), Boston, Massachusetts, USA' },
      { label: 'Award value & renewal', value: 'Half-tuition merit scholarship, renewable for up to four years of undergraduate study at BU' },
      { label: 'Published 2026–27 tuition baseline', value: 'USD 73,024 standard undergraduate tuition (billed total USD 95,334 incl. housing, food & fees)' },
      { label: 'Consideration deadline', value: '1 December (submit admission application and supporting credentials; no extra essays or forms)' },
    ],
    sections: [
      {
        headingEn: 'Half-tuition merit award, four-year renewal, and 2026–27 tuition context',
        bodyEn:
          'The **Presidential Scholarship** is one of **Boston University’s** flagship first-year merit awards administered by the **Board of Admissions** for incoming undergraduates who combine exceptional academic achievement with school and community leadership.\n\n- **Half-tuition coverage:** Recipients receive a **half-tuition scholarship** that is **renewable for up to four years** of undergraduate study at Boston University. Because BU prices the award as a percentage of tuition rather than a flat dollar grant, its dollar value scales directly with standard undergraduate tuition — published at **USD 73,024** for the **2026/2027 academic year**.\n- **Remaining billed expenses:** Tuition coverage does **not** automatically cover BU’s remaining billed expenses, which BU estimates for 2026/2027 at **USD 13,170** for housing, **USD 7,570** for food, and **USD 1,570** in mandatory fees (total estimated billed expenses of **USD 95,334** before books and personal costs).\n- **Need-based context:** Domestic students with financial need are separately covered under BU’s commitment to meet **100% of demonstrated need for domestic students** (backed by **BU Scholarship Assurance**, guaranteeing need-based aid is not reduced across undergraduate years); verify international aid rules directly on bu.edu.',
        sourceUrls: [
          'https://www.bu.edu/admissions/tuition-aid/scholarships-financial-aid/first-year-merit/presidential/',
          'https://www.bu.edu/admissions/tuition-aid/tuition/',
        ],
      },
      {
        headingEn: 'Automatic review by 1 December — no extra essays or separate application',
        bodyEn:
          'Consideration for the **Presidential Scholarship** requires **no additional essays or scholarship forms**.\n\n- **Strict 1 December cutoff:** First-year applicants who wish to be considered for the Presidential Scholarship must submit their complete Boston University admission application **and all supporting credentials by December 1**.\n- **Merit selection basis:** The Board of Admissions awards the Presidential Scholarship to incoming first-year students demonstrating exceptional academic achievement and leadership in their schools and communities.\n\nThis guide provides general educational information, not financial or U.S. immigration advice — confirm active merit renewal criteria, 2027–28 tuition adjustments, and F-1 financial-certification requirements on bu.edu and travel.state.gov.',
        sourceUrls: [
          'https://www.bu.edu/admissions/tuition-aid/scholarships-financial-aid/first-year-merit/presidential/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need to write an extra essay to apply for the Boston University Presidential Scholarship?',
        answerEn:
          'No. Boston University states that no additional essays or application forms are required for the Presidential Scholarship — you simply submit your admission application and all supporting credentials by December 1.',
        sourceUrls: [
          'https://www.bu.edu/admissions/tuition-aid/scholarships-financial-aid/first-year-merit/presidential/',
        ],
      },
      {
        questionEn: 'How long can a student hold the Boston University Presidential Scholarship?',
        answerEn:
          'The Presidential Scholarship is a half-tuition merit award renewable for up to four years of undergraduate study at Boston University. Verify annual academic renewal policies directly on bu.edu.',
        sourceUrls: [
          'https://www.bu.edu/admissions/tuition-aid/scholarships-financial-aid/first-year-merit/presidential/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['boston-university'],
    relatedGuideSlugs: [
      'how-to-get-into-boston-university',
      'stanford-knight-hennessy-scholars-guide',
    ],
    sources: [
      {
        label: 'Boston University Admissions — Presidential Scholarship (Half-Tuition Award & 1 December Deadline)',
        url: 'https://www.bu.edu/admissions/tuition-aid/scholarships-financial-aid/first-year-merit/presidential/',
      },
      {
        label: 'Boston University Admissions — 2026/2027 Tuition & Cost of Attendance',
        url: 'https://www.bu.edu/admissions/tuition-aid/tuition/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Boston University Presidential Scholarship',
      'BU half tuition merit scholarship December 1',
      'Boston University undergraduate merit aid 2027',
    ],
  },

  // ── 5. Australia & NZ — University of Wollongong University Excellence ───
  {
    slug: 'university-of-wollongong-excellence-scholarships-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'UOW University Excellence Scholarships Guide',
    descriptionEn:
      'University of Wollongong University Excellence Scholarships (2027): unlimited automatic 30% tuition reduction, WAM 50 rule, and exclusions.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Wollongong (UOW), Wollongong / Australian campuses, Australia' },
      { label: 'Award value & availability', value: '30% tuition fee reduction for minimum course duration; unlimited number of awards' },
      { label: 'Application & commencement', value: 'Automatic assessment with admission application (no separate form); 2027 commencement listed' },
      { label: 'Continuation requirement', value: 'Full-time international enrolment at an Australian campus and minimum cumulative WAM of 50' },
    ],
    sections: [
      {
        headingEn: 'Automatic 30% tuition reduction, unlimited awards, and excluded undergraduate degrees',
        bodyEn:
          'The **University of Wollongong (UOW) University Excellence Scholarships** provide an **unlimited** number of **30% tuition fee reductions** for **full-time international undergraduate students** commencing an eligible degree at an **Australian UOW campus** (UOW’s summary table lists **2027 commencement**; note UOW’s eligibility text still references 2026 wording, so confirm active 2027 commencement terms in your offer letter).\n\n- **Automatic consideration:** **No separate scholarship application is required** — UOW automatically assesses every international applicant when reviewing their course admission file, and the reduction applies across the **minimum duration** of the eligible course.\n- **Accepted academic pathways:** Candidates must demonstrate strong results in **Australian Year 12 (ATAR)** or an approved international senior secondary equivalent, a recognised **Foundation Studies** programme approved for direct UOW entry, an approved **Diploma / credit-transfer pathway** from a partner institution, or prior recognised tertiary study.\n- **Excluded degrees (important):** The following courses — and **any double degree** containing one of them — are **ineligible**: **Bachelor of Nutrition and Dietetics**, **Bachelor of Exercise Science and Rehabilitation**, **Bachelor of Nutrition Science**, **Bachelor of Exercise Science**, **Bachelor of Education (Primary, Secondary, Early Years)**, **Bachelor of Social Work**, **Bachelor of Psychological Science** (and Honours), **Bachelor of Arts (Psychology)**, and **Bachelor of Psychology (Honours)**.',
        sourceUrls: [
          'https://www.uow.edu.au/study/scholarships/international/university-excellence-scholarships/',
        ],
      },
      {
        headingEn: 'WAM 50 renewal, non-stacking rule, course-transfer caveat, and 4-month lead time',
        bodyEn:
          'Keeping the 30% reduction through graduation depends on staying compliant with UOW’s enrolment, non-stacking, and progression conditions.\n\n- **Continuation & transfer rules:** Recipients must study **full-time** and maintain a minimum cumulative **Weighted Average Mark (WAM) of 50**. Students who **transfer courses** are **not guaranteed** continuation — eligibility is reassessed under the rules of the destination course.\n- **No tuition-discount stacking:** Recipients must not hold any other scholarship, sponsorship, bursary, or tuition discount for the same course (external or institutional **stipend** scholarships are explicitly excluded from this ban).\n- **Recommended application lead time:** For Bachelor coursework degrees, UOW recommends applying **no later than 4 months before your preferred intake** to allow time for assessment, offer acceptance, and student visa processing.\n\nThis guide provides general educational information, not financial or Australian immigration advice — confirm active 2027 scholarship terms, tuition rates, and Subclass 500 visa rules on uow.edu.au and immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.uow.edu.au/study/scholarships/international/university-excellence-scholarships/',
          'https://www.uow.edu.au/study/international/apply/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is there a cap on the number of UOW University Excellence Scholarships awarded each year?',
        answerEn:
          'No. UOW lists the number of University Excellence Scholarships available as unlimited, and eligible international full-time undergraduate applicants are assessed automatically without a separate scholarship application.',
        sourceUrls: [
          'https://www.uow.edu.au/study/scholarships/international/university-excellence-scholarships/',
        ],
      },
      {
        questionEn: 'Can I receive the UOW University Excellence Scholarship for Psychology, Education, or Social Work?',
        answerEn:
          'No. UOW explicitly excludes Psychology, Education (Primary, Secondary, Early Years), Social Work, Nutrition/Dietetics, and Exercise Science undergraduate degrees — as well as any double degree including one of those programmes — from the 30% University Excellence Scholarship.',
        sourceUrls: [
          'https://www.uow.edu.au/study/scholarships/international/university-excellence-scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-wollongong'],
    relatedGuideSlugs: [
      'university-of-wollongong-admission-guide',
      'swinburne-international-scholarships-guide',
    ],
    sources: [
      {
        label: 'University of Wollongong — University Excellence Scholarships (30% Reduction & Eligibility)',
        url: 'https://www.uow.edu.au/study/scholarships/international/university-excellence-scholarships/',
      },
      {
        label: 'University of Wollongong — Applying as an International Student (Timelines)',
        url: 'https://www.uow.edu.au/study/international/apply/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'UOW University Excellence Scholarship 30 percent',
      'University of Wollongong international undergraduate scholarship 2027',
      'Wollongong automatic tuition discount WAM 50',
    ],
  },

  // ── 6. Middle East — Heriot-Watt University Dubai Undergraduate Merit ────
  {
    slug: 'heriot-watt-university-dubai-undergraduate-merit-scholarship-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Heriot-Watt Dubai Undergraduate Merit Scholarship',
    descriptionEn:
      'Heriot-Watt University Dubai Undergraduate Merit Scholarship: 30%, 40%, and 50% first-year tuition tiers across CBSE, IB, A-Levels & more.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Heriot-Watt University Dubai, Dubai Knowledge Park, UAE' },
      { label: 'Published scholarship tiers', value: '30%, 40%, or 50% of net first-year tuition (all undergraduate schools; inclusive of 5% UAE VAT)' },
      { label: 'Key grade thresholds', value: 'CBSE/FBISE: 80%/85%/90%+; IB: 28–32 / 33–36 / 37+; A-Levels: BBB / ABB / AAB; AHSD: 85%/90%/95%' },
      { label: 'How to claim & continuation', value: 'Apply for your programme and pay tuition deposit; Direct Entry Merit requires minimum Grade C each year' },
    ],
    sections: [
      {
        headingEn: 'Published 30%, 40%, and 50% merit bands across international high-school curricula',
        bodyEn:
          '**Heriot-Watt University Dubai’s Undergraduate Merit Scholarship** applies across **all full-time undergraduate programmes** (all Heriot-Watt schools) at the **Dubai Knowledge Park** campus. The award is calculated on the **net first-year tuition fee** (after deducting any other scholarships or discounts), distributed equally across annual instalments, and **inclusive of 5% UAE VAT**.\n\n- **CBSE (Class 12) & FBISE HSSC:** **30%** for **80%–84.9%**, **40%** for **85%–89.9%**, and **50%** for **90% and above**.\n- **International Baccalaureate (IB) & GCE A-Levels:** IB **28–32** (**30%**), **33–36** (**40%**), **37 and above** (**50%**); A-Levels **BBB / 120 UCAS points** (**30%**), **ABB / 128 points** (**40%**), **AAB / 136 points** (**50%**); AS Levels **AAAA** (**30%**).\n- **Other published international boards:** American High School Diploma (**85% / 90% / 95%**), Tawjihiyya / Ministry equivalents, Iranian High School Diploma, and Chinese Senior National High School Certificate (**85%–89.9% / 90%–94.9% / 95%+**), French Baccalaureate (**13.5–15.5 / 15.6–17.5 / 17.6+**), BTEC Extended Diploma (**DDM / DDD / Distinction-Star DD**), Czech Maturita (**All 2s / Mix of 1s & 2s / All 1s**), Turkish Lise Diploması (**80%–84.9% / 85%–89.9% / >90%**), and Heriot-Watt Degree Entry Programme (except Advanced DEP) (**75% / 80% / 85%** — eligible to upgrade to 30%–50% of the undergraduate annual fee).',
        sourceUrls: [
          'https://www.hw.ac.uk/dubai/study/fees-and-funding/scholarships-and-discounts/undergraduate-merit-scholarship',
        ],
      },
      {
        headingEn: 'Year 2 Direct Entry Merit, Grade C continuation, and deposit step',
        bodyEn:
          'Heriot-Watt University Dubai links scholarship activation directly to programme admission and deposit payment rather than a separate competitive essay.\n\n- **How to avail:** Complete your full-time undergraduate programme application and submit your **tuition fee deposit**; the discount is then applied and reflected in the Finance payment plan in accordance with UAE VAT law.\n- **Direct Entry to Year 2 & renewal:** High-achieving applicants who qualify for **direct entry into Year 2** (determined by the course director based on subject performance and English proficiency) may access the **Direct Entry Merit Scholarship** and must maintain a **minimum overall grade of C each academic year** to continue receiving the scholarship.\n\nThis guide provides general educational information, not financial or UAE immigration advice — verify active annual tuition schedules, multi-year vs. first-year renewal terms, and UAE student residence-visa requirements on hw.ac.uk/dubai.',
        sourceUrls: [
          'https://www.hw.ac.uk/dubai/study/fees-and-funding/scholarships-and-discounts/undergraduate-merit-scholarship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What CBSE Class 12 or IB score is needed for the 50% Heriot-Watt Dubai Undergraduate Merit Scholarship?',
        answerEn:
          'Heriot-Watt University Dubai publishes the 50% scholarship tier at 90% and above for CBSE Class 12 (and FBISE HSSC), 37 points and above for the International Baccalaureate, and AAB (136 UCAS points) for GCE A-Levels.',
        sourceUrls: [
          'https://www.hw.ac.uk/dubai/study/fees-and-funding/scholarships-and-discounts/undergraduate-merit-scholarship',
        ],
      },
      {
        questionEn: 'Is the Heriot-Watt Dubai Undergraduate Merit Scholarship calculated before or after other discounts?',
        answerEn:
          'It is calculated on the net first-year tuition fee after deducting any other scholarships or discounts, distributed equally across annual instalments, and inclusive of 5% UAE VAT.',
        sourceUrls: [
          'https://www.hw.ac.uk/dubai/study/fees-and-funding/scholarships-and-discounts/undergraduate-merit-scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['heriot-watt-university-dubai'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-heriot-watt-dubai',
      'university-of-birmingham-dubai-academic-merit-scholarships-guide',
    ],
    sources: [
      {
        label: 'Heriot-Watt University Dubai — Undergraduate Merit Scholarship (30%–50% Curriculum Tiers)',
        url: 'https://www.hw.ac.uk/dubai/study/fees-and-funding/scholarships-and-discounts/undergraduate-merit-scholarship',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Heriot-Watt Dubai Undergraduate Merit Scholarship',
      'Heriot-Watt Dubai 50 percent scholarship CBSE IB A-Level',
      'Dubai Knowledge Park undergraduate tuition discount',
    ],
  },

  // ── 7. East & SE Asia — CUHK Undergraduate Admission Scholarships ────────
  {
    slug: 'cuhk-undergraduate-admission-scholarships-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'CUHK Undergraduate Admission Scholarships Guide',
    descriptionEn:
      'CUHK Undergraduate Admission Scholarships: HKD 5,000 to full tuition + up to HKD 66,000/yr allowance, automatic review, and HKSAR nominations.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'The Chinese University of Hong Kong (CUHK), Shatin, Hong Kong SAR' },
      { label: 'Core admission award range', value: 'HKD 5,000 up to full tuition (2027–28 non-local tuition HKD 230,000/yr) + allowance up to HKD 66,000/yr' },
      { label: 'Application requirement', value: 'Automatic assessment with undergraduate admission (no separate scholarship application needed)' },
      { label: 'Additional named awards', value: 'Vice-Chancellor’s Scholarships (8 × HKD 50,000), HKSAR Gov (HKD 40k/80k/yr), Non-Academic (HKD 50k–214k)' },
    ],
    sections: [
      {
        headingEn: 'Automatic full-tuition + HKD 66,000 allowance awards and 2027–28 tuition context',
        bodyEn:
          '**The Chinese University of Hong Kong (CUHK)** awards **Admission Scholarships** to both **local** (JUPAS HKDSE and Non-JUPAS local) and **non-local** (Mainland Gaokao and overseas qualifications such as GCE A-Level, IB, SAT, ATAR, OSSD, and B.C. Diploma) incoming full-time undergraduates.\n\n- **Value & renewability:** Core Admission Scholarships span **HKD 5,000 up to full tuition coverage**, with selected top recipients additionally receiving an **annual allowance of up to HKD 66,000 per year** and the title **“CUHK Fenghuang Scholar”**. Many admission awards are renewable for the normative study period subject to satisfactory academic progress.\n- **2027–28 cost context:** On CUHK’s official fees page, published **2027–28** annual undergraduate tuition is **HKD 49,500** for local students (including LS5 Category I; LS5 Category II local students pay **HKD 230,000**) and **HKD 230,000** for non-local students, with estimated annual on-campus accommodation around **HKD 17,000** and living expenses around **HKD 45,000**.\n- **Zero separate form:** Students do **not** submit a separate Admission Scholarship application — CUHK identifies qualified incoming students during admission assessment and issues scholarship offers directly.',
        sourceUrls: [
          'https://admission.cuhk.edu.hk/fees-financing-your-studies/scholarships/admission-scholarships-for-undergraduates-only/',
          'https://admission.cuhk.edu.hk/fees-financing-your-studies/fees/',
        ],
      },
      {
        headingEn: 'HKSAR Government, Belt and Road, Vice-Chancellor’s, and non-academic admission awards',
        bodyEn:
          'Beyond core academic tuition waivers, CUHK nominates or awards several specialised entrance scholarships to incoming undergraduates.\n\n- **Government-funded nominations (automatic by CUHK):** CUHK nominates eligible first-year students to Hong Kong’s Education Bureau for the **HKSAR Government Scholarship** (**HKD 40,000/year** for local students; **HKD 80,000/year** for non-local students) and the tuition-covering **Belt and Road Scholarship** (for designated and other Belt and Road countries) — no separate application is required.\n- **CUHK Vice-Chancellor’s & Exchange Awards:** **8 non-renewable Vice-Chancellor’s Scholarships for Excellence** (**HKD 50,000** each) are awarded annually regardless of channel or residency, while exceptional new entrants may also receive an **Exchange Scholarship** of **HKD 10,000–80,000** alongside their Admission Scholarship.\n- **Non-academic, Sports, SNDAS & SEN awards:** Non-local entrants excelling in sports, music, art, or science and technology can receive one-off awards of **HKD 50,000–214,000**; local JUPAS/Non-JUPAS athletes can receive renewable **Sports Scholarships** (**HKD 15,000–80,000** plus guaranteed Year 1 hostel); **SNDAS** offers **HKD 47,000** non-renewable awards; and up to **10 SEN Remarkable Endeavour** awards (**HKD 10,000** one-off) open after term begins.\n\nThis guide provides general educational information, not financial or Hong Kong immigration advice — verify active 2027–28 tuition, GPA renewal floors, and Hong Kong student-visa rules on admission.cuhk.edu.hk and immd.gov.hk.',
        sourceUrls: [
          'https://admission.cuhk.edu.hk/fees-financing-your-studies/scholarships/admission-scholarships-for-undergraduates-only/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do non-local applicants need a separate form for CUHK Undergraduate Admission Scholarships?',
        answerEn:
          'No. CUHK automatically assesses both local and non-local incoming undergraduate applicants for Admission Scholarships — and nominates eligible entrants for the HKSAR Government and Belt and Road Scholarships — without a separate scholarship application.',
        sourceUrls: [
          'https://admission.cuhk.edu.hk/fees-financing-your-studies/scholarships/admission-scholarships-for-undergraduates-only/',
        ],
      },
      {
        questionEn: 'How much is the CUHK non-local undergraduate tuition fee in 2027–28?',
        answerEn:
          'CUHK publishes 2027–28 undergraduate tuition at HKD 230,000 per year for non-local students (and HKD 49,500 per year for local Category I students), alongside estimated on-campus hostel costs of about HKD 17,000 and living expenses of about HKD 45,000.',
        sourceUrls: [
          'https://admission.cuhk.edu.hk/fees-financing-your-studies/fees/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat'],
    relatedCollegeSlugs: ['chinese-university-of-hong-kong'],
    relatedGuideSlugs: [
      'chinese-university-of-hong-kong-admission-guide',
      'hkust-university-admissions-scholarship-other-qualifications-guide',
    ],
    sources: [
      {
        label: 'CUHK Undergraduate Admissions — Admission Scholarships (Undergraduates Only)',
        url: 'https://admission.cuhk.edu.hk/fees-financing-your-studies/scholarships/admission-scholarships-for-undergraduates-only/',
      },
      {
        label: 'CUHK Undergraduate Admissions — 2027–28 Tuition Fees & Living Estimates',
        url: 'https://admission.cuhk.edu.hk/fees-financing-your-studies/fees/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'CUHK Undergraduate Admission Scholarships 2027',
      'CUHK Fenghuang Scholar HKD 66000 allowance',
      'Chinese University of Hong Kong non-local scholarship',
    ],
  },

  // ── 8. Russia & CIS — Skoltech MSc & PhD Scholarship and Stipend ─────────
  {
    slug: 'skoltech-msc-and-phd-scholarship-and-stipend-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'Skoltech MSc & PhD Scholarship and Stipend Guide',
    descriptionEn:
      'Skoltech MSc & PhD Scholarships (2027): monthly stipends from RUB 40,000 (MSc) and RUB 75,000 (PhD), English instruction, and insurance.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Skolkovo Institute of Science and Technology (Skoltech), Moscow, Russia' },
      { label: 'Monthly stipend floor', value: 'Starting at RUB 40,000/month (MSc) and RUB 75,000/month (PhD) for highest-scoring applicants' },
      { label: 'Language & programme scale', value: '100% English instruction across 14 two-year MSc (120 ECTS) and 8 PhD research tracks' },
      { label: '2027 intake cycle & benefits', value: '2027 applications open in autumn; international student insurance under local Skoltech policies & academic exchanges' },
    ],
    sections: [
      {
        headingEn: 'Competitive monthly stipends (RUB 40,000 MSc / RUB 75,000 PhD) and student benefits',
        bodyEn:
          '**Skolkovo Institute of Science and Technology (Skoltech)** in Moscow conducts all instruction and communication in **English** and awards competitive monthly scholarships to admitted graduate students based on selection results.\n\n- **Published monthly stipends:** Highest-scoring admitted applicants receive monthly scholarships **starting at RUB 40,000 per month** for **Master’s (MSc)** students and **starting at RUB 75,000 per month** for **PhD** students.\n- **Insurance & international mobility:** Skoltech confirms that **international students are covered by insurance** in accordance with local Skoltech policies, and all students can participate in **academic exchange programmes** with Russian and foreign partner universities alongside industrial immersion internships.\n- **Eligible English-taught degrees:** Stipends support students across **14 two-year (120 ECTS) MSc programmes** — including Artificial Intelligence and Machine Learning, AI Robotics, Photonics & Quantum Materials, Advanced Computational Science, Materials Science, Life Sciences, Digital Electrical Energy, and Petroleum Engineering — and **8 PhD programmes** (plus PhD 2+3 and Industrial PhD paths).',
        sourceUrls: [
          'https://www.skoltech.ru/en/admissions/',
          'https://www.skoltech.ru/en/msc-studies',
          'https://www.skoltech.ru/en/phd',
        ],
      },
      {
        headingEn: '2027 autumn opening, competitive selection, and verification checklist',
        bodyEn:
          'Skoltech links scholarship allocation directly to competitive admission performance rather than a standalone external grant.\n\n- **2027 cycle timing:** Skoltech’s admissions page confirms that the previous intake is closed and that applications for the **2027 start** open in **autumn** (prospective applicants can register for official opening notifications directly on skoltech.ru/en/admissions/).\n- **Curriculum progression:** MSc students complete **120 ECTS** over two years (Year 1 focused on theoretical foundations and Year 2 predominantly on research within Skoltech’s Learning Outcomes Framework streams), while PhD candidates complete thesis research and publication/presentation requirements.\n\nThis guide provides general educational information, not financial or Russian immigration advice — confirm exact 2027 deadlines, tuition/waiver terms, stipend indexation, and Russian student-visa requirements directly on skoltech.ru.',
        sourceUrls: [
          'https://www.skoltech.ru/en/admissions/',
          'https://www.skoltech.ru/en/msc-studies',
          'https://www.skoltech.ru/en/phd',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much is the Skoltech monthly scholarship for MSc and PhD students?',
        answerEn:
          'Skoltech publishes competitive monthly scholarships starting at RUB 40,000/month for Master’s (MSc) students and starting at RUB 75,000/month for PhD students for highest-scoring admitted applicants.',
        sourceUrls: [
          'https://www.skoltech.ru/en/admissions/',
        ],
      },
      {
        questionEn: 'Are Skoltech MSc and PhD programmes taught in Russian or English?',
        answerEn:
          'English is Skoltech’s language of instruction and communication across all 14 two-year (120 ECTS) MSc tracks and 8 PhD programmes.',
        sourceUrls: [
          'https://www.skoltech.ru/en/admissions/',
          'https://www.skoltech.ru/en/msc-studies',
          'https://www.skoltech.ru/en/phd',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['skoltech'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-skoltech',
      'moscow-polytechnic-university-international-and-state-scholarships-guide',
    ],
    sources: [
      {
        label: 'Skoltech — Graduate Admissions & Scholarships (RUB 40,000 MSc / RUB 75,000 PhD)',
        url: 'https://www.skoltech.ru/en/admissions/',
      },
      {
        label: 'Skoltech — MSc Studies (14 Two-Year 120-ECTS Programmes)',
        url: 'https://www.skoltech.ru/en/msc-studies',
      },
      {
        label: 'Skoltech — PhD Studies (8 Doctoral Tracks & Industrial/2+3 Paths)',
        url: 'https://www.skoltech.ru/en/phd',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Skoltech scholarship 40000 75000 RUB',
      'Skoltech MSc PhD stipend 2027',
      'English taught STEM scholarship Russia Skoltech',
    ],
  },

  // ── 9. India — Plaksha University Undergraduate Scholarships & Aid ───────
  {
    slug: 'plaksha-university-undergraduate-scholarships-and-financial-aid-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'common',
    titleEn: 'Plaksha University BTech Scholarships & Aid Guide',
    descriptionEn:
      'Plaksha University BTech Scholarships & Financial Aid (Mohali): 25%–100% waivers, < INR 50 lakh income bands, and annual CGPA renewal.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Plaksha University, Mohali, Punjab, India' },
      { label: 'Award coverage & scale', value: '25%–100% of tuition and living expenses (INR 63.18 Cr disbursed; 66.39% students supported as of Sep 30, 2026)' },
      { label: 'Indicative salaried income bands', value: '< INR 50 lakh gross annual income eligible (INR 0–12L → INR 0–2.1L tuition; INR 12L–50L → INR 2.1–6.3L)' },
      { label: 'Annual renewal rules', value: 'First-year award renewed annually; no backlogs + CGPA ~6.5/10 (need-based) or top 5–10% cohort (merit)' },
    ],
    sections: [
      {
        headingEn: '25%–100% need-based aid, merit scholarships, and published salaried income brackets',
        bodyEn:
          '**Plaksha University** in Mohali awards both **Merit Scholarships** and **Need-Based Financial Aid** to admitted BTech undergraduates — reporting **INR 63.18 crore** extended to date, **66.39%** of students supported, and **26.68%** receiving full tuition waivers (figures published as of **30 September 2026**, against published **August 2027** first-year base BTech tuition of **INR 8,82,000**).\n\n- **Need-Based Financial Aid (25%–100%):** Open to all admitted students based on demonstrated financial need alongside holistic review of family savings, assets, and essential non-discretionary expenses. For salaried households, aid is considered where gross annual household income is **below INR 50 lakh**: indicative tuition payable is **INR 0–2.1 lakh** for gross annual income of **INR 0–12 lakh**, and **INR 2.1–6.3 lakh** for **INR 12–50 lakh** (subject to documentation and Scholarship Committee decision).\n- **Merit Scholarships & interest-free loan option:** Merit awards recognize exceptional academic, extracurricular, or co-curricular distinction. Separately, households with gross annual income up to **INR 75 lakh** may avail an **interest-free loan on 25% of the tuition fee** through Plaksha-approved loan partners (subject to lender conditions; Plaksha notes its role is limited to helping students access partner loans without direct obligation).',
        sourceUrls: [
          'https://plaksha.edu.in/admissions/undergraduate/scholarships',
          'https://plaksha.edu.in/admissions/undergraduate/domestic',
        ],
      },
      {
        headingEn: 'Annual renewal, CGPA benchmarks, and Student Code of Conduct conditions',
        bodyEn:
          'Admission-stage scholarships cover the **first year of study only**; recipients must re-apply at the end of each academic year for continuation under Plaksha’s annual Scholarship Guidelines.\n\n- **Academic continuation benchmarks:** Need-based aid holders must submit updated annual financial documentation and maintain good academic standing (**no course backlogs** and a minimum CGPA typically set at **6.5 out of 10.0**). Merit scholarship holders must maintain **no course backlogs** and typically remain within the **top 5–10% of the cohort** by CGPA.\n- **Conduct & community expectations:** All recipients must uphold Plaksha’s **Student Code of Conduct**, maintain consistently high class attendance, and participate in campus outreach and community service; violations of discipline or academic integrity can result in immediate revocation by the Scholarship Committee.\n\nThis guide provides general educational information, not financial or tax advice — verify current round deadlines, documentation lists, and annual tuition updates directly on plaksha.edu.in.',
        sourceUrls: [
          'https://plaksha.edu.in/admissions/undergraduate/scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What household income limit applies to Plaksha University BTech need-based financial aid?',
        answerEn:
          'For salaried families, Plaksha considers need-based financial aid (25%–100% of tuition and living expenses) when gross annual household income is below INR 50 lakh, with indicative payable tuition of INR 0–2.1 lakh (INR 0–12 lakh income) and INR 2.1–6.3 lakh (INR 12–50 lakh income), subject to assets, savings, and committee review.',
        sourceUrls: [
          'https://plaksha.edu.in/admissions/undergraduate/scholarships',
        ],
      },
      {
        questionEn: 'Is a Plaksha University BTech scholarship guaranteed automatically for all four years?',
        answerEn:
          'No. Scholarships awarded at admission cover the first year, and students apply at the end of each academic year for renewal by maintaining zero course backlogs, adhering to the Student Code of Conduct, and meeting academic benchmarks (typically CGPA 6.5/10 for need-based aid with updated financial proof, or top 5–10% cohort CGPA for merit awards).',
        sourceUrls: [
          'https://plaksha.edu.in/admissions/undergraduate/scholarships',
        ],
      },
    ],
    relatedExamSlugs: ['jee-main', 'sat', 'act'],
    relatedCollegeSlugs: ['plaksha-university'],
    relatedGuideSlugs: [
      'plaksha-university-mohali-admission-guide',
      'iisc-bangalore-scholarships-and-fellowships-guide',
    ],
    sources: [
      {
        label: 'Plaksha University — Undergraduate Scholarships & Financial Aid (Income Brackets & Renewal Rules)',
        url: 'https://plaksha.edu.in/admissions/undergraduate/scholarships',
      },
      {
        label: 'Plaksha University — August 2027 Domestic BTech Fee Schedule',
        url: 'https://plaksha.edu.in/admissions/undergraduate/domestic',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Plaksha University BTech scholarship 2027',
      'Plaksha financial aid income bracket 50 lakh',
      'Plaksha University Mohali tuition waiver renewal',
    ],
  },
];

/**
 * Bidirectional reverse-link hook for Wave 22A's 9 paired existing university admission guides.
 * Preserves each existing guide's original `lastVerified` and stamps `contentUpdated: '2026-12-14'`
 * strictly where `lastVerified < '2026-12-14'` (§5).
 */
const WAVE22A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-imperial-college-london': [
    'imperial-college-london-presidents-phd-scholarships-guide',
  ],
  'how-to-get-admission-in-university-of-helsinki': [
    'university-of-helsinki-scholarship-programme-guide',
  ],
  'simon-fraser-university-admission-guide': [
    'simon-fraser-university-uses-entrance-scholarships-guide',
  ],
  'how-to-get-into-boston-university': [
    'boston-university-presidential-scholarship-guide',
  ],
  'university-of-wollongong-admission-guide': [
    'university-of-wollongong-excellence-scholarships-guide',
  ],
  'how-to-get-admission-in-heriot-watt-dubai': [
    'heriot-watt-university-dubai-undergraduate-merit-scholarship-guide',
  ],
  'chinese-university-of-hong-kong-admission-guide': [
    'cuhk-undergraduate-admission-scholarships-guide',
  ],
  'how-to-get-admission-in-skoltech': [
    'skoltech-msc-and-phd-scholarship-and-stipend-guide',
  ],
  'plaksha-university-mohali-admission-guide': [
    'plaksha-university-undergraduate-scholarships-and-financial-aid-guide',
  ],
};

export function applyWave22AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE22A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
  if (!extra) return guide;
  const merged = Array.from(new Set([...guide.relatedGuideSlugs, ...extra]));
  if (merged.length === guide.relatedGuideSlugs.length) return guide;
  return {
    ...guide,
    relatedGuideSlugs: merged,
    ...(guide.lastVerified < '2026-12-14' ? { contentUpdated: '2026-12-14' } : {}),
  };
}
