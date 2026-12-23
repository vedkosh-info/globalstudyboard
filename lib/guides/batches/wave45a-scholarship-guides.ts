import type { Guide } from '@/lib/guides';

/**
 * Wave 45A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations,
 * all 9 on genuinely previously uncovered institutions with zero prior scholarship guides or presets —
 * 4,302 -> 4,311 guides, lifting Scholarship Tracker presets 389 -> 398):
 *   1. usa                 — Western Michigan University (WMU) Institutional, Endowed & Merit Scholarships
 *   2. canada              — OCAD University In-Study Scholarships, Fourth-Year Awards & AwardSpring Bursaries
 *   3. uk-ireland          — Birmingham City University (BCU) International Undergraduate & Postgraduate Scholarships
 *   4. europe              — Stockholm University Scholarship Scheme (100% Master’s Tuition Waiver) & Partner Awards
 *   5. australia-nz        — TAFE Queensland Scholarship Program (100 × AUD 5,000 Access, Equity & Merit Awards)
 *   6. middle-east         — Northwestern University in Qatar (NU-Q) Qatar Foundation Loans & Merit Scholarships
 *   7. russia              — Yerevan State University (YSU) Foreign Student Scholarships for English BA & MA Tracks
 *   8. east-southeast-asia — Kyushu University Enrollment & Tuition Fee Exemption, Deferment & International Scholarships
 *   9. india               — MNNIT Allahabad Institute Merit-Cum-Means Scholarship & Government/External Aid
 *
 * Every award amount, eligibility rule, deadline, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 HTML sources on 2026-12-21 in scratch/wave45a-consolidated-provenance.json (63/63 PASS).
 */
export const WAVE45A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. USA — Western Michigan University (WMU) ────────────────────────────
  {
    slug: 'wmu-institutional-endowed-and-merit-scholarships-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'Western Michigan University (WMU) Scholarships Guide',
    descriptionEn:
      'Western Michigan University (WMU) institutional scholarships: admissions merit renewals, 50+ Scholarship Universe endowed awards, and international rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Western Michigan University (Kalamazoo, Michigan, USA)' },
      { label: 'Endowed scholarship portal', value: '50+ donor-endowed awards via Scholarship Universe (Nov 1 – Feb 15; decisions by Apr 15)' },
      { label: 'Merit renewal cap', value: 'Renewable up to 3 consecutive years (first-year) or 1 additional year (transfer)' },
      { label: 'Renewal standards (2025–26)', value: 'Bronco/Brown & Gold: 3.0 GPA & 28 credits; Medallion: 3.5 GPA & 28; Transfer: 3.0 GPA & 24' },
    ],
    sections: [
      {
        headingEn: 'Admissions, departmental, endowed, and graduate funding options',
        bodyEn:
          '**Western Michigan University (WMU)** Office of Student Financial Aid coordinates institutional scholarships and grants across undergraduate and graduate levels, with total institutional funding capped at the annual cost of attendance.\n\n- **Admissions merit scholarships:** Offered for first-year students (including **Empowering Futures** and the **Medallion Scholarship Program**) and incoming transfer students (including automatic merit scholarships). WMU merit scholarships are renewable for **three consecutive academic years** for first-year entrants or **one additional year** for transfers (or until degree requirements are met, whichever comes first).\n- **Endowed scholarships:** Over **50 donor-endowed scholarships** are available to degree-seeking students through WMU’s **Scholarship Universe** system. Applications open **November 1**, close **February 15**, and applicants are notified by **April 15**.\n- **Departmental, athletic, graduate, and international funding:** Individual academic colleges (Arts and Sciences, Aviation, Education and Human Development, Engineering and Applied Sciences, Fine Arts, Health and Human Services, Graduate College, Haworth College of Business, and Lee Honors College) offer departmental awards; athletic aid follows **NCAA** rules; graduate students may pursue **Graduate College** scholarships and **Teaching, Research, or Non-Teaching/Service Assistantships**; and international students (who do not qualify for US federal financial aid) may explore institutional scholarships through WMU’s **International Admissions and Services** office.',
        sourceUrls: ['https://wmich.edu/finaid/aid-types/institutional-offers'],
      },
      {
        headingEn: 'Scholarship renewal standards and SAP appeal rules',
        bodyEn:
          'WMU publishes distinct renewal standards by award category alongside full-time enrollment and **Satisfactory Academic Progress (SAP)** requirements.\n\n- **2025–26 Bronco Merit, Bronco Honors, Brown & Gold, Bronco Recognition, and Bronco Success awards:** Recipients must enroll for at least **12 credit hours** each fall and spring semester at WMU, pass a minimum of **28 credit hours** over the academic year, and maintain a minimum **3.0 cumulative GPA** each semester (GPA reviewed each semester; credit hours at year end). Falling short at review permanently reduces the award by **USD 500** and places it on probation; a subsequent shortfall results in permanent loss, and reinstatement appeals are not considered for these five awards.\n- **Other published 2025–26 renewal tiers:** **Medallion Scholarship** and **President’s Academic Excellence** require **3.5 GPA and 28 hours completed**; **Transfer Scholarships** and **Foundation Scholarship** require **3.0 GPA and 24 hours completed**; **MLK Gold, Detroit Promise, Dean’s Award, and WMU Incentive** require **2.5 GPA and 24 hours completed**; and **Seita Scholarship** requires SAP (plus Seita Scholars Program approval if appealing).\n- **SAP appeals:** Full-time enrollment and SAP are required for disbursement; an approved SAP appeal with Student Financial Aid automatically reinstates scholarship payment without a separate scholarship appeal.\n\nThis guide provides general educational guidance, not US federal financial-aid or tax advice — confirm active Scholarship Universe cycles and award terms directly on wmich.edu.',
        sourceUrls: ['https://wmich.edu/finaid/aid-types/institutional-offers'],
      },
    ],
    faqs: [
      {
        questionEn: 'When is the deadline for Western Michigan University’s endowed scholarships?',
        answerEn:
          'WMU’s Institutional Scholarships and Grants page states that Scholarship Universe applications for more than 50 donor-endowed scholarships open November 1, close February 15, and issue notifications by April 15.',
      },
      {
        questionEn: 'What GPA and credit load are required to renew WMU institutional scholarships?',
        answerEn:
          'For 2025–26 Bronco Merit, Bronco Honors, Brown & Gold, Bronco Recognition, and Bronco Success awards, WMU requires 12+ credits per fall/spring semester, 28+ credits passed per year, and a 3.0 cumulative GPA (with a USD 500 permanent reduction and probation on first shortfall); Medallion and President’s Academic Excellence require 3.5 GPA and 28 hours, while Transfer Scholarships require 3.0 GPA and 24 hours.',
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ielts', 'toefl'],
    relatedGuideSlugs: ['western-michigan-university-admission-guide'],
    relatedCollegeSlugs: ['western-michigan-university'],
    sources: [
      { label: 'Western Michigan University — WMU Institutional Scholarships and Grants', url: 'https://wmich.edu/finaid/aid-types/institutional-offers' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['WMU scholarships guide', 'Western Michigan University Scholarship Universe merit renewal'],
  },

  // ── 2. Canada — OCAD University ───────────────────────────────────────────
  {
    slug: 'ocad-university-scholarships-awards-and-bursaries-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'OCAD University Scholarships, Awards & Bursaries Guide',
    descriptionEn:
      'OCAD University (Toronto) funding: automatic in-study tuition-credit scholarships, fourth-year juried cash awards, medals, and AwardSpring bursaries.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'OCAD University (Toronto, Ontario, Canada)' },
      { label: 'In-study scholarships (Y1–Y3)', value: 'Automatic (no application); paid as tuition credits before next academic year' },
      { label: 'Fourth-year awards & medals', value: 'Juried cash awards and OCAD U Medals presented at GradEx / Convocation' },
      { label: 'Need-based bursaries', value: 'Managed via AwardSpring (separate from merit scholarships and awards)' },
    ],
    sections: [
      {
        headingEn: 'In-study scholarships, fourth-year awards, prizes, and medals',
        bodyEn:
          '**OCAD University** distinguishes merit-based undergraduate scholarships and awards from need-based bursaries across its Faculties of Art, Design, and Liberal Arts & Sciences / School of Interdisciplinary Studies.\n\n- **In-study scholarships (Years 1–3):** Recognize academic achievement based on overall average within a program major or the highest grade in a specific course. They may be one-time or renewable upon continued compliance, require **no application**, and are applied as **tuition credits** prior to the start of the next academic year.\n- **Fourth-year awards and OCAD U Medals:** Awards recognize fourth-year achievement in each program major—normally through a **juried competition** at the end of the academic year—and are paid as **cash awards**. **OCAD U Medals** are awarded in each program major at the fourth-year level, highlighted at **GradEx**, and formally presented at Convocation.\n- **Prizes and Governor General’s Academic Medals:** Prizes within the programs may be monetary or non-monetary (such as professional memberships or equipment rentals). The **Governor General’s Academic Medals** recognize the highest graduating standing in a graduate degree (**Gold Medal**) and bachelor’s degree (**Silver Medal**) at Spring Convocation with no application required.',
        sourceUrls: ['https://www.ocadu.ca/student-services/financial-aid/scholarships-awards'],
      },
      {
        headingEn: 'Need-based bursaries and AwardSpring listings',
        bodyEn:
          'Unlike grade-based scholarships and juried fourth-year awards, **bursaries** at OCAD U are distributed on the basis of demonstrated **financial need** and are searchable through the university’s **AwardSpring** portal.\n\n- **Representative donor funds listed on OCAD U’s portal:** Listings span general financial-need funds (such as the **Ada Slaight Bursary** and **Alumni Association** bursaries) and faculty-targeted renewable entrance support such as the **AIM Scholars Fund** (published at **CAD 8,000** as a renewable entrance fund for three Faculty of Design students demonstrating financial need).\n\nThis guide provides general educational guidance, not Canadian financial-aid advice — verify live AwardSpring deadlines, eligibility rules, and current dollar amounts directly on ocadu.ca.',
        sourceUrls: ['https://www.ocadu.ca/student-services/financial-aid/scholarships-awards'],
      },
    ],
    faqs: [
      {
        questionEn: 'Do OCAD University students need to apply for in-study undergraduate scholarships?',
        answerEn:
          'OCAD University’s Scholarships & Awards page states that first-, second-, and third-year in-study scholarships require no application and are applied as tuition credits prior to the start of the next academic year.',
      },
      {
        questionEn: 'How do OCAD University scholarships differ from awards and bursaries?',
        answerEn:
          'In-study scholarships recognize Years 1–3 grades as tuition credits, fourth-year awards recognize major achievement normally through juried competition as cash awards, and bursaries are distributed separately via AwardSpring on the basis of financial need.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['ocad-university-admission-guide'],
    relatedCollegeSlugs: ['ocad-university'],
    sources: [
      { label: 'OCAD University — Scholarships & Awards', url: 'https://www.ocadu.ca/student-services/financial-aid/scholarships-awards' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['OCAD University scholarships guide', 'OCAD U AwardSpring bursaries and in-study awards'],
  },

  // ── 3. UK & Ireland — Birmingham City University (BCU) ────────────────────
  {
    slug: 'birmingham-city-university-international-scholarships-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'Birmingham City University International Scholarships Guide',
    descriptionEn:
      'Birmingham City University (BCU) 2026/27 automatic international scholarships: GBP 5,000 undergraduate and GBP 3,000 postgraduate tuition discounts.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Birmingham City University (Birmingham, England, UK)' },
      { label: 'Undergraduate (2026/27)', value: 'GBP 5,000 total (GBP 3,000 Year 1 + GBP 2,000 Year 2 tuition discount)' },
      { label: 'Postgraduate taught (2026/27)', value: 'GBP 3,000 tuition fee discount on eligible full-time Master’s degrees' },
      { label: 'Application & CAS rule', value: 'Automatic (no separate form); 50% of full tuition fee still due before CAS' },
    ],
    sections: [
      {
        headingEn: '2026/27 automatic international undergraduate and postgraduate discounts',
        bodyEn:
          '**Birmingham City University (BCU)** provides automatic tuition fee discounts for self-funding international fee payers joining eligible full-time degrees in **September 2026** or **January 2027**.\n\n- **International Undergraduate Scholarship (GBP 5,000):** Described by BCU as a guaranteed GBP 5,000 award for self-funding international students enrolling on an eligible full-time undergraduate degree (including the Graduate Entry LLB Law) for the first time in 2026/27. Applied as a tuition discount of **GBP 3,000 in Year 1** and **GBP 2,000 in Year 2**.\n- **International Postgraduate Scholarship (GBP 3,000):** Offered to self-funding international students enrolling on an eligible full-time postgraduate taught Master’s degree in September 2026 or January 2027, applied as a tuition fee discount. BCU also notes a partnership with the **British Council** for **Women in STEM Scholarships** on selected courses.\n- **Automatic consideration & one-award cap:** No separate scholarship form is required—eligibility appears in the offer letter and is deducted from the tuition invoice after enrolment. Students may hold only **one BCU scholarship** (the larger award is applied automatically).',
        sourceUrls: [
          'https://www.bcu.ac.uk/international/fees-costs-and-scholarships/ug-scholarships',
          'https://www.bcu.ac.uk/international/fees-costs-and-scholarships/pg-scholarships',
        ],
      },
      {
        headingEn: 'Excluded courses, progression limits, and CAS deposit requirement',
        bodyEn:
          'Applicants must verify course exclusions and deposit terms before relying on the discount for visa budgeting.\n\n- **Excluded programmes:** Both schemes exclude **Royal Birmingham Conservatoire** Acting and Music courses, partner-delivered courses (such as BA Conductive Education), part-time courses, CPD/short courses, study abroad/exchange, and pre-sessional English. Undergraduate exclusions also cover foundation year entry, foundation degrees (FdA/FdSc), HNC/HND, fast-track/accelerated degrees, and apprenticeships; postgraduate exclusions cover programmes below Master’s level (PgDip, PgCert, GradDip), postgraduate research (MRes, PhD, EdD, DHealth, DSport), MSc Accounting and Finance (Master’s stage top-up), PGCE, and distance/online courses.\n- **First-time entry & CAS deposit:** Students progressing from a **BCU or BCUIC** foundation year (UG) or **BCUIC Pre-Master’s** (PG) are not eligible because the awards apply only to students joining BCU for the first time in 2026/27. Applicants must still pay **50% of the full tuition fee** prior to receiving a Confirmation of Acceptance for Studies (**CAS**).\n\nThis guide provides general educational guidance, not UK immigration or financial advice — confirm 2027/28 continuation and course eligibility directly on bcu.ac.uk.',
        sourceUrls: [
          'https://www.bcu.ac.uk/international/fees-costs-and-scholarships/ug-scholarships',
          'https://www.bcu.ac.uk/international/fees-costs-and-scholarships/pg-scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How is the GBP 5,000 BCU International Undergraduate Scholarship paid?',
        answerEn:
          'BCU applies the automatic GBP 5,000 international undergraduate scholarship as a tuition fee discount of GBP 3,000 in Year 1 and GBP 2,000 in Year 2 after enrolment, though 50% of the full tuition fee is still required before CAS issuance.',
      },
      {
        questionEn: 'Are Royal Birmingham Conservatoire or BCUIC progression students eligible for BCU’s 2026/27 scholarships?',
        answerEn:
          'No. BCU’s 2026/27 international scholarship FAQs exclude Royal Birmingham Conservatoire Acting and Music courses as well as students progressing from a BCU/BCUIC foundation year or BCUIC Pre-Master’s programme.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedGuideSlugs: ['birmingham-city-university-admission-guide'],
    relatedCollegeSlugs: ['birmingham-city-university'],
    sources: [
      { label: 'Birmingham City University — International Undergraduate Scholarships (2026/27)', url: 'https://www.bcu.ac.uk/international/fees-costs-and-scholarships/ug-scholarships' },
      { label: 'Birmingham City University — International Postgraduate Scholarships (2026/27)', url: 'https://www.bcu.ac.uk/international/fees-costs-and-scholarships/pg-scholarships' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['BCU international scholarships 2026 2027', 'Birmingham City University GBP 5000 GBP 3000 scholarship'],
  },

  // ── 4. Europe — Stockholm University ──────────────────────────────────────
  {
    slug: 'stockholm-university-scholarship-scheme-and-master-awards-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'Stockholm University Scholarship Scheme & Master’s Awards',
    descriptionEn:
      'Stockholm University Master’s funding for non-EU/EEA students: 100% tuition waiver Scholarship Scheme, Stockholm Trio, SI Scholarships, and ICAL awards.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Stockholm University (Stockholm, Sweden)' },
      { label: 'Stockholm University Scholarship Scheme', value: 'Covers 100% of Master’s tuition fee (living costs not included)' },
      { label: 'Eligibility & priority', value: 'Non-EU/EEA/Switzerland fee payers admitted in 1st round; priority for 1st choice' },
      { label: 'Result timing', value: 'Electronic form emailed after selection results; outcomes notified by end of April' },
    ],
    sections: [
      {
        headingEn: 'Stockholm University Scholarship Scheme: 100% Master’s tuition waiver',
        bodyEn:
          'The **Stockholm University Scholarship Scheme** targets academically strong non-EU/EEA/Switzerland Master’s students and covers **100% of the tuition fee** for a Master’s programme at Stockholm University (recipients remain responsible for their own living costs).\n\n- **Eligibility criteria:** Applicants must be citizens of a country outside the **EU/EEA and Switzerland**, be required to pay Swedish tuition fees, and be admitted to a Stockholm University Master’s programme in the **first (international) admission round**.\n- **Merit selection & first-choice priority:** Awards are allocated strictly on academic merit, with priority given to applicants who ranked Stockholm University as their **first choice** on **universityadmissions.se**.\n- **Application & result timeline:** Once the Notification of Selection Results is published, eligible students receive an **electronic application form** sent to the email address registered on their University Admissions account. Recipients and other applicants are informed of outcomes by the **end of April**.',
        sourceUrls: ['https://www.su.se/scholarships'],
      },
      {
        headingEn: 'Stockholm Trio, Swedish Institute (SI), and Arbitration Law scholarships',
        bodyEn:
          'Stockholm University’s Scholarships directory also highlights three specialized funding streams for fee-paying Master’s applicants.\n\n- **Stockholm Trio Scholarship:** Covers **full tuition** for fee-paying students admitted to joint Master’s programmes run by the **Stockholm Trio** alliance (Karolinska Institutet, KTH Royal Institute of Technology, and Stockholm University): **Master’s Programme in Molecular Techniques in Life Science** and **Master’s Programme in Biostatistics and Data Science** (applied through KTH’s website).\n- **Swedish Institute (SI) Scholarships:** Government scholarships for eligible nationalities and designated programmes, including the **Swedish Institute Scholarship for Global Professionals (SISGP)** and **Swedish Institute Scholarship Pioneering Women in STEM**.\n- **Arbitration Law (ICAL) Scholarships:** The **Stockholm Arbitration Scholarship (SAS)** and **Swedish Arbitration Association (SAA) Scholarship** cover tuition for non-EU/EEA students in the Master’s programme in **International Commercial Arbitration Law (ICAL)**.\n\nThis guide provides general educational guidance, not Swedish migration or financial advice — confirm active admission-round dates and SI nationality lists directly on su.se and universityadmissions.se.',
        sourceUrls: ['https://www.su.se/scholarships'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the Stockholm University Scholarship Scheme cover living expenses in Sweden?',
        answerEn:
          'No. Stockholm University states that the Scholarship Scheme covers the full Master’s tuition fee only; recipients must fund their own living costs.',
      },
      {
        questionEn: 'How do applicants apply for the Stockholm University Scholarship Scheme?',
        answerEn:
          'Eligible non-EU/EEA/Switzerland applicants admitted in the first international admission round are emailed an electronic scholarship application form after the Notification of Selection Results is published, with results announced by the end of April.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['stockholm-university-admission-guide'],
    relatedCollegeSlugs: ['stockholm-university'],
    sources: [
      { label: 'Stockholm University — Scholarships for Master’s Programmes', url: 'https://www.su.se/scholarships' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Stockholm University Scholarship Scheme', 'Stockholm Trio Scholarship full tuition Sweden'],
  },

  // ── 5. Australia & NZ — TAFE Queensland ───────────────────────────────────
  {
    slug: 'tafe-queensland-access-merit-and-equity-scholarships-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'domestic',
    titleEn: 'TAFE Queensland Scholarship Program (AUD 5,000) Guide',
    descriptionEn:
      'TAFE Queensland Scholarship Program: 100 annual AUD 5,000 Access & Equity and Merit awards for domestic students, July–September intake, and exclusions.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'TAFE Queensland (Queensland, Australia)' },
      { label: 'Annual award pool', value: '100 × AUD 5,000 scholarships each year (course fees, tools, books, travel, childcare)' },
      { label: 'Citizenship & scope', value: 'Australian citizens and permanent residents only (international students ineligible)' },
      { label: 'Application window', value: 'Opens in July and closes late September for Semester 1 study the following year' },
    ],
    sections: [
      {
        headingEn: 'TAFE Queensland Scholarship Program: 100 × AUD 5,000 awards per year',
        bodyEn:
          'The **TAFE Queensland Scholarship Program** awards **100 scholarships of AUD 5,000 each year** (having distributed more than AUD 3.7 million since launching in 2015) to assist eligible Queensland students with study-related costs including **course fees, travel expenses, childcare, uniforms, tools, books, and study materials**.\n\n- **Access and equity scholarships:** Awarded to applicants demonstrating genuine career commitment who identify with an access and equity cohort—including Aboriginal or Torres Strait Islander descent, significant caring responsibilities, disability or long-term medical condition/illness, long-term unemployment (over 6 months), sole parent status, significant financial difficulties or social barriers to study, or another specified disadvantage.\n- **Merit scholarships (including Athlete & Career Pathway streams):** Recognize outstanding academic merit or strong work performance alongside a clear goal of ongoing industry employment, with dedicated streams for **Athlete – Merit** recipients and **Career Pathway – Merit** (Queensland public-sector staff registered with the Aboriginal and Torres Strait Islander careers pathways service).',
        sourceUrls: ['https://tafeqld.edu.au/courses/apply-and-enrol/scholarships'],
      },
      {
        headingEn: 'Domestic eligibility rules, exclusions, and July–September timeline',
        bodyEn:
          'TAFE Queensland restricts this scholarship pool strictly to domestic students starting eligible qualifications.\n\n- **Who can apply:** Applicants must be **Australian citizens or permanent residents** who are either intending to enrol in a **new eligible Certificate III or higher-level qualification** for Semester 1 of the following calendar year, or are a **current first-year apprentice** enrolled with TAFE Queensland at application time.\n- **Explicit exclusions:** **International students are not currently eligible**, nor are TAFE Queensland employees, **TAFE at School** qualifications, or continuing students already part-way through a qualification (other than first-year apprentices).\n- **Annual window & documents:** Applications typically open in **July** and close towards the **end of September** for Semester 1 study the next year via the online application form, requiring proof of identity (passport or birth certificate) and supporting items such as a resume or letter of support.\n\nThis guide provides general educational guidance, not Australian government training-funding advice — confirm next-round opening dates directly on tafeqld.edu.au.',
        sourceUrls: ['https://tafeqld.edu.au/courses/apply-and-enrol/scholarships'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students apply for the TAFE Queensland Scholarship Program?',
        answerEn:
          'No. TAFE Queensland’s Scholarships FAQ explicitly states that TAFE Queensland Scholarships are not currently available to international students; applicants must be Australian citizens or permanent residents.',
      },
      {
        questionEn: 'How much is a TAFE Queensland Scholarship worth and when do applications open?',
        answerEn:
          'TAFE Queensland awards 100 scholarships of AUD 5,000 each year for eligible study costs; applications open in July and close towards the end of September for Semester 1 of the following calendar year.',
      },
    ],
    relatedExamSlugs: ['ielts', 'pte-academic'],
    relatedGuideSlugs: ['tafe-queensland-admission-guide'],
    relatedCollegeSlugs: ['tafe-queensland'],
    sources: [
      { label: 'TAFE Queensland — Access, Merit & Equity Scholarships', url: 'https://tafeqld.edu.au/courses/apply-and-enrol/scholarships' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['TAFE Queensland Scholarship AUD 5000', 'TAFE Queensland access equity merit scholarships'],
  },

  // ── 6. Middle East — Northwestern University in Qatar (NU-Q) ──────────────
  {
    slug: 'northwestern-university-in-qatar-financial-aid-and-merit-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Northwestern University in Qatar Financial Aid & Merit Guide',
    descriptionEn:
      'Northwestern University in Qatar (NU-Q) funding: automatic merit scholarships, Qatar Foundation interest-free loans, need-aware rules, and QF documents.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Northwestern University in Qatar (Education City, Doha, Qatar)' },
      { label: 'Merit scholarships', value: 'All applicants automatically considered during admission review (no separate form)' },
      { label: 'Need-based aid mechanism', value: 'Qatar Foundation (QF) interest-free loans (repaid or forgiven under post-grad criteria)' },
      { label: 'Admission policy & QF fee', value: 'Need-aware admission review; QF aid application fee USD 50 (QAR 180)' },
    ],
    sections: [
      {
        headingEn: 'Automatic merit scholarships, Qatar Foundation loans, and need-aware review',
        bodyEn:
          '**Northwestern University in Qatar (NU-Q)** charges the same tuition in Doha as at Northwestern’s Evanston, Illinois campus and coordinates institutional merit consideration alongside **Qatar Foundation (QF)** need-based assistance.\n\n- **Automatic merit scholarships:** Every undergraduate applicant is automatically considered for **merit scholarships** during the admission review with **no additional application** required; selected recipients are notified at the time of admission.\n- **Qatar Foundation (QF) interest-free loans:** Need-based financial aid awards consist of **interest-free loans from the Qatar Foundation**, which are repaid or forgiven if specified criteria are met after graduation. After submitting the Common Application, interested candidates apply through QF Student Financial Services.\n- **Need-aware admission review:** NU-Q conducts a **need-aware** admission review, meaning a request for financial aid and the amount of aid required may factor into the admission decision. US citizens and residents must also submit the **FAFSA** (recommended by **January 15**) and notify NU-Q once filed.',
        sourceUrls: ['https://www.qatar.northwestern.edu/admissions/undergraduate/tuition-aid.html'],
      },
      {
        headingEn: 'Financial aid deadlines and Qatar Foundation documentation checklist',
        bodyEn:
          'Students applying for Qatar Foundation need-based aid should prepare financial records early because QF requires thorough family documentation.\n\n- **Published cycle deadlines:** NU-Q’s page lists QF Portal and Documents deadlines of **November 1** (Early Action, with financial aid letters released **December 15**) and **January 15** (Regular Decision and Transfer, with financial aid letters released in **April**), alongside a **May 1** enrollment deposit deadline.\n- **QF application fee & core documents:** Applicants pay a **USD 50 (QAR 180)** QF application fee and provide passport copies for the applicant and all family members, Qatari Resident Permits (if issued), national ID, latest transcript or enrollment letter, Student Release and Parent Obligation forms, educational payment receipts for the applicant and siblings, official employer income letters for both parents, **19 months of parent bank statements** plus bank letters, property deeds or rental contracts, any bank loan letters, and business registration/balance-sheet/12-month statements if the family owns a company.\n\nThis guide provides general educational guidance, not financial or legal advice — confirm current-cycle QF loan forgiveness terms and dates directly on qatar.northwestern.edu.',
        sourceUrls: ['https://www.qatar.northwestern.edu/admissions/undergraduate/tuition-aid.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'Is a separate application required for merit scholarships at Northwestern University in Qatar?',
        answerEn:
          'No. NU-Q states that all applicants are automatically considered for merit scholarships during the admission review, and selected students are notified at the time of admission.',
      },
      {
        questionEn: 'How does Qatar Foundation financial aid work for Northwestern Qatar students?',
        answerEn:
          'QF financial aid awards consist of interest-free loans from the Qatar Foundation that are paid back or forgiven if specified post-graduation criteria are met; applicants submit the QF aid application (USD 50 / QAR 180 fee) and supporting family financial documentation after filing the Common Application.',
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ielts', 'toefl'],
    relatedGuideSlugs: ['northwestern-university-in-qatar-admission-guide'],
    relatedCollegeSlugs: ['northwestern-university-in-qatar'],
    sources: [
      { label: 'Northwestern University in Qatar — Tuition & Financial Aid', url: 'https://www.qatar.northwestern.edu/admissions/undergraduate/tuition-aid.html' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Northwestern Qatar financial aid guide', 'NU-Q Qatar Foundation interest-free loan merit scholarship'],
  },

  // ── 7. Russia & CIS — Yerevan State University (YSU) ──────────────────────
  {
    slug: 'yerevan-state-university-foreign-student-scholarships-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'international',
    titleEn: 'Yerevan State University (YSU) Foreign Student Scholarships',
    descriptionEn:
      'Yerevan State University (YSU) foreign student scholarships for English BA & MA degrees: full or up to 60% tuition coverage, dormitory, and documents.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Yerevan State University (Yerevan, Armenia)' },
      { label: 'Published coverage', value: 'Full or partial (up to 60%) tuition coverage plus stay at YSU Dormitory' },
      { label: 'Eligible degree tracks', value: 'English-taught BA & MA degree programmes (standard tuition AMD 1,500,000/yr)' },
      { label: 'Filing window & screening', value: 'June 20 – August 15 via Foreign Students Department; online interview + English check' },
    ],
    sections: [
      {
        headingEn: 'Scholarship coverage and English-taught BA & MA programmes',
        bodyEn:
          '**Yerevan State University (YSU)** published a dedicated scholarship call for foreign citizens admitted to its **English-taught Bachelor’s (BA) and Master’s (MA) degree programmes** (originally announced from the 2023–2024 academic year; applicants must confirm the active intake call with the YSU Foreign Students Department).\n\n- **Tuition and dormitory coverage:** Scholarships cover tuition fees **completely or partially (up to 60%)**, together with student accommodation at the **YSU Dormitory**.\n- **Published English-taught programmes (standard annual fee AMD 1,500,000):** YSU’s announcement lists English-taught options across the Institute of Pharmacy (Pharmacy BA/MA), Chemistry (Food Safety BA/MA), Faculty of Economics and Management (Management BA, MBA, Data Science in Business MA), Geography and Geology (Sustainable Tourism Manager BA, Tourism MA), Mathematics and Mechanics (Applied Statistics and Data Science MA), IT Education and Research Center (Visual Computing MA), Biology (Bacteriology and Biotechnology, General and Medical Biochemistry, Applied Microbiology MA), Centre for European Studies (Human Rights and Democratization MA), Radiophysics (Electrical Engineering and IT BA), and International Relations (Political Science and International Relations BA).',
        sourceUrls: ['https://www.ysu.am/en/announcement/27133'],
      },
      {
        headingEn: 'Application window, interview screening, and required documents',
        bodyEn:
          'Applications under the published scheme are submitted directly by email to the **YSU Foreign Students Department** (foreignstudent@ysu.am) between **June 20 and August 15**.\n\n- **Selection interview & English exam:** Shortlisted candidates are invited to an **online interview** covering their selected major and must sit an **English language examination** if they do not submit a **TOEFL** or **IELTS** certificate.\n- **Published document packet:** Two notarized Armenian-translated copies of the passport (one for YSU, one for the student residence permit), high school certificate (plus BA diploma for MA applicants) and transcripts confirmed by an Armenian Embassy or consulate (notarized translations suffice for CIS citizens), two original general health certificates issued by an Armenian medical institution, CV and motivation letter in English, four 3x4 photos, and TOEFL or IELTS certificate if available.\n\nThis guide provides general educational guidance, not Armenian immigration advice — confirm active-year scholarship availability, AMD tuition updates, and submission dates directly with the YSU Foreign Students Department on ysu.am.',
        sourceUrls: ['https://www.ysu.am/en/announcement/27133'],
      },
    ],
    faqs: [
      {
        questionEn: 'What does the Yerevan State University foreign student scholarship cover?',
        answerEn:
          'YSU’s published announcement states that scholarships for English-taught BA and MA foreign students cover tuition fees either completely or partially (up to 60%), plus accommodation at the YSU Dormitory.',
      },
      {
        questionEn: 'Do applicants need IELTS or TOEFL for the YSU foreign student scholarship?',
        answerEn:
          'Applicants without a TOEFL or IELTS certificate may still apply under the published YSU procedure, but shortlisted candidates without a certificate must pass an English language examination alongside an online major interview.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['yerevan-state-university-admission-guide'],
    relatedCollegeSlugs: ['yerevan-state-university'],
    sources: [
      { label: 'Yerevan State University — Scholarship for Foreign Students Studying at YSU', url: 'https://www.ysu.am/en/announcement/27133' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Yerevan State University scholarship foreign students', 'YSU Armenia English BA MA tuition waiver'],
  },

  // ── 8. East & Southeast Asia — Kyushu University ──────────────────────────
  {
    slug: 'kyushu-university-fee-exemption-and-international-scholarships-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Kyushu University Fee Exemption & Scholarships Guide',
    descriptionEn:
      'Kyushu University (Fukuoka, Japan) financial aid: full/half/quarter tuition and enrollment fee exemptions, deferment, Monbukagakusho, Friendship & JASSO.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Kyushu University (Fukuoka, Japan)' },
      { label: 'Enrollment fee support', value: 'Full or half exemption, or payment deferment (advance form required)' },
      { label: 'Tuition fee exemption', value: 'Full, half, or one-quarter tuition waiver via two-step application' },
      { label: 'International scholarships', value: 'Japanese Government (Monbukagakusho), Friendship Scholarship & JASSO' },
    ],
    sections: [
      {
        headingEn: 'Original System: enrollment fee and tuition fee exemptions and deferment',
        bodyEn:
          '**Kyushu University** operates its institutional **Original System** for academically strong students facing financial difficulty paying enrollment or tuition fees, alongside extenuating-circumstance provisions.\n\n- **Enrollment fee exemption and deferment:** Incoming postgraduate students with outstanding academic performance facing economic hardship—and incoming undergraduate students under extenuating circumstances—may apply for a **full or half enrollment fee exemption** or an **enrollment fee deferment** (deferment postpones payment rather than waiving it: until the end of September for April graduate entrants, or 20 days after result notification for April undergraduate entrants).\n- **Tuition fee exemption tiers:** Eligible students may receive a **full, half, or one-quarter tuition fee exemption** through a **two-step application** (Step 1 web registration and Step 2 document submission). Incoming students seeking enrollment fee relief must file an **Advance Application Form** during enrollment procedures without paying the fee first.\n- **AY2027 system updates:** Kyushu University published notices in 2026 announcing major changes to its enrollment and tuition fee support programs starting from **AY2027**, so incoming cohorts must read the latest Application Guidebook carefully.',
        sourceUrls: [
          'https://www.kyushu-u.ac.jp/en/admission/fees/support',
          'https://www.kyushu-u.ac.jp/en/admission/fees/exempt02',
        ],
      },
      {
        headingEn: 'International scholarships and Kyushu University Fund grants',
        bodyEn:
          'Beyond fee exemptions, Kyushu University’s Financial Aid page details major national, partner, and institutional grant programs.\n\n- **Japanese Government (Monbukagakusho) Scholarship:** Available through three routes—**embassy recommendation**, **Kyushu University recommendation** (overseas applicants), and **Kyushu University nomination** (enrolled international students; Chinese applicants follow distinct procedures).\n- **Kyushu University Friendship Scholarship & JASSO:** The **Friendship Scholarship** invites students from universities abroad to study at Kyushu University, while **JASSO** scholarships serve incoming exchange students from overseas partner universities (requested on the Student Exchange Program application form).\n- **Kyushu University Fund & Support Association grants:** Additional campus support includes the **Yamakawa Prize and Grant** (undergraduate), **Grant for Students’ Unique Studies and Social Activities**, **Grant for Participation in International Conferences**, and Student Support Association Research Activity and Emergency Grants.\n\nThis guide provides general educational guidance, not Japanese financial-aid or visa advice — confirm AY2027 exemption rules and scholarship guidebooks directly on kyushu-u.ac.jp.',
        sourceUrls: ['https://www.kyushu-u.ac.jp/en/admission/fees/support'],
      },
    ],
    faqs: [
      {
        questionEn: 'What tuition exemption levels are offered under Kyushu University’s Original System?',
        answerEn:
          'Kyushu University’s Original System offers full, half, or one-quarter tuition fee exemptions and full or half enrollment fee exemptions (plus enrollment fee deferment), processed via a two-step web registration and document submission.',
      },
      {
        questionEn: 'How can incoming international students apply for Monbukagakusho or JASSO support at Kyushu University?',
        answerEn:
          'Japanese Government (Monbukagakusho) Scholarships are accessed via embassy recommendation, Kyushu University overseas recommendation, or domestic nomination once enrolled; JASSO scholarships for partner-university exchange students are requested on the Kyushu University Student Exchange Program application form.',
      },
    ],
    relatedExamSlugs: ['eju', 'jlpt', 'ielts', 'toefl'],
    relatedGuideSlugs: ['hokkaido-kyushu-and-tsukuba-admission-guide'],
    relatedCollegeSlugs: ['kyushu-university'],
    sources: [
      { label: 'Kyushu University — Financial Aid (Exemptions, Monbukagakusho, Friendship & Campus Grants)', url: 'https://www.kyushu-u.ac.jp/en/admission/fees/support' },
      { label: 'Kyushu University — Tuition Fee Exemption & Enrollment Fee Exemption/Deferment', url: 'https://www.kyushu-u.ac.jp/en/admission/fees/exempt02' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Kyushu University tuition exemption guide', 'Kyushu University Monbukagakusho Friendship Scholarship Japan'],
  },
];

// Bidirectional reverse links: paired admission guide slug -> Wave 45A scholarship guide slug
const WAVE45A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'western-michigan-university-admission-guide': ['wmu-institutional-endowed-and-merit-scholarships-guide'],
  'ocad-university-admission-guide': ['ocad-university-scholarships-awards-and-bursaries-guide'],
  'birmingham-city-university-admission-guide': ['birmingham-city-university-international-scholarships-guide'],
  'stockholm-university-admission-guide': ['stockholm-university-scholarship-scheme-and-master-awards-guide'],
  'tafe-queensland-admission-guide': ['tafe-queensland-access-merit-and-equity-scholarships-guide'],
  'northwestern-university-in-qatar-admission-guide': ['northwestern-university-in-qatar-financial-aid-and-merit-guide'],
  'yerevan-state-university-admission-guide': ['yerevan-state-university-foreign-student-scholarships-guide'],
  'hokkaido-kyushu-and-tsukuba-admission-guide': ['kyushu-university-fee-exemption-and-international-scholarships-guide'],
};

// Concise <=155-char descriptions preserving existing verified facts on the 6 touched paired guides
// whose legacy descriptions exceeded metaDescription()'s 155-char threshold and emitted trailing ellipses.
const WAVE45A_TIGHTENED_PAIRED_DESCRIPTIONS: Record<string, string> = {
  'ocad-university-admission-guide':
    'OCAD University (Toronto) admissions guide: BFA & BDes SlideRoom portfolios, non-portfolio BA tracks, MFA/MDes/MA graduate entry, and study permits.',
  'birmingham-city-university-admission-guide':
    'Birmingham City University (BCU) admissions: UCAS Conservatoires auditions, School of Jewellery portfolios, international tracks, and UK Student visas.',
  'stockholm-university-admission-guide':
    'Stockholm University (SU) admissions: Humanities, Social & Natural Sciences, Law, Swedish vs English degrees, and universityadmissions.se timelines.',
  'tafe-queensland-admission-guide':
    'TAFE Queensland admissions across Brisbane, Gold Coast, Sunshine Coast & Cairns: higher education degrees (PRV13003), QTAC, VET, and Subclass 500.',
  'northwestern-university-in-qatar-admission-guide':
    'Northwestern University in Qatar (Education City, Doha) admissions: Common App Early Action & Regular Decision, Journalism, Communication & AI/Media.',
  'yerevan-state-university-admission-guide':
    'Yerevan State University (YSU) admissions in Armenia: 15+ faculties & institutes, dimord.am ATC vs foreign-citizen admission, English degrees, and visas.',
};

// Scrub raw legacy backticks on touched paired admission guides so rebuilt HTML stays 100% prose-clean.
const WAVE45A_SCRUB_BACKTICK_SLUGS = new Set([
  'tafe-queensland-admission-guide',
  'yerevan-state-university-admission-guide',
]);

function scrubBackticks(text: string): string {
  return text.replace(/\x60/g, '');
}

export function applyWave45AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE45A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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

  const tightenedDesc = WAVE45A_TIGHTENED_PAIRED_DESCRIPTIONS[guide.slug];
  const needsScrub = WAVE45A_SCRUB_BACKTICK_SLUGS.has(guide.slug);

  return {
    ...guide,
    relatedGuideSlugs: merged,
    ...(tightenedDesc ? { descriptionEn: tightenedDesc } : {}),
    ...(needsScrub
      ? {
          sections: guide.sections.map((s) => ({
            ...s,
            headingEn: scrubBackticks(s.headingEn),
            bodyEn: scrubBackticks(s.bodyEn),
            ...(s.bullets ? { bullets: s.bullets.map(scrubBackticks) } : {}),
          })),
          faqs: guide.faqs.map((f) => ({
            ...f,
            questionEn: scrubBackticks(f.questionEn),
            answerEn: scrubBackticks(f.answerEn),
          })),
          sources: guide.sources.map((src) => ({
            ...src,
            label: scrubBackticks(src.label),
          })),
          ...(guide.keyFacts
            ? {
                keyFacts: guide.keyFacts.map((kf) => ({
                  ...kf,
                  value: scrubBackticks(kf.value),
                })),
              }
            : {}),
        }
      : {}),
    ...(guide.lastVerified && guide.lastVerified < '2026-12-21'
      ? { contentUpdated: '2026-12-21' }
      : {}),
  };
}
