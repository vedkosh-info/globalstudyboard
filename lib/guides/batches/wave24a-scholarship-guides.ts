import type { Guide } from '@/lib/guides';

/**
 * Wave 24A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations):
 *   1. uk-ireland          — University of Manchester Global Futures Scholarships (Manchester, UK)
 *   2. europe              — Sciences Po Émile Boutmy Scholarship (Paris, France)
 *   3. canada              — University of Ottawa International English & French Scholarships (Ottawa, ON)
 *   4. usa                 — USC Undergraduate Merit Scholarships (Los Angeles, CA)
 *   5. australia-nz        — Curtin University International Student Scholarships (Perth, WA)
 *   6. middle-east         — University of Dubai Scholarships & Discounts (Dubai, UAE)
 *   7. east-southeast-asia — PolyU Undergraduate Scholarships (Hong Kong)
 *   8. russia              — American University of Armenia (AUA) International Scholarships & Tuition Assistance (Yerevan, Armenia)
 *   9. india               — BML Munjal University (BMU) Merit & Equity Scholarships (Gurugram, Haryana)
 *
 * Every award value, eligibility criterion, deadline, exclusion, and URL was verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true, text/html) official Tier-1 pages on 2026-12-14.
 */
export const WAVE24A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — University of Manchester Global Futures Scholarships
  {
    slug: 'university-of-manchester-global-futures-scholarship-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'University of Manchester Global Futures Scholarships',
    descriptionEn:
      'University of Manchester Global Futures Scholarships: over £6 million and 350+ partial merit awards for September 2027 entry across 23 eligible countries.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'The University of Manchester, Manchester, United Kingdom' },
      { label: '2027 funding pool', value: 'More than £6 million across 350+ partial merit-based undergraduate and taught Master’s scholarships' },
      { label: 'Eligible residence scope', value: 'Applicants living in 23 listed countries/territories (Taiwan postgraduate taught Master’s only)' },
      { label: 'Application workflow', value: 'Offer-first — online scholarship application form emailed directly to relevant September 2027 offer-holders' },
    ],
    sections: [
      {
        headingEn: 'Over £6 million in partial merit awards and 23 eligible countries for September 2027',
        bodyEn:
          'The **Global Futures Scholarships** at **The University of Manchester** allocate **more than £6 million** across **more than 350 partial merit-based scholarships** for international students commencing full-time, on-campus undergraduate or master’s studies in **September 2027**.\n\n- **Eligible countries and territories:** Candidates must be living in one of **23 listed locations**: Bangladesh, Botswana, Canada, Egypt, Ghana, India, Indonesia, Kenya, Malaysia, Mauritius, Nigeria, Pakistan, Saudi Arabia, Singapore, South Africa, Sri Lanka, **Taiwan (postgraduate taught master’s only)**, Thailand, Türkiye, United Arab Emirates, United States, Vietnam, or Zimbabwe.\n- **Region-specific values and deadlines:** The University of Manchester sets award amounts, academic thresholds, and closing dates separately by region, directing applicants to check their dedicated country profile on manchester.ac.uk.',
        sourceUrls: [
          'https://www.manchester.ac.uk/study/international/finance-and-scholarships/funding/global-futures-scholarship/',
        ],
      },
      {
        headingEn: 'Offer-first emailed application process and on-campus requirement',
        bodyEn:
          'Unlike open pre-admission scholarship portals, Manchester restricts the Global Futures Scholarship application strictly to offer-holders.\n\n- **Hold a September 2027 offer first:** Applicants must first receive an offer of a study place at The University of Manchester for a **full-time, on-campus course in Manchester** starting in September 2027.\n- **Emailed online form:** Once eligible offer-holders are identified, the University emails an **online application form** directly to relevant offer-holders.\n- **Separate Equity and Merit route:** Manchester notes a distinct **Equity and Merit Scholarships** scheme aimed at academically talented, economically disadvantaged master’s applicants from selected countries.\n\nThis guide provides general educational information, not financial or UK immigration advice — verify country-specific 2027 award amounts, deadlines, and UKVI Student route rules directly on manchester.ac.uk and gov.uk.',
        sourceUrls: [
          'https://www.manchester.ac.uk/study/international/finance-and-scholarships/funding/global-futures-scholarship/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I apply for the University of Manchester Global Futures Scholarship before holding an admission offer?',
        answerEn:
          'No. Manchester states that you must first hold an offer for a full-time, on-campus course starting in September 2027, after which the University emails the online scholarship application form to relevant offer-holders.',
        sourceUrls: [
          'https://www.manchester.ac.uk/study/international/finance-and-scholarships/funding/global-futures-scholarship/',
        ],
      },
      {
        questionEn: 'Are both undergraduate and master’s applicants eligible across all 23 listed countries?',
        answerEn:
          'The 2027 pool spans both undergraduate and master’s students, except that Taiwan is explicitly limited to postgraduate taught master’s applicants, and exact award amounts, eligibility criteria, and deadlines vary by country profile.',
        sourceUrls: [
          'https://www.manchester.ac.uk/study/international/finance-and-scholarships/funding/global-futures-scholarship/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-manchester'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-manchester',
      'university-of-leeds-international-excellence-scholarships-guide',
    ],
    sources: [
      {
        label: 'The University of Manchester — Global Futures Scholarship (2027 Pool, 23 Countries & Offer-Holder Form)',
        url: 'https://www.manchester.ac.uk/study/international/finance-and-scholarships/funding/global-futures-scholarship/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'University of Manchester Global Futures Scholarship',
      'Manchester 2027 international undergraduate masters scholarship',
      'UK partial merit scholarship Manchester',
    ],
  },

  // ── 2. Europe — Sciences Po Émile Boutmy Scholarship
  {
    slug: 'sciences-po-emile-boutmy-scholarship-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'Sciences Po Émile Boutmy Scholarship Guide',
    descriptionEn:
      'Sciences Po Émile Boutmy Scholarship for non-EU entrants: Bachelor’s full or €9,500 waivers, Master’s €18,500/year grants, and exclusions.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Provider & location', value: 'Sciences Po, Paris (and regional campuses), France' },
      { label: 'Bachelor’s tuition exemption', value: 'Either total tuition exemption or €9,500 tuition exemption (retained during Year 3 abroad; auto-renewed if continuing to Sciences Po graduate study)' },
      { label: 'Master’s tuition exemption', value: '€18,500 tuition exemption for each of the two years of the Master’s programme' },
      { label: 'Core eligibility rule', value: 'First-time non-EU applicants whose household does not file taxes in the European Union (declared in Financial Information during initial application)' },
    ],
    sections: [
      {
        headingEn: 'Bachelor’s (€9,500 or full waiver) and Master’s (€18,500/year) coverage and exclusions',
        bodyEn:
          'Created by **Sciences Po** and named after its 1872 founder, the **Émile Boutmy scholarship** targets top first-time **non-European Union** applicants whose household **does not file taxes within the European Union** and who are admitted to the Undergraduate College or a two-year Master’s programme.\n\n- **Bachelor’s coverage:** First-year entrants receive either a **total tuition exemption** or a **€9,500 tuition exemption**. Recipients retain their grant during the **third year abroad**, and the scholarship is **automatically renewed** if the student continues into graduate study at Sciences Po (students who enter a dual degree directly in Year 3 lose the grant).\n- **Master’s coverage:** Admitted first-year Master’s recipients receive a **€18,500 tuition exemption for each of the two years** of the programme, recalculated annually if tuition fees rise.\n- **Explicitly ineligible categories:** Swiss and Norwegian applicants (eligible for CROUS), dual citizens holding an **EU nationality**, Quebec Master’s applicants (Quebec Bachelor’s applicants remain eligible), PhD thesis candidates, 1-year Master’s candidates, Joint Master’s in Journalism and International Affairs and Master’s in Journalism candidates, exchange students, applicants via the French graduate admission procedure, and most dual-degree applicants (exceptions: Sciences Po/Columbia Journalism dual degree, plus Chinese nationals in Sciences Po/Fudan Europe-Asia in Global Affairs or Sciences Po/Peking University dual degrees).',
        sourceUrls: [
          'https://www.sciencespo.fr/students/en/fees-funding/bursaries-financial-aid/emile-boutmy-scholarship/',
        ],
      },
      {
        headingEn: 'Application declaration, stacking rules, and deferral forfeiture',
        bodyEn:
          'The Émile Boutmy scholarship is **not awarded automatically** and cannot be requested after admission or during ongoing study.\n\n- **How to apply:** Foreign secondary-school undergraduate applicants and all Master’s candidates must indicate their Boutmy request in the **Financial information** section of their initial Sciences Po application (attaching language test scores where applicable). Applicants from French secondary schools submit the Admission Office online form once their **Parcoursup** application is validated.\n- **Stacking rules:** The Boutmy grant **cannot be combined** with other Sciences Po or partner scholarships (such as Mastercard, CARE, Fondation de France/René Seydoux, or China Scholarship Council), but **may be combined** with external scholarships including **Eiffel**, **AEFE**, or French government scholarships.\n- **Academic validation and deferral loss:** Failing to validate an academic year or requesting an **admission deferral** forfeits the Boutmy scholarship permanently, with no option to reapply the following year.\n\nThis guide provides general educational information, not financial or French immigration advice — verify active application deadlines, fee scales, and Campus France / France-Visas rules on sciencespo.fr.',
        sourceUrls: [
          'https://www.sciencespo.fr/students/en/fees-funding/bursaries-financial-aid/emile-boutmy-scholarship/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I defer my Sciences Po admission and keep my Émile Boutmy scholarship?',
        answerEn:
          'No. Sciences Po states that deferring admission cancels the Émile Boutmy scholarship permanently, and deferred candidates cannot apply or reapply for the scholarship the following year.',
        sourceUrls: [
          'https://www.sciencespo.fr/students/en/fees-funding/bursaries-financial-aid/emile-boutmy-scholarship/',
        ],
      },
      {
        questionEn: 'Are dual EU/non-EU citizens or Swiss and Norwegian applicants eligible for the Émile Boutmy scholarship?',
        answerEn:
          'No. Sciences Po explicitly excludes candidates with dual citizenship where one nationality is an EU state, as well as Swiss and Norwegian applicants.',
        sourceUrls: [
          'https://www.sciencespo.fr/students/en/fees-funding/bursaries-financial-aid/emile-boutmy-scholarship/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['sciences-po'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-sciences-po',
      'lund-university-global-scholarship-guide',
    ],
    sources: [
      {
        label: 'Sciences Po — The Émile Boutmy Scholarship (Amounts, Exclusions, Stacking & How to Apply)',
        url: 'https://www.sciencespo.fr/students/en/fees-funding/bursaries-financial-aid/emile-boutmy-scholarship/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Sciences Po Emile Boutmy scholarship',
      'Sciences Po non-EU tuition exemption 9500 18500',
      'France international bachelor masters scholarship Sciences Po',
    ],
  },

  // ── 3. Canada — University of Ottawa International English & French Scholarships
  {
    slug: 'university-of-ottawa-international-english-and-french-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'international',
    titleEn: 'University of Ottawa International Scholarships Guide',
    descriptionEn:
      'University of Ottawa international scholarships: up to CAD 70,000 in English-stream awards and CAD 12,500–18,000/term French fee exemptions.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Ottawa (uOttawa), Ottawa, Ontario, Canada' },
      { label: 'English-stream maximum', value: 'Up to CAD 70,000: automatic CAD 7,500/term Admission (CAD 60,000 over 4 years, max 12 instalments, 80%+ avg) + 100 stackable CAD 10,000 Excellence awards (95%+ avg)' },
      { label: 'French / Immersion exemption', value: 'CAD 12,500–18,000 per eligible term (UG, max 12 terms) or CAD 11,000/term (Telfer Intensive MBA in English) under Differential Tuition Fee Exemption' },
      { label: 'Core fee-status rule', value: 'Valid study permit and international tuition fee status required (Canadian dual citizens and domestic-fee students excluded)' },
    ],
    sections: [
      {
        headingEn: 'International English Scholarships (up to CAD 70,000 for Winter 2026+ entrants)',
        bodyEn:
          'For international undergraduates newly admitted in the **Winter 2026 term or later** to approved English-language programmes across six faculties (**Arts, Engineering, Health Sciences, Science, Social Sciences, or Telfer School of Management**), the **University of Ottawa** publishes two stackable awards totalling up to **CAD 70,000**.\n\n- **International English Admission Scholarship (automatic, unlimited):** Worth **CAD 7,500 per term** (**CAD 60,000** across a four-year degree, renewable up to **12 instalments**). Requires a valid study permit, international tuition status, full-time enrolment, an **80% minimum admission average**, and no enrolment in the French Immersion Stream. Renewal requires continuing full-time enrolment in an eligible faculty.\n- **International English Academic Excellence Scholarship (100 awards):** Worth **CAD 10,000** (**CAD 5,000 per term**, non-renewable) for newly admitted full-time international entrants with a **95% minimum admission average** outside French Immersion. It **can be combined** with the International English Admission Scholarship.\n- **Exclusions:** Canadian citizens holding dual citizenship and students paying domestic tuition rates are not eligible.',
        sourceUrls: [
          'https://www.uottawa.ca/study/fees-financial-support/international-english-scholarship',
        ],
      },
      {
        headingEn: 'Differential Tuition Fee Exemption Scholarship for French and French Immersion streams',
        bodyEn:
          'International students studying in **French** or the **French Immersion Stream** qualify for uOttawa’s **Differential Tuition Fee Exemption Scholarship**, reducing international fees across up to **12 per-term undergraduate payments**.\n\n- **Undergraduate per-term values (Winter 2024+ starters):** **CAD 18,000/term** in Engineering and in Science (Biochemistry & Chemical Engineering Biotechnology; Physics & Electrical Engineering); **CAD 16,000/term** in Telfer School of Management; and **CAD 12,500/term** in Arts, Education, Social Sciences, Common/Civil Law, Translational and Molecular Medicine, other Science programmes, and Health Sciences (except Integrated Food Sciences).\n- **French-course and co-op rules:** Undergraduates must enrol full-time and take at least **three courses (9 units) taught in French per term**; **CO-OP students are ineligible during work terms**. Spring-Summer renewal requires applying in Online Scholarships and Bursaries (full value with 6 French units full-time, or 50% value part-time with 3 French units, counting as one of the 12 payments).\n- **Graduate option:** Eligible master’s and graduate diploma programmes also carry published per-term exemptions (including **CAD 11,000/term** for the Telfer Intensive MBA in English).\n\nThis guide provides general educational information, not financial or Canadian immigration advice — verify active terms of reference, tuition tables, and IRCC study-permit rules directly on uottawa.ca and canada.ca.',
        sourceUrls: [
          'https://www.uottawa.ca/study/fees-financial-support/differential-tuition-fee-exemption-scholarship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can the uOttawa International English Admission and Academic Excellence Scholarships be combined?',
        answerEn:
          'Yes. For Winter 2026+ entrants in the six eligible faculties, the non-renewable CAD 10,000 International English Academic Excellence Scholarship (95% minimum average, 100 awards) can be combined with the renewable CAD 7,500/term International English Admission Scholarship (80% minimum average) for up to CAD 70,000 over four years.',
        sourceUrls: [
          'https://www.uottawa.ca/study/fees-financial-support/international-english-scholarship',
        ],
      },
      {
        questionEn: 'Do CO-OP students receive the uOttawa Differential Tuition Fee Exemption Scholarship during work terms?',
        answerEn:
          'No. uOttawa states that CO-OP students are not eligible for the Differential Tuition Fee Exemption Scholarship during their work terms, and academic terms require full-time enrolment including at least three courses (9 units) taught in French.',
        sourceUrls: [
          'https://www.uottawa.ca/study/fees-financial-support/differential-tuition-fee-exemption-scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'tef-canada'],
    relatedCollegeSlugs: ['university-of-ottawa'],
    relatedGuideSlugs: [
      'university-of-ottawa-admission-guide',
      'university-of-manitoba-international-excellence-entrance-scholarship-guide',
    ],
    sources: [
      {
        label: 'University of Ottawa — Scholarships for International Students Studying in English (Updated Aug 2026)',
        url: 'https://www.uottawa.ca/study/fees-financial-support/international-english-scholarship',
      },
      {
        label: 'University of Ottawa — Differential Tuition Fee Exemption Scholarship (Undergraduate & Graduate)',
        url: 'https://www.uottawa.ca/study/fees-financial-support/differential-tuition-fee-exemption-scholarship',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'University of Ottawa International English Scholarship',
      'uOttawa Differential Tuition Fee Exemption Scholarship',
      'Canada international undergraduate scholarships Ottawa CAD 70000',
    ],
  },

  // ── 4. USA — USC Undergraduate Merit Scholarships
  {
    slug: 'usc-undergraduate-merit-scholarships-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'USC Undergraduate Merit Scholarships Guide',
    descriptionEn:
      'USC Undergraduate Merit Scholarships: partial to full tuition awards, USD 20,000 National Merit award, and Nov 1 / Dec 1 merit deadlines.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Southern California (USC), Los Angeles, California, USA' },
      { label: 'Office of Admission award range', value: 'A few thousand dollars up to full tuition (over 1,000 admitted students earned USD 10,000+/year in the prior cycle)' },
      { label: 'National Merit Finalist award', value: 'USD 20,000 per year for admitted NMSC Finalists listing USC as first-choice institution' },
      { label: 'Mandatory merit deadlines', value: 'November 1 (Early Decision / Early Action for most majors) or December 1 (Regular Decision for performing arts majors)' },
    ],
    sections: [
      {
        headingEn: 'Office of Admission merit range, National Merit USD 20,000 award, and separate aid tracks',
        bodyEn:
          'The **University of Southern California (USC)** awards undergraduate **USC Merit Scholarships** through its Office of Admission based on **academic excellence, leadership, service, and talent**, with no need-based financial aid application required for merit consideration.\n\n- **Award scale:** Office of Admission merit scholarships range from **a few thousand dollars up to full tuition**, and USC reports that **over 1,000 admitted students** earned scholarships of **USD 10,000 per year or more** in the preceding year.\n- **National Merit Finalist scholarship:** Admitted applicants named **National Merit Finalists** by the National Merit Scholarship Corporation who designate **USC as their first-choice institution** receive a scholarship valued at **USD 20,000 per year**.\n- **Additional campus and alumni awards:** Outside the Office of Admission, on-campus offices, academic departments, and alumni groups (including the **Town and Gown Scholarship**) offer awards from a few thousand dollars to upwards of **USD 10,000**, typically requiring separate applications via **Scholarship Universe** or individual websites and occasionally interviews.',
        sourceUrls: [
          'https://admission.usc.edu/cost-and-financial-aid/scholarships/',
        ],
      },
      {
        headingEn: 'Strict November 1 (ED/EA) and December 1 (performing arts) merit deadlines',
        bodyEn:
          'To be considered for Office of Admission **USC Merit Scholarships**, first-year applicants must meet USC’s early merit cut-offs rather than the final January 10 Regular Decision date.\n\n- **Most majors — November 1:** Applicants applying via **Early Decision (binding)** or **Early Action (non-binding and non-restrictive)** by **November 1** are considered for USC Merit Scholarships (World Bachelor in Business applicants in the Marshall School of Business must apply by November 1 as WBB does not participate in Regular Decision).\n- **Performing arts majors — December 1:** Majors in the **USC Kaufman School of Dance**, **USC School of Dramatic Arts**, and **USC Thornton School of Music** do not participate in Early Decision or Early Action; candidates applying to these schools by the **December 1 Regular Decision deadline** are considered for USC Merit Scholarships.\n- **Separate need-based aid deadlines:** Students separately seeking need-based financial aid submit the **FAFSA** and **CSS Profile** by November 1, 2026 (ED), November 15, 2026 (EA), or February 3, 2027 (RD).\n\nThis guide provides general educational information, not financial or U.S. immigration advice — verify active merit deadlines, non-discrimination policies, and scholarship renewal terms on admission.usc.edu.',
        sourceUrls: [
          'https://admission.usc.edu/prospective-students/how-to-apply/first-year-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need to submit the FAFSA or CSS Profile to be considered for USC Merit Scholarships?',
        answerEn:
          'No. USC states that merit scholarships and need-based financial aid follow separate processes, and students do not need to submit a need-based financial aid application to be considered for merit scholarships from the Office of Admission.',
        sourceUrls: [
          'https://admission.usc.edu/cost-and-financial-aid/scholarships/',
        ],
      },
      {
        questionEn: 'Can I still qualify for USC Merit Scholarships if I apply by the January 10 Regular Decision deadline?',
        answerEn:
          'USC’s first-year timeline specifies merit scholarship consideration for applicants who apply by November 1 (Early Decision or Early Action for most majors) or by December 1 (Regular Decision for Kaufman Dance, Dramatic Arts, and Thornton Music majors), not the January 10 final Regular Decision date.',
        sourceUrls: [
          'https://admission.usc.edu/prospective-students/how-to-apply/first-year-students/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['university-of-southern-california'],
    relatedGuideSlugs: [
      'how-to-get-into-usc',
      'ut-dallas-academic-excellence-scholarship-aes-guide',
    ],
    sources: [
      {
        label: 'USC Undergraduate Admission — Scholarships (Merit Range, USD 20,000 National Merit & Scholarship Universe)',
        url: 'https://admission.usc.edu/cost-and-financial-aid/scholarships/',
      },
      {
        label: 'USC Undergraduate Admission — First-Year Dates and Deadlines (Nov 1 ED/EA, Dec 1 Performing Arts & Aid Cut-Offs)',
        url: 'https://admission.usc.edu/prospective-students/how-to-apply/first-year-students/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'USC Undergraduate Merit Scholarships',
      'University of Southern California November 1 merit deadline',
      'USC National Merit Finalist scholarship 20000',
    ],
  },

  // ── 5. Australia & NZ — Curtin University International Student Scholarships
  {
    slug: 'curtin-university-international-student-scholarships-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'Curtin University International Scholarships Guide',
    descriptionEn:
      'Curtin University international scholarships: 40% Global Excellence, 20% Global Merit, AUD 10,000–15,000 credits, and AUD 7,758 English award.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Curtin University, Perth, Western Australia (with global campus transfer tracks)' },
      { label: 'Full-duration tuition discounts', value: 'John Curtin Global Excellence Scholarship (40% off tuition) and Curtin Global Merit Scholarship (20% off tuition)' },
      { label: 'One-off tuition fee credits', value: 'Global Future Leaders (AUD 10,000), Curtin Global Talent (AUD 10,000), and Global Scholars Program (AUD 15,000 at Curtin Perth)' },
      { label: 'English pathway award', value: 'Curtin English Scholarship — one-off tuition fee credit of up to AUD 7,758 when progressing from Curtin English into a Curtin degree' },
    ],
    sections: [
      {
        headingEn: 'Full-duration 40% and 20% tuition reductions for international degree entrants',
        bodyEn:
          '**Curtin University** publishes a tiered portfolio of non-repayable scholarships for international students enrolling in eligible degrees, anchored by two full-duration tuition percentage awards.\n\n- **John Curtin Global Excellence Scholarship:** Provides **40% off tuition fees for the duration of the course** for eligible high-achieving international students.\n- **Curtin Global Merit Scholarship:** Rewards strong prior academic performance with **20% off tuition fees for the duration of the course**.\n- **Government and research partner schemes:** Curtin’s international funding portal also highlights **Australia Awards Scholarships (AAS)** (Australian Government awards mainly at postgraduate level for eligible developing-country applicants) and **ACIAR** agricultural research fellowships (John Allwright and John Dillon Fellowships).',
        sourceUrls: [
          'https://www.curtin.edu.au/study/scholarships/international-scholarships/',
        ],
      },
      {
        headingEn: 'One-off AUD 10,000–15,000 tuition credits and Curtin English pathway award',
        bodyEn:
          'Alongside its percentage fee waivers, Curtin offers four structured one-off tuition fee credits covering direct entrants, multi-campus mobility, and English-language pathways.\n\n- **Global Future Leaders Scholarship:** A **one-off tuition fee credit of AUD 10,000** for eligible international students.\n- **Curtin Global Talent Scholarship:** A **one-off credit of AUD 10,000** toward tuition fees for students who started their studies at a **Curtin global campus or recognised offshore joint programme**.\n- **Global Scholars Program Scholarship:** A **one-off AUD 15,000 credit** toward tuition fees at **Curtin Perth** for eligible students studying across two global Curtin campuses.\n- **Curtin English Scholarship:** A **one-off credit of up to AUD 7,758** toward degree tuition fees upon completing a **Curtin English** pathway course into a Curtin University degree.\n\nThis guide provides general educational information, not financial or Australian migration advice — verify exact course exclusions, intake eligibility, and Subclass 500 student visa rules directly on curtin.edu.au and homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.curtin.edu.au/study/scholarships/international-scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between the John Curtin Global Excellence and Curtin Global Merit Scholarships?',
        answerEn:
          'Both provide full-duration tuition reductions for eligible international students at Curtin University, with the John Curtin Global Excellence Scholarship offering 40% off tuition for the duration of the course and the Curtin Global Merit Scholarship offering 20% off tuition for the duration of the course.',
        sourceUrls: [
          'https://www.curtin.edu.au/study/scholarships/international-scholarships/',
        ],
      },
      {
        questionEn: 'Does Curtin offer a scholarship for students transferring from a Curtin global campus or Curtin English?',
        answerEn:
          'Yes. Curtin lists the Curtin Global Talent Scholarship (AUD 10,000 one-off credit for Curtin global campus or offshore joint-programme starters), the Global Scholars Program Scholarship (AUD 15,000 one-off credit at Curtin Perth), and the Curtin English Scholarship (up to AUD 7,758 one-off credit upon completing a Curtin English pathway into a Curtin degree).',
        sourceUrls: [
          'https://www.curtin.edu.au/study/scholarships/international-scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['curtin-university'],
    relatedGuideSlugs: [
      'curtin-university-admission-guide',
      'rmit-foundation-academic-scholarships-guide',
    ],
    sources: [
      {
        label: 'Curtin University — International Student Scholarships (40% Excellence, 20% Merit & One-Off Credits)',
        url: 'https://www.curtin.edu.au/study/scholarships/international-scholarships/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'John Curtin Global Excellence Scholarship 40 percent',
      'Curtin Global Merit Scholarship 20 percent',
      'Curtin University international scholarships Perth Australia',
    ],
  },

  // ── 6. Middle East — University of Dubai Scholarships & Discounts
  {
    slug: 'university-of-dubai-scholarships-and-discounts-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'University of Dubai Scholarships & Discounts Guide',
    descriptionEn:
      'University of Dubai scholarships: 100% Shaikh Hamdan Bin Rashid and TDRA ICT Fund awards, 50%/30% high-school tiers, and CGPA renewal rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Dubai (UD), Dubai, United Arab Emirates' },
      { label: '100% full scholarships', value: 'Shaikh Hamdan Bin Rashid Full Scholarship (3 students/year, any nationality, all 3 colleges) & TDRA ICT Fund (UAE nationals, designated engineering/data programmes)' },
      { label: 'High-school merit discounts', value: '50% full-program for 95%+ high school score (maintain CGPA 3.5+); 30% full-program for 90%+ high school score (maintain CGPA 3.3+)' },
      { label: 'Scope exclusions', value: 'Published scholarships and discounts do not apply to visiting, short-course, or PhD students' },
    ],
    sections: [
      {
        headingEn: '100% full scholarships and full-program 50% / 30% undergraduate high-school tiers',
        bodyEn:
          'The **University of Dubai (UD)** publishes full scholarships alongside multi-year merit discounts across its three colleges (**Dubai Business School**, **College of Engineering & IT**, and **College of Law**); visiting, short-course, and **PhD** students are excluded from the listed discount tables.\n\n- **Shaikh Hamdan Bin Rashid Full Scholarship (100%):** Awarded annually to **three students from any nationality** to pursue studies in any of UD’s three colleges.\n- **ICT Fund Scholarship (100%, UAE nationals):** Operated under the **TDRA** umbrella for UAE nationals studying **Bachelor of Electrical Engineering in Communication**, **Bachelor of Computer Engineering**, or **Master of Science in Data Science and Cyber Security**.\n- **High-school entry discounts (full programme):** New undergraduate students with a **95% or above** high school score receive **50% off** for the full programme (must maintain **CGPA 3.5+**); students with **90% or above** receive **30% off** for the full programme (must maintain **CGPA 3.3+**). Current UD students achieving **CGPA 3.60 or above** at term end receive a **20% one-semester** discount.',
        sourceUrls: [
          'https://ud.ac.ae/scholarships-and-discounts/',
        ],
      },
      {
        headingEn: 'Graduate discounts, institutional partner tiers, referrals, and discontinued offers',
        bodyEn:
          'UD also details targeted graduate, partner, and referral discounts alongside two explicitly discontinued concessions.\n\n- **Graduate & cardholder/employer discounts:** Eligible **Master of Data Science** entrants with a **3.00 bachelor’s CGPA** may receive a **15% full-program discount** subject to management approval (must maintain **CGPA 3.5+** and **6 credit hours per semester**), and **UD Alumni** receive **20% off the MBA**. **Esaad cardholders** and their first relatives enrolling from Spring 2025 onwards receive **20% full-program** for undergraduate study (CGPA 3.0+, 12 credit hours/semester, renewed yearly) and **15% full-program** for graduate study (CGPA 3.5+, 6 credit hours/term, renewed yearly). Employees and first relatives of **DEWA** and **ADNOC** receive **15% full-program** discounts at both undergraduate (CGPA 3.0+, 12 credit hours/semester) and graduate (CGPA 3.5+, 6 credit hours/term) levels, while eligible graduate employees of **Dubai Police**, **ICP**, and **GDRFA – Dubai** receive **15% full-program** discounts.\n- **Referral & partner discounts:** Current students earn **AED 2,500 or 5%** off next-semester tuition per referred new student (up to **50%** maximum), and employees of listed Dubai partner organisations receive **15%**.\n- **Discontinued schemes:** UD notes that both the former 60% public-hospital medical-staff dependent discount and the 20% first-11-courses discount have been **stopped**.\n\nThis guide provides general educational information, not financial or UAE immigration advice — verify active terms, credit-load conditions, and UAE student-visa procedures directly on ud.ac.ae.',
        sourceUrls: [
          'https://ud.ac.ae/scholarships-and-discounts/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is the University of Dubai Shaikh Hamdan Bin Rashid Full Scholarship open to international students?',
        answerEn:
          'Yes. UD states that the 100% Shaikh Hamdan Bin Rashid Full Scholarship is granted annually to three students from any nationality across Dubai Business School, Engineering & IT, or Law, whereas the 100% TDRA ICT Fund Scholarship is designated for UAE nationals.',
        sourceUrls: [
          'https://ud.ac.ae/scholarships-and-discounts/',
        ],
      },
      {
        questionEn: 'What CGPA is required to retain UD’s 50% or 30% high-school undergraduate discounts?',
        answerEn:
          'New students entering with 95%+ high school scores (50% full-program discount) must maintain a CGPA of 3.5 or above, while students entering with 90%+ scores (30% full-program discount) must maintain a CGPA of 3.3 or above.',
        sourceUrls: [
          'https://ud.ac.ae/scholarships-and-discounts/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-dubai'],
    relatedGuideSlugs: [
      'university-of-dubai-admission-guide',
      'murdoch-university-dubai-academic-merit-scholarships-guide',
    ],
    sources: [
      {
        label: 'University of Dubai — Scholarships & Discounts (100% Full Awards, 50%/30% High-School & Graduate Tiers)',
        url: 'https://ud.ac.ae/scholarships-and-discounts/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'University of Dubai Scholarships and Discounts',
      'Shaikh Hamdan Bin Rashid Full Scholarship Dubai',
      'UAE 50 percent high school tuition discount University of Dubai',
    ],
  },

  // ── 7. East & SE Asia — PolyU Undergraduate Scholarships (Hong Kong)
  {
    slug: 'polyu-undergraduate-scholarships-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'PolyU Undergraduate Scholarships (Hong Kong) Guide',
    descriptionEn:
      'PolyU (Hong Kong) undergraduate scholarships: automatic merit review, HKD 60,000 Cultural Ambassador award, entry tiers, and holding cap.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'The Hong Kong Polytechnic University (PolyU), Hung Hom, Hong Kong SAR' },
      { label: 'Selection method', value: 'Automatic merit consideration for full-time undergraduate applicants (no separate application except external organisation scholarships)' },
      { label: 'Published non-local & local awards', value: 'Cultural Ambassador Scholarship for Non-Local Students (renewable up to HKD 60,000/yr); Local GCEAL/IAL up to full tuition + HKD 60,000/yr; Local HKDSE up to HKD 500,000 total' },
      { label: 'Concurrent holding cap', value: 'Total PolyU-administered awards held concurrently cannot exceed annual tuition payable plus an HKD 60,000 allowance unless otherwise stipulated' },
    ],
    sections: [
      {
        headingEn: 'Automatic merit consideration across non-local, HKDSE, and international qualifications',
        bodyEn:
          '**The Hong Kong Polytechnic University (PolyU)** considers outstanding applicants for full-time undergraduate programmes for merit-based scholarships **automatically without a separate scholarship application** (external organisation scholarships require separate applications).\n\n- **Cultural Ambassador Scholarship for Non-Local Students:** Open to non-local undergraduate entrants across IB, GCE A-Level/IAL, and other international qualifications, offering a **renewable scholarship of up to HKD 60,000 per year** with automatic consideration.\n- **Local GCE A-Level / International A-Level Entry Scholarship:** Automatically considered for eligible local students, offering up to a **renewable full-tuition scholarship** plus a **renewable HKD 60,000 allowance**, a **one-off HKD 30,000 exchange scholarship**, and eligibility for admission to the **Undergraduate Research and Innovation Scheme (URIS)** scholarship of **up to HKD 50,000**.\n- **Local HKDSE Entry Scholarships:** Automatically considered at University, College of Undergraduate Studies, and Faculty levels, offering **up to HKD 500,000** over full undergraduate study, **exchange scholarships of up to HKD 110,000**, and **URIS** eligibility up to **HKD 50,000**.',
        sourceUrls: [
          'https://www.polyu.edu.hk/study/ug/fees-and-scholarships/scholarships',
        ],
      },
      {
        headingEn: 'Concurrent holding cap and governance conditions at PolyU',
        bodyEn:
          'PolyU publishes clear cap and governance rules for students who receive multiple university-administered awards.\n\n- **Concurrent holding cap:** A student may concurrently hold more than one scholarship administered by PolyU in an academic year provided the **combined value does not exceed annual tuition payable plus an allowance of HKD 60,000**, unless otherwise stipulated in specific scholarship terms.\n- **Broad faculty and qualification scope:** PolyU filters awards across **Local** and **Non-Local** entrants holding **HKDSE**, **IB Diploma**, **GCE A-Level / IAL**, **Mainland Gaokao**, or other international qualifications across its ten faculties and schools (plus the College of Undergraduate Studies).\n- **Institutional discretion:** PolyU reserves the right to revise scholarship terms or withdraw awards, and the University’s decision is final in any dispute.\n\nThis guide provides general educational information, not financial or Hong Kong immigration advice — verify active entry-score bands, renewal GPAs, and HKSAR student-visa rules directly on polyu.edu.hk and immd.gov.hk.',
        sourceUrls: [
          'https://www.polyu.edu.hk/study/ug/fees-and-scholarships/scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do PolyU undergraduate applicants need to file a separate scholarship application?',
        answerEn:
          'No. PolyU states that outstanding full-time undergraduate applicants are considered automatically for university merit-based scholarships without a separate application, except for scholarships offered by external organisations.',
        sourceUrls: [
          'https://www.polyu.edu.hk/study/ug/fees-and-scholarships/scholarships',
        ],
      },
      {
        questionEn: 'Can a student hold more than one PolyU-administered scholarship in the same year?',
        answerEn:
          'Yes, provided the total value of PolyU-administered scholarships held concurrently in an academic year does not exceed the student’s annual tuition fee payable plus an allowance of HKD 60,000, unless otherwise stipulated.',
        sourceUrls: [
          'https://www.polyu.edu.hk/study/ug/fees-and-scholarships/scholarships',
        ],
      },
    ],
    relatedExamSlugs: ['hkdse', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['hong-kong-polytechnic-university'],
    relatedGuideSlugs: [
      'hong-kong-polytechnic-university-admission-guide',
      'sjtu-international-scholarship-guide',
    ],
    sources: [
      {
        label: 'The Hong Kong Polytechnic University — Undergraduate Scholarships (Automatic Review, Awards & HKD 60,000 Cap)',
        url: 'https://www.polyu.edu.hk/study/ug/fees-and-scholarships/scholarships',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'PolyU Undergraduate Scholarships Hong Kong',
      'PolyU Cultural Ambassador Scholarship Non-Local HKD 60000',
      'Hong Kong Polytechnic University automatic entry scholarships',
    ],
  },

  // ── 8. Russia & CIS — American University of Armenia (AUA) Scholarships & Tuition Assistance
  {
    slug: 'american-university-of-armenia-financial-aid-and-scholarships-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'AUA Armenia International Scholarships & Tuition Aid',
    descriptionEn:
      'American University of Armenia (AUA) funding: up to 50% competitive International Scholarships, 25%–90% citizen need-based grants, and awards.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'American University of Armenia (AUA), Yerevan, Armenia' },
      { label: 'International Scholarships', value: 'Competitive tuition reduction covering up to 50% of published international tuition (requires Application for International Scholarship + essay)' },
      { label: 'Armenian Citizen Tuition Assistance', value: 'Non-repayable need-based grants covering 25% to 90% of total tuition (Armenian citizens only; good academic standing required each semester)' },
      { label: 'General academic scholarships', value: 'Automatic selection without separate application — recipients are chosen and notified by AUA' },
    ],
    sections: [
      {
        headingEn: 'Competitive International Scholarships (up to 50% of international tuition)',
        bodyEn:
          'At the **American University of Armenia (AUA)** in Yerevan, non-Armenian international applicants can apply for a competitive **International Scholarship** administered by the Office of Financial Aid.\n\n- **Maximum coverage:** The International Scholarship may cover **up to 50% of the total cost of published international tuition**.\n- **Selection factors:** Competitive decisions are evaluated across three published criteria: the **applicant’s test scores**, the **Application for Admission**, and the **scholarship essay**.\n- **Submission channel:** Candidates submit the **Application for International Scholarship** directly to AUA’s **Office of Financial Aid** (in person or via the Office of Financial Aid email listed on finaid.aua.am).',
        sourceUrls: [
          'https://finaid.aua.am/international-scholarships/',
        ],
      },
      {
        headingEn: 'Armenian citizen Tuition Assistance (25%–90%) and automatic merit scholarships',
        bodyEn:
          'AUA separates its domestic need-based grants and general academic scholarships from the international application route.\n\n- **Tuition Assistance (Armenian citizens only):** AUA awards non-repayable, need-based **Tuition Assistance** grants ranging from **25% to 90% of total tuition costs** to academically qualified Armenian citizens with demonstrated financial need. Recipients must maintain **good academic standing** to continue receiving assistance each semester.\n- **Automatic merit scholarships:** For general institutional academic scholarships, AUA states that **students do not submit a scholarship application**; eligible recipients are selected internally and notified directly.\n\nThis guide provides general educational information, not financial or Armenian immigration advice — verify active tuition rates, financial-aid deadlines, and residence-permit rules directly on finaid.aua.am.',
        sourceUrls: [
          'https://finaid.aua.am/tuition-assistance/',
          'https://finaid.aua.am/scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much tuition can the AUA International Scholarship cover and what is required to apply?',
        answerEn:
          'AUA’s International Scholarship may cover up to 50% of published international tuition and is awarded competitively based on test scores, the Application for Admission, and a scholarship essay submitted with the Application for International Scholarship to the Office of Financial Aid.',
        sourceUrls: [
          'https://finaid.aua.am/international-scholarships/',
        ],
      },
      {
        questionEn: 'Are international students eligible for AUA’s 25%–90% need-based Tuition Assistance program?',
        answerEn:
          'No. AUA explicitly states that its 25% to 90% need-based Tuition Assistance grant is available to Armenian citizens only; international students apply through the separate up-to-50% International Scholarship track.',
        sourceUrls: [
          'https://finaid.aua.am/tuition-assistance/',
          'https://finaid.aua.am/international-scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat'],
    relatedCollegeSlugs: ['american-university-of-armenia'],
    relatedGuideSlugs: [
      'american-university-of-armenia-admission-guide',
      'wiut-tashkent-scholarship-programme-guide',
    ],
    sources: [
      {
        label: 'American University of Armenia Office of Financial Aid — International Scholarships (Up to 50% Coverage)',
        url: 'https://finaid.aua.am/international-scholarships/',
      },
      {
        label: 'American University of Armenia Office of Financial Aid — Tuition Assistance (25%–90% Armenian Citizens)',
        url: 'https://finaid.aua.am/tuition-assistance/',
      },
      {
        label: 'American University of Armenia Office of Financial Aid — Academic Scholarships (Automatic Selection)',
        url: 'https://finaid.aua.am/scholarships/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'American University of Armenia International Scholarship 50 percent',
      'AUA Yerevan tuition assistance 25 to 90 percent',
      'Armenia university scholarships financial aid AUA',
    ],
  },

  // ── 9. India — BML Munjal University (BMU) Merit & Equity Scholarships
  {
    slug: 'bml-munjal-university-merit-and-equity-scholarships-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'common',
    titleEn: 'BML Munjal University (BMU) Scholarships Guide',
    descriptionEn:
      'BML Munjal University (BMU) scholarships: up to 100% Dean’s and Programme waivers for B.Tech., MBA, and Law, plus Haryana Domicile and Sports.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Provider & location', value: 'BML Munjal University (BMU), Gurugram, Haryana, India' },
      { label: 'Campus reach & allocation rule', value: '40% of students on campus hold scholarships (up to 100% tuition); limited seats awarded on merit and first-come, first-served basis' },
      { label: 'MBA & Law merit slabs', value: 'MBA: CAT/XAT ≥90, GMAT ≥725, or NMAT ≥301 for 100% Dean’s (+ Early Decision up to INR 1.5 lakh); BA/BBA LL.B (Hons): CLAT Top 3,000 or SAT ≥1451 for 100% Dean’s' },
      { label: 'B.Tech. renewal & statutory seats', value: 'Dean’s (100%/75% full duration) requires CGPA 8.5 + 80% attendance (irrevocable if missed); Programme (50%/25% Year 1) renews by merit list at CGPA 7.0; 25% Haryana Domicile statutory seats' },
    ],
    sections: [
      {
        headingEn: 'Merit scholarship slabs across MBA, B.A./B.B.A. LL.B. (Hons.), and B.Tech.',
        bodyEn:
          '**BML Munjal University (BMU)** reports that **40% of students on campus** hold scholarships, offering **up to 100% tuition waivers** on a **merit and first-come, first-served basis** at the University’s discretion (alongside Equity Scholarships requiring uploaded family income certificates).\n\n- **MBA entrance slabs:** **100% Tuition (Dean’s Scholarship)** at CAT/XAT **90+ percentile**, GMAT **725+**, or NMAT **301+**; **75% (Dean’s)** at CAT/XAT 87–89.99, GMAT 700–724, or NMAT 251–300; **50% (Programme)** at 84–86.99 / 675–699 / 226–250; **INR 2 lakh** at 80–83.99 / 650–674 / 211–225; and **INR 1 lakh** at 75–79.99 / 625–649 / 200–210. Qualifying merit holders also access an **Early Decision Incentive** (up to **INR 1.5 lakh** in Window-1; up to **INR 1 lakh** in Window-2).\n- **B.A. LL.B. (Hons.) / B.B.A. LL.B. (Hons.) slabs:** **100% Dean’s** for BMU-SAT **91+**, CLAT **Top 3,000**, SAT **1451+**, or CUET **98%+**; stepped 75%, 50%, 25%, and 10% bands extend down to BMU-SAT 76, CLAT rank 10,000, SAT 1250, CUET 85%, and Class 12 Core 3 + English 85%+ (up to 50% Dean’s for 95%+). Separate BMU-SAT slabs also apply to the 3-year **LL.B.** (90+ for 100% Dean’s).',
        sourceUrls: [
          'https://www.bmu.edu.in/admission/scholarships/',
        ],
      },
      {
        headingEn: 'B.Tech. Dean’s vs Programme renewal rules, Haryana Domicile, Ward, and Sports waivers',
        bodyEn:
          'On its dedicated B.Tech. scholarship policy page (accepting **JEE Main (90+ percentile)** and **SAT** for scholarship consideration), BMU distinguishes strict full-duration renewal rules from annual merit-list renewals and statutory concessions.\n\n- **Dean’s Scholarships (100% & 75%, full duration):** Require a **minimum CGPA of 8.5 every year**, **80% attendance** in every course each semester/module, and a clean disciplinary record. If the CGPA threshold is missed, the Dean’s Scholarship is **revoked without reinstatement**.\n- **Programme Scholarships (50% & 25%, Year 1):** Renew annually from Year 2 based on **school merit-list rank**, requiring a minimum **CGPA of 7.00**, **80% attendance**, and no disciplinary action.\n- **Statutory & special categories:** Under the **Haryana Private Universities Act**, **25%** of Haryana Domicile entrants receive fee concessions (one-fifth full fee, two-fifths 50%, two-fifths 25%, reassessed annually on merit, attendance, and family income). BMU also grants **10% full-duration tuition waivers** to eligible **Defence Wards** and **Hero Group Company Wards**, plus **25%–100% Sports Scholarships** across eligible state, national, and international sports subject to BMU fitness/proficiency tests and annual team representation.\n\nThis guide provides general educational information, not financial advice — verify active intake scholarship cut-offs, seat availability, and fee-refund rules directly on bmu.edu.in.',
        sourceUrls: [
          'https://www.bmu.edu.in/courses/b-tech/scholarship-details/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can a BMU B.Tech. Dean’s Scholarship be reinstated if a student’s CGPA drops below 8.5?',
        answerEn:
          'No. BMU’s B.Tech. Scholarship Policy states that Dean’s Scholarships (100% and 75% tuition) require a minimum CGPA of 8.5 every year plus 80% attendance; if a student fails to achieve the required CGPA, the Dean’s Scholarship is revoked with no option for reinstatement.',
        sourceUrls: [
          'https://www.bmu.edu.in/courses/b-tech/scholarship-details/',
        ],
      },
      {
        questionEn: 'How does the Haryana Domicile fee concession work at BML Munjal University?',
        answerEn:
          'Under the Haryana Private Universities Act, 25% of students admitted in the Haryana Domicile category are eligible for fee concessions: one-fifth receive a full fee concession, two-fifths receive 50%, and two-fifths receive 25%, with subsequent years awarded by merit list considering academic performance, attendance, and family income.',
        sourceUrls: [
          'https://www.bmu.edu.in/courses/b-tech/scholarship-details/',
        ],
      },
    ],
    relatedExamSlugs: ['jee-main', 'sat', 'cat', 'xat', 'gmat', 'clat', 'cuet-ug'],
    relatedCollegeSlugs: ['bml-munjal-university'],
    relatedGuideSlugs: [
      'bml-munjal-university-gurugram-admission-guide',
      'ashoka-university-undergraduate-need-based-scholarships-guide',
    ],
    sources: [
      {
        label: 'BML Munjal University — Scholarships Overview (MBA, Law & Equity Slabs)',
        url: 'https://www.bmu.edu.in/admission/scholarships/',
      },
      {
        label: 'BML Munjal University — B.Tech. Scholarships Policy (Dean’s/Programme Renewal, Haryana Domicile, Ward & Sports)',
        url: 'https://www.bmu.edu.in/courses/b-tech/scholarship-details/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'BML Munjal University scholarships B.Tech MBA Law',
      'BMU Deans Scholarship 100 percent CGPA 8.5',
      'Haryana Domicile scholarship BML Munjal University Gurugram',
    ],
  },
];

/**
 * Bidirectional reverse links from the 9 paired existing university admission guides
 * to their new Wave 24A single-award scholarship guides.
 * Preserves each existing guide's original `lastVerified` and stamps `contentUpdated: '2026-12-14'`
 * strictly where `lastVerified < '2026-12-14'` (§5).
 */
const WAVE24A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-university-of-manchester': [
    'university-of-manchester-global-futures-scholarship-guide',
  ],
  'how-to-get-admission-in-sciences-po': [
    'sciences-po-emile-boutmy-scholarship-guide',
  ],
  'university-of-ottawa-admission-guide': [
    'university-of-ottawa-international-english-and-french-scholarships-guide',
  ],
  'how-to-get-into-usc': [
    'usc-undergraduate-merit-scholarships-guide',
  ],
  'curtin-university-admission-guide': [
    'curtin-university-international-student-scholarships-guide',
  ],
  'university-of-dubai-admission-guide': [
    'university-of-dubai-scholarships-and-discounts-guide',
  ],
  'hong-kong-polytechnic-university-admission-guide': [
    'polyu-undergraduate-scholarships-guide',
  ],
  'american-university-of-armenia-admission-guide': [
    'american-university-of-armenia-financial-aid-and-scholarships-guide',
  ],
  'bml-munjal-university-gurugram-admission-guide': [
    'bml-munjal-university-merit-and-equity-scholarships-guide',
  ],
};

export function applyWave24AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE24A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
  if (!extra) return guide;
  const merged = Array.from(new Set([...guide.relatedGuideSlugs, ...extra]));
  if (merged.length === guide.relatedGuideSlugs.length) return guide;
  return {
    ...guide,
    relatedGuideSlugs: merged,
    ...(guide.lastVerified < '2026-12-14' ? { contentUpdated: '2026-12-14' } : {}),
  };
}
