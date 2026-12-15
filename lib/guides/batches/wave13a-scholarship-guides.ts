import type { Guide } from '../../guides';

/**
 * Wave 13A — Canonical Single-Award Scholarship Guides across ALL 9 Peer Destinations
 * (lifts REVIEWED_AWARDS 101 -> 110 with 9/9 peer-destination balance):
 *   1. aalto-university-excellence-scholarship-guide                       [Europe — Finland]
 *   2. arden-university-postgraduate-merit-scholarship-guide               [UK & Ireland — United Kingdom]
 *   3. university-of-stirling-rak-undergraduate-merit-scholarship-guide    [Middle East — UAE]
 *   4. ontario-learn-and-stay-grant-guide                                  [Canada — Ontario]
 *   5. say-yes-buffalo-tuition-scholarship-suny-guide                      [USA — New York]
 *   6. dr-buck-nin-scholarship-te-wananga-o-aotearoa-guide                 [Australia & NZ — New Zealand]
 *   7. iist-jee-advanced-merit-tuition-waiver-scholarship-guide            [India — Kerala / Dept of Space]
 *   8. kaist-international-undergraduate-scholarship-guide                 [East & SE Asia — South Korea]
 *   9. hse-international-youth-olympiad-tuition-scholarship-guide          [Russia & CIS — Russia]
 *
 * Every hard fact, eligibility rule, award tier, and application workflow was verified
 * directly against live HTTP 200 (captcha=false) Tier-1 official institutional/government pages on 2026-12-07.
 */
export const WAVE13A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. Europe — Finland (Aalto University) ────────────────────────────────
  {
    slug: 'aalto-university-excellence-scholarship-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'Aalto University Excellence Scholarship Guide',
    descriptionEn:
      'Full 100% tuition-fee waiver rules at Aalto University in Espoo/Helsinki for non-EU/EEA/Swiss Bachelor’s and Master’s entrants, admission-form opt-in requirement, and Finnish living-cost proof.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Aalto University (Otaniemi Campus, Espoo / Greater Helsinki, Finland)' },
      { label: 'Published award scope', value: '100% full tuition-fee waiver (€12,000–€15,000/yr Bachelor’s; €15,000–€20,000/yr Master’s; living costs excluded)' },
      { label: 'Eligible cohort', value: 'Non-EU/EEA/Swiss citizens liable to pay tuition fees on English-taught Bachelor’s or Master’s programmes' },
      { label: 'Application method', value: 'Opt-in checkbox inside the Aalto admission application form during the official application window' },
    ],
    sections: [
      {
        headingEn: '100% tuition-fee waiver across Technology, Business, and Art & Architecture',
        bodyEn:
          'The **Aalto University Excellence Scholarship** is Aalto University’s competitive, merit-based tuition-fee waiver for fee-liable **non-EU/EEA/Swiss** citizens admitted to English-taught Bachelor’s and Master’s programmes across the fields of Technology, Business, Art and Architecture, and Aalto’s multidisciplinary tracks (such as Creative Sustainability, International Design Business Management, and Urban Studies and Planning).\n\nPer Aalto’s published tuition and scholarship rules (for study rights beginning on or after 1 August 2025), non-EU/EEA tuition runs **€12,000 to €15,000 per academic year** at Bachelor’s level and **€15,000 to €20,000 per academic year** at Master’s level. When awarded, the Excellence Scholarship waives **100% of the annual tuition fee**, though the number of waivers is strictly limited and individual programmes may decide not to grant scholarships in a given intake.',
        bullets: [
          'Restricted strictly to non-EU/EEA/Swiss applicants legally liable to pay Finnish tuition fees (doctoral programmes and Finnish/Swedish-taught tracks carry no tuition fee)',
          'Covers 100% of the tuition fee only — recipients must self-fund all living expenses (Aalto notes at least €800/month for student living budgets, plus Finnish Immigration Service residence-permit thresholds)',
          'Certain international joint-degree programmes (such as Erasmus Mundus consortia) operate separate tuition and scholarship rules',
        ],
        sourceUrls: [
          'https://www.aalto.fi/en/admission-services/scholarships-and-tuition-fees',
        ],
      },
      {
        headingEn: 'Mandatory admission-form checkbox & Finnish Migri residence-permit funds',
        bodyEn:
          'Aalto requires no separate essay portal for the Excellence Scholarship, but enforces a strict **one-chance opt-in rule**: you **must** select the option to apply for the scholarship directly on your online Aalto admission application form **during the official application period**. Aalto explicitly states that applicants cannot apply for the scholarship after the application window closes and cannot receive an Excellence Scholarship if they ticked "no" or left the option unselected.\n\nScholarship decisions are issued alongside the official admission results based on each programme’s academic evaluation ranking, and continued multi-year waiver retention requires normative full-time credit progression. Because the waiver covers zero living or travel costs, admitted non-EU students must still document full statutory maintenance funds to the **Finnish Immigration Service (Migri)** for their student residence permit. This guide provides general educational information, not financial or immigration advice — verify active Aalto scholarship terms and Migri income thresholds on aalto.fi and migri.fi before applying.',
        sourceUrls: [
          'https://www.aalto.fi/en/admission-services/scholarships-and-tuition-fees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I apply for the Aalto University Excellence Scholarship after receiving my admission offer?',
        answerEn:
          'No — Aalto states that the scholarship request is embedded inside the admission form and must be selected during the application period; late or post-offer scholarship requests are not accepted (aalto.fi/en/admission-services/scholarships-and-tuition-fees).',
        sourceUrls: ['https://www.aalto.fi/en/admission-services/scholarships-and-tuition-fees'],
      },
      {
        questionEn: 'Does the Aalto University Excellence Scholarship include a monthly living stipend?',
        answerEn:
          'No — the Aalto University Excellence Scholarship is a 100% tuition-fee waiver only and does not cover housing, meals, insurance, or the statutory living-fund deposit required for a Finnish student residence permit.',
        sourceUrls: ['https://www.aalto.fi/en/admission-services/scholarships-and-tuition-fees'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat'],
    relatedCollegeSlugs: ['aalto-university', 'university-of-helsinki'],
    relatedGuideSlugs: ['how-to-get-admission-in-aalto-university', 'scholarships-eu-students'],
    sources: [
      {
        label: 'Aalto University — Scholarships and Tuition Fees (Aalto University Excellence Scholarship Rules)',
        url: 'https://www.aalto.fi/en/admission-services/scholarships-and-tuition-fees',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Aalto University Excellence Scholarship guide',
      'Aalto 100% tuition fee waiver Finland',
      'Study in Finland Master scholarship non-EU',
      'Aalto University tuition fees €15000 €17000 €20000',
    ],
  },

  // ── 2. UK & Ireland — United Kingdom (Arden University) ───────────────────
  {
    slug: 'arden-university-postgraduate-merit-scholarship-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'domestic',
    titleEn: 'Arden University Postgraduate Merit Scholarship Guide',
    descriptionEn:
      'Up to £2,000 tuition-fee reduction for UK online Master’s and MBA entrants at Arden University holding a 2:1 honours degree or higher, £1,000/£250 exception tiers, and SFE Master’s Loan pairing.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Arden University (Arden House, Middlemarch Park, Coventry CV3 4FJ — UK Online Learning)' },
      { label: 'Published fee reduction', value: 'Up to £2,000 off eligible online Master’s/MBA courses priced ≥£8,500 (£1,000 on MSc Psych Conversion & MA Design Mgmt; £250 on PG Cert)' },
      { label: 'Academic requirement', value: 'UK students holding a 2:1 (Upper Second-Class) undergraduate honours degree or higher' },
      { label: 'Net fee after award', value: 'Reduces eligible online Master’s tuition to £7,500 and MBA tuition to £8,950 (intakes through April 2027)' },
    ],
    sections: [
      {
        headingEn: 'Up to £2,000 fee reduction for 2:1 honours graduates on UK online Master’s degrees',
        bodyEn:
          'The **Arden University Postgraduate Merit Scholarship** rewards UK domestic distance-learning entrants who hold a **2:1 (Upper Second-Class) undergraduate honours degree or higher** with a tuition-fee reduction of **up to £2,000** on eligible online postgraduate degrees whose standard course fee is **£8,500 or higher** (published for online intakes beginning up to April 2027).\n\nUnder Arden’s published UK Student Scholarships schedule, applying the full merit reduction brings standard eligible online **Master’s tuition down to £7,500** and standard online **MBA tuition down to £8,950**, while specific exceptions apply to conversion and short awards: **MSc Psychology (Conversion)** and **MA Design Management** carry a **£1,000** tuition reduction, and **Postgraduate Certificate (PG Cert)** entrants receive a **£250** reduction.',
        bullets: [
          'Requires UK student eligibility on an online postgraduate programme priced at £8,500 or above before discount',
          'Requires verified proof of a 2:1 or First-Class UK undergraduate honours degree (or recognised equivalent)',
          'Published alongside — and distinct from — Arden’s course-specific Arden UK Online Learning Postgraduate Award (July 2026 – April 2027) and Blended Learning Postgraduate Offer; only one Arden fee reduction applies per course',
        ],
        sourceUrls: [
          'https://arden.ac.uk/studying-with-us/fees-and-funding/uk-student-scholarships',
        ],
      },
      {
        headingEn: 'Transcript verification & pairing with Student Finance England Master’s Loans',
        bodyEn:
          'Applicants claim the Postgraduate Merit Scholarship during their direct online application on **arden.ac.uk** by uploading their final undergraduate degree certificate and transcript confirming 2:1 or First-Class standing before enrolment is finalised.\n\nBecause the reduction is deducted directly from Arden’s tuition invoice rather than paid in cash, eligible UK residents taking a full Master’s degree (not a standalone PG Cert) can still check statutory **Student Finance England** (or devolved UK nation) Postgraduate Master’s Loan eligibility — allowing a larger share of any statutory loan disbursement to support study and living costs. This summary is general educational guidance, not financial advice — verify current intake cut-offs, non-stacking terms, and statutory loan rules on arden.ac.uk and gov.uk/funding-for-postgraduate-study.',
        sourceUrls: [
          'https://arden.ac.uk/studying-with-us/fees-and-funding/uk-student-scholarships',
          'https://www.gov.uk/student-finance',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the full £2,000 Arden Postgraduate Merit Scholarship apply to MSc Psychology (Conversion)?',
        answerEn:
          'No — Arden’s scholarship footnote specifies that MSc Psychology (Conversion) and MA Design Management entrants with a 2:1 or higher receive a £1,000 tuition-fee reduction, while Postgraduate Certificate entrants receive £250 (arden.ac.uk/studying-with-us/fees-and-funding/uk-student-scholarships).',
        sourceUrls: ['https://arden.ac.uk/studying-with-us/fees-and-funding/uk-student-scholarships'],
      },
      {
        questionEn: 'Can international students use the UK Postgraduate Merit Scholarship?',
        answerEn:
          'No — the Postgraduate Merit Scholarship on arden.ac.uk/studying-with-us/fees-and-funding/uk-student-scholarships is for eligible UK online postgraduate students; international students instead check Arden’s Global Tier online offers or UK campus international offers on arden.ac.uk/international-students/scholarships-funding.',
        sourceUrls: [
          'https://arden.ac.uk/studying-with-us/fees-and-funding/uk-student-scholarships',
          'https://arden.ac.uk/international-students/scholarships-funding',
        ],
      },
    ],
    relatedExamSlugs: ['a-levels', 'btec-nationals'],
    relatedCollegeSlugs: ['arden-university', 'coventry-university'],
    relatedGuideSlugs: [
      'arden-university-coventry-admission-guide',
      'scholarships-to-study-in-the-uk-for-international-students',
    ],
    sources: [
      {
        label: 'Arden University — UK Student Scholarships (Postgraduate Merit Scholarship Tiers & Eligibility)',
        url: 'https://arden.ac.uk/studying-with-us/fees-and-funding/uk-student-scholarships',
      },
      {
        label: 'Arden University — International Student Scholarships & Regional Offers',
        url: 'https://arden.ac.uk/international-students/scholarships-funding',
      },
      {
        label: 'GOV.UK — Student Finance Overview',
        url: 'https://www.gov.uk/student-finance',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Arden University Postgraduate Merit Scholarship',
      'Arden £2000 2:1 online Masters MBA scholarship',
      'Arden University UK student scholarships',
      'Distance learning Masters scholarship UK 2:1 degree',
    ],
  },

  // ── 3. Middle East — UAE (University of Stirling, Ras Al Khaimah) ─────────
  {
    slug: 'university-of-stirling-rak-undergraduate-merit-scholarship-guide',
    category: 'scholarships',
    region: 'middle-east',
    titleEn: 'University of Stirling RAK Undergraduate Merit Scholarship Guide',
    descriptionEn:
      'First-year AED 10,000 (>90% high-school average) and AED 5,000 (75%–90% average) undergraduate tuition reductions at University of Stirling Ras Al Khaimah (RAKEZ Academic Zone), plus 5% UAE VAT budgeting.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding campus', value: 'University of Stirling, Ras Al Khaimah Campus (RAKEZ Academic Zone, UAE)' },
      { label: 'Published Year-1 tiers', value: 'AED 10,000 off Year-1 tuition for >90% final high-school average; AED 5,000 off Year-1 tuition for 75%–90% average' },
      { label: 'Base UG tuition context', value: 'Applied against AED 40,000/year base undergraduate tuition (excl. 5% UAE VAT and ancillary fees)' },
      { label: 'Assessment basis', value: 'Evaluated from certified final Grade 12 / senior-secondary examination transcripts at admission' },
    ],
    sections: [
      {
        headingEn: 'AED 10,000 and AED 5,000 first-year high-school merit tiers in Ras Al Khaimah',
        bodyEn:
          'On its official Ras Al Khaimah fee and scholarship schedule (**stir.ae/fees-scholarship**), **University of Stirling, Ras Al Khaimah** publishes a two-tier **Undergraduate Merit Scholarship** reducing **first-year tuition fees** (from the published **AED 40,000 per year** undergraduate base rate) for incoming bachelor’s students at its RAKEZ Academic Zone campus:\n\nEntrants who achieve an overall average **above 90%** in their final high-school results qualify for an **AED 10,000** scholarship on their first-year tuition fees, whereas entrants achieving a **75% to 90%** final high-school average qualify for an **AED 5,000** scholarship on their first-year tuition fees.',
        bullets: [
          'Applies strictly to Year-1 undergraduate tuition at the Ras Al Khaimah campus (Years 2–4 revert to standard annual billing unless separate continuing awards apply)',
          'Excludes mandatory non-tuition charges: AED 3,500 one-time non-refundable registration fee, AED 1,500/year examination fee, AED 1,500/year lab/software fee, and statutory 5% UAE VAT',
          'Students opting to transfer to the University of Stirling home campus in Scotland for an eligible exchange year pay UK international tuition rates during that year rather than RAK AED rates',
        ],
        sourceUrls: [
          'https://www.stir.ae/fees-scholarship',
        ],
      },
      {
        headingEn: 'Grade-conversion checks, two-instalment billing & UAE student visa planning',
        bodyEn:
          'Applicants submit certified final secondary-school mark sheets (such as CBSE/ISC, GCE A-Levels, IB Diploma, UAE Ministry of Education, or American High School transcripts) during admission to admissions@stir.ae so the admissions office can map non-percentage grading scales against the 75%–90% and >90% bands before issuing the Year-1 fee invoice.\n\nNote that Stirling RAK’s fee footnotes require international students to settle annual fees in one or two instalments prior to semester commencement, and student residence visas sponsored through RAKEZ carry separate medical, Emirates ID, and insurance charges. This guide offers general educational information, not financial or immigration advice — confirm active scholarship terms, VAT calculations, and visa fees directly on stir.ae before paying deposits.',
        sourceUrls: [
          'https://www.stir.ae/fees-scholarship',
          'https://www.stir.ae/entry-requirement',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of Stirling RAK Merit Scholarship renew automatically at AED 10,000 every year?',
        answerEn:
          'No — stir.ae/fees-scholarship explicitly defines both the AED 10,000 (>90% average) and AED 5,000 (75%–90% average) Merit Scholarship tiers as reductions on the student’s first year of undergraduate tuition fees.',
        sourceUrls: ['https://www.stir.ae/fees-scholarship'],
      },
      {
        questionEn: 'Are 5% UAE VAT and registration fees waived by the Stirling RAK Merit Scholarship?',
        answerEn:
          'No — the scholarship reduces Year-1 tuition only; the one-time AED 3,500 registration fee, annual AED 1,500 exam and AED 1,500 lab/software fees, and statutory 5% UAE VAT remain payable.',
        sourceUrls: ['https://www.stir.ae/fees-scholarship'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'a-levels'],
    relatedCollegeSlugs: ['university-of-stirling-ras-al-khaimah', 'rak-medical-and-health-sciences-university'],
    relatedGuideSlugs: [
      'university-of-stirling-ras-al-khaimah-admission-guide',
      'scholarships-for-international-students-in-the-uae',
    ],
    sources: [
      {
        label: 'University of Stirling, Ras Al Khaimah — Undergraduate & Postgraduate Fees and Merit Scholarship Tiers',
        url: 'https://www.stir.ae/fees-scholarship',
      },
      {
        label: 'University of Stirling, Ras Al Khaimah — Undergraduate Entry Requirements',
        url: 'https://www.stir.ae/entry-requirement',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'University of Stirling RAK Merit Scholarship',
      'Stirling Ras Al Khaimah AED 10000 AED 5000 scholarship',
      'RAKEZ undergraduate merit scholarship UAE',
      'Study in Ras Al Khaimah UK branch campus scholarship',
    ],
  },

  // ── 4. Canada — Ontario (Ontario Learn and Stay Grant) ────────────────────
  {
    slug: 'ontario-learn-and-stay-grant-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'domestic',
    titleEn: 'Ontario Learn and Stay Grant Guide (Nursing, Paramedic & Med Lab)',
    descriptionEn:
      'Full tuition, compulsory fees, books, and supplies funding from the Government of Ontario for domestic Nursing, Paramedic, Medical Lab & Family Medicine students in Northern, Eastern, and Southwestern Ontario, plus the 6-month-per-year service commitment.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Funding authority', value: 'Government of Ontario — Ministry of Colleges and Universities (ontario.ca/page/ontario-learn-and-stay-grant)' },
      { label: 'Expenses covered', value: 'Full tuition, compulsory ancillary fees, books, and required educational supplies/equipment' },
      { label: '2026–2027 streams', value: 'Health Human Resources (Nursing, Paramedic, Medical Lab Tech/Science across diploma, UG & grad levels) + Medical Education (Family Medicine)' },
      { label: 'Service commitment', value: 'Work at least 180 days (6 months) in the same underserved Ontario public-health region for every full study year funded (or grant converts to loan)' },
    ],
    sections: [
      {
        headingEn: 'Full tuition, fees, and books for priority healthcare programmes in Northern, Eastern & Southwestern Ontario',
        bodyEn:
          'Administered by the **Government of Ontario** (**ontario.ca/page/ontario-learn-and-stay-grant**) and highlighted across Northern Ontario colleges and universities such as **Cambrian College**, **Collège Boréal**, **Laurentian University**, and **St. Lawrence College**, the **Ontario Learn and Stay Grant** covers the full direct educational cost of **tuition, compulsory fees, books, and required supplies/equipment** for eligible domestic students entering designated healthcare programmes in underserved and growing Ontario communities.\n\nFor the **2026–2027 academic year**, Ontario operates two active streams: the **Health Human Resources** stream — funding approved diploma, undergraduate, graduate, and postgraduate programmes in **Nursing**, **Paramedic**, and **Medical Laboratory Technology / Medical Laboratory Science** — and the **Medical Education** stream supporting **Family Medicine** training.',
        bullets: [
          'Open strictly to Ontario residents who are Canadian citizens, Permanent Residents, or protected persons (international Study Permit holders are ineligible)',
          'Cannot be combined simultaneously with the BEGIN Initiative (Bridging Educational Grant in Nursing), Better Jobs Ontario, or the Skills Development Fund',
          'Can be paired with an Ontario Student Assistance Program (OSAP) application to help cover living and housing expenses not covered by Learn and Stay',
        ],
        sourceUrls: [
          'https://www.ontario.ca/page/ontario-learn-and-stay-grant',
          'https://cambriancollege.ca/admissions/paying-for-college/financial-support',
        ],
      },
      {
        headingEn: 'Mandatory 180-day regional return-of-service agreement & loan-conversion rule',
        bodyEn:
          'Unlike an unconditional merit bursary, every Ontario Learn and Stay Grant recipient signs a legally binding **Service Commitment Agreement** prior to disbursement: upon graduating, you must work in an eligible healthcare role **inside the same Ontario service region (public-health unit region in Northern, Southwestern, or Eastern Ontario) where you studied for at least 180 days (6 months) for every full year of study funded by the grant** (for example, a 2-year funded diploma requires at least 12 months of post-graduation regional service).\n\nIf a recipient withdraws or does not fulfil the post-graduation regional service commitment, **the entire grant is converted into a repayable student loan**. Because approved institution-by-programme lists and regional public-health boundaries are updated per academic cycle, check your exact college/university code and campus before enrolling. This guide provides general educational information, not financial or legal advice — read the official 2026–2027 eligible-programmes list and service agreement terms on ontario.ca/page/ontario-learn-and-stay-grant.',
        sourceUrls: [
          'https://www.ontario.ca/page/ontario-learn-and-stay-grant',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What happens if I move outside my study region right after graduating on the Ontario Learn and Stay Grant?',
        answerEn:
          'Under ontario.ca/page/ontario-learn-and-stay-grant, failing to complete the mandatory service commitment — at least 180 days (6 months) of employment in the same Ontario service region per full year funded — converts the grant into a repayable loan.',
        sourceUrls: ['https://www.ontario.ca/page/ontario-learn-and-stay-grant'],
      },
      {
        questionEn: 'Can international students studying Nursing in Sudbury or Kingston receive the Ontario Learn and Stay Grant?',
        answerEn:
          'No — applicants must be Ontario residents holding Canadian citizenship, Permanent Resident status, or protected-person status under Canadian law.',
        sourceUrls: ['https://www.ontario.ca/page/ontario-learn-and-stay-grant'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['cambrian-college', 'college-boreal', 'laurentian-university', 'st-lawrence-college'],
    relatedGuideSlugs: [
      'cambrian-college-sudbury-admission-guide',
      'college-boreal-sudbury-admission-guide',
      'studying-in-ontario-guide',
    ],
    sources: [
      {
        label: 'Government of Ontario — Ontario Learn and Stay Grant (2026–2027 Streams, Eligibility & 180-Day Service Commitment)',
        url: 'https://www.ontario.ca/page/ontario-learn-and-stay-grant',
      },
      {
        label: 'Cambrian College (Sudbury) — Paying for College: OSAP & Ontario Learn and Stay Grant',
        url: 'https://cambriancollege.ca/admissions/paying-for-college/financial-support',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Ontario Learn and Stay Grant 2026-2027',
      'Free nursing tuition Northern Ontario Sudbury Kingston',
      'Ontario Learn and Stay Grant 180 days service commitment',
      'Paramedic Medical Lab Tech grant Ontario',
    ],
  },

  // ── 5. USA — New York (Say Yes Buffalo Tuition Scholarship) ───────────────
  {
    slug: 'say-yes-buffalo-tuition-scholarship-suny-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'domestic',
    titleEn: 'Say Yes Buffalo Tuition Scholarship Guide (SUNY & Partner Colleges)',
    descriptionEn:
      'Last-dollar tuition coverage (65% to 100% by Buffalo Public/Charter school entry grade), automatic McKinney-Vento/refugee/foster-care eligibility, and December 1 / February 15 FAFSA + TAP deadlines at SUNY Buffalo State and SUNY Erie.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Sponsoring programme', value: 'Say Yes Buffalo (administered on campus at SUNY Buffalo State, SUNY Erie, University at Buffalo & partner colleges)' },
      { label: 'Award structure', value: 'Last-dollar tuition award covering 65%–100% of remaining tuition after Pell/FAFSA, NYS TAP & institutional grants (excludes housing, meals & books)' },
      { label: 'Grade-entry scale', value: '100% (Kindergarten entry), 95% (Grades 1–3), 80% (Grades 4–6), or 65% (Grades 7–9 continuous through Grade 12)' },
      { label: 'Annual aid deadlines', value: 'FAFSA + NYS TAP + verification completed by December 1 (Fall) or February 15 (Spring)' },
    ],
    sections: [
      {
        headingEn: 'Last-dollar tuition tiers (65%–100%) for Buffalo Public and Charter high-school graduates',
        bodyEn:
          'Published across **SUNY Buffalo State University’s** Financial Aid Office (**financialaid.buffalostate.edu/say-yes**) and applied across Western New York public higher education (including **SUNY Buffalo State**, **SUNY Erie Community College**, and the **University at Buffalo**), the **Say Yes Buffalo Tuition Scholarship** is a **last-dollar tuition award** for **City of Buffalo residents** who graduate from a **Buffalo Public or Buffalo Charter high school** after continuous enrolment through at least Grades 9–12 and enrol full-time at a Say Yes partner college within one year of high-school graduation.\n\nAfter all federal (**FAFSA / Pell**), New York State (**TAP**), and institutional grants are deducted from the tuition portion of the bill, Say Yes Buffalo covers a tiered percentage of any remaining **tuition** balance based on the grade in which the student began continuous Buffalo Public/Charter enrolment: **100%** for Kindergarten entry, **95%** for Grades 1–3, **80%** for Grades 4–6, and **65%** for Grades 7–9 (with automatic continuous-year exemptions documented for students holding **McKinney-Vento** status, **USCIS Form I-94 refugee / eligible non-citizen** status, documented **foster-care / ward-of-court** placement, or graduates of the **Buffalo Public School Adult Education College Career Institute [CCI]**).',
        bullets: [
          'Covers the tuition component only — books, supplies, mandatory non-tuition fees, residence halls, and meal plans are excluded (though maximum-need recipients may be considered for a separate Say Yes Opportunity Grant)',
          'Recipients receiving Say Yes tuition coverage generally do not simultaneously qualify for New York’s last-dollar Excelsior Scholarship',
        ],
        sourceUrls: [
          'https://financialaid.buffalostate.edu/say-yes',
          'https://financialaid.buffalostate.edu/scholarships',
        ],
      },
      {
        headingEn: 'Mandatory FAFSA + NYS TAP filing & December 1 / February 15 verification deadlines',
        bodyEn:
          'To activate and retain Say Yes Buffalo each academic year, students must enrol **full-time** within one year of high-school graduation, file both the federal **FAFSA** and New York State **TAP** application annually, maintain federal and state Satisfactory Academic Progress (SAP), and complete all financial-aid verification paperwork by **December 1 for Fall semesters** and **February 15 for Spring semesters**.\n\nBecause Say Yes calculates last-dollar awards only after federal and state grants post to your student account, missing a FAFSA or HESC TAP verification request delays or voids the tuition credit. This overview is general educational guidance, not financial advice — verify partner-college private vs SUNY tuition rules and active deadlines on financialaid.buffalostate.edu/say-yes and sayyesbuffalo.org.',
        sourceUrls: [
          'https://financialaid.buffalostate.edu/say-yes',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the Say Yes Buffalo Tuition Scholarship pay for dorm housing or meal plans at SUNY Buffalo State?',
        answerEn:
          'No — financialaid.buffalostate.edu/say-yes states that Say Yes covers remaining tuition charges only after other grants are applied; housing, meal plans, and books/supplies are not covered by the Tuition Scholarship.',
        sourceUrls: ['https://financialaid.buffalostate.edu/say-yes'],
      },
      {
        questionEn: 'Can refugee students in Buffalo qualify without four consecutive years in Buffalo public high schools?',
        answerEn:
          'Yes — with proper documentation, City of Buffalo graduates holding refugee status on a USCIS Arrival-Departure Record (Form I-94) (as well as McKinney-Vento, foster-care/ward-of-court, or Adult Education CCI completers) are automatically deemed eligible regardless of consecutive years completed (financialaid.buffalostate.edu/say-yes).',
        sourceUrls: ['https://financialaid.buffalostate.edu/say-yes'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ged'],
    relatedCollegeSlugs: ['buffalo-state-university', 'suny-erie-community-college', 'university-at-buffalo'],
    relatedGuideSlugs: [
      'suny-buffalo-state-university-admission-guide',
      'suny-erie-community-college-buffalo-admission-guide',
    ],
    sources: [
      {
        label: 'SUNY Buffalo State University Financial Aid Office — Say Yes Buffalo Tuition Scholarship Eligibility, Grade Tiers & Deadlines',
        url: 'https://financialaid.buffalostate.edu/say-yes',
      },
      {
        label: 'SUNY Buffalo State University — Scholarships & CAPS Portal Overview',
        url: 'https://financialaid.buffalostate.edu/scholarships',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Say Yes Buffalo Tuition Scholarship SUNY',
      'Say Yes Buffalo grade entry percentage table',
      'Buffalo Public Charter school free SUNY tuition',
      'SUNY Buffalo State SUNY Erie Say Yes deadline',
    ],
  },

  // ── 6. Australia & New Zealand — New Zealand (Te Wānanga o Aotearoa) ──────
  {
    slug: 'dr-buck-nin-scholarship-te-wananga-o-aotearoa-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'domestic',
    titleEn: 'Dr Buck Nin Scholarship (Te Wānanga o Aotearoa) Guide',
    descriptionEn:
      'NZD 5,000 Te Kōpuretanga contemporary Māori arts scholarship at Te Wānanga o Aotearoa: diploma, degree, and postgraduate eligibility, portfolio & two-referee dossier, and 50%/50% instalment rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Te Wānanga o Aotearoa — Te Kōpuretanga Scholarships (Hamilton & nationwide campuses, New Zealand)' },
      { label: 'Published award value', value: 'NZD 5,000 total (paid in two 50% instalments: 50% upon selection and 50% after progress report)' },
      { label: 'Eligible study field', value: 'Currently enrolled tauira of Māori descent studying a diploma, degree, or postgraduate programme in contemporary Māori arts' },
      { label: 'Core selection dossier', value: 'Kaupapa & Dr Buck Nin statement, contemporary Māori art portfolio (photos/images), and two community/academic references' },
    ],
    sections: [
      {
        headingEn: 'NZD 5,000 Te Kōpuretanga award honouring educator and artist Dr Buck Nin',
        bodyEn:
          'Administered under **Te Wānanga o Aotearoa’s Te Kōpuretanga Scholarships** programme (**twoa.ac.nz/nga-tauira/te-kopuretanga-scholarships**), the **Dr Buck Nin Scholarship** awards **NZD 5,000** in recognition of educator and contemporary Māori-Chinese artist Dr Buck Nin, who played a foundational role in securing statutory tertiary status for Te Wānanga o Aotearoa.\n\nThe scholarship supports currently enrolled Te Wānanga o Aotearoa **tauira of Māori descent** studying at **diploma, Bachelor’s degree (such as Maunga Kura Toi — Bachelor of Māori Art in Raranga or Rauangi), or postgraduate level** in the field of **contemporary Māori arts** who demonstrate an active commitment to advancing contemporary Māori art knowledge within their communities, whānau, hapū, or iwi.',
        bullets: [
          'Must already be an accepted, currently enrolled tauira of Te Wānanga o Aotearoa (domestic enrolment rules apply)',
          'Paid in two equal instalments: 50% (NZD 2,500) upon selection and the remaining 50% (NZD 2,500) upon submitting a satisfactory progress report by the advertised date',
        ],
        sourceUrls: [
          'https://www.twoa.ac.nz/nga-tauira/te-kopuretanga-scholarships',
          'https://www.twoa.ac.nz/nga-akoranga/degrees',
        ],
      },
      {
        headingEn: 'Portfolio, Dr Buck Nin Kaupapa statement, two references & StudyLink coordination',
        bodyEn:
          'Selection committees evaluate four specific dossier elements listed on twoa.ac.nz: (1) verified eligibility and the applicant’s understanding of the **Scholarship Kaupapa** as it relates to their artistic journey, (2) a **written statement** engaging with Dr Buck Nin’s artistic/educational legacy and how the applicant will advance contemporary Māori arts, (3) a **visual portfolio** (photographs or images illustrating quality examples and artistic development), and (4) feedback from **two referees** attesting to community/whānau/hapū/iwi arts commitment.\n\nRecipients must remain continuously enrolled and submit requested progress reports to receive the second instalment. Because Te Kōpuretanga scholarships are competitive and not automatic, domestic degree students commonly plan core tuition and living budgets alongside **StudyLink** Student Loans or Allowances. This guide is general educational information, not financial advice — check annual opening dates and full Te Kōpuretanga terms on twoa.ac.nz before applying.',
        sourceUrls: [
          'https://www.twoa.ac.nz/nga-tauira/te-kopuretanga-scholarships',
          'https://www.twoa.ac.nz/nga-tauira/fees-financial-support',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is the NZD 5,000 Dr Buck Nin Scholarship paid as a single lump sum at the start of the year?',
        answerEn:
          'No — Te Wānanga o Aotearoa pays 50% upon selection and the remaining 50% only after receiving the recipient’s required progress report by the advertised deadline (twoa.ac.nz/nga-tauira/te-kopuretanga-scholarships).',
        sourceUrls: ['https://www.twoa.ac.nz/nga-tauira/te-kopuretanga-scholarships'],
      },
      {
        questionEn: 'Which programmes at Te Wānanga o Aotearoa align with the Dr Buck Nin Scholarship?',
        answerEn:
          'Tauira must be enrolled at diploma, degree (such as Maunga Kura Toi — Bachelor of Māori Art), or postgraduate level in the field of contemporary Māori arts and meet all eligibility criteria on twoa.ac.nz.',
        sourceUrls: [
          'https://www.twoa.ac.nz/nga-tauira/te-kopuretanga-scholarships',
          'https://www.twoa.ac.nz/nga-akoranga/degrees',
        ],
      },
    ],
    relatedExamSlugs: ['ncea-ue'],
    relatedCollegeSlugs: ['te-wananga-o-aotearoa', 'university-of-waikato'],
    relatedGuideSlugs: [
      'te-wananga-o-aotearoa-hamilton-admission-guide',
      'scholarships-to-study-in-new-zealand',
    ],
    sources: [
      {
        label: 'Te Wānanga o Aotearoa — Te Kōpuretanga Scholarships (Dr Buck Nin Scholarship NZD 5,000 Criteria & Instalments)',
        url: 'https://www.twoa.ac.nz/nga-tauira/te-kopuretanga-scholarships',
      },
      {
        label: 'Te Wānanga o Aotearoa — NZQF Levels 7–9 Degrees (Maunga Kura Toi & Postgraduate Degrees)',
        url: 'https://www.twoa.ac.nz/nga-akoranga/degrees',
      },
      {
        label: 'Te Wānanga o Aotearoa — Fees & Financial Support',
        url: 'https://www.twoa.ac.nz/nga-tauira/fees-financial-support',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Dr Buck Nin Scholarship Te Wānanga o Aotearoa',
      'Te Kōpuretanga Scholarships NZD 5000 Māori arts',
      'Maunga Kura Toi Bachelor of Māori Art scholarship',
      'Contemporary Māori arts tertiary scholarship New Zealand',
    ],
  },

  // ── 7. India — Kerala / Department of Space (IIST Thiruvananthapuram) ─────
  {
    slug: 'iist-jee-advanced-merit-tuition-waiver-scholarship-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'IIST JEE Advanced Merit Fee Waiver Scholarship Guide',
    descriptionEn:
      'Indian Institute of Space Science and Technology (IIST Thiruvananthapuram) undergraduate merit scholarships: full fee waiver for the top 5 JEE Advanced AIR ≤ 1000 entrants (9.0 CGPA renewal) and 50% semester tuition waiver for 9.0+ CGPA.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institute', value: 'Indian Institute of Space Science and Technology (IIST), Valiamala, Thiruvananthapuram (Dept. of Space, Govt. of India)' },
      { label: 'Scheme A (Entry AIR ≤ 1000)', value: 'Full Year-1 fee waiver for the top 5 admitted B.Tech./Dual Degree students with JEE (Advanced) AIR ≤ 1000 (9.0+ CGPA annual renewal)' },
      { label: 'Scheme B (Semester 9.0+ CGPA)', value: '50% next-semester tuition-fee waiver for students scoring ≥9.0/10.0 semester CGPA (capped at 10% of admitted cohort per programme)' },
      { label: 'Statutory income waivers', value: 'Separate full tuition waiver for SC/ST/PwD & <₹1 Lakh parental income; two-thirds waiver (₹20,850/sem vs ₹62,500/sem) for ₹1–5 Lakh income' },
    ],
    sections: [
      {
        headingEn: 'Top-5 JEE Advanced AIR ≤ 1000 full fee waiver & 9.0-CGPA semester tuition waivers',
        bodyEn:
          'On its official Undergraduate Financial Assistance portal (**iist.ac.in/admission/undergraduate-admissions-financial-assistance**), the **Indian Institute of Space Science and Technology (IIST)** in Thiruvananthapuram publishes two performance-based **Undergraduate & Dual Degree Merit Scholarships** for students admitted to its 4-year B.Tech. (Aerospace, ECE Avionics, CSE Data Science) and 5-year Engineering Physics Dual Degree cohorts:\n\nUnder **Merit Scholarship A**, the **top 5 students** admitted in the 2026–27 cycle who secure a **JEE (Advanced) All India Rank (AIR) up to 1000** receive a **full fee waiver for the first year**, renewable for each subsequent year strictly by maintaining a **CGPA of 9.0 or above (on a 10-point scale)** at the end of each academic year. Under **Merit Scholarship B**, admitted UG/Dual Degree students who achieve a **CGPA of 9.0 or higher in any given semester** receive a **50% tuition-fee waiver in the following semester**, capped at **10% of the admitted student strength in each programme**.',
        bullets: [
          'Evaluated automatically from official JEE (Advanced) AIR at IIST counselling (Scheme A) and end-of-semester IIST grade sheets (Scheme B)',
          'Standard un-waived IIST semester fee is ₹62,500 tuition (₹67,950 total semester fee + ₹23,750 hostel & 5-month mess advance, plus ₹9,000 one-time fees)',
        ],
        sourceUrls: [
          'https://www.iist.ac.in/admission/undergraduate-admissions-financial-assistance',
          'https://www.iist.ac.in/admission/undergraduate-admissions-fee-structure',
        ],
      },
      {
        headingEn: 'Parental-income & SC/ST/PwD statutory tuition waivers alongside merit awards',
        bodyEn:
          'Even for admitted students outside the AIR ≤ 1000 or 9.0-CGPA merit caps, IIST’s official Undergraduate Fee Structure (**iist.ac.in/admission/undergraduate-admissions-fee-structure**) enforces statutory tuition-fee waivers matching national technical-institute norms upon annual verification of parental income certificates: **SC, ST, and PwD** students — as well as **UR, EWS, and OBC-NCL** students whose parental annual income is **below ₹1.0 Lakh** — pay **NIL tuition fee** (paying only non-tuition semester, hostel, and mess charges), while UR/EWS/OBC-NCL students with parental annual income between **₹1.0 Lakh and ₹5.0 Lakh** pay a reduced **₹20,850 per semester** tuition fee instead of ₹62,500.\n\nRemember that neither a fee waiver nor admission to IIST constitutes a guaranteed ISRO employment offer (post-graduation ISRO/DoS absorption remains strictly subject to Department of Space vacancies and minimum CGPA rules). This guide provides general educational information, not financial advice — verify active 2026–27 fee circulars and income-certificate formats directly on iist.ac.in.',
        sourceUrls: [
          'https://www.iist.ac.in/admission/undergraduate-admissions-fee-structure',
          'https://www.iist.ac.in/admission/undergraduate-admissions-financial-assistance',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What CGPA is required to keep IIST’s full fee waiver after Year 1 under the JEE Advanced AIR ≤ 1000 merit scheme?',
        answerEn:
          'Top-5 JEE (Advanced) AIR ≤ 1000 recipients must maintain a CGPA of 9.0 or above out of 10.0 at the end of each academic year to retain the full fee waiver for the subsequent year (iist.ac.in/admission/undergraduate-admissions-financial-assistance).',
        sourceUrls: ['https://www.iist.ac.in/admission/undergraduate-admissions-financial-assistance'],
      },
      {
        questionEn: 'How many students per branch can receive the 50% next-semester tuition waiver for scoring 9.0+ CGPA?',
        answerEn:
          'IIST caps the 50% next-semester tuition-fee waiver (Merit Scholarship B for semester CGPA ≥ 9.0/10.0) at 10% of the admitted students in each undergraduate/dual-degree programme.',
        sourceUrls: ['https://www.iist.ac.in/admission/undergraduate-admissions-financial-assistance'],
      },
    ],
    relatedExamSlugs: ['jee-advanced'],
    relatedCollegeSlugs: ['iist-thiruvananthapuram', 'university-of-kerala'],
    relatedGuideSlugs: [
      'iist-thiruvananthapuram-admission-guide',
      'university-of-kerala-thiruvananthapuram-admission-guide',
      'dr-n-r-madhava-menon-doctoral-scholarship-nlsiu-guide',
    ],
    sources: [
      {
        label: 'IIST Thiruvananthapuram — Undergraduate Merit Scholarships (AIR ≤ 1000 Top-5 Waiver & 9.0 CGPA 50% Tuition Waiver)',
        url: 'https://www.iist.ac.in/admission/undergraduate-admissions-financial-assistance',
      },
      {
        label: 'IIST Thiruvananthapuram — Undergraduate Fee Structure & Parental-Income Tuition Waiver Table',
        url: 'https://www.iist.ac.in/admission/undergraduate-admissions-fee-structure',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'IIST Thiruvananthapuram merit scholarship JEE Advanced',
      'IIST AIR 1000 full fee waiver 9.0 CGPA',
      'IIST BTech fee structure tuition waiver income slab',
      'Department of Space IIST financial assistance',
    ],
  },

  // ── 8. East & Southeast Asia — South Korea (KAIST) ────────────────────────
  {
    slug: 'kaist-international-undergraduate-scholarship-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'KAIST International Undergraduate Scholarship Guide',
    descriptionEn:
      'KAIST Scholarship for admitted international undergraduate students in Daejeon: 8-semester full tuition exemption, KRW 350,000 monthly stipend, medical health insurance, Statement of Financial Resources checkbox, and 2.7/4.3 GPA renewal.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Korea Advanced Institute of Science and Technology (KAIST — Daejeon, South Korea)' },
      { label: 'Published benefits', value: 'Full tuition exemption for 8 semesters + KRW 350,000/month living-expenses stipend + medical health insurance' },
      { label: 'Continuing GPA floor', value: 'Maintain cumulative GPA over 2.7 out of 4.3 at KAIST after freshman year' },
      { label: 'How to apply', value: 'No separate portal — check “KAIST scholarship” on the Statement of Financial Resources inside the admission form' },
    ],
    sections: [
      {
        headingEn: '8-semester full tuition exemption, KRW 350,000 monthly stipend & medical insurance',
        bodyEn:
          'Published on KAIST’s official International Undergraduate Admissions portal (**admission.kaist.ac.kr/intl-undergraduate/support/scholarships/kaist**), the **KAIST Scholarship** is KAIST’s flagship institutional award for foreign-nationality degree entrants admitted through International Student Undergraduate Admission at its Daejeon campus.\n\nSelected recipients receive three core subsidies: **full tuition-fee exemption for 8 semesters**, a **monthly living-expenses stipend of KRW 350,000 per month**, and **Medical Health Insurance** support — retained after freshman year by maintaining a **GPA above 2.7 on KAIST’s 4.3 grading scale**.',
        bullets: [
          'Covers the standard 8-semester bachelor’s duration across KAIST’s English-taught undeclared-entry science, engineering, computing, and business majors',
          'KRW 350,000/month supplements campus dormitory and cafeteria expenses but does not cover airfare, initial relocation, or all personal living expenses in Daejeon',
          'Mandatory South Korean National Health Insurance Service (NHIS) rules also apply to D-2 student-visa holders residing in Korea',
        ],
        sourceUrls: [
          'https://admission.kaist.ac.kr/intl-undergraduate/support/scholarships/kaist',
          'https://admission.kaist.ac.kr/intl-undergraduate',
        ],
      },
      {
        headingEn: 'Single checkbox on the Statement of Financial Resources & D-2 visa planning',
        bodyEn:
          'KAIST operates **no separate scholarship application form or post-offer deadline**: during the online undergraduate admission window, applicants simply tick **"KAIST scholarship"** on the **Statement of Financial Resources** section of the online admission application. All applications are reviewed during holistic admissions screening, and selected admittees receive the KAIST Scholarship entitlement alongside their admission offer.\n\nBefore accepting an offer and applying for a Korean **D-2-2 Student Visa**, verify any gap between the KRW 350,000 monthly stipend and total Daejeon living/NHIS costs, as well as exact GPA probation terms if your GPA dips to or below 2.7/4.3 after Year 1. This guide provides general educational information, not financial or immigration advice — confirm active terms on admission.kaist.ac.kr and Korean embassy/HiKorea portals.',
        sourceUrls: [
          'https://admission.kaist.ac.kr/intl-undergraduate/support/scholarships/kaist',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is there a separate essay or portal for the KAIST International Undergraduate Scholarship?',
        answerEn:
          'No — admission.kaist.ac.kr states there is no separate process: applicants simply check “KAIST scholarship” on the Statement of Financial Resources section of the online undergraduate admission form.',
        sourceUrls: ['https://admission.kaist.ac.kr/intl-undergraduate/support/scholarships/kaist'],
      },
      {
        questionEn: 'What GPA must I maintain at KAIST to keep the 8-semester tuition exemption and KRW 350,000 monthly stipend?',
        answerEn:
          'Recipients must maintain a GPA over 2.7 out of 4.3 at KAIST after their freshman year (admission.kaist.ac.kr/intl-undergraduate/support/scholarships/kaist).',
        sourceUrls: ['https://admission.kaist.ac.kr/intl-undergraduate/support/scholarships/kaist'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'international-baccalaureate', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['kaist'],
    relatedGuideSlugs: [
      'kaist-admission-guide',
      'scholarships-for-international-students-in-south-korea',
    ],
    sources: [
      {
        label: 'KAIST International Undergraduate Admissions — KAIST Scholarship (8-Semester Tuition Exemption, KRW 350,000/Month & 2.7/4.3 GPA Rule)',
        url: 'https://admission.kaist.ac.kr/intl-undergraduate/support/scholarships/kaist',
      },
      {
        label: 'KAIST — International Undergraduate Admissions Portal',
        url: 'https://admission.kaist.ac.kr/intl-undergraduate',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'KAIST International Undergraduate Scholarship',
      'KAIST 8 semesters tuition exemption 350000 KRW',
      'KAIST Statement of Financial Resources scholarship checkbox',
      'Study in South Korea full tuition STEM scholarship KAIST',
    ],
  },

  // ── 9. Russia & CIS — Russia (HSE International Youth Olympiad / MOM) ─────
  {
    slug: 'hse-international-youth-olympiad-tuition-scholarship-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'international',
    titleEn: 'HSE International Youth Olympiad (MOM) Scholarship Guide',
    descriptionEn:
      'Full 100% tuition-free Russian state-quota seats and partial HSE University tuition waivers through the HSE International Youth Olympiad (MOM): under-25 foreign-citizen eligibility, up to 7 of 17 subject tracks, and Sodruzhestvo registration.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Organising university', value: 'HSE University (Moscow, St. Petersburg, Nizhny Novgorod, Perm & HSE Online campuses, Russia)' },
      { label: 'Award benefits', value: '100% tuition-free Russian Government scholarship (budget) undergraduate seats for Winners + partial HSE tuition waivers for Prize-Winners' },
      { label: 'Eligible participants', value: 'Foreign citizens & stateless persons aged under 25 (Grades 10–11 / 11–12 pupils, vocational SPO students & secondary graduates)' },
      { label: 'Subject tracks & registration', value: 'Choose up to 7 of 17 subject tracks; register via Sodruzhestvo & olymp.hse.ru/inter/ (autumn testing, December–February results)' },
    ],
    sections: [
      {
        headingEn: '100% tuition-free Bachelor’s admission across 17 subject tracks and 5 HSE campuses',
        bodyEn:
          'Conducted annually by **HSE University** (**olymp.hse.ru/inter/** and **admissions.hse.ru/en/undergraduate-apply/**), the **HSE International Youth Olympiad (MOM — Международная олимпиада молодёжи)** is a dedicated international academic competition granting **100% tuition-free (state-funded quota)** and **partial tuition-waiver** undergraduate seats across HSE’s **100+ Bachelor’s programmes** in **Moscow** (55+ Russian- and English-taught tracks), **St. Petersburg**, **Nizhny Novgorod**, **Perm**, and **HSE Online**.\n\nParticipation is open free of charge to **foreign citizens and stateless persons under age 25** — including final-two-year secondary pupils (Grades 10–11 or 11–12), vocational college (SPO) students, and secondary-school graduates living outside or inside Russia (Russian citizens instead enter HSE’s separate Vysshaya Proba Olympiad). Candidates may compete in **up to 7 out of 17 Olympiad directions**: IT, Mathematics, Economics, Biology, Law, International Relations, Foreign Languages & Intercultural Communication, Psychology, Design, Journalism, Media Communications, Advertising & PR, Oriental Studies, History, World Literature, Social Sciences, and Philosophy & Logic.',
        bullets: [
          'Design, Journalism, and Media Communications run a two-stage competition format (creative/project + test), whereas most STEM and social-science tracks run a proctored single-stage sitting',
          'Note on test language: olymp.hse.ru/en/inter/ highlights when specific MOM cycles conduct tasks in Russian only — always check whether your chosen year’s paper offers English tasks or requires Russian before registering',
        ],
        sourceUrls: [
          'https://olymp.hse.ru/inter/',
          'https://olymp.hse.ru/en/inter/',
          'https://admissions.hse.ru/en/undergraduate-apply/',
        ],
      },
      {
        headingEn: 'Sodruzhestvo registration, February–March winner dossier & MVD visa steps',
        bodyEn:
          'Under HSE’s published undergraduate admissions workflow (**admissions.hse.ru/en/undergraduate-apply/**), international applicants register on the **Sodruzhestvo** platform and select their desired educational programme(s) and Olympiad stages (with MOM-2027 registration running September–October / winter windows, sittings in late November–December or January–February depending on track, results announced by December/February, and winner document collection closing in February–March ahead of the **1 September** academic year).\n\nEven on a 100% tuition-free state-scholarship seat, admitted foreign students must budget independently for Moscow or regional dormitory/private rent, flights, mandatory Russian medical insurance, notarised Russian translations and apostille/legalisation (plus Glavexcenter recognition where required), and MVD student visa registration. This guide provides general educational information, not financial or immigration advice — verify active Olympiad schedules, task languages, and quota document rules on olymp.hse.ru/inter/ and admissions.hse.ru.',
        sourceUrls: [
          'https://admissions.hse.ru/en/undergraduate-apply/',
          'https://olymp.hse.ru/inter/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can Russian citizens apply for tuition-free seats through the HSE International Youth Olympiad (MOM)?',
        answerEn:
          'No — MOM is restricted to foreign citizens and stateless persons under age 25 (whether residing abroad or in Russia); Russian citizens living in Russia or abroad are directed to the separate Vysshaya Proba Olympiad (olymp.hse.ru/inter/).',
        sourceUrls: ['https://olymp.hse.ru/inter/'],
      },
      {
        questionEn: 'Are HSE International Youth Olympiad tasks always available in English?',
        answerEn:
          'Not in every cycle — olymp.hse.ru/en/inter/ explicitly notes cycles in which the International Youth Olympiad is conducted in Russian only, even though winners can apply their diploma toward eligible English- or Russian-taught HSE Bachelor’s programmes; check the active cycle language notice before registering.',
        sourceUrls: [
          'https://olymp.hse.ru/en/inter/',
          'https://admissions.hse.ru/en/undergraduate-apply/',
        ],
      },
    ],
    relatedExamSlugs: ['torfl', 'ielts', 'toefl', 'sat'],
    relatedCollegeSlugs: ['higher-school-of-economics'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-hse-university',
      'scholarships-for-international-students-in-russia',
    ],
    sources: [
      {
        label: 'HSE University — International Undergraduate Admissions (Tuition-Free Olympiad Tracks & Sodruzhestvo Timeline)',
        url: 'https://admissions.hse.ru/en/undergraduate-apply/',
      },
      {
        label: 'HSE University — International Youth Olympiad (MOM-2027) Official Rules, 17 Tracks & Under-25 Eligibility',
        url: 'https://olymp.hse.ru/inter/',
      },
      {
        label: 'HSE University — International Olympiad English Notice (Cycle Language Advisory)',
        url: 'https://olymp.hse.ru/en/inter/',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'HSE International Youth Olympiad MOM scholarship',
      'HSE University Moscow 100% tuition-free scholarship',
      'Sodruzhestvo HSE Olympiad foreign students under 25',
      'Study in Russia full tuition waiver Bachelor HSE',
    ],
  },
];
