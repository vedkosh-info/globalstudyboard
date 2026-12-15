import type { Guide } from '@/lib/guides';

/**
 * Wave 27A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations):
 *   1. uk-ireland          — Lancaster University Undergraduate International Excellence Scholarship (Lancaster, UK)
 *   2. europe              — Politecnico di Milano DSU (Diritto allo Studio Universitario) Scholarship (Milan, Italy)
 *   3. canada              — Toronto Metropolitan University (TMU) Entrance Scholarships & ISLA (Toronto, Canada)
 *   4. usa                 — UC Santa Cruz Undergraduate Deans’ Award & Regents Scholarship (Santa Cruz, USA)
 *   5. australia-nz        — Bond University International Undergraduate Excellence Scholarship (Gold Coast, Australia)
 *   6. middle-east         — Weizmann Institute of Science MSc & PhD Fellowships (Rehovot, Israel)
 *   7. east-southeast-asia — Nagoya University Global 30 Undergraduate Scholarship & Fee Waivers (Nagoya, Japan)
 *   8. russia              — Siberian State Medical University (SibMed) Funding & Scholarships (Tomsk, Russia)
 *   9. india               — VIT Vellore VITEEE-GVSDP & Institutional Scholarships (Vellore, India)
 *
 * Every award value, eligibility criterion, deadline, exclusion, and URL was verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true) official Tier-1 pages on 2026-12-14.
 */
export const WAVE27A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Lancaster University Undergraduate International Excellence Scholarship ──
  {
    slug: 'lancaster-university-undergraduate-international-excellence-scholarship-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'Lancaster Undergraduate International Excellence Scholarship',
    descriptionEn:
      'Lancaster University Undergraduate International Excellence Scholarship 2027: £3,000/year tuition reduction for firm-choice A*AA international entrants.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & campus', value: 'Lancaster University, Bailrigg Campus, Lancaster, United Kingdom' },
      { label: 'Award value (2027)', value: '£3,000 tuition fee reduction per year of on-campus undergraduate study' },
      { label: 'Eligibility benchmark', value: 'International fee-paying applicant achieving A*AA (or equivalent; 1st/2:1 for LLB Graduate Entry) with Lancaster as firm UCAS choice' },
      { label: 'Application & stacking', value: 'Automatic via university application; combinable with EU, India, Regional, or named departmental scholarships' },
    ],
    sections: [
      {
        headingEn: '£3,000 annual tuition reduction and automatic 2027 eligibility criteria',
        bodyEn:
          'For **2027** undergraduate entry, **Lancaster University** awards the **Undergraduate International Excellence Scholarship** — worth **£3,000 per year of study** as a direct tuition fee reduction — to high-achieving international fee-paying undergraduates.\n\n- **Academic & firm-choice conditions:** Applicants must be classed as **Overseas or International** fee-paying students, make **Lancaster University their firm UCAS choice**, and achieve A*AA or above at A level (or equivalent in an alternative qualification; tariff point equivalences are not considered). Applicants to **LLB Law (Graduate Entry)** must hold an average grade to date or completed degree at a **1st or 2:1** level (or equivalent).\n- **Automatic consideration:** There is **no separate scholarship application**; eligible applicants are identified automatically through their university application.\n- **Companion Lancaster awards:** Lancaster also lists the **Undergraduate EU Scholarship** (£3,000/year for 2027 EU entrants), **Undergraduate India Scholarship** (£3,000/year), **Undergraduate International Regional Scholarship** (£3,000/year across 12 eligible countries), **Undergraduate Home Excellence Scholarship** (£1,000/year up to three years for Home students), and **Lancaster Bursary** (£1,000/year for Home students with household income under £35,000).',
        sourceUrls: [
          'https://www.lancaster.ac.uk/study/fees-and-funding/scholarships-and-bursaries/undergraduate-international-excellence-scholarship/',
          'https://www.lancaster.ac.uk/study/fees-and-funding/scholarships-and-bursaries/',
        ],
      },
      {
        headingEn: 'Combining scholarships, campus scope, and non-deferral rules',
        bodyEn:
          'Lancaster publishes explicit rules on combining awards and maintaining international fee status across degree years.\n\n- **Stacking permitted with key awards:** Eligible students **can combine** the Undergraduate International Excellence Scholarship with the **Undergraduate International Regional Scholarship**, **Undergraduate India Scholarship**, **Undergraduate EU Scholarship**, and **named departmental scholarships**. Where an applicant also qualifies for an international teaching partnership discount, only the highest-value award is made.\n- **Bailrigg campus & exclusions:** Applies to full-time undergraduate degrees delivered on campus at **Bailrigg**; it is **not awarded** during study abroad periods, placement years, industrial placements, years in industry, or repeated years of study. Students progressing from the **Lancaster University International Study Centre** are ineligible (and directed to the Progression Scholarship instead).\n- **No deferral & fee-status change:** The scholarship **cannot be deferred** to a future entry year (deferred offers are reassessed under that year’s scheme), and students reassessed as Home fee-payers lose eligibility.\n\nThis guide provides general educational information, not UK immigration or financial advice — confirm active 2027 scholarship terms, country eligibility, and UKVI Student visa rules directly on lancaster.ac.uk and gov.uk.',
        sourceUrls: [
          'https://www.lancaster.ac.uk/study/fees-and-funding/scholarships-and-bursaries/undergraduate-international-excellence-scholarship/',
          'https://www.lancaster.ac.uk/study/fees-and-funding/scholarships-and-bursaries/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can the Lancaster Undergraduate International Excellence Scholarship be combined with regional awards?',
        answerEn:
          'Yes. Lancaster states that students who meet the criteria may combine the £3,000/year Undergraduate International Excellence Scholarship with the Undergraduate International Regional Scholarship, Undergraduate India Scholarship, Undergraduate EU Scholarship, and named departmental scholarships.',
        sourceUrls: [
          'https://www.lancaster.ac.uk/study/fees-and-funding/scholarships-and-bursaries/undergraduate-international-excellence-scholarship/',
          'https://www.lancaster.ac.uk/study/fees-and-funding/scholarships-and-bursaries/',
        ],
      },
      {
        questionEn: 'Does the Lancaster International Excellence Scholarship apply during a placement or study abroad year?',
        answerEn:
          'No. The award covers full-time undergraduate study on campus at Lancaster’s Bailrigg campus and is not awarded for periods spent away from the University (including study abroad, placement years, industrial placements, years in industry) or repeated years.',
        sourceUrls: [
          'https://www.lancaster.ac.uk/study/fees-and-funding/scholarships-and-bursaries/undergraduate-international-excellence-scholarship/',
          'https://www.lancaster.ac.uk/study/fees-and-funding/scholarships-and-bursaries/',
        ],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['lancaster-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-lancaster-university',
      'university-of-exeter-exeter-excellence-scholarships-guide',
    ],
    sources: [
      {
        label: 'Lancaster University — Undergraduate International Excellence Scholarship (2027 Entry)',
        url: 'https://www.lancaster.ac.uk/study/fees-and-funding/scholarships-and-bursaries/undergraduate-international-excellence-scholarship/',
      },
      {
        label: 'Lancaster University — Scholarships and Bursaries Overview',
        url: 'https://www.lancaster.ac.uk/study/fees-and-funding/scholarships-and-bursaries/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Lancaster University Undergraduate International Excellence Scholarship',
      'Lancaster 3000 international scholarship 2027',
      'UK automatic undergraduate merit scholarship Lancaster',
    ],
  },

  // ── 2. Europe — Politecnico di Milano DSU Scholarship (Italy) ─────────────
  {
    slug: 'politecnico-di-milano-dsu-scholarship-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'common',
    titleEn: 'Politecnico di Milano DSU Scholarship Guide (2026/2027)',
    descriptionEn:
      'Politecnico di Milano DSU Scholarship (2026/2027): cash stipend, catering, residence discounts, ISEE income & CFU merit rules, and June annual Call.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Politecnico di Milano (Servizio Diritto allo Studio), Milan & regional campuses, Italy' },
      { label: 'Benefits covered', value: 'Cash stipend + catering service (local/commuter/away-from-home tiers), optional discounted residence, mobility top-up (2–10 months), and Master’s on-time degree award' },
      { label: 'Selection basis', value: 'Income (ISEE “for university use” within Call limit) + Merit (CFU credits for subsequent years and first-year retention)' },
      { label: 'Annual Call window', value: 'Published annually every June (A.A. 2026/2027 Call live); apply via Online Services even before enrolling or taking the entrance test' },
    ],
    sections: [
      {
        headingEn: 'DSU benefits: stipend, catering, residence discounts, mobility, and degree awards',
        bodyEn:
          'Every year in **June**, **Politecnico di Milano** publishes its Call for Applications for **Diritto allo Studio Universitario (DSU)** benefits (including the **A.A. 2026/2027** Call, supported in part under European Union Next Generation EU RRP Mission 4 Component 1).\n\n- **Core scholarship package:** Combines a **cash component** and **services** (specifically **catering service**), with amounts tiered according to whether the recipient is classified as a **local**, **commuter**, or **away from home** student.\n- **Discounted student accommodation:** Students living far from their study course may also apply for **discounted accommodation** in Politecnico di Milano residences.\n- **Mobility integration & Master’s degree award:** DSU holders participating in an international mobility programme of **2 to 10 months** may request a DSU scholarship integration for expenses abroad, and students who complete their **Master’s degree within its pre-established duration** may receive a graduation degree award.\n- **Filter-semester coverage (2026/2027):** Politecnico di Milano confirms that the **2026/2027 DSU Call** also covers students attending the open **filter semester**, provided they apply within the Call deadlines.',
        sourceUrls: [
          'https://www.polimi.it/en/students/tuition-fees-scholarships-and-financial-aid/university-financial-aid-diritto-allo-studio-universitario-dsu',
        ],
      },
      {
        headingEn: 'ISEE income thresholds, CFU merit progression, and Online Services steps',
        bodyEn:
          'DSU awards weigh both verified household economic status and academic credit progression.\n\n- **Income (ISEE “for university use”):** Applicants must obtain an **ISEE “for university use”** (or Equivalent ISEE for foreign income) at or below the Call ceiling; on PoliMi’s 2026/2027 tuition schedule, the Lombardy regional tax threshold for scholarship access is **€26,887.93**.\n- **Merit (CFU credits):** First-year students are initially ranked on **income**, but must earn a minimum number of **CFU** credits during their first academic year to **retain** the assigned benefit. Students in subsequent years must meet both the ISEE ceiling and the Call’s minimum **CFU** threshold for their degree level and enrolment year.\n- **How to apply:** Obtain the ISEE certification within Call deadlines, log into PoliMi **Online Services** (**Benefits and agreements → Application form → DSU Benefits** — submit through Online Services), complete and send the form, and save the receipt — **even if you are not yet enrolled or have not yet taken the entrance test**.\n\nThis guide provides general educational information, not Italian tax, legal, or immigration advice — download the current official DSU Call PDF, Main Deadlines PDF, and ISEE instructions directly on polimi.it.',
        sourceUrls: [
          'https://www.polimi.it/en/students/tuition-fees-scholarships-and-financial-aid/university-financial-aid-diritto-allo-studio-universitario-dsu',
          'https://www.polimi.it/en/students/tuition-fees-scholarships-and-financial-aid/tuition-fees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I have to wait until I am enrolled at Politecnico di Milano to apply for the DSU scholarship?',
        answerEn:
          'No. Politecnico di Milano explicitly states that you must close and submit the DSU application through Online Services within the Call deadlines even if you are not yet registered at PoliMi or have not yet taken the entrance test.',
        sourceUrls: [
          'https://www.polimi.it/en/students/tuition-fees-scholarships-and-financial-aid/university-financial-aid-diritto-allo-studio-universitario-dsu',
        ],
      },
      {
        questionEn: 'How do first-year students qualify for and keep the PoliMi DSU scholarship?',
        answerEn:
          'For first-year enrolment, initial DSU assignment considers income (ISEE for university use within the Call threshold). However, recipients must achieve the Call’s minimum number of CFU credits during the academic year to maintain the benefit.',
        sourceUrls: [
          'https://www.polimi.it/en/students/tuition-fees-scholarships-and-financial-aid/university-financial-aid-diritto-allo-studio-universitario-dsu',
        ],
      },
    ],
    relatedExamSlugs: ['tolc', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['politecnico-di-milano'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-politecnico-di-milano',
      'uppsala-university-global-scholarship-guide',
    ],
    sources: [
      {
        label: 'Politecnico di Milano — University Financial Aid DSU (A.A. 2026/2027 Call)',
        url: 'https://www.polimi.it/en/students/tuition-fees-scholarships-and-financial-aid/university-financial-aid-diritto-allo-studio-universitario-dsu',
      },
      {
        label: 'Politecnico di Milano — Tuition Fees & 2026/2027 Lombardy ISEE Brackets',
        url: 'https://www.polimi.it/en/students/tuition-fees-scholarships-and-financial-aid/tuition-fees',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Politecnico di Milano DSU scholarship 2026 2027',
      'PoliMi Diritto allo Studio Universitario ISEE CFU',
      'Italy engineering architecture need merit scholarship Milan',
    ],
  },

  // ── 3. Canada — Toronto Metropolitan University Entrance Scholarships & ISLA ─
  {
    slug: 'toronto-metropolitan-university-entrance-scholarships-and-isla-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'TMU Entrance Scholarships & International Leadership Award',
    descriptionEn:
      'Toronto Metropolitan University (TMU) 2027–28 awards: guaranteed CAD 750–3,000/yr, President’s CAD 40,000, and ISLA CAD 10,000 deadlines & rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & funding pool', value: 'Toronto Metropolitan University (TMU), Toronto, Canada (over CAD 7 million designated for Fall 2027 entrance scholarships)' },
      { label: 'Guaranteed renewable', value: '95%+: CAD 3,000/yr (CAD 12,000); 90–94.99%: CAD 1,500/yr (CAD 6,000); 86–89.99%: CAD 750/yr (CAD 3,000) for Canadian secondary school applicants' },
      { label: 'Prestigious awards', value: 'President’s Entrance: 12 × CAD 10,000/yr renewable (CAD 40,000 total, 90%+); ISLA: CAD 10,000 entrance-only (up to 53 Fall 2027 via AwardSpring; up to 20 Winter 2027 via separate form, closed Sept 14, 2026)' },
      { label: 'Application deadlines', value: 'Fall 2027 Prestigious (AwardSpring): Nov 2, 2026 – Feb 16, 2027 (11:59 p.m. ET); ISLA Winter 2027 (separate form): closed Sept 14, 2026; Guaranteed: Sept 1, 2027' },
    ],
    sections: [
      {
        headingEn: 'Fall 2027–2028 guaranteed renewable entrance scholarship brackets',
        bodyEn:
          '**Toronto Metropolitan University (TMU)** designates **over CAD 7 million** for Fall 2027 undergraduate entrance scholarships, combining automatic Canadian secondary-school tiers with competitive AwardSpring awards.\n\n- **Guaranteed & renewable brackets (2027–2028):** Students attending a Canadian secondary school with a final admission average of **95%+** receive **CAD 3,000 in Year 1** (up to **CAD 12,000** over four years); **90–94.99%** receive **CAD 1,500/year** (up to **CAD 6,000**); and **86–89.99%** receive **CAD 750/year** (up to **CAD 3,000**). Amounts split evenly between Fall and Winter semesters and renew subject to annual CGPA.\n- **Eligibility & September 1, 2027 cutoff:** Open to **Canadian citizens, permanent residents, protected persons, and international students** who are enrolled full-time in a Canadian secondary school (minimum 3 Ontario Grade 12 U/M courses or Canadian provincial equivalent during 2026–2027 with continuous full-time enrolment), entering post-secondary study for the first time, and submitting a complete admission application by **September 1, 2027**.',
        sourceUrls: [
          'https://www.torontomu.ca/admissions/undergraduate/fees-funding/scholarships-awards/',
        ],
      },
      {
        headingEn: 'President’s Entrance Scholarships, ISLA (CAD 10,000), and AwardSpring deadlines',
        bodyEn:
          'Applicants with a TMU Student Number and activated online identity can apply on **AwardSpring** even before receiving a formal admission offer (Fall 2027 prestigious window: **November 2, 2026 to February 16, 2027 at 11:59 p.m. ET**; no late submissions accepted — this AwardSpring deadline does **not** apply to ISLA – Winter).\n\n- **President’s Entrance Scholarships:** **12 recipients** receive **CAD 10,000 per year** renewable (**CAD 40,000** total) plus a reserved residence bed (costs not included, Pitman Hall or International Living/Learning single room). Requires a **90%+** final average (best 6 Grade 12 U/M courses or home-country equivalent), a creative essay or project summary (max 500 words), two reference letters (one academic, one leadership/creative), and secondary-school leadership activities. Open to domestic and **international students**.\n- **International Student Leadership Award (ISLA):** Non-renewable **CAD 10,000** entrance award for first-time full-time international undergraduate students paying international fees with at least **86%** (A or equivalent), a personal statement, and any gap year no longer than one academic year — up to **53 recipients** for **Fall 2027** via **AwardSpring** (closing **February 16, 2027 at 11:59 p.m. ET**) and up to **20 recipients** for **Winter (January 2027)** via a **separate online application form** whose Winter 2027 deadline **closed September 14, 2026** (check torontomu.ca for future Winter cycle dates).\n- **Other notable awards:** The **Terence Grier Entrance Scholarship** awards full first-year tuition (non-renewable, 1 recipient, 85%+, open to Canadian citizens, permanent residents, and protected persons in Canada), and the **BMO Financial Group Diversity Scholarships** (80%+ average + financial need) are open via AwardSpring after enrolling.\n\nThis guide provides general educational information, not Canadian immigration or financial advice — verify exact AwardSpring terms, future Winter ISLA windows, and IRCC study-permit rules directly on torontomu.ca and canada.ca.',
        sourceUrls: [
          'https://www.torontomu.ca/admissions/undergraduate/fees-funding/scholarships-awards/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students apply for TMU’s President’s Entrance Scholarship and ISLA?',
        answerEn:
          'Yes. Both Canadian and international students may apply on AwardSpring for the CAD 40,000 renewable President’s Entrance Scholarship (90%+ average), while the CAD 10,000 entrance-only International Student Leadership Award (ISLA, 86%+ average) is dedicated specifically to international students paying international tuition fees.',
        sourceUrls: [
          'https://www.torontomu.ca/admissions/undergraduate/fees-funding/scholarships-awards/',
        ],
      },
      {
        questionEn: 'When is the Fall 2027 AwardSpring deadline for TMU prestigious entrance scholarships?',
        answerEn:
          'The Fall 2027 AwardSpring application opens November 2, 2026 and closes strictly on February 16, 2027 at 11:59 p.m. ET (applicants may apply before receiving an offer of admission once they activate their TMU online identity).',
        sourceUrls: [
          'https://www.torontomu.ca/admissions/undergraduate/fees-funding/scholarships-awards/',
        ],
      },
    ],
    relatedExamSlugs: ['ossd', 'ielts', 'toefl', 'duolingo-english-test'],
    relatedCollegeSlugs: ['toronto-metropolitan-university'],
    relatedGuideSlugs: [
      'toronto-metropolitan-university-admission-guide',
      'university-of-saskatchewan-entrance-and-international-scholarships-guide',
    ],
    sources: [
      {
        label: 'Toronto Metropolitan University — Undergraduate Scholarships and Awards (2027–2028)',
        url: 'https://www.torontomu.ca/admissions/undergraduate/fees-funding/scholarships-awards/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Toronto Metropolitan University entrance scholarships 2027',
      'TMU International Student Leadership Award ISLA 10000',
      'TMU Presidents Entrance Scholarship 40000 AwardSpring',
    ],
  },

  // ── 4. USA — UC Santa Cruz Undergraduate Deans’ Award & Regents Scholarship ─
  {
    slug: 'uc-santa-cruz-undergraduate-deans-award-and-regents-scholarship-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'UC Santa Cruz Deans’ Award & Regents Scholarship Guide',
    descriptionEn:
      'UC Santa Cruz scholarships (over USD 26M/year): Undergraduate Deans’ Award (USD 3,000–25,000/yr), Regents (USD 5,000/yr), Caldwell & Sabatte rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & annual pool', value: 'University of California, Santa Cruz (over USD 26 million awarded annually; over USD 6 million via divisions/colleges)' },
      { label: 'Undergraduate Deans’ Award', value: 'USD 3,000–25,000/yr (4 years, first-year) or USD 3,000–21,000/yr (2 years, transfer) for non-California & international students' },
      { label: 'Regents Scholarship', value: 'USD 5,000/yr (4 years first-year / 2 years transfer) + priority enrollment & housing guarantee; open to CA, nonresident & international students' },
      { label: 'How to apply', value: 'Automatic via UC application (no separate form for Deans’, Regents, or Caldwell); March 2 FAFSA/CADAA priority deadline for need-based aid' },
    ],
    sections: [
      {
        headingEn: 'Undergraduate Deans’ Award and Regents Scholarship for international and nonresident entrants',
        bodyEn:
          '**UC Santa Cruz** awards **over USD 26 million** in undergraduate scholarships each year, including automatic merit awards open to **international** and **non-California** students without a separate scholarship form.\n\n- **Undergraduate Deans’ Award (Non-California & International):** Offsets nonresident tuition by **USD 3,000 to USD 25,000 per year** (renewable up to **4 years** for incoming first-year students) or **USD 3,000 to USD 21,000 per year** (renewable up to **2 years** for transfer students). Every newly admitted non-California and international first-year and transfer student is **automatically considered** from their UC application. Recipients must accept the award in **MyUCSC** each year; the award can be combined with **Regents** or **Campus Merit Scholarships**, and ends if the student becomes a California resident.\n- **Regents Scholarship (All Student Types):** Recognizes academic achievement across California residents, non-California domestic students, and **international students** with **USD 5,000 per year** (up to 4 years for first-year entrants; 2 years for transfers), **priority enrollment**, and a **housing guarantee** via automatic holistic review of the UC application.',
        sourceUrls: [
          'https://financialaid.ucsc.edu/types-of-aid/scholarships/',
        ],
      },
      {
        headingEn: 'Caldwell Access, Sabatte Family Full-Ride, Pister Transfer Award, and divisional funding',
        bodyEn:
          'Domestic California and non-California applicants may also be automatically considered for major need-plus-merit and divisional awards.\n\n- **Caldwell Access Scholarship (Domestic Non-California):** Ranges from **USD 5,000 to USD 50,000 per year** (highest awards cover full cost of attendance after other grants/scholarships; renewable up to 4 years first-year / 2 years transfer). Newly admitted domestic non-California students are considered automatically after filing the **FAFSA by the March 2 priority deadline**.\n- **Sabatte Family Scholarship (California Full-Ride):** Four-year full-ride award covering tuition/fees, housing/meals, books, transportation, priority enrollment, and a four-year housing guarantee (every California applicant is automatically considered for an invitation to apply).\n- **Karl S. Pister Leadership Opportunity Award:** Provides **USD 20,000 over two years** for exceptional transfer students from 13 surrounding community colleges.\n- **Academic divisions & colleges:** UCSC’s divisions (Arts, Baskin Engineering, Humanities, Physical & Biological Sciences, Social Sciences) and residential colleges distribute **over USD 6 million** annually across both California and nonresident students.\n\nThis guide provides general educational information, not U.S. immigration or financial advice — confirm active Deans’ Award renewal rules, MyUCSC acceptance steps, and March 2 FAFSA/California Dream Act deadlines directly on financialaid.ucsc.edu.',
        sourceUrls: [
          'https://financialaid.ucsc.edu/types-of-aid/scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students combine the UC Santa Cruz Deans’ Award with the Regents Scholarship?',
        answerEn:
          'Yes. UC Santa Cruz explicitly states that the Undergraduate Deans’ Award (USD 3,000–25,000/yr first-year; USD 3,000–21,000/yr transfer) can be combined with Regents (USD 5,000/yr) or Campus Merit Scholarships, and both are considered automatically from the UC application.',
        sourceUrls: [
          'https://financialaid.ucsc.edu/types-of-aid/scholarships/',
        ],
      },
      {
        questionEn: 'Do I need to submit a separate application for the UC Santa Cruz Deans’ Award or Caldwell Access Scholarship?',
        answerEn:
          'No separate scholarship application is required for either award. Non-California and international students are automatically considered for the Deans’ Award via their UC application, while domestic non-California students are considered automatically for Caldwell Access after submitting the FAFSA by March 2.',
        sourceUrls: [
          'https://financialaid.ucsc.edu/types-of-aid/scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'ap-exams'],
    relatedCollegeSlugs: ['uc-santa-cruz'],
    relatedGuideSlugs: [
      'uc-santa-cruz-admission-guide',
      'university-of-virginia-jefferson-and-walentas-scholarships-guide',
    ],
    sources: [
      {
        label: 'UC Santa Cruz Financial Aid & Scholarships — Featured Undergraduate Scholarships',
        url: 'https://financialaid.ucsc.edu/types-of-aid/scholarships/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'UC Santa Cruz Undergraduate Deans Award international',
      'UCSC Regents Scholarship 5000 Caldwell Access 50000',
      'UC Santa Cruz nonresident tuition scholarship',
    ],
  },

  // ── 5. Australia & NZ — Bond University International UG Excellence ─────────
  {
    slug: 'bond-university-international-undergraduate-excellence-scholarship-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'Bond University International UG Excellence Scholarship',
    descriptionEn:
      'Bond University International Undergraduate Excellence Scholarship: 50% tuition remission for ATAR 95.00 / IB 38+ international entrants (Jan/May/Sep).',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Bond University, Gold Coast, Queensland, Australia (CRICOS 00017B)' },
      { label: 'Award value', value: '50% tuition remission for any single or approved combined undergraduate degree (excluding the Bond Medical Program)' },
      { label: 'Academic threshold', value: 'High school qualification equivalent to ATAR 95.00 or IB Diploma score of 38 or higher' },
      { label: 'Intakes & assessment', value: 'January, May, or September semesters; rolling applications assessed automatically alongside program application' },
    ],
    sections: [
      {
        headingEn: '50% undergraduate tuition remission, eligible countries, and excluded Medical Program',
        bodyEn:
          '**Bond University** awards the **International Undergraduate Excellence Scholarship** on academic merit to high-achieving international students commencing undergraduate study in the **January, May, or September** semester.\n\n- **Tuition remission:** Recipients receive **50% tuition remission** toward any **single or approved combined undergraduate degree** at Bond University, **excluding the Bond Medical Program**.\n- **All countries eligible (offshore rule):** Open to international students from **all countries** who are **not** Australian citizens, New Zealand citizens, or Australian permanent residents and who are **living outside of Australia** (applicants completing or who have completed Australian Year 12 in Australia are not eligible and are directed to Australian Bond Excellence or Leadership Scholarships instead).\n- **Packaged English pathway:** Applicants must not have already commenced undergraduate studies at Bond University; however, students studying English at **Bond University College** as part of a **packaged offer** remain eligible.',
        sourceUrls: [
          'https://bond.edu.au/scholarship/international-undergraduate-excellence-scholarship',
        ],
      },
      {
        headingEn: 'ATAR 95.00 / IB 38+ academic benchmark and rolling assessment',
        bodyEn:
          'Bond University evaluates academic scholarship eligibility as part of its rolling admissions workflow.\n\n- **Academic excellence standard:** Applicants must have achieved — or be on track to achieve (conditional upon final results) — top-percentile high school results equivalent to **ATAR 95.00** or an **IB Diploma score of 38 or higher**, while meeting the standard entry requirements for their chosen degree.\n- **Rolling application & offer deadline:** Because applications for Bond University degrees remain open year-round through Bond’s free direct online portal, academic eligibility for this scholarship is **assessed at the time of reviewing your program application**. Successful scholarship recipients receive a stated deadline date to accept both their program and scholarship offer.\n\nThis guide provides general educational information, not Australian immigration or financial advice — confirm current scholarship terms in the Bond Student Handbook, tuition fees, and Department of Home Affairs Student visa rules directly on bond.edu.au and homeaffairs.gov.au.',
        sourceUrls: [
          'https://bond.edu.au/scholarship/international-undergraduate-excellence-scholarship',
          'https://bond.edu.au/entry-to-bond/how-to-apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What academic score is required for Bond University’s 50% International Undergraduate Excellence Scholarship?',
        answerEn:
          'Applicants must have achieved (or be on track to achieve) high school academic excellence equivalent to ATAR 95.00 or an IB Diploma score of 38 or higher, and meet the entry requirements for an eligible undergraduate degree.',
        sourceUrls: [
          'https://bond.edu.au/scholarship/international-undergraduate-excellence-scholarship',
        ],
      },
      {
        questionEn: 'Does Bond’s International Undergraduate Excellence Scholarship cover the Bond Medical Program?',
        answerEn:
          'No. Bond University explicitly excludes the Bond Medical Program; the 50% tuition remission applies to any other single or approved combined undergraduate degree commencing in January, May, or September.',
        sourceUrls: [
          'https://bond.edu.au/scholarship/international-undergraduate-excellence-scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['international-baccalaureate', 'a-levels', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['bond-university'],
    relatedGuideSlugs: [
      'bond-university-admission-guide',
      'western-sydney-university-international-undergraduate-scholarships-guide',
    ],
    sources: [
      {
        label: 'Bond University — International Undergraduate Excellence Scholarship (50% Tuition Remission)',
        url: 'https://bond.edu.au/scholarship/international-undergraduate-excellence-scholarship',
      },
      {
        label: 'Bond University — How to Apply (Free Direct Online Portal)',
        url: 'https://bond.edu.au/entry-to-bond/how-to-apply',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Bond University International Undergraduate Excellence Scholarship',
      'Bond University 50 percent tuition scholarship IB 38 ATAR 95',
      'Australia international undergraduate merit scholarship Bond',
    ],
  },

  // ── 6. Middle East — Weizmann Institute of Science MSc & PhD Fellowships ──
  {
    slug: 'weizmann-institute-of-science-msc-and-phd-fellowships-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Weizmann Institute of Science MSc & PhD Fellowships Guide',
    descriptionEn:
      'Weizmann School of Science fellowships: zero tuition fees, MSc NIS 7,000/month (24 months), PhD NIS 9,000/month (4.5 yrs) & USD 4,250 travel.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & tuition policy', value: 'Weizmann School of Science (WISsE), Weizmann Institute of Science, Rehovot, Israel — zero tuition fees' },
      { label: 'MSc monthly fellowship', value: 'NIS 7,000/month regular (24 months; up to 27 months on approved extension/leave); incentive level NIS 8,400/month (120%)' },
      { label: 'PhD monthly fellowship', value: 'NIS 9,000/month regular for 4.5 years / 54 months (max 60 months); MD/DVM NIS 11,500/month; incentive NIS 10,800/month' },
      { label: 'PhD travel & support', value: 'USD 4,250 PhD travel allowance (paid in NIS in two installments) plus institutional insurance & assistance programs' },
    ],
    sections: [
      {
        headingEn: 'Zero tuition fees and standard monthly MSc and PhD fellowships',
        bodyEn:
          'At the **Weizmann School of Science (WISsE)** of the **Weizmann Institute of Science**, students pay **no tuition fees** and full-time admitted MSc and PhD students are entitled to monthly living fellowships so they can devote full time to graduate study and scientific research.\n\n- **MSc Fellowships (24 months):** Full-time MSc students receive a **regular monthly fellowship of NIS 7,000** for **24 months** (maximum two academic years; extensions of up to **3 additional months** — up to **27 months total** — may be approved by the Dean for postponed thesis submission or granted for maternity leave, military reserve duty, or prolonged illness). Recipients of eligible competitive external fellowships below the incentive tier may receive an **incentive fellowship of NIS 8,400/month** (120% of regular).\n- **PhD Fellowships (4.5 years / 54 months):** Full-time PhD students receive **NIS 9,000 per month** for **4.5 years** (extendable by Dean approval or qualifying leave up to a **maximum of 60 months**). Full-time PhD students holding an **MD** or **DVM** receive **NIS 11,500/month** (regular postdoctoral rate), and the PhD **incentive fellowship** stands at **NIS 10,800/month**.',
        sourceUrls: [
          'https://www.weizmann.ac.il/wsos/assistance-and-fellowships',
          'https://www.weizmann.ac.il/wsos/fellowship-aid/msc-students',
          'https://www.weizmann.ac.il/wsos/fellowship-aid/phd-students',
        ],
      },
      {
        headingEn: 'External fellowship substitution rules, PhD travel allowance, and termination conditions',
        bodyEn:
          'WISsE publishes uniform governance principles across MSc and PhD fellowships (updated **December 13, 2026**).\n\n- **External fellowship substitution:** External fellowships (competitive or non-competitive) **substitute** for the regular WIS fellowship rather than stacking on top. If a competitive external fellowship is lower than the regular WIS stipend, WIS pays the balance up to **120%** of the regular fellowship (the incentive tier); competitive external fellowships paid through WIS are capped at **130%** of the regular WIS PhD fellowship.\n- **PhD travel allowance:** Every PhD student is entitled to a **USD 4,250 travel allowance** (paid in NIS in two installments across their doctoral studies; offset where an external fellowship includes its own higher travel allowance).\n- **Termination rules:** MSc fellowship payments stop immediately upon degree completion, taking salaried work, or receiving another institution’s fellowship. PhD payments cease upon degree approval, leaving the Institute, transitioning to a WIS postdoctoral fellowship after thesis submission, or **60 days after thesis submission**. For inquiries, contact **wisse@weizmann.ac.il**.\n\nThis guide provides general educational information, not Israeli immigration, tax, or employment advice — verify active fellowship rates, 2027 admission deadlines, and visa procedures directly on weizmann.ac.il.',
        sourceUrls: [
          'https://www.weizmann.ac.il/wsos/fellowship-aid/msc-students',
          'https://www.weizmann.ac.il/wsos/fellowship-aid/phd-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the Weizmann Institute of Science charge tuition fees for MSc or PhD programs?',
        answerEn:
          'No. The Weizmann School of Science states that there are no tuition fees, and full-time MSc and PhD students are entitled to monthly fellowships (currently NIS 7,000/month for MSc and NIS 9,000/month for PhD).',
        sourceUrls: [
          'https://www.weizmann.ac.il/wsos/assistance-and-fellowships',
          'https://www.weizmann.ac.il/wsos/fellowship-aid/msc-students',
          'https://www.weizmann.ac.il/wsos/fellowship-aid/phd-students',
        ],
      },
      {
        questionEn: 'How long do Weizmann MSc and PhD fellowships last?',
        answerEn:
          'MSc fellowships run for 24 months (with up to 3 months of possible approved extension/leave, max 27 months). PhD fellowships run for 4.5 years (54 months), with possible extensions up to a maximum of 60 months of doctoral studies.',
        sourceUrls: [
          'https://www.weizmann.ac.il/wsos/fellowship-aid/msc-students',
          'https://www.weizmann.ac.il/wsos/fellowship-aid/phd-students',
        ],
      },
    ],
    relatedExamSlugs: ['gre', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['weizmann-institute-of-science'],
    relatedGuideSlugs: [
      'weizmann-institute-of-science-admission-guide',
      'american-university-of-sharjah-presidents-and-merit-scholarships-guide',
    ],
    sources: [
      {
        label: 'Weizmann School of Science — Assistance and Fellowships (No Tuition Fees)',
        url: 'https://www.weizmann.ac.il/wsos/assistance-and-fellowships',
      },
      {
        label: 'Weizmann School of Science — MSc Fellowships (NIS 7,000 / NIS 8,400, Updated Dec 13, 2026)',
        url: 'https://www.weizmann.ac.il/wsos/fellowship-aid/msc-students',
      },
      {
        label: 'Weizmann School of Science — PhD Fellowships (NIS 9,000 / NIS 11,500 & USD 4,250 Travel)',
        url: 'https://www.weizmann.ac.il/wsos/fellowship-aid/phd-students',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Weizmann Institute of Science MSc PhD fellowships NIS',
      'Weizmann School of Science zero tuition stipend',
      'Israel graduate research fellowship Weizmann 2027',
    ],
  },

  // ── 7. East & SE Asia — Nagoya University Global 30 Scholarships & Waivers ─
  {
    slug: 'nagoya-university-global-30-undergraduate-scholarship-and-waivers-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'Nagoya University Global 30 Scholarships & Fee Waivers',
    descriptionEn:
      'Nagoya University Global 30 financial aid: 4-year G30 Undergraduate Scholarship (full tuition + JPY 500,000/yr), MEXT, and 50%–100% waivers.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & annual tuition', value: 'Nagoya University Global 30 International Programs, Japan (standard tuition JPY 535,800/yr; registration JPY 282,000)' },
      { label: 'G30 Undergraduate Scholarship', value: 'Full tuition for 4 years + registration fee reimbursed + JPY 500,000 annual stipend for 4 years (roughly 10–15% receive full aid)' },
      { label: 'MEXT & Fee Waivers', value: 'MEXT University Recommendation (JPY 117,000/mo + JPY 3,000 regional + airfare + tuition/reg exempt); need-based 50%–100% fee waivers' },
      { label: 'How to apply', value: 'Upload scanned Scholarship Application Form + income statement with online UG admissions application before deadline' },
    ],
    sections: [
      {
        headingEn: 'G30 Undergraduate Scholarship, MEXT University Recommendation, and 50%–100% waivers',
        bodyEn:
          'As a Japanese national university, **Nagoya University** charges **JPY 535,800 per academic year** across its English-taught **Global 30 International Programs** (regardless of nationality, plus a one-time **JPY 282,000** registration fee), and reports that **roughly 10–15% of students** receive a full scholarship.\n\n- **G30 Undergraduate Scholarship:** Covers **100% of tuition for 4 years**, **reimburses the JPY 282,000 registration fee** after enrollment, and pays an **annual stipend of JPY 500,000 for 4 years**. Recipients forfeit the G30 award if they receive another governmental or private scholarship of **JPY 500,000/year or more**.\n- **MEXT Scholarship (University Recommendation):** Nominates foreign nationals of MEXT-designated countries (generally excluding Japanese passport holders) for full tuition coverage, registration fee exemption, application fee reimbursement, round-trip airfares, and **JPY 117,000/month** plus a **JPY 3,000/month regional rate**.\n- **Need-based waivers & graduate support:** Students needing financial assistance may qualify for a **50% to 100% Registration and Tuition Fees Waiver**, the **Monbukagakusho Honors Scholarship** (**JPY 48,000/month** for 6 months or until March 31 for self-financed international students), or doctoral **NU Research Support Projects** (**JPY 180,000–200,000/month** stipend + **JPY 250,000–500,000/year** research grant).',
        sourceUrls: [
          'https://admissions.g30.nagoya-u.ac.jp/studentlife/scholarships/',
          'https://admissions.g30.nagoya-u.ac.jp/studentlife/tuition/',
        ],
      },
      {
        headingEn: 'Holistic selection, application form upload, and Student Ambassador obligations',
        bodyEn:
          'Undergraduate Global 30 applicants are evaluated simultaneously for both **G30** and **MEXT** awards when they submit the scholarship form with their admissions package.\n\n- **Required upload steps:** Download, print, and complete the **Nagoya University Global 30 Undergraduate Scholarship Application Form**, scan the completed form and **income statement separately**, and upload both inside the Online Application System by the programme’s application deadline.\n- **Selection & continuation:** Selection uses a holistic review of academic and non-academic criteria, extracurricular activities, and financial need. To keep the 4-year scholarship, recipients must matriculate in the year applied as full-time students, maintain good academic records, uphold university and Japanese rules, and serve as a **Student Ambassador**.\n\nThis guide provides general educational information, not Japanese visa or financial advice — confirm current G30 application periods, MEXT country eligibility, and Japanese Student visa requirements directly on admissions.g30.nagoya-u.ac.jp.',
        sourceUrls: [
          'https://admissions.g30.nagoya-u.ac.jp/studentlife/scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What does the Nagoya University Global 30 Undergraduate Scholarship cover?',
        answerEn:
          'The G30 Undergraduate Scholarship covers full tuition for four years, reimburses the one-time registration fee after enrollment, and provides an annual stipend of JPY 500,000 for four years, subject to continuation conditions and not holding another scholarship of JPY 500,000/year or more.',
        sourceUrls: [
          'https://admissions.g30.nagoya-u.ac.jp/studentlife/scholarships/',
        ],
      },
      {
        questionEn: 'How do undergraduate applicants apply for Nagoya University G30 and MEXT scholarships?',
        answerEn:
          'Applicants download and complete the Scholarship Application Form, scan it separately alongside their income statement, and upload both documents with their Global 30 online undergraduate admission package before the application deadline to be considered automatically for both G30 and MEXT scholarships.',
        sourceUrls: [
          'https://admissions.g30.nagoya-u.ac.jp/studentlife/scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'international-baccalaureate', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['nagoya-university'],
    relatedGuideSlugs: [
      'nagoya-university-admission-guide',
      'ntu-nanyang-scholarship-singapore-guide',
    ],
    sources: [
      {
        label: 'Nagoya University Global 30 — Scholarships and Financial Aid',
        url: 'https://admissions.g30.nagoya-u.ac.jp/studentlife/scholarships/',
      },
      {
        label: 'Nagoya University Global 30 — Tuition and Finances (JPY 535,800/Year)',
        url: 'https://admissions.g30.nagoya-u.ac.jp/studentlife/tuition/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Nagoya University Global 30 Undergraduate Scholarship',
      'Nagoya University G30 500000 yen stipend tuition waiver',
      'Japan English taught undergraduate MEXT scholarship Nagoya',
    ],
  },

  // ── 8. Russia & CIS — Siberian State Medical University Funding & Scholarships
  {
    slug: 'siberian-state-medical-university-funding-and-scholarships-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'international',
    titleEn: 'Siberian State Medical University Funding & Scholarships',
    descriptionEn:
      'Siberian State Medical University (SibMed, Tomsk) international funding: Russian Government Scholarships (full tuition + allowance) & ex-Compatriot seats.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Siberian State Medical University (SibMed), Ministry of Health of the Russian Federation, Tomsk' },
      { label: 'Russian Government Scholarship', value: 'Competitive award covering full tuition and a monthly allowance (travel, living expenses & mandatory health insurance excluded)' },
      { label: 'Application timeline', value: 'Russian Government Scholarship procedure starts in January; country-specific deadlines vary from March to June' },
      { label: 'Ex-Compatriot pathway', value: 'State-funded places available via SibMed Admission Office with documented family USSR citizenship or past Russian residency' },
    ],
    sections: [
      {
        headingEn: 'Russian Government Scholarships: coverage, exclusions, and January–June cycle',
        bodyEn:
          '**Siberian State Medical University (SibMed)** in Tomsk outlines two primary public funding pathways for international applicants seeking medical education in Russia.\n\n- **Russian Government Scholarships:** Awarded on a **competitive basis**, the Russian Government Scholarship covers **full tuition** plus a **monthly allowance** for selected international students.\n- **Explicitly excluded costs:** SibMed states that **travel costs, living expenses, and a mandatory health insurance program are not included** under the Russian Government Scholarship and must be budgeted separately by the student.\n- **Annual application window:** The application procedure **starts in January**, with closing deadlines varying by the applicant’s country of origin (**from March to June**).',
        sourceUrls: [
          'https://ssmu.ru/en/life/funding-scholarships/',
        ],
      },
      {
        headingEn: 'State-funded places for ex-Compatriots and official contact channel',
        bodyEn:
          'Alongside the general international scholarship competition, SibMed publishes a dedicated state-funded route for applicants qualifying under ex-Compatriot status.\n\n- **Documented eligibility:** Applicants with ex-Compatriot status may apply for **state-funded places** by submitting official documents to the **SibMed Admission Office** confirming that the applicant or an eligible family member (mother, father, grandmother, grandfather, great-grandmother, or great-grandfather) held citizenship of the USSR or lived in Russia in the past.\n- **Official admissions contact:** International applicants can confirm active quota openings, English-medium degree eligibility, and required legalized records with SibMed’s Department for International Development (**international@ssmu.ru**).\n\nThis guide provides general educational information, not Russian immigration or legal advice — confirm active quota deadlines, medical degree recognition in your home country, and student visa rules directly on ssmu.ru and with your national medical regulator.',
        sourceUrls: [
          'https://ssmu.ru/en/life/funding-scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What costs are excluded from the Russian Government Scholarship at Siberian State Medical University?',
        answerEn:
          'While the Russian Government Scholarship covers full tuition and a monthly allowance, SibMed notes that travel costs, living expenses, and a mandatory health insurance program are not included.',
        sourceUrls: [
          'https://ssmu.ru/en/life/funding-scholarships/',
        ],
      },
      {
        questionEn: 'When do Russian Government Scholarship applications for SibMed open and close?',
        answerEn:
          'According to SibMed’s official funding page, the application procedure starts in January, and deadlines depend on the applicant’s country of origin (generally ranging from March to June).',
        sourceUrls: [
          'https://ssmu.ru/en/life/funding-scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['ege-russia', 'torfl'],
    relatedCollegeSlugs: ['siberian-state-medical-university'],
    relatedGuideSlugs: [
      'siberian-state-medical-university-admission-guide',
      'itmo-university-tuition-free-and-state-stipends-guide',
    ],
    sources: [
      {
        label: 'Siberian State Medical University (SibMed) — Funding and Scholarships',
        url: 'https://ssmu.ru/en/life/funding-scholarships/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Siberian State Medical University scholarship Tomsk',
      'SibMed Russian Government Scholarship full tuition',
      'SibMed ex-Compatriot state funded places',
    ],
  },

  // ── 9. India — VIT Vellore VITEEE-GVSDP & Institutional Scholarships ──────
  {
    slug: 'vit-vellore-viteee-gvsdp-and-institutional-scholarships-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'common',
    titleEn: 'VIT Vellore VITEEE-GVSDP & Institutional Scholarships',
    descriptionEn:
      'VIT Vellore scholarships: VITEEE-GVSDP 100%/75%/50%/25% 4-year B.Tech tuition waivers (ranks 1–500), Merit Awards, NRI/Foreign & need-based aid.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & 2025–26 spend', value: 'Vellore Institute of Technology (VIT), Vellore, India (4,352 institutional awardees; INR 5,85,64,500 in 2025–2026)' },
      { label: 'VITEEE-GVSDP waivers', value: 'VITEEE rank 1–10: 100%; rank 11–50: 75%; rank 51–100: 50%; rank 101–500: 25% tuition fee waiver for all four years' },
      { label: 'In-course & NRI/Foreign', value: 'Merit Awards (top 10/branch, >75% attendance, no arrears); NRI/Foreign Merit Awards (CGPA >8, first attempt, no arrears)' },
      { label: 'Need-based & district aid', value: 'Smt. Rajeswari Viswanathan Memorial Scholarship (VTOP from mid-January) & GVSDP UG Science/Humanities district scholarship' },
    ],
    sections: [
      {
        headingEn: 'VITEEE-GVSDP four-year tuition fee waivers (ranks 1 to 500)',
        bodyEn:
          '**Vellore Institute of Technology (VIT)** disbursed **INR 5,85,64,500** across **4,352 institutional awardees** in **2025–2026**, anchored by the **VITEEE Scholarship** under the **GV School Development Programme (GVSDP)** (**485 recipients**, **INR 3,14,27,500** in 2025–2026). Four-year B.Tech tuition fee waivers follow these VITEEE rank brackets:\n\n- **VITEEE rank 1 to 10:** **100% tuition fee waiver** for all four years.\n- **VITEEE rank 11 to 50:** **75% tuition fee waiver** for all four years.\n- **VITEEE rank 51 to 100:** **50% tuition fee waiver** for all four years.\n- **VITEEE rank 101 to 500:** **25% tuition fee waiver** for all four years.\n- **Continuation requirement:** Entry awards are based on meritorious **VITEEE** rank in the first year, and continuation across subsequent years depends on meeting the academic and conduct criteria stated in the admission award letter (terms and conditions apply).',
        sourceUrls: [
          'https://vit.ac.in/scholarship',
        ],
      },
      {
        headingEn: 'Merit Awards, NRI/Foreign awards, need-based aid, and government schemes',
        bodyEn:
          'Beyond entrance-rank tuition waivers, VIT’s published scholarship schedule covers continuing academic excellence, local district students, international/NRI cohorts, and financial need.\n\n- **Institutional Merit & Attendance Awards:** **Merit Awards** recognise the **top 10 students of each branch** from first to final year who maintain **above 75% attendance**, no history of arrears, and no code-of-conduct violations (**2,011 awardees** in 2025–2026). **Cent percent Attendance Awards** recognise students maintaining 100% attendance each semester, and **Sports Scholarships** support students with record sports performance.\n- **NRI & Foreign Student Merit Awards:** Selected across engineering branches for students with **no standing arrears**, all registered courses completed on the first attempt with a **CGPA above 8**, and no disciplinary violations, alongside **Best Outgoing** and **Best Performing NRI / Foreign** student awards (INR 10,000 cash award each for Best Performing NRI and Best Performing Foreign students).\n- **Need-based & district GVSDP aid:** The **Smt. Rajeswari Viswanathan Memorial Scholarship** assists meritorious students from economically weak backgrounds (applications open on **VTOP from mid-January**; 261 awardees in 2025–2026), while the **GVSDP UG Science & Humanities Scholarship** supports higher-secondary graduates from **Vellore, Ranipet, Tirupattur, and Tiruvannamalai** districts.\n- **Central & State Government Schemes:** VIT also facilitates national and state schemes including **AICTE–GATE M.Tech**, **AICTE Pragati/Swanath**, **Central Sector Scheme**, **National Scholarship for PG Studies**, and Tamil Nadu’s **Pudhumai Penn** scheme.\n\nThis guide provides general educational information, not financial or regulatory advice — verify active VITEEE-GVSDP rank cutoffs, VTOP application windows, and continuation criteria directly on vit.ac.in.',
        sourceUrls: [
          'https://vit.ac.in/scholarship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What VITEEE rank is needed for a 100% or 50% tuition waiver under VIT’s GVSDP scholarship?',
        answerEn:
          'Under VIT’s published VITEEE-GVSDP schedule, rank holders 1 to 10 receive a 100% tuition fee waiver, ranks 11 to 50 receive 75%, ranks 51 to 100 receive 50%, and ranks 101 to 500 receive 25% for all four years, subject to the continuation criteria in the admission award letter.',
        sourceUrls: [
          'https://vit.ac.in/scholarship',
        ],
      },
      {
        questionEn: 'Are NRI and Foreign students eligible for scholarships at VIT Vellore?',
        answerEn:
          'Yes. VIT publishes institutional Merit Awards for NRI and Foreign students who complete registered courses on the first attempt with a CGPA above 8, no standing arrears, and a clean disciplinary record, as well as Best Outgoing NRI and Foreign student awards.',
        sourceUrls: [
          'https://vit.ac.in/scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['viteee', 'gate'],
    relatedCollegeSlugs: ['vit-vellore'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-vit-vellore',
      'iit-hyderabad-merit-cum-means-and-sc-st-scholarships-guide',
    ],
    sources: [
      {
        label: 'Vellore Institute of Technology (VIT) — Scholarships & VITEEE-GVSDP Eligibility (2025–2026)',
        url: 'https://vit.ac.in/scholarship',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'VIT Vellore VITEEE GVSDP scholarship rank 1 to 500',
      'VIT tuition fee waiver 100 75 50 25 percent',
      'VIT Vellore Merit Awards NRI Foreign VTOP financial aid',
    ],
  },
];

// Bidirectional reverse links: attach each Wave 27A scholarship guide to its paired existing admission guide
// (all 9 paired guides carry lastVerified <= 2026-12-01 < 2026-12-14, so stamp contentUpdated: '2026-12-14').
const WAVE27A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-lancaster-university': ['lancaster-university-undergraduate-international-excellence-scholarship-guide'],
  'how-to-get-admission-in-politecnico-di-milano': ['politecnico-di-milano-dsu-scholarship-guide'],
  'toronto-metropolitan-university-admission-guide': ['toronto-metropolitan-university-entrance-scholarships-and-isla-guide'],
  'uc-santa-cruz-admission-guide': ['uc-santa-cruz-undergraduate-deans-award-and-regents-scholarship-guide'],
  'bond-university-admission-guide': ['bond-university-international-undergraduate-excellence-scholarship-guide'],
  'weizmann-institute-of-science-admission-guide': ['weizmann-institute-of-science-msc-and-phd-fellowships-guide'],
  'nagoya-university-admission-guide': ['nagoya-university-global-30-undergraduate-scholarship-and-waivers-guide'],
  'siberian-state-medical-university-admission-guide': ['siberian-state-medical-university-funding-and-scholarships-guide'],
  'how-to-get-admission-in-vit-vellore': ['vit-vellore-viteee-gvsdp-and-institutional-scholarships-guide'],
};

export function applyWave27AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE27A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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
