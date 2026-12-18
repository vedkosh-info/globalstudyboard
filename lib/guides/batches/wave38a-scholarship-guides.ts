import type { Guide } from '@/lib/guides';

/**
 * Wave 38A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations,
 * all 9 on genuinely previously uncovered institutions with zero prior scholarship guides or presets —
 * 4,114 -> 4,123 guides, lifting Scholarship Tracker presets 326 -> 335):
 *   1. uk-ireland          — Loughborough University Scholarships & Bursaries (UG, PGT, London & PGR)
 *   2. canada              — Bishop's University Entrance, Michael Goldbloom Excellence & Returning Scholarships
 *   3. australia-nz        — Adelaide University International Scholarships (50%, 25%, 15% & 10% Tiers)
 *   4. europe              — Eötvös Loránd University (ELTE) Stipendium Hungaricum, Excellence & State Scholarships
 *   5. middle-east         — RCSI Medical University of Bahrain Medicine, Nursing & Rayaat Scholarships
 *   6. russia              — National University of Uzbekistan (NUU) State Grants, Monthly & Doctoral Stipends
 *   7. usa                 — Albany Law School Merit Scholarships, SUNY Legal Fellowship & Federal Aid
 *   8. east-southeast-asia — Ghent University Global Campus (GUGC) Prospective & AY 2027–28 Current Scholarships
 *   9. india               — IIT Guwahati Institute Merit, Merit-cum-Means, Welfare Funds & MTech/PhD Assistantships
 *
 * Every award amount, eligibility rule, deadline, exclusion, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 HTML and PDF pages on 2026-12-16 in scratch/wave38a-consolidated-provenance.json.
 */
export const WAVE38A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Loughborough University ───────────────────────────────
  {
    slug: 'loughborough-university-scholarships-and-bursaries-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Loughborough University Scholarships & Bursaries Guide',
    descriptionEn:
      'Loughborough University UG/PG scholarships: GBP 10,000 Future Leaders, GBP 6,000 PGT Excellence, GBP 3,000 London awards, UK bursaries & PGR aid.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & campuses', value: 'Loughborough University (Loughborough & London campuses, United Kingdom)' },
      { label: 'UG international awards', value: 'Future Leaders GBP 10,000 (Yr 1); UG Excellence up to GBP 3,000; CS GBP 2,000' },
      { label: 'PGT merit & leadership', value: 'Future Leaders GBP 10,000 (May 3, 2027); Excellence GBP 6,000 Intl / GBP 3,000 UK' },
      { label: 'UK bursaries & PGR', value: 'Care Leaver GBP 5,700/yr; Opportunity GBP 3,000/yr; 20% PGR Alumni Bursary' },
    ],
    sections: [
      {
        headingEn: 'Undergraduate scholarships and bursaries for September 2027 entry',
        bodyEn:
          '**Loughborough University** publishes separate September 2027 undergraduate awards for international fee-paying students, UK fee-status students, and open-status athletes and artists. While selected awards may be combined, non-combinable awards honour the single highest-value scholarship.\n\n- **International undergraduate awards:** **Undergraduate Future Leaders Scholarship** (**GBP 10,000** tuition fee discount for the first year of study), **Undergraduate Excellence Scholarships** (up to **GBP 3,000**), and the **Loughborough Undergraduate Computer Studies Award** (**GBP 2,000** tuition discount for one year on BSc or MSci Computer Science).\n- **UK-only undergraduate bursaries & scholarships:** **Care Leaver Bursary** (**GBP 5,700 per year** for three years; excludes Channel Islands and Isle of Man), **Opportunity Scholarship** (**GBP 3,000 per year** for three years for UK students from low Higher Education participation areas), **Student Experience Access and Participation Support Fund** (up to **GBP 2,000 per year**), **Loughborough University Bursary** (**GBP 1,000 per year**, household-income assessed), **Women in Science Bursary** (**GBP 1,000 per year** for maths or science subjects), and **Sports Bursaries** (**GBP 1,000**).\n- **Open to UK and International undergraduates:** **Sport Scholarships** (up to **GBP 5,000 per year** for athletes competing at least at junior international level), **Santander Brighter Futures Grant** (**GBP 1,000**), **Arts and Music Scholarships** (**GBP 200** cash prize plus up to **GBP 500** funding), and the variable **Hardship Fund**.',
        sourceUrls: ['https://www.lboro.ac.uk/study/undergraduate/fees-funding/scholarships/'],
      },
      {
        headingEn: 'Postgraduate taught scholarships, London campus awards, and doctoral funding',
        bodyEn:
          'Postgraduate taught (PGT) and postgraduate research (PGR) awards span both Loughborough and London campuses with distinct automatic and application-based tracks.\n\n- **Postgraduate Future Leaders Scholarship (Sept 2027, International PGT):** **GBP 10,000** tuition discount for one academic year for self-funded international offer holders; requires a separate application by **3 May 2027** (award decision target **1 July 2027**) and cannot be combined with other scholarships.\n- **Automatic PGT Excellence & London Scholarships:** No separate scholarship application is needed for the **Postgraduate Excellence Scholarship** (first-class honours or international equivalent: **GBP 6,000** international / **GBP 3,000** UK across MA, MSc, PGDip, and PGCert, excluding Sport/Exercise/Health Sciences, MBA, and UK MArch Architecture) or the **London Scholarship** (upper second-class 2.1 honours on the London campus: **GBP 3,000** international / **GBP 1,500** UK). Both combine **only** with the **Alumni discount** (up to **GBP 3,000** for September 2027 entry; Loughborough separately offers a **10% Alumni Bursary** for January 2027 entry).\n- **Targeted PGT & PGR funding:** Master’s listings include **MBA Progress with Purpose** (**50%** off tuition), **Loughborough-Ferguson Trust African Scholarship** (**100%** tuition plus living expenses), **GREAT Scholarships — Germany and Nigeria** (**GBP 10,000**), **Creating Better Futures Master’s Scholarship for African Students** (**GBP 6,000**), **Chevening Partnership**, **Commonwealth Master’s**, and **Inspiring Success** (100% for east Londoners). Research-degree options include the **20% PGR Alumni Bursary**, **China Scholarship Council** (100% tuition, Oct 2027), **Commonwealth Scholarships**, **Postgrad Solutions Bursary** (**GBP 2,000**, London), **Leverhulme Trade Charities Trust** (up to **GBP 5,000/yr**, UK), and **Schlumberger Foundation Faculty for the Future Fellowships** (up to **USD 50,000/yr**).\n\nThis guide provides general educational guidance, not UK financial or UKVI immigration advice — verify active terms, combining restrictions, and fee bands directly on lboro.ac.uk.',
        sourceUrls: [
          'https://www.lboro.ac.uk/study/postgraduate/fees-funding/masters-funding/',
          'https://www.lboro.ac.uk/study/postgraduate/fees-funding/masters-funding/future-leaders-scholarship/',
          'https://www.lboro.ac.uk/study/postgraduate/fees-funding/masters-funding/excellence-scholarship/',
          'https://www.lboro.ac.uk/study/postgraduate/fees-funding/masters-funding/london-scholarship/',
          'https://www.lboro.ac.uk/study/postgraduate/fees-funding/research-degree-funding/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Loughborough’s Postgraduate Excellence Scholarship require a separate form?',
        answerEn:
          'No. Self-funding applicants achieving a first-class honours degree (or international equivalent) are automatically assessed for GBP 6,000 (international) or GBP 3,000 (UK) off tuition, except on excluded Sport, Exercise & Health Sciences, MBA, and UK MArch programmes.',
      },
      {
        questionEn: 'What is the deadline for the Loughborough Postgraduate Future Leaders Scholarship?',
        answerEn:
          'For September 2027 entry, the GBP 10,000 Postgraduate Future Leaders Scholarship requires holding a Loughborough PGT offer and submitting the scholarship form by 3 May 2027, with decision notifications targeted by 1 July 2027.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['how-to-get-admission-in-loughborough-university'],
    relatedCollegeSlugs: ['loughborough-university'],
    sources: [
      {
        label: 'Loughborough University — Undergraduate Scholarships and Bursaries (Sept 2027)',
        url: 'https://www.lboro.ac.uk/study/undergraduate/fees-funding/scholarships/',
      },
      {
        label: 'Loughborough University — Master’s Degree Funding Opportunities',
        url: 'https://www.lboro.ac.uk/study/postgraduate/fees-funding/masters-funding/',
      },
      {
        label: 'Loughborough University — Postgraduate Future Leaders Scholarship (GBP 10,000)',
        url: 'https://www.lboro.ac.uk/study/postgraduate/fees-funding/masters-funding/future-leaders-scholarship/',
      },
      {
        label: 'Loughborough University — Postgraduate Excellence Scholarship (GBP 6,000 / GBP 3,000)',
        url: 'https://www.lboro.ac.uk/study/postgraduate/fees-funding/masters-funding/excellence-scholarship/',
      },
      {
        label: 'Loughborough University — London Scholarship (GBP 3,000 / GBP 1,500)',
        url: 'https://www.lboro.ac.uk/study/postgraduate/fees-funding/masters-funding/london-scholarship/',
      },
      {
        label: 'Loughborough University — Postgraduate Research Degree Funding',
        url: 'https://www.lboro.ac.uk/study/postgraduate/fees-funding/research-degree-funding/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Loughborough University scholarships GBP 10000 Future Leaders Excellence',
      'Loughborough University London scholarship Care Leaver bursary PhD alumni',
    ],
  },

  // ── 2. Canada — Bishop's University ─────────────────────────────────────────
  {
    slug: 'bishops-university-entrance-and-excellence-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: "Bishop's University Entrance & Excellence Scholarships Guide",
    descriptionEn:
      "Bishop's University scholarships: automatic entrance (CAD 1,000–4,000), Michael Goldbloom Excellence (CAD 11,000–17,000/yr), and returning awards.",
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: "Bishop's University (Sherbrooke, Quebec, Canada — CAD 7M+ annual aid pool)" },
      { label: 'Automatic entrance', value: 'CAD 1,000–4,000 (high school) or CAD 1,000–2,000 (CEGEP); deadline March 31' },
      { label: 'Michael Goldbloom', value: 'CAD 17,000/yr (high school) or CAD 11,000/yr (CEGEP); renewable' },
      { label: 'Instalments & returning', value: 'Split Fall/Winter (12 cr; 70% Fall avg); Returning deadline May 1, 2027' },
    ],
    sections: [
      {
        headingEn: 'Automatic, competitive, and Michael Goldbloom entrance scholarships',
        bodyEn:
          '**Bishop’s University** awards more than **CAD 7 million** in endowed scholarships, awards, bursaries, grants, and financial aid, with roughly **55%** of students receiving financial assistance ranging from **CAD 500 to CAD 12,000** each year.\n\n- **Automatic entrance scholarships (no separate form):** First-time university entrants submitting admission applications and supporting documents by **March 31** (for **Fall 2027** consideration) are automatically evaluated using their university-calculated admission average (high school: **CAD 1,000–CAD 4,000**) or R-score (CEGEP: **CAD 1,000–CAD 2,000**). Applicants outside Quebec presenting Canadian Grade 12, IB, French Baccalaureate, A-Levels, or recognized qualifications are eligible.\n- **Competitive entrance scholarships (March 31 deadline):** Require a separate application evaluating academic results alongside leadership, community involvement, volunteering, mentoring, family support, or work impact (no formal leadership title required).\n- **Michael Goldbloom Excellence Scholarship:** Valued at **CAD 17,000 per year** for high school entrants and **CAD 11,000 per year** for CEGEP entrants, renewable subject to published renewal requirements.\n- **Entrance awards & bursaries:** Require a separate application considering academic achievement, extracurriculars, and financial need; in most cases students can hold both an entrance scholarship and a need-based bursary.',
        sourceUrls: ['https://www.ubishops.ca/admissions/scholarships-awards-bursaries/'],
      },
      {
        headingEn: 'Disbursement rules, returning student awards, and external aid options',
        bodyEn:
          'Entrance and returning scholarships follow strict full-time registration and credit thresholds verified by Student Accounts & Financial Aid (**studentaccounts@ubishops.ca**).\n\n- **Two-instalment disbursement (Fall 2027 & Winter 2028):** Entrance scholarships credit in two equal instalments after each term’s add/drop deadline. Receiving the **Fall 2027** instalment requires meeting offer conditions and registering in at least **12 course credits**; receiving the **Winter 2028** instalment requires earning **12+ credits** in Fall 2027, achieving a **Fall average of at least 70%**, and registering in **12+ credits** for Winter 2028.\n- **Returning Awards & Bursaries (deadline Saturday, May 1, 2027 at 4:00 p.m.):** A single online application covers all returning awards (notified mid-August 2027) for students in their first undergraduate degree who were registered in Winter 2027, maintain at least a **55% cumulative average**, register for **12+ credits** in both Fall 2027 and Winter 2028 (excluding lab and EXT credits), and have **24+ credits remaining** before Fall 2027 (against 150 credits for B.Ed. or 120 credits for other degrees).\n- **Government & external aid:** Canadian students may supplement institutional awards with federal/provincial government student aid, **Indspire** funding for First Nations, Inuit, and Metis students, external awards, and bank student lines of credit.\n\nThis guide provides general educational guidance, not Canadian financial aid or Quebec CAQ/study-permit advice — confirm current award terms and tuition directly on ubishops.ca.',
        sourceUrls: [
          'https://www.ubishops.ca/admissions/scholarships-awards-bursaries/',
          'https://www.ubishops.ca/admissions/financial-aid/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What average must Fall 2027 entrants achieve to receive the Winter 2028 scholarship instalment at Bishop’s?',
        answerEn:
          'To receive the Winter 2028 half of an entrance scholarship, students must earn at least 12 course credits at Bishop’s during Fall 2027, achieve a Fall semester average of at least 70%, and register in at least 12 course credits for Winter 2028.',
      },
      {
        questionEn: 'Are students from outside Quebec eligible for Bishop’s University entrance scholarships?',
        answerEn:
          'Yes. Bishop’s confirms that applicants applying with Canadian Grade 12, International Baccalaureate (IB), French Baccalaureate, A-Levels, and other recognized secondary qualifications may be eligible for entrance scholarships.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['bishops-university-admission-guide'],
    relatedCollegeSlugs: ['bishops-university'],
    sources: [
      {
        label: "Bishop's University — Scholarships, Awards & Bursaries (Fall 2027 & Returning)",
        url: 'https://www.ubishops.ca/admissions/scholarships-awards-bursaries/',
      },
      {
        label: "Bishop's University — Canadian Students Financial Aid & External Awards",
        url: 'https://www.ubishops.ca/admissions/financial-aid/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      "Bishop's University entrance scholarships Michael Goldbloom CAD 17000",
      "Bishop's University Sherbrooke returning awards bursaries March 31",
    ],
  },

  // ── 3. Australia & NZ — Adelaide University ─────────────────────────────────
  {
    slug: 'adelaide-university-international-scholarships-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'Adelaide University International Scholarships Guide',
    descriptionEn:
      'Adelaide University international scholarships: 50% Academic Excellence, 25% Emerging Leaders, 15% Merit, and 10% Sibling, Global Alumni & Partner tiers.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & CRICOS', value: 'Adelaide University (South Australia; PRV14404 | CRICOS 04249J)' },
      { label: 'Application-based top tier', value: 'Adelaide Academic Excellence Scholarship — 50% tuition reduction (limited)' },
      { label: 'Automatic merit tiers', value: 'Emerging Leaders Award (25%, distinction) & Merit Scholarship (15%, credit)' },
      { label: 'Automatic 10% affiliation', value: 'Sibling Award (10%), Global Alumni (10%, incl. UniSA/UoA) & Partner Award (10%)' },
    ],
    sections: [
      {
        headingEn: 'International coursework tuition reduction tiers (50%, 25%, and 15%)',
        bodyEn:
          '**Adelaide University** (**PRV14404 / CRICOS 04249J**) offers tiered tuition fee reductions of **up to 50%** for international students commencing eligible undergraduate or postgraduate coursework degrees (with selected scholarships also contributing toward relocation or living costs).\n\n- **Adelaide Academic Excellence Scholarship (50%):** Provides a **50% tuition fee reduction** with limited places for commencing international coursework applicants holding a **high distinction average**. Unlike most Adelaide University international awards, candidates **must complete a separate scholarship application form**.\n- **Adelaide Emerging Leaders Award (25%):** Provides a **25% tuition fee reduction**, **automatically assessed** upon degree application for commencing international coursework students holding a **distinction average**.\n- **Adelaide Merit Scholarship (15%):** Provides a **15% tuition fee reduction**, **automatically assessed** upon degree application for commencing international coursework students holding a **credit average**.',
        sourceUrls: ['https://adelaide.edu.au/study/scholarships/international-students-scholarships/'],
      },
      {
        headingEn: 'Automatic 10% affiliation awards, research scholarships, and exclusions',
        bodyEn:
          'Alongside grade-tiered merit reductions, Adelaide University lists three automatic **10%** coursework awards plus research-degree funding pathways.\n\n- **Adelaide Sibling Award (10%):** Automatically assessed **10% tuition fee reduction** for commencing international coursework students with a sibling currently studying at, or an alumnus of, Adelaide University.\n- **Adelaide Global Alumni Scholarship (10%):** Automatically assessed **10% tuition fee reduction** for international students commencing a coursework degree who previously studied at **Adelaide University**, the **University of South Australia**, or the **University of Adelaide**.\n- **Adelaide Partner Award (10%):** Automatically assessed **10% tuition fee reduction** for commencing international coursework students articulating from an approved Adelaide University partner institution.\n- **Research & broader scholarship finder:** Research degree candidates are directed to Adelaide University’s dedicated **Research degree scholarships** portal, while the main Scholarships directory also lists Aboriginal and Torres Strait Islander, Rural, Regional and Remote, and Sport scholarship categories. Certain programmes are excluded from international coursework scholarships and full terms and conditions apply.\n\nThis guide provides general educational guidance, not Australian financial or Student visa (Subclass 500) advice — verify active excluded-degree lists and terms directly on adelaide.edu.au.',
        sourceUrls: [
          'https://adelaide.edu.au/study/scholarships/international-students-scholarships/',
          'https://adelaide.edu.au/study/scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Adelaide University international coursework scholarships are assessed automatically?',
        answerEn:
          'Adelaide Emerging Leaders (25%), Adelaide Merit (15%), Adelaide Sibling (10%), Adelaide Global Alumni (10%), and Adelaide Partner (10%) are automatically assessed with an eligible degree application; the 50% Adelaide Academic Excellence Scholarship requires a separate application form.',
      },
      {
        questionEn: 'Do former University of Adelaide or UniSA students qualify for the 10% Adelaide Global Alumni Scholarship?',
        answerEn:
          'Yes. Adelaide University specifies that international students who previously studied at Adelaide University, the University of South Australia, or the University of Adelaide are automatically assessed for the 10% Global Alumni Scholarship when commencing an eligible coursework degree.',
      },
    ],
    relatedExamSlugs: ['ielts', 'pte-academic'],
    relatedGuideSlugs: ['university-of-adelaide-admission-guide'],
    relatedCollegeSlugs: ['university-of-adelaide'],
    sources: [
      {
        label: 'Adelaide University — International Students Scholarships (50%, 25%, 15% & 10% Tiers)',
        url: 'https://adelaide.edu.au/study/scholarships/international-students-scholarships/',
      },
      {
        label: 'Adelaide University — Scholarships Hub (International & Research Degrees)',
        url: 'https://adelaide.edu.au/study/scholarships/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Adelaide University international scholarships 50 percent Emerging Leaders Merit',
      'Adelaide University Global Alumni Sibling Partner 10 percent tuition reduction',
    ],
  },

  // ── 4. Europe — Eötvös Loránd University (ELTE) ─────────────────────────────
  {
    slug: 'elte-stipendium-hungaricum-and-state-scholarships-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'ELTE Stipendium Hungaricum & State Scholarships Guide',
    descriptionEn:
      'ELTE Budapest Stipendium Hungaricum (2027/28 deadline Jan 15, 2027), HUF 43,700–180,000 stipends, Excellence Awards & bilateral state scholarships.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Host & office', value: 'Eötvös Loránd University (ELTE, Budapest) — Dept. of Erasmus+ & Intl Programmes' },
      { label: '2027/28 SH deadline', value: '15 January 2027, 14:00 CET (no separate ELTE application required)' },
      { label: 'SH benefits (2026)', value: 'Tuition waiver + dorm/HUF 40,000 housing + HUF 43,700 (UG/M) or 140k–180k (PhD)' },
      { label: 'Excellence & bilateral', value: 'Invitation-only SH Excellence (HUF 140,000/mo boost) & Tempus bilateral awards' },
    ],
    sections: [
      {
        headingEn: 'Stipendium Hungaricum at ELTE: 2027/2028 deadline, stipends, and study fields',
        bodyEn:
          '**Eötvös Loránd University (ELTE)** administers the Hungarian Government’s **Stipendium Hungaricum (SH)** scholarship through its **Department of Erasmus+ and International Programmes** (**sh@dep.elte.hu**; payment enquiries **sh.scholarship.payments@elte.hu** with Neptun code). For the **2027/2028 academic year**, applications are **open until 15 January 2027 at 14:00 (CET)** for citizens from nearly **80 countries and sending partners**.\n\n- **Single-portal submission:** Applicants apply solely inside the official Stipendium Hungaricum online portal by selecting ELTE degree programmes; **no separate application to ELTE is required**.\n- **Published benefits (as of 2026):** Full **exemption from application and tuition fees**, a dormitory place (subject to institutional capacity) or **HUF 40,000 per month** accommodation allowance for 12 months per year, public healthcare services plus supplementary private health insurance, free visa and residence permit administration, free library use, and a monthly stipend of **HUF 43,700** for preparatory, Bachelor’s, and Master’s students, or **HUF 140,000 per month** (years 1–2 training/research) rising to **HUF 180,000 per month** (years 3–4 research/dissertation) for **2+2-year Doctoral programmes**.\n- **ELTE degree fields & levels:** Almost all ELTE international programmes participate across **Education Sciences and Psychology**, **Humanities**, **Informatics**, **Science**, **Social Sciences**, **Primary and Pre-School Education**, and **Business** (1-year Hungarian preparatory course, 3–3.5-year Bachelor’s, 2-year Master’s, and 2+2-year Doctoral tracks).',
        sourceUrls: [
          'https://www.elte.hu/en/current-students/stipendium-hungaricum/before',
          'https://www.elte.hu/en/content/for-stipendium-hungaricum-applicants',
          'https://www.elte.hu/en/current-students/stipendium-hungaricum',
        ],
      },
      {
        headingEn: 'Invitation-only Excellence Awards and Tempus bilateral Hungarian State Scholarships',
        bodyEn:
          'Beyond core Stipendium Hungaricum entry, ELTE publishes two additional national scholarship mechanisms for high-performing enrolled SH holders and bilateral-partner citizens.\n\n- **Stipendium Hungaricum Excellence Award & Hungarian Language Excellence Award:** Strictly **invitation-only** awards administered with the **Tempus Public Foundation** for pre-selected top SH students based on prior academic year achievement (published September 20, 23:59 CEST deadline; open across foreign-language and Hungarian-taught categories). Recipients receive one month of elevated total support at **HUF 140,000** (up from the regular **HUF 43,700**).\n- **Bilateral Hungarian State Scholarships (Tempus Public Foundation):** Open to applicants **over age 18** holding citizenship in countries with a valid bilateral educational work plan with Hungary, with tuition covered by the Hungarian state across four tracks: **partial/semester studies** (3–10 months, Hungarian or English), **full Bachelor/Master/Doctoral programmes** (36/24/36 months, Hungarian-taught except art studies in English), **study visits** (3 days–10 months), and **summer courses** (2–4 weeks). Non-eligible groups include dual Hungarian-foreign citizens, permanent residents of Hungary, immigration/settlement permit holders or applicants, and foreign citizens employed under Hungarian Labour Law. ELTE’s reference page cites the 2024–2025 February/March schedule — confirm active annual Tempus Public Foundation call dates before applying.\n\nThis guide provides general educational guidance, not Hungarian immigration or scholarship-contract advice — verify active 2027/2028 Calls for Applications and Operational Regulations directly on elte.hu and stipendiumhungaricum.hu.',
        sourceUrls: [
          'https://www.elte.hu/en/stipendium-hungaricum-excellence-award-and-hungarian-excellence-award',
          'https://www.elte.hu/en/incoming-mobility/hungarian-state-scholarship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do Stipendium Hungaricum applicants need to submit a separate admission form to ELTE?',
        answerEn:
          'No. ELTE confirms that Stipendium Hungaricum candidates select ELTE degree programmes directly inside the official Stipendium Hungaricum online application portal (deadline 15 January 2027, 14:00 CET for 2027/2028) and do not need to submit a separate ELTE application.',
      },
      {
        questionEn: 'Can any ELTE Stipendium Hungaricum student apply for the SH Excellence Award?',
        answerEn:
          'No. ELTE states that the SH Excellence Award and Hungarian Language Excellence Award operate strictly by direct email invitation for pre-selected top-performing SH students, lifting one month of regular HUF 43,700 support to HUF 140,000.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['how-to-get-admission-in-eotvos-lorand-university'],
    relatedCollegeSlugs: ['eotvos-lorand-university'],
    sources: [
      {
        label: 'ELTE — Stipendium Hungaricum Before Applying (2027/28 Deadline & Stipends)',
        url: 'https://www.elte.hu/en/current-students/stipendium-hungaricum/before',
      },
      {
        label: 'ELTE — How to Apply for Stipendium Hungaricum Applicants',
        url: 'https://www.elte.hu/en/content/for-stipendium-hungaricum-applicants',
      },
      {
        label: 'ELTE — Stipendium Hungaricum Implementation & Contacts',
        url: 'https://www.elte.hu/en/current-students/stipendium-hungaricum',
      },
      {
        label: 'ELTE — Stipendium Hungaricum Excellence Award & Hungarian Excellence Award',
        url: 'https://www.elte.hu/en/stipendium-hungaricum-excellence-award-and-hungarian-excellence-award',
      },
      {
        label: 'ELTE — Bilateral Hungarian State Scholarships (Tempus Public Foundation)',
        url: 'https://www.elte.hu/en/incoming-mobility/hungarian-state-scholarship',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'ELTE Stipendium Hungaricum 2027 2028 deadline HUF 43700 HUF 180000',
      'ELTE Budapest Hungarian State Scholarships SH Excellence Award',
    ],
  },

  // ── 5. Middle East — RCSI Medical University of Bahrain ─────────────────────
  {
    slug: 'rcsi-bahrain-medicine-and-nursing-scholarships-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'RCSI Bahrain Medicine & Nursing Scholarships Guide',
    descriptionEn:
      'RCSI Bahrain 2027/28 scholarships: 1/3 and full MB BCh BAO Medicine concessions, full BSc Nursing scholarship, Rayaat awards & USD 39,500–49,400 fees.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & campus', value: 'RCSI Medical University of Bahrain (Busaiteen, Bahrain)' },
      { label: 'Medicine concessions', value: '2 awards (1/3 fee, open); Dr Shaikh Mohammed full fee (Bahraini only); Apr 25, 2027' },
      { label: 'BSc Nursing award', value: '1 full tuition concession (all nationalities); opens Feb 21, 2027' },
      { label: '2027/28 Medicine fees', value: 'USD 39,500 Bahraini / USD 49,400 Non-Bahraini (fixed for duration; USD 10k deposit)' },
    ],
    sections: [
      {
        headingEn: 'RCSI Bahrain institutional Medicine and Nursing scholarships (2027/28)',
        bodyEn:
          '**RCSI Medical University of Bahrain** administers three multi-year tuition-concession programmes for incoming students alongside a strict single-scholarship rule (holders of another RCSI Bahrain scholarship are ineligible; enquiries **scholarships@rcsi.com**).\n\n- **RCSI Bahrain Medicine Scholarships (two awards, 1/3 fee concession each year):** Open to full or conditional MB, BCh, BAO offer holders; **2027/28 applications open 25 April 2027**. Requirements include an original **300–400 word** community-impact essay (checked for plagiarism and AI-generated content), a volunteer/charity supervisor reference, Scholarships Board interview, and published academic minimums: **A-Levels A, A, A**, **IB >= 39 points**, **AP 5, 5, 5**, **CBSE >= 92%**, **Tawjihiya (Bahrain/Saudi/Kuwait/Oman/UAE) >= 98%**, **SAT >= 1450**, **Pakistani HSSC >= 92%**, **Canadian High School >= 90%**, or **First Class Honours / A-grade GPA** in biomedical/related science.\n- **Dr Shaikh Mohammed Bin Abdulla Al Khalifa Medicine Scholarship (full fee concession each year):** Reserved exclusively for **Bahraini candidates** holding a full or conditional Medicine offer and meeting the exact same curriculum minimums, essays, non-academic reference, and Scholarships Board interview.\n- **RCSI Bahrain Nursing Scholarship (one award, full fee concession each year):** Open to both **Bahraini and non-Bahraini** applicants holding an **Interview Complete Letter** for **BSc in Nursing**; **2027/28 applications open 21 February 2027**, requiring an original **300–400 word essay**, a late-June on-campus **three-person panel interview**, and official announcement in **August** following Ministry of Education confirmations.',
        sourceUrls: ['https://www.rcsi.com/bahrain/undergraduate/application-information/scholarships'],
      },
      {
        headingEn: 'AlMabarrah AlKhalifia Foundation Rayaat awards and 2027/2028 Medicine fee baseline',
        bodyEn:
          'In addition to university-administered concessions, RCSI Bahrain partners with external Bahraini foundations and publishes fixed entry-year tuition rates for budgeting.\n\n- **AlMabarrah AlKhalifia Foundation — Rayaat Scholarship Programmes (Bahraini students):** Includes the **HRH Prince Khalifa bin Salman Al Khalifa Scholarships** and the **Shaikha Moza Bint Hamad Medicine Scholarship**, covering full tuition fees and Rayaat programme benefits for Bahraini applicants meeting both RCSI Bahrain and Foundation selection criteria.\n- **2027/2028 Medicine fee baseline & sponsorship rule:** Published annual tuition for MB, BCh, BAO (all stages) is **USD 39,500** (approx. **BHD 14,900**) for **Bahraini Nationals** and **USD 49,400** (approx. **BHD 18,600**) for **Non-Bahraini Nationals**, including a personal computer device and remaining fixed at the entry-year rate for the duration of study (approved by Bahrain’s Higher Education Council; offer acceptance requires a **USD 10,000** non-refundable deposit). Sponsored or scholarship students must submit a valid awarding-body confirmation letter upon offer acceptance, or self-funding terms apply.\n\nThis guide provides general educational guidance, not Bahraini regulatory, sponsorship, or visa advice — verify active 2027/28 scholarship terms and fee policies directly on rcsi.com/bahrain.',
        sourceUrls: [
          'https://www.rcsi.com/bahrain/undergraduate/application-information/scholarships',
          'https://www.rcsi.com/bahrain/undergraduate/medicine/fees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When do 2027/28 scholarship applications open at RCSI Medical University of Bahrain?',
        answerEn:
          'RCSI Bahrain lists 21 February 2027 as the opening date for the 2027/28 BSc Nursing Scholarship (full fee concession) and 25 April 2027 for the 2027/28 Medicine Scholarships (1/3 fee concessions).',
      },
      {
        questionEn: 'What academic thresholds are published for RCSI Bahrain Medicine Scholarships?',
        answerEn:
          'Published minimums include A-Levels A, A, A, IB >= 39 points, AP 5, 5, 5, CBSE >= 92%, Tawjihiya >= 98%, SAT >= 1450, Pakistani HSSC >= 92%, Canadian High School >= 90%, or First Class Honours / A-grade GPA in a biomedical/related science degree.',
      },
    ],
    relatedExamSlugs: ['ielts', 'casper'],
    relatedGuideSlugs: ['rcsi-medical-university-of-bahrain-admission-guide'],
    relatedCollegeSlugs: ['rcsi-medical-university-of-bahrain'],
    sources: [
      {
        label: 'RCSI Bahrain — Institutional Medicine, Nursing & Rayaat Scholarships (2027/28)',
        url: 'https://www.rcsi.com/bahrain/undergraduate/application-information/scholarships',
      },
      {
        label: 'RCSI Bahrain — Undergraduate Medicine Tuition Fees & Sponsorship Rules (2027/28)',
        url: 'https://www.rcsi.com/bahrain/undergraduate/medicine/fees',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'RCSI Bahrain scholarships 2027 28 Medicine Nursing Rayaat',
      'RCSI Medical University of Bahrain tuition USD 39500 USD 49400',
    ],
  },

  // ── 6. Russia & CIS — National University of Uzbekistan (NUU) ───────────────
  {
    slug: 'national-university-of-uzbekistan-state-grants-and-stipends-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'National University of Uzbekistan (NUU) Stipends Guide',
    descriptionEn:
      'National University of Uzbekistan (NUU) Tashkent monthly stipends (basic 517,880 to doctorate 6,320,400 UZS), 55% standing rules & Presidential awards.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'National University of Uzbekistan named after Mirzo Ulugbek (Tashkent)' },
      { label: 'Student monthly stipends', value: '517,880 (Basic); 621,456 (+20% Excellent); 776,820 (+50% Disabled) [UZS]' },
      { label: 'Doctoral stipends', value: '4,379,200 (Trainee-researcher); 4,946,840 (Basic PhD); 6,320,400 (Doctorate) [UZS]' },
      { label: 'Award cycle & standing', value: 'Twice per year after final control; <55% unexcused debt suspends grant stipend' },
    ],
    sections: [
      {
        headingEn: 'Published monthly student, trainee-researcher, and doctoral stipends',
        bodyEn:
          '**National University of Uzbekistan named after Mirzo Ulugbek (NUU)** awards stipends **twice per academic year** by order of the Rector after announcement of the previous semester’s final control results, paid from the first day of each academic semester month.\n\n- **Published monthly stipend schedule (Uzbekistan’s national currency, UZS — printed as numeric figures on NUU’s English scholarship page without an explicit currency symbol):**\n  - **Basic scholarship:** **517,880** per month.\n  - **“Excellent” academic standing (+20%):** **621,456** per month.\n  - **“Disabled” category support (+50%):** **776,820** per month.\n  - **Trainee-researcher:** **4,379,200** per month.\n  - **Basic doctoral studies:** **4,946,840** per month.\n  - **Doctorate:** **6,320,400** per month.\n- **Presidential state scholarships:** NUU also publishes eligibility information for **State Scholarships named by the President of the Republic of Uzbekistan**, referencing Cabinet resolution **VMQ No. 226 (October 13, 2008)**.',
        sourceUrls: ['https://nuu.uz/en/stipendiya/'],
      },
      {
        headingEn: 'State-grant academic standing, debt clearance, and payment-contract rules',
        bodyEn:
          'Continuity of monthly stipends at NUU depends on whether a student studies on a **state grant** or a **scholarship-bearing payment contract** and on semester rating outcomes.\n\n- **Academic-debt suspension (state grant):** State-grant students who incur academic debt for unexcused reasons (**less than 55% rating** in one or more subjects) lose the right to receive a stipend starting from the first day of the next academic semester month.\n- **Stipend restoration after debt clearance:** Students who clear their academic debt in the prescribed manner (**55% or higher** in the relevant subjects) and hold **fewer than 30%** of subjects at a “satisfactory” rating (defined as a rating indicator below **71 points**) regain the **basic scholarship** from the first day of the month following the debt-cancellation period through the next academic semester.\n- **Payment-contract stipend holders:** Students enrolled on a scholarship-included payment contract receive the basic scholarship amount at the end of the academic semester regardless of subject performance indicators.\n\nThis guide provides general educational guidance, not Uzbekistan statutory-grant or visa advice — because national stipend decrees are revised periodically, confirm current academic-year UZS rates directly on nuu.uz.',
        sourceUrls: ['https://nuu.uz/en/stipendiya/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How often does the National University of Uzbekistan review and award student stipends?',
        answerEn:
          'NUU awards scholarships twice per academic year by order of the Rector following the release of the previous semester’s final control results, paid from the first day of each semester month.',
      },
      {
        questionEn: 'What causes a state-grant student at NUU to lose monthly stipend eligibility?',
        answerEn:
          'Unexcused academic debt (scoring below a 55% rating in one or more subjects) deprives a state-grant student of stipend payments from the first day of the following semester; eligibility at the basic rate can resume once debt is cleared (>=55%) with fewer than 30% of subjects rated below 71 points.',
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedGuideSlugs: ['national-university-of-uzbekistan-admission-guide'],
    relatedCollegeSlugs: ['national-university-of-uzbekistan'],
    sources: [
      {
        label: 'National University of Uzbekistan (NUU) — Scholarship Rules & Monthly Stipend Schedule',
        url: 'https://nuu.uz/en/stipendiya/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'National University of Uzbekistan NUU scholarship monthly stipend UZS',
      'NUU Tashkent basic doctorate stipend state grant 55 percent rule',
    ],
  },

  // ── 7. USA — Albany Law School ──────────────────────────────────────────────
  {
    slug: 'albany-law-school-merit-scholarships-and-suny-fellowship-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'Albany Law School Merit Scholarships & SUNY Fellowship',
    descriptionEn:
      'Albany Law School non-conditional J.D. merit scholarships, guaranteed SUNY Legal Fellowship (Apr 15), Sandman Fellowship, FAFSA G02886 & 2026–27 tuition.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & policy', value: 'Albany Law School (Albany, NY) — zero conditional scholarships since Fall 2022' },
      { label: 'Merit & SUNY awards', value: 'Automatic J.D. merit review + guaranteed 3-yr SUNY Legal Fellowship (Apr 15)' },
      { label: 'FAFSA & federal loans', value: 'Title IV Code G02886; post-Jul 2026 Unsub caps USD 50,000 JD / USD 20,500 MS/LLM' },
      { label: '2026–27 tuition baseline', value: 'USD 66,554 (3-Yr JD), USD 49,916 (4-Yr JD), USD 59,898 (11-mo Flex JD)' },
    ],
    sections: [
      {
        headingEn: 'Non-conditional J.D. merit awards, SUNY Legal Fellowship, and campus fellowships',
        bodyEn:
          '**Albany Law School** aligns its scholarship disclosures with **ABA Standard 509(e)**: beginning with the **Fall 2022** entering class, the school **no longer offers conditional scholarships** (renewal depends solely on maintaining ordinary good academic standing specified in the offer).\n\n- **Automatic J.D. Merit Scholarships:** Every admitted Juris Doctor candidate is automatically considered by the Admissions Committee at acceptance based on application strength — **no separate scholarship application is required**.\n- **SUNY Legal Fellowship (J.D. only):** All graduates awarded a Bachelor’s degree from any **SUNY institution** who enroll at Albany Law School and submit a completed application by **April 15** receive a guaranteed scholarship for **up to three years**, automatically renewed in good standing. Any SUNY graduate qualifying for a larger merit award receives that larger award in place of the SUNY Legal Fellowship.\n- **Research fellowships, emergency aid & Yellow Ribbon:** Albany Law School offers stipended J.D. fellowships such as the **Edgar and Margaret Sandman Fellowship** (a second-year student spending a full year at the Government Law Center authoring a major study and statewide forum), the **Helen T. Wilkinson Memorial Student Assistance / Student Emergency Fund** (open to any student facing health or family emergencies), writing competitions, and **Yellow Ribbon Program** tuition assistance for eligible U.S. veterans and dependents holding a 100% Post-9/11 GI Bill Certificate of Eligibility.',
        sourceUrls: ['https://www.albanylaw.edu/applications-admissions/general-scholarship-opportunities'],
      },
      {
        headingEn: 'FAFSA (Title IV G02886), post-July 2026 federal loan caps, and 2026–27 COA baseline',
        bodyEn:
          'Eligible domestic graduate and J.D. students pair institutional scholarships with federal financial aid administered by the Financial Aid Office (**finaid@albanylaw.edu**).\n\n- **FAFSA & federal loan limits:** File the FAFSA electronically starting **October 1** using Title IV Code **G02886** (graduate/J.D. students are automatically independent, excluding parental income and assets) and complete Loan Entrance Counseling and the Unsubsidized Master Promissory Note on **studentaid.gov**. Published **Federal Unsubsidized Loan** annual maximums (effective after **July 1, 2026**) are **USD 50,000** for J.D. students and **USD 20,500** for M.S./LL.M. students (half-time minimum applies: 5+ credits/semester for J.D.; 2025–26 fixed rate **7.94%**, **1.057%** origination fee, six-month grace period; prorated below full-time).\n- **2026–27 Cost of Attendance tuition reference:** Residential **Three-Year J.D.** nine-month tuition is **USD 66,554** (**Four-Year J.D.** charged at 75%: **USD 49,916**), and **Eleven-Month Flex J.D.** tuition is **USD 59,898**, before billed school fees (**SBA USD 200**, **Registration USD 40**, **Bar Success USD 380**) and living expenses.\n\nThis guide provides general educational guidance, not U.S. federal loan, VA benefit, or tax advice — verify active federal loan regulations and scholarship offers directly on albanylaw.edu and studentaid.gov.',
        sourceUrls: [
          'https://www.albanylaw.edu/applications-admissions/financial-aid',
          'https://www.albanylaw.edu/applications-admissions/cost-attendance-residential-juris-doctor-jd-students',
          'https://www.albanylaw.edu/applications-admissions/cost-attendance-flex-juris-doctor-jd-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Albany Law School offer conditional J.D. scholarships?',
        answerEn:
          'No. Under its ABA Standard 509(e) disclosure, Albany Law School ended conditional scholarships beginning with the Fall 2022 entering class; annual merit renewal depends only on remaining in good academic standing.',
      },
      {
        questionEn: 'Who qualifies for the guaranteed SUNY Legal Fellowship at Albany Law School?',
        answerEn:
          'Graduates holding a Bachelor’s degree from any SUNY institution who submit a completed J.D. application by April 15 and enroll at Albany Law School receive the guaranteed SUNY Legal Fellowship for up to three years (replaced if they earn a larger merit award).',
      },
    ],
    relatedExamSlugs: ['lsat', 'toefl', 'ielts'],
    relatedGuideSlugs: ['albany-law-school-admission-guide'],
    relatedCollegeSlugs: ['albany-law-school'],
    sources: [
      {
        label: 'Albany Law School — General Scholarship Opportunities, ABA 509(e) & SUNY Fellowship',
        url: 'https://www.albanylaw.edu/applications-admissions/general-scholarship-opportunities',
      },
      {
        label: 'Albany Law School — Financial Aid, FAFSA G02886 & Federal Loans',
        url: 'https://www.albanylaw.edu/applications-admissions/financial-aid',
      },
      {
        label: 'Albany Law School — 2026–27 Residential J.D. Cost of Attendance',
        url: 'https://www.albanylaw.edu/applications-admissions/cost-attendance-residential-juris-doctor-jd-students',
      },
      {
        label: 'Albany Law School — 2026–27 Flex J.D. Cost of Attendance',
        url: 'https://www.albanylaw.edu/applications-admissions/cost-attendance-flex-juris-doctor-jd-students',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Albany Law School merit scholarships non-conditional SUNY Legal Fellowship',
      'Albany Law School FAFSA G02886 2026 27 JD tuition Yellow Ribbon',
    ],
  },

  // ── 8. East & Southeast Asia — Ghent University Global Campus (GUGC) ────────
  {
    slug: 'ghent-university-global-campus-scholarships-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Ghent University Global Campus (GUGC) Scholarships Guide',
    descriptionEn:
      'GUGC Incheon scholarships: Sciences Excellence & Dare to Think (up to 100%), 4-yr International 50%, AY 2027–28 KRW 18.96M cap, Merit Tiers & Bursary.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & campus', value: 'Ghent University Global Campus (Songdo, Incheon, South Korea)' },
      { label: 'Prospective awards', value: 'Sciences Excellence (50–100%), Dare to Think (50–100%), Intl 50% (4 yrs), Sibling 25%' },
      { label: 'AY 2027–28 annual cap', value: 'KRW 18,960,000 max (100% of 60-credit tuition; KRW 3M basic fixed fee excluded)' },
      { label: 'Current-student tiers', value: 'Presidential (100%), 45 Academic Merit tiers, Bursary KRW 9M, All-Rounder KRW 5M' },
    ],
    sections: [
      {
        headingEn: 'Prospective student scholarships and 4-year renewal rules',
        bodyEn:
          '**Ghent University Global Campus (GUGC)** deducts institutional scholarships directly from semester tuition invoices in two equal halves. All percentages apply strictly to per-credit undergraduate tuition (60 credits under the standard model trajectory) and **exclude the non-refundable KRW 3,000,000 annual basic fixed fee**.\n\n- **Prospective student awards (no duplication — highest value applies):**\n  - **Sciences Excellence Scholarship (one year):** **100%**, **75%**, or **50%** tuition waiver for outstanding performance in the GUGC Scholarship Exam (Mathematics, Chemistry, Biology) — listed on the financial aids page as **KRW 18,000,000 / 13,500,000 / 9,000,000** at the AY 2026–27 rate (**KRW 300,000/credit**).\n  - **Dare to Think Scholarship (one year):** **100%** or **50%** tuition waiver for top-performing applicants in admission evaluations.\n  - **International Student Scholarship (four years):** **50%** tuition waiver for top-performing visa-eligible international students where both the applicant and parent(s) hold foreign nationality prior to starting high-school-equivalent education.\n  - **Sibling’s Scholarship (one year):** **25%** (**KRW 4,500,000**) for new students with a sibling currently enrolled at GUGC.\n- **Four-year renewal condition:** Maintaining a four-year scholarship requires passing **every course** in the preceding academic year with a score of **at least 10 out of 20** (eight semesters for September starters; nine semesters for March preparatory starters).',
        sourceUrls: [
          'https://www.ghent.ac.kr/~financial_aids',
          'https://www.ugent.be/globalcampus/en/study/fees.htm',
        ],
      },
      {
        headingEn: 'AY 2027–2028 current-student scholarships, combining exceptions, and leave rules',
        bodyEn:
          'GUGC’s official **Scholarship Information for AY 2027–2028 (issued June 12, 2026)** updates the annual maximum scholarship cap to **KRW 18,960,000** (matching the AY 2027–28 rate of **KRW 316,000 per credit** for 60 credits, beside the KRW 3,000,000 basic fixed fee for **KRW 21,960,000** total; 50% equals **KRW 4,740,000/semester** or **KRW 9,480,000/year**).\n\n- **Published AY 2027–2028 current-student tiers (announced September; enquiries gugc_scholarship@ugent.be):**\n  - **Presidential Scholarship (100% — KRW 18,960,000):** 1 recipient entering BA2–BA4; application required; must pass all prior-year courses.\n  - **Academic Merit-Based Scholarship (automatic, up to 45 recipients across BA2–BA4):** First Tier **100%** (3 students — 1 per year group), Second Tier **75%** (6), Third Tier **50%** (9), Fourth Tier **25%** (12), and Fifth Tier **12.5%** (15).\n  - **Bursary Scholarship:** **KRW 9,000,000** (up to 8 recipients; application required; need and merit).\n  - **GUGC All-Rounder Scholarship:** **KRW 5,000,000** (up to 6 recipients; application required).\n  - **GUGC Contribution Scholarship:** **KRW 3,000,000** (1 team), **KRW 1,500,000** (2 teams), or **KRW 1,000,000** (3 teams) via the GUGC Idea Competition.\n- **Overlap & Leave of Absence rules:** Only the **GUGC Volunteer Scholarship** (**KRW 1,000,000** Student Council President/VP [2]; **KRW 500,000** elected Council members [7]) and **UGent Semester Scholarship** (**KRW 1,000,000** during the Ghent home-campus semester) may be combined with another scholarship, capped at **100% of tuition** with a record of paid tuition in the preceding semester. Taking a Leave of Absence forfeits a scholarship except for documented illness, mandatory military service, natural disasters, nationally controlled infectious disease, or pregnancy/childbirth.\n\nThis guide provides general educational guidance, not Korean visa or tax advice — confirm active application windows and forms directly on ghent.ac.kr.',
        sourceUrls: [
          'https://www.ghent.ac.kr/data/attach/scholarship/Scholarship%20Information%20for%20AY2027-2028_Final_.pdf',
          'https://www.ugent.be/globalcampus/en/study/fees.htm',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do GUGC scholarships cover the KRW 3,000,000 basic fixed fee?',
        answerEn:
          'No. GUGC states that percentage-based scholarships are calculated solely on the 60-credit annual tuition fee (KRW 18,000,000 in AY 2026–27; KRW 18,960,000 in AY 2027–28) and exclude the non-refundable KRW 3,000,000 basic fixed fee.',
      },
      {
        questionEn: 'Can GUGC students combine two institutional scholarships?',
        answerEn:
          'Normally only the highest-value scholarship applies; however, the GUGC Volunteer Scholarship (KRW 500,000–1,000,000) and UGent Semester Scholarship (KRW 1,000,000) may be combined with another award provided total aid does not exceed 100% of tuition and prior-semester tuition was paid.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['ghent-university-global-campus-admission-guide'],
    relatedCollegeSlugs: ['ghent-university-global-campus'],
    sources: [
      {
        label: 'Ghent University Global Campus — Financial Aids & Prospective Student Scholarships',
        url: 'https://www.ghent.ac.kr/~financial_aids',
      },
      {
        label: 'Ghent University Global Campus — Scholarship Information for AY 2027–2028 (PDF)',
        url: 'https://www.ghent.ac.kr/data/attach/scholarship/Scholarship%20Information%20for%20AY2027-2028_Final_.pdf',
      },
      {
        label: 'Ghent University — Global Campus Korea Tuition Fee Schedule (AY 2026–27 & 2027–28)',
        url: 'https://www.ugent.be/globalcampus/en/study/fees.htm',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Ghent University Global Campus GUGC scholarships KRW 18960000 AY 2027 2028',
      'GUGC Incheon Sciences Excellence Dare to Think Academic Merit Bursary',
    ],
  },

  // ── 9. India — Indian Institute of Technology Guwahati ──────────────────────
  {
    slug: 'iit-guwahati-scholarships-and-financial-assistance-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'common',
    titleEn: 'IIT Guwahati Scholarships & Financial Assistance Guide',
    descriptionEn:
      'IIT Guwahati financial assistance: Institute Merit (IMS), Merit-cum-Means (up to 25%), SC/ST aid, Director’s Special awards, welfare funds & MTech/PhD aid.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Indian Institute of Technology Guwahati (Guwahati, Assam, India)' },
      { label: 'UG/PG merit & means', value: 'IMS (class toppers Yr 2+), McM (up to 25% non-SC/ST) & SC-ST Scholarships' },
      { label: 'Special & welfare funds', value: 'Director’s Special (max 5/yr), STAF travel, SCF contingency, SCAF & SBF loans' },
      { label: 'PG & doctoral funding', value: 'MTech/PhD Assistantships, CSIR/UGC-JRF, Visvesvaraya PhD & Project Mode' },
    ],
    sections: [
      {
        headingEn: 'Institute Merit (IMS), Merit-cum-Means (McM), SC/ST, and Director’s scholarships',
        bodyEn:
          '**Indian Institute of Technology Guwahati (IIT Guwahati)** operates a suite of merit-based, income-based, and discretionary scholarships across its **BTech, BDes, MSc, and MA** programmes alongside external government and private-trust schemes.\n\n- **Institute Merit Scholarship (IMS):** Awarded to year-wise **class toppers across all streams** in BTech, BDes, MSc, and MA programmes starting from the **second year onward**.\n- **Institute Merit-cum-Means (McM) Scholarships:** Awarded strictly on a merit-cum-means basis to **up to 25% of non-SC/ST students** enrolled in BTech, BDes, MSc, and MA programmes.\n- **SC-ST Scholarships:** Granted to all BTech, BDes, MSc, and MA students belonging to SC/ST categories who meet the institute’s specified parental income threshold.\n- **Director’s Special Scholarship:** The Director holds the prerogative to award a Special Scholarship to a **maximum of 5 students per year** strictly on a genuine means basis (awarded only where deserving cases exist).\n- **External scholarships:** Where institute ordinances and rules permit, students may also avail central-sector government schemes, state-government scholarships, and private-trust awards.',
        sourceUrls: ['https://www.iitg.ac.in/iitg_page_details?page=10/financial-assistance'],
      },
      {
        headingEn: 'Student welfare funds, interest-free Loans of Honour, and MTech/PhD assistantships',
        bodyEn:
          'Beyond recurring scholarships, IIT Guwahati maintains four targeted student-support funds and broad postgraduate research funding channels.\n\n- **Conference & hardship support funds:**\n  - **Student Travel Assistance Fund (STAF):** Supports meritorious students presenting papers or attending national and international conferences, workshops, symposia, and scientific meetings.\n  - **Student Contingency Fund (SCF):** Assists students encountering unexpected serious accidents, illness, or family calamities during their studies.\n  - **Student Childcare Assistance Fund (SCAF):** Assists married student parents experiencing financial difficulty educating their child or children.\n  - **Students’ Brotherhood Fund (SBF):** Provides interest-free refundable **“Loans of Honour”** to deserving applicants for educational or medical expenses.\n- **MTech and PhD Assistantships & doctoral funding tracks:** IIT Guwahati confirms that **Assistantships** are provided to most students admitted to **MTech and PhD programmes**. The official Academic Admissions portal further details regular studentship categories, **Special Scheme for CSIR/UGC-JRF**, **Visvesvaraya PhD Scheme**, **Project Mode** PhD, and Dual MTech/MS + PhD tracks.\n\nThis guide provides general educational guidance, not statutory fee-waiver or fellowship advice — verify active income ceilings, renewal ordinances, and stipend notifications directly on iitg.ac.in.',
        sourceUrls: [
          'https://www.iitg.ac.in/iitg_page_details?page=10/financial-assistance',
          'https://www.iitg.ac.in/acad/admission/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What proportion of non-SC/ST students can receive IIT Guwahati’s Merit-cum-Means (McM) scholarship?',
        answerEn:
          'IIT Guwahati’s Financial Assistance page states that Institute Merit-cum-Means (McM) Scholarships are awarded strictly on a merit-cum-means basis to up to 25% of non-SC/ST students in BTech, BDes, MSc, and MA programmes.',
      },
      {
        questionEn: 'Does IIT Guwahati offer conference travel or emergency student support funds?',
        answerEn:
          'Yes. IIT Guwahati lists the Student Travel Assistance Fund (STAF) for national and international conferences, the Student Contingency Fund (SCF) for serious accidents or family calamities, the Student Childcare Assistance Fund (SCAF), and interest-free refundable Loans of Honour under the Students’ Brotherhood Fund (SBF).',
      },
    ],
    relatedExamSlugs: ['jee-advanced', 'uceed', 'gate', 'iit-jam'],
    relatedGuideSlugs: ['how-to-get-admission-in-iit-guwahati'],
    relatedCollegeSlugs: ['iit-guwahati'],
    sources: [
      {
        label: 'IIT Guwahati — Financial Assistance, Scholarships, Welfare Funds & Assistantships',
        url: 'https://www.iitg.ac.in/iitg_page_details?page=10/financial-assistance',
      },
      {
        label: 'IIT Guwahati — Academic Admissions & Doctoral/PG Studentship Categories',
        url: 'https://www.iitg.ac.in/acad/admission/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'IIT Guwahati scholarships IMS Merit-cum-Means McM 25 percent SC ST',
      'IIT Guwahati STAF SCF SBF Loans of Honour MTech PhD assistantships',
    ],
  },
];

const WAVE38A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-loughborough-university': [
    'loughborough-university-scholarships-and-bursaries-guide',
  ],
  'bishops-university-admission-guide': [
    'bishops-university-entrance-and-excellence-scholarships-guide',
  ],
  'university-of-adelaide-admission-guide': [
    'adelaide-university-international-scholarships-guide',
  ],
  'how-to-get-admission-in-eotvos-lorand-university': [
    'elte-stipendium-hungaricum-and-state-scholarships-guide',
  ],
  'rcsi-medical-university-of-bahrain-admission-guide': [
    'rcsi-bahrain-medicine-and-nursing-scholarships-guide',
  ],
  'national-university-of-uzbekistan-admission-guide': [
    'national-university-of-uzbekistan-state-grants-and-stipends-guide',
  ],
  'albany-law-school-admission-guide': [
    'albany-law-school-merit-scholarships-and-suny-fellowship-guide',
  ],
  'ghent-university-global-campus-admission-guide': [
    'ghent-university-global-campus-scholarships-guide',
  ],
  'how-to-get-admission-in-iit-guwahati': [
    'iit-guwahati-scholarships-and-financial-assistance-guide',
  ],
};

// Concise <=155-char meta descriptions for the 7 pre-2026-12-16 paired admission guides
// (eliminates SERP truncation ellipses while stamping contentUpdated: '2026-12-16').
const WAVE38A_PAIRED_DESCRIPTION_OVERRIDES: Record<string, string> = {
  'how-to-get-admission-in-loughborough-university':
    'Loughborough University admissions across its East Midlands UG campus and London PG campus: UCAS, placements, scholarships, and UK student visas.',
  'bishops-university-admission-guide':
    "Bishop's University (Sherbrooke, Quebec) admissions: Williams Business, Natural Sciences, CEGEP vs Grade 12, entrance scholarships, and Quebec CAQ.",
  'university-of-adelaide-admission-guide':
    'Adelaide University (formed January 2026 from Adelaide & UniSA) admissions: entry requirements, English proof, intakes, and international scholarships.',
  'how-to-get-admission-in-eotvos-lorand-university':
    'Eötvös Loránd University (ELTE) Budapest admissions: nine faculties, Felvi.hu vs direct English portal, Stipendium Hungaricum, and OIF residence rules.',
  'rcsi-medical-university-of-bahrain-admission-guide':
    'RCSI Medical University of Bahrain (Busaiteen) admissions: 5- and 6-year MB BCh BAO Medicine, Casper, BSc/MSc Nursing, scholarships, and visas.',
  'national-university-of-uzbekistan-admission-guide':
    'National University of Uzbekistan (NUU) Tashkent admissions: 12+ faculties, Study in Uzbekistan foreign entry, daraja.ilmiy.uz PhD, and stipends.',
  'how-to-get-admission-in-iit-guwahati':
    'IIT Guwahati admissions across B.Tech., B.S., B.Des. (UCEED), M.Tech., M.Sc., M.Des., MBA, international tracks, and institute financial assistance.',
};

const WAVE38A_STRIP_BACKTICKS_SLUGS = new Set([
  'national-university-of-uzbekistan-admission-guide',
  'how-to-get-admission-in-iit-guwahati',
]);

function stripBackticks(value: string): string {
  return value.replace(/`/g, '');
}

export function applyWave38AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE38A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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

  const descOverride = WAVE38A_PAIRED_DESCRIPTION_OVERRIDES[guide.slug];
  const needsClean = WAVE38A_STRIP_BACKTICKS_SLUGS.has(guide.slug);

  return {
    ...guide,
    ...(descOverride ? { descriptionEn: descOverride } : {}),
    ...(needsClean
      ? {
          keyFacts: guide.keyFacts?.map((kf) => ({
            ...kf,
            label: stripBackticks(kf.label),
            value: stripBackticks(kf.value),
          })),
          sections: guide.sections.map((s) => ({
            ...s,
            headingEn: stripBackticks(s.headingEn),
            bodyEn: stripBackticks(s.bodyEn),
            ...(s.bullets ? { bullets: s.bullets.map(stripBackticks) } : {}),
          })),
          faqs: guide.faqs.map((f) => ({
            ...f,
            questionEn: stripBackticks(f.questionEn),
            answerEn: stripBackticks(f.answerEn),
          })),
          sources: guide.sources.map((src) => ({
            ...src,
            label: stripBackticks(src.label),
          })),
        }
      : {}),
    relatedGuideSlugs: merged,
    ...(guide.lastVerified && guide.lastVerified < '2026-12-16'
      ? { contentUpdated: '2026-12-16' }
      : {}),
  };
}
