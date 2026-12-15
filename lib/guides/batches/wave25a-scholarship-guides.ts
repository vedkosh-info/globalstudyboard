import type { Guide } from '@/lib/guides';

/**
 * Wave 25A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations):
 *   1. uk-ireland          — University of Sheffield International Undergraduate Scholarship 2027 (Sheffield, UK)
 *   2. europe              — Erasmus Trustfonds Scholarship (Erasmus University Rotterdam, Netherlands)
 *   3. canada              — York University President’s International Scholarship of Excellence (PISE) (Toronto, ON)
 *   4. usa                 — Emory University Scholar Programs (Woodruff Scholars) (Atlanta & Oxford, GA)
 *   5. australia-nz        — Charles Darwin University Vice-Chancellor’s International High Achievers Scholarship (VCIHAS) (Darwin, NT)
 *   6. middle-east         — Qatar Foundation (QF) Need-Based Grant Program for CMU-Q Students (Doha, Qatar)
 *   7. east-southeast-asia — Hong Kong Baptist University (HKBU) Admission Scholarships (Hong Kong)
 *   8. russia              — American University of Central Asia (AUCA) Financial Aid & Scholarships (Bishkek, Kyrgyzstan)
 *   9. india               — IIT Bombay Merit-cum-Means (MCM) Scholarship & Undergraduate Fee Remission (Mumbai, Maharashtra)
 *
 * Every award value, eligibility criterion, deadline, exclusion, and URL was verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true) official Tier-1 pages/PDFs on 2026-12-14.
 */
export const WAVE25A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — University of Sheffield International Undergraduate Scholarship 2027
  {
    slug: 'university-of-sheffield-international-undergraduate-scholarship-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'University of Sheffield International Undergraduate Scholarship 2027',
    descriptionEn:
      'University of Sheffield International Undergraduate Scholarship 2027: automatic £2,500/year tuition discount (max £10,000), June 2 deadline & rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'The University of Sheffield, Sheffield, United Kingdom' },
      { label: 'Award value', value: '£2,500 per academic year as an automatic tuition fee discount (maximum £10,000 across a 4-year degree)' },
      { label: 'Key UCAS deadline', value: 'Select Sheffield as Firm or Insurance choice before 4pm UK time on Wednesday 2 June 2027 (no extra form)' },
      { label: 'Exclusions & renewal', value: 'Excludes Medicine (A100/A101), Dentistry (A200) & placement/abroad years; renewable with 60% average and 120 credits/year' },
    ],
    sections: [
      {
        headingEn: 'Automatic £2,500/year tuition discount, June 2027 choice deadline, and excluded degrees',
        bodyEn:
          'The **University of Sheffield** awards the **International Undergraduate Scholarship 2027** automatically as a **£2,500 per academic year** tuition fee discount — up to a **maximum of £10,000** across a four-year undergraduate programme — with **no separate scholarship application form** required in the first or any subsequent year.\n\n- **September 2027 intake & UCAS choice deadline:** Eligible international fee-paying students must commence an undergraduate degree at Sheffield in **September 2027** and select The University of Sheffield as their **firm or insurance choice before 4pm (UK time) on Wednesday 2 June 2027**.\n- **Eligible & excluded courses:** All undergraduate degree courses are included **except Medicine (A100/A101) and Dentistry (A200)**.\n- **Year 2 / Year 3 direct entry:** Entrants joining in Year 2 or Year 3 remain eligible provided they are not already receiving a scholarship or award through a collaborative programme with their home institution.',
        sourceUrls: [
          'https://sheffield.ac.uk/international/fees-and-funding/scholarships/undergraduate/international-undergraduate-scholarship-2027',
        ],
      },
      {
        headingEn: 'Renewal threshold (60% average and 120 credits), placement exclusion, and stacking limits',
        bodyEn:
          'Although initial selection is automatic once the June 2 choice condition is satisfied, ongoing annual disbursement depends on academic progression and degree structure.\n\n- **Annual renewal standard:** The £2,500 discount applies to each subsequent academic year subject to achieving a **60% (weighted mean grade) average or above** and completing at least **120 credits** in the preceding academic year.\n- **Years not covered:** The scholarship does **not apply** to compulsory or optional years in industry, work placements, or a year abroad.\n- **Non-stacking, self-funded & non-deferral rules:** Sheffield states that the scholarship **cannot be awarded in conjunction with any other scholarship or discount offered by the University unless explicitly stated**, nor with full or partial funding from an external sponsor (excluding repayable loans). Recipients must be **self-funded, full-time on-campus** overseas fee-paying students (online/distance learning, non-USIC Foundation years, MArch, and PGCE are excluded), and **deferring entry to another year forfeits the award**.\n\nThis guide provides general educational information, not financial or UK immigration advice — verify 2027/28 tuition fees, full scholarship terms, and UKVI Student route rules directly on sheffield.ac.uk and gov.uk.',
        sourceUrls: [
          'https://sheffield.ac.uk/international/fees-and-funding/scholarships/undergraduate/international-undergraduate-scholarship-2027',
          'https://sheffield.ac.uk/international/fees-and-funding/scholarships/undergraduate',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need to submit a separate application form for the University of Sheffield International Undergraduate Scholarship 2027?',
        answerEn:
          'No. Sheffield awards the £2,500/year tuition discount automatically in Year 1 and subsequent eligible years provided you start in September 2027 (outside Medicine A100/A101 and Dentistry A200) and make Sheffield your firm or insurance choice before 4pm UK time on Wednesday 2 June 2027.',
        sourceUrls: [
          'https://sheffield.ac.uk/international/fees-and-funding/scholarships/undergraduate/international-undergraduate-scholarship-2027',
        ],
      },
      {
        questionEn: 'What grades do I need to keep the £2,500 Sheffield scholarship each year?',
        answerEn:
          'You must achieve a 60% weighted mean grade or above and pass at least 120 credits in the previous academic year. The discount does not apply during a year in industry, work placement, or year abroad.',
        sourceUrls: [
          'https://sheffield.ac.uk/international/fees-and-funding/scholarships/undergraduate/international-undergraduate-scholarship-2027',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic', 'a-levels'],
    relatedCollegeSlugs: ['university-of-sheffield'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-sheffield',
      'university-of-manchester-global-futures-scholarship-guide',
    ],
    sources: [
      {
        label: 'The University of Sheffield — International Undergraduate Scholarship 2027 (Terms & June 2 Deadline)',
        url: 'https://sheffield.ac.uk/international/fees-and-funding/scholarships/undergraduate/international-undergraduate-scholarship-2027',
      },
      {
        label: 'The University of Sheffield — Undergraduate Scholarships for International Students',
        url: 'https://sheffield.ac.uk/international/fees-and-funding/scholarships/undergraduate',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'University of Sheffield International Undergraduate Scholarship 2027',
      'Sheffield automatic 2500 international tuition discount',
      'UK undergraduate international scholarship Sheffield',
    ],
  },

  // ── 2. Europe — Erasmus Trustfonds Scholarship (Erasmus University Rotterdam)
  {
    slug: 'erasmus-university-rotterdam-trustfonds-scholarship-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'Erasmus Trustfonds Scholarship (EUR Rotterdam) Guide',
    descriptionEn:
      'Erasmus Trustfonds Scholarship at Erasmus University Rotterdam: €17,500 Master’s grant across 8 participating EUR schools, eligibility & school deadlines.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Erasmus Trustfonds / Erasmus University Rotterdam (EUR), Rotterdam, Netherlands' },
      { label: 'Award amount', value: '€17,500 towards housing, living costs, and statutory tuition fee' },
      { label: 'Study level & schools', value: 'Master’s level across 8 participating EUR schools (ESL, ESSB, ESHCC, ESHPM, RSM, ESE, ESPhil, EMC)' },
      { label: 'Eligibility & deadlines', value: 'High-achieving Master’s entrants unable to self-finance; eligible nationalities and closing dates vary per school' },
    ],
    sections: [
      {
        headingEn: '€17,500 Master’s grant coverage, core criteria, and eight participating EUR schools',
        bodyEn:
          'Administered through **Erasmus University Rotterdam (EUR)** and backed by **Erasmus Trustfonds** (founded to support EUR research and education projects), the **Erasmus Trustfonds Scholarship** awards **€17,500** toward **housing, living costs, and the statutory tuition fee** for incoming **Master’s** students.\n\n- **Three core requirements:** Applicants must plan to start a **Master’s programme** at Erasmus University Rotterdam, be considered a **high-achieving student**, and be **unable to finance their studies themselves**.\n- **Eight participating schools:** Applications are handled at the school level across **Erasmus School of Law (ESL)**, **Erasmus School of Social and Behavioural Sciences (ESSB)**, **Erasmus School of History, Culture and Communication (ESHCC)**, **Erasmus School of Health Policy and Management (ESHPM)**, **Rotterdam School of Management (RSM)**, **Erasmus School of Economics (ESE)**, **Erasmus School of Philosophy (ESPhil)**, and **Erasmus MC (EMC)**.',
        sourceUrls: [
          'https://www.eur.nl/en/scholarship/erasmus-trustfonds-scholarship',
        ],
      },
      {
        headingEn: 'School-specific nationality scope, 2027–2028 autumn cycle updates, and how to check deadlines',
        bodyEn:
          'Unlike single-portal national scholarships, EUR decentralises eligibility checks and application deadlines directly to each participating faculty.\n\n- **Nationalities & deadlines vary per school:** EUR states explicitly that both **eligible nationalities** and **application deadlines vary per school**, and that **2027–2028** application details publish in the **autumn**.\n- **School portal first:** Prospective Master’s applicants must follow the dedicated scholarship page of their target school (ESL, ESSB, ESHCC, ESHPM, RSM, ESE, ESPhil, or EMC) and can direct general queries to **scholarships@eur.nl**, while also reviewing EUR’s broader catalogue of funding options for students coming to Rotterdam.\n\nThis guide provides general educational information, not financial or Dutch immigration advice — verify your target EUR school’s active 2027–2028 nationality rules, tuition fee gap, and IND residence-permit proof-of-funds rules directly on eur.nl and ind.nl.',
        sourceUrls: [
          'https://www.eur.nl/en/scholarship/erasmus-trustfonds-scholarship',
          'https://www.eur.nl/en/education/practical-matters/scholarships-grants/students-coming-rotterdam',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much does the Erasmus Trustfonds Scholarship pay and what costs does it cover?',
        answerEn:
          'EUR states the Erasmus Trustfonds Scholarship provides €17,500 intended to help cover housing, living costs, and the statutory tuition fee for Master’s students at participating EUR schools.',
        sourceUrls: [
          'https://www.eur.nl/en/scholarship/erasmus-trustfonds-scholarship',
        ],
      },
      {
        questionEn: 'Is there one university-wide nationality list and deadline for the Erasmus Trustfonds Scholarship?',
        answerEn:
          'No. EUR states that eligible nationalities and closing dates vary across the eight participating schools (ESL, ESSB, ESHCC, ESHPM, RSM, ESE, ESPhil, and EMC), so applicants must confirm requirements on their target school’s webpage.',
        sourceUrls: [
          'https://www.eur.nl/en/scholarship/erasmus-trustfonds-scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['erasmus-university-rotterdam'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-erasmus-university-rotterdam',
      'sciences-po-emile-boutmy-scholarship-guide',
    ],
    sources: [
      {
        label: 'Erasmus University Rotterdam — Erasmus Trustfonds Scholarship (€17,500 Grant & 8 Participating Schools)',
        url: 'https://www.eur.nl/en/scholarship/erasmus-trustfonds-scholarship',
      },
      {
        label: 'Erasmus University Rotterdam — Scholarships & Grants for Students Coming to Rotterdam',
        url: 'https://www.eur.nl/en/education/practical-matters/scholarships-grants/students-coming-rotterdam',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Erasmus Trustfonds Scholarship EUR Rotterdam',
      'Erasmus University Rotterdam 17500 Masters scholarship',
      'Netherlands Masters scholarship RSM ESE ESL',
    ],
  },

  // ── 3. Canada — York University President’s International Scholarship of Excellence (PISE)
  {
    slug: 'york-university-presidents-international-scholarship-of-excellence-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'international',
    titleEn: 'York University President’s International Scholarship of Excellence',
    descriptionEn:
      'York University President’s International Scholarship of Excellence (PISE): CAD 180,000 over 4 years, Jan 27 2027 student deadline & school nomination.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Provider & location', value: 'York University, Toronto, Ontario, Canada' },
      { label: 'Award value', value: 'CAD 180,000 over four years (CAD 45,000 per year) plus mentorship, Career Ready Conference & faculty networking' },
      { label: 'Fall 2027 deadlines', value: 'Student application: January 27, 2027 (11:59 p.m. EST); School nomination & reference: February 4, 2027 (11:59 p.m. EST)' },
      { label: 'Core eligibility & cap', value: 'International direct high-school entrants (<21 yrs, <2 yrs post-grad, 80%/A min avg); max 2 nominations per school/year; non-stackable with automatic entrance tiers' },
    ],
    sections: [
      {
        headingEn: 'CAD 180,000 award value, high-school eligibility rules, and two-per-school nomination cap',
        bodyEn:
          'York University’s flagship international undergraduate merit award — the **President’s International Scholarship of Excellence (PISE)** — is valued at **CAD 180,000 over four years (CAD 45,000 per year)**. Alongside funding, President’s International Scholars receive peer mentoring from day one, complimentary annual registration for York’s Career Ready Conference, and faculty networking opportunities.\n\n- **Strict high-school applicant definition (Fall 2027):** Candidates must enter the first year of an undergraduate degree at York in **Fall 2027**, hold international student status subject to international tuition fees, be **under 21 years old by December 31** of their admission calendar year, have been **out of full-time high school for less than two years**, and have **not attempted accredited college or university studies**.\n- **Academic & school nomination floor:** Applicants need a minimum final admission average of **80% (A) or equivalent**, leadership and volunteer/extracurricular commitment, and an official nomination from a high school guidance counsellor, principal, or senior school official. Each high school may submit a **maximum of two nominations per year**.',
        sourceUrls: [
          'https://futurestudents.yorku.ca/presidents-international-scholarship-excellence',
          'https://futurestudents.yorku.ca/presidents-international-scholarship-excellence-application-guides',
        ],
      },
      {
        headingEn: 'Application steps, Jan 27 / Feb 4, 2027 deadlines, and non-stacking with automatic awards',
        bodyEn:
          'Candidates must first apply for Fall 2027 undergraduate admission at York University to obtain a **York University Reference Number**, which unlocks the online scholarship portal.\n\n- **Required student submission (due January 27, 2027 at 11:59 p.m. EST):** A personal statement (**maximum 500 words**) addressing goals, leadership, and community involvement; up to **3 extracurricular/community activities**; up to **3 previous awards**; nominator contact details (plus an optional community reference letter); and a **financial profile** estimating total funding available for three to four years.\n- **School nominator step (due February 4, 2027 at 11:59 p.m. EST):** After student submission, York emails the nominator a link to confirm nomination and upload a signed reference letter on official school letterhead.\n- **Automatic entrance awards & stacking rule:** International direct-entry students for Fall/Winter 2027/28 are also automatically considered for York’s automatic entrance scholarships ranging from **CAD 2,500 to CAD 37,500** (including the renewable/regainable **York International Scholarship of Distinction** at CAD 15,000 Year 1 + CAD 7,500 Years 2–4 for 90%+ averages outside CS/Cybersecurity/Engineering unless in the Ontario curriculum, and **York International Merit Award** up to CAD 25,000 for 80%–89.9%; renewal requires 24 York credits/year and 7.5 GPA). However, automatic international entrance scholarships **cannot be held in conjunction with the President’s International Scholarship of Excellence**.\n\nThis guide provides general educational information, not financial or Canadian immigration advice — verify active Fall 2027 PISE terms, renewal GPA policies, and IRCC study-permit rules directly on futurestudents.yorku.ca and canada.ca.',
        sourceUrls: [
          'https://futurestudents.yorku.ca/presidents-international-scholarship-excellence-application-guides',
          'https://futurestudents.yorku.ca/financing-your-degree/international-scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the Fall 2027 student and school-nominator deadlines for York University’s PISE scholarship?',
        answerEn:
          'Students must submit their online PISE application using their York Reference Number by January 27, 2027 at 11:59 p.m. EST, and their school nominator must submit the official nomination confirmation and letterhead reference letter by February 4, 2027 at 11:59 p.m. EST.',
        sourceUrls: [
          'https://futurestudents.yorku.ca/presidents-international-scholarship-excellence-application-guides',
        ],
      },
      {
        questionEn: 'Can a PISE recipient also hold York’s automatic International Scholarship of Distinction?',
        answerEn:
          'No. York University explicitly states that International Automatic Entrance Scholarships (CAD 2,500 to CAD 37,500) cannot be held in conjunction with the President’s International Scholarship of Excellence.',
        sourceUrls: [
          'https://futurestudents.yorku.ca/financing-your-degree/international-scholarships',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test'],
    relatedCollegeSlugs: ['york-university'],
    relatedGuideSlugs: [
      'york-university-admission-guide',
      'university-of-ottawa-international-english-and-french-scholarships-guide',
    ],
    sources: [
      {
        label: 'York University — President’s International Scholarship of Excellence (CAD 180,000 Overview)',
        url: 'https://futurestudents.yorku.ca/presidents-international-scholarship-excellence',
      },
      {
        label: 'York University — PISE Student & Educator Application Guides (Fall 2027 Deadlines & Eligibility)',
        url: 'https://futurestudents.yorku.ca/presidents-international-scholarship-excellence-application-guides',
      },
      {
        label: 'York University — Scholarships & Awards for International Students (2027/28 Automatic Tiers & Stacking)',
        url: 'https://futurestudents.yorku.ca/financing-your-degree/international-scholarships',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'York University Presidents International Scholarship of Excellence',
      'York University PISE CAD 180000 Fall 2027 deadline',
      'Canada international undergraduate scholarship York University',
    ],
  },

  // ── 4. USA — Emory University Scholar Programs (Woodruff Scholars)
  {
    slug: 'emory-university-scholar-programs-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'Emory University Scholar Programs (Woodruff Scholars) Guide',
    descriptionEn:
      'Emory University Scholar Programs (Woodruff Scholars): partial-to-full merit awards renewable for 8 semesters, Nov 1 / Nov 15 dates & finalist visit.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & campuses', value: 'Emory University — Emory College (Atlanta) & Oxford College (Oxford), Georgia, USA' },
      { label: 'Award scope & duration', value: 'Partial to full merit-based scholarships renewable for 8 regular academic-year semesters plus Scholars cohort & early registration' },
      { label: 'Citizenship & plans', value: 'Open to first-year, homeschooled & international applicants regardless of citizenship under EDI, EDII, or Regular Decision' },
      { label: 'Strict application dates', value: 'November 1 (EDI) or November 15 (EDII & RD) — must answer “Yes” to the Scholars question on the Emory Application' },
    ],
    sections: [
      {
        headingEn: 'Partial-to-full Woodruff merit awards at Emory College and Oxford College, open to all nationalities',
        bodyEn:
          'Through the **Emory University Scholar Programs** — including the **Emory College Woodruff Scholars** (Atlanta campus) and **Oxford College Woodruff Scholars** (Oxford campus, transitioning to Atlanta in junior year) — Emory awards **partial to full merit-based scholarships** renewable across **eight regular academic-year semesters** of undergraduate study, subject to maintaining required academic and personal standards.\n\n- **Open regardless of citizenship:** First-year, homeschooled, and **international applicants, regardless of citizenship**, are eligible to apply across **Early Decision I**, **Early Decision II**, or **Regular Decision**.\n- **Two-step application requirement:** Applicants must (1) submit all required admission materials by **November 1** (for Early Decision I) or **November 15** (for Early Decision II and Regular Decision), and (2) answer **“Yes”** to the question on the Emory Application asking whether they wish to be considered for the Emory University Scholar Programs (candidates who do not answer “Yes” are not considered).',
        sourceUrls: [
          'https://apply.emory.edu/financial-aid/scholar-program',
        ],
      },
      {
        headingEn: 'Finalist selection funnel (~10,000 applicants to 175–200 finalists) and financial-aid interaction',
        bodyEn:
          'Emory’s Office of Admission administers Scholar Programs selection jointly with Emory faculty on a fixed annual timeline:\n\n- **Selection funnel & timeline:** Roughly **10,000 students** apply for Scholar Programs each year, from whom **175 to 200 finalists** are selected and notified **by the end of February**. Scholar finalists located within the United States attend a multi-day on-campus **Scholars Finalists Visit in late March** (at no cost to the student) featuring interviews and campus activities, ahead of the **May 1** enrollment deposit deadline.\n- **No penalty for non-finalists:** Applicants not chosen as Scholar finalists remain fully in review for admission under their selected admission plan and are still automatically considered for other merit scholarships.\n- **Coordination with need-based aid:** Scholar selection operates completely separately from financial aid. Where a student qualifies for both merit scholarships and need-based aid, **merit scholarships are applied first**, and students may still receive need-based grants or loans if remaining need exists (note that for first-degree domestic undergraduates, Emory’s Financial Aid overview notes institutional grants replace need-based loans).\n\nThis guide provides general educational information, not financial or US immigration advice — confirm active EDI/EDII/RD Scholar deadlines, international need-based aid rules, and F-1 documentation directly on apply.emory.edu.',
        sourceUrls: [
          'https://apply.emory.edu/financial-aid/scholar-program',
          'https://apply.emory.edu/financial-aid',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international applicants apply for the Emory University Scholar Programs (Woodruff Scholars)?',
        answerEn:
          'Yes. Emory explicitly states that first-year, homeschooled, and international applicants, regardless of citizenship, can apply for Scholar Programs under EDI (November 1), EDII (November 15), or Regular Decision (November 15) by answering “Yes” to the Scholars question.',
        sourceUrls: [
          'https://apply.emory.edu/financial-aid/scholar-program',
        ],
      },
      {
        questionEn: 'When are Emory Scholar Program finalists notified and how long are scholarships renewable?',
        answerEn:
          'Emory selects 175 to 200 finalists from roughly 10,000 applicants and notifies finalists by the end of February ahead of late March finalist visits. Scholarships are renewable for eight regular academic-year semesters subject to programme standards.',
        sourceUrls: [
          'https://apply.emory.edu/financial-aid/scholar-program',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['emory-university'],
    relatedGuideSlugs: [
      'how-to-get-into-emory',
      'usc-undergraduate-merit-scholarships-guide',
    ],
    sources: [
      {
        label: 'Emory University Admissions — Scholar Programs (Woodruff Scholars, Deadlines & Selection)',
        url: 'https://apply.emory.edu/financial-aid/scholar-program',
      },
      {
        label: 'Emory University Admissions — Financial Aid Overview',
        url: 'https://apply.emory.edu/financial-aid',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Emory University Scholar Programs Woodruff Scholars',
      'Emory merit scholarship November 15 international',
      'USA full merit undergraduate scholarship Emory',
    ],
  },

  // ── 5. Australia & NZ — Charles Darwin University VCIHAS
  {
    slug: 'cdu-vice-chancellors-international-high-achievers-scholarship-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'Charles Darwin University VCIHAS 50% International Scholarship',
    descriptionEn:
      'CDU Vice-Chancellor’s International High Achievers Scholarship (VCIHAS): 50% tuition waiver for full degree, 95% floor, statement & 2027 closing dates.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Charles Darwin University (CDU), Darwin, Northern Territory (plus Sydney & Alice Springs), Australia' },
      { label: 'VCIHAS award value', value: '50% of tuition fees for the full minimum duration of an undergraduate or postgraduate coursework degree' },
      { label: '2027 closing dates', value: 'Semester 1, 2027: 31 January 2027 · Semester 2, 2027: 4 July 2027 (separate online application required)' },
      { label: 'Eligibility & companion tiers', value: '95% minimum overall score + supporting statement (<=500 words on form / <=600 words on overview); automatic 30% Global Merit & 20% Nursing tiers' },
    ],
    sections: [
      {
        headingEn: '50% full-duration tuition coverage, 95% academic floor, and 2027 closing dates',
        bodyEn:
          '**Charles Darwin University (CDU)** offers a limited number of **Vice-Chancellor’s International High Achievers Scholarships (VCIHAS)** covering **50% of tuition fees for the full minimum duration** of an eligible **undergraduate or postgraduate coursework degree**. The award is applied directly against tuition and is not refundable or transferable to another person, semester, course, or year.\n\n- **Core eligibility criteria:** Applicants must apply to commence in **Semester 1 or Semester 2, 2027** (the intake first offered), meet CDU’s academic and English entry requirements, achieve a **minimum overall score of 95%** in their highest completed qualification, hold **international fee-paying student** status, and **not hold another scholarship** from an Australian or foreign sponsoring agency.\n- **Application & 2027 deadlines:** Unlike CDU’s automatic merit tiers, VCIHAS requires submitting a dedicated online application — including a supporting statement (**up to 600 words** on CDU’s scholarships overview, while CDU’s online VCIHAS application form specifies **500 words or less** — keep within 500 words to satisfy the form limit) — before **31 January 2027** (for **Semester 1, 2027**) or **4 July 2027** (for **Semester 2, 2027**).',
        sourceUrls: [
          'https://www.cdu.edu.au/international/how-apply/scholarships',
          'https://www.cdu.edu.au/international/how-apply/scholarships/vice-chancellors-high-achievers-scholarship-vcihas-application',
        ],
      },
      {
        headingEn: 'Automatic CDU Global Merit (30%) and Bachelor of Nursing (20%) companion scholarships',
        bodyEn:
          'International applicants whose qualifications fall below the competitive 95% VCIHAS bar are automatically assessed for two other official CDU international scholarships published on the same scholarship schedule:\n\n- **CDU Global Merit Scholarship (30% tuition):** Covers **30% of tuition fees** on select courses for new full-time, on-campus international students across **TAFE, Undergraduate, Postgraduate (Coursework), and Higher Degree by Research** commencing in **2026 and 2027** at CDU’s **Darwin, Sydney, or Alice Springs** campuses — **no separate application required**.\n- **CDU Bachelor of Nursing Scholarship (20% tuition):** Covers **up to 20% of tuition fees** for new full-time, on-campus international students commencing the **Bachelor of Nursing** in **2027** at **Sydney or Darwin** — automatically assessed upon course application.\n\nThis guide provides general educational information, not financial or Australian immigration advice — verify course-specific fee totals, VCIHAS terms and conditions, and Subclass 500 visa rules directly on cdu.edu.au and homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.cdu.edu.au/international/how-apply/scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What academic score and application dates apply to Charles Darwin University’s VCIHAS 50% scholarship in 2027?',
        answerEn:
          'VCIHAS requires a minimum overall score of 95% in your highest completed qualification plus a supporting statement via CDU’s online VCIHAS form (CDU’s scholarships overview cites up to 600 words while the online application form specifies 500 words or less). Applications close on 31 January 2027 for Semester 1, 2027 and 4 July 2027 for Semester 2, 2027.',
        sourceUrls: [
          'https://www.cdu.edu.au/international/how-apply/scholarships',
          'https://www.cdu.edu.au/international/how-apply/scholarships/vice-chancellors-high-achievers-scholarship-vcihas-application',
        ],
      },
      {
        questionEn: 'Does CDU offer automatic international tuition scholarships without a separate form?',
        answerEn:
          'Yes. CDU automatically assesses eligible on-campus international course applicants for the CDU Global Merit Scholarship (30% tuition on select 2026/2027 courses across TAFE, UG, PG, and HDR) and the CDU Bachelor of Nursing Scholarship (up to 20% tuition for 2027 entrants in Darwin or Sydney).',
        sourceUrls: [
          'https://www.cdu.edu.au/international/how-apply/scholarships',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['charles-darwin-university'],
    relatedGuideSlugs: [
      'charles-darwin-university-admission-guide',
      'curtin-university-international-student-scholarships-guide',
    ],
    sources: [
      {
        label: 'Charles Darwin University — International Student Scholarships (VCIHAS 50%, Global Merit 30%, Nursing 20%)',
        url: 'https://www.cdu.edu.au/international/how-apply/scholarships',
      },
      {
        label: 'Charles Darwin University — Vice-Chancellor’s High Achievers Scholarship (VCIHAS) Online Application',
        url: 'https://www.cdu.edu.au/international/how-apply/scholarships/vice-chancellors-high-achievers-scholarship-vcihas-application',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Charles Darwin University VCIHAS 50 percent scholarship',
      'CDU Global Merit 30 percent international scholarship 2027',
      'Australia Darwin international tuition scholarship CDU',
    ],
  },

  // ── 6. Middle East — Qatar Foundation Need-Based Grant Program for CMU-Q Students
  {
    slug: 'cmu-qatar-qf-need-based-grant-program-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Qatar Foundation (QF) Need-Based Grant for CMU-Q Students',
    descriptionEn:
      'Qatar Foundation Need-Based Grant at Carnegie Mellon University in Qatar: non-repayable aid up to full COA, all nationalities, Feb 1 RD deadline & ED rule.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Provider & campus', value: 'Qatar Foundation (QF) for Carnegie Mellon University in Qatar (CMU-Q), Education City, Doha, Qatar' },
      { label: 'Award coverage', value: 'Need-based grants with no repayment covering up to the full cost of attendance (2026–27 COA: USD 86,788 / QAR 316,777)' },
      { label: 'Priority deadlines', value: 'Early Decision: November 20 · Regular Decision: February 1 (portal opens first week of November and closes February 1)' },
      { label: 'Critical ED restriction', value: 'International applicants outside Qatar are ineligible for financial aid under Early Decision (cannot apply later if admitted ED)' },
    ],
    sections: [
      {
        headingEn: 'Non-repayable aid up to full cost of attendance and the Early Decision international restriction',
        bodyEn:
          'Funded by **Qatar Foundation (QF)** for students admitted to **Carnegie Mellon University in Qatar (CMU-Q)**, the **QF Need-Based Grant Program** provides **grant aid with no repayment** to students of **all nationalities**, covering **up to the full cost of attendance** based on each family’s documented financial circumstances (for **2026–2027**, CMU-Q publishes first-year tuition of **USD 69,702 / QAR 254,412**, total tuition and fees of **USD 72,500 / QAR 264,625**, and total on-campus Cost of Attendance of **USD 86,788 / QAR 316,777**).\n\n- **Required for merit consideration too:** CMU-Q policy advises all families to file a grant application — and **requires** it if an applicant wishes to be considered for merit scholarship funds (fully funded non-Qatari government or corporate-sponsored students may email CMU-Q for a waiver).\n- **Strict Early Decision rule for applicants outside Qatar:** International applicants residing **outside Qatar are not eligible for financial aid during Early Decision** (priority deadline **November 20**); if admitted via Early Decision, an international applicant **cannot apply for financial aid at a later date**. International candidates requiring financial aid must apply under **Regular Decision** (Common App due January 15; **QF Need-Based Grant priority deadline February 1**; portal operates from the first week of November through February 1).',
        sourceUrls: [
          'https://www.qatar.cmu.edu/admission/tuition-and-financial-aid/qf-grant-program-for-cmu-q-students/',
          'https://www.qatar.cmu.edu/admission/tuition-and-financial-aid/',
          'https://www.qatar.cmu.edu/admission/how-to-apply/',
        ],
      },
      {
        headingEn: 'Upfront FAS documentation, US citizen FAFSA rule, and continuing-student QF Merit Scholarship',
        bodyEn:
          'Qatar Foundation requires **all supporting financial documents to be uploaded upfront** in PDF format (each under **2 MB**) to the **FAS online system** when submitting the grant application:\n\n- **Required family records:** Valid passports (and Qatar Resident Permits if living in Qatar) for applicant and all family members, applicant national ID, signed Student Release / Obligation / University Consent forms, previous academic year educational payment receipts for the applicant and siblings, employer Salary Certificates for employed parents, **12 months of bank statements** for all parental accounts, recent Qatar Credit Bureau reports (where applicable), property/asset ownership deeds, valid rent contracts, vehicle ownership cards, bank loan maturity letters, and business commercial registration / balance sheet / profit-and-loss / 12-month business statements for family-owned businesses.\n- **U.S. citizens & FAFSA coordination:** U.S. citizens (and eligible non-citizens) applying for QF need-based grants **must also file FAFSA** before QF releases its Final Award Letter, so eligible federal aid is coordinated within the final package.\n- **Qatar Foundation Merit Scholarship (continuing students):** Separately, QF’s Merit Scholarship Program awards a limited number of annual merit scholarships to continuing students who have completed at least **two semesters** at an Education City partner university with a **3.6 GPA or above**.\n\nThis guide provides general educational information, not financial or Qatari immigration advice — verify active FAS deadlines, document templates, and Qatar student-residence rules directly on qatar.cmu.edu.',
        sourceUrls: [
          'https://www.qatar.cmu.edu/admission/tuition-and-financial-aid/qf-grant-program-for-cmu-q-students/',
          'https://www.qatar.cmu.edu/admission/tuition-and-financial-aid/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can an international applicant outside Qatar apply Early Decision to CMU-Q and request QF financial aid?',
        answerEn:
          'No. CMU-Q states that international applicants outside Qatar are not eligible for financial aid during Early Decision, and if admitted through Early Decision they will not be able to apply for financial aid later. International applicants needing aid should apply via Regular Decision by the February 1 QF grant priority deadline.',
        sourceUrls: [
          'https://www.qatar.cmu.edu/admission/tuition-and-financial-aid/qf-grant-program-for-cmu-q-students/',
          'https://www.qatar.cmu.edu/admission/tuition-and-financial-aid/',
        ],
      },
      {
        questionEn: 'Do Qatar Foundation Need-Based Grants at CMU-Q need to be repaid?',
        answerEn:
          'No. CMU-Q specifies that the Qatar Foundation Need-Based Grant Program provides grant aid with no repayment, covering up to the full cost of attendance based on documented family financial need across all nationalities.',
        sourceUrls: [
          'https://www.qatar.cmu.edu/admission/tuition-and-financial-aid/qf-grant-program-for-cmu-q-students/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['carnegie-mellon-university-in-qatar'],
    relatedGuideSlugs: [
      'carnegie-mellon-university-in-qatar-admission-guide',
      'university-of-dubai-scholarships-and-discounts-guide',
    ],
    sources: [
      {
        label: 'Carnegie Mellon University in Qatar — QF Grant Program for CMU-Q Students (Deadlines & Document Checklist)',
        url: 'https://www.qatar.cmu.edu/admission/tuition-and-financial-aid/qf-grant-program-for-cmu-q-students/',
      },
      {
        label: 'Carnegie Mellon University in Qatar — Tuition and Financial Aid (2026–2027 Costs & Aid Types)',
        url: 'https://www.qatar.cmu.edu/admission/tuition-and-financial-aid/',
      },
      {
        label: 'Carnegie Mellon University in Qatar — How to Apply (Admission 2027 Regular Decision Deadlines)',
        url: 'https://www.qatar.cmu.edu/admission/how-to-apply/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Qatar Foundation Need-Based Grant CMU Qatar',
      'CMU-Q financial aid February 1 deadline all nationalities',
      'Education City Doha full cost of attendance grant',
    ],
  },

  // ── 7. East & SE Asia — Hong Kong Baptist University (HKBU) Admission Scholarships
  {
    slug: 'hkbu-undergraduate-admission-scholarships-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Hong Kong Baptist University (HKBU) Admission Scholarships Guide',
    descriptionEn:
      'HKBU Undergraduate Admission Scholarships (2027/28): Overseas Full (HKD 240,000 + HKD 52,500 living), Tuition-Waiver, Half & Local JUPAS awards.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Provider & location', value: 'Hong Kong Baptist University (HKBU), Kowloon Tong, Hong Kong' },
      { label: '2027/28 tuition baseline', value: 'Non-local undergraduate tuition: HKD 240,000/year · Local UGC-funded tuition: HKD 49,500/year' },
      { label: 'Overseas entrance tiers', value: 'Full (100% tuition HKD 240,000 + HKD 52,500 living subsidies), Tuition-Waiver (HKD 240,000), or Half (50% of Full); renewable' },
      { label: 'Application & benchmarks', value: 'Automatic at admission (no separate form); historical reference scores incl. GCE A-Level AAA/AAB, IB 37/35, SAT 1,430/1,360' },
    ],
    sections: [
      {
        headingEn: 'Overseas Full, Tuition-Waiver, and Half Scholarships (2027/28 HKD values and reference scores)',
        bodyEn:
          '**Hong Kong Baptist University (HKBU)** automatically considers non-local undergraduate entrants for the **Admission Scholarship Scheme for Overseas Applicants** at the point of admission — with **no separate scholarship application required**. Awards are renewable for the normal duration of undergraduate study subject to maintaining good academic standing (and are subject to annual University review).\n\n- **Full Scholarship (2027/28 non-local):** 100% tuition (**HKD 240,000**) plus **living subsidies of HKD 52,500** per year.\n- **Tuition-Waiver & Half Scholarships:** 100% tuition (**HKD 240,000**) per year under Tuition-Waiver, or **50% of the Full Scholarship** under Half Scholarship.\n- **Historical non-local reference scores (competitive, not guaranteed):** HKBU publishes reference benchmarks for non-local non-Mainland applicants including **GCE A-Levels** (**AAA** across 3 subjects excl. Chinese/English for Full; **AAB** for Half), **IB Diploma** (**37+** incl. bonus points for Full; **35+** for Half), **SAT** (**1,430+** for Full; **1,360+** for Half), and **Kazakhstan UNT** (**132+** for Full). HKBU stresses that meeting reference scores does not guarantee an award, as selection is holistic and competitive subject to annual quota and interview performance.',
        sourceUrls: [
          'https://admissions.hkbu.edu.hk/fees-and-scholarships.html',
          'https://sa.hkbu.edu.hk/en/sfa/scholarships/admission-scholarships.html',
        ],
      },
      {
        headingEn: 'Local JUPAS, Non-JUPAS, Senior Year, and Ethnic Minority admission scholarship pathways',
        bodyEn:
          'Against HKBU’s **2027/28 local subsidised undergraduate tuition of HKD 49,500/year**, local entrants also qualify for one-off or renewable admission scholarships:\n\n- **JUPAS HKDSE entrants (one sitting):** One-off **Full-tuition Scholarship** for a best-5 Category A aggregate of **28+**, or **27 plus Level 5∗∗** in one Category A subject; one-off **Half-tuition Scholarship** for **26** across best-5 Category A subjects. Separate one-off subject-excellence awards grant **HKD 30,000** (two Level 5∗∗ Category A subjects) or **HKD 15,000** (one Level 5∗∗ subject), non-concurrent with University full/half tuition scholarships.\n- **Local Non-JUPAS & Senior Year entrants:** Local Non-JUPAS entrants attain one-off full-tuition (3 A-Levels AAA, IB 37+, or SAT 1,430+) or half-tuition (AAB, IB 35+, or SAT 1,360+) awards; local sub-degree Senior Year entrants with a **3.80/4.00 normalised cGPA** receive a one-off full-tuition scholarship.\n- **HKBU Village CARE Campaign (EMSS):** Renewable up to four years (full or half tuition) for outstanding local South and South East Asian ethnic minority entrants (requires separate application per the Scholarships & Financial Aid Unit, alongside EAAS).\n\nThis guide provides general educational information, not financial or Hong Kong immigration advice — verify revised Hong Kong government subsidised-fee eligibility criteria, SFA renewal GPA rules, and Hong Kong student-visa rules directly on admissions.hkbu.edu.hk and sa.hkbu.edu.hk.',
        sourceUrls: [
          'https://admissions.hkbu.edu.hk/fees-and-scholarships.html',
          'https://sa.hkbu.edu.hk/en/sfa/scholarships/admission-scholarships.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What does HKBU’s Full Scholarship for overseas undergraduate entrants cover in 2027/28?',
        answerEn:
          'HKBU’s 2027/28 Admissions Fees & Scholarships page lists the Overseas Full Scholarship as 100% tuition (HKD 240,000) plus HKD 52,500 in living subsidies, renewable for the normal study duration subject to good academic results.',
        sourceUrls: [
          'https://admissions.hkbu.edu.hk/fees-and-scholarships.html',
        ],
      },
      {
        questionEn: 'Do overseas applicants need to fill out a separate scholarship form for HKBU Admission Scholarships?',
        answerEn:
          'No. HKBU states that no separate application is required for the Admission Scholarship Scheme for Overseas Applicants (separate applications apply only to specific schemes such as EAAS and EMSS listed by the Scholarships & Financial Aid Unit).',
        sourceUrls: [
          'https://admissions.hkbu.edu.hk/fees-and-scholarships.html',
          'https://sa.hkbu.edu.hk/en/sfa/scholarships/admission-scholarships.html',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat', 'a-levels', 'hkdse'],
    relatedCollegeSlugs: ['hong-kong-baptist-university'],
    relatedGuideSlugs: [
      'hong-kong-baptist-university-admission-guide',
      'polyu-undergraduate-scholarships-guide',
    ],
    sources: [
      {
        label: 'HKBU Undergraduate Admissions — Fees & Scholarships (2027/28 Tuition & Overseas/Local Schemes)',
        url: 'https://admissions.hkbu.edu.hk/fees-and-scholarships.html',
      },
      {
        label: 'HKBU Office of Student Affairs — Scholarships & Financial Aid Unit (Admission Scholarships)',
        url: 'https://sa.hkbu.edu.hk/en/sfa/scholarships/admission-scholarships.html',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'HKBU Admission Scholarship Scheme for Overseas Applicants',
      'Hong Kong Baptist University 2027 28 tuition 240000 scholarship',
      'Hong Kong undergraduate international scholarship HKBU',
    ],
  },

  // ── 8. Russia & CIS — American University of Central Asia (AUCA) Financial Aid & Scholarships
  {
    slug: 'auca-bishkek-financial-aid-and-scholarships-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'AUCA Bishkek Financial Aid & Scholarships Guide',
    descriptionEn:
      'American University of Central Asia (AUCA) Bishkek aid: 70% aided undergrads, up to 30% CIS need-based aid, 40%–100% merit awards & 70%–90% OSI grants.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Provider & location', value: 'American University of Central Asia (AUCA), Bishkek, Kyrgyzstan' },
      { label: 'Campus aid reach', value: '70% of AUCA undergraduates receive scholarships or tuition discounts; first-year aid typically remains consistent with renewal' },
      { label: 'Need-based & OSI tiers', value: 'AUCA Need-Based Aid: up to 30% tuition for 8 semesters (CIS citizens) · OSI Scholarship: 70%–90% tuition (CIS excl. KG & RU, GPA 2.7/3.0)' },
      { label: 'Merit-based awards', value: 'Need-blind 40%–100% tuition discounts for Golden Certificate ORT, Republican/AUCA Olympiads & top 2 Anthropology/Sociology CIS entrants' },
    ],
    sections: [
      {
        headingEn: 'CIS need-based tuition discounts (up to 30% for 8 semesters) and OSI donor scholarships (70%–90%)',
        bodyEn:
          'At the **American University of Central Asia (AUCA)** in Bishkek, **70% of undergraduate students** benefit from scholarships or tuition discounts, with first-year institutional aid typically remaining consistent across subsequent years provided renewal criteria are maintained.\n\n- **AUCA Need-Based Financial Aid (up to 30% tuition, 8 semesters):** Open to **full-time citizens of CIS countries** recommended by the Admissions Office (having passed AUCA entrance exams) who demonstrate financial need. Covers **up to 30% of tuition** for **up to eight semesters (four academic years)**. Bishkek applicants submit supporting financial documents in person to the Financial Aid Office, while regional and international applicants email packages to **finaid@auca.kg** (presenting originals on arrival); late submissions are not accepted.\n- **Open Society Institute (OSI) Scholarship (70%–90% tuition):** Listed on AUCA’s Scholarship Programs page for **citizens of CIS countries excluding Kyrgyzstan and Russia** demonstrating financial need and strong academics (**minimum GPA 2.7/4.0 or 3.0/4.0** depending on scale). Covers **70%–90% of tuition** (and may include donor accommodation and meal support) for a renewable **one-year term**, across all programmes **except Business Management and Software Engineering**.',
        sourceUrls: [
          'https://www.auca.kg/en/financial_aid/',
          'https://www.auca.kg/en/need-based/',
          'https://www.auca.kg/en/donor_scholarships/',
        ],
      },
      {
        headingEn: 'Need-blind Merit-Based Financial Aid (2026–2027 Olympiad, ORT Golden Certificate & competition tiers)',
        bodyEn:
          'AUCA’s **Merit-Based Financial Aid** is awarded **need-blind** (no financial documentation required) in the year of admission, primarily to **citizens of the Kyrgyz Republic**, alongside one pan-CIS merit stream:\n\n- **100% tuition merit tiers:** Holders of Kyrgyzstan’s **“Golden Certificate” ORT** (100%); **1st-place winners** of the Republican English Language Olympiad (1st 100%, 2nd 60%, 3rd 50%) and Republican/International Olympiads in Mathematics and Informatics (1st 100%, 2nd 60%, 3rd 50%); **top 3 places** in AUCA’s STREAM talent competition (100%); **1st place** in AUCA’s BRAIN RING (100% / 80% / 75%), VICTORIA European Studies competition (100% / 60% / 40%), and AUCA Mathematics Olympiad for Applied Math & Informatics (100% / 90% / 80%).\n- **All-CIS entrance-exam merit tier:** The **top two scoring applicants** on entrance exams for **Anthropology** and **Sociology** receive **100% tuition support**, explicitly open to **students from all CIS countries**.\n- **Programme competition discounts:** AUCA’s Law Debate winners receive **80% / 70% / 60%** (International & Business Law) and TIFE project winners receive **60% / 50% / 40%** (Business Administration, Economics, Social Entrepreneurship, Journalism).\n\nThis guide provides general educational information, not financial or immigration advice — confirm active semester aid deadlines, graduate discount contacts (auca.kg/en/graduate_programs/), and Kyrgyz student-visa requirements directly on auca.kg.',
        sourceUrls: [
          'https://www.auca.kg/en/merit-based/',
          'https://www.auca.kg/en/financial_aid/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the maximum need-based financial aid discount at AUCA and who can apply?',
        answerEn:
          'AUCA’s Need-Based Financial Aid covers up to 30% of tuition for up to eight semesters (four academic years) for full-time citizens of CIS countries recommended by AUCA Admissions who submit documented financial proof on time.',
        sourceUrls: [
          'https://www.auca.kg/en/need-based/',
        ],
      },
      {
        questionEn: 'Are non-Kyrgyz CIS applicants eligible for AUCA merit or donor scholarships?',
        answerEn:
          'Yes. While most AUCA Olympiad and ORT merit discounts are restricted to citizens of the Kyrgyz Republic, top-scoring entrance-exam entrants (2 places) in Anthropology and Sociology receive 100% merit support across all CIS countries, and eligible CIS citizens (excluding Kyrgyzstan and Russia, outside Business Management and Software Engineering) may apply for the 70%–90% OSI Scholarship.',
        sourceUrls: [
          'https://www.auca.kg/en/merit-based/',
          'https://www.auca.kg/en/donor_scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'sat'],
    relatedCollegeSlugs: ['american-university-of-central-asia'],
    relatedGuideSlugs: [
      'american-university-of-central-asia-admission-guide',
      'american-university-of-armenia-financial-aid-and-scholarships-guide',
    ],
    sources: [
      {
        label: 'AUCA Bishkek — Financial Aid Overview (70% Aided Undergraduates & CIS Scope)',
        url: 'https://www.auca.kg/en/financial_aid/',
      },
      {
        label: 'AUCA Bishkek — Need-Based Financial Aid (Up to 30% Tuition, 8 Semesters & Submission Rules)',
        url: 'https://www.auca.kg/en/need-based/',
      },
      {
        label: 'AUCA Bishkek — Merit-Based Financial Aid (2026–2027 ORT, Olympiads & Competition Tiers)',
        url: 'https://www.auca.kg/en/merit-based/',
      },
      {
        label: 'AUCA Bishkek — Scholarship Programs (OSI 70%–90% Tuition Scholarship)',
        url: 'https://www.auca.kg/en/donor_scholarships/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'AUCA Bishkek financial aid scholarships Kyrgyzstan',
      'American University of Central Asia need based 30 percent OSI',
      'Central Asia CIS undergraduate scholarships AUCA',
    ],
  },

  // ── 9. India — IIT Bombay Merit-cum-Means (MCM) Scholarship & Undergraduate Fee Remission
  {
    slug: 'iit-bombay-merit-cum-means-mcm-scholarship-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'IIT Bombay Merit-cum-Means (MCM) Scholarship & Fee Remission',
    descriptionEn:
      'IIT Bombay UG financial aid: Merit-cum-Means (25% intake, tuition waiver + INR 20,000–40,000/yr + Women Merit), Fee Remission & SC/ST Free Messing.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Provider & location', value: 'Indian Institute of Technology Bombay (IIT Bombay), Powai, Mumbai, Maharashtra, India' },
      { label: 'MCM benefits (<= INR 5L)', value: 'Full tuition exemption + annual scholarship of INR 40,000 (<=1L), INR 30,000 (>1L–3L), or INR 20,000 (>3L–5L) + INR 10,000/yr Women Merit' },
      { label: 'Undergraduate fee remission', value: 'Parental income < INR 1 Lakh: 100% tuition remission · INR 1 Lakh to 5 Lakhs: 2/3rd tuition remission (B.Tech, Dual Degree, B.S., B.Des.)' },
      { label: 'SC/ST Free Messing', value: 'All SC/ST exempt from tuition; income <= INR 5L adds basic free messing, hostel rent waiver, INR 500/month (10 mos) + INR 10,000/yr Women Merit' },
    ],
    sections: [
      {
        headingEn: 'Institute Merit-cum-Means (MCM) Scholarship slabs, Women Merit supplement, and JEE/UCEED merit rules',
        bodyEn:
          'At **IIT Bombay**, the **Institute Merit-cum-Means (MCM) Scholarship** is awarded to a **maximum of 25% of the sanctioned undergraduate intake** across **B.Tech.**, **Dual Degree (B.Tech. + M.Tech., up to the 4th year)**, **B.S.**, and **B.Des.** programmes, combining academic merit with a parental gross annual income ceiling of **INR 5,00,000**.\n\n- **Up to INR 1 Lakh parental income:** Full tuition fee exemption plus an **INR 40,000/year** scholarship.\n- **Above INR 1 Lakh up to INR 3 Lakhs:** Full tuition fee exemption plus an **INR 30,000/year** scholarship.\n- **Above INR 3 Lakhs up to INR 5 Lakhs:** Full tuition fee exemption plus an **INR 20,000/year** scholarship.\n- **Women Merit Scholarship supplement:** Eligible women UG MCM recipients receive an additional **INR 10,000/year** Women Merit Scholarship across all three income slabs.\n- **Merit & documentation rules:** First-year selection uses **JEE (Advanced) AIR** (for B.Tech., Dual Degree, and B.S.) or **UCEED Rank** (for B.Des.), and subsequent years use preceding academic-year performance. Students must submit an annual **Parental Income Certificate** issued by a Competent Authority for the previous financial year and **cannot concurrently accept** any other government, semi-government, or private scholarship.',
        sourceUrls: [
          'https://acad.iitb.ac.in/academics/scholarship',
          'https://acad.iitb.ac.in/sites/default/files/MCM_UG.pdf',
        ],
      },
      {
        headingEn: 'Undergraduate Tuition Fee Remission (100% / 2/3rd) and SC/ST Free Messing facilities',
        bodyEn:
          'Alongside MCM, IIT Bombay’s Academic Office publishes two core statutory support provisions for undergraduate students (B.Tech., Dual Degree B.Tech.+M.Tech., B.S., and B.Des.) alongside National Scholarship Portal (NSP) schemes:\n\n- **Remission of Tuition Fees (parental income <= INR 5,00,000 without standard deduction):** Economically backward undergraduates with gross parental income **less than INR 1 Lakh/year** receive **full (100%) tuition fee remission**, while students with gross parental income **between INR 1 Lakh and INR 5 Lakhs/year** receive **2/3rd remission of tuition fees**, verified annually via a Competent Authority Parental Income Certificate.\n- **Facilities of Free Messing (SC/ST students):** All SC/ST students are **exempt from tuition fees**. Eligible SC/ST undergraduates (Dual Degree up to 4th year) whose parental gross annual income does not exceed **INR 5,00,000** additionally receive **free basic-menu messing**, **hostel room rent exemption**, a **pocket allowance of INR 500/month** payable for **10 months per academic year**, and (for female UG students) the **INR 10,000/year Women Merit Scholarship** — subject to not concurrently holding another government or semi-government scholarship.\n\nThis guide provides general educational information, not legal or financial advice — verify active academic-year circulars, NSP comparison rules, and parental-income certificate formats directly on acad.iitb.ac.in.',
        sourceUrls: [
          'https://acad.iitb.ac.in/academics/scholarship',
          'https://acad.iitb.ac.in/sites/default/files/Remission_Fees_UG.pdf',
          'https://acad.iitb.ac.in/sites/default/files/Free_Messing_UG.pdf',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much does the IIT Bombay Merit-cum-Means (MCM) Scholarship pay across the three income brackets?',
        answerEn:
          'Eligible IIT Bombay UG students (within 25% of sanctioned intake and parental gross income up to INR 5 Lakh) receive full tuition fee exemption plus INR 40,000/year (income up to INR 1 Lakh), INR 30,000/year (above INR 1 Lakh to INR 3 Lakhs), or INR 20,000/year (above INR 3 Lakhs to INR 5 Lakhs), plus an additional INR 10,000/year Women Merit Scholarship for eligible women UG students.',
        sourceUrls: [
          'https://acad.iitb.ac.in/sites/default/files/MCM_UG.pdf',
        ],
      },
      {
        questionEn: 'Can an IIT Bombay MCM or Free Messing recipient also hold another government scholarship?',
        answerEn:
          'No. IIT Bombay’s MCM and SC/ST Free Messing policies state that students availing these institute benefits cannot concurrently accept another scholarship from government, semi-government (or private, for MCM) sources, and must declare any other scholarship application; IIT Bombay also encourages checking the National Scholarship Portal (NSP) for potentially higher benefits.',
        sourceUrls: [
          'https://acad.iitb.ac.in/academics/scholarship',
          'https://acad.iitb.ac.in/sites/default/files/MCM_UG.pdf',
          'https://acad.iitb.ac.in/sites/default/files/Free_Messing_UG.pdf',
        ],
      },
    ],
    relatedExamSlugs: ['jee-advanced', 'uceed'],
    relatedCollegeSlugs: ['iit-bombay'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iit-bombay',
      'iit-madras-merit-cum-means-mcm-scholarship-guide',
    ],
    sources: [
      {
        label: 'IIT Bombay Academic Office — Scholarships Overview (UG, Dual Degree, M.Sc. & PG)',
        url: 'https://acad.iitb.ac.in/academics/scholarship',
      },
      {
        label: 'IIT Bombay Academic Office — Undergraduate Merit-cum-Means (MCM) Scholarship Policy (PDF)',
        url: 'https://acad.iitb.ac.in/sites/default/files/MCM_UG.pdf',
      },
      {
        label: 'IIT Bombay Academic Office — Undergraduate Remission of Tuition Fees Policy (PDF)',
        url: 'https://acad.iitb.ac.in/sites/default/files/Remission_Fees_UG.pdf',
      },
      {
        label: 'IIT Bombay Academic Office — SC/ST Undergraduate Free Messing Facilities Policy (PDF)',
        url: 'https://acad.iitb.ac.in/sites/default/files/Free_Messing_UG.pdf',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'IIT Bombay Merit-cum-Means MCM scholarship',
      'IIT Bombay tuition fee remission 2/3rd 100 percent',
      'IIT Bombay Women Merit Scholarship SC ST Free Messing',
    ],
  },
];

/**
 * Bidirectional reverse links from the 9 paired existing university admission guides
 * to their new Wave 25A single-award scholarship guides.
 * Preserves each existing guide's original `lastVerified` and stamps `contentUpdated: '2026-12-14'`
 * strictly where `lastVerified < '2026-12-14'` (§5).
 */
const WAVE25A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-university-of-sheffield': [
    'university-of-sheffield-international-undergraduate-scholarship-guide',
  ],
  'how-to-get-admission-in-erasmus-university-rotterdam': [
    'erasmus-university-rotterdam-trustfonds-scholarship-guide',
  ],
  'york-university-admission-guide': [
    'york-university-presidents-international-scholarship-of-excellence-guide',
  ],
  'how-to-get-into-emory': [
    'emory-university-scholar-programs-guide',
  ],
  'charles-darwin-university-admission-guide': [
    'cdu-vice-chancellors-international-high-achievers-scholarship-guide',
  ],
  'carnegie-mellon-university-in-qatar-admission-guide': [
    'cmu-qatar-qf-need-based-grant-program-guide',
  ],
  'hong-kong-baptist-university-admission-guide': [
    'hkbu-undergraduate-admission-scholarships-guide',
  ],
  'american-university-of-central-asia-admission-guide': [
    'auca-bishkek-financial-aid-and-scholarships-guide',
  ],
  'how-to-get-admission-in-iit-bombay': [
    'iit-bombay-merit-cum-means-mcm-scholarship-guide',
  ],
};

export function applyWave25AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE25A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
  if (!extra) return guide;
  const merged = Array.from(new Set([...guide.relatedGuideSlugs, ...extra]));
  if (merged.length === guide.relatedGuideSlugs.length) return guide;
  return {
    ...guide,
    relatedGuideSlugs: merged,
    ...(guide.lastVerified < '2026-12-14' ? { contentUpdated: '2026-12-14' } : {}),
  };
}
