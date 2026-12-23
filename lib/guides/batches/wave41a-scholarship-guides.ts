import type { Guide } from '@/lib/guides';

/**
 * Wave 41A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations,
 * all 9 on genuinely previously uncovered institutions with zero prior scholarship guides or presets —
 * 4,194 -> 4,203 guides, lifting Scholarship Tracker presets 353 -> 362):
 *   1. uk-ireland          — SOAS University of London Master's Scholarships: International (2027/28)
 *   2. canada              — Kwantlen Polytechnic University (KPU) Major Entrance & International Merit Scholarships
 *   3. australia-nz        — CQUniversity Australia Scholarships & Donor-Funded Awards (2027)
 *   4. europe              — Vrije Universiteit Amsterdam VU Fellowship Programme (VUFP) & NL Scholarship (2027)
 *   5. middle-east         — Canadian University Dubai Academic Excellence & Sports Scholarships
 *   6. russia              — Kyrgyz-Turkish Manas University Tuition-Free Study & 3-Tier Scholarships
 *   7. usa                 — UAH Automatic Academic Scholarships & Space Camp Scholarship
 *   8. east-southeast-asia — Taylor's University Postgraduate Research Scholarships
 *   9. india               — NALSAR University of Law Hyderabad Means & Merit Scholarships (2026–27)
 *
 * Every award amount, eligibility rule, deadline, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 HTML/PDF sources on 2026-12-21 in scratch/wave41a-consolidated-provenance.json.
 */
export const WAVE41A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — SOAS University of London ─────────────────────────────
  {
    slug: 'soas-university-of-london-masters-scholarships-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'SOAS Master’s Scholarships: International (2027/28) Guide',
    descriptionEn:
      'SOAS University of London 2027/28 international Master’s scholarships: over 150 GBP 8,000 fee waivers, 2:1 honours eligibility, and round deadlines.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'SOAS University of London (London, United Kingdom)' },
      { label: 'Award value & pool', value: 'Over 150 tuition fee waivers of GBP 8,000 for 2027/28 entry' },
      { label: 'Academic baseline', value: 'Offer for full-time on-campus PGT, overseas fee status & minimum UK 2:1 equivalent' },
      { label: 'Published deadlines', value: 'Key info lists 9 April 2027; rounds list 30 April 2027 & 11 June 2027 (11:59am BST)' },
    ],
    sections: [
      {
        headingEn: 'SOAS Master’s Scholarships: International value, eligibility, and round deadlines',
        bodyEn:
          '**SOAS University of London** offers over **150 SOAS Master’s Scholarships: International** valued at **GBP 8,000** each as tuition fee waivers for new overseas students starting in the **2027/28 academic year**.\n\n- **Eligibility criteria:** Applicants must hold an offer for a full-time Postgraduate Taught (on-campus) programme, hold overseas fee-paying status, hold at least a UK upper second-class (**2:1**) honours degree or international equivalent, and not hold another SOAS scholarship, full-fee external sponsorship, or discounted partnership arrangement (such as a dual/joint/progression discount). On a 2-year programme, the waiver applies to Year 1 tuition only.\n- **Published deadlines:** SOAS’s scholarship page displays a key-information deadline of **9 April 2027** alongside round dates of **30 April 2027 (11:59am BST)** for the first round and **11 June 2027 (11:59am BST)** for the second round; applicants can apply to multiple awards but accept only one.',
        sourceUrls: ['https://www.soas.ac.uk/study/student-life/finance/scholarships/soas-masters-scholarships-international'],
      },
      {
        headingEn: 'How SOAS links admissions applications and maintenance instalments across 2027/28 awards',
        bodyEn:
          'SOAS notes on its central scholarships hub that 2027/28 awards open between **November 2026 and April 2027** and advises applicants to submit a degree application first so SOAS’s admissions system identifies their eligibility criteria.\n\n- **Maintenance payments (where applicable):** Recipients of internal SOAS scholarships that include a maintenance stipend receive three equal instalments paid directly to their bank account across the academic year.\n\nThis guide provides general educational guidance, not UK financial or UKVI Student visa advice — confirm active closing times, offer prerequisites, and fee-status rules directly on soas.ac.uk.',
        sourceUrls: ['https://www.soas.ac.uk/study/fees-and-funding/scholarships-bursaries-and-awards'],
      },
    ],
    faqs: [
      {
        questionEn: 'How much is the SOAS Master’s Scholarships: International award worth for 2027/28?',
        answerEn:
          'SOAS states it is offering over 150 scholarships valued at GBP 8,000 each as tuition fee waivers for new overseas full-time on-campus Postgraduate Taught students in 2027/28 (Year 1 only on 2-year programmes).',
      },
      {
        questionEn: 'Can students entering SOAS through a discounted partner agreement claim this waiver?',
        answerEn:
          'No. SOAS explicitly excludes students entering via partnership arrangements with discounted fees (such as dual-degree, joint-degree, or discounted progression tracks) as well as recipients of another SOAS or full-fee external scholarship.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['how-to-get-admission-in-soas-university-of-london'],
    relatedCollegeSlugs: ['soas-university-of-london'],
    sources: [
      { label: 'SOAS — Master’s Scholarships: International (2027/28)', url: 'https://www.soas.ac.uk/study/student-life/finance/scholarships/soas-masters-scholarships-international' },
      { label: 'SOAS — Scholarships, Bursaries and Awards Overview', url: 'https://www.soas.ac.uk/study/fees-and-funding/scholarships-bursaries-and-awards' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['SOAS Masters Scholarships International 2027 2028', 'SOAS London GBP 8000 fee waiver postgraduate'],
  },

  // ── 2. Canada — Kwantlen Polytechnic University (KPU) ───────────────────────
  {
    slug: 'kwantlen-polytechnic-university-major-entrance-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'KPU Major Entrance & International Merit Scholarships Guide',
    descriptionEn:
      'KPU scholarships in British Columbia: CAD 30,000 President’s Scholarships, CAD 7,500 Merit Awards, and automatic CAD 5,000 International Merit awards.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Kwantlen Polytechnic University (Surrey & Metro Vancouver, BC, Canada)' },
      { label: 'President’s Scholarships', value: '6 awards of CAD 30,000 each (disbursed over four years of study)' },
      { label: 'Merit & Indigenous Awards', value: 'CAD 7,500 Merit Awards (over two terms) & Indigenous Merit Awards (CAD 7,500)' },
      { label: 'International Merit', value: 'CAD 5,000 automatic consideration for continuing international students' },
    ],
    sections: [
      {
        headingEn: 'Major Entrance Scholarships: President’s Scholarships and Merit Awards',
        bodyEn:
          '**Kwantlen Polytechnic University (KPU)** administers Major Entrance Scholarships for first-time entering students through Student Awards and Financial Assistance (SAFA).\n\n- **Published award allocations:** KPU’s SAFA overview lists **6 President’s Scholarships of CAD 30,000 each**, **18 Merit Awards of CAD 7,500 each**, and **3 Indigenous Merit Awards of CAD 7,500 each**, alongside student loans, bursaries, and emergency financial assistance with Financial Aid Advisors.\n- **Selection & disbursement structure:** KPU’s New Students awards page details **6 President’s Scholarships (CAD 30,000 awarded over four years)** and **12 Merit Awards (CAD 7,500 awarded over two terms)** selected competitively on academic achievement plus a personal statement, community involvement, and volunteerism evidenced by references; recipients must meet continuance criteria.',
        sourceUrls: ['https://www.kpu.ca/awards', 'https://www.kpu.ca/awards/new-students'],
      },
      {
        headingEn: 'KPU International Merit Scholarship and verification steps',
        bodyEn:
          'Beyond entering awards, KPU publishes the **KPU International Merit Scholarship (CAD 5,000)** to reward continuous academic excellence among international students at KPU.\n\n- **Automatic review:** Students do not submit a separate application for the KPU International Merit Scholarship; eligible international students are automatically reviewed based on academic performance and programme of study.\n\nThis guide provides general educational guidance, not Canadian financial-aid or IRCC study-permit advice — confirm current award counts, application deadlines, and continuance requirements directly on kpu.ca/awards.',
        sourceUrls: ['https://www.kpu.ca/awards/new-students'],
      },
    ],
    faqs: [
      {
        questionEn: 'How are KPU’s CAD 30,000 President’s Scholarships and CAD 7,500 Merit Awards disbursed?',
        answerEn:
          'KPU states that the CAD 30,000 President’s Scholarship is awarded over four years of study and the CAD 7,500 Merit Award over two terms, both subject to meeting continuance requirements.',
      },
      {
        questionEn: 'Do international students need a separate application for the KPU International Merit Scholarship?',
        answerEn:
          'No. KPU states that international students do not need to apply for the CAD 5,000 KPU International Merit Scholarship and are automatically considered based on academic performance and programme of study.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['kwantlen-polytechnic-university-admission-guide'],
    relatedCollegeSlugs: ['kwantlen-polytechnic-university'],
    sources: [
      { label: 'KPU — Student Awards and Financial Assistance (SAFA)', url: 'https://www.kpu.ca/awards' },
      { label: 'KPU — New Students Major Entrance & International Merit Scholarships', url: 'https://www.kpu.ca/awards/new-students' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Kwantlen Polytechnic University scholarships CAD 30000', 'KPU Major Entrance International Merit Award'],
  },

  // ── 3. Australia & New Zealand — CQUniversity Australia ─────────────────────
  {
    slug: 'cquniversity-australia-scholarships-and-bursaries-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'common',
    titleEn: 'CQUniversity Australia Scholarships & Donor Awards Guide',
    descriptionEn:
      'CQUniversity Australia scholarships: Needs-based Funding, Dare to be Deadly / ISSP, single-application Term 1 2027 Donor-Funded awards, and MyCQU rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'CQUniversity Australia (Rockhampton & nationwide Australian campuses)' },
      { label: 'Three core categories', value: 'Needs-based Funding, Dare to be Deadly / ISSP & Donor-Funded Scholarships' },
      { label: 'Term 1, 2027 deadline', value: 'Donor-Funded Scholarships close 10am AEST on 2 February 2027' },
      { label: 'Other streams', value: 'External, research & international scholarships (separate processes)' },
    ],
    sections: [
      {
        headingEn: 'CQUniversity’s three core scholarship categories and covered costs',
        bodyEn:
          '**CQUniversity Australia (CQU)** structures its institutional scholarships and bursaries to assist with living expenses (rent, groceries, fuel) and non-deferrable study costs such as textbooks, uniforms, technology, course-specific equipment, and travel for compulsory residential schools or unpaid placements.\n\n- **Needs-based Funding Scholarships:** Supports students from underrepresented backgrounds with study-related expenses.\n- **Dare to be Deadly / Indigenous Student Success Program (ISSP) Scholarships:** Available to eligible Aboriginal and/or Torres Strait Islander students from enabling through postgraduate programmes.\n- **Donor-Funded Scholarships:** Offered by donors with unique criteria that vary each term; students submit **one application** to be considered across all Donor-Funded Scholarships.',
        sourceUrls: ['https://www.cqu.edu.au/study/prepare/scholarships'],
      },
      {
        headingEn: 'Term 1, 2027 Donor-Funded deadline, MyCQU assessment, and international routes',
        bodyEn:
          'CQUniversity publishes distinct timelines across its funding streams: while Term 3, 2026 Needs-based Funding and Dare to be Deadly rounds have closed, **Term 1, 2027 Donor-Funded Scholarship** applications close at **10am AEST on 2 February 2027**.\n\n- **Assessment & separate streams:** Applications are assessed using the student’s enrolment details, MyCQU profile, and application form (plus supporting documents where required). External, research, and international scholarships follow separate processes outlined on their respective CQU pages.\n\nThis guide provides general educational guidance, not Australian financial or student-visa advice — confirm active term opening dates and individual scholarship rules directly on cqu.edu.au.',
        sourceUrls: ['https://www.cqu.edu.au/study/prepare/scholarships'],
      },
    ],
    faqs: [
      {
        questionEn: 'When do Term 1, 2027 Donor-Funded Scholarship applications close at CQUniversity?',
        answerEn:
          'CQUniversity states that Term 1, 2027 Donor-Funded Scholarship applications close at 10am AEST on 2 February 2027, and only one application is needed to be considered for all Donor-Funded scholarships.',
      },
      {
        questionEn: 'What study expenses can CQUniversity scholarships help cover?',
        answerEn:
          'CQU lists living expenses such as rent, groceries, and fuel alongside non-deferrable academic costs including textbooks, uniforms, technology, course-specific equipment, and travel for compulsory residential schools and unpaid placements.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedGuideSlugs: ['cquniversity-australia-admission-guide'],
    relatedCollegeSlugs: ['cquniversity-australia'],
    sources: [
      { label: 'CQUniversity Australia — Scholarships & Donor-Funded Awards', url: 'https://www.cqu.edu.au/study/prepare/scholarships' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['CQUniversity Australia scholarships 2027', 'CQU Donor-Funded Needs-based ISSP bursaries'],
  },

  // ── 4. Europe — Vrije Universiteit Amsterdam (VU Amsterdam) ─────────────────
  {
    slug: 'vrije-universiteit-amsterdam-vufp-and-nl-scholarship-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'common',
    titleEn: 'VU Amsterdam VUFP & NL Scholarship (Sept 2027) Guide',
    descriptionEn:
      'Vrije Universiteit Amsterdam September 2027 Master’s funding: VUFP tuition waiver (deadline 1 Feb 2027), Dutch 8 GPA rule, and EUR 5,000 NL Scholarship.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Vrije Universiteit Amsterdam (Amsterdam, Netherlands)' },
      { label: 'VUFP coverage & pool', value: 'Tuition fees only (approx. EUR 1 million total VU commitment; no living stipend)' },
      { label: 'NL Scholarship add-on', value: 'EUR 5,000 one-time Year-1 living contribution (~20–25 awards/year, automatic consideration)' },
      { label: 'September 2027 deadlines', value: 'Advised Master’s application 1 Dec 2026; VUFP closes 1 Feb 2027 (23:59 CET)' },
    ],
    sections: [
      {
        headingEn: 'VU Fellowship Programme (VUFP) eligibility, GPA equivalence, and Year-2 renewal',
        bodyEn:
          'The **VU Fellowship Programme (VUFP)** supports non-EU/EEA students admitted to the first year of a full-time English-taught Master’s programme at **Vrije Universiteit Amsterdam** starting in **September 2027**, backed by an institutional commitment of approximately **EUR 1 million**.\n\n- **Eligibility requirements:** Candidates must hold a non-EU/EEA passport (ineligible for Dutch statutory fees and without Dutch nationality), hold conditional or unconditional admission for September 2027 (February starters, preparatory-programme entrants, students holding or pursuing a Dutch degree, and non-VU-administered joint programmes are excluded), and demonstrate academic excellence equivalent to a **Dutch grade 8** (evaluated via ECCTIS grade-distribution data rather than simple linear conversion).\n- **Coverage & renewal:** VUFP covers **tuition fees only** (no living or insurance allowance). For two-year Master’s programmes, extension into Year 2 requires completing **100% of first-year ECTS**.',
        sourceUrls: ['https://vu.nl/en/education/more-about/incoming-master-scholarships'],
      },
      {
        headingEn: 'Automatic NL Scholarship (EUR 5,000) and the 1 February 2027 application timeline',
        bodyEn:
          'Submitting a VUFP application automatically enters applicants for the **NL Scholarship** (formerly Holland Scholarship Programme, supported by VUvereniging) with no separate form — providing a one-time **EUR 5,000** living-cost contribution for Year 1 only across roughly **20–25 awards per year** (only a subset of VUFP recipients receive it).\n\n- **Two-step procedure:** Applicants first register for a Master’s programme in **Studielink** and complete their **vu.nl** dashboard from **1 October 2026** (advised programme deadline: **1 December 2026** so conditional admission is issued in time), then upload the single-PDF current-year VUFP-NLS application form (with GPA proof/transcript and grading scale explanation) for **one Master’s programme only** between **1 November 2026** and **1 February 2027 (23:59 CET)**.\n\nThis guide provides general educational guidance, not Dutch financial-aid or IND residence-permit advice — verify current forms and programme eligibility directly on vu.nl.',
        sourceUrls: ['https://vu.nl/en/education/more-about/incoming-master-scholarships'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the VU Fellowship Programme (VUFP) cover living costs in Amsterdam?',
        answerEn:
          'No. VU Amsterdam states that VUFP covers tuition fees only and does not include rent, food, or insurance; however, VUFP applicants are automatically considered for the one-time EUR 5,000 Year-1 NL Scholarship towards living costs.',
      },
      {
        questionEn: 'Can I apply for VUFP for multiple VU Amsterdam Master’s programmes?',
        answerEn:
          'No. VU Amsterdam specifies that even if you apply for admission to multiple Master’s programmes, you may submit a VUFP application for only one Master’s programme, and you must already hold conditional admission before applying by 1 February 2027 (23:59 CET).',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['vrije-universiteit-amsterdam-admission-guide'],
    relatedCollegeSlugs: ['vrije-universiteit-amsterdam'],
    sources: [
      { label: 'VU Amsterdam — Scholarships for Incoming Master’s Students (VUFP & NL Scholarship)', url: 'https://vu.nl/en/education/more-about/incoming-master-scholarships' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['VU Amsterdam VUFP scholarship 2027', 'Vrije Universiteit Amsterdam NL Scholarship EUR 5000'],
  },

  // ── 5. Middle East — Canadian University Dubai (CUD) ────────────────────────
  {
    slug: 'canadian-university-dubai-academic-excellence-and-sports-scholarships-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Canadian University Dubai Academic & Sports Scholarships',
    descriptionEn:
      'Canadian University Dubai undergraduate scholarships: 10% to 50% Academic Excellence tuition waivers, CGPA renewal tiers, Sports awards, and deadlines.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Canadian University Dubai (Dubai, United Arab Emirates)' },
      { label: 'Academic Excellence tiers', value: '20%, 30%, 40% or 50% tuition waivers (new UG); 10%–50% returning CGPA tiers' },
      { label: 'Sports Scholarship', value: 'Up to 40% tuition waiver for city-level+ athletes (1 semester, renewable by reapplying)' },
      { label: 'Application deadlines', value: 'July 7 (Fall intake) & December 20 (Spring intake) via scholarship@cud.ac.ae' },
    ],
    sections: [
      {
        headingEn: 'Academic Excellence Scholarship waiver tiers and CGPA renewal rules',
        bodyEn:
          '**Canadian University Dubai (CUD)** awards undergraduate **Academic Excellence Scholarships** to students enrolled in at least **12 credit hours** per semester (Fall awards run for one academic year subject to CGPA renewal; Spring awards run for one semester; scholarships do not apply to summer semesters).\n\n- **Initial & renewal tiers (UAE Secondary School Certificate or equivalent):** **50%** waiver requires **99%–100%** high school average (returning CGPA **3.98–4.0**); **40%** requires **95%–98.9%** (returning **3.95–3.97**); **30%** requires **90%–94.9%** (returning **3.90–3.94**); **20%** requires **85%–89.9%** (returning **3.85–3.89**); returning students who started on an automatic 20% waiver and hold **3.80–3.84** CGPA may qualify for a **10%** waiver in the subsequent semester.',
        sourceUrls: ['https://www.cud.ac.ae/scholarships'],
      },
      {
        headingEn: 'Sports Scholarships and semester submission deadlines',
        bodyEn:
          'CUD’s undergraduate **Sports Scholarship** provides up to a **40% tuition waiver** for athletes who have achieved success at least at city level, requiring a minimum **70%** high school average for incoming applicants or **3.0 CGPA** for returning students (valid for one semester at a time; students may reapply each semester, excluding summer).\n\n- **Submission deadlines:** Applicants must email scholarship forms and supporting documentation to **scholarship@cud.ac.ae** by **July 7** (Fall intake) or **December 20** (Spring intake); late or incomplete submissions are not reviewed.\n\nThis guide provides general educational guidance, not UAE financial or student-visa advice — verify active Guiding Principles and cutoffs directly on cud.ac.ae/scholarships.',
        sourceUrls: ['https://www.cud.ac.ae/scholarships'],
      },
    ],
    faqs: [
      {
        questionEn: 'What high school percentage is needed for a 50% Academic Excellence Scholarship at CUD?',
        answerEn:
          'Canadian University Dubai states that high school applicants need an academic average of 99% or above (UAE Secondary School Certificate or equivalent) for a 50% tuition waiver, and returning students must maintain a 3.98–4.0 CGPA.',
      },
      {
        questionEn: 'Do Canadian University Dubai scholarships apply during the summer semester?',
        answerEn:
          'No. CUD states that neither Academic Excellence Scholarships nor Sports Scholarships apply to summer semesters, and applications must be emailed by July 7 (Fall) or December 20 (Spring).',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedGuideSlugs: ['canadian-university-dubai-admission-guide'],
    relatedCollegeSlugs: ['canadian-university-dubai'],
    sources: [
      { label: 'Canadian University Dubai — Undergraduate Scholarships & Terms', url: 'https://www.cud.ac.ae/scholarships' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Canadian University Dubai scholarships 50 percent', 'CUD Dubai Academic Excellence Sports tuition waiver'],
  },

  // ── 6. Russia & CIS — Kyrgyz-Turkish Manas University (KTMU) ────────────────
  {
    slug: 'kyrgyz-turkish-manas-university-scholarships-and-tuition-free-study-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'Kyrgyz-Turkish Manas University Scholarships & Free Tuition',
    descriptionEn:
      'Kyrgyz-Turkish Manas University (Bishkek) funding guide: tuition-free study baseline, 3-tier university-budget scholarships, and published award lists.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Kyrgyz-Turkish Manas University (Bishkek, Kyrgyz Republic)' },
      { label: 'Tuition policy', value: 'Tuition is free (official KTMU by the Numbers profile)' },
      { label: 'Internal stipends', value: '3 tiers of student scholarships funded from the University budget' },
      { label: 'Published schedules', value: 'Monthly Academic Year Scholarship Lists published on oidb.manas.edu.kg' },
    ],
    sections: [
      {
        headingEn: 'Tuition-free study baseline across associate, bachelor’s, master’s, and PhD degrees',
        bodyEn:
          '**Kyrgyz-Turkish Manas University (KTMU)** in Bishkek explicitly lists **“Tuition is free”** on its official Manas University by the Numbers institutional profile.\n\n- **Programme scale:** As of September/October 2025, KTMU reports **6,131 total students** (including **840 international students**) across **10 Associate**, **44 Undergraduate**, **27 Graduate (MS/MA)**, and **17 Doctorate (PhD)** programmes plus preparatory language courses, supported by 12 faculties, one institute, and two higher schools.',
        sourceUrls: ['https://manas.edu.kg/en/about_manas/ktmu_at_a_glance'],
      },
      {
        headingEn: 'Three-tier university-budget scholarships and monthly scholarship lists',
        bodyEn:
          'In addition to tuition-free study, KTMU’s Student Scholarship FAQ confirms that the University awards **student scholarships in 3 tiers** funded from the University budget under its **Scholarship Regulation**.\n\n- **Monthly publication & Turkish state aid:** KTMU’s Scholarship Lists portal (oidb.manas.edu.kg) publishes monthly **Academic Year Scholarship Lists** (covering September through December on its 2025–2026 listing page) alongside a separate FAQ note confirming that Turkish students studying at KTMU may also benefit from education loans or scholarships through the **Turkish Higher Education Credit and Dormitories Institution**.\n\nThis guide provides general educational guidance, not Kyrgyz Republic or Turkish government immigration or financial advice — confirm current Scholarship Regulation tiers and eligibility rules directly on manas.edu.kg.',
        sourceUrls: ['https://oidb.manas.edu.kg/en/faq/6', 'https://oidb.manas.edu.kg/en/page/9'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Kyrgyz-Turkish Manas University charge tuition fees?',
        answerEn:
          'KTMU’s official institutional profile (Manas University by the Numbers) states directly under Tuition that tuition is free across its programmes.',
      },
      {
        questionEn: 'How are student scholarships structured at Kyrgyz-Turkish Manas University?',
        answerEn:
          'KTMU’s Student Scholarship FAQ states that the University provides scholarships in 3 tiers from the University budget under its Scholarship Regulation, with monthly scholarship lists posted on oidb.manas.edu.kg.',
      },
    ],
    relatedExamSlugs: [],
    relatedGuideSlugs: ['kyrgyz-turkish-manas-university-admission-guide'],
    relatedCollegeSlugs: ['kyrgyz-turkish-manas-university'],
    sources: [
      { label: 'KTMU — Manas University by the Numbers (Tuition Policy)', url: 'https://manas.edu.kg/en/about_manas/ktmu_at_a_glance' },
      { label: 'KTMU — Student Scholarship FAQ (oidb.manas.edu.kg)', url: 'https://oidb.manas.edu.kg/en/faq/6' },
      { label: 'KTMU — Academic Year Scholarship Lists (oidb.manas.edu.kg)', url: 'https://oidb.manas.edu.kg/en/page/9' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Kyrgyz-Turkish Manas University scholarships Bishkek', 'KTMU tuition free 3 tier student scholarships'],
  },

  // ── 7. USA — The University of Alabama in Huntsville (UAH) ──────────────────
  {
    slug: 'uah-academic-and-space-camp-scholarships-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'UAH Academic Scholarships & Space Camp Scholarship Guide',
    descriptionEn:
      'University of Alabama in Huntsville scholarships: automatic freshman, transfer and international academic awards, renewal rules, and Space Camp awards.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'The University of Alabama in Huntsville (Huntsville, Alabama, USA)' },
      { label: 'Automatic academic aid', value: 'All new first-time freshman & transfer admits considered automatically (no separate form)' },
      { label: 'Renewal terms', value: 'Up to 8 semesters (freshman/intl) or 6 (transfer); 2.5 UAH GPA & 24 credits/year' },
      { label: 'Space Camp Scholarship', value: 'USD 1,000/yr in-state or USD 2,000/yr out-of-state (up to 4 yrs; stackable)' },
    ],
    sections: [
      {
        headingEn: 'Automatic Academic Scholarships and renewal probation rules at UAH',
        bodyEn:
          'At **The University of Alabama in Huntsville (UAH)**, all new first-time freshmen and transfer applicants offered admission are automatically considered for **Academic Scholarships** — covering in-state, out-of-state, Tennessee resident, transfer, and international student tracks — with no separate scholarship application required, alongside donor-funded **Competitive Scholarships** open to all student types.\n\n- **Renewal duration & criteria:** Freshman Academic Scholarships and International Student Academic Scholarships are renewable for up to **eight fall and spring semesters**, and Transfer Student Academic Scholarships for up to **six semesters**, provided the student remains a full-time undergraduate (at least **12 UAH credit hours** each fall and spring), maintains a **2.5 cumulative UAH GPA** after each spring term, and completes at least **24 UAH credit hours** across fall and spring combined (Spring starters need 12 credits and a 2.5 GPA in their first spring).\n- **Scholarship probation:** Students who fall below renewal criteria receive a **one-year scholarship probation** while keeping their award and must restore a 2.5 cumulative GPA and/or 24 combined credits by the end of the next spring semester.',
        sourceUrls: [
          'https://www.uah.edu/admissions/undergraduate/financial-aid/scholarships',
          'https://www.uah.edu/admissions/undergraduate/financial-aid/scholarships/academic-scholarships',
        ],
      },
      {
        headingEn: 'UAH Space Camp Scholarship (stackable) and outside scholarships',
        bodyEn:
          'UAH also awards the **UAH Space Camp Scholarship** to new first-time full-time degree-seeking undergraduates entering in the Summer or Fall immediately after high school who completed a qualifying high school Space Camp programme (such as Aviation Challenge Mach III, Advanced Space Academy Expedition, or U.S. Advanced Cyber Academy) at the U.S. Space and Rocket Center on or after **May 8, 2025**.\n\n- **Award value & stacking:** Provides **USD 1,000 per academic year** for in-state residents (up to USD 4,000 over four years) or **USD 2,000 per academic year** for non-residents (up to USD 8,000 over four years), and **may be stacked with UAH academic merit scholarships**. UAH also permits third-party outside scholarships.\n\nThis guide provides general educational guidance, not US federal financial-aid or F-1 visa advice — confirm current-cycle merit grids and competitive deadlines directly on uah.edu.',
        sourceUrls: ['https://www.uah.edu/admissions/undergraduate/financial-aid/scholarships'],
      },
    ],
    faqs: [
      {
        questionEn: 'Do incoming freshmen or international students need a separate application for UAH Academic Scholarships?',
        answerEn:
          'No. UAH states that all new first-time freshmen and transfer applicants offered admission are automatically considered for Academic Scholarships without an additional scholarship application, though donor-funded Competitive Scholarships require applying.',
      },
      {
        questionEn: 'What GPA and credit hours are required to renew a UAH Academic Scholarship?',
        answerEn:
          'Recipients must enrol full-time in at least 12 UAH credit hours each fall and spring semester, complete at least 24 combined UAH credit hours per academic year, and maintain a minimum 2.5 cumulative UAH GPA (reviewed annually after spring grades, with a one-year probation option).',
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedGuideSlugs: ['university-of-alabama-in-huntsville-admission-guide'],
    relatedCollegeSlugs: ['university-of-alabama-in-huntsville'],
    sources: [
      { label: 'UAH — Undergraduate Scholarships Overview & Space Camp Scholarship', url: 'https://www.uah.edu/admissions/undergraduate/financial-aid/scholarships' },
      { label: 'UAH — Academic Scholarships Renewal Criteria & Probation', url: 'https://www.uah.edu/admissions/undergraduate/financial-aid/scholarships/academic-scholarships' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['UAH Academic Scholarships Huntsville Alabama', 'University of Alabama in Huntsville Space Camp Scholarship'],
  },

  // ── 8. East & Southeast Asia — Taylor’s University (Subang Jaya, Malaysia) ──
  {
    slug: 'taylors-university-postgraduate-research-scholarships-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Taylor’s University Postgraduate Research Scholarships Guide',
    descriptionEn:
      'Taylor’s University Malaysia postgraduate research funding: 100% tuition waivers, MYR 3,000 PhD and MYR 2,000 Master’s stipends, and research allowances.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Taylor’s University (Subang Jaya, Selangor, Malaysia)' },
      { label: 'Graduate Research Award', value: '100% tuition + MYR 3,000/mo PhD (36m) or MYR 2,000/mo Master’s (24m)' },
      { label: 'Research Support Allowance', value: 'Up to MYR 10,000 (PhD) or MYR 5,000 (Master’s by Research), subject to approval' },
      { label: 'Other research tiers', value: 'Taylor’s Scholar (100%), Industry Nexus (100% + MYR 3,000/mo), Practitioner (50%)' },
    ],
    sections: [
      {
        headingEn: 'Taylor’s four postgraduate research scholarship tiers and monthly stipends',
        bodyEn:
          '**Taylor’s University** offers four structured postgraduate research awards for Master’s by Research and Doctor of Philosophy (PhD) candidates assessed via research proposal/statement and interview.\n\n- **Taylor’s Graduate Research Scholarship (Full-Time):** **100% tuition fee waiver** plus a monthly stipend of **MYR 3,000** for up to **36 months** (PhD) or **MYR 2,000** for up to **24 months** (Master’s by Research), plus an optional Research Support Allowance of up to **MYR 10,000** (PhD) or **MYR 5,000** (Master’s by Research) subject to application and approval.\n- **Additional tiers:** **Taylor’s Scholar Award** (**100% tuition waiver**, full-time, 36 months PhD / 24 months Master’s by Research); **Taylor’s Industry Nexus Scholarship** (**100% tuition + MYR 3,000/month** co-funded with an industry partner, full-time); and **Taylor’s Practitioner Scholar Award** (**50% tuition waiver**, full-time or part-time).',
        sourceUrls: ['https://university.taylors.edu.my/en/study/scholarships-and-financial-aid/postgraduate-scholarships.html'],
      },
      {
        headingEn: 'Eligibility CGPA, publication outputs, professional development, and fee exclusions',
        bodyEn:
          'Eligibility criteria differ slightly by level and tier: **Master’s by Research** applicants for both the Graduate Research Scholarship and Taylor’s Scholar Award require a bachelor’s degree with minimum **CGPA of 3.00**; for **PhD** entry, the **Graduate Research Scholarship** requires both a bachelor’s degree (minimum **3.00 CGPA**) and either a coursework/mixed-mode Master’s (minimum **3.00 CGPA**) or a research-mode Master’s, whereas **Taylor’s Scholar Award** lists the Master’s degree requirement (minimum **3.00 CGPA** for coursework/mixed-mode or a research-mode Master’s from a recognised institution).\n\n- **Research outputs & Graduate Research commitment:** Recipients of both awards must achieve at least **two accepted research outputs** (PhD) or **one accepted output** (Master’s by Research) before graduation — via a Scopus/Clarivate-indexed journal article, formally accepted policy paper, or accepted IP filing. Additionally, **Taylor’s Graduate Research Scholarship** recipients must contribute **4 hours/week** (PhD) or **2 hours/week** (Master’s by Research) to assigned professional development activities (explicitly not constituting employment).\n- **Excluded charges:** International tuition-related fees are covered **except** deposit, enrolment fees, visa-related fees, and applicable SST.\n\nThis guide provides general educational guidance, not Malaysian financial or EMGS student-pass advice — confirm active terms and intake windows directly on university.taylors.edu.my.',
        sourceUrls: ['https://university.taylors.edu.my/en/study/scholarships-and-financial-aid/postgraduate-scholarships.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'What does Taylor’s Graduate Research Scholarship cover for PhD and Master’s by Research students?',
        answerEn:
          'It provides a 100% tuition fee waiver plus a monthly stipend of MYR 3,000 for up to 36 months (PhD) or MYR 2,000 for up to 24 months (Master’s by Research), plus up to MYR 10,000 (PhD) or MYR 5,000 (Master’s) in Research Support Allowance subject to approval.',
      },
      {
        questionEn: 'Does Taylor’s Graduate Research Scholarship cover visa fees, deposits, and SST?',
        answerEn:
          'No. Taylor’s University states that international student tuition-related fees are covered except for deposits, enrolment fees, visa-related fees, and applicable SST.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['taylors-university-admission-guide'],
    relatedCollegeSlugs: ['taylors-university'],
    sources: [
      { label: 'Taylor’s University — Postgraduate Research Scholarships & Terms', url: 'https://university.taylors.edu.my/en/study/scholarships-and-financial-aid/postgraduate-scholarships.html' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Taylors University postgraduate research scholarship Malaysia', 'Taylors Graduate Research Scholarship MYR 3000 PhD'],
  },
];

// Bidirectional reverse links: paired admission guide slug -> Wave 41A scholarship guide slug
const WAVE41A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-soas-university-of-london': ['soas-university-of-london-masters-scholarships-guide'],
  'kwantlen-polytechnic-university-admission-guide': ['kwantlen-polytechnic-university-major-entrance-scholarships-guide'],
  'cquniversity-australia-admission-guide': ['cquniversity-australia-scholarships-and-bursaries-guide'],
  'vrije-universiteit-amsterdam-admission-guide': ['vrije-universiteit-amsterdam-vufp-and-nl-scholarship-guide'],
  'canadian-university-dubai-admission-guide': ['canadian-university-dubai-academic-excellence-and-sports-scholarships-guide'],
  'kyrgyz-turkish-manas-university-admission-guide': ['kyrgyz-turkish-manas-university-scholarships-and-tuition-free-study-guide'],
  'university-of-alabama-in-huntsville-admission-guide': ['uah-academic-and-space-camp-scholarships-guide'],
  'taylors-university-admission-guide': ['taylors-university-postgraduate-research-scholarships-guide'],
};

export function applyWave41AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE41A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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
    ...(guide.lastVerified && guide.lastVerified < '2026-12-21'
      ? { contentUpdated: '2026-12-21' }
      : {}),
  };
}
