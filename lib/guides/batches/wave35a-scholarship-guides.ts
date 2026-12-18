import type { Guide } from '@/lib/guides';

/**
 * Wave 35A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations,
 * all 9 on genuinely previously uncovered institutions with zero prior scholarship guides or presets —
 * 4,033 -> 4,042 guides, lifting Scholarship Tracker presets 299 -> 308):
 *   1. uk-ireland          — Swansea University International Excellence Scholarships & Regional Bursaries
 *   2. canada              — University of Regina International Entrance Scholarship, Bursary & Distinction Awards
 *   3. australia-nz        — Federation University Australia Automatic International Scholarships (StudyLink)
 *   4. europe              — University of Vienna StudFG Merit Scholarship (Leistungsstipendium)
 *   5. middle-east         — BITS Pilani, Dubai Campus Merit Scholarships & Special Concessions (AY 2026–27)
 *   6. russia              — KNRTU-KAI State Academic, Social & Admission-Score Scholarships (Order 1101-O)
 *   7. usa                 — University of Richmond — Richmond Scholars & Presidential Scholarships
 *   8. east-southeast-asia — Yokohama National University Tuition Waiver & International Scholarships
 *   9. india               — JIIT Noida Fee Waiver Scholarship Scheme & M.Tech Teaching Assistantship (AY 2027–28)
 *
 * Every award amount, eligibility rule, deadline, exclusion, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 HTML and PDF pages on 2026-12-16.
 */
export const WAVE35A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Swansea University ────────────────────────────────────
  {
    slug: 'swansea-university-international-excellence-scholarships-and-bursaries-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'Swansea University International Scholarships & Bursaries',
    descriptionEn:
      'Swansea University International Excellence Scholarships (up to GBP 5,000 plus GBP 2,000 Year 2 UG) and automatic Thrive, Nepal, and Sri Lanka Bursaries.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Swansea University (Swansea, Wales, United Kingdom)' },
      { label: 'Excellence award', value: 'Up to GBP 5,000 Year 1 tuition discount (+ GBP 2,000 Year 2 UG at 70% average; up to GBP 5,000 PG)' },
      { label: 'Automatic bursaries', value: 'Thrive GBP 4,000 Y1 (+ GBP 2,000/yr UG; 28 countries); Nepal & Sri Lanka GBP 6,000 Y1 (+ GBP 2,000/yr UG)' },
      { label: 'Application cycle', value: 'Bursaries automatic; International Excellence Jan/Mar 2027 closed, Sep 2027 opens in spring' },
    ],
    sections: [
      {
        headingEn: 'International Excellence Scholarships for undergraduate and postgraduate entrants',
        bodyEn:
          '**Swansea University** offers competitive **International Excellence Scholarships** as tuition-fee discounts for new self-funding overseas students who demonstrate strong academic achievement or academic potential.\n\n- **Undergraduate award value:** Worth up to **GBP 5,000** as a first-year tuition-fee discount, with a further **GBP 2,000** awarded in Year 2 for GBP 5,000 awardees only, subject to achieving a **70% average**.\n- **Postgraduate award value:** Worth up to **GBP 5,000** as a tuition-fee discount for eligible international postgraduate entrants.\n- **2027 intake cycle:** Swansea states that applications for January 2027 and March 2027 entry are closed, and applications for **September 2027 entry** will open in spring. Against published September 2027 full-time international undergraduate fees (for example, GBP 21,650 for BSc Accounting and Finance or GBP 26,400 for BEng Aerospace Engineering), a GBP 5,000 award reduces first-year tuition directly.',
        sourceUrls: [
          'https://www.swansea.ac.uk/international-students/my-finances/international-scholarships/ug-scholarships/',
          'https://www.swansea.ac.uk/international-students/my-finances/international-scholarships/pg-scholarships/',
          'https://www.swansea.ac.uk/undergraduate/courses/som/accounting-finance/bsc-accounting-finance/',
          'https://www.swansea.ac.uk/undergraduate/courses/aerospace-civil-electrical-mechanical-engineering/aerospace-engineering/beng-aerospace-engineering/',
        ],
      },
      {
        headingEn: 'Automatic Thrive, Nepal, Sri Lanka, and Alumni Bursaries',
        bodyEn:
          'Alongside competitive scholarships, Swansea University awards domicile-based **International Bursaries** automatically to eligible new self-funding international students — no separate scholarship application is required.\n\n- **Thrive Bursary:** Provides a **GBP 4,000** first-year tuition reduction for eligible undergraduate and postgraduate taught entrants (plus a **GBP 2,000** progression bursary in subsequent undergraduate years), open to applicants domiciled in **28 listed countries/territories**: Bahrain, Bangladesh, Botswana, Egypt, Ghana, Hong Kong, India, Indonesia, Jordan, Kenya, Kuwait, Lebanon, Malaysia, Morocco, Nigeria, Oman, Pakistan, Qatar, Saudi Arabia, South Africa, Tanzania, Thailand, Turkey, United Arab Emirates, Uganda, Uzbekistan, Vietnam, and Zimbabwe.\n- **Nepal and Sri Lanka Bursaries:** New self-funding students domiciled in **Nepal** or **Sri Lanka** receive a **GBP 6,000** tuition-fee reduction for the first year (or postgraduate taught year), plus a **GBP 2,000** progression bursary in subsequent undergraduate years.\n- **Alumni Bursary (postgraduate):** Available to international graduates who completed a full Bachelor’s or Taught Master’s degree at Swansea University and are applying for a Taught Master’s or Research degree in any subject area.\n\nThis guide provides general educational guidance, not UK financial or immigration advice — confirm full bursary terms, non-stacking rules, September 2027 opening dates, and UKVI Student visa requirements directly on swansea.ac.uk.',
        sourceUrls: [
          'https://www.swansea.ac.uk/international-students/my-finances/international-scholarships/',
          'https://www.swansea.ac.uk/international-students/my-finances/international-scholarships/ug-scholarships/',
          'https://www.swansea.ac.uk/international-students/my-finances/international-scholarships/pg-scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need to apply separately for the Swansea Thrive, Nepal, or Sri Lanka Bursary?',
        answerEn:
          'No. Swansea University states that its domicile-based International Bursaries (Thrive, Nepal, and Sri Lanka) are awarded automatically to eligible new self-funding international students based on country of domicile, whereas International Excellence Scholarships require a competitive application once the September 2027 window opens in spring.',
      },
      {
        questionEn: 'What average is required to receive the Year 2 renewal on the UG International Excellence Scholarship?',
        answerEn:
          'Swansea University states that the additional GBP 2,000 Year 2 discount applies only to GBP 5,000 undergraduate awardees and is subject to achieving a 70% average.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['how-to-get-admission-in-swansea-university'],
    relatedCollegeSlugs: ['swansea-university'],
    sources: [
      {
        label: 'Swansea University — International Scholarships and Bursaries Overview',
        url: 'https://www.swansea.ac.uk/international-students/my-finances/international-scholarships/',
      },
      {
        label: 'Swansea University — International Undergraduate Scholarships & Bursaries (Thrive, Nepal, Sri Lanka & Excellence)',
        url: 'https://www.swansea.ac.uk/international-students/my-finances/international-scholarships/ug-scholarships/',
      },
      {
        label: 'Swansea University — International Postgraduate Scholarships & Bursaries (Excellence, Thrive, Nepal, Sri Lanka & Alumni)',
        url: 'https://www.swansea.ac.uk/international-students/my-finances/international-scholarships/pg-scholarships/',
      },
      {
        label: 'Swansea University — BSc Accounting and Finance (Sep 2026 & Sep 2027 Tuition Table)',
        url: 'https://www.swansea.ac.uk/undergraduate/courses/som/accounting-finance/bsc-accounting-finance/',
      },
      {
        label: 'Swansea University — BEng Aerospace Engineering (Sep 2026 & Sep 2027 Tuition Table)',
        url: 'https://www.swansea.ac.uk/undergraduate/courses/aerospace-civil-electrical-mechanical-engineering/aerospace-engineering/beng-aerospace-engineering/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Swansea University International Excellence Scholarship GBP 5000',
      'Swansea University Thrive Bursary Nepal Sri Lanka Bursary',
    ],
  },

  // ── 2. Canada — University of Regina ────────────────────────────────────────
  {
    slug: 'university-of-regina-international-entrance-scholarship-and-bursary-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'international',
    titleEn: 'University of Regina International Scholarships & Bursaries',
    descriptionEn:
      'University of Regina International Entrance Scholarship (CAD 12,000), International UG Bursary (CAD 20,000, 2-yr deposit), and Distinction housing award.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'University of Regina (Regina, Saskatchewan, Canada)' },
      { label: 'Entrance & bursary', value: 'CAD 12,000 Entrance (>= 83% avg, auto) & up to CAD 20,000 Intl UG Bursary (2-yr tuition deposit + Y1 completion)' },
      { label: 'Distinction Tier 1', value: 'CAD 90,000 approx. 4-yr campus housing & meal plan (>= 90% HS avg; Fall 2027 open, Apr 30 deadline)' },
      { label: 'SAMS deadlines', value: 'General Entrance Awards 15 Jan–17 Mar 2027; Distinction Fall housing app by 15 Jun' },
    ],
    sections: [
      {
        headingEn: 'International Entrance Scholarship and International Undergraduate Student Bursary',
        bodyEn:
          'New international undergraduate applicants at the **University of Regina** are automatically assessed for core entrance funding upon applying for admission, though the International Undergraduate Student Bursary carries strict upfront tuition-deposit and Year-1 completion rules.\n\n- **International Entrance Scholarship (CAD 12,000 over 4 years — automatic):** Requires an admission average of **83% or higher** and pays **CAD 12,000** in tuition credit across four years (**CAD 2,000** in Year 1 [guaranteed], **CAD 2,000** in Year 2, **CAD 4,000** in Year 3, and **CAD 4,000** in Year 4). Continuation in Years 2–4 requires remaining enrolled in an undergraduate degree, completing at least **24 credit hours per 12-month cycle**, and maintaining good academic and financial standing. Students in the three-year Bachelor of Arts and Science are eligible for up to **CAD 8,000** over three years.\n- **International Undergraduate Student Bursary (up to CAD 20,000 over 4 years — 2-year deposit required):** Available to new international students admitted from Winter 2026 onwards into a **4-year undergraduate degree program** paying international tuition rates (**CAD 5,000 × 4 years** in tuition credit, assessed automatically by UR International — approximately 15% of total degree cost against U of R’s estimated CAD 32,500/year 2026–27 tuition for 30 credit hours). To qualify, students must **deposit payment of two full years of tuition to U of R in advance of applying for their study permit** (official example: CAD 32,500 × 2 years = **CAD 65,000**), **complete the first year (3 terms) of full-time study**, and register for the following term — the first CAD 5,000 tuition credit is issued only **after completing Year 1** (following the assessment term’s add/drop date). Annual renewal requires completing full-time studies in the preceding year, registering in the next term, and owing no tuition fees.',
        sourceUrls: [
          'https://www.uregina.ca/ur-international/scholarships.html',
          'https://www.uregina.ca/ur-international/tuition-and-fees.html',
        ],
      },
      {
        headingEn: 'International Student of Distinction Scholarship (Tier 1 vs Tier 2 status) and SAMS dates',
        bodyEn:
          'High-achieving direct-from-high-school international applicants are also automatically considered for the **International Student of Distinction Scholarship**, which covers on-campus housing (and meals in Tier 1) rather than tuition credit.\n\n- **Tier 1 (approx. CAD 90,000 / CAD 22,500 × 4 years):** Covers on-campus housing and a meal plan for direct-entry high school applicants with a minimum **90%** early conditional or final overall high school average (converted to the Canadian grading scale), renewable for up to **3 years** (**3.5 years** for Engineering) by completing **24 credit hours per calendar year** with a minimum **80% UGPA**. U of R notes that Winter 2027 and Spring/Summer 2027 Tier 1 placements are filled and directs applicants to **Fall 2027** (application and document deadline **April 30**; on-campus housing application by **June 15**).\n- **Tier 2 status:** U of R’s current notice states that 2027 Tier 2 placements (CAD 45,000 housing value, 85–89.99% average) are filled and issuance of Tier 2 is **suspended until further notice**.\n- **SAMS & payment:** Additional application-required awards are browsed and submitted through U of R’s **Student Awards Management System (SAMS)** (Entrance Awards open **15 January–17 March 2027**, results June; Continuing Awards Fall/Winter/Spring windows). General undergraduate Entrance Awards apply directly to the UR Self-Service student account before the first day of classes, whereas the International Undergraduate Student Bursary credits only after completing Year 1 (3 terms) and the assessment term’s add/drop date.\n\nThis guide provides general educational guidance, not Canadian financial or immigration advice — confirm active Tier 1/Tier 2 availability, SAMS award terms, and IRCC study-permit rules directly on uregina.ca.',
        sourceUrls: [
          'https://www.uregina.ca/ur-international/scholarships.html',
          'https://www.uregina.ca/cost-aid/funding/undergraduate-scholarships/index.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is the University of Regina International Student of Distinction Scholarship a tuition waiver?',
        answerEn:
          'No. The University of Regina explicitly notes that the International Student of Distinction Scholarship is not a tuition credit scholarship — Tier 1 covers on-campus housing and a meal plan valued at approximately CAD 90,000 over four years (Tier 2 is currently suspended for 2027).',
      },
      {
        questionEn: 'How many credits per year are required to renew the CAD 12,000 International Entrance Scholarship?',
        answerEn:
          'Year 1 (CAD 2,000) is guaranteed for qualifying entrants with an 83%+ admission average; Years 2–4 (CAD 2,000 / CAD 4,000 / CAD 4,000) require staying in an undergraduate degree, completing at least 24 credit hours per 12-month cycle, and maintaining good academic and financial standing.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['university-of-regina-admission-guide'],
    relatedCollegeSlugs: ['university-of-regina'],
    sources: [
      {
        label: 'University of Regina — UR International Scholarships (Entrance CAD 12,000, Distinction Tier 1/2 & Bursary CAD 20,000)',
        url: 'https://www.uregina.ca/ur-international/scholarships.html',
      },
      {
        label: 'University of Regina — Undergraduate Scholarships & SAMS Deadlines (2026–2027)',
        url: 'https://www.uregina.ca/cost-aid/funding/undergraduate-scholarships/index.html',
      },
      {
        label: 'University of Regina — UR International Undergraduate Tuition and Fees (2026–27 Estimate)',
        url: 'https://www.uregina.ca/ur-international/tuition-and-fees.html',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'University of Regina International Entrance Scholarship CAD 12000',
      'University of Regina International Student of Distinction Bursary',
    ],
  },

  // ── 3. Australia & New Zealand — Federation University Australia ────────────
  {
    slug: 'federation-university-australia-automatic-international-scholarships-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'Federation University Australia International Scholarships',
    descriptionEn:
      'Federation University Australia automatic StudyLink international scholarships (15%–50% tuition discounts, 50% accommodation bursary & placement support).',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & CRICOS', value: 'Federation University Australia (CRICOS 00103D — Ballarat, Berwick, Gippsland, Melbourne City)' },
      { label: 'Tuition discounts', value: '50% VC Award / VCE VC Award, 25% Merit / Intl Research, 20% Partner & 15% Achiever' },
      { label: 'Accommodation & work', value: '50% off Accommodation Bursary (on-campus) & up to AUD 10,000 Paid Placement Support Guarantee' },
      { label: 'Assessment route', value: 'Automatic assessment on StudyLink course application for listed international scholarships' },
    ],
    sections: [
      {
        headingEn: 'Automatic StudyLink international tuition discounts and bursaries',
        bodyEn:
          '**Federation University Australia** automatically assesses international applicants for its flagship international scholarship suite when they submit a course application through **StudyLink** — no separate initial form is needed for the listed automatic scholarships.\n\n- **50% tuition discounts:** Both the **VC Award Scholarship** and the **Vice-Chancellor’s Award for VCE international students** provide a **50% tuition fee discount**.\n- **25% tuition discounts:** Both the **Merit Scholarship** and the **International Research Scholarship** offer a **25% tuition fee discount**.\n- **20% and 15% tuition discounts:** The **Partner Scholarship** offers a **20% tuition fee discount** for employability.life students transferring to a Federation campus, while the **Achiever Scholarship** provides a **15% tuition fee discount**.\n- **Accommodation & placement support:** Eligible students living on campus are assessed for a **50% off Accommodation Bursary**, and the **Paid Placement Support Guarantee** provides up to **AUD 10,000** for students completing placement.',
        sourceUrls: [
          'https://www.federation.edu.au/study/information/international-students/scholarships-for-international-students/',
          'https://www.federation.edu.au/study/scholarships/',
        ],
      },
      {
        headingEn: '2027 annual international tuition context and application cutoffs',
        bodyEn:
          'Understanding Federation University’s annual tuition schedule and intake cutoffs helps international applicants plan net first-year costs accurately.\n\n- **2027 annual fee context (1.0 EFTSL / 120 credit points):** Under Federation University’s published **2027 Commencing International Student Tuition Fee Schedule**, standard annual tuition rates include **AUD 35,000** (Bachelor of Education tracks), **AUD 38,000** (Bachelor of Criminology and Criminal Justice), **AUD 39,600** (Bachelor of Business tracks), **AUD 40,600** (Bachelor of Psychological Science), **AUD 42,000** (Bachelor of Nursing, Physiotherapy, and Occupational Therapy [Honours]), and **AUD 45,500** (Master of Psychology [Clinical]). Tuition is billed per semester against the applicable calendar-year annual rate, and government loans (HECS-HELP / FEE-HELP) do not apply to international students.\n- **2027 key dates:** Standard offshore international applications close **3 January 2027** for Semester 1 (Genuine Student documents **10 January**; acceptance/payment **17 January**; start **1 March 2027**) and **30 May 2027** for Semester 2 (GS docs **6 June**; acceptance/payment **19 July**; start **26 July 2027**). Additional scholarship categories (Research, External, Foundation, and Grants) require separate applications via Federation’s scholarship portal.\n\nThis guide provides general educational guidance, not Australian financial or migration advice — confirm individual scholarship terms, stacking caps, OSHC costs, and Subclass 500 visa rules directly on federation.edu.au.',
        sourceUrls: [
          'https://www.federation.edu.au/siteassets/files/students/fees/2027_higher_ed_commencing_international_student_tuition_fee_schedule.pdf',
          'https://www.federation.edu.au/students/student-essentials/fees/fee-types/tuition-fees/international-fees/',
          'https://www.federation.edu.au/apply/key-dates/',
          'https://www.federation.edu.au/study/scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do international applicants apply for Federation University’s VC Award, Merit, and Achiever scholarships?',
        answerEn:
          'Federation University states that applicants are automatically assessed for its listed international scholarships (including VC Award 50%, Merit 25%, Achiever 15%, Partner 20%, VCE VC Award 50%, International Research 25%, Accommodation Bursary 50% off, and Paid Placement Support Guarantee) when applying to study through StudyLink.',
      },
      {
        questionEn: 'Does Federation University publish fixed annual international tuition rates for 2027?',
        answerEn:
          'Yes. Federation University’s 2027 Commencing International Student Tuition Fee Schedule sets calendar-year annual fees based on 1.0 EFTSL (120 credit points) for onshore campuses, ranging from AUD 35,000 for Education degrees to AUD 42,000 for Nursing/Physiotherapy and AUD 45,500 for Master of Psychology (Clinical).',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['federation-university-australia-admission-guide'],
    relatedCollegeSlugs: ['federation-university-australia'],
    sources: [
      {
        label: 'Federation University Australia — Scholarships for International Students (Automatic StudyLink Suite)',
        url: 'https://www.federation.edu.au/study/information/international-students/scholarships-for-international-students/',
      },
      {
        label: 'Federation University Australia — Scholarships Hub (Categories & Application Guidance)',
        url: 'https://www.federation.edu.au/study/scholarships/',
      },
      {
        label: 'Federation University Australia — 2027 Commencing International Student Tuition Fee Schedule (PDF)',
        url: 'https://www.federation.edu.au/siteassets/files/students/fees/2027_higher_ed_commencing_international_student_tuition_fee_schedule.pdf',
      },
      {
        label: 'Federation University Australia — International Student Tuition Fees & OSHC Policy',
        url: 'https://www.federation.edu.au/students/student-essentials/fees/fee-types/tuition-fees/international-fees/',
      },
      {
        label: 'Federation University Australia — 2027 Key Application Dates (Offshore & Onshore Cutoffs)',
        url: 'https://www.federation.edu.au/apply/key-dates/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Federation University Australia international scholarships 50 percent',
      'Federation University VC Award Merit Achiever Scholarship 2027',
    ],
  },

  // ── 4. Europe — University of Vienna ────────────────────────────────────────
  {
    slug: 'university-of-vienna-studfg-merit-scholarship-leistungsstipendium-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Vienna StudFG Merit Scholarship (EUR 750–1,500)',
    descriptionEn:
      'University of Vienna statutory StudFG Merit Scholarship (Leistungsstipendium): EUR 750–1,500 annual award, 40 ECTS & 1.70 GPA criteria, and u:space window.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & legal basis', value: 'University of Vienna — Office of the Studienpräses (§§ 57–61 StudFG)' },
      { label: 'Award amount', value: 'EUR 750.00 minimum to EUR 1,500.00 maximum (from approx. EUR 2 million annual university pool)' },
      { label: 'Academic thresholds', value: 'Min 40 ECTS (or degree completion) in Oct 1–Sep 30 study year & weighted GPA <= 1.70' },
      { label: 'Application portal', value: 'Annual winter-semester call via u:space (2025/26 call: 1 Oct–3 Nov 2026; decisions Jan/Feb 2027)' },
    ],
    sections: [
      {
        headingEn: 'Statutory EUR 750–1,500 merit award and eligibility criteria (§§ 57–61 StudFG)',
        bodyEn:
          'Each winter semester, the **Office of the Studienpräses** at the **University of Vienna** announces the **Leistungsstipendium (Merit Scholarship)** under **§§ 57–61 of Austria’s Student Support Act (StudFG, BGBl Nr. 305/1992)** to recognise outstanding academic performance in regular degree programmes (UA degree codes).\n\n- **Award range & annual budget:** Under § 61(1) StudFG, each individual award is set between **EUR 750.00** (minimum) and **EUR 1,500.00** (maximum), allocated proportionally by student numbers per field of study from an average annual University of Vienna merit and promotional scholarship budget of approximately **EUR 2 million**. There is **no age limit** and no legal entitlement; where eligible applicants exceed funding, candidates are ranked first by weighted grade average and then by completed ECTS credits.\n- **Citizenship & study-duration rules:** Open to Austrian citizens and legally equivalent non-Austrian or stateless students under **§§ 3–4 StudFG** who remain within the statutory period of entitlement (minimum study duration plus one tolerance semester per programme/stage, subject to recognised extension grounds).\n- **Credits, grades & thesis rules:** Bachelor’s, Master’s, and Diploma students must complete at least **40 ECTS** (or finish their degree) during the reference study year (**1 October to 30 September**) with an ECTS-weighted grade average **no worse than 1.70** (rounded to two decimal places; all graded exams count, including failing grades, while pass/fail marks without grades are excluded). Diploma/Master’s theses and doctoral dissertations must be graded **Sehr gut**, and final defenses/examinations **Sehr gut** or **Gut**; doctoral/PhD candidates apply only upon degree completion (no 40-ECTS minimum, weighted average <= 1.70).',
        sourceUrls: [
          'https://studienpraeses.univie.ac.at/fileadmin/user_upload/studienpraeses/Notfall-Go-Live/2025_2026_306.pdf',
          'https://studienpraeses.univie.ac.at/fileadmin/user_upload/studienpraeses/Notfall-Go-Live/Erlaeuterungen_Vergab_Leiststip_StudFG_09_2023.pdf',
        ],
      },
      {
        headingEn: 'u:space submission window, bank details, and supplementary Austrian grant portals',
        bodyEn:
          'Applications are submitted electronically through the University of Vienna’s **u:space** portal using a valid u:account.\n\n- **Published 2025/26 cycle timetable (Call No. 306, issued 14 September 2026):** Online submission ran **1 October 2026 (00:00) to 3 November 2026 (23:59)**, with supplementary attachments (such as citizenship equivalence proofs under § 4 StudFG, recognition decrees, or delay documentation) accepted until **5 November 2026 (16:00)** strictly for applicants who submitted their u:space application on time. Decisions and rankings post inside u:space by **late January / early February 2027**.\n- **Mandatory IBAN/BIC & multi-degree rules:** Students must enter or update their **IBAN and BIC** under Personal Data in u:space before submitting, or processing cannot proceed. Students enrolled in multiple programmes may file separate applications per degree, but an award is granted for **one** degree programme only, and credits from a Bachelor’s and Master’s programme cannot be combined.\n- **Additional funding queries:** The University of Vienna’s Grants and Scholarships page also directs students to the **Austrian Database for Scholarships and Research Grants**, federal aid for students and other forms of state funding, the **Austrian National Union of Students database**, and the **Chambers of Labour portal**, alongside the Office of the Studienpräses **Förderungsstipendium** (promotional scholarship under StudFG).\n\nThis guide provides general educational guidance, not Austrian statutory grant, tax, or immigration advice — confirm the active winter-semester call notice and § 4 StudFG equivalence rules directly on studienpraeses.univie.ac.at.',
        sourceUrls: [
          'https://studienpraeses.univie.ac.at/stipendien/',
          'https://studienpraeses.univie.ac.at/fileadmin/user_upload/studienpraeses/Notfall-Go-Live/2025_2026_306.pdf',
          'https://studieren.univie.ac.at/en/studying-and-learning/financial-matters/grants-and-scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How is the weighted grade average calculated for the University of Vienna Leistungsstipendium?',
        answerEn:
          'Each graded course’s numeric Austrian grade is multiplied by its ECTS value, summed across all graded exams in the reference study year (1 October–30 September), and divided by total graded ECTS, rounded to two decimal places; applicants must achieve 1.70 or better.',
      },
      {
        questionEn: 'Can Bachelor’s and Master’s credits completed in the same academic year be combined?',
        answerEn:
          'No. The University of Vienna explicitly states that achievements from Bachelor’s and Master’s programmes cannot be added together, even if you graduated from one and started the other during the same academic year, and an award can be granted in only one degree programme.',
      },
    ],
    relatedExamSlugs: [],
    relatedGuideSlugs: ['how-to-get-admission-in-university-of-vienna'],
    relatedCollegeSlugs: ['university-of-vienna'],
    sources: [
      {
        label: 'University of Vienna — Office of the Studienpräses Stipendien Hub (Leistungsstipendium & Förderungsstipendium)',
        url: 'https://studienpraeses.univie.ac.at/stipendien/',
      },
      {
        label: 'University of Vienna — Official Call No. 306 (14 Sep 2026): Leistungsstipendium 2025/26 Rules & Deadlines (PDF)',
        url: 'https://studienpraeses.univie.ac.at/fileadmin/user_upload/studienpraeses/Notfall-Go-Live/2025_2026_306.pdf',
      },
      {
        label: 'University of Vienna — Erläuterungen zur Vergabe von Leistungsstipendien (EUR 750–1,500 & Budget Overview, PDF)',
        url: 'https://studienpraeses.univie.ac.at/fileadmin/user_upload/studienpraeses/Notfall-Go-Live/Erlaeuterungen_Vergab_Leiststip_StudFG_09_2023.pdf',
      },
      {
        label: 'University of Vienna — Grants and Scholarships Overview',
        url: 'https://studieren.univie.ac.at/en/studying-and-learning/financial-matters/grants-and-scholarships/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'University of Vienna Leistungsstipendium StudFG EUR 750 1500',
      'University of Vienna merit scholarship 40 ECTS 1.70 GPA',
    ],
  },

  // ── 5. Middle East — BITS Pilani, Dubai Campus ──────────────────────────────
  {
    slug: 'bits-pilani-dubai-merit-scholarships-and-concessions-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'BITS Pilani Dubai Merit Scholarships & Concessions (2026–27)',
    descriptionEn:
      'BITS Pilani, Dubai Campus First Degree (B.E.) 2026–27 scholarships: up to 75% BITSAT or 50% Grade 12 tuition waivers, continuing CGPA awards & concessions.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'BITS Pilani, Dubai Campus (Dubai International Academic City, UAE)' },
      { label: 'Entry merit waivers', value: '10%–50% Year-1 tuition via Grade 12 aggregate; 25%–75% via BITSAT 2026/2025 score (>= 175)' },
      { label: 'Continuing & special', value: '10%–25% semester tuition (CGPA >= 8.0); up to 100% GCC/Arab Nationals; 25% sibling; 15% PwD; 20%–50% sports' },
      { label: 'Stacking & tuition', value: '50% max combined semester cap (unless stated); 2026–27 B.E. tuition AED 27,750/semester + 5% VAT' },
    ],
    sections: [
      {
        headingEn: 'AY 2026–27 First Degree (B.E.) entry scholarships by Grade 12 aggregate and BITSAT score',
        bodyEn:
          '**BITS Pilani, Dubai Campus (BPDC)** publishes structured **Academic Year 2026–27** first-year tuition-fee merit scholarships for admitted First Degree (**B.E.**) students based on either qualifying Grade 12 results or **BITSAT** performance.\n\n- **Merit in Grade 12 Qualifying Exam (first-year tuition waiver):** Board Topper (1st position in Grade 12) receives **50%**; overall aggregate **>= 95%** receives **40%**; **90%–94.9%** receives **25%**; **80%–89.9%** receives **15%**; and **70%–79.9%** receives **10%**. Aggregate is calculated across all subjects essential for passing and must compulsorily include English, Physics, Mathematics/Biology, and Chemistry/vocational subject.\n- **Merit in BITSAT (2026 or 2025 score, first-year tuition waiver):** Scores **> 260** qualify for **75%** of tuition fee; **216–259** qualify for **50%**; and **175–215** qualify for **25%**.\n- **2026–27 tuition baseline:** Published 2026–27 B.E. tuition is **AED 27,750 per semester** (First Semester and Second Semester, each payable in 2 installments, plus 5% VAT), alongside one-time admission fee AED 2,000, activity fee AED 1,200, refundable caution deposit AED 5,000, and Summer Semester PS 1 fee AED 6,000 (+ 5% VAT) after Year 2.',
        sourceUrls: ['https://www.bits-dubai.ac.ae/admissions/be/'],
      },
      {
        headingEn: 'Continuing CGPA awards, special concessions, and the 50% stacking cap',
        bodyEn:
          'Beyond first-year admission scholarships, BITS Pilani Dubai Campus offers ongoing academic and special tuition concessions across the normal eight-semester duration of the B.E. degree.\n\n- **Continuing Student Merit Scholarship:** Students achieving a previous-semester CGPA on a 10.00 scale of **> 9.00** receive **25%** off current-semester tuition, **8.50–8.99** receive **15%**, and **8.00–8.49** receive **10%**.\n- **Special concessions:** Meritorious **GCC/Arab Nationals** may receive up to **100%** tuition concession across 8 semesters (limited seats; requires maintaining at least **4.5 CGPA** on a 10.00 scale after Year 1); **siblings** enrolled concurrently receive a **25%** concession for the second child until the first graduates; **physically challenged students** meeting published criteria receive a **15%** concession throughout the programme; **Sports Excellence** offers **50%** (international championship medallist) or **20%** (international participant) in Year 1 and **20%** for continuing students winning three inter-university tournaments in a year; and sudden bereavement of the sole earning family member qualifies for a **100%** semester tuition waiver (and up to **75%** in subsequent semesters based on means and need).\n- **Adjustment, filing window & stacking cap:** All students pay specified admission fees upfront, with awarded scholarship amounts adjusted in subsequent fee payments. Applications for all scholarship and concession categories other than Grade 12 admission merit must be filed **within one month of registration** (late applications are not considered), and scholarships or concessions may be discontinued in disciplinary cases. Combining multiple scholarships/concessions is capped at **50% of that semester’s tuition fee** unless explicitly stated otherwise, and the institute’s decision is final.\n\nThis guide provides general educational guidance, not UAE financial or immigration advice — confirm active 2026–27/2027–28 scholarship notifications and DDA/DIAC student residence visa requirements directly on bits-dubai.ac.ae.',
        sourceUrls: ['https://www.bits-dubai.ac.ae/admissions/be/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can students combine multiple BITS Pilani Dubai scholarships in the same semester?',
        answerEn:
          'BITS Pilani Dubai Campus states that a student may avail more than one scholarship or concession unless otherwise mentioned, provided the total combined discount does not exceed 50% of that semester’s tuition fee.',
      },
      {
        questionEn: 'What CGPA is needed to continue earning a merit scholarship after Year 1 at BITS Pilani Dubai?',
        answerEn:
          'Continuing B.E. students with a previous-semester CGPA of 8.00–8.49 receive a 10% semester tuition waiver, 8.50–8.99 receive 15%, and above 9.00 receive 25% on a 10.00 scale.',
      },
    ],
    relatedExamSlugs: ['bitsat'],
    relatedGuideSlugs: ['how-to-get-admission-in-bits-pilani-dubai'],
    relatedCollegeSlugs: ['bits-pilani-dubai'],
    sources: [
      {
        label: 'BITS Pilani, Dubai Campus — First Degree (B.E.) AY 2026–27 Scholarships, Concessions & Fee Structure',
        url: 'https://www.bits-dubai.ac.ae/admissions/be/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'BITS Pilani Dubai Campus scholarship 2026 2027 BITSAT',
      'BITS Dubai B.E. tuition waiver CGPA sibling GCC concession',
    ],
  },

  // ── 6. Russia & CIS — KNRTU-KAI (Kazan) ─────────────────────────────────────
  {
    slug: 'knrtu-kai-state-academic-social-and-admission-scholarships-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'KNRTU-KAI State Academic & Admission Scholarships (2026–27)',
    descriptionEn:
      'KNRTU-KAI (Kazan) Order No. 1101-O monthly stipends (1 Sep 2026–31 Jan 2027): RUB 2,700–30,000 UG, RUB 4,100–14,000 social & postgraduate rates.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & city', value: 'Kazan National Research Technical University named after A.N. Tupolev — KAI (Kazan, Russia)' },
      { label: 'UG & first-year merit', value: 'RUB 2,700/mo standard; first-year score tiers RUB 2,700–15,000/mo & RUB 30,000/mo (300+ pts / Olympiad)' },
      { label: 'Social & doctoral', value: 'State social RUB 4,100/mo (increased Y1–Y2 RUB 14,000/mo); aspirantura RUB 11,000 (STEM) / RUB 4,600 (other)' },
      { label: 'Effective period', value: 'Order No. 1101-O (01.09.2026), effective 1 Sep 2026–31 Jan 2027 for full-time budget-funded students' },
    ],
    sections: [
      {
        headingEn: 'Monthly state academic and first-year admission-score stipends (Order No. 1101-O)',
        bodyEn:
          'Under **KNRTU-KAI Order No. 1101-O dated 1 September 2026** (published in the statutory sveden/grants disclosure following the Academic Council resolution of 26 August 2026), full-time students studying on federally budget-funded places receive structured monthly stipends for the period **1 September 2026 to 31 January 2027**.\n\n- **Standard higher-education state academic stipend:** **RUB 2,700 per month** for eligible full-time higher-education students.\n- **First-year bachelor’s and specialist admission-score tiers:** First-year budget-funded entrants receive monthly academic stipends scaled to total competitive admission points: up to **219 points** (**RUB 2,700**), **220–239 points** (**RUB 5,000**), **240–259 points** (**RUB 7,500**), **260–279 points** (**RUB 10,000**), **280–299 points** (**RUB 15,000**), and **Olympiad prizewinners or applicants scoring 300+ points** (**RUB 30,000 per month**).\n- **100-point EGE one-time university award:** Order No. 1101-O also authorised a one-time **RUB 100,000** September 2026 university-funded stipend for qualifying entrants who achieved 100 points in a single EGE subject.',
        sourceUrls: [
          'https://kai.ru/sveden/grants',
          'https://kai.ru/documents/10181/5650310/%D0%9F%D1%80%D0%B8%D0%BA%D0%B0%D0%B7+%E2%84%961101-%D0%9E%28119036%29+%D0%BE%D1%82+01.09.2026_+%D0%98%D0%BD%D1%8B%D0%B5+%D0%BE%D0%B1%D1%89%D0%B8%D0%B5+%D0%BF%D1%80%D0%B8%D0%BA%D0%B0%D0%B7%D1%8B_+%D0%9E%D0%B1+%D1%83%D1%82%D0%B2%D0%B5%D1%80%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B8+%D1%80%D0%B0%D0%B7%D0%BC%D0%B5%D1%80%D0%B0+%D1%81%D1%82%D0%B8%D0%BF%D0%B5%D0%BD%D0%B4%D0%B8%D0%B8+%D1%81+1.09.2026.pdf/2fc76e29-b0e8-44aa-9d65-29edd97efaff',
        ],
      },
      {
        headingEn: 'Social stipends, SPO, postgraduate (aspirantura) rates, and dormitory capacity',
        bodyEn:
          'Order No. 1101-O and the KNRTU-KAI sveden/grants disclosure set parallel monthly stipends for social-support categories, secondary vocational education (SPO), and doctoral (aspirantura) researchers on federal budget-funded full-time seats.\n\n- **State social stipends:** Standard higher-education state social stipend is **RUB 4,100 per month**. Eligible first- and second-year bachelor’s/specialist students earning Good or Excellent grades who fall under Article 36(5) of the Federal Law on Education (or students under age 20 with a sole parent holding Group I disability) receive an increased state social stipend of **RUB 14,000 per month** (inclusive of the base social stipend).\n- **Postgraduate (aspirantura) & SPO rates:** Full-time budget-funded postgraduate researchers receive **RUB 11,000 per month** in technical and natural-science fields and **RUB 4,600 per month** in other fields; full-time budget-funded SPO students receive **RUB 1,000** (academic) and **RUB 1,500** (social).\n- **Dormitory infrastructure:** KNRTU-KAI’s sveden/grants disclosure lists **8 student dormitories** (around 3,770–3,888 places across 1–4 bed rooms, including 24 rooms adapted for students with disabilities and separate family rooms), governed by annual accommodation fee orders.\n\nThis guide provides general educational guidance, not Russian financial or immigration advice — confirm active semester stipend orders, budget-quota eligibility for international applicants, and dormitory rates directly on kai.ru.',
        sourceUrls: [
          'https://kai.ru/sveden/grants',
          'https://kai.ru/documents/10181/5650310/%D0%9F%D1%80%D0%B8%D0%BA%D0%B0%D0%B7+%E2%84%961101-%D0%9E%28119036%29+%D0%BE%D1%82+01.09.2026_+%D0%98%D0%BD%D1%8B%D0%B5+%D0%BE%D0%B1%D1%89%D0%B8%D0%B5+%D0%BF%D1%80%D0%B8%D0%BA%D0%B0%D0%B7%D1%8B_+%D0%9E%D0%B1+%D1%83%D1%82%D0%B2%D0%B5%D1%80%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B8+%D1%80%D0%B0%D0%B7%D0%BC%D0%B5%D1%80%D0%B0+%D1%81%D1%82%D0%B8%D0%BF%D0%B5%D0%BD%D0%B4%D0%B8%D0%B8+%D1%81+1.09.2026.pdf/2fc76e29-b0e8-44aa-9d65-29edd97efaff',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Who receives the monthly stipends listed in KNRTU-KAI Order No. 1101-O?',
        answerEn:
          'Order No. 1101-O sets state academic, social, and postgraduate monthly stipends for students enrolled full-time on federally budget-funded places at KNRTU-KAI for the period 1 September 2026 to 31 January 2027 (contract/fee-paying students should confirm separate funding options directly on kai.ru).',
      },
      {
        questionEn: 'What is the monthly postgraduate (aspirantura) stipend at KNRTU-KAI for engineering and natural sciences?',
        answerEn:
          'Under Order No. 1101-O (effective 1 September 2026–31 January 2027), full-time budget-funded postgraduate researchers in technical and natural-science fields receive RUB 11,000 per month, compared to RUB 4,600 per month in other disciplines.',
      },
    ],
    relatedExamSlugs: ['ege-russia'],
    relatedGuideSlugs: ['knrtu-kai-kazan-admission-guide'],
    relatedCollegeSlugs: ['knrtu-kai'],
    sources: [
      {
        label: 'KNRTU-KAI — Statutory Scholarships, Student Support & Dormitories Disclosure (sveden/grants)',
        url: 'https://kai.ru/sveden/grants',
      },
      {
        label: 'KNRTU-KAI — Order No. 1101-O (01.09.2026): Stipend Rates Effective 1 Sep 2026–31 Jan 2027 (PDF)',
        url: 'https://kai.ru/documents/10181/5650310/%D0%9F%D1%80%D0%B8%D0%BA%D0%B0%D0%B7+%E2%84%961101-%D0%9E%28119036%29+%D0%BE%D1%82+01.09.2026_+%D0%98%D0%BD%D1%8B%D0%B5+%D0%BE%D0%B1%D1%89%D0%B8%D0%B5+%D0%BF%D1%80%D0%B8%D0%BA%D0%B0%D0%B7%D1%8B_+%D0%9E%D0%B1+%D1%83%D1%82%D0%B2%D0%B5%D1%80%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B8+%D1%80%D0%B0%D0%B7%D0%BC%D0%B5%D1%80%D0%B0+%D1%81%D1%82%D0%B8%D0%BF%D0%B5%D0%BD%D0%B4%D0%B8%D0%B8+%D1%81+1.09.2026.pdf/2fc76e29-b0e8-44aa-9d65-29edd97efaff',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'KNRTU KAI Kazan scholarship RUB 30000 Order 1101-O',
      'KNRTU KAI state academic social postgraduate stipend 2026 2027',
    ],
  },

  // ── 7. USA — University of Richmond ─────────────────────────────────────────
  {
    slug: 'university-of-richmond-richmond-and-presidential-scholars-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'University of Richmond Scholars & Presidential Scholarships',
    descriptionEn:
      'University of Richmond Scholars (25 full tuition, housing & food awards + USD 5,500 grant; Dec 1 deadline) and one-third-tuition Presidential Scholarships.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'University of Richmond (Richmond, Virginia, USA)' },
      { label: 'Richmond Scholars', value: '25 incoming awards: full tuition, housing & food (up to 8 semesters) + one-time USD 5,500 Enrichment Grant' },
      { label: 'Presidential Scholars', value: 'One-third tuition merit scholarship, renewable up to 8 consecutive full-time semesters' },
      { label: 'Application deadline', value: 'Submit complete admission application by December 1 (automatic; no separate scholarship form)' },
    ],
    sections: [
      {
        headingEn: 'Richmond Scholars Program: full tuition, housing, food, and USD 5,500 Enrichment Grant',
        bodyEn:
          'The **Richmond Scholars Program** is the **University of Richmond’s** flagship academic merit award, granted to **25 incoming first-year students** each year — covering **full tuition, housing, and food** (compared with published 2026–27 direct undergraduate costs of **USD 89,540**: USD 70,725 tuition, USD 8,705 housing, and USD 10,110 food) and renewable for up to **eight consecutive semesters** of full-time enrolment.\n\n- **Core programme benefits:** Alongside full tuition, housing, and food, Richmond Scholars receive priority course registration, guaranteed on-campus housing, faculty mentorship, Modlin Center for the Arts cultural ticket vouchers, dedicated Office of Scholars and Fellowships advising, and eligibility for a one-time **USD 5,500 Enrichment Grant**.\n- **Enrichment Grant rules:** Both Richmond Scholars and Oliver Hill Presidential Scholars may apply for up to **USD 5,500** to support a faculty-mentored academic or professional experience, submitting via the Student Success Portal by published deadlines (**October 15** for winter/spring disbursement in December; **March 15** for summer disbursement in May; **August 1** for fall/full-year disbursement in August) and filing a post-grant report.',
        sourceUrls: [
          'https://scholars.richmond.edu/prospective-scholars/index.html',
          'https://scholars.richmond.edu/current-scholars/enrichment-grant.html',
          'https://financialaid.richmond.edu/undergraduate/cost/index.html',
        ],
      },
      {
        headingEn: 'December 1 selection timeline and one-third-tuition Presidential Scholarships',
        bodyEn:
          'All first-year admission applicants who submit a complete admission application by **December 1** are automatically considered for the Richmond Scholars Program without a separate scholarship application.\n\n- **Richmond Scholars timeline & criteria:** Test scores are optional and not required for Richmond Scholars consideration (for candidates submitting scores, the October ACT and November SAT are the final accepted dates). Selection evaluates four broad criteria: academic achievement, engaged leadership, strong sense of purpose, and interest in a diverse and inclusive community. Finalists are notified in the **Spider Portal by February 1** (non-finalists are not individually notified; an announcement posts on scholars.richmond.edu), interview with a faculty committee via **Zoom in mid-February**, and receive final selection decisions by **March 1**.\n- **Presidential Scholarships:** Separate from the 25 Richmond Scholars awards, the University of Richmond awards merit-based **Presidential Scholarships** equal to **one-third tuition**, renewable for up to **eight consecutive semesters** of full-time enrolment. All admission applicants are automatically considered with no separate application required — confirm active admission deadlines (such as the December 1 merit consideration window) directly on scholars.richmond.edu.\n\nThis guide provides general educational guidance, not U.S. financial aid or F-1 immigration advice — confirm active deadlines, renewal policies, and cost-of-attendance figures directly on scholars.richmond.edu and financialaid.richmond.edu.',
        sourceUrls: [
          'https://scholars.richmond.edu/prospective-scholars/selection/index.html',
          'https://scholars.richmond.edu/prospective-scholars/presidential-scholars.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is a separate application required for the Richmond Scholars or Presidential Scholarship?',
        answerEn:
          'No. All first-year applicants who submit a complete admission application by December 1 are automatically considered for the Richmond Scholars Program, and all admission applicants are automatically considered for one-third-tuition Presidential Scholarships.',
      },
      {
        questionEn: 'Are SAT or ACT scores required to be selected as a Richmond Scholar?',
        answerEn:
          'No. The University of Richmond states that standardized test scores are optional and are not required for consideration for the Richmond Scholars Program (applicants who choose to submit scores must sit no later than the October ACT or November SAT).',
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedGuideSlugs: ['university-of-richmond-admission-guide'],
    relatedCollegeSlugs: ['university-of-richmond'],
    sources: [
      {
        label: 'University of Richmond — Prospective Richmond Scholars (25 Full Tuition, Housing & Food Awards)',
        url: 'https://scholars.richmond.edu/prospective-scholars/index.html',
      },
      {
        label: 'University of Richmond — Richmond Scholars Selection Timeline (Dec 1, Feb 1, Mid-Feb Zoom & Mar 1)',
        url: 'https://scholars.richmond.edu/prospective-scholars/selection/index.html',
      },
      {
        label: 'University of Richmond — Presidential Scholars (One-Third Tuition Renewable for 8 Semesters)',
        url: 'https://scholars.richmond.edu/prospective-scholars/presidential-scholars.html',
      },
      {
        label: 'University of Richmond — Scholar Enrichment Grants (Up to USD 5,500 & Deadlines)',
        url: 'https://scholars.richmond.edu/current-scholars/enrichment-grant.html',
      },
      {
        label: 'University of Richmond — Undergraduate Cost of Attendance 2026–27 (USD 70,725 Tuition / USD 89,540 Direct)',
        url: 'https://financialaid.richmond.edu/undergraduate/cost/index.html',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'University of Richmond Scholars full tuition housing food December 1',
      'University of Richmond Presidential Scholarship one third tuition',
    ],
  },

  // ── 8. East & Southeast Asia — Yokohama National University ─────────────────
  {
    slug: 'yokohama-national-university-tuition-waiver-and-scholarships-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'Yokohama National University Tuition Waiver & Scholarships',
    descriptionEn:
      'YNU privately financed graduate international Tuition Waiver (100%, 50%, or 30% off JPY 535,800/yr), AY 2026 windows, and university-recommended aid.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Yokohama National University (YNU, Yokohama, Japan)' },
      { label: 'Graduate tuition waiver', value: 'Full (100%), 50%, or 30% exemption (doctoral: full or 50%) off JPY 535,800/yr tuition' },
      { label: 'UG eligibility rule', value: 'Undergraduate international students are NOT eligible for the tuition waiver (apply via YNU Scholarship registration)' },
      { label: 'AY 2026 windows', value: 'Spring Apr 3–14, 2026 (results Jul 24); Fall Oct 1–14, 2026 (results Dec 17) via on-campus SIS' },
    ],
    sections: [
      {
        headingEn: 'Privately financed graduate international Tuition Waiver Program (100%, 50%, or 30%)',
        bodyEn:
          '**Yokohama National University (YNU)** operates a merit-based **Tuition Waiver Program** for privately financed international **graduate** students holding a Student (Study) visa, awarded after admission through an internal academic-performance screening.\n\n- **Exemption tiers & tuition baseline:** Successful graduate applicants receive a **full (100%), half (50%), or 30% tuition exemption** (**full or half waiver** for doctoral programmes) applied against YNU’s published annual tuition of **JPY 535,800/year** (JPY 267,900 per Spring and Fall semester; separate one-time admission fee **JPY 282,000**).\n- **Important undergraduate exclusion:** YNU explicitly states that **undergraduate international students are not eligible for the tuition waiver** and cannot apply; undergraduates seeking YNU’s own **Yokohama National University Academic Exchange Promotion Program (YNU Scholarship)** instead register for **University-Recommended Scholarships**.\n- **AY 2026 application & results timetable:** Deadlines are strictly enforced with no late submissions accepted: **AY 2026 Spring Semester** ran **3–14 April 2026 (5:00 PM)** with results released **24 July 2026**, and **AY 2026 Fall Semester** ran **1–14 October 2026 (5:00 PM)** with results released **17 December 2026**. Screening results are viewed on the Student Information System while connected to on-campus YNU Wi-Fi (off-campus access is not permitted), and applicants must still register their bank account for automatic direct debit (tuition is not debited before screening results are announced).',
        sourceUrls: [
          'https://global.ynu.ac.jp/en/support/tuition_scholarship/',
          'https://www.ynu.ac.jp/english/student/tuition/fees/',
        ],
      },
      {
        headingEn: 'University-recommended scholarships, MEXT, JICA, World Bank, and CSC-YNU routes',
        bodyEn:
          'Across its international cohorts, YNU reports that roughly **20% of privately financed international students** receive some form of scholarship aid each year, mostly through post-enrolment applications.\n\n- **Two post-enrolment scholarship channels:** Privately financed students may register their profile for **University-Recommended Scholarships** (internal screening for external foundations and the YNU Academic Exchange Promotion Program) or apply directly to **Direct Application Scholarships**.\n- **External & government-sponsored pathways:** YNU also accepts scholars funded through **Japanese Government (MEXT) Scholarships** (Research, Teacher Training, Undergraduate, and Japanese Studies Students via Embassy or University Recommendation), **JICA** (Master’s and Doctoral), **World Bank** (Master’s), the **CSC-YNU Joint Scholarship Program**, and foreign government sponsorships.\n\nThis guide provides general educational guidance, not Japanese financial or immigration advice — confirm active semester waiver guidelines, bank-debit dates, and Japanese Student visa rules directly on global.ynu.ac.jp and ynu.ac.jp.',
        sourceUrls: [
          'https://global.ynu.ac.jp/en/admissions/scholarship-programs-outline/',
          'https://global.ynu.ac.jp/en/support/tuition_scholarship/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international undergraduate students apply for YNU’s Tuition Waiver Program?',
        answerEn:
          'No. YNU’s Tuition Waiver and Scholarship page explicitly states that undergraduate international students are not eligible for the tuition waiver; undergraduates interested in the YNU Academic Exchange Promotion Program (YNU Scholarship) must register for university-recommended scholarships instead.',
      },
      {
        questionEn: 'Do YNU tuition waiver applicants still need to set up automatic bank debit?',
        answerEn:
          'Yes. YNU’s tuition fees page states that students applying for tuition waivers or deferrals must still complete automatic debit registration, though tuition is not debited before the screening results are announced.',
      },
    ],
    relatedExamSlugs: [],
    relatedGuideSlugs: ['yokohama-national-university-admission-guide'],
    relatedCollegeSlugs: ['yokohama-national-university'],
    sources: [
      {
        label: 'YNU — Tuition Waiver and Scholarship (Graduate 100%/50%/30%, UG Exclusion & AY 2026 Deadlines)',
        url: 'https://global.ynu.ac.jp/en/support/tuition_scholarship/',
      },
      {
        label: 'YNU — Scholarship Programs and Financial Aid Outline (MEXT, JICA, World Bank, CSC-YNU & 20% Aid Rate)',
        url: 'https://global.ynu.ac.jp/en/admissions/scholarship-programs-outline/',
      },
      {
        label: 'YNU — Admission & Tuition Fees (JPY 535,800/Year, Direct Debit & Waiver Procedure)',
        url: 'https://www.ynu.ac.jp/english/student/tuition/fees/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Yokohama National University tuition waiver 100 50 30 percent',
      'YNU international graduate scholarship JPY 535800',
    ],
  },

  // ── 9. India — JIIT Noida ───────────────────────────────────────────────────
  {
    slug: 'jiit-noida-fee-waiver-scholarship-and-mtech-ta-scheme-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'JIIT Noida Fee Waiver Scholarships & M.Tech TA (2027–28)',
    descriptionEn:
      'JIIT Noida AY 2027–28 Fee Waiver Scholarships (10%–100% via JEE Main AIR / 10+2), MBA/MCA/B.Sc./M.Sc. waivers, Girl Students 50% award & M.Tech TA.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Jaypee Institute of Information Technology (JIIT), Noida (Uttar Pradesh, India)' },
      { label: 'UG entry waivers', value: '10%–100% tuition waiver via JEE Main AIR (<= 30,000) or 10+2 aggregate (>= 95%); max 200 awards' },
      { label: 'PG & Girl Students', value: 'B.Sc./M.Sc./MCA 20%–50%; MBA 15%–50% (60 awards); M.Tech TA INR 15,000/mo; B.Tech Girl Students 50%' },
      { label: 'Continuation rule', value: 'UG renewal: CGPA >= 9.75 (50%), 9.50–<9.75 (25%), 9.00–<9.50 (10%) every semester; permanent forfeiture if missed' },
    ],
    sections: [
      {
        headingEn: 'AY 2027–28 undergraduate JEE Main / 10+2 Fee Waiver tiers and strict renewal rules',
        bodyEn:
          '**Jaypee Institute of Information Technology (JIIT), Noida** publishes an **Academic Year 2027–28 Fee Waiver Scholarship Scheme** covering up to **200 undergraduate scholarships** at admission against published Year-1 annual fees (for example, INR 417,000 for B.Tech / Integrated M.Tech, INR 264,000 for BBA / B.Com., and INR 196,000 for B.Sc. / BCA).\n\n- **JEE Main AIR tiers (B.Tech & Integrated M.Tech):** AIR up to **15,000** receives **100%** waiver; **15,001–20,000** receives **50%**; **20,001–25,000** receives **25%**; and **25,001–30,000** receives **10%**.\n- **10+2 Aggregate tiers (5 subjects — B.Tech, BBA, BCA, B.Com., BA & Integrated M.Tech):** **100%** aggregate receives **100%** waiver; **97.5% to < 100%** receives **50%**; and **95.0% to < 97.5%** receives **10%**.\n- **Strict semester-by-semester continuation:** First-year recipients must meet all continuation conditions in **every semester**: CGPA **>= 9.75** continues at **50%**, **9.50 to < 9.75** at **25%**, and **9.00 to < 9.50** at **10%**, with **no backlogs** in the semester considered, **no attendance debarment**, and **no disciplinary award**. JIIT specifies that failing any condition in any semester permanently ends scholarship entitlement even if conditions are met in a later semester.',
        sourceUrls: [
          'https://www.jiit.ac.in/prospective-student/admission/scholarships',
          'https://www.jiit.ac.in/prospective-student/admission/fee-structure',
        ],
      },
      {
        headingEn: 'B.Sc./M.Sc./MCA/MBA merit waivers, M.Tech Teaching Assistantship, and Girl Students scheme',
        bodyEn:
          'Beyond flagship JEE/10+2 undergraduate waivers, JIIT Noida’s AY 2027–28 scheme covers postgraduate programmes, M.Tech teaching assistantships, and targeted B.Tech support.\n\n- **B.Sc., M.Sc., and MCA merit waivers:** Qualifying CGPA or equivalent percentage awards **20%** (7.50–7.99), **30%** (8.00–8.49), **40%** (8.50–8.99), and **50%** (>= 9.00), capped at **10** scholarships for MCA and **50% of approved intake (max 10 per branch)** for M.Sc. and B.Sc. (fresh departmental merit list prepared each semester).\n- **MBA merit waivers (60 awards):** Qualifying CGPA or CAT percentile tiers award **15%** (CGPA 6.00–7.49, Jaypee Higher Education System [JHES] students only), **20%** (CGPA 7.50–7.99 / CAT 60.00–70.00), **30%** (8.00–8.49 / 70.01–80.00), **40%** (8.50–8.99 / 80.01–90.00), and **50%** (>= 9.00 / >= 90.01).\n- **M.Tech Teaching Assistantship (INR 15,000/month):** Awarded to **GATE-qualified** M.Tech entrants and to non-GATE entrants with **CGPA >= 7.5** (or equivalent) at admission (initial award for Semester 1; continuation requires **CGPA >= 7.5** in the preceding semester; Integrated M.Tech students are eligible in Year 5 at CGPA >= 7.5).\n- **Scholarship to Girl Students (B.Tech only):** **50% tuition fee waiver** for the minimum degree duration for **two girl students per B.Tech course** by admission merit (one via JEE AIR and one via 10+2 where both modes apply, else 10+2) whose parents’ total income from all sources is **<= INR 8 lakh per annum** (supported by a valid Income Certificate issued by State Authorities only), subject to maintaining a minimum **CGPA >= 7.50** in every semester for continuation.\n\nThis guide provides general educational guidance, not Indian financial or tax advice — confirm active AY 2027–28 scholarship circulars and fee schedules directly on jiit.ac.in.',
        sourceUrls: [
          'https://www.jiit.ac.in/prospective-student/admission/scholarships',
          'https://www.jiit.ac.in/prospective-student/admission/fee-structure',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can a JIIT Noida student regain the undergraduate Fee Waiver Scholarship if their CGPA drops for one semester?',
        answerEn:
          'No. JIIT Noida explicitly states that if a student fails to meet any continuation condition (CGPA tier, zero backlogs, no attendance debarment, and no disciplinary award) in any semester, they will not be entitled to the scholarship again even if they qualify in a later semester.',
      },
      {
        questionEn: 'What is the monthly stipend for the JIIT Noida M.Tech Teaching Assistantship?',
        answerEn:
          'JIIT Noida publishes a Teaching Assistantship of INR 15,000 per month for GATE-qualified M.Tech students and for other M.Tech entrants holding a qualifying CGPA of at least 7.5 (renewed each semester with CGPA >= 7.5; Integrated M.Tech students qualify in Year 5).',
      },
    ],
    relatedExamSlugs: ['jee-main', 'cat', 'gate'],
    relatedGuideSlugs: ['jiit-noida-admission-guide'],
    relatedCollegeSlugs: ['jiit-noida'],
    sources: [
      {
        label: 'JIIT Noida — Scholarships: Academic Year 2027–28 (Fee Waiver, M.Tech TA & Girl Students Scheme)',
        url: 'https://www.jiit.ac.in/prospective-student/admission/scholarships',
      },
      {
        label: 'JIIT Noida — Fee Structure: Academic Year 2027–28 (Annual INR Tuition & Development Fees)',
        url: 'https://www.jiit.ac.in/prospective-student/admission/fee-structure',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'JIIT Noida scholarship 2027 28 JEE Main AIR fee waiver',
      'JIIT Noida M.Tech Teaching Assistantship INR 15000 Girl Students scholarship',
    ],
  },
];

const WAVE35A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-swansea-university': [
    'swansea-university-international-excellence-scholarships-and-bursaries-guide',
  ],
  'university-of-regina-admission-guide': [
    'university-of-regina-international-entrance-scholarship-and-bursary-guide',
  ],
  'federation-university-australia-admission-guide': [
    'federation-university-australia-automatic-international-scholarships-guide',
  ],
  'how-to-get-admission-in-university-of-vienna': [
    'university-of-vienna-studfg-merit-scholarship-leistungsstipendium-guide',
  ],
  'how-to-get-admission-in-bits-pilani-dubai': [
    'bits-pilani-dubai-merit-scholarships-and-concessions-guide',
  ],
  'knrtu-kai-kazan-admission-guide': [
    'knrtu-kai-state-academic-social-and-admission-scholarships-guide',
  ],
  'university-of-richmond-admission-guide': [
    'university-of-richmond-richmond-and-presidential-scholars-guide',
  ],
  'yokohama-national-university-admission-guide': [
    'yokohama-national-university-tuition-waiver-and-scholarships-guide',
  ],
  'jiit-noida-admission-guide': [
    'jiit-noida-fee-waiver-scholarship-and-mtech-ta-scheme-guide',
  ],
};

export function applyWave35AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE35A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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
    ...(guide.lastVerified && guide.lastVerified < '2026-12-16'
      ? { contentUpdated: '2026-12-16' }
      : {}),
  };
}
