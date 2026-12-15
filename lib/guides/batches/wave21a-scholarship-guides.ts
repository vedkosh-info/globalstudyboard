import type { Guide } from '@/lib/guides';

/**
 * Wave 21A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations):
 *   1. uk-ireland          — Edinburgh Global Undergraduate Mathematics Scholarships (Edinburgh, Scotland)
 *   2. europe              — EPFL Master Excellence Fellowships (Lausanne, Switzerland)
 *   3. canada              — Queen’s University Major Admission Awards (Kingston, Ontario)
 *   4. usa                 — Stanford Knight-Hennessy Scholars (Stanford, California)
 *   5. australia-nz        — Swinburne International Scholarships (Hawthorn, Melbourne, Australia)
 *   6. middle-east         — Manipal Academy of Higher Education (MAHE) Dubai Scholarships (Dubai, UAE)
 *   7. east-southeast-asia — The University of Tokyo Fellowship (Tokyo, Japan)
 *   8. russia              — Moscow Polytechnic University International & State Scholarships (Moscow, Russia)
 *   9. india               — IISc Bangalore Scholarships & Fellowships (Bengaluru, Karnataka)
 *
 * Every award value, eligibility criterion, deadline, exclusion, and URL verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true, text/html) official Tier-1 pages on 2026-12-14.
 */
export const WAVE21A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Edinburgh Global Undergraduate Mathematics ──────────
  {
    slug: 'edinburgh-global-undergraduate-mathematics-scholarships-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'Edinburgh Global Undergraduate Mathematics Scholarships',
    descriptionEn:
      'Edinburgh Global Undergraduate Mathematics Scholarships: £5,000 living-cost award, EUCLID/MyEd workflow, and 31 March 2027 deadline.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Edinburgh (School of Mathematics), Edinburgh, Scotland, UK' },
      { label: 'Award value & duration', value: '£5,000 each, paid directly in instalments toward living costs; tenable for programme duration (confirm schedule on ed.ac.uk)' },
      { label: 'Application deadline', value: '23:59 (UK Time), Wednesday 31 March 2027 (outcomes notified by 23 April 2027)' },
      { label: 'Eligible applicants', value: 'International/EU fee-status applicants accepted full-time to a degree hosted in the School of Mathematics' },
    ],
    sections: [
      {
        headingEn: '£5,000 living-cost support, School of Mathematics scope, and progression rules',
        bodyEn:
          'The **Edinburgh Global Undergraduate Mathematics Scholarships** support outstanding international and EU fee-status applicants entering full-time undergraduate degrees hosted within the **School of Mathematics** at the **University of Edinburgh**.\n\n- **Value & disbursement:** Scholarships are worth **£5,000 each**, paid directly to recipients in instalments as a contribution toward living costs rather than a tuition-fee deduction. Awards remain tenable for the full duration of the degree subject to satisfactory academic progress (confirm the annual vs. total instalment schedule directly on ed.ac.uk).\n- **Academic progression condition:** A student meets satisfactory progress each year when the School records a formal decision of **“Progress”** or **“Conditional Progression”** without requiring the student to repeat a year. Failing to achieve satisfactory progress in any single year terminates the scholarship from that point onwards.\n- **Strict eligibility boundaries:** Awards are limited strictly to applicants assessed with **International/EU fee status** accepted for full-time admission to an undergraduate degree **hosted in the School of Mathematics**. Students already enrolled on programme and students studying mathematics inside a degree hosted by **another School** at Edinburgh are ineligible.',
        sourceUrls: [
          'https://registryservices.ed.ac.uk/student-funding/undergraduate/international/mathematics',
        ],
      },
      {
        headingEn: 'UCAS prerequisite, MyEd EUCLID portal timing, and 31 March 2027 deadline',
        bodyEn:
          'Selection is competitive and based strictly on **academic merit**. Applicants do **not** need to hold a UCAS offer before submitting the scholarship form, but they must have already submitted their **UCAS** admission application to the University of Edinburgh.\n\n- **Portal access lead time:** The online scholarship application sits inside **EUCLID**, accessed via the **MyEd** portal (myed.ed.ac.uk, using your University User Name and password). The University warns that it can take **up to five working days** after submitting a UCAS admission application for system checks to complete and scholarship portal access to unlock.\n- **2027 timeline:** Applications close at **23:59 (UK Time) on Wednesday 31 March 2027**, and applicants are notified of outcomes by **23 April 2027**. The University reserves the right to amend or withdraw advertised scholarships without further notice.\n\nThis guide provides general educational information, not financial or UK immigration advice — confirm active terms, tuition rates, and UKVI Student route maintenance requirements on ed.ac.uk and gov.uk.',
        sourceUrls: [
          'https://registryservices.ed.ac.uk/student-funding/undergraduate/international/mathematics',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need a UCAS offer from Edinburgh before applying for the Global Undergraduate Mathematics Scholarship?',
        answerEn:
          'No. You must have submitted your UCAS application to the University of Edinburgh (allowing up to five working days for EUCLID/MyEd portal access), but you do not need to have received an admission offer before submitting the scholarship application by 23:59 UK Time on 31 March 2027.',
        sourceUrls: [
          'https://registryservices.ed.ac.uk/student-funding/undergraduate/international/mathematics',
        ],
      },
      {
        questionEn: 'Can students studying Joint Honours Mathematics hosted by another Edinburgh School apply?',
        answerEn:
          'No. The University of Edinburgh states that the scholarship is strictly for full-time undergraduate programmes hosted in the School of Mathematics and is not available to students studying mathematics as part of a degree hosted by another School or to students already on programme.',
        sourceUrls: [
          'https://registryservices.ed.ac.uk/student-funding/undergraduate/international/mathematics',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-edinburgh'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-edinburgh',
      'how-uk-tuition-fees-and-funding-differ-by-nation',
    ],
    sources: [
      {
        label: 'University of Edinburgh — Edinburgh Global Undergraduate Mathematics Scholarships (2027 Terms & Deadlines)',
        url: 'https://registryservices.ed.ac.uk/student-funding/undergraduate/international/mathematics',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Edinburgh Global Undergraduate Mathematics Scholarships',
      'University of Edinburgh maths scholarship 2027',
      'Edinburgh £5000 international undergraduate scholarship',
    ],
  },

  // ── 2. Europe — EPFL Master Excellence Fellowships ────────────────────────
  {
    slug: 'epfl-master-excellence-fellowships-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'common',
    titleEn: 'EPFL Master Excellence Fellowships Guide',
    descriptionEn:
      'EPFL Master Excellence Fellowships: CHF 10,000/semester up to 4 semesters, external housing reservation, 15 Dec deadline, and 5.0/6 renewal.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'École Polytechnique Fédérale de Lausanne (EPFL), Lausanne, Switzerland' },
      { label: 'Award value & cap', value: 'CHF 10,000 per semester (max 4 semesters for 120-credit MSc; max 3 for 90-credit MSc) + room reservation (external)' },
      { label: '2027 application deadlines', value: '15 December (IS-Academia external & EPFL field-change); 31 January (EPFL same-field consecutive Master’s)' },
      { label: 'Year 2 renewal rule', value: 'Weighted first-year average of at least 5.0/6.0 and at least 50 ECTS credits earned' },
    ],
    sections: [
      {
        headingEn: 'CHF 10,000/semester grant, semester limits, housing reservation, and tuition responsibility',
        bodyEn:
          'Part of EPFL’s philanthropic **“Attract Talent”** Student Support Program, the **EPFL Master Excellence Fellowships** support top incoming Master’s candidates across both external universities and EPFL Bachelor’s programmes who pair remarkable academic records with research, entrepreneurial, civic, sporting, or artistic achievements.\n\n- **Grant & semester cap:** Fellows receive **CHF 10,000 per semester**, up to a maximum of **four semesters** for a 120-credit MSc (MA1, MA2, MA3 plus one officially confirmed Master’s project semester) or **three semesters** for a 90-credit programme. Double-degree fellows receive payments strictly during semesters spent at EPFL.\n- **Important cost boundary:** Unlike tuition-waiver scholarships, EPFL explicitly states that **fellowship holders remain responsible for managing all living expenses, including tuition fees and rent**. Funds are disbursed at the start of each semester into a **Swiss bank or postal account**, so newcomers should bring enough money for their first month while initial transfers process.\n- **Additional benefits & restrictions:** External candidates receive a **reserved student room** in a student residence, and all graduates earn a **Certificate of Excellence**. Candidates who already hold a Master’s degree or are already enrolled in an EPFL Master’s programme are ineligible, and deferring admission forfeits the fellowship.',
        sourceUrls: [
          'https://www.epfl.ch/education/master/master-excellence-fellowships/',
          'https://www.epfl.ch/education/master/master-excellence-fellowships/how-to-apply/',
          'https://www.epfl.ch/education/master/master-excellence-fellowships/faq/',
        ],
      },
      {
        headingEn: 'New 15 December / 31 January deadlines, selection committee, and Year 2 renewal',
        bodyEn:
          'EPFL introduced updated single-window deadlines for the **2027 EPFL Master Excellence Fellowship** — applications paid for and validated after the closing date remain eligible for Master’s admission but **cannot** be considered for the fellowship.\n\n- **External candidates (abroad) & EPFL field-change applicants:** Apply via EPFL’s online **IS-Academia** Master’s application form and tick the Excellence Fellowship box by **15 December** (paid and validated; each student may apply to only **one** Master’s programme per year). External candidates require **no extra documents** beyond admission materials, with reference letters uploaded within one week after the deadline (EPFL field-change applicants submit two professor letters by **31 January**). Extra test scores such as TOEFL or GRE are optional and do not influence fellowship evaluation.\n- **EPFL same-field consecutive Master’s applicants:** Submit CV, motivation letter, EPFL grade transcript, and two professor reference letters directly to their section by **31 January**.\n- **Outcomes, stacking, work & renewal:** After section pre-screening, the **Excellence Fellowships Committee** issues first-round notifications in **late March / early April** (and any second-round waitlist offers in early to mid-June). Working in Switzerland does not reduce the fellowship, but **all other scholarships must be declared** (cannot be combined with other substantial awards without individual review). Renewing for Year 2 requires an **ECTS-weighted average of at least 5.0/6.0** and **at least 50 ECTS credits**.\n\nThis guide provides general educational information, not financial or Swiss immigration advice — confirm active deadlines, cantonal residence-permit financial rules, and semester fees on epfl.ch.',
        sourceUrls: [
          'https://www.epfl.ch/education/master/master-excellence-fellowships/',
          'https://www.epfl.ch/education/master/master-excellence-fellowships/how-to-apply/',
          'https://www.epfl.ch/education/master/master-excellence-fellowships/faq/',
          'https://www.epfl.ch/education/studies/en/financing-study/grants/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the EPFL Master Excellence Fellowship waive EPFL tuition fees and rent automatically?',
        answerEn:
          'No. EPFL pays CHF 10,000 per semester (up to 3 or 4 semesters) directly into the fellow’s Swiss bank or postal account and reserves a student residence room for external fellows, but students remain responsible for paying their own tuition fees, rent, and living costs.',
        sourceUrls: [
          'https://www.epfl.ch/education/master/master-excellence-fellowships/how-to-apply/',
          'https://www.epfl.ch/education/master/master-excellence-fellowships/faq/',
        ],
      },
      {
        questionEn: 'What grades and credits are required to renew the EPFL Master Excellence Fellowship for Year 2?',
        answerEn:
          'At the end of the first Master’s year, fellows must achieve an ECTS-weighted overall average of at least 5.0 out of 6.0 (where 4.0 is a pass) and earn at least 50 ECTS credits (excluding language, admission, or internship credits where noted) to renew the fellowship.',
        sourceUrls: [
          'https://www.epfl.ch/education/master/master-excellence-fellowships/how-to-apply/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'gre'],
    relatedCollegeSlugs: ['epfl', 'eth-zurich'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-epfl',
      'eth-zurich-excellence-scholarship-esop-guide',
    ],
    sources: [
      {
        label: 'EPFL — Master Excellence Fellowships Overview (CHF 10,000/Semester & 2027 Deadlines)',
        url: 'https://www.epfl.ch/education/master/master-excellence-fellowships/',
      },
      {
        label: 'EPFL — Master Excellence Fellowships: Application, Deadlines, Eligibility & 5.0/6 Renewal',
        url: 'https://www.epfl.ch/education/master/master-excellence-fellowships/how-to-apply/',
      },
      {
        label: 'EPFL — Master Excellence Fellowships FAQ (Semester Caps, Payment, Work & Deferral Rules)',
        url: 'https://www.epfl.ch/education/master/master-excellence-fellowships/faq/',
      },
      {
        label: 'EPFL Study Management — Scholarships & Grants Index',
        url: 'https://www.epfl.ch/education/studies/en/financing-study/grants/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'EPFL Master Excellence Fellowships',
      'EPFL CHF 10000 scholarship 2027',
      'EPFL graduate fellowship deadline December 15',
    ],
  },

  // ── 3. Canada — Queen’s University Major Admission Awards (MAAs) ──────────
  {
    slug: 'queens-university-major-admission-awards-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'domestic',
    titleEn: 'Queen’s University Major Admission Awards Guide',
    descriptionEn:
      'Queen’s University Major Admission Awards (Chancellor’s, BMO, Chernoff, Sobey Atlantic): CAD 40,000–120,000, OUAC Nov 20, SOLUS Dec 8.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Queen’s University, Kingston, Ontario, Canada' },
      { label: 'Major award values (4 yrs)', value: 'Chancellor’s CAD 48,000 (50 awards); BMO CAD 40,000–72,000; Chernoff CAD 48,000–72,000; Sobey Atlantic CAD 80,000–120,000' },
      { label: '2027–28 key deadlines', value: 'Apply via OUAC by 20 November (4–6 business days for SOLUS login); submit MAA on SOLUS by 8 December 2026' },
      { label: 'Eligibility & renewal', value: 'Canadian citizens, PRs, or Protected Persons (90%+ high school average expected); renew with 3.5 GPA full load' },
    ],
    sections: [
      {
        headingEn: 'Chancellor’s, Bank of Montreal, Chernoff Family, and Sobey Atlantic award values',
        bodyEn:
          '**Queen’s University Major Admission Awards (MAAs)** recognise incoming first-year undergraduates who combine superior high-school academics (**90%+ cumulative average** expected to be competitive), creative and original thinking, school/community involvement, and proven leadership — with financial need also factored into several awards.\n\n- **Citizenship & scope:** MAAs are open to **Canadian citizens, permanent residents of Canada, and Protected Persons** attending high school in Canada or internationally (gap-year students remain eligible; **second-year CEGEP** students may also apply for the Chancellor’s Scholarship). Recipients **cannot stack** other Queen’s merit-based scholarships.\n- **Chancellor’s Scholarship:** **50 awards** worth **CAD 12,000/year** (**CAD 48,000 over 4 years**) across all undergraduate programmes, requiring a full-time high-school (or Quebec CEGEP) nomination capped by graduating class size (**1 nominee** for under 250 graduates, **up to 2** for 250–499, and **up to 3** for 500 or more).\n- **Need-plus-merit flagship awards:** The **Bank of Montreal Award** provides **CAD 10,000–18,000/year** (**CAD 40,000–72,000** over 4 years across all programmes); the **Chernoff Family Award** provides **CAD 12,000–18,000/year** (**CAD 48,000–72,000**) with preference for students from rural and remote Canada; and the **Sobey Atlantic Award** provides **CAD 80,000–120,000** total for residents of Nova Scotia, New Brunswick, Newfoundland and Labrador, or Prince Edward Island (preference for Bachelor of Commerce). All require submitting the **Financial Aid and Awards Profile** on SOLUS.\n- **Automatic admission awards:** Both domestic and international first-entry undergraduates who do not apply for MAAs are still automatically assessed for Queen’s grade-based admission scholarships (no separate form; non-stackable with other merit awards).',
        sourceUrls: [
          'https://www.queensu.ca/registrar/financial-aid/application-required/future-students/major-awards',
          'https://www.queensu.ca/registrar/financial-aid/no-application-required/future-students',
        ],
      },
      {
        headingEn: 'OUAC 20 November cutoff, SOLUS 8 December submission, grade proofs, and 3.5 GPA renewal',
        bodyEn:
          'Candidates apply for every eligible Major Admission Award through a **single MAA application** inside the **SOLUS Student Centre**, which opens in early October (a practice sheet containing the exact application questions is published beforehand).\n\n- **Two-step deadline sequence:** Apply for admission to Queen’s via the **Ontario Universities’ Application Centre (OUAC) by 20 November** — because SOLUS credentials take **4–6 business days** to arrive — and submit the online MAA application on **SOLUS by 8 December 2026** for the 2027–28 cycle. Chancellor’s nominees enter their High School Official’s contact details on SOLUS so Queen’s can email the electronic nomination form.\n- **Required grade uploads:** Ontario high-school students upload a **Credit Counselling Summary** or **Student Status Sheet** covering Grade 9 through last completed year plus current **November grades**; non-Ontario applicants upload an unofficial Grade 9–present transcript, November grades, and a list of all 2026–27 courses.\n- **Decisions & renewal:** MAA results post on SOLUS in **late February** (independent of separate programme Supplementary Essay deadlines). Renewable merit awards generally require maintaining a **3.5 GPA** in a full course load (typically **80% course load / 24 units** in fall/winter for renewable academic awards).\n\nThis guide provides general educational information, not financial advice — verify active 2027–28 SOLUS forms, award terms, and international automatic-award criteria directly on queensu.ca.',
        sourceUrls: [
          'https://www.queensu.ca/registrar/financial-aid/application-required/future-students/major-awards',
          'https://www.queensu.ca/registrar/financial-aid/no-application-required/future-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students on a study permit apply for Queen’s Major Admission Awards?',
        answerEn:
          'No. Queen’s specifies that Major Admission Awards (including the Chancellor’s, Bank of Montreal, Chernoff Family, and Sobey Atlantic Awards) are available to Canadian citizens, permanent residents of Canada, and Protected Persons. International applicants are instead considered for Queen’s automatic grade-based and international admission awards.',
        sourceUrls: [
          'https://www.queensu.ca/registrar/financial-aid/application-required/future-students/major-awards',
          'https://www.queensu.ca/registrar/financial-aid/no-application-required/future-students',
        ],
      },
      {
        questionEn: 'Why must Queen’s Major Admission Award applicants apply on OUAC by 20 November?',
        answerEn:
          'You cannot access the SOLUS Student Centre until after applying for admission to Queen’s, and Queen’s states it takes 4–6 business days to issue SOLUS login details — applying via OUAC by 20 November ensures you can submit the MAA application on SOLUS by the 8 December deadline.',
        sourceUrls: [
          'https://www.queensu.ca/registrar/financial-aid/application-required/future-students/major-awards',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat'],
    relatedCollegeSlugs: ['queens-university', 'university-of-waterloo'],
    relatedGuideSlugs: [
      'queens-university-admission-guide',
      'university-entrance-awards-canada',
    ],
    sources: [
      {
        label: 'Queen’s University — Future Students Major Admission Awards (2027–28 SOLUS Deadlines & Values)',
        url: 'https://www.queensu.ca/registrar/financial-aid/application-required/future-students/major-awards',
      },
      {
        label: 'Queen’s University — Future Student Automatic Financial Aid (Eligibility & 3.5 GPA Renewal)',
        url: 'https://www.queensu.ca/registrar/financial-aid/no-application-required/future-students',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Queen’s University Major Admission Awards',
      'Queen’s Chancellor’s Scholarship CAD 48000',
      'Queen’s SOLUS December 8 scholarship deadline',
    ],
  },

  // ── 4. USA — Stanford Knight-Hennessy Scholars ────────────────────────────
  {
    slug: 'stanford-knight-hennessy-scholars-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'Stanford Knight-Hennessy Scholars Guide',
    descriptionEn:
      'Stanford Knight-Hennessy Scholars: up to 3 years full graduate tuition & stipends, 7-year bachelor’s eligibility window, and 3 selection criteria.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Knight-Hennessy Scholars, Stanford University, Stanford, California, USA' },
      { label: 'Funding scope & duration', value: 'Up to 3 years: tuition & fees fellowship, living/academic stipend, annual travel stipend, one-time relocation stipend' },
      { label: 'Eligibility baseline', value: 'Concurrent/deferred admission to an eligible full-time Stanford grad degree + first bachelor’s earned Jan 2020+ (2027 cohort; Jan 2018+ military)' },
      { label: 'Next cohort cycle', value: '2027 cohort closed; 2028 cohort application opens in summer 2027 (separate from Stanford degree application)' },
    ],
    sections: [
      {
        headingEn: 'Up to three years of Stanford graduate funding, degree-quarter caps, and tax rules',
        bodyEn:
          '**Knight-Hennessy Scholars (KHS)** is **Stanford University’s** multidisciplinary graduate fellowship funding scholars across Stanford’s graduate schools.\n\n- **Core financial package (up to 3 years):** For each of the first three years of eligible graduate study, scholars receive a **fellowship applied directly to tuition and associated fees**, a **living and academic stipend** (covering room and board, books, academic supplies, local transportation, and reasonable personal expenses), and an **annual economy-class travel stipend** for one trip to and from Stanford.\n- **Year-specific supplements:** Newly enrolling scholars receive a **one-time relocation stipend** (offsetting relocation and/or technology costs), while second- and third-year scholars may apply for **supplemental academic enrichment funds** (such as conference travel).\n- **Quarters covered by degree type:** KHS covers up to **6 academic quarters** (1–2 years) for MA, MBA, MFA, MPP, MS, JSM, MLS (note: Stanford’s eligibility page excludes MLS for incoming cohorts), and LLM programmes; **9 quarters** (1–3 years) for JD and JD/MBA; up to **11 quarters** (1–3 years, excluding Year 1 summer; Medical School funds Years 4–5 under standard MD commitment) for MD; and up to **12 quarters** (9 academic quarters + 3 summers across Years 1–3; department funds Year 4+) for PhD, DMA, and MSTP (MD/PhD). Fellowship stipends are **taxable**, and KHS does not reimburse taxes.',
        sourceUrls: [
          'https://knight-hennessy.stanford.edu/program-overview/funding',
          'https://knight-hennessy.stanford.edu/admission/before-you-apply/eligibility',
        ],
      },
      {
        headingEn: 'Dual-application eligibility, 7-year bachelor’s rule, selection criteria, and 5 components',
        bodyEn:
          'KHS sets **no restrictions** by age, university, field, or career goal, requires **no institutional endorsement**, and uses **no quotas** by discipline or world region — DACA and undocumented applicants are also eligible.\n\n- **Requirement 1 — Stanford graduate admission:** Applicants apply **separately and concurrently** to KHS and an eligible full-time Stanford graduate programme (or hold a deferred Stanford offer, add a new full-time Stanford degree, or apply in Year 1 of a Stanford PhD to start KHS in Year 2). **Excluded programmes** include the Honors Cooperative Program, Master of Liberal Arts, JSD, MLS, current PhD students adding an MA/MS in the same discipline, and internal coterminal degrees (unless applying externally to a new full-time degree). KHS offers **cannot be deferred**.\n- **Requirement 2 — First bachelor’s degree window:** For the 2027 cohort, applicants must have earned their **first U.S. bachelor’s degree (or equivalent) in January 2020 or later** (within seven years of enrolment; extended by **two years to January 2018 or later** for military service; undergraduates finishing by September 2027 qualify). Holding a prior graduate degree is allowed if the first bachelor’s falls within the window.\n- **Selection criteria & application package:** Evaluators look for **Independence of Thought**, **Purposeful Leadership**, and **Civic Mindset** across **five required KHS components**: Online Application, Resume, Transcripts & Test Scores, Recommendation Letters, and Short Answers & Essay (plus an invited Video Statement and Finalist Experience). The 2027 application is closed; the **2028 cohort opens in summer 2027**.\n\nThis guide provides general educational information, not financial, tax, or U.S. immigration advice — verify active cohort dates, excluded programmes, and F-1/J-1 rules directly on knight-hennessy.stanford.edu.',
        sourceUrls: [
          'https://knight-hennessy.stanford.edu/admission/before-you-apply/eligibility',
          'https://knight-hennessy.stanford.edu/admission/before-you-apply/criteria',
          'https://knight-hennessy.stanford.edu/admission/preparing-your-applications',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How recent must my bachelor’s degree be to qualify for Knight-Hennessy Scholars?',
        answerEn:
          'KHS enforces a seven-year window measured strictly from your first bachelor’s degree (for the 2027 cohort: January 2020 or later, even if you later earned another degree; applicants with military service receive a two-year extension to January 2018 or later).',
        sourceUrls: [
          'https://knight-hennessy.stanford.edu/admission/before-you-apply/eligibility',
        ],
      },
      {
        questionEn: 'Can I defer a Knight-Hennessy Scholars fellowship offer if I defer my Stanford graduate admission?',
        answerEn:
          'No. Knight-Hennessy Scholars does not defer scholar offers; if you cannot enrol in the year selected, you must reapply. However, if you have already deferred an offer from a Stanford graduate department, you may apply to KHS to start both in the same enrolment year.',
        sourceUrls: [
          'https://knight-hennessy.stanford.edu/admission/before-you-apply/eligibility',
        ],
      },
    ],
    relatedExamSlugs: ['gre', 'gmat', 'lsat', 'mcat', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['stanford-university'],
    relatedGuideSlugs: [
      'how-to-get-into-stanford',
      'scholarships-for-international-students-in-usa',
    ],
    sources: [
      {
        label: 'Knight-Hennessy Scholars — Funding (3-Year Tuition, Stipends, Degree Quarters & Tax Policy)',
        url: 'https://knight-hennessy.stanford.edu/program-overview/funding',
      },
      {
        label: 'Knight-Hennessy Scholars — Eligibility (Stanford Admission, 7-Year Degree Window & Exclusions)',
        url: 'https://knight-hennessy.stanford.edu/admission/before-you-apply/eligibility',
      },
      {
        label: 'Knight-Hennessy Scholars — Selection Criteria (Independence of Thought, Leadership & Civic Mindset)',
        url: 'https://knight-hennessy.stanford.edu/admission/before-you-apply/criteria',
      },
      {
        label: 'Knight-Hennessy Scholars — Preparing Your Applications (5 Components & 2028 Cohort Opening)',
        url: 'https://knight-hennessy.stanford.edu/admission/preparing-your-applications',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Stanford Knight-Hennessy Scholars',
      'Knight-Hennessy Scholars eligibility 7 year rule',
      'Stanford fully funded graduate fellowship',
    ],
  },

  // ── 5. Australia & NZ — Swinburne International Scholarships ──────────────
  {
    slug: 'swinburne-international-scholarships-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'Swinburne International Scholarships (2027 Guide)',
    descriptionEn:
      'Swinburne 2027 International Scholarships: 20%–30% tuition waivers (George Swinburne Excellence & Women in Engineering), automatic assessment.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Swinburne University of Technology (Hawthorn Campus), Melbourne, Australia' },
      { label: '2027 tuition reductions', value: '20% (Swinburne International), 30% (George Swinburne Excellence & Women in Engineering), up to 10 weeks ELICOS refund' },
      { label: 'Application method', value: 'No separate scholarship form — automatically assessed on your Hawthorn course application and notified in your offer letter' },
      { label: 'Key exclusions', value: 'Australian/NZ citizens & PRs; Aviation & Piloting (incl. double degrees), Master of Physiotherapy/OT, research masters & PhDs' },
    ],
    sections: [
      {
        headingEn: '2027 Swinburne International, George Swinburne Excellence, Women in Engineering & ELICOS+ tiers',
        bodyEn:
          'For international students commencing for the first time in **2027** at **Swinburne University of Technology’s Hawthorn campus** in Melbourne, Swinburne publishes four structured tuition-reduction scholarships across pathway, undergraduate, and postgraduate coursework degrees:\n\n- **Swinburne International Scholarship (20% off tuition):** Merit-based **20% tuition reduction** for the standard course duration (from offer start date to end date) across eligible **undergraduate**, **postgraduate coursework**, and **pathway** courses (Swinburne Foundation Program, UniLink diplomas, and Postgraduate Qualifying Program).\n- **George Swinburne International Excellence Scholarship (30% off tuition):** Recognises high academic performance with **30% off tuition fees** for the standard duration of an eligible **undergraduate or postgraduate coursework** degree.\n- **Women in Engineering Leadership Scholarship (30% off tuition + mentorship):** Open to international students who identify as a woman (per passport) commencing one of five named degrees: **Bachelor of Construction Management (Honours)**, **Bachelor of Engineering (Honours)**, **Master of Construction and Infrastructure Management**, **Master of Engineering Science**, or **Master of Professional Engineering**.\n- **ELICOS+ Scholarship (up to 10 weeks refunded):** For packaged ELICOS + coursework applicants who do not yet meet direct English entry; once ELICOS finishes and the principal coursework degree starts, a refund equal to **up to 10 weeks of ELICOS tuition** is deducted across the first three semesters.',
        sourceUrls: [
          'https://www.swinburne.edu.au/courses/scholarships/international-scholarships/',
        ],
      },
      {
        headingEn: 'Automatic offer-letter assessment, excluded degrees, non-stacking, and cost scope',
        bodyEn:
          'Swinburne removes separate scholarship paperwork for its main 2027 international awards: when you apply to commence an eligible Hawthorn campus course, Swinburne **automatically evaluates your prior academic grades** and states any scholarship award directly inside your **letter of offer**.\n\n- **Excluded degrees & nationalities:** Citizens of Australia or New Zealand and Australian permanent residents are ineligible. Both the 20% Swinburne International Scholarship and 30% George Swinburne International Excellence Scholarship exclude the **Bachelor of Aviation and Piloting** (including double degrees), **Master of Physiotherapy**, **Master of Occupational Therapy**, **master degrees by research**, and **doctorate degrees**.\n- **Non-stacking & tuition-only scope:** Recipients cannot hold another Swinburne or external tuition-fee scholarship or reduced-fee arrangement simultaneously (where eligible for multiple Swinburne arrangements, Swinburne applies the **most favourable** option). Awards reduce **tuition fees only** and do **not** cover Overseas Student Health Cover (OSHC), practicum training, or other non-tuition costs. Overall across domestic and international funds, Swinburne awards over **200 scholarships** exceeding **AUD 2.5M annually**.\n\nThis guide provides general educational information, not financial or Australian migration advice — confirm current 2027 scholarship terms, course exclusions, and Subclass 500 visa rules on swinburne.edu.au and immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.swinburne.edu.au/courses/scholarships/international-scholarships/',
          'https://www.swinburne.edu.au/courses/scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need to submit a separate application for Swinburne’s 2027 international scholarships?',
        answerEn:
          'No. When you apply to start an eligible course for the first time in 2027 at Swinburne’s Hawthorn campus, Swinburne automatically assesses your prior grades for available international scholarships and notifies you inside your course letter of offer.',
        sourceUrls: [
          'https://www.swinburne.edu.au/courses/scholarships/international-scholarships/',
        ],
      },
      {
        questionEn: 'Which courses are excluded from the George Swinburne International Excellence Scholarship?',
        answerEn:
          'Both the 30% George Swinburne International Excellence Scholarship and the 20% Swinburne International Scholarship exclude the Bachelor of Aviation and Piloting (including double degrees), Master of Physiotherapy, Master of Occupational Therapy, master degrees by research, and doctorate degrees.',
        sourceUrls: [
          'https://www.swinburne.edu.au/courses/scholarships/international-scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'pte-academic', 'toefl'],
    relatedCollegeSlugs: ['swinburne-university-of-technology'],
    relatedGuideSlugs: [
      'swinburne-university-of-technology-admission-guide',
      'university-scholarships-in-australia-guide',
    ],
    sources: [
      {
        label: 'Swinburne University of Technology — 2027 Scholarships for International Students (20%–30% Tiers & Exclusions)',
        url: 'https://www.swinburne.edu.au/courses/scholarships/international-scholarships/',
      },
      {
        label: 'Swinburne University of Technology — Scholarships Overview (200+ Annual Awards)',
        url: 'https://www.swinburne.edu.au/courses/scholarships/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Swinburne International Scholarship 2027',
      'George Swinburne International Excellence Scholarship 30 percent',
      'Swinburne Women in Engineering Leadership Scholarship',
    ],
  },

  // ── 6. Middle East — Manipal Academy of Higher Education, Dubai ───────────
  {
    slug: 'manipal-academy-of-higher-education-dubai-scholarships-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'MAHE Dubai Merit, Sports & Girl Child Scholarships',
    descriptionEn:
      'Manipal Academy of Higher Education (MAHE) Dubai 2026–2027 scholarships: 15%–30% UG merit, 10%–15% PG/MBA, 100% Girl Child waiver, 7 CGPA rule.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Manipal Academy of Higher Education (MAHE), Dubai Campus (DIAC), Dubai, UAE' },
      { label: '2026–27 merit waivers', value: 'UG: 15%–30% (by CBSE/ISC, A Level, or O Level); PG: 10%; MBA: 15%; Alumni: 25% full programme fee' },
      { label: 'Specialised awards', value: 'Sports Scholarship (5%–50% Year 1); Mahila Sarvashiksha Abhiyan (100% UG tuition waiver); Al Da’em Program' },
      { label: 'Continuation condition', value: 'Minimum 7.0 CGPA in prior year, zero academic backlogs, and clean disciplinary/enrolment standing' },
    ],
    sections: [
      {
        headingEn: '2026–2027 UG merit slabs, PG/MBA waivers, Sports, Alumni, and 100% Girl Child awards',
        bodyEn:
          'For **Admission Year 2026–2027**, **Manipal Academy of Higher Education (MAHE), Dubai Campus** (Dubai International Academic City) publishes transparent merit, alumni, sports, and need-oriented tuition-fee waivers across its undergraduate and postgraduate degrees:\n\n- **Undergraduate Merit Scholarships (15%–30%):** **30%** for CBSE/ISC **above 95%** or **2 A-Star** grades at A Level; **25%** for **90%–95%** or **1 A-Star and 1 A**; **20%** for **80%–89%** or **2 A** (A Level or O Level); and **15%** for **70%–79%** or **1 A and 1 B** (A Level or O Level).\n- **Postgraduate & MBA Merit Scholarships:** Non-MBA postgraduate entrants receive **10%** (with 70% or above UG score and under 3 years of work experience, or 60% or above UG score with more than 3 years of work experience), while **MBA** entrants receive **15%** under the same score and work-experience thresholds. **MAHE Dubai undergraduate alumni** receive a **25% waiver** on the full programme fee.\n- **Sports, Mahila Sarvashiksha Abhiyan & Al Da’em:** National or state team athletes may receive a **5%–50% first-year Sports Scholarship** via Sports Committee interview and document review. The **Mahila Sarvashiksha Abhiyan (Girl Child Scholarship)** — offered in partnership with the **Indian Embassy** — provides a **100% UG tuition waiver** for academically strong Indian female students in the UAE facing financial challenges. The **Al Da’em Scholarship Program** supports deserving students through alumni, corporate, and philanthropic contributions.',
        sourceUrls: [
          'https://www.manipaldubai.com/apply-for-scholarship',
        ],
      },
      {
        headingEn: 'Provisional awards, tuition-only scope, 7.0 CGPA renewal, and annual fee context',
        bodyEn:
          'Scholarships at MAHE Dubai apply strictly to **tuition fees only** — not registration, hostel, or transport fees — and may be offered **provisionally** during online admission using provisional grades, with final confirmation issued once official results are submitted.\n\n- **Annual renewal criteria:** To continue an eligible multi-year scholarship, students must maintain a **minimum 7.0 CGPA** in the previous academic year, incur **zero academic backlogs**, avoid any **indiscipline penalty**, and remain outside academic or financial dropout categories under University policy.\n- **Duration limits:** For **one-year programmes**, waivers cover first-year tuition only; for **postgraduate programmes**, MAHE Dubai notes there is no extended scholarship beyond the initial full-programme-fee award.\n- **Published September 2027 fee context (inclusive of 5% VAT):** Annual undergraduate tuition spans **AED 45,675** (BBA / BSc Information Systems Evening) to **AED 64,050** (Day BTech programmes, BArch, BSc Biotechnology, BSc Food & Nutrition Science), while postgraduate tuition runs **AED 44,625–48,825** for MSc/MTech/MDes/MA and **AED 60,900** for MBA Core.\n\nThis guide provides general educational information, not financial or UAE immigration advice — verify active 2026–2027 scholarship policies, UAE Student visa rules, and VAT-inclusive tuition schedules on manipaldubai.com.',
        sourceUrls: [
          'https://www.manipaldubai.com/apply-for-scholarship',
          'https://www.manipaldubai.com/fees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What CGPA is needed to retain a MAHE Dubai merit scholarship after Year 1?',
        answerEn:
          'MAHE Dubai requires recipients to achieve at least a 7.0 CGPA in the previous academic year, have zero academic backlogs, have no disciplinary sanctions, and remain in good academic and financial standing.',
        sourceUrls: [
          'https://www.manipaldubai.com/apply-for-scholarship',
        ],
      },
      {
        questionEn: 'Can I receive a MAHE Dubai scholarship offer before my final Grade 12 results are released?',
        answerEn:
          'Yes. MAHE Dubai allows applicants to apply online with provisional grades and may issue a provisional scholarship offer during admissions, with final award confirmation granted once final exam results are submitted.',
        sourceUrls: [
          'https://www.manipaldubai.com/apply-for-scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat'],
    relatedCollegeSlugs: ['manipal-academy-of-higher-education-dubai', 'rit-dubai'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-manipal-dubai',
      'merit-and-need-based-aid-at-gulf-universities',
    ],
    sources: [
      {
        label: 'MAHE Dubai — 2026–2027 Scholarships (UG/PG/MBA Slabs, Sports, Alumni, Girl Child & 7 CGPA Renewal)',
        url: 'https://www.manipaldubai.com/apply-for-scholarship',
      },
      {
        label: 'MAHE Dubai — Courses & Fee Structure (September 2027 Annual Tuition Inclusive of 5% VAT)',
        url: 'https://www.manipaldubai.com/fees',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Manipal Dubai scholarships 2026 2027',
      'MAHE Dubai merit scholarship 30 percent',
      'Mahila Sarvashiksha Abhiyan Girl Child Scholarship Dubai',
    ],
  },

  // ── 7. East & Southeast Asia — The University of Tokyo Fellowship ─────────
  {
    slug: 'university-of-tokyo-fellowship-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'The University of Tokyo Fellowship (JPY 200,000/Mo)',
    descriptionEn:
      'The University of Tokyo Fellowship (Special Scholarship for International Students): JPY 200,000/month research grant, duration, and school workflow.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'The University of Tokyo (UTokyo), Tokyo, Japan' },
      { label: 'Monthly grant & duration', value: 'JPY 200,000/month research grant-in-aid for standard graduate degree period (up to 1 year for research students)' },
      { label: 'Published scale (AY 2025)', value: '44 new recipients selected in AY 2025 (110 active graduate fellows; 952 cumulative awardees as of March 2026)' },
      { label: 'Application channel', value: 'Submitted exclusively through the applicant’s affiliated or prospective UTokyo Graduate School' },
    ],
    sections: [
      {
        headingEn: 'JPY 200,000 monthly research grant-in-aid, duration, and donor-supported tracks',
        bodyEn:
          'Established in **2004** (also known as **The University of Tokyo Special Scholarship for International Students**), **The University of Tokyo Fellowship** provides direct research grant-in-aid support to outstanding **self-funded international graduate students** enrolling at **The University of Tokyo**.\n\n- **Monthly stipend & tenure:** Recipients receive a monthly research grant-in-aid of **JPY 200,000** for the **standard period of study** of their Master’s or Doctoral graduate programme (or **up to one year** for non-degree research students).\n- **Cohort scale:** In **AY 2025**, UTokyo selected **44 new recipients**, bringing active graduate fellows to **110** and cumulative awardees since 2004 to **952** as of March 2026.\n- **Targeted donor-funded tracks:** Alongside the general fellowship, UTokyo lists the **Koga Shinsuke Scholarship** (established 2016 under the Fellowship Implementation Guidelines specifically for graduate citizens of the **United States or the United Kingdom**). UTokyo also notes that the separate Fu Delin Scholarship is **no longer granted to new recipients** from AY 2025 onwards.',
        sourceUrls: [
          'https://www.u-tokyo.ac.jp/en/prospective-students/fellowship.html',
          'https://www.u-tokyo.ac.jp/en/prospective-students/scholarships.html',
        ],
      },
      {
        headingEn: 'Graduate-school-routed application and complementary UTokyo financial support',
        bodyEn:
          'Prospective international graduate students **cannot apply directly to central UTokyo headquarters** for The University of Tokyo Fellowship.\n\n- **How to apply:** All applications must be submitted **through your affiliated or prospective UTokyo Graduate School** (for example, the relevant Graduate School international office), which sets department-specific application procedures and nomination deadlines under the annual **AY 2026 Application Guidelines**.\n- **Broader UTokyo funding context:** Prospective students who are not selected for the Fellowship can also review UTokyo’s other published scholarship and fee-support pathways — including **MEXT** scholarships, the **MEXT Honors Scholarship for Privately Financed International Students**, the **University Scholarship for PEAK Students** (check active intake status), private-organization awards, and UTokyo’s **Admission Fee and Tuition Fee Exemption** system.\n\nThis guide provides general educational information, not financial or Japanese immigration advice — confirm active Graduate School nomination calendars, tuition exemption criteria, and Japanese Student residence rules directly on u-tokyo.ac.jp.',
        sourceUrls: [
          'https://www.u-tokyo.ac.jp/en/prospective-students/fellowship.html',
          'https://www.u-tokyo.ac.jp/en/prospective-students/scholarships.html',
          'https://www.u-tokyo.ac.jp/en/prospective-students/tuition_scholarships.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much does The University of Tokyo Fellowship pay per month?',
        answerEn:
          'Recipients receive a monthly research grant-in-aid of JPY 200,000 for the standard duration of their UTokyo graduate degree programme, or up to one year for research students.',
        sourceUrls: [
          'https://www.u-tokyo.ac.jp/en/prospective-students/fellowship.html',
        ],
      },
      {
        questionEn: 'How do prospective international students apply for The University of Tokyo Fellowship?',
        answerEn:
          'Applications must be submitted through the international or student-affairs office of your affiliated or prospective UTokyo Graduate School rather than centrally; contact your target Graduate School for its nomination schedule and document requirements.',
        sourceUrls: [
          'https://www.u-tokyo.ac.jp/en/prospective-students/fellowship.html',
        ],
      },
    ],
    relatedExamSlugs: ['jlpt', 'toefl', 'ielts', 'gre'],
    relatedCollegeSlugs: ['university-of-tokyo', 'kyoto-university'],
    relatedGuideSlugs: [
      'university-of-tokyo-admission-guide',
      'japanese-government-scholarship-application-process',
    ],
    sources: [
      {
        label: 'The University of Tokyo — The University of Tokyo Fellowship (JPY 200,000/Month & Graduate School Application)',
        url: 'https://www.u-tokyo.ac.jp/en/prospective-students/fellowship.html',
      },
      {
        label: 'The University of Tokyo — Prospective Students Scholarships Overview',
        url: 'https://www.u-tokyo.ac.jp/en/prospective-students/scholarships.html',
      },
      {
        label: 'The University of Tokyo — Tuition, Fee Exemptions & Scholarships Portal',
        url: 'https://www.u-tokyo.ac.jp/en/prospective-students/tuition_scholarships.html',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'The University of Tokyo Fellowship',
      'UTokyo Special Scholarship for International Students',
      'University of Tokyo JPY 200000 graduate grant',
    ],
  },

  // ── 8. Russia & CIS — Moscow Polytechnic University Scholarships ──────────
  {
    slug: 'moscow-polytechnic-university-international-and-state-scholarships-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'Moscow Polytech International & State Scholarships',
    descriptionEn:
      'Moscow Polytechnic University scholarships: Russian Government Quota, Open Doors Olympiad, paid-basis merit awards, and state academic stipends.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Moscow Polytechnic University (Moscow Polytech), Moscow, Russia' },
      { label: 'International tuition-free paths', value: 'Russian Government Scholarship (Quota, incl. 1-yr Russian prep) & Open Doors Olympiad (14 subject areas)' },
      { label: 'Institutional & state stipends', value: 'State Academic & Increased State Academic (budget track) + Moscow Polytech Paid-Basis Scholarship (contract track)' },
      { label: 'Non-covered quota costs', value: 'Airfare/transport, monthly living costs, accommodation, health insurance, and document translation' },
    ],
    sections: [
      {
        headingEn: 'Russian Government Quota, Open Doors Olympiad, and “Russia in the World” international grants',
        bodyEn:
          '**Moscow Polytechnic University (Moscow Polytech)** outlines three primary national pathways for international students seeking tuition-free study or financial support in Moscow:\n\n- **Russian Government Scholarship (Quota):** Covers **full tuition fees**, a **small monthly allowance**, an optional **one-year preparatory Russian language course** (most programmes are taught in Russian), and **special nominal-fee residence rates**. Moscow Polytech explicitly warns that the quota does **not** cover airfare/transport, monthly living expenses, regular accommodation charges, health insurance, or document translation costs. Candidates register on the federal **Study in Russia** portal and select **Moscow Polytechnic University as their first choice**.\n- **Open Doors: Russian Scholarship Project:** Organised by the **Association of Global Universities** with the Ministry of Science and Higher Education and Rossotrudnichestvo, offering tuition-free admission across **14 broad subject areas** for bachelor’s, master’s, doctoral, and postdoctoral tracks (conducted **online in English and Russian, free of charge**).\n- **Federal grant support (launched 2025):** Under the Ministry’s federal project **“Russia in the World”**, eligible talented international students may receive support covering travel to/from Russia, monthly financial assistance, health insurance, and university accommodation compensation subject to programme terms.',
        sourceUrls: [
          'https://mospolytech.ru/en/mezhdunarodnaja-dejatelnost/scholarships-for-international-students/',
        ],
      },
      {
        headingEn: 'Statutory State Academic, Paid-Basis Merit, and Named Moscow Government scholarships',
        bodyEn:
          'Under Russia’s statutory university disclosure (sveden/grants/), **Moscow Polytech** administers monthly institutional and federal stipends for enrolled full-time students — notably including a dedicated merit award open to **fee-paying contract students** as well as budget-funded scholars:\n\n- **State Academic & Increased State Academic Scholarships:** Awarded per semester and paid monthly to full-time federal-budget students (first-semester freshmen receive the base stipend automatically; continuing semesters require **no “satisfactory” grades and no academic arrears**). Full-time budget students — **explicitly including foreign citizens and stateless persons** — may compete for the **Increased State Academic Scholarship** for excellence in academics, research, civic work, culture, or sport.\n- **Moscow Polytech Paid-Basis Scholarship:** Awarded competitively per semester (paid monthly) to **full-time fee-paying contract students** in bachelor’s, specialist, or master’s degrees — **including foreign nationals** — for achievements across study, research, public activity, culture, or sport (forfeited upon a “satisfactory” mark, arrears, disciplinary penalty, or transfer to budget status).\n- **Regional & federal named awards:** Moscow Polytech also participates in the **Moscow Government Named Scholarship** (Government of Moscow Decree No. 534-PP), **V.S. Chernomyrdin Scholarship** (Government Decree No. 558 of 26 April 2025), and federal **President / Government of the Russian Federation** scholarships (for eligible Russian citizens).\n\nThis guide provides general educational information, not financial or Russian immigration advice — confirm active stipend orders, Study in Russia quota calls, and Russian visa rules on mospolytech.ru.',
        sourceUrls: [
          'https://mospolytech.ru/sveden/grants/',
          'https://mospolytech.ru/en/mezhdunarodnaja-dejatelnost/scholarships-for-international-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can fee-paying international students at Moscow Polytechnic University earn an institutional scholarship?',
        answerEn:
          'Yes. Moscow Polytech’s statutory grants register lists the Moscow Polytech Paid-Basis Scholarship, awarded competitively each semester (paid monthly) to full-time contract bachelor’s, specialist, and master’s students — explicitly including foreign nationals — with no “satisfactory” grades, no arrears, and strong academic, research, civic, cultural, or sporting achievements.',
        sourceUrls: [
          'https://mospolytech.ru/sveden/grants/',
        ],
      },
      {
        questionEn: 'What expenses are not covered by the Russian Government Quota Scholarship at Moscow Polytech?',
        answerEn:
          'Moscow Polytech notes that while the Quota covers tuition, a small monthly allowance, a 1-year preparatory Russian course if needed, and nominal-fee residence rates, students must self-fund airfare and transport, monthly living expenses, accommodation, health insurance, and document translations.',
        sourceUrls: [
          'https://mospolytech.ru/en/mezhdunarodnaja-dejatelnost/scholarships-for-international-students/',
        ],
      },
    ],
    relatedExamSlugs: ['ege-russia', 'torfl'],
    relatedCollegeSlugs: ['moscow-polytechnic-university'],
    relatedGuideSlugs: [
      'moscow-polytechnic-university-admission-guide',
      'russian-government-scholarship-and-open-doors',
    ],
    sources: [
      {
        label: 'Moscow Polytechnic University — Scholarships for International Students (Quota, Open Doors & Federal Grants)',
        url: 'https://mospolytech.ru/en/mezhdunarodnaja-dejatelnost/scholarships-for-international-students/',
      },
      {
        label: 'Moscow Polytechnic University — Statutory Scholarships & Student Support Register (sveden/grants)',
        url: 'https://mospolytech.ru/sveden/grants/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Moscow Polytechnic University scholarships',
      'Moscow Polytech Russian Government Quota Open Doors',
      'Moscow Polytech paid-basis international scholarship',
    ],
  },

  // ── 9. India — IISc Bangalore Scholarships & Fellowships ──────────────────
  {
    slug: 'iisc-bangalore-scholarships-and-fellowships-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'common',
    titleEn: 'IISc Bangalore Scholarships & Fellowships Guide',
    descriptionEn:
      'IISc Bangalore fellowships: INR 37,000/42,000 JRF/SRF (Ph.D., 5 yrs), INR 12,400/mo M.Tech/M.Des (2 yrs), IIT CFTI 8.0 CGPA rule, and refund policy.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Indian Institute of Science (IISc), Bengaluru, Karnataka, India' },
      { label: 'Published monthly rates', value: 'Ph.D.: INR 37,000 (JRF) / INR 42,000 (SRF); Int. Ph.D.: INR 16,000 / 37,000 / 42,000; M.Tech / M.Des / M.Tech (Res): INR 12,400' },
      { label: 'Maximum tenure', value: 'Up to 2 years for M.Tech / M.Des / M.Tech (Research); up to 5 years for Ph.D.' },
      { label: 'Key exclusions & exception', value: 'BS (Res), B.Tech, M.Sc., M.Mgt., 1-yr M.Engg., Joint M.Tech & employer-salaried excluded (IIT B.Tech ≥8.0 CGPA CFTI exception)' },
    ],
    sections: [
      {
        headingEn: 'Monthly JRF/SRF, Integrated Ph.D., and M.Tech/M.Des fellowship rates and duration limits',
        bodyEn:
          'The **Indian Institute of Science (IISc), Bengaluru** awards institutional and national-agency scholarships and fellowships from the **date of joining** across its core postgraduate coursework and research degrees:\n\n- **Ph.D. Fellowship:** **INR 37,000/month (JRF)** rising to **INR 42,000/month (SRF)** for a maximum period of **5 years**.\n- **Integrated Ph.D. Fellowship:** **INR 16,000/month** initially, progressing to **INR 37,000/month (JRF)** and **INR 42,000/month (SRF)**.\n- **M.Tech., M.Des. & M.Tech. (Research) Scholarship:** **INR 12,400/month** for a maximum period of **2 years**.\n- **Funding agencies & corporate fellowships:** Depending on entry mode, eligible students draw funding via **CSIR, UGC, DBT, ICMR, MHRD/MoE, AICTE, DAE (NBHM), or DST** and must submit their joining report immediately upon enrolment to activate payment. Deserving students may also access industry/agency scholarships from **GE, Infosys, IBM, HP, Tata, Philips, Bell Lab, Microsoft, and DeitY**.',
        sourceUrls: [
          'https://www.iisc.ac.in/admissions/fees-and-scholarships/',
        ],
      },
      {
        headingEn: 'Excluded degrees, IIT CFTI 8.0 CGPA exception, midway-exit refund rule, and tuition context',
        bodyEn:
          'IISc defines strict eligibility boundaries, a midway-withdrawal repayment rule, and transparent annual fee context on its official fees and scholarships page:\n\n- **Ordinarily excluded programmes:** Students admitted to **BS (Research), B.Tech., M.Sc., M.Mgt., M.Tech. via CFTI mode, Joint M.Tech. in Semiconductor Technology, and the 1-year M.Engg.** are ordinarily **not entitled** to Institute-funded fellowships (though they may avail external-agency scholarships under those agencies’ terms). Students receiving a salary from an employer or sponsor are also **ineligible**.\n- **IIT CFTI ≥8.0 CGPA exception:** B.E./B.Tech. graduates from IITs with a **CGPA of 8.0 or above** (10-point scale) admitted to M.Tech. through the **CFTI mode** may be considered for the **INR 12,400/month** assistantship under Ministry of Education guidelines; IIT graduates with ≥8.0 CGPA admitted to M.Tech. (Research) in project mode may similarly switch to an Institute/MoE fellowship.\n- **Midway-exit refund & annual fee context:** M.Tech. and M.Des. entrants automatically agree not to leave midway; leaving midway requires **refunding the entire scholarship drawn** before departure. For GN/OBC/EWS entrants, published annual tuition is **INR 20,000** (Ph.D.) and **INR 15,000** (M.Tech., M.Des., M.Tech. Res, and Int. Ph.D. for the first two years, thereafter on par with Ph.D. at INR 20,000), with tuition **fully waived for SC/ST/PwD** (compulsory institute medical insurance applies; non-deposit fees escalate 5% annually).\n\nThis guide provides general educational information, not financial advice — verify active fellowship orders, MoE circulars, and annual fee schedules directly on iisc.ac.in.',
        sourceUrls: [
          'https://www.iisc.ac.in/admissions/fees-and-scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are IISc Bangalore B.Tech., BS (Research), M.Sc., and M.Mgt. students eligible for Institute-funded fellowships?',
        answerEn:
          'No. IISc states that BS (Research), B.Tech., M.Sc., M.Mgt., Joint M.Tech., 1-year M.Engg., and non-IIT CFTI M.Tech. students are ordinarily not entitled to Institute-funded scholarships, though they may apply for external-agency scholarships if eligible.',
        sourceUrls: [
          'https://www.iisc.ac.in/admissions/fees-and-scholarships/',
        ],
      },
      {
        questionEn: 'What happens if an IISc M.Tech. or M.Des. student leaves the programme midway after receiving scholarship payments?',
        answerEn:
          'IISc specifies that M.Tech. and M.Des. students assure upon joining that they will not leave midway; if forced to withdraw midway due to unavoidable circumstances, they must refund the entire scholarship amount drawn before leaving the Institute.',
        sourceUrls: [
          'https://www.iisc.ac.in/admissions/fees-and-scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['gate', 'jee-advanced', 'iit-jam', 'cat'],
    relatedCollegeSlugs: ['iisc-bangalore'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iisc-bangalore',
      'national-scholarship-portal-guide',
    ],
    sources: [
      {
        label: 'IISc Bangalore — Fee Structure and Scholarships/Fellowships (JRF/SRF, M.Tech/M.Des, CFTI Exception & Refund Rule)',
        url: 'https://www.iisc.ac.in/admissions/fees-and-scholarships/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'IISc Bangalore fellowships JRF SRF 37000 42000',
      'IISc M.Tech scholarship 12400',
      'IISc Bangalore Integrated PhD stipend',
    ],
  },
];

/**
 * Bidirectional reverse-link hook for Wave 21A's 9 paired existing university admission guides.
 * Preserves each existing guide's original `lastVerified` and stamps `contentUpdated: '2026-12-14'`
 * strictly where `lastVerified < '2026-12-14'` (§5).
 */
const WAVE21A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-university-of-edinburgh': [
    'edinburgh-global-undergraduate-mathematics-scholarships-guide',
  ],
  'how-to-get-admission-in-epfl': [
    'epfl-master-excellence-fellowships-guide',
  ],
  'queens-university-admission-guide': [
    'queens-university-major-admission-awards-guide',
  ],
  'how-to-get-into-stanford': [
    'stanford-knight-hennessy-scholars-guide',
  ],
  'swinburne-university-of-technology-admission-guide': [
    'swinburne-international-scholarships-guide',
  ],
  'how-to-get-admission-in-manipal-dubai': [
    'manipal-academy-of-higher-education-dubai-scholarships-guide',
  ],
  'university-of-tokyo-admission-guide': [
    'university-of-tokyo-fellowship-guide',
  ],
  'moscow-polytechnic-university-admission-guide': [
    'moscow-polytechnic-university-international-and-state-scholarships-guide',
  ],
  'how-to-get-admission-in-iisc-bangalore': [
    'iisc-bangalore-scholarships-and-fellowships-guide',
  ],
};

export function applyWave21AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE21A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
  if (!extra) return guide;
  const merged = Array.from(new Set([...guide.relatedGuideSlugs, ...extra]));
  if (merged.length === guide.relatedGuideSlugs.length) return guide;
  return {
    ...guide,
    relatedGuideSlugs: merged,
    ...(guide.lastVerified < '2026-12-14' ? { contentUpdated: '2026-12-14' } : {}),
  };
}
