import type { Guide } from '@/lib/guides';

/**
 * Wave 32A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations,
 * all 9 on previously uncovered institutions with zero prior scholarship guides):
 *   1. uk-ireland          — Queen Mary Global Talent Scholarship (Undergraduate, September 2027)
 *   2. canada              — Saint Mary's University Entrance Awards & Admissions Scholarships (Halifax, Canada)
 *   3. australia-nz        — Southern Cross University International Student Scholarships & Access27 (Australia)
 *   4. europe              — Utrecht University NL Scholarship & LEG International Talent Scholarship (Netherlands)
 *   5. middle-east         — Georgetown University in Qatar Need-Based Financial Aid, GU-Q Grant & QF Merit Scholarship
 *   6. russia              — SDU University SPT & ISPT Olympiad Scholarships & Grant Office Aid (Kazakhstan)
 *   7. usa                 — UC San Diego Regents, Chancellor's & Triton Scholars Awards (San Diego, USA)
 *   8. east-southeast-asia — NCKU Distinguished International Student & Elite Doctoral Scholarships (Tainan, Taiwan)
 *   9. india               — NIT Tiruchirappalli Institutional, NSP & State Scholarships (Tiruchirappalli, India)
 *
 * Every award value, eligibility rule, deadline, exclusion, and URL was verified verbatim against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true) official Tier-1 pages on 2026-12-15.
 */
export const WAVE32A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Queen Mary University of London Global Talent Scholarship ─
  {
    slug: 'qmul-global-talent-scholarship-undergraduate-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'Queen Mary Global Talent Scholarship (UG, Sept 2027)',
    descriptionEn:
      'QMUL Global Talent Scholarship (Sept 2027): automatic GBP 5,000/yr (up to GBP 20,000) for overseas UG entrants exceeding offer grades.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Queen Mary University of London (QMUL), Mile End Road, London, UK' },
      { label: 'Award value (Sept 2027)', value: 'GBP 5,000 per academic year (up to GBP 20,000 over a 4-year UG degree); unlimited awards; tuition deduction only' },
      { label: 'Grade & renewal rule', value: 'Exceed standard A-Level/IB offer by one grade tier (e.g., A*AA -> A*A*A / IB 38 HL 666); 65% annual average to renew' },
      { label: 'Application route', value: 'Automatic — no separate scholarship form; cannot be combined with any other QMUL discount or full-fee external award' },
    ],
    sections: [
      {
        headingEn: 'GBP 5,000/year multi-year tuition reduction and A-Level/IB upgrade thresholds',
        bodyEn:
          'International undergraduate offer holders starting an eligible programme at **Queen Mary University of London (QMUL)** in **September 2027** receive an automatic **GBP 5,000 per academic year** fee deduction — totalling up to **GBP 20,000** across a standard four-year degree — under the **Global Talent Scholarship (Undergraduate)**.\n\n- **Published grade-exceedance matrix:** QMUL requires entrants to exceed their standard offer by one tier (or the published overseas equivalent): standard A*AA requires A*A*A or **IB 38 (HL 666)**; **AAA** requires A*AA or **IB 37 (HL 666)**; **AAB** requires **AAA** or **IB 36 (HL 666)**; **ABB** requires **AAB** or **IB 34 (HL 665)**; and **BBB** requires **ABB** or **IB 32 (HL 655)**. **Senior Status LLB** offer holders with a **1st-class degree** (or equivalent) are also considered.\n- **Unlimited awards & annual renewal:** QMUL lists the number of awards as **unlimited**, deducts the first **GBP 5,000** directly from Year 1 tuition at enrolment, and renews the award annually provided the student achieves an academic average of **65% or above** each year. Postgraduate taught entrants for January 2027 (up to **GBP 7,000**) and September 2027 (up to **GBP 8,000**) are covered under separate postgraduate schemes on QMUL’s international funding hub.',
        sourceUrls: [
          'https://www.qmul.ac.uk/scholarships/items/global-talent-scholarship---undergraduate-september-2027.html',
          'https://www.qmul.ac.uk/international-students/tuitionfees/feesfinance/',
        ],
      },
      {
        headingEn: 'Overseas fee-status conditions, excluded degrees, and automatic confirmation',
        bodyEn:
          'QMUL’s Admissions office issues Global Talent Scholarship notifications directly via the applicant portal at point of offer — no separate form or registration is required — and confirms the reduction once status becomes **Unconditional Firm (UF)** and the student enrols.\n\n- **Fee status & stacking rules:** Recipients must hold and maintain **Overseas** fee status throughout full-time study in **2027/28** (deferral to a later year is not permitted; UK **Home** fee-status students are excluded regardless of domicile). Partially funded students remain eligible when external funding does not cover total tuition, but recipients cannot hold any other QMUL scholarship, alumni/partner discount, or full-fee external scholarship.\n- **Ineligible programmes:** **BSc Accountancy**, **LLB English and French Law**, **BDS Dentistry**, **BSc Dental Therapy and Hygiene**, **MBBS Medicine**, **MBBS Medicine Malta**, **Degree Apprenticeships**, standalone or integrated **Foundation Programmes**, **Study Abroad / Exchange**, and **Year 2 transfer** entry are excluded (progression from **Kaplan International College London** or **NCUK Sino-British College** International Year One into Year 2 is evaluated against the published criteria).\n\nThis guide provides general educational information, not UK immigration or financial advice — verify 2027/28 overseas grade equivalences, full tuition schedules, and UKVI Student visa rules directly on qmul.ac.uk.',
        sourceUrls: [
          'https://www.qmul.ac.uk/scholarships/items/global-talent-scholarship---undergraduate-september-2027.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much is the QMUL Global Talent Scholarship worth for September 2027 undergraduates?',
        answerEn:
          'It provides GBP 5,000 per academic year deducted directly from tuition fees — up to GBP 20,000 across a four-year undergraduate degree — and renews annually if the student maintains an average of 65% or higher.',
        sourceUrls: [
          'https://www.qmul.ac.uk/scholarships/items/global-talent-scholarship---undergraduate-september-2027.html',
        ],
      },
      {
        questionEn: 'Which QMUL undergraduate courses are excluded from the September 2027 Global Talent Scholarship?',
        answerEn:
          'QMUL excludes BSc Accountancy, LLB English and French Law, BDS Dentistry, BSc Dental Therapy and Hygiene, MBBS Medicine, MBBS Medicine Malta, Degree Apprenticeships, Foundation Programmes, Study Abroad/Exchange, and Year 2 transfer entries from other universities.',
        sourceUrls: [
          'https://www.qmul.ac.uk/scholarships/items/global-talent-scholarship---undergraduate-september-2027.html',
        ],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts'],
    relatedCollegeSlugs: ['queen-mary-university-of-london'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-queen-mary-university-of-london',
      'scholarships-to-study-in-the-uk-for-international-students',
    ],
    sources: [
      {
        label: 'QMUL — Global Talent Scholarship (Undergraduate, September 2027)',
        url: 'https://www.qmul.ac.uk/scholarships/items/global-talent-scholarship---undergraduate-september-2027.html',
      },
      {
        label: 'QMUL — International Scholarships & Funding Overview (Jan & Sept 2027)',
        url: 'https://www.qmul.ac.uk/international-students/tuitionfees/feesfinance/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Queen Mary Global Talent Scholarship 2027', 'QMUL international undergraduate scholarship GBP 20000'],
  },

  // ── 2. Canada — Saint Mary's University Entrance Awards & Admissions Scholarships ─
  {
    slug: 'saint-marys-university-entrance-awards-and-admissions-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'Saint Mary’s University Entrance Awards & Scholarships',
    descriptionEn:
      'Saint Mary’s University Halifax entrance funding (2027): automatic Admissions Scholarships, CAD 50,000 Major Renewable awards & Feb 15 cutoff.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Saint Mary’s University (SMU), 923 Robie Street, Halifax, Nova Scotia, Canada' },
      { label: 'Core deadlines (2027)', value: 'Automatic Admissions Scholarships (UG app by Feb 15); 2027 Entrance Awards Program Oct 15, 2026 – Feb 15, 2027 (11:59 p.m. AST)' },
      { label: 'Major Renewable value', value: 'CAD 50,000 over four years (Presidential & Sobey National Innovator — 93%+ / IB 33+/42, Canadian citizens/PR)' },
      { label: 'Renewal & cap rules', value: '3.70 GPA in 24 cr (Yr 1) / 30 cr (Yrs 2–3) for Sept 2027+ entrants; CAD 12,000/yr cap on university-funded awards' },
    ],
    sections: [
      {
        headingEn: 'Automatic Admissions Scholarships vs. the three-part Entrance Awards Program',
        bodyEn:
          '**Saint Mary’s University (SMU)** in Halifax splits incoming undergraduate financial recognition into two complementary tracks anchored around the **February 15** priority deadline for September entry.\n\n- **Admissions Scholarships (automatic):** High school entrants who submit a completed undergraduate application by **February 15** are automatically assessed for competitive, merit-based **Admissions Scholarships** without filing a separate scholarship form (students entering through tuition-reduction programmes such as NSISP or CAIS are excluded).\n- **2027 Entrance Awards Program (separate 3-part form):** Open from **October 15, 2026 (9 a.m.) to February 15, 2027 (11:59 p.m. AST)**, this single portal covers **Part 1** (required General Entrance Awards based on academic achievement, leadership, and extracurriculars), **Part 2** (optional Financial Need-Based Entrance Awards with a personal financial-need statement), and **Part 3** (optional **Major Renewable Scholarships** — **Sobey National Innovator Scholarships** for the Sobey School of Business and **Presidential Scholarships** for Arts/Environmental Studies and Science/Engineering, each valued at **CAD 50,000 over four years** for Canadian citizens or permanent residents with at least a **93%** admission average or **IB 33+/42** plus a 750-word essay).\n- **Additional targeted entrance streams:** SMU also lists **Nova Scotia High Skills Major (NSHSM)** Entrance Awards (two annual awards, 80%+ average, Feb 15 deadline), the **Techsploration Science Award** (renewable **CAD 2,000/yr**, 80%+ entry / 3.0 GPA renewal, June 1 deadline), and the **Tribe Network Award** for Computer Science / Management Information Systems and Analytics pathways (renewable up to three years, June 1 priority).',
        sourceUrls: [
          'https://www.smu.ca/academics/scholarships/scholarships-entrance-awards.html',
          'https://www.smu.ca/academics/scholarships/scholarships-application-forms.html',
        ],
      },
      {
        headingEn: 'Renewal GPA benchmarks, disbursement schedule, and annual funding cap',
        bodyEn:
          'SMU’s **Awards Program Details** page governs how entrance and returning undergraduate awards pay out across the Fall and Winter terms.\n\n- **Disbursement & full-time load:** Recipients must enrol full-time (minimum **9 credit hours per term** in Fall and Winter) to receive the full award, credited directly to the student account in **two equal 50% instalments** (Fall and Winter). Leaving or dropping to part-time after one term forfeits the second half.\n- **Sept 2027+ Major Renewable & returning criteria:** For **Major Renewable Scholarships**, students admitted in **September 2027 or later** must earn at least a **3.70 GPA** across **24 credit hours** (September–April) in Year 1 and **3.70 GPA** across **30 credit hours** (May–April) in Years 2 and 3. For standard returning renewable awards (up to three renewals), co-op terms count as **15 credit hours**, whereas transfer/IB/AP credits do not count toward renewal loads. Returning students also apply separately between mid-February and **May 1** for annual **Undergraduate Scholarships, Bursaries & Awards**.\n- **Annual funding ceiling & appeals:** University-funded renewable awards are capped at **CAD 12,000 per year** when combined with non-need Undergraduate Awards (exceptions apply for financial-need awards). Financial Aid & Awards emails renewal outcomes by **June 30**, with one-time documented extenuating-circumstance appeals submitted to **financial.aid@smu.ca**.\n\nThis guide provides general educational guidance, not Canadian financial or immigration advice — confirm active 2027–2028 award criteria, international tuition rates, and IRCC study-permit rules directly on smu.ca.',
        sourceUrls: [
          'https://www.smu.ca/academics/awards-program-details.html',
          'https://www.smu.ca/academics/scholarships/scholarships-entrance-awards.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the deadline for Saint Mary’s University 2027 Entrance Awards and Admissions Scholarships?',
        answerEn:
          'Applicants must submit a completed undergraduate application by February 15 to be automatically assessed for Admissions Scholarships, and the 2027 Entrance Awards Program application (including Major Renewable Scholarships) runs from October 15, 2026 to February 15, 2027 at 11:59 p.m. AST.',
        sourceUrls: [
          'https://www.smu.ca/academics/scholarships/scholarships-entrance-awards.html',
        ],
      },
      {
        questionEn: 'What GPA is required to renew Saint Mary’s University Major Renewable Scholarships for September 2027 entrants?',
        answerEn:
          'Students admitted in September 2027 or later must achieve a 3.70 GPA in at least 24 credit hours between September and April in Year 1, and a 3.70 GPA in 30 credit hours between May and April in Years 2 and 3.',
        sourceUrls: [
          'https://www.smu.ca/academics/scholarships/scholarships-entrance-awards.html',
        ],
      },
    ],
    relatedExamSlugs: ['international-baccalaureate', 'ap-exams', 'ielts'],
    relatedCollegeSlugs: ['saint-marys-university'],
    relatedGuideSlugs: [
      'saint-marys-university-halifax-admission-guide',
      'scholarships-for-international-students-in-canada',
    ],
    sources: [
      {
        label: 'SMU — Entrance Awards, Admissions Scholarships & Major Renewable Criteria (2027)',
        url: 'https://www.smu.ca/academics/scholarships/scholarships-entrance-awards.html',
      },
      {
        label: 'SMU — Awards Program Details (Renewal GPAs, CAD 12,000 Cap, Disbursement & Appeals)',
        url: 'https://www.smu.ca/academics/awards-program-details.html',
      },
      {
        label: 'SMU — Scholarship Application Forms (Entrance & Returning Deadlines)',
        url: 'https://www.smu.ca/academics/scholarships/scholarships-application-forms.html',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Saint Marys University Halifax Entrance Awards 2027', 'SMU Presidential Sobey National Innovator Scholarship'],
  },

  // ── 3. Australia & NZ — Southern Cross University International Scholarships ─
  {
    slug: 'southern-cross-university-international-student-scholarships-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'Southern Cross University International Scholarships',
    descriptionEn:
      'Southern Cross University international funding (2027): Access27 unified tuition model, automatic admission-time review & one-month cutoff.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & CRICOS', value: 'Southern Cross University (SCU), Australia — CRICOS 01241G, TEQSA PRV12043' },
      { label: '2027 tuition model', value: 'Access27 introduces a unified annual tuition fee across selected courses for new and continuing international students in 2027' },
      { label: 'Assessment & cutoff', value: 'Assessed automatically by SCU Admissions at application; open all year, closing 1 month before each study session' },
      { label: 'Stacking & delivery', value: 'Single-award limit (eligible students receive only one SCU international scholarship); advised in the Letter of Offer' },
    ],
    sections: [
      {
        headingEn: 'Access27 unified tuition structure and SCU international scholarship assessment',
        bodyEn:
          '**Southern Cross University (SCU)** (**CRICOS 01241G**; **TEQSA PRV12043**) structures its **2027** international fee support around two pillars published on its International Student Scholarships portal.\n\n- **Access27 unified annual tuition initiative:** Under **Access27**, SCU introduces a single, clear unified annual tuition fee across a range of courses in **2027** for both **new and continuing international students**, reducing reliance on complex multi-tier fee waivers.\n- **Active merit & regional NSW scholarships:** Alongside Access27, SCU maintains targeted scholarships recognising academic excellence, promoting cultural diversity, and encouraging international students to study at SCU’s **regional New South Wales campuses**. Research candidates are routed separately to **Graduate School Scholarships**, while domestic students use SCU’s domestic Scholarships directory.\n- **One-scholarship rule:** SCU specifies that eligible students may receive **only one** scholarship from its international scholarship suite at a time.',
        sourceUrls: [
          'https://www.scu.edu.au/scholarships/international-student-scholarships/',
        ],
      },
      {
        headingEn: 'Automatic Letter of Offer notification, one-month deadline, and agent rules',
        bodyEn:
          'Prospective international students do not need to navigate a separate scholarship portal before admission — **Southern Cross University’s Admissions team assesses eligibility automatically when reviewing the course application**.\n\n- **Rolling window & closing rule:** International scholarship applications remain **open year-round** and close **one month before the relevant study session** starts. Successful candidates receive full scholarship details and conditions inside their **Letter of Offer** (part of the International Offer Package alongside the Offer Acceptance Agreement).\n- **Application timing & Education Agent rules:** SCU recommends lodging international course applications at least **three months prior to intake** with certified transcripts, grading scales, and English test results; applicants from the African continent and SCU’s published agent-required country list (verify current country applicability directly on scu.edu.au) must apply through a registered SCU Education Agent unless pursuing a Higher Degree by Research or already enrolled at SCU. Initial deposits are paid via SCU’s Payment Portal, and withdrawing from units after the teaching-period census date incurs full liability.\n\nThis guide provides general educational guidance, not Australian student-visa or financial advice — verify 2027 Access27 course coverage, current scholarship values, and Subclass 500 visa rules directly on scu.edu.au.',
        sourceUrls: [
          'https://www.scu.edu.au/scholarships/international-student-scholarships/',
          'https://www.scu.edu.au/study/international-study/how-to-apply-international-future-students/',
          'https://www.scu.edu.au/current-students/student-administration/fees-and-charges/international-fee-information/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do international applicants apply for Southern Cross University scholarships?',
        answerEn:
          'SCU’s admissions team automatically assesses international scholarship eligibility when you apply for your course and includes any scholarship award and conditions inside your Letter of Offer. Applications stay open all year and close one month before the relevant study session.',
        sourceUrls: [
          'https://www.scu.edu.au/scholarships/international-student-scholarships/',
        ],
      },
      {
        questionEn: 'What is Southern Cross University’s Access27 initiative?',
        answerEn:
          'Under Access27, SCU introduces a unified annual tuition fee across a range of courses in 2027 for both new and continuing international students, operating alongside targeted regional NSW and academic-excellence scholarships (maximum one scholarship per eligible student).',
        sourceUrls: [
          'https://www.scu.edu.au/scholarships/international-student-scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['southern-cross-university'],
    relatedGuideSlugs: [
      'southern-cross-university-admission-guide',
      'scholarships-to-study-in-australia',
    ],
    sources: [
      {
        label: 'SCU — International Student Scholarships & Access27 Initiative',
        url: 'https://www.scu.edu.au/scholarships/international-student-scholarships/',
      },
      {
        label: 'SCU — How to Apply for International Future Students',
        url: 'https://www.scu.edu.au/study/international-study/how-to-apply-international-future-students/',
      },
      {
        label: 'SCU — International Fee Information, Deposits & Census Withdrawal Rules',
        url: 'https://www.scu.edu.au/current-students/student-administration/fees-and-charges/international-fee-information/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Southern Cross University international scholarships 2027', 'SCU Access27 unified international tuition Australia'],
  },

  // ── 4. Europe — Utrecht University NL Scholarship & LEGITS (Netherlands) ──
  {
    slug: 'utrecht-university-nl-scholarship-and-legits-masters-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'Utrecht University NL Scholarship & LEGITS (2027)',
    descriptionEn:
      'Utrecht University Master’s scholarships (Sept 2027): NL Scholarship (EUR 5,000–15,000), LEGITS full-tuition Law/Economics awards & Feb 1 cutoff.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & intake', value: 'Utrecht University, Utrecht, Netherlands — 1 September 2027 Master’s start' },
      { label: 'NL Scholarship value', value: 'EUR 5,000, EUR 10,000, or EUR 15,000 (Year 1 only, even for 2-year Master’s; non-EU/EEA applicants)' },
      { label: 'LEGITS value & quota', value: 'Approx. 4 awards/yr covering full statutory (EU/EEA) or institutional (non-EU/EEA) tuition at School of Law or Economics' },
      { label: 'Application cutoff', value: '1 February 23:59 CET via OSIRIS Online Application (Jan 26/27–Feb 1 filings cannot be amended; mid-April outcomes)' },
    ],
    sections: [
      {
        headingEn: 'NL Scholarship (EUR 5,000–15,000) vs. LEGITS full-tuition Master’s funding',
        bodyEn:
          'Prospective international Master’s applicants targeting the **1 September 2027** intake at **Utrecht University** can pursue two distinct institutional funding channels administered inside **OSIRIS Online Application**.\n\n- **NL Scholarship (non-EU/EEA, partial Year 1 grant):** Backed by the **Dutch Ministry of Education, Culture and Science** and Dutch universities, the NL Scholarship awards **EUR 5,000**, **EUR 10,000**, or **EUR 15,000** paid strictly in the **first year of study** (even for two-year Master’s degrees). Candidates must hold a **non-EU/EEA passport**, be ineligible for Dutch statutory tuition and Dutch study grants/loans, have never previously enrolled at a Dutch educational institution (prior exchange study in the Netherlands is permitted), and apply to a participating Master’s programme.\n- **Law, Economics and Governance International Talent Scholarship (LEGITS):** Offered by Utrecht University’s Faculty of Law, Economics and Governance to **both EU/EEA and non-EU/EEA** candidates holding a **non-Dutch secondary qualification and non-Dutch Bachelor’s degree** entering their first Master’s in the Netherlands at the **Graduate School of Law** or **Graduate School of Economics**. Roughly **4 awards** are granted annually covering full **statutory** (EU/EEA) or **institutional** (non-EU/EEA) tuition, renewable for Year 2 of a two-year programme subject to satisfactory Year 1 academic progress.',
        sourceUrls: [
          'https://www.uu.nl/en/masters/general-information/application-and-admission/scholarships-and-grants/nl-scholarship',
          'https://www.uu.nl/en/masters/general-information/application-and-admission/scholarships-and-grants/law-economics-and-governance-international-talent-scholarship',
        ],
      },
      {
        headingEn: 'OSIRIS workflow, February 1 deadline, and non-stacking rules',
        bodyEn:
          'Both scholarships require first lodging an admission application for an eligible Master’s programme in **OSIRIS Online Application**, after which the linked scholarship tab appears on the applicant’s OSIRIS dashboard.\n\n- **Strict deadline & late-submission freeze:** The portal closes at **1 February, 23:59 CET** (LEGITS opens **1 November 2026**). Utrecht University explicitly warns that applications submitted during the final week — **27 January to 1 February** for NL Scholarship, or **26 January to 1 February** for LEGITS — **cannot be updated or supplemented** if documents are incomplete or incorrect. Selection starts only after the deadline, with email outcomes targeted for **mid-April**.\n- **Required documents & stacking:** NL Scholarship candidates submit a **Statement of Financial Resources** proving a realistic funding plan for the full nominal duration of the Master’s degree alongside academic records and motivation. LEGITS candidates upload a **LEGITS personal statement** addressing academic fit, societal engagement, and international classroom contribution. Applicants may apply simultaneously for **LEGITS** and the **NL Scholarship** (or Bright Minds Fellowship), but **only one scholarship may be awarded — they cannot be combined**.\n\nThis guide provides general educational guidance, not Dutch immigration or financial advice — confirm participating 2027 programmes, institutional tuition fees, and IND residence-permit financial thresholds directly on uu.nl.',
        sourceUrls: [
          'https://www.uu.nl/en/masters/general-information/application-and-admission/scholarships-and-grants/nl-scholarship',
          'https://www.uu.nl/en/masters/general-information/application-and-admission/scholarships-and-grants/law-economics-and-governance-international-talent-scholarship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I combine Utrecht University’s LEGITS Scholarship with the NL Scholarship?',
        answerEn:
          'No. Utrecht University allows eligible candidates to apply simultaneously for LEGITS, the NL Scholarship, and the Bright Minds Fellowship, but states that only one of these scholarships can be awarded — they cannot be combined.',
        sourceUrls: [
          'https://www.uu.nl/en/masters/general-information/application-and-admission/scholarships-and-grants/law-economics-and-governance-international-talent-scholarship',
        ],
      },
      {
        questionEn: 'Does Utrecht University’s NL Scholarship cover both years of a two-year Master’s degree?',
        answerEn:
          'No. Utrecht University states that the NL Scholarship (EUR 5,000, EUR 10,000, or EUR 15,000) is disbursed in the first year of studies only, even for a two-year Master’s programme, and applicants must submit a Statement of Financial Resources covering remaining costs.',
        sourceUrls: [
          'https://www.uu.nl/en/masters/general-information/application-and-admission/scholarships-and-grants/nl-scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['utrecht-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-utrecht-university',
      'scholarships-eu-students',
    ],
    sources: [
      {
        label: 'Utrecht University — NL Scholarship (September 2027 Non-EU/EEA Master’s)',
        url: 'https://www.uu.nl/en/masters/general-information/application-and-admission/scholarships-and-grants/nl-scholarship',
      },
      {
        label: 'Utrecht University — Law, Economics and Governance International Talent Scholarship (LEGITS)',
        url: 'https://www.uu.nl/en/masters/general-information/application-and-admission/scholarships-and-grants/law-economics-and-governance-international-talent-scholarship',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Utrecht University NL Scholarship 2027', 'Utrecht University LEGITS Law Economics Master scholarship'],
  },

  // ── 5. Middle East — Georgetown University in Qatar Financial Aid & QF Merit ─
  {
    slug: 'georgetown-university-in-qatar-financial-aid-and-qf-merit-scholarship-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Georgetown University in Qatar Aid & QF Merit Awards',
    descriptionEn:
      'Georgetown University in Qatar aid (Fall 2027): need-blind admissions, GU-Q Grant (CSS 4563, Jan 15 cutoff), QF Merit Scholarship & sponsorships.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & campus', value: 'Georgetown University in Qatar (GU-Q), Education City, Doha, Qatar' },
      { label: 'Admissions & aid policy', value: 'Need-blind admissions; committed to meeting demonstrated need (COA minus EFC; minimum EFC USD 1,000)' },
      { label: 'CSS & FAFSA codes', value: 'CSS Profile code 4563 (Jan 15, 2027 target for Fall 2027); FAFSA code 001445 for U.S. citizens/eligible non-citizens' },
      { label: 'Continuing merit option', value: 'Qatar Foundation (QF) Merit-Based Scholarship (3.8+ GPA after Year 1; covers tuition, textbooks & international housing)' },
    ],
    sections: [
      {
        headingEn: 'Need-blind admissions, GU-Q Grant formula, and annual CSS Profile steps',
        bodyEn:
          '**Georgetown University in Qatar (GU-Q)** operates **need-blind undergraduate admissions** — an applicant’s financial circumstances are never a criterion for admission — and builds individualized packages to meet demonstrated financial need for eligible admitted Bachelor of Science in Foreign Service (BSFS) students.\n\n- **Need calculation & minimum EFC:** GU-Q calculates aid as **Cost of Attendance (COA) minus Estimated Family Contribution (EFC)**, with a published **minimum EFC of USD 1,000** (for reference, GU-Q’s Admissions FAQ notes 2025–26 tuition of **USD 71,136 / QAR 259,648**, adjusted annually, matching Georgetown’s Washington, DC tuition rate).\n- **Annual GU-Q Grant application:** All candidates seeking need-based **GU-Q Grants** complete the **College Scholarship Service (CSS) Profile** annually using **CSS code 4563** (targeting **January 15, 2027** for Fall 2027 entrants so packages complete on time) and upload supporting financial documentation. U.S. citizens and eligible non-citizens must also submit the **FAFSA** using Georgetown’s federal code **001445** (which automatically screens Pell Grant and U.S. Federal Student Loan eligibility, noting that not all Washington, DC campus aid programmes extend to Doha).',
        sourceUrls: [
          'https://guq.qatar.georgetown.edu/admissions/financial-aid/',
          'https://guq.qatar.georgetown.edu/admissions/financial-aid/types-of-financial-aid/',
          'https://guq.qatar.georgetown.edu/admissions/financial-aid/grants-scholarships/',
          'https://www.qatar.georgetown.edu/admissions/',
        ],
      },
      {
        headingEn: 'Qatar Foundation Merit Scholarship, Qatari sponsorships, and student employment',
        bodyEn:
          'Beyond need-based GU-Q Grants, students in Education City can combine or access external merit scholarships and government/corporate sponsorships (all external sponsorships must be reported to GU-Q Student Financial Services and may reduce family contribution).\n\n- **Qatar Foundation (QF) Merit-Based Scholarship (continuing students):** A competitive, limited-quota award available for **sophomore, junior, or senior** years to full-time branch-campus students who have completed **one year of study** with at least a **3.8 overall GPA**, submit **two recommendation letters** (one professor and one academic dean), and complete an Arabic language placement test plus any required classes. The QF Merit Scholarship covers **tuition, textbooks, and housing for international students**, complements partial GU-Q scholarships, and renews at a **3.8+ overall GPA**.\n- **Qatari Ministry & corporate sponsorships:** Qatari citizens may apply for **Ministry of Education and Higher Education** scholarships (GU-Q bills the Ministry for tuition and fees directly; students pay for their own textbooks) or corporate sponsorships (historically including Qatar Petroleum, Qatar Airways, Doha Bank, and Qatar National Bank).\n- **Campus employment note:** Eligible students may work up to **20 hours/week** during classes and **40 hours/week** during breaks (wages starting around **QAR 55 / USD 15 per hour**), though employment is **not guaranteed** and is **not counted inside the financial aid package**.\n\nThis guide provides general educational guidance, not Qatar visa or financial advice — confirm 2027–2028 tuition schedules, CSS Profile deadlines, and QF Merit Scholarship terms directly on qatar.georgetown.edu.',
        sourceUrls: [
          'https://guq.qatar.georgetown.edu/admissions/financial-aid/types-of-financial-aid/',
          'https://guq.qatar.georgetown.edu/admissions/financial-aid/grants-scholarships/',
          'https://guq.qatar.georgetown.edu/admissions/financial-aid/sponsorships/',
          'https://guq.qatar.georgetown.edu/admissions/financial-aid/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What CSS Profile code and deadline apply to Georgetown University in Qatar need-based grants?',
        answerEn:
          'Applicants submit the CSS Profile annually using GU-Q CSS code 4563 (targeting January 15, 2027 for Fall 2027 entry) along with supplementary documentation; U.S. citizens and eligible non-citizens also file FAFSA using Georgetown code 001445.',
        sourceUrls: [
          'https://guq.qatar.georgetown.edu/admissions/financial-aid/grants-scholarships/',
          'https://www.qatar.georgetown.edu/admissions/',
        ],
      },
      {
        questionEn: 'Can first-year entering students receive the Qatar Foundation (QF) Merit-Based Scholarship at GU-Q?',
        answerEn:
          'No. GU-Q states that the QF Merit-Based Scholarship is for full-time students who have completed one year of study at a branch campus (awarded for sophomore, junior, or senior years) with at least a 3.8 overall GPA and two recommendations.',
        sourceUrls: [
          'https://guq.qatar.georgetown.edu/admissions/financial-aid/grants-scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['georgetown-university-in-qatar'],
    relatedGuideSlugs: [
      'georgetown-university-in-qatar-admission-guide',
      'qatar-university-and-education-city-scholarships',
    ],
    sources: [
      {
        label: 'GU-Q — Financial Aid Overview & Student Employment Policy',
        url: 'https://guq.qatar.georgetown.edu/admissions/financial-aid/',
      },
      {
        label: 'GU-Q — Types of Financial Aid (COA Minus EFC Formula & USD 1,000 Minimum EFC)',
        url: 'https://guq.qatar.georgetown.edu/admissions/financial-aid/types-of-financial-aid/',
      },
      {
        label: 'GU-Q — Grants & Scholarships (GU-Q Grant CSS 4563 & QF Merit Scholarship)',
        url: 'https://guq.qatar.georgetown.edu/admissions/financial-aid/grants-scholarships/',
      },
      {
        label: 'GU-Q — Sponsorships (Qatar Ministry & Corporate Sponsors)',
        url: 'https://guq.qatar.georgetown.edu/admissions/financial-aid/sponsorships/',
      },
      {
        label: 'GU-Q — Admissions Overview & Tuition/Aid FAQ (Fall 2027)',
        url: 'https://www.qatar.georgetown.edu/admissions/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Georgetown University in Qatar financial aid CSS 4563', 'GU-Q Grant QF Merit Scholarship Doha'],
  },

  // ── 6. Russia & CIS — SDU University SPT, ISPT & Grant Office Scholarships ─
  {
    slug: 'sdu-university-spt-ispt-olympiad-and-grant-office-scholarships-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'SDU University SPT, ISPT & Grant Office Scholarships',
    descriptionEn:
      'SDU University Kazakhstan scholarships: SPT 100%–15% 4-year discounts, ISPT international grants, Grant Office tuition aid & 3.00 GPA renewal.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'SDU University, Kaskelen, Almaty Region, Republic of Kazakhstan' },
      { label: 'SPT Olympiad (domestic)', value: '6 categories, 4-year tuition grants/discounts: 100% (1st–3rd, 18 awards), 50% (4th–6th), 30% (7th–9th), 15% (10th–45th)' },
      { label: 'ISPT Olympiad (intl)', value: '12 tuition-only grants & discounts per participating country for 4 years (Dec–May online via EduTest or offline)' },
      { label: 'Grant Office & renewal', value: 'End-of-semester tuition grant calls (Aug 15 & Jan 5 cutoffs); requires 3.00+ GPA and 40 hrs/period campus service' },
    ],
    sections: [
      {
        headingEn: 'SPT and ISPT 4-year Olympiad scholarships and need-based awards at SDU',
        bodyEn:
          '**SDU University** in Kaskelen (Almaty Region, Kazakhstan) funds incoming and continuing undergraduate students competitively across domestic Olympiad, international Olympiad, and social-need tracks (SDU states it does not guarantee aid to all applicants and reserves the right to revise criteria).\n\n- **SPT (SDU Proficiency Test) Internal Olympiad:** Open to graduating seniors of high schools and vocational schools in the Republic of Kazakhstan of any citizenship across **6 subject categories**. Winners receive **4-academic-year** institutional support per category: **100% scholarship** for **1st–3rd place** (**18 scholarships** total), **50% discount** for **4th–6th place** (**18 discounts**), **30% discount** for **7th–9th place** (**18 discounts**), and **15% discount** for **10th–45th place** (**210 discounts** published).\n- **International SDU Proficiency Test (ISPT) Olympiad:** Open to graduating high school seniors from participating African, Asian, and CIS countries between **December and May** (country-specific dates), offered **online** (proctored on the **EduTest** portal with computer, webcam, headphones, and internet) or **offline** at testing centres (arrive **40 minutes** early). SDU allocates **12 grants and discounts per participating country** for **4 years of study**, covering **tuition fees only** for the specialty selected during online registration (requiring national ID/passport and a graduating-year school confirmation letter; inquiries to **intadmissions@sdu.edu.kz**).\n- **Qazaq Republic Need-Based Scholarships:** Awarded to citizens of the Republic of Kazakhstan admitted or recommended in eligible specialties who meet published social-need criteria (orphans/children without parental care, persons with group I–III disabilities, families with many children, or parent(s) with group I–III disabilities), covering the full study period in that programme without separate stipend or travel compensation.',
        sourceUrls: [
          'https://sdu.edu.kz/en/financial-aid/',
          'https://sdu.edu.kz/en/ispt/',
        ],
      },
      {
        headingEn: 'SDU Grant Office competitions, August 15 / January 5 cutoffs, and GPA obligations',
        bodyEn:
          'Self-funded SDU students who do not hold other grants can compete each semester through the **SDU Grant Office** for tuition grants and sponsor-backed scholarships (including **Qazaqstan Khalqyna Public Foundation** and **KAZENERGY** educational grants announced on the Grant Office portal).\n\n- **Application cycle & required package:** Competitions are announced at the end of each semester on SDU’s website and social channels, with documents submitted via the Grant Office web form and **grantoffice@sdu.edu.kz** (originals verified at Office **C110** if requested) by **August 15** and **January 5** once each call opens. Candidates submit a motivation letter, transcripts/certificates, and supporting documents — incomplete or inaccurate filings are not considered.\n- **3.00 GPA & 40-hour activity obligation:** Grant holders are not required to repay or work off their award after graduation, but must maintain at least a **3.00 GPA** and complete at least **40 hours per academic period** through student club participation, faculty social events, or assisting an SDU staff member.\n- **Termination triggers:** SDU terminates scholarship or grant payments if a student fails to fulfil regulatory obligations, takes academic leave, is expelled, transfers to another university or specialty, or if university funds are insufficient.\n\nThis guide provides general educational guidance, not Kazakhstan student-visa or financial advice — confirm active SPT/ISPT country test dates, Grant Office calls, and current tuition schedules directly on sdu.edu.kz.',
        sourceUrls: [
          'https://sdu.edu.kz/en/grant-office/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many tuition grants does SDU University award through the SPT and ISPT Olympiads?',
        answerEn:
          'For Kazakhstan secondary/vocational school seniors, the internal SPT Olympiad awards 4-year tuition support across 6 categories (100% for 1st–3rd place [18 awards], 50% for 4th–6th, 30% for 7th–9th, and 15% for 10th–45th). Internationally, the ISPT Olympiad provides 12 tuition-only 4-year grants and discounts per participating country.',
        sourceUrls: [
          'https://sdu.edu.kz/en/financial-aid/',
          'https://sdu.edu.kz/en/ispt/',
        ],
      },
      {
        questionEn: 'What GPA and activity obligations apply to SDU Grant Office tuition grant recipients?',
        answerEn:
          'SDU Grant Office recipients must maintain at least a 3.00 GPA and complete at least 40 hours per academic period in a student club, faculty social events, or assisting an SDU employee. Grants end upon academic leave, expulsion, transfer to another specialty or university, or unmet obligations.',
        sourceUrls: ['https://sdu.edu.kz/en/grant-office/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['sdu-university'],
    relatedGuideSlugs: [
      'sdu-university-admission-guide',
      'scholarships-to-study-in-cis-countries',
    ],
    sources: [
      {
        label: 'SDU University — Financial Aid, SPT Olympiad Grants & Need-Based Scholarships',
        url: 'https://sdu.edu.kz/en/financial-aid/',
      },
      {
        label: 'SDU University — International SDU Proficiency Test (ISPT) Olympiad',
        url: 'https://sdu.edu.kz/en/ispt/',
      },
      {
        label: 'SDU University — Grant Office (Tuition Grant Competitions, Deadlines & GPA Obligations)',
        url: 'https://sdu.edu.kz/en/grant-office/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['SDU University SPT ISPT Olympiad scholarships Kazakhstan', 'SDU University Grant Office tuition grants Kaskelen'],
  },

  // ── 7. USA — UC San Diego Regents, Chancellor's & Triton Scholars Awards ──
  {
    slug: 'uc-san-diego-regents-chancellors-and-triton-scholars-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'UC San Diego Regents, Chancellor’s & Triton Scholars',
    descriptionEn:
      'UC San Diego entering scholarships: Regents (USD 20,000), Chancellor’s (up to USD 20,000 CA) & Triton Scholars (USD 5,000–20,000/yr non-residents).',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of California, San Diego (UC San Diego), La Jolla, California, USA' },
      { label: 'Regents & Chancellor’s', value: 'Regents: USD 5,000/yr x 4 yrs (freshmen) / 2 yrs (transfers); Chancellor’s: up to USD 5,000/yr x 4 yrs (CA residents)' },
      { label: 'Non-resident Triton Award', value: 'Triton Scholars: USD 5,000 to USD 20,000/yr renewable up to 4 years for incoming non-resident first-years' },
      { label: 'Application route', value: 'Automatic via UC Application by Nov 30 (Chancellor’s also requires FAFSA/CADAA by Apr 2; Chancellor’s Associates by Mar 2)' },
    ],
    sections: [
      {
        headingEn: 'Regents Scholarship, Chancellor’s Scholarship, and Triton Scholars compared',
        bodyEn:
          '**UC San Diego Financial Aid and Scholarships (FAS)** automatically evaluates entering undergraduate applicants through the **UC Application for Admission and Scholarships** (due **November 30**) for three flagship campus-wide scholarship programmes.\n\n- **Regents Scholarship (merit-based, CA residents & non-residents):** Awarded for demonstrated academic excellence to U.S. citizens, permanent residents, or California Dream Act students (both California residents and non-residents). Entering freshmen receive **USD 20,000 total** (**USD 5,000/year for 4 academic years**), while entering transfers receive **USD 5,000/year for 2 academic years**. Privileges include **first-choice UC San Diego college assignment** (subject to availability), **priority enrollment** (first and second pass starting Winter Quarter through 4 years), first-quarter entry to the **Regents Scholars Research Initiative (RSRI)**, and sophomore **Faculty Mentor Program** access.\n- **Triton Scholars Award (non-resident first-years):** A renewable merit award of **USD 5,000 to USD 20,000 per year** for up to **4 years** for incoming **non-resident first-year students** — automatically reviewed through the UC Application with no separate form. Renewal requires full-time enrolment, good academic standing, continued non-resident status, and not holding a Nonresident Supplemental Tuition waiver.\n- **Chancellor’s Scholarship (California residents, merit + need):** Awards up to **USD 5,000/year for 4 years** (**up to USD 20,000 total**) to entering California-resident first-year U.S. citizens, permanent residents, or AB540/California Dream Act students, pairing **guaranteed housing** (when meeting housing deadlines), **priority enrollment**, an assigned **Study Abroad advisor**, the **Chancellor’s Scholars leadership programme**, and the **Emeriti Mentoring Program**.',
        sourceUrls: [
          'https://fas.ucsd.edu/types/scholarships/regents-scholarships-for-entering-freshmen.html',
          'https://fas.ucsd.edu/types/scholarships/chancellors-scholarships-for-entering-freshmen.html',
          'https://fas.ucsd.edu/types/scholarships/entering-freshmen.html',
        ],
      },
      {
        headingEn: 'FAFSA/CADAA deadlines, Chancellor’s Associates pathways, and UC Tuition Stability context',
        bodyEn:
          'While no supplemental scholarship application is required for Regents, Triton Scholars, or Chancellor’s Scholarships, need-based verification deadlines strictly govern California-resident awards.\n\n- **Filing dates & notifications:** Submit the **UC Application by November 30**. **Chancellor’s Scholarship** candidates must additionally establish financial need via the **FAFSA** or **California Dream Act Application (CADAA)** by **April 2** (file only one); recipients are notified in **March** alongside admission notices (Regents Scholars are notified when College Financing Plans post).\n- **Chancellor’s Associates Scholarship (two separate tracks, up to USD 40,000 / USD 10,000 per year over four years):** First, admitted California-resident first-year students graduating from eligible public or public-charter high schools in **San Diego or Imperial County** (70% free/reduced lunch or state LCFF+ designation) with total family income **below USD 80,000**, demonstrated financial need, eligibility for institutional need-based grants, and **FAFSA/CADAA filed by March 2** may be considered. Separately, under **Chancellor’s Associates Scholarship: Enrolled Members of Federally Recognized Tribes**, admitted entering first-year students considered **California Residents for Tuition Purposes** who submit **FAFSA or CADAA** and official tribal enrollment verification (tribal letterhead certification, sealed membership card, CDIB with enrollment details, or tribal ID with enrollment number) are eligible for up to **USD 40,000 over four years** (**up to USD 10,000/year**).\n- **Tuition Stability Plan & residency eligibility:** Under the UC Board of Regents **Tuition Stability Plan**, base UC tuition for each incoming undergraduate cohort stays flat for up to **six years** until graduation. Regents and Chancellor’s Scholarships apply to **U.S. citizens, permanent residents, or California Dream Act students**, whereas incoming **non-resident first-year students** are automatically reviewed for the **Triton Scholars Award**.\n\nThis guide provides general educational guidance, not U.S. financial aid or F-1 immigration advice — confirm active deadlines and cohort Costs of Attendance directly on fas.ucsd.edu.',
        sourceUrls: [
          'https://fas.ucsd.edu/types/scholarships/regents-scholarships-for-entering-freshmen.html',
          'https://fas.ucsd.edu/types/scholarships/chancellors-scholarships-for-entering-freshmen.html',
          'https://fas.ucsd.edu/types/scholarships/entering-freshmen.html',
          'https://fas.ucsd.edu/cost-of-attendance/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which UC San Diego entrance scholarship is open to non-resident first-year students without a separate application?',
        answerEn:
          'UC San Diego’s Triton Scholars Award provides USD 5,000 to USD 20,000 per year for up to four years to incoming non-resident first-year students automatically via the UC Application. Non-resident U.S. citizens, permanent residents, and California Dream Act students are also eligible for the USD 5,000/year Regents Scholarship.',
        sourceUrls: [
          'https://fas.ucsd.edu/types/scholarships/entering-freshmen.html',
          'https://fas.ucsd.edu/types/scholarships/regents-scholarships-for-entering-freshmen.html',
        ],
      },
      {
        questionEn: 'What additional form and deadline apply to the UC San Diego Chancellor’s Scholarship?',
        answerEn:
          'In addition to filing the UC Application by November 30, entering California-resident first-year applicants must submit either the FAFSA or the California Dream Act Application (CADAA) by April 2 to establish financial need for the Chancellor’s Scholarship.',
        sourceUrls: [
          'https://fas.ucsd.edu/types/scholarships/chancellors-scholarships-for-entering-freshmen.html',
        ],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['uc-san-diego'],
    relatedGuideSlugs: [
      'how-to-get-into-uc-san-diego',
      'scholarships-for-international-students-in-usa',
    ],
    sources: [
      {
        label: 'UC San Diego FAS — Regents Scholarships for Entering Freshmen',
        url: 'https://fas.ucsd.edu/types/scholarships/regents-scholarships-for-entering-freshmen.html',
      },
      {
        label: 'UC San Diego FAS — Chancellor’s Scholarships for Entering First-Year Students',
        url: 'https://fas.ucsd.edu/types/scholarships/chancellors-scholarships-for-entering-freshmen.html',
      },
      {
        label: 'UC San Diego FAS — Scholarships for Entering First-Year Students (Triton Scholars & Chancellor’s Associates)',
        url: 'https://fas.ucsd.edu/types/scholarships/entering-freshmen.html',
      },
      {
        label: 'UC San Diego FAS — Cost of Attendance & UC Tuition Stability Plan',
        url: 'https://fas.ucsd.edu/cost-of-attendance/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['UC San Diego Regents Scholarship USD 20000', 'UCSD Triton Scholars Chancellor Scholarship'],
  },

  // ── 8. East & SE Asia — NCKU Distinguished & Elite Doctoral Scholarships ──
  {
    slug: 'ncku-distinguished-and-elite-doctoral-scholarships-taiwan-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'NCKU Distinguished & Elite Doctoral Scholarships',
    descriptionEn:
      'NCKU Taiwan scholarships (2026–27 onward): Distinguished tuition waiver + stipend, Elite PhD TWD 25,000/mo & automatic admission-time review.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'National Cheng Kung University (NCKU), Tainan City, Taiwan (Office of International Affairs)' },
      { label: 'Distinguished Award (2026–27+)', value: 'UG: tuition waiver + college-determined monthly stipend; Master’s/PhD: full tuition & basic credit waiver + stipend' },
      { label: 'Elite Doctoral Award', value: 'Full-time PhD Years 1–4: full tuition + basic credit fee waiver & monthly stipend up to TWD 25,000 (dept nomination)' },
      { label: 'Application & exclusions', value: 'Automatic Year 1 admission review (PG/PhD interview required); excludes Taiwan government scholarship & work-visa holders' },
    ],
    sections: [
      {
        headingEn: 'NCKU Distinguished International Student and Elite Doctoral tracks (2026–27+)',
        bodyEn:
          '**National Cheng Kung University (NCKU)** in Tainan, Taiwan publishes updated **2026–2027 onward** international degree scholarship guidelines through its Office of International Affairs (OIA), disbursing all awards in **New Taiwan Dollars (TWD)**.\n\n- **NCKU Distinguished International Student Scholarship (2026–27+):** Newly admitted **undergraduate** recipients receive a **tuition fee waiver plus a monthly stipend** determined by their respective college; newly admitted **Master’s and Doctoral** recipients receive a **full tuition waiver including basic credit fees plus a college-determined monthly stipend**. Year 1 selection is evaluated automatically from admission documents by the University International Student Admissions Committee (no separate form; award notification accompanies the admission letter), while renewal requires re-applying under NCKU’s implementation guidelines.\n- **NCKU Elite Doctoral Scholarship (2026–27+):** Open to full-time **PhD students in Years 1–4**, providing a **full tuition waiver including basic credit fees** plus a **monthly stipend up to TWD 25,000** (departments nominate and select recipients directly without separate candidate paperwork).\n- **International Merit Competition Scholarship (Bachelor’s only):** International undergraduates who placed in NCKU-designated overseas Mathematics & Science or Business competitions within three years before admission receive tuition and miscellaneous fee exemption plus **TWD 5,000 to TWD 12,000 per month** for 12 months (Tier 1 top 1–15: TWD 12,000; Tier 2: TWD 10,000; Math/Science Tier 3: TWD 8,000; school representative Tier 4: TWD 5,000).',
        sourceUrls: [
          'https://oia.ncku.edu.tw/p/404-1032-229890.php?Lang=en',
        ],
      },
      {
        headingEn: 'Mandatory interviews, non-stacking rules, and external Taiwan grants at NCKU',
        bodyEn:
          'NCKU enforces strict eligibility and compliance controls across all institutional international scholarships.\n\n- **Key eligibility bars & conditions:** Recipients of **Taiwanese government-agency scholarships or grants** cannot hold NCKU University Scholarships concurrently (violations trigger disqualification and repayment of funds received). Students holding **employment status on an Alien Resident Certificate (ARC)** or a **work visa** are ineligible, and recipients who **defer admission** forfeit the granted scholarship and must be re-evaluated upon returning. For **Master’s and Doctoral** applicants under the 2026–27+ Distinguished guidelines, departmental evaluations must include an **in-person or video interview**.\n- **External & regional scholarship pathways listed by NCKU OIA:** Alongside internal waivers, NCKU participates in the **Taiwan Scholarship** (MOE/MOFA), the **MOE Elite Scholarship** (**TWD 300,000/year** for university lecturers from eligible South/Southeast Asian and African countries — up to 2 years Master’s / 3 years PhD), the **Taiwan ICDF** Higher Education Scholarship (for NCKU’s International Master’s programmes in Civil Engineering & Management and Natural Hazards Mitigation & Management), and the **MOFA Taiwan-Europe Semiconductor Scholarship** (through 2027 Fall intake for eligible European nationals).\n\nThis guide provides general educational guidance, not Taiwan ARC/visa or financial advice — confirm active semester admission windows and college stipend amounts directly on oia.ncku.edu.tw.',
        sourceUrls: [
          'https://oia.ncku.edu.tw/p/404-1032-229890.php?Lang=en',
          'https://oia.ncku.edu.tw/p/403-1032-3416-1.php?Lang=en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need a separate application for the NCKU Distinguished International Student or Elite Doctoral Scholarship?',
        answerEn:
          'No. For the first academic year, NCKU’s Admissions Committee automatically evaluates Distinguished International Student Scholarship candidates from admission documents (with a required interview for Master’s/PhD), and departments nominate Elite Doctoral Scholarship recipients directly. Continuing students apply for renewal under NCKU guidelines.',
        sourceUrls: [
          'https://oia.ncku.edu.tw/p/404-1032-229890.php?Lang=en',
        ],
      },
      {
        questionEn: 'Can NCKU scholarship recipients defer admission or hold a Taiwan government scholarship at the same time?',
        answerEn:
          'No. NCKU disqualifies recipients of Taiwanese government-agency international scholarships from holding NCKU University Scholarships concurrently, excludes students with employment status on an ARC or work visa, and cancels granted awards if a student defers admission.',
        sourceUrls: [
          'https://oia.ncku.edu.tw/p/404-1032-229890.php?Lang=en',
        ],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'tocfl'],
    relatedCollegeSlugs: ['national-cheng-kung-university'],
    relatedGuideSlugs: [
      'national-cheng-kung-university-admission-guide',
      'taiwan-university-scholarships-and-tuition-waivers-guide',
    ],
    sources: [
      {
        label: 'NCKU OIA — Scholarships for International Degree Students (2026–2027 Onward Guidelines)',
        url: 'https://oia.ncku.edu.tw/p/404-1032-229890.php?Lang=en',
      },
      {
        label: 'NCKU OIA — International Students Bulletin Board (2026–2027 Scholarship & Admission Notices)',
        url: 'https://oia.ncku.edu.tw/p/403-1032-3416-1.php?Lang=en',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['NCKU Distinguished International Student Scholarship Taiwan', 'NCKU Elite Doctoral Scholarship TWD 25000'],
  },

  // ── 9. India — NIT Tiruchirappalli Institutional, NSP & State Scholarships ─
  {
    slug: 'nit-trichy-scholarships-nsp-and-student-aid-fund-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'NIT Tiruchirappalli Scholarships, NSP & Aid Guide',
    descriptionEn:
      'NIT Tiruchirappalli scholarships (AY 2026–27): Bonafide verification, National Scholarship Portal (NSP), state portals & Student Aid Fund.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & office', value: 'National Institute of Technology, Tiruchirappalli (NIT Trichy) — Scholarship Section, Academic Office' },
      { label: 'Central portal (2026–27)', value: 'National Scholarship Portal (NSP, scholarships.gov.in) with Direct Benefit Transfer (DBT) disbursement' },
      { label: 'State & institutional aid', value: 'Tamil Nadu UMIS (2026–27 fresh/renewal), MP & Jharkhand state portals, plus Student Aid Fund (NITT)' },
      { label: 'Verification & scale', value: 'Academic Office Bonafide Certificate required; 994 scholarship Bonafide certificates issued in 2025–26' },
    ],
    sections: [
      {
        headingEn: 'National Scholarship Portal (NSP) AY 2026–27 schemes facilitated at NIT Trichy',
        bodyEn:
          'The **Scholarship Section of the Academic Office** at **National Institute of Technology, Tiruchirappalli (NIT Trichy)** coordinates institutional verification, Bonafide certification, and government disbursement workflows across central, state, and campus welfare schemes (issuing **994** scholarship Bonafide certificates in **2025–26**, up from **839** in 2024–25).\n\n- **Central Sector schemes on NSP (AY 2026–27):** Eligible students register and apply online via the **National Scholarship Portal (scholarships.gov.in)** for Direct Benefit Transfer (DBT) directly into their bank accounts. Schemes listed on NIT Trichy’s Scholarship Section include the **Central Sector Scholarship of Top Class Education for SC Students**, **National Fellowship and Scholarship for Higher Education of ST Students**, **Central Sector Scheme of Scholarships for College and University Students**, **Top Class Education & Post Matric Scholarships for Students with Disabilities**, **Ishan Uday Special Scholarship Scheme for NER**, and **National Scholarship for Post Graduate Studies** (alongside additional state-specific NSP schemes).\n- **Defective-application rectification:** NIT Trichy publishes dedicated **AY 2026–27 NSP circulars** and rectification instructions so students can correct verification errors before portal closing dates.',
        sourceUrls: [
          'https://www.nitt.edu/home/academics/scholarship_section/',
        ],
      },
      {
        headingEn: 'State scholarship portals, Student Aid Fund (NITT), and Bonafide workflow',
        bodyEn:
          'Students ineligible for or applying outside central NSP schemes can access state portals and institute-facilitated welfare funds through the Academic Office.\n\n- **State portals facilitated:** NIT Trichy’s Scholarship Section links directly to the **Tamil Nadu Scholarship portal (UMIS)** — alongside separate **State Scholarship (TN) 2026–27 Fresh and Renewal Application Forms** — as well as the **Madhya Pradesh State Scholarship** (MMVY) and **Jharkhand e-Kalyan** portals, plus other state SC/ST/OBC and merit programmes.\n- **Institutional & diaspora/loan links:** Campus-level support includes the **Student Aid Fund (NITT)** and historical public-sector/alumni awards alongside the **Scholarship Programme for Diaspora Children (SPDC)** and **NSTFDC** education-loan guidance.\n- **Mandatory Bonafide Certificate step:** Students applying for central, state, or external scholarships must request an official **Bonafide Certificate** from the Academic Office well ahead of portal deadlines as verified proof of admission and current student status (contact **scholarship@nitt.edu** for verification queries).\n\nThis guide provides general educational guidance, not government eligibility advice — confirm active AY 2026–27 income ceilings, category rules, and portal cutoffs directly on nitt.edu and scholarships.gov.in.',
        sourceUrls: [
          'https://www.nitt.edu/home/academics/scholarship_section/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do NIT Tiruchirappalli students verify their enrolment for NSP and state scholarships?',
        answerEn:
          'Students obtain an official Bonafide Certificate from NIT Trichy’s Academic Office (Scholarship Section) as proof of admission and active student status before submitting fresh or renewal applications on the National Scholarship Portal (scholarships.gov.in) or state portals.',
        sourceUrls: [
          'https://www.nitt.edu/home/academics/scholarship_section/',
        ],
      },
      {
        questionEn: 'Which major central and institutional scholarship routes does NIT Trichy’s Scholarship Section list for 2026–27?',
        answerEn:
          'NIT Trichy lists Central Sector Top Class Education scholarships for SC, ST, and PwD students, College and University Students scholarships, Ishan Uday (NER), National Scholarship for PG Studies, Tamil Nadu UMIS and 2026–27 fresh/renewal forms, MP and Jharkhand state portals, and the Student Aid Fund (NITT).',
        sourceUrls: [
          'https://www.nitt.edu/home/academics/scholarship_section/',
        ],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate'],
    relatedCollegeSlugs: ['nit-trichy'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-nit-trichy',
      'national-scholarship-portal-guide',
    ],
    sources: [
      {
        label: 'NIT Tiruchirappalli — Scholarship Section (AY 2026–27 NSP, State Portals, Student Aid Fund & Bonafide Workflow)',
        url: 'https://www.nitt.edu/home/academics/scholarship_section/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['NIT Trichy scholarships NSP 2026-27', 'NIT Tiruchirappalli Student Aid Fund Bonafide Certificate'],
  },
];

const WAVE32A_REVERSE_SCHOLARSHIP_LINKS: Readonly<Record<string, readonly string[]>> = {
  'how-to-get-admission-in-queen-mary-university-of-london': [
    'qmul-global-talent-scholarship-undergraduate-guide',
  ],
  'saint-marys-university-halifax-admission-guide': [
    'saint-marys-university-entrance-awards-and-admissions-scholarships-guide',
  ],
  'southern-cross-university-admission-guide': [
    'southern-cross-university-international-student-scholarships-guide',
  ],
  'how-to-get-admission-in-utrecht-university': [
    'utrecht-university-nl-scholarship-and-legits-masters-guide',
  ],
  'georgetown-university-in-qatar-admission-guide': [
    'georgetown-university-in-qatar-financial-aid-and-qf-merit-scholarship-guide',
  ],
  'sdu-university-admission-guide': [
    'sdu-university-spt-ispt-olympiad-and-grant-office-scholarships-guide',
  ],
  'how-to-get-into-uc-san-diego': [
    'uc-san-diego-regents-chancellors-and-triton-scholars-guide',
  ],
  'national-cheng-kung-university-admission-guide': [
    'ncku-distinguished-and-elite-doctoral-scholarships-taiwan-guide',
  ],
  'how-to-get-admission-in-nit-trichy': [
    'nit-trichy-scholarships-nsp-and-student-aid-fund-guide',
  ],
};

export function applyWave32AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE32A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
  if (!extra) return guide;
  const merged = [...(guide.relatedGuideSlugs ?? [])];
  let changed = false;
  for (const slug of extra) {
    if (!merged.includes(slug)) {
      merged.push(slug);
      changed = true;
    }
  }
  if (!changed) return guide;
  return {
    ...guide,
    relatedGuideSlugs: merged,
    ...(guide.lastVerified && guide.lastVerified < '2026-12-15'
      ? { contentUpdated: '2026-12-15' }
      : {}),
  };
}
