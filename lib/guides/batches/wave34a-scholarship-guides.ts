import type { Guide } from '@/lib/guides';

/**
 * Wave 34A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations,
 * all 9 on genuinely previously uncovered institutions with zero prior scholarship guides or presets —
 * 4,007 -> 4,016 guides):
 *   1. uk-ireland          — Edinburgh Napier University European Union Postgraduate Scholarship (GBP 8,000)
 *   2. canada              — Wilfrid Laurier University President’s Gold & Entrance Scholarships (Sept 2027)
 *   3. australia-nz        — UniSC Global Future Scholarship (20% Reduction) & International Welcome Grant (2027)
 *   4. europe              — Université Paris Cité SMARTS-UP International Master’s Scholarship (2027–28, EUR 10,000)
 *   5. middle-east         — Sorbonne University Abu Dhabi Undergraduate Merit & Academic Excellence Scholarships
 *   6. russia              — Samara University State Academic, Regional & Named Scholarships (ssau.ru)
 *   7. usa                 — University of Iowa National Scholars Award & First-Year Merit Scholarships (Fall 2027)
 *   8. east-southeast-asia — Seoul National University (SNU) President Fellowship (SPF) & GSFS Graduate Scholarships
 *   9. india               — IIM Ranchi Merit Scholarship Scheme (50% Annual Tuition Waiver — MBA & IPM)
 *
 * Every award amount, eligibility rule, deadline, exclusion, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 HTML and PDF pages on 2026-12-16.
 */
export const WAVE34A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Edinburgh Napier University EU Postgraduate Scholarship ─
  {
    slug: 'edinburgh-napier-eu-postgraduate-scholarship-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'Edinburgh Napier EU Postgraduate Scholarship (GBP 8,000)',
    descriptionEn:
      'Edinburgh Napier University European Union Postgraduate Scholarship: one-time GBP 8,000 tuition award for self-funded EU residents (Sep 2026 & Jan 2027).',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Edinburgh Napier University (full-time on-campus programmes, Edinburgh, Scotland)' },
      { label: 'Award value', value: 'One-time GBP 8,000 partial tuition scholarship (limited allocation)' },
      { label: 'Eligible intakes', value: 'September 2026 full-time PG; January 2027 PG courses of 18 months or less' },
      { label: 'Key exclusions', value: 'Excludes MRes, selected MBA/MSc extended/placement tracks, partner discounts & stacked awards' },
    ],
    sections: [
      {
        headingEn: 'GBP 8,000 partial scholarship for self-funded EU postgraduate entrants',
        bodyEn:
          'Under the **European Union Postgraduate Scholarship**, **Edinburgh Napier University** offers a one-time partial tuition scholarship of **GBP 8,000** to self-funding students who would previously have qualified for EU fee status and are entering a full-time, on-campus postgraduate programme in **September 2026**, or starting in **January 2027** on a course lasting **18 months or less**.\n\n- **EU residency eligibility:** Applicants must be domiciled and ordinarily resident at the time of application in one of the **26 listed EU member states** (Austria, Belgium, Bulgaria, Croatia, Cyprus, Czech Republic, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Italy, Latvia, Lithuania, Luxembourg, Malta, Netherlands, Poland, Portugal, Romania, Slovakia, Slovenia, Spain, or Sweden — Republic of Ireland is not listed under this EU overseas award).\n- **Tuition & deposit context:** Edinburgh Napier assesses EU nationals commencing after 1 August 2021 at the Overseas tuition rate (for example, MSc Computing is published at GBP 22,290 for 2026/27 and GBP 23,180 for 2027/28), and self-funded international students pay a non-refundable tuition deposit (starting at GBP 6,000 for September 2026; verify your offer letter).',
        sourceUrls: [
          'https://www.napier.ac.uk/study-with-us/bursaries/european-union-postgraduate-scholarship',
          'https://www.napier.ac.uk/study-with-us/international-students/international-students-fees-and-funding',
          'https://www.napier.ac.uk/courses/msc-computing-postgraduate-fulltime',
        ],
      },
      {
        headingEn: 'Programme exclusions, non-stacking rules, and limited availability',
        bodyEn:
          'Because the number of European Union Postgraduate Scholarships is limited, Edinburgh Napier publishes strict programme and discount exclusions on the award page.\n\n- **Excluded programmes:** Candidates are ineligible if studying a full-time course lasting longer than 12 months (note the specific 18-months-or-less allowance stated for January 2027 starters), an **MRes** programme, or any of five named master’s degrees: **MBA (Business Leadership and Practice)**, **MBA (Strategic Project Management)**, **MSc Global Hospitality Management (extended)**, **MSc Computing with Professional Placement**, and **MSc Pharmaceutical & Analytical Science**.\n- **No stacking with other discounts:** Students receiving discounted tuition through a partner university, another scholarship, or another Edinburgh Napier discount (such as the 20% Year-1 alumni discount on taught master’s courses) cannot combine it with this award.\n\nThis guide provides general educational guidance, not UK financial or immigration advice — confirm active allocation availability, eligibility terms, and UKVI Student visa rules directly on napier.ac.uk.',
        sourceUrls: [
          'https://www.napier.ac.uk/study-with-us/bursaries/european-union-postgraduate-scholarship',
          'https://www.napier.ac.uk/study-with-us/bursaries',
          'https://www.napier.ac.uk/courses/msc-computing-postgraduate-fulltime',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much is the Edinburgh Napier European Union Postgraduate Scholarship worth?',
        answerEn:
          'It is a one-time partial tuition scholarship worth GBP 8,000 for eligible self-funding EU-domiciled students entering a qualifying full-time on-campus postgraduate programme in September 2026 or January 2027 (courses of 18 months or less).',
        sourceUrls: [
          'https://www.napier.ac.uk/study-with-us/bursaries/european-union-postgraduate-scholarship',
        ],
      },
      {
        questionEn: 'Which Edinburgh Napier postgraduate degrees are excluded from the EU Postgraduate Scholarship?',
        answerEn:
          'MRes programmes and five named master’s courses — MBA (Business Leadership and Practice), MBA (Strategic Project Management), MSc Global Hospitality Management (extended), MSc Computing with Professional Placement, and MSc Pharmaceutical & Analytical Science — are excluded, and the award cannot stack with partner discounts or other Napier scholarships.',
        sourceUrls: [
          'https://www.napier.ac.uk/study-with-us/bursaries/european-union-postgraduate-scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['edinburgh-napier-university'],
    relatedGuideSlugs: [
      'edinburgh-napier-university-admission-guide',
      'scholarships-to-study-in-the-uk-for-international-students',
    ],
    sources: [
      {
        label: 'Edinburgh Napier University — European Union Postgraduate Scholarship (GBP 8,000)',
        url: 'https://www.napier.ac.uk/study-with-us/bursaries/european-union-postgraduate-scholarship',
      },
      {
        label: 'Edinburgh Napier University — International Students Fees and Funding',
        url: 'https://www.napier.ac.uk/study-with-us/international-students/international-students-fees-and-funding',
      },
      {
        label: 'Edinburgh Napier University — Funding Your Studies (Scholarships & Bursaries Hub)',
        url: 'https://www.napier.ac.uk/study-with-us/bursaries',
      },
      {
        label: 'Edinburgh Napier University — MSc Computing Tuition Fees (2026/27 & 2027/28)',
        url: 'https://www.napier.ac.uk/courses/msc-computing-postgraduate-fulltime',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Edinburgh Napier EU Postgraduate Scholarship',
      'Edinburgh Napier GBP 8000 scholarship 2026 2027',
    ],
  },

  // ── 2. Canada — Wilfrid Laurier University President's Gold & Entrance Scholarships ─
  {
    slug: 'wilfrid-laurier-presidents-gold-and-entrance-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'Wilfrid Laurier President’s Gold & Entrance Scholarships (2027)',
    descriptionEn:
      'Wilfrid Laurier University September 2027 entrance scholarships: automatic CAD 2,500–6,000 awards, renewable President’s Gold, and in-course GPA rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campuses', value: 'Wilfrid Laurier University (Waterloo, Brantford & Milton, Ontario, Canada)' },
      { label: 'Sept 2027 Entrance Grid', value: 'International CAD 5,000–6,000; Domestic CAD 2,500–4,000 (automatic assessment)' },
      { label: 'President’s Gold renewal', value: '95%+ entry average; renewable at 10.5 GPA & 5.0 credits/yr (4 yrs; 5 yrs double-degree)' },
      { label: 'In-course international', value: 'CAD 5,000/yr at 7.0–12.0 GPA (2025/26+ cohorts; not stackable with President’s Gold)' },
    ],
    sections: [
      {
        headingEn: 'September 2027 automatic entrance grid and renewable President’s Gold Scholarship',
        bodyEn:
          'For incoming full-time undergraduate students starting in **September 2027 and after**, **Wilfrid Laurier University** automatically assesses applicants for entrance scholarships based on their final admission average — **no separate application is required**.\n\n- **International undergraduate grid:** Admitted international students with an admission average from the offer threshold up to **94.9%** receive **CAD 5,000**, while those at **95.0%–100%** receive the **President’s Gold Scholarship** worth **CAD 6,000** in Year 1.\n- **Domestic undergraduate grid:** Domestic entrants receive **CAD 2,500** (85.0%–89.9%), **CAD 3,000** (90.0%–94.9%), or **CAD 4,000** for the **President’s Gold Scholarship** at **95.0%–100%** (domestic BBA and BBA double-degree entrants require a **90%+** average for entrance scholarships).\n- **Renewal and registration terms:** To receive the full Year-1 entrance award (split equally across the first two terms), students must enrol full-time (minimum **2.0 credits per term** across two terms between September and August). **President’s Gold** renews at **CAD 4,000** (domestic) or **CAD 6,000** (international) per year for up to **four years** (or **five years** in approved double-degree programmes) when maintaining an annual **10.5+ GPA** on at least **5.0 full credits** at Laurier.',
        sourceUrls: [
          'https://www.wlu.ca/future-students/undergraduate/tuition-finances/entrance-scholarships.html',
        ],
      },
      {
        headingEn: 'In-course scholarships, LORIS competitive profiles, and campus entrance bursaries',
        bodyEn:
          'Students who do not hold President’s Gold (or the Laurier Scholars Award) remain eligible for automatic **In-Course Scholarships** in upper years and competitive awards via **LORIS**.\n\n- **In-course GPA grid:** Full-time upper-year students completing at least **5.0 credits** at Laurier (with at least 2.0 credits per term across two terms; transfer and co-op credits excluded) are automatically assessed — **CAD 5,000** for international students in the **2025/26 cohort and later** earning a **7.0–12.0 GPA**, and **CAD 1,250** (10.50–10.99 GPA) or **CAD 1,500** (11.0–12.0 GPA) for domestic students.\n- **LORIS profiles & domestic campus bursaries:** Competitive awards require submitting both the **General Student Profile** and **Faculty-Specific Profile** in **LORIS** (2026 window: July 23–September 24, 2026; General Profile submitted at least one day before the deadline). Eligible Ontario domestic OSAP applicants entering Fall 2027 in-person programmes at **Laurier Brantford** or **Laurier Milton** are also automatically assessed for a one-time **CAD 2,000** Entrance Admissions Bursary (international students are ineligible).\n\nThis guide provides general educational guidance, not Canadian financial or immigration advice — confirm active 2027/28 tuition rates, LORIS windows, and study-permit rules directly on wlu.ca and students.wlu.ca.',
        sourceUrls: [
          'https://students.wlu.ca/finances/scholarships-and-bursaries/scholarships-and-awards/index.html',
          'https://students.wlu.ca/finances/scholarships-and-bursaries/index.html',
          'https://www.wlu.ca/future-students/undergraduate/tuition-finances/entrance-scholarships.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do incoming students need a separate application for Wilfrid Laurier’s President’s Gold Scholarship?',
        answerEn:
          'No. Wilfrid Laurier automatically assesses incoming undergraduate applicants based on their final admission average (95.0%–100% as of July 2027 earns CAD 6,000/year for international students or CAD 4,000/year for domestic students, renewable for up to four years or five years in approved double-degree programmes at a 10.5 GPA on 5.0 credits).',
        sourceUrls: [
          'https://www.wlu.ca/future-students/undergraduate/tuition-finances/entrance-scholarships.html',
        ],
      },
      {
        questionEn: 'Can President’s Gold Scholarship holders also receive Laurier In-Course Scholarships?',
        answerEn:
          'No. Laurier’s accumulation rules state that students receiving the President’s Gold Scholarship (or the Laurier Scholars Award) are ineligible for in-course scholarships, though non-holders in the 2025/26+ international cohort earn CAD 5,000 in-course at a 7.0–12.0 GPA on 5.0 Laurier credits.',
        sourceUrls: [
          'https://students.wlu.ca/finances/scholarships-and-bursaries/scholarships-and-awards/index.html',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['wilfrid-laurier-university'],
    relatedGuideSlugs: [
      'wilfrid-laurier-university-admission-guide',
      'scholarships-for-international-students-in-canada',
    ],
    sources: [
      {
        label: 'Wilfrid Laurier University — Entrance Scholarships & President’s Gold (Sept 2027 Grid)',
        url: 'https://www.wlu.ca/future-students/undergraduate/tuition-finances/entrance-scholarships.html',
      },
      {
        label: 'Wilfrid Laurier University — In-Course Scholarships & LORIS Competitive Profiles',
        url: 'https://students.wlu.ca/finances/scholarships-and-bursaries/scholarships-and-awards/index.html',
      },
      {
        label: 'Wilfrid Laurier University — Scholarships, Bursaries & Award Deadlines',
        url: 'https://students.wlu.ca/finances/scholarships-and-bursaries/index.html',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Wilfrid Laurier President Gold Scholarship 2027',
      'Laurier International Entrance Scholarship CAD 5000 6000',
    ],
  },

  // ── 3. Australia & NZ — UniSC Global Future Scholarship & Welcome Grant ────
  {
    slug: 'unisc-global-future-scholarship-and-welcome-grant-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'UniSC Global Future Scholarship & Welcome Grant (2027)',
    descriptionEn:
      'University of the Sunshine Coast 2027 international awards: 20% Global Future tuition reduction plus stackable up to AUD 2,500 International Welcome Grant.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & CRICOS', value: 'University of the Sunshine Coast (UniSC, Queensland, Australia; CRICOS 01595D)' },
      { label: 'Global Future Scholarship', value: '20% tuition fee reduction for full programme duration (2027 starters, eligible passports)' },
      { label: 'International Welcome Grant', value: 'Up to AUD 2,500 tuition credit equal to base Subclass 500 visa charge (stackable)' },
      { label: 'Key conditions', value: '48+ units required for Welcome Grant; excludes OSHC; forfeited upon withdrawal before application' },
    ],
    sections: [
      {
        headingEn: '2027 Global Future Scholarship (20% tuition reduction) and eligible citizenships',
        bodyEn:
          'For commencing international students starting studies in **2027**, the **University of the Sunshine Coast (UniSC)** publishes two flagship tuition-offset awards on its International Scholarships page, led by the **UniSC Global Future Scholarship**.\n\n- **20% tuition reduction across your degree:** Eligible new international students commencing in **2027** who hold a passport from one of UniSC’s published eligible countries receive a **20% tuition fee reduction for the duration of their UniSC programme**.\n- **Published eligible passport list:** UniSC’s 2027 list spans Asia-Pacific, Europe, the Americas, the Middle East, and Africa, including Canada, China, France, Germany, Hong Kong, Indonesia, Ireland, Italy, Japan, Kuwait, Malaysia, Netherlands, Norway, Oman, Poland, Qatar, Republic of Korea, Saudi Arabia, Singapore, South Africa, Spain, Sweden, Switzerland, Taiwan, Thailand, United Arab Emirates, United Kingdom, United States of America, Uzbekistan, and Viet Nam (check the full alphabetical table on unisc.edu.au to verify your passport).',
        sourceUrls: [
          'https://www.unisc.edu.au/international/programs-and-fees/international-scholarships',
          'https://www.unisc.edu.au/international/programs-and-fees/2027-international-student-tuition-fees',
        ],
      },
      {
        headingEn: 'Stackable 2027 International Welcome Grant (up to AUD 2,500) and terms',
        bodyEn:
          'UniSC explicitly specifies that the **UniSC International Welcome Grant** is the **only grant that can be combined with other scholarships**, providing a tuition-account credit of **up to AUD 2,500** equal to the primary applicant’s base Australian **Student visa (Subclass 500)** application charge (less any applicable Department of Home Affairs concessions).\n\n- **Eligibility requirements:** Applicants must be international students requiring a Student visa, enrol in an eligible UniSC AQF undergraduate, AQF postgraduate coursework, Tertiary Preparation/Postgraduate Qualifying Pathway package, or Postgraduate Study Abroad programme requiring **48 units or more** at UniSC, incur a UniSC tuition fee, obtain a new primary Australian Student visa using a UniSC-issued **Confirmation of Enrolment (CoE)**, and commence in a **2027** teaching period.\n- **Crediting & refund exclusions:** The grant is credited to the student’s UniSC account after offer acceptance, proof of base visa-charge payment, Student visa grant, and passing the first teaching period’s census date. It applies solely to UniSC tuition fees and eligible University charges (**excluding Overseas Student Health Cover [OSHC]**), is never paid in cash, cannot offset cancellation charges, and any unused portion is forfeited upon withdrawal or non-commencement.\n\nThis guide provides general educational guidance, not Australian financial or immigration advice — confirm active 2027 scholarship terms, indicative fees, and Subclass 500 visa rules directly on unisc.edu.au and homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.unisc.edu.au/international/programs-and-fees/international-scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can the 2027 UniSC International Welcome Grant be combined with the Global Future Scholarship?',
        answerEn:
          'Yes. UniSC states that the International Welcome Grant (crediting up to AUD 2,500 equal to the base Subclass 500 visa charge) is the only grant that can be combined with other UniSC scholarships.',
        sourceUrls: [
          'https://www.unisc.edu.au/international/programs-and-fees/international-scholarships',
        ],
      },
      {
        questionEn: 'Can the UniSC International Welcome Grant be paid in cash or used for OSHC?',
        answerEn:
          'No. It is applied strictly as a credit toward UniSC tuition fees and eligible University charges after the first census date, excludes Overseas Student Health Cover (OSHC), and cannot be paid directly to the student or refunded upon withdrawal.',
        sourceUrls: [
          'https://www.unisc.edu.au/international/programs-and-fees/international-scholarships',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-the-sunshine-coast'],
    relatedGuideSlugs: [
      'university-of-the-sunshine-coast-admission-guide',
      'scholarships-to-study-in-australia',
    ],
    sources: [
      {
        label: 'UniSC — 2027 International Scholarships (Global Future Scholarship & Welcome Grant Terms)',
        url: 'https://www.unisc.edu.au/international/programs-and-fees/international-scholarships',
      },
      {
        label: 'UniSC — 2027 International Student Tuition Fees (Indicative Annual AUD Schedule)',
        url: 'https://www.unisc.edu.au/international/programs-and-fees/2027-international-student-tuition-fees',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'UniSC Global Future Scholarship 2027',
      'UniSC International Welcome Grant AUD 2500',
    ],
  },

  // ── 4. Europe — Université Paris Cité SMARTS-UP Master's Scholarship ──────
  {
    slug: 'universite-paris-cite-smarts-up-masters-scholarship-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'Université Paris Cité SMARTS-UP Master’s Scholarship (2027–28)',
    descriptionEn:
      'Université Paris Cité SMARTS-UP Master’s scholarship (2027–28): EUR 10,000 one-year mobility grant across 30 Graduate Schools (deadline 15 Jan 2027).',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider', value: 'Université Paris Cité (UPCité — SMARTS-UP Graduate Schools programme, Paris, France)' },
      { label: 'Award value & duration', value: 'EUR 10,000 incoming mobility scholarship for one academic year (2027–2028)' },
      { label: '2027–28 deadline', value: '15 January 2027 at 12:00 (noon, CET) via UPCité online application portal' },
      { label: 'Tuition note', value: 'Scholarship laureates remain responsible for paying Université Paris Cité tuition fees' },
    ],
    sections: [
      {
        headingEn: 'EUR 10,000 one-year incoming Master’s mobility scholarship for 2027–28',
        bodyEn:
          'Managed by **Université Paris Cité (UPCité)** and financed through France’s SFRI (Structuring training through research in initiatives of excellence) call, the **SMARTS-UP Graduate Schools incoming mobility scholarship** awards **EUR 10,000 for one academic year (2027–2028)** to attract top international students into participating Master’s programmes as a pipeline toward future doctoral research.\n\n- **Application deadline:** The 2027–2028 SMARTS-UP call closes on **15 January 2027 at 12:00 noon CET**, submitted online through UPCité’s dedicated Graduate Schools Mobility application portal.\n- **Tuition responsibility:** Université Paris Cité explicitly notes that **SMARTS-UP scholarship laureates must still pay the university’s tuition fees** — the EUR 10,000 award is structured as an incoming mobility grant rather than an automatic tuition waiver.',
        sourceUrls: [
          'https://u-paris.fr/language/en/smarts-up-call-for-applications-apply-for-an-incoming-mobility-scholarship/',
          'https://u-paris.fr/language/en/scholarships/',
        ],
      },
      {
        headingEn: 'UPCité’s 30 Graduate Schools and complementary Eiffel Excellence pathway',
        bodyEn:
          'SMARTS-UP links international Master’s students directly into UPCité’s **30 Graduate Schools** — federations uniting Master’s degrees, Doctoral Schools, and research laboratories across **13 Life Sciences**, **6 Physical Sciences and Engineering**, and **11 Social Sciences and Humanities** themes (over half operating across faculties), incorporating multidisciplinary coursework, laboratory internships, and scientific fieldwork.\n\n- **Eiffel Excellence Scholarship alternative:** International Master’s and PhD candidates may also review the **Eiffel Excellence Scholarship** (launched by France’s Ministry of Europe and Foreign Affairs), for which UPCité publishes internal institutional nomination windows for **2027–2028** (**12 October–3 November** for Master’s and **12 October–6 November** for PhD).\n\nThis guide provides general educational guidance, not French financial or immigration advice — confirm eligible Graduate School Master’s tracks, tuition charges, and French student-visa rules directly on u-paris.fr.',
        sourceUrls: [
          'https://u-paris.fr/language/en/smarts-up-call-for-applications-apply-for-an-incoming-mobility-scholarship/',
          'https://u-paris.fr/language/en/eiffel-excellence-scholarship-2027/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the value and deadline of the 2027–28 SMARTS-UP Master’s scholarship at Université Paris Cité?',
        answerEn:
          'SMARTS-UP awards EUR 10,000 for one year (academic year 2027–2028) to international Master’s students joining participating UPCité Graduate Schools; the published application deadline is 15 January 2027 at 12:00 noon CET.',
        sourceUrls: [
          'https://u-paris.fr/language/en/smarts-up-call-for-applications-apply-for-an-incoming-mobility-scholarship/',
        ],
      },
      {
        questionEn: 'Does the SMARTS-UP scholarship waive Université Paris Cité tuition fees?',
        answerEn:
          'No. Université Paris Cité explicitly states that SMARTS-UP scholarship laureates must pay the university’s tuition fees.',
        sourceUrls: [
          'https://u-paris.fr/language/en/smarts-up-call-for-applications-apply-for-an-incoming-mobility-scholarship/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'delf-dalf'],
    relatedCollegeSlugs: ['universite-paris-cite'],
    relatedGuideSlugs: [
      'universite-paris-cite-admission-guide',
      'scholarships-eu-students',
    ],
    sources: [
      {
        label: 'Université Paris Cité — SMARTS-UP 2027–28 Incoming Mobility Scholarship Call (EUR 10,000)',
        url: 'https://u-paris.fr/language/en/smarts-up-call-for-applications-apply-for-an-incoming-mobility-scholarship/',
      },
      {
        label: 'Université Paris Cité — International Scholarships Overview',
        url: 'https://u-paris.fr/language/en/scholarships/',
      },
      {
        label: 'Université Paris Cité — Eiffel Excellence Scholarship 2027–28 Call',
        url: 'https://u-paris.fr/language/en/eiffel-excellence-scholarship-2027/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Universite Paris Cite SMARTS-UP scholarship 2027',
      'SMARTS-UP EUR 10000 Master scholarship France',
    ],
  },

  // ── 5. Middle East — Sorbonne University Abu Dhabi Merit & Excellence Scholarships ─
  {
    slug: 'sorbonne-abu-dhabi-merit-and-excellence-scholarships-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Sorbonne Abu Dhabi Merit & Excellence Scholarships (40%–75%)',
    descriptionEn:
      'Sorbonne University Abu Dhabi scholarships from September 2026: 50%–75% Undergraduate Merit, 40%–75% Postgraduate Excellence, and 20-day payment terms.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & campus', value: 'Sorbonne University Abu Dhabi (SUAD, Al Reem Island, Abu Dhabi, UAE)' },
      { label: 'UG Merit (Sept 2026+)', value: '50% or 75% full-year tuition discount for unsponsored new high school entrants' },
      { label: 'Transfer & PG Excellence', value: '40%, 50% & 75% tiers for both UG Transfer (GPA 3.6–4.0) & new PG (CGPA 3.6–4.0; IELTS 7.0/TOEFL 94)' },
      { label: 'Committee & payment rule', value: 'Submit 7 days before Scholarship Committee meeting; pay tuition within 20 days of award' },
    ],
    sections: [
      {
        headingEn: 'Undergraduate Merit (50%–75%) and Emirati national scholarships from September 2026',
        bodyEn:
          'For new high school entrants starting in **September 2026 and beyond**, **Sorbonne University Abu Dhabi (SUAD)** awards the **Undergraduate Merit Scholarship** covering **50% to 75% of full academic-year tuition** to unsponsored final-year high school students (not on academic probation or mandatory remedial courses) based on their last three semesters.\n\n- **50% tuition scholarship thresholds:** UAE Government schools **95%** (Advanced or General); American system **3.8/4.0 CGPA or 95%**; British system **grade A in three AS-Level or equivalent A-Level subjects plus 7/9 in six O-Levels**; SABIS **90%**; International Baccalaureate **40/45**; French Baccalaureate **16/20**; Armenian system **9–9.49/10**; or **top 20%** of class under other curricula (assessed by jury).\n- **75% tuition scholarship thresholds:** UAE Government **97%**; American **4.0/4.0 CGPA or 97%**; British **grade A in three AS/A-Levels plus 8/9 in six O-Levels**; SABIS **95%**; IB **42/45**; French Baccalaureate **18/20**; or **top 10%** jury equivalence. Conditional scholarships awarded before graduation require the final diploma to meet the threshold.\n- **Emirati national coverage & stacking:** Admitted Emirati nationals and children of Emirati mothers receive the **HH Sheikh Mohamed bin Zayed Al Nahyan Scholarship** covering full tuition and study-related fees for Bachelor’s (and Foundation Year, if applicable). From September 2026, SUAD undergraduate scholarships may combine with preferential rates and additional discounts (capped at 100%, non-cash, tuition only).',
        sourceUrls: [
          'https://www.sorbonne.ae/education/fees-scholarships/scholarships/excellence-scholarships',
        ],
      },
      {
        headingEn: 'Transfer, Postgraduate Academic Excellence (40%–75%), and committee timelines',
        bodyEn:
          'Unsponsored undergraduate transfer entrants (from September 2026 onward) and Master’s applicants (from September 2025 onward) can apply for **Academic Excellence Scholarships** granted for the full academic year across three tiers (**40%**, **50%**, and **75%**).\n\n- **Undergraduate Transfer benchmarks:** Eligible transfer students qualify for **40%** (GPA 3.6 / French 14/20 / top 30% jury), **50%** (GPA 3.8 / French 16/20 / top 20% jury), or **75%** (GPA 4.0 / French 18/20 / top 10% jury) based on the average of their last three semesters.\n- **Postgraduate benchmarks:** New Master’s students qualify for **40%** (Bachelor’s CGPA **3.6–3.79**, French **14–15.99/20**, or **top 30%**), **50%** (CGPA **3.8–3.99**, French **16–17.99/20**, or **top 20%**), or **75%** (CGPA **4.0**, French **18–20/20**, or **top 10%**), plus **IELTS 7.0 or TOEFL iBT 94** for English-taught Master’s tracks.\n- **Application & 20-day payment window:** Newly admitted students apply via SUAD’s online scholarship form at registration; complete files must arrive by midnight **seven (7) days prior** to the University Scholarship Committee meeting (meeting minimum criteria does not guarantee an award, as the Committee also reviews qualitative factors). Recipients have **twenty (20) days** from the award notice to pay full tuition or first-semester tuition with a confirmed second-semester instalment plan, or the scholarship offer may be withdrawn.\n\nThis guide provides general educational guidance, not UAE financial or immigration advice — confirm active committee dates, tuition schedules, and UAE student-visa rules directly on sorbonne.ae.',
        sourceUrls: [
          'https://www.sorbonne.ae/education/fees-scholarships/scholarships/excellence-scholarships',
          'https://www.sorbonne.ae/admissions/scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What grades qualify for the 50% and 75% Undergraduate Merit Scholarships at Sorbonne University Abu Dhabi?',
        answerEn:
          'For September 2026 entrants and beyond, 50% requires benchmarks such as 95% UAE/US (3.8 CGPA), IB 40/45, French Baccalaureate 16/20, or SABIS 90%; 75% requires 97% UAE/US (4.0 CGPA), IB 42/45, French Baccalaureate 18/20, or SABIS 95% across the last three high-school semesters.',
        sourceUrls: [
          'https://www.sorbonne.ae/education/fees-scholarships/scholarships/excellence-scholarships',
        ],
      },
      {
        questionEn: 'How long do Sorbonne University Abu Dhabi scholarship recipients have to confirm tuition payment?',
        answerEn:
          'Once a scholarship is awarded, students have 20 days to pay full tuition or pay first-semester fees and confirm a second-semester instalment plan, otherwise the offer may be withdrawn.',
        sourceUrls: [
          'https://www.sorbonne.ae/admissions/scholarships',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'international-baccalaureate', 'a-levels'],
    relatedCollegeSlugs: ['sorbonne-university-abu-dhabi'],
    relatedGuideSlugs: [
      'sorbonne-university-abu-dhabi-admission-guide',
      'scholarships-for-international-students-in-the-uae',
    ],
    sources: [
      {
        label: 'Sorbonne University Abu Dhabi — Excellence Scholarships (UG Merit, Transfer & PG Criteria)',
        url: 'https://www.sorbonne.ae/education/fees-scholarships/scholarships/excellence-scholarships',
      },
      {
        label: 'Sorbonne University Abu Dhabi — Scholarships Application Process, 7-Day & 20-Day Rules',
        url: 'https://www.sorbonne.ae/admissions/scholarships',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Sorbonne University Abu Dhabi scholarship 50 75 percent',
      'SUAD Academic Excellence Scholarship UAE 2026',
    ],
  },

  // ── 6. Russia & CIS — Samara University State Academic, Regional & Named Scholarships ─
  {
    slug: 'samara-university-state-academic-regional-and-named-scholarships-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'Samara University State Academic, Regional & Named Scholarships',
    descriptionEn:
      'Samara University (ssau.ru) scholarships: federal-budget State Academic & PGAS rules, monthly 28th disbursement, Samara Region grants, and named awards.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Samara National Research University (Samara University, Samara, Russia)' },
      { label: 'Programme breadth', value: 'Approximately 30 federal, regional, named, social, and partner scholarship schemes' },
      { label: 'Academic eligibility', value: 'Full-time federal-budget study; zero satisfactory ("3") grades & zero arrears (>=2x/yr)' },
      { label: 'Monthly payout & scope', value: 'Paid monthly by the 28th inclusive across UG/Specialist, Master’s, PhD & prep dept.' },
    ],
    sections: [
      {
        headingEn: 'Federal-budget State Academic, PGAS, Social, PhD, and preparatory stipends',
        bodyEn:
          '**Samara National Research University (Samara University)** publishes its scholarship framework under its **Scholarship Award Regulation** (approved 29 December 2025) alongside roughly **30 scholarships, grants, and awards** beyond base academic stipends.\n\n- **Academic criteria & twice-yearly review:** Full-time federal-budget students in Bachelor’s, Specialist, and Master’s programmes are assessed for the **State Academic Scholarship** at least **twice per year** based on interim assessment results, effective from the first day of the month following assessment. Eligibility requires **no satisfactory grades** and **no academic arrears** across all curriculum components (including differentiated credits, practicals, and semester coursework/projects); students with arrears at assessment are ineligible regardless of subsequent clearance.\n- **Increased academic, social, doctoral & preparatory tracks:** Samara University also administers the competitive **Increased State Academic Scholarship (PGAS)** (criteria updated 5 August 2026), **State Social** and **Increased Social Scholarships**, **doctoral (aspirantura) state scholarships** (subject to the same zero-arrears and zero-satisfactory-grade standard), and **preparatory-department stipends** for eligible full-time federal-budget learners. University stipends are disbursed monthly **by the 28th day of each month inclusive**.',
        sourceUrls: [
          'https://ssau.ru/education/student_grants',
          'https://ssau.ru/docs/sveden/grants/poryadok_stip.pdf',
          'https://ssau.ru/education/student_grants/academ',
          'https://ssau.ru/education/student_grants/social',
        ],
      },
      {
        headingEn: 'Samara Region awards, named federal scholarships, and partner grants',
        bodyEn:
          'High-achieving students and doctoral researchers at Samara University can compete for additional regional, named federal, and corporate/foundation schemes published on ssau.ru.\n\n- **Samara Region programmes:** Regional competitions open to university students and young researchers include the **Samara Region Governor’s Scholarship** and **Governor’s Award**, the **P.V. Alabin Scholarship**, the **D.I. Kozlov Award**, the **N.D. Kuznetsov Scholarship**, and the regional **Young Scientist** and Young Scientists & Designers competitions.\n- **Named federal & partner awards:** Published federal competitions include scholarships of the **President** and **Government of the Russian Federation** (including priority technology fields), corporate and foundation partner programmes, and named federal scholarships — among them **S.P. Korolev** (separate student and doctoral tracks), **Yu.A. Gagarin**, **K.A. Valiev** (student and doctoral tracks), **Zh.I. Alferov** (10 personal scholarships for young scientists in physics and nanotechnology), **D.S. Likhachev**, **E.T. Gaidar**, and **A.I. Solzhenitsyn**.\n\nThis guide provides general educational guidance, not Russian legal, immigration, or financial advice — stipend rates, quota rules, and competition calendars change by academic year, so confirm active calls and orders directly on ssau.ru.',
        sourceUrls: [
          'https://ssau.ru/education/student_grants',
          'https://ssau.ru/education/student_grants/region',
          'https://ssau.ru/education/student_grants/person',
          'https://ssau.ru/sveden/grants',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What academic conditions apply to the State Academic Scholarship at Samara University?',
        answerEn:
          'Under Samara University’s Scholarship Award Regulation (approved 29 December 2025), full-time federal-budget students are assessed at least twice per year and must hold zero academic arrears and zero satisfactory grades across all interim assessments, including differentiated credits, practicals, and coursework.',
        sourceUrls: [
          'https://ssau.ru/docs/sveden/grants/poryadok_stip.pdf',
        ],
      },
      {
        questionEn: 'When does Samara University pay monthly state scholarships, and what regional or named awards are listed?',
        answerEn:
          'Monthly state stipends are disbursed by the 28th day of each month inclusive. Beyond base academic and social stipends, ssau.ru lists regional schemes (including the Samara Region Governor’s Scholarship, P.V. Alabin, D.I. Kozlov, and N.D. Kuznetsov awards) and named federal scholarships such as S.P. Korolev, Yu.A. Gagarin, K.A. Valiev, and Zh.I. Alferov.',
        sourceUrls: [
          'https://ssau.ru/docs/sveden/grants/poryadok_stip.pdf',
          'https://ssau.ru/education/student_grants/region',
          'https://ssau.ru/education/student_grants/person',
        ],
      },
    ],
    relatedExamSlugs: ['torfl', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['samara-university'],
    relatedGuideSlugs: [
      'samara-university-admission-guide',
      'scholarships-for-international-students-in-russia',
    ],
    sources: [
      {
        label: 'Samara University — Scholarships Overview (~30 Federal, Regional & Partner Programmes)',
        url: 'https://ssau.ru/education/student_grants',
      },
      {
        label: 'Samara University — State Academic, Social, Doctoral & Prep-Dept Scholarship Regulation (PDF)',
        url: 'https://ssau.ru/docs/sveden/grants/poryadok_stip.pdf',
      },
      {
        label: 'Samara University — Academic & Increased State Academic (PGAS) Scholarships',
        url: 'https://ssau.ru/education/student_grants/academ',
      },
      {
        label: 'Samara University — State Social & Increased Social Scholarships',
        url: 'https://ssau.ru/education/student_grants/social',
      },
      {
        label: 'Samara University — Samara Region Scholarships & Awards',
        url: 'https://ssau.ru/education/student_grants/region',
      },
      {
        label: 'Samara University — Named Federal Scholarships (Korolev, Gagarin, Valiev, Alferov)',
        url: 'https://ssau.ru/education/student_grants/person',
      },
      {
        label: 'Samara University — Statutory Grants & Student Support Disclosure',
        url: 'https://ssau.ru/sveden/grants',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Samara University scholarship PGAS state academic',
      'Samara Region Governor Korolev Gagarin scholarship ssau',
    ],
  },

  // ── 7. USA — University of Iowa National Scholars Award (Fall 2027) ───────
  {
    slug: 'university-of-iowa-national-scholars-award-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'University of Iowa National Scholars Award (Fall 2027)',
    descriptionEn:
      'University of Iowa National Scholars Award (Fall 2027 nonresidents): automatic USD 2,000–15,000/yr for 4 years, Feb 1 deadline, and 2.75 GPA renewal.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'University of Iowa — Office of Admissions (Iowa City, Iowa, USA)' },
      { label: 'Award value', value: 'USD 2,000 to USD 15,000 per year for up to 4 years (nonresident first-year entrants)' },
      { label: 'Fall 2027 deadlines', value: 'Complete admission application by Feb 1, 2027; optional tests by Dec 12, 2026 (updates Feb 8, 2027)' },
      { label: 'Renewal & stacking', value: 'Full-time Fall/Spring enrolment + 2.75 UI GPA; admissions merit awards do not stack' },
    ],
    sections: [
      {
        headingEn: 'Automatic USD 2,000–USD 15,000 annual merit award for Fall 2027 nonresidents',
        bodyEn:
          'Through the **National Scholars Award (NSA)**, the **University of Iowa** Office of Admissions awards incoming nonresident undergraduate first-year students **USD 2,000 to USD 15,000 per year for up to four years** (or until bachelor’s degree completion, whichever comes first) — with **no separate scholarship application required**.\n\n- **Fall 2027 cutoff & testing window:** Applicants must submit a complete admission application by **February 1, 2027** to be automatically considered. All admitted Fall 2027 first-year entrants are reviewed with or without an ACT/SAT score (Iowa standardises and recalculates cumulative high school GPAs), while optional test scores for merit review must be administered through **December 12, 2026** and may be self-reported or sent through **February 8, 2027** for potential upgrade consideration (subsequent scores never negatively affect a prior decision; superscores are not used).\n- **Nonresident cost context:** Against Iowa’s published 2026–27 estimated nonresident undergraduate tuition and fees (starting at USD 34,247 standard, USD 35,835 first-year Engineering, USD 37,658 Business, and USD 38,121 Nursing, including the one-time USD 250 new-student records fee), the National Scholars Award can materially reduce annual billed costs.',
        sourceUrls: [
          'https://admissions.uiowa.edu/cost-aid/first-year-non-resident-scholarships',
          'https://admissions.uiowa.edu/apply/how-apply/first-year-admissions',
          'https://admissions.uiowa.edu/finances/estimated-costs-attendance',
        ],
      },
      {
        headingEn: 'Renewal standards, non-stacking policy, and collegiate awards',
        bodyEn:
          'Iowa enforces clear renewal and award-combination rules across Office of Admissions scholarships.\n\n- **Renewal criteria:** Recipients must maintain continuous **full-time enrolment** at the University of Iowa across Fall and Spring terms, hold at least a **2.75 cumulative UI GPA** (reviewed at the end of every semester), and continue paying **nonresident tuition**.\n- **Non-stacking & transfer exclusion:** Select merit-based Office of Admissions scholarships **do not stack** — students meeting criteria for multiple awards automatically receive the highest dollar amount — and these first-year awards do not apply to incoming transfer students. Admitted students may also explore separate **collegiate and departmental scholarships** (such as Tippie Business, Engineering, Nursing, Liberal Arts & Sciences, and Education) and the **Provost Scholarship** (USD 3,000/year for National Merit Finalists designating Iowa as first choice).\n\nThis guide provides general educational guidance, not U.S. financial aid or immigration advice — confirm active Fall 2027 scholarship policies, nonresident tuition rates, and F-1 rules directly on admissions.uiowa.edu.',
        sourceUrls: [
          'https://admissions.uiowa.edu/cost-aid/first-year-non-resident-scholarships',
          'https://admissions.uiowa.edu/finances/scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the Fall 2027 deadline for the University of Iowa National Scholars Award?',
        answerEn:
          'Nonresident first-year applicants must submit a complete application for admission by February 1, 2027 for automatic consideration (optional ACT/SAT tests administered through December 12, 2026 may be submitted or updated until February 8, 2027).',
        sourceUrls: [
          'https://admissions.uiowa.edu/cost-aid/first-year-non-resident-scholarships',
        ],
      },
      {
        questionEn: 'What GPA is required to renew the University of Iowa National Scholars Award?',
        answerEn:
          'Recipients must maintain continuous full-time Fall and Spring enrolment, a minimum 2.75 cumulative UI GPA (reviewed each semester), and nonresident tuition status for up to four years or degree completion.',
        sourceUrls: [
          'https://admissions.uiowa.edu/cost-aid/first-year-non-resident-scholarships',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ielts'],
    relatedCollegeSlugs: ['university-of-iowa'],
    relatedGuideSlugs: [
      'university-of-iowa-admission-guide',
      'scholarships-for-international-students-in-usa',
    ],
    sources: [
      {
        label: 'University of Iowa — First-Year Non-Resident Scholarships (National Scholars Award, Fall 2027)',
        url: 'https://admissions.uiowa.edu/cost-aid/first-year-non-resident-scholarships',
      },
      {
        label: 'University of Iowa — First-Year Admissions & No Harm Testing Policy',
        url: 'https://admissions.uiowa.edu/apply/how-apply/first-year-admissions',
      },
      {
        label: 'University of Iowa — 2026–27 Tuition and Estimated Costs of Attendance',
        url: 'https://admissions.uiowa.edu/finances/estimated-costs-attendance',
      },
      {
        label: 'University of Iowa — Office of Admissions Scholarships Hub',
        url: 'https://admissions.uiowa.edu/finances/scholarships',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'University of Iowa National Scholars Award 2027',
      'UIowa nonresident merit scholarship USD 15000',
    ],
  },

  // ── 8. East & SE Asia — Seoul National University (SNU) SPF & GSFS ────────
  {
    slug: 'snu-president-fellowship-and-gsfs-graduate-scholarships-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'SNU President Fellowship (SPF) & GSFS Graduate Scholarships',
    descriptionEn:
      'Seoul National University international graduate scholarships: SPF PhD full tuition + KRW 1.5M–2.0M/mo stipend & GSFS tuition waiver + monthly allowance.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & office', value: 'Seoul National University (SNU Office of Global Affairs & Office of Admissions, Seoul)' },
      { label: 'SNU President Fellowship', value: 'PhD faculty from developing countries: full tuition (up to 6 sem) + KRW 1.5M–2.0M/mo (3–4 yrs)' },
      { label: 'GSFS Graduate Scholarship', value: '~20 recipients: full tuition (up to 4 sem) + min KRW 500,000/mo (eligible countries & colleges)' },
      { label: 'Application timing', value: 'Check Application for Scholarship box during SNU international graduate admission period' },
    ],
    sections: [
      {
        headingEn: 'SNU President Fellowship Program (SPF) for international PhD faculty candidates',
        bodyEn:
          '**Seoul National University (SNU)** publishes two signature institutional scholarships for incoming international graduate applicants applying prior to or alongside admission — led by the **SNU President Fellowship Program (SPF)** for roughly **8 recipients each semester**.\n\n- **Dual eligibility criteria:** Applicants must be **both** (1) a faculty member of a major university in a developing country **without a Ph.D. degree** (priority given to major universities in Asia, Africa, and South America), **and** (2) a newly admitted **Ph.D. student** at SNU.\n- **Published package:** Full tuition exemption for up to **6 semesters**, living allowance of **KRW 1,500,000 to KRW 2,000,000 per month** for **3–4 years**, one economy round-trip airfare (GTS system), evening Korean language training during regular semesters, and **National Health Insurance** reimbursement.\n- **Selection sequence:** Candidates tick the Application for Scholarship box during SNU’s online international admission period, submit evidential documents to the SNU Office of Global Affairs (OGA), await SNU admission results, and complete an interview.',
        sourceUrls: [
          'https://en.snu.ac.kr/admission/graduate/scholarships/before_application',
          'https://oga.snu.ac.kr/students/incoming/degree-program/scholarship/',
        ],
      },
      {
        headingEn: 'Graduate Scholarship for Excellent Foreign Students (GSFS) and currency check',
        bodyEn:
          'International Master’s and Ph.D. applicants outside the SPF faculty track may qualify for SNU’s **Graduate Scholarship for Excellent Foreign Students (GSFS)** (approximately **20 recipients**).\n\n- **Eligibility & benefits:** Open to non-Korean applicants enrolled in or graduated from eligible countries who apply to and gain admission into a designated SNU college/school participating in GSFS for that semester (both eligible countries and participating colleges rotate each term — check the active semester guide via SNU OGA). Published support provides **full tuition exemption for up to 4 semesters** plus living expenses of at least **KRW 500,000 per month** (varying by major), selected by respective colleges/schools from admission materials.\n- **Important currency note:** SNU’s English graduate scholarships overview carries a 2023 page-update stamp and notes that scholarship packages may change each semester; candidates can also review the **Global Korea Scholarship (GKS)** (40–60 SNU graduate slots/year via University or Embassy recommendation) and verify active-semester guidelines directly with SNU OGA (intlscholarship@snu.ac.kr).\n\nThis guide provides general educational guidance, not South Korean financial or immigration advice — verify active semester lists, stipend rates, and D-2 student visa rules directly on en.snu.ac.kr and oga.snu.ac.kr.',
        sourceUrls: [
          'https://en.snu.ac.kr/admission/graduate/scholarships/before_application',
          'https://oga.snu.ac.kr/students/incoming/degree-program/scholarship/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Who is eligible for the SNU President Fellowship Program (SPF)?',
        answerEn:
          'SPF requires applicants to be both a faculty member without a Ph.D. at a major university in a developing country and a newly admitted Ph.D. student at Seoul National University.',
        sourceUrls: [
          'https://en.snu.ac.kr/admission/graduate/scholarships/before_application',
        ],
      },
      {
        questionEn: 'How do international graduate applicants apply for SNU’s SPF and GSFS scholarships?',
        answerEn:
          'Applicants apply simultaneously during SNU’s online international graduate admission window by checking the Application for Scholarship box and submitting required supporting documents per the active SNU Office of Global Affairs semester guide.',
        sourceUrls: [
          'https://en.snu.ac.kr/admission/graduate/scholarships/before_application',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'topik'],
    relatedCollegeSlugs: ['seoul-national-university'],
    relatedGuideSlugs: [
      'seoul-national-university-admission-guide',
      'scholarships-for-international-students-in-south-korea',
    ],
    sources: [
      {
        label: 'Seoul National University — Graduate Scholarships Before Application (SPF, GSFS & GKS)',
        url: 'https://en.snu.ac.kr/admission/graduate/scholarships/before_application',
      },
      {
        label: 'SNU Office of Global Affairs — Incoming Degree-Program Scholarships',
        url: 'https://oga.snu.ac.kr/students/incoming/degree-program/scholarship/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Seoul National University President Fellowship SPF',
      'SNU GSFS Graduate Scholarship for Excellent Foreign Students',
    ],
  },

  // ── 9. India — IIM Ranchi Merit Scholarship Scheme (MBA & IPM) ────────────
  {
    slug: 'iim-ranchi-merit-scholarship-scheme-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'IIM Ranchi Merit Scholarship Scheme (50% Tuition — MBA & IPM)',
    descriptionEn:
      'IIM Ranchi Merit Scholarship Scheme: 50% annual tuition fee waiver for 18 Indian students/year across MBA, MBA-BA, MBA-HRM & IPM via CAT/IPMAT & CGPA.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider', value: 'Indian Institute of Management Ranchi (IIM Ranchi, Jharkhand, India)' },
      { label: 'Award value', value: '50% waiver of annual tuition fee for the awarded academic year' },
      { label: 'Annual recipients', value: '18 Indian students/year (2 students per year across MBA, MBA-BA, MBA-HRM & IPM BBA)' },
      { label: 'Selection basis', value: 'Year 1: highest CAT percentile or IPMAT score; Years 2–3: highest CGPA (Term 3 / Term 6)' },
    ],
    sections: [
      {
        headingEn: '50% annual tuition fee waiver across 18 seats in MBA and IPM programmes',
        bodyEn:
          'Under the **IIM Ranchi Merit Scholarship Scheme** (published April 2026), the **Indian Institute of Management Ranchi** grants a **50% waiver of the annual tuition fee** for a particular academic year to **18 Indian students every year** across its flagship management programmes.\n\n- **Programme-wise allocation:** **Two (2) students** from each year of **MBA**, **MBA–Business Analytics (MBA-BA)**, **MBA–Human Resource Management (MBA-HRM)**, and the **Integrated Programme in Management (IPM — BBA segment)** receive the scholarship.\n- **Entrance eligibility:** Candidates must be Indian students admitted into MBA, MBA-BA, or MBA-HRM through **CAT**, or admitted into the IPM programme through **IPMAT**.',
        sourceUrls: [
          'https://iimranchi.ac.in/media/2026/04/Merit-Scholarship.pdf',
          'https://iimranchi.ac.in/admissions/',
        ],
      },
      {
        headingEn: 'Year-1 entrance ranking and upper-year CGPA progression criteria',
        bodyEn:
          'IIM Ranchi awards the Merit Scholarship annually on a strictly merit-ranked basis that transitions from entrance exam scores in Year 1 to internal term-end academic performance in Years 2 and 3.\n\n- **First Year selection:** **Two students** in each covered programme are selected based on the **highest CAT percentile** among admitted students of that programme at admission (MBA, MBA-BA, MBA-HRM) or the **highest IPMAT score** among admitted IPM students.\n- **Second Year & Third Year selection:** For **Year 2** across MBA, MBA-BA, MBA-HRM, and IPM, the **two students** holding the **highest CGPA at the end of the Third Term** receive the 50% tuition waiver; for **Year 3 of IPM**, the **two students** holding the **highest CGPA at the end of the Sixth Term** receive the award.\n\nThis guide provides general educational guidance, not financial advice — confirm active academic-year tuition fees, disbursement terms, and scheme circulars directly with the IIM Ranchi Admissions Office (office.admissions@iimranchi.ac.in) on iimranchi.ac.in.',
        sourceUrls: [
          'https://iimranchi.ac.in/media/2026/04/Merit-Scholarship.pdf',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much tuition does the IIM Ranchi Merit Scholarship cover?',
        answerEn:
          'The IIM Ranchi Merit Scholarship Scheme covers 50% of the annual tuition fee for 18 Indian students per year (two students per year across MBA, MBA-BA, MBA-HRM, and the IPM BBA segment).',
        sourceUrls: [
          'https://iimranchi.ac.in/media/2026/04/Merit-Scholarship.pdf',
        ],
      },
      {
        questionEn: 'How are IIM Ranchi Merit Scholarship recipients selected in Year 1 versus Year 2 and Year 3?',
        answerEn:
          'In Year 1, two students per programme are selected by highest CAT percentile (MBA, MBA-BA, MBA-HRM) or highest IPMAT score (IPM). In Year 2, two students per programme are selected by highest CGPA at the end of Term 3, and in IPM Year 3 by highest CGPA at the end of Term 6.',
        sourceUrls: [
          'https://iimranchi.ac.in/media/2026/04/Merit-Scholarship.pdf',
        ],
      },
    ],
    relatedExamSlugs: ['cat', 'ipmat'],
    relatedCollegeSlugs: ['iim-ranchi'],
    relatedGuideSlugs: [
      'iim-ranchi-admission-guide',
      'iim-indore-need-based-financial-assistance-nbfa-guide',
      'how-to-fund-higher-education-in-india',
    ],
    sources: [
      {
        label: 'IIM Ranchi — Merit Scholarship Scheme Policy Document (April 2026, PDF)',
        url: 'https://iimranchi.ac.in/media/2026/04/Merit-Scholarship.pdf',
      },
      {
        label: 'IIM Ranchi — Admissions Hub (MBA, MBA-BA, MBA-HRM & IPM)',
        url: 'https://iimranchi.ac.in/admissions/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'IIM Ranchi Merit Scholarship Scheme 50 percent',
      'IIM Ranchi MBA IPM CAT IPMAT scholarship',
    ],
  },
];

const WAVE34A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'edinburgh-napier-university-admission-guide': [
    'edinburgh-napier-eu-postgraduate-scholarship-guide',
  ],
  'wilfrid-laurier-university-admission-guide': [
    'wilfrid-laurier-presidents-gold-and-entrance-scholarships-guide',
  ],
  'university-of-the-sunshine-coast-admission-guide': [
    'unisc-global-future-scholarship-and-welcome-grant-guide',
  ],
  'universite-paris-cite-admission-guide': [
    'universite-paris-cite-smarts-up-masters-scholarship-guide',
  ],
  'sorbonne-university-abu-dhabi-admission-guide': [
    'sorbonne-abu-dhabi-merit-and-excellence-scholarships-guide',
  ],
  'samara-university-admission-guide': [
    'samara-university-state-academic-regional-and-named-scholarships-guide',
  ],
  'university-of-iowa-admission-guide': [
    'university-of-iowa-national-scholars-award-guide',
  ],
  'seoul-national-university-admission-guide': [
    'snu-president-fellowship-and-gsfs-graduate-scholarships-guide',
  ],
  'iim-ranchi-admission-guide': [
    'iim-ranchi-merit-scholarship-scheme-guide',
  ],
};

export function applyWave34AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE34A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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
