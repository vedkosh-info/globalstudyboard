import type { Guide } from '@/lib/guides';

/**
 * Wave 36A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations,
 * all 9 on genuinely previously uncovered institutions with zero prior scholarship guides or presets —
 * 4,060 -> 4,069 guides, lifting Scholarship Tracker presets 308 -> 317):
 *   1. uk-ireland          — Aberystwyth University Global Citizens Scholarship & International Accommodation Award
 *   2. canada              — Concordia University Undergraduate Excellence Awards & Graduate Out-of-Province Award
 *   3. australia-nz        — Torrens University Australia International Student Scholarships
 *   4. europe              — Technical University of Munich (TUM) Non-EU Waiver & International Scholarships
 *   5. middle-east         — Hamad Bin Khalifa University (HBKU) Graduate Tuition Waivers & RA/TA Stipends
 *   6. russia              — Kazan State Medical University State Academic, Enhanced (PGAS) & Named Scholarships
 *   7. usa                 — Worcester Polytechnic Institute (WPI) Merit-Based Scholarships
 *   8. east-southeast-asia — Institute of Science Tokyo International Undergraduate & Tsubame Doctoral Scholarships
 *   9. india               — IIT Roorkee Merit-Cum-Means (MCM), Tuition Fee Waiver & James Thomason Scholarships
 *
 * Every award amount, eligibility rule, deadline, exclusion, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 HTML and PDF pages on 2026-12-16 in scratch/wave36a-consolidated-provenance.json.
 */
export const WAVE36A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Aberystwyth University ────────────────────────────────
  {
    slug: 'aberystwyth-university-global-citizens-scholarship-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'Aberystwyth University Global Citizens Scholarship Guide',
    descriptionEn:
      'Aberystwyth University Global Citizens Scholarship (up to GBP 18,000 plus free housing), European Home Award, and 2027/28 tuition reductions.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Aberystwyth University (Aberystwyth, Wales, United Kingdom)' },
      { label: 'Global Citizens value', value: 'Up to GBP 18,000 across degree (GBP 3,000–GBP 4,500/yr) + free housing for at least 1 year' },
      { label: 'European Home Award', value: 'Capped UG fees at GBP 16,000 (Humanities) / GBP 16,800 (Sciences) incl. Cwrt Mawr housing' },
      { label: 'Application rule', value: 'Automatic assessment on degree application (by 1 August for 2027/28); no separate form' },
    ],
    sections: [
      {
        headingEn: 'Global Citizens Scholarship 2027/28 tuition discounts and free housing',
        bodyEn:
          '**Aberystwyth University** awards the **Global Citizens Scholarship** automatically to eligible self-funding international fee-paying students enrolling on eligible Undergraduate, Postgraduate Taught, and Postgraduate Research programmes for the **2027/28 academic year** — no separate scholarship application form is required.\n\n- **Undergraduate (Bachelor’s, including foundation):** Humanities receive **GBP 3,000 per year** off GBP 20,400 tuition (net **GBP 17,400/year**), and Sciences receive **GBP 4,500 per year** off GBP 23,255 tuition (net **GBP 18,755/year**), applying to every year of study (up to **GBP 18,000** total) plus free accommodation for at least one academic year under the **International Accommodation Award**.\n- **Postgraduate Taught (Master’s):** Humanities receive **GBP 3,000** off GBP 22,115 (net **GBP 19,115**), Sciences receive **GBP 3,800** off GBP 23,820 (net **GBP 20,020**), and MBA entrants receive **GBP 3,000** off GBP 23,310 (net **GBP 20,310**), plus free housing.\n- **Postgraduate Research (PhD, MPhil, LLM by Research):** Humanities receive **GBP 3,000/year** off GBP 20,270 (net **GBP 17,270/year**), and Sciences receive **GBP 3,800/year** off GBP 22,870 (net **GBP 19,070/year**), plus free housing for one academic year.\n- **Key eligibility & exclusions:** Applicants must apply to an eligible programme by **1 August** and hold an offer as an international fee-payer. **Not eligible:** home fee-payers, **BVSc Veterinary Science**, **BSc Nursing (Adult)**, **BSc Nursing (Mental Health)**, and applicants holding external scholarships (such as Chevening or Commonwealth).',
        sourceUrls: [
          'https://www.aber.ac.uk/en/study-with-us/international/scholarships/global-citizens-scholarship/',
          'https://www.aber.ac.uk/en/study-with-us/fees/undergrad/tuition-fees/',
        ],
      },
      {
        headingEn: 'European Home Award and stackable international discounts',
        bodyEn:
          'Alongside the Global Citizens Scholarship, Aberystwyth University publishes additional international awards, some of which can be combined with Global Citizens support.\n\n- **European Home Award (undergraduate):** Automatically assessed for international fee-paying undergraduates ordinarily domiciled in listed European countries (including EU states, Iceland, Liechtenstein, Norway, Switzerland, Albania, Andorra, Bosnia and Herzegovina, Moldova, Monaco, Montenegro, North Macedonia, San Marino, Serbia, and Ukraine). Tuition is capped at **GBP 16,000/year** for Arts/Humanities and **GBP 16,800/year** for Sciences, with **no housing fees** in **Cwrt Mawr** halls (including bills, Wi-Fi, and gym membership).\n- **Additional combinable awards:** The Global Citizens Scholarship can be combined with the **International Accommodation Award** plus one of the **International Family Award** (GBP 1,000/year for alumni family/friends), **Aber Grad Global Scholarship** (GBP 2,000 postgraduate discount for Aberystwyth graduates), or **Caru Aber International Award** (GBP 1,000 for returning exchange/study-abroad/summer-school students or alumni who graduated over one year ago). Aberystwyth also lists **Music Scholarships** (GBP 650/year) and **The Keates-Lee Educational Trust Bursary** (GBP 4,000 for undergraduates from African nations or UK-domiciled refugees).\n\nThis guide provides general educational guidance, not UK financial or immigration advice — confirm active 2027/28 terms, combining caps, and UKVI Student visa rules directly on aber.ac.uk.',
        sourceUrls: [
          'https://www.aber.ac.uk/en/study-with-us/international/scholarships/',
          'https://www.aber.ac.uk/en/study-with-us/international/scholarships/global-citizens-scholarship/',
          'https://www.aber.ac.uk/en/study-with-us/international/scholarships/europeanhomeaward/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which courses are excluded from Aberystwyth University’s Global Citizens Scholarship?',
        answerEn:
          'Aberystwyth University explicitly excludes home fee-payers, applicants to BVSc Veterinary Science, BSc Nursing (Adult), and BSc Nursing (Mental Health), and applicants funded by external scholarships such as Chevening or Commonwealth.',
      },
      {
        questionEn: 'Do I need a separate form for the Global Citizens Scholarship or European Home Award?',
        answerEn:
          'No. Aberystwyth University states that neither the Global Citizens Scholarship (apply to your degree by 1 August for 2027/28) nor the European Home Award requires a separate application form — eligibility is assessed automatically from your degree application.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['how-to-get-admission-in-aberystwyth-university'],
    relatedCollegeSlugs: ['aberystwyth-university'],
    sources: [
      {
        label: 'Aberystwyth University — Global Citizens Scholarship (2027/28 UG, PGT & PGR Table & Exclusions)',
        url: 'https://www.aber.ac.uk/en/study-with-us/international/scholarships/global-citizens-scholarship/',
      },
      {
        label: 'Aberystwyth University — International Scholarships Overview (Aber Grad, Family, Caru Aber & Bursaries)',
        url: 'https://www.aber.ac.uk/en/study-with-us/international/scholarships/',
      },
      {
        label: 'Aberystwyth University — European Home Award (GBP 16,000–GBP 16,800 Cap & Cwrt Mawr Housing)',
        url: 'https://www.aber.ac.uk/en/study-with-us/international/scholarships/europeanhomeaward/',
      },
      {
        label: 'Aberystwyth University — Undergraduate Tuition Fees (September 2027 Home & International)',
        url: 'https://www.aber.ac.uk/en/study-with-us/fees/undergrad/tuition-fees/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Aberystwyth University Global Citizens Scholarship 2027 28',
      'Aberystwyth European Home Award International Accommodation Award',
    ],
  },

  // ── 2. Canada — Concordia University ────────────────────────────────────────
  {
    slug: 'concordia-university-undergraduate-excellence-awards-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'Concordia University Entrance & Out-of-Province Awards',
    descriptionEn:
      'Concordia University Undergraduate Excellence Awards (CAD 4,000 guaranteed for Fall 2027/Winter 2028), in-course awards, and Out-of-Province Award.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Concordia University (Montreal, Quebec, Canada)' },
      { label: 'Guaranteed UG award', value: 'CAD 4,000 Undergraduate Excellence Award (Fall 2027 / Winter 2028; no separate application)' },
      { label: 'Academic cutoffs', value: 'CEGEP CRC 33+, Canadian Grade 12 A/A+, French Bac 16+, or IB Diploma 35+' },
      { label: 'Graduate award', value: 'Out of Province Award approx. CAD 10,000 total for Canadian thesis master’s entrants' },
    ],
    sections: [
      {
        headingEn: 'Guaranteed Concordia Undergraduate Excellence Awards (CAD 4,000)',
        bodyEn:
          '**Concordia University** offers guaranteed **Concordia Undergraduate Excellence Awards** worth **CAD 4,000** to incoming full-time undergraduate students admitted to a bachelor’s degree program for **Fall 2027 or Winter 2028** — no separate scholarship application is required.\n\n- **Citizenship & prior-study eligibility:** Open to Canadian citizens and permanent residents who are completing Grade 12 of high school, CEGEP, the International Baccalaureate (IB) Diploma, or the French Baccalaureate at an institution in Canada, have not previously attended a post-secondary institution (excluding CEGEP), and enrol full-time (minimum **12 credits per term**).\n- **Published academic thresholds:** **CEGEP CRC of 33 or above**, **Grade 12 high school A or A+ average**, **French Baccalaureate average of 16 or above**, or **IB Diploma score of 35 or above** (admission averages are computed by Concordia’s Admissions team from provincial and program-required courses).\n- **Faculty Entrance & In-Course Scholarships:** Concordia also awards competitive Faculty **Entrance Scholarships** automatically each winter through spring to first-time bachelor’s entrants (excluding Visiting, Independent, and Certificate students; Faculty of Fine Arts portfolio programs select by portfolio rather than pre-admission grades) and automatic **In-Course Scholarships** each October to continuing bachelor’s students with a minimum **Assessment GPA of 3.30**. Higher-value awards disburse in two equal Fall and Winter installments after the course-drop period.',
        sourceUrls: [
          'https://www.concordia.ca/students/financial/scholarships-funding/undergraduate-excellence-awards.html',
          'https://www.concordia.ca/students/financial/scholarships-funding/scholarships.html',
        ],
      },
      {
        headingEn: 'Graduate Out-of-Province Award and annual tuition context',
        bodyEn:
          'At the graduate level, Concordia’s School of Graduate Studies offers the **Out of Province Award** for incoming **thesis-based master’s** students who are Canadian citizens or permanent residents not resident in Quebec.\n\n- **Value & timing:** Valued at approximately **CAD 10,000** for the entire program, the Out of Province Award reduces out-of-province tuition toward the Quebec resident rate; candidates are considered upon admission by the program’s admissions deadline.\n- **Application-based Concordia Awards:** Separate application-based named Concordia Awards open each **August** through the Financial Aid and Awards Office.\n- **2026 annual tuition reference:** Concordia’s Cost of Living table lists yearly undergraduate tuition and compulsory fees (including health) at **CAD 5,023** for Quebec residents, **CAD 15,080** for new Fall 2024+ out-of-province Canadian and PR admits, and **CAD 41,302** for U.S. and international students (2026 data).\n\nThis guide provides general educational guidance, not Canadian financial or immigration advice — verify active terms, Quebec residency assessment rules, and study-permit conditions directly on concordia.ca.',
        sourceUrls: [
          'https://www.concordia.ca/gradstudies/funding/entrance-awards/out-of-province-award.html',
          'https://www.concordia.ca/students/financial/scholarships-funding/scholarships.html',
          'https://www.concordia.ca/students/financial/tuition-fees/costs.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need to apply separately for the CAD 4,000 Concordia Undergraduate Excellence Award?',
        answerEn:
          'No. Concordia University states that eligible Canadian citizens and permanent residents admitted for Fall 2027 or Winter 2028 who meet the published CEGEP (CRC 33+), Grade 12 (A/A+), French Baccalaureate (16+), or IB (35+) cutoffs receive the CAD 4,000 award automatically upon full-time enrolment (12+ credits/term).',
      },
      {
        questionEn: 'Who qualifies for Concordia’s Graduate Out of Province Award?',
        answerEn:
          'Concordia’s School of Graduate Studies states that incoming Canadian citizen and permanent resident thesis-based master’s students who were not Quebec residents are considered upon admission for the Out of Province Award (valued at approximately CAD 10,000 across the program).',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['concordia-university-admission-guide'],
    relatedCollegeSlugs: ['concordia-university'],
    sources: [
      {
        label: 'Concordia University — Undergraduate Excellence Awards (CAD 4,000 Guaranteed, Fall 2027/Winter 2028)',
        url: 'https://www.concordia.ca/students/financial/scholarships-funding/undergraduate-excellence-awards.html',
      },
      {
        label: 'Concordia University — Scholarships Overview (Entrance, In-Course 3.30 GPA & August Awards)',
        url: 'https://www.concordia.ca/students/financial/scholarships-funding/scholarships.html',
      },
      {
        label: 'Concordia University — School of Graduate Studies Out of Province Award (Thesis Master’s)',
        url: 'https://www.concordia.ca/gradstudies/funding/entrance-awards/out-of-province-award.html',
      },
      {
        label: 'Concordia University — Cost of Living & Yearly Tuition Estimates (2026 Data)',
        url: 'https://www.concordia.ca/students/financial/tuition-fees/costs.html',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Concordia University Undergraduate Excellence Awards CAD 4000',
      'Concordia Out of Province Award thesis masters scholarship',
    ],
  },

  // ── 3. Australia & NZ — Torrens University Australia ────────────────────────
  {
    slug: 'torrens-university-australia-international-scholarships-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'Torrens University Australia International Scholarships',
    descriptionEn:
      'Torrens University Australia international scholarships: Motivational (up to 25%), Family (35%), PEPEA (50%), Offshore Online (up to 30%), and BMIHMS.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & CRICOS', value: 'Torrens University Australia (TEQSA PRV12209; CRICOS 03389E)' },
      { label: 'Global awards', value: 'Motivational up to 25% off; Family 35% off (2027/2028); PEPEA 50% off entire course' },
      { label: 'BMIHMS & Online', value: 'Three Pillars BMIHMS 10%–50% off; Offshore Online up to 30% off tuition' },
      { label: 'Application fee', value: 'No administration or application fee for direct domestic or international applications' },
    ],
    sections: [
      {
        headingEn: 'Global, Family, and PEPEA international scholarships',
        bodyEn:
          '**Torrens University Australia** (TEQSA PRV12209; CRICOS 03389E) publishes a suite of full-duration tuition-reduction scholarships for new international undergraduate and postgraduate students on a rolling per-intake basis.\n\n- **Motivational Scholarship:** Worth **up to 25% off** tuition across the entire course for new undergraduate and postgraduate international students in all faculties except Blue Mountains International Hotel Management School (BMIHMS).\n- **Family Scholarship:** Worth **35% off** tuition across the entire course for new international applicants commencing in **2027** (or **2028** when packaged with an approved English pathway provider in 2027) who are an immediate family member of a current student, future student, or recent graduate of Torrens University Australia — open across all faculties except where the family member is enrolling in the **Bachelor of Nursing**.\n- **PEPEA Scholarship:** Worth **50% off** tuition across the entire course for eligible new undergraduate and postgraduate students across all faculties (rolling per intake).\n- **Offshore Online Scholarship:** Worth **up to 30% off** tuition across undergraduate and postgraduate courses in all faculties for new international students studying online and residing outside Australia.',
        sourceUrls: [
          'https://www.torrens.edu.au/how-to-apply/fees-scholarships/scholarships/international-scholarships',
          'https://www.torrens.edu.au/how-to-apply/fees-scholarships/scholarships',
        ],
      },
      {
        headingEn: 'BMIHMS, pathway partner scholarships, and 2027 intake timelines',
        bodyEn:
          'Torrens University Australia also maintains faculty-specific hospitality and recognised-partner tuition discounts, paired with zero direct application fees.\n\n- **BMIHMS Hospitality Scholarship:** The **Three Pillars Blue Mountains International Hotel Management School Hospitality Scholarship** offers **10%–50% off** tuition across the entire course for new undergraduate and postgraduate Hotel Management students at BMIHMS (rolling per intake).\n- **Partner & Pathway Scholarships:** Published full-course discounts for new students progressing from recognised partner institutions include **Ironwood Pathway** (20% off, all faculties, UG/PG), **Pearl Pathway** (30% off, all faculties, UG/PG), and **Kings College Malaysia** (45% off, undergraduate Business).\n- **Application fee & 2027 intakes:** Torrens charges **no administration or application fees** for direct domestic or international applications. Four main 2027 intakes begin on **15 February**, **31 May**, **13 September**, and **1 November 2027** (select courses only), with international students required to finalise enrolment one calendar day before the study-period start date.\n\nThis guide provides general educational guidance, not Australian financial or migration advice — confirm active scholarship terms, combination rules, and Subclass 500 student visa conditions directly on torrens.edu.au.',
        sourceUrls: [
          'https://www.torrens.edu.au/how-to-apply/fees-scholarships/scholarships/international-scholarships',
          'https://www.torrens.edu.au/how-to-apply/fees-scholarships/tuition-fees',
          'https://www.torrens.edu.au/how-to-apply/key-dates',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the Torrens University Family Scholarship cover the Bachelor of Nursing?',
        answerEn:
          'No. Torrens University Australia states that its 35% Family Scholarship for 2027 (and 2028 packaged-English) international entrants applies across all faculties except where the family member is enrolling in the Bachelor of Nursing.',
      },
      {
        questionEn: 'Are Torrens University international scholarships applied for one term or the full course?',
        answerEn:
          'Torrens University Australia lists the scholarship duration for its Motivational (up to 25%), Family (35%), PEPEA (50%), Three Pillars BMIHMS (10%–50%), and named Partner & Pathway scholarships as the entire course, subject to official terms and conditions.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedGuideSlugs: ['torrens-university-australia-admission-guide'],
    relatedCollegeSlugs: ['torrens-university-australia'],
    sources: [
      {
        label: 'Torrens University Australia — International Student Scholarships (Motivational, Family, PEPEA, BMIHMS & Offshore Online)',
        url: 'https://www.torrens.edu.au/how-to-apply/fees-scholarships/scholarships/international-scholarships',
      },
      {
        label: 'Torrens University Australia — Scholarships Hub',
        url: 'https://www.torrens.edu.au/how-to-apply/fees-scholarships/scholarships',
      },
      {
        label: 'Torrens University Australia — Tuition Fees & Zero Direct Application Fee Policy',
        url: 'https://www.torrens.edu.au/how-to-apply/fees-scholarships/tuition-fees',
      },
      {
        label: 'Torrens University Australia — 2027 Key Dates & Main Intakes',
        url: 'https://www.torrens.edu.au/how-to-apply/key-dates',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Torrens University Australia international scholarships 2027',
      'Torrens Motivational Family PEPEA Offshore Online BMIHMS scholarship',
    ],
  },

  // ── 4. Europe — Technical University of Munich (TUM) ────────────────────────
  {
    slug: 'tu-munich-non-eu-waiver-and-international-scholarships-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'TU Munich (TUM) Waiver & International Scholarships',
    descriptionEn:
      'Technical University of Munich (TUM) non-EU tuition waiver scholarships, Scholarship for International Students (EUR 500–1,800), and Deutschlandstipendium.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Technical University of Munich (TUM — Munich, Germany)' },
      { label: 'Non-EU tuition waiver', value: '2-semester tuition fee account waiver (merit or need; Winter Jan 1–May 31, Summer Nov 1–Jan 15)' },
      { label: 'International student aid', value: 'EUR 500–EUR 1,800/semester (Bavarian budget, max 36 months / 6 semesters; non-BAföG)' },
      { label: 'Deutschlandstipendium', value: 'EUR 300/month across German and international enrolled UG/PG students' },
    ],
    sections: [
      {
        headingEn: 'TUM non-EU tuition fee waiver scholarships (merit and financial need)',
        bodyEn:
          'For students from non-EU/EEA countries subject to international tuition fees, **Technical University of Munich (TUM)** administers dedicated **waiver scholarships**, exemptions, and hardship waivers that apply directly to the student’s tuition fee account (no direct cash payout).\n\n- **Waiver scholarship for high-achieving Master’s students (1st or 2nd semester):** Covers international tuition fees generally for **two semesters** (reapplication permitted) based on prior academic ranking at the degree-awarding institution. Applications run **1 January to 31 May** for the following winter semester (original ranking certificate due by **14 June** if postal verification is needed) and **1 November to 15 January** for the following summer semester (original document due by **29 January**).\n- **Ranking certificate verification:** Official ranking documents must state cohort rank/percentage and cohort size, verified via a valid online verification code, qualified electronic signature/seal, or original institutional ink stamp and handwritten signature (translations into German or English must be prepared by a sworn or officially certified translator).\n- **Financial-need waiver scholarships & statutory exemptions:** TUM also offers first-semester need-based waiver scholarships (Bachelor’s and Master’s), exemptions (such as joint degrees, leave of absence, or established domestic connection), and exceptional-circumstance hardship waivers (for example, child/family care or unpreventable financial hardship).',
        sourceUrls: [
          'https://www.tum.de/en/studies/fees/tuition/scholarships-and-waivers',
        ],
      },
      {
        headingEn: 'Scholarship for International Students, Deutschlandstipendium, and targeted TUM awards',
        bodyEn:
          'Enrolled students at TUM can also apply for recurring financial-aid and merit programmes funded by the Bavarian government, federal co-funding, and partner foundations.\n\n- **Scholarship for International Students of TUM (Bavarian government budget):** Provides one-time financial aid of **EUR 500 to EUR 1,800 per semester** (reapplicable each semester up to a **36-month / 6-semester** maximum) for enrolled students who are not eligible for BAföG under Section 8 BAföG, are at least in their **3rd Bachelor’s semester** or **2nd Master’s semester** (1st Master’s semester if they completed a TUM Bachelor’s), demonstrate good academic performance and financial need (any tuition waiver counts as income), and will not submit their thesis before 30 June (summer) or 31 December (winter). Online application windows usually open at the beginning of October (winter) and beginning of April (summer), with exact dates announced per term; supplementary TUMonline grade reports and two TUM lecturer recommendation letters may be submitted by **15 November** (winter) and **15 May** (summer), and disbursement requires a German bank account and German tax ID (Steuer-ID).\n- **Deutschlandstipendium at TUM:** Pays **EUR 300 per month** to enrolled undergraduate and graduate students holding German or foreign entrance certificates based on academic achievement, personal responsibility, and social engagement.\n- **Additional TUM-listed awards:** TUM also lists the **Linde / MDSI Master’s Scholarship** (**EUR 1,000/month** up to 12 months for specified AI and Data Science Master’s programmes), **Loschge Scholarship** (up to **EUR 550/month** in thermal engineering), **Oskar Karl Forster** book/material grants (EUR 100–500) and dissertation printing grants (EUR 100–400 for magna cum laude or higher), and **Leonhard Lorenz Foundation** doctoral/postdoctoral grants.\n\nThis guide provides general educational guidance, not German financial, tax, or immigration advice — confirm active deadlines, BAföG rules, and residence-permit requirements directly on tum.de.',
        sourceUrls: [
          'https://www.tum.de/en/studies/fees-and-financial-aid/scholarships/tum-scholarships/scholarship-for-international-students-of-tum',
          'https://www.tum.de/en/studies/fees-and-financial-aid/scholarships/tum-scholarships',
          'https://www.tum.de/en/studies/fees-and-financial-aid/scholarships/tum-scholarships/deutschlandstipendium',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When do TUM non-EU Master’s merit tuition waiver scholarship applications close?',
        answerEn:
          'TUM states that applications for the high-achieving Master’s tuition waiver scholarship run from 1 January to 31 May for the following winter semester (original postal ranking certificate due 14 June where required) and 1 November to 15 January for the following summer semester (original document due 29 January).',
      },
      {
        questionEn: 'Can first-semester international students apply for the Bavarian-funded Scholarship for International Students of TUM?',
        answerEn:
          'Only if they completed their Bachelor’s degree at TUM and are entering their 1st Master’s semester. Otherwise, applicants must be at least in their 3rd Bachelor’s semester or 2nd Master’s semester and ineligible for BAföG under Section 8 BAföG.',
      },
    ],
    relatedExamSlugs: ['testdaf', 'ielts', 'toefl'],
    relatedGuideSlugs: ['how-to-get-admission-in-tu-munich'],
    relatedCollegeSlugs: ['tu-munich'],
    sources: [
      {
        label: 'TUM — Waiver Scholarships, Exemptions, and Waivers for Non-EU International Students',
        url: 'https://www.tum.de/en/studies/fees/tuition/scholarships-and-waivers',
      },
      {
        label: 'TUM — Scholarship for International Students of TUM (EUR 500–1,800/Semester, Bavarian Budget)',
        url: 'https://www.tum.de/en/studies/fees-and-financial-aid/scholarships/tum-scholarships/scholarship-for-international-students-of-tum',
      },
      {
        label: 'TUM — TUM Scholarships Overview (Deutschlandstipendium, Linde/MDSI, Loschge & Forster)',
        url: 'https://www.tum.de/en/studies/fees-and-financial-aid/scholarships/tum-scholarships',
      },
      {
        label: 'TUM — Deutschlandstipendium at TUM (EUR 300/Month)',
        url: 'https://www.tum.de/en/studies/fees-and-financial-aid/scholarships/tum-scholarships/deutschlandstipendium',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'TU Munich TUM non EU tuition waiver scholarship deadlines',
      'TUM Scholarship for International Students Deutschlandstipendium',
    ],
  },

  // ── 5. Middle East — Hamad Bin Khalifa University (HBKU) ────────────────────
  {
    slug: 'hbku-graduate-tuition-waivers-and-stipends-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'HBKU Graduate Tuition Waivers & RA/TA Stipends Guide',
    descriptionEn:
      'Hamad Bin Khalifa University (HBKU) graduate tuition waivers (60%–100%), QAR 48,000–132,000 annual RA/TA stipends, work rules, and 2027 deadlines.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Hamad Bin Khalifa University (HBKU — Education City, Doha, Qatar)' },
      { label: 'Tuition waivers', value: '100% PhD (STEM, Humanities, Law); 75% STEM MS; 60% SHAPE MS/MA & J.D.' },
      { label: 'Annual RA/TA stipends', value: 'PhD QAR 60,000–132,000/yr (45 mo); Master’s QAR 48,000–108,000/yr (21 mo)' },
      { label: '2027 graduate cutoffs', value: 'International 1 Feb 2027; Qatari & resident funding 15 Mar 2027 (no separate form)' },
    ],
    sections: [
      {
        headingEn: 'Standardized graduate tuition waiver rates across HBKU colleges',
        bodyEn:
          '**Hamad Bin Khalifa University (HBKU)** in Education City, Doha, publishes standardized graduate tuition waiver schedules for HBKU-sponsored full-time graduate students on a competitive merit or financial-need basis subject to fund availability (students are evaluated during admission with **no separate scholarship form**).\n\n- **Doctoral (PhD and S.J.D.) waivers:** **100% tuition waiver** for PhD STEM programmes (College of Science and Engineering and College of Health and Life Sciences; published tuition QAR 4,000 per credit hour) and **100% tuition waiver** for PhD Humanities/Social Sciences and S.J.D. Law programmes (published tuition QAR 2,500 per credit hour).\n- **Master’s and J.D. waivers:** **75% tuition waiver** for STEM MS programmes (College of Science and Engineering and College of Health and Life Sciences; QAR 4,000 per credit hour) and **60% tuition waiver** for SHAPE MS/MA programmes (College of Humanities and Social Sciences and College of Public Policy) and **J.D.** programmes (College of Law; QAR 2,500 per credit hour).\n- **Non-waived & self-sponsored rates:** **LL.M.** programmes (QAR 2,000/credit), **MS Economics** at the School of Economics and Management (QAR 2,500/credit), and **Certificate** programmes (QAR 2,000/credit) carry a **0%** HBKU waiver; self-sponsored graduate students may qualify only for a need-based discounted rate of **QAR 2,000 per credit hour**. Externally sponsored students follow their sponsor’s terms; undergraduate financial aid is handled separately via Education City financial aid (fao@qf.org.qa).',
        sourceUrls: [
          'https://www.hbku.edu.qa/en/scholarship',
          'https://www.hbku.edu.qa/en/tuition-fees',
        ],
      },
      {
        headingEn: 'Monthly and annual RA/TA stipends, work conditions, and 2027 deadlines',
        bodyEn:
          'Selected full-time graduate students serving as Research Assistants (RAs) and/or Teaching Assistants (TAs) receive fixed stipends alongside their tuition waiver, reviewed annually based on academic progress and fund availability.\n\n- **Doctoral stipends (45-month duration):** Qatari PhD **QAR 11,000/month** (**QAR 132,000/year**); International PhD **QAR 9,000/month** (**QAR 108,000/year**); Local PhD **QAR 5,000/month** (**QAR 60,000/year**; local stipends are limited).\n- **Master’s stipends (21-month duration):** Qatari Master’s **QAR 9,000/month** (**QAR 108,000/year**); International Master’s **QAR 7,000/month** (**QAR 84,000/year**); Local Master’s **QAR 4,000/month** (**QAR 48,000/year**).\n- **Work, housing & travel conditions:** Stipend holders serve **10 hours/week** as RAs with their primary supervisor (capped at **20 total work hours/week**, with optional TA duties up to 10 hours/week at **QAR 50/hour** or Student Employment Program up to 10 hours/week). Full-time workers and part-time workers exceeding **40%** of full-time hours are ineligible for stipends. Housing and meal plans are paid by the student from their stipend or personal funds (stipends do not vary by marital status or dependents); international students receive **one round-trip airfare** during candidature (inbound at start and outbound at graduation).\n- **2027 deadlines:** Graduate admission opened 1 October 2026, closing **1 February 2027** for international applicants and **15 March 2027** for Qatari and resident applicants seeking funding.\n\nThis guide provides general educational guidance, not Qatari financial or immigration advice — confirm active waiver policies and Qatari student-visa steps directly on hbku.edu.qa.',
        sourceUrls: [
          'https://www.hbku.edu.qa/en/scholarship',
          'https://www.hbku.edu.qa/en/graduate-admissions',
          'https://www.hbku.edu.qa/en/admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are HBKU graduate scholarships automatically guaranteed upon admission?',
        answerEn:
          'No. HBKU states that no separate scholarship application is required (candidates are evaluated during admission), but tuition waivers and stipends are not guaranteed — they are awarded on a merit or financial-need basis subject to fund availability and reviewed annually.',
      },
      {
        questionEn: 'Does the HBKU stipend include free housing or meal plans?',
        answerEn:
          'No. HBKU states that students pay for Qatar Foundation dormitory or external housing and meals out of their monthly stipend or personal funds, though international stipend students receive a single round-trip airfare (one inbound ticket at programme start and one outbound ticket upon graduation).',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'gre'],
    relatedGuideSlugs: ['how-to-get-admission-in-hamad-bin-khalifa-university'],
    relatedCollegeSlugs: ['hamad-bin-khalifa-university'],
    sources: [
      {
        label: 'HBKU — Scholarship Guidelines for Graduate Programs (Tuition Waivers, Stipends & RA/TA Conditions)',
        url: 'https://www.hbku.edu.qa/en/scholarship',
      },
      {
        label: 'HBKU — Tuition Fees Schedule (Per-Credit & Programme QAR Rates)',
        url: 'https://www.hbku.edu.qa/en/tuition-fees',
      },
      {
        label: 'HBKU — Graduate Admissions (2027 International & Funding Deadlines)',
        url: 'https://www.hbku.edu.qa/en/graduate-admissions',
      },
      {
        label: 'HBKU — Admissions Overview & Important Dates',
        url: 'https://www.hbku.edu.qa/en/admissions',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'HBKU graduate scholarship QAR stipend tuition waiver 2027',
      'Hamad Bin Khalifa University PhD Masters RA TA funding Doha',
    ],
  },

  // ── 6. Russia & CIS — Kazan State Medical University ────────────────────────
  {
    slug: 'kazan-state-medical-university-state-scholarships-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'Kazan State Medical University State Scholarships Guide',
    descriptionEn:
      'Kazan State Medical University Scholarship Regulation (SMK DP 07-20-25): state academic, PGAS (1.0–1.8x), social, postgraduate, and named stipends.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Kazan State Medical University (Kazan, Republic of Tatarstan, Russia)' },
      { label: 'Governing regulation', value: 'Scholarship Regulation SMK DP 07-20-25 (version 8.3, signed March 2026)' },
      { label: 'Core state stipends', value: 'State Academic, Enhanced PGAS (<= 10% cap, 1.0–1.8x), State Social, Residency & PhD' },
      { label: 'Foreign budget students', value: 'Foreign citizens and stateless persons on federal budget places qualify for PGAS' },
    ],
    sections: [
      {
        headingEn: 'State Academic, Postgraduate/Residency, and Enhanced (PGAS) stipends',
        bodyEn:
          'Under **Kazan State Medical University’s** published Scholarship Regulation (**SMK DP 07-20-25**, version 8.3, signed March 2026) and federal disclosures on kazangmu.ru/sveden/grants/, monthly stipends are paid to full-time students, clinical residents (ordinatory), and doctoral candidates (aspiranty) enrolled on federal budget-funded seats.\n\n- **State Academic & Postgraduate/Residency Stipends:** All first-year full-time federal-budget students, residents, and PhD candidates receive the base stipend from the start of the academic year through the end of their first interim examination session. Thereafter, stipends are awarded at least twice per year following each interim assessment to students with **no “satisfactory” (grade 3) marks** and **no academic arrears**. Students who transfer from fee-paying to budget-funded seats qualify from the effective transfer date under the same academic rules.\n- **Enhanced State Academic Scholarship (PGAS):** Awarded competitively within one month after each interim assessment by the University Scholarship Commission to full-time federal-budget higher-education students (Specialist, Bachelor’s, and Master’s) — **explicitly including foreign citizens and stateless persons** — who hold no satisfactory grades or arrears and achieve distinctions in one to five domains: academic, scientific research, public/community, cultural-creative, or sports.\n- **PGAS quota & formula:** PGAS recipients may not exceed **10%** of all students receiving the State Academic Scholarship. The total monthly PGAS equals the federal baseline norm plus the Commission’s base PGAS multiplied by an activity-domain coefficient: **1.0** (1 domain), **1.2** (2 domains), **1.4** (3 domains), **1.6** (4 domains), or **1.8** (5 domains).',
        sourceUrls: [
          'https://kazangmu.ru/sveden/files/vib/O_stipendialynom_obespechenii_i_drugix_formax_materialynoi_podderghki_obuchayuschixsya.pdf',
          'https://kazangmu.ru/sveden/grants/',
        ],
      },
      {
        headingEn: 'State Social, Government of Russia, and University Named Scholarships',
        bodyEn:
          'Beyond core academic stipends, Kazan State Medical University administers social-support, national priority-specialty, and university named stipends governed by federal resolutions (including RF Government Resolution No. 1390) and internal university bylaws.\n\n- **State Social Scholarship & Enhanced Years 1–2 Tier:** Paid to full-time federal-budget students belonging to eligible social-assistance categories (including orphans and students without parental care, students with Group I/II or childhood disabilities, and students receiving state social assistance). First- and second-year Bachelor’s and Specialist students who qualify for the social stipend (or are under age 20 with a single parent holding a Group I disability) and earn only “good” and “excellent” grades qualify for the enhanced academic/social tier.\n- **Russian Presidential & Government Scholarships:** Competitive national scholarships nominated by the Academic Council (from Year 3 in higher education or Year 2 in secondary vocational programmes) for outstanding academic and research performance or priority modernization specialties listed in Regulation SMK DP 07-20-25 — including vocational **Pharmacy** and **Nursing**, and Specialist degrees in **Medical Biochemistry**, **Medical Biophysics**, and **Pharmacy**.\n- **Kazan SMU Named Scholarships:** University named scholarships recognize academic, scientific, creative, sports, and community achievements for full-time Specialist students in **Years 3–6** and Bachelor’s students in **Years 2–4**.\n\nThis guide provides general educational guidance, not Russian legal, financial, or immigration advice — confirm active monthly RUB orders, budget-quota rules, and visa requirements directly on kazangmu.ru.',
        sourceUrls: [
          'https://kazangmu.ru/sveden/grants/',
          'https://kazangmu.ru/sveden/files/vib/O_stipendialynom_obespechenii_i_drugix_formax_materialynoi_podderghki_obuchayuschixsya.pdf',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students at Kazan State Medical University receive the Enhanced State Academic Scholarship (PGAS)?',
        answerEn:
          'Yes, if they study full-time on a federal budget-funded seat. Section 4.1 of Regulation SMK DP 07-20-25 explicitly includes foreign citizens and stateless persons studying full-time on federal budget places in Specialist, Bachelor’s, and Master’s programmes, subject to having no satisfactory grades, no academic arrears, and winning the Scholarship Commission competition within the 10% cap.',
      },
      {
        questionEn: 'Which Kazan State Medical University specialties qualify for Russian Government priority-field scholarships?',
        answerEn:
          'Section 6.1 of Regulation SMK DP 07-20-25 lists Pharmacy and Nursing (secondary vocational education) and Medical Biochemistry, Medical Biophysics, and Pharmacy (Specialist higher education) as priority modernization specialties alongside general academic and scientific excellence nominations.',
      },
    ],
    relatedExamSlugs: ['ege-russia', 'torfl'],
    relatedGuideSlugs: ['kazan-state-medical-university-admission-guide'],
    relatedCollegeSlugs: ['kazan-state-medical-university'],
    sources: [
      {
        label: 'Kazan State Medical University — Scholarships & Student Support Disclosures (sveden/grants)',
        url: 'https://kazangmu.ru/sveden/grants/',
      },
      {
        label: 'Kazan State Medical University — Regulation SMK DP 07-20-25 on Stipends & Material Support (Version 8.3, PDF)',
        url: 'https://kazangmu.ru/sveden/files/vib/O_stipendialynom_obespechenii_i_drugix_formax_materialynoi_podderghki_obuchayuschixsya.pdf',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Kazan State Medical University scholarships PGAS SMK DP 07-20-25',
      'Kazan SMU state academic social residency stipends Russia',
    ],
  },

  // ── 7. USA — Worcester Polytechnic Institute (WPI) ──────────────────────────
  {
    slug: 'wpi-merit-based-scholarships-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'WPI Merit-Based Scholarships & Great Minds Guide',
    descriptionEn:
      'Worcester Polytechnic Institute (WPI) merit scholarships: Presidential (IB 40+ min USD 25,000), Great Minds, NCSSS (USD 60,000), BizTech, and Robotics.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Worcester Polytechnic Institute (WPI — Worcester, Massachusetts, USA)' },
      { label: 'Presidential & IB floor', value: 'Automatic 4-year merit award; IB Diploma score 40+ guaranteed min USD 25,000' },
      { label: 'Named STEM & Transfer', value: 'NCSSS USD 60,000 (USD 15,000/yr); BizTech & Robotics USD 10,000–25,000; Transfer Partner min USD 20,000/yr' },
      { label: '2026–27 UG tuition', value: 'USD 63,936 tuition / USD 65,438 tuition & fees (COA USD 87,570 on-campus)' },
    ],
    sections: [
      {
        headingEn: 'Automatic Presidential, Great Minds, and Transfer Merit Scholarships',
        bodyEn:
          '**Worcester Polytechnic Institute (WPI)** automatically evaluates both first-year and transfer applicants for merit-based scholarships upon admission — **no separate scholarship application** is required except for the **WPI FIRST, VEX, and REC Foundation Drone Program** robotics awards.\n\n- **WPI Presidential Scholarship:** Renewable for **four years** based on high-school academic performance, recommendations, leadership, extracurricular involvement, and community service. Admitted **IB Diploma** graduates with a diploma score of **40 or greater** are guaranteed an academic merit-based Presidential Scholarship worth a **minimum of USD 25,000** (and admitted Early Decision I entrants receive a published minimum USD 25,000 annual scholarship on WPI’s undergraduate application page).\n- **Great Minds Scholars Program:** A WPI initiative designed to meet the **full demonstrated financial need**, up to the cost of tuition and fees, of selected **Pell-eligible** students who are the first in their families to attend college in the United States.\n- **Transfer Merit & Partner Scholarships:** Admitted transfers are automatically reviewed for the **WPI Transfer Academic Merit Scholarship** (renewable up to four years and combinable with specialty merit awards). Transfers admitted from partner institutions receive the guaranteed **WPI Transfer Partner Student Scholarship** worth a **minimum of USD 20,000 per year** for up to four years (notify transfer@wpi.edu / submit by transfer deadline), and **Phi Theta Kappa** scholars receive an automatic **USD 10,000 per year** on top of academic merit scholarships (prior to enrollment notification; excludes part-time students and prior bachelor’s holders).',
        sourceUrls: [
          'https://www.wpi.edu/admissions/tuition-aid/types-of-aid/scholarships-grants/wpi-merit',
          'https://www.wpi.edu/admissions/undergraduate/apply',
        ],
      },
      {
        headingEn: 'Specialty STEM, NCSSS, Regional, and Robotics Scholarships plus 2026–27 costs',
        bodyEn:
          'WPI pairs general merit review with major-linked, STEM-network, regional, and robotics scholarships across its project-based engineering, computing, science, and business programmes.\n\n- **NCSSS Scholarship Program:** First-year applicants from participating **National Consortium of Specialized STEM Schools** schools are automatically considered for awards valued at **USD 60,000** (**USD 15,000 per year** for up to four years), selected on a rolling basis from January to April.\n- **BizTech Emerging Leaders & Robotics Engineering Scholars:** Automatic consideration for applicants declaring eligible business/fintech/industrial/management engineering majors (**BizTech**) or **Robotics Engineering**, typically awarding **USD 10,000 to USD 25,000** renewable for four years alongside faculty-project and paid-research opportunities. Automatic major-based consideration also covers the **Biology & Biotechnology**, **Chemical Engineering (CHESP)**, and **Chemistry & Biochemistry** Scholars Programs.\n- **Regional & Robotics Competition Scholarships:** Limited **Regional Scholarships** consider first-year students from high schools in California, DC, Florida, Illinois, Maryland, New Jersey, New York, Oregon, Virginia, Texas, and Washington. Separate applications are required for **FIRST**, **VEX V5**, and **REC Foundation Drone Program** scholarships (applicants need not major in robotics engineering).\n- **2026–27 annual cost context:** WPI publishes 2026–27 first-year undergraduate tuition at **USD 63,936**, total tuition and mandatory fees at **USD 65,438**, and total on-campus/off-campus budgeted Cost of Attendance at **USD 87,570** (commuting **USD 78,358**; mandatory health insurance **USD 2,945** if uninsured).\n\nThis guide provides general educational guidance, not U.S. financial-aid, tax, or immigration advice — confirm active merit policies, FAFSA/CSS Profile rules, and renewal terms directly on wpi.edu.',
        sourceUrls: [
          'https://www.wpi.edu/admissions/tuition-aid/types-of-aid/scholarships-grants/wpi-merit',
          'https://www.wpi.edu/admissions/tuition-aid/types-of-aid/scholarships-grants',
          'https://www.wpi.edu/admissions/tuition-aid/cost-attendance',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which WPI merit scholarships require a separate application?',
        answerEn:
          'WPI states that first-year and transfer applicants are automatically considered for Presidential, Transfer Merit, NCSSS, BizTech, Robotics Engineering, Biology/Chemistry/Chemical Engineering Scholars, Regional, and Phi Theta Kappa scholarships — only the FIRST, VEX V5, and REC Foundation Drone Program robotics scholarships require separate applications.',
      },
      {
        questionEn: 'What minimum merit scholarship does WPI guarantee for IB Diploma scores of 40 or higher?',
        answerEn:
          'WPI states that IB Diploma graduates with a diploma score of 40 or greater who are admitted to WPI are guaranteed an academic merit-based Presidential Scholarship worth a minimum of USD 25,000.',
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedGuideSlugs: ['worcester-polytechnic-institute-admission-guide'],
    relatedCollegeSlugs: ['worcester-polytechnic-institute'],
    sources: [
      {
        label: 'WPI — WPI Merit-Based Scholarships (Presidential, Great Minds, NCSSS, BizTech, Robotics, PTK & Transfer Partner)',
        url: 'https://www.wpi.edu/admissions/tuition-aid/types-of-aid/scholarships-grants/wpi-merit',
      },
      {
        label: 'WPI — Scholarships & Grants Hub',
        url: 'https://www.wpi.edu/admissions/tuition-aid/types-of-aid/scholarships-grants',
      },
      {
        label: 'WPI — 2026–2027 Cost of Attendance (Undergraduate & Graduate Tuition)',
        url: 'https://www.wpi.edu/admissions/tuition-aid/cost-attendance',
      },
      {
        label: 'WPI — How to Apply as a First-Year Student (Early Decision I Minimum USD 25,000)',
        url: 'https://www.wpi.edu/admissions/undergraduate/apply',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'WPI merit scholarships Presidential IB 40 Great Minds NCSSS',
      'Worcester Polytechnic Institute scholarships 2026 2027 tuition',
    ],
  },

  // ── 8. East & SE Asia — Institute of Science Tokyo ──────────────────────────
  {
    slug: 'science-tokyo-international-undergraduate-and-tsubame-scholarships-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'Science Tokyo International & Tsubame Scholarships',
    descriptionEn:
      'Science Tokyo Scholarship for Outstanding International Undergraduates (JPY 635,400 / 317,700) and Tsubame Doctoral Scholarship (JPY 480,000–635,400).',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Institute of Science Tokyo (Science Tokyo — Tokyo, Japan)' },
      { label: 'Intl UG Scholarship', value: 'Best JPY 635,400/yr (full tuition equiv.) or Outstanding JPY 317,700/yr (half tuition)' },
      { label: 'Tsubame Doctoral', value: 'JPY 480,000/yr standard (Years 1–3) or JPY 635,400/yr special (~20% of Years 2–3)' },
      { label: 'Standard annual tuition', value: 'JPY 635,400/year (Bachelor’s, Master’s & Doctoral; Admission Fee JPY 282,000)' },
    ],
    sections: [
      {
        headingEn: 'Scholarship for Outstanding International Undergraduates (Science & Engineering)',
        bodyEn:
          '**Institute of Science Tokyo (Science Tokyo)** — formed in October 2024 from the merger of Tokyo Institute of Technology and Tokyo Medical and Dental University — awards the **Scholarship for Outstanding International Undergraduates (science and engineering only)** in lieu of undergraduate tuition fee exemptions.\n\n- **Annual award amounts:** **Best Performance Award** pays **JPY 635,400/year** (JPY 317,700 Spring + JPY 317,700 Fall, equivalent to full standard annual tuition); **Outstanding Performance Award** pays **JPY 317,700/year** (JPY 158,850 per semester, equivalent to half standard annual tuition).\n- **Eligibility & residency exclusions:** Open to privately funded non-Japanese undergraduate students enrolled in science and engineering after April 2020 within standard study duration who do not hold government sponsorship or another tuition-equivalent scholarship. Foreign residents holding Permanent Resident, Special Permanent Resident, Long-Term Resident (intending permanent residence), or Japanese/PR Spouse status are ineligible because they fall under Japan’s domestic higher-education support system (Dependent status holders should consult the Student Support Division).\n- **Selection, GPA rule & tuition postponement:** New AY 2026 entrants are reviewed on entrance exam performance, and continuing students on prior-year academic performance; **if Spring semester GPA falls below 3.0, Fall disbursement is suspended**. Applications open annually in early April (AY 2026 window: **7–17 April 2026, 3:00 p.m.** online with no pre-prepared documents), granting **tuition payment postponement** until results release (generally June for Spring and November for Fall).',
        sourceUrls: [
          'https://students.isct.ac.jp/en/012/tuition-and-scholarship/outstanding',
          'https://www.titech.ac.jp/english/student/students/tuition/tuition',
        ],
      },
      {
        headingEn: 'Tsubame Scholarship for Doctoral Students and Science Tokyo tuition baseline',
        bodyEn:
          'At the doctoral level in science and engineering fields, Science Tokyo administers the **Tsubame Scholarship for Doctoral Students** across the standard **three-year** doctoral duration (paid in two semi-annual installments scheduled for late August and late January).\n\n- **Annual doctoral stipend tiers:** **1st-year doctoral students** receive **JPY 480,000/year** (standard scholarship). **2nd- and 3rd-year doctoral students** receive **JPY 480,000/year** (standard) or **JPY 635,400/year** (special scholarship granted to approximately **20%** of Years 2–3 recipients for outstanding academic performance).\n- **Eligibility & exclusions:** Open to science and engineering doctoral students enrolled in or after April 2018 (and second-year master’s students expecting doctoral entry in April 2027 in the Fall 2026 round: student portal 9–20 November 2026, supervisor approval 9–25 November 2026 via Kyomu Web). **Excluded:** working adults earning regular employment/business income, students past standard duration, and recipients of non-stackable awards such as **JSPS Research Fellowship**, **MEXT Scholarship**, overseas government scholarships, or Science Tokyo Next-Generation Front-Runners / BOOST fellowships.\n- **Standard annual tuition baseline:** Published Science Tokyo science and engineering tuition is **JPY 635,400/year** (JPY 317,700 per semester; one-time Enrollment Fee **JPY 282,000**) across Bachelor’s, Master’s, and Doctoral programmes (Research Students: **JPY 356,400/year**).\n\nThis guide provides general educational guidance, not Japanese financial or immigration advice — confirm active application windows, medical/dental campus rules, and Student visa conditions directly on isct.ac.jp.',
        sourceUrls: [
          'https://www.titech.ac.jp/english/student-support/students/tuition/tsubame-scholarship',
          'https://www.titech.ac.jp/english/student/students/tuition/tuition',
          'https://students.isct.ac.jp/en/012/tuition-and-scholarship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What GPA is required to keep Science Tokyo’s Scholarship for Outstanding International Undergraduates in Fall?',
        answerEn:
          'Science Tokyo states that the scholarship is granted for one year (April–March), but if a recipient’s Spring semester GPA falls below 3.0, the scholarship is suspended for the Fall semester.',
      },
      {
        questionEn: 'Can MEXT or JSPS scholars also hold the Tsubame Scholarship for Doctoral Students?',
        answerEn:
          'No. Science Tokyo excludes recipients of programmes that prohibit concurrent funding — specifically naming JSPS Research Fellowships, MEXT Scholarships, overseas government scholarships, and Science Tokyo Front-Runners and BOOST doctoral programmes — as well as working adults with regular company or business income.',
      },
    ],
    relatedExamSlugs: ['eju', 'toefl', 'ielts'],
    relatedGuideSlugs: ['institute-of-science-tokyo-admission-guide'],
    relatedCollegeSlugs: ['institute-of-science-tokyo'],
    sources: [
      {
        label: 'Institute of Science Tokyo — Scholarship for Outstanding International Undergraduates (JPY 635,400 / 317,700)',
        url: 'https://students.isct.ac.jp/en/012/tuition-and-scholarship/outstanding',
      },
      {
        label: 'Science Tokyo (formerly Tokyo Tech) — Tsubame Scholarship for Doctoral Students (JPY 480,000 / 635,400)',
        url: 'https://www.titech.ac.jp/english/student-support/students/tuition/tsubame-scholarship',
      },
      {
        label: 'Science Tokyo (formerly Tokyo Tech) — Amount and Payment of Tuition and Other Fees (JPY 635,400/Year)',
        url: 'https://www.titech.ac.jp/english/student/students/tuition/tuition',
      },
      {
        label: 'Institute of Science Tokyo — Tuition and Scholarships Hub',
        url: 'https://students.isct.ac.jp/en/012/tuition-and-scholarship',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Institute of Science Tokyo international undergraduate scholarship JPY 635400',
      'Science Tokyo Tsubame Doctoral Scholarship JPY 480000 635400',
    ],
  },

  // ── 9. India — Indian Institute of Technology Roorkee (IIT Roorkee) ─────────
  {
    slug: 'iit-roorkee-mcm-and-tuition-fee-waiver-scholarships-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'IIT Roorkee MCM, Tuition Waiver & James Thomason Guide',
    descriptionEn:
      'IIT Roorkee Merit-Cum-Means (MCM) Scholarship, AY 2026–27 Full & 2/3 Tuition Fee Waiver, and James Thomason Scholarship (JEE Advanced AIR up to 250).',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & office', value: 'IIT Roorkee — Senate Committee for Scholarships and Prizes (SCSP)' },
      { label: 'MCM Scholarship', value: 'INR 1,000/month x 10 months + remaining UG tuition refund (<= 25% class strength)' },
      { label: 'AY 2026–27 Fee Waiver', value: 'Full waiver (< INR 1,00,000/yr) or 2/3 waiver (INR 1,00,000–5,00,000/yr gross income)' },
      { label: 'James Thomason', value: 'Merit scholarship for JEE (Advanced) entrants with All India Rank (AIR) up to 250' },
    ],
    sections: [
      {
        headingEn: 'Merit-Cum-Means (MCM) Scholarship rules, stipend, and mandatory ITR documents',
        bodyEn:
          '**IIT Roorkee’s Senate Committee for Scholarships and Prizes (SCSP)** administers the **Merit-Cum-Means (MCM) Scholarship** for **General, General (EWS), and OBC** category students in **B.Tech., B.Arch., Integrated Dual Degree (IDD), Integrated Master of Technology (IMT), Integrated Master of Science (IMS), and BS-MS** programmes admitted through **JEE (Advanced)**, as well as **M.Sc.** programmes admitted through **JAM**.\n\n- **Award benefit & duration cap:** Eligible undergraduate students receive a minimum of **INR 1,000 per month for 10 months per academic year** alongside a **refund of the remaining tuition fee**; M.Sc. students receive a minimum of **INR 1,000 per month for 10 months per academic year**. Coverage runs for the normal programme duration (capped at the **4th year** for dual-degree programmes) and is limited to **up to 25% of actual class strength**.\n- **Income, merit & conduct eligibility:** Gross annual parental/guardian income (before tax deductions or exemptions) must **not exceed INR 5,00,000**. Continuing students must hold a **CGPA and YGPA of 7.00 or above** (fresh first-year entrants are ranked by JEE Advanced rank), have cleared all registered courses, have no unfair-means/indiscipline penalty, and hold **no other scholarship or freeship**.\n- **Selection & mandatory documents:** SCSP notifies eligible lists on **channel-i**. Mandatory uploads via Google Form include PAN cards and Aadhaar cards of parents/guardian, current assessment-year **Income Tax Return (ITR)** pages (1st page, Gross Total Income page, and ITR-V acknowledgement combined in one PDF), and a signed student-and-parent declaration.',
        sourceUrls: [
          'https://iitr.ac.in/Careers/static/SCSP/MCM.pdf',
          'https://iitr.ac.in/Careers/static/SCSP/Merit_Cum_Means_Scholarship_Eligibility_criteria_for_first_year_students.pdf',
          'https://iitr.ac.in/SCSP/Scholarships/Scholarship.html',
          'https://iitr.ac.in/SCSP/Schemes/TUITION%20FEE%20WAIVER%20SCHEME.html',
        ],
      },
      {
        headingEn: 'AY 2026–27 Tuition Fee Waiver Scheme and James Thomason Scholarship',
        bodyEn:
          'Alongside MCM, IIT Roorkee publishes dedicated income-tiered undergraduate tuition fee waivers and a top-rank entrance merit scholarship administered through the SCSP office.\n\n- **Tuition Fee Waiver Scheme (Academic Year 2026–27):** Open to General, General (EWS), and OBC students in B.Tech., B.Arch., IDD, IMT, IMS, and BS-MS programmes admitted via JEE (Advanced) during normal programme duration (up to the **4th year** for dual-degree programmes). **Full Tuition Fee Waiver** applies where gross annual parental/guardian income (Gross Total Income before income-tax deductions/exemptions, per 72nd Senate Meeting item 72.9) is **less than INR 1,00,000**; **2/3 Tuition Fee Waiver** applies where gross annual family income lies between **INR 1,00,000 and INR 5,00,000** during AY 2026–27. The same PAN, Aadhaar, combined 3-page ITR PDF, and signed declaration rules apply, and students cannot hold a similar scheme from another source.\n- **James Thomason Scholarship:** Merit scholarship for B.Tech., B.Arch., IDD, IMT, IMS, and BS-MS students admitted via JEE (Advanced) who achieved a recent **JEE (Advanced) All India Rank (AIR) up to 250**, verified and notified by the SCSP office (subject to holding no similar external scheme).\n- **Additional First-Year Award:** SCSP’s Institute Scholarship portal also lists the **Dr. S.K. Goel and Mrs. Kusum Goel Scholarship** for General and OBC B.Tech. first-year students with annual family income between **INR 5.0 lakh and INR 6.0 lakh**.\n\nThis guide provides general educational guidance, not Indian financial or tax advice — confirm active AY 2026–27 SCSP circulars, ITR verification formats, and submission deadlines directly on iitr.ac.in.',
        sourceUrls: [
          'https://iitr.ac.in/SCSP/Schemes/TUITION%20FEE%20WAIVER%20SCHEME.html',
          'https://iitr.ac.in/Careers/static/SCSP/James_Thomason_Scholarship.pdf',
          'https://iitr.ac.in/SCSP/Scholarships/Scholarship.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the family income ceiling for IIT Roorkee’s MCM Scholarship and AY 2026–27 Tuition Fee Waiver?',
        answerEn:
          'IIT Roorkee’s SCSP guidelines specify a Gross Total Income ceiling (before any income-tax deductions or exemptions) of INR 5,00,000 per annum for both the MCM Scholarship and the 2/3 Tuition Fee Waiver, and below INR 1,00,000 per annum for the Full Tuition Fee Waiver.',
      },
      {
        questionEn: 'Who is eligible for the James Thomason Scholarship at IIT Roorkee?',
        answerEn:
          'Per SCSP’s James Thomason Scholarship instructions, B.Tech., B.Arch., IDD, IMT, IMS, and BS-MS students admitted through JEE (Advanced) with a recent JEE (Advanced) All India Rank (AIR) up to 250 are eligible, provided they do not hold a similar scheme from another source.',
      },
    ],
    relatedExamSlugs: ['jee-advanced', 'iit-jam'],
    relatedGuideSlugs: ['how-to-get-admission-in-iit-roorkee'],
    relatedCollegeSlugs: ['iit-roorkee'],
    sources: [
      {
        label: 'IIT Roorkee SCSP — Institute Scholarship / Financial Assistance Portal (MCM, James Thomason & Goel)',
        url: 'https://iitr.ac.in/SCSP/Scholarships/Scholarship.html',
      },
      {
        label: 'IIT Roorkee SCSP — Merit-Cum-Means (MCM) Scholarship Instructions (PDF)',
        url: 'https://iitr.ac.in/Careers/static/SCSP/MCM.pdf',
      },
      {
        label: 'IIT Roorkee SCSP — MCM Scholarship Eligibility Criteria for First-Year Students (PDF)',
        url: 'https://iitr.ac.in/Careers/static/SCSP/Merit_Cum_Means_Scholarship_Eligibility_criteria_for_first_year_students.pdf',
      },
      {
        label: 'IIT Roorkee SCSP — Tuition Fee Waiver Scheme for Academic Year 2026–27',
        url: 'https://iitr.ac.in/SCSP/Schemes/TUITION%20FEE%20WAIVER%20SCHEME.html',
      },
      {
        label: 'IIT Roorkee SCSP — James Thomason Scholarship Instructions (JEE Advanced AIR <= 250, PDF)',
        url: 'https://iitr.ac.in/Careers/static/SCSP/James_Thomason_Scholarship.pdf',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'IIT Roorkee MCM scholarship 2026 27 Tuition Fee Waiver Scheme',
      'IIT Roorkee James Thomason Scholarship JEE Advanced AIR 250 SCSP',
    ],
  },
];

const WAVE36A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-aberystwyth-university': [
    'aberystwyth-university-global-citizens-scholarship-guide',
  ],
  'concordia-university-admission-guide': [
    'concordia-university-undergraduate-excellence-awards-guide',
  ],
  'torrens-university-australia-admission-guide': [
    'torrens-university-australia-international-scholarships-guide',
  ],
  'how-to-get-admission-in-tu-munich': [
    'tu-munich-non-eu-waiver-and-international-scholarships-guide',
  ],
  'how-to-get-admission-in-hamad-bin-khalifa-university': [
    'hbku-graduate-tuition-waivers-and-stipends-guide',
  ],
  'kazan-state-medical-university-admission-guide': [
    'kazan-state-medical-university-state-scholarships-guide',
  ],
  'worcester-polytechnic-institute-admission-guide': [
    'wpi-merit-based-scholarships-guide',
  ],
  'institute-of-science-tokyo-admission-guide': [
    'science-tokyo-international-undergraduate-and-tsubame-scholarships-guide',
  ],
  'how-to-get-admission-in-iit-roorkee': [
    'iit-roorkee-mcm-and-tuition-fee-waiver-scholarships-guide',
  ],
};

export function applyWave36AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE36A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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
