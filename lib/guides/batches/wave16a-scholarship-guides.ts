import type { Guide } from '@/lib/guides';

/**
 * Wave 16A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations):
 *   1. uk-ireland          — University of York International Undergraduate & Equal Access Scholarships (York, England)
 *   2. europe              — Aarhus University Danish State Scholarships (Master’s Tuition Waivers & Living Grants, Denmark)
 *   3. canada              — University of Calgary President’s Admission Scholarship & Undergraduate Entrance Awards (Calgary, Alberta)
 *   4. usa                 — University of Oregon International Cultural Service Program (ICSP) Tuition Scholarship (Eugene, Oregon)
 *   5. australia-nz        — University of Queensland (UQ) International Excellence Scholarship (Brisbane, Australia)
 *   6. middle-east         — University of Birmingham Dubai Academic Merit Scholarships (Dubai, UAE)
 *   7. east-southeast-asia — Kobe City University of Foreign Studies (KCUFS) MEXT Research Student Scholarship (Kobe, Japan)
 *   8. russia              — Samara State Technical University (SamGTU) State Academic, Federal & Samara Regional Scholarships (Samara, Russia)
 *   9. india               — Graphic Era (Deemed to be University) Academic Merit, GECET & Kaushal Jyoti Scholarships (Dehradun, India)
 *
 * Every award amount, GPA/grade bar, deadline, exclusion, and URL verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false) official Tier-1 provider pages on 2026-12-13.
 */
export const WAVE16A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — University of York International UG & Equal Access ──
  {
    slug: 'university-of-york-international-undergraduate-scholarships-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'University of York International Undergraduate Scholarships Guide',
    descriptionEn:
      'Official 2027/28 guide to University of York’s international undergraduate awards: £5,000/yr York International Scholarship, up to £10,000 Achievement Award, and Equal Access Sanctuary Scholarship.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of York, York, England, UK (overseas fee-paying undergraduates)' },
      { label: 'Core 2027/28 awards', value: 'York International Undergraduate Scholarship (£5,000/year of full-time study) and Achievement Scholarship (up to £10,000 for Year 1)' },
      { label: 'Equal Access award', value: '2 awards for UK sanctuary-seeking undergraduates: full 3-year tuition waiver plus up to £12,300/year living costs' },
      { label: 'Published 2027 deadlines', value: 'Equal Access: opens 2 Feb 2027, closes 17 May 2027 (9am BST; outcome 28 May); North America Friends & Family 10% discount: 30 Jun 2027' },
    ],
    sections: [
      {
        headingEn: '2027/28 international undergraduate scholarships and fee discounts at York',
        bodyEn:
          'The **University of York** publishes four primary institutional funding lines for **2027/28** overseas fee-paying undergraduate entrants on its international funding directory:\n\n- **York International Undergraduate Scholarship:** Provides **£5,000 for each year of full-time study** for eligible international undergraduate entrants from listed countries including China, India, Malaysia, Nigeria, Thailand, Türkiye, and the USA (verify exact country coverage and conditions directly on York’s eligibility sheet).\n- **International Undergraduate Achievement Scholarship:** Celebrates top academic applicants across all international (including EU) fee-status nationalities with **up to £10,000 for the first year of study only**.\n- **North America Friends and Family Discount:** Offers **10% off tuition fees for each year of study** for students from the USA and Canada connected to York’s alumni community, with a **Wednesday 30 June 2027 (11:59 pm BST)** deadline.\n- **Departmental awards:** Individual units — including Computer Science, Economics, York Law School, Hull York Medical School, and the School for Business and Society — publish supplementary departmental funding alongside York’s central awards.\n\nInternational undergraduate tuition at York varies by course (for example, **£28,600** for 2027/28 LLB Law and BSc Economics and **£33,500** for BSc Computer Science) and is subject to annual CPI-linked increases capped at **10%** in subsequent years; UK Home 2027/28 tuition is **£10,050/year**. Always verify current award openings, stacking rules, and course tariffs on york.ac.uk before applying.',
        sourceUrls: [
          'https://www.york.ac.uk/study/undergraduate/fees-funding/international/scholarships/',
          'https://www.york.ac.uk/study/undergraduate/fees-funding/international/',
          'https://www.york.ac.uk/study/undergraduate/courses/bsc-computer-science/',
        ],
      },
      {
        headingEn: 'Equal Access Scholarship for sanctuary-seeking undergraduates (17 May 2027)',
        bodyEn:
          'York’s **Equal Access Scholarship (undergraduate)** provides **2 competitive awards** in **2027/28** for international (including EU) sanctuary-seeking applicants already residing in the UK who applied for asylum before applying to university and lack access to mainstream Student Finance England or local-authority grants. Each award supplies a **full tuition fee waiver plus up to £12,300 per year for living costs for three years** of an undergraduate degree.\n\nEligible immigration categories include **Discretionary/Limited Leave to Remain (DLR/LLR)**, **Indefinite Leave to Remain (ILR)** or **Humanitarian Protection (HP)** without mainstream funding access, pending refugee-status claims, **UASC leave**, refused asylum seekers with an active appeal or fresh claim, and their dependants or partners. Applicants are **ineligible** if they already hold an undergraduate degree, apply to **Hull York Medical School** or the **two-year LLB (Hons) Law (Senior Status)**, or apply to placement-required courses (such as nursing, midwifery or social work) without legal UK right to work.\n\nApplications open on **Tuesday 2 February 2027** and close on **Monday 17 May 2027 at 9:00 am BST** (requiring a 10-digit UCAS Personal ID, 9-digit York Application ID, Home Office status proof/UKVI share code, and three supporting questions), with outcomes emailed on **Friday 28 May 2027** and firm UCAS acceptance required. This guide is general educational information, not financial or UK immigration advice — consult york.ac.uk and qualified advisers before making asylum-status or placement decisions.',
        sourceUrls: [
          'https://www.york.ac.uk/study/undergraduate/fees-funding/international/scholarships/equal-access-scholarship/',
          'https://www.york.ac.uk/study/undergraduate/fees-funding/international/scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much does the York International Undergraduate Scholarship pay in 2027/28?',
        answerEn:
          'York’s international undergraduate funding page lists £5,000 for each year of full-time study under the York International Undergraduate Scholarship for eligible nationalities, alongside up to £10,000 for Year 1 under the International Undergraduate Achievement Scholarship.',
        sourceUrls: ['https://www.york.ac.uk/study/undergraduate/fees-funding/international/scholarships/'],
      },
      {
        questionEn: 'Which courses are excluded from York’s Equal Access Scholarship?',
        answerEn:
          'York excludes applicants who already hold an undergraduate degree, applicants to Hull York Medical School or the two-year LLB (Hons) Law (Senior Status), and sanctuary-seeking applicants without UK right to work who apply to courses with mandatory work placements.',
        sourceUrls: ['https://www.york.ac.uk/study/undergraduate/fees-funding/international/scholarships/equal-access-scholarship/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'ielts'],
    relatedCollegeSlugs: ['university-of-york', 'york-college-university-centre'],
    relatedGuideSlugs: ['how-to-get-admission-in-university-of-york', 'york-college-university-centre-admission-guide'],
    sources: [
      { label: 'University of York — Undergraduate Funding for International Students (2027/28)', url: 'https://www.york.ac.uk/study/undergraduate/fees-funding/international/scholarships/' },
      { label: 'University of York — Equal Access Scholarship (Undergraduate, 2027/28)', url: 'https://www.york.ac.uk/study/undergraduate/fees-funding/international/scholarships/equal-access-scholarship/' },
      { label: 'University of York — International Undergraduate Tuition Fees & Annual Increase Policy', url: 'https://www.york.ac.uk/study/undergraduate/fees-funding/international/' },
      { label: 'University of York — BSc (Hons) Computer Science (2027/28 Fee Schedule)', url: 'https://www.york.ac.uk/study/undergraduate/courses/bsc-computer-science/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['University of York scholarships 2027', 'York International Undergraduate Scholarship', 'York Equal Access Scholarship'],
  },

  // ── 2. Europe — Aarhus University Danish State Scholarships (Master's) ────
  {
    slug: 'aarhus-university-danish-state-scholarships-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'Aarhus University Danish State Scholarships Guide',
    descriptionEn:
      'Guide to Aarhus University’s Danish State Scholarships for non-EU/EEA Master’s applicants: automatic assessment, faculty-specific tuition waivers vs living grants, and 15 Jan / 15 Sep cutoffs.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & funding source', value: 'Aarhus University, Aarhus, Denmark — financed solely by the Danish state (no separate AU institutional fund)' },
      { label: 'Faculty award structure', value: 'Arts & Aarhus BSS: tuition waiver + monthly living grant; Natural Sciences & Technical Sciences: 100% tuition waiver only' },
      { label: 'Application cutoffs', value: '15 January (summer admission) and 15 September (winter admission) — automatic consideration with Master’s filing' },
      { label: 'Selectivity & acceptance', value: 'Typically 1–2 awards per Master’s programme; Natural/Technical Sciences rolling selection runs until 1 April / 1 November' },
    ],
    sections: [
      {
        headingEn: 'How Aarhus University’s Danish State Scholarships differ by faculty',
        bodyEn:
          '**Aarhus University (AU)** does not maintain its own separate institutional scholarship endowment; instead, it administers a limited allocation of **Danish State Scholarships** financed by the Danish state strictly for **non-EU/EEA/Swiss Master’s applicants who are liable to pay tuition fees**. Typically only **one or two scholarships** are offered per Master’s degree programme, and each award is locked to the specific programme offered and **cannot be transferred** to another AU degree.\n\nPublished award packages differ sharply by faculty:\n\n- **Faculty of Arts:** Tuition fee waiver **plus a monthly grant towards living expenses**.\n- **Aarhus BSS (School of Business and Social Sciences):** Tuition fee waiver **plus a monthly grant towards living expenses**.\n- **Faculty of Natural Sciences:** **100% tuition fee waiver only** (no monthly living stipend; faculties may offer student-job search support instead).\n- **Faculty of Technical Sciences:** **100% tuition fee waiver only** (no monthly living stipend).\n\nApplicants receiving a tuition-waiver-only award must still prove sufficient independent living funds under **Danish Agency for International Recruitment and Integration (SIRI)** rules to obtain a Danish student residence permit. Always confirm your faculty’s current package and non-EU tuition rate on masters.au.dk before committing.',
        sourceUrls: ['https://masters.au.dk/scholarships-and-grants'],
      },
      {
        headingEn: 'Automatic assessment, 15 January / 15 September deadlines, and waiting until 1 April',
        bodyEn:
          'There is **no separate scholarship application** and AU instructs applicants **not to upload extra scholarship documents**: every fee-paying non-EU/EEA applicant who submits a complete Master’s admission application by **15 January** (summer admission) or **15 September** (winter admission) is assessed automatically on academic excellence alongside faculty strategic priorities.\n\nIf selected, recipients receive a scholarship offer in the AU application portal carrying a **very short acceptance deadline**; unsuccessful applicants receive a tuition fee notification instead. At the **Faculties of Natural Sciences and Technical Sciences**, selection continues throughout March (or October for winter entry): AU advises candidates whose enrolment depends on funding **not to decline their admission offer before the final 1 April (summer) or 1 November (winter) acceptance deadline**, because additional 100% tuition waivers may still be reallocated up to that date. If no waiver arrives by 1 April or 1 November, full tuition payment applies.\n\nThis guide is general educational information, not financial or Danish immigration advice — verify current Danish SIRI solvency sums and Master’s deadlines on masters.au.dk and nyidanmark.dk.',
        sourceUrls: ['https://masters.au.dk/scholarships-and-grants'],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I submit a separate application for Aarhus University’s Danish State Scholarships?',
        answerEn:
          'No. Aarhus University states that all tuition-liable non-EU/EEA Master’s applicants who submit their admission application by 15 January (summer intake) or 15 September (winter intake) are assessed automatically, and should not upload extra scholarship documents.',
        sourceUrls: ['https://masters.au.dk/scholarships-and-grants'],
      },
      {
        questionEn: 'Which Aarhus University faculties include a monthly living grant alongside the tuition waiver?',
        answerEn:
          'Aarhus University’s official table lists tuition waiver plus a monthly living grant for the Faculty of Arts and Aarhus BSS, whereas the Faculties of Natural Sciences and Technical Sciences offer tuition fee waivers only.',
        sourceUrls: ['https://masters.au.dk/scholarships-and-grants'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['aarhus-university', 'via-university-college'],
    relatedGuideSlugs: ['how-to-get-admission-in-aarhus-university', 'via-university-college-aarhus-admission-guide'],
    sources: [
      { label: 'Aarhus University — Danish State Scholarships and Grants for Master’s Students', url: 'https://masters.au.dk/scholarships-and-grants' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Aarhus University Danish State Scholarship', 'Aarhus University Master tuition waiver', 'Denmark non-EU Master scholarship'],
  },

  // ── 3. Canada — University of Calgary President's Admission & Entrance ────
  {
    slug: 'university-of-calgary-presidents-admission-scholarship-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'University of Calgary President’s Admission Scholarship Guide',
    descriptionEn:
      'Guide to UCalgary’s automatic President’s Admission Scholarship (95.00%+ admission average), one-form Undergraduate Entrance Awards, and Alberta Student Aid continuing awards.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Calgary, Calgary, Alberta, Canada (Office of the Registrar)' },
      { label: 'Automatic merit bar', value: 'President’s Admission Scholarship: final admission average of 95.00% or higher as calculated by Undergraduate Admissions (no application)' },
      { label: 'Competitive entrance portal', value: 'One “Apply for Entrance Awards” form in Student Centre (my.ucalgary.ca), accessible 24–48 hours after admission filing' },
      { label: 'Transfer & Alberta awards', value: 'Transfer students (12+ post-secondary units) compete via Continuing Awards; Alberta residents also access Jason Lang / Louise McKinney (3.50 GPA)' },
    ],
    sections: [
      {
        headingEn: 'Automatic President’s Admission Scholarship (95.00%+) and one-form Entrance Awards',
        bodyEn:
          'The **University of Calgary (UCalgary)** structures high-school undergraduate entrance funding into two parallel channels administered through the Office of the Registrar:\n\n- **President’s Admission Scholarship (automatic):** High-school applicants entering a UCalgary undergraduate bachelor’s degree who achieve a **final admission average of 95.00% or higher**, as calculated by the Undergraduate Admissions Office, receive the award **automatically with no separate scholarship application required**.\n- **Undergraduate Entrance Awards (competitive one-form portal):** Within **24 to 48 hours** of submitting a UCalgary admission application, high-school applicants unlock the **Apply for Entrance Awards** button inside their **my.ucalgary.ca Student Centre**. Submitting a single entrance awards application automatically evaluates the candidate across all eligible competitive UCalgary entrance scholarships.\n\nNote that applicants who have already earned **12 or more post-secondary units** are classified as **transfer students** and are not eligible for high-school entrance competitions — they become eligible for **Undergraduate Continuing Awards** once studying full time at UCalgary. Always check current dollar values and competition closing dates on UCalgary’s official Awards Calendar before applying.',
        sourceUrls: ['https://www.ucalgary.ca/registrar/finances/awards/apply'],
      },
      {
        headingEn: 'Continuing Undergraduate Awards, bursaries, and Alberta Student Aid scholarships',
        bodyEn:
          'Once enrolled full time in a UCalgary bachelor’s degree (Open Studies, JD and MD are excluded from standard continuing competitions, though bachelor’s students advancing into Year 1 JD or MD remain eligible), students can qualify for **Undergraduate Continuing Awards** (requiring at least **9.00 academic units** in each of the most recent Fall and Winter terms — co-op/internship work terms do not count as academic units — a minimum **2.00 GPA**, and no pending GP grades at late-June selection) as well as need-based **Undergraduate Bursaries**.\n\nCanadian citizens, permanent residents, and protected persons who qualify as **Alberta residents** studying full time across the previous Fall and Winter terms at an eligible publicly funded Alberta post-secondary institution may also access provincial **Alberta Student Aid Awards** administered through UCalgary:\n\n- **Jason Lang / Louise McKinney Scholarship:** Minimum **3.50 GPA** over at least **24.00 units** (selected in October or January; open to undergraduate, JD, or Year 1 MD students).\n- **Dr. Gary McPherson Leadership Scholarship:** Minimum **3.20 GPA** over at least **24.00 units**.\n- **Laurence Decore Awards for Student Leadership:** Minimum **3.00 GPA** over at least **24.00 units** (undergraduate bachelor’s degrees).\n- **Indigenous Careers Awards:** Minimum **2.00 GPA** with a full-time load for eligible Canadian Indigenous Alberta residents.\n\nThis guide is general educational information, not financial advice — verify current award dollar amounts, unit rules, and 2026–2027 UCalgary tuition assessments on ucalgary.ca.',
        sourceUrls: [
          'https://www.ucalgary.ca/registrar/finances/awards/apply',
          'https://www.ucalgary.ca/registrar/finances/understanding-your-fees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What admission average is required for UCalgary’s automatic President’s Admission Scholarship?',
        answerEn:
          'UCalgary’s Registrar awards page specifies a final admission average of 95.00% or higher as calculated by the Undergraduate Admissions Office, with no separate scholarship application required.',
        sourceUrls: ['https://www.ucalgary.ca/registrar/finances/awards/apply'],
      },
      {
        questionEn: 'Can transfer students apply for UCalgary’s Undergraduate Entrance Awards?',
        answerEn:
          'No. UCalgary classifies applicants with 12 or more post-secondary units as transfer students, who become eligible for Undergraduate Continuing Awards after beginning full-time bachelor’s studies at UCalgary.',
        sourceUrls: ['https://www.ucalgary.ca/registrar/finances/awards/apply'],
      },
    ],
    relatedExamSlugs: ['alberta-diploma-exams', 'ielts'],
    relatedCollegeSlugs: ['university-of-calgary', 'university-of-alberta'],
    relatedGuideSlugs: ['university-of-calgary-admission-guide', 'university-of-alberta-admission-guide'],
    sources: [
      { label: 'University of Calgary — Office of the Registrar: Apply for Awards & Eligibility', url: 'https://www.ucalgary.ca/registrar/finances/awards/apply' },
      { label: 'University of Calgary — Understanding Your Academic Fees (2026–2027)', url: 'https://www.ucalgary.ca/registrar/finances/understanding-your-fees' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['University of Calgary President Admission Scholarship', 'UCalgary Entrance Awards', 'Jason Lang Scholarship UCalgary'],
  },

  // ── 4. USA — University of Oregon ICSP Tuition Scholarship ────────────────
  {
    slug: 'university-of-oregon-icsp-tuition-scholarship-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'international',
    titleEn: 'University of Oregon ICSP Tuition Scholarship Guide',
    descriptionEn:
      'Official guide to the University of Oregon’s International Cultural Service Program (ICSP) partial tuition-waiver scholarship: ~50% tuition cover, 66–80 cultural service hours/year, and 1 Feb 2027 cutoff.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & unit', value: 'University of Oregon — International Student and Scholar Services (ISSS), Eugene, Oregon, USA' },
      { label: 'Scholarship value', value: 'Partial tuition-waiver scholarship covering approximately half of tuition, renewable annually through degree completion' },
      { label: 'Service commitment', value: '66–80 hours per year of cultural presentations and international campus/community engagement in Eugene-Springfield' },
      { label: '2027–28 deadline', value: '1 February 2027 at 4:00 p.m. PST (apply via UO Scholarship Dashboard after obtaining UO Student ID)' },
    ],
    sections: [
      {
        headingEn: 'How the UO International Cultural Service Program (ICSP) tuition waiver works',
        bodyEn:
          'Administered by **International Student and Scholar Services (ISSS)** at the **University of Oregon (UO)** in Eugene, the **International Cultural Service Program (ICSP)** awards a **partial tuition-waiver scholarship covering approximately half of tuition** to selected new and continuing international students. Unlike one-year welcome grants, the ICSP waiver is **renewable annually until completion of a UO degree**, contingent on maintaining ICSP program requirements.\n\nIn exchange for the tuition waiver, ICSP recipients serve as cross-cultural ambassadors across the Eugene-Springfield region and commit to **66–80 hours of cultural service per year**. Service activities include delivering presentations and demonstrations about their home country’s heritage and culture in local K–12 schools and community organisations (campus and community hosts request visits at least two weeks in advance) as well as participating in international campus events, backed by ISSS public-presentation training.\n\nBecause UO’s **2026–27** published Nonresident undergraduate Tuition and Fees estimate is **$47,466/year** (based on 45 credits across three terms, excluding **$18,183** on-campus housing/food and a **$570** one-time matriculation fee, under UO’s five-year **Duck Tuition Guarantee**), covering roughly half of tuition meaningfully narrows out-of-pocket costs while still requiring recipients to fund remaining tuition, living expenses, and insurance.',
        sourceUrls: [
          'https://isss.uoregon.edu/icsp',
          'https://financialaid.uoregon.edu/cost_of_attendance',
        ],
      },
      {
        headingEn: '1 February 2027 deadline and UO Scholarship Dashboard workflow',
        bodyEn:
          'For the **2027–28** cycle, ISSS publishes an **ICSP application deadline of 1 February 2027 at 4:00 p.m. PST** (programme enquiries route to the institutional mailbox icsp@uoregon.edu). Both incoming international applicants and continuing UO international students may apply.\n\nIncoming applicants follow UO’s three-step scholarship workflow through the **Office of Student Financial Aid and Scholarships**:\n\n1. **Submit your UO admission application first** — scholarship dashboard access requires an active admission file.\n2. **Retrieve your UO Student ID** from your Admission Status Portal (issued within days of filing).\n3. **Log into the UO Scholarship Dashboard** (powered by NexGen Scholarship Manager) using your UO Student ID to submit the ICSP Scholarship Application and review any additional university or departmental international awards.\n\nThis guide is general educational information, not financial or U.S. F-1/J-1 immigration advice — always verify current ICSP service-hour rules, exact dollar waiver figures, and SEVIS financial-documentation rules directly on isss.uoregon.edu and financialaid.uoregon.edu.',
        sourceUrls: [
          'https://isss.uoregon.edu/icsp',
          'https://financialaid.uoregon.edu/scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What does the University of Oregon ICSP Scholarship cover and require?',
        answerEn:
          'ISSS states that ICSP recipients receive a renewable partial tuition-waiver scholarship covering approximately half of tuition in exchange for completing 66–80 hours of cultural presentations and international community engagement per year.',
        sourceUrls: ['https://isss.uoregon.edu/icsp'],
      },
      {
        questionEn: 'When is the ICSP Scholarship application deadline for 2027–28?',
        answerEn:
          'The published ICSP application deadline is 1 February 2027 at 4:00 p.m. PST; incoming students must submit their UO admission application early enough to obtain a UO Student ID and access the UO Scholarship Dashboard.',
        sourceUrls: ['https://isss.uoregon.edu/icsp', 'https://financialaid.uoregon.edu/scholarships'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['university-of-oregon', 'portland-state-university'],
    relatedGuideSlugs: ['university-of-oregon-admission-guide', 'portland-state-university-admission-guide'],
    sources: [
      { label: 'University of Oregon ISSS — International Cultural Service Program (ICSP)', url: 'https://isss.uoregon.edu/icsp' },
      { label: 'University of Oregon Financial Aid — Scholarships & Dashboard Steps', url: 'https://financialaid.uoregon.edu/scholarships' },
      { label: 'University of Oregon Financial Aid — 2026–27 Estimated Undergraduate Cost of Attendance', url: 'https://financialaid.uoregon.edu/cost_of_attendance' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['University of Oregon ICSP scholarship', 'Oregon international tuition waiver', 'UO cultural service scholarship 2027'],
  },

  // ── 5. Australia & NZ — UQ International Excellence Scholarship ───────────
  {
    slug: 'university-of-queensland-international-excellence-scholarship-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'UQ International Excellence Scholarship Guide',
    descriptionEn:
      'Official 2027 guide to The University of Queensland’s UQ International Excellence Scholarship: automatic 25% tuition fee reduction per semester for the full duration of eligible UG and PG coursework degrees.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'The University of Queensland (UQ), Brisbane, Queensland, Australia' },
      { label: 'Scholarship value', value: '25% reduction in tuition fees per semester, applied prior to each semester’s tuition due date' },
      { label: 'Duration & study levels', value: 'Full duration of the eligible Undergraduate or Postgraduate coursework program (all study areas)' },
      { label: 'Application method', value: 'No separate scholarship application — automatic assessment for commencing 2027 international offer holders' },
    ],
    sections: [
      {
        headingEn: 'Automatic 25% full-duration tuition reduction for 2027 UQ coursework entrants',
        bodyEn:
          'The **UQ International Excellence Scholarship** rewards high-achieving commencing international students at **The University of Queensland (UQ)** with a **25% tuition fee reduction per semester for the full duration of their eligible program**. Covering **all study areas** across **Undergraduate** and **Postgraduate coursework** degrees commencing in **2027**, the reduction is credited directly prior to the tuition fee due date each semester.\n\nNo separate scholarship form is required: when an international student applies for an eligible UQ program, UQ automatically assesses them against the competitive pool of offer holders in their commencement semester. Successful recipients are notified alongside their **unconditional letter of offer** (or once all conditions on a conditional offer are satisfied), with a stated deadline to accept the scholarship offer.\n\nTo put the 25% fee reduction in context, UQ’s published **2027** St Lucia indicative international annual tuition includes **A$60,952/year** for the 4-year **Bachelor of Engineering (Honours)** (Program 2455, CRICOS 080734K) and **A$56,800/year** for the 3-year **Bachelor of Science** (Program 2461, CRICOS 001961J). Always verify individual program eligibility and the current year’s official Terms and Conditions PDF on scholarships.uq.edu.au.',
        sourceUrls: [
          'https://scholarships.uq.edu.au/scholarship/uq-international-excellence-scholarship',
          'https://study.uq.edu.au/study-options/programs/bachelor-engineering-honours-2455',
          'https://study.uq.edu.au/study-options/programs/bachelor-science-2461',
        ],
      },
      {
        headingEn: 'Eligibility criteria, non-stacking rules, and full-sponsorship exclusions',
        bodyEn:
          'To qualify for the **2027 UQ International Excellence Scholarship**, UQ requires applicants to meet every condition below:\n\n- Hold **international student** fee status and apply to study **full-time at UQ commencing in 2027** in an eligible program listed under the 2027 Terms and Conditions.\n- Satisfy **all conditions of the program offer**, including academic entry rank, subject prerequisites, and UQ’s English language proficiency requirements.\n- Achieve a **competitive academic score** as determined by UQ relative to the offer-holder pool for their commencement semester (number of awards varies by intake).\n\nUQ enforces strict non-stacking limits: students are **ineligible** if they hold **another UQ scholarship, tuition fee reduction, or rebate** (the **UQ English Language Scholarship** is the sole published exception) or receive a **full scholarship/sponsorship** from an external organisation. Applicants holding **partial external scholarships or sponsorships** may still be considered.\n\nThis guide is general educational information, not financial or Australian Student Visa (Subclass 500) advice — verify current UQ Terms and Conditions (iasscholarships@uq.edu.au) and Department of Home Affairs financial-capacity thresholds before accepting an offer.',
        sourceUrls: [
          'https://scholarships.uq.edu.au/scholarship/uq-international-excellence-scholarship',
          'https://study.uq.edu.au/admissions/undergraduate/review-entry-requirements',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need to apply separately for the UQ International Excellence Scholarship?',
        answerEn:
          'No. UQ automatically assesses every commencing 2027 international coursework applicant for the 25% tuition fee reduction when they apply for an eligible UQ program, notifying recipients alongside their unconditional offer.',
        sourceUrls: ['https://scholarships.uq.edu.au/scholarship/uq-international-excellence-scholarship'],
      },
      {
        questionEn: 'Can the UQ International Excellence Scholarship be combined with another UQ discount?',
        answerEn:
          'UQ’s eligibility rules exclude students who receive another UQ scholarship, fee reduction or rebate (with the UQ English Language Scholarship as the sole noted exception) or a full external sponsorship; partial external sponsorships may still be considered.',
        sourceUrls: ['https://scholarships.uq.edu.au/scholarship/uq-international-excellence-scholarship'],
      },
    ],
    relatedExamSlugs: ['atar', 'ielts'],
    relatedCollegeSlugs: ['university-of-queensland'],
    relatedGuideSlugs: ['university-of-queensland-admission-guide'],
    sources: [
      { label: 'The University of Queensland — UQ International Excellence Scholarship (2027)', url: 'https://scholarships.uq.edu.au/scholarship/uq-international-excellence-scholarship' },
      { label: 'The University of Queensland — Undergraduate Entry Requirements & Selection Ranks', url: 'https://study.uq.edu.au/admissions/undergraduate/review-entry-requirements' },
      { label: 'The University of Queensland — Bachelor of Engineering (Honours) (2027 Fees)', url: 'https://study.uq.edu.au/study-options/programs/bachelor-engineering-honours-2455' },
      { label: 'The University of Queensland — Bachelor of Science (2027 Fees)', url: 'https://study.uq.edu.au/study-options/programs/bachelor-science-2461' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['UQ International Excellence Scholarship', 'University of Queensland 25% scholarship', 'Australia automatic international scholarship 2027'],
  },

  // ── 6. Middle East — University of Birmingham Dubai Academic Merit ────────
  {
    slug: 'university-of-birmingham-dubai-academic-merit-scholarships-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'University of Birmingham Dubai Merit Scholarships Guide',
    descriptionEn:
      'Official 2027 guide to University of Birmingham Dubai’s automatic up-to-30%/yr Undergraduate & Postgraduate Academic Merit Scholarships, exact A-Level/IB/CBSE/GPA bands, and combinable bonuses.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & eligibility', value: 'University of Birmingham Dubai, UAE — open to all nationalities and domiciles (automatic with Conditional Offer)' },
      { label: 'Merit tuition bands', value: 'Up to 30% per year across Integrated Foundation (up to 25% + 5% progression), Bachelors (10%–30%), PGT (20%–30%), and PhD (up to 30%)' },
      { label: 'Bachelors 30% grade bars', value: 'A Levels A*A*A, IB HL 7,7,6, or CBSE above 95% (scales down to 10% at ABB–BBB / IB 6,5,5–5,5,5 / CBSE >75%)' },
      { label: 'Combinable Year 1 bonuses', value: 'September 2027 Merit can combine with Sibling (AED 10,000), Secure Your Spot (up to AED 10,000), and PG Alumni (AED 5,000 Jan / AED 10,000 Sep)' },
    ],
    sections: [
      {
        headingEn: 'Published 2027 Undergraduate, Foundation and Postgraduate Academic Merit bands',
        bodyEn:
          'At the **University of Birmingham Dubai**, **no separate scholarship application is required** for Academic Merit awards: every Conditional Offer across **all nationalities and domiciles** is reviewed automatically by the Scholarship Committee, with written confirmation normally emailed within **10 working days**.\n\nPublished **September 2027** undergraduate and **January/September 2027** postgraduate bands scale directly to academic results:\n\n- **Bachelors (10%–30% per year):** **30%** for A Levels A*A*A, IB **HL 7,7,6**, or CBSE **above 95%**; **25%** for A*AA, **HL 7,6,6**, or CBSE **above 90%**; **20%** for **AAA**, **HL 6,6,6**, or CBSE **above 85%**; **15%** for **AAB**, **HL 6,6,5**, or CBSE **above 80%**; and **10%** for **ABB–BBB**, **HL 6,5,5 to 5,5,5**, or CBSE **above 75%**.\n- **Integrated Foundation (10%–25% + 5% progression):** **25%** for A Levels AB, AS Levels AAA, US GPA 3.7, or Al Thaneweya 97% (down to **10%** at CC / BBB / 3.0 GPA / 85%), plus an **additional 5%** on bachelors years if the student achieves **80%+ overall** in foundation.\n- **Postgraduate Taught (20%–30% per year):** **30%** for UK **1st Class**, **3.7/4.0 GPA**, or **above 80%**; **20%** for **2:1**, **3.0/4.0 GPA**, or **75%–80%** (MSc Clinical Psychology September 2027 scholarship arrangements remain pending approval). **PhD Scholarships** also award **up to 30%/year**.',
        sourceUrls: [
          'https://www.birmingham.ac.uk/dubai/study/fees/scholarships',
          'https://www.birmingham.ac.uk/dubai/study/fees/scholarships/undergraduate-academic-merit-september-2027',
          'https://www.birmingham.ac.uk/dubai/study/fees/scholarships/postgraduate-academic-merit',
        ],
      },
      {
        headingEn: 'Combinable Year 1 awards, Edgbaston exchange coverage, and non-refundable deposits',
        bodyEn:
          'While Dubai scholarships generally cannot be stacked unless specified, Birmingham Dubai explicitly permits **September 2027 Undergraduate Merit** to combine with the **Sibling Scholarship (AED 10,000 Year 1)** or **Secure Your Spot Scholarship (up to AED 10,000 Year 1 for early enrolment)**. For **Postgraduate Merit**, **January 2027** entrants may combine with the **Alumni Scholarship (AED 5,000 Year 1)**, while **September 2027** entrants may combine with **Alumni (AED 10,000)**, **Sibling (AED 10,000)**, or **Secure Your Spot (up to AED 10,000)**. Corporate partner employees and Jinan University (JBJI) graduates may also access dedicated **up to 30%/year** tracks.\n\nCritical conditions to verify before accepting:\n\n- **UK Edgbaston exchange rule:** Multi-year scholarships cover an optional exchange year at Edgbaston (UK), **except** on programmes that mandate Edgbaston years or a clinical placement year (**MSci Biomedical Science**, **MEng Computer Science and Software Engineering**, **BEng Civil Engineering**, **BEng Electronic and Electrical Engineering**, **MEng Mechanical Engineering**, and **MSc Clinical Psychology**).\n- **Deposits & non-deferral:** There is **no application fee**, but offer acceptance requires a **non-refundable tuition deposit** (**AED 5,000** for January 2027; **AED 7,500** for September 2027) deducted from tuition. Awards cannot be deferred, do not cover re-sit exams, and Dubai campus students are **not eligible** for UK Student Loans Company funding.\n\nThis guide is general educational information, not financial advice — confirm current tuition invoices, instalment dates, and scholarship terms on birmingham.ac.uk/dubai.',
        sourceUrls: [
          'https://www.birmingham.ac.uk/dubai/study/fees/scholarships',
          'https://www.birmingham.ac.uk/dubai/study/fees',
          'https://www.birmingham.ac.uk/dubai/study/fees/scholarships/undergraduate-academic-merit-september-2027',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How quickly does University of Birmingham Dubai confirm Academic Merit Scholarships?',
        answerEn:
          'No separate scholarship form is required: following a Conditional Offer, the Scholarship Committee reviews the application automatically and normally emails scholarship confirmation within 10 working days.',
        sourceUrls: ['https://www.birmingham.ac.uk/dubai/study/fees/scholarships'],
      },
      {
        questionEn: 'Do Birmingham Dubai scholarships cover mandatory study years at the UK Edgbaston campus?',
        answerEn:
          'Multi-year awards cover an optional exchange year at Edgbaston, but Birmingham Dubai explicitly excludes programmes that mandate Edgbaston study years or a clinical placement year (such as MEng Mechanical Engineering, MEng CS & Software Engineering, and MSc Clinical Psychology).',
        sourceUrls: ['https://www.birmingham.ac.uk/dubai/study/fees/scholarships'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'ielts'],
    relatedCollegeSlugs: ['university-of-birmingham-dubai', 'heriot-watt-university-dubai'],
    relatedGuideSlugs: ['how-to-get-admission-in-university-of-birmingham-dubai', 'how-to-get-admission-in-heriot-watt-dubai'],
    sources: [
      { label: 'University of Birmingham Dubai — Scholarships Hub & General Terms (2027)', url: 'https://www.birmingham.ac.uk/dubai/study/fees/scholarships' },
      { label: 'University of Birmingham Dubai — Undergraduate Academic Merit Scholarship (Sept 2027)', url: 'https://www.birmingham.ac.uk/dubai/study/fees/scholarships/undergraduate-academic-merit-september-2027' },
      { label: 'University of Birmingham Dubai — Postgraduate Academic Merit Scholarship (2027)', url: 'https://www.birmingham.ac.uk/dubai/study/fees/scholarships/postgraduate-academic-merit' },
      { label: 'University of Birmingham Dubai — Tuition Fees, Deposits & Instalment Policy (2027/28)', url: 'https://www.birmingham.ac.uk/dubai/study/fees' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['University of Birmingham Dubai scholarship 2027', 'Birmingham Dubai 30% merit scholarship', 'UAE British branch campus scholarships'],
  },

  // ── 7. East & SE Asia — KCUFS MEXT Research Student Scholarship (Kobe) ────
  {
    slug: 'kobe-city-university-of-foreign-studies-mext-research-scholarship-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'Kobe City University of Foreign Studies MEXT Scholarship Guide',
    descriptionEn:
      'Official guide to pursuing the Japanese Government (MEXT) Research Student Scholarship at Kobe City University of Foreign Studies (KCUFS): three entry pathways, age/degree eligibility, and progression to Master’s/PhD.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Host university & city', value: 'Kobe City University of Foreign Studies (KCUFS), Nishi-ku, Kobe, Hyogo, Japan' },
      { label: 'Three MEXT entry routes', value: 'Embassy Recommendation, University Recommendation (partner-exchange students only), and Domestic Selection (privately financed students in Japan)' },
      { label: 'Core eligibility floor', value: 'Under 35 years of age and a university graduate (or prospective graduate), or have completed 16 years of schooling' },
      { label: 'Research-to-degree window', value: 'April arrival: 1–2 years (Master’s track) or 1 year (Doctoral); October arrival: 6 months or 1.5 years (must pass KCUFS + MEXT exams)' },
    ],
    sections: [
      {
        headingEn: 'Three MEXT Research Student pathways at Kobe City University of Foreign Studies',
        bodyEn:
          '**Kobe City University of Foreign Studies (KCUFS)** publishes three distinct routes for international graduates seeking **Japanese Government (MEXT) Scholarship** support as non-degree **Research Students** before advancing to a KCUFS Master’s or Doctoral degree:\n\n- **Embassy Recommendation:** Candidates apply through the Japanese embassy or consulate general in their home country and, upon passing initial embassy screening, request an official **Letter of Acceptance** directly from KCUFS using the university’s published application form.\n- **University Recommendation:** KCUFS restricts its university-recommendation quota strictly to **exchange students belonging to overseas universities that maintain an academic exchange agreement with KCUFS**.\n- **Domestic Selection:** Available to privately financed international students already enrolled and studying in Japan who are selected by their host Japanese university.\n\nAcross all three tracks, KCUFS defines eligible Research Student candidates as applicants **under 35 years of age** who are university graduates (including prospective graduates) or have completed **16 years of formal schooling**.',
        sourceUrls: ['https://www.kobe-cufs.ac.jp/english/academic_programs/mext-scholarship/index.html'],
      },
      {
        headingEn: 'April vs October arrival terms, degree progression exams, and standard KCUFS tuition benchmark',
        bodyEn:
          'MEXT scholars initially enrol at KCUFS as **non-degree Research Students** for a fixed preparatory term before sitting graduate entrance examinations:\n\n- **Research Student to Master’s to Doctoral pathway:** April arrivals spend **1 or 2 years** as Research Students; October arrivals spend **6 months or 1.5 years**.\n- **Research Student to Doctoral pathway:** April arrivals spend **1 year** (research-student period must stay within 1.5 years to extend the scholarship); October arrivals spend **6 months or 1.5 years**.\n\nCrucially, KCUFS notes that advancing into a funded degree programme requires passing **two distinct hurdles**: (1) the regular entrance examination of the target **KCUFS Graduate School**, and (2) the **MEXT scholarship-extension examination**. Privately financed Master’s and Doctoral students outside MEXT can benchmark municipal graduate costs against KCUFS’s published Graduate School tuition of **JPY 535,800/year** plus a one-time graduate entrance fee (**JPY 297,000** for Kobe residents or their family; **JPY 423,000** for non-Kobe entrants).\n\nThis guide is general educational information, not financial or Japanese visa advice — confirm embassy deadlines, monthly MEXT stipend rates, and KCUFS graduate supervisor availability directly with your local Japanese embassy and kobe-cufs.ac.jp.',
        sourceUrls: [
          'https://www.kobe-cufs.ac.jp/english/academic_programs/mext-scholarship/index.html',
          'https://www.kobe-cufs.ac.jp/english/academic_programs/graduate_school/master.html',
          'https://www.kobe-cufs.ac.jp/english/academic_programs/graduate_school/doctor.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Who can use the KCUFS University Recommendation route for the MEXT Scholarship?',
        answerEn:
          'KCUFS states that it recommends MEXT scholarship candidates under University Recommendation only from among exchange students belonging to overseas universities that hold an academic exchange agreement with KCUFS; independent overseas applicants use Embassy Recommendation.',
        sourceUrls: ['https://www.kobe-cufs.ac.jp/english/academic_programs/mext-scholarship/index.html'],
      },
      {
        questionEn: 'What exams must a KCUFS MEXT Research Student pass to continue into a Master’s or PhD?',
        answerEn:
          'KCUFS specifies that MEXT Research Students must pass both the entrance examination of their chosen KCUFS graduate school and the examination required by MEXT to extend the scholarship term.',
        sourceUrls: ['https://www.kobe-cufs.ac.jp/english/academic_programs/mext-scholarship/index.html'],
      },
    ],
    relatedExamSlugs: ['jlpt', 'eju'],
    relatedCollegeSlugs: ['kobe-city-university-of-foreign-studies', 'university-of-hyogo'],
    relatedGuideSlugs: ['kobe-city-university-of-foreign-studies-kcufs-admission-guide', 'university-of-hyogo-kobe-admission-guide'],
    sources: [
      { label: 'Kobe City University of Foreign Studies — MEXT Scholarship Research Students', url: 'https://www.kobe-cufs.ac.jp/english/academic_programs/mext-scholarship/index.html' },
      { label: 'Kobe City University of Foreign Studies — Graduate School Master’s Course Fees', url: 'https://www.kobe-cufs.ac.jp/english/academic_programs/graduate_school/master.html' },
      { label: 'Kobe City University of Foreign Studies — Graduate School Doctoral Course Fees', url: 'https://www.kobe-cufs.ac.jp/english/academic_programs/graduate_school/doctor.html' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Kobe City University of Foreign Studies MEXT', 'KCUFS Research Student scholarship', 'Kobe Japan graduate scholarship'],
  },

  // ── 8. Russia & CIS — SamGTU State, Federal & Samara Regional Scholarships ─
  {
    slug: 'samara-state-technical-university-state-and-regional-scholarships-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'Samara State Technical University (SamGTU) Scholarships Guide',
    descriptionEn:
      'Official statutory guide to scholarships at Samara State Technical University (SamGTU): Federal State Academic & Enhanced PGAS stipends, Priority-Field RF Government awards, and Samara Oblast Governor & Alabin scholarships.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & legal register', value: 'Samara State Technical University (FGBOU VO SamGTU / Samara Polytech), Samara, Russia' },
      { label: 'Federal core stipends', value: 'State Academic (GAS), Enhanced Academic (PGAS — Reg. P-907), State Social (GSS), Postgraduate (Aspirant), and RF Priority-Field Government Scholarships' },
      { label: 'Samara Oblast awards', value: 'Governor of Samara Oblast Scholarship (Decree No. 414 / No. 80) and Regional P. V. Alabin Scholarship (Resolution No. 68)' },
      { label: 'Governing authority', value: 'SamGTU Regulation P-411 (15 May 2019), Ministry Order No. 1663, RF Government Resolution No. 1192 (priority fields), and SamGTU Scholarship Commission' },
    ],
    sections: [
      {
        headingEn: 'Federal academic, enhanced PGAS, and priority-engineering government stipends at SamGTU',
        bodyEn:
          'As a federal state budgetary polytechnic university (**FGBOU VO SamGTU**), **Samara State Technical University** publishes its full statutory stipend architecture on samgtu.ru/sveden/grants under internal **Regulation P-411 (15 May 2019)** and **Ministry of Science and Higher Education Order No. 1663**:\n\n- **State Academic (GAS) & State Social (GSS) Scholarships:** Awarded to full-time students enrolled on **federal-budget-funded seats** (including eligible international students admitted under federal quota places) based on examination performance or statutory social eligibility.\n- **Enhanced State Academic Scholarship (PGAS):** Governed by SamGTU **Selection Regulation P-907 (30 June 2023)** for full-time budget students demonstrating verified achievements across five domains — **academic**, **scientific/research**, **public/civic**, **cultural/creative**, or **sports**.\n- **Priority-Field Government of the Russian Federation Scholarship:** Regulated by **RF Government Resolution No. 1192 (as amended 5 February 2024)** for full-time students enrolled in designated engineering and technological modernisation specialties — a major fit for SamGTU’s Oil & Gas, Automation & IT, Chemical Technology, and Civil Engineering faculties.\n- **Presidential, Postgraduate (Aspirant) & Employer-Sponsored Stipends:** SamGTU also administers federal Presidential/Government scholarships, postgraduate stipends, and stipends paid by industrial enterprises sponsoring targeted engineering trainees.',
        sourceUrls: [
          'https://samgtu.ru/sveden/grants',
          'https://samgtu.ru/sveden/common',
        ],
      },
      {
        headingEn: 'Samara Oblast regional awards: Governor’s Scholarship and P. V. Alabin Scholarship',
        bodyEn:
          'Beyond federal stipends, students at SamGTU (and peer Samara universities such as **SSEU**) can compete for two regional **Samara Oblast** awards explicitly documented in SamGTU’s statutory register:\n\n- **Scholarship of the Governor of Samara Oblast:** Established under **Samara Oblast Governor’s Decree No. 414 (29 October 2003, amended by Decree No. 80 of 2 May 2017)** for high-achieving students across Samara region higher-education institutions.\n- **Regional P. V. Alabin Scholarship:** Established under **Samara Oblast Government Resolution No. 68 (21 June 2006)** honouring outstanding regional university students.\n\nExact monthly ruble payouts are set annually by rector’s order through the **SamGTU Scholarship Commission** and apply primarily to full-time federal-budget-funded cohorts (contract/fee-paying students generally are not eligible for federal GAS/PGAS stipends unless admitted under targeted sponsor or regional rules). This guide is general educational information, not financial or Russian-law advice — verify current semester payout orders, quota rules, and application windows directly on samgtu.ru/sveden/grants.',
        sourceUrls: [
          'https://samgtu.ru/sveden/grants',
          'https://www.sseu.ru/sveden/grants/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which SamGTU students qualify for the Enhanced State Academic Scholarship (PGAS)?',
        answerEn:
          'Under Ministry Order No. 1663 and SamGTU Selection Regulation P-907, PGAS is awarded competitively to full-time students on federal-budget-funded seats who document achievements in academic, research, public, cultural-creative, or sports activities.',
        sourceUrls: ['https://samgtu.ru/sveden/grants'],
      },
      {
        questionEn: 'What Samara Oblast regional scholarships are listed in SamGTU’s statutory grants register?',
        answerEn:
          'SamGTU’s sveden/grants register lists the Scholarship of the Governor of Samara Oblast (Decree No. 414 / No. 80) and the Regional P. V. Alabin Scholarship (Resolution No. 68) alongside federal academic, social, and priority-field government stipends.',
        sourceUrls: ['https://samgtu.ru/sveden/grants'],
      },
    ],
    relatedExamSlugs: ['ege-russia'],
    relatedCollegeSlugs: ['samara-state-technical-university', 'samara-state-university-of-economics'],
    relatedGuideSlugs: ['samara-state-technical-university-samgtu-admission-guide', 'samara-state-university-of-economics-sseu-admission-guide'],
    sources: [
      { label: 'Samara State Technical University (SamGTU) — Statutory Grants & Scholarships Register', url: 'https://samgtu.ru/sveden/grants' },
      { label: 'Samara State Technical University (SamGTU) — Statutory University Overview', url: 'https://samgtu.ru/sveden/common' },
      { label: 'Samara State University of Economics (SSEU) — Statutory Grants Register (Regional Reference)', url: 'https://www.sseu.ru/sveden/grants/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Samara State Technical University scholarship', 'SamGTU PGAS stipend', 'Samara Oblast Governor Alabin scholarship'],
  },

  // ── 9. India — Graphic Era Academic Merit, GECET & Kaushal Jyoti ──────────
  {
    slug: 'graphic-era-university-academic-merit-and-kaushal-jyoti-scholarships-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'common',
    titleEn: 'Graphic Era University Merit & Kaushal Jyoti Scholarships Guide',
    descriptionEn:
      'Official 2027 guide to Graphic Era (Deemed to be University) scholarships in Dehradun: B.Tech merit slabs, GECET up-to-100% tuition waivers, 10% female & 5% defence concessions, 7 SGPA renewal rule, and Kaushal Jyoti.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Graphic Era (Deemed to be University), Clement Town, Dehradun, Uttarakhand, India' },
      { label: 'B.Tech 2027 merit & GECET', value: 'B.Tech CSE merit up to INR 75,000/sem (95%+ PCM / 99+%ile JEE / 237.5+ CUET); GECET awards 5%–100% tuition waivers' },
      { label: 'Stackable concessions', value: '10% additional female scholarship, 5% defence-ward concession, 10% alumni PG loyalty, and 7.5%/5% immediate-sibling concessions (on net tuition)' },
      { label: 'Renewal & Kaushal Jyoti', value: 'Academic bracket frozen full course subject to >= 7 SGPA & zero backlogs/semester; Kaushal Jyoti grants INR 60,000 hospitality course scholarship & 2-year Engineering Diplomas' },
    ],
    sections: [
      {
        headingEn: '2027 Academic Merit brackets, GECET slabs, and the 7 SGPA / zero-backlog rule',
        bodyEn:
          '**Graphic Era (Deemed to be University)** publishes transparent course-wise **Academic Scholarships** directly inside its **Intake 2027** fee schedules alongside its remote-proctored **GECET** entrance exam:\n\n- **B.Tech Intake 2027 merit brackets (first-come-first-served on 25% of seats):** In **B.Tech CSE** (base semester tuition **INR 2,50,000**; Year 1 yearly payment with 5% discount **INR 4,75,000** before scholarship), merit awards scale across seven tiers from **INR 15,000/semester** (75%–79.99% PCM / 85–90%ile JEE Main / 187.5–200 CUET avg) up to **INR 75,000/semester** (95%+ PCM / 99+%ile JEE Main / 237.5+ CUET avg). **B.Tech ECE** and **B.Tech Mechanical** scale from **INR 28,000** up to **INR 63,000/semester**.\n- **GECET tuition-waiver slabs (2-hour, 100-MCQ online test):** Scores earn **100%** (97.5–100 marks), **50%** (95–97.49), **25%** (90–94.99), **20%** (80–89.99), **10%** (70–79.99), **one-time 10%** (50–69.99), or **one-time 5%** (25–49.99).\n- **Freeze & reinstatement rule:** A student’s admitted Academic Scholarship bracket stays **frozen for the entire course duration**, provided they achieve at least **7 SGPA with zero backlogs** each semester. Missing 7 SGPA or incurring a backlog pauses the scholarship for that semester, and it is **reinstated** once the student returns to 7 SGPA with no backlog.',
        sourceUrls: [
          'https://geu.ac.in/admissions/scholarship',
          'https://geu.ac.in/admissions/gecet',
          'https://geu.ac.in/fee/btech-cse',
        ],
      },
      {
        headingEn: 'Stackable concessions (10% female, 5% defence, alumni, sibling) and Kaushal Jyoti Scheme',
        bodyEn:
          'Graphic Era also offers explicit percentage concessions calculated on **Net Tuition Fee**:\n\n- **Female Candidates (10% additional):** Provided across all courses regardless of whether the student already holds an Academic Scholarship.\n- **Wards of Defence Personnel (5%):** Applies to children of serving and ex-servicemen across the Indian Army, Air Force, Navy, and Paramilitary Forces with parent service proof.\n- **Loyalty (10% PG) & Immediate Sibling (7.5% current / 5% alumni):** UG graduates of Graphic Era Group institutions receive **10%** on PG net tuition regardless of gap year; immediate siblings (not cousins) receive **7.5%** while the elder sibling is enrolled (revising to **5%** once the elder graduates; if two siblings enrol simultaneously, one receives 7.5%).\n- **Kaushal Jyoti Scholarship Scheme:** Targets economically weaker students pursuing vocational **2-year Diploma in Engineering** programmes (Computer Science, Mechanical, Electronics & Communication, Civil) and a **1-year Hotel Management** programme (6 months classroom + 6 months industrial training) carrying an **INR 60,000 course scholarship**.\n\nGraphic Era’s scholarship page also flags eligibility under the central **PM-Vidyalaxmi Education Loan Scheme (2024)**. This guide is general educational information, not financial advice — verify seat-cap availability (25% scholarship-seat cap), full policy PDFs, and fee updates on geu.ac.in before enrolling.',
        sourceUrls: [
          'https://geu.ac.in/admissions/scholarship',
          'https://geu.ac.in/admissions/kaushal-jyoti-scholarship-scheme',
          'https://geu.ac.in/fee/btech-cse',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What happens if a Graphic Era scholarship holder drops below 7 SGPA or gets a backlog?',
        answerEn:
          'Graphic Era’s scholarship policy states that the scholarship is discontinued for any semester in which a student scores below 7 SGPA or incurs a subject backlog, even with 7+ SGPA, and is reinstated in subsequent semesters once the student achieves 7 SGPA or higher without backlogs.',
        sourceUrls: ['https://geu.ac.in/admissions/scholarship'],
      },
      {
        questionEn: 'Can the 10% female candidate concession be combined with a Graphic Era Academic Scholarship?',
        answerEn:
          'Yes. Graphic Era explicitly designates the 10% Female Candidate Fee Concession on Net Tuition Fee as additional, applying regardless of whether the student is also availing an Academic Scholarship.',
        sourceUrls: ['https://geu.ac.in/admissions/scholarship', 'https://geu.ac.in/fee/btech-cse'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'cuet-ug'],
    relatedCollegeSlugs: ['graphic-era-university', 'dit-university'],
    relatedGuideSlugs: ['graphic-era-university-dehradun-admission-guide', 'dit-university-dehradun-admission-guide'],
    sources: [
      { label: 'Graphic Era (Deemed to be University) — Academic Scholarships & Concessions Policy', url: 'https://geu.ac.in/admissions/scholarship' },
      { label: 'Graphic Era (Deemed to be University) — GECET Exam Pattern & Scholarship Slabs', url: 'https://geu.ac.in/admissions/gecet' },
      { label: 'Graphic Era (Deemed to be University) — Kaushal Jyoti Scholarship Scheme', url: 'https://geu.ac.in/admissions/kaushal-jyoti-scholarship-scheme' },
      { label: 'Graphic Era (Deemed to be University) — B.Tech CSE Intake 2027 Fee & Merit Table', url: 'https://geu.ac.in/fee/btech-cse' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Graphic Era University scholarship 2027', 'GECET scholarship slabs', 'Kaushal Jyoti Scholarship Dehradun'],
  },
];

/**
 * Bidirectional reverse links from Wave 16A paired institution admission guides
 * to their new single-award scholarship guides. Preserves each guide's original
 * `lastVerified` and sets `contentUpdated: '2026-12-13'` only on earlier-verified records.
 */
const WAVE16A_REVERSE_SCHOLARSHIP_LINKS: Readonly<Record<string, string>> = {
  'how-to-get-admission-in-university-of-york': 'university-of-york-international-undergraduate-scholarships-guide',
  'how-to-get-admission-in-aarhus-university': 'aarhus-university-danish-state-scholarships-guide',
  'university-of-calgary-admission-guide': 'university-of-calgary-presidents-admission-scholarship-guide',
  'university-of-oregon-admission-guide': 'university-of-oregon-icsp-tuition-scholarship-guide',
  'university-of-queensland-admission-guide': 'university-of-queensland-international-excellence-scholarship-guide',
  'how-to-get-admission-in-university-of-birmingham-dubai': 'university-of-birmingham-dubai-academic-merit-scholarships-guide',
};

export function applyWave16AReverseScholarshipLinks(guide: Guide): Guide {
  const scholarshipSlug = WAVE16A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
  if (!scholarshipSlug) return guide;
  if (guide.relatedGuideSlugs.includes(scholarshipSlug)) return guide;
  const relatedGuideSlugs = [...guide.relatedGuideSlugs, scholarshipSlug];
  if (guide.lastVerified && guide.lastVerified >= '2026-12-13') {
    return { ...guide, relatedGuideSlugs };
  }
  const contentUpdated =
    guide.contentUpdated && guide.contentUpdated > '2026-12-13'
      ? guide.contentUpdated
      : '2026-12-13';
  return { ...guide, relatedGuideSlugs, contentUpdated };
}
