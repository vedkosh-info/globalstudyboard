import type { Guide } from '@/lib/guides';

/**
 * Wave 17A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations):
 *   1. uk-ireland          — Norwich University of the Arts International Scholarships & Discounts 2027 (Norwich, England)
 *   2. europe              — University of Bologna ER.GO Study Grants, Merit Waivers & Fee Exemptions (Bologna, Italy)
 *   3. canada              — McMaster University Entrance, In-Course & Travel/Exchange Scholarships (Hamilton, Ontario)
 *   4. usa                 — UT San Antonio Distinguished Presidential Scholarship & Bold Promise (San Antonio, Texas)
 *   5. australia-nz        — ANU Vice-Chancellor’s International Achievement Award (Canberra, Australia)
 *   6. middle-east         — Qatar University Student Recruitment, Excellence & International Scholarships (Doha, Qatar)
 *   7. east-southeast-asia — Hokkaido University ISP, MJSP & MEXT Scholarships (Sapporo, Japan)
 *   8. russia              — Saint Petersburg State University (SPbU) State Academic, Social & Named Scholarships (St. Petersburg, Russia)
 *   9. india               — BIT Sindri Alumni Association (BITSAA) Merit & Financial-Need Scholarships (Dhanbad, India)
 *
 * Every award amount, GPA/grade bar, deadline, exclusion, and URL verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true) official Tier-1 pages on 2026-12-13.
 */
export const WAVE17A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Norwich University of the Arts Scholarships 2027 ────
  {
    slug: 'norwich-university-of-the-arts-international-scholarships-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'Norwich University of the Arts International Scholarships Guide',
    descriptionEn:
      'Official 2027–28 guide to Norwich University of the Arts scholarships: £5,000 UG & £3,500 PG Vice-Chancellor awards, £10,000 GREAT Scholarships (China & India), regional awards, and Dubery & Brogden MA grants.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Norwich University of the Arts, Norwich, England, UK (overseas & postgraduate fee deductions)' },
      { label: '2027 UG international awards', value: 'Vice-Chancellor’s UG Scholarship (£5,000), India / China & HK / In-UK UG (£3,000), International UG (£2,000), BNO Home fee price match' },
      { label: '2027 PG international awards', value: 'GREAT Scholarships 2027 China & India (£10,000), Vice-Chancellor’s PG (£3,500), International Alumni (£3,000), International/India/China & HK PG (£2,000)' },
      { label: 'Postgraduate UK & art awards', value: 'Home Alumni discount (£1,500), Staff/feeder discount (£1,000), and East Anglia Art Fund Dubery & Brogden MA Scholarships (£2,500)' },
    ],
    sections: [
      {
        headingEn: '2027 international undergraduate and postgraduate tuition-deduction awards',
        bodyEn:
          '**Norwich University of the Arts** publishes a structured suite of merit-based **International Scholarships and Discounts for 2027** exclusively for offer holders assessed at overseas tuition-fee status. All awards apply as a **tuition-fee deduction for Year 1 only** (except the British National Overseas Discount, which matches the UK Home fee rate). Standard international awards are allocated on the strength of the university admission application, while higher-value awards require a separate scholarship application:\n\n- **Undergraduate 2027 awards (against £28,500/year 2027–28 overseas UG & Foundation tuition):** **Vice-Chancellor’s UG Scholarship (£5,000)**, **In-UK UG Scholarship (£3,000)**, **India UG Scholarship (£3,000)**, **China & Hong Kong UG Scholarship (£3,000)**, **International UG Scholarship (£2,000)**, and the **British National Overseas Discount** (Home fee price match).\n- **Postgraduate 2027 awards (against £19,380/year Studio Masters or £24,670/year Taught Intensive 2027–28 overseas tuition):** **GREAT Scholarships 2027 — China & India (£10,000)**, **Vice-Chancellor’s PG Scholarship (£3,500)**, **International Alumni Fee Discount (£3,000)**, **International PG Scholarship (£2,000)**, **India PG Scholarship (£2,000)**, **China & Hong Kong PG Scholarship (£2,000)**, and the **British National Overseas Discount**.\n\nInternational entrants are also required to pay a tuition deposit deducted from Year 1 fees and remain ineligible for UK Government student loans. Verify active 2027 separate-application closing dates, stacking restrictions, and UKVI Student visa financial-evidence rules on norwichuni.ac.uk and gov.uk.',
        sourceUrls: [
          'https://norwichuni.ac.uk/international-students/fees-finance-scholarships/',
        ],
      },
      {
        headingEn: 'Postgraduate Home discounts and Dubery & Brogden Fine Art/Fashion awards',
        bodyEn:
          'Alongside overseas tuition deductions, Norwich University of the Arts lists three targeted funding lines for postgraduate taught students on its postgraduate funding page (enquiries route to **awards@norwichuni.ac.uk**):\n\n- **Home Alumni Discount (£1,500):** Available to UK Home graduates who completed an undergraduate or postgraduate degree (excluding short courses) at Norwich, applicable to all taught postgraduate degrees except the online MA Creative Education.\n- **Staff and Feeder Staff Discount (£1,000):** Available to university staff and art teachers at high schools or sixth-form colleges (excluding online MA Creative Education), honoured across the course duration if eligible at start.\n- **Dubery & Brogden Scholarships (£2,500):** Presented by the **East Anglia Art Fund (EAAF)** for full-time and part-time **MA Fine Art**, **MA Textile Design**, and **MA Fashion** students (with EAAF membership). Enrolled students are emailed an invitation in **October** of their starting year to submit a **400-word statement** and **three recent work images**, with shortlisting in October and presentation in **November**.\n\nThis guide is general educational information, not financial or UK immigration advice — always confirm current 2027/28 tuition bands, UK Postgraduate Loan limits (£13,206 in 2026/27), and award terms directly on norwichuni.ac.uk.',
        sourceUrls: [
          'https://norwichuni.ac.uk/courses/postgraduate/fees-and-funding/funding-your-studies/',
          'https://norwichuni.ac.uk/courses/postgraduate/fees-and-funding/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are Norwich University of the Arts 2027 international scholarships renewable every year?',
        answerEn:
          'No. Norwich University of the Arts states that all 2027 international scholarships and discounts are offered for one year only as a tuition fee deduction, with the sole exception of the British National Overseas Home-fee price match.',
        sourceUrls: ['https://norwichuni.ac.uk/international-students/fees-finance-scholarships/'],
      },
      {
        questionEn: 'When and how do MA students apply for the £2,500 Dubery & Brogden Scholarships?',
        answerEn:
          'Enrolled full-time or part-time MA Fine Art, MA Textile Design, and MA Fashion students receive an email invitation in October of their starting year to submit a statement of up to 400 words and three recent images of work, with presentation in November.',
        sourceUrls: ['https://norwichuni.ac.uk/courses/postgraduate/fees-and-funding/funding-your-studies/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'ielts'],
    relatedCollegeSlugs: ['norwich-university-of-the-arts', 'city-college-norwich'],
    relatedGuideSlugs: ['norwich-university-of-the-arts-admission-guide', 'city-college-norwich-admission-guide'],
    sources: [
      { label: 'Norwich University of the Arts — International Fees and Scholarships (2027–28)', url: 'https://norwichuni.ac.uk/international-students/fees-finance-scholarships/' },
      { label: 'Norwich University of the Arts — Postgraduate Scholarships, Discounts & Dubery & Brogden Awards', url: 'https://norwichuni.ac.uk/courses/postgraduate/fees-and-funding/funding-your-studies/' },
      { label: 'Norwich University of the Arts — Postgraduate Tuition Fees & Loans (2026/27)', url: 'https://norwichuni.ac.uk/courses/postgraduate/fees-and-funding/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Norwich University of the Arts scholarships 2027', 'Norwich Vice-Chancellor Scholarship', 'Dubery Brogden EAAF scholarship'],
  },

  // ── 2. Europe — University of Bologna ER.GO & Fee Exemptions ──────────────
  {
    slug: 'university-of-bologna-ergo-merit-and-fee-exemptions-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Bologna ER.GO Grants & Fee Exemptions Guide',
    descriptionEn:
      'Official 2026/27 guide to University of Bologna funding: €157.04 fixed-fee exemption at ISEE <= €27,000, ER.GO regional study grants, 2nd-cycle merit waivers, 150-hour grants, and non-OECD flat fees.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & region', value: 'University of Bologna (Alma Mater Studiorum) & ER.GO Emilia-Romagna, Bologna, Italy' },
      { label: 'Full variable-fee waiver', value: 'Pay only the €157.04 annual fixed instalment with family ISEE <= €27,000 (or <= €40,000 when becoming a parent), >= 66% civil disability / L. 104, or 1st-year 2nd-cycle Master’s merit' },
      { label: 'Partial & non-OECD reductions', value: 'Graduated reductions above €27,000 ISEE, 20% family-member reduction (< €60,000 ISEE), and reduced fixed flat fee for qualifying non-OECD / developing-country students' },
      { label: 'Grants & campus subsidies', value: 'ER.GO regional study grants & residences, “150-hour” paid campus collaboration grants, hardship grants (Sep call), international mobility grants & discounted canteens/transit' },
    ],
    sections: [
      {
        headingEn: '2026/27 ISEE fee-exemption brackets, Master’s merit waivers, and non-OECD flat fees',
        bodyEn:
          'At the **University of Bologna (UniBo)**, annual degree tuition in **2026/27** splits into a mandatory **€157.04 fixed instalment** plus a **variable tuition component** scaled to family economic status (**ISEE** for Italy-based households, or designated foreign income-and-asset documentation for overseas households). Students who do not submit economic documentation by published deadlines pay the full programme maximum, while qualifying applicants may file for economic exemptions even before completing final enrolment:\n\n- **Full variable-fee exemption (pay €157.04/year only):** Applies where family financial status is **<= €27,000** (or **<= €40,000** if becoming a parent during the academic year), for students holding a **>= 66% civil disability certificate or Law 104/92 certification**, first-year students admitted to a **Second-Cycle (two-year Master’s) degree with merit** (graduated on time with qualifying high marks), first-year **Collegio Superiore** students, and children of recipients of Law 118/1971 disability pensions or victims of duty/violence.\n- **Partial reductions & international flat fee:** Families with another member enrolled at UniBo and financial indicator below **€60,000** receive a **20% reduction**; citizens of designated developing or **non-EU, non-OECD countries** whose family income and assets sit solely outside Italy qualify for a **reduced fixed flat fee**.\n\nIf you qualify under multiple grounds, UniBo applies the single most advantageous exemption once submitted by the published call deadline.',
        sourceUrls: [
          'https://www.unibo.it/en/study/enrolment-fees-and-other-procedures/degree-programmes/tuition-fees-and-exemptions/fees-and-exemptions-amounts-deadlines',
          'https://www.unibo.it/en/study/study-grants-and-subsidies',
        ],
      },
      {
        headingEn: 'ER.GO regional study grants, 150-hour collaboration awards, and student subsidies',
        bodyEn:
          'Beyond tuition exemptions, Bologna degree students can combine regional right-to-study awards and campus subsidies administered across Emilia-Romagna:\n\n- **ER.GO Study Grants & Residences:** The Regional Authority for the Right to Higher Education (**ER.GO**) runs income- and merit-assessed study grants, regional residence halls, and rent-support calls across Bologna, Cesena, Forlì, Ravenna, and Rimini.\n- **“150-Hour” Collaboration Study Grants:** Paid part-time university service opportunities awarding a scholarship stipend while building campus work experience.\n- **Targeted institutional & protection calls:** UniBo publishes annual September calls for students facing documented personal, family, or economic hardship, international thesis/mobility grants, **Unibo for Refugees**, and **MUR–CRUI scholarships** for holders of international protection.\n- **Non-cash concessions:** Subsidised university canteens, reduced regional public-transport passes across the five campus cities, and complimentary software licences (including Microsoft 365, Matlab, Stata Se, Mathematica, and Prezi).\n\nThis guide is general educational information, not Italian tax, ISEE, or immigration advice — verify active 2026/27 ER.GO calls, foreign-document legalisation rules, and Italian student-visa funds directly on unibo.it and er-go.it.',
        sourceUrls: [
          'https://www.unibo.it/en/study/study-grants-and-subsidies',
          'https://www.unibo.it/en/study/enrolment-fees-and-other-procedures/degree-programmes/tuition-fees-and-exemptions/fees-and-exemptions-amounts-deadlines',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What ISEE financial threshold waives the entire variable tuition fee at the University of Bologna in 2026/27?',
        answerEn:
          'For 2026/27, students whose family financial indicator is €27,000 or lower (or €40,000 or lower if they become a parent during the academic year) are fully exempt from the variable tuition fee and pay only the €157.04 fixed instalment.',
        sourceUrls: ['https://www.unibo.it/en/study/enrolment-fees-and-other-procedures/degree-programmes/tuition-fees-and-exemptions/fees-and-exemptions-amounts-deadlines'],
      },
      {
        questionEn: 'Can non-EU international students without Italian income qualify for reduced tuition at UniBo?',
        answerEn:
          'Yes. Students with foreign income and assets submit specified foreign economic documentation for graduated reductions, and citizens of listed developing or non-EU/non-OECD countries with assets solely outside Italy can apply for UniBo’s reduced fixed flat fee.',
        sourceUrls: [
          'https://www.unibo.it/en/study/enrolment-fees-and-other-procedures/degree-programmes/tuition-fees-and-exemptions/fees-and-exemptions-amounts-deadlines',
          'https://www.unibo.it/en/study/study-grants-and-subsidies',
        ],
      },
    ],
    relatedExamSlugs: ['tolc', 'cent-s'],
    relatedCollegeSlugs: ['university-of-bologna', 'accademia-di-belle-arti-di-bologna'],
    relatedGuideSlugs: ['how-to-get-admission-in-university-of-bologna', 'accademia-di-belle-arti-di-bologna-admission-guide'],
    sources: [
      { label: 'University of Bologna — 2026/27 Fees and Exemptions: Amounts and Deadlines', url: 'https://www.unibo.it/en/study/enrolment-fees-and-other-procedures/degree-programmes/tuition-fees-and-exemptions/fees-and-exemptions-amounts-deadlines' },
      { label: 'University of Bologna — Study Grants, ER.GO, 150-Hour Grants & Subsidies', url: 'https://www.unibo.it/en/study/study-grants-and-subsidies' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['University of Bologna ERGO scholarship 2026 2027', 'UniBo ISEE 27000 fee exemption', 'University of Bologna 150 hour grant'],
  },

  // ── 3. Canada — McMaster University Entrance & In-Course Scholarships ─────
  {
    slug: 'mcmaster-university-entrance-and-in-course-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'McMaster University Entrance & In-Course Scholarships Guide',
    descriptionEn:
      'Official guide to McMaster University scholarships and bursaries in Hamilton, Ontario: automatic vs application entrance awards, in-course GPA rules (8.0 CGPA / 9.5 Fall-Winter), AwardSpring, and Jay Treaty tuition.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'McMaster University (Office of the Registrar), Hamilton, Ontario, Canada (domestic & international undergraduates)' },
      { label: 'Entrance awards', value: 'Merit-based monetary awards (most automatic; some via application on AwardSpring), credited to Mosaic Student Center after the penalty-free add/drop deadline' },
      { label: 'In-course GPA minimums', value: 'Application awards: 8.0 CGPA or 9.5 Fall-Winter Average on >= 18 graded units; automatic awards: 8.0 CGPA or 9.5 Fall-Winter Average on >= 24 graded units' },
      { label: 'Additional support lines', value: 'Need-based bursaries (via OSAP or direct application), Travel & Exchange Awards, Community Contribution Awards (max 3/year), and Jay Treaty Indigenous fee adjustment' },
    ],
    sections: [
      {
        headingEn: 'Automatic vs application entrance scholarships and in-course GPA thresholds',
        bodyEn:
          '**McMaster University** administers non-repayable undergraduate scholarships and need-based bursaries through its Office of the Registrar for **both domestic and international students across all Faculties** (graduate awards are handled separately through the School of Graduate Studies):\n\n- **Entrance Scholarships:** Awarded to incoming undergraduates on academic merit (and, for selected awards, leadership or community involvement). Most entrance awards are assessed automatically, while application-based awards are submitted through **AwardSpring**. Awarded funds credit to the student’s **Mosaic Student Center** account after the penalty-free course add/drop deadline — dropping or withdrawing from courses can affect entrance-award retention.\n- **In-Course Awards (equal domestic & international access):** Open to full-time and part-time non-graduating undergraduates. McMaster enforces strict GPA thresholds: awards requiring an application demand a **minimum 8.0 Cumulative GPA** or **9.5 Fall-Winter Average** across at least **18 graded units**, whereas automatic (no-application) in-course awards require a **minimum 8.0 CGPA** or **9.5 Fall-Winter Average** across at least **24 graded units**.\n- **Community Contribution & Travel/Exchange Awards:** Second-year and upper-year domestic and international students can submit up to **three Community Contribution Award applications per year** (transcript recognition) and apply for **Travel Awards** (research, internship, language study) or **Exchange Awards** (formal McMaster Exchange Program only) ahead of summer or Fall/Winter travel.',
        sourceUrls: [
          'https://registrar.mcmaster.ca/financial-support/scholarships-and-bursaries/',
          'https://registrar.mcmaster.ca/course-cancellation-schedule/',
        ],
      },
      {
        headingEn: 'Need-based bursaries, course-load billing rules, and Jay Treaty tuition adjustment',
        bodyEn:
          'McMaster separates merit awards from need-based **Bursaries**, which evaluate financial need primarily through **OSAP** data (though students not receiving OSAP may still apply for eligible bursaries). Undergraduates should also account for McMaster’s unit-based billing rules: a standard full-time course load is **30 units per academic year** (15 units per Fall/Winter term), enrolling in **18 units or more** assesses mandatory McMaster Students Union (MSU) supplementary fees (only health/dental insurance — opt-out **1–30 September** — and Hamilton Bike Share can be opted out), and tuition bills post in the **first week of August**.\n\nUnder the **Jay Treaty Fee Adjustment for Indigenous Students**, McMaster extends domestic Ontario tuition rates to verified First Nations, Métis, Inuit, American Indian/Native American, Alaska Native, and Native Hawaiian students whose ancestral homelands lie in the United States or another Canadian province (submitted via the Indigenous Student Financial Aid Intake Form and Mosaic Service Request; enquiries: **indigfas@mcmaster.ca**). This guide is general educational information, not OSAP, financial, or Canadian immigration advice — always confirm active AwardSpring deadlines and fee schedules on registrar.mcmaster.ca.',
        sourceUrls: [
          'https://registrar.mcmaster.ca/financial-support/scholarships-and-bursaries/',
          'https://registrar.mcmaster.ca/fees/undergraduate/',
          'https://registrar.mcmaster.ca/fees/graduate/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international undergraduates apply for McMaster’s in-course scholarships?',
        answerEn:
          'Yes. McMaster’s Registrar explicitly states that international students can apply for the same in-course awards, Community Contribution Awards, and Travel/Exchange Awards as domestic undergraduates, subject to the 8.0 CGPA / 9.5 Fall-Winter Average and 18- or 24-graded-unit thresholds.',
        sourceUrls: ['https://registrar.mcmaster.ca/financial-support/scholarships-and-bursaries/'],
      },
      {
        questionEn: 'When are McMaster entrance scholarships credited to a student’s account?',
        answerEn:
          'McMaster credits entrance scholarship values to the student’s Mosaic Student Center account after the deadline to add and/or drop classes without penalty; dropping or withdrawing courses can impact entrance-award eligibility.',
        sourceUrls: [
          'https://registrar.mcmaster.ca/financial-support/scholarships-and-bursaries/',
          'https://registrar.mcmaster.ca/course-cancellation-schedule/',
        ],
      },
    ],
    relatedExamSlugs: ['ossd', 'ielts'],
    relatedCollegeSlugs: ['mcmaster-university', 'trios-college-hamilton'],
    relatedGuideSlugs: ['mcmaster-university-admission-guide', 'trios-college-hamilton-admission-guide'],
    sources: [
      { label: 'McMaster University — Scholarships and Bursaries (Entrance, In-Course GPA & Travel Awards)', url: 'https://registrar.mcmaster.ca/financial-support/scholarships-and-bursaries/' },
      { label: 'McMaster University — Undergraduate Fees & Jay Treaty Fee Adjustment', url: 'https://registrar.mcmaster.ca/fees/undergraduate/' },
      { label: 'McMaster University — Graduate Fees & Jay Treaty Indigenous Documentation', url: 'https://registrar.mcmaster.ca/fees/graduate/' },
      { label: 'McMaster University — Dropping, Withdrawing & Award Impact Rules', url: 'https://registrar.mcmaster.ca/course-cancellation-schedule/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['McMaster University scholarships AwardSpring', 'McMaster in-course GPA 8.0 9.5 awards', 'McMaster Jay Treaty Indigenous tuition'],
  },

  // ── 4. USA — UT San Antonio Distinguished Presidential & Bold Promise ─────
  {
    slug: 'ut-san-antonio-distinguished-presidential-scholarship-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'UT San Antonio Distinguished Presidential Scholarship Guide',
    descriptionEn:
      'Official guide to UT San Antonio’s Distinguished Presidential Scholarship (up to $24,000 over 4 years + non-resident tuition waiver at >= $1,000/yr, 15 Jan deadline) and Bold Promise for Texas freshmen.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & cutoff', value: 'The University of Texas at San Antonio (academic colleges) — Fall freshmen must be admitted by 15 January for automatic merit consideration' },
      { label: 'DPS merit award tiers', value: '$6,000/yr (Top 5% + 1270 SAT / 27 ACT) down to $500/yr (Top 25% + 1150 SAT / 24 ACT) — up to $24,000 across 8 consecutive semesters' },
      { label: 'Non-resident tuition waiver', value: 'Non-resident and international freshmen awarded >= $1,000/year DPS receive a waiver for non-resident tuition while eligibility is maintained' },
      { label: 'Renewal & Bold Promise', value: 'DPS renewal: >= 12 credits/sem, 30 UTSA credits/year & 2.5 UTSA GPA; Bold Promise covers 100% tuition & mandatory fees for qualifying Texas freshmen (<= $100,000 family income)' },
    ],
    sections: [
      {
        headingEn: 'Distinguished Presidential Scholarship tiers, 15 January deadline, and non-resident waiver',
        bodyEn:
          '**The University of Texas at San Antonio (UT San Antonio)** automatically evaluates qualified Fall incoming freshmen admitted by **15 January** to its academic colleges for the competitive **Distinguished Presidential Scholarship (DPS)**, worth up to **$24,000 across eight consecutive Fall/Spring semesters** while funding lasts (test-optional freshmen admitted by 15 January undergo scholarship-committee review; fully online students and UT-Austin CAP participants are ineligible):\n\n- **Top 5%+ class rank AND >= 1270 SAT (27 ACT):** **$6,000/year** (split evenly Fall/Spring).\n- **Top 10% AND >= 1270 SAT (27 ACT):** **$5,000/year**.\n- **Top 15% AND >= 1190 SAT (24 ACT):** **$4,500/year**.\n- **Top 20% AND >= 1170 SAT (24 ACT):** **$2,500/year**.\n- **Top 25% AND >= 1150 SAT (24 ACT):** **$500/year**.\n\nCritically for out-of-state and overseas candidates, UT San Antonio states that **non-resident and international freshmen awarded at least $1,000.00/year** under DPS receive a **non-resident tuition waiver** for as long as scholarship eligibility is maintained. To keep DPS, recipients must enrol in at least **12 UT San Antonio credit hours each Fall and Spring semester** (15/semester recommended), complete **30 qualifying UT San Antonio credit hours per academic year** (excluding repeated or graduate courses), maintain a **2.5 UT San Antonio GPA**, and stay continuously enrolled.',
        sourceUrls: [
          'https://onestop.utsa.edu/scholarships/distinguished-scholarships/distinguished-presidential-scholarship/',
          'https://onestop.utsa.edu/scholarships/',
        ],
      },
      {
        headingEn: 'UT San Antonio Bold Promise for Texas residents and Scholarship Hub general filing',
        bodyEn:
          'Alongside merit-based DPS, **UT San Antonio Bold Promise** automatically covers **100% of tuition and mandatory fees** (via combined federal, state, and institutional gift aid such as Pell Grant, TEXAS Grant, scholarships, and exemptions — excluding housing, meals, books, and parking) for up to **four academic years (8 semesters)** for incoming Texas freshmen (and up to **two years / 4 semesters** for qualifying transfers). Incoming first-time Texas freshmen qualify automatically without a separate form if they:\n\n- Establish **Texas residency** with **family income up to $100,000** and documented financial need via **FAFSA** submitted by **15 January**;\n- Gain admission to UT San Antonio by **15 January** within **16 months of high school graduation**, ranking in the **top 25% of their high school class** at admission; and\n- Enrol full-time (**12+ credit hours/semester**) in an on-campus academic college (fully online programmes and CAP students are excluded).\n\nFreshmen, transfers, and continuing students can also submit the single **UT San Antonio Scholarship Hub General Application** for additional institutional awards (Health Science Center schools administer separate scholarships). This guide is general educational information, not U.S. tax, FAFSA, or F-1 visa advice — verify active 2027–28 priority deadlines and Cost of Attendance tables on onestop.utsa.edu.',
        sourceUrls: [
          'https://onestop.utsa.edu/financialaid/types/bold-promise/',
          'https://onestop.utsa.edu/scholarships/',
          'https://onestop.utsa.edu/financialaid/cost-of-attendance/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do international freshmen qualify for the UT San Antonio non-resident tuition waiver through DPS?',
        answerEn:
          'Yes. UT San Antonio’s One Stop page explicitly states that non-resident and international freshmen awarded the Distinguished Presidential Scholarship for at least $1,000.00 per academic year receive a non-resident tuition waiver while maintaining renewal eligibility.',
        sourceUrls: ['https://onestop.utsa.edu/scholarships/distinguished-scholarships/distinguished-presidential-scholarship/'],
      },
      {
        questionEn: 'What credit hours and GPA are required to renew the UT San Antonio Distinguished Presidential Scholarship?',
        answerEn:
          'Recipients must enrol in at least 12 UT San Antonio credit hours each Fall and Spring semester, successfully complete at least 30 qualifying UT San Antonio credit hours by the end of each academic year, maintain a minimum 2.5 UT San Antonio GPA, and remain continuously enrolled.',
        sourceUrls: ['https://onestop.utsa.edu/scholarships/distinguished-scholarships/distinguished-presidential-scholarship/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['university-of-texas-at-san-antonio', 'texas-a-and-m-university-san-antonio'],
    relatedGuideSlugs: ['university-of-texas-at-san-antonio-utsa-admission-guide', 'texas-am-university-san-antonio-admission-guide'],
    sources: [
      { label: 'UT San Antonio One Stop — Distinguished Presidential Scholarship (Tiers, Waiver & Renewal)', url: 'https://onestop.utsa.edu/scholarships/distinguished-scholarships/distinguished-presidential-scholarship/' },
      { label: 'UT San Antonio One Stop — UT San Antonio Bold Promise (Texas Tuition Coverage)', url: 'https://onestop.utsa.edu/financialaid/types/bold-promise/' },
      { label: 'UT San Antonio One Stop — Scholarships Hub & Fall 2027 Priority Deadlines', url: 'https://onestop.utsa.edu/scholarships/' },
      { label: 'UT San Antonio One Stop — Cost of Attendance Overview', url: 'https://onestop.utsa.edu/financialaid/cost-of-attendance/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['UT San Antonio Distinguished Presidential Scholarship', 'UTSA non-resident tuition waiver 1000', 'UT San Antonio Bold Promise 100000 income'],
  },

  // ── 5. Australia & NZ — ANU Vice-Chancellor's International Achievement ───
  {
    slug: 'anu-vice-chancellors-international-achievement-award-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'ANU Vice-Chancellor’s International Achievement Award Guide',
    descriptionEn:
      'Official guide to the ANU Vice-Chancellor’s International Achievement Award in Canberra: automatic 20% Year-1 tuition reduction, eligible East Asian regions, 85 Selection Rank / 5.5 GPA bars, and excluded degrees.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & status', value: 'The Australian National University (ANU), Canberra, Australia — open for applications; automatic assessment with admission' },
      { label: 'Benefit & duration', value: '20% reduction on first-year tuition fees (applied toward tuition at the start of each semester for 1 year; excludes books, living & accommodation)' },
      { label: 'Regional residential scope', value: 'International students holding residential status in China (incl. Taiwan, Hong Kong SAR, Macau SAR), Japan, Mongolia, Republic of Korea, or DPRK' },
      { label: 'Academic bars & exclusions', value: 'UG: ANU Selection Rank >= 85 (or equivalent); PG: GPA >= 5.5 (or equivalent); excludes Doctor of Medicine and Surgery (MChD) & Master of Digital Transformation and Entrepreneurship (MDTE)' },
    ],
    sections: [
      {
        headingEn: '20% Year-1 tuition discount, eligible regions, and automatic admission assessment',
        bodyEn:
          '**The Australian National University (ANU)** offers the **ANU Vice-Chancellor’s International Achievement Award** (Conditions of Award 63/2026) as an automatic, merit-based **20% first-year tuition-fee reduction** for international undergraduate, Honours, postgraduate coursework, and Graduate Certificate entrants. **No separate scholarship application is required** — all eligible overseas applicants who submit an ANU admission application (AUD 150 application fee for up to three ranked preferences) are automatically evaluated:\n\n- **Regional residential eligibility:** Open to commencing international students (or continuing ANU students entering a higher AQF level) holding residential status in **China (including Taiwan, Hong Kong SAR, and Macau SAR)**, **Japan**, **Mongolia**, **Republic of Korea**, or **The Democratic People’s Republic of Korea**.\n- **Minimum academic bars:** Undergraduate applicants must meet an **ANU Selection Rank of 85 (or university-determined equivalent)** or above; postgraduate applicants must achieve a **minimum GPA of 5.5 (or equivalent)** on ANU’s common conversion scale.\n- **Excluded degrees & sponsorship rule:** Unavailable for the **Doctor of Medicine and Surgery (MChD)** and the **Master of Digital Transformation and Entrepreneurship (MDTE)**, and unavailable to recipients of any external sponsorship covering part or all of ANU tuition fees.',
        sourceUrls: [
          'https://study.anu.edu.au/scholarships/find-scholarship/anu-vice-chancellors-international-achievement-award',
          'https://study.anu.edu.au/apply/international-applications',
        ],
      },
      {
        headingEn: 'Acceptance rules, one-per-level cap, and comparing other ANU scholarship routes',
        bodyEn:
          'Successful recipients receive the exact award value in their ANU letter of offer and must **accept both their academic offer and their scholarship offer separately**. The 20% fee credit applies at the start of each semester across **one academic year only**, leaving students responsible for paying remaining tuition instalments by prescribed session due dates alongside all books, Overseas Student Health Cover (OSHC), and Canberra accommodation expenses (enquiries: **coursework.scholarships@anu.edu.au**).\n\nThe award may be held **only once per AQF study level**, with two published exceptions: progressing from a Bachelor’s degree (**AQF Level 7**) into a one-year **Honours** degree (**AQF Level 8**), or accepting a **packaged offer** (for example, a Graduate Certificate leading into a Master’s degree). International applicants outside the East Asian residential list should check ANU’s broader scholarship directory directly, while domestic Australian school-leavers have dedicated routes such as the **Tuckwell Scholarship** worth **AUD 29,100/year** for 25 scholars annually. This guide is general educational information, not financial or Australian Subclass 500 visa advice — verify active Conditions of Award directly on study.anu.edu.au.',
        sourceUrls: [
          'https://study.anu.edu.au/scholarships/find-scholarship/anu-vice-chancellors-international-achievement-award',
          'https://study.anu.edu.au/scholarships/find-scholarship/tuckwell-scholarship',
          'https://www.anu.edu.au/students/program-administration/fees-payments',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do applicants need to file a separate form for the ANU Vice-Chancellor’s International Achievement Award?',
        answerEn:
          'No. ANU automatically assesses all eligible international applicants who apply for admission to an eligible undergraduate, Honours, postgraduate coursework, or Graduate Certificate program, though recipients must formally accept both their academic offer and scholarship offer separately.',
        sourceUrls: ['https://study.anu.edu.au/scholarships/find-scholarship/anu-vice-chancellors-international-achievement-award'],
      },
      {
        questionEn: 'Which ANU degrees are excluded from the Vice-Chancellor’s International Achievement Award?',
        answerEn:
          'ANU explicitly excludes the Doctor of Medicine and Surgery (MChD) and the Master of Digital Transformation and Entrepreneurship (MDTE), as well as any student receiving external sponsorship covering part or all of ANU tuition fees.',
        sourceUrls: ['https://study.anu.edu.au/scholarships/find-scholarship/anu-vice-chancellors-international-achievement-award'],
      },
    ],
    relatedExamSlugs: ['ielts', 'atar'],
    relatedCollegeSlugs: ['australian-national-university'],
    relatedGuideSlugs: ['australian-national-university-anu-admission-guide'],
    sources: [
      { label: 'ANU — Vice-Chancellor’s International Achievement Award (Conditions of Award 63/2026)', url: 'https://study.anu.edu.au/scholarships/find-scholarship/anu-vice-chancellors-international-achievement-award' },
      { label: 'ANU — International Undergraduate & Postgraduate Applications (AUD 150 Fee)', url: 'https://study.anu.edu.au/apply/international-applications' },
      { label: 'ANU — Tuckwell Scholarship Overview (Domestic School-Leavers)', url: 'https://study.anu.edu.au/scholarships/find-scholarship/tuckwell-scholarship' },
      { label: 'ANU — Fees and Payments Summary', url: 'https://www.anu.edu.au/students/program-administration/fees-payments' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['ANU Vice-Chancellor International Achievement Award', 'ANU 20 percent tuition scholarship', 'ANU international coursework scholarship 2027'],
  },

  // ── 6. Middle East — Qatar University Excellence & International Awards ───
  {
    slug: 'qatar-university-excellence-and-international-scholarships-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Qatar University Excellence & International Scholarships Guide',
    descriptionEn:
      'Official guide to Qatar University competitive undergraduate scholarships in Doha: Student Recruitment & Excellence Scholarship (Qatar residents) and International Students Scholarship — benefits, 3.0 GPA & 12-credit continuity rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Qatar University (Admissions Department), Doha, Qatar — competitive undergraduate academic scholarships' },
      { label: 'Resident award benefits', value: 'Student Recruitment and Excellence Scholarship (Qatar residents): full tuition-fee exemption plus textbook-fee exemption across Recruitment and Excellence tracks' },
      { label: 'International applicant rules', value: 'International Students Scholarship: competitive undergraduate entry only (transfer, visiting, non-degree, and second-bachelor applicants are ineligible)' },
      { label: 'Continuity conditions', value: 'Pass first semester, maintain >= 3.0/4.0 cumulative GPA, pass >= 12 credit hours per semester, stay continuously registered (Fall & Spring), and graduate within study plan' },
    ],
    sections: [
      {
        headingEn: 'Qatar resident Recruitment/Excellence tracks and International Students Scholarship',
        bodyEn:
          '**Qatar University (QU)** administers competitive merit-based undergraduate scholarships directly inside its online admission portal during announced scholarship windows (no separate extra documents beyond admission materials are required for the resident scholarship, and applicants may not combine a QU scholarship with another external sponsorship simultaneously):\n\n- **Student Recruitment and Excellence Scholarship (Qatar residents):** Provides **full exemption from tuition fees and textbook fees** for newly admitted Bachelor’s students residing in Qatar who receive unconditional final admission. It operates across two tracks — a **Recruitment Track** targeting scientific majors in the College of Arts and Sciences, scientific/exact disciplines in the College of Education, and the College of Nursing, and an **Excellence Track** open across all Qatar University colleges subject to seat capacity.\n- **International Students Scholarship:** Competitively recruits high-achieving international high-school graduates entering QU undergraduate degrees. QU explicitly excludes **transfer students from other universities**, **visiting students**, **non-degree applicants**, and **second-bachelor’s applicants** from academic scholarships.\n\nSelection evaluates high-school records alongside standardised scores where applicable (such as **IELTS**, **TOEFL**, **SAT**, **ACT**, or **QU Math Placer**). Crucially, QU’s application instructions state that an international undergraduate file will not be reviewed unless attested transcripts and **either a student-visa application or a scholarship application** are filed before the deadline (alongside the non-refundable **QR 200** online application fee).',
        sourceUrls: [
          'https://www.qu.edu.qa/en-us/students/admission/scholarships',
          'https://www.qu.edu.qa/en-us/students/admission/apply',
        ],
      },
      {
        headingEn: 'Strict semester continuity rules (3.0 GPA, 12 credit hours, and major lock)',
        bodyEn:
          'Qatar University enforces strict **Conditions of Continuity** starting from the semester of award; violating any condition empowers the Scholarship Committee to terminate the benefit:\n\n- **First-semester hurdle:** Recipients who do not pass their first semester face immediate scholarship termination (notified via QU email).\n- **Cumulative GPA & credit load:** Recipients must maintain a **minimum cumulative GPA of 3.0 out of 4.0** and successfully complete **at least 12 credit hours every semester**.\n- **Continuous enrolment & study-plan cap:** Students must remain continuously registered in both **Fall and Spring** semesters until graduation and must not exceed the published duration of their academic study plan.\n- **Track-specific major rule:** Students awarded under the **Recruitment/Attraction Track** must remain enrolled in the specific college and major for which their scholarship was granted.\n\nThis guide is general educational information, not financial or Qatari immigration advice — always verify current academic-year scholarship timelines, textbook/housing inclusions for international cohorts, and Qatari student-visa requirements directly on qu.edu.qa.',
        sourceUrls: [
          'https://www.qu.edu.qa/en-us/students/admission/scholarships',
          'https://www.qu.edu.qa/en-us/students/admission/undergraduate',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are transfer students or second-bachelor’s applicants eligible for Qatar University academic scholarships?',
        answerEn:
          'No. Qatar University explicitly states that students transferring from other universities, visiting students, non-degree applicants, and applicants seeking a second bachelor’s degree are ineligible for QU academic scholarships.',
        sourceUrls: ['https://www.qu.edu.qa/en-us/students/admission/scholarships'],
      },
      {
        questionEn: 'What GPA and credit load must Qatar University scholarship holders maintain each semester?',
        answerEn:
          'Recipients must pass their first semester, maintain a minimum cumulative GPA of 3.0 out of 4.0, complete at least 12 credit hours per semester, stay continuously registered in Fall and Spring, and finish within their study-plan duration.',
        sourceUrls: ['https://www.qu.edu.qa/en-us/students/admission/scholarships'],
      },
    ],
    relatedExamSlugs: ['ielts', 'sat'],
    relatedCollegeSlugs: ['qatar-university'],
    relatedGuideSlugs: ['how-to-get-admission-in-qatar-university', 'how-to-apply-to-universities-in-qatar'],
    sources: [
      { label: 'Qatar University — Competitive Undergraduate Scholarships & Continuity Conditions', url: 'https://www.qu.edu.qa/en-us/students/admission/scholarships' },
      { label: 'Qatar University — Apply to QU (QR 200 Fee, Attested Transcripts & Visa/Scholarship Rule)', url: 'https://www.qu.edu.qa/en-us/students/admission/apply' },
      { label: 'Qatar University — Undergraduate Admissions & College Requirements', url: 'https://www.qu.edu.qa/en-us/students/admission/undergraduate' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Qatar University Excellence Scholarship', 'Qatar University International Students Scholarship', 'QU 3.0 GPA 12 credits scholarship continuity'],
  },

  // ── 7. East & SE Asia — Hokkaido University ISP, MJSP & MEXT Scholarships ─
  {
    slug: 'hokkaido-university-isp-mjsp-and-mext-scholarships-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'Hokkaido University ISP, MJSP & MEXT Scholarships Guide',
    descriptionEn:
      'Official Sapporo funding guide for Hokkaido University: ISP & MJSP full enrollment + tuition waivers, MEXT Embassy/University Recommendation stipends with winter cold-region allowance, and JSPS DC1/DC2 waivers.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Hokkaido University, Sapporo, Hokkaido, Japan (standard national tuition ¥535,800/yr + ¥282,000 entrance fee)' },
      { label: 'ISP Bachelor’s/Master’s waiver', value: 'Full ¥282,000 enrollment fee + 1st-semester tuition waived for Oct 2026 non-MEXT entrants; annual 100% or 50% renewal selection thereafter + ~4 MEXT Special Selection nominees (Oct 2027)' },
      { label: 'MJSP April 2028 waiver', value: 'Full ¥282,000 enrollment fee + entire 1st-year (¥535,800) tuition waived for April 2028 MJSP entrants; 100% or 50% merit waivers from Year 2' },
      { label: 'MEXT stipends (+ winter boost)', value: 'UG ¥117,000/mo (Nov–Mar ¥120,000), Research ¥143,000 (¥146,000), Master’s ¥144,000 (¥147,000), PhD ¥145,000 (¥148,000); 2.30/3.00 GPA bar for Univ. Rec.' },
    ],
    sections: [
      {
        headingEn: 'Integrated Science Program (ISP) and Modern Japanese Studies Program (MJSP) waivers',
        bodyEn:
          'Against **Hokkaido University’s** published national-university fee baseline (**¥282,000** one-time enrollment fee and **¥535,800/year** undergraduate/graduate tuition, paid in May and November), two flagship English-track undergraduate programmes in Sapporo publish dedicated institutional waiver packages:\n\n- **Integrated Science Program (ISP — Physics, Chemistry, Biology, Mathematics):** For October 2026 entrants (excluding MEXT scholars), Hokkaido University waives **100% of the ¥282,000 enrollment fee** and **100% of first-semester tuition (October 2026–March 2027)**. From Semester 2 onward (across the initial 3.5 Bachelor’s years and expected Master’s continuation), annual competitive selection awards **100% or 50% tuition waivers**. ISP is also a MEXT Priority Placement track, nominating **roughly four October 2027 entrants** for MEXT University Recommendation (Special Selection) during admission screening.\n- **Modern Japanese Studies Program (MJSP — April 2028 Bachelor’s intake):** Waives **100% of the ¥282,000 enrollment fee and 100% of first-year tuition (¥535,800)** for April 2028 entrants, followed by merit-based **100% or 50% tuition waivers** from Year 2 onward (separate from the optional one-semester Intensive Japanese Course at ¥181,200).\n\nAcross the university generally, Hokkaido University also grants **automatic 100% tuition waivers to JSPS Research Fellows (DC1/DC2)** and runs semi-annual financial-hardship fee-waiver windows posted in **February** (first semester) and **August** (second semester).',
        sourceUrls: [
          'https://www.oia.hokudai.ac.jp/isp/prospective-students/fees-scholarships-2/',
          'https://www.oia.hokudai.ac.jp/mjsp/application/fees-scholarships/',
          'https://www.global.hokudai.ac.jp/admissions/student-fees/',
        ],
      },
      {
        headingEn: 'MEXT Embassy vs University Recommendation pathways and Sapporo winter stipends',
        bodyEn:
          'Hokkaido University participates in **Japanese Government (MEXT) Scholarships** through **Embassy Recommendation** (apply through your home country’s Japanese Embassy/Consulate, then contact the relevant Hokkaido University graduate school international office after first screening for a Letter of Acceptance) and **University Recommendation** (General, SATREPS/e-ASIA, and Special Priority Placement programmes — note that MEXT Domestic Selection has had no recent recruitment). Because Sapporo lies in a northern snow region, Hokkaido University’s MEXT page publishes a **November–March winter cold-region supplement**:\n\n- **Undergraduate:** **¥117,000/month** (¥120,000/month November–March).\n- **Research Students:** **¥143,000/month** (¥146,000/month November–March).\n- **Master’s Students:** **¥144,000/month** (¥147,000/month November–March).\n- **Doctoral Students:** **¥145,000/month** (¥148,000/month November–March).\n\nUniversity Recommendation nominees must hold an academic record score of **2.30 out of 3.00 or higher** (and maintain that standard throughout the award) alongside programme language criteria, typically arriving in October across listed Special graduate tracks (including Engineering Green Transformation, One Health Doctoral, AgriScience Frontiers, Life Science IGP, and Data-Driven Science). This guide is general educational information, not Japanese visa or financial advice — verify active MEXT guidelines and waiver announcements directly on global.hokudai.ac.jp.',
        sourceUrls: [
          'https://www.global.hokudai.ac.jp/admissions/scholarships/',
          'https://www.global.hokudai.ac.jp/admissions/student-fees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why do Hokkaido University MEXT stipends increase between November and March?',
        answerEn:
          'Hokkaido University’s official scholarship schedule adds a ¥3,000/month winter cold-region allowance from November to March (raising monthly stipends to ¥120,000 UG, ¥146,000 Research, ¥147,000 Master’s, and ¥148,000 Doctoral).',
        sourceUrls: ['https://www.global.hokudai.ac.jp/admissions/scholarships/'],
      },
      {
        questionEn: 'What tuition waivers are included for incoming Hokkaido University ISP and MJSP students?',
        answerEn:
          'Non-MEXT ISP October 2026 entrants receive a full ¥282,000 enrollment-fee waiver plus first-semester tuition waiver (with annual 100% or 50% renewal selection thereafter), while MJSP April 2028 entrants receive full enrollment-fee and first-year tuition waivers.',
        sourceUrls: [
          'https://www.oia.hokudai.ac.jp/isp/prospective-students/fees-scholarships-2/',
          'https://www.oia.hokudai.ac.jp/mjsp/application/fees-scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['eju', 'jlpt'],
    relatedCollegeSlugs: ['hokkaido-university', 'sapporo-city-university'],
    relatedGuideSlugs: ['hokkaido-kyushu-and-tsukuba-admission-guide', 'sapporo-city-university-admission-guide'],
    sources: [
      { label: 'Hokkaido University — Scholarships for Prospective Students (MEXT Winter Stipends & 2.30 GPA Rule)', url: 'https://www.global.hokudai.ac.jp/admissions/scholarships/' },
      { label: 'Hokkaido University — Student Fees, JSPS DC1/DC2 & Hardship Fee Waivers', url: 'https://www.global.hokudai.ac.jp/admissions/student-fees/' },
      { label: 'Hokkaido University ISP — Fees, Full Enrollment Waiver & MEXT Special Selection', url: 'https://www.oia.hokudai.ac.jp/isp/prospective-students/fees-scholarships-2/' },
      { label: 'Hokkaido University MJSP — Fees & April 2028 First-Year Tuition Waiver', url: 'https://www.oia.hokudai.ac.jp/mjsp/application/fees-scholarships/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Hokkaido University MEXT scholarship Sapporo', 'Hokkaido University ISP tuition waiver', 'Hokkaido University MJSP scholarship 2028'],
  },

  // ── 8. Russia & CIS — SPbU State Academic, Social & Named Scholarships ────
  {
    slug: 'spbu-state-academic-social-and-named-scholarships-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'Saint Petersburg State University (SPbU) Scholarships Guide',
    descriptionEn:
      'Official statutory guide to Saint Petersburg State University (SPbU) scholarships, material support, faculty scholarship commissions, and 23 student dormitories (13,710 beds) under Order 8670/1 and Order 16378/1.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & statutory page', value: 'Saint Petersburg State University (SPbU), Saint Petersburg, Russia — published under mandatory sveden/grants disclosure' },
      { label: 'Federal & SPbU legal basis', value: 'Russian Ministry Order No. 1663 (27 Dec 2016), SPbU Scholarship Regulation Order No. 8670/1 (amended 3596/1), and Material Support Order No. 16378/1 (3 Dec 2024)' },
      { label: 'Award governance', value: 'Annual internal SPbU grant competitions, named/personal scholarships, youth prizes, external foundation grants, and 12 discipline-specific scholarship commissions' },
      { label: 'Student housing capacity', value: '23 student dormitories (13,710 places, including 27 accessible rooms) and 2 boarding facilities (338 places), governed by Aug 2025 & Feb 2026 fee orders' },
    ],
    sections: [
      {
        headingEn: 'Federal state stipends, SPbU Order 8670/1, and discipline scholarship commissions',
        bodyEn:
          '**Saint Petersburg State University (SPbU)** publishes its complete legal framework for student stipends and material assistance on its mandatory federal disclosure page (**spbu.ru/sveden/grants**). Under **Russian Ministry of Education and Science Order No. 1663 (27 December 2016)** and **SPbU Order No. 8670/1 (1 September 2017, as amended by Order No. 3596/1)**, eligible full-time state-funded (budget-seat) undergraduate, specialist, master’s, postgraduate (aspirantura), and residency learners qualify for:\n\n- **State Academic & Enhanced Academic Scholarships:** Awarded and reviewed through SPbU’s dedicated **discipline-specific scholarship commissions** covering Journalism/Communications, Physical Culture, Geography/Geology/Mathematics/Programming, Management, Oriental/African/Arts/Philology, International Relations/Political Science/Sociology/Economics, Physics/Chemistry/Mechanics, Biology, History, Psychology/Pedagogy, Medicine/Dentistry/Law, and Philosophy.\n- **State Social Scholarships & Material Support:** Regulated under **SPbU Order No. 16378/1 (3 December 2024)** providing targeted financial assistance to low-income and qualifying students.\n- **Named, Personal & External Competition Awards:** SPbU administers annual competitions for **SPbU internal grants**, **named and personal scholarships**, youth prizes, and guidance toward state and private external foundation stipends.',
        sourceUrls: ['https://spbu.ru/sveden/grants'],
      },
      {
        headingEn: 'Dormitory capacity (13,710 places), accessible rooms, and branch housing disclosures',
        bodyEn:
          'Alongside cash stipends, SPbU’s statutory grants disclosure reports student accommodation infrastructure across Saint Petersburg:\n\n- **Student dormitories:** **23 dormitories** supplying **13,710 residential places**, including **27 living units specifically adapted for students with disabilities and limited health capacities**.\n- **Boarding facilities (internats):** **2 facilities** providing **338 places**.\n- **Branch disclosure:** SPbU explicitly notes that dormitory accommodation is **not provided** at its Tashkent branch.\n- **Dormitory fee orders:** Residential tariffs follow published university orders differentiated by entry cohort (**Order No. 10468/1 of 22 August 2025** for entrants from 2024 onward; **Order No. 10063/1 of 8 August 2025** for 2023 and earlier entrants; plus **Order No. 1585/1 of 19 February 2026** setting accommodation rates for persons accompanying students with disabilities).\n\nInternational applicants seeking Russian Government quota seats (which carry state academic stipend eligibility) should confirm quota rules separately from fee-paying contract seats. This guide is general educational information, not financial or Russian immigration advice — always confirm current stipend amounts, commission dates, and housing applications on spbu.ru.',
        sourceUrls: ['https://spbu.ru/sveden/grants'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which university orders govern scholarships and material support at Saint Petersburg State University?',
        answerEn:
          'SPbU’s sveden/grants page cites Russian Ministry Order No. 1663 (27 December 2016), SPbU Scholarship Regulation Order No. 8670/1 (amended by Order No. 3596/1), and SPbU Material Support Regulation Order No. 16378/1 (3 December 2024).',
        sourceUrls: ['https://spbu.ru/sveden/grants'],
      },
      {
        questionEn: 'How many student dormitory places does SPbU report on its official grants disclosure?',
        answerEn:
          'SPbU reports 23 student dormitories with 13,710 places (including 27 rooms adapted for students with disabilities) and 2 boarding facilities with 338 places in Saint Petersburg, noting no dormitory capacity at its Tashkent branch.',
        sourceUrls: ['https://spbu.ru/sveden/grants'],
      },
    ],
    relatedExamSlugs: ['ege-russia', 'torfl'],
    relatedCollegeSlugs: ['saint-petersburg-state-university'],
    relatedGuideSlugs: ['how-to-get-admission-in-saint-petersburg-state-university', 'student-guide-to-living-in-saint-petersburg'],
    sources: [
      { label: 'Saint Petersburg State University — Scholarships, Material Support & Dormitories (sveden/grants)', url: 'https://spbu.ru/sveden/grants' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['SPbU scholarships Order 8670', 'Saint Petersburg State University sveden grants', 'SPbU dormitories 13710 places'],
  },

  // ── 9. India — BIT Sindri Alumni Association (BITSAA) Scholarships ────────
  {
    slug: 'bit-sindri-alumni-association-bitsaa-scholarships-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'BIT Sindri Alumni Association (BITSAA) Scholarships Guide',
    descriptionEn:
      'Official guide to BIT Sindri’s Alumni Association (BITSAA) merit and financial-need scholarships in Dhanbad, Jharkhand: 31 annual awards totalling INR 2,43,000 across all 10 B.Tech branches plus Prayas 75.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & campus', value: 'BIT Sindri Alumni Association (BITSAA) at BIT Sindri, Dhanbad, Jharkhand, India (plus Prayas 75 initiative)' },
      { label: 'Annual award pool', value: '31 published annual scholarships totalling INR 2,43,000 across semester branch toppers, female toppers, and financially needy students' },
      { label: 'All-10-branch Toppers Awards', value: 'INR 4,000 (1st topper) and INR 3,000 (2nd topper) across Semesters 2 & 3 combined (INR 70,000 total) and Semesters 4 & 5 combined (INR 70,000 total)' },
      { label: 'Need & branch-specific awards', value: 'BITSAA Bermo Chapter (2 × INR 10,000/yr for 1st-year economically weak students), INR 10,000/yr need/merit endowments, and INR 1,000/month (INR 12,000/yr) Electronics need award' },
    ],
    sections: [
      {
        headingEn: 'BITSAA All-10-Branch Toppers Awards and female-student merit slots',
        bodyEn:
          'At **BIT Sindri (Dhanbad)**, the **BIT Sindri Alumni Association (BITSAA)** funds **31 published annual scholarships totalling INR 2,43,000** alongside the alumni **Prayas 75** student-support initiative, recognising semester academic rankers across all ten undergraduate engineering branches (Mechanical, Production & Industrial, Electrical, Metallurgical, Chemical, Civil, Electronics & Communication, Mining, Computer Science & Engineering, and Information Technology):\n\n- **Semesters 2 & 3 Combined (All 10 Branches — INR 70,000 total):** **INR 4,000** for the 1st branch topper and **INR 3,000** for the 2nd branch topper in each of the 10 departments.\n- **Semesters 4 & 5 Combined (All 10 Branches — INR 70,000 total):** **INR 4,000** for the 1st branch topper and **INR 3,000** for the 2nd branch topper across all 10 branches.\n- **Semesters 6 & 7 Combined (Across Branches — INR 7,000 total):** One overall 1st topper (**INR 4,000**) and 2nd topper (**INR 3,000**) across branches.\n- **Female Student Topper Awards (Across Branches — INR 14,000 total):** Dedicated cross-branch 1st (**INR 4,000**) and 2nd (**INR 3,000**) topper slots for female students in **Semesters 2 & 3** combined (INR 7,000) and **Semesters 4 & 5** combined (INR 7,000).',
        sourceUrls: [
          'https://www.bitsindri.ac.in/scholarship/',
          'https://www.bitsindri.ac.in/admission-procedure/',
        ],
      },
      {
        headingEn: 'Bermo Chapter, economically weak first-year grants, and departmental need awards',
        bodyEn:
          'Beyond branch-rank prizes, BIT Sindri’s official scholarship schedule lists targeted annual awards supporting economically weak undergraduates and final-year academic leaders:\n\n- **BITSAA Bermo Chapter Scholarships (INR 20,000 total):** **Two awards of INR 10,000/year** for economically weak first-year B.Tech students.\n- **Dedicated INR 10,000/year endowment awards (five awards — INR 50,000 total):** Covering one overall Production Engineering batch topper, one final-year general topper, one economically weak first-year male student, one female student from any branch/year (preference to financial need), and one financially needy student from any branch/year.\n- **Electronics Branch Monthly Need Award (INR 12,000/year):** **INR 1,000 per month** awarded by the Electronics department to one financially needy undergraduate.\n\nProspective B.Tech entrants (admitted via JCECEB counselling) and M.Tech GATE stipend holders should verify active academic-year BITSAA disbursement notices and Prayas 75 updates directly on bitsindri.ac.in. This guide is general educational information, not financial advice — verify active scholarship circulars on bitsindri.ac.in.',
        sourceUrls: [
          'https://www.bitsindri.ac.in/scholarship/',
          'https://www.bitsindri.ac.in/admission-procedure/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many annual scholarships does the BIT Sindri Alumni Association publish on bitsindri.ac.in?',
        answerEn:
          'BIT Sindri’s official scholarship page lists 31 BITSAA awards totalling INR 2,43,000 per year, covering branch toppers across all 10 engineering branches, female cross-branch toppers, economically weak first-year grants, and departmental need awards.',
        sourceUrls: ['https://www.bitsindri.ac.in/scholarship/'],
      },
      {
        questionEn: 'Are first-year economically weak B.Tech students eligible for BITSAA scholarships at BIT Sindri?',
        answerEn:
          'Yes. The published schedule includes two BITSAA Bermo Chapter Scholarships of INR 10,000/year each for economically weak first-year students alongside additional INR 10,000/year need-based endowment awards open to first-year and upper-year students.',
        sourceUrls: ['https://www.bitsindri.ac.in/scholarship/'],
      },
    ],
    relatedExamSlugs: ['gate'],
    relatedCollegeSlugs: ['bit-sindri', 'binod-bihari-mahto-koyalanchal-university'],
    relatedGuideSlugs: ['bit-sindri-dhanbad-admission-guide', 'bbmku-dhanbad-admission-guide'],
    sources: [
      { label: 'BIT Sindri — Official Scholarships Schedule (BITSAA 31 Awards & Prayas 75)', url: 'https://www.bitsindri.ac.in/scholarship/' },
      { label: 'BIT Sindri — B.Tech, M.Tech & Ph.D. Admission Procedure (10 Engineering Branches)', url: 'https://www.bitsindri.ac.in/admission-procedure/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['BIT Sindri BITSAA scholarship', 'BIT Sindri toppers award Dhanbad', 'BIT Sindri Prayas 75 financial aid'],
  },
];

/**
 * Bidirectional reverse links from Wave 17A paired institution admission guides
 * to their new single-award scholarship guides. Preserves each guide's original
 * `lastVerified` and sets `contentUpdated: '2026-12-13'` only on earlier-verified records.
 */
const WAVE17A_REVERSE_SCHOLARSHIP_LINKS: Readonly<Record<string, string>> = {
  'norwich-university-of-the-arts-admission-guide': 'norwich-university-of-the-arts-international-scholarships-guide',
  'how-to-get-admission-in-university-of-bologna': 'university-of-bologna-ergo-merit-and-fee-exemptions-guide',
  'mcmaster-university-admission-guide': 'mcmaster-university-entrance-and-in-course-scholarships-guide',
  'university-of-texas-at-san-antonio-utsa-admission-guide': 'ut-san-antonio-distinguished-presidential-scholarship-guide',
  'australian-national-university-anu-admission-guide': 'anu-vice-chancellors-international-achievement-award-guide',
  'how-to-get-admission-in-qatar-university': 'qatar-university-excellence-and-international-scholarships-guide',
  'hokkaido-kyushu-and-tsukuba-admission-guide': 'hokkaido-university-isp-mjsp-and-mext-scholarships-guide',
  'how-to-get-admission-in-saint-petersburg-state-university': 'spbu-state-academic-social-and-named-scholarships-guide',
  'bit-sindri-dhanbad-admission-guide': 'bit-sindri-alumni-association-bitsaa-scholarships-guide',
};

export function applyWave17AReverseScholarshipLinks(guide: Guide): Guide {
  const scholarshipSlug = WAVE17A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
  if (!scholarshipSlug) return guide;
  if (guide.relatedGuideSlugs.includes(scholarshipSlug)) return guide;
  const relatedGuideSlugs = [...guide.relatedGuideSlugs, scholarshipSlug];
  if (guide.lastVerified && guide.lastVerified >= '2026-12-13') {
    return { ...guide, relatedGuideSlugs };
  }
  const contentUpdated =
    guide.contentUpdated && guide.contentUpdated > '2026-12-13'
      ? guide.contentUpdated
      : '2026-12-13';
  return { ...guide, relatedGuideSlugs, contentUpdated };
}
