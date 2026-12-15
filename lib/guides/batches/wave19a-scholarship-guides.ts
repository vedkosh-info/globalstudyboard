import type { Guide } from '@/lib/guides';

/**
 * Wave 19A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations):
 *   1. uk-ireland          — University of Bristol Think Big Scholarships (Bristol, England)
 *   2. europe              — University of Groningen Eric Bleumink Fellowship (Groningen, Netherlands)
 *   3. canada              — University of Guelph Entrance & International Scholarships (Guelph, Ontario)
 *   4. usa                 — UC Berkeley Regents’ & Chancellor’s Scholarship (Berkeley, California)
 *   5. australia-nz        — University of Sydney Vice-Chancellor’s International Scholarships Scheme (Sydney, Australia)
 *   6. middle-east         — Middlesex University Dubai Academic Excellence Scholarship & Study Grants (Dubai, UAE)
 *   7. east-southeast-asia — SUTD Undergraduate Scholarship (Singapore)
 *   8. russia              — Far Eastern Federal University (FEFU) Russian Government Quota Scholarship (Vladivostok, Russia)
 *   9. india               — IIT Kharagpur Merit-cum-Means (MCM) Scholarship (Kharagpur, India)
 *
 * Every award value, GPA/score bar, deadline, exclusion, and URL verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true) official Tier-1 pages on 2026-12-13.
 */
export const WAVE19A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — University of Bristol Think Big Scholarships ────────
  {
    slug: 'university-of-bristol-think-big-scholarships-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'University of Bristol Think Big Scholarships Guide (2027)',
    descriptionEn:
      'Official guide to University of Bristol Think Big Scholarships for September 2027 entry: £6,500–£26,000 fee discounts, 19 March 2027 deadline, and single-form application.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Bristol, Bristol, England, UK' },
      { label: '2027 scholarship pool & tiers', value: 'Up to £5 million total; UG £6,500 & £13,000 (up to 4 years); PG £3,000, £6,500, £13,000 & £26,000 (first year)' },
      { label: 'September 2027 timeline', value: 'Opens 27 October 2026 (10:00am UK); closes 19 March 2027 (1:00pm UK); outcomes early May 2027' },
      { label: 'Eligibility & exclusions', value: 'Overseas fee status; full-time in-person UG (<=4 years) or 1-year PGT/MRes; distance, online & part-time excluded' },
    ],
    sections: [
      {
        headingEn: '2027 Think Big award bands and eligible in-person programmes',
        bodyEn:
          '**Think Big** is the **University of Bristol’s** flagship international tuition-discount scheme, backed by up to **£5 million** for **September 2027** entry. Awards operate strictly as tuition fee discounts for applicants classed as **overseas students for fee purposes**.\n\n- **Undergraduate Think Big awards:** Valued at **£6,500** and **£13,000** for up to **four years** of eligible in-person undergraduate study, alongside faculty-specific **£6,500** Think Big undergraduate awards in **Biology**, **Chemistry**, **Economics** (discount not applied to a Study Abroad year), **Environmental Geoscience**, **Law**, and **Policy Studies**.\n- **Postgraduate Think Big awards:** Valued at **£3,000**, **£6,500**, **£13,000**, and **£26,000** for **one year** of any eligible full-time in-person master’s or MRes programme, plus subject-specific postgraduate awards across **Business**, **Economics**, **Education**, **Law and Justice** (applied to year one only of two-year MA Law), **Health and Life Sciences**, **Global Health Policy**, **International Relations**, and arts/humanities disciplines.\n- **Non-eligible modes:** **Distance learning, online, and part-time** courses and programmes are explicitly excluded from Think Big.',
        sourceUrls: [
          'https://www.bristol.ac.uk/international/fees-finance/scholarships/',
          'https://www.bristol.ac.uk/students/support/finances/scholarships/think-big-scholarships/',
        ],
      },
      {
        headingEn: 'Single application form, 19 March 2027 deadline, and decision schedule',
        bodyEn:
          'You **must first apply to study at the University of Bristol and receive an application ID**, although you **do not need to have received an offer** before submitting the scholarship form. Completing the single international scholarship form automatically considers you for eligible **Think Big Scholarships**, **GREAT Scholarships**, and partnered Bristol international awards.\n\n- **Published September 2027 milestones:** Applications open **27 October 2026 at 10:00am UK time** and close **Friday 19 March 2027 at 1:00pm UK time**.\n- **Outcome and acceptance dates:** Outcomes are communicated in **early May 2027** (and by the end of May 2027), successful offer holders must accept by the **end of May 2027**, and formal award letters issue in **July 2027** (enquiries: **international-scholarships@bristol.ac.uk**).\n\nThis guide provides general educational information, not financial or UK immigration advice — always confirm eligible courses, overseas tuition fee schedules, and UKVI Student visa financial requirements on bristol.ac.uk and gov.uk.',
        sourceUrls: [
          'https://www.bristol.ac.uk/students/support/finances/scholarships/think-big-scholarships/',
          'https://www.bristol.ac.uk/international/fees-finance/scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need a University of Bristol offer before applying for Think Big 2027?',
        answerEn:
          'No. You must have already submitted your course application and received a Bristol application ID, but Bristol explicitly states you do not need to have received an admission offer before submitting your international scholarship form by 19 March 2027 at 1:00pm UK time.',
        sourceUrls: [
          'https://www.bristol.ac.uk/students/support/finances/scholarships/think-big-scholarships/',
          'https://www.bristol.ac.uk/international/fees-finance/scholarships/',
        ],
      },
      {
        questionEn: 'Are part-time or online University of Bristol degrees eligible for Think Big?',
        answerEn:
          'No. Distance learning, online, and part-time courses and programmes are excluded; Think Big applies to eligible in-person undergraduate programmes (up to four years) and in-person one-year postgraduate taught or master’s by research programmes.',
        sourceUrls: ['https://www.bristol.ac.uk/students/support/finances/scholarships/think-big-scholarships/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'lnat'],
    relatedCollegeSlugs: ['university-of-bristol', 'university-of-bath'],
    relatedGuideSlugs: ['how-to-get-admission-in-university-of-bristol', 'how-uk-tuition-fees-and-funding-differ-by-nation'],
    sources: [
      { label: 'University of Bristol — Think Big Scholarships for International Students', url: 'https://www.bristol.ac.uk/students/support/finances/scholarships/think-big-scholarships/' },
      { label: 'University of Bristol — International Scholarships (2027 Tiers & Timeline)', url: 'https://www.bristol.ac.uk/international/fees-finance/scholarships/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['University of Bristol Think Big Scholarship', 'Bristol international scholarship 2027', 'Think Big deadline 19 March 2027'],
  },

  // ── 2. Europe — University of Groningen Eric Bleumink Fellowship ──────────
  {
    slug: 'university-of-groningen-eric-bleumink-fellowship-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'University of Groningen Eric Bleumink Fellowship Guide',
    descriptionEn:
      'Official guide to the University of Groningen Eric Bleumink Fellowship (EBF): full Master’s coverage (max 4/year), 1 December Studielink cutoff, and faculty nomination.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Groningen (RUG), Groningen, Netherlands' },
      { label: 'Coverage & duration', value: 'Tuition fee, international travel, subsistence, books & health insurance for 12–24 month Master’s (1 September start)' },
      { label: 'Annual capacity', value: 'Maximum 4 fellowships university-wide per year (max 2 nominees per faculty)' },
      { label: 'Nomination deadline', value: 'Apply in both Studielink & Progress Portal before 1 December; provisional/unconditional offer before 1 February' },
    ],
    sections: [
      {
        headingEn: 'What the Eric Bleumink Fellowship covers and who qualifies',
        bodyEn:
          'The **Eric Bleumink Fellowship (EBF)** is a highly selective full scholarship funded by the **University of Groningen** for **12- to 24-month Master’s programmes** (MSc, MA, or LL.M.) starting on **1 September**. A maximum of **four scholarships** are awarded each year across the entire university.\n\n- **Full grant package:** Covers the **tuition fee**, **international travel costs**, **subsistence**, **books**, and **health insurance** for the Master’s programme.\n- **Core eligibility conditions:** Candidates must hold citizenship of one of the **eligible Countries of Origin** listed on RUG’s EBF page (spanning countries across Africa, Asia, Latin America, Eastern Europe, and the Pacific, including India, Bangladesh, Nepal, Pakistan, Vietnam, Philippines, Ghana, Kenya, Nigeria, Ukraine, and Uzbekistan), demonstrate **excellent undergraduate academic performance** and required **English proficiency**, be available for the entire programme, and be in good health so Dutch health insurance can be arranged.\n- **Excluded late-selection programmes:** Candidates must receive **provisional or unconditional Master’s admission before 1 February**, so programmes whose selection finishes after 1 February are ineligible.',
        sourceUrls: [
          'https://www.rug.nl/education/scholarships/eric-bleumink-fellowship',
        ],
      },
      {
        headingEn: 'No direct EBF application: 1 December Studielink cutoff and faculty nomination',
        bodyEn:
          'Students **cannot apply directly** for the Eric Bleumink Fellowship. Instead, **each faculty’s Admissions Office nominates up to two eligible candidates** based on academic excellence from the regular Master’s applicant pool.\n\n- **Before 1 December:** You must complete your regular Master’s application in **both Studielink and the Progress Portal** before **1 December**, including paying the regular application fee (**no application fee waiver** is available for EBF candidates).\n- **January–March selection calendar:** Around the **first week of January**, Admissions Offices select up to two nominees per faculty and give selected nominees **one week** to submit an **EBF motivation letter**. Nomination files reach the EBF selection committee **before 1 February**, and the committee notifies all nominees of final outcomes **before 1 March**. If you have not been contacted by **1 February**, you were not nominated.\n\nThis guide is general educational information, not Dutch immigration or legal advice — confirm the active eligible-country table, EBF Rules and Regulations, and Dutch residence-permit requirements on rug.nl and ind.nl.',
        sourceUrls: [
          'https://www.rug.nl/education/scholarships/eric-bleumink-fellowship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I submit a separate application form for the Eric Bleumink Fellowship?',
        answerEn:
          'No. The University of Groningen states that direct applications are not possible; you must submit a complete Master’s application (with the standard application fee) in both Studielink and the Progress Portal before 1 December to be considered for nomination by your faculty Admissions Office.',
        sourceUrls: ['https://www.rug.nl/education/scholarships/eric-bleumink-fellowship'],
      },
      {
        questionEn: 'Does the University of Groningen waive the Master’s application fee for EBF candidates?',
        answerEn:
          'No. RUG explicitly notes that no application fee waiver is available for Eric Bleumink Fellowship candidates and that paying the regular application fee is required to complete consideration.',
        sourceUrls: ['https://www.rug.nl/education/scholarships/eric-bleumink-fellowship'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-groningen', 'hanze-university-of-applied-sciences'],
    relatedGuideSlugs: ['how-to-get-admission-in-university-of-groningen', 'studielink-application-process-netherlands-explained'],
    sources: [
      { label: 'University of Groningen — Eric Bleumink Fellowship (Eligibility, Coverage & Nomination Timeline)', url: 'https://www.rug.nl/education/scholarships/eric-bleumink-fellowship' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Eric Bleumink Fellowship', 'University of Groningen full scholarship', 'Netherlands Master scholarship 1 December'],
  },

  // ── 3. Canada — University of Guelph Entrance & International Scholarships ─
  {
    slug: 'university-of-guelph-entrance-and-international-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'University of Guelph Entrance & International Scholarships Guide',
    descriptionEn:
      'Official guide to University of Guelph scholarships: CAD 32,000–37,500 renewable 4-year international entrance awards, automatic assessment, and upper-year/graduate pools.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Guelph — Student Financial Services, Guelph, Ontario, Canada' },
      { label: 'Annual institutional scale', value: 'CAD 28.1 million awarded across U of G in 2024–25 (incl. CAD 5M upper-year UG & CAD 7.6M graduate)' },
      { label: 'International UG entrance awards', value: 'CAD 32,000 to CAD 37,500 total over 4 years (renewable) for direct-from-high-school September entrants' },
      { label: 'Application rule', value: 'Automatic file assessment for international UG entrance & many admission-average awards; early calendar deadlines for competitive forms' },
    ],
    sections: [
      {
        headingEn: 'Automatic international entrance awards (CAD 32,000–37,500) and domestic entrance paths',
        bodyEn:
          'The **University of Guelph** administers a large merit-based scholarship portfolio through **Student Financial Services**, awarding **$28.1 million** in scholarships in **2024–25**. Recipients must register at the university to receive their funds, and U of G notes that merit award winners’ names are released to donors and may be published as a condition of the award.\n\n- **International undergraduate entrance scholarships:** Students paying international tuition who have **not attended post-secondary studies** and enter U of G in **September** are automatically evaluated from their admission file for **renewable four-year scholarships totalling $32,000 to $37,500 CAD** — no separate scholarship application is required.\n- **Canadian / Permanent Resident undergraduate entrance awards:** Many entrance scholarships are granted automatically from the admission average, while leadership, extracurricular, and competitive awards require separate applications with **early calendar-year deadlines** (U of G advises domestic applicants **not to wait for an offer of admission** before applying).',
        sourceUrls: [
          'https://www.uoguelph.ca/registrar/finances-fees/scholarships-bursaries',
        ],
      },
      {
        headingEn: 'In-course undergraduate, graduate, and Award Search Tools',
        bodyEn:
          'Beyond first-year entry, the University of Guelph maintains substantial continuing-student pools that are broadly accessible across citizenship categories unless an individual award description specifies citizenship restrictions.\n\n- **In-course undergraduate scholarships:** U of G awarded **$5 million** in upper-year scholarships in **2024–25**; students must complete **at least one semester** at U of G to qualify, and **most upper-year awards are open to international undergraduates**.\n- **Graduate scholarships:** In **2024–25**, U of G distributed **$7.6 million** in graduate scholarships to registered students. Graduate entrance awards are generally assessed upon admission from the graduate application file, with departmental queries and the Graduate Award Search tool covering additional awards.\n- **Award Search Tools:** Prospective and enrolled students filter specific criteria through U of G’s **Undergraduate**, **Graduate**, and **Associate Diploma** Award Search tools.\n\nThis guide is general educational information, not financial or Canadian immigration advice — confirm current CAD tuition rates, specific award deadlines, and IRCC study-permit financial-proof requirements on uoguelph.ca and canada.ca.',
        sourceUrls: [
          'https://www.uoguelph.ca/registrar/finances-fees/scholarships-bursaries',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do international undergraduate applicants need a separate form for University of Guelph entrance scholarships?',
        answerEn:
          'No. International applicants entering U of G in September directly from secondary school (with no prior post-secondary attendance) are automatically considered from their admission file for renewable four-year scholarships ranging from CAD 32,000 to CAD 37,500.',
        sourceUrls: ['https://www.uoguelph.ca/registrar/finances-fees/scholarships-bursaries'],
      },
      {
        questionEn: 'Are international students eligible for University of Guelph upper-year and graduate scholarships?',
        answerEn:
          'Yes. Student Financial Services states that most upper-year undergraduate scholarships and graduate awards are open to international students after completing at least one semester (for in-course awards), excluding only awards whose individual descriptions specify citizenship criteria.',
        sourceUrls: ['https://www.uoguelph.ca/registrar/finances-fees/scholarships-bursaries'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-guelph', 'wilfrid-laurier-university'],
    relatedGuideSlugs: ['university-of-guelph-admission-guide', 'automatic-entrance-scholarships-canadian-universities'],
    sources: [
      { label: 'University of Guelph — Student Financial Services: Scholarships & Bursaries', url: 'https://www.uoguelph.ca/registrar/finances-fees/scholarships-bursaries' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['University of Guelph international entrance scholarship', 'Guelph CAD 37500 scholarship', 'U of G scholarships bursaries'],
  },

  // ── 4. USA — UC Berkeley Regents’ & Chancellor’s Scholarship ──────────────
  {
    slug: 'uc-berkeley-regents-and-chancellors-scholarship-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'UC Berkeley Regents’ & Chancellor’s Scholarship Guide',
    descriptionEn:
      'Official guide to UC Berkeley’s Regents’ & Chancellor’s Scholarship: automatic consideration for domestic & international applicants, USD 2,500+ award, priority enrollment & housing.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Provider & location', value: 'University of California, Berkeley — Financial Aid & Scholarships Office, Berkeley, California, USA' },
      { label: 'Monetary award & tenure', value: 'Minimum USD 2,500/year (or up to full assessed financial need); renewable up to 8 semesters (first-year) or 4 semesters (transfer)' },
      { label: 'Non-monetary benefits', value: 'Guaranteed on-campus housing (by deadline), priority class enrollment (from 2nd semester), faculty mentorship & up to USD 1,000 fellowship' },
      { label: 'Selection & notification', value: 'Automatic via UC application (CA, out-of-state & international); faculty interviews early March; decisions end of March (transfers mid-May)' },
    ],
    sections: [
      {
        headingEn: 'Automatic consideration for domestic and international Berkeley applicants',
        bodyEn:
          'The **Regents’ & Chancellor’s Scholarship** is **UC Berkeley’s** most prestigious undergraduate scholarship and the largest such programme in the University of California system, with **more than 600 enrolled scholars** and **over 200 participating faculty**.\n\n- **No separate application:** **All students who apply to UC Berkeley are automatically considered** — including **California residents, out-of-state US students, and international students**, across both **first-year** and **transfer** cohorts.\n- **Selection timeline:** The Academic Senate Committee on Undergraduate Scholarships, Honors, and Financial Aid conducts holistic review of top applicants. **First-year candidates** complete **faculty interviews in early March** and receive decisions at the **end of March** (alongside admissions decisions, visible in **MAP@Berkeley** and **CalCentral**). **Transfer candidates** are reviewed from their admissions files in **early May** and notified in **mid-May**.\n- **Note on international financial aid:** While federal and state US aid is generally unavailable to international students, UC Berkeley notes that international first-year and transfer students are automatically considered for the Regents’ & Chancellor’s Scholarship (and eligible refugees/stateless international students are also automatically considered for the need-based **Robinson International Scholars Program**).',
        sourceUrls: [
          'https://financialaid.berkeley.edu/types-of-aid-at-berkeley/scholarships/regents-and-chancellors-scholarship/',
          'https://financialaid.berkeley.edu/types-of-aid-at-berkeley/scholarships/regents-and-chancellors-scholarship/international-student-scholarships/',
        ],
      },
      {
        headingEn: 'Monetary value, guaranteed housing, priority enrollment, and outside-award rules',
        bodyEn:
          'Recipients receive both direct financial support and multi-year campus privileges designed to strengthen undergraduate research and academic progression:\n\n- **Monetary value & duration:** The **minimum award is USD 2,500 per year**, while scholars with assessed financial need (filed via **FAFSA** or **CADAA** for eligible students) receive grant and scholarship funding **up to their full assessed need**. Awards renew for up to **eight semesters** for first-year entrants and up to **four semesters** for transfer entrants (with up to **two semesters of approved leave** permitted after completing one Berkeley semester).\n- **Academic & residential privileges:** Scholars receive **guaranteed on-campus housing placement** (provided they meet the posted housing deadline — specific building preference is not guaranteed), **priority class enrollment** via CalCentral starting in their **second semester**, dedicated **faculty mentorship** and **financial aid advising**, access to **Scholar Space**, automatic membership in the **Regents’ & Chancellor’s Scholars Association**, and eligibility to apply for a **Research and Professional Development Fellowship of up to USD 1,000**.\n- **Outside scholarship interaction:** Outside scholarships **do not reduce** the **USD 2,500 minimum** award, but for recipients of a **need-based** Regents’ & Chancellor’s Scholarship, outside agency awards count toward gross financial need and may reduce the institutional grant portion.\n\nThis guide is general educational information, not US financial-aid, tax, or immigration advice — confirm current budgets, FAFSA/CADAA filing rules, and F-1 financial documentation on financialaid.berkeley.edu and travel.state.gov.',
        sourceUrls: [
          'https://financialaid.berkeley.edu/types-of-aid-at-berkeley/scholarships/regents-and-chancellors-scholarship/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are international students eligible for the UC Berkeley Regents’ & Chancellor’s Scholarship?',
        answerEn:
          'Yes. UC Berkeley states that all undergraduate applicants — California residents, out-of-state US students, and first-year or transfer international students — are automatically considered without submitting a separate scholarship form.',
        sourceUrls: [
          'https://financialaid.berkeley.edu/types-of-aid-at-berkeley/scholarships/regents-and-chancellors-scholarship/',
          'https://financialaid.berkeley.edu/types-of-aid-at-berkeley/scholarships/regents-and-chancellors-scholarship/international-student-scholarships/',
        ],
      },
      {
        questionEn: 'When does Regents’ & Chancellor’s priority class enrollment begin at UC Berkeley?',
        answerEn:
          'UC Berkeley states that new Regents’ & Chancellor’s Scholars receive priority class enrollment through My Academics on CalCentral beginning in their second semester at Berkeley.',
        sourceUrls: ['https://financialaid.berkeley.edu/types-of-aid-at-berkeley/scholarships/regents-and-chancellors-scholarship/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['uc-berkeley', 'berkeley-city-college'],
    relatedGuideSlugs: ['uc-berkeley-first-year-admissions', 'berkeley-city-college-admission-guide'],
    sources: [
      { label: 'UC Berkeley Financial Aid & Scholarships — Regents’ & Chancellor’s Scholarship', url: 'https://financialaid.berkeley.edu/types-of-aid-at-berkeley/scholarships/regents-and-chancellors-scholarship/' },
      { label: 'UC Berkeley Financial Aid & Scholarships — Scholarship Opportunities for International Students', url: 'https://financialaid.berkeley.edu/types-of-aid-at-berkeley/scholarships/regents-and-chancellors-scholarship/international-student-scholarships/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['UC Berkeley Regents and Chancellors Scholarship', 'Berkeley international undergraduate scholarship', 'UC Berkeley merit award USD 2500'],
  },

  // ── 5. Australia & NZ — University of Sydney VCIS ─────────────────────────
  {
    slug: 'university-of-sydney-vice-chancellors-international-scholarships-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'University of Sydney Vice-Chancellor’s International Scholarship Guide',
    descriptionEn:
      'Official guide to the University of Sydney Vice-Chancellor’s International Scholarships Scheme (VCIS): AUD 5,000–60,000 tiers, 2027 offer rounds, automatic review, and SAM 65 rule.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Sydney, Sydney, New South Wales, Australia' },
      { label: 'Five value tiers (non-renewable)', value: 'AUD 60,000 or 40,000 (1 year, 2 instalments); AUD 20,000, 10,000, or 5,000 (1 semester)' },
      { label: 'How to apply', value: 'No separate application — automatic assessment with an unconditional offer by the round close date' },
      { label: '2027 round closing dates', value: 'S1 2027: 17 Aug, 5 Oct, 16 Nov 2026 (+ IB/UAC Dec); S2 2027: 15 Feb, 22 Mar, 3 May 2027' },
    ],
    sections: [
      {
        headingEn: 'Five VCIS award tiers, automatic selection, and 2027 unconditional-offer deadlines',
        bodyEn:
          'The **Vice-Chancellor’s International Scholarships Scheme (VCIS)** awards commencing international coursework students at the **University of Sydney** up to **AUD 60,000** based strictly on academic merit assessed from their admission application. It is a **one-time commencement award** (not renewable beyond year one) for **CRICOS-registered onshore bachelor’s or coursework master’s degrees**.\n\n- **Five value tiers (from 2026 intakes onward):** Ranked recipients receive **AUD 60,000** or **AUD 40,000** payable over **one year in two equal semester instalments**, or **AUD 20,000**, **AUD 10,000**, or **AUD 5,000** payable for **one semester** (paid on or after census date).\n- **No separate form — hold an unconditional offer by the round cutoff:** For **Semester 1, 2027**, closing dates are **17 August 2026** (Round 1), **5 October 2026** (Round 2), and **16 November 2026** (Round 3), plus subsequent rounds for IB graduates after **16 December 2026** results and International UAC applicants after the **23 December 2026** offer round. For **Semester 2, 2027**, rounds close **15 February 2027**, **22 March 2027**, and **3 May 2027**.',
        sourceUrls: [
          'https://www.sydney.edu.au/scholarships/e/vice-chancellor-international-scholarships-scheme.html',
        ],
      },
      {
        headingEn: 'Stacking caps, SAM 65 continuation rule, and termination triggers',
        bodyEn:
          'Because VCIS is governed by formal University of Sydney terms and conditions, commencing students should check its stacking, continuation, and exclusion rules before relying on an offer:\n\n- **Exclusions & stacking caps:** Recipients of **Australian Government scholarships** are ineligible. Students who also receive the **Sydney International Student Award** are capped at a maximum VCIS value of **AUD 40,000**. Accepting another University of Sydney-administered scholarship exceeding **AUD 20,000 per annum** triggers termination.\n- **Second-instalment continuation (SAM 65):** Recipients of two-instalment awards (**AUD 60,000** or **AUD 40,000**) must achieve a minimum **Semester Average Mark (SAM) of 65** (or a Satisfied Requirements grade during an approved exchange) and have **no outstanding fees** to receive their second instalment.\n- **Transferability & deferral:** The award may transfer between majors, degrees, or faculties within the University of Sydney, but **cannot transfer to another university** and **cannot be deferred or suspended** except in exceptional circumstances; switching to domestic status or unapproved part-time study terminates the scholarship.\n\nThis guide is general educational information, not financial or Australian migration advice — verify current VCIS round availability, CRICOS course fees, and Subclass 500 financial-capacity rules on sydney.edu.au and homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.sydney.edu.au/scholarships/e/vice-chancellor-international-scholarships-scheme.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is the University of Sydney Vice-Chancellor’s International Scholarship renewable every year?',
        answerEn:
          'No. The University of Sydney explicitly states that VCIS is awarded only once during the first year of commencement (either across two semesters for AUD 60,000 / AUD 40,000 or for one semester for AUD 20,000 / AUD 10,000 / AUD 5,000) and is not renewable for following years.',
        sourceUrls: ['https://www.sydney.edu.au/scholarships/e/vice-chancellor-international-scholarships-scheme.html'],
      },
      {
        questionEn: 'Can a conditional offer qualify for the University of Sydney VCIS round?',
        answerEn:
          'No. Candidates must have secured an unconditional offer of admission to an eligible CRICOS-registered coursework degree by the relevant round close date to be automatically considered.',
        sourceUrls: ['https://www.sydney.edu.au/scholarships/e/vice-chancellor-international-scholarships-scheme.html'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-sydney', 'unsw-sydney'],
    relatedGuideSlugs: ['university-of-sydney-admission-guide', 'university-scholarships-in-australia-guide'],
    sources: [
      { label: 'University of Sydney — Vice-Chancellor’s International Scholarships Scheme (VCIS)', url: 'https://www.sydney.edu.au/scholarships/e/vice-chancellor-international-scholarships-scheme.html' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['University of Sydney VCIS', 'Vice-Chancellor International Scholarship Sydney AUD 60000', 'Sydney 2027 scholarship rounds'],
  },

  // ── 6. Middle East — Middlesex University Dubai AES & Study Grants ────────
  {
    slug: 'middlesex-university-dubai-academic-excellence-and-study-grants-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Middlesex University Dubai Scholarships & Study Grants Guide',
    descriptionEn:
      'Official guide to Middlesex University Dubai scholarships: 10%–50% Academic Excellence Scholarship curriculum bands, International/Alumni/Teacher grants, and AED 3,000 deposit rule.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Middlesex University Dubai, Dubai Knowledge Park, UAE' },
      { label: 'Academic Excellence Scholarship (AES)', value: '10%–50% annual tuition discount for UAE domestic IFP & UG applicants across published curriculum bands' },
      { label: 'Additional named grants', value: 'International Study Grant (all levels), 20% Professional & Corporate PG grants, 25% Alumni grant, 25%/20% Teacher grant' },
      { label: 'Redemption requirement', value: 'Submit admission application, accept offer, and pay AED 3,000 deposit (all awards at University discretion)' },
    ],
    sections: [
      {
        headingEn: 'Academic Excellence Scholarship (10%–50%): January 2027 curriculum cutoffs',
        bodyEn:
          '**Middlesex University Dubai (MDX Dubai)** publishes transparent curriculum-by-curriculum fee-reduction tables for its **Academic Excellence Scholarship (AES)** alongside targeted study grants for international and postgraduate learners.\n\n- **Who qualifies for AES:** **Domestic (UAE) applicants** entering the **International Foundation Programme (IFP)** or **Undergraduate** degrees receive **10% to 50%** off tuition each year of study if renewal conditions are met. Published **January 2027** curriculum cutoffs (**10% to 50%**) include:\n  - **A-Levels:** **136 Tariff Points** (50%), **128** (40%), **120** (30%), **112** (20%), **104** (15%), **All** (10%).\n  - **CBSE / NIOS / ISC & Karnataka / Kerala / Maharashtra State Boards** (calculated on all-subject average): **95%+** (50%), **90%–94.9%** (40%), **85%–89.9%** (30%), **80%–84.9%** (20%), **75%–79.9%** (15%), **All** (10%).\n  - **IB Diploma (IBDP):** **38+** (50%), **34–37** (40%), **28–33** (30%), **26–27** (20%), **25** (15%), **All** (10%).\n  - **American Diploma:** **98%** (50%), **95%–97.9%** (40%), **90%–94.9%** (30%), **85%–89.9%** (20%), **80%–84.99%** (15%), **All** (10%); **Thanawiya:** **100%** (50%) down to **85%–89.9%** (15%).',
        sourceUrls: [
          'https://www.mdx.ac.ae/scholarships-and-grants',
        ],
      },
      {
        headingEn: 'International, Postgraduate, Professional, Teacher, Alumni & Sporting grants',
        bodyEn:
          'Applicants outside the domestic AES track — and returning or working professionals — access distinct study grants redeemed by submitting an admission application, accepting the offer, and paying the **AED 3,000 deposit**:\n\n- **International Study Grant:** Available to **international applicants** across **IFP, Undergraduate, and Postgraduate** levels (applicants contact the MDX Dubai Admissions Team for their exact grant allocation).\n- **Postgraduate, Professional & Corporate Grants (UAE domestic):** **20% Professional Study Grant** for **Executive MBA**, **MBA (Daytime Delivery)**, and **MA Human Resource Management**; **20% Corporate Partnership Study Grant** for employees of listed partner organisations; and a general **Postgraduate/Master’s Study Grant** (split across two years for part-time students).\n- **Alumni, Teacher & Sporting Excellence:** **25% Alumni Study Grant** for MDX Dubai alumni enrolling in further study; **Teacher Study Grant** for UAE and international school staff (**25%** on postgraduate Education programmes or **20%** on other PG degrees, with employment evidence); and **Team Middlesex Sporting Excellence Scholarship** for national/international-level student-athletes.\n\nThis guide is general educational information, not financial or UAE immigration advice — verify active intake cutoffs, combinability limits, tuition schedules, and UAE student-visa sponsorship rules on mdx.ac.ae and official UAE government portals.',
        sourceUrls: [
          'https://www.mdx.ac.ae/scholarships-and-grants',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is the Middlesex University Dubai Academic Excellence Scholarship open to international applicants outside the UAE?',
        answerEn:
          'On its official Scholarships and Grants page, MDX Dubai scopes the 10%–50% Academic Excellence Scholarship to domestic (UAE) IFP and undergraduate applicants, while international applicants across IFP, undergraduate, and postgraduate programmes are directed to the International Study Grant (plus the Teacher Study Grant and Team Middlesex Sporting Excellence Scholarship where eligible).',
        sourceUrls: ['https://www.mdx.ac.ae/scholarships-and-grants'],
      },
      {
        questionEn: 'What deposit is required to redeem an MDX Dubai scholarship or study grant?',
        answerEn:
          'Middlesex University Dubai states across its scholarship and grant cards that students apply by submitting their admission application, accepting their offer, and paying an AED 3,000 deposit, with all awards granted at the University’s discretion.',
        sourceUrls: ['https://www.mdx.ac.ae/scholarships-and-grants'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['middlesex-university-dubai', 'heriot-watt-university-dubai'],
    relatedGuideSlugs: ['how-to-get-admission-in-middlesex-dubai', 'scholarships-for-international-students-in-the-uae'],
    sources: [
      { label: 'Middlesex University Dubai — Scholarships and Grants (AES Cutoffs & Study Grants)', url: 'https://www.mdx.ac.ae/scholarships-and-grants' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Middlesex University Dubai Academic Excellence Scholarship', 'MDX Dubai International Study Grant', 'Dubai UK university scholarships'],
  },

  // ── 7. East & SE Asia — SUTD Undergraduate Scholarship (Singapore) ────────
  {
    slug: 'sutd-undergraduate-scholarship-singapore-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'SUTD Undergraduate Scholarship Guide (Singapore)',
    descriptionEn:
      'Official guide to the SUTD Undergraduate Scholarship: full Singapore-Citizen subsidised tuition for up to 4 years, no scholarship bond, TGS requirement, and 20-hour service rule.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Singapore University of Technology and Design (SUTD), Singapore' },
      { label: 'Award coverage', value: 'Subsidised tuition fees (after Tuition Grant) for up to 4 years; PR/International coverage capped at Singapore Citizen rate' },
      { label: 'Bond & TGS distinction', value: 'No scholarship bond attached, but recipients must take up the Singapore Government Tuition Grant Scheme (TGS)' },
      { label: 'Service & review terms', value: 'Good academic standing reviewed every term; >=20 hours of university service; no concurrent awards without approval' },
    ],
    sections: [
      {
        headingEn: 'Eligibility, Singapore Citizen fee cap, and Tuition Grant Scheme requirement',
        bodyEn:
          'The **SUTD Undergraduate Scholarship** recognises incoming bachelor’s students at the **Singapore University of Technology and Design** who demonstrate outstanding academic achievement alongside a strong aptitude for technology and design.\n\n- **Who can be awarded:** Primarily open to **Singapore Citizens** applying for SUTD undergraduate admission with outstanding **Singapore-Cambridge GCE A-Level**, **Local Polytechnic Diploma**, **NUS High School Diploma**, **IB Diploma**, or **Year 12 equivalent** qualifications. As a **special concession**, SUTD may also award the scholarship to **Singapore Permanent Residents (PRs)** or **International Students** demonstrating exceptional achievements.\n- **Tuition coverage and PR/International cap:** Covers **subsidised tuition fees (after the Singapore Government Tuition Grant)** for the normal duration of the bachelor’s degree (**up to four years**). Crucially, for **Singapore PR and International recipients**, tuition coverage is **capped at the fees payable by a Singapore Citizen**, leaving any fee differential between citizen and PR/international subsidised rates outside the scholarship cap.\n- **No scholarship bond — but TGS is mandatory:** While **no bond is attached to the SUTD scholarship itself**, every recipient **must take up the Singapore Government Tuition Grant Scheme (TGS)** to receive subsidised fees (PR and international TGS takers should check Singapore’s separate TGS service-obligation rules).',
        sourceUrls: [
          'https://www.sutd.edu.sg/admissions/undergraduate/scholarship/sutd-administered/sutd-undergraduate-scholarship/',
        ],
      },
      {
        headingEn: 'Application timing, 20-hour university service, and concurrent-award restrictions',
        bodyEn:
          'Applicants apply for **SUTD-administered scholarships** (which also include named tracks such as the SUTD Trailblazers, Rainmaker, Design·AI Innovation & Venture Exploration [DIVE], and Valour scholarships on SUTD’s portal) **at the same time as submitting their SUTD undergraduate admission application**. Shortlisted candidates are notified directly.\n\n- **Term-by-term review & service obligation:** Recipients must maintain **good academic standing reviewed every term** and complete **at least 20 hours of service to the University** (such as acting as a student ambassador, giving publicity talks, or hosting guests), plus donor appreciation notes/events where requested.\n- **Concurrency & withdrawal rules:** Recipients **may not hold any other scholarships or grants concurrently** without SUTD’s approval. SUTD may withdraw the award for unsatisfactory academic progress or conduct, and reserves the right to impose **repayment on a case-by-case basis** if a recipient terminates the scholarship prematurely.\n\nThis guide is general educational information, not financial or Singapore immigration advice — confirm current subsidised fee schedules, TGS bond obligations, and Student’s Pass rules on sutd.edu.sg, moe.gov.sg, and ica.gov.sg.',
        sourceUrls: [
          'https://www.sutd.edu.sg/admissions/undergraduate/scholarship/sutd-administered/sutd-undergraduate-scholarship/',
          'https://www.sutd.edu.sg/admissions/undergraduate/scholarship/sutd-administered/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the SUTD Undergraduate Scholarship cover 100% of international tuition fees?',
        answerEn:
          'No. SUTD states that for Singapore Permanent Residents or International Students awarded the scholarship as a special concession, tuition coverage is capped at the subsidised tuition fee payable by a Singapore Citizen (and recipients must take up the Singapore Government Tuition Grant Scheme [TGS]).',
        sourceUrls: ['https://www.sutd.edu.sg/admissions/undergraduate/scholarship/sutd-administered/sutd-undergraduate-scholarship/'],
      },
      {
        questionEn: 'Does the SUTD Undergraduate Scholarship require a separate scholarship application after admission?',
        answerEn:
          'No. SUTD states that scholarship applications are submitted at the same time as the application for undergraduate admission to SUTD.',
        sourceUrls: ['https://www.sutd.edu.sg/admissions/undergraduate/scholarship/sutd-administered/sutd-undergraduate-scholarship/'],
      },
    ],
    relatedExamSlugs: ['singapore-a-level', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['singapore-university-of-technology-and-design', 'national-university-of-singapore'],
    relatedGuideSlugs: ['singapore-university-of-technology-and-design-admission-guide', 'moe-tuition-grant-and-service-bond-explained'],
    sources: [
      { label: 'SUTD — SUTD Undergraduate Scholarship (Eligibility, Benefits & Terms)', url: 'https://www.sutd.edu.sg/admissions/undergraduate/scholarship/sutd-administered/sutd-undergraduate-scholarship/' },
      { label: 'SUTD — Scholarships Administered by SUTD', url: 'https://www.sutd.edu.sg/admissions/undergraduate/scholarship/sutd-administered/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['SUTD Undergraduate Scholarship', 'Singapore University of Technology and Design scholarship', 'SUTD tuition grant cap'],
  },

  // ── 8. Russia & CIS — FEFU Russian Government Quota Scholarship ───────────
  {
    slug: 'fefu-russian-government-quota-scholarship-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'international',
    titleEn: 'FEFU Russian Government Quota Scholarship Guide (Vladivostok)',
    descriptionEn:
      'Official guide to the Russian Government Quota Scholarship at Far Eastern Federal University (FEFU): 100% tuition exemption, RUB 2,400–18,500 monthly stipends, and 3 selection routes.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Far Eastern Federal University (FEFU), Vladivostok, Primorsky Krai, Russia' },
      { label: 'Covered levels', value: 'Bachelor’s/Specialist, Master’s, PhD, Residency + optional 1-year FEFU Preparatory Faculty' },
      { label: 'Monthly stipend bands', value: 'Prep: RUB 2,400; Bachelor/Master: RUB 3,000–9,000; PhD: RUB 7,500–11,500; Residency: RUB 18,500' },
      { label: 'Three entry pathways', value: 'Education in Russia (Rossotrudnichestvo), Open Doors Olympiad, or Russian-language Okean Znaniy Olympiad' },
    ],
    sections: [
      {
        headingEn: 'Tuition exemption, monthly ruble stipends, and explicit out-of-pocket costs',
        bodyEn:
          'Foreign nationals targeting **Far Eastern Federal University (FEFU)** in **Vladivostok** can compete for a **Russian Government Study Quota** spanning **Bachelor’s/Specialist**, **Master’s**, **PhD**, and **Residency** programmes. Applicants entering Russian-taught degrees without the required Russian level can request an **additional one-year quota for the FEFU Preparatory Faculty** (Russian language plus profile subjects) directly inside the quota application form.\n\n- **What the FEFU study quota includes:** (1) **Full tuition exemption** for the entire duration of the selected programme, and (2) a **monthly stipend** scaled by degree level and academic performance at FEFU: **RUB 2,400/month** (Preparatory Faculty), **RUB 3,000–9,000/month** (Bachelor’s/Specialist and Master’s), **RUB 7,500–11,500/month** (PhD), and **RUB 18,500/month** (Residency).\n- **What the quota does NOT cover:** FEFU explicitly advises students to budget separately for **visa fees**, **medical examination and dactylography (fingerprinting)**, **air/rail travel and airport/station transfers**, **health insurance and non-insurance medical costs**, **dormitory accommodation**, **meals**, and personal living expenses.',
        sourceUrls: [
          'https://www.dvfu.ru/en/admission/scholarships/',
        ],
      },
      {
        headingEn: 'Three official pathways to win a FEFU quota seat',
        bodyEn:
          'FEFU lists three official competition channels through which international candidates secure Russian Government quota placement at the university:\n\n- **1. Russian Federation Government Quota (Education in Russia):** Register on the official **Education in Russia** portal and designate **Far Eastern Federal University** as your priority university; competitive selection is run through **Rossotrudnichestvo** representative offices (Russian embassies/consulates) abroad.\n- **2. Open Doors International Olympiad:** Register via the **Global Universities Association** Open Doors Olympiad portal and select FEFU as your priority university.\n- **3. Okean Znaniy («Океан знаний») Olympiad:** Organised directly by FEFU for final-year school students pursuing **Bachelor’s or Specialist** degrees — note that this Olympiad is **conducted in Russian only**.\n\nThis guide is general educational information, not Russian immigration or legal advice — verify active quota deadlines, medical/biometric registration duties, and Russian student-visa requirements on dvfu.ru and official Russian consular portals.',
        sourceUrls: [
          'https://www.dvfu.ru/en/admission/scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the FEFU Russian Government Quota pay for dormitory rent, airfare, and health insurance?',
        answerEn:
          'No. FEFU explicitly states that while the quota covers full tuition and a monthly stipend (RUB 2,400 to RUB 18,500 depending on level), it does not cover dormitory accommodation, meals, air/rail travel, visa fees, mandatory medical examination and dactylography, or health insurance.',
        sourceUrls: ['https://www.dvfu.ru/en/admission/scholarships/'],
      },
      {
        questionEn: 'Can non-Russian speakers include a preparatory year in their FEFU quota application?',
        answerEn:
          'Yes. Candidates applying to Russian-medium programmes who do not yet speak Russian at the required level can request an additional one-year quota for the FEFU Preparatory Faculty directly in the competition application form.',
        sourceUrls: ['https://www.dvfu.ru/en/admission/scholarships/'],
      },
    ],
    relatedExamSlugs: ['torfl', 'ege-russia'],
    relatedCollegeSlugs: ['far-eastern-federal-university', 'vladivostok-state-university'],
    relatedGuideSlugs: ['far-eastern-federal-university-admission-guide', 'russian-government-scholarship-and-open-doors'],
    sources: [
      { label: 'Far Eastern Federal University (FEFU) — Scholarships, Grants & Quotas for International Applicants', url: 'https://www.dvfu.ru/en/admission/scholarships/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['FEFU Russian Government Quota Scholarship', 'Far Eastern Federal University Vladivostok stipend', 'Okean Znaniy FEFU Olympiad'],
  },

  // ── 9. India — IIT Kharagpur Merit-cum-Means (MCM) Scholarship ────────────
  {
    slug: 'iit-kharagpur-merit-cum-means-mcm-scholarship-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'IIT Kharagpur Merit-cum-Means (MCM) Scholarship Guide',
    descriptionEn:
      'Official Senate-rule guide to the IIT Kharagpur Merit-cum-Means (MCM) Scholarship: up to 25% UG/Dual Degree intake, full tuition exemption, 7.00 GPA renewal bar, and July–June payout.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Indian Institute of Technology Kharagpur (IIT Kharagpur), West Bengal, India' },
      { label: 'Eligible programmes', value: '4-yr B.Tech.(Hons.), 5-yr Dual Degree, 5-yr B.Arch.(Hons.), 5-yr Integrated M.Sc. & 4-yr BS (excl. SC/ST state Post-Matric track)' },
      { label: 'Intake cap & benefits', value: 'Up to 25% of annual UG/Dual Degree intake (ties honoured above 25%); full Institute tuition fee exemption + 12-month July–June payout' },
      { label: 'Merit & means criteria', value: 'Fresh entrants: >=60% in JEE Advanced qualifying exam; renewal: >=7.00 GPA across 2 semesters; GoI annual income ceiling' },
    ],
    sections: [
      {
        headingEn: 'Programme scope, 25% intake cap, tuition exemption, and single-scholarship rule',
        bodyEn:
          'Under **IIT Kharagpur’s** Institute Scholarship regulations, the **Merit-cum-Means (MCM) Scholarship** is funded from Institute funds for eligible students enrolled in the **4-year B.Tech.(Hons.)**, **5-year Dual Degree**, **5-year B.Arch.(Hons.)**, **5-year Integrated M.Sc.**, and **4-year BS** programmes (excluding SC and ST students, who are separately eligible for State Government Post-Matric Scholarships).\n\n- **25% intake cap & tie rule:** MCM scholarships are awarded to **not more than 25%** of students admitted each year to Undergraduate and Dual Degree courses. However, if two or more applicants tie for the last available slot, **every tied student receives the scholarship** even if the total exceeds 25%.\n- **Benefits & 12-month payment:** All MCM holders receive **exemption from paying the Institute tuition fee** (other prescribed Institute fees remain payable) plus the Board of Governors-determined scholarship value paid across **all 12 months (July to June)** — paid in full for July if the student joins on the prescribed registration date, and pro-rata otherwise.\n- **No dual scholarships:** Students **cannot hold more than one scholarship during the same period**; a recipient qualifying for another external/government award must choose one in writing to the **Dean Undergraduate Studies**.',
        sourceUrls: [
          'https://www.iitkgp.ac.in/scholarships',
        ],
      },
      {
        headingEn: 'Merit (60% / 7.00 GPA), Government of India means proof, and Senate renewal rules',
        bodyEn:
          'Initial award and annual renewal require meeting academic merit, family income, and disciplinary standards laid down by the IIT Kharagpur Senate:\n\n- **Merit criterion:** **Fresh entrants** must hold at least **60% aggregate marks** (or corresponding grade) in the qualifying examination for **JEE Advanced**. For **annual renewal**, the student’s GPA across the **two consecutive semesters of the preceding session** (updated after supplementary/summer quarter exams) **must not be lower than 7.00** (**Senate 287.H.I.12**).\n- **Senate EAA & medical-withdrawal protections:** Under **Senate 322.H.I.C.5**, students remain eligible for MCM and other Institute Scholarships **even if Extra Academic Activity (EAA) is not completed**, and under **Senate 328.H.I.C.6** scholarships may resume on re-joining after approved temporary withdrawal due to medical grounds or family calamity.\n- **Means proof & conduct:** The **Government of India annual family income ceiling** in force applies to the **preceding financial year**, backed by an **Annual Family Income Certificate**, **Income Tax Returns of both parents**, or an **income affidavit**. Awardees must have **no disciplinary or examination-malpractice record**, follow attendance regulations, and sit all semester exams unless excused for illness or calamity.\n\nThis guide is general educational information, not financial or legal advice — confirm the active Government of India income ceiling, Board of Governors stipend value, and application circulars on iitkgp.ac.in.',
        sourceUrls: [
          'https://www.iitkgp.ac.in/scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What minimum GPA is required to renew the IIT Kharagpur MCM Scholarship?',
        answerEn:
          'Under Senate rule 287.H.I.12 published on iitkgp.ac.in/scholarships, renewal requires a GPA of not lower than 7.00 across the two consecutive semesters of the preceding session (as updated after supplementary/summer quarter examinations).',
        sourceUrls: ['https://www.iitkgp.ac.in/scholarships'],
      },
      {
        questionEn: 'Can a student hold the IIT Kharagpur MCM Scholarship together with another scholarship?',
        answerEn:
          'No. IIT Kharagpur rules state that no student may enjoy more than one scholarship during the same period; if eligible for another award, the student must communicate their choice in writing to the Dean Undergraduate Studies.',
        sourceUrls: ['https://www.iitkgp.ac.in/scholarships'],
      },
    ],
    relatedExamSlugs: ['jee-advanced', 'jee-main'],
    relatedCollegeSlugs: ['iit-kharagpur', 'iit-kanpur'],
    relatedGuideSlugs: ['how-to-get-admission-in-iit-kharagpur', 'merit-cum-means-scholarships-guide'],
    sources: [
      { label: 'IIT Kharagpur — Institute Scholarships (Merit-cum-Means Senate Rules)', url: 'https://www.iitkgp.ac.in/scholarships' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['IIT Kharagpur MCM scholarship', 'IIT KGP Merit-cum-Means 7.00 GPA', 'IIT Kharagpur tuition fee exemption'],
  },
];

/**
 * Bidirectional reverse links from existing institution admission guides to the
 * 9 new Wave 19A single-award scholarship guides. Preserves each existing guide's
 * original lastVerified and stamps contentUpdated: '2026-12-13' only when
 * lastVerified < '2026-12-13' (§5).
 */
const WAVE19A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-university-of-bristol': [
    'university-of-bristol-think-big-scholarships-guide',
  ],
  'how-to-get-admission-in-university-of-groningen': [
    'university-of-groningen-eric-bleumink-fellowship-guide',
  ],
  'university-of-guelph-admission-guide': [
    'university-of-guelph-entrance-and-international-scholarships-guide',
  ],
  'uc-berkeley-first-year-admissions': [
    'uc-berkeley-regents-and-chancellors-scholarship-guide',
  ],
  'university-of-sydney-admission-guide': [
    'university-of-sydney-vice-chancellors-international-scholarships-guide',
  ],
  'how-to-get-admission-in-middlesex-dubai': [
    'middlesex-university-dubai-academic-excellence-and-study-grants-guide',
  ],
  'singapore-university-of-technology-and-design-admission-guide': [
    'sutd-undergraduate-scholarship-singapore-guide',
  ],
  'far-eastern-federal-university-admission-guide': [
    'fefu-russian-government-quota-scholarship-guide',
  ],
  'how-to-get-admission-in-iit-kharagpur': [
    'iit-kharagpur-merit-cum-means-mcm-scholarship-guide',
  ],
};

export function applyWave19AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE19A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
  if (!extra) return guide;
  const merged = Array.from(new Set([...guide.relatedGuideSlugs, ...extra]));
  if (merged.length === guide.relatedGuideSlugs.length) return guide;
  return {
    ...guide,
    relatedGuideSlugs: merged,
    ...(guide.lastVerified < '2026-12-13' ? { contentUpdated: '2026-12-13' } : {}),
  };
}
