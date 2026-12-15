import type { Guide } from '../../guides';

/**
 * Wave 14A — Canonical Single-Award Scholarship Guides across ALL 9 Peer Destinations
 * (lifts REVIEWED_AWARDS 110 -> 119 with 9/9 peer-destination balance):
 *   1. bath-spa-hall-commonwealth-scholarship-guide                         [UK & Ireland — United Kingdom]
 *   2. ehl-foundation-partial-scholarships-honorary-loans-guide             [Europe — Switzerland]
 *   3. fraser-international-college-future-leader-scholarship-guide         [Canada — British Columbia]
 *   4. dunwoody-pathways-to-careers-p2c-scholarship-guide                   [USA — Minnesota]
 *   5. griffith-college-domestic-scholarship-guide                          [Australia & NZ — Australia]
 *   6. aus-presidents-scholarship-sharjah-guide                             [Middle East — UAE]
 *   7. ntu-opportunity-grant-nog-singapore-guide                            [East & SE Asia — Singapore]
 *   8. hse-international-olympiad-masters-scholarship-guide                 [Russia & CIS — Russia]
 *   9. manipal-university-jaipur-dr-tma-pai-merit-scholarship-guide         [India — Rajasthan]
 *
 * Every hard fact, eligibility rule, award tier, deadline, and application workflow was verified
 * directly against live HTTP 200 (captcha=false) Tier-1 official institutional pages on 2026-12-13.
 */
export const WAVE14A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Bath Spa University ─────────────────────────────────
  {
    slug: 'bath-spa-hall-commonwealth-scholarship-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'The Hall Commonwealth Scholarship at Bath Spa University Guide',
    descriptionEn:
      'Donor-funded £9,500 undergraduate and £3,000 postgraduate awards at Bath Spa University for enrolled Commonwealth international students, campus rules, and October–November selection.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Bath Spa University (supported by donors Godfrey and Sue Hall)' },
      { label: 'Published award value', value: 'One undergraduate award of £9,500 and one postgraduate award of £3,000 over the course of the degree (2026/27 cycle)' },
      { label: 'Eligible cohort', value: 'International students aged 18+ whose main place of residence is an international Commonwealth country (UK Home students ineligible)' },
      { label: 'Application window', value: 'October–November post-enrolment cycle for September-intake Year 1 students at Newton Park, Sion Hill, Locksbrook or Corsham Court' },
    ],
    sections: [
      {
        headingEn: 'Two donor-supported awards for international Commonwealth residents in Bath',
        bodyEn:
          '**The Hall Commonwealth Scholarship** at **Bath Spa University**, supported by donors Godfrey and Sue Hall, provides degree-long financial assistance to up to **two** international students from Commonwealth countries outside the United Kingdom. For the published **2026/27 academic year**, Bath Spa expects to grant **one undergraduate scholarship valued at £9,500** and **one postgraduate scholarship valued at £3,000**, distributed across the recipient’s degree.\n\nEligibility is strictly bounded by both residency and campus location. Applicants must be **aged 18 or older**, classified as international students whose main home residence (outside term-time UK study) lies in an **international Commonwealth country**, and **fully enrolled in Year 1** of a September-intake undergraduate or postgraduate degree at **Newton Park, Sion Hill, Locksbrook or Corsham Court**. UK Home students, distance learners, exchange students, and students registered at Bath Spa’s London or Educational Partner institutes are explicitly excluded.',
        bullets: [
          'Two awards expected per cycle: one undergraduate (£9,500 total across the degree) and one postgraduate (£3,000 total)',
          'Applies strictly to direct Bath-area campuses (Newton Park, Sion Hill, Locksbrook, Corsham Court) — partner-college and distance-learning enrolments are ineligible',
          'Because selection occurs after enrolment in October–November, incoming students must still fund their initial tuition deposit and UKVI Student visa maintenance proof upfront',
        ],
        sourceUrls: [
          'https://www.bathspa.ac.uk/students/student-finance/scholarships-and-bursaries/the-hall-commonwealth-scholarship/',
        ],
      },
      {
        headingEn: 'Post-enrolment invitation, 500-word impact statement & panel decision timeline',
        bodyEn:
          'Unlike pre-arrival tuition discounts, Bath Spa contacts eligible enrolled September-intake students **directly** when the **October–November** application window opens. Candidates complete an online application form featuring a **500-word supporting statement** detailing how their Bath Spa degree will advance both their post-graduation career and the community in their Commonwealth country of residence, alongside how the award will support their time in Bath.\n\nA Bath Spa staff panel evaluates applications and issues decisions within approximately **six weeks** of the deadline; Bath Spa notes that individual feedback is not provided and panel decisions cannot be appealed. For prospective student enquiries, Bath Spa directs candidates to its student funding team via bathspa.ac.uk. This guide offers educational information, not financial or UK immigration advice — always confirm active annual award values, campus exclusions and UKVI financial thresholds on official university and GOV.UK pages.',
        sourceUrls: [
          'https://www.bathspa.ac.uk/students/student-finance/scholarships-and-bursaries/the-hall-commonwealth-scholarship/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I apply for The Hall Commonwealth Scholarship before enrolling at Bath Spa University?',
        answerEn:
          'No — Bath Spa restricts eligibility to students already fully enrolled in Year 1 of the September intake at its Newton Park, Sion Hill, Locksbrook or Corsham Court campuses, and contacts eligible students directly for the October–November application window.',
        sourceUrls: ['https://www.bathspa.ac.uk/students/student-finance/scholarships-and-bursaries/the-hall-commonwealth-scholarship/'],
      },
      {
        questionEn: 'Are Bath Spa University London or Educational Partner students eligible?',
        answerEn:
          'No — the published eligibility rules explicitly exclude students studying at other campuses, Educational Partner institutes, exchange programmes or distance-learning routes.',
        sourceUrls: ['https://www.bathspa.ac.uk/students/student-finance/scholarships-and-bursaries/the-hall-commonwealth-scholarship/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'pte-academic'],
    relatedCollegeSlugs: ['bath-spa-university', 'university-of-bath'],
    relatedGuideSlugs: ['bath-spa-university-admission-guide', 'newcastle-college-international-student-scholarship-guide'],
    sources: [
      {
        label: 'Bath Spa University — The Hall Commonwealth Scholarship',
        url: 'https://www.bathspa.ac.uk/students/student-finance/scholarships-and-bursaries/the-hall-commonwealth-scholarship/',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'Hall Commonwealth Scholarship Bath Spa University',
      'Bath Spa international scholarship £9500 £3000',
      'UK Commonwealth student scholarship Bath',
    ],
  },

  // ── 2. Europe — EHL Hospitality Business School (Lausanne, Switzerland) ───
  {
    slug: 'ehl-foundation-partial-scholarships-honorary-loans-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'common',
    titleEn: 'EHL Foundation Partial Scholarships and Honorary Loans Guide',
    descriptionEn:
      'How Fondation des bourses et prêts d’honneur EHL allocates non-repayable partial tuition scholarships and 0% interest honorary loans in Lausanne, with updated Nov–Jan and Jul–Sep windows.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding foundation', value: 'Fondation des bourses et prêts d’honneur EHL (EHL Hospitality Business School, Lausanne)' },
      { label: 'Published support instruments', value: 'Non-repayable Partial Scholarships and 0% interest Honorary Loans (repayable after graduation)' },
      { label: 'Updated application windows', value: '1 November to 10 January (September intake) and 1 July to 10 September (February intake)' },
      { label: 'Separate Swiss subsidy', value: 'A-HES intercantonal agreement caps HES-SO BSc Years 1–3 tuition at CHF 1,400/yr for qualifying Swiss/resident students (Preparatory Year excluded)' },
    ],
    sections: [
      {
        headingEn: 'Two distinct EHL Foundation instruments: partial grants vs 0% honorary loans',
        bodyEn:
          'To widen access to its Lausanne hospitality degrees, **EHL Hospitality Business School** operates financial assistance through the dedicated **Fondation des bourses et prêts d’honneur EHL**. Support is awarded to admitted candidates who demonstrate both documented financial need and a clear commitment to an academic and professional path in hospitality management, structured into two distinct instruments:\n\nFirst, **Partial Scholarships** allocate funds without any repayment obligation to offset part of a student’s tuition fees and/or mandatory study-related expenses. Second, **Honorary Loans** advance funds at a **0% interest rate** toward tuition and mandatory study costs, carrying an obligation to repay the principal upon completion of studies. Eligible U.S. citizens can additionally explore U.S. Federal Student Aid (FAFSA / Direct PLUS Loan) because EHL participates in federal loan certification.',
        bullets: [
          'Partial Scholarships cover a portion of tuition and/or mandatory study expenses with zero reimbursement requirement',
          'Honorary Loans charge 0% interest and become repayable once the student finishes their EHL studies',
          'Swiss nationals and qualifying long-term Swiss residents should separately review the HES-SO A-HES agreement, which limits BSc Years 1–3 tuition to CHF 1,400/yr (excluding the Preparatory Year)',
        ],
        sourceUrls: [
          'https://www.ehl.edu/en/study/scholarships-and-financial-aid',
          'https://www.ehl.edu/en/study/fees-for-bachelor-students-eligible-for-a-hes',
        ],
      },
      {
        headingEn: 'Moved-forward application windows & cantonal residence-permit budgeting',
        bodyEn:
          'EHL explicitly alerts prospective Bachelor’s candidates that its **Financial Aid application windows have been moved forward** relative to earlier cycles: applicants targeting the **September intake** must file between **1 November and 10 January**, while candidates targeting the **February intake** must apply between **1 July and 10 September**. Planning early is essential because need-based dossiers require verified household income and asset records before decisions are released.\n\nBecause Fondation awards are partial rather than full-ride packages, non-EU/EFTA applicants must verify that their combined personal savings, confirmed grant letters and loan documents still satisfy Canton of Vaud student residence-permit financial proof rules. This guide is general educational information, not financial or Swiss immigration advice — confirm active deadlines, loan repayment terms and A-HES rules on ehl.edu before committing.',
        sourceUrls: [
          'https://www.ehl.edu/en/study/scholarships-and-financial-aid',
          'https://www.ehl.edu/en/study/fees-for-bachelor-students-eligible-for-a-hes',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When are the EHL Foundation financial aid deadlines for September and February intakes?',
        answerEn:
          'EHL publishes moved-forward windows of 1 November to 10 January for the September intake and 1 July to 10 September for the February intake on ehl.edu/en/study/scholarships-and-financial-aid.',
        sourceUrls: ['https://www.ehl.edu/en/study/scholarships-and-financial-aid'],
      },
      {
        questionEn: 'Does the HES-SO CHF 1,400/year A-HES tuition cap cover EHL’s Preparatory Year?',
        answerEn:
          'No — EHL states that the A-HES intercantonal tuition limit of CHF 1,400 per academic year takes effect from Year 1 of the HES-SO Bachelor of Science and does not cover the Preparatory Year.',
        sourceUrls: ['https://www.ehl.edu/en/study/fees-for-bachelor-students-eligible-for-a-hes'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['ehl-hospitality-business-school', 'university-of-lausanne'],
    relatedGuideSlugs: ['ehl-hospitality-business-school-lausanne-admission-guide', 'eu-and-domestic-student-finance-duo-su-and-csn-explained'],
    sources: [
      {
        label: 'EHL — Scholarships and Financial Aid (Fondation des bourses et prêts d’honneur EHL)',
        url: 'https://www.ehl.edu/en/study/scholarships-and-financial-aid',
      },
      {
        label: 'EHL — Fees for Bachelor Students Eligible for A-HES',
        url: 'https://www.ehl.edu/en/study/fees-for-bachelor-students-eligible-for-a-hes',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'EHL Foundation scholarship honorary loan',
      'EHL Lausanne financial aid deadlines',
      'EHL A-HES CHF 1400 tuition Switzerland',
    ],
  },

  // ── 3. Canada — Fraser International College (Burnaby, BC) ────────────────
  {
    slug: 'fraser-international-college-future-leader-scholarship-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'international',
    titleEn: 'FIC Future Leader Scholarship (Fraser International College) Guide',
    descriptionEn:
      'Tiered CAD 2,000–CAD 5,000 entrance awards at Fraser International College in Burnaby, Semester 2–3 tuition credit split, 14-day acceptance deposit rule, and IRCC funding checks.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Fraser International College (Burnaby Mountain Campus, Simon Fraser University pathway, BC)' },
      { label: 'Published award tiers', value: 'Up to CAD 5,000 (published tiers of CAD 5,000, CAD 4,000, CAD 3,000 and CAD 2,000)' },
      { label: 'Disbursement rule', value: 'Credited as tuition reduction split equally across Semester 2 and Semester 3 after the Week 4 drop deadline' },
      { label: 'Offer acceptance timing', value: 'Award offer requires meeting FIC acceptance and tuition deposit conditions within the published 14-day window' },
    ],
    sections: [
      {
        headingEn: 'Tiered CAD 2,000 to CAD 5,000 pathway awards & Semester 2–3 credit split',
        bodyEn:
          'The **FIC Future Leader Scholarship** recognises incoming international students entering **Fraser International College (FIC)** on Simon Fraser University’s Burnaby Mountain campus who demonstrate academic readiness and leadership potential. On its official scholarships page, FIC publishes tiered scholarship amounts of **CAD 5,000, CAD 4,000, CAD 3,000, and CAD 2,000** for qualifying new pathway entrants.\n\nA crucial budgeting detail distinguishes this award from upfront first-term discounts: FIC does **not** deduct the scholarship from a student’s initial Semester 1 tuition deposit. Instead, the approved award is applied as a **tuition credit split across Semester 2 and Semester 3**, posted after the Week 4 enrolment checkpoint once the student maintains active full-time standing at FIC.',
        bullets: [
          'Published scholarship tiers range from CAD 2,000 up to CAD 5,000 depending on assessment outcome and intake allocation',
          'Full Semester 1 tuition and mandatory fees (SFSS, Guard.me, Student Services) remain payable upfront — the award credits Semester 2 and Semester 3 tuition accounts',
          'Deferring an intake, withdrawing before Week 4, or failing continuous enrolment conditions can forfeit remaining instalments under FIC terms',
        ],
        sourceUrls: [
          'https://www.fraseric.ca/admissions/financial-planning/scholarships/',
          'https://www.fraseric.ca/admissions/fees/',
        ],
      },
      {
        headingEn: '14-day deposit confirmation rule & IRCC study-permit proof of funds',
        bodyEn:
          'Because FIC allocates Future Leader Scholarships on a competitive, time-sensitive intake cycle, selected students must accept their admission and scholarship offer and remit the required tuition deposit within FIC’s published **14-day confirmation window** (or the exact date specified in their Letter of Offer). Comparing the award against FIC’s **2026/27 published UTP Stage II and Associate of Arts annual tuition of CAD 39,162** (30 credits across three terms) clarifies that the scholarship reduces overall pathway costs but covers a fraction of total British Columbia tuition and living expenses.\n\nInternational applicants must continue to document full first-year tuition plus IRCC’s current minimum cost-of-living funds when applying for a Canadian study permit. This guide provides general educational information, not financial or Canadian immigration advice — confirm active FIC scholarship tiers, deadlines and IRCC financial requirements on fraseric.ca and canada.ca before paying any deposit.',
        sourceUrls: [
          'https://www.fraseric.ca/admissions/financial-planning/scholarships/',
          'https://www.fraseric.ca/admissions/fees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is the FIC Future Leader Scholarship deducted from Semester 1 tuition?',
        answerEn:
          'No — FIC applies the Future Leader Scholarship as a tuition credit split across Semester 2 and Semester 3 after Week 4 enrolment verification, so students must still budget for full Semester 1 tuition and fees upfront.',
        sourceUrls: ['https://www.fraseric.ca/admissions/financial-planning/scholarships/'],
      },
      {
        questionEn: 'What happens if I miss the offer acceptance window for the FIC scholarship?',
        answerEn:
          'FIC ties scholarship confirmation to timely offer acceptance and deposit payment (commonly a 14-day window as stated in its published terms and offer letter); missing the deadline can result in the scholarship being reallocated.',
        sourceUrls: ['https://www.fraseric.ca/admissions/financial-planning/scholarships/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test'],
    relatedCollegeSlugs: ['fraser-international-college', 'simon-fraser-university'],
    relatedGuideSlugs: ['fraser-international-college-burnaby-admission-guide', 'ubc-international-scholars-program-guide'],
    sources: [
      {
        label: 'Fraser International College — Scholarships (FIC Future Leader Scholarship)',
        url: 'https://www.fraseric.ca/admissions/financial-planning/scholarships/',
      },
      {
        label: 'Fraser International College — Tuition and Fees (2026/2027)',
        url: 'https://www.fraseric.ca/admissions/fees/',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'FIC Future Leader Scholarship CAD 5000',
      'Fraser International College Burnaby scholarship',
      'SFU pathway scholarship Canada',
    ],
  },

  // ── 4. USA — Dunwoody College of Technology (Minneapolis, Minnesota) ──────
  {
    slug: 'dunwoody-pathways-to-careers-p2c-scholarship-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'domestic',
    titleEn: 'Dunwoody College Pathways to Careers (P2C) Scholarship Guide',
    descriptionEn:
      'Up to USD 10,000/year renewable scholarship at Dunwoody College of Technology in Minneapolis: 2.5 GPA, FAFSA code 004641 (or MN state aid), interview, and 15 Apr (Youth) / 1 Jul 2027 (Adult) cut-offs.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Dunwoody College of Technology (Minneapolis, Minnesota, USA)' },
      { label: 'Published award value', value: 'Up to USD 10,000 per year in financial aid assistance, renewable up to 2 years (or until degree completion, whichever comes first)' },
      { label: 'Fall 2027 deadlines', value: 'April 15, 2027 for P2C–Youth (high school juniors/seniors) and July 1, 2027 for P2C–Adult (post-traditional adults)' },
      { label: 'Core filing items', value: 'P2C scholarship application + essay, transcripts/GED (2.5+ GPA), FAFSA (code 004641) or MN Alternative State Financial Aid Application, and P2C interview' },
    ],
    sections: [
      {
        headingEn: 'Up to USD 10,000/year across Youth and Adult technical-degree pathways',
        bodyEn:
          'The **Pathways to Careers (P2C) Scholarship** at **Dunwoody College of Technology** in Minneapolis supports high-need students pursuing hands-on technical degrees through two parallel tracks: **P2C for Youth** and **P2C for Adults**. Selected recipients receive **up to USD 10,000 per academic year** in financial aid assistance, renewable for **up to two years or until a degree is earned**, whichever comes first, provided ongoing scholarship eligibility is maintained.\n\nDunwoody’s P2C selection committee applies a holistic faculty-and-staff review weighing **demonstrated financial need**, commitment to completing a technical degree, and anticipated programme success, giving priority to qualified applicants with the greatest financial need. Recipients also gain structured mentorship support alongside Dunwoody’s industry-aligned technical programmes.',
        bullets: [
          'Award ceiling: up to USD 10,000 per academic year, renewable for up to two years (compared against Dunwoody’s published 2026–27 average annual tuition of USD 29,012 before aid)',
          'Minimum academic benchmark: 2.5 GPA or higher on high-school/college transcripts, or GED/equivalent documentation',
          'Dunwoody notes explicitly that meeting minimum eligibility does not guarantee acceptance because seats and funding are limited',
        ],
        sourceUrls: [
          'https://dunwoody.edu/admission-aid/scholarships/pathways-to-careers-program-p2c/',
          'https://dunwoody.edu/admission-aid/tuition-aid/',
        ],
      },
      {
        headingEn: 'Four-step Fall 2027 dossier: Youth (15 April) vs Adult (1 July) deadlines & interview',
        bodyEn:
          'For **Fall 2027**, Dunwoody publishes separate track closing dates: **April 15, 2027** for **P2C–Youth** (current high-school juniors and seniors) and **July 1, 2027** for **P2C–Adult** (post-traditional adults). Applicants complete four steps: first, submit the online **P2C scholarship application** including an uploaded written **essay** (DOC, DOCX, RTF or PDF); second, send all **high-school, GED and prior college transcripts** demonstrating a **2.5 GPA or higher**; third, complete the **FAFSA** designating Dunwoody’s federal school code **004641** (or apply through the **Minnesota Alternative State Financial Aid Application** programme; current high-school juniors do not need to file the 2026–27 FAFSA); and fourth, schedule and complete a formal **interview with P2C staff** using the link sent after application submission.\n\nInternational applicants should note that Dunwoody’s international admissions page states that international students do not qualify for financial aid or scholarships at Dunwoody. This guide is educational information, not financial or legal advice — confirm active P2C track criteria, FAFSA/Minnesota state aid updates and renewal rules directly on dunwoody.edu before submitting.',
        sourceUrls: [
          'https://dunwoody.edu/admission-aid/scholarships/pathways-to-careers-program-p2c/',
          'https://dunwoody.edu/admission-aid/admissions/international/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What FAFSA school code and GPA are required for Dunwoody’s P2C Scholarship?',
        answerEn:
          'Dunwoody requires a 2.5 GPA or higher (on transcripts, GED or equivalent) and a completed FAFSA using Dunwoody School Code 004641 — or participation in the Minnesota Alternative State Financial Aid Application programme — alongside the written essay and P2C staff interview.',
        sourceUrls: ['https://dunwoody.edu/admission-aid/scholarships/pathways-to-careers-program-p2c/'],
      },
      {
        questionEn: 'How long is the Dunwoody Pathways to Careers (P2C) Scholarship renewable?',
        answerEn:
          'Recipients receive up to USD 10,000 per year renewable for up to two years or until a degree is earned, whichever occurs first, subject to maintaining ongoing scholarship eligibility.',
        sourceUrls: ['https://dunwoody.edu/admission-aid/scholarships/pathways-to-careers-program-p2c/'],
      },
    ],
    relatedExamSlugs: ['act', 'sat'],
    relatedCollegeSlugs: ['dunwoody-college-of-technology', 'minneapolis-college'],
    relatedGuideSlugs: ['dunwoody-college-of-technology-minneapolis-admission-guide', 'federal-pell-grant-fseog-and-work-study-explained'],
    sources: [
      {
        label: 'Dunwoody College of Technology — Pathways to Careers Program (P2C) Scholarship',
        url: 'https://dunwoody.edu/admission-aid/scholarships/pathways-to-careers-program-p2c/',
      },
      {
        label: 'Dunwoody College of Technology — Tuition & Aid (2026–27 Cost of Attendance)',
        url: 'https://dunwoody.edu/admission-aid/tuition-aid/',
      },
      {
        label: 'Dunwoody College of Technology — International Students Admissions',
        url: 'https://dunwoody.edu/admission-aid/admissions/international/',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'Dunwoody Pathways to Careers P2C scholarship',
      'Dunwoody College USD 10000 scholarship Minneapolis',
      'Dunwoody FAFSA code 004641 technical college aid',
    ],
  },

  // ── 5. Australia & NZ — Griffith College Australia (Gold Coast / Brisbane) ─
  {
    slug: 'griffith-college-domestic-scholarship-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'domestic',
    titleEn: 'Griffith College Domestic Scholarship (Australia) Guide',
    descriptionEn:
      'AUD 4,000 tuition-credit scholarship ($500 per course across 8 diploma units) for new Australian domestic entrants at Griffith College, Diploma of Health Care exclusion, and 5 Feb 2027 Trimester 1 cut-off.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Griffith College Australia (Gold Coast & Brisbane City campuses)' },
      { label: 'Published award value', value: 'AUD 4,000 applied directly to tuition (AUD 500 deducted from each of the 8 courses in a Diploma programme)' },
      { label: 'Eligible cohort', value: 'New domestic Australian students commencing in the awarded trimester across all programmes EXCEPT Diploma of Health Care' },
      { label: 'Trimester 1 2027 dates', value: 'Applications close Friday 5 February 2027; successful applicants notified week of 15 February 2027' },
    ],
    sections: [
      {
        headingEn: 'AUD 4,000 per-course tuition deduction across eligible Queensland diplomas',
        bodyEn:
          'The **Griffith College Domestic Scholarship** awards **AUD 4,000** directly against tuition fees for a limited number of commencing domestic students at Griffith College’s Gold Coast and Brisbane campuses who show academic merit, leadership potential, community involvement or personal drive. Awards are offered across all three annual trimesters (March, July and October).\n\nRather than paying a lump-sum cash grant, Griffith College deducts **AUD 500 from the tuition fee of each of the eight (8) courses** inside a standard Diploma programme. Two strict scope boundaries apply: international students are ineligible (Griffith College operates a separate International Student Scholarship track), and **students enrolled in the Diploma of Health Care are explicitly excluded** from this domestic scheme.',
        bullets: [
          'Total value of AUD 4,000 structured strictly as AUD 500 fee relief per unit across 8 Diploma courses',
          'Open to new commencing domestic students across all Griffith College Diploma programmes except the Diploma of Health Care',
          'Recipients must remain enrolled in at least two subjects per study period (unless a programme change is approved by the Academic Director) and maintain academic progression',
        ],
        sourceUrls: [
          'https://www.griffithcollege.edu.au/how-apply/scholarships/domestic/',
        ],
      },
      {
        headingEn: 'Trimester 1 2027 deadline (5 February 2027) & FEE-HELP planning notes',
        bodyEn:
          'For the **March 2027 (Trimester 1)** intake, Griffith College publishes a firm scholarship closing date of **Friday 5 February 2027**, with successful candidates notified during the **week of 15 February 2027** (July 2027 and October 2027 closing dates are posted ahead of each trimester). Candidates must commence in the exact trimester for which the scholarship is granted.\n\nDomestic applicants pairing this tuition credit with Australian Government **FEE-HELP** loans should confirm how the per-course AUD 500 reduction affects their reported unit debt before each trimester’s census date. This guide is general educational information, not financial or tax advice — verify live closing dates, course exclusions and FEE-HELP rules on griffithcollege.edu.au and studyassist.gov.au before enrolling.',
        sourceUrls: [
          'https://www.griffithcollege.edu.au/how-apply/scholarships/domestic/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How is the AUD 4,000 Griffith College Domestic Scholarship paid?',
        answerEn:
          'Griffith College applies the AUD 4,000 directly toward tuition fees by deducting AUD 500 from the tuition fee of each of the eight courses in an eligible Diploma programme.',
        sourceUrls: ['https://www.griffithcollege.edu.au/how-apply/scholarships/domestic/'],
      },
      {
        questionEn: 'Can domestic Diploma of Health Care students or international students apply?',
        answerEn:
          'No — Griffith College explicitly excludes both international students (who have a separate scholarship stream) and students enrolled in the Diploma of Health Care.',
        sourceUrls: ['https://www.griffithcollege.edu.au/how-apply/scholarships/domestic/'],
      },
    ],
    relatedExamSlugs: ['atar'],
    relatedCollegeSlugs: ['griffith-college-australia', 'griffith-university'],
    relatedGuideSlugs: ['griffith-college-gold-coast-admission-guide', 'new-zealand-studylink-student-allowance-and-loan-explained'],
    sources: [
      {
        label: 'Griffith College Australia — Domestic Scholarship ($4,000)',
        url: 'https://www.griffithcollege.edu.au/how-apply/scholarships/domestic/',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'Griffith College Domestic Scholarship AUD 4000',
      'Griffith College Gold Coast diploma scholarship Australia',
      'Griffith College Trimester 1 2027 scholarship deadline',
    ],
  },

  // ── 6. Middle East — American University of Sharjah (UAE) ─────────────────
  {
    slug: 'aus-presidents-scholarship-sharjah-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'international',
    titleEn: 'AUS President’s Scholarship (American University of Sharjah) Guide',
    descriptionEn:
      'Full 100% tuition, lab fees, housing, insurance, stipend and three round-trip flights at American University of Sharjah for non-UAE secondary graduates; IELTS 7.0 / TOEFL iBT 94 and 1 Apr 2027 cut-off.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'American University of Sharjah (University City, Sharjah, UAE)' },
      { label: 'Published award package', value: '100% tuition and lab fees, application fee waiver, monthly stipend, on-campus housing, three round-trip tickets and student medical insurance (renewable)' },
      { label: 'Eligible cohort', value: 'First-time undergraduate applicants who completed their secondary education OUTSIDE the UAE and hold an AUS admission offer' },
      { label: 'English & Fall 2027 cut-off', value: 'IELTS 7.0 or TOEFL iBT 94 (or 5 on the updated scale) mandatory; Fall 2027 deadline is 1 April 2027' },
    ],
    sections: [
      {
        headingEn: 'Full tuition, housing, stipend, medical insurance & three round-trip tickets',
        bodyEn:
          'The **President’s Scholarship** is the flagship full-funding undergraduate award at the **American University of Sharjah (AUS)** specifically designed for high-achieving applicants who **completed their secondary education outside the United Arab Emirates** (students who completed secondary school inside the UAE apply instead to the parallel Chancellor’s Scholarship). Against AUS’s published **2026–2027 full-time undergraduate tuition of AED 110,876 per year**, the President’s Scholarship covers **100% of tuition and lab fees**, waives the application fee, and includes a **monthly stipend, on-campus housing, three round-trip tickets during the years of study, and student medical insurance** for the duration of the renewable award.\n\nApplicants must first receive an **official AUS admission offer** before applying for the President’s Scholarship, and AUS cautions explicitly that if a conditional recipient fails to achieve their predicted final-year grades, the President’s Scholarship offer is revoked (though they may still be reviewed for standard merit scholarships or financial grants).',
        bullets: [
          'Strictly reserved for applicants who completed secondary school outside the UAE (UAE-school graduates use the separate Chancellor’s Scholarship)',
          'Mandatory English benchmark: minimum IELTS 7.0 or TOEFL iBT 94 (or 5 on the updated TOEFL grading scale) for all scholarship candidates',
          'Covers 100% tuition and lab fees, application fee waiver, monthly stipend, on-campus housing, three round-trip air tickets and student medical insurance, subject to ongoing renewal standards',
        ],
        sourceUrls: [
          'https://www.aus.edu/admissions/financial-grants-and-scholarships',
          'https://www.aus.edu/admissions/bachelors-degrees/undergraduate-tuition-and-fees',
        ],
      },
      {
        headingEn: 'Two-stage admission-first filing & 1 April 2027 Fall deadline',
        bodyEn:
          'For the **Fall 2027** intake, AUS publishes a firm **1 April 2027** application deadline for the President’s Scholarship. Because an admission offer from **apply.aus.edu** is a prerequisite to accessing the scholarship form, international students must submit their regular undergraduate admission application well ahead of April to allow transcript processing and offer release.\n\nProspective scholars should still budget separately for any costs outside the award terms (such as extra travel beyond the three included round-trip tickets, UAE visa processing or personal expenses not specified in their final offer letter). This guide is general educational information, not financial or UAE immigration advice — verify active Fall 2027 eligibility criteria, renewal GPA rules and UAE student residence visa sponsorship on aus.edu before applying.',
        sourceUrls: [
          'https://www.aus.edu/admissions/financial-grants-and-scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between the AUS President’s Scholarship and Chancellor’s Scholarship?',
        answerEn:
          'AUS reserves the President’s Scholarship for applicants who completed secondary education outside the UAE (100% tuition and lab fees, application fee waiver, monthly stipend, on-campus housing, three round-trip tickets and student medical insurance), whereas the Chancellor’s Scholarship is reserved for applicants who completed secondary education inside the UAE.',
        sourceUrls: ['https://www.aus.edu/admissions/financial-grants-and-scholarships'],
      },
      {
        questionEn: 'Can I apply for the AUS President’s Scholarship before receiving an admission offer?',
        answerEn:
          'No — AUS requires applicants to receive an admission offer first via apply.aus.edu before submitting the President’s Scholarship form by the 1 April 2027 Fall deadline.',
        sourceUrls: ['https://www.aus.edu/admissions/financial-grants-and-scholarships'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat'],
    relatedCollegeSlugs: ['american-university-of-sharjah', 'khalifa-university'],
    relatedGuideSlugs: ['uaeu-chancellors-scholarship-for-elite-students-guide', 'al-ain-university-high-school-excellence-grants-guide'],
    sources: [
      {
        label: 'American University of Sharjah — Financial Grants and Scholarships (President’s Scholarship)',
        url: 'https://www.aus.edu/admissions/financial-grants-and-scholarships',
      },
      {
        label: 'American University of Sharjah — Undergraduate Tuition and Fees (2026–2027)',
        url: 'https://www.aus.edu/admissions/bachelors-degrees/undergraduate-tuition-and-fees',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'AUS President Scholarship Sharjah 100% tuition',
      'American University of Sharjah full scholarship international',
      'UAE undergraduate scholarship April 2027',
    ],
  },

  // ── 7. East & SE Asia — Nanyang Technological University (Singapore) ──────
  {
    slug: 'ntu-opportunity-grant-nog-singapore-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'domestic',
    titleEn: 'NTU Opportunity Grant (NOG) — Nanyang Technological University Guide',
    descriptionEn:
      'Up to SGD 10,000 over four years for HECB Tier-1 Singapore Citizen freshmen at NTU Singapore (AY 2026/27+, excl. Medicine) for hall housing and overseas immersion programmes.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Nanyang Technological University (NTU Singapore), supported by UOB and the Wee Foundation' },
      { label: 'Published grant value', value: 'Up to SGD 10,000 over up to four years of undergraduate study' },
      { label: 'Income & cohort rules', value: 'Singapore Citizen Year 1 full-time freshmen (AY 2026/27+, excluding Medicine) eligible for Higher Education Community Bursary Tier 1 (PCI ≤ S$1,000 or GHI ≤ S$4,000)' },
      { label: 'Qualifying expenses', value: 'Applied directly toward on-campus accommodation fees and/or approved overseas exchange or immersion programmes' },
    ],
    sections: [
      {
        headingEn: 'Up to SGD 10,000 for campus halls & overseas exchange for HECB Tier-1 freshmen',
        bodyEn:
          'The **NTU Opportunity Grant (NOG)**, funded with the support of UOB and the Wee Foundation, provides targeted non-tuition financial support of **up to SGD 10,000 across up to four years of study** for financially needy **Singapore Citizen full-time undergraduate freshmen (Year 1)** entering **Nanyang Technological University (NTU)** from **AY 2026/2027 onwards** (excluding the Lee Kong Chian School of Medicine programme).\n\nRather than duplicating tuition bursaries, the NOG offsets **on-campus hall accommodation fees** and/or **approved overseas exchange or immersion programmes**, helping lower-income undergraduates access residential campus life and international mobility without incurring extra debt. NTU determines the exact disbursement amount based on the actual cost of the approved housing or overseas programme.',
        bullets: [
          'Strictly limited to Singapore Citizens entering Year 1 full-time undergraduate degrees from AY 2026/27 onwards (Medicine programme excluded)',
          'Requires confirmed eligibility for Higher Education Community Bursary (HECB) Tier 1: Per Capita Income (PCI) not exceeding S$1,000 or Gross Household Income (GHI) not exceeding S$4,000',
          'Pairs cleanly with subsidised Singapore Citizen NTU tuition (e.g., SGD 8,300/yr for general programmes or SGD 9,500/yr for Accountancy/Business in AY 2026/27)',
        ],
        sourceUrls: [
          'https://www.ntu.edu.sg/admissions/undergraduate/fees-and-funding/financial-aid/ntu-opportunity-grant-(nog)',
          'https://www.ntu.edu.sg/admissions/undergraduate/fees-and-funding/tuition-fees',
        ],
      },
      {
        headingEn: 'Automatic March bursary screening, May offer notices & Financial Aid Portal election',
        bodyEn:
          'There is no standalone essay competition for the NOG. Freshmen who submit their standard **bursary application in March** and are assessed eligible for **HECB Tier 1** receive an **offer notification by email from May onwards**. To activate the grant, recipients log into NTU’s **Financial Aid Portal**, accept the offer, and indicate their intended allocation (on-campus accommodation or approved overseas exchange/immersion programme); NTU then credits the approved amount directly against those charges.\n\nInternational and Permanent Resident freshmen should note that NOG is strictly citizen-restricted and should instead review NTU’s merit scholarships or MOE Tuition Grant frameworks. This guide provides general educational information, not financial advice — verify active PCI/GHI thresholds and Financial Aid Portal deadlines on ntu.edu.sg before committing.',
        sourceUrls: [
          'https://www.ntu.edu.sg/admissions/undergraduate/fees-and-funding/financial-aid/ntu-opportunity-grant-(nog)',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What household income threshold qualifies for the NTU Opportunity Grant (NOG)?',
        answerEn:
          'Applicants must be Singapore Citizen full-time freshmen (excluding Medicine) assessed eligible for Higher Education Community Bursary Tier 1 — Per Capita Income (PCI) up to S$1,000 or Gross Household Income (GHI) up to S$4,000.',
        sourceUrls: ['https://www.ntu.edu.sg/admissions/undergraduate/fees-and-funding/financial-aid/ntu-opportunity-grant-(nog)'],
      },
      {
        questionEn: 'Can the NTU Opportunity Grant be used to pay tuition fees directly?',
        answerEn:
          'No — NTU states that the NOG (up to S$10,000 over four years) is applied directly to offset on-campus accommodation fees and/or approved overseas exchange or immersion programmes.',
        sourceUrls: ['https://www.ntu.edu.sg/admissions/undergraduate/fees-and-funding/financial-aid/ntu-opportunity-grant-(nog)'],
      },
    ],
    relatedExamSlugs: ['singapore-a-level'],
    relatedCollegeSlugs: ['nanyang-technological-university', 'national-university-of-singapore'],
    relatedGuideSlugs: ['hong-kong-jupas-and-singapore-domestic-university-admission-guide', 'ritsumeikan-tuition-reduction-scheme-guide'],
    sources: [
      {
        label: 'NTU Singapore — NTU Opportunity Grant (NOG)',
        url: 'https://www.ntu.edu.sg/admissions/undergraduate/fees-and-funding/financial-aid/ntu-opportunity-grant-(nog)',
      },
      {
        label: 'NTU Singapore — Undergraduate Tuition Fees (AY 2026/2027)',
        url: 'https://www.ntu.edu.sg/admissions/undergraduate/fees-and-funding/tuition-fees',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'NTU Opportunity Grant NOG Singapore',
      'NTU SGD 10000 housing exchange grant',
      'HECB Tier 1 grant Nanyang Technological University',
    ],
  },

  // ── 8. Russia & CIS — HSE University (Moscow, Russia) ─────────────────────
  {
    slug: 'hse-international-olympiad-masters-scholarship-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'international',
    titleEn: 'HSE International Olympiad (Master’s Full-Scholarship Track) Guide',
    descriptionEn:
      'Full-tuition Russian graduate admission track via the HSE International Olympiad on Sodruzhestvo: 1 Nov 2026–2 Feb 2027 registration, portfolio review, and 23 Mar 2027 consent cut-off.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'HSE University (National Research University Higher School of Economics — Moscow & regional campuses)' },
      { label: 'Published funding outcome', value: 'Free-education (full-tuition) Master’s admission track alongside Rossotrudnichestvo Line and Open Doors Olympiad' },
      { label: '2026–2027 calendar', value: 'Registration 1 Nov 2026–2 Feb 2027; Portfolio Competition 1 Dec 2026–12 Feb 2027; Results 15–18 Feb 2027; Winners’ Documents 19 Feb–23 Mar 2027' },
      { label: 'Filing platform', value: 'Sodruzhestvo platform + HSE International Olympiad Stages portal (separate registration per degree programme)' },
    ],
    sections: [
      {
        headingEn: 'Full-tuition Master’s admission track vs paid Moscow graduate contracts',
        bodyEn:
          'For international Bachelor’s graduates seeking tuition-free Master’s study in Russia, **HSE University** publishes three official **Free Education** admission tracks on its graduate admissions portal: the **HSE International Olympiad**, the **Rossotrudnichestvo Line**, and the **Open Doors Olympiad**. Qualifying through the HSE International Olympiad waives annual contract tuition — which on HSE Moscow’s published **2025–2026** graduate fee schedule runs **RUB 490,000/year** for Master of Data Science, **RUB 520,000/year** for Artificial Intelligence, and **RUB 540,000/year** for Physics — across more than 55 Russian- and English-taught programmes.\n\nUnlike undergraduate school-level contests, the Master’s track evaluates applicants via an online **Portfolio Competition** matching each target degree programme’s academic criteria. Applicants intending to compete for multiple HSE Master’s programmes must repeat the stage registration step separately for every programme.',
        bullets: [
          'Free Education covers Master’s tuition across participating Russian- and English-taught tracks; winners still plan for housing, medical insurance and migration costs',
          'Registration opens 1 November 2026 and closes 2 February 2027 for studies beginning 1 September 2027',
          'Paid contract admissions open later (20 June 2027, starting from RUB 200,000/year across campuses) as a separate fee-paying fallback',
        ],
        sourceUrls: [
          'https://admissions.hse.ru/en/graduate-apply/',
          'https://admissions.hse.ru/en/graduate-apply/fees',
        ],
      },
      {
        headingEn: 'Sodruzhestvo portfolio workflow & 23 March 2027 consent-to-study deadline',
        bodyEn:
          'HSE publishes an explicit six-step calendar for the **2026–2027 Master’s Olympiad cycle**: choose target degree programmes, register on the **Sodruzhestvo** platform, select each programme in the **Stages** block on the HSE International Olympiad portal by **2 February 2027**, and upload full portfolio documents during the **1 December 2026 – 12 February 2027** portfolio competition window.\n\nResults are announced between **15 and 18 February 2027**, followed by a mandatory **Winners’ Documents & Consent to Study** submission window from **19 February to 23 March 2027**, an arrival-preparation webinar in late August 2027, and start of studies on **1 September 2027**. This guide provides general educational information, not financial or Russian immigration advice — confirm active portfolio rubrics, credential legalisation rules and visa-invitation timelines directly on admissions.hse.ru before applying.',
        sourceUrls: [
          'https://admissions.hse.ru/en/graduate-apply/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the key 2026–2027 deadlines for the HSE Master’s International Olympiad?',
        answerEn:
          'HSE publishes registration from 1 November 2026 to 2 February 2027, portfolio competition from 1 December 2026 to 12 February 2027, results on 15–18 February 2027, and winners’ document/consent collection from 19 February to 23 March 2027.',
        sourceUrls: ['https://admissions.hse.ru/en/graduate-apply/'],
      },
      {
        questionEn: 'Can I apply to more than one Master’s programme through the HSE International Olympiad?',
        answerEn:
          'Yes — HSE states that candidates wishing to participate in multiple Master’s degree programmes must repeat the Stages selection and form submission separately for each programme by 2 February 2027.',
        sourceUrls: ['https://admissions.hse.ru/en/graduate-apply/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'torfl'],
    relatedCollegeSlugs: ['higher-school-of-economics', 'nnstu-alekseev'],
    relatedGuideSlugs: ['funding-and-stipends-for-graduate-and-research-study-russia-cis', 'hse-international-youth-olympiad-tuition-scholarship-guide'],
    sources: [
      {
        label: 'HSE University — International Admissions to Master’s Degrees (Full-Scholarship Calendar)',
        url: 'https://admissions.hse.ru/en/graduate-apply/',
      },
      {
        label: 'HSE University — Graduate Programme Tuition Fees (2025–2026)',
        url: 'https://admissions.hse.ru/en/graduate-apply/fees',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'HSE University International Olympiad Masters scholarship',
      'HSE Moscow full tuition Master scholarship 2027',
      'Sodruzhestvo HSE portfolio competition Russia',
    ],
  },

  // ── 9. India — Manipal University Jaipur (Rajasthan) ──────────────────────
  {
    slug: 'manipal-university-jaipur-dr-tma-pai-merit-scholarship-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'Dr. TMA Pai Merit Scholarship (Manipal University Jaipur) Guide',
    descriptionEn:
      '100%, 50% and 25% annual tuition waivers for top 3 entrants per UG programme at Manipal University Jaipur (80%+ 10+2 bar, scaling per 500 admissions, and strict 8.5 CGPA renewal).',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Manipal University Jaipur (Jaipur, Rajasthan, India)' },
      { label: 'Published waiver tiers', value: 'Category A: 100% tuition fee waiver (discipline topper); Category B: 50% (2nd topper); Category C: 25% (3rd topper)' },
      { label: 'Seat scaling rule', value: '3 scholarships per UG programme for <1,000 admissions, adding +3 scholarships per additional block of 500 admissions' },
      { label: 'Entry & renewal bars', value: 'Minimum 80% aggregate in 10+2 (or graduation marks for 3-year LL.B.); continuity requires CGPA ≥ 8.5 every year with zero backlogs' },
    ],
    sections: [
      {
        headingEn: '100%, 50% and 25% tuition waivers scaled by programme intake size',
        bodyEn:
          'The **Dr. TMA Pai Merit Scholarship** is **Manipal University Jaipur’s (MUJ)** premier undergraduate academic-topper waiver across all **UG programmes offered in 2026–2027** for Indian-category entrants. Every eligible undergraduate discipline starts with **three scholarships** (when total admissions in the programme are below 1,000): **Category A** awards a **100% tuition fee waiver** to the discipline topper, **Category B** awards a **50% tuition waiver** to the second topper, and **Category C** awards a **25% tuition waiver** to the third topper.\n\nIn high-enrolment disciplines such as B.Tech Computer Science and Engineering (where published 2026–27 Indian annual tuition is **INR 4,87,000**), MUJ scales the scholarship pool upward in step blocks: **6 scholarships** for 1,000–1,499 admissions (2 each in Categories A/B/C), **9** for 1,500–1,999, **12** for 2,000–2,499, and **15** for 2,500–3,000 admissions, adding three scholarships for every additional block of 500 students.',
        bullets: [
          'Minimum selection floor: at least 80% aggregate marks in 10+2 or equivalent (for the 3-year LL.B. programme, graduation marks are used instead)',
          'Waiver applies strictly to annual tuition fees — one-time registration charges (INR 10,000), refundable caution deposits, hostel and mess fees remain separately payable',
          'Students domiciled in Rajasthan who completed both Class 10 and Class 12 in Rajasthan with 80%+ marks can separately examine MUJ’s Rajasthan Merit Scholarship (up to INR 1 lakh)',
        ],
        sourceUrls: [
          'https://jaipur.manipal.edu/indian-scholarship.php',
          'https://jaipur.manipal.edu/fosta/b-tech-computer-science-engineering.php',
        ],
      },
      {
        headingEn: 'Strict CGPA 8.5 zero-backlog renewal & budgeting for Year 2 onwards',
        bodyEn:
          'Winning the Dr. TMA Pai Merit Scholarship in Year 1 does not lock in a multi-year waiver automatically. MUJ enforces a strict annual **continuity criterion**: recipients must maintain a **CGPA of 8.5 or higher at the end of each successive academic year with zero backlogs** to retain their tuition waiver in the next year.\n\nBecause dropping below 8.5 CGPA or incurring a single backlog ends the waiver and reverts billing to full published annual tuition (such as INR 4,87,000/yr for B.Tech CSE or INR 1,28,000/yr for BBA Hospitality & Tourism), families should stress-test their four-year budget accordingly. This guide is general educational information, not financial advice — verify the active academic year’s scholarship policy, non-stacking clauses and fee refund schedules on jaipur.manipal.edu before locking admission.',
        sourceUrls: [
          'https://jaipur.manipal.edu/indian-scholarship.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What CGPA is required to renew the Dr. TMA Pai Merit Scholarship at Manipal University Jaipur?',
        answerEn:
          'MUJ requires recipients to maintain a CGPA of at least 8.5 at the end of each successive year without any backlog to continue receiving the Dr. TMA Pai Merit Scholarship.',
        sourceUrls: ['https://jaipur.manipal.edu/indian-scholarship.php'],
      },
      {
        questionEn: 'How are selection ranks determined for the 3-year LL.B. programme under this scholarship?',
        answerEn:
          'While all standard undergraduate programmes rank applicants by 10+2 aggregate percentage (minimum 80%), MUJ specifies that selection for the 3-year LL.B. programme is based on graduation marks.',
        sourceUrls: ['https://jaipur.manipal.edu/indian-scholarship.php'],
      },
    ],
    relatedExamSlugs: ['manipal-met', 'jee-main', 'cuet-ug'],
    relatedCollegeSlugs: ['manipal-university-jaipur', 'iihmr-university-jaipur'],
    relatedGuideSlugs: ['manipal-university-jaipur-admission-guide', 'cept-pre-admission-means-scholarship-guide'],
    sources: [
      {
        label: 'Manipal University Jaipur — Indian Student Scholarships (Dr. TMA Pai Merit Scholarship, 2026–2027)',
        url: 'https://jaipur.manipal.edu/indian-scholarship.php',
      },
      {
        label: 'Manipal University Jaipur — B.Tech CSE Program Fee (2026–2027)',
        url: 'https://jaipur.manipal.edu/fosta/b-tech-computer-science-engineering.php',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'Dr TMA Pai Merit Scholarship Manipal University Jaipur',
      'MUJ 100% tuition fee waiver 8.5 CGPA',
      'Manipal University Jaipur scholarships 2026 2027',
    ],
  },
];
