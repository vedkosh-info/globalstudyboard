import type { Guide } from '@/lib/guides';

/**
 * Wave 26A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations):
 *   1. uk-ireland          — Exeter Excellence Scholarships 2027/28 (University of Exeter, UK)
 *   2. europe              — Uppsala University Global Scholarship (Uppsala University, Sweden)
 *   3. canada              — USask Entrance, Best & Brightest & International Excellence Scholarships (University of Saskatchewan, Canada)
 *   4. usa                 — Jefferson & Walentas Scholarships (University of Virginia, USA)
 *   5. australia-nz        — Western Sydney University International Undergraduate Scholarships (Sydney, Australia)
 *   6. middle-east         — American University of Sharjah (AUS) President’s, Chancellor’s & Merit Scholarships (Sharjah, UAE)
 *   7. east-southeast-asia — Nanyang Scholarship (Nanyang Technological University, Singapore)
 *   8. russia              — ITMO University Tuition-Free Studies, Mega Competition & State Stipends (St. Petersburg, Russia)
 *   9. india               — IIT Hyderabad Merit-cum-Means (MCM) & SC/ST Institute Scholarships (Hyderabad, India)
 *
 * Every award value, eligibility criterion, deadline, exclusion, and URL was verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true) official Tier-1 pages on 2026-12-14.
 */
export const WAVE26A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Exeter Excellence Scholarships 2027/28 ──────────────
  {
    slug: 'university-of-exeter-exeter-excellence-scholarships-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'Exeter Excellence Scholarships 2027/28 (University of Exeter)',
    descriptionEn:
      'Exeter Excellence Scholarships 2027/28: 150 UG (£15,000/year recurring) & 150 PGT (£15,000 Year 1) international tuition discounts & Round 1 dates.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Exeter, Exeter & Cornwall, United Kingdom' },
      { label: 'Number & value', value: '150 Undergraduate (£15,000 each eligible year) & 150 Postgraduate Taught (£15,000 first year) tuition reductions for 2027/28' },
      { label: 'Round 1 deadlines', value: 'Undergraduate: 4 March 2027 (outcome by 6 April 2027); Masters: 28 January 2027 (outcome by 25 February 2027)' },
      { label: 'Academic benchmark', value: 'Offer holder with International fee status (self-funded), equivalent to GCE A-level AAB (UG) or UK 2:1 (PGT), plus 300-word statement' },
    ],
    sections: [
      {
        headingEn: '150 Undergraduate and 150 Postgraduate Taught £15,000 tuition awards for 2027/28',
        bodyEn:
          'For **September 2027** entry (**2027/28**), the **University of Exeter** offers **150 Exeter Excellence Undergraduate Scholarships** and **150 Exeter Excellence Postgraduate Taught (Masters) Scholarships** to outstanding self-funded international fee-paying students (including EU students paying International fees in 2027/28).\n\n- **Undergraduate award structure:** Worth **£15,000 each eligible year of study**, applied directly as a recurring reduction in international tuition fees. Applicants must hold a conditional or unconditional offer to enter **Year 1 directly** of an eligible UK campus-based undergraduate degree in September 2027 (students progressing from the University of Exeter International Study Centre International Foundation are ineligible) and demonstrate achievement or predicted grades equivalent to **GCE A-level AAB**.\n- **Postgraduate Taught award structure:** Worth **£15,000**, applied as a first-year international tuition fee reduction (non-recurring in subsequent years) for offer holders demonstrating the equivalent of a **UK upper second-class (2:1)** undergraduate degree.\n- **Excluded programmes:** Ineligible undergraduate courses are **BMBS Medicine**, **BSc Medical Imaging (Diagnostic Radiography)**, **Dual LLB/JD with the Chinese University of Hong Kong**, **Brickfields Asia College LLB Law**, and **Degree Apprenticeships**. Ineligible master’s courses include the **One Planet MBA**, **MRes Economics**, **MRes Finance (Pathway to PhD)**, **MSc Island Biodiversity and Conservation**, **CEDAR Clinical Psychology**, and **DEdPsych** programmes.',
        sourceUrls: [
          'https://www.exeter.ac.uk/study/funding/exeterexcellence/',
          'https://www.exeter.ac.uk/study/funding/award/?id=5910',
          'https://www.exeter.ac.uk/study/funding/award/?id=5911',
        ],
      },
      {
        headingEn: 'Round 1 deadlines, 300-word personal statement, and non-stacking rules',
        bodyEn:
          'Candidates must hold a programme offer before submitting the online Exeter Excellence scholarship webform.\n\n- **300-word personal statement:** Both Undergraduate and Masters applicants answer two prompts (up to **150 words** each; **300 words** total) covering personal academic/career aspirations and how they will contribute to and represent the Exeter community on and off campus.\n- **Round 1 dates:** Undergraduate Round 1 closes **Thursday 4 March 2027 (11:59 GMT)** with email outcomes by **Tuesday 6 April 2027**. Postgraduate Taught Round 1 closes **Thursday 28 January 2027** with outcomes by **Thursday 25 February 2027**.\n- **Non-combinable policy:** Exeter Excellence Scholarships **cannot be combined with any other University of Exeter scholarship** and are intended strictly for self-funded students.\n\nThis guide provides general educational information, not UK immigration or financial advice — confirm active round availability, eligible departments, full Terms and Conditions, and UKVI Student visa rules directly on exeter.ac.uk and gov.uk.',
        sourceUrls: [
          'https://www.exeter.ac.uk/study/funding/award/?id=5910',
          'https://www.exeter.ac.uk/study/funding/award/?id=5911',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the Exeter Excellence Scholarship renew every year for undergraduate degrees?',
        answerEn:
          'Yes for undergraduate awards: the 2027/28 Exeter Excellence Undergraduate Scholarship provides a recurring £15,000 international tuition fee reduction for each eligible year of study. The Postgraduate Taught award provides £15,000 for the first year only and does not recur.',
        sourceUrls: [
          'https://www.exeter.ac.uk/study/funding/exeterexcellence/',
          'https://www.exeter.ac.uk/study/funding/award/?id=5910',
          'https://www.exeter.ac.uk/study/funding/award/?id=5911',
        ],
      },
      {
        questionEn: 'What are the Round 1 deadlines for Exeter Excellence Scholarships 2027/28?',
        answerEn:
          'Round 1 closes on Thursday 28 January 2027 for Postgraduate Taught applicants (outcomes by 25 February 2027) and Thursday 4 March 2027 at 11:59 GMT for Undergraduate applicants (outcomes by 6 April 2027).',
        sourceUrls: [
          'https://www.exeter.ac.uk/study/funding/award/?id=5910',
          'https://www.exeter.ac.uk/study/funding/award/?id=5911',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic', 'a-levels'],
    relatedCollegeSlugs: ['university-of-exeter'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-exeter',
      'university-of-sheffield-international-undergraduate-scholarship-guide',
    ],
    sources: [
      { label: 'University of Exeter — Exeter Excellence Scholarships 2027/28 Overview', url: 'https://www.exeter.ac.uk/study/funding/exeterexcellence/' },
      { label: 'University of Exeter — Exeter Excellence 2027/28 Undergraduate Award Details', url: 'https://www.exeter.ac.uk/study/funding/award/?id=5910' },
      { label: 'University of Exeter — Exeter Excellence 2027/28 Postgraduate Taught Award Details', url: 'https://www.exeter.ac.uk/study/funding/award/?id=5911' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Exeter Excellence Scholarships 2027 2028',
      'University of Exeter 15000 international scholarship',
      'UK undergraduate masters tuition discount Exeter',
    ],
  },

  // ── 2. Europe — Uppsala University Global Scholarship (Sweden) ────────────
  {
    slug: 'uppsala-university-global-scholarship-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'Uppsala University Global Scholarship (Sweden) Guide',
    descriptionEn:
      'Uppsala University Global Scholarship: 100% full tuition coverage for non-EU/EEA/Swiss Master’s students, 1st-priority rule & 2-step application.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & funder', value: 'Uppsala University, Sweden (funded by the Swedish Council for Higher Education)' },
      { label: 'Coverage & exclusion', value: 'Covers 100% of tuition fees for an international Master’s programme; does NOT cover living expenses' },
      { label: 'Citizenship rule', value: 'Citizens of countries outside the EU/EEA and Switzerland required to pay Swedish tuition fees' },
      { label: 'First-priority rule', value: 'Eligible Uppsala Master’s programme must be ranked #1 (first priority) on universityadmissions.se before deadline' },
    ],
    sections: [
      {
        headingEn: 'Full Master’s tuition coverage, eligibility, and first-priority ranking rule',
        bodyEn:
          'Funded by the **Swedish Council for Higher Education**, the **Uppsala University Global Scholarship** covers the **full tuition fee** for an international **Master’s programme** at **Uppsala University** for fee-paying citizens of countries outside the **EU/EEA and Switzerland**.\n\n- **Living expenses excluded:** Uppsala University explicitly states that the scholarship **does not cover living expenses**; recipients must arrange independent funding for accommodation and Swedish residence-permit maintenance requirements.\n- **Strict first-priority condition:** You can only be awarded an Uppsala University Global Scholarship for a Master’s programme at Uppsala University ranked as your **first priority** (the highest-ranked choice among up to four programmes on **universityadmissions.se**).\n- **Admission completeness:** You must meet programme entry requirements and ensure both the **application fee** and **complete supporting documents** reach University Admissions before the official deadline (late applications are ineligible).',
        sourceUrls: [
          'https://www.uu.se/en/study/masters-studies/scholarships/uppsala-university-scholarships',
          'https://www.uu.se/en/study/masters-studies/scholarships/application-guide',
        ],
      },
      {
        headingEn: 'Two-step scholarship application process and single-award cap',
        bodyEn:
          'Applying for admission and applying for Uppsala University scholarships are **two separate application procedures**.\n\n- **Step 1 — Programme application:** Submit your international Master’s application on **universityadmissions.se** with Uppsala University as **first priority** before the deadline, and save your **eight-digit personal application number**.\n- **Step 2 — Online scholarship form:** During Uppsala’s open scholarship window, complete the dedicated online scholarship form providing your personal details, selected Uppsala scholarship(s), and eight-digit University Admissions application number. No extra documents are uploaded on the scholarship form, though a motivation statement is required.\n- **One Uppsala award maximum:** Applicants who meet eligibility criteria for multiple Uppsala scholarships (such as region-specific tuition awards) may select them on the same online form, but each student can be awarded **at most one scholarship** from Uppsala University.\n\nThis guide provides general educational information, not Swedish legal or immigration advice — confirm active annual University Admissions and scholarship application windows, tuition schedules, and Migrationsverket living-fund thresholds directly on uu.se and universityadmissions.se.',
        sourceUrls: [
          'https://www.uu.se/en/study/masters-studies/scholarships/uppsala-university-scholarships',
          'https://www.uu.se/en/study/masters-studies/scholarships/application-guide',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the Uppsala University Global Scholarship cover living costs in Sweden?',
        answerEn:
          'No. The Uppsala University Global Scholarship covers the full tuition fee for an international Master’s programme at Uppsala University but does not cover living expenses.',
        sourceUrls: [
          'https://www.uu.se/en/study/masters-studies/scholarships/uppsala-university-scholarships',
        ],
      },
      {
        questionEn: 'Do I have to rank Uppsala University first on universityadmissions.se to qualify?',
        answerEn:
          'Yes. Uppsala University awards the Global Scholarship only for an international Master’s programme ranked as your first priority of choice on universityadmissions.se, and you must then submit Uppsala’s separate online scholarship form using your eight-digit application number.',
        sourceUrls: [
          'https://www.uu.se/en/study/masters-studies/scholarships/uppsala-university-scholarships',
          'https://www.uu.se/en/study/masters-studies/scholarships/application-guide',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['uppsala-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-uppsala-university',
      'lund-university-global-scholarship-guide',
    ],
    sources: [
      { label: 'Uppsala University — Uppsala University Scholarships (Global Scholarship Eligibility)', url: 'https://www.uu.se/en/study/masters-studies/scholarships/uppsala-university-scholarships' },
      { label: 'Uppsala University — Scholarship Application Guide (Two-Step Process)', url: 'https://www.uu.se/en/study/masters-studies/scholarships/application-guide' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Uppsala University Global Scholarship',
      'Sweden full tuition Masters scholarship Uppsala',
      'Uppsala first priority universityadmissions.se scholarship',
    ],
  },

  // ── 3. Canada — University of Saskatchewan Entrance & International Awards ─
  {
    slug: 'university-of-saskatchewan-entrance-and-international-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'University of Saskatchewan Entrance & International Scholarships',
    descriptionEn:
      'USask entrance scholarships: 600 automatic CAD 5,000 awards, Best & Brightest (CAD 24k–40k), International Excellence (CAD 10k) & IB (CAD 20k).',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Saskatchewan (USask), Saskatoon, Saskatchewan, Canada' },
      { label: 'Automatic entrance awards', value: '600 USask Entrance Scholarships worth CAD 5,000 each (Dec 1 admission & transcript deadline; min 18 credit units)' },
      { label: 'Renewable top tier', value: 'Best & Brightest Entrance Scholarships: CAD 24,000 to CAD 40,000 over 4 years (Dec 1 admission; Dec 15 PAWS form)' },
      { label: 'International awards', value: 'International Excellence Award (CAD 10,000) & IB Excellence Award (CAD 20,000) by Feb 15; provincial HS awards (CAD 10k–15k) by May 1' },
    ],
    sections: [
      {
        headingEn: 'Automatic CAD 5,000 USask Entrance Scholarships and Best & Brightest renewable awards',
        bodyEn:
          'The **University of Saskatchewan (USask)** structures entering undergraduate awards around clear admission and scholarship submission deadlines.\n\n- **USask Entrance Scholarships (CAD 5,000 — automatic):** USask awards **600 scholarships** valued at **CAD 5,000** each year automatically based on admission average across direct-entry colleges (**Agriculture and Bioresources**, **Arts and Science**, **Dentistry**, **Education**, **Engineering**, **Kinesiology**, and **Edwards School of Business**). High school applicants (or graduates with fewer than 18 transferable post-secondary credit units) must submit the online admission application, fee, and transcripts by **December 1**. Offers begin going out in late April and apply to tuition/fees by mid-September once enrolled in at least **18 credit units** across Fall and Winter (September–April) with final official transcripts received.\n- **Best and Brightest Entrance Scholarships (CAD 24,000–40,000 over 4 years):** USask’s highest-valued renewable scholarships evaluate academics, leadership, and school/community contributions — including **President’s First & Best Scholarships** (**CAD 40,000** = CAD 10,000/yr), **Edwards Undergraduate Scholarships** (**CAD 36,000** = CAD 9,000/yr), **Chancellors’** and **USask Entrance Scholarships** (**CAD 30,000** = CAD 7,500/yr), and **Agriculture & Bioresources Renewable Scholarships** (**CAD 24,000** = CAD 6,000/yr), with five **Circle of Honour Awards** designated for Indigenous students. Applicants must apply for admission by **December 1** and submit the Best and Brightest application in **PAWS** by **December 15**.',
        sourceUrls: ['https://admissions.usask.ca/money/scholarships.php'],
      },
      {
        headingEn: 'International Excellence, IB Excellence, and Canadian high school international awards',
        bodyEn:
          'International undergraduate entrants are automatically assessed for dedicated academic-achievement awards based on their admission application deadline.\n\n- **February 15 admission deadline (documents due March 1):** Automatic consideration for the **University of Saskatchewan International Excellence Award** (**CAD 10,000**, 1 offered) and the **International Baccalaureate (IB) Excellence Award** (**CAD 20,000**, 1 offered for international students completing the IB Diploma Programme), alongside **Competitive Entrance Awards** (scholarship/bursary applications due **March 1**).\n- **May 1 admission deadline (provincial Canadian high school international awards & Indigenous Students from USA Awards):** Automatic consideration for **International Student from Saskatchewan Awards** (**CAD 15,000**, 4 offered) and **CAD 10,000** awards for top new international undergraduates applying from high schools in **Manitoba**, **Alberta**, or **British Columbia** (temporary residents in Canada during Year 1), plus two **CAD 10,000 Indigenous Students from USA Awards**.\n\nThis guide provides general educational information, not Canadian immigration or financial advice — verify active annual scholarship terms, PAWS application steps, 2026–27 tuition schedules, and IRCC study-permit rules directly on admissions.usask.ca and canada.ca.',
        sourceUrls: [
          'https://admissions.usask.ca/money/scholarships.php',
          'https://admissions.usask.ca/money/tuition.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What deadlines apply to USask Entrance and Best and Brightest Scholarships?',
        answerEn:
          'To be considered automatically for the 600 CAD 5,000 USask Entrance Scholarships, submit your admission application, fee, and transcripts by December 1. For Best and Brightest renewable scholarships (CAD 24,000–40,000), apply for admission by December 1 and submit the scholarship form in PAWS by December 15.',
        sourceUrls: ['https://admissions.usask.ca/money/scholarships.php'],
      },
      {
        questionEn: 'Do international students need a separate form for the USask International Excellence or IB Excellence Awards?',
        answerEn:
          'No. International students are considered automatically upon admission for the CAD 10,000 International Excellence Award and CAD 20,000 IB Excellence Award if they apply for admission by February 15 (with documents due March 1).',
        sourceUrls: ['https://admissions.usask.ca/money/scholarships.php'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'international-baccalaureate'],
    relatedCollegeSlugs: ['university-of-saskatchewan'],
    relatedGuideSlugs: [
      'university-of-saskatchewan-admission-guide',
      'university-of-manitoba-international-excellence-entrance-scholarship-guide',
    ],
    sources: [
      { label: 'University of Saskatchewan — Scholarships and Bursaries (Entrance, Best & Brightest & International)', url: 'https://admissions.usask.ca/money/scholarships.php' },
      { label: 'University of Saskatchewan — 2026–27 Tuition and Costs', url: 'https://admissions.usask.ca/money/tuition.php' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'University of Saskatchewan entrance scholarships',
      'USask Best and Brightest International Excellence Award',
      'Canada undergraduate scholarships Saskatchewan',
    ],
  },

  // ── 4. USA — University of Virginia Jefferson & Walentas Scholarships ─────
  {
    slug: 'university-of-virginia-jefferson-and-walentas-scholarships-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'University of Virginia Jefferson & Walentas Scholarships Guide',
    descriptionEn:
      'Jefferson & Walentas Scholarships at UVA: full 4-year undergraduate support, enrichment travel, school nomination by Dec 1, need- & citizenship-blind.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & university', value: 'Jefferson Scholars Foundation for study at the University of Virginia (UVA), Charlottesville, VA' },
      { label: 'Coverage & enrichment', value: 'Full financial support for four years of undergraduate study plus travel abroad, career development & Scholar/alumni network' },
      { label: 'Eligibility & openness', value: 'School-nominated graduating high school seniors; need-blind and citizenship-blind (Walentas for first-generation students)' },
      { label: 'Annual deadline', value: 'December 1 for both school-official and nominee nomination materials (separate from UVA Common App)' },
    ],
    sections: [
      {
        headingEn: 'Four-year full financial support, Walentas first-generation track, and selection pillars',
        bodyEn:
          'Administered independently by the **Jefferson Scholars Foundation**, the **Jefferson Scholarship** and **Walentas Scholarship** provide **full financial support for four years** of undergraduate study at the **University of Virginia (UVA)**, paired with enrichment opportunities including travel abroad, career development, and access to the Foundation’s network of Scholars, Fellows, alumni, and volunteers.\n\n- **Selection criteria:** Nominees are evaluated strictly on demonstrated **leadership**, **scholarship** (strong academic performance), and **engaged citizenship** across school, home, work, or community life. The Foundation explicitly **does not consider financial need, citizenship status, or demonstrated interest in UVA** during selection.\n- **Walentas Scholarship eligibility:** In addition to standard graduating-class eligibility, Walentas nominees must be **first-generation college-bound**, defined as neither parent nor primary guardian having earned a bachelor’s degree (or international equivalent) by the start of the student’s final year of high school.\n- **Regional participation:** Not every geographic region can nominate for both awards; each school’s nomination portal displays which scholarship(s) are available.',
        sourceUrls: ['https://www.jeffersonscholars.org/overview-jefferson-and-walentas-scholarships'],
      },
      {
        headingEn: 'Mandatory school nomination, December 1 deadline, and independence from UVA Admission',
        bodyEn:
          'Students **cannot self-nominate** — an eligible student must be an enrolled member of the current graduating class (not previously nominated and without a diploma yet) selected by their current high school.\n\n- **School official materials:** The nominating school submits basic nominee details, school scholastic information, **one letter of recommendation**, **transcript**, and **school profile** (students who transferred ahead of or during final year are nominated by their current school, though supporting documents may come from the prior school).\n- **Nominee materials:** The nominated student submits contact details, activities, awards, and **two essays** (a **personal essay** and a **leadership essay**).\n- **December 1 deadline & separate portal:** All nomination materials from both school officials and nominees are due **December 1**. Because the Jefferson Scholars Foundation is separate from the **UVA Office of Undergraduate Admission** and has no access to Common Application records, nominees must also apply separately to UVA (the Foundation encourages nominating students willing to complete the full process and apply to UVA, which may mean foregoing a binding application elsewhere).\n\nThis guide provides general educational information, not legal, financial, or U.S. immigration advice — confirm active regional nomination windows, UVA admission deadlines, and F-1 student visa requirements directly on jeffersonscholars.org and virginia.edu.',
        sourceUrls: ['https://www.jeffersonscholars.org/overview-jefferson-and-walentas-scholarships'],
      },
    ],
    faqs: [
      {
        questionEn: 'Are international students eligible for the Jefferson and Walentas Scholarships at UVA?',
        answerEn:
          'Yes, provided their high school is eligible to nominate in its region. The Jefferson Scholars Foundation states that it does not consider citizenship status or financial need in the selection process.',
        sourceUrls: ['https://www.jeffersonscholars.org/overview-jefferson-and-walentas-scholarships'],
      },
      {
        questionEn: 'Can students apply directly for a Jefferson Scholarship without a school nomination?',
        answerEn:
          'No. Nominees must be selected by their high school and both school officials and nominees must submit all required nomination documents — including one recommendation, transcript, school profile, and personal and leadership essays — by December 1.',
        sourceUrls: ['https://www.jeffersonscholars.org/overview-jefferson-and-walentas-scholarships'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['university-of-virginia'],
    relatedGuideSlugs: [
      'university-of-virginia-admission-guide',
      'emory-university-scholar-programs-guide',
    ],
    sources: [
      { label: 'Jefferson Scholars Foundation — Overview of Jefferson and Walentas Scholarships (Criteria, Eligibility & Dec 1 Deadline)', url: 'https://www.jeffersonscholars.org/overview-jefferson-and-walentas-scholarships' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'University of Virginia Jefferson Scholarship',
      'Walentas Scholarship UVA first generation',
      'UVA full ride merit scholarship nomination December 1',
    ],
  },

  // ── 5. Australia & NZ — Western Sydney University International UG Awards ─
  {
    slug: 'western-sydney-university-international-undergraduate-scholarships-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'Western Sydney University International Undergraduate Scholarships',
    descriptionEn:
      'Western Sydney University automatic international UG scholarships: AUD 3k/6k/yr (2026) and AUD 5k/10k/yr (2027) tuition waivers, rules & exclusions.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Western Sydney University, Greater Western Sydney, New South Wales, Australia' },
      { label: '2026 & 2027 annual values', value: '2026 start: AUD 3,000 or AUD 6,000/yr (up to 3 yrs / 240 cp); 2027 start: AUD 5,000 or AUD 10,000/yr for CRICOS duration' },
      { label: 'Application process', value: 'Automatic assessment on every new CRICOS undergraduate admission application — no separate form required' },
      { label: 'Key exclusions', value: 'Excludes Doctor of Medicine, Sydney City campus, deferrals, >160 cp credit, and other tuition scholarships (Nursing eligible for AUD 3k/5k tier)' },
    ],
    sections: [
      {
        headingEn: 'Automatic multi-year tuition waivers for 2026 and 2027 commencing students',
        bodyEn:
          '**Western Sydney University (WSU)** automatically assesses all new international coursework applications for its multi-year **International Undergraduate Scholarships** based on academic merit in a completed Year 12 qualification or equivalent — **no separate scholarship application is required**, and successful offers appear directly in the Offer of Admission letter.\n\n- **2026 commencement tiers:** Eligible new international students commencing in 2026 can receive **AUD 6,000 per year** or **AUD 3,000 per year** toward tuition fees for up to **240 credit points or three years maximum** across CRICOS-registered undergraduate degrees (**Bachelor of Nursing** applicants remain eligible for the **AUD 3,000/year** tier; **Bachelor of Clinical Science (Medicine)/Doctor of Medicine** is excluded).\n- **2027 commencement tiers:** New international students commencing in 2027 can receive **AUD 10,000 per year** or **AUD 5,000 per year** for the **CRICOS-registered duration** of their principal degree, subject to ongoing scholarship eligibility (**Bachelor of Nursing** applicants remain eligible for the **AUD 5,000/year** tier; **Bachelor of Clinical Science (Medicine)/Doctor of Medicine** is excluded).\n- **Tuition waiver scope:** The award operates solely as a tuition fee waiver and **does not cover** living expenses, accommodation, transport, Overseas Student Health Cover (OSHC), or the Student Services and Amenities Fee (SSAF).',
        sourceUrls: [
          'https://www.westernsydney.edu.au/international/applying/fees-and-costs/scholarships/international-scholarships-undergraduate',
          'https://www.westernsydney.edu.au/international/applying/fees-and-costs',
        ],
      },
      {
        headingEn: 'Citizenship rules, Sydney City campus exclusion, advanced standing, and non-deferral',
        bodyEn:
          'Applicants must be full-fee international students (not citizens of Australia or New Zealand and not Australian permanent residents; if visa status changes to domestic/PR during study, the scholarship discontinues).\n\n- **Non-eligible pathways:** Students are excluded if they apply for a program at the **Sydney City campus**, come as study-abroad/exchange students, are already enrolled in a WSU undergraduate degree, hold another WSU or external partial/full tuition scholarship, require **fewer than 80 credit points** to finish, or receive **more than 160 credit points in advanced standing** (with lower credit transfers, the scholarship applies to the reduced duration without exceeding the annual cap).\n- **Strict non-deferral condition:** Recipients must commence study in the exact session and year stated on their offer letter — **commencement may not be deferred**.\n\nThis guide provides general educational information, not Australian migration or financial advice — confirm active academic cut-offs, CRICOS tuition tables, Subclass 500 financial benchmarks (AUD 29,710/year cited on WSU’s costs page), and scholarship terms directly on westernsydney.edu.au and homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.westernsydney.edu.au/international/applying/fees-and-costs/scholarships/international-scholarships-undergraduate',
          'https://www.westernsydney.edu.au/international/applying/fees-and-costs',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need to submit a separate form for Western Sydney University’s International Undergraduate Scholarships?',
        answerEn:
          'No. All new international applications for eligible CRICOS-registered undergraduate degrees are automatically assessed on Year 12 (or equivalent) academic merit, with any award included in the Offer of Admission letter.',
        sourceUrls: [
          'https://www.westernsydney.edu.au/international/applying/fees-and-costs/scholarships/international-scholarships-undergraduate',
        ],
      },
      {
        questionEn: 'Are Bachelor of Nursing or Sydney City campus programs eligible for the 2027 WSU scholarships?',
        answerEn:
          'Bachelor of Nursing applicants are eligible for the AUD 5,000/year tier in 2027 (AUD 3,000/year in 2026), whereas Bachelor of Clinical Science (Medicine)/Doctor of Medicine and programs located at the Sydney City campus are excluded.',
        sourceUrls: [
          'https://www.westernsydney.edu.au/international/applying/fees-and-costs/scholarships/international-scholarships-undergraduate',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['western-sydney-university'],
    relatedGuideSlugs: [
      'western-sydney-university-admission-guide',
      'cdu-vice-chancellors-international-high-achievers-scholarship-guide',
    ],
    sources: [
      { label: 'Western Sydney University — International Scholarships Undergraduate (2026 & 2027 Terms)', url: 'https://www.westernsydney.edu.au/international/applying/fees-and-costs/scholarships/international-scholarships-undergraduate' },
      { label: 'Western Sydney University — International Fees and Costs', url: 'https://www.westernsydney.edu.au/international/applying/fees-and-costs' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Western Sydney University international undergraduate scholarships',
      'WSU 10000 5000 2027 Australia scholarship',
      'automatic international tuition waiver Sydney',
    ],
  },

  // ── 6. Middle East — AUS President’s, Chancellor’s & Merit Scholarships ───
  {
    slug: 'american-university-of-sharjah-presidents-and-merit-scholarships-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'AUS President’s, Chancellor’s & Merit Scholarships (Sharjah, UAE)',
    descriptionEn:
      'American University of Sharjah scholarships: 100% President’s & Chancellor’s awards (Fall 2027 Apr 1 deadline), automatic 10%–20% Merit & grants.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'American University of Sharjah (AUS), Sharjah, United Arab Emirates' },
      { label: 'President’s Scholarship', value: 'Non-UAE secondary grads: 100% tuition & lab fees, housing, monthly stipend, 3 round-trip tickets, medical insurance & app fee waiver' },
      { label: 'Fall 2027 deadline', value: 'April 1, 2027 (requires AUS admission offer first; online portal via AUS VPN); Sharakah nomination deadline May 27, 2027' },
      { label: 'Automatic Merit & stacking', value: 'Automatic 10%–20% Merit Scholarship (95%+ Grades 10–11); combined financial grant, merit & Family Tuition Grant capped at 55%' },
    ],
    sections: [
      {
        headingEn: '100% President’s Scholarship (non-UAE schools) and Chancellor’s Scholarship (UAE schools)',
        bodyEn:
          'The **American University of Sharjah (AUS)** offers two flagship full-tuition, renewable Fall-entry scholarships for first-time undergraduates alongside its annual **AED 110,876** undergraduate tuition schedule (Academic Year 2026–27).\n\n- **President’s Scholarship (secondary education outside the UAE):** Covers **100% of tuition and lab fees**, an **application fee waiver**, a **monthly stipend**, **on-campus housing**, **three round-trip air tickets** across the degree, and **student medical insurance**. Applicants must first receive an AUS admission offer, submit **IELTS 7.0** or **TOEFL iBT 94** (or score 5 under the updated grading scale) with their admission application, and meet high academic bars — **3 A-levels and 5 GCSEs (all A grades)**, **40 IB points** (Grades 10–11 average and final IB Diploma), or **98% CGPA** (Grades 10–11 and final Grade 12) paired with **SAT 1400** (or **3 APs at grade 5** for American curricula).\n- **President’s portfolio & Fall 2027 deadline:** Candidates submit an online portfolio (essay, extracurricular/leadership/community evidence, a **three-minute video**, and **two recommendation letters**) by **April 1, 2027** (4:00 p.m. on deadline day; requires connecting to the **AUS VPN** after admission application).\n- **Chancellor’s Scholarship (secondary education inside the UAE):** Renewable full-coverage Fall award for top first-time UAE secondary graduates covering **100% of tuition and lab fees**, application fee waiver, on-campus housing, and student medical insurance.',
        sourceUrls: [
          'https://www.aus.edu/admissions/financial-grants-and-scholarships',
          'https://www.aus.edu/admissions/bachelors-degrees/undergraduate-tuition-and-fees',
        ],
      },
      {
        headingEn: 'Automatic Merit Scholarships (10%–20%), Sharakah School awards, and 55% combined grant cap',
        bodyEn:
          'Beyond full-ride flagship awards, AUS combines automatic merit reductions with need-based and family grants.\n\n- **Automatic Merit Scholarships (10%–20%):** First-time incoming students with an average equivalent to **95% and above in Grades 10 and 11** (Grade 12 results are not evaluated; transfer students are ineligible) are automatically offered **10% to 20%** tuition and lab-fee remission at admission with no separate form, subject to available funding and maintaining the admitted major.\n- **Sharakah School Scholarship (45%):** Partner Sharakah Program Schools may nominate one exceptional applicant (minimum **95%+** Grades 10–11 average) for **45% remission** on tuition, lab/technology fees, and on-campus housing for Fall entry (**May 27, 2027** nomination deadline).\n- **Combined financial aid cap:** New first-time students combining an AUS **Financial Grant**, **Merit Scholarship**, and **Family Tuition Grant** (for younger siblings when two or more children attend AUS concurrently) may cover **up to 55% of tuition and fees**.\n\nThis guide provides general educational information, not UAE immigration or financial advice — verify active Fall 2027 portal windows, VPN instructions, GPA renewal rules, and UAE student visa rules directly on aus.edu.',
        sourceUrls: [
          'https://www.aus.edu/admissions/financial-grants-and-scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the Fall 2027 deadline for the AUS President’s Scholarship?',
        answerEn:
          'AUS lists April 1, 2027 (4:00 p.m. on the deadline date) as the Fall 2027 application deadline for the President’s Scholarship, and applicants must hold an AUS admission offer first before applying through the online portal via the AUS VPN.',
        sourceUrls: ['https://www.aus.edu/admissions/financial-grants-and-scholarships'],
      },
      {
        questionEn: 'Are AUS Merit Scholarships automatic, and what grades are assessed?',
        answerEn:
          'Yes. AUS Merit Scholarships (10% to 20% of tuition and lab fees) are offered automatically at admission to eligible first-time freshmen with an equivalent 95% or higher average in Grades 10 and 11 (Grade 12 marks and transfer students are excluded).',
        sourceUrls: ['https://www.aus.edu/admissions/financial-grants-and-scholarships'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat', 'ap-exams', 'international-baccalaureate', 'a-levels'],
    relatedCollegeSlugs: ['american-university-of-sharjah'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-american-university-of-sharjah',
      'cmu-qatar-qf-need-based-grant-program-guide',
    ],
    sources: [
      { label: 'American University of Sharjah — Financial Grants and Scholarships (President’s, Chancellor’s, Merit & Sharakah)', url: 'https://www.aus.edu/admissions/financial-grants-and-scholarships' },
      { label: 'American University of Sharjah — Undergraduate Tuition and Fees (2026–2027 AED 110,876)', url: 'https://www.aus.edu/admissions/bachelors-degrees/undergraduate-tuition-and-fees' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'American University of Sharjah Presidents Scholarship',
      'AUS Chancellors Merit Scholarship Sharjah UAE',
      'UAE full tuition undergraduate scholarship AUS',
    ],
  },

  // ── 7. East & SE Asia — NTU Nanyang Global Scholarship (Singapore) ────────
  {
    slug: 'ntu-nanyang-scholarship-singapore-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'NTU Nanyang Global Scholarship (Singapore) Guide',
    descriptionEn:
      'NTU Nanyang Global Scholarship: full subsidised tuition, SGD 6,500 living, SGD 2,000 hostel & computer, SGD 8,000 travel grant & 3.5 CGPA rule.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & eligibility', value: 'Nanyang Technological University (NTU), Singapore — open to all nationalities entering full-time UG degrees' },
      { label: 'Tuition & allowances', value: 'Full subsidised tuition (after MOE Tuition Grant) + SGD 6,500/yr living + up to SGD 2,000/yr hostel + SGD 2,000 one-off computer' },
      { label: 'Overseas & Honours', value: 'Up to SGD 8,000 overseas programme travel grant (from AY2025 cohorts) plus enrolment in NTU Honours College' },
      { label: 'Bond & renewal', value: 'No scholarship bond (standard 3-year MOE Tuition Grant bond applies to PR/international); maintain 3.5/5.0 CGPA' },
    ],
    sections: [
      {
        headingEn: 'Full subsidised tuition, allowances, travel grant, and NTU Honours College',
        bodyEn:
          'Open to **all nationalities** entering a full-time undergraduate degree at **Nanyang Technological University (NTU)**, the **Nanyang Global Scholarship** covers the normal programme duration for candidates with outstanding academic results (**Singapore-Cambridge GCE A-Level**, Singapore Polytechnic Diploma, NUS High School Diploma, **IB Diploma**, or Year 12 equivalents), strong co-curricular records, and leadership potential.\n\n- **Published financial benefits:** Full coverage of **subsidised tuition fees** (after the MOE Tuition Grant), a **living allowance of SGD 6,500 per academic year**, an **accommodation allowance of up to SGD 2,000 per academic year** (for scholars residing in NTU hostels), a **travel grant of up to SGD 8,000** for an overseas programme (for new cohorts from AY2025, subject to Travel Grant Form terms), and a **one-off SGD 2,000 computer allowance**.\n- **Academic enrichment & bond terms:** Recipients join the **NTU Honours College**. NTU specifies that **no bond is attached** to the Nanyang Global Scholarship beyond the standard **three-year work bond** applicable to Singapore Permanent Residents and international students under the **MOE Tuition Grant Scheme**.',
        sourceUrls: [
          'https://www.ntu.edu.sg/admissions/undergraduate/scholarships-and-awards/scholarship-opportunities/detail/nanyang-scholarship',
        ],
      },
      {
        headingEn: 'Application steps, 250-word personal essay, teacher appraisal, and 3.5 CGPA renewal',
        bodyEn:
          'Candidates must submit their **NTU undergraduate admission application first** before submitting the scholarship application within the exact same qualification closing period (late submissions are not considered).\n\n- **Essay & supporting items:** Singapore A-Level, Polytechnic, NUS High, and IB Diploma applicants access the scholarship link at the end of their online admissions form (a **250-word personal essay** is optional if they answered the three short questions in the admissions form), while **Year 12 equivalent** applicants apply with their assigned application number and must submit a **compulsory 250-word personal essay**. All applicants upload a digital passport-size photo and arrange an **online teacher’s appraisal**.\n- **Continuation & exclusivity rules:** Scholars must maintain a minimum **CGPA of 3.5 over 5.0** (reviewed every semester), act as student ambassadors when called upon, and may not hold concurrent scholarships, bursaries, or university loans without NTU approval; premature termination by the scholar triggers repayment.\n\nThis guide provides general educational information, not Singapore legal or immigration advice — confirm active qualification closing dates, MOE Tuition Grant terms, and Student’s Pass rules directly on ntu.edu.sg and moe.gov.sg.',
        sourceUrls: [
          'https://www.ntu.edu.sg/admissions/undergraduate/scholarships-and-awards/scholarship-opportunities/detail/nanyang-scholarship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is the NTU Nanyang Global Scholarship open to international students, and does it carry a service bond?',
        answerEn:
          'Yes, the Nanyang Global Scholarship is open to all nationalities. No additional bond is attached to the scholarship itself, though Singapore PRs and international students taking the MOE Tuition Grant remain subject to the standard three-year MOE Tuition Grant bond.',
        sourceUrls: [
          'https://www.ntu.edu.sg/admissions/undergraduate/scholarships-and-awards/scholarship-opportunities/detail/nanyang-scholarship',
        ],
      },
      {
        questionEn: 'What CGPA must Nanyang Global Scholarship recipients maintain at NTU?',
        answerEn:
          'Scholars must maintain a minimum Cumulative Grade Point Average (CGPA) of 3.5 out of 5.0, reviewed every semester, alongside satisfactory conduct and student ambassador participation.',
        sourceUrls: [
          'https://www.ntu.edu.sg/admissions/undergraduate/scholarships-and-awards/scholarship-opportunities/detail/nanyang-scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['singapore-a-level', 'international-baccalaureate', 'sat', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['nanyang-technological-university'],
    relatedGuideSlugs: [
      'nanyang-technological-university-admission-guide',
      'hkbu-undergraduate-admission-scholarships-guide',
    ],
    sources: [
      { label: 'NTU Singapore — Nanyang Global Scholarship (Eligibility, Benefits, Terms & Application Procedures)', url: 'https://www.ntu.edu.sg/admissions/undergraduate/scholarships-and-awards/scholarship-opportunities/detail/nanyang-scholarship' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'NTU Nanyang Global Scholarship Singapore',
      'Nanyang Technological University undergraduate scholarship',
      'NTU 6500 living allowance 8000 travel grant Honours College',
    ],
  },

  // ── 8. Russia & CIS — ITMO University Tuition-Free & State Stipends ───────
  {
    slug: 'itmo-university-tuition-free-and-state-stipends-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'international',
    titleEn: 'ITMO University Tuition-Free Studies, Mega Competition & Stipends',
    descriptionEn:
      'ITMO University funding guide: Rossotrudnichestvo quota, 1996 CIS/compatriot access, Mega Competition exam-free Master’s & 2026/27 RUB stipends.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'National Research University ITMO, St. Petersburg, Russia' },
      { label: 'Tuition-free routes', value: 'Russian Government quota (Rossotrudnichestvo), 1996 CIS agreement (BY/KZ/KG/TJ) & compatriot state-funded seats' },
      { label: 'Exam-free Master’s', value: 'ITMO Mega Competition (25+ fields, 2 English tracks), Portfolio Contest & Letter of Recommendation pathways' },
      { label: '2026/27 monthly stipends', value: 'RUB 2,400 (first-year / good & excellent) or RUB 4,800 (all-excellent / honors diploma Master’s); quota holders paid regardless of grades' },
    ],
    sections: [
      {
        headingEn: 'Rossotrudnichestvo quota, CIS / compatriot state-funded seats, and Mega Competition',
        bodyEn:
          'International applicants can access tuition-free study at **ITMO University** in St. Petersburg through government quota allocations, intergovernmental parity agreements, or competitive Master’s entry contests.\n\n- **Russian Government quota (Rossotrudnichestvo):** Foreign citizens apply via the **Education in Russia** portal with a **3x4 cm photo**, passport scan, and previous diploma/certificate accompanied by **notarized Russian translations**. ITMO participates exclusively in the **second selection stage** after Rossotrudnichestvo screening, and enrolled quota students may only transfer programs within the same subject area.\n- **CIS agreement & compatriot parity:** Citizens of **Belarus**, **Kazakhstan**, **Kyrgyzstan**, and **Tajikistan** may compete for regular Russian state-funded seats under the **29 March 1996** integration agreement, as may documented **compatriots** (former USSR citizens or direct descendants submitting self-identification, birth certificates, and parental USSR birth documentation with notarized Russian translations).\n- **Exam-free Master’s shortcuts:** ITMO’s online **Mega Competition** spans **25+ subject fields** (including **two tracks in English** in the Mega Contest, plus the Russian-language three-day Mega School across 20+ tracks), alongside the **Portfolio Contest** and **Letter of Recommendation** track enabling eligible Bachelor’s, Specialist’s, and Master’s graduates to secure tuition-free Master’s entry without standard entrance exams.',
        sourceUrls: [
          'https://abit.itmo.ru/en/page/154',
          'https://news.itmo.ru/en/news/14648/',
        ],
      },
      {
        headingEn: '2026/2027 government academic stipend rates and monthly payout schedule',
        bodyEn:
          'Students admitted to state-funded or government-quota seats at ITMO receive the monthly federal academic stipend transferred directly onto their campus card.\n\n- **2026/2027 monthly rates:** First-year Bachelor’s and Master’s students and continuing students earning “good” and “excellent” grades receive **RUB 2,400 per month**; students earning **only “excellent” grades** and first-year Master’s entrants holding an **honors (red) diploma** receive **RUB 4,800 per month**.\n- **Quota protection & disbursement dates:** ITMO confirms that foreign and stateless citizens studying within the **Russian government quota** receive the government stipend throughout their entire study period **regardless of grades**. Stipends are allocated after winter and summer interim exam periods and paid on the **3rd–5th of each month** (except December and April, paid on the **27th–29th**).\n\nThis guide provides general educational information, not Russian legal or immigration advice — confirm active Education in Russia quota deadlines, competition calendars, notarization rules, and student visa procedures directly on abit.itmo.ru and student.itmo.ru.',
        sourceUrls: [
          'https://student.itmo.ru/en/opportunities/scholarships/basic',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much is the 2026/2027 government academic stipend at ITMO University?',
        answerEn:
          'For 2026/2027, ITMO lists RUB 2,400/month for first-year students and students with “good” and “excellent” grades, and RUB 4,800/month for students with all “excellent” grades or first-year Master’s students holding an honors (red) diploma. Quota students receive the stipend regardless of grades.',
        sourceUrls: ['https://student.itmo.ru/en/opportunities/scholarships/basic'],
      },
      {
        questionEn: 'How can international applicants enter an ITMO Master’s program without entrance exams?',
        answerEn:
          'Eligible graduates can compete online via ITMO’s Mega Competition (Mega Contest across 25+ fields including two English tracks, or Russian-language Mega School), the Portfolio Contest, or the Letter of Recommendation route.',
        sourceUrls: ['https://news.itmo.ru/en/news/14648/'],
      },
    ],
    relatedExamSlugs: ['ege-russia', 'torfl'],
    relatedCollegeSlugs: ['itmo-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-itmo-university',
      'auca-bishkek-financial-aid-and-scholarships-guide',
    ],
    sources: [
      { label: 'ITMO University — Tuition-Free Studies for International Students (Quota & CIS/Compatriot Rules)', url: 'https://abit.itmo.ru/en/page/154' },
      { label: 'ITMO University — Basic Government Academic Stipend (2026/2027 RUB Rates & Payout Dates)', url: 'https://student.itmo.ru/en/opportunities/scholarships/basic' },
      { label: 'ITMO.NEWS — 3 Ways to Get Into ITMO Master’s Programs Without Exams in 2026 (Mega Competition & Portfolio)', url: 'https://news.itmo.ru/en/news/14648/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'ITMO University scholarship international students',
      'ITMO Mega Competition Portfolio Contest tuition free',
      'ITMO 2026 2027 government stipend RUB 2400 4800',
    ],
  },

  // ── 9. India — IIT Hyderabad MCM & SC/ST Institute Scholarships ───────────
  {
    slug: 'iit-hyderabad-merit-cum-means-and-sc-st-scholarships-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'IIT Hyderabad Merit-cum-Means (MCM) & SC/ST Scholarships Guide',
    descriptionEn:
      'IIT Hyderabad MCM & SC/ST scholarships: INR 4.5 lakh income cap, 7.0 SGPA/CGPA rule, INR 1,000/mo MCM, SC/ST mess/hostel refund & 2026–27 ITR.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Indian Institute of Technology Hyderabad (IITH), Sangareddy, Telangana, India' },
      { label: 'MCM Scholarship (GEN/EWS/OBC)', value: 'Parental gross income <= INR 4.5 lakh, SGPA/CGPA >= 7.0 (no active backlogs), capped at 25% of class, INR 1,000/month pocket money' },
      { label: 'SC/ST Institute Scholarship', value: 'Parental gross income <= INR 4.5 lakh, SGPA/CGPA >= 7.0 (no active backlogs), no award ceiling, INR 250/month + actual License Fee & Dining Charges refund' },
      { label: 'AY 2026–27 income proof', value: 'Mandatory IT Department ITR + Acknowledgement of BOTH parents for FY 2025–26 (AY 2026–27), even if income is zero (income certificates not accepted)' },
    ],
    sections: [
      {
        headingEn: 'Merit-cum-Means (MCM) and SC/ST Institute Scholarship eligibility and benefits',
        bodyEn:
          'The **Indian Institute of Technology Hyderabad (IITH)** administers two core annual **Institute Scholarships** notified by the Academic Office once a year via email and **AIMS**.\n\n- **Merit-cum-Means (MCM) Scholarship (GEN / GEN-EWS / OBC):** Open to General, GEN-EWS, and OBC students whose **parental gross income does not exceed INR 4.5 lakh** (Rs. 4.5 Lakhs). Awards are **limited to 25% of class strength**, require maintaining an **SGPA/CGPA of 7.0 and above with no active backlogs** (Fail grades in any course including Additional courses), and provide **INR 1,000 per month** in pocket money.\n- **SC/ST Scholarship:** Open to SC and ST students meeting the same **INR 4.5 lakh** parental gross income limit and **7.0+ SGPA/CGPA with no active backlogs** standard, with **no ceiling** on the number of awards. Shortlisted students receive **INR 250 per month** in pocket money plus a **refund of License Fee and Dining Charges at actuals** as per eligibility.\n- **External portals referenced by IITH:** Students may also consult the **National Scholarship Portal (NSP)** for Union/State/UT schemes and the **National Scheduled Tribes Finance and Development Corporation (NSTFDC)** Education Loan Scheme.',
        sourceUrls: ['https://iith.ac.in/academics/scholarshipFAQ/'],
      },
      {
        headingEn: 'AY 2026–27 mandatory dual-parent ITR rule, documents, and single-scholarship limit',
        bodyEn:
          'IITH enforces strict documentation and non-stacking standards for all Institute Scholarship applicants.\n\n- **Mandatory AY 2026–27 ITR proof:** For Academic Year **2026–27**, students must submit **Income Tax Returns (ITR) and Acknowledgements from the Income Tax Department** of **both parents/guardians** for **Financial Year 2025–26 (Assessment Year 2026–27)**. IITH explicitly states that **an Income Certificate or any other certificate is not accepted**, and ITRs of **both parents are mandatory even if income is zero** (regardless of standard tax-filing exemption thresholds).\n- **Required packet & strict single-award cap:** Supporting records listed by IITH include Aadhaar Card, Entrance Exam Rank Card, Caste Certificate (where applicable), Semester Grade Card, and parental ITR Acknowledgements. Students may avail **only one scholarship, stipend, or financial aid from a single stakeholder** (government, private, or external) during the same academic year.\n\nThis guide provides general educational information, not tax, legal, or financial advice — verify active AIMS application circulars, fee-remission circulars, and NSP guidelines directly on iith.ac.in and scholarships.gov.in.',
        sourceUrls: ['https://iith.ac.in/academics/scholarshipFAQ/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIT Hyderabad accept a state Income Certificate for the MCM or SC/ST Scholarship?',
        answerEn:
          'No. For Academic Year 2026–27, IIT Hyderabad requires Income Tax Returns (ITR) and IT Department Acknowledgements of both parents/guardians for FY 2025–26 (AY 2026–27) — even if income is zero — and states that an Income Certificate or any other certificate will not be considered.',
        sourceUrls: ['https://iith.ac.in/academics/scholarshipFAQ/'],
      },
      {
        questionEn: 'Can an IIT Hyderabad student combine an Institute MCM Scholarship with an external NSP or private scholarship?',
        answerEn:
          'No. IITH states that students can avail only a single scholarship, stipend, or financial aid from a single stakeholder (government, private, or external agency) for the same academic year.',
        sourceUrls: ['https://iith.ac.in/academics/scholarshipFAQ/'],
      },
    ],
    relatedExamSlugs: ['jee-advanced', 'gate', 'iit-jam'],
    relatedCollegeSlugs: ['iit-hyderabad'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iit-hyderabad',
      'iit-bombay-merit-cum-means-mcm-scholarship-guide',
    ],
    sources: [
      { label: 'IIT Hyderabad — Institute Scholarships & FAQ (MCM, SC/ST & AY 2026–27 ITR Rules)', url: 'https://iith.ac.in/academics/scholarshipFAQ/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'IIT Hyderabad MCM scholarship',
      'IITH Merit cum Means SC ST scholarship 2026 27 ITR',
      'IIT Hyderabad financial aid 4.5 lakh income limit',
    ],
  },
];

// Bidirectional reverse links: attach each Wave 26A scholarship guide to its paired existing admission guide
// (all 9 paired guides carry lastVerified <= 2026-12-04 < 2026-12-14, so stamp contentUpdated: '2026-12-14').
const WAVE26A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-university-of-exeter': ['university-of-exeter-exeter-excellence-scholarships-guide'],
  'how-to-get-admission-in-uppsala-university': ['uppsala-university-global-scholarship-guide'],
  'university-of-saskatchewan-admission-guide': ['university-of-saskatchewan-entrance-and-international-scholarships-guide'],
  'university-of-virginia-admission-guide': ['university-of-virginia-jefferson-and-walentas-scholarships-guide'],
  'western-sydney-university-admission-guide': ['western-sydney-university-international-undergraduate-scholarships-guide'],
  'how-to-get-admission-in-american-university-of-sharjah': ['american-university-of-sharjah-presidents-and-merit-scholarships-guide'],
  'nanyang-technological-university-admission-guide': ['ntu-nanyang-scholarship-singapore-guide'],
  'how-to-get-admission-in-itmo-university': ['itmo-university-tuition-free-and-state-stipends-guide'],
  'how-to-get-admission-in-iit-hyderabad': ['iit-hyderabad-merit-cum-means-and-sc-st-scholarships-guide'],
};

export function applyWave26AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE26A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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
    ...(guide.lastVerified && guide.lastVerified < '2026-12-14'
      ? { contentUpdated: '2026-12-14' }
      : {}),
  };
}
