import type { Guide } from '../../guides';

/**
 * Wave 12A — Canonical Single-Award Scholarship Guides across ALL 9 Peer Destinations
 * (lifts REVIEWED_AWARDS 92 -> 101, crossing the 100-preset milestone with 9/9 regional parity):
 *   1. leiden-university-excellence-scholarship-lexs-guide                    [Europe — Netherlands]
 *   2. ruskin-college-progression-bursary-guide                               [UK & Ireland — England]
 *   3. rakmhsu-md-merit-scholarship-guide                                     [Middle East — UAE]
 *   4. st-lawrence-college-international-academic-merit-scholarship-guide     [Canada — Ontario]
 *   5. university-of-miami-stamps-scholarship-guide                           [USA — Florida]
 *   6. inha-tashkent-korean-program-academic-scholarship-guide                [Russia & CIS — Uzbekistan]
 *   7. dr-n-r-madhava-menon-doctoral-scholarship-nlsiu-guide                  [India — Karnataka]
 *   8. eduhk-entrance-scholarship-non-local-students-guide                    [East & SE Asia — Hong Kong]
 *   9. university-of-auckland-faculty-of-engineering-doctoral-scholarship-guide [Australia & NZ — New Zealand]
 *
 * Every hard fact, eligibility rule, award tier, and application workflow was verified
 * directly against live HTTP 200 (captcha=false) Tier-1 official institutional pages on 2026-12-07.
 */
export const WAVE12A_SCHOLARSHIP_GUIDES: Guide[] = [
  {
    slug: 'leiden-university-excellence-scholarship-lexs-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'Leiden University Excellence Scholarship (LExS) Guide',
    descriptionEn:
      'Five tuition-deduction tiers (€10,000 to €19,000), non-EEA and Advanced LLM nationality rules, 500-word motivation letter steps, and IND proof-of-funds rules for Leiden University’s LExS.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Leiden University (Leiden & Campus The Hague, Netherlands)' },
      { label: 'Published award tiers', value: '€10,000, €15,000, €17,500, €18,500, or €19,000 tuition deduction for programme duration' },
      { label: 'Eligible intake & cohort', value: 'September-start full-time Master’s (non-EEA/EFTA, or all nationalities for Advanced LLMs & MSc IRD)' },
      { label: 'Application & scale', value: 'Max 500-word PDF motivation letter inside Master’s portal (~25 awards across >1,000 applicants/year)' },
    ],
    sections: [
      {
        headingEn: 'Five tuition-reduction tiers and Master’s programme eligibility',
        bodyEn:
          'The **Leiden University Excellence Scholarship (LExS)** supports high-achieving Master’s entrants (indicatively within the top 10% of their previous graduating cohort, though formal class-rank certificates are not required) enrolling in full-time **September-intake** Master’s degrees across Leiden’s faculties of Archaeology, Humanities, Medicine/LUMC, Governance and Global Affairs, Law, Social and Behavioural Sciences, and Science.\n\nPublished in five fixed, non-negotiable tuition-fee deduction levels — **€10,000**, **€15,000**, **€17,500**, **€18,500**, or **€19,000** for the official duration of the Master’s programme — LExS is a partial tuition scholarship rather than a full-cost award, with roughly **25 scholarships** granted annually from more than a thousand applications.',
        bullets: [
          'Excludes February-intake programmes and Leiden Law School non-advanced LLM and MSc degrees',
          'Open to non-EEA/non-EFTA passport holders ineligible for Dutch DUO Studiefinanciering (including post-Brexit UK applicants not registered in a Dutch municipal BRP before 1 January 2021)',
          'Open to all nationalities for all LLM Advanced Studies programmes and the MSc in International Relations and Diplomacy',
          'Cannot be combined with an external full scholarship, nor awarded to holders of a prior Leiden Master’s unless a prior Master’s is mandatory for admission',
        ],
        sourceUrls: [
          'https://www.universiteitleiden.nl/en/scholarships/sea/leiden-university-excellence-scholarship-lexs',
        ],
      },
      {
        headingEn: 'Portal Scholarships tab, 500-word PDF letter & IND financial proof',
        bodyEn:
          'Because creating and submitting a Leiden Master’s admission file can take up to **three working days**, applicants must submit their online Master’s admission application (and pay any applicable application fee) well ahead of the LExS deadline (published as **1 December** for the autumn cycle). Only after the admission application is submitted does the **Scholarships** tab unlock on the Apply screen, where you upload a **PDF motivation letter of at most 500 words** for each separate Master’s programme or specialisation you wish to enter for LExS.\n\nFaculty selection committees nominate recipients within 10 weeks of the deadline, with decisions emailed before the end of March. Because LExS does not cover living costs or the remaining tuition balance, non-EEA recipients must still document full statutory proof of sufficient funds for their Dutch **IND** student residence permit. This guide provides general educational information, not financial or immigration advice — verify current LExS deadlines, excluded degrees, and IND financial thresholds directly on universiteitleiden.nl and ind.nl before applying.',
        sourceUrls: [
          'https://www.universiteitleiden.nl/en/scholarships/sea/leiden-university-excellence-scholarship-lexs',
          'https://ind.nl/en/residence-permits/study/student-residence-permit-for-university-or-higher-professional-education',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why does the LExS option not appear in my Leiden online application?',
        answerEn:
          'Leiden states that the LExS option becomes visible in the Scholarships section only after you have submitted your Master’s admission application, provided you meet the programme/nationality rules and the LExS deadline has not passed.',
        sourceUrls: [
          'https://www.universiteitleiden.nl/en/scholarships/sea/leiden-university-excellence-scholarship-lexs',
        ],
      },
      {
        questionEn: 'Can EEA or Swiss citizens apply for the Leiden University Excellence Scholarship?',
        answerEn:
          'EEA and EFTA (including Swiss) citizens are eligible only when applying to an LLM Advanced Studies programme or the MSc in International Relations and Diplomacy, where no nationality restriction applies; for all other Leiden Master’s programmes, LExS is restricted to non-EEA/non-EFTA passport holders.',
        sourceUrls: [
          'https://www.universiteitleiden.nl/en/scholarships/sea/leiden-university-excellence-scholarship-lexs',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cambridge-c1-advanced'],
    relatedCollegeSlugs: ['leiden-university'],
    relatedGuideSlugs: ['how-to-get-admission-in-leiden-university', 'holland-scholarship-and-netherlands-funding-guide'],
    sources: [
      {
        label: 'Leiden University — Leiden University Excellence Scholarship (LExS) Tiers, Exclusions & Application Steps',
        url: 'https://www.universiteitleiden.nl/en/scholarships/sea/leiden-university-excellence-scholarship-lexs',
      },
      {
        label: 'Dutch Immigration and Naturalisation Service (IND) — Student Residence Permit',
        url: 'https://ind.nl/en/residence-permits/study/student-residence-permit-for-university-or-higher-professional-education',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: ['Leiden University Excellence Scholarship LExS', 'LExS 500 word motivation letter Leiden', 'Leiden Advanced LLM scholarship', 'Netherlands Master tuition scholarship non-EEA'],
  },
  {
    slug: 'ruskin-college-progression-bursary-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'domestic',
    titleEn: 'Ruskin College Progression Bursary (Oxford & UWL) Guide',
    descriptionEn:
      'Automatic £500-per-year (up to 3 years) progression funding for Home-fee students moving from a Ruskin College Access to HE Diploma onto a full-time Level 4 degree at Ruskin or UWL.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Ruskin College, Oxford (part of the University of West London Group)' },
      { label: 'Published value', value: '£500 per year of study for up to 3 years (as published on ruskin.ac.uk in December 2026)' },
      { label: 'Eligible cohort', value: 'Home-fee students completing a Ruskin Access to HE Diploma and enrolling in Level 4 full-time degree study' },
      { label: 'Application route', value: 'Automatic consideration upon qualifying enrolment — no separate application form required' },
    ],
    sections: [
      {
        headingEn: '£500 annual support from Access to HE into Level 4 undergraduate study',
        bodyEn:
          'To support adult learners transitioning from Further Education into university-level study within the University of West London (UWL) Group, the **Ruskin College Progression Bursary** awards **£500 per year of study for a maximum of three years** (as published for the 2026 progression cycle) to eligible **Home-fee-region** students.\n\nTo qualify, a student must successfully complete one of Ruskin College’s 33-week **Access to Higher Education Level 3 Diplomas** at Ruskin Hall in Old Headington, Oxford, and enrol directly onto **Level 4** of a three-year full-time undergraduate degree at either **Ruskin College** (such as LLB Law, BA Business Studies, BSc Social Sciences, or BSc Computer Science) or the **University of West London**.',
        bullets: [
          'Pays £500 per academic year across up to three years of full-time undergraduate study',
          'Assessed automatically from enrolment records — no separate bursary form is needed',
          'Restricted to Home-fee-region students progressing straight from that year’s Ruskin Access to HE Diploma',
          'Distinct from the one-off £500 Ruskin College Alumni Bursary for students who completed a Ruskin Access Diploma within the past 10 years',
        ],
        sourceUrls: [
          'https://www.ruskin.ac.uk/study/fees-and-funding/bursaries-and-scholarships',
          'https://www.ruskin.ac.uk/study/access-courses',
        ],
      },
      {
        headingEn: 'Engagement conditions, non-stacking rules & UK Student Finance pairing',
        bodyEn:
          'Continued annual payment of the £500 Progression Bursary requires maintaining **satisfactory academic engagement, assessment submission, and progression** to the next degree level; payments are not made during a repeat year, placement year, or sandwich year. In addition, the Progression Bursary **cannot be combined** with any other Ruskin College or University of West London bursary or scholarship (such as the Alumni Bursary or UWL Full-time Undergraduate Bursary).\n\nBecause £500 per year is a supplementary study-cost grant rather than a tuition waiver, eligible UK residents normally pair it with statutory Tuition Fee Loans and Maintenance Loans (and, where an Advanced Learner Loan funded the preceding Access to HE Diploma, GOV.UK’s loan write-off rule upon completing a qualifying Higher Education degree). This guide provides general educational information rather than financial advice — verify current progression terms and statutory loan rules on ruskin.ac.uk and gov.uk/student-finance before enrolling.',
        sourceUrls: [
          'https://www.ruskin.ac.uk/study/fees-and-funding/bursaries-and-scholarships',
          'https://www.ruskin.ac.uk/study/fees-and-funding',
          'https://www.gov.uk/student-finance',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does the Ruskin College Progression Bursary differ from the Ruskin College Alumni Bursary?',
        answerEn:
          'The Progression Bursary pays £500 per year for up to three years automatically to Home-fee students moving immediately from that year’s Ruskin Access to HE Diploma into Level 4 at Ruskin or UWL, whereas the Alumni Bursary is a one-off £500 payment (claimed by email after accepting an offer) for Home-fee students who completed a Ruskin Access Diploma within the previous 10 years and enrol at Ruskin College.',
        sourceUrls: [
          'https://www.ruskin.ac.uk/study/fees-and-funding/bursaries-and-scholarships',
        ],
      },
      {
        questionEn: 'Do I receive the £500 Progression Bursary during a repeat or placement year?',
        answerEn:
          'No. Ruskin College states that students do not receive Progression Bursary payments while on a repeat year, placement year, or sandwich year, and must maintain satisfactory engagement and assessment submission to progress.',
        sourceUrls: [
          'https://www.ruskin.ac.uk/study/fees-and-funding/bursaries-and-scholarships',
        ],
      },
    ],
    relatedExamSlugs: ['a-levels', 'btec-nationals'],
    relatedCollegeSlugs: ['ruskin-college'],
    relatedGuideSlugs: ['ruskin-college-oxford-admission-guide'],
    sources: [
      {
        label: 'Ruskin College Oxford — Bursaries and Scholarships (Progression Bursary & Alumni Bursary)',
        url: 'https://www.ruskin.ac.uk/study/fees-and-funding/bursaries-and-scholarships',
      },
      {
        label: 'Ruskin College Oxford — Access to Higher Education Level 3 Diplomas',
        url: 'https://www.ruskin.ac.uk/study/access-courses',
      },
      {
        label: 'Ruskin College Oxford — Higher & Further Education Fees and Funding',
        url: 'https://www.ruskin.ac.uk/study/fees-and-funding',
      },
      {
        label: 'GOV.UK — Student Finance for Undergraduates',
        url: 'https://www.gov.uk/student-finance',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: ['Ruskin College Progression Bursary', 'Access to HE £500 bursary Oxford', 'University of West London Group Ruskin bursary', 'Ruskin Hall adult learner funding'],
  },
  {
    slug: 'rakmhsu-md-merit-scholarship-guide',
    category: 'scholarships',
    region: 'middle-east',
    titleEn: 'RAKMHSU Doctor of Medicine (MD) Merit Scholarship Guide',
    descriptionEn:
      'How RAK Medical and Health Sciences University awards its 20% Year-1 MD Merit Scholarship (97%+ Grade 12 aggregate) and 15%–20% Year-2+ annual GPA concessions in Ras Al Khaimah.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'RAK Medical and Health Sciences University (Al Qusaidat, Ras Al Khaimah, UAE)' },
      { label: 'Year-1 MD benefit', value: '20% tuition fee concession for First Year only (published for AY 2026–27)' },
      { label: 'Year-1 eligibility', value: '97% or above (or equivalent) in Grade 12 / UAE NGSSE / equivalent + full MD admission criteria' },
      { label: 'Year-2+ continuation', value: 'Separate annual-GPA competition: 20% for top 3 in batch (GPA ≥3.8/4.0) or 15% for others ≥3.8/4.0' },
    ],
    sections: [
      {
        headingEn: '20% first-year MD tuition concession for 97%+ Grade-12 entrants',
        bodyEn:
          'Under RAK Medical and Health Sciences University’s (RAKMHSU) published **2026–27 Scholarships and Fee Concessions** schedule, the **Merit Scholarship — Doctor of Medicine (MD) Program** grants a **20% tuition fee concession for the first year only** to incoming undergraduate medical entrants who achieve **97% or above (or equivalent)** in Grade 12, the UAE National General Secondary School Examination (NGSSE), or an equivalent secondary board while meeting all RAKCOMS MD admission and interview requirements.\n\nWith indicative 2026–27 MD tuition listed at **AED 67,000 per semester** (plus AED 3,000 annual other fees, AED 500 non-refundable application fee, and AED 2,500 admission fee), the concession applies strictly to actual tuition collected and cannot be stacked with RAKMHSU’s Sibling Discount (students qualify for whichever single scheme offers the higher benefit).',
        bullets: [
          'Grants a 20% tuition fee concession across Year 1 of the 6-year Doctor of Medicine (MD) programme',
          'Requires ≥97% (or equivalent) in Grade 12 / UAE NGSSE alongside RAKCOMS subject, English, and virtual interview criteria',
          'Ineligible if sponsored by a government or private external sponsor, or if entering as a transfer/repeat student',
          'Calculated solely on actual tuition fees collected, excluding ancillary, hostel, visa, and clinical fees',
        ],
        sourceUrls: [
          'https://www.rakmhsu.ac.ae/scholarship',
          'https://www.rakmhsu.ac.ae/fees',
        ],
      },
      {
        headingEn: 'Transitioning to Year-2+ annual 3.8 GPA merit concessions & UAE rules',
        bodyEn:
          'Because the 97% entrance award covers **Year 1 only**, continuing MD students compete from **Year 2 onwards** under RAKMHSU’s continuing Merit Scholarship rule, which evaluates **annual GPA** (never a single semester’s GPA and excluding final-year/final-semester grades) across students who pass every registered course without exception: the **top three students in each batch with a GPA of 3.8 or higher (out of 4.0)** receive a **20% tuition concession** for the following academic year, while **all other students achieving a 3.8+ annual GPA** with zero course exceptions receive a **15% tuition concession**.\n\nInternational recipients remain responsible for the remaining 80%–85% tuition balance, UAE student-visa sponsorship and Emirates ID charges, and — if planning medical practice outside the UAE — verifying home-country medical-council licensing regulations before matriculation. This guide provides general educational facts rather than financial, immigration, or medical-licensing advice; verify current 2026–27/2027–28 concession policies directly on rakmhsu.ac.ae before applying.',
        sourceUrls: [
          'https://www.rakmhsu.ac.ae/scholarship',
          'https://www.rakmhsu.ac.ae/program-md',
          'https://www.rakmhsu.ac.ae/international-guide',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can a student combine RAKMHSU’s MD Merit Scholarship with the Sibling Scholarship?',
        answerEn:
          'No. RAKMHSU’s scholarship policy states that eligible students receive either the Merit Scholarship or the Sibling Discount — whichever yields the higher tuition concession — and students sponsored by government or private sponsors qualify for neither.',
        sourceUrls: [
          'https://www.rakmhsu.ac.ae/scholarship',
        ],
      },
      {
        questionEn: 'Does a 3.8 GPA in one semester qualify for RAKMHSU’s Year-2+ MD Merit Scholarship?',
        answerEn:
          'No. From Year 2 onwards, RAKMHSU awards the 15% and 20% Merit Scholarships strictly on annual GPA (3.8 or above on a 4.0 scale with completion of all registered courses without exception), not on an individual semester’s GPA.',
        sourceUrls: [
          'https://www.rakmhsu.ac.ae/scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['emsat', 'ielts', 'toefl', 'sat'],
    relatedCollegeSlugs: ['rak-medical-and-health-sciences-university'],
    relatedGuideSlugs: ['rak-medical-and-health-sciences-university-admission-guide'],
    sources: [
      {
        label: 'RAK Medical and Health Sciences University — Scholarships and Fee Concessions 2026–27',
        url: 'https://www.rakmhsu.ac.ae/scholarship',
      },
      {
        label: 'RAK Medical and Health Sciences University — Tuition Fees 2026–27',
        url: 'https://www.rakmhsu.ac.ae/fees',
      },
      {
        label: 'RAK Medical and Health Sciences University — Doctor of Medicine (MD) Admission Criteria',
        url: 'https://www.rakmhsu.ac.ae/program-md',
      },
      {
        label: 'RAK Medical and Health Sciences University — International Applicant & Student Visa Guide',
        url: 'https://www.rakmhsu.ac.ae/international-guide',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: ['RAKMHSU MD Merit Scholarship', 'RAK Medical University 20 percent tuition concession', '97 percent Grade 12 medical scholarship UAE', 'RAKCOMS 3.8 GPA scholarship Ras Al Khaimah'],
  },
  {
    slug: 'st-lawrence-college-international-academic-merit-scholarship-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'international',
    titleEn: 'St. Lawrence College International Merit Scholarship Guide',
    descriptionEn:
      'Grade tiers (CAD 500, CAD 2,000, and CAD 4,000), first-come application windows (Jan 15–Jul 30 for Fall 2027), and study-permit disbursement rules at St. Lawrence College in Ontario.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'St. Lawrence College — International Department (Kingston, Brockville & Cornwall, Ontario)' },
      { label: 'Published grade tiers', value: 'CAD 4,000 (80%+ grade), CAD 2,000 (70%–79% grade), or CAD 500 (60%–69% grade)' },
      { label: 'Fall 2027 window', value: 'Opens 15 January and closes 30 July 2027 (awarded on a first-come, first-served basis)' },
      { label: 'Disbursement rule', value: 'One-time, non-renewable, non-deferrable tuition credit posted after study-permit receipt & enrolment' },
    ],
    sections: [
      {
        headingEn: 'CAD 500 to CAD 4,000 first-come merit tiers for accepted international students',
        bodyEn:
          'Offered by the International Department of **St. Lawrence College (SLC)** across its Kingston, Brockville, and Cornwall campuses in Ontario, the **Academic Merit-Based Scholarship for International Students** provides a one-time tuition discount to accepted incoming and eligible current international students across three published academic-average tiers: **CAD 4,000** for an **80%+ grade**, **CAD 2,000** for a **70%–79% grade**, and **CAD 500** for a **60%–69% grade** (as published on stlawrencecollege.ca in December 2026).\n\nCrucially, SLC allocates these scholarships on a **first-come, first-served basis** among applicants who already hold an SLC Letter of Acceptance and submit the dedicated online scholarship form early within the intake window (for **Fall 2027** entrants, applications open **15 January** and close **30 July 2027**).',
        bullets: [
          'Requires holding an acceptance offer from St. Lawrence College before submitting the scholarship form',
          'Three published one-time tiers: CAD 4,000 (80%+), CAD 2,000 (70%–79%), and CAD 500 (60%–69%)',
          'Assessed on a first-come, first-served basis with preference for earliest complete submissions',
          'Can be combined with donor-supported in-year SLC Scholarships and Bursaries (CAD 500–3,000)',
        ],
        sourceUrls: [
          'https://www.stlawrencecollege.ca/services/international/scholarships-for-international-students',
          'https://www.stlawrencecollege.ca/fees/bursaries-and-scholarships',
        ],
      },
      {
        headingEn: 'Account credit timing, non-deferral rules & IRCC proof of funds',
        bodyEn:
          'Successful recipients receive an award notification letter ahead of their intake, and the scholarship credit is posted directly to the student’s SLC tuition account (never paid out in cash, non-refundable, non-transferable, and non-renewable) only upon **receipt of a valid IRCC study permit and active class enrolment** (with the FAQ noting redemption against second-semester tuition balances). If you postpone or defer your admission to a later intake, the scholarship **cannot be deferred** — you must re-apply during the new intake’s scholarship window.\n\nBecause the CAD 500–4,000 credit covers only a portion of SLC’s international tuition and Ontario living expenses, international applicants must still satisfy full federal **IRCC** study-permit financial-support requirements. This guide provides general educational information rather than financial or immigration advice — verify current intake dates, redemption terms, and IRCC rules on stlawrencecollege.ca and canada.ca before applying.',
        sourceUrls: [
          'https://www.stlawrencecollege.ca/services/international/scholarships-for-international-students',
          'https://www.stlawrencecollege.ca/services/international/cost-for-international-students',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I defer my St. Lawrence College International Student Scholarship if my study permit is delayed to the next term?',
        answerEn:
          'No. St. Lawrence College states that international student scholarships are non-renewable, non-refundable, non-transferable, and cannot be deferred; however, if you defer your admission, you may apply again during the next intake’s scholarship window if eligible.',
        sourceUrls: [
          'https://www.stlawrencecollege.ca/services/international/scholarships-for-international-students',
        ],
      },
      {
        questionEn: 'When does the Fall 2027 scholarship application open at St. Lawrence College?',
        answerEn:
          'St. Lawrence College publishes that scholarship applications for the Fall 2027 intake open on 15 January and close on 30 July 2027, with preference given on a first-come, first-served basis.',
        sourceUrls: [
          'https://www.stlawrencecollege.ca/services/international/scholarships-for-international-students',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic', 'cael'],
    relatedCollegeSlugs: ['st-lawrence-college'],
    relatedGuideSlugs: ['st-lawrence-college-kingston-admission-guide'],
    sources: [
      {
        label: 'St. Lawrence College — Scholarships for International Students (CAD 500–4,000 Merit Tiers & Fall 2027 Dates)',
        url: 'https://www.stlawrencecollege.ca/services/international/scholarships-for-international-students',
      },
      {
        label: 'St. Lawrence College — Cost for International Students',
        url: 'https://www.stlawrencecollege.ca/services/international/cost-for-international-students',
      },
      {
        label: 'St. Lawrence College — Donor-Supported Bursaries and Scholarships',
        url: 'https://www.stlawrencecollege.ca/fees/bursaries-and-scholarships',
      },
      {
        label: 'Immigration, Refugees and Citizenship Canada (IRCC) — Study Permit Official Guidance',
        url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: ['St Lawrence College international merit scholarship', 'SLC Kingston CAD 4000 scholarship', 'Fall 2027 Ontario college international scholarship', 'stlawrencecollege international tuition discount'],
  },
  {
    slug: 'university-of-miami-stamps-scholarship-guide',
    category: 'scholarships',
    region: 'usa',
    titleEn: 'Stamps Scholarship at the University of Miami Guide',
    descriptionEn:
      'Full cost-of-attendance coverage (8 or 10 semesters), USD 12,000 enrichment fund, mandatory Early Decision I / Early Action November 1 filing, and dual interview timeline at the University of Miami.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'University of Miami (Coral Gables, Florida) in partnership with the Stamps Foundation' },
      { label: 'Published coverage', value: 'Full cost of attendance for 8 semesters (10 in 5-year degrees) + USD 12,000 enrichment fund' },
      { label: 'Mandatory admission round', value: 'Common Application under Early Decision I or Early Action (November 1 deadline; no separate essay)' },
      { label: 'Selection timeline', value: 'UM semi-finalist interviews mid-Jan → EA finalist notice late-Jan → Stamps interview → early-March results' },
    ],
    sections: [
      {
        headingEn: 'Full cost-of-attendance package plus a USD 12,000 enrichment fund',
        bodyEn:
          'At the **University of Miami (UM)** in Coral Gables, Florida, the **Stamps Scholarship** covers the **full cost of attendance for eight semesters** (or **10 semesters** for students enrolled in approved five-year undergraduate degree programmes, or until completion of the first bachelor’s degree, whichever comes sooner).\n\nAdministered with advising from UM’s Office of Academic Enhancement, the package covers **tuition and mandatory fees, on-campus housing, a campus meal plan, University-sponsored health insurance, textbooks, a laptop allowance, and access to a USD 12,000 enrichment fund** (subject to prior approval for study abroad, undergraduate research, unpaid internships, and approved educational projects). Note that UM’s general undergraduate Stamps Scholarship is distinct from the Frost School of Music’s separate **Stamps Ensemble Scholarship**.',
        bullets: [
          'Covers full cost of attendance: tuition, fees, on-campus housing, meal plan, UM health insurance, textbooks, and laptop allowance',
          'Includes a USD 12,000 pre-approved enrichment fund for research, study abroad, or unpaid internships',
          'Spans up to 8 semesters (10 semesters in 5-year degree tracks) of full-time first-degree study',
          'Distinct from the Frost School of Music Stamps Ensemble Scholarship, which has separate audition rules',
        ],
        sourceUrls: [
          'https://admissions.miami.edu/undergraduate/financial-aid/scholarships/stamps/index.html',
          'https://admissions.miami.edu/undergraduate/financial-aid/cost-of-attendance/index.html',
        ],
      },
      {
        headingEn: 'November 1 Early Decision I / Early Action rule & two-stage interview timeline',
        bodyEn:
          'There is **no separate scholarship application** outside the **Common Application**, but you **must apply for first-year admission under either Early Decision I (binding) or Early Action (non-binding) by November 1** (Early Decision II and Regular Decision applicants are not considered for UM’s full-tuition and full-cost merit scholarships, and applicants seeking financial aid file the CSS Profile — plus FAFSA for eligible U.S. citizens/residents — by **November 15**).\n\nFollowing holistic admissions review, semi-finalists are contacted to interview with UM’s **Stamps Scholarship Committee by mid-January**; finalists are notified alongside late-January Early Action admission decisions, complete a final interview with the **Stamps Foundation**, and receive final award decisions in **early March**. This guide offers general educational guidance, not financial or immigration advice — confirm current Early Action/Early Decision terms, renewal GPA conditions, and F-1 visa documentation rules directly on admissions.miami.edu before applying.',
        sourceUrls: [
          'https://admissions.miami.edu/undergraduate/financial-aid/scholarships/stamps/index.html',
          'https://admissions.miami.edu/undergraduate/application-process/options-and-deadlines/index.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is there a separate application essay for the University of Miami Stamps Scholarship?',
        answerEn:
          'No. The University of Miami states that there is no separate application outside the Common Application; all first-year applicants who apply under Early Decision I or Early Action by November 1 are automatically screened through holistic review.',
        sourceUrls: [
          'https://admissions.miami.edu/undergraduate/financial-aid/scholarships/stamps/index.html',
        ],
      },
      {
        questionEn: 'Can Regular Decision or Early Decision II applicants win the University of Miami Stamps Scholarship?',
        answerEn:
          'No. UM’s Stamps Scholarship and Admission Plans pages specify that candidates must apply and be admitted under Early Decision I or Early Action (November 1 deadline) to be considered for the Stamps Scholarship and other full-tuition/full-cost merit awards.',
        sourceUrls: [
          'https://admissions.miami.edu/undergraduate/financial-aid/scholarships/stamps/index.html',
          'https://admissions.miami.edu/undergraduate/application-process/options-and-deadlines/index.html',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['university-of-miami'],
    relatedGuideSlugs: ['full-ride-scholarships-for-international-students-usa'],
    sources: [
      {
        label: 'University of Miami — Stamps Scholarship Coverage, USD 12,000 Enrichment Fund & Interview Timeline',
        url: 'https://admissions.miami.edu/undergraduate/financial-aid/scholarships/stamps/index.html',
      },
      {
        label: 'University of Miami — Fall 2027 First-Year Admission Plans & November 1 EDI/EA Deadlines',
        url: 'https://admissions.miami.edu/undergraduate/application-process/options-and-deadlines/index.html',
      },
      {
        label: 'University of Miami — 2026–2027 Undergraduate Estimated Cost of Attendance',
        url: 'https://admissions.miami.edu/undergraduate/financial-aid/cost-of-attendance/index.html',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: ['University of Miami Stamps Scholarship', 'UM Coral Gables full cost of attendance scholarship', 'Stamps USD 12000 enrichment fund Miami', 'Early Action November 1 Stamps Scholar UM'],
  },
  {
    slug: 'inha-tashkent-korean-program-academic-scholarship-guide',
    category: 'scholarships',
    region: 'russia',
    titleEn: 'Inha University in Tashkent Academic Scholarship Guide',
    descriptionEn:
      'Semester GPA rankings, 16-credit minimum load, and 100% (4.0+ GPA) vs 50% (3.7+ GPA) tuition-waiver quotas across SOCIE and SBL in Inha University in Tashkent’s Korean Program.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Inha University in Tashkent (Mirzo-Ulugbek District, Tashkent, Uzbekistan)' },
      { label: 'Published benefits', value: '100% single-semester tuition waiver (GPA ≥4.0) or 50% single-semester tuition waiver (GPA ≥3.7)' },
      { label: 'Per-semester quotas', value: 'SOCIE: 4 full (100%) + 6 half (50%) per year-group; SBL: 2 full (100%) + 3 half (50%) per year-group' },
      { label: 'Eligible cohort', value: 'Enrolled Korean Program undergraduates earning at least 16 academic credits in the prior semester' },
    ],
    sections: [
      {
        headingEn: '100% and 50% semester tuition waivers in SOCIE and SBL',
        bodyEn:
          'Alongside Uzbekistan’s 4-year Ministry of Higher Education, Science and Innovation 100% Government Grant competition (decided via the national DTM test in September–October), **Inha University in Tashkent (IUT)** funds continuing high-performing undergraduates through its **Korean Program Academic Scholarship** — awarded **every semester** strictly to students enrolled in IUT’s **Korean Program** across the **School of Computer and Information Engineering (SOCIE)** and the **School of Business and Logistics (SBL)**.\n\nRankings are calculated **separately for each undergraduate year** based on prior-semester GPA: in **SOCIE**, **4 students receive 100% tuition coverage** and **6 students receive 50% tuition coverage** for one semester; in **SBL**, **2 students receive 100% tuition coverage** and **3 students receive 50% tuition coverage** for one semester.',
        bullets: [
          'Available exclusively to students enrolled in IUT’s Korean Bachelor’s Program (SOCIE and SBL)',
          'Requires completing at least 16 academic credits in the preceding semester',
          '100% single-semester tuition coverage requires a GPA of 4.0 or above alongside top year-group ranking',
          '50% single-semester tuition coverage requires a GPA of 3.7 or above alongside top year-group ranking',
        ],
        sourceUrls: [
          'https://inha.uz/prospective-students/admissions/scholarships/',
        ],
      },
      {
        headingEn: 'Semester re-ranking rules, USD vs UZS billing & official verification',
        bodyEn:
          'Unlike four-year fixed entrance grants, IUT’s Academic Scholarship is **granted for one semester at a time**, and rankings are recalculated every semester from fresh credit and GPA records. Because domestic citizens of Uzbekistan pay contract tuition in Uzbek Sums (**40,400,000 UZS** SOCIE / **42,300,000 UZS** SBL per year on the published 2026/2027 schedule) whereas foreign-passport international students are billed in US Dollars (**USD 4,000** per year for 2026/2027), a 50% or 100% semester waiver offsets that semester’s contract tuition but does not cover Tashkent dormitory, travel, or Uzbekistan student-registration expenses.\n\nThis guide provides general educational information rather than financial or immigration advice — confirm current semester quota rules, Korean vs British/Italian programme eligibility, and Uzbekistan visa formalities directly on inha.uz before enrolling.',
        sourceUrls: [
          'https://inha.uz/prospective-students/admissions/scholarships/',
          'https://inha.uz/prospective-students/admissions/tuitions/',
          'https://inha.uz/prospective-students/admissions/application-guideline/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are students in Inha University in Tashkent’s British or Italian bachelor’s tracks eligible for the Academic Scholarship?',
        answerEn:
          'No. Inha University in Tashkent explicitly states that the semester-ranked Academic Scholarship (as well as the 4-year MHESI Government Grant competition) is available only to students of the Korean Program (SOCIE and SBL).',
        sourceUrls: [
          'https://inha.uz/prospective-students/admissions/scholarships/',
        ],
      },
      {
        questionEn: 'How many credits must I complete in a semester to qualify for IUT’s 50% or 100% Academic Scholarship?',
        answerEn:
          'You must earn at least 16 academic credits in the previous semester and place within your year-group quota with a GPA of 4.0 or above (for 100%) or 3.7 or above (for 50%).',
        sourceUrls: [
          'https://inha.uz/prospective-students/admissions/scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['inha-university-in-tashkent'],
    relatedGuideSlugs: ['university-scholarships-and-fee-waivers-russia-cis'],
    sources: [
      {
        label: 'Inha University in Tashkent — Grants and Scholarships (Korean Program Academic Scholarship Quotas & GPA Rules)',
        url: 'https://inha.uz/prospective-students/admissions/scholarships/',
      },
      {
        label: 'Inha University in Tashkent — Undergraduate Tuition Fees (2026/2027 UZS & USD Schedule)',
        url: 'https://inha.uz/prospective-students/admissions/tuitions/',
      },
      {
        label: 'Inha University in Tashkent — Korean Program Application Guideline (2026–2027)',
        url: 'https://inha.uz/prospective-students/admissions/application-guideline/',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: ['Inha University in Tashkent Academic Scholarship', 'IUT SOCIE SBL tuition waiver Uzbekistan', 'Inha Tashkent 16 credits GPA 3.7 4.0 scholarship', 'study in Uzbekistan English degree scholarship'],
  },
  {
    slug: 'dr-n-r-madhava-menon-doctoral-scholarship-nlsiu-guide',
    category: 'scholarships',
    region: 'india',
    titleEn: 'Dr. N. R. Madhava Menon Doctoral Scholarship (NLSIU) Guide',
    descriptionEn:
      'Three-year PhD fellowship coverage (annual tuition, monthly stipend, laptop, and conference travel) and panel interview selection for full-time doctoral scholars at NLSIU Bengaluru.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'National Law School of India University (NLSIU), Bengaluru' },
      { label: 'Published benefits', value: 'Annual PhD tuition fees, monthly stipend, laptop, and conference travel support (3-year tenure)' },
      { label: 'Eligible cohort', value: 'Candidates accepted into NLSIU’s full-time PhD programme demonstrating sustained doctoral progress' },
      { label: 'Selection method', value: 'Selection-panel interview assessing academic record, research trajectory, and doctoral proposal' },
    ],
    sections: [
      {
        headingEn: 'Three-year doctoral fellowship honouring NLSIU’s Founding Director',
        bodyEn:
          'Listed under **Ph.D Scholarships** on the **National Law School of India University (NLSIU), Bengaluru** Financial Aid portal and established in honour of NLSIU’s Founding Director, Dr. N. R. Madhava Menon (1935–2019), **The Dr. N. R. Madhava Menon Doctoral Scholarship** (instituted in two named tracks on NLSIU’s portal: Class of 1995 and GE India partnership) is a **three-year doctoral fellowship** supporting meritorious scholars admitted to NLSIU’s full-time PhD programme.\n\nOn NLSIU’s official announcement of the three-year GE India-sponsored cohort (overall sponsorship of approximately ₹75 lakh across three Menon Scholars), recipients receive **annual tuition fees, a monthly living stipend, a laptop, and conference travel funding**.',
        bullets: [
          'Open to candidates formally accepted into NLSIU Bengaluru’s doctoral (PhD) programme',
          'Covers annual tuition fees, monthly stipend, laptop provision, and academic conference travel',
          'Requires full-time PhD enrolment and continued satisfactory doctoral progress across the 3-year term',
          'Listed on NLSIU’s Financial Aid portal alongside Class of 1995, GE India, and Thakur Foundation PhD fellowships',
        ],
        sourceUrls: [
          'https://www.nls.ac.in/news-events/introducing-the-dr-n-r-madhava-menon-doctoral-scholarship-for-phd-students/',
          'https://www.nls.ac.in/information/students/financial-aid-for-students/',
        ],
      },
      {
        headingEn: 'Selection-panel interviews & interaction with NLSIU’s Financial Aid Policy',
        bodyEn:
          'Once candidates qualify for admission to NLSIU’s PhD programme, applicants for the Menon Doctoral Scholarship are evaluated through **interviews conducted by a selection panel**, which weighs **academic record, research trajectory, and the potential of the doctoral study proposal**. Under Section 3 and Section 11 of NLSIU’s **Financial Aid Policy (revised 22 May 2025)**, donor-supported External Aid scholarships follow the specific selection and continuation conditions set with the donor rather than the ₹8,00,000 family-income cap and PM-Vidyalaxmi loan-application precondition that govern general need-based University Aid.\n\nThis guide provides general educational information rather than financial or legal advice — confirm active cohort call dates, Class of 1995 vs GE India seat availability, and PhD admission notifications directly on nls.ac.in before applying.',
        sourceUrls: [
          'https://www.nls.ac.in/news-events/introducing-the-dr-n-r-madhava-menon-doctoral-scholarship-for-phd-students/',
          'https://www.nls.ac.in/information/students/financial-aid-for-students/financial-aid-policy/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can part-time doctoral candidates hold the Dr. N. R. Madhava Menon Doctoral Scholarship at NLSIU?',
        answerEn:
          'No. NLSIU specifies that selected Menon Scholars must be full-time PhD scholars and must continue demonstrating adequate doctoral research progress throughout the three-year scholarship term.',
        sourceUrls: [
          'https://www.nls.ac.in/news-events/introducing-the-dr-n-r-madhava-menon-doctoral-scholarship-for-phd-students/',
        ],
      },
      {
        questionEn: 'How does NLSIU select recipients among admitted PhD candidates?',
        answerEn:
          'Admitted doctoral candidates are shortlisted and interviewed by a selection panel based on academic record, research trajectory, and the quality and potential of their PhD study proposal.',
        sourceUrls: [
          'https://www.nls.ac.in/news-events/introducing-the-dr-n-r-madhava-menon-doctoral-scholarship-for-phd-students/',
        ],
      },
    ],
    relatedExamSlugs: ['clat', 'ugc-net'],
    relatedCollegeSlugs: ['nlsiu-bengaluru'],
    relatedGuideSlugs: ['how-to-prepare-for-clat'],
    sources: [
      {
        label: 'NLSIU Bengaluru — Introducing the Dr. N. R. Madhava Menon Doctoral Scholarship for PhD Students',
        url: 'https://www.nls.ac.in/news-events/introducing-the-dr-n-r-madhava-menon-doctoral-scholarship-for-phd-students/',
      },
      {
        label: 'NLSIU Bengaluru — Financial Aid for Students & Named PhD Scholarships',
        url: 'https://www.nls.ac.in/information/students/financial-aid-for-students/',
      },
      {
        label: 'NLSIU Bengaluru — Financial Aid Policy (Revised May 22, 2025)',
        url: 'https://www.nls.ac.in/information/students/financial-aid-for-students/financial-aid-policy/',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: ['Dr N R Madhava Menon Doctoral Scholarship NLSIU', 'NLSIU Bengaluru funded PhD law fellowship', 'Menon Scholars PhD stipend Bengaluru', 'National Law School doctoral scholarship India'],
  },
  {
    slug: 'eduhk-entrance-scholarship-non-local-students-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'EdUHK Entrance Scholarship for Non-local Students Guide',
    descriptionEn:
      'Renewable HKD 270,000 Full, HKD 210,000 Tuition, and HKD 105,000 Half-Tuition annual entrance scholarships against HKD 210,000/yr 2027/28 non-local fees at The Education University of Hong Kong.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'The Education University of Hong Kong (Tai Po Campus, Hong Kong SAR)' },
      { label: 'Published annual tiers', value: 'Renewable HKD 270,000 p.a. (Full), HKD 210,000 p.a. (Tuition), or HKD 105,000 p.a. (Half-tuition)' },
      { label: 'Eligible programmes', value: 'Full-time Government-funded (UGC) undergraduate degrees for non-local entrants' },
      { label: 'Selection basis', value: 'General Entrance Requirements + academic merit, interview/personal qualities & community contribution' },
    ],
    sections: [
      {
        headingEn: 'Three renewable annual tiers up to HKD 270,000 per year',
        bodyEn:
          'For international and other non-local applicants entering full-time **Government-funded (UGC) undergraduate programmes** at **The Education University of Hong Kong (EdUHK)**, the **EdUHK Entrance Scholarship for Non-local Students** publishes three renewable annual award levels aligned directly with EdUHK’s **HKD 210,000 per annum** provisional 2027/28 non-local undergraduate tuition fee.\n\nAt the top tier, the **Full Scholarship** pays **HKD 270,000 per annum** (renewable — covering the full HKD 210,000 annual tuition fee plus HKD 60,000 toward hostel and living expenses), while the **Tuition Scholarship** pays **HKD 210,000 per annum** (renewable full annual tuition) and the **Half-tuition Scholarship** pays **HKD 105,000 per annum** (renewable half annual tuition).',
        bullets: [
          'Applies strictly to non-local entrants in full-time Government-funded undergraduate degrees',
          'Three renewable annual tiers: HKD 270,000 (Full), HKD 210,000 (Tuition), and HKD 105,000 (Half-tuition)',
          'Recipients must satisfy EdUHK’s General Entrance Requirements alongside merit, personal qualities, and community service criteria',
          'Distinct from EdUHK’s HKD 110,000 / HKD 49,500 JUPAS Local Entrance Scholarships and HKD 49,500 Local Non-JUPAS awards',
        ],
        sourceUrls: [
          'https://www.apply.eduhk.hk/ug/scholarships',
          'https://www.apply.eduhk.hk/ug/fees',
        ],
      },
      {
        headingEn: 'Prevailing-rate tuition adjustments, Immersion contribution & HK student visa',
        bodyEn:
          'EdUHK’s 2027/28 fee schedule notes two important budgeting details for non-local scholarship and self-financed entrants: first, UGC-funded programme tuition is charged at the **prevailing rate of each academic year** rather than locked at the admission-year rate; second, students admitted to dual language-education degrees carrying a **compulsory Immersion Programme** (such as BA Digital Chinese Culture & BEd Chinese Language, or BA English Studies & BEd English Language) must contribute at least **18% of the estimated Immersion cost**.\n\nNon-local students also require a Hong Kong **Immigration Department (ImmD)** student visa/entry permit with proof of financial support for any uncovered tuition, hostel, and living costs. This guide provides general educational information rather than financial or immigration advice — confirm current annual renewal CGPA thresholds and ImmD visa requirements on apply.eduhk.hk and studyinhongkong.edu.hk before accepting an offer.',
        sourceUrls: [
          'https://www.apply.eduhk.hk/ug/scholarships',
          'https://www.apply.eduhk.hk/ug/fees',
          'https://www.studyinhongkong.edu.hk/en/hong-kong-education/scholarships.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does the HKD 270,000 Full Scholarship compare with EdUHK’s 2027/28 non-local tuition fee?',
        answerEn:
          'EdUHK’s provisional 2027/28 non-local undergraduate tuition is HKD 210,000 per annum, so the HKD 210,000 Tuition Scholarship matches annual tuition, the HKD 105,000 Half-tuition Scholarship offsets half of tuition, and the HKD 270,000 Full Scholarship provides an additional HKD 60,000 per year beyond tuition.',
        sourceUrls: [
          'https://www.apply.eduhk.hk/ug/scholarships',
          'https://www.apply.eduhk.hk/ug/fees',
        ],
      },
      {
        questionEn: 'Are Higher Diploma non-local students eligible for the HKD 270,000 non-local undergraduate entrance scholarship?',
        answerEn:
          'No. EdUHK’s table specifies that the EdUHK Entrance Scholarship for Non-local Students (HKD 105,000 to HKD 270,000 p.a.) is for full-time Government-funded undergraduate degree entrants.',
        sourceUrls: [
          'https://www.apply.eduhk.hk/ug/scholarships',
        ],
      },
    ],
    relatedExamSlugs: ['hkdse', 'international-baccalaureate', 'a-levels', 'sat', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['education-university-of-hong-kong'],
    relatedGuideSlugs: ['university-entrance-scholarships-in-hong-kong-explained'],
    sources: [
      {
        label: 'The Education University of Hong Kong — Undergraduate Entrance Scholarships (Non-local Full, Tuition & Half-Tuition Tiers)',
        url: 'https://www.apply.eduhk.hk/ug/scholarships',
      },
      {
        label: 'The Education University of Hong Kong — Tuition Fees for 2027/28 (HKD 210,000 Non-local Undergraduate Rate)',
        url: 'https://www.apply.eduhk.hk/ug/fees',
      },
      {
        label: 'Study in Hong Kong (HKSAR Government) — Scholarships Overview',
        url: 'https://www.studyinhongkong.edu.hk/en/hong-kong-education/scholarships.php',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: ['EdUHK Entrance Scholarship for Non-local Students', 'Education University of Hong Kong HKD 270000 scholarship', 'Hong Kong non-local undergraduate tuition scholarship', 'apply.eduhk.hk international scholarship'],
  },
  {
    slug: 'university-of-auckland-faculty-of-engineering-doctoral-scholarship-guide',
    category: 'scholarships',
    region: 'australia-nz',
    titleEn: 'University of Auckland Engineering Doctoral Scholarship Guide',
    descriptionEn:
      'Nomination-only PhD funding (up to 36 months, domestic PhD fees, stipend, and international health insurance where applicable) for up to five Engineering doctoral candidates per year at Auckland.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Waipapa Taumata Rau — University of Auckland (Faculty of Engineering)' },
      { label: 'Published tenure & quota', value: 'Up to 36 months of full-time PhD study; up to 5 awards offered annually (established 2018)' },
      { label: 'Published package', value: 'Annual stipend (listed up to NZ$33,000 on 2023 notice) + domestic PhD compulsory fees + health insurance (if applicable)' },
      { label: 'Application status', value: 'No separate application required — awarded by Faculty of Engineering / University committee nomination' },
    ],
    sections: [
      {
        headingEn: '36-month PhD stipend, domestic-rate fees & health insurance by nomination',
        bodyEn:
          'Established in 2018 and funded directly by the Faculty of Engineering at **Waipapa Taumata Rau — University of Auckland**, the **University of Auckland Faculty of Engineering Doctoral Scholarship** supports both **domestic and international** candidates undertaking full-time **PhD in Engineering** research on an agreed doctoral topic.\n\nOffered to **up to five candidates annually** for a tenure of **up to 36 months**, the award covers **domestic PhD tuition fees**, **international student health insurance (where applicable)**, and a tax-exempt annual living stipend (published on Auckland’s scholarship page with the 2023 reference value of up to **NZ$33,000**, subject to annual University Council stipend adjustments in the downloadable regulations PDF). Note that under New Zealand’s government doctoral policy, international PhD candidates residing in New Zealand during their doctoral study already qualify for the domestic PhD tuition tier.',
        bullets: [
          'Open to both domestic and international full-time PhD candidates in the Faculty of Engineering',
          'Up to five scholarships awarded annually for a tenure of up to 36 months',
          'Covers domestic PhD fees, an annual stipend, and compulsory health insurance where applicable',
          'Requires an agreed Engineering doctoral research topic and strong academic record',
        ],
        sourceUrls: [
          'https://www.auckland.ac.nz/en/study/scholarships-and-awards/find-a-scholarship/university-of-auckland-faculty-of-engineering-doctoral-scholarship-955-eng.html',
          'https://www.auckland.ac.nz/en/study/scholarships-and-awards/scholarship-types/scholarships-for-international-students/doctoral-scholarships-for-international-students.html',
        ],
      },
      {
        headingEn: 'Why no separate scholarship form exists & New Zealand PhD visa verification',
        bodyEn:
          'Auckland’s official listing specifies **Application status: No application required** and **Opening/Closing date: By nomination** — candidates do not submit a separate scholarship form; instead, eligible PhD applicants who secure supervisor alignment and apply for Engineering doctoral admission are considered and recommended directly by the relevant **Faculty of Engineering or University of Auckland committee**.\n\nInternational recipients must still satisfy **Immigration New Zealand (INZ)** PhD Student Visa requirements (including character, medical, and onshore residence conditions required to retain New Zealand’s domestic doctoral fee status). This guide provides general educational information rather than financial or immigration advice — download the current PDF regulations on auckland.ac.nz to confirm the latest annual stipend rate and check INZ doctoral visa rules before accepting an offer.',
        sourceUrls: [
          'https://www.auckland.ac.nz/en/study/scholarships-and-awards/find-a-scholarship/university-of-auckland-faculty-of-engineering-doctoral-scholarship-955-eng.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I fill out a separate online application for the University of Auckland Faculty of Engineering Doctoral Scholarship?',
        answerEn:
          'No. The University of Auckland states that no separate application or online form is required; the scholarship is awarded by nomination on the recommendation of the relevant Faculty of Engineering or University committee during PhD admission assessment.',
        sourceUrls: [
          'https://www.auckland.ac.nz/en/study/scholarships-and-awards/find-a-scholarship/university-of-auckland-faculty-of-engineering-doctoral-scholarship-955-eng.html',
        ],
      },
      {
        questionEn: 'Are international PhD candidates eligible alongside New Zealand domestic students?',
        answerEn:
          'Yes. The scholarship supports both domestic and international full-time PhD candidates enrolled on an agreed topic in the Faculty of Engineering, and includes international health insurance coverage where applicable.',
        sourceUrls: [
          'https://www.auckland.ac.nz/en/study/scholarships-and-awards/find-a-scholarship/university-of-auckland-faculty-of-engineering-doctoral-scholarship-955-eng.html',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-auckland'],
    relatedGuideSlugs: ['postgraduate-research-funding-australia-new-zealand'],
    sources: [
      {
        label: 'University of Auckland — Faculty of Engineering Doctoral Scholarship (955-ENG)',
        url: 'https://www.auckland.ac.nz/en/study/scholarships-and-awards/find-a-scholarship/university-of-auckland-faculty-of-engineering-doctoral-scholarship-955-eng.html',
      },
      {
        label: 'University of Auckland — Doctoral Scholarships for International Students',
        url: 'https://www.auckland.ac.nz/en/study/scholarships-and-awards/scholarship-types/scholarships-for-international-students/doctoral-scholarships-for-international-students.html',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: ['University of Auckland Faculty of Engineering Doctoral Scholarship', 'Auckland PhD Engineering scholarship by nomination', '955-ENG doctoral stipend New Zealand', 'funded Engineering PhD Auckland international'],
  },
];
