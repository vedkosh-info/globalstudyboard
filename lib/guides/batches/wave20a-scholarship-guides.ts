import type { Guide } from '@/lib/guides';

/**
 * Wave 20A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations):
 *   1. uk-ireland          — University of Nottingham Developing Solutions Masters Scholarship (Nottingham, England)
 *   2. europe              — ETH Zurich Excellence Scholarship & Opportunity Programme (ESOP) (Zurich, Switzerland)
 *   3. canada              — University of Victoria Entrance Scholarships & Awards (Victoria, British Columbia)
 *   4. usa                 — Duke University Karsh International Scholars Program (Durham, North Carolina)
 *   5. australia-nz        — UTS Vice-Chancellor’s International Undergraduate Scholarship (Sydney, Australia)
 *   6. middle-east         — RIT Dubai Academic & Dean’s Merit Scholarships (Dubai, UAE)
 *   7. east-southeast-asia — Kyoto University iUP Financial Support & Tuition Fee Waiver (Kyoto, Japan)
 *   8. russia              — Minin University State Academic, Social & Named Scholarships (Nizhny Novgorod, Russia)
 *   9. india               — Nitte (Deemed to be University) Merit & Excellence Scholarships (Mangaluru, Karnataka)
 *
 * Every award value, eligibility criterion, deadline, exclusion, and URL verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true) official Tier-1 pages on 2026-12-13.
 */
export const WAVE20A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — University of Nottingham Developing Solutions ───────
  {
    slug: 'university-of-nottingham-developing-solutions-masters-scholarship-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'University of Nottingham Developing Solutions Scholarship',
    descriptionEn:
      'University of Nottingham Developing Solutions Masters Scholarship: 50% or 100% 1-year tuition cover, 14 April 2027 deadline, and eligibility.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Nottingham, Nottingham, England, UK' },
      { label: 'Award coverage & duration', value: '50% or 100% of full-time master’s tuition fees (1 year only; Year 1 only for 2-year master’s)' },
      { label: 'September 2027 deadline', value: 'Wednesday 14 April 2027 (outcomes contacted by end of May 2027)' },
      { label: 'Eligible faculties & regions', value: 'Engineering, Medicine & Health Sciences, Science, or Social Sciences; domiciled in Africa, India, or selected Commonwealth nations' },
    ],
    sections: [
      {
        headingEn: '50% and 100% tuition coverage, eligible faculties, and country scope',
        bodyEn:
          'Founded in 2001, the **Developing Solutions Masters Scholarship** is the **University of Nottingham’s** flagship international master’s tuition award for students aiming to build tangible economic, environmental, structural, social, or political development solutions in their home countries.\n\n- **Award structure:** Covers **50% or 100%** of full-time master’s tuition fees for **one year** (deducted directly from Nottingham tuition fees — never paid directly to students). Applicants admitted to a two-year full-time master’s programme may apply, but the award applies strictly to **Year 1 tuition fees**.\n- **Domicile & fee status:** Candidates must be classed as an **overseas student for fee purposes** and domiciled in **Africa (all nations)**, **India**, or one of the listed selected Commonwealth nations and territories (including Bangladesh, Brunei, Fiji, Guyana, Jamaica, Malaysia, Maldives, Nepal, Pakistan, Papua New Guinea, Sri Lanka, Trinidad and Tobago, and others listed on nottingham.ac.uk).\n- **Faculty scope & exclusions:** You must hold an offer to start a full-time master’s (including **MRes**) in **September 2027** within the **Faculty of Engineering**, **Faculty of Medicine and Health Sciences**, **Faculty of Science**, or **Faculty of Social Sciences**. Current Nottingham students/graduates, applicants currently studying in the UK, and applicants who have already been awarded a degree outside their home country are normally ineligible (study within another listed Developing Solutions country is reviewed case by case).',
        sourceUrls: [
          'https://www.nottingham.ac.uk/pgstudy/funding/developing-solutions-masters-scholarship',
        ],
      },
      {
        headingEn: 'Offer-first NottinghamHub workflow, 14 April 2027 deadline, and non-stacking rules',
        bodyEn:
          'Unlike open-portal scholarships, you **must apply for and receive an admission offer** for a 2027/28 full-time master’s (or MRes) at the University of Nottingham before submitting your scholarship form.\n\n- **How to submit:** Taught-master’s offer holders apply through the scholarships section of **NottinghamHub**; **MRes** offer holders email **scholarship-assistant@nottingham.ac.uk** for application instructions. The published closing date is **Wednesday 14 April 2027**.\n- **Assessment & word limits:** Selection prioritises a clear vision and tangible home-country development plan tied directly to your degree’s learning outcomes, followed by academic merit and reasons for studying at Nottingham. Every application question carries a **strict word count limit** that NottinghamHub does not automatically enforce — over-limit answers may not be reviewed.\n- **Decisions & stacking policy:** Applicants do not need to accept their course offer before applying, but awards are issued only to students who accept their offer. Outcomes are sent by the **end of May 2027**. Nottingham international scholarships **cannot be combined** with other University of Nottingham scholarships; if awarded more than one, only the single highest-value award applies.\n\nThis guide provides general educational information, not financial or UK immigration advice — confirm current eligible countries, course exclusions, and UKVI Student visa maintenance rules on nottingham.ac.uk and gov.uk.',
        sourceUrls: [
          'https://www.nottingham.ac.uk/pgstudy/funding/developing-solutions-masters-scholarship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need an offer from the University of Nottingham before applying for Developing Solutions?',
        answerEn:
          'Yes. You must apply for and receive an admission offer for a September 2027 full-time master’s (including MRes) in an eligible Nottingham faculty before applying via NottinghamHub (or emailing scholarship-assistant@nottingham.ac.uk for MRes instructions) by Wednesday 14 April 2027.',
        sourceUrls: [
          'https://www.nottingham.ac.uk/pgstudy/funding/developing-solutions-masters-scholarship',
        ],
      },
      {
        questionEn: 'Can the Developing Solutions Scholarship be combined with another University of Nottingham award?',
        answerEn:
          'No. The University of Nottingham states that its international scholarships cannot be combined with other University scholarships; if you receive multiple University awards, only the single highest-value award is applied to your tuition account.',
        sourceUrls: [
          'https://www.nottingham.ac.uk/pgstudy/funding/developing-solutions-masters-scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-nottingham', 'university-of-bristol'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-nottingham',
      'how-uk-tuition-fees-and-funding-differ-by-nation',
    ],
    sources: [
      {
        label: 'University of Nottingham — Developing Solutions Masters Scholarship (2027 Criteria & 14 April 2027 Deadline)',
        url: 'https://www.nottingham.ac.uk/pgstudy/funding/developing-solutions-masters-scholarship',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'University of Nottingham Developing Solutions Scholarship',
      'Developing Solutions Masters Scholarship 2027',
      'Nottingham 100 percent tuition scholarship',
    ],
  },

  // ── 2. Europe — ETH Zurich Excellence Scholarship (ESOP) ──────────────────
  {
    slug: 'eth-zurich-excellence-scholarship-esop-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'common',
    titleEn: 'ETH Zurich Excellence Scholarship (ESOP) Guide',
    descriptionEn:
      'ETH Zurich Excellence Scholarship (ESOP): CHF 13,500/semester from HS27, tuition waiver, ~60 Master’s awards, and November eApply deadline.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'ETH Zurich (ETH Foundation network), Zurich, Switzerland' },
      { label: 'Award value & duration', value: 'CHF 12,000/semester (rising to CHF 13,500/semester from HS27 onwards) + tuition fee waiver for regular 3- or 4-semester Master’s' },
      { label: 'Annual capacity', value: 'Approximately 60 ESOP scholarships assigned for academic year 2027/28 (subject to fund availability)' },
      { label: 'Application window & outcome', value: 'First Master’s eApply window 1–30 November (11:59 MEZ; 1–30 Nov 2026 for HS27); interviews in February; decisions end of March' },
    ],
    sections: [
      {
        headingEn: 'ESOP funding package, HS27 stipend increase, and Master’s eligibility',
        bodyEn:
          'The **Excellence Scholarship & Opportunity Programme (ESOP)** is **ETH Zurich’s** flagship merit scholarship for incoming Master’s degree students (Master of Advanced Studies / **MAS** programmes are excluded), combining full living-and-study funding with mentorship and access to the **ETH Foundation** network.\n\n- **Funding & duration:** ESOP provides **CHF 12,000 per semester — increasing to CHF 13,500 per semester from Autumn Semester 2027 (HS27) onwards — plus a full tuition fee waiver** for the regular duration of the Master’s programme (**three or four semesters**). For context, ETH Zurich’s standard semester tuition from Autumn 2025 is **CHF 730/semester** (simple rate) or **CHF 2,190/semester** (threefold foreign-student rate).\n- **Academic standard & exclusions:** Applicants must hold a very strong Bachelor’s record (**top 10% of their Bachelor’s degree programme = grade A**, self-assessed). Students who are **already enrolled in a Master’s programme or already hold a Master’s degree** are not eligible for ESOP. Both external applicants and ETH Bachelor’s graduates applying to a consecutive Master’s use the same process (only ETH Bachelor’s students may begin ESOP with a leave of absence).\n- **Annual cohort size:** For the **2027/28** academic year start, ETH Zurich states that **approximately 60 ESOP scholarships** will be assigned, subject to funding availability.',
        sourceUrls: [
          'https://ethz.ch/students/en/studies/financial/scholarships/excellencescholarship.html',
          'https://ethz.ch/students/en/studies/financial/tuition-fees.html',
        ],
      },
      {
        headingEn: 'November eApply window, thesis pre-proposal, professor references, and selection',
        bodyEn:
          'ESOP applications are submitted directly inside **eApply** alongside your online Master’s admission application strictly within ETH Zurich’s **first application window: 1–30 November (closing 11:59 MEZ)** (for HS27 entry: **1–30 November 2026**).\n\n- **Mandatory Master’s thesis pre-proposal:** Beyond standard Master’s admission documents, ESOP requires uploading an original **pre-proposal for your Master’s thesis** prepared using established scientific citation practice. ETH Zurich warns that plagiarism or negligent/intentional misinformation triggers exclusion or revocation of both admission and any scholarship.\n- **Two full-professor references:** If your chosen Master’s programme does not already require letters of reference, you must name **two reference persons (full professors)** for ESOP, who receive an automated email invitation to upload letters within **two weeks**.\n- **Evaluation & interview:** Master’s Admissions Committees evaluate applications and may conduct a **telephone or video-conference interview in February** (candidates must stay reachable on their CV phone number or notify the study programme coordinator). Final award decisions rest with the **Rector of ETH Zurich** and are communicated by the **end of March** (Financial Aid Office: Rämistrasse 101 HG F22.1, 8092 Zurich; **+41 44 632 20 23 / +41 44 632 20 88**).\n\nThis guide provides general educational information, not financial or Swiss immigration advice — confirm active eApply rules, cantonal residence-permit requirements, and tuition classifications on ethz.ch.',
        sourceUrls: [
          'https://ethz.ch/students/en/studies/financial/scholarships/excellencescholarship.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much does the ETH Zurich ESOP scholarship pay from HS27 onwards?',
        answerEn:
          'ETH Zurich states that ESOP covers living and study expenses at CHF 12,000 per semester, rising to CHF 13,500 per semester from HS27 onwards, plus a tuition fee waiver for the regular three- or four-semester duration of the Master’s programme.',
        sourceUrls: [
          'https://ethz.ch/students/en/studies/financial/scholarships/excellencescholarship.html',
        ],
      },
      {
        questionEn: 'Can someone who already holds a Master’s degree apply for ETH Zurich ESOP?',
        answerEn:
          'No. ETH Zurich explicitly states that candidates already enrolled in a Master’s degree programme or already holding a Master’s degree are not eligible for ESOP, and Master of Advanced Studies (MAS) programmes are excluded.',
        sourceUrls: [
          'https://ethz.ch/students/en/studies/financial/scholarships/excellencescholarship.html',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'gre'],
    relatedCollegeSlugs: ['eth-zurich', 'epfl'],
    relatedGuideSlugs: [
      'apply-to-eth-zurich-international',
      'swiss-government-excellence-scholarships-guide',
    ],
    sources: [
      {
        label: 'ETH Zurich — Excellence Scholarship & Opportunity Programme (ESOP)',
        url: 'https://ethz.ch/students/en/studies/financial/scholarships/excellencescholarship.html',
      },
      {
        label: 'ETH Zurich — Tuition Fees (Simple CHF 730 vs Threefold CHF 2,190 Semester Rates)',
        url: 'https://ethz.ch/students/en/studies/financial/tuition-fees.html',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'ETH Zurich ESOP scholarship',
      'ETH Zurich Excellence Scholarship HS27',
      'CHF 13500 ETH Zurich Master scholarship',
    ],
  },

  // ── 3. Canada — University of Victoria Entrance Scholarships ──────────────
  {
    slug: 'university-of-victoria-entrance-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'University of Victoria Entrance Scholarships Guide',
    descriptionEn:
      'University of Victoria 2027–2028 automatic entrance scholarships: CAD 1,500–5,000 domestic, CAD 15,000 international, and transfer rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Victoria (UVic), Victoria, British Columbia, Canada' },
      { label: '2027–2028 automatic values', value: 'Canadian citizen/PR: CAD 1,500–5,000 (one-time, 90%+ / 32 IB); International: CAD 15,000 (one-time, A- or equivalent)' },
      { label: 'High-school eligibility', value: 'Entering first year directly or within 2 years of secondary graduation with no prior post-secondary attendance' },
      { label: 'Canadian transfer track', value: 'Direct transfer (max 1 semester gap), >=12.0 transferable graded units, and >=7.5/9.0 UVic admission average' },
    ],
    sections: [
      {
        headingEn: '2027–2028 automatic entrance scholarship values for domestic and international entrants',
        bodyEn:
          'The **University of Victoria (UVic)** awards non-repayable **entrance scholarships** to new undergraduate students primarily on the basis of academic excellence, funded through donor contributions and UVic’s operating budget. Values are reviewed annually; UVic publishes the following **2027–2028 automatic entrance scholarship** tiers based on admission average:\n\n- **Canadian citizens and permanent residents:** Entering students achieving a **90%+ admission average (or 32 IB points or equivalent)** receive automatic one-time entrance scholarships ranging from **CAD 1,500 to CAD 5,000**.\n- **International students:** Entering international undergraduates achieving an **A- admission average or equivalent** receive an automatic one-time entrance scholarship of **CAD 15,000**.\n- **Canadian high-school eligibility rules:** To qualify under the Canadian high-school category (covering Canadian citizens, permanent residents, and international students completing a Canadian secondary school diploma), candidates must normally be entering their first year of an undergraduate degree, be current secondary students or graduates within the **last two years**, and have **not attended a post-secondary institution**.',
        sourceUrls: [
          'https://www.uvic.ca/safa/scholarships/entrance-scholarships/index.php',
        ],
      },
      {
        headingEn: 'Canadian college/university transfer rules and official verification',
        bodyEn:
          'UVic also extends entrance-transfer consideration to students transferring directly from another Canadian college or university into a UVic undergraduate degree programme.\n\n- **Transfer scholarship criteria:** Transfer candidates must normally transfer **directly** (with only **one semester** without studies between institutions), present at least **12.0 transferable graded units**, hold a minimum **7.5/9.0 (UVic scale)** transfer or diploma admission average, and send final transcripts to Undergraduate Admissions by the published scholarship deadline.\n- **Nursing and returning transfer students:** Students transferring into UVic’s **Bachelor of Science in Nursing (BSN)** are automatically considered for transfer scholarships if they meet transfer requirements (and may also pursue Nursing-specific awards via the In-course scholarship application). Returning UVic students who attended another Canadian post-secondary institution must contact **Student Awards and Financial Aid (SAFA)** directly to be assessed.\n\nThis guide provides general educational information, not financial or Canadian immigration advice — confirm current submission deadlines, renewable award lists, and IRCC study-permit financial requirements on uvic.ca and canada.ca.',
        sourceUrls: [
          'https://www.uvic.ca/safa/scholarships/entrance-scholarships/index.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much is the UVic automatic entrance scholarship for international students in 2027–2028?',
        answerEn:
          'UVic’s published 2027–2028 automatic entrance scholarship table lists a one-time CAD 15,000 award for eligible entering international undergraduate students achieving an A- admission average or equivalent (values are subject to annual review).',
        sourceUrls: [
          'https://www.uvic.ca/safa/scholarships/entrance-scholarships/index.php',
        ],
      },
      {
        questionEn: 'What average do Canadian transfer students need for a UVic transfer scholarship?',
        answerEn:
          'Transfer applicants from another Canadian college or university normally need direct transfer (no more than one semester without studies between institutions), at least 12.0 transferable graded units, a minimum 7.5/9.0 UVic-scale admission average, and final transcripts sent by the required deadline.',
        sourceUrls: [
          'https://www.uvic.ca/safa/scholarships/entrance-scholarships/index.php',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'international-baccalaureate'],
    relatedCollegeSlugs: ['university-of-victoria', 'simon-fraser-university'],
    relatedGuideSlugs: [
      'university-of-victoria-admission-guide',
      'university-entrance-awards-canada',
    ],
    sources: [
      {
        label: 'University of Victoria (SAFA) — Entrance Scholarships & Awards (2027–2028 Values & Eligibility)',
        url: 'https://www.uvic.ca/safa/scholarships/entrance-scholarships/index.php',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'University of Victoria entrance scholarships 2027',
      'UVic CAD 15000 international scholarship',
      'UVic transfer scholarship 7.5 GPA',
    ],
  },

  // ── 4. USA — Duke University Karsh International Scholars Program ─────────
  {
    slug: 'duke-university-karsh-international-scholars-program-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'international',
    titleEn: 'Duke University Karsh International Scholars Guide',
    descriptionEn:
      'Duke University Karsh International Scholars Program: full tuition, room, board, fees, three funded summers, need rules, and automatic review.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Duke University (Office of University Scholars and Fellows), Durham, North Carolina, USA' },
      { label: 'Full-cost & summer package', value: 'Tuition, room and board, mandatory fees, demonstrated need above those costs, plus 3 summers of research/internship funding' },
      { label: 'Eligibility criteria', value: 'Citizens of any country outside the U.S. with demonstrated financial need; dual U.S. citizens and prior B.A./B.S. holders ineligible' },
      { label: 'Application method', value: 'No separate scholarship application and no nomination — apply to Duke University and request financial aid online' },
    ],
    sections: [
      {
        headingEn: 'Full cost-of-attendance coverage, three funded summers, and citizenship rules',
        bodyEn:
          'Established in **2010** at **Duke University** and administered through the **Office of University Scholars and Fellows (OUSF)** in Durham, North Carolina, the **Karsh International Scholars Program** supports an intellectually and civically engaged undergraduate cohort of international students pursuing interdisciplinary inquiry and academic research.\n\n- **What the award covers:** The scholarship covers **tuition, room and board, mandatory fees, demonstrated financial need that exceeds those costs**, and **three summers of funding** for research, unpaid internships, and other career-advancing academic opportunities.\n- **Citizenship & degree eligibility:** Citizens of **any country outside the United States** may be considered. However, Duke states explicitly that students holding **dual U.S./other-country citizenship** cannot be considered for the Karsh Scholarship, and applicants who **already hold a B.A. or B.S. degree** are ineligible.\n- **Demonstrated financial need required:** Unlike pure-merit awards that disregard family finances, international applicants **must have documented, demonstrated financial need** alongside strong academic preparation to qualify.',
        sourceUrls: [
          'https://ousf.duke.edu/merit-scholarships/karsh-international-scholars-program/',
        ],
      },
      {
        headingEn: 'Automatic consideration with Duke admission and financial aid forms',
        bodyEn:
          'Candidates **cannot be nominated** for the Karsh International Scholarship and do **not submit a separate scholarship application**.\n\n- **How consideration works:** Apply for undergraduate admission to **Duke University** and **complete Duke’s online financial aid forms** to request financial aid. Duke evaluates strong academic preparation together with documented need automatically during admission review.\n- **Official office contacts:** Enquiries regarding the Karsh International Scholars Program are handled by the **Office of University Scholars and Fellows** (Mailing: Campus Box # 90756, Durham, NC 27708; Office: Smith Warehouse, 114 South Buchanan Blvd., Bay 8N, Durham, NC 27701; **ousf@duke.edu**; **(919) 660-3070**), while undergraduate aid policy is published by Duke’s **Karsh Office of Undergraduate Financial Support**.\n\nThis guide provides general educational information, not financial or U.S. immigration advice — verify active undergraduate admission deadlines, financial-aid documentation forms, and F-1 visa procedures on ousf.duke.edu, financialaid.duke.edu, and travel.state.gov.',
        sourceUrls: [
          'https://ousf.duke.edu/merit-scholarships/karsh-international-scholars-program/',
          'https://financialaid.duke.edu/types-aid/merit-scholarships/merit-scholars/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is there a separate application or nomination form for the Duke Karsh International Scholarship?',
        answerEn:
          'No. Duke’s Office of University Scholars and Fellows confirms there is no separate application and candidates cannot be nominated; you are considered by applying to Duke University and completing the online financial aid forms to document demonstrated financial need.',
        sourceUrls: [
          'https://ousf.duke.edu/merit-scholarships/karsh-international-scholars-program/',
        ],
      },
      {
        questionEn: 'Can dual U.S. citizens apply for the Karsh International Scholars Program?',
        answerEn:
          'No. Duke explicitly states that students with dual U.S./other-country citizenship and students who already hold a B.A. or B.S. degree are not eligible for the Karsh International Scholars Program.',
        sourceUrls: [
          'https://ousf.duke.edu/merit-scholarships/karsh-international-scholars-program/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['duke-university', 'north-carolina-central-university'],
    relatedGuideSlugs: ['how-to-get-into-duke', 'merit-scholarships-vs-need-based-aid'],
    sources: [
      {
        label: 'Duke University (OUSF) — Karsh International Scholars Program (Coverage, Eligibility & FAQs)',
        url: 'https://ousf.duke.edu/merit-scholarships/karsh-international-scholars-program/',
      },
      {
        label: 'Duke University — Karsh Office of Undergraduate Financial Support (For Merit Scholars)',
        url: 'https://financialaid.duke.edu/types-aid/merit-scholarships/merit-scholars/',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'Duke Karsh International Scholars Program',
      'Duke full ride international scholarship',
      'Duke undergraduate financial aid international',
    ],
  },

  // ── 5. Australia & NZ — UTS Vice-Chancellor’s International UG Scholarship ─
  {
    slug: 'uts-vice-chancellors-international-undergraduate-scholarship-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'UTS Vice-Chancellor’s International Scholarship Guide',
    descriptionEn:
      'UTS Vice-Chancellor’s International Undergraduate Scholarship: full Sydney tuition fees, 85% high-school bar, and Spring 2027 opening dates.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Technology Sydney (UTS), Ultimo / Sydney, NSW, Australia' },
      { label: 'Award value & duration', value: 'UTS Tuition Fees for the standard duration of the selected UTS undergraduate course' },
      { label: 'Academic & recency bar', value: 'Overall average of 85% (where pass mark is 50% or equivalent) in Year 12 / comparable high school completed within 3 years' },
      { label: '2027 session windows', value: 'Autumn 2027 (Feb 2027 start): 1 Oct–2 Nov 2026 (closed); Spring 2027 (Jul 2027 start): opens mid-March 2027' },
    ],
    sections: [
      {
        headingEn: 'Full UTS tuition coverage, 85% academic threshold, and 3-year qualification rule',
        bodyEn:
          'The **UTS Vice-Chancellor’s International Undergraduate Scholarship** supports high-achieving commencing international students enrolling full-time on campus at the **University of Technology Sydney (UTS)** in Sydney.\n\n- **Value & duration:** Covers **UTS Tuition Fees** for the **standard duration** of the selected UTS undergraduate course.\n- **Eligibility requirements:** Applicants must remain an **international student** (not an Australian citizen, New Zealand citizen, or Australian permanent resident), meet UTS admission criteria for their selected undergraduate degree by the scholarship closing date, commence **full-time on-campus studies in Sydney**, and have completed an **Australian Year 12 or comparable high-school qualification outside Australia within three (3) years** prior to commencing at UTS with an **overall average of 85% (where the pass mark is 50% or equivalent)**.\n- **Exclusions:** Candidates studying a **UTS online degree or distance-mode degree**, or holding other **UTS International Grants or Scholarships** (unless approved by exception in the Conditions of Award), are ineligible.',
        sourceUrls: [
          'https://www.uts.edu.au/for-students/admissions-entry/scholarships/scholarships-search/uts-vice-chancellors-international-undergraduate-scholarship',
        ],
      },
      {
        headingEn: 'Online scholarship form, 2027 intake timelines, and selection criteria',
        bodyEn:
          'Unlike automatic UTS international tuition discounts, this flagship award requires submitting the dedicated **UTS online Scholarships Application form**.\n\n- **Selection basis:** Awarded to the highest-ranked applicant based on **academic merit** in the admission-qualifying high-school credential combined with the applicant’s **responses to questions** in the UTS online scholarship application reflecting commitment to excellence, innovation, entrepreneurship, and social justice.\n- **Published 2027 cycle dates:** For **Autumn session 2027** (February 2027 commencement), applications ran **1 October 2026 to 2 November 2026** (closed, with outcomes early December 2026). For **Spring session 2027** (July 2027 commencement), UTS states applications open **mid-March 2027** (enquiries: UTS International at **reps@uts.edu.au**).\n\nThis guide provides general educational information, not financial or Australian migration advice — verify active Conditions of Award, OSHC, SSAF, and Subclass 500 Student visa rules on uts.edu.au and immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.uts.edu.au/for-students/admissions-entry/scholarships/scholarships-search/uts-vice-chancellors-international-undergraduate-scholarship',
          'https://www.uts.edu.au/for-students/admissions-entry/scholarships/international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What high-school average is required for the UTS Vice-Chancellor’s International Undergraduate Scholarship?',
        answerEn:
          'UTS requires an overall average of 85% (where the pass mark is 50% or equivalent) in a UTS-recognised Australian Year 12 or comparable high-school qualification completed within three years prior to commencing full-time on-campus undergraduate study in Sydney.',
        sourceUrls: [
          'https://www.uts.edu.au/for-students/admissions-entry/scholarships/scholarships-search/uts-vice-chancellors-international-undergraduate-scholarship',
        ],
      },
      {
        questionEn: 'When does the UTS Vice-Chancellor’s International Undergraduate Scholarship open for Spring 2027?',
        answerEn:
          'UTS’s official scholarship page states that Autumn 2027 applications closed on 2 November 2026, while Spring session 2027 (July 2027 commencement) opens in mid-March 2027.',
        sourceUrls: [
          'https://www.uts.edu.au/for-students/admissions-entry/scholarships/scholarships-search/uts-vice-chancellors-international-undergraduate-scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-technology-sydney', 'university-of-sydney'],
    relatedGuideSlugs: [
      'uts-university-of-technology-sydney-admission-guide',
      'university-scholarships-in-australia-guide',
    ],
    sources: [
      {
        label: 'UTS — Vice-Chancellor’s International Undergraduate Scholarship (Criteria & 2027 Dates)',
        url: 'https://www.uts.edu.au/for-students/admissions-entry/scholarships/scholarships-search/uts-vice-chancellors-international-undergraduate-scholarship',
      },
      {
        label: 'UTS — International Scholarships Hub',
        url: 'https://www.uts.edu.au/for-students/admissions-entry/scholarships/international',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'UTS Vice Chancellors International Undergraduate Scholarship',
      'UTS full tuition scholarship Sydney 2027',
      'UTS 85 percent international scholarship',
    ],
  },

  // ── 6. Middle East — RIT Dubai Academic & Dean’s Merit Scholarships ───────
  {
    slug: 'rit-dubai-academic-and-deans-merit-scholarships-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'RIT Dubai Academic & Dean’s Merit Scholarships Guide',
    descriptionEn:
      'RIT Dubai undergraduate scholarships: Academic Scholarship (5%–45%), 30% Dean’s Award, 40% Global Tigers (10 seats/yr), and renewal rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Rochester Institute of Technology (RIT) Dubai, Dubai Silicon Oasis, UAE' },
      { label: 'Academic Scholarship bands', value: '5% (80–84.99%), 15% (85–89.99%), 25% (90–94.99%), 35% (95–97.99%), 45% (above 98%)' },
      { label: 'Targeted merit & global awards', value: 'Dean’s Scholarship Award (30% subject-based); Global Tigers Scholarship (40% Year 1 tuition, 10 seats/year); Tiger Journey (20% flat)' },
      { label: 'Validity & tuition context', value: 'Valid 1 academic year (UG) / 1 semester (PG), re-evaluated annually; standard BS tuition AED 68,000/year' },
    ],
    sections: [
      {
        headingEn: 'Published Academic Scholarship bands, 30% Dean’s Award, and 40% Global Tigers seats',
        bodyEn:
          '**Rochester Institute of Technology (RIT) Dubai** (Dubai Silicon Oasis) publishes structured merit-based tuition scholarships for admitted students — against a standard annual undergraduate tuition of **AED 68,000/year** (effective Fall 2023 schedule).\n\n- **Academic Scholarship (5% to 45%):** Awarded on high-school percentage across five published bands: **80%–84.99% → 5%**, **85%–89.99% → 15%**, **90%–94.99% → 25%**, **95%–97.99% → 35%**, and **above 98% → 45%**.\n- **Dean’s Scholarship Award (30%):** A **30%** award for a limited number of students based on academic grades in field-relevant high-school subjects — **Engineering** (Mathematics, Physics, Chemistry), **Computing** (ICT, Computer Science, Mathematics), **Business** (Business Studies, Economics, Accounting, English), and **Psychology** (Statistics, Psychology, Social Sciences).\n- **Global Tigers & Tiger Journey:** The **Global Tigers Scholarship** offers **10 seats per academic year** to new international students covering **40% of first-year tuition fees** (renewed after Summer 1 each year based on the academic scholarship table). The **Tiger Journey Scholarship** grants a **20% flat tuition scholarship** for the entire programme to a limited cohort demonstrating strong academic grades and early enrolment confirmation.',
        sourceUrls: [
          'https://www.rit.edu/dubai/scholarships',
          'https://www.rit.edu/dubai/tuition-and-fees',
        ],
      },
      {
        headingEn: 'Financial aid (up to 50%), corporate/membership tiers, and annual re-evaluation',
        bodyEn:
          'Prospective students apply for scholarships **after being accepted** at RIT Dubai (current students apply at the end of each academic year), and students are encouraged to apply for multiple scholarship options.\n\n- **Need-based Financial Aid (up to 50%):** Requires documented family circumstances including stamped **six-month parent bank statements**, parent salary certificates, rental contract, sibling tuition receipts, and family passport/visa scans.\n- **Corporate & extracurricular tiers:** RIT Dubai publishes **Corporate Scholarships** up to **35%** for affiliated members/dependents across **Esaad, FAZAA (capped at 15%), DIEZA (35% members / 20% dependents), Emirates Platinum, DEWA, Al Saada, Homat Al Watan, and RTA** (generally 30% cardholders / 15% dependents), plus a **5% Extracurricular Achievement Scholarship**.\n- **Duration & contacts:** Awards are valid for **one academic year (undergraduate)** or **one semester (graduate)** and are re-evaluated annually based on academic performance and leadership (Admissions enquiries: **dubaiadmission@rit.edu**; **+971 4 371 2000**).\n\nThis guide provides general educational information, not financial or UAE immigration advice — confirm current scholarship terms, VAT-inclusive ancillary fees, and UAE student-visa procedures on rit.edu/dubai.',
        sourceUrls: [
          'https://www.rit.edu/dubai/scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What high-school percentage is needed for the top 45% RIT Dubai Academic Scholarship?',
        answerEn:
          'RIT Dubai’s published undergraduate Academic Scholarship table awards 45% for high-school averages above 98%, scaling down to 35% (95%–97.99%), 25% (90%–94.99%), 15% (85%–89.99%), and 5% (80%–84.99%).',
        sourceUrls: ['https://www.rit.edu/dubai/scholarships'],
      },
      {
        questionEn: 'How many seats exist for the 40% Global Tigers Scholarship at RIT Dubai?',
        answerEn:
          'RIT Dubai allocates 10 seats per academic year for the Global Tigers Scholarship for new international students, providing a 40% first-year tuition scholarship renewed after Summer 1 each year under the academic scholarship table.',
        sourceUrls: ['https://www.rit.edu/dubai/scholarships'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat'],
    relatedCollegeSlugs: ['rit-dubai', 'heriot-watt-university-dubai'],
    relatedGuideSlugs: [
      'rit-dubai-admission-guide',
      'how-to-apply-for-gulf-university-scholarships',
    ],
    sources: [
      {
        label: 'RIT Dubai — Scholarships and Financial Aid (Academic, Dean’s, Global Tigers & Corporate Tiers)',
        url: 'https://www.rit.edu/dubai/scholarships',
      },
      {
        label: 'RIT Dubai — Tuition and Fees (AED 68,000 Annual Bachelor Tuition)',
        url: 'https://www.rit.edu/dubai/tuition-and-fees',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'RIT Dubai Academic Scholarship 45 percent',
      'RIT Dubai Global Tigers Scholarship',
      'RIT Dubai Deans Scholarship 30 percent',
    ],
  },

  // ── 7. East & Southeast Asia — Kyoto University iUP Financial Support ─────
  {
    slug: 'kyoto-university-iup-financial-support-and-tuition-waiver-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'Kyoto University iUP Financial Support & Waiver Guide',
    descriptionEn:
      'Kyoto University iUP financial support: full admission waivers, 4.5-year tuition waivers, up to JPY 120,000/month prep stipend, and MEXT track.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Kyoto University (International Undergraduate Program — Kyoto iUP), Kyoto, Japan' },
      { label: 'Admission & tuition waivers', value: 'Full admission fee waiver (JPY 28,200 prep + JPY 282,000 UG) & full/partial tuition waiver across 4.5 years (JPY 296,000 prep + JPY 535,800/yr UG)' },
      { label: 'Preparatory monthly allowance', value: 'Up to JPY 120,000/month during the 6-month preparatory course (merit-based corporate/foundation allowances in UG years)' },
      { label: 'How to request consideration', value: 'Select “Yes” inside the Kyoto iUP Online Application System — no separate form for fee waivers or preparatory allowance' },
    ],
    sections: [
      {
        headingEn: '4.5-year fee waiver table and up to JPY 120,000/month preparatory allowance',
        bodyEn:
          'The **Kyoto University International Undergraduate Program (Kyoto iUP)** combines a **six-month preparatory course** with a **four-year undergraduate degree** and offers dedicated financial support for all admitted Kyoto iUP students (Kyoto iUP notes that Kyoto University does not offer another university-run international undergraduate scholarship outside Kyoto iUP).\n\n- **Published fee waiver structure (4.5 years):**\n  - **Preparatory Course (6 months):** Application fee **JPY 9,800**; Admission fee **JPY 28,200 (full waiver applied)**; 6-month tuition **JPY 296,000 (full waiver applied)**.\n  - **Undergraduate Course (4 years):** Application fee **JPY 17,000**; Admission fee **JPY 282,000 (full waiver applied)**; Annual tuition **JPY 535,800 (full and partial waivers applied)**.\n- **Monthly living allowances & supporter awards:** During the six-month preparatory course, all Kyoto iUP students are eligible for a monthly allowance of **up to JPY 120,000 per month**. After matriculating into the four-year undergraduate course, eligible students may receive merit-based monthly allowances from supporting companies and organizations. Kyoto iUP’s Financial Support page lists supporter scholarships including the **Makoto Maki Memorial Kyoto iUP Scholarship**, **Nippon Shokubai Kyoto iUP Scholarship**, **Kyoto iUP, Kyoto University - JUGAS Supplementary Scholarship** (for students from Singapore), and **Asian Foundation for International Scholarship Interchange Kyoto iUP Scholarship**, alongside graduate-stage awards listed as the **Sysmex Scholarship for Kyoto iUP Graduates** and **Angel Group Scholarship for Kyoto iUP Graduates**.',
        sourceUrls: [
          'https://www.iup.kyoto-u.ac.jp/student-support/',
          'https://www.iup.kyoto-u.ac.jp/faq/financial-support/',
        ],
      },
      {
        headingEn: 'Integrated Online Application checkbox, MEXT University Recommendation, and FRF rules',
        bodyEn:
          'Candidates apply to Kyoto iUP strictly through the **Kyoto iUP Online Application System** (applications cannot be submitted through MEXT).\n\n- **No separate waiver application:** To be considered for the admission/tuition fee waivers and the preparatory-course monthly allowance, simply select **“Yes”** to the scholarship question inside the **Online Application System** when applying to Kyoto iUP. Applications for undergraduate merit-based monthly allowances take place later **during the preparatory course** once enrolled.\n- **MEXT University Recommendation & Fast Retailing Foundation:** Kyoto iUP holds spots to nominate selected successful Kyoto iUP applicants for the **MEXT Scholarship (University Recommendation)** (admission does not guarantee MEXT nomination). Separately, Kyoto iUP is a designated university for the **Fast Retailing Foundation (FRF) Scholarship** (for students from Indonesia and Vietnam), which requires applying to and being selected by FRF **before** applying to Kyoto iUP.\n- **No conditional offers:** Kyoto iUP states explicitly that it does not issue conditional offers or conditional-offer letters.\n\nThis guide provides general educational information, not financial or Japanese immigration advice — confirm current application cycles, scholarship renewal standards, and Japanese Student visa procedures on iup.kyoto-u.ac.jp and mofa.go.jp.',
        sourceUrls: [
          'https://www.iup.kyoto-u.ac.jp/student-support/',
          'https://www.iup.kyoto-u.ac.jp/faq/financial-support/',
          'https://www.iup.kyoto-u.ac.jp/apply/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I submit a separate application for the Kyoto iUP tuition waiver and preparatory allowance?',
        answerEn:
          'No. Kyoto iUP’s FAQ confirms you do not apply separately for admission/tuition fee waivers or the six-month preparatory monthly allowance — simply select “Yes” to the scholarship question in the Kyoto iUP Online Application System. Undergraduate merit-based monthly allowances are applied for during the preparatory course.',
        sourceUrls: ['https://www.iup.kyoto-u.ac.jp/faq/financial-support/'],
      },
      {
        questionEn: 'How much tuition is waived under Kyoto iUP?',
        answerEn:
          'Kyoto iUP’s published table shows full waivers applied to the JPY 28,200 preparatory admission fee, JPY 296,000 six-month preparatory tuition, and JPY 282,000 undergraduate admission fee, plus full or partial waivers applied to the JPY 535,800 annual undergraduate tuition.',
        sourceUrls: ['https://www.iup.kyoto-u.ac.jp/student-support/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'jlpt', 'eju'],
    relatedCollegeSlugs: ['kyoto-university', 'university-of-tokyo'],
    relatedGuideSlugs: [
      'kyoto-university-admission-guide',
      'japanese-government-scholarship-application-process',
    ],
    sources: [
      {
        label: 'Kyoto University iUP — Financial Support (4.5-Year Fee Waiver Table, JPY 120,000 Allowance & Supporters)',
        url: 'https://www.iup.kyoto-u.ac.jp/student-support/',
      },
      {
        label: 'Kyoto University iUP — FAQ 12: Financial Support (Application Checkbox, MEXT & Non-Conditional Offers)',
        url: 'https://www.iup.kyoto-u.ac.jp/faq/financial-support/',
      },
      {
        label: 'Kyoto University iUP — Application Process',
        url: 'https://www.iup.kyoto-u.ac.jp/apply/',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'Kyoto University iUP scholarship',
      'Kyoto iUP tuition fee waiver JPY 535800',
      'Kyoto iUP JPY 120000 preparatory allowance',
    ],
  },

  // ── 8. Russia & CIS — Minin University State & Named Scholarships ─────────
  {
    slug: 'minin-university-state-academic-social-and-named-scholarships-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'Minin University State & Named Scholarships Guide',
    descriptionEn:
      'Minin University (Nizhny Novgorod) statutory scholarships: 18 academic, social, regional, municipal, and named categories under sveden/grants.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Minin University (Kozma Minin Nizhny Novgorod State Pedagogical University), Nizhny Novgorod, Russia' },
      { label: 'Statutory stipend categories', value: '18 published categories covering state academic, enhanced academic, state social, postgraduate, Presidential, Government & named awards' },
      { label: 'Regional & municipal awards', value: 'Nizhny Novgorod Oblast education-family & Razuvaev PhD stipends; City of Nizhny Novgorod Minin & Pozharsky personal stipend' },
      { label: 'Governing regulatory basis', value: 'Russian Government Decree No. 1390 (as amended by No. 1033) & University Orders No. 1442ОД_О, 1443ОД_О (Nov 2024) and 1578ОД_О (Dec 2024)' },
    ],
    sections: [
      {
        headingEn: '18 statutory academic, social, regional, municipal, and named scholarship categories',
        bodyEn:
          'Under Russia’s mandatory institutional disclosure standard (**sveden/grants**), **Minin University** (**Kozma Minin Nizhny Novgorod State Pedagogical University**) publishes **18 active scholarship categories** available to qualifying students and postgraduate researchers across its faculties.\n\n- **Core state & postgraduate stipends:** (1) **State Academic Scholarship** for university students, (2) **State Social Scholarship**, (3) **Enhanced State Academic Scholarship** for high-achieving students, (4) **President of the Russian Federation Scholarship** for students and postgraduates, (5) **Government of the Russian Federation Scholarship**, and (6) **State Scholarship for Postgraduate Students (Aspiranty)**.\n- **Named academic, scientific & literary scholarships:** Named awards honouring **A.I. Solzhenitsyn**, **E.T. Gaidar**, **D.S. Likhachev**, **Academician I.N. Blokhina**, **A.M. Gorky**, **A.S. Pushkin**, **Academician Yu.B. Khariton**, and **Professor A.F. Khokhlov**.\n- **Nizhny Novgorod regional & city awards:** Regional support for students from **Nizhny Novgorod Oblast education-sector families**, the **Academician G.A. Razuvaev Regional Postgraduate Scholarship**, the **City of Nizhny Novgorod Personal Scholarship named after K. Minin and D. Pozharsky**, and the **Municipal Personal Scholarship for Socially Vulnerable Students**.',
        sourceUrls: ['https://mininuniver.ru/sveden/grants/'],
      },
      {
        headingEn: 'Governing orders, dormitory network, and paid-education disclosures',
        bodyEn:
          'Minin University administers its stipend fund under **Russian Government Decree No. 1390** (17 December 2016, as amended by **Decree No. 1033** of 28 June 2021) alongside updated institutional regulations enacted in late 2024:\n\n- **Institutional stipend orders:** **Order No. 1442ОД_О** (6 November 2024) on distribution of the scholarship fund, **Order No. 1443ОД_О** (6 November 2024) on procedures for awarding student scholarships, and **Order No. 1578ОД_О** (2 December 2024) governing scholarship funds and material support for secondary vocational education (**SPO**) learners.\n- **Campus dormitories & contract study:** Minin University lists **three student dormitories** in Nizhny Novgorod (**Dormitory No. 1** on prospekt Gagarina 6, **Dormitory No. 2** on ulitsa Beketova 6, and **Dormitory No. 3** on ulitsa Chelyuskintsev 17), while fee-paying students review current tuition contracts and statutory paid-education disclosures under **sveden/paid_edu**.\n\nThis guide provides general educational information, not financial or Russian immigration advice — confirm current monthly stipend amounts, budget-seat vs contract eligibility, and Russian Student visa procedures directly on mininuniver.ru.',
        sourceUrls: [
          'https://mininuniver.ru/sveden/grants/',
          'https://mininuniver.ru/sveden/paid_edu/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many scholarship categories does Minin University publish under sveden/grants?',
        answerEn:
          'Minin University’s statutory disclosure page lists 18 scholarship categories spanning federal state academic, enhanced academic, state social, postgraduate, Presidential, Government, named academic/literary, Nizhny Novgorod regional, and municipal personal stipends.',
        sourceUrls: ['https://mininuniver.ru/sveden/grants/'],
      },
      {
        questionEn: 'Which regulations govern Minin University’s student scholarship fund?',
        answerEn:
          'Minin University cites Russian Government Decree No. 1390 (amended by No. 1033) together with University Orders No. 1442ОД_О and 1443ОД_О (6 November 2024) for university students and Order No. 1578ОД_О (2 December 2024) for SPO students.',
        sourceUrls: ['https://mininuniver.ru/sveden/grants/'],
      },
    ],
    relatedExamSlugs: ['ege-russia', 'torfl'],
    relatedCollegeSlugs: ['minin-university', 'nnstu-alekseev'],
    relatedGuideSlugs: [
      'minin-university-nizhny-novgorod-admission-guide',
      'university-scholarships-and-fee-waivers-russia-cis',
    ],
    sources: [
      {
        label: 'Minin University — Statutory Scholarships & Student Support Disclosures (sveden/grants)',
        url: 'https://mininuniver.ru/sveden/grants/',
      },
      {
        label: 'Minin University — Paid Educational Services & Contract Disclosures (sveden/paid_edu)',
        url: 'https://mininuniver.ru/sveden/paid_edu/',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'Minin University scholarships Nizhny Novgorod',
      'Minin University sveden grants',
      'Nizhny Novgorod state academic and named scholarships',
    ],
  },

  // ── 9. India — Nitte (Deemed to be University) Merit & Excellence Awards ──
  {
    slug: 'nitte-university-merit-and-excellence-scholarships-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'Nitte University Merit & Excellence Scholarships Guide',
    descriptionEn:
      'Nitte (Deemed to be University) Mangaluru scholarships: B.Arch Merit & INR 90,000/yr Excellence tiers (20 seats), Hospitality aid, and renewal.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Nitte (Deemed to be University), Deralakatte, Mangaluru, Karnataka, India' },
      { label: 'B.Arch Excellence Scholarship', value: '20 seats (first-come, first-serve): reduced INR 90,000/annum tuition with >80% PCM (or 60% 10+3 Diploma) + NATA >=90' },
      { label: 'B.Arch Merit Tuition Tiers', value: 'Class 12 PCM >90% -> INR 1,85,000/yr; >85–90% -> INR 2,10,000/yr; 80–85% -> INR 2,35,000/yr' },
      { label: 'Hospitality & First-Grade Concessions', value: 'BSc Hospitality: INR 15,000 (80–90%) / INR 20,000 (>90%); Dr. NSAM First Grade College: INR 15,000 (Nitte PUC) / INR 10,000 (others)' },
    ],
    sections: [
      {
        headingEn: 'B.Arch Merit tiers and 20-seat NATA Excellence Scholarship at Nitte Institute of Architecture',
        bodyEn:
          '**Nitte (Deemed to be University)** (Mangaluru, Karnataka) publishes structured merit-based tuition concessions for Indian nationals who have passed Class 12 in India across participating constituent institutes, alongside state **SSP Scholarship** portal guidance.\n\n- **B.Arch Merit Scholarships (Nitte Institute of Architecture):** Indian nationals passing Class 12 in India with **more than 80% marks in Physics, Chemistry, and Mathematics (PCM)** pay reduced annual tuition according to three bands: **>90% PCM → INR 1,85,000/annum**, **>85%–90% PCM → INR 2,10,000/annum**, and **80%–85% PCM → INR 2,35,000/annum**.\n- **B.Arch Excellence Scholarships (20 seats, first-come, first-serve):** Twenty earmarked seats reduce annual tuition to **INR 90,000 per annum**. Candidates must be Indian nationals who passed **Class 12 (2026) in the First Attempt with >80% aggregate in PCM**, OR passed a **10+3 Diploma Examination in the First Attempt with >=60% aggregate**, AND achieved a **NATA 2026 score of 90 or more** (best of 3 attempts). Nitte explicitly specifies that **JEE-qualified candidates must also appear for NATA** and meet the criteria above to qualify for the Excellence Scholarship.',
        sourceUrls: ['https://nitte.edu.in/scholarships.php'],
      },
      {
        headingEn: 'Hospitality & Dr. NSAM concessions, renewal rules, and official verification',
        bodyEn:
          'Beyond Architecture, Nitte publishes Class 12 merit fee concessions for Hospitality and First-Grade programmes:\n\n- **Nitte Institute of Hospitality Services (BSc Hons Hotel Management, Culinary Arts & Management, Airlines, Tourism & Hospitality):** Indian nationals passing Class 12 (2026) in the **First Attempt** with over 80% marks receive an annual tuition concession of **INR 15,000** for **80%–90%** marks or **INR 20,000** for **>90%** marks.\n- **Dr. NSAM First Grade College, Nitte:** Students securing **90% or more** in the 2026 Class 12 examination receive a **first-year fee concession** of **INR 15,000** (for Nitte PUC students) or **INR 10,000** (for other students).\n- **Continuation rule & contacts:** For both Architecture and Hospitality programmes, scholarship/fee-concession benefits extend to subsequent years of study **only if the student clears semester examinations in the first attempt and maintains campus discipline** (Admissions helpline: **+91 95131 88844**; **info@nitte.edu.in**; 6th Floor, University Enclave, Medical Sciences Complex, Deralakatte, Mangaluru 575018).\n\nThis guide provides general educational information, not financial or regulatory advice — verify active academic-year scholarship slabs, full programme fees, and SSP portal dates directly on nitte.edu.in.',
        sourceUrls: [
          'https://nitte.edu.in/scholarships.php',
          'https://nitte.edu.in/fee-structure.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can JEE-qualified B.Arch applicants claim the Nitte Excellence Scholarship without NATA?',
        answerEn:
          'No. Nitte’s official scholarships page states that JEE-qualified candidates are still required to appear for NATA and achieve a score of 90 or more (best of 3 attempts) alongside >80% PCM in Class 12 (first attempt) or 60% in a 10+3 Diploma (first attempt) to qualify for one of the 20 Excellence Scholarship seats (INR 90,000/annum tuition).',
        sourceUrls: ['https://nitte.edu.in/scholarships.php'],
      },
      {
        questionEn: 'What is required to keep a Nitte B.Arch or Hospitality scholarship in later years?',
        answerEn:
          'Nitte specifies that the scholarship or fee concession extends to subsequent years of study only if the student clears semester examinations in the first attempt and maintains discipline on campus.',
        sourceUrls: ['https://nitte.edu.in/scholarships.php'],
      },
    ],
    relatedExamSlugs: ['nata', 'jee-main'],
    relatedCollegeSlugs: ['nitte-university', 'srinivas-university-mangaluru'],
    relatedGuideSlugs: [
      'nitte-university-mangaluru-admission-guide',
      'merit-cum-means-scholarships-guide',
    ],
    sources: [
      {
        label: 'Nitte (Deemed to be University) — Official Scholarships (B.Arch, Hospitality, Dr. NSAM & SSP)',
        url: 'https://nitte.edu.in/scholarships.php',
      },
      {
        label: 'Nitte (Deemed to be University) — Program Fee Structure (UG/PG General & NRI)',
        url: 'https://nitte.edu.in/fee-structure.php',
      },
    ],
    lastVerified: '2026-12-13',
    keywords: [
      'Nitte University scholarships Mangaluru',
      'Nitte B.Arch Excellence Scholarship NATA 90',
      'Nitte Institute of Hospitality Services fee concession',
    ],
  },
];

/**
 * Bidirectional reverse links from existing institution admission guides to the
 * 9 new Wave 20A single-award scholarship guides. Preserves each existing guide's
 * original lastVerified and stamps contentUpdated: '2026-12-13' only when
 * lastVerified < '2026-12-13' (§5).
 */
const WAVE20A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-university-of-nottingham': [
    'university-of-nottingham-developing-solutions-masters-scholarship-guide',
  ],
  'apply-to-eth-zurich-international': [
    'eth-zurich-excellence-scholarship-esop-guide',
  ],
  'university-of-victoria-admission-guide': [
    'university-of-victoria-entrance-scholarships-guide',
  ],
  'how-to-get-into-duke': [
    'duke-university-karsh-international-scholars-program-guide',
  ],
  'uts-university-of-technology-sydney-admission-guide': [
    'uts-vice-chancellors-international-undergraduate-scholarship-guide',
  ],
  'rit-dubai-admission-guide': [
    'rit-dubai-academic-and-deans-merit-scholarships-guide',
  ],
  'kyoto-university-admission-guide': [
    'kyoto-university-iup-financial-support-and-tuition-waiver-guide',
  ],
  'minin-university-nizhny-novgorod-admission-guide': [
    'minin-university-state-academic-social-and-named-scholarships-guide',
  ],
  'nitte-university-mangaluru-admission-guide': [
    'nitte-university-merit-and-excellence-scholarships-guide',
  ],
};

export function applyWave20AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE20A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
  if (!extra) return guide;
  const merged = Array.from(new Set([...guide.relatedGuideSlugs, ...extra]));
  if (merged.length === guide.relatedGuideSlugs.length) return guide;
  return {
    ...guide,
    relatedGuideSlugs: merged,
    ...(guide.lastVerified < '2026-12-13' ? { contentUpdated: '2026-12-13' } : {}),
  };
}
