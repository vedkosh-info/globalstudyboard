import type { Guide } from '@/lib/guides';

/**
 * Wave 33A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations,
 * all 9 on previously uncovered institutions with zero prior scholarship guides — 3,982 -> 3,991 guides,
 * lifting the Content Master Index from 5,992 to 6,001 indexed units):
 *   1. uk-ireland          — University of Aberdeen Global Scholarship (Undergraduate & PGDE, 2026/27 & 2027/28)
 *   2. canada              — Lakehead University International Undergraduate Entrance Scholarships (2027–2028)
 *   3. australia-nz        — UniSQ International Student Support Scholarship (10% Tuition Reduction)
 *   4. europe              — University of Warsaw Rector’s Scholarship, Scholarships to Start & Fee Exemptions
 *   5. middle-east         — Tel Aviv University Lowy International Scholarship Fund
 *   6. russia              — Tomsk Polytechnic University (TPU) Open Doors Russian Scholarship Project
 *   7. usa                 — George Mason University Mason Merit & International Scholarships
 *   8. east-southeast-asia — Zhejiang University International Scholarships (CSC Type B, Zhejiang Gov & Smart Cities)
 *   9. india               — IIT Indore Merit-Cum-Means (MCM) Scholarship & AY 2026–27 Tuition Fee Remission
 *
 * Every award value, eligibility rule, deadline, exclusion, and URL was verified verbatim against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true) official Tier-1 pages on 2026-12-15.
 */
export const WAVE33A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — University of Aberdeen Global Scholarship ───────────
  {
    slug: 'aberdeen-global-scholarship-undergraduate-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'Aberdeen Global Scholarship (UG & PGDE, 2026/27–27/28)',
    descriptionEn:
      'University of Aberdeen Global Scholarship: automatic GBP 6,000/yr fee waiver for self-funded international on-campus UG entrants in 2026/27–2027/28.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'University of Aberdeen (Aberdeen on-campus programmes only, Scotland, UK)' },
      { label: 'Award value', value: 'GBP 6,000 per academic year deducted directly from tuition fees for every year of the programme' },
      { label: 'Eligible cohorts', value: 'New self-funded full-time international-fee-status UG entrants starting in 2026/27 or 2027/28' },
      { label: 'Application & exclusions', value: 'Automatic (reflected on CAS, no form); excludes Medicine, Dentistry, DPLP & full external sponsors' },
    ],
    sections: [
      {
        headingEn: 'Automatic GBP 6,000 annual tuition waiver for 2026/27 and 2027/28 entrants',
        bodyEn:
          'Under the **Aberdeen Global Scholarship (Undergraduate and PGDE)**, the **University of Aberdeen** grants new self-funded international on-campus undergraduate entrants starting in **Academic Years 2026/27 and 2027/28** a partial tuition fee waiver of **GBP 6,000 for every year** of their degree programme.\n\n- **No separate form required:** Eligible offer holders do not submit a scholarship application — Aberdeen applies the **GBP 6,000** reduction automatically and reflects the tuition adjustment directly on the student’s **Confirmation of Acceptance for Studies (CAS)**.\n- **Continuing students & open availability:** The scholarship page lists the award as available until further notice for new **2026/27** and **2027/28** starters; continuing undergraduates stay on the scholarship terms awarded when they first commenced study. Students seeking postgraduate or country-specific bursaries can search Aberdeen’s central funding database.',
        sourceUrls: [
          'https://www.abdn.ac.uk/study/funding/645',
          'https://www.abdn.ac.uk/study/funding/',
        ],
      },
      {
        headingEn: 'On-campus fee-status rules, excluded programmes, and stacking limits',
        bodyEn:
          'Aberdeen restricts the Global Scholarship to **Aberdeen campus** full-time study and enforces clear non-stacking and programme exclusions.\n\n- **Eligibility requirements:** Applicants must hold **international fee status**, register full-time on campus in Aberdeen, and be **self-funded** (students receiving full external sponsorship or fully funded external scholarships are ineligible).\n- **Excluded degrees & stacking:** The award does **not** apply to **Medicine**, **Dentistry**, or the **Diploma in Professional Legal Practice (DPLP)**, and recipients cannot combine it with other University of Aberdeen scholarships — the only published exception is awards granted by the **University of Aberdeen Development Trust**.\n\nThis guide provides general educational information, not UK financial or immigration advice — confirm active 2026/27 and 2027/28 tuition rates, CAS calculations, and UKVI Student visa rules directly on abdn.ac.uk.',
        sourceUrls: [
          'https://www.abdn.ac.uk/study/funding/645',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need to submit a separate application for the Aberdeen Global Scholarship?',
        answerEn:
          'No. The University of Aberdeen automatically applies the GBP 6,000 per-year tuition waiver to all eligible self-funded full-time international on-campus undergraduate entrants starting in 2026/27 or 2027/28 and shows it on the CAS.',
        sourceUrls: ['https://www.abdn.ac.uk/study/funding/645'],
      },
      {
        questionEn: 'Which programmes are excluded from the Aberdeen Global Scholarship?',
        answerEn:
          'Medicine, Dentistry, and the Diploma in Professional Legal Practice (DPLP) are excluded, as are off-campus programmes, fully externally sponsored students, and holders of other Aberdeen scholarships except Development Trust awards.',
        sourceUrls: ['https://www.abdn.ac.uk/study/funding/645'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts'],
    relatedCollegeSlugs: ['university-of-aberdeen'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-aberdeen',
      'scholarships-to-study-in-the-uk-for-international-students',
    ],
    sources: [
      {
        label: 'University of Aberdeen — Aberdeen Global Scholarship (Undergraduate and PGDE)',
        url: 'https://www.abdn.ac.uk/study/funding/645',
      },
      {
        label: 'University of Aberdeen — Scholarships & Funding Database',
        url: 'https://www.abdn.ac.uk/study/funding/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Aberdeen Global Scholarship 2026 2027', 'University of Aberdeen GBP 6000 international scholarship'],
  },

  // ── 2. Canada — Lakehead University International UG Entrance Scholarships ─
  {
    slug: 'lakehead-university-international-entrance-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'international',
    titleEn: 'Lakehead International UG Entrance Scholarships (2027–28)',
    descriptionEn:
      'Lakehead University 2027–28 International UG Entrance Scholarships: unlimited automatic CAD 6,000–40,000 awards based on 75%+–90%+ or IB 28–35+.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campuses', value: 'Lakehead University (Thunder Bay, Orillia & Barrie STEM Hub, Ontario, Canada)' },
      { label: 'Published tiers (2027–28)', value: '90.0%+ / IB 35+ = CAD 40,000 (10,000 x 4); 80.0%–89.9% / IB 30–34 = CAD 30,000 (7,500 x 4); 75.0%–79.9% / IB 28–29 = CAD 6,000 (Yr 1)' },
      { label: 'Availability & selection', value: 'Unlimited awards; automatically considered on admission with no separate scholarship form' },
      { label: 'Renewal & term cap', value: 'Max 4 academic years; 90% renews CAD 10,000 (80.0%–89.9% steps down to CAD 7,500/yr); 80% renews CAD 7,500' },
    ],
    sections: [
      {
        headingEn: 'Automatic 2027–2028 entrance tiers for international high-school and transfer entrants',
        bodyEn:
          '**Lakehead University** automatically evaluates non-Canadian citizens entering from high school or transferring from an international college or university for its **2027–2028 International Undergraduate Entrance Scholarships** — no separate scholarship form is required, and the number of scholarships available is published as **unlimited**.\n\n- **90.0%+ Canadian equivalent (or IB 35+):** **CAD 40,000** total (**CAD 10,000 per year x 4 years**), renewable each year with a **90%** university average; if a recipient’s university average falls between **80.0% and 89.9%**, the award amends to **CAD 7,500/year** for subsequent remaining years.\n- **80.0%–89.9% Canadian equivalent (or IB 30–34):** **CAD 30,000** total (**CAD 7,500 per year x 4 years**), renewable each academic year with an **80%** average.\n- **75.0%–79.9% Canadian equivalent (or IB 28–29):** **CAD 6,000** one-time, non-renewable award applied in **Year 1 only**.',
        sourceUrls: [
          'https://www.lakeheadu.ca/international/future/scholarships-awards',
        ],
      },
      {
        headingEn: 'Renewal limits, broader Lakehead awards, and mandatory verification',
        bodyEn:
          'Lakehead caps the International Undergraduate Entrance Scholarship term at a maximum of **four academic years** (or until degree completion, whichever comes first) and notifies eligible entrants directly alongside their admission offer.\n\n- **Broader funding directory:** Students comparing campus-wide Canadian/Ontario awards, in-course bursaries, and loan pathways can also check Lakehead’s central **Scholarships, Awards & Loans** portal alongside tuition schedules for the Thunder Bay, Orillia, and Barrie STEM Hub campuses.\n- **Budgeting beyond tuition:** Lakehead’s cost estimator lists Tuition separately from Ancillary Fees, Books/Supplies, Housing, Food, and UHIP, so students should budget for non-tuition expenses alongside any entrance scholarship offer.\n\nThis guide provides general educational information, not Canadian financial or immigration advice — confirm active 2027–2028 grade-conversion tables, renewal rules, and IRCC study-permit requirements directly on lakeheadu.ca.',
        sourceUrls: [
          'https://www.lakeheadu.ca/international/future/scholarships-awards',
          'https://www.lakeheadu.ca/admissions/scholarships-awards-loans',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What happens if a CAD 10,000/year Lakehead international scholar earns 85% in Year 1?',
        answerEn:
          'Under Lakehead’s 2027–2028 table, if a CAD 10,000/year recipient’s university average falls between 80.0% and 89.9%, the scholarship steps down to an amended CAD 7,500/year for the remaining years of the four-year term rather than being lost completely.',
        sourceUrls: ['https://www.lakeheadu.ca/international/future/scholarships-awards'],
      },
      {
        questionEn: 'Is the CAD 6,000 Lakehead International Entrance Scholarship renewable?',
        answerEn:
          'No. The 75.0%–79.9% (IB 28–29) CAD 6,000 tier is explicitly published as a non-renewable, one-time Year 1 scholarship.',
        sourceUrls: ['https://www.lakeheadu.ca/international/future/scholarships-awards'],
      },
    ],
    relatedExamSlugs: ['international-baccalaureate', 'ap-exams', 'ielts'],
    relatedCollegeSlugs: ['lakehead-university'],
    relatedGuideSlugs: [
      'lakehead-university-admission-guide',
      'scholarships-for-international-students-in-canada',
    ],
    sources: [
      {
        label: 'Lakehead University — International Undergraduate Entrance Scholarships (2027–2028)',
        url: 'https://www.lakeheadu.ca/international/future/scholarships-awards',
      },
      {
        label: 'Lakehead University — Scholarships, Awards & Loans Overview',
        url: 'https://www.lakeheadu.ca/admissions/scholarships-awards-loans',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Lakehead University international entrance scholarship 2027', 'Lakehead CAD 40000 scholarship'],
  },

  // ── 3. Australia & NZ — UniSQ International Student Support Scholarship ──
  {
    slug: 'unisq-international-student-support-scholarship-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'UniSQ International Student Support Scholarship (2026)',
    descriptionEn:
      'UniSQ 2026 International Student Support Scholarship: automatic 10% tuition fee reduction across UG, PG & research awards for commencing students.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & CRICOS', value: 'University of Southern Queensland (UniSQ — CRICOS QLD 00244B / NSW 02225M, TEQSA PRV12081)' },
      { label: 'Award value (2026)', value: '10% tuition fee reduction for the duration of the approved award programme (subject to satisfactory academic progress)' },
      { label: 'Eligible 2026 cohorts', value: 'Commencing international students (new to UniSQ in 2026) in on-campus, external, or online award-level programmes' },
      { label: 'Application & exclusions', value: 'Automatic via 2026 admission application; excludes other UniSQ tuition scholarships, offshore partners & non-NGO/non-LMIC sponsors' },
    ],
    sections: [
      {
        headingEn: '10% full-duration tuition reduction assessed automatically on 2026 admission',
        bodyEn:
          'The **University of Southern Queensland (UniSQ)** offers commencing international students starting in **2026** the **UniSQ International Student Support Scholarship**, providing a **10% reduction in tuition fees** for the full duration of an approved award-level programme.\n\n- **No separate scholarship application:** UniSQ assesses eligibility directly from the student’s 2026 international admission application (submitted directly or through a UniSQ-approved education agent) and issues the scholarship terms with the Offer Letter. Recipients pay the remaining tuition balance stated in their Offer Letter.\n- **Duration & continuation:** The 10% fee reduction continues across the approved degree provided the student maintains **satisfactory academic performance** and, for on-campus study, holds the appropriate Australian student visa throughout the programme.',
        sourceUrls: [
          'https://www.unisq.edu.au/scholarships/unisqi-international-student-support-scholarship-2026',
        ],
      },
      {
        headingEn: '2026 eligibility rules, sponsor restrictions, and study-period closing rules',
        bodyEn:
          'UniSQ publishes specific 2026 inclusion and exclusion rules governing who qualifies for the 10% tuition reduction.\n\n- **Who qualifies:** Applicants must be **commencing international students** (new to UniSQ in **2026**) holding an offer in an award-level programme for one of the **2026 study periods** in **on-campus, external, or online** mode and meeting all published academic and English requirements.\n- **Exclusions:** Applicants cannot hold **another UniSQ tuition fee scholarship**, cannot study through an **offshore partner**, and cannot be a **sponsored student** unless sponsored by an **NGO** or by the government of a **low- or middle-income country**.\n- **2026 study-period closure:** Applications remain open across all **2026** international study periods and close after the final eligible study period, with applicants advised to allow sufficient processing time for admission assessment and external visa processing (inquiries: **ioadmissions@unisq.edu.au**).\n\nThis guide provides general educational information, not Australian immigration or financial advice — confirm active 2026/2027 scholarship terms, tuition schedules, and Subclass 500 rules directly on unisq.edu.au.',
        sourceUrls: [
          'https://www.unisq.edu.au/scholarships/unisqi-international-student-support-scholarship-2026',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much does the 2026 UniSQ International Student Support Scholarship cover?',
        answerEn:
          'For commencing 2026 international students, it provides a maximum reduction of 10% of tuition fees for the full duration of the approved UniSQ award programme, provided the recipient maintains satisfactory academic performance.',
        sourceUrls: [
          'https://www.unisq.edu.au/scholarships/unisqi-international-student-support-scholarship-2026',
        ],
      },
      {
        questionEn: 'Are sponsored or offshore-partner students eligible for the 2026 UniSQ 10% scholarship?',
        answerEn:
          'Offshore-partner students and holders of another UniSQ tuition scholarship are excluded. Sponsored students are excluded unless sponsored by an NGO or by the government of a low- or middle-income country.',
        sourceUrls: [
          'https://www.unisq.edu.au/scholarships/unisqi-international-student-support-scholarship-2026',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'atar'],
    relatedCollegeSlugs: ['university-of-southern-queensland'],
    relatedGuideSlugs: [
      'university-of-southern-queensland-admission-guide',
      'scholarships-to-study-in-australia',
    ],
    sources: [
      {
        label: 'UniSQ — International Student Support Scholarship (2026)',
        url: 'https://www.unisq.edu.au/scholarships/unisqi-international-student-support-scholarship-2026',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['UniSQ International Student Support Scholarship', 'University of Southern Queensland 10% scholarship'],
  },

  // ── 4. Europe — University of Warsaw Rector's & Start Scholarships ───────
  {
    slug: 'university-of-warsaw-rectors-scholarship-and-fee-exemptions-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'University of Warsaw Rector’s & Start Scholarships',
    descriptionEn:
      'University of Warsaw funding for international students: USOSweb Rector’s Scholarship, 12-month Scholarships to Start & HTU tuition exemptions.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & offices', value: 'University of Warsaw (Student Welfare & Support Office [BPM] & Welcome Point, Warsaw, Poland)' },
      { label: 'Rector’s Scholarship', value: 'Merit award filed in USOSweb (requires bank account number registered in USOSweb; annual October cycle)' },
      { label: 'Scholarships to Start', value: '12-month Rector’s Fund awards paid in full within 30 days (Olympians, Top-10 Athletes & Top 20% PhD entrants)' },
      { label: 'Tuition fee exemptions', value: 'Partial or full fee waiver via reasoned request + Polish-translated proofs to the Head of Teaching Unit (HTU)' },
    ],
    sections: [
      {
        headingEn: 'Rector’s Scholarship via USOSweb and 12-month Scholarships to Start',
        bodyEn:
          'International degree students and doctoral candidates enrolled at the **University of Warsaw (UW)** can access institutional merit funding published by UW’s **Welcome Point** and administered through the **Student Welfare and Support Office (BPM)**.\n\n- **Rector’s Scholarship (USOSweb):** Registered students apply inside **USOSweb** (COMMON SECTION → APPLICATIONS) for the Rector’s Scholarship for top students; UW notes that applicants **must first register a bank account number in USOSweb** (via the dean’s/secretary’s office or FOR STUDENTS → scholarships → student bank account). UW lists an annual autumn filing cutoff (15 October for the 2025/2026 cycle — verify the current academic-year deadline on BPM/Welcome Point).\n- **Scholarships to Start (Rector’s Fund — 12 months):** Paid in full within **30 days** of award across three tracks: **(1) Olympians** (first-year 1st-cycle or long-cycle students who won subject competitions and achieved top recruitment scores), **(2) Athletes** (first-year 1st-, 2nd-, long-cycle, or doctoral students placing in the top 10 at Olympic Games, World, European, or Polish Championships), and **(3) Doctoral Students** (first-year doctoral school entrants ranked in the **top 20%** of admission scores as of October 1 in the Interdisciplinary Doctoral School, Warsaw Doctoral School of Mathematics and Computer Science, or their respective doctoral school by discipline). Forms and achievement confirmations (form only for the Doctoral track) are submitted to **BPM** (2026 cycle deadline published as **24 April 2026**).\n- **Social scholarship eligibility:** International students may apply for UW’s social scholarship only if they meet statutory criteria such as studying free of charge, holding a permanent residence permit, a **C1 Polish language certificate**, a Pole’s Card, or qualifying EU/EFTA/Swiss migrant-worker or statutory protection status.',
        sourceUrls: [
          'https://welcome.uw.edu.pl/wp/before-you-arrive/scholarship-for-foreigners/scholarship-for-international-students-of-the-university-of-warsaw/',
        ],
      },
      {
        headingEn: 'Reasoned requests for partial or full tuition-fee exemptions (HTU)',
        bodyEn:
          'Under UW’s **Exemption from fees** rules, international students in **1st-cycle, 2nd-cycle, and long-cycle Master’s** programmes may submit a **reasoned written request** to the **Head of the Teaching Unit (HTU)** seeking full or partial exemption from tuition fees.\n\n- **Published grounds:** Requests must cite documented grounds — outstanding academic performance, participation in an international scholarship programme, significant deterioration of financial situation during studies, substantial voluntary service benefiting the University, marked progress in integration into Polish society (including learning Polish), humanitarian reasons, or other especially justified reasons.\n- **Polish translation requirement:** UW specifies that supporting documents proving the cited ground must be attached **with translations into Polish**.\n\nThis guide provides general educational information, not Polish legal or immigration advice — verify active annual BPM deadlines, USOSweb procedures, and Polish residence-permit rules directly on welcome.uw.edu.pl and bpm.uw.edu.pl.',
        sourceUrls: [
          'https://welcome.uw.edu.pl/wp/during-your-stay/exemption-from-fees/',
          'https://welcome.uw.edu.pl/wp/before-you-arrive/scholarship-for-foreigners/scholarship-for-international-students-of-the-university-of-warsaw/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Who qualifies for the University of Warsaw Scholarship to Start for Doctoral Students?',
        answerEn:
          'First-year doctoral school students whose admission-procedure score ranks in the top 20% of those admitted as of October 1 in the Interdisciplinary Doctoral School, the Warsaw Doctoral School of Mathematics and Computer Science, or separately by discipline in other UW doctoral schools; doctoral candidates submit only the application form to BPM.',
        sourceUrls: [
          'https://welcome.uw.edu.pl/wp/before-you-arrive/scholarship-for-foreigners/scholarship-for-international-students-of-the-university-of-warsaw/',
        ],
      },
      {
        questionEn: 'How do international students request a tuition-fee exemption at the University of Warsaw?',
        answerEn:
          '1st-cycle, 2nd-cycle, and long-cycle Master’s international students submit a reasoned request to the Head of the Teaching Unit (HTU) citing a published ground (such as outstanding academic performance or documented financial deterioration) together with supporting documents translated into Polish.',
        sourceUrls: [
          'https://welcome.uw.edu.pl/wp/during-your-stay/exemption-from-fees/',
        ],
      },
    ],
    relatedExamSlugs: ['polish-matura', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-warsaw'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-warsaw',
      'nawa-and-banach-scholarships-for-poland-guide',
    ],
    sources: [
      {
        label: 'University of Warsaw Welcome Point — Scholarships for International Students of UW',
        url: 'https://welcome.uw.edu.pl/wp/before-you-arrive/scholarship-for-foreigners/scholarship-for-international-students-of-the-university-of-warsaw/',
      },
      {
        label: 'University of Warsaw Welcome Point — Exemption from Tuition Fees',
        url: 'https://welcome.uw.edu.pl/wp/during-your-stay/exemption-from-fees/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['University of Warsaw Rector scholarship', 'UW Scholarships to Start international students Poland'],
  },

  // ── 5. Middle East — Tel Aviv University Lowy International Scholarship Fund ─
  {
    slug: 'tel-aviv-university-lowy-international-scholarship-fund-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'international',
    titleEn: 'Tel Aviv University Lowy International Scholarship Fund',
    descriptionEn:
      'TAU Lowy International Scholarship Fund: tuition-fee-only internal awards for accepted UG & PG international students plus tuition-free research tracks.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & school', value: 'Tel Aviv University — The Lowy International School (Ramat Aviv, Tel Aviv)' },
      { label: 'Coverage scope', value: 'Tuition fees only (award amounts vary); does not cover housing, health insurance, or living expenses' },
      { label: 'When & how to apply', value: 'Requires programme acceptance first — apply via your programme coordinator; credited after Confirmation Fee is paid' },
      { label: 'Participation condition', value: 'Recipients must join Lowy’s Student Ambassador Club and complete its assignments in full' },
    ],
    sections: [
      {
        headingEn: 'How the TAU Lowy International Scholarship Fund works',
        bodyEn:
          '**Tel Aviv University (TAU)** administers internal tuition funding for admitted degree students through the **TAU Lowy International Scholarship Fund** at **The Lowy International School**, alongside searchable internal and external awards in TAU’s **Find a Scholarship** index.\n\n- **Tuition-fee-only scope:** The Lowy International Scholarship Fund supports eligible international **undergraduate and graduate degree students** toward **tuition fees only**, with variable award amounts determined per recipient.\n- **Acceptance-first application & disbursement trigger:** Applicants cannot apply before admission; they must first be **accepted to their chosen TAU degree programme** and then **contact their respective programme coordinator directly** to be evaluated for the fund. TAU specifies that any awarded scholarship is **applied only after the student pays the Confirmation Fee**.\n- **Student Ambassador Club condition:** As a published condition of receiving the award, recipients must participate in **Lowy’s Student Ambassador Club** and complete its assignments in full.',
        sourceUrls: [
          'https://international.tau.ac.il/scholarship_programs',
          'https://international.tau.ac.il/index-scholarships-lowy',
        ],
      },
      {
        headingEn: '2026–27 tuition benchmarks, tuition-free research tracks, and mandatory fees',
        bodyEn:
          'TAU’s **Fees and Expenses** schedule (quoted in **USD**) helps accepted students benchmark what the tuition-only Lowy fund offsets versus separate mandatory expenses.\n\n- **Published 2026–27 UG & PG baselines:** Annual undergraduate tuition is listed at **USD 15,500** for the BA in Liberal Arts (and for the TAU portion of the Dual Degree with Columbia University) and **USD 17,500** for the BA in Management and Liberal Arts (with **Free Tuition** listed for the B.Mus. and M.Mus. international tracks and for research-track **MSc Biomedical Engineering**, **MSc Life Sciences**, **MSc Medical Sciences**, **MSc Neuroscience**, and the research track of **MSc Environmental Engineering**).\n- **Non-tuition costs to budget separately:** Application fees (**USD 150**, non-refundable), health insurance (excluded on starred programmes), housing, and a **USD 300/year Student Services Fee** (included in Year 1 tuition and billed separately in subsequent years, linked to the Israeli CPI) fall outside tuition-only scholarship coverage.\n\nThis guide provides general educational information, not financial or immigration advice — confirm active Lowy International Scholarship Fund allocations, programme fees, and A/2 student visa requirements directly on international.tau.ac.il.',
        sourceUrls: [
          'https://international.tau.ac.il/fees_and_expenses',
          'https://international.tau.ac.il/scholarship_programs',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the TAU Lowy International Scholarship Fund cover housing or living costs?',
        answerEn:
          'No. TAU explicitly states that the Lowy International Scholarship Fund covers tuition fees only, award amounts vary, and the award is applied only after the accepted student pays the Confirmation Fee.',
        sourceUrls: ['https://international.tau.ac.il/scholarship_programs'],
      },
      {
        questionEn: 'Can I apply for the TAU Lowy International Scholarship Fund before admission?',
        answerEn:
          'No. Students must first be accepted to their chosen Tel Aviv University degree programme and then contact their programme coordinator directly to be evaluated; recipients must also complete Lowy’s Student Ambassador Club assignments.',
        sourceUrls: ['https://international.tau.ac.il/scholarship_programs'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat'],
    relatedCollegeSlugs: ['tel-aviv-university'],
    relatedGuideSlugs: [
      'tel-aviv-university-admission-guide',
      'weizmann-institute-of-science-msc-and-phd-fellowships-guide',
      'technion-international-short-term-study-and-research-scholarships-guide',
    ],
    sources: [
      {
        label: 'Tel Aviv University — Scholarships for International Students (Lowy Fund)',
        url: 'https://international.tau.ac.il/scholarship_programs',
      },
      {
        label: 'Tel Aviv University — Find a Scholarship Index',
        url: 'https://international.tau.ac.il/index-scholarships-lowy',
      },
      {
        label: 'Tel Aviv University — Tuition Fees and Expenses (2026–27)',
        url: 'https://international.tau.ac.il/fees_and_expenses',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Tel Aviv University Lowy International Scholarship Fund', 'TAU international scholarships 2026 2027'],
  },

  // ── 6. Russia & CIS — Tomsk Polytechnic University (TPU) Open Doors ──────
  {
    slug: 'tomsk-polytechnic-university-open-doors-scholarship-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'international',
    titleEn: 'Tomsk Polytechnic (TPU) Open Doors Olympiad Scholarship',
    descriptionEn:
      'Tomsk Polytechnic (TPU) Open Doors Scholarship: remote 2-stage Olympiad granting free tuition for UG, Master’s, PhD & postdoc entrants.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Host university & project', value: 'National Research Tomsk Polytechnic University (TPU), Tomsk — Association of Global Universities Open Doors' },
      { label: 'Degree tracks', value: 'Bachelor’s, Master’s, PhD, and Postdoctoral research tracks (English or Russian instruction)' },
      { label: 'Winner benefits', value: 'Top 25% across two remote stages earn free tuition (+ 1 yr complimentary Russian prep for Russian tracks) or postdoc project placement' },
      { label: 'Who may compete', value: 'Foreign citizens and stateless persons (including compatriots abroad) holding or completing the prerequisite degree' },
    ],
    sections: [
      {
        headingEn: 'Tuition-free study and postdoctoral pathways through Open Doors at TPU',
        bodyEn:
          '**National Research Tomsk Polytechnic University (TPU)** participates in the annual **Open Doors Russian Scholarship Project** organised by the **Association of Global Universities** with support from the Ministry of Science and Higher Education of the Russian Federation and Rossotrudnichestvo.\n\n- **Bachelor’s, Master’s & PhD benefits:** Olympiad winners — defined as participants entering the **top 25%** by combined score across **two remote stages** — receive **free tuition** for their chosen degree programme taught in **English or Russian**. Winners entering a Russian-taught degree also receive **one year of complimentary Russian language training**, plus streamlined university and programme selection through a one-stop system.\n- **Postdoctoral track benefits:** Postdoctoral winners secure a **research-project postdoc position** at a participating Russian university with modern laboratory access and supervisory support.',
        sourceUrls: [
          'https://tpu.ru/en/education/olimpiadagu/',
        ],
      },
      {
        headingEn: 'Eligibility by track, remote format, and TPU admission verification',
        bodyEn:
          'Open Doors is conducted **entirely remotely** and is open to **foreign citizens and stateless persons** (including compatriots living abroad) who can verify completion — or completion in the Olympiad year — of the required prior qualification.\n\n- **Prior-degree thresholds:** **Bachelor’s track** requires completed general secondary education; **Master’s track** requires at least a bachelor’s degree; **PhD track** requires at least a master’s or specialist degree; and **Postdoctoral track** requires a PhD or Candidate/Doctor of Science degree.\n- **TPU onboarding & document rules:** Admitted TPU scholarship winners still complete TPU’s international enrolment, credential recognition/legalisation, medical/fingerprinting, and Russian student visa invitation steps documented on TPU’s official admission policy page.\n\nThis guide provides general educational information, not Russian immigration or financial advice — confirm active Open Doors registration dates, subject profiles, and TPU enrolment rules directly on tpu.ru.',
        sourceUrls: [
          'https://tpu.ru/en/education/olimpiadagu/',
          'https://tpu.ru/en/education/admission/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What score threshold wins an Open Doors scholarship at Tomsk Polytechnic University?',
        answerEn:
          'TPU’s Open Doors page defines an Olympiad Winner as a participant who places in the top 25% based on overall scores gained across the Olympiad’s two entirely remote stages.',
        sourceUrls: ['https://tpu.ru/en/education/olimpiadagu/'],
      },
      {
        questionEn: 'Can Open Doors winners study in English at TPU, or is Russian required?',
        answerEn:
          'Open Doors winners in the Bachelor’s, Master’s, and PhD tracks receive free tuition for programmes taught in either English or Russian; winners choosing a Russian-taught track receive an additional year of complimentary Russian language training.',
        sourceUrls: ['https://tpu.ru/en/education/olimpiadagu/'],
      },
    ],
    relatedExamSlugs: ['ege-russia', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['tomsk-polytechnic-university'],
    relatedGuideSlugs: [
      'tomsk-polytechnic-university-admission-guide',
      'russian-government-scholarship-and-open-doors',
    ],
    sources: [
      {
        label: 'Tomsk Polytechnic University — The Open Doors Russian Scholarship Project',
        url: 'https://tpu.ru/en/education/olimpiadagu/',
      },
      {
        label: 'Tomsk Polytechnic University — International Admission Policy',
        url: 'https://tpu.ru/en/education/admission/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Tomsk Polytechnic University Open Doors scholarship', 'TPU Russia tuition-free Olympiad'],
  },

  // ── 7. USA — George Mason University Mason Merit & International Awards ──
  {
    slug: 'george-mason-university-merit-and-international-scholarships-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'George Mason University Merit & International Scholarships',
    descriptionEn:
      'George Mason University scholarships: automatic Nov 1 Early Action freshman merit review, F-1 international merit awards (up to 4 yrs) & Foundation aid.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & campus', value: 'George Mason University (Fairfax, Virginia, USA — public R1 research university)' },
      { label: 'Freshman priority cutoff', value: 'Apply by November 1 (Early Action) for automatic merit review; admissions by mid-Dec, merit notice by February' },
      { label: 'F-1 international merit', value: 'Limited automatic awards for full-time degree-seeking F-1 freshmen (up to 4 yrs) & transfers (up to 2 yrs)' },
      { label: 'Enrollment & federal rules', value: 'Most Mason awards require full-time load (not pro-rated); non-U.S. non-residents ineligible for U.S. federal aid' },
    ],
    sections: [
      {
        headingEn: 'Automatic freshman Early Action merit review and transfer consideration',
        bodyEn:
          '**George Mason University** evaluates incoming undergraduate applicants automatically for **Mason Merit Scholarships** without a separate initial scholarship application, focusing on academic achievement, special talents, and personal characteristics independent of financial need.\n\n- **Freshman Early Action timeline:** First-time freshmen who submit their admission application (via the **Common App** or Mason’s exclusive online application; **USD 75** fee with eligible waivers) by **November 1 (Early Action)** are automatically reviewed by the Office of Admissions and the Scholarship Committee, receiving admission decisions by **mid-December** and merit scholarship notifications **no later than February**.\n- **Transfers, Foundation & departmental awards:** Transfer applicants are automatically considered for merit scholarships upon admission. Continuing students may pursue donor-funded **Mason Foundation Scholarships** (combining academic achievement, financial need, and unique interests) as well as college- and department-level scholarships tied to their intended major. Most Mason scholarships require **full-time enrollment** and are **not pro-rated** for reduced credit loads.',
        sourceUrls: [
          'https://www.gmu.edu/financial-aid/types-aid/scholarships',
          'https://www.gmu.edu/freshman/apply',
        ],
      },
      {
        headingEn: 'F-1 international merit scholarships and Virginia Alternative State Aid (VASA)',
        bodyEn:
          'George Mason’s **International Financial Aid** page outlines distinct funding boundaries for non-U.S. citizens.\n\n- **F-1 non-immigrant international merit scholarships:** Mason offers a **limited number** of merit-based scholarships to highly qualified, full-time, degree-seeking **F-1 visa** international freshmen and transfers who are non-immigrant non-residents. All admitted F-1 applicants are **automatically considered** with no separate scholarship form; awards are renewable for up to **four years** for freshmen and **two years** for transfers contingent on maintaining **good academic standing**.\n- **Non-federal aid rule & VASA:** Non-U.S. citizens who are non-residents (such as F-1 international students) are ineligible for U.S. federal financial aid and should plan around internal awards, external scholarships, and private financing options. Eligible Virginia residents who cannot file the federal FAFSA (including qualifying undocumented and DACA students) may review **Virginia Alternative State Aid (VASA)** through Mason’s Office of Student Financial Aid.\n\nThis guide provides general educational information, not U.S. financial, tax, or immigration advice — confirm active renewal GPA/credit rules, tuition rates, and F-1 visa documentation directly on gmu.edu.',
        sourceUrls: [
          'https://www.gmu.edu/international/financial-aid',
          'https://www.gmu.edu/financial-aid/types-aid/scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What deadline must freshmen meet for automatic George Mason merit scholarship review?',
        answerEn:
          'Incoming first-time freshmen must submit their admission application by the November 1 Early Action deadline to receive automatic merit-scholarship consideration, with scholarship decisions communicated no later than February.',
        sourceUrls: ['https://www.gmu.edu/financial-aid/types-aid/scholarships'],
      },
      {
        questionEn: 'Are international F-1 students eligible for merit scholarships at George Mason University?',
        answerEn:
          'Yes — Mason offers a limited number of merit-based scholarships to full-time, degree-seeking F-1 international freshmen (renewable up to four years) and transfer students (renewable up to two years) based on good academic standing, with automatic consideration on admission.',
        sourceUrls: ['https://www.gmu.edu/international/financial-aid'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['george-mason-university'],
    relatedGuideSlugs: [
      'george-mason-university-admission-guide',
      'scholarships-for-international-students-in-usa',
    ],
    sources: [
      {
        label: 'George Mason University — University Scholarships Overview',
        url: 'https://www.gmu.edu/financial-aid/types-aid/scholarships',
      },
      {
        label: 'George Mason University — International Financial Aid & F-1 Merit Scholarships',
        url: 'https://www.gmu.edu/international/financial-aid',
      },
      {
        label: 'George Mason University — Apply as a Freshman (Common App & Fee)',
        url: 'https://www.gmu.edu/freshman/apply',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['George Mason University merit scholarships', 'GMU international F-1 freshman scholarship'],
  },

  // ── 8. East & SE Asia — Zhejiang University International Scholarships ───
  {
    slug: 'zhejiang-university-international-student-scholarships-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'Zhejiang University International Scholarships (2027)',
    descriptionEn:
      'Zhejiang University 2027 scholarships: CSC Type B full graduate funding (Agency 10335, Dec 31), Zhejiang Gov CNY 20k–30k & Smart Cities UG waivers.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & agency code', value: 'Zhejiang University (ZJU), Hangzhou, China — CSC Type B Agency Number 10335' },
      { label: 'CSC Type B (Graduate)', value: 'Full tuition, campus housing/allowance, stipend & medical insurance; deadline Dec 31, 2026 (age <35 MSc / <40 PhD)' },
      { label: 'Zhejiang Gov Scholarship', value: 'CNY 30,000/yr graduate (Feb 28, 2027) & CNY 20,000/yr Chinese-taught UG (Feb 28 / May 31, 2027); 1-yr renewable by reapplication' },
      { label: 'Smart Cities B.Eng. (EN)', value: 'First-Class (100% full tuition) & Second-Class (50% half tuition) for full degree duration; Feb 28 & May 31, 2027 rounds' },
    ],
    sections: [
      {
        headingEn: '2027 CSC Type B graduate full scholarship and Zhejiang Government awards',
        bodyEn:
          '**Zhejiang University (ZJU)** publishes distinct 2027 international funding guides on its **International College (iczu.zju.edu.cn)** portal covering full government-backed graduate awards and provincial scholarships.\n\n- **2027 Chinese Government Scholarship — Type B (Chinese University Program):** Recruits full-time international Master’s (under **age 35**) and PhD (under **age 40**) students with a **full tuition waiver**, free campus accommodation (or housing allowance), monthly stipend per national standard, and Comprehensive Medical Insurance. Applicants first submit in the CSC system using ZJU **Agency Number 10335 (Type B)** and then upload the CSC form, **Foreigner Physical Examination Form** (valid 6 months), and **Non-Criminal Record Certificate** to ZJU’s online portal (with application fee paid) by **December 31, 2026 (Beijing Time)**.\n- **2027 Zhejiang Government Scholarship (Graduate — Master’s & PhD):** Awards **CNY 30,000** for **one year** (strong performers may reapply in subsequent years) to full-time graduate entrants under age 35 (Master’s) or 40 (PhD) holding no other scholarship. Applicants upload the Zhejiang Government Scholarship form and a Non-Criminal Record Certificate (typically issued within 6 months) to ZJU’s portal by **February 28, 2027 (Beijing Time)**, followed by academic-school video interviews.\n- **2027 Zhejiang Government Scholarship (Chinese-Taught Undergraduate):** Awards **CNY 20,000** for **one year** (reapplication available for top performers) to international entrants in Chinese-taught undergraduate majors; the general deadline is **February 28, 2027**, while Chinese Language (International Student) majors close **May 31, 2027 (Beijing Time)**.',
        sourceUrls: [
          'https://iczu.zju.edu.cn/admissionsen/2026/1110/c95571a3225398/page.htm',
          'https://iczu.zju.edu.cn/admissionsen/2026/1110/c95571a3225407/page.htm',
          'https://iczu.zju.edu.cn/admissionsen/2026/1110/c95575a3225413/page.htm',
          'https://iczu.zju.edu.cn/admissionsen/2026/1110/c95568a3225338/page.htm',
        ],
      },
      {
        headingEn: 'English-taught Sustainable & Smart Cities B.Eng. full and half tuition scholarships',
        bodyEn:
          'For English-taught undergraduate applicants, ZJU’s **College of Civil Engineering and Architecture** publishes dedicated multi-year tuition waivers for the fully English-taught **Civil Engineering (Sustainable and Smart Cities)** and **Architecture (Sustainable and Smart Cities)** undergraduate programmes.\n\n- **Two tuition-only tiers:** **First-Class Scholarship** grants a **100% Full Tuition Scholarship** for the entire duration of university study, and **Second-Class Scholarship** grants a **50% Half Tuition Scholarship** for the full degree duration. Accommodation, insurance, textbooks, and living costs are borne by the student.\n- **Unified admission review (no separate form) & 2027 rounds:** Students do **not** submit a separate scholarship application — the College conducts a unified assessment from the admission materials (high-school academics, standardized tests, English proficiency, and interview) submitted in the **Main round (February 28, 2027, GMT+8)** or **Supplementary round (May 31, 2027, GMT+8)**, notifying recipients by email and recording the scholarship level in the admission documents. Scholarships are cancelled for false materials, late registration, unapproved study interruption, or academic/rule violations.\n\nThis guide provides general educational information, not Chinese immigration or financial advice — verify active 2027 scholarship circulars, CSC agency rules, and X1 student visa requirements directly on iczu.zju.edu.cn.',
        sourceUrls: [
          'https://iczu.zju.edu.cn/admissionsen/2026/1209/c95568a3237022/page.htm',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is Zhejiang University’s CSC Type B agency number and 2027 deadline?',
        answerEn:
          'Zhejiang University’s CSC agency number for the 2027 Chinese Government Scholarship Type B (Chinese University Program) is 10335, and the published application deadline is December 31, 2026 (Beijing Time), with paid ZJU portal submission required.',
        sourceUrls: ['https://iczu.zju.edu.cn/admissionsen/2026/1110/c95571a3225398/page.htm'],
      },
      {
        questionEn: 'How much is the 2027 Zhejiang Government Scholarship at ZJU?',
        answerEn:
          'ZJU lists CNY 30,000 for one year for new international graduate (Master’s and PhD) entrants (deadline February 28, 2027) and CNY 20,000 for one year for Chinese-taught international undergraduates (deadline February 28, 2027; May 31, 2027 for Chinese Language majors).',
        sourceUrls: [
          'https://iczu.zju.edu.cn/admissionsen/2026/1110/c95571a3225407/page.htm',
          'https://iczu.zju.edu.cn/admissionsen/2026/1110/c95568a3225338/page.htm',
        ],
      },
    ],
    relatedExamSlugs: ['hsk', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['zhejiang-university'],
    relatedGuideSlugs: [
      'zhejiang-university-admission-for-international-students',
      'csc-scholarship-types-a-b-c-and-application-channels',
    ],
    sources: [
      {
        label: 'Zhejiang University ICZU — 2027 CSC Type B (Chinese University Program) Guide',
        url: 'https://iczu.zju.edu.cn/admissionsen/2026/1110/c95571a3225398/page.htm',
      },
      {
        label: 'Zhejiang University ICZU — 2027 Zhejiang Government Scholarship (Master’s)',
        url: 'https://iczu.zju.edu.cn/admissionsen/2026/1110/c95571a3225407/page.htm',
      },
      {
        label: 'Zhejiang University ICZU — 2027 Zhejiang Government Scholarship (PhD)',
        url: 'https://iczu.zju.edu.cn/admissionsen/2026/1110/c95575a3225413/page.htm',
      },
      {
        label: 'Zhejiang University ICZU — 2027 Zhejiang Government Scholarship (Undergraduate)',
        url: 'https://iczu.zju.edu.cn/admissionsen/2026/1110/c95568a3225338/page.htm',
      },
      {
        label: 'Zhejiang University ICZU — 2027 Sustainable & Smart Cities B.Eng. Scholarships',
        url: 'https://iczu.zju.edu.cn/admissionsen/2026/1209/c95568a3237022/page.htm',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Zhejiang University scholarship 2027 CSC 10335', 'ZJU Zhejiang Government Scholarship CNY 30000'],
  },

  // ── 9. India — IIT Indore MCM Scholarship & Tuition Fee Remission ────────
  {
    slug: 'iit-indore-mcm-scholarship-and-tuition-remission-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'IIT Indore MCM Scholarship & AY 2026–27 Tuition Remission',
    descriptionEn:
      'IIT Indore AY 2026–27 UG tuition remission (100% under INR 1L / 2/3rd INR 1L–5L), competent-authority income rules & B.Tech./M.Sc. MCM stipends.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & office', value: 'Indian Institute of Technology Indore — Academic Office (Simrol, Indore, Madhya Pradesh)' },
      { label: 'AY 2026–27 UG remission', value: 'GEN/OBC-NCL/EWS: <INR 1,00,000/yr = 100% tuition remission; INR 1,00,000–5,00,000 = 2/3rd (66.67%); annual re-application' },
      { label: 'Income proof rule', value: 'Tehsildar / SDO / BDO / MRO / Anchal Officer / Municipal Corp certificate only (ITR, Form 16 & Salary Slips NOT accepted)' },
      { label: 'MCM stipends & CPI', value: 'B.Tech. INR 3,000/2,000 per mo (CPI 7.0 SC/ST/PwD; CPI 7.5 GEN/OBC-NC/EWS); 2-yr M.Sc. CPI 7.5/8.0; 1st-yr female B.Tech. 100% remission' },
    ],
    sections: [
      {
        headingEn: 'AY 2026–27 undergraduate tuition fee remission slabs and mandatory documents',
        bodyEn:
          'In **Notice/2026-27/Remission/01 (June 11, 2026)**, **IIT Indore’s Academic Office** invites annual online applications from eligible **GEN, OBC-NCL, and EWS** undergraduate students (published for batches 2023, 2024, and 2025 for AY 2026–27) for income-linked tuition remission.\n\n- **Published annual family income slabs:** Annual family income **below INR 1,00,000** qualifies for **100% full tuition fee remission**; annual family income from **INR 1,00,000 to INR 5,00,000** qualifies for **2/3rd (66.67%) tuition fee remission**; incomes **above INR 5,00,000** are not eligible for tuition remission. (Under IIT Indore’s MCM policy, all **SC, ST, and PwD** B.Tech. students receive **100% tuition fee exemption** irrespective of parental income per MHRD Order No. 24-2/2016 TS-1 dated 8 April 2016, and 2-year M.Sc. SC/ST/PwD students likewise receive 100% tuition exemption subject to verification of supporting documents.)\n- **Strict income-certificate rule:** Students upload a single Roll-Number-named PDF merging the signed online form, latest **Family Income Certificate**, and Bank Passbook photocopy. The certificate **must** be issued by a **Tehsildar, Sub-Divisional Officer (SDO), Block Development Officer (BDO), Mandal Revenue Officer (MRO), Anchal Officer, or Chairman/Executive Officer of a Municipal Corporation** — IIT Indore explicitly states that **Income Tax Return (ITR), Form 16, and Salary Slips are NOT accepted**.\n- **Not automatic — annual re-application:** Previous-year recipients must apply afresh every academic year by the published cutoff (**30 June 2026, 5:00 PM** for the AY 2026–27 continuing-batch notice; technical queries: **academicserver@iiti.ac.in**).',
        sourceUrls: [
          'https://academic.iiti.ac.in/Scholarship/2026/Tuition%20Fee%20Remission%20Notice_updated_11.06.2026%20Final.pdf',
          'https://academic.iiti.ac.in/Scholarship/2019-Policy%20for%20MCM%20_Letter_Interest%20free%20loan_IIT.pdf',
          'https://academic.iiti.ac.in/scholarship.php',
        ],
      },
      {
        headingEn: 'Merit-Cum-Means (MCM) monthly stipends, Senate 1st-year female remission, and CPI rules',
        bodyEn:
          'IIT Indore’s institutional **Policy for Merit-Cum-Means (MCM) Scholarship** complements tuition remission with competitive monthly stipends reviewed at the end of every Autumn and Spring semester.\n\n- **B.Tech. MCM tracks:** Top **10%** of **SC/ST/PwD** students receive **INR 3,000/month** (parental income < INR 1 lakh) or **INR 2,000/month** (INR 1–5 lakh), renewable at **CPI 7.0+** with zero un-earned credits. Top **10%** of **GEN/OBC-NC/EWS** (< INR 1 lakh) receive **INR 3,000/month** plus full tuition exemption (**CPI 7.5+**), while the top **5%** in the INR 1–5 lakh slab receive remission of the remaining **1/3rd tuition fee** (**CPI 7.5+**). Under **Senate Resolution item 14.10**, any **1st-year B.Tech. female student** outside those categories who applies for MCM receives **100% tuition remission** irrespective of parental income (subsequent years follow standard merit-means criteria).\n- **2-Year M.Sc. MCM tracks:** Top **10%** of **SC/ST/PwD** students receive **INR 3,000/month** (< INR 1 lakh) or **INR 2,000/month** (INR 1–5 lakh) at **CPI 7.5+**; top **10%** of **GEN/OBC-NC/EWS** (< INR 1 lakh) receive **100% tuition exemption + INR 2,000/month** (**CPI 8.0+**); and top **5%** (INR 1–5 lakh) receive **INR 2,000/month** (**CPI 8.0+**). UG students also remain covered by MHRD education-loan interest-subvention provisions.\n\nThis guide provides general educational information, not financial or legal advice — confirm active academic-year remission circulars, freshman filing windows, and NSP/state portal rules directly on academic.iiti.ac.in.',
        sourceUrls: [
          'https://academic.iiti.ac.in/Scholarship/2019-Policy%20for%20MCM%20_Letter_Interest%20free%20loan_IIT.pdf',
          'https://academic.iiti.ac.in/scholarship.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIT Indore accept ITR, Form 16, or Salary Slips for AY 2026–27 tuition fee remission?',
        answerEn:
          'No. IIT Indore’s AY 2026–27 notice explicitly rejects ITR, Form 16, and Salary Slips and requires a valid Family Income Certificate issued by a Tehsildar, SDO, BDO, MRO, Anchal Officer, or Municipal Corporation Chairman/Executive Officer.',
        sourceUrls: [
          'https://academic.iiti.ac.in/Scholarship/2026/Tuition%20Fee%20Remission%20Notice_updated_11.06.2026%20Final.pdf',
        ],
      },
      {
        questionEn: 'What minimum CPI is required to retain the IIT Indore MCM scholarship?',
        answerEn:
          'Under IIT Indore’s MCM policy (reviewed after every Autumn and Spring semester with zero un-earned credits), B.Tech. recipients must maintain CPI 7.0+ (SC/ST/PwD) or CPI 7.5+ (GEN/OBC-NC/EWS), while 2-year M.Sc. recipients must maintain CPI 7.5+ (SC/ST/PwD) or CPI 8.0+ (GEN/OBC-NC/EWS).',
        sourceUrls: [
          'https://academic.iiti.ac.in/Scholarship/2019-Policy%20for%20MCM%20_Letter_Interest%20free%20loan_IIT.pdf',
        ],
      },
    ],
    relatedExamSlugs: ['jee-advanced', 'iit-jam', 'gate'],
    relatedCollegeSlugs: ['iit-indore'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iit-indore',
      'national-scholarship-portal-guide',
    ],
    sources: [
      {
        label: 'IIT Indore — Remission of Tuition Fee for AY 2026–27 (Notice/2026-27/Remission/01, PDF)',
        url: 'https://academic.iiti.ac.in/Scholarship/2026/Tuition%20Fee%20Remission%20Notice_updated_11.06.2026%20Final.pdf',
      },
      {
        label: 'IIT Indore — Policy for Merit-Cum-Means (MCM) Scholarship (B.Tech. & 2-Year M.Sc., PDF)',
        url: 'https://academic.iiti.ac.in/Scholarship/2019-Policy%20for%20MCM%20_Letter_Interest%20free%20loan_IIT.pdf',
      },
      {
        label: 'IIT Indore — Academic Office Scholarships Portal',
        url: 'https://academic.iiti.ac.in/scholarship.php',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: ['IIT Indore tuition fee remission 2026 27', 'IIT Indore MCM scholarship stipend CPI policy'],
  },
];

const WAVE33A_REVERSE_SCHOLARSHIP_LINKS: Readonly<Record<string, readonly string[]>> = {
  'how-to-get-admission-in-university-of-aberdeen': [
    'aberdeen-global-scholarship-undergraduate-guide',
  ],
  'lakehead-university-admission-guide': [
    'lakehead-university-international-entrance-scholarships-guide',
  ],
  'university-of-southern-queensland-admission-guide': [
    'unisq-international-student-support-scholarship-guide',
  ],
  'how-to-get-admission-in-university-of-warsaw': [
    'university-of-warsaw-rectors-scholarship-and-fee-exemptions-guide',
  ],
  'tel-aviv-university-admission-guide': [
    'tel-aviv-university-lowy-international-scholarship-fund-guide',
  ],
  'tomsk-polytechnic-university-admission-guide': [
    'tomsk-polytechnic-university-open-doors-scholarship-guide',
  ],
  'george-mason-university-admission-guide': [
    'george-mason-university-merit-and-international-scholarships-guide',
  ],
  'zhejiang-university-admission-for-international-students': [
    'zhejiang-university-international-student-scholarships-guide',
  ],
  'how-to-get-admission-in-iit-indore': [
    'iit-indore-mcm-scholarship-and-tuition-remission-guide',
  ],
};

export function applyWave33AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE33A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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
