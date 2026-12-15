import type { Guide } from '@/lib/guides';

/**
 * Wave 31A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations,
 * all 9 on previously uncovered institutions with zero prior scholarship guides):
 *   1. uk-ireland          — University of Liverpool Excellence Scholarship for Undergraduates (Liverpool, UK)
 *   2. canada              — Trent University International Entrance & Prestigious Scholarships (Peterborough/Durham GTA, Canada)
 *   3. australia-nz        — VU Block Model International Scholarship (Victoria University, Melbourne, Australia)
 *   4. europe              — Université Paris-Saclay International Master’s Scholarships Program (Paris-Saclay, France)
 *   5. middle-east         — American University of Kuwait (AUK) Academic Scholarships & Financial Aid (Salmiya, Kuwait)
 *   6. russia              — Kazan Federal University (KFU) Russian Government & Open Doors Scholarships (Kazan, Russia)
 *   7. usa                 — UC Riverside Regents, Chancellor’s & Non-Resident Achievement Scholarships (Riverside, USA)
 *   8. east-southeast-asia — Kobe University Tuition Fee Exemption & International Scholarships (Kobe, Japan)
 *   9. india               — NITK Surathkal Institute Merit-cum-Means (MCM) Scholarship (Surathkal, India)
 *
 * Every award value, eligibility rule, deadline, exclusion, and URL was verified verbatim against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true) official Tier-1 pages/PDFs on 2026-12-15.
 */
export const WAVE31A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — University of Liverpool Excellence Scholarship for Undergraduates ──
  {
    slug: 'liverpool-excellence-scholarship-undergraduate-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'University of Liverpool Excellence Scholarship for Undergraduates',
    descriptionEn:
      'University of Liverpool Excellence Scholarship for Undergraduates (2027/28): automatic GBP 7,500 Year 1 international tuition discount for AAB+ entrants.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Liverpool, Liverpool, England, UK' },
      { label: 'Award value (2027/28)', value: 'GBP 7,500 tuition fee discount deducted from first-year fees (one year only; no exchangeable cash value)' },
      { label: 'Academic threshold', value: 'AAB at A levels (or country equivalent) for eligible UG degrees; First Class (or equivalent) UG degree for 2-year MArch Architecture' },
      { label: 'Application route', value: 'Automatic — no separate scholarship application required; cannot be combined with any other scholarship' },
    ],
    sections: [
      {
        headingEn: 'GBP 7,500 Year 1 fee reduction and Liverpool 2027/28 tuition bands',
        bodyEn:
          'New international entrants beginning an eligible undergraduate programme at the **University of Liverpool** in **2027/28** can receive an automatic **GBP 7,500** reduction off Year 1 tuition through the **Liverpool Excellence Scholarship for Undergraduates**.\n\n- **Single-year deduction & non-combinability:** Liverpool deducts the **GBP 7,500** discount once against **first-year fees** only. The reduction carries **no exchangeable cash value** and **cannot be stacked with any other scholarship**.\n- **2027/28 Liverpool course fee context:** Liverpool’s published **2027/28** international full-time annual fees sit at **GBP 28,000/year** for **BA (Hons) Business Management** and **LLB (Hons) Law** and **GBP 33,000/year** for **BSc (Hons) Computer Science**, **BEng (Hons) Mechanical Engineering**, and **BA (Hons) Architecture** (UK Home regulated full-time fees are listed at **GBP 10,050/year**). Clinical **MBChB Medicine and Surgery** (**GBP 51,500/year** international) is outside this award.',
        sourceUrls: [
          'https://www.liverpool.ac.uk/study/fees-and-funding/scholarships-and-bursaries/undergraduate/liverpool-excellence-scholarship-undergraduate/',
          'https://www.liverpool.ac.uk/courses/computer-science-bsc-hons',
          'https://www.liverpool.ac.uk/courses/mechanical-engineering-beng-hons',
          'https://www.liverpool.ac.uk/courses/business-management-ba-hons',
          'https://www.liverpool.ac.uk/courses/law-llb-hons',
          'https://www.liverpool.ac.uk/courses/architecture-ba-hons',
          'https://www.liverpool.ac.uk/courses/medicine-and-surgery-mbchb',
        ],
      },
      {
        headingEn: 'Grade requirements, excluded degrees, and automatic award processing',
        bodyEn:
          'Liverpool awards the **GBP 7,500** discount automatically whenever a candidate satisfies every published eligibility condition — there is no separate scholarship form to submit.\n\n- **Academic and fee-status criteria:** Entrants must be studying at the University of Liverpool for the first time, pay **full international tuition fees**, enrol on an eligible **Liverpool campus** undergraduate degree in **2027/28**, and achieve **AAB at A levels** (or the recognised equivalent qualification for their country). New entrants to the **two-year MArch Architecture** in **2027/28** also qualify with a **First Class or equivalent** undergraduate degree.\n- **Excluded degrees and funding categories:** Candidates enrolled on **Medicine and Surgery MBChB**, **Dental Surgery BDS**, or **online programmes** do not qualify, nor do applicants whose fees are paid by a **sponsor** (government, commercial organisation, or employer).\n- **How candidates enter:** Full-time undergraduate candidates submit their degree choice via **UCAS**, and Liverpool automatically applies the **GBP 7,500** reduction once conditions are met.\n\nVerify current 2027/28 country grade equivalents, annual course fees, and UKVI Student visa rules directly on liverpool.ac.uk and gov.uk (this page provides general educational guidance, not UK immigration or financial advice).',
        sourceUrls: [
          'https://www.liverpool.ac.uk/study/fees-and-funding/scholarships-and-bursaries/undergraduate/liverpool-excellence-scholarship-undergraduate/',
          'https://www.liverpool.ac.uk/undergraduate/applying/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need to submit a separate application for the Liverpool Excellence Scholarship for Undergraduates?',
        answerEn:
          'No. The University of Liverpool states that no application is necessary — the GBP 7,500 first-year tuition discount is automatically awarded to all eligible new international students who meet the academic and fee-status criteria.',
        sourceUrls: [
          'https://www.liverpool.ac.uk/study/fees-and-funding/scholarships-and-bursaries/undergraduate/liverpool-excellence-scholarship-undergraduate/',
        ],
      },
      {
        questionEn: 'Which courses or funding categories are excluded from the Liverpool Excellence Scholarship?',
        answerEn:
          'Students studying Medicine and Surgery MBChB, Dental Surgery BDS, or online programmes, as well as students whose tuition fees are paid by a sponsor (government, commercial organisation, or employer), are excluded. The scholarship also cannot be combined with any other scholarship.',
        sourceUrls: [
          'https://www.liverpool.ac.uk/study/fees-and-funding/scholarships-and-bursaries/undergraduate/liverpool-excellence-scholarship-undergraduate/',
        ],
      },
    ],
    relatedExamSlugs: ['a-levels', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-liverpool'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-liverpool',
      'scholarships-to-study-in-the-uk-for-international-students',
    ],
    sources: [
      {
        label: 'University of Liverpool — Liverpool Excellence Scholarship for Undergraduates (2027/28)',
        url: 'https://www.liverpool.ac.uk/study/fees-and-funding/scholarships-and-bursaries/undergraduate/liverpool-excellence-scholarship-undergraduate/',
      },
      {
        label: 'University of Liverpool — Undergraduate Applications and Offers (UCAS)',
        url: 'https://www.liverpool.ac.uk/undergraduate/applying/',
      },
      {
        label: 'University of Liverpool — BSc (Hons) Computer Science (2027/28 Tuition Fees)',
        url: 'https://www.liverpool.ac.uk/courses/computer-science-bsc-hons',
      },
      {
        label: 'University of Liverpool — BEng (Hons) Mechanical Engineering (2027/28 Tuition Fees)',
        url: 'https://www.liverpool.ac.uk/courses/mechanical-engineering-beng-hons',
      },
      {
        label: 'University of Liverpool — BA (Hons) Business Management (2027/28 Tuition Fees)',
        url: 'https://www.liverpool.ac.uk/courses/business-management-ba-hons',
      },
      {
        label: 'University of Liverpool — LLB (Hons) Law (2027/28 Tuition Fees)',
        url: 'https://www.liverpool.ac.uk/courses/law-llb-hons',
      },
      {
        label: 'University of Liverpool — BA (Hons) Architecture (2027/28 Tuition Fees)',
        url: 'https://www.liverpool.ac.uk/courses/architecture-ba-hons',
      },
      {
        label: 'University of Liverpool — MBChB Medicine and Surgery (2027/28 Tuition Fees)',
        url: 'https://www.liverpool.ac.uk/courses/medicine-and-surgery-mbchb',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'University of Liverpool Excellence Scholarship 2027',
      'Liverpool GBP 7500 undergraduate international scholarship',
      'University of Liverpool AAB automatic tuition discount',
    ],
  },

  // ── 2. Canada — Trent University International Entrance & Prestigious Scholarships ──
  {
    slug: 'trent-university-international-entrance-and-prestigious-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'Trent University International Entrance & Prestigious Scholarships',
    descriptionEn:
      'Trent University scholarships (Canada): automatic CAD 2,500–5,500/yr International Entrance awards, pairable CAD 15,000/yr Prestigious awards (Feb 15).',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Trent University, Peterborough & Durham GTA (Oshawa), Ontario, Canada' },
      { label: 'International awards', value: 'Automatic Entrance CAD 2,500–5,500/year (CAD 10,000–22,000 over 4 yrs); Prestigious Awards up to CAD 15,000/year (CAD 60,000 over 4 yrs)' },
      { label: 'National awards (Canadian)', value: 'Automatic Entrance CAD 1,500–4,000/year (95%+ full Year 1 tuition CAD 6,241; up to CAD 18,241 over 4 yrs); Prestigious up to CAD 30,000' },
      { label: 'International Prestigious window', value: 'Opens November 1; closes February 15 (11:59 p.m. EST) via Trent Applicant Portal (Finances > International)' },
    ],
    sections: [
      {
        headingEn: 'Automatic renewable entrance tiers and 2027/28 tuition context',
        bodyEn:
          '**Trent University** automatically assesses entering undergraduate students across both its **Peterborough** and **Durham GTA** campuses for renewable entrance scholarships based on final high school admission averages.\n\n- **International Entrance Scholarships (automatic, renewable):** International students paying international fees on a Canadian study permit with a final Canadian-equivalent average of **80% or higher** are assessed automatically at **CAD 2,500/year** (80–84.9%, up to **CAD 10,000** over 4 years), **CAD 3,500/year** (85–89.9%, up to **CAD 14,000**), **CAD 4,500/year** (90–94.9%, up to **CAD 18,000**), and **CAD 5,500/year** (95–100%, up to **CAD 22,000**). Awards are renewable annually when students reapply and maintain at least an **80% average** in a full course load. Postgraduate certificate and graduate students are not eligible.\n- **Canadian National Entrance Scholarships (automatic, renewable):** Canadian secondary-school entrants and qualifying Canadian post-secondary transfers with **80%+** receive **CAD 1,500/year** (80–84.9%, up to **CAD 6,000**), **CAD 2,000/year** (85–89.9%, up to **CAD 8,000**), **CAD 3,000/year** (90–94.9%, up to **CAD 12,000**), or **full first-year tuition (CAD 6,241)** plus **CAD 4,000/year** for years 2–4 at **95%+** (up to **CAD 18,241**), renewable with an **80% average** in 5.0 Trent credits (or 3.0 credits with an accessibility accommodation).\n- **Published 2027/28 international tuition benchmark:** Trent International publishes an estimated **2027/28** eight-month academic-year general tuition figure of **CAD 37,410** for International Undergraduate Degree Programs (plus **CAD 3,420** ancillary fees) and **CAD 24,390** for International Postgraduate Certificate Programs.',
        sourceUrls: [
          'https://www.trentu.ca/international/discover-trent/tuition-scholarships/scholarships',
          'https://www.trentu.ca/futurestudents/scholarships-tuition/entrance-scholarships',
          'https://www.trentu.ca/international/finance-scholarships/estimated-cost-living-and-studying',
        ],
      },
      {
        headingEn: 'Pairable International Prestigious Scholarships (February 15 deadline)',
        bodyEn:
          'Trent explicitly states that **International Entrance Scholarships can be paired** with **Trent International’s Renewable Prestigious Scholarships and Awards**.\n\n- **Value and selection criteria:** International Prestigious Scholarships fund tuition and mandatory ancillary fees up to **CAD 15,000 per academic year** (**up to CAD 60,000 over a 4-year degree**), evaluating outstanding academic achievement, community service, leadership potential, and financial need.\n- **Eligibility and term restrictions:** Candidates must be international fee-paying undergraduate degree applicants studying on a Canadian study permit with a final Canadian-equivalent high school average of **80% or higher**, starting in the **spring/summer (May/June)** or **fall (September)** terms. Students entering in the **winter term (January)**, postgraduate certificate students, and graduate students are **not eligible**.\n- **One-form portal submission:** Applications open **November 1** and close **February 15 at 11:59 p.m. EST** each year via the **Trent Applicant Portal** under **Finances > International** (one application covers all eligible International Prestigious Scholarships). For enquiries, contact **international@trentu.ca**.\n\nThis guide provides general educational guidance, not Canadian immigration or financial advice — confirm active fee tables, scholarship renewal conditions, and IRCC study permit rules directly on trentu.ca and canada.ca.',
        sourceUrls: [
          'https://www.trentu.ca/international/discover-trent/tuition-scholarships/scholarships',
          'https://www.trentu.ca/futurestudents/scholarships-tuition/prestigious-scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can Trent’s International Entrance Scholarship be combined with International Prestigious Scholarships?',
        answerEn:
          'Yes. Trent International explicitly states that automatic International Entrance Scholarships (CAD 2,500–5,500/year) can be paired with Trent International’s Renewable Prestigious Scholarships (up to CAD 15,000/year).',
        sourceUrls: [
          'https://www.trentu.ca/international/discover-trent/tuition-scholarships/scholarships',
        ],
      },
      {
        questionEn: 'When is the deadline for Trent International Prestigious Scholarships?',
        answerEn:
          'Applications open on November 1 and close on February 15 at 11:59 p.m. EST each year through the Trent Applicant Portal (Finances > International) for students entering in spring/summer or fall terms; January (winter) entrants are not eligible.',
        sourceUrls: [
          'https://www.trentu.ca/international/discover-trent/tuition-scholarships/scholarships',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test'],
    relatedCollegeSlugs: ['trent-university'],
    relatedGuideSlugs: [
      'trent-university-admission-guide',
      'scholarships-for-international-students-in-canada',
    ],
    sources: [
      {
        label: 'Trent International — Scholarships for Future International Students (Entrance & Prestigious)',
        url: 'https://www.trentu.ca/international/discover-trent/tuition-scholarships/scholarships',
      },
      {
        label: 'Trent University — National Entrance Scholarships',
        url: 'https://www.trentu.ca/futurestudents/scholarships-tuition/entrance-scholarships',
      },
      {
        label: 'Trent University — Prestigious Scholarships (Canadian Applicants)',
        url: 'https://www.trentu.ca/futurestudents/scholarships-tuition/prestigious-scholarships',
      },
      {
        label: 'Trent International — Estimated Cost of Living and Studying (2027/28 CAD Tuition)',
        url: 'https://www.trentu.ca/international/finance-scholarships/estimated-cost-living-and-studying',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'Trent University International Entrance Scholarships CAD 22000',
      'Trent International Prestigious Scholarships CAD 60000 February 15',
      'Trent University Canada undergraduate scholarships 2027',
    ],
  },

  // ── 3. Australia & New Zealand — VU Block Model International Scholarship ──
  {
    slug: 'vu-block-model-international-scholarship-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'VU Block Model International Scholarship (Victoria University)',
    descriptionEn:
      'VU Block Model International Scholarship (Victoria University Melbourne, 2027): automatic 10%, 20% or 30% tuition discount with WAM-based renewal.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Victoria University (VU), Melbourne, Victoria, Australia' },
      { label: 'First-year value (2027)', value: '10%, 20%, or 30% off first-year tuition fees (first two semesters) based on prior academic results; minimum 10% for eligible entrants' },
      { label: 'Annual renewal tiers', value: 'Complete 96 credit points/year: 50% WAM -> 10%, 70% WAM -> 20%, 80% WAM -> 30% off subsequent-year tuition' },
      { label: 'Application route', value: 'Automatic assessment upon applying for an eligible VU Melbourne course (30% awards limited; accept full offer early)' },
    ],
    sections: [
      {
        headingEn: '10%, 20%, or 30% tuition reduction and WAM-based renewal across your degree',
        bodyEn:
          'The **VU Block Model® International Scholarship** supports new international students commencing eligible **foundation, higher education diploma, undergraduate, postgraduate (coursework), and Study Abroad** courses at **Victoria University (VU) Melbourne** in **2027**.\n\n- **First-year discount tiers:** VU states that eligible entrants who meet course entry requirements receive **10%, 20%, or 30% off first-year tuition fees** (covering the first two semesters) based on prior academic achievement — with at least a **10%** first-year discount once offer acceptance is confirmed, subject to VU’s terms and conditions (awarded at the sole discretion of the University). Because **30% scholarships are limited in number**, VU advises applying and accepting a full offer early.\n- **Ongoing annual reassessment:** After completing each year (**96 credit points**), recipients are reassessed for the full standard course duration using their **Weighted Average Mark (WAM)**: **50% WAM** retains **10%**, **70% WAM** earns **20%**, and **80% WAM** earns **30%** off tuition fees — allowing students to keep or increase their tier based on VU academic results.',
        sourceUrls: [
          'https://www.vu.edu.au/apply-to-study/scholarships/international-scholarships/vu-block-model-international-scholarship',
        ],
      },
      {
        headingEn: 'Course-specific fixed tiers, exclusions, and automatic assessment',
        bodyEn:
          'Applicants are **automatically assessed** for the scholarship after applying for an eligible VU Melbourne course — no separate scholarship form is required — and successful recipients are notified directly in their offer letter.\n\n- **Published fixed-tier course exceptions:** VU specifies fixed first-year tiers for named pathways: **Bachelor of Nursing** entrants receive a standard **20%** first-year scholarship; **International Foundations at VU (JQAG)** receives **10%**; designated **Higher Education Diplomas** (**VDBE**, **EDES**, **VDIT**, **VDCS**) and **VU TAFE-to-higher-education pathway transfers** receive **20%**; **Graduate Diploma in Early Childhood Education** (April, July, and September 2027 intakes with no additional credit) receives **30%** for the entire course; listed **Graduate Certificates** (**ATDM / ATID / ETED / HTGP / NTAI / NGCS**) and **Graduate Diplomas** (**AGDM / AGID / NGPM / LGML**) receive **10%**; and **overseas partner institution transfers** studying **8 units or more** in Australia receive **30%** for their first year.\n- **Published exclusions:** **English language courses, VET/TAFE standalone courses, Higher Degree by Research courses**, and **sponsored students** are **not eligible** for the VU Block Model International Scholarship.\n- **Application fee note:** International course applications carry an **AUD 75** assessment fee (waived for current VU students, alumni, and certain scholarship applicants).\n\nThis guide provides general educational guidance, not Australian immigration or financial advice — confirm 2027 course tuition tables, scholarship terms, and Department of Home Affairs Student visa rules directly on vu.edu.au and homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.vu.edu.au/apply-to-study/scholarships/international-scholarships/vu-block-model-international-scholarship',
          'https://www.vu.edu.au/apply-to-study/fees/international-student-fees',
          'https://www.vu.edu.au/apply-to-study/how-to-apply/international-applicants',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What WAM is needed to keep or increase the VU Block Model International Scholarship after Year 1?',
        answerEn:
          'Students must complete 96 credit points each year at VU Melbourne; a 50% WAM maintains a 10% discount, a 70% WAM earns a 20% discount, and an 80% WAM earns a 30% tuition discount in subsequent years.',
        sourceUrls: [
          'https://www.vu.edu.au/apply-to-study/scholarships/international-scholarships/vu-block-model-international-scholarship',
        ],
      },
      {
        questionEn: 'Which Victoria University courses are excluded from the VU Block Model International Scholarship?',
        answerEn:
          'English courses, standalone VET/TAFE courses, Research courses, and sponsored students are not eligible, although students who finish a VU TAFE course and transfer into an eligible higher education degree receive a 20% first-year scholarship.',
        sourceUrls: [
          'https://www.vu.edu.au/apply-to-study/scholarships/international-scholarships/vu-block-model-international-scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'pte-academic', 'toefl'],
    relatedCollegeSlugs: ['victoria-university'],
    relatedGuideSlugs: [
      'victoria-university-melbourne-admission-guide',
      'scholarships-to-study-in-australia',
    ],
    sources: [
      {
        label: 'Victoria University — VU Block Model International Scholarship (2027 Tiers, WAM Renewal & Exceptions)',
        url: 'https://www.vu.edu.au/apply-to-study/scholarships/international-scholarships/vu-block-model-international-scholarship',
      },
      {
        label: 'Victoria University — International Applicants (How to Apply)',
        url: 'https://www.vu.edu.au/apply-to-study/how-to-apply/international-applicants',
      },
      {
        label: 'Victoria University — International Student Fees (AUD 75 Assessment Fee & Deposit Rules)',
        url: 'https://www.vu.edu.au/apply-to-study/fees/international-student-fees',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'VU Block Model International Scholarship 2027',
      'Victoria University Melbourne 30 percent international scholarship',
      'Victoria University WAM scholarship renewal Australia',
    ],
  },

  // ── 4. Europe — Université Paris-Saclay International Master’s Scholarships Program ──
  {
    slug: 'universite-paris-saclay-international-masters-scholarship-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'Université Paris-Saclay International Master’s Scholarships Program',
    descriptionEn:
      'Université Paris-Saclay International Master’s Scholarships (France): EUR 10,000/yr + up to EUR 900 travel/visa allowance; coordinator nomination only.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Université Paris-Saclay, Gif-sur-Yvette / Greater Paris, France' },
      { label: 'Annual stipend & travel', value: 'EUR 10,000/year paid monthly (September to June) plus a flat travel/visa allowance up to EUR 900/year (paid after arrival & registration)' },
      { label: 'Eligibility highlights', value: 'Foreign nationals under age 30, first-time French higher-education enrolment, admitted to M1 or M2 (non-apprenticeship) across 8 member institutions' },
      { label: 'Application route', value: 'No direct application — admitted candidates are nominated by their Master’s course coordinators; jury evaluates academic profile & PhD motivation' },
    ],
    sections: [
      {
        headingEn: 'EUR 10,000 annual scholarship, travel allowance, and M1-to-M2 renewal',
        bodyEn:
          '**Université Paris-Saclay** awards its **International Master’s Scholarships Program** to outstanding foreign students admitted to its Master’s programmes across all academic fields (particularly, though not exclusively, candidates intending to pursue a PhD).\n\n- **Stipend and travel/visa support:** Laureates receive **EUR 10,000 per year**, paid monthly by Université Paris-Saclay across the **September-to-June** academic year, plus a yearly flat fee of **up to EUR 900** toward travel and visa costs depending on country of origin. Both payments begin **only after arrival in France and formal programme registration** (no advance payment is made), and the monthly stipend is reduced during compulsory periods abroad or internships outside Université Paris-Saclay affiliated laboratories.\n- **Duration and automatic M2 renewal:** Both **M1** (first year) and **M2** (second year) entrants are eligible. An M1 laureate who completes all required credits and enters a Université Paris-Saclay M2 programme receives **automatic renewal** for the second year.\n- **French tuition context:** Université Paris-Saclay lists **2026–2027** non-EU/EEA/Swiss differentiated national tuition at **EUR 3,950/year** for Master’s programmes (compared with **EUR 254/year** national Master’s rate in 2025–2026), with full or partial statutory and mobility exemptions governed by the decree of 19 May 2026.',
        sourceUrls: [
          'https://www.universite-paris-saclay.fr/en/admission/bourses-et-aides-financieres/international-masters-scholarships-program',
          'https://www.universite-paris-saclay.fr/en/admission/tuition-fees',
        ],
      },
      {
        headingEn: 'Cumulative eligibility rules and coordinator-nomination workflow',
        bodyEn:
          'Students **cannot apply directly** on their own: selection starts inside the Master’s admission process.\n\n- **Cumulative eligibility conditions:** Candidates must be **foreign nationals**, **under 30 years of age** during the application year, enrolling for the **first time in a French higher education institution** (prior exchanges, internships, language courses, and Erasmus Mundus joint master’s without a French degree are exempted), and admitted to a Master’s programme operated by **AgroParisTech, CentraleSupélec, ENS Paris-Saclay, INSTN-CEA, IOGS, Université Évry Paris-Saclay, Université Paris-Saclay, or UVSQ** (vocational apprenticeship programmes — “formations en apprentissage” — are excluded). Students receiving any other funding above **EUR 600 per month**, or holding **France Excellence Eiffel, France Excellence Europa, or Erasmus Mundus** scholarships, are ineligible.\n- **Three-step nomination & jury process:** First, apply and gain admission to an eligible Master’s degree before the scholarship cutoff. Second, **Master’s programme coordinators** nominate selected candidates, who receive an automated email link to submit the online scholarship form and two online academic references (email applications are not accepted; the 2026 cycle set coordinator nomination on **25 March**, student/reference submission on **31 March**, and results in **mid-May** — verify exact 2027 dates on the official page). Third, a Graduate School jury reviews academic background, personal project, and PhD motivation (with a published UNHCR/MEnS bonus for refugee or subsidiary-protection applicants; contact **international.scholarship@universite-paris-saclay.fr**).\n\nThis guide provides general educational guidance, not French immigration or financial advice — confirm current 2027 nomination dates, tuition exemptions, and Campus France / long-stay student visa rules directly on universite-paris-saclay.fr and france-visas.gouv.fr.',
        sourceUrls: [
          'https://www.universite-paris-saclay.fr/en/admission/bourses-et-aides-financieres/international-masters-scholarships-program',
          'https://www.universite-paris-saclay.fr/en/admission/masters-applications-and-enrolment',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I apply directly for the Université Paris-Saclay International Master’s Scholarship?',
        answerEn:
          'No. Candidates must first apply and be admitted to an eligible Master’s programme at one of the eight participating Paris-Saclay member institutions; Master’s programme coordinators then nominate selected admitted students to receive the online scholarship application link.',
        sourceUrls: [
          'https://www.universite-paris-saclay.fr/en/admission/bourses-et-aides-financieres/international-masters-scholarships-program',
        ],
      },
      {
        questionEn: 'What funding restrictions or age limits apply to the Paris-Saclay International Master’s Scholarship?',
        answerEn:
          'Applicants must be under 30 years of age in the application year, must be enrolling for the first time in a French higher education institution (with narrow exchange/internship/language exemptions), cannot receive other funding exceeding EUR 600 per month, and cannot combine the award with France Excellence Eiffel, France Excellence Europa, or Erasmus Mundus scholarships.',
        sourceUrls: [
          'https://www.universite-paris-saclay.fr/en/admission/bourses-et-aides-financieres/international-masters-scholarships-program',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'delf-dalf'],
    relatedCollegeSlugs: ['universite-paris-saclay'],
    relatedGuideSlugs: [
      'universite-paris-saclay-admission-guide',
      'scholarships-eu-students',
    ],
    sources: [
      {
        label: 'Université Paris-Saclay — International Master’s Scholarships Program (Eligibility, EUR 10,000 + EUR 900 & Nomination Steps)',
        url: 'https://www.universite-paris-saclay.fr/en/admission/bourses-et-aides-financieres/international-masters-scholarships-program',
      },
      {
        label: 'Université Paris-Saclay — Masters’ Applications and Enrolment',
        url: 'https://www.universite-paris-saclay.fr/en/admission/masters-applications-and-enrolment',
      },
      {
        label: 'Université Paris-Saclay — Tuition Fees (National & Non-EU Differentiated Rates)',
        url: 'https://www.universite-paris-saclay.fr/en/admission/tuition-fees',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'Université Paris-Saclay International Master Scholarships EUR 10000',
      'Paris-Saclay IDEX scholarship coordinator nomination',
      'France international master scholarship Paris-Saclay',
    ],
  },

  // ── 5. Middle East — American University of Kuwait (AUK) Academic Scholarships & Financial Aid ──
  {
    slug: 'auk-academic-scholarships-and-financial-aid-kuwait-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'AUK Academic Scholarships & Financial Aid (Kuwait)',
    descriptionEn:
      'American University of Kuwait (AUK) scholarships: merit awards (3.75 HS / 3.70 AUK GPA), need-based tuition aid (45+ credits), and PUC Kuwaiti awards.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'American University of Kuwait (AUK), Salmiya, Kuwait' },
      { label: 'AUK Academic Scholarships', value: 'Competitive merit awards: 3.75+ HS GPA (first-time) or 3.70+ AUK GPA with 60+ AUK credits (continuing); keep with 3.50+ GPA & 12+ credits' },
      { label: 'Need-Based Financial Aid', value: 'Partial tuition support (up to 12 credits/semester, max 2 semesters/year, excluding summer) for continuing students with 45+ AUK credits & 2.00+ GPA' },
      { label: 'PUC Government Scholarships', value: 'Limited internal scholarships allocated by Kuwait’s Private Universities Council (PUC) for Kuwaiti nationals covering tuition and book allowance' },
    ],
    sections: [
      {
        headingEn: 'AUK Academic Scholarships (merit) and published KWD tuition structure',
        bodyEn:
          'The **American University of Kuwait (AUK)** in Salmiya administers competitive **AUK Academic Scholarships** alongside need-based aid and **Private Universities Council (PUC)** government awards.\n\n- **AUK Academic Scholarships (merit-based):** Open to top-performing incoming and continuing undergraduates. **First-time college students** need a minimum **3.75 high school GPA**, while **continuing students** require a minimum cumulative **3.70 AUK GPA** with **60+ AUK credits** earned. Applicants complete the AUK admissions application and submit the separate **AUK Scholarship Application Form** before the annual fall-semester deadline announced by the university.\n- **Renewal conditions:** Recipients must maintain a cumulative GPA of **3.50 or higher** and enroll in at least **12 credits per semester** across **Fall and Spring**.\n- **Published KWD tuition benchmark:** On AUK’s **2025–2026** tuition page, published rates are **KWD 210** for **Regular Undergraduate Programs**, **KWD 230** for the **College of Engineering & Applied Sciences**, and **KWD 2,250 per semester** for the **Intensive English Program (IEP)**, alongside a **KWD 20** non-refundable application fee, **KWD 100** enrollment deposit (credited to first-semester tuition), and **KWD 50/semester** student activity fee.',
        sourceUrls: [
          'https://www.auk.edu.kw/admissions-aid/auk-academic-scholarship-financial-aid',
          'https://www.auk.edu.kw/admissions-aid/tuition-fees',
        ],
      },
      {
        headingEn: 'Need-based financial aid, PUC government scholarships, and office contacts',
        bodyEn:
          'Beyond institutional merit awards, AUK outlines three additional tuition-support channels administered or coordinated through its **Office of Scholarship and Financial Aid**.\n\n- **AUK Financial Aid (Need-Based):** Offers **partial tuition-only support** (fees excluded) for **currently enrolled, non-scholarship students** experiencing financial hardship. Applicants must have completed **45+ AUK credits**, hold at least a **2.00 cumulative AUK GPA**, and not hold an AUK or Government Scholarship. Aid covers up to **12 credits per semester** for a maximum of **two semesters per academic year** (summer excluded); forms and financial documentation follow deadlines announced via AUK email.\n- **PUC Government Scholarships (Kuwaiti nationals):** As an institution recognised by Kuwait’s **Private Universities Council (PUC)** under the Ministry of Higher Education, AUK receives a limited annual allocation of internal government scholarships for eligible **Kuwaiti nationals** meeting PUC GPA and eligibility rules, covering **tuition and a book allowance** (award and renewal decisions rest with the PUC).\n- **Private sponsor awards & contact:** Occasional external private-organisation scholarships based on merit or need are announced via AUK email. Enquiries are handled by the **Office of Scholarship and Financial Aid** at **scholarship@auk.edu.kw** (phone **1802040**).\n\nThis guide provides general educational guidance, not Kuwaiti immigration or financial advice — confirm current annual deadlines, tuition schedules, and PUC rules directly on auk.edu.kw.',
        sourceUrls: [
          'https://www.auk.edu.kw/admissions-aid/auk-academic-scholarship-financial-aid',
          'https://www.auk.edu.kw/admissions-aid/apply-now',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What GPA is required to apply for and retain an AUK Academic Scholarship?',
        answerEn:
          'First-time college applicants need at least a 3.75 high school GPA, while continuing students need a 3.70 cumulative AUK GPA with 60+ AUK credits. To keep the scholarship, recipients must maintain a 3.50 cumulative GPA and enroll in at least 12 credits in Fall and Spring.',
        sourceUrls: [
          'https://www.auk.edu.kw/admissions-aid/auk-academic-scholarship-financial-aid',
        ],
      },
      {
        questionEn: 'Can first-year students apply for AUK Need-Based Financial Aid?',
        answerEn:
          'No. AUK specifies that Need-Based Financial Aid is for currently enrolled, non-scholarship students who have already earned 45+ AUK credits with at least a 2.00 cumulative GPA, covering tuition only for up to 12 credits per semester across Fall and Spring.',
        sourceUrls: [
          'https://www.auk.edu.kw/admissions-aid/auk-academic-scholarship-financial-aid',
        ],
      },
    ],
    relatedExamSlugs: ['accuplacer', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['american-university-of-kuwait'],
    relatedGuideSlugs: [
      'american-university-of-kuwait-admission-guide',
      'how-to-apply-for-gulf-university-scholarships',
    ],
    sources: [
      {
        label: 'American University of Kuwait — AUK Academic Scholarships, Need-Based Aid & PUC Government Scholarships',
        url: 'https://www.auk.edu.kw/admissions-aid/auk-academic-scholarship-financial-aid',
      },
      {
        label: 'American University of Kuwait — Tuition & Fees (KWD Schedule & Payment Plans)',
        url: 'https://www.auk.edu.kw/admissions-aid/tuition-fees',
      },
      {
        label: 'American University of Kuwait — Apply Now & Scholarship Application Form',
        url: 'https://www.auk.edu.kw/admissions-aid/apply-now',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'American University of Kuwait Academic Scholarship 3.75 GPA',
      'AUK Kuwait PUC Government Scholarship and Financial Aid',
      'study in Kuwait scholarships AUK Salmiya',
    ],
  },

  // ── 6. Russia & CIS — Kazan Federal University (KFU) Russian Government & Open Doors Scholarships ──
  {
    slug: 'kazan-federal-university-russian-government-and-open-doors-scholarships-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'international',
    titleEn: 'Kazan Federal University (KFU) Scholarships & Open Doors',
    descriptionEn:
      'Kazan Federal University (KFU) tuition-free routes: Russian Government 30,000-quota scholarships (Education in Russia) and Open Doors Olympiad.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Kazan Federal University (KFU), Kazan, Republic of Tatarstan, Russia' },
      { label: 'Federal Quota route', value: 'Tuition-free higher education under Russian Federation Government Resolution No. 2150 (30,000 annual scholarships for foreign nationals via Education in Russia)' },
      { label: 'Graduate Olympiad route', value: 'Open Doors: Russian Scholarship Project offering early admission to tuition-free Master’s and PhD programmes' },
      { label: 'Contract tuition benchmark (2026–27)', value: 'English-taught Year 1 fees: RUB 341,220–653,400/year across Bachelor, Specialist, Master & PhD programmes' },
    ],
    sections: [
      {
        headingEn: 'Federal quota scholarships and Open Doors Olympiad for tuition-free study',
        bodyEn:
          '**Kazan Federal University (KFU)** outlines two principal tuition-free federal scholarship pathways for foreign nationals and stateless persons alongside contract (fee-paying) study.\n\n- **Russian Government Scholarship (Education in Russia):** Under **Russian Federation Government Resolution No. 2150 (dated December 18, 2020)**, foreign nationals and stateless persons may study at the expense of federal funds of the Russian Federation, with **30,000 scholarships** allocated annually nationwide (KFU’s overview page also references the earlier 2013 Resolution No. 891 framework). Applications are submitted through the official **Education in Russia** scholarship portal, with local guidance available through **Rossotrudnichestvo**, Russian diplomatic missions, or the applicant’s home Ministry of Education.\n- **Open Doors: Russian Scholarship Project:** For prospective **Master’s and PhD** candidates, KFU highlights the **Open Doors: Russian Scholarship Project** as an early-admission pathway to a **tuition-free** graduate degree programme at participating Russian universities.',
        sourceUrls: [
          'https://eng.kpfu.ru/scholarships/',
          'https://eng.kpfu.ru/scholarships/future-in-russia/',
        ],
      },
      {
        headingEn: 'Published 2026–2027 English-taught contract fees and payment timeline',
        bodyEn:
          'Applicants comparing federal scholarship coverage with self-funded study can benchmark KFU’s official **2026–2027** Year 1 contract tuition rates for English-taught programmes (**Order No. 01-03/487a dated 05/30/2026**).\n\n- **Published 2026–2027 Year 1 English-taught tuition:** **General Medicine** (6-year Specialist) and **Dentistry** (5-year Specialist; years 1–2 English, years 3–5 Russian) are **RUB 653,400/year**; **International Business** (4-year Bachelor) is **RUB 396,000/year**; **Software Engineering — Digital Product Development** (4-year Bachelor) is **RUB 379,452/year**; Master’s programmes span **RUB 341,220/year** (**Software Engineering — AI in Digital Product Development**), **RUB 452,784/year** (**Strategic Management**), **RUB 508,200/year** (**Geology**), and **RUB 580,800/year** (**Petroleum Engineering**); and **Petroleum Engineering (PhD, 3 years)** is **RUB 405,600/year**.\n- **Contract & visa invitation timeline (fee-paying students):** KFU states that contracts are issued within **10 days** after entrance-exam results are published, **100% of Year 1 tuition** is due within **7 calendar days** of contract receipt via bank transfer, and student visa invitations are prepared within **45 days** after the enrollment order (enquiries: **inter@kpfu.ru**).\n\nThis guide provides general educational guidance, not Russian immigration or financial advice — confirm active quota deadlines, Olympiad calendars, and official visa requirements directly on eng.kpfu.ru and Russian consular channels.',
        sourceUrls: [
          'https://eng.kpfu.ru/english-taught-programs/programs-and-tuition-fees/',
          'https://eng.kpfu.ru/tuition-fees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do international applicants apply for a tuition-free Russian Government Scholarship at Kazan Federal University?',
        answerEn:
          'Under Russian Federation Government Resolution No. 2150 (30,000 annual scholarships nationwide), foreign nationals and stateless persons apply through the official Education in Russia portal and consult Rossotrudnichestvo, Russian diplomatic missions, or their home Ministry of Education.',
        sourceUrls: [
          'https://eng.kpfu.ru/scholarships/future-in-russia/',
        ],
      },
      {
        questionEn: 'What does KFU charge for English-taught degrees in 2026–2027 if studying on a fee-paying contract?',
        answerEn:
          'KFU’s 2026–2027 Year 1 English-taught tuition schedule ranges from RUB 341,220/year (Master’s Software Engineering AI) and RUB 379,452–396,000/year (Bachelor’s degrees) up to RUB 580,800/year (Master’s Petroleum Engineering) and RUB 653,400/year (General Medicine and Dentistry Specialist degrees).',
        sourceUrls: [
          'https://eng.kpfu.ru/english-taught-programs/programs-and-tuition-fees/',
        ],
      },
    ],
    relatedExamSlugs: ['ege-russia', 'ielts'],
    relatedCollegeSlugs: ['kazan-federal-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-kazan-federal-university',
      'scholarships-for-international-students-in-russia',
    ],
    sources: [
      {
        label: 'Kazan Federal University — Scholarships Overview (Federal Funds & Open Doors)',
        url: 'https://eng.kpfu.ru/scholarships/',
      },
      {
        label: 'Kazan Federal University — Education in Russia (Resolution No. 2150 & 30,000 Quota)',
        url: 'https://eng.kpfu.ru/scholarships/future-in-russia/',
      },
      {
        label: 'Kazan Federal University — English-Taught Programs and 2026–2027 Tuition Fees',
        url: 'https://eng.kpfu.ru/english-taught-programs/programs-and-tuition-fees/',
      },
      {
        label: 'Kazan Federal University — Tuition Fees, Payment & Visa Invitation Timeline',
        url: 'https://eng.kpfu.ru/tuition-fees/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'Kazan Federal University Russian Government Scholarship 30000 quota',
      'KFU Open Doors scholarship Master PhD Russia',
      'Kazan Federal University English taught tuition 2026 2027 RUB',
    ],
  },

  // ── 7. USA — UC Riverside Regents, Chancellor’s & Non-Resident Achievement Scholarships ──
  {
    slug: 'uc-riverside-regents-chancellors-and-non-resident-achievement-scholarships-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'UC Riverside Regents, Chancellor’s & Non-Resident Scholarships',
    descriptionEn:
      'UC Riverside scholarships: Regent (USD 10,000), Chancellor’s (USD 5,000), Non-Resident Achievement (up to USD 7,000/quarter) & Scholarship Universe.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of California, Riverside (UCR), Riverside, California, USA' },
      { label: 'Automatic incoming awards', value: 'Regent Scholarship (USD 10,000, up to 4 yrs), Chancellor’s Scholarship (USD 5,000, up to 4 yrs), Non-Resident Achievement (up to USD 7,000/quarter), Regents Transfer (up to USD 3,000)' },
      { label: 'Priority financial aid date', value: 'FAFSA / CADAA priority filing date March 2, 2027 (Federal School Code 001316) for 2027–28 academic year' },
      { label: '2026–27 tuition benchmark', value: 'New first-year UC Tuition & Fees USD 15,588/year (CA resident); Non-resident Supplemental Tuition adds USD 39,270/year (flat up to 6 yrs under UC Tuition Stability Plan)' },
    ],
    sections: [
      {
        headingEn: 'Automatic incoming merit awards and Non-Resident Achievement Scholarship',
        bodyEn:
          '**University of California, Riverside (UCR)** automatically considers incoming first-year and transfer applicants for core merit scholarships directly from their **UCR admission application**, notifying selected students alongside admission offers in **MyUCR**.\n\n- **Incoming First-Year Student Scholarships (automatic consideration):** **Regent Scholarship** (**USD 10,000** for up to four years), **Chancellor’s Scholarship** (**USD 5,000** for up to four years), and the **Non-Resident Achievement Scholarship** for **international and out-of-state students** (**up to USD 7,000 per quarter**). UCR notes that exact award amounts may vary.\n- **Incoming Transfer Student Scholarships (automatic consideration):** **Regents Transfer Scholarship** (**up to USD 3,000**) and the **Non-Resident Achievement Scholarship** for **international and out-of-state students** (**up to USD 7,000 per quarter**).\n- **Published 2026–2027 tuition benchmark:** Under the **University of California Tuition Stability Plan** (which locks incoming undergraduate tuition flat for up to six years), UCR lists **2026–2027** new first-year **UC Tuition & Fees** at **USD 15,588/year** (plus **USD 1,202** Campus & Tech Fees and **USD 2,824** UC Student Health Insurance), while **Out-of-State and International** undergraduates also pay **USD 39,270/year** in **Non-resident Supplemental Tuition**.',
        sourceUrls: [
          'https://financialaid.ucr.edu/scholarships',
          'https://financialaid.ucr.edu/cost',
        ],
      },
      {
        headingEn: 'Scholarship Universe matching, FAFSA priority date, and federal overaward rules',
        bodyEn:
          'Beyond automatic incoming awards, admitted and continuing UCR students access campus and external scholarships through **Scholarship Universe** (ucr.scholarshipuniverse.com via UCR NetID).\n\n- **Matchable vs application-based awards:** Answering profile questions in **Scholarship Universe** automatically enters students into eligible matchable pools and surfaces application-based scholarships (which may require essays) under the **Matches** tab. Admitted students activate their account after registering for first-quarter classes.\n- **Priority aid filing & federal compliance:** For the **2027–28** academic year, UCR’s **FAFSA** and **California Dream Act Application (CADAA)** priority filing date is **March 2, 2027** (**Federal School Code 001316**). Under federal regulations, total financial aid cannot exceed a student’s **Cost of Attendance (COA)** or demonstrated need; students may hold only **one tuition-paying award**, and new institutional or external awards may first reduce loans/work-study or trigger California Middle Class Scholarship adjustments above the **USD 8,154** CSAC self-help threshold (contact **finaid@ucr.edu**).\n\nThis guide provides general educational guidance, not U.S. immigration, tax, or financial advice — confirm current award amounts, UC residency rules, and F-1 visa requirements directly on financialaid.ucr.edu and official U.S. government sources.',
        sourceUrls: [
          'https://financialaid.ucr.edu/scholarships',
          'https://financialaid.ucr.edu/cost',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are international students eligible for automatic incoming scholarships at UC Riverside?',
        answerEn:
          'Yes. Incoming first-year and transfer international and out-of-state applicants are automatically considered for UCR’s Non-Resident Achievement Scholarship (up to USD 7,000 per quarter; amounts may vary) when submitting their UCR application, with notifications posted via MyUCR.',
        sourceUrls: [
          'https://financialaid.ucr.edu/scholarships',
        ],
      },
      {
        questionEn: 'What is UCR’s priority financial aid filing deadline for 2027–28?',
        answerEn:
          'UC Riverside’s priority filing date for the 2027–28 FAFSA and California Dream Act Application (CADAA) is March 2, 2027 (UCR Federal School Code: 001316).',
        sourceUrls: [
          'https://financialaid.ucr.edu/scholarships',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test'],
    relatedCollegeSlugs: ['uc-riverside'],
    relatedGuideSlugs: [
      'uc-riverside-admission-guide',
      'scholarships-for-international-students-in-usa',
    ],
    sources: [
      {
        label: 'UC Riverside Financial Aid — Incoming Scholarships, Non-Resident Achievement & Scholarship Universe',
        url: 'https://financialaid.ucr.edu/scholarships',
      },
      {
        label: 'UC Riverside Financial Aid — 2026–2027 Cost of Attending UC Riverside & UC Tuition Stability Plan',
        url: 'https://financialaid.ucr.edu/cost',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'UC Riverside Non-Resident Achievement Scholarship 7000 per quarter',
      'UCR Regent Scholarship 10000 and Chancellors Scholarship 5000',
      'UC Riverside Scholarship Universe March 2 2027',
    ],
  },

  // ── 8. East & SE Asia — Kobe University Tuition Fee Exemption & International Scholarships ──
  {
    slug: 'kobe-university-tuition-fee-exemption-and-international-scholarships-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'Kobe University Tuition Fee Exemption & International Scholarships',
    descriptionEn:
      'Kobe University (Japan) tuition exemption (full or half off JPY 535,800/yr), admission fee exemption/deferral, GEMs private awards, and MEXT pathways.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Kobe University, Nada-ku, Kobe, Hyogo, Japan' },
      { label: 'Standard national fees', value: 'Undergraduate & Graduate Tuition JPY 535,800/year; Admission Fee JPY 282,000; Entrance Exam Fee JPY 17,000 (UG) / JPY 30,000 (Grad)' },
      { label: 'Exemption coverage', value: 'Full or half Tuition Fee Exemption per semester; full or half Admission Fee Exemption or Admission Fee Deferral based on screening' },
      { label: 'Private & MEXT awards', value: 'Privately financed international scholarships managed on Kobe University GEMs (e.g. AY2027 Mizuho International Foundation: 15 Dec 2026 – 14 Mar 2027) plus MEXT embassy/university routes' },
    ],
    sections: [
      {
        headingEn: 'Full or half Tuition Fee Exemption and Admission Fee Exemption / Deferral',
        bodyEn:
          'As a Japanese national university charging standard annual tuition of **JPY 535,800/year** for both undergraduate and graduate degree students (plus a one-time **JPY 282,000** admission fee), **Kobe University** administers formal **Tuition Fee Exemption** and **Admission Fee Exemption and Deferral** programmes based on semester screening.\n\n- **Tuition Fee Exemption (full or half per semester):** **Undergraduate students** who face payment difficulty due to a **natural disaster** affecting the student or household supporters within **6 months** before the due date (**12 months** for first-semester new undergraduates), and **graduate students** who hold an **outstanding academic record** with financial difficulty or face payment difficulty due to the **death of household supporters** or a **natural disaster** within **6 months** (**12 months** for first-semester new graduate students), may apply for **full or half tuition exemption**. For international students, Kobe University defines household supporters strictly as the **applicant and spouse living in Japan** (parents or family outside Japan are excluded). Applications are submitted during spring vacation (**early February – early March**, or **early April** for new entrants; results slated for **early August**) for the 1st semester, and **late July – late August** (results slated for **early January**) for the 2nd semester.\n- **Ineligibility rules:** Students who have **already paid** the semester’s tuition (or admission fee), remained in the same academic year or exceeded the standard graduation period without good reason, or plan a partial-semester leave of absence are ineligible.\n- **Admission Fee Exemption & Deferral:** New graduate students with strong academic records facing financial hardship — and new undergraduates/graduates affected by guardian bereavement or natural disaster within one year of entrance — may apply for **full or half admission fee exemption** (or **admission fee deferral** to a newly assigned due date) prior to payment.',
        sourceUrls: [
          'https://www.kobe-u.ac.jp/en/campus-life/tuition/about/',
          'https://www.kobe-u.ac.jp/en/campus-life/tuition/about-exemption-tuition/',
          'https://www.kobe-u.ac.jp/en/campus-life/tuition/about-exemption-enrollment/',
        ],
      },
      {
        headingEn: 'GEMs private foundation scholarships and MEXT pathways',
        bodyEn:
          'Privately financed international students (excluding foreign-government scholarship holders) can also apply for **private foundation scholarships** coordinated by Kobe University alongside **Japanese Government (MEXT / Monbukagakusho)** routes.\n\n- **Kobe University GEMs portal (current students) & prospective listings:** Current international students search, upload applications, and check internal selection results exclusively on the **Kobe University Global Education Management System (GEMs)** rather than by email. Prospective international students follow guidelines posted on Kobe University’s Scholarships page — for example, Kobe University’s **AY2027** listing includes the **Mizuho International Foundation** scholarship with an application period of **15 December 2026 to 14 March 2027**.\n- **MEXT (Japanese Government) Scholarship routes:** Applicants abroad apply via Japanese embassies/consulates or university recommendation. Kobe University also notes that domestic MEXT applications for students already in Japan are currently suspended by the Japanese government, while current MEXT recipients advancing to a higher degree (e.g. research student to master’s/doctoral, or master’s to doctoral) follow faculty extension procedures in **December** (or **April** for October entry).\n\nThis guide provides general educational guidance, not Japanese immigration or financial advice — confirm current semester exemption dates, GEMs notices, and Japanese Student visa rules directly on kobe-u.ac.jp and official Japanese government portals.',
        sourceUrls: [
          'https://www.kobe-u.ac.jp/en/campus-life/scholarships/about/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When are Kobe University Tuition Fee Exemption applications submitted?',
        answerEn:
          'First-semester applications are received from early February to early March (early April for newly enrolled students), with results slated for early August; second-semester applications run from late July to late August, with results slated for early January.',
        sourceUrls: [
          'https://www.kobe-u.ac.jp/en/campus-life/tuition/about-exemption-tuition/',
        ],
      },
      {
        questionEn: 'Can I apply for Kobe University’s Tuition Fee Exemption after paying my tuition?',
        answerEn:
          'No. Kobe University explicitly states that students who have already paid tuition fees for that semester (or who have already paid the admission fee, in the case of admission fee exemption) are not eligible.',
        sourceUrls: [
          'https://www.kobe-u.ac.jp/en/campus-life/tuition/about-exemption-tuition/',
          'https://www.kobe-u.ac.jp/en/campus-life/tuition/about-exemption-enrollment/',
        ],
      },
    ],
    relatedExamSlugs: ['eju', 'jlpt', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['kobe-university'],
    relatedGuideSlugs: [
      'kobe-university-admission-guide',
      'scholarships-for-international-students-in-japan',
    ],
    sources: [
      {
        label: 'Kobe University — About Tuition (JPY 535,800/year & JPY 282,000 Admission Fee)',
        url: 'https://www.kobe-u.ac.jp/en/campus-life/tuition/about/',
      },
      {
        label: 'Kobe University — About Tuition Fee Exemption (Full/Half Exemption & Application Schedule)',
        url: 'https://www.kobe-u.ac.jp/en/campus-life/tuition/about-exemption-tuition/',
      },
      {
        label: 'Kobe University — About Admission Fee Exemption and Deferral',
        url: 'https://www.kobe-u.ac.jp/en/campus-life/tuition/about-exemption-enrollment/',
      },
      {
        label: 'Kobe University — Private Scholarships (GEMs, AY2027 Listings) & MEXT Pathways',
        url: 'https://www.kobe-u.ac.jp/en/campus-life/scholarships/about/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'Kobe University Tuition Fee Exemption full half JPY 535800',
      'Kobe University GEMs international scholarships AY2027',
      'Kobe University admission fee exemption deferral Japan',
    ],
  },

  // ── 9. India — NITK Surathkal Institute Merit-cum-Means (MCM) Scholarship ──
  {
    slug: 'nitk-surathkal-institute-merit-cum-means-scholarship-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'NITK Surathkal Institute Merit-cum-Means (MCM) Scholarship',
    descriptionEn:
      'NITK Surathkal Institute Merit-cum-Means Scholarship (2026–27): top 50 Year 1 UG students by JEE Main AIR, < INR 4.50 lakh income & CGPA 7.0 renewal.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & circular', value: 'National Institute of Technology Karnataka (NITK), Surathkal — Circular No. NITK/SCH/2026-27/E4/036 (14 Dec 2026)' },
      { label: 'Annual seats & merit basis', value: 'Top 50 meritorious first-year UG students annually in order of JEE (Main) All India Rank' },
      { label: 'Income & academic thresholds', value: 'Parents’ annual income < INR 4.50 lakhs & >= 70% in 10+2 (Fresh); CGPA >= 7.0 for MCM renewal (>= 9.0 for Merit renewal)' },
      { label: '2026–27 submission window', value: '14 December 2026 – 27 December 2026 (strictly no extensions); single submission via official Institute email ID' },
    ],
    sections: [
      {
        headingEn: '2026–27 fresh eligibility, top-50 JEE Main merit cap, and exclusions',
        bodyEn:
          'Under **Circular No. NITK/SCH/2026-27/E4/036 (dated 14 December 2026)**, the **National Institute of Technology Karnataka (NITK), Surathkal** invites online applications for its **Institute Merit-cum-Means (MCM) Scholarship (Fresh and Renewal)** for first- through fourth-year undergraduate students.\n\n- **Fresh award eligibility (First Year / 2026 batch):** Awarded annually to the **top 50 meritorious students** in order of **JEE (Main) All India Rank**, provided **parents’ annual income is below INR 4.50 lakhs** and the student secured **at least 70% marks at the 10+2 level** (or equivalent qualifying examination). Required uploads for fresh applicants are the **10+2 marks card, income certificate, JEE score card, bank passbook copy, and caste certificate (where applicable)**.\n- **Published category exclusions:** Students admitted under **DASA, ICCR, and MEA** channels are explicitly **not eligible** for the Institute Merit-cum-Means Scholarship.\n- **Mid-course family-income contingency:** If a Merit scholarship holder’s earning parent passes away or suffers permanent income reduction (such as retirement or unforeseen circumstances) bringing annual family income below **INR 4.50 lakhs**, the student may be considered for MCM support (subject to availability) upon submitting a fresh supported Income Affidavit.',
        sourceUrls: [
          'https://www.nitk.ac.in/document/attachments/10448/Eligibility_Criteria_for_Instiutute_Scholarship_for_the_academic_year_2026-27.pdf',
          'https://www.nitk.ac.in/Scholarships',
        ],
      },
      {
        headingEn: 'Renewal CGPA, suspension/termination rules, and 2026–27 submission instructions',
        bodyEn:
          'NITK Surathkal enforces strict academic continuation rules and single-submission portal procedures across years II, III, and IV.\n\n- **Annual renewal criteria (2025, 2024, and 2023 batches):** Renewal requires parents’ annual income below **INR 4.50 lakhs**, good conduct, and a **CGPA of at least 7.0** at the end of the preceding academic year for **Institute Merit-cum-Means** renewal (or **CGPA >= 9.0** for **Institute Merit Scholarship** renewal), supported by the previous years’ grade card and bank passbook copy.\n- **One-year suspension grace & grade-termination rules:** A scholar who misses continuation criteria has the award **suspended for one academic year** and renewed if requirements are met the following year (this concession is allowed **once** during the entire course). An **I/FF grade** cleared in the subsequent make-up exam preserves eligibility, whereas failing the make-up exam or receiving an **FA grade** in any course **terminates** the scholarship.\n- **2026–27 filing rules (14–27 December 2026):** Eligible students submit **once only** using their **official NITK Institute email ID** via the circular’s Google Form (uploaded documents cannot be edited after submission, and **no deadline extensions** are granted). Students must furnish their **own bank account details** — **parents’ bank accounts are not admissible**.\n\nThis guide provides general educational guidance, not financial advice — confirm active sanction amounts, IRIS notices, and scholarship circulars directly on nitk.ac.in.',
        sourceUrls: [
          'https://www.nitk.ac.in/document/attachments/10448/Eligibility_Criteria_for_Instiutute_Scholarship_for_the_academic_year_2026-27.pdf',
          'https://www.nitk.ac.in/Scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Who qualifies for the fresh NITK Surathkal Institute Merit-cum-Means Scholarship?',
        answerEn:
          'Per Circular No. NITK/SCH/2026-27/E4/036, the fresh MCM scholarship is awarded annually to the top 50 meritorious first-year UG students by JEE (Main) All India Rank who have parents’ annual income below INR 4.50 lakhs and at least 70% in 10+2. DASA, ICCR, and MEA entrants are not eligible.',
        sourceUrls: [
          'https://www.nitk.ac.in/document/attachments/10448/Eligibility_Criteria_for_Instiutute_Scholarship_for_the_academic_year_2026-27.pdf',
        ],
      },
      {
        questionEn: 'What CGPA is required to renew the NITK Surathkal MCM Scholarship and can parents’ bank accounts be used?',
        answerEn:
          'Renewal requires a CGPA of at least 7.0 (with parents’ income below INR 4.50 lakhs; Merit Scholarship renewal requires CGPA >= 9.0), and receiving an FA grade terminates the award. All applicants must submit their own bank account details — parents’ bank accounts are not admissible.',
        sourceUrls: [
          'https://www.nitk.ac.in/document/attachments/10448/Eligibility_Criteria_for_Instiutute_Scholarship_for_the_academic_year_2026-27.pdf',
        ],
      },
    ],
    relatedExamSlugs: ['jee-main'],
    relatedCollegeSlugs: ['nit-surathkal'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-nit-surathkal',
      'merit-cum-means-scholarships-guide',
    ],
    sources: [
      {
        label: 'NITK Surathkal — Institute Scholarships 2026–27 Circular & Eligibility Criteria (No. NITK/SCH/2026-27/E4/036, PDF)',
        url: 'https://www.nitk.ac.in/document/attachments/10448/Eligibility_Criteria_for_Instiutute_Scholarship_for_the_academic_year_2026-27.pdf',
      },
      {
        label: 'NITK Surathkal — Scholarships Portal (2026–27 Notices)',
        url: 'https://www.nitk.ac.in/Scholarships',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'NITK Surathkal Institute Merit cum Means Scholarship 2026 27',
      'NIT Surathkal MCM scholarship top 50 JEE Main 4.5 lakh',
      'NITK Surathkal CGPA 7.0 scholarship renewal rules',
    ],
  },
];

const WAVE31A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-university-of-liverpool': [
    'liverpool-excellence-scholarship-undergraduate-guide',
  ],
  'trent-university-admission-guide': [
    'trent-university-international-entrance-and-prestigious-scholarships-guide',
  ],
  'victoria-university-melbourne-admission-guide': [
    'vu-block-model-international-scholarship-guide',
  ],
  'universite-paris-saclay-admission-guide': [
    'universite-paris-saclay-international-masters-scholarship-guide',
  ],
  'american-university-of-kuwait-admission-guide': [
    'auk-academic-scholarships-and-financial-aid-kuwait-guide',
  ],
  'how-to-get-admission-in-kazan-federal-university': [
    'kazan-federal-university-russian-government-and-open-doors-scholarships-guide',
  ],
  'uc-riverside-admission-guide': [
    'uc-riverside-regents-chancellors-and-non-resident-achievement-scholarships-guide',
  ],
  'kobe-university-admission-guide': [
    'kobe-university-tuition-fee-exemption-and-international-scholarships-guide',
  ],
  'how-to-get-admission-in-nit-surathkal': [
    'nitk-surathkal-institute-merit-cum-means-scholarship-guide',
  ],
};

export function applyWave31AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE31A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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
