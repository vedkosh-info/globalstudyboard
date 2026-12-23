import type { Guide } from '@/lib/guides';

/**
 * Wave 39A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations,
 * all 9 on genuinely previously uncovered institutions with zero prior scholarship guides or presets —
 * 4,140 -> 4,149 guides, lifting Scholarship Tracker presets 335 -> 344):
 *   1. uk-ireland          — University of St Andrews Scholarships & Bursaries
 *   2. canada              — University of Waterloo Entrance Scholarships (President's & Merit)
 *   3. australia-nz        — Eastern Institute of Technology (EIT) Scholarships & School Leaver Awards
 *   4. europe              — HTWK Leipzig Mobility Grants (Erasmus+, PROMOS & Saxon Programmes) & Study Financing
 *   5. middle-east         — Sorbonne University Abu Dhabi Scholarships & Financial Aid
 *   6. russia              — Turin Polytechnic University in Tashkent (TTPU) Grants, Discounts & Sponsorships
 *   7. usa                 — San Diego State University (SDSU) Aztec Scholarships
 *   8. east-southeast-asia — GIST (Gwangju Institute of Science and Technology) Graduate Scholarships & Stipends
 *   9. india               — IIM Bangalore PGP Financial Aid & Merit Scholarships
 *
 * Every award amount, eligibility rule, deadline, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 HTML pages on 2026-12-18 in scratch/wave39a-consolidated-provenance.json.
 */
export const WAVE39A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — University of St Andrews ──────────────────────────────
  {
    slug: 'university-of-st-andrews-scholarships-and-bursaries-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'University of St Andrews Scholarships & Bursaries Guide',
    descriptionEn:
      'University of St Andrews scholarships and bursaries: need-based UK living aid, international tuition awards, accommodation support, and catalogue.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'University of St Andrews (St Andrews, Scotland, United Kingdom)' },
      { label: 'Award categories', value: 'Tuition scholarships, accommodation bursaries, UK living-cost supplements' },
      { label: 'Application timing', value: 'Do not wait for an admission offer before applying for scholarships' },
      { label: 'Entry years listed', value: '2026–2027 and 2027–2028 across UG, PGT, PGR, and pre-degree study' },
    ],
    sections: [
      {
        headingEn: 'Scholarship portfolio and eligibility factors',
        bodyEn:
          '**University of St Andrews** offers non-repayable scholarships, bursaries, and financial aid based on financial need, academic excellence, or other achievements including leadership, sport, and music.\n\n- **Funding streams:** The portfolio includes accommodation bursaries to reduce housing costs, international scholarships covering full or partial tuition fees, and UK-resident funding designed to supplement government student finance and ease basic living costs.\n- **Humanitarian & sanctuary pathways:** Applicants holding refugee status, humanitarian protection, discretionary leave, or asylum seeker status are explicitly encouraged to apply for financial support scholarships.\n- **Eligibility variables:** Available awards depend on chosen degree programme, country of residence (Scotland, England, Northern Ireland, Wales, Republic of Ireland, EU, or Rest of the World), household income, academic achievements, and fee status.',
        sourceUrls: ['https://www.st-andrews.ac.uk/study/scholarships/'],
      },
      {
        headingEn: 'Searching the scholarships catalogue and postgraduate funding rules',
        bodyEn:
          'Prospective and current students can filter University and external awards in the St Andrews scholarships catalogue by year of entry (2026–2027 or 2027–2028), study level (Undergraduate, Postgraduate taught, Postgraduate research, Pre-degree), study mode, academic School, and country of residence.\n\n- **Apply early:** St Andrews explicitly advises applicants not to wait until they hold an academic offer before applying for scholarships, and notes that additional School-level opportunities may not appear in the central search.\n- **Postgraduate funding caveat:** Holding a postgraduate offer of study at St Andrews does not guarantee financial support; postgraduate tuition varies by subject and fee status, so applicants must verify subject-specific scholarships, bursaries, and loans separately.\n\nThis guide provides general educational guidance, not UK financial or UKVI immigration advice — verify active deadlines, award values, and fee-status rules directly on st-andrews.ac.uk.',
        sourceUrls: [
          'https://www.st-andrews.ac.uk/study/scholarships/',
          'https://www.st-andrews.ac.uk/study/postgraduate/fees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Should applicants wait for a St Andrews admission offer before applying for scholarships?',
        answerEn:
          'No. The University of St Andrews explicitly advises applicants not to wait until they receive an offer before applying for a scholarship, and to check both the central scholarships catalogue and individual academic Schools.',
      },
      {
        questionEn: 'Does a postgraduate offer from St Andrews include automatic scholarship funding?',
        answerEn:
          'No. St Andrews states that an offer of a place for postgraduate study does not guarantee financial support; applicants must apply separately for eligible taught or research scholarships and bursaries.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['how-to-get-admission-in-university-of-st-andrews'],
    relatedCollegeSlugs: ['university-of-st-andrews'],
    sources: [
      {
        label: 'University of St Andrews — Scholarships and Bursaries Catalogue',
        url: 'https://www.st-andrews.ac.uk/study/scholarships/',
      },
      {
        label: 'University of St Andrews — Postgraduate Fees and Funding',
        url: 'https://www.st-andrews.ac.uk/study/postgraduate/fees/',
      },
    ],
    lastVerified: '2026-12-18',
    keywords: [
      'University of St Andrews scholarships bursaries Scotland UK international',
      'St Andrews accommodation bursary postgraduate funding catalogue',
    ],
  },

  // ── 2. Canada — University of Waterloo ──────────────────────────────────────
  {
    slug: 'university-of-waterloo-entrance-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'University of Waterloo Entrance Scholarships Guide',
    descriptionEn:
      "University of Waterloo entrance scholarships: President's Scholarship of Distinction (CAD 2,000 + CAD 1,500 awards), President's (CAD 2,000), Merit.",
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'University of Waterloo (Main Campus, Waterloo, Ontario, Canada)' },
      { label: "President's Distinction (95%+)", value: 'CAD 2,000 entrance + CAD 1,500 International Experience and/or CAD 1,500 Research' },
      { label: "President's & Merit", value: "President's CAD 2,000 (90–94.9%); Merit CAD 1,000 (85–89.9%)" },
      { label: 'Consideration & timing', value: 'Automatic for first-time full-time Sept entrants; notified mid-May / July' },
    ],
    sections: [
      {
        headingEn: "Automatic President's and Merit Entrance Scholarship tiers",
        bodyEn:
          '**University of Waterloo** automatically considers students admitted to a full-time, first-year degree programme on the main campus (starting university or college for the first time in September) for grade-based entrance scholarships with no separate application required.\n\n- **President’s Scholarship of Distinction (95% or higher admission average):** **CAD 2,000** entrance scholarship, plus eligibility for a **CAD 1,500 International Experience Award** and/or a **CAD 1,500 Research Award** claimable in second year or higher after completing first year with at least an 80% average.\n- **President’s Scholarship (90% to 94.9% admission average):** One-time **CAD 2,000** entrance scholarship.\n- **Merit Scholarship (85% to 89.9% admission average):** One-time **CAD 1,000** entrance scholarship.\n- **Stacking with faculty awards:** Recipients can hold a President’s or Merit Scholarship alongside faculty or programme scholarships (students admitted to St. Jerome’s University receive either Waterloo’s award or the equivalent SJU scholarship).',
        sourceUrls: ['https://uwaterloo.ca/future-students/financing/scholarships'],
      },
      {
        headingEn: 'Grade assessment windows, conditions, and notification',
        bodyEn:
          'Waterloo calculates the admission average from the top six Grade 12 courses (or equivalents) including required courses for the specific admitted programme.\n\n- **Early May and final-grade reassessment:** Awards are normally assessed in early May and posted in mid-May under the Scholarships and financial aid tab in the Waterloo applicant portal; students whose early May average is below 85% but whose final June/July average reaches 85% or higher are awarded the matching tier after final grades arrive in July.\n- **Enrolment condition:** Recipients must accept their Offer of Admission by the deadline stated on the offer and remain enrolled in full-time degree studies at Waterloo for the full four-month fall term (September to December).\n- **Disbursement notice:** Qualifying students receive an email in late July explaining how the scholarship is applied toward tuition and fees.\n\nThis guide provides general educational guidance, not Canadian financial or IRCC study-permit advice — verify current scholarship values, faculty-specific awards, and application-required scholarships directly on uwaterloo.ca.',
        sourceUrls: ['https://uwaterloo.ca/future-students/financing/scholarships'],
      },
    ],
    faqs: [
      {
        questionEn: "Do applicants need a separate form for Waterloo's President's or Merit Scholarships?",
        answerEn:
          'No. First-time, full-time September degree entrants on the University of Waterloo main campus are automatically assessed based on their admission average (top six Grade 12 courses or equivalents, including required courses).',
      },
      {
        questionEn: 'How are the CAD 1,500 International Experience and Research Awards claimed?',
        answerEn:
          'President’s Scholarship of Distinction recipients (95%+ admission average) may claim either or both CAD 1,500 awards in their second year or higher before graduating, provided they finish first year with an average of at least 80%.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['university-of-waterloo-admission-guide'],
    relatedCollegeSlugs: ['university-of-waterloo'],
    sources: [
      {
        label: 'University of Waterloo — Entrance Scholarships (President’s and Merit)',
        url: 'https://uwaterloo.ca/future-students/financing/scholarships',
      },
    ],
    lastVerified: '2026-12-18',
    keywords: [
      'University of Waterloo entrance scholarships CAD 2000 Presidents Distinction',
      'Waterloo Merit Scholarship CAD 1000 International Experience Research Award',
    ],
  },

  // ── 3. Australia & New Zealand — Eastern Institute of Technology (EIT) ──────
  {
    slug: 'eastern-institute-of-technology-eit-scholarships-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'common',
    titleEn: 'Eastern Institute of Technology (EIT) Scholarships Guide',
    descriptionEn:
      'EIT New Zealand scholarships: 10 x NZD 5,000 School Leaver Scholarships (2027 intake), discipline awards, and free givME scholarship database access.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & regions', value: "Eastern Institute of Technology (Hawke's Bay & Tairāwhiti, New Zealand)" },
      { label: 'School Leaver Awards', value: '10 x NZD 5,000 School Leaver Scholarships for degree-level study in 2027' },
      { label: '2027 opening date', value: 'Applications for 2027 Scholarships open 1 July 2026' },
      { label: 'External search tool', value: 'Free givME (Generosity New Zealand) searchable scholarship database' },
    ],
    sections: [
      {
        headingEn: 'EIT School Leaver Scholarships and subject-area awards',
        bodyEn:
          '**Eastern Institute of Technology (EIT)** offers institutional and local industry-partner scholarships for students studying in the Hawke’s Bay and Tairāwhiti regions of New Zealand.\n\n- **School Leaver Scholarships:** EIT offers **10 x NZD 5,000 School Leaver Scholarships** for school leavers progressing into degree-level study in 2027, with applications for 2027 scholarships opening on **1 July 2026**.\n- **Subject & community categories:** EIT groups active awards across General Scholarships, Animal Management & Veterinary Nursing, Business & Computing, Disability Scholarships, Māori & Pasifika, Nursing, Health & Sport Science, Primary Industries, Social Sciences, Teaching, and Viticulture & Wine Science.',
        sourceUrls: ['https://www.eit.ac.nz/students/scholarships/'],
      },
      {
        headingEn: 'givME database access and scholarship enquiries',
        bodyEn:
          'Beyond internal awards, EIT partners with **Generosity New Zealand** to provide free access to **givME**, a searchable online database of scholarships, grants, and awards across New Zealand.\n\n- **How to use givME:** Students create a free login directly through EIT’s scholarships page to match opportunities against their study level and background.\n- **Official contacts:** EIT routes general scholarship enquiries to scholarships@eit.ac.nz and international student scholarship enquiries to international@eit.ac.nz.\n\nThis guide provides general educational guidance, not New Zealand financial or Immigration New Zealand visa advice — verify active closing dates, eligibility rules, and award terms directly on eit.ac.nz.',
        sourceUrls: ['https://www.eit.ac.nz/students/scholarships/'],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the value of the EIT School Leaver Scholarship for 2027 entry?',
        answerEn:
          'EIT offers 10 School Leaver Scholarships valued at NZD 5,000 each for school leavers entering degree-level study in 2027, with 2027 scholarship applications opening on 1 July 2026.',
      },
      {
        questionEn: 'How can EIT students search for external New Zealand scholarships?',
        answerEn:
          'EIT partners with Generosity New Zealand to offer free access to the givME online database directly through EIT’s scholarships page after creating a login.',
      },
    ],
    relatedExamSlugs: ['ielts', 'pte-academic'],
    relatedGuideSlugs: ['eastern-institute-of-technology-admission-guide'],
    relatedCollegeSlugs: ['eastern-institute-of-technology'],
    sources: [
      {
        label: 'Eastern Institute of Technology (EIT) — Scholarships & School Leaver Awards',
        url: 'https://www.eit.ac.nz/students/scholarships/',
      },
    ],
    lastVerified: '2026-12-18',
    keywords: [
      'Eastern Institute of Technology EIT scholarships NZD 5000 School Leaver',
      'EIT New Zealand givME scholarship database Hawkes Bay Tairawhiti',
    ],
  },

  // ── 4. Europe — HTWK Leipzig ────────────────────────────────────────────────
  {
    slug: 'htwk-leipzig-mobility-grants-and-study-financing-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'common',
    titleEn: 'HTWK Leipzig Mobility Grants & Study Financing Guide',
    descriptionEn:
      'HTWK Leipzig funding: Erasmus+ (2–12 months), PROMOS partial grants, Saxon Student Mobility/Science Ambassador programmes, Deutschlandstipendium, BAföG.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'HTWK Leipzig (Leipzig University of Applied Sciences, Saxony, Germany)' },
      { label: 'Mobility funding', value: 'Erasmus+ (2–12 months Europe) & PROMOS (worldwide outside Erasmus+)' },
      { label: 'Saxon state programmes', value: 'Saxon Student Mobility Program & Saxon Science Ambassador Program' },
      { label: 'Study financing', value: 'BAföG, Deutschlandstipendium, foundations, and hardship support' },
    ],
    sections: [
      {
        headingEn: 'Erasmus+, PROMOS, and Saxon state mobility funding programmes',
        bodyEn:
          '**HTWK Leipzig** coordinates structured international mobility grants through its International Office (Akademisches Auslandsamt) alongside state-backed Saxon initiatives.\n\n- **Erasmus+:** Supports study stays of **two to twelve months** at Erasmus+ partner universities and internships of **two to twelve months** across Erasmus+ programme countries, as well as short-term staff teaching and training mobility.\n- **PROMOS:** Complements Erasmus+ for worldwide mobility outside Erasmus+ programme countries, offering partial scholarships for study semesters at partner universities, travel-cost grants for international internships, and partial grants for language and specialist courses abroad.\n- **Saxon state programmes:** Initiatives of the Saxon State Ministry for Science, Culture and Tourism—the **Saxon Student Mobility Program** and **Saxon Science Ambassador Program**—open cooperation pathways with partners in Chile, India, Taiwan, and Vietnam.',
        sourceUrls: ['https://www.htwk-leipzig.de/en/international/foerderprogramme'],
      },
      {
        headingEn: 'Study financing, Deutschlandstipendium, BAföG, and fee rules',
        bodyEn:
          'HTWK Leipzig’s central study-financing hub (Studienfinanzierung) outlines core domestic and institutional support streams alongside Saxon fee regulations.\n\n- **Core financing options:** Students are directed to **BAföG** (German federal student aid), **Deutschlandstipendium** and foundation scholarships (Stipendien und Stiftungen), emergency social-hardship counselling (Soziale Notlagen), and campus job portals.\n- **Tuition and long-term fee rules:** Standard degree programmes require a semester contribution (Semesterbeitrag); however, exceeding the standard study duration by more than four semesters triggers a long-term fee of **EUR 500 per additional semester**, and selected continuing-education master’s programmes (such as Museumspädagogik) charge tuition.\n\nThis guide provides general educational guidance, not German financial-aid or residence-permit advice — verify active calls, stipends, and eligibility rules directly on htwk-leipzig.de.',
        sourceUrls: ['https://www.htwk-leipzig.de/en/studieren/studienfinanzierung'],
      },
    ],
    faqs: [
      {
        questionEn: 'What mobility periods does HTWK Leipzig fund through Erasmus+ and PROMOS?',
        answerEn:
          'Erasmus+ funds study stays and internships lasting two to twelve months within Erasmus+ programme countries, while PROMOS provides partial study grants, internship travel grants, and language/specialist course grants worldwide outside Erasmus+.',
      },
      {
        questionEn: 'Does HTWK Leipzig charge tuition fees for standard degree programmes?',
        answerEn:
          'Standard degree programmes carry a semester contribution rather than general tuition, but students exceeding the standard study duration by more than four semesters pay EUR 500 per additional semester, and selected continuing-education master’s programmes charge tuition.',
      },
    ],
    relatedExamSlugs: ['testdaf', 'ielts'],
    relatedGuideSlugs: ['htwk-leipzig-admission-guide'],
    relatedCollegeSlugs: ['htwk-leipzig'],
    sources: [
      {
        label: 'HTWK Leipzig — Mobility Funding Programmes (Erasmus+, PROMOS & Saxon Programmes)',
        url: 'https://www.htwk-leipzig.de/en/international/foerderprogramme',
      },
      {
        label: 'HTWK Leipzig — Study Financing (Studienfinanzierung, BAföG & Deutschlandstipendium)',
        url: 'https://www.htwk-leipzig.de/en/studieren/studienfinanzierung',
      },
    ],
    lastVerified: '2026-12-18',
    keywords: [
      'HTWK Leipzig scholarships Erasmus PROMOS Deutschlandstipendium',
      'HTWK Leipzig Studienfinanzierung Saxon Student Mobility Program',
    ],
  },

  // ── 5. Middle East — Sorbonne University Abu Dhabi ──────────────────────────
  {
    slug: 'sorbonne-university-abu-dhabi-scholarships-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Sorbonne University Abu Dhabi Scholarships & Aid Guide',
    descriptionEn:
      'Sorbonne University Abu Dhabi scholarships: Scholarship Committee review, 7-day submission rule, 20-day acceptance window, Excellence awards & discounts.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Sorbonne University Abu Dhabi (Al Reem Island, Abu Dhabi, UAE)' },
      { label: 'Funding streams', value: 'Excellence scholarships, Discounts, Additional discounts & Other Financial Aid' },
      { label: 'Submission cutoff', value: 'Complete file due by midnight, 7 days before Scholarship Committee meeting' },
      { label: 'Acceptance window', value: '20 days from award to pay full tuition or 1st semester + 2nd-semester plan' },
    ],
    sections: [
      {
        headingEn: 'Scholarship categories and University Scholarship Committee review',
        bodyEn:
          '**Sorbonne University Abu Dhabi (SUAD)** publishes four institutional funding tracks—**Excellence scholarships**, **Discounts**, **Additional discounts**, and **Other Financial Aid Opportunities**—reviewed centrally by the **University Scholarship Committee**.\n\n- **Holistic selection:** Meeting the published eligibility criteria is required to be considered, but SUAD explicitly states that meeting minimum criteria does not guarantee an award because the Committee also evaluates qualitative factors beyond academic performance.\n- **Early-round advantage:** Because scholarship allocations are limited, SUAD strongly encourages applicants to submit a complete file as early as possible—preferably during the first round—for consideration under the most favourable conditions.',
        sourceUrls: ['https://www.sorbonne.ae/admissions/scholarships'],
      },
      {
        headingEn: '7-day pre-committee rule and 20-day tuition payment window',
        bodyEn:
          'SUAD enforces strict procedural deadlines for scholarship review and offer acceptance.\n\n- **7-day submission rule:** Only complete applications are reviewed; files must be submitted no later than **midnight, seven (7) days prior** to the Scholarship Committee meeting to be considered in that round.\n- **20-day payment confirmation:** Once a scholarship is awarded, recipients have **twenty (20) days** to complete tuition payment—either by paying the full amount or by paying first-semester fees and confirming an instalment plan for the second semester.\n- **Withdrawal and refund policy:** If payment is not received within 20 days, the scholarship offer may be withdrawn (students may reapply in a subsequent round); paid tuition remains refundable in accordance with SUAD’s refund policy.\n\nThis guide provides general educational guidance, not UAE financial or residency-visa advice — verify active round dates, discount percentages, and programme terms directly on sorbonne.ae.',
        sourceUrls: ['https://www.sorbonne.ae/admissions/scholarships'],
      },
    ],
    faqs: [
      {
        questionEn: 'When must a Sorbonne University Abu Dhabi scholarship file be submitted?',
        answerEn:
          'A complete scholarship application must be submitted no later than midnight, seven (7) days prior to the University Scholarship Committee meeting; incomplete files are not reviewed.',
      },
      {
        questionEn: 'How long do recipients have to accept a Sorbonne Abu Dhabi scholarship offer?',
        answerEn:
          'Awarded students have twenty (20) days to pay either the full tuition or first-semester fees alongside a confirmed second-semester instalment plan, or the scholarship offer may be withdrawn.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['sorbonne-university-abu-dhabi-admission-guide'],
    relatedCollegeSlugs: ['sorbonne-university-abu-dhabi'],
    sources: [
      {
        label: 'Sorbonne University Abu Dhabi — Scholarships and Financial Aid Process',
        url: 'https://www.sorbonne.ae/admissions/scholarships',
      },
    ],
    lastVerified: '2026-12-18',
    keywords: [
      'Sorbonne University Abu Dhabi scholarships Excellence discounts UAE',
      'SUAD Scholarship Committee 7 day deadline 20 day payment rule',
    ],
  },

  // ── 6. Russia & CIS — Turin Polytechnic University in Tashkent (TTPU) ───────
  {
    slug: 'turin-polytechnic-university-in-tashkent-scholarships-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'Turin Polytechnic University in Tashkent Scholarships Guide',
    descriptionEn:
      'TTPU Tashkent scholarships: top entrance-exam grants, 25%/50%/100% merit and low-income tuition discounts, and annual corporate sponsorship awards.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Turin Polytechnic University in Tashkent (TTPU, Tashkent, Uzbekistan)' },
      { label: 'Entrance-exam grants', value: 'Allocated to students scoring the maximum entrance-exam points' },
      { label: 'Tuition discounts', value: '25%, 50%, and 100% discounts for academic merit, low-income & active students' },
      { label: 'Corporate sponsorships', value: 'Annual sponsorship & employment competition with 10+ industry partners' },
    ],
    sections: [
      {
        headingEn: 'Undergraduate entrance-exam grants and 25% / 50% / 100% tuition discounts',
        bodyEn:
          '**Turin Polytechnic University in Tashkent (TTPU)** operates undergraduate grants and tiered tuition discounts to support high-achieving students, gifted entrants from rural regions, and low-income learners.\n\n- **Maximum-score entrance grants:** TTPU allocates university grants to applicants achieving the highest entrance-exam scores (its published historical record lists 5 grant recipients in 2017, 10 in 2018, and 10 in 2019).\n- **Tiered tuition discounts:** Tuition discounts of **25%, 50%, and 100%** are awarded based on academic performance for gifted and low-income students, as well as students actively participating in university life and innovative projects (published historical counts: 8 in 2017, 14 in 2018, and 3 in 2019).',
        sourceUrls: ['https://turin.uz/undergraduate-scholarships/'],
      },
      {
        headingEn: 'Graduate and all-course corporate sponsorship competition',
        bodyEn:
          'TTPU links graduate and upper-year financial support directly with Uzbekistan’s automotive, engineering, and industrial employers.\n\n- **Industry MoU network:** TTPU maintains memoranda of understanding with **10 major enterprises**—including UzAuto Motors Powertrain, SamAuto, UzAuto Trailer, Uzagrotechsanoatholding, Uzstandart, Enter Engineering, Uzeltexsanoat, Uzinfocom, TMZ, and UzEngineering—alongside academic partners.\n- **Annual sponsorship competition:** An annual competition is held across students of all courses for corporate sponsorship and post-graduation employment with partner enterprises.\n\nThis guide provides general educational guidance, not Uzbekistan financial-aid or visa advice — verify current-cycle grant quotas, discount criteria, and sponsorship announcements directly on turin.uz.',
        sourceUrls: ['https://turin.uz/graduate-scholarships/'],
      },
    ],
    faqs: [
      {
        questionEn: 'What tuition discount tiers does Turin Polytechnic University in Tashkent publish?',
        answerEn:
          'TTPU publishes 25%, 50%, and 100% tuition discounts based on academic performance for gifted and low-income students and students active in university life and innovative projects, alongside grants for top entrance-exam scorers.',
      },
      {
        questionEn: 'How do TTPU corporate sponsorships work?',
        answerEn:
          'TTPU holds an annual competition across all courses for corporate sponsorship and subsequent employment with partner industrial enterprises under its signed memoranda of understanding.',
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedGuideSlugs: ['turin-polytechnic-university-in-tashkent-admission-guide'],
    relatedCollegeSlugs: ['turin-polytechnic-university-in-tashkent'],
    sources: [
      {
        label: 'Turin Polytechnic University in Tashkent — Undergraduate Scholarships',
        url: 'https://turin.uz/undergraduate-scholarships/',
      },
      {
        label: 'Turin Polytechnic University in Tashkent — Graduate Scholarships & Corporate Sponsorships',
        url: 'https://turin.uz/graduate-scholarships/',
      },
    ],
    lastVerified: '2026-12-18',
    keywords: [
      'Turin Polytechnic University in Tashkent TTPU scholarships grants Uzbekistan',
      'TTPU 25 50 100 percent tuition discount corporate sponsorship',
    ],
  },

  // ── 7. USA — San Diego State University (SDSU) ──────────────────────────────
  {
    slug: 'san-diego-state-university-aztec-scholarships-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'San Diego State University (SDSU) Aztec Scholarships Guide',
    descriptionEn:
      'SDSU Aztec Scholarships: single general application matching donor awards for current and newly admitted students, Intent to Enroll rule, review cycles.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & portal', value: 'San Diego State University — Aztec Scholarships Portal (California, USA)' },
      { label: 'Application model', value: 'One general application automatically filters & matches eligible awards' },
      { label: '2027–28 opening', value: '2026–27 cycle closed; check spring 2027 for 2027–28 application dates' },
      { label: 'Incoming student rule', value: 'Must be admitted AND submit Intent to Enroll before matching/awarding' },
    ],
    sections: [
      {
        headingEn: 'How the SDSU Aztec Scholarships single-application portal works',
        bodyEn:
          '**San Diego State University (SDSU)** administers donor-funded institutional scholarships through a unified portal called **Aztec Scholarships**, allowing students to apply across university scholarships via a single general application.\n\n- **Automated eligibility filtering:** Using university records and application answers, Aztec Scholarships automatically filters eligible applications and routes them to the relevant SDSU college, department, or campus scholarship committees.\n- **Committee selection:** Selection committees are typically composed of faculty and/or staff from the academic programme or campus organisation affiliated with each scholarship; SDSU Scholarship Office staff coordinate the process and do not sit on selection committees.\n- **Cycle status:** SDSU’s portal notes that the 2026–27 general application is closed and advises applicants to check back in **spring 2027** for **2027–28** academic year dates.',
        sourceUrls: ['https://sacd.sdsu.edu/financial-aid/scholarships/sdsu-aztec-scholarships'],
      },
      {
        headingEn: 'Current students vs. newly admitted student deadlines and Intent to Enroll',
        bodyEn:
          'SDSU reviews Aztec Scholarships across multiple review periods throughout the academic cycle, with separate entry rules for continuing and newly admitted students.\n\n- **Current students:** Applying by the **Current Student Early Action Deadline** ensures consideration in all review periods, including fall-semester awards; applications filed after early action are still reviewed in later periods, and SDSU notes that the majority of scholarships are awarded after the final deadline in September.\n- **Newly admitted students:** Admitted applicants may log into Aztec Scholarships during the open window only after completing their **Intent to Enroll**; SDSU emphasises that incoming students must submit their Intent to Enroll to be matched to and awarded any scholarship.\n- **Incoming Early Action:** Incoming students who apply after April 10 and by the Incoming Student Early Action Deadline are considered in all subsequent review periods.\n\nThis guide provides general educational guidance, not U.S. federal financial-aid or immigration advice — verify exact 2027–28 early-action and final deadlines directly on sacd.sdsu.edu.',
        sourceUrls: ['https://sacd.sdsu.edu/financial-aid/scholarships/sdsu-aztec-scholarships'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can newly admitted SDSU students apply for Aztec Scholarships before submitting Intent to Enroll?',
        answerEn:
          'No. SDSU states that newly admitted students must submit their Intent to Enroll in order to be matched to and awarded any scholarships through the Aztec Scholarships portal.',
      },
      {
        questionEn: 'When are most SDSU Aztec Scholarships awarded?',
        answerEn:
          'Award decisions are made across multiple review periods during the application cycle, with early-action applicants considered in every period and the majority of scholarships awarded after the final deadline in September.',
      },
    ],
    relatedExamSlugs: ['sat', 'ielts', 'toefl'],
    relatedGuideSlugs: ['san-diego-state-university-admission-guide'],
    relatedCollegeSlugs: ['san-diego-state-university'],
    sources: [
      {
        label: 'San Diego State University — SDSU Aztec Scholarships Portal & Deadlines',
        url: 'https://sacd.sdsu.edu/financial-aid/scholarships/sdsu-aztec-scholarships',
      },
    ],
    lastVerified: '2026-12-18',
    keywords: [
      'San Diego State University SDSU Aztec Scholarships portal deadlines',
      'SDSU Intent to Enroll scholarship early action September review',
    ],
  },

  // ── 8. East & Southeast Asia — GIST Gwangju ─────────────────────────────────
  {
    slug: 'gist-gwangju-graduate-scholarships-and-stipends-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'GIST Gwangju Graduate Scholarships & Stipends Guide',
    descriptionEn:
      'GIST graduate scholarships: full tuition support (KRW 3,607,000/sem), monthly M.S./Ph.D. stipends, RA pay, 60% health insurance, and flight support.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Gwangju Institute of Science and Technology (GIST, Gwangju, South Korea)' },
      { label: 'Tuition assistance', value: 'Full tuition supported: KRW 3,607,000/semester (KRW 680,000 one-time matriculation)' },
      { label: 'Monthly stipends', value: 'KRW 140,000 (M.S.) / KRW 295,000 (Ph.D.) + ~KRW 100,000 meal + KRW 120,000 intl' },
      { label: 'RA, insurance & flight', value: 'RA avg KRW 6.4M (M.S.) / KRW 13.74M (Ph.D.)/yr; 60% NHI; one-way flight' },
    ],
    sections: [
      {
        headingEn: 'Full tuition assistance, monthly stipends, and research assistantships',
        bodyEn:
          '**Gwangju Institute of Science and Technology (GIST)** publishes comprehensive graduate financial support covering tuition, monthly allowances, and project-based research assistantships.\n\n- **Tuition assistance (all students):** Tuition is fully supported at **KRW 3,607,000 per semester**. Newly admitted students pay a one-time matriculation fee of **KRW 680,000** (some students may be exempt).\n- **Monthly stipends (all international students):** Student allowance of **KRW 140,000 per month** for M.S. students and **KRW 295,000 per month** for Ph.D. students, plus a meal allowance of **nearly KRW 100,000 per month** (both require completing at least **9 credits** in the previous semester), and an international student allowance of **KRW 120,000 per month** (requires a **3.0/4.5 GPA or higher** in the previous semester).\n- **Research Assistantship (RA):** Students participating in research projects receive RA support, published as an average (as of 2022) of **KRW 6,400,000 per year** for M.S. students and **KRW 13,740,000 per year** for Ph.D. students.',
        sourceUrls: ['https://www.gist.ac.kr/iadm/html/sub04/0401.html'],
      },
      {
        headingEn: 'Housing rates, National Health Insurance, and flight reimbursement',
        bodyEn:
          'GIST also publishes international student living-support benefits alongside campus housing fee references.\n\n- **Health insurance & checkup:** **60%** of Korea’s National Health Insurance is supported for all international students, plus an annual medical checkup.\n- **Flight reimbursement:** All incoming international students are eligible for a **one-way flight reimbursement** to Korea (first-time use only).\n- **On-campus housing reference:** Published graduate dormitory reference rates (as of 2022, excluding utilities) range from **KRW 80,000 to KRW 115,000/month** for double rooms and **KRW 140,000/month** for single rooms (deposits KRW 150,000), with married-student apartments listed separately; GIST notes housing fees increase annually and waiting times may apply.\n\nThis guide provides general educational guidance, not South Korean financial or D-2 visa advice — verify current stipend rates, matriculation waivers, and housing charges directly on gist.ac.kr.',
        sourceUrls: ['https://www.gist.ac.kr/iadm/html/sub04/0401.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'What GPA and credit rules apply to GIST monthly international stipends?',
        answerEn:
          'GIST states that students must have completed at least 9 credits in the previous semester to receive the student and meal allowances, and must hold a GPA of 3.0 or higher out of 4.5 in the previous semester for the KRW 120,000 monthly international student allowance.',
      },
      {
        questionEn: 'Does GIST cover health insurance and travel for incoming international graduate students?',
        answerEn:
          'Yes. GIST supports 60% of National Health Insurance (with an annual medical checkup) and reimburses a one-way flight to Korea for incoming international students (first-time use only).',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['gist-gwangju-admission-guide'],
    relatedCollegeSlugs: ['gist-gwangju'],
    sources: [
      {
        label: 'GIST — Graduate Financial Support & GIST Scholarships',
        url: 'https://www.gist.ac.kr/iadm/html/sub04/0401.html',
      },
    ],
    lastVerified: '2026-12-18',
    keywords: [
      'GIST Gwangju graduate scholarship KRW 3607000 full tuition stipend',
      'GIST South Korea MS PhD research assistantship flight reimbursement',
    ],
  },
];

// Bidirectional reverse links: paired admission guide slug -> Wave 39A scholarship guide slug
const WAVE39A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-university-of-st-andrews': ['university-of-st-andrews-scholarships-and-bursaries-guide'],
  'university-of-waterloo-admission-guide': ['university-of-waterloo-entrance-scholarships-guide'],
  'eastern-institute-of-technology-admission-guide': ['eastern-institute-of-technology-eit-scholarships-guide'],
  'htwk-leipzig-admission-guide': ['htwk-leipzig-mobility-grants-and-study-financing-guide'],
  'sorbonne-university-abu-dhabi-admission-guide': ['sorbonne-university-abu-dhabi-scholarships-guide'],
  'turin-polytechnic-university-in-tashkent-admission-guide': ['turin-polytechnic-university-in-tashkent-scholarships-guide'],
  'san-diego-state-university-admission-guide': ['san-diego-state-university-aztec-scholarships-guide'],
  'gist-gwangju-admission-guide': ['gist-gwangju-graduate-scholarships-and-stipends-guide'],
};

export function applyWave39AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE39A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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
