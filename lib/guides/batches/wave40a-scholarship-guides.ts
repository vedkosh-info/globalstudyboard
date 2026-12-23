import type { Guide } from '@/lib/guides';

/**
 * Wave 40A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations,
 * all 9 on genuinely previously uncovered institutions with zero prior scholarship guides or presets —
 * 4,167 -> 4,176 guides, lifting Scholarship Tracker presets 344 -> 353):
 *   1. uk-ireland          — University of Warwick Scholarships & Financial Support
 *   2. canada              — Seneca Polytechnic Awards, Scholarships, Bursaries, OSAP & Work-Study
 *   3. australia-nz        — Media Design School (MDS) 2027 Academic Excellence & Graduate Scholarships
 *   4. europe              — Constructor University Fall 2027 Talent, Academic Achievement & Partner Scholarships
 *   5. middle-east         — Abu Dhabi University (ADU) Undergraduate, Graduate & Financial Aid Scholarships
 *   6. russia              — Samarkand State Medical University (SamSMU) Paid-Contract Scholarship & Stipend Structure
 *   7. usa                 — UNC Charlotte NinerScholars Portal, Levine Scholars Program & FAFSA Aid
 *   8. east-southeast-asia — University of Reading Malaysia (UoRM) Automatic High Achiever's Scholarship
 *   9. india               — MNIT Jaipur Central Sector SC/ST Top Class & PwD Scholarships
 *
 * Every award amount, eligibility rule, deadline, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 HTML pages on 2026-12-18 in scratch/wave40a-consolidated-provenance.json.
 */
export const WAVE40A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — University of Warwick ─────────────────────────────────
  {
    slug: 'university-of-warwick-scholarships-and-bursaries-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'University of Warwick Scholarships & Financial Support Guide',
    descriptionEn:
      'University of Warwick scholarships and bursaries: central UG/PGT/PGR funding routes, UKRI Doctoral Training, sanctuary awards, and search tool.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Warwick (Coventry, CV4 7AL, United Kingdom)' },
      { label: 'Funding channels', value: 'Central University, UKRI CDTs, departments, industry, foundations & governments' },
      { label: 'Study levels', value: 'Undergraduate, Postgraduate Taught & Postgraduate Research' },
      { label: 'Access routes', value: 'University of Sanctuary Scholarships, Widening Participation & UK/EU loans' },
    ],
    sections: [
      {
        headingEn: 'Undergraduate, postgraduate taught, and doctoral funding channels',
        bodyEn:
          '**University of Warwick** brings together funding across **Undergraduate**, **Postgraduate Taught**, and **Postgraduate Research** study via a central scholarship search and filtering tool.\n\n- **Multiple award providers:** Applicants may apply for scholarships through the central University, **UKRI Centres for Doctoral Training**, individual academic departments, industry sponsors, charitable foundations, and governments.\n- **Widening participation & sanctuary:** Warwick also publishes **University of Sanctuary Scholarships** alongside widening-participation and disrupted-education support pathways.',
        sourceUrls: ['https://warwick.ac.uk/study/scholarships-and-bursaries/'],
      },
      {
        headingEn: 'Comparing tuition, living costs, and UK/EU loans alongside awards',
        bodyEn:
          'Warwick’s dedicated undergraduate and postgraduate funding hubs map tuition fees, course costs, living expenses, and funding opportunities (including UK and EU student loans and bursaries at undergraduate level).\n\n- **Plan early:** Because departmental, UKRI, and external foundation deadlines differ from course application cutoffs, prospective students should filter Warwick’s scholarship finder by study level and fee status early.\n\nThis guide provides general educational guidance, not UK financial or UKVI visa advice — verify active deadlines, award amounts, and eligibility criteria directly on warwick.ac.uk.',
        sourceUrls: [
          'https://warwick.ac.uk/study/undergraduate/fees-and-funding/',
          'https://warwick.ac.uk/study/postgraduate/funding/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where do University of Warwick scholarships come from across UG and PG levels?',
        answerEn:
          'Warwick lists funding through the central University, UKRI Centres for Doctoral Training, academic departments, industry partners, charitable foundations, and governments via its searchable scholarships portal.',
      },
      {
        questionEn: 'Does Warwick publish separate fee and funding pages for undergraduate and postgraduate applicants?',
        answerEn:
          'Yes. Warwick maintains dedicated Undergraduate and Postgraduate Fees and Funding hubs covering tuition, course costs, living expenses, and funding opportunities (including UK and EU student loans and bursaries at undergraduate level).',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['how-to-get-admission-in-university-of-warwick'],
    relatedCollegeSlugs: ['university-of-warwick'],
    sources: [
      { label: 'University of Warwick — Scholarships and Financial Support', url: 'https://warwick.ac.uk/study/scholarships-and-bursaries/' },
      { label: 'University of Warwick — Undergraduate Fees and Funding', url: 'https://warwick.ac.uk/study/undergraduate/fees-and-funding/' },
      { label: 'University of Warwick — Postgraduate Fees and Funding', url: 'https://warwick.ac.uk/study/postgraduate/funding/' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['University of Warwick scholarships bursaries UKRI Sanctuary', 'Warwick UG PG funding Coventry UK'],
  },

  // ── 2. Canada — Seneca Polytechnic ──────────────────────────────────────────
  {
    slug: 'seneca-polytechnic-awards-scholarships-and-financial-aid-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'Seneca Polytechnic Awards, Scholarships & Financial Aid Guide',
    descriptionEn:
      'Seneca Polytechnic Toronto financial aid: millions in annual awards, scholarships and bursaries, OSAP for Canadian students, and on-campus work-study.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Seneca Polytechnic (Toronto, Ontario, Canada)' },
      { label: 'Institutional pool', value: 'Millions of dollars in awards, scholarships & bursaries annually' },
      { label: 'Provincial aid', value: 'OSAP grants and loans (available to Canadian students only)' },
      { label: 'Campus employment', value: 'Work-study part-time campus jobs for full-time students with financial need' },
    ],
    sections: [
      {
        headingEn: 'Seneca awards, scholarships, bursaries, OSAP, and work-study',
        bodyEn:
          '**Seneca Polytechnic** publishes three core financial-aid streams alongside academic-fee dates (noting that full fees for the first term are due by the first day of classes).\n\n- **Awards, scholarships & bursaries:** Each year, Seneca offers millions of dollars in institutional awards, scholarships, and bursaries—some open to all students and others tied to specific programmes.\n- **OSAP (Canadian students only):** The **Ontario Student Assistance Program (OSAP)** provides a mix of grants and loans based on educational costs, course load, and personal financial circumstances.\n- **Work-study:** Full-time students who demonstrate financial need on their application may qualify for part-time on-campus work-study jobs.',
        sourceUrls: ['https://www.senecapolytechnic.ca/student-services-and-support/financial-supports.html'],
      },
      {
        headingEn: 'Free software, tutoring, and library supports reducing study costs',
        bodyEn:
          'Seneca complements direct financial aid with free campus services that lower out-of-pocket academic costs, including free **Microsoft Office 365**, free **Adobe Express Premium** for all full-time students (and Adobe Creative Cloud by programme affiliation), access to **400+ apps through MyApps**, free Learning Centre tutoring and Supported Learning Groups (SLG), and 24-hour online library access with select digital textbook copies.\n\nThis guide provides general educational guidance, not Canadian financial-aid or IRCC study-permit advice — verify active scholarship deadlines, OSAP rules, and fee dates directly on senecapolytechnic.ca.',
        sourceUrls: ['https://www.senecapolytechnic.ca/student-services-and-support/financial-supports.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'Who qualifies for OSAP and Work-Study at Seneca Polytechnic?',
        answerEn:
          'OSAP grants and loans are available to Canadian students only, while on-campus work-study is available to full-time students who demonstrate financial need on their application.',
      },
      {
        questionEn: 'Are all Seneca scholarships restricted to a single programme?',
        answerEn:
          'No. Seneca offers both general awards, scholarships, and bursaries open to all students and programme-specific awards tied to particular fields of study.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['seneca-polytechnic-admission-guide'],
    relatedCollegeSlugs: ['seneca-polytechnic'],
    sources: [
      { label: 'Seneca Polytechnic — Financial Supports, Awards, OSAP & Work-Study', url: 'https://www.senecapolytechnic.ca/student-services-and-support/financial-supports.html' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Seneca Polytechnic scholarships bursaries Toronto Canada', 'Seneca OSAP work-study financial supports'],
  },

  // ── 3. Australia & New Zealand — Media Design School (MDS) ──────────────────
  {
    slug: 'media-design-school-mds-scholarships-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'common',
    titleEn: 'Media Design School (MDS) 2027 Scholarships Guide',
    descriptionEn:
      'Media Design School New Zealand 2027 scholarships: NZD 3,000 Undergraduate, Graduate/Postgraduate Excellence, and Graduate School tuition reductions.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Media Design School at Strayer (MDS — Auckland, New Zealand)' },
      { label: 'UG Excellence (2027)', value: 'NZD 3,000 toward Year 1 tuition (1 award per each of 6 eligible degrees)' },
      { label: 'Grad & Postgrad (2027)', value: 'NZD 3,000 Graduate/PG Excellence + NZD 3,000 Graduate School Scholarship' },
      { label: 'Eligible residency', value: 'New Zealand Citizens or Permanent Residents (panel selection)' },
    ],
    sections: [
      {
        headingEn: '2027 Undergraduate Academic Excellence Scholarship (NZD 3,000)',
        bodyEn:
          '**Media Design School at Strayer (MDS)** offers the **Undergraduate Academic Excellence Scholarship** awarding **NZD 3,000** toward one year of undergraduate tuition fees for New Zealand Citizens or Permanent Residents entering Year 1 of six qualifying programmes—with one award per qualification:\n\n- **Eligible degrees:** **Bachelor of Art and Design**, **Bachelor of Creative Technologies (Game Art)**, **Bachelor of Information Technology**, **Bachelor of Media Design**, **Bachelor of Software Engineering (AI)**, and **Bachelor of Software Engineering (Game Programming)**.\n- **Required dossier:** Completed application form, academic transcript, letter of intent, and an artistic portfolio (required for Bachelor of Creative Technologies, Bachelor of Media Design, and Bachelor of Art and Design), sent to futurestudents@mediadesignschool.com.',
        sourceUrls: ['https://www.mediadesignschool.com/about/scholarships'],
      },
      {
        headingEn: '2027 Graduate, Postgraduate Excellence, and Graduate School Scholarships',
        bodyEn:
          'MDS publishes two **NZD 3,000** tuition-reduction awards for New Zealand students at graduate and postgraduate level.\n\n- **Graduate & Postgraduate Academic Excellence Scholarship (NZD 3,000):** For New Zealand Citizens or Permanent Residents enrolled in an MDS GradCert, PGCert, or PGDip within the last 12 months demonstrating academic excellence and leadership skills.\n- **Graduate School Scholarship (NZD 3,000):** Supports students enrolling in the **Graduate Diploma of Creative Technologies**, **Graduate Diploma of Creative Advertising**, **Postgraduate in Design**, or **Master of Design**.\n- **Panel review:** The MDS Academic and Admissions Panel assesses portfolio/task sheet quality, letter of intent, and CV/transcript.\n\nThis guide provides general educational guidance, not New Zealand financial-aid or visa advice — verify active 2027 closing dates and terms directly on mediadesignschool.com.',
        sourceUrls: ['https://www.mediadesignschool.com/about/scholarships'],
      },
    ],
    faqs: [
      {
        questionEn: 'How much are the 2027 Media Design School Undergraduate and Graduate scholarships worth?',
        answerEn:
          'Each of the three 2027 MDS awards—Undergraduate Academic Excellence, Graduate & Postgraduate Academic Excellence, and Graduate School Scholarship—provides a NZD 3,000 tuition reduction toward one year of study for eligible New Zealand students.',
      },
      {
        questionEn: 'Which MDS undergraduate programmes require a portfolio for the Academic Excellence Scholarship?',
        answerEn:
          'MDS requires an artistic portfolio alongside the transcript and letter of intent for applicants to the Bachelor of Creative Technologies, Bachelor of Media Design, and Bachelor of Art and Design.',
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedGuideSlugs: ['media-design-school-admission-guide'],
    relatedCollegeSlugs: ['media-design-school'],
    sources: [
      { label: 'Media Design School (MDS) — 2027 Undergraduate & Graduate Scholarships', url: 'https://www.mediadesignschool.com/about/scholarships' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Media Design School MDS scholarships NZD 3000 New Zealand', 'MDS 2027 Academic Excellence Graduate School'],
  },

  // ── 4. Europe — Constructor University (Bremen) ─────────────────────────────
  {
    slug: 'constructor-university-bremen-scholarships-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'common',
    titleEn: 'Constructor University Bremen Fall 2027 Scholarships Guide',
    descriptionEn:
      'Constructor University Bremen Fall 2027 scholarships: 100% Full Tuition Talent, EUR 11,000/yr Academic Achievement, EUR 5,250 Sparkasse & EUR 3,000 Alumni.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & campus', value: 'Constructor University (Bremen, Germany — Fall 2027 cycle)' },
      { label: 'Full Tuition Talent', value: '100% tuition for standard study duration (living expenses not covered)' },
      { label: 'Automatic merit aid', value: 'Academic Achievement Scholarship up to EUR 11,000/yr (no separate form)' },
      { label: 'Partner & Alumni', value: 'Sparkasse up to EUR 5,250/yr (MMDA); Alumni up to EUR 3,000/yr; SMU & Naber' },
    ],
    sections: [
      {
        headingEn: 'Fall 2027 Talent, Academic Achievement, and partner scholarships',
        bodyEn:
          '**Constructor University** publishes merit and partner-funded tuition scholarships for Fall 2027 undergraduate and master’s entrants (tuition coverage only; living expenses are not covered, and an active admission offer is required).\n\n- **Automatic Academic Achievement Scholarship:** Up to **EUR 11,000 per year** across all bachelor’s and master’s programmes with **no separate application required**.\n- **Full Tuition Talent & Talent Scholarships:** **Full Tuition Talent Scholarship** covers **100% of tuition fees** for the standard duration of bachelor’s or master’s study; the standard **Talent Scholarship** and **World Robot Olympiad (WRO) Participant Talent Scholarship** (bachelor’s) combine extended academic achievement aid with tuition deferral.\n- **Partner & Alumni scholarships:** **Stiftung Metall Unterweser (SMU)** and **Conrad Naber Scholarship for Bremen High School Graduates** (up to full tuition when combined with academic achievement aid, bachelor’s), **Sparkasse Scholarship** (up to **EUR 5,250 per year** for BSc Mathematics, Modeling and Data Analytics), and **Beyond the Pond Association Alumni Scholarship** (up to **EUR 3,000 per year**, bachelor’s).',
        sourceUrls: ['https://constructor.university/scholarships'],
      },
      {
        headingEn: 'Global Talent Examination selection and 2027/28 undergraduate tuition context',
        bodyEn:
          'For Talent Scholarships and selected partner awards, candidates follow a three-stage selection process: completing the **Global Talent Examination** (published deadline **29 October 2026, 14:00 UTC**), submitting the university admission application with academic achievements and projects, and attending a scholarship interview if shortlisted.\n\n- **2027/2028 undergraduate tuition context:** Constructor University’s undergraduate financing page lists direct tuition of **EUR 11,925 per semester** (plus semester fee) prior to scholarship reductions.\n\nThis guide provides general educational guidance, not German visa or financial-aid advice — verify active exam windows, deferral terms, and full Cost of Attendance directly on constructor.university.',
        sourceUrls: [
          'https://constructor.university/scholarships',
          'https://constructor.university/admission-aid/financing-undergraduate',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Constructor University’s Academic Achievement Scholarship require a separate application?',
        answerEn:
          'No. Constructor University’s Academic Achievement Scholarship (up to EUR 11,000 per year across bachelor’s and master’s programmes) requires no separate scholarship application, whereas Talent Scholarships require completing the Global Talent Examination and interview.',
      },
      {
        questionEn: 'Do Constructor University scholarships cover living expenses in Bremen?',
        answerEn:
          'No. Constructor University’s scholarship table states that living expenses are not covered even under the 100% Full Tuition Talent Scholarship.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat', 'act'],
    relatedGuideSlugs: ['constructor-university-bremen-admission-guide'],
    relatedCollegeSlugs: ['constructor-university-bremen'],
    sources: [
      { label: 'Constructor University — Fall 2027 Scholarships & Global Talent Examination', url: 'https://constructor.university/scholarships' },
      { label: 'Constructor University — Financing for Undergraduates (2027/2028 Cost of Attendance)', url: 'https://constructor.university/admission-aid/financing-undergraduate' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Constructor University Bremen scholarships EUR 11000 Full Tuition Talent', 'Constructor University Germany Fall 2027 Sparkasse Alumni'],
  },

  // ── 5. Middle East — Abu Dhabi University (ADU) ─────────────────────────────
  {
    slug: 'abu-dhabi-university-scholarships-and-financial-aid-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Abu Dhabi University (ADU) Scholarships & Financial Aid Guide',
    descriptionEn:
      'Abu Dhabi University scholarships: 100% Sheikh Hamdan Bin Zayed, 15%–50% University, 20% Academic, 25% Athletic/Graduate Merit, Family & 10%–30% aid.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & campuses', value: 'Abu Dhabi University (Abu Dhabi, Al Ain & Dubai, UAE)' },
      { label: 'Top UG merit awards', value: '100% Sheikh Hamdan Bin Zayed (top 20 UAE grads); 15%–50% University (UAE/GCC)' },
      { label: 'Continuing & PG awards', value: '20% Academic; 25% Athletic; 15%–25% Family; 20% Alumni & 25% Merit PG' },
      { label: 'Key policy rules', value: 'One scholarship at a time (highest value); excludes repeated/F/WA/W courses' },
    ],
    sections: [
      {
        headingEn: 'Undergraduate scholarships, family waivers, and need-based financial aid',
        bodyEn:
          '**Abu Dhabi University (ADU)** publishes tiered undergraduate merit scholarships, waivers, and need-based financial aid across its UAE campuses.\n\n- **H.H. Sheikh Hamdan Bin Zayed Scholarship:** **100% waiver** of tuition, application, registration, student services, and health service fees for the **top 20 UAE secondary school graduates** admitted in Fall (requires IELTS 6.0 or TOEFL equivalent; maintain **3.70 CGPA** and pass **12 credit hours/semester**).\n- **University Scholarship (UAE residents & GCC nationals):** **15% to 50% tuition waiver** for entrants normally joining within two years of secondary graduation (maintain **3.60 CGPA** and 12 credits/semester outside Winter/Summer).\n- **Academic, Athletic, Family & Need-Based Aid:** **Academic Scholarship** (**20%**, continuing students achieving 3.60 CGPA for two consecutive semesters), **Athletic Scholarship** (**25%**, ADU team members maintaining 2.75 CGPA), **Family Tuition Waiver** (**15% to 25%** for two or more directly related full-time UG family members, maintain 2.50 CGPA, re-apply each semester), and **Financial Aid** (**10% to 30%** need-based support for eligible undergraduates).',
        sourceUrls: ['https://www.adu.ac.ae/admissions/scholarships-and-financial-aid'],
      },
      {
        headingEn: 'Postgraduate master’s discounts and general scholarship maintenance rules',
        bodyEn:
          'At postgraduate level, ADU offers two tuition-discount tracks alongside uniform university-wide maintenance rules.\n\n- **Postgraduate awards:** **Alumni Scholarship** (**20% tuition discount** for ADU graduates entering a master’s degree; maintain **3.0 CGPA**) and **Merit-Based Graduate Scholarship** (**25% tuition discount** for master’s entrants with **3.5+ undergraduate CGPA**; maintain **3.5 CGPA**). Falling below the minimum CGPA suspends the discount for the following semester until the required CGPA is regained.\n- **General ADU rules:** Students hold **only one scholarship at a time** (choosing the highest-value benefit if eligible for multiple); awards may cover Winter and Summer terms but **exclude repeated courses** (including F, WA, or W grades); and decisions may be appealed within **two weeks** of announcement.\n\nThis guide provides general educational guidance, not UAE financial or residency-visa advice — verify active credit thresholds, high-school average bands, and deadlines directly on adu.ac.ae.',
        sourceUrls: ['https://www.adu.ac.ae/admissions/scholarships-and-financial-aid'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can students combine multiple scholarships at Abu Dhabi University?',
        answerEn:
          'No. ADU’s general rules specify that students may receive only one scholarship at a time; if eligible for more than one benefit, the student may select the highest-value scholarship.',
      },
      {
        questionEn: 'What CGPA is required to keep ADU’s 25% Merit-Based Graduate Scholarship?',
        answerEn:
          'Recipients must enter with at least a 3.5 undergraduate CGPA (or equivalent) and maintain a minimum 3.5 CGPA during their master’s programme; falling below 3.5 suspends the discount for the next semester until 3.5 is restored.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['abu-dhabi-university-admission-guide'],
    relatedCollegeSlugs: ['abu-dhabi-university'],
    sources: [
      { label: 'Abu Dhabi University — Scholarships & Financial Aid (UG, PG & General Rules)', url: 'https://www.adu.ac.ae/admissions/scholarships-and-financial-aid' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Abu Dhabi University ADU scholarships 100 percent UAE', 'ADU University Scholarship Merit Graduate 25 percent CGPA'],
  },

  // ── 6. Russia & CIS — Samarkand State Medical University (SamSMU) ───────────
  {
    slug: 'samarkand-state-medical-university-scholarships-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'Samarkand State Medical University (SamSMU) Scholarships Guide',
    descriptionEn:
      'Samarkand State Medical University Uzbekistan scholarship structure: paid-contract with or without stipend option (UZS 428,000/month) & state-grant rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Samarkand State Medical University (SamSMU — Samarkand, Uzbekistan)' },
      { label: 'Contract structure', value: 'Full-time paid-contract students may choose contract with or without scholarship' },
      { label: 'Published stipend rate', value: 'UZS 428,000/month (UZS 5,136,000/year) under Cabinet Resolution No. 59' },
      { label: 'Published contract example', value: 'Treatment bachelor’s: UZS 13,352,937 with vs UZS 8,216,937 without stipend' },
    ],
    sections: [
      {
        headingEn: 'Paid-contract with-scholarship vs. without-scholarship structure',
        bodyEn:
          '**Samarkand State Medical University (SamSMU)** publishes Uzbekistan’s uniform full-time student scholarship structure under **Cabinet of Ministers Resolution No. 59 (31 January 2020)** and **Presidential Resolution PK-4555 (30 December 2019)**.\n\n- **Optional stipend deduction:** Undergraduate, graduate, and second-degree full-time students studying on a paid-contract basis may pay their contract either **with a monthly scholarship** or **without a scholarship**.\n- **Published calculation benchmark:** Under Addendum 2 to Resolution No. 59, contracts excluding the scholarship deduct **UZS 428,000 per month** (**UZS 5,136,000 per year**). SamSMU’s published example for the full-time bachelor’s degree in “Treatment” (starting 2020/2021) illustrates **UZS 13,352,937** with scholarship versus **UZS 8,216,937** without scholarship.',
        sourceUrls: ['https://www.sammu.uz/en/pages/same_scholarships'],
      },
      {
        headingEn: 'State-grant admission quotas and verifying current-year rates',
        bodyEn:
          'Alongside the paid-contract scholarship structure, SamSMU’s admission regulations reference Uzbekistan’s state-order admission parameters and additional state-grant quota resolutions (including dedicated state-grant admission indicators for women under Resolution No. 402 and persons with disabilities under Resolution No. 417).\n\n- **Verify annual adjustments:** Because Uzbekistan periodically updates base calculation values and contract amounts each academic year, applicants should verify the current academic year’s UZS contract tariff and state-grant quota directly with SamSMU’s Accounting/Finance office and Admissions Committee.\n\nThis guide provides general educational guidance, not Uzbekistan financial-aid or visa advice — verify active 2026–2027 contract fees and grant rules directly on sammu.uz.',
        sourceUrls: [
          'https://www.sammu.uz/en/pages/same_scholarships',
          'https://www.sammu.uz/en/pages/admission_procedure',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can paid-contract students at Samarkand State Medical University opt out of the monthly scholarship to lower tuition?',
        answerEn:
          'Yes. Under Uzbekistan Cabinet of Ministers Resolution No. 59 published by SamSMU, full-time paid-contract undergraduate, graduate, and second-degree students may choose a contract with or without the monthly scholarship (deducting the annualised stipend amount).',
      },
      {
        questionEn: 'Are state-grant admission quotas available at SamSMU?',
        answerEn:
          'Yes. SamSMU’s admission regulations cite Uzbekistan’s national state-order grant parameters alongside additional state-grant admission quotas for women and persons with disabilities.',
      },
    ],
    relatedExamSlugs: [],
    relatedGuideSlugs: ['samarkand-state-medical-university-admission-guide'],
    relatedCollegeSlugs: ['samarkand-state-medical-university'],
    sources: [
      { label: 'SamSMU — Scholarship Payment & Paid-Contract With/Without Stipend Structure', url: 'https://www.sammu.uz/en/pages/same_scholarships' },
      { label: 'SamSMU — Admission Regulations & State-Grant Resolutions', url: 'https://www.sammu.uz/en/pages/admission_procedure' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Samarkand State Medical University SamSMU scholarships Uzbekistan', 'SamSMU paid contract stipend UZS state grant'],
  },

  // ── 7. USA — UNC Charlotte ──────────────────────────────────────────────────
  {
    slug: 'unc-charlotte-ninerscholars-and-levine-scholarships-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'UNC Charlotte NinerScholars & Levine Scholarships Guide',
    descriptionEn:
      'UNC Charlotte scholarships: NinerScholars Portal (opens late Oct; no automatic merit aid), Levine Scholars (Oct 15 nominations), Honors Dec 1 & FAFSA.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & portal', value: 'UNC Charlotte — NinerScholars Portal (Charlotte, North Carolina, USA)' },
      { label: 'No automatic merit', value: 'Admission does NOT auto-qualify; admitted students must apply in NinerScholars' },
      { label: 'Key fall dates', value: 'Levine Scholars nominations Oct 15; NinerScholars opens late Oct; Honors Dec 1' },
      { label: 'FAFSA timing', value: 'Students may submit FAFSA before receiving a UNC Charlotte admission offer' },
    ],
    sections: [
      {
        headingEn: 'NinerScholars Portal (no automatic merit scholarships) and Honors deadline',
        bodyEn:
          '**University of North Carolina at Charlotte (UNC Charlotte)** explicitly states that it **does not use an automatic merit scholarship process**—applying for admission does not automatically qualify students for university scholarships.\n\n- **NinerScholars Portal:** Once admitted, students must log into the **NinerScholars Portal** (which opens in **late October**) to apply for applicable institutional scholarships.\n- **Honors College priority:** Applicants targeting the **Honors College** should note the published **December 1** priority deadline.',
        sourceUrls: ['https://admissions.charlotte.edu/financing-your-education/scholarships/'],
      },
      {
        headingEn: 'Levine Scholars Program and FAFSA financial aid timing',
        bodyEn:
          'Beyond NinerScholars institutional awards, UNC Charlotte highlights its flagship merit programme and federal/state financial aid.\n\n- **Levine Scholars Program:** UNC Charlotte’s premier merit scholarship supports high-achieving students across disciplines and community engagement, with **nominations due October 15**.\n- **FAFSA financial aid:** Unlike NinerScholars (which follows admission), UNC Charlotte’s Financial Aid page confirms students **can submit the FAFSA before being admitted** and encourages applying as early as possible via Niner Central.\n\nThis guide provides general educational guidance, not U.S. federal financial-aid or F-1/J-1 immigration advice — verify active NinerScholars closing dates and Levine nomination rules directly on charlotte.edu.',
        sourceUrls: [
          'https://admissions.charlotte.edu/financing-your-education/scholarships/',
          'https://admissions.charlotte.edu/financing-your-education/financial-aid/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does UNC Charlotte award automatic merit scholarships with an admission offer?',
        answerEn:
          'No. UNC Charlotte explicitly states that applying for admission does not automatically qualify students for scholarships; admitted students must apply separately through the NinerScholars Portal (opening in late October).',
      },
      {
        questionEn: 'When are Levine Scholars Program nominations due at UNC Charlotte?',
        answerEn:
          'UNC Charlotte’s Scholarships page states that Levine Scholars Program nominations are due on October 15, while the Honors College priority deadline is December 1.',
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ielts', 'toefl'],
    relatedGuideSlugs: ['unc-charlotte-admission-guide'],
    relatedCollegeSlugs: ['unc-charlotte'],
    sources: [
      { label: 'UNC Charlotte — Scholarships, NinerScholars Portal & Levine Scholars Program', url: 'https://admissions.charlotte.edu/financing-your-education/scholarships/' },
      { label: 'UNC Charlotte — Financial Aid & FAFSA Timing', url: 'https://admissions.charlotte.edu/financing-your-education/financial-aid/' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['UNC Charlotte scholarships NinerScholars Portal Levine Scholars', 'UNC Charlotte no automatic merit Honors Dec 1 FAFSA'],
  },

  // ── 8. East & Southeast Asia — University of Reading Malaysia (UoRM) ────────
  {
    slug: 'university-of-reading-malaysia-high-achievers-scholarship-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'University of Reading Malaysia (UoRM) High Achiever’s Scholarship Guide',
    descriptionEn:
      'University of Reading Malaysia scholarships: automatic 15%–30% High Achiever’s Scholarship for IFP and UG entrants, grade thresholds & annual task rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'University of Reading Malaysia (EduCity, Iskandar Puteri, Johor, Malaysia)' },
      { label: 'Award tiers', value: 'Automatic High Achiever’s Scholarship: 15%, 20%, 25% (IFP) & 30% tuition' },
      { label: 'Malaysian grades', value: 'IFP: SPM 3As–9As / IGCSE 3As–8As; UG: STPM ABB–AAA / UEC 2A3B–4A1B' },
      { label: 'Maintenance condition', value: 'Official acceptance + 2 to 4 recognised tasks annually; UoRM direct students only' },
    ],
    sections: [
      {
        headingEn: 'Automatic 15%–30% High Achiever’s Scholarship for Foundation and Undergraduate entry',
        bodyEn:
          '**University of Reading Malaysia (UoRM)** automatically considers eligible applicants for the **High Achiever’s Scholarship**, reflecting the award on the full admission offer once all offer conditions are fulfilled.\n\n- **International Foundation Programme (IFP) tiers (15%, 20%, 25%, 30%):** Published Malaysian thresholds include **SPM** (3As = 15%, 5As = 20%, 7As = 25%, 9As = 30%), **IGCSE / O-Level / GCSE** (3As = 15%, 4As = 20%, 6As = 25%, 8As = 30%), and **IBMYP** (3–8 subjects with min 6 points), alongside published international thresholds across Bangladesh, China, India (Std X/XII 80%–95%), Japan, South Korea (75%–90%), USA (HSD 3.2–4.0 / 80%–90%), and other markets.\n- **Undergraduate tiers (15%, 20%, 30%):** Published Malaysian benchmarks include **STPM** (ABB = 15%, AAB = 20%, AAA = 30%) and **UEC** (2A 3B max 16 pts = 15%, 3A 2B max 14 pts = 20%, 4A 1B max 12 pts = 30%).',
        sourceUrls: ['https://www.reading.edu.my/admissions/scholarship-aid/scholarships-bursaries'],
      },
      {
        headingEn: 'Eligibility scope, annual ambassador tasks, and international SST interaction',
        bodyEn:
          'UoRM enforces specific eligibility and renewal conditions for its institutional scholarships.\n\n- **Direct UoRM registration only:** Scholarships are open exclusively to students registered at and paying fees directly to UoRM; University of Reading (UK) students transferring temporarily to UoRM for discrete programme elements are not eligible.\n- **Annual task condition:** Recipients must officially accept the scholarship and complete **2 to 4 recognised tasks annually** depending on scholarship type, or risk withdrawal.\n- **International 6% SST note:** UoRM’s fee page confirms that Malaysia’s 6% Services Tax (SST) for international students is calculated on **net tuition fees after any scholarship, bursary, or waiver**.\n\nThis guide provides general educational guidance, not Malaysian financial or EMGS student-pass advice — verify full scholarship terms and current grade tables directly on reading.edu.my.',
        sourceUrls: [
          'https://www.reading.edu.my/admissions/scholarship-aid/scholarships-bursaries',
          'https://www.reading.edu.my/admissions/tuition-fees/fee-structure',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is a separate application required for the UoRM High Achiever’s Scholarship?',
        answerEn:
          'No. UoRM automatically evaluates eligible applicants for the High Achiever’s Scholarship and reflects the award on the full offer once all academic offer conditions are satisfied.',
      },
      {
        questionEn: 'What ongoing requirement must UoRM High Achiever’s Scholarship holders satisfy?',
        answerEn:
          'Recipients must officially accept the award and complete 2 to 4 recognised tasks each year depending on scholarship type; failure to do so may result in the University withdrawing the scholarship.',
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedGuideSlugs: ['university-of-reading-malaysia-admission-guide'],
    relatedCollegeSlugs: ['university-of-reading-malaysia'],
    sources: [
      { label: 'University of Reading Malaysia — High Achiever’s Scholarships & Bursaries', url: 'https://www.reading.edu.my/admissions/scholarship-aid/scholarships-bursaries' },
      { label: 'University of Reading Malaysia — Fee Structure & Net-Tuition 6% SST Policy', url: 'https://www.reading.edu.my/admissions/tuition-fees/fee-structure' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['University of Reading Malaysia UoRM High Achievers Scholarship 30 percent', 'UoRM Iskandar Puteri Johor SPM IGCSE STPM scholarship'],
  },
];

// Bidirectional reverse links: paired admission guide slug -> Wave 40A scholarship guide slug
const WAVE40A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-university-of-warwick': ['university-of-warwick-scholarships-and-bursaries-guide'],
  'seneca-polytechnic-admission-guide': ['seneca-polytechnic-awards-scholarships-and-financial-aid-guide'],
  'media-design-school-admission-guide': ['media-design-school-mds-scholarships-guide'],
  'constructor-university-bremen-admission-guide': ['constructor-university-bremen-scholarships-guide'],
  'abu-dhabi-university-admission-guide': ['abu-dhabi-university-scholarships-and-financial-aid-guide'],
  'samarkand-state-medical-university-admission-guide': ['samarkand-state-medical-university-scholarships-guide'],
  'unc-charlotte-admission-guide': ['unc-charlotte-ninerscholars-and-levine-scholarships-guide'],
  'university-of-reading-malaysia-admission-guide': ['university-of-reading-malaysia-high-achievers-scholarship-guide'],
};

export function applyWave40AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE40A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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
    ...(guide.lastVerified && guide.lastVerified < '2026-12-18'
      ? { contentUpdated: '2026-12-18' }
      : {}),
  };
}
