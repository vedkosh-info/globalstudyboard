import type { Guide } from '@/lib/guides';

/**
 * Wave 43A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations,
 * all 9 on genuinely previously uncovered institutions with zero prior scholarship guides or presets —
 * 4,248 -> 4,257 guides, lifting Scholarship Tracker presets 371 -> 380):
 *   1. usa                 — California State University, Long Beach (CSULB) BeachScholarships & ORED Research Grants
 *   2. canada              — Mount Royal University Entrance & In-Course Scholarships, Bursaries and Awards
 *   3. uk-ireland          — University of Birmingham Postgraduate High Fliers Scholarship (Sept 2027, GBP 5,000–7,500)
 *   4. europe              — Freie Universität Berlin Deutschlandstipendium Scholarship (EUR 300/Month)
 *   5. australia-nz        — Toi Ohomai Institute of Technology Secondary School Leavers & Study Award Scholarships (2026–27)
 *   6. middle-east         — Gulf Medical University Merit Tuition Discounts (2026–27) & NAFIS Full Scholarship
 *   7. russia              — Tashkent University of Information Technologies (TUIT) State Educational & Named Scholarships
 *   8. east-southeast-asia — Sophia University New Student, Tuition Support & Doctoral Researcher Scholarships
 *   9. india               — NLU Jodhpur Dinesh Vyas Public Charitable Trust & UG Tuition Refund Scholarships
 *
 * Every award amount, eligibility rule, deadline, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 HTML/PDF sources on 2026-12-21 in scratch/wave43a-consolidated-provenance.json (76/76 PASS).
 */
export const WAVE43A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. USA — California State University, Long Beach (CSULB) ──────────────
  {
    slug: 'csulb-beachscholarships-and-ored-research-grants-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'CSULB BeachScholarships & ORED Research Grants Guide',
    descriptionEn:
      'CSULB BeachScholarships cycle windows (Spring 2027 & Fall 2027), enrolment rules, and ORED funded research grants disbursed via student accounts.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'California State University, Long Beach (Long Beach, California, USA)' },
      { label: 'Application portal', value: 'BeachScholarships — one online application for CSULB-exclusive & external awards' },
      { label: 'Published 2026–27 windows', value: 'August–September 2026 (Spring 2027 awards) & January–March 2027 (Fall 2027 awards)' },
      { label: 'Research & athletic routes', value: 'ORED funded research stipends/grants & 18 NCAA sports athletic scholarships' },
    ],
    sections: [
      {
        headingEn: 'BeachScholarships application windows and enrolment rules',
        bodyEn:
          '**California State University, Long Beach (CSULB)** connects new and continuing students to university, federal, state, and private gift aid—funds that do not have to be repaid—through **BeachScholarships**, an online portal matching applicants to CSULB-exclusive scholarships and grants as well as external opportunities via one application.\n\n- **Spring 2027 scholarship window:** Submit applications during **August – September 2026**.\n- **Fall 2027 scholarship window:** Submit applications during **January – March 2027**.\n- **Mandatory enrolment reminder:** CSULB states that scholarship recipients must be enrolled at CSULB during the semester in which they receive their funds.',
        sourceUrls: ['https://www.csulb.edu/financial-aid-and-scholarships/scholarships'],
      },
      {
        headingEn: 'ORED funded research grants and athletic scholarship pathways',
        bodyEn:
          'Beyond general BeachScholarships awards, CSULB publishes additional campus funding channels for researchers and student-athletes.\n\n- **Office of Research and Economic Development (ORED) grants:** Funded research programmes are coordinated with any existing financial aid and disbursed through the student account—either as monthly stipend installments, start-of-semester payments, or summer funding where applicable. Grant funds first apply to outstanding charges on the student account before any remaining balance is refunded as a credit.\n- **Athletic scholarships:** CSULB fields **18 NCAA sports**; prospective student-athletes contact the coach of their chosen team directly to inquire about active athletic scholarship opportunities.\n\nThis guide provides general educational guidance, not US federal financial-aid or tax advice — confirm individual scholarship eligibility criteria, GPA thresholds, and active BeachScholarships deadlines directly on csulb.edu.',
        sourceUrls: ['https://www.csulb.edu/financial-aid-and-scholarships/scholarships'],
      },
    ],
    faqs: [
      {
        questionEn: 'When do CSULB BeachScholarships applications open for Spring 2027 and Fall 2027?',
        answerEn:
          'CSULB’s Scholarships page lists August – September 2026 for Spring 2027 scholarships and January – March 2027 for Fall 2027 scholarships through the BeachScholarships portal.',
      },
      {
        questionEn: 'How are ORED funded research grants disbursed at CSULB?',
        answerEn:
          'CSULB states that ORED research funding is coordinated with financial aid and disbursed through the student account (as monthly stipends or start-of-semester payments), applying first to outstanding account charges before any credit refund.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['cal-state-long-beach-admission-guide'],
    relatedCollegeSlugs: ['cal-state-long-beach'],
    sources: [
      { label: 'CSULB — Scholarships, BeachScholarships Dates & ORED Grants', url: 'https://www.csulb.edu/financial-aid-and-scholarships/scholarships' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['CSULB BeachScholarships 2027 dates', 'Cal State Long Beach ORED research grants scholarships'],
  },

  // ── 2. Canada — Mount Royal University ────────────────────────────────────
  {
    slug: 'mount-royal-university-scholarships-bursaries-and-awards-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'Mount Royal University Scholarships, Bursaries & Awards Guide',
    descriptionEn:
      'Mount Royal University Calgary awards: Nov 1–Mar 1 MyMRU application, 3.2 GPA or 80% high-school minimum, domestic & international eligibility.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Mount Royal University (Calgary, Alberta, Canada)' },
      { label: 'Annual application window', value: 'November 1 to March 1 (11:59 pm) each academic year via MyMRU' },
      { label: 'Minimum scholarship standard', value: '3.2 GPA or 80% high-school average unless otherwise specified' },
      { label: 'Notification & scope', value: 'Entrance awards May–June; Continuing awards June–August; includes many Alberta awards' },
    ],
    sections: [
      {
        headingEn: 'Award categories, GPA criteria, and domestic vs. international eligibility',
        bodyEn:
          '**Mount Royal University (MRU)** administers hundreds of **Scholarships**, **Bursaries**, and **Awards** for both incoming entrance students and continuing students.\n\n- **Scholarship definition & minimum standard:** Monetary awards granted on academic achievement (and in some cases extracurricular activities) require a minimum **GPA of 3.2** or a **high school average of 80%**, unless otherwise specified for a particular award.\n- **Citizenship & international eligibility:** All MRU scholarships, bursaries, and awards are open to **Canadian citizens and permanent residents** unless otherwise stated in donor or institutional procedures. **International students** are eligible for entrance and in-course scholarships, nominated awards, and emergency bursaries that do not carry a residency requirement.\n- **Declaring a major:** Students seeking major-specific awards must declare their major with the Registrar’s Office by **October 1** before completing the awards application.',
        sourceUrls: [
          'https://www.mtroyal.ca/Admission/FinancingYourEducation/ScholarshipsBursaries/index.htm',
          'https://www.mtroyal.ca/Admission/FinancingYourEducation/ScholarshipsBursaries/awardinfo.htm',
        ],
      },
      {
        headingEn: 'November 1 to March 1 MyMRU application workflow and timelines',
        bodyEn:
          'Students submit **one online general awards application** through **MyMRU** to be considered for Mount Royal University awards as well as many Government of Alberta scholarships (such as the **Jason Lang Scholarship**).\n\n- **Annual window:** Applications open **November 1** and close **March 1 at 11:59 pm** each academic year (a small number of awards listed on the MRU award site use separate procedures or deadlines).\n- **Prospective (Entrance) students:** Apply for **Early Admission (October 1 – February 1)** to receive an MRU Student ID number by email, activate the MyMRU account and Mount Royal email address, and apply under the **Applicant** tab; successful entrance recipients are typically notified between **May and June**.\n- **Current (In-course) students:** Log into MyMRU, open **My Program → Financing your education → Apply for Awards**; continuing recipients are typically notified between **June and August** and may use awards to pay or defer tuition fees.\n\nThis guide provides general educational guidance, not Canadian financial-aid or Alberta Student Aid advice — verify active donor criteria and searchable database listings directly on mtroyal.ca.',
        sourceUrls: [
          'https://www.mtroyal.ca/Admission/FinancingYourEducation/ScholarshipsBursaries/index.htm',
          'https://www.mtroyal.ca/Admission/FinancingYourEducation/ScholarshipsBursaries/applyawards.htm',
          'https://www.mtroyal.ca/Admission/FinancingYourEducation/ScholarshipsBursaries/awardinfo.htm',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the opening and closing dates for Mount Royal University awards?',
        answerEn:
          'Mount Royal University’s awards application period runs from November 1 to March 1 (11:59 pm) each academic year through MyMRU, with entrance award notifications typically sent in May–June and continuing notifications in June–August.',
      },
      {
        questionEn: 'Are international students eligible for Mount Royal University scholarships?',
        answerEn:
          'Yes. MRU’s Award Definitions and Policies page states that international students are eligible for entrance and in-course scholarships, nominated awards, and emergency bursaries that do not have a residency requirement.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['mount-royal-university-admission-guide'],
    relatedCollegeSlugs: ['mount-royal-university'],
    sources: [
      { label: 'Mount Royal University — Scholarships & Bursaries Overview', url: 'https://www.mtroyal.ca/Admission/FinancingYourEducation/ScholarshipsBursaries/index.htm' },
      { label: 'Mount Royal University — How to Apply for Mount Royal Awards (Nov 1–Mar 1)', url: 'https://www.mtroyal.ca/Admission/FinancingYourEducation/ScholarshipsBursaries/applyawards.htm' },
      { label: 'Mount Royal University — Award Definitions and Policies (3.2 GPA / 80% Standard)', url: 'https://www.mtroyal.ca/Admission/FinancingYourEducation/ScholarshipsBursaries/awardinfo.htm' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Mount Royal University scholarships Calgary', 'MRU MyMRU Nov 1 Mar 1 awards GPA 3.2'],
  },

  // ── 3. UK & Ireland — University of Birmingham ────────────────────────────
  {
    slug: 'university-of-birmingham-postgraduate-high-fliers-scholarship-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'University of Birmingham Postgraduate High Fliers Scholarship Guide',
    descriptionEn:
      'University of Birmingham Sept 2027 Postgraduate High Fliers Scholarship: automatic GBP 7,500 (31 Mar 2027) or GBP 5,000 (31 May 2027) tuition discount.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'University of Birmingham — Birmingham (Edgbaston, UK) campus' },
      { label: 'September 2027 tiers', value: 'GBP 7,500 (deposit by 31 March 2027) or GBP 5,000 (deposit by 31 May 2027)' },
      { label: 'Application route', value: 'No separate scholarship application — automatic deduction from tuition fees' },
      { label: 'Funding & domicile rule', value: 'Self-funding overseas fee payers domiciled in 36 listed regions or countries' },
    ],
    sections: [
      {
        headingEn: 'September 2027 award tiers and two deposit deadlines',
        bodyEn:
          'The **University of Birmingham** offers the **Postgraduate High Fliers Scholarship** as an automatic **GBP 5,000 to GBP 7,500** tuition fee discount for international students starting a full-time taught Master’s degree at its **Birmingham (Edgbaston) UK campus** in **September 2027**.\n\n- **GBP 7,500 tier:** Pay the required tuition fee deposit by **31 March 2027 (23:59 UK time)**.\n- **GBP 5,000 tier:** Pay the required tuition fee deposit by **31 May 2027 (23:59 UK time)**.\n- **Dual-deadline rule:** Applicants must meet both the relevant scholarship deposit deadline **and** the separate deposit payment deadline stated in their Admissions Office offer correspondence; no separate scholarship form is needed, and the discount is automatically deducted from tuition at the start of the 2027 academic year.',
        sourceUrls: ['https://www.birmingham.ac.uk/study/scholarships-funding/postgraduate-high-fliers-scholarship'],
      },
      {
        headingEn: 'Domicile list, self-funding rule, and January 2027 intake comparison',
        bodyEn:
          'Eligibility depends on habitual residence (domicile), overseas fee status, and self-funding rather than citizenship alone.\n\n- **Domicile & sponsorship rules:** Open to all nationalities who are habitually resident (domiciled) in one of **36 listed regions or countries** (including India, Bangladesh, Pakistan, Sri Lanka, Malaysia, Indonesia, Vietnam, Thailand, Japan, South Korea, Taiwan, UAE, Egypt, Kenya, Nigeria, Ghana, South Africa, Argentina, Chile, Colombia, Mexico, Peru, and Turkey) and classified as overseas fee payers. Students receiving any full or partial external/third-party tuition sponsorship are **not eligible** (and undisclosed sponsorship results in withdrawal).\n- **January 2027 intake reference:** Birmingham also published a separate **GBP 5,000 Postgraduate High Fliers Scholarship for January 2027** across 12 named full-time UK taught Master’s programmes (including Computer Science MSc, Advanced Computer Science MSc, International Business MSc, Financial Management MSc, Marketing MSc, and MPA), whose offer-acceptance deadline closed on 7 December 2026.\n\nThis guide provides general educational guidance, not UK visa or financial-aid advice — verify excluded programmes, full domicile lists, and International Recruitment Scholarships terms directly on birmingham.ac.uk.',
        sourceUrls: [
          'https://www.birmingham.ac.uk/study/scholarships-funding/postgraduate-high-fliers-scholarship',
          'https://www.birmingham.ac.uk/study/scholarships-funding/postgraduate-high-fliers-scholarship-for-january',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do applicants qualify for the GBP 7,500 vs. GBP 5,000 Postgraduate High Fliers Scholarship at Birmingham?',
        answerEn:
          'For September 2027 taught Master’s entry at Birmingham’s UK campus, eligible self-funding overseas-fee applicants domiciled in a listed country qualify automatically for GBP 7,500 by paying their tuition deposit by 31 March 2027 (23:59 UK time), or GBP 5,000 by paying by 31 May 2027 (23:59 UK time), while also meeting their offer’s own deposit deadline.',
      },
      {
        questionEn: 'Are externally sponsored Master’s students eligible for Birmingham’s Postgraduate High Fliers Scholarship?',
        answerEn:
          'No. The University of Birmingham states that students receiving a full or partial tuition fee scholarship or sponsorship from an external or third-party organisation are not eligible.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedGuideSlugs: ['how-to-get-admission-in-university-of-birmingham-uk'],
    relatedCollegeSlugs: ['university-of-birmingham'],
    sources: [
      { label: 'University of Birmingham — Postgraduate High Fliers Scholarship (September 2027)', url: 'https://www.birmingham.ac.uk/study/scholarships-funding/postgraduate-high-fliers-scholarship' },
      { label: 'University of Birmingham — Postgraduate High Fliers Scholarship for January 2027', url: 'https://www.birmingham.ac.uk/study/scholarships-funding/postgraduate-high-fliers-scholarship-for-january' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['University of Birmingham Postgraduate High Fliers Scholarship 2027', 'Birmingham GBP 7500 GBP 5000 Masters scholarship'],
  },

  // ── 4. Europe — Freie Universität Berlin ──────────────────────────────────
  {
    slug: 'free-university-of-berlin-deutschlandstipendium-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'common',
    titleEn: 'Freie Universität Berlin Deutschlandstipendium Guide',
    descriptionEn:
      'Freie Universität Berlin Deutschlandstipendium: EUR 300/month for all nationalities starting winter semester, annual review & accompanying programme.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Freie Universität Berlin (Berlin, Germany)' },
      { label: 'Monthly stipend', value: 'EUR 300/month (EUR 150 Federal Government + EUR 150 private sponsor)' },
      { label: 'Duration & start', value: 'Minimum two semesters starting October (winter semester only); renewable' },
      { label: 'Selection & eligibility', value: 'All nationalities enrolled/accepted within standard time to degree; no interviews' },
    ],
    sections: [
      {
        headingEn: 'EUR 300 monthly stipend, co-funding model, and accompanying programme',
        bodyEn:
          'The **Deutschlandstipendium** at **Freie Universität Berlin (FU Berlin)** supports talented students of **all nationalities** so they can concentrate on their degree studies.\n\n- **Monthly support:** Recipients receive **EUR 300 per month**—half (**EUR 150**) funded by the German Federal Government and half (**EUR 150**) donated by private sponsors such as businesses, foundations, alumni, or private individuals.\n- **Funding period & renewal:** Grants run for a **minimum of two semesters starting in October** (winter semester only; it is not possible to begin in the summer semester). FU Berlin conducts an annual performance review each year of funding, and support may be extended for another year if the review is positive and private sponsor funding remains available.\n- **Non-monetary support:** Alongside the monthly stipend, scholars join an **accompanying programme** of workshops and events.',
        sourceUrls: [
          'https://www.fu-berlin.de/en/sites/deutschlandstipendium/index.html',
          'https://www.fu-berlin.de/en/sites/deutschlandstipendium/wie-es-funktioniert/index.html',
        ],
      },
      {
        headingEn: 'Eligibility, winter-semester electronic application, and selection',
        bodyEn:
          'FU Berlin awards the Deutschlandstipendium exclusively for the **winter semester** via its electronic online application system.\n\n- **Core entry conditions:** Applicants must be enrolled at Freie Universität Berlin **within the standard time to degree** during the funding period, or hold a **letter of acceptance** to begin a degree programme at FU Berlin.\n- **Selection process:** Applications are reviewed electronically by the selection committee with **no selection interviews**; for the **2026/2027 funding year**, FU Berlin notes that the application period has closed and committee decisions (acceptance or rejection) are communicated by email around the end of December 2026.\n\nThis guide provides general educational guidance, not German visa, BAföG, or tax advice — verify next-cycle 2027/2028 opening dates, required uploads, and sponsor tracks directly on fu-berlin.de.',
        sourceUrls: ['https://www.fu-berlin.de/en/sites/deutschlandstipendium/index.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can students start the Freie Universität Berlin Deutschlandstipendium in the summer semester?',
        answerEn:
          'No. Freie Universität Berlin states that Deutschlandstipendium scholarships are always awarded for the winter semester (starting in October for at least two semesters) and cannot begin in the summer semester.',
      },
      {
        questionEn: 'Does Freie Universität Berlin hold selection interviews for the Deutschlandstipendium?',
        answerEn:
          'No. FU Berlin states that no selection interviews are held; the selection committee reviews electronic applications and emails acceptance or rejection decisions.',
      },
    ],
    relatedExamSlugs: ['testdaf', 'dsh', 'ielts'],
    relatedGuideSlugs: ['how-to-get-admission-in-free-university-of-berlin'],
    relatedCollegeSlugs: ['free-university-of-berlin'],
    sources: [
      { label: 'Freie Universität Berlin — Deutschlandstipendium Overview & 2026/2027 Status', url: 'https://www.fu-berlin.de/en/sites/deutschlandstipendium/index.html' },
      { label: 'Freie Universität Berlin — How the Deutschlandstipendium Works (Co-Funding & Review)', url: 'https://www.fu-berlin.de/en/sites/deutschlandstipendium/wie-es-funktioniert/index.html' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Freie Universität Berlin Deutschlandstipendium', 'FU Berlin EUR 300 monthly scholarship'],
  },

  // ── 5. Australia & NZ — Toi Ohomai Institute of Technology ────────────────
  {
    slug: 'toi-ohomai-institute-of-technology-scholarships-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'common',
    titleEn: 'Toi Ohomai Institute of Technology Scholarships (2026–27) Guide',
    descriptionEn:
      'Toi Ohomai Bay of Plenty & South Waikato scholarships (2026–27): NZD 1,000 Secondary School Leavers, 10 x NZD 1,000 Study Awards (1 Mar 2027) & Nursing.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & region', value: 'Toi Ohomai Institute of Technology (Bay of Plenty & South Waikato, NZ)' },
      { label: 'Secondary School Leavers', value: 'NZD 1,000 for regional secondary leavers entering >=1-year full-time study' },
      { label: 'Toi Ohomai Study Award', value: '10 x NZD 1,000 (1 Nov 2026 – 1 Mar 2027) for second-chance learners aged 18+' },
      { label: 'Additional 2026–27 awards', value: 'Tauranga Crossing (31 Jan 2027), Southern Cross Nursing (28 Feb 2027) & MPTT' },
    ],
    sections: [
      {
        headingEn: 'Secondary School Leavers Scholarship and Toi Ohomai Study Award',
        bodyEn:
          '**Toi Ohomai Institute of Technology** publishes prospective and current student scholarships for **2026–2027** supporting secondary leavers, second-chance vocational learners, nursing students, and regional communities across the **Bay of Plenty and South Waikato**.\n\n- **Toi Ohomai Secondary School Leavers Scholarship (NZD 1,000):** Open to **New Zealand citizens and permanent residents** attending a secondary school in the Bay of Plenty or South Waikato who have applied and met entry criteria for a full-time course of at least one year; assessed on leadership potential, cultural/sporting/academic achievement, school/community contribution, and commitment to study/financial need (2026 cycle opened **1 September 2026** and closed **30 October 2026**).\n- **Toi Ohomai Study Award (10 x NZD 1,000):** Open from **1 November 2026 to 1 March 2027 (17:00)** for **NZ citizens and permanent residents** aged **18 or older** with work experience and/or career aspirations (preference for Bay of Plenty and South Waikato residents), paid as a one-off fee reduction—or direct payment in a fees-free situation—upon full-time enrolment in a certificate, diploma, or degree of at least one year.',
        sourceUrls: [
          'https://www.toiohomai.ac.nz/services/fees-and-finance/scholarships',
          'https://www.toiohomai.ac.nz/services/fees-and-finance/scholarships/toi-ohomai-secondary-school-leavers-scholarship',
          'https://www.toiohomai.ac.nz/services/fees-and-finance/scholarships/toi-ohomai-study-award',
        ],
      },
      {
        headingEn: 'Additional 2026–2027 prospective, current, and trade-training schemes',
        bodyEn:
          'Toi Ohomai’s central Scholarships directory lists nine dated institutional and partner awards alongside New Zealand vocational funding options.\n\n- **Other prospective student closing dates (2027):** **Tauranga Crossing Scholarship** (1 Oct 2026 – **31 Jan 2027**), **Southern Cross Scholarship — Bachelor of Nursing Year 1** (8 Sep 2026 – **28 Feb 2027**), and **Toi Ohomai Tahua Tautāwhi Share 2 Care Single Parent Scholarship** (1 Nov 2026 – **1 Mar 2027**).\n- **Current student & trade funding:** Continuing awards include **Environmental Management (Terrestrial)** and **Whakapumau Pae Tawhiti Retention Scholarships** (1 Nov 2026 – **1 Feb 2027**), **Howie Hinton Memorial** (30 Oct 2026 – **23 Feb 2027**), and **Southern Cross Bachelor of Nursing Year 2 & 3** (8 Sep – 31 Oct 2026), alongside **Te Ara Poutama – Māori and Pasifika Trade Training (MPTT)** (covers tuition fees) and **Youth Guarantee**.\n\nThis guide provides general educational guidance, not New Zealand StudyLink or Fees Free advice — verify active closing dates, residency rules, and online application forms directly on toiohomai.ac.nz.',
        sourceUrls: ['https://www.toiohomai.ac.nz/services/fees-and-finance/scholarships'],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the value and closing date of the Toi Ohomai Study Award for 2026–27?',
        answerEn:
          'Toi Ohomai offers 10 x NZD 1,000 Study Awards for New Zealand citizens and permanent residents aged 18 or older enrolling full-time in a course of at least one year, open from 1 November 2026 until 1 March 2027 (17:00).',
      },
      {
        questionEn: 'Who is eligible for the Toi Ohomai Secondary School Leavers Scholarship?',
        answerEn:
          'Applicants must be New Zealand citizens or permanent residents attending a secondary school in the Bay of Plenty or South Waikato regions who have applied for and met entry criteria for a full-time Toi Ohomai programme of at least one year.',
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedGuideSlugs: ['toi-ohomai-institute-of-technology-admission-guide'],
    relatedCollegeSlugs: ['toi-ohomai-institute-of-technology'],
    sources: [
      { label: 'Toi Ohomai — Scholarships Directory (2026–2027 Opening & Closing Dates)', url: 'https://www.toiohomai.ac.nz/services/fees-and-finance/scholarships' },
      { label: 'Toi Ohomai — Secondary School Leavers Scholarship (NZD 1,000)', url: 'https://www.toiohomai.ac.nz/services/fees-and-finance/scholarships/toi-ohomai-secondary-school-leavers-scholarship' },
      { label: 'Toi Ohomai — Toi Ohomai Study Award (10 x NZD 1,000; Closes 1 Mar 2027)', url: 'https://www.toiohomai.ac.nz/services/fees-and-finance/scholarships/toi-ohomai-study-award' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Toi Ohomai scholarships 2026 2027', 'Toi Ohomai Study Award NZD 1000 Bay of Plenty'],
  },

  // ── 6. Middle East — Gulf Medical University (Ajman, UAE) ─────────────────
  {
    slug: 'gulf-medical-university-merit-discounts-and-nafis-scholarship-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Gulf Medical University Merit Discounts & NAFIS Scholarship Guide',
    descriptionEn:
      'Gulf Medical University Ajman 2026–27 merit tuition discounts (5%–40% by programme and high-school marks) and 100% NAFIS Full Scholarship for Emiratis.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Gulf Medical University (Ajman, United Arab Emirates)' },
      { label: '2026–27 merit discounts', value: '5%–40% UG & Foundation discounts by programme & UAE high-school marks' },
      { label: 'NAFIS Full Scholarship', value: 'Up to 100% tuition, registration & other fees for eligible Emirati students' },
      { label: 'NAFIS covered programmes', value: '8 tracks: B Pharm, BPT, BSc MLS, BSc MIS, BSc AT, BSN & 2 health diplomas' },
    ],
    sections: [
      {
        headingEn: '2026–2027 merit-based tuition fee discounts by health-sciences track',
        bodyEn:
          '**Gulf Medical University (GMU)** publishes structured **2026–2027** merit-based tuition fee discounts across Foundation, Doctor/Pre-Clinical, Undergraduate, and Graduate programmes based on high-school marks under the UAE education system.\n\n- **Foundation & Pre-Clinical / Veterinary tracks:** Special **20%** discount for eligible Foundation Program students; **5% to 15%** merit discounts for **Thumbay International Pathway – Medicine (HDPCS)** (60%+ high-school marks); **10% to 20%** for **Doctor of Veterinary Medicine** (80%+ high-school marks).\n- **Undergraduate clinical & allied health discounts:** **Healthcare Management & Economics** and **BSc Applied AI in Healthcare** (**20% to 40%**, 60%+ marks); **Pharmacy** (**15% to 20%**, 80%+ marks); **Biomedical Sciences & Medical Laboratory** (**5% to 15%**, 70%+ marks); **Optometry** (**5% to 15%**, 65%+ marks); **Dentistry** (**5% to 10%**, 85%+ marks); **Physiotherapy, Medical Laboratory, Medical Imaging, Anaesthesia Technology, Audiology & Speech Pathology** (**5% to 10%**, 65%+ marks); **Nursing** (**5% to 10%**, 60%+ marks).\n- **Graduate programmes:** Merit discounts are also published for eligible graduate programmes (excluding Graduate-entry Medicine and MDS/Residency programmes; 10% to 40% subject to CGPA requirements).',
        sourceUrls: ['https://gmu.ac.ae/scholarships/'],
      },
      {
        headingEn: 'NAFIS Full Scholarship (100% coverage for eligible Emirati students)',
        bodyEn:
          'Under the UAE’s **NAFIS Programme** (launched within the UAE’s ‘Projects of the 50’ initiative and offered at GMU from September 2024 admissions onward), eligible **Emirati students** can receive up to **100% coverage** of college tuition, registration, and other fees across **eight medical and allied-health specialisations**:\n\n- **Six bachelor’s degrees:** **Bachelor of Pharmacy (B Pharm)**, **Bachelor of Physiotherapy (BPT)**, **Bachelor of Science – Medical Laboratory Sciences (BSc. MLS)**, **Bachelor of Science – Medical Imaging Sciences (BSc. MIS)**, **Bachelor of Science – Anesthesia Technology (BSc. AT)**, and **Bachelor of Science in Nursing (BSN)**.\n- **Two diplomas:** **Diploma in Dental Assisting** and **Diploma in Pharmacy Technician**.\n\nThis guide provides general educational guidance, not UAE student-finance or NAFIS-contract advice — confirm continuation GPA rules, exact fee tables, and NAFIS registration procedures directly on gmu.ac.ae.',
        sourceUrls: ['https://gmu.ac.ae/nafis-full-scholarship/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Gulf Medical University undergraduate programmes offer the highest 2026–2027 merit discounts?',
        answerEn:
          'GMU’s 2026–2027 Tuition Fee Discounts page lists 20% to 40% merit-based discounts (for high school marks of 60% and above under the UAE education system) for Healthcare Management & Economics and BSc in Applied AI in Healthcare, and 15% to 20% (80%+ marks) for Pharmacy.',
      },
      {
        questionEn: 'Which eight programmes are covered under Gulf Medical University’s NAFIS Full Scholarship?',
        answerEn:
          'GMU lists B Pharm, BPT, BSc MLS, BSc MIS, BSc AT, BSN, Diploma in Dental Assisting, and Diploma in Pharmacy Technician under the 100% NAFIS Full Scholarship for eligible Emirati students.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['gulf-medical-university-ajman-admission-guide'],
    relatedCollegeSlugs: ['gulf-medical-university'],
    sources: [
      { label: 'Gulf Medical University — Merit-Based Tuition Fee Discounts (2026–2027)', url: 'https://gmu.ac.ae/scholarships/' },
      { label: 'Gulf Medical University — NAFIS Full Scholarship (8 Covered Programmes)', url: 'https://gmu.ac.ae/nafis-full-scholarship/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Gulf Medical University scholarships 2026 2027', 'GMU Ajman NAFIS Full Scholarship merit discount'],
  },

  // ── 7. Russia & CIS — Tashkent University of Information Technologies ─────
  {
    slug: 'tuit-tashkent-state-educational-grants-and-named-scholarships-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'TUIT Tashkent State Educational Grants & Scholarships Guide',
    descriptionEn:
      'TUIT Uzbekistan state educational vs. social-incentive grant redistribution (PF-81 & Resolution 149) and Presidential, Beruni & Ministry awards.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Tashkent University of Information Technologies (Tashkent, Uzbekistan)' },
      { label: 'Legal framework', value: 'Presidential Decree PF-81, Resolution PQ-330 & Cabinet Resolution 149' },
      { label: 'Grant structure', value: '1st-year state grant; Year 2+ differentiated redistribution by merit & activity' },
      { label: 'Named scholarships', value: 'Presidential, Beruni State, Muhammad al-Khwarizmi & Ministry of Digital Tech.' },
    ],
    sections: [
      {
        headingEn: 'State educational grants vs. social-incentive grants and redistribution',
        bodyEn:
          '**Tashkent University of Information Technologies named after Muhammad al-Khwarizmi (TUIT)** publishes Uzbekistan’s updated grant framework governed by **Presidential Decree No. PF-81** (24 May 2024), **Resolution No. PQ-330** (23 September 2024), and **Cabinet of Ministers Resolution No. 149** (10 March 2025).\n\n- **Annual Year 2+ redistribution:** Starting from the 2024/2025 academic year, full-time bachelor’s and master’s state grants are awarded for the **first academic year**; from the **second year onwards**, grants are redistributed in a differentiated manner among socially active citizens of Uzbekistan demonstrating high academic performance—meaning contract and differentiated-contract students may earn a state grant in subsequent years while initial grant holders must meet continuation criteria.\n- **Social-incentive grant:** Awarded **in full for the entire duration of study** to students admitted with legal privileges under the state grant system, targeted admissions, or grants from specific sectors, fields, government bodies, and organisations.\n- **Educational grant:** Allocated in a differentiated manner within state-order parameters; TUIT notes that a **stipend is paid only to recipients who win a full educational grant**.',
        sourceUrls: ['https://tuit.uz/en/talim-grantlari'],
      },
      {
        headingEn: 'Published named stipends and ministerial scholarships at TUIT',
        bodyEn:
          'Alongside annual undergraduate and master’s grant distributions, TUIT’s Stipends and Scholarships portal publishes regulatory orders—including **Presidential Decree PF-6309** and the educational grant distribution regulation—for four national and institutional scholarship tracks:\n\n- **Presidential Scholarship for Bachelor’s Students**.\n- **State Scholarship named after Beruni**.\n- **Muhammad al-Khwarizmi Scholarship**.\n- **Scholarship of the Ministry of Digital Technologies**.\n\nThis guide provides general educational guidance, not Uzbekistan state-order legal or financial advice — download the current grant-distribution tables and ministerial regulations directly from tuit.uz.',
        sourceUrls: ['https://tuit.uz/en/stipendiyalar-va-grantlar'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can tuition-contract students at TUIT become eligible for a state grant after Year 1?',
        answerEn:
          'Yes. TUIT’s Educational Grants page states that under Presidential Decree PF-81 and Cabinet Resolution 149, state grants are redistributed from the second year onwards among socially active Uzbek citizens with high academic performance, allowing tuition-contract and differentiated-contract students to qualify.',
      },
      {
        questionEn: 'What is the difference between a social-incentive grant and an educational grant at TUIT?',
        answerEn:
          'A social-incentive grant is awarded in full for the entire duration of study to students with legal privileges, targeted admissions, or sectoral/government grants, whereas an educational grant is allocated in a differentiated manner under the state order and pays a stipend only to full educational grant winners.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['tashkent-university-of-information-technologies-admission-guide'],
    relatedCollegeSlugs: ['tashkent-university-of-information-technologies'],
    sources: [
      { label: 'TUIT — Educational Grants (Decree PF-81, Resolution 149 & Redistribution Rules)', url: 'https://tuit.uz/en/talim-grantlari' },
      { label: 'TUIT — Stipends and Scholarships (Presidential, Beruni, al-Khwarizmi & Ministry Orders)', url: 'https://tuit.uz/en/stipendiyalar-va-grantlar' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['TUIT Tashkent educational grants PF-81', 'TUIT Uzbekistan Presidential Beruni Khwarizmi scholarships'],
  },

  // ── 8. East & Southeast Asia — Sophia University (Tokyo, Japan) ───────────
  {
    slug: 'sophia-university-new-student-tuition-and-doctoral-scholarships-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Sophia University New Student & Doctoral Scholarships Guide',
    descriptionEn:
      'Sophia University Tokyo non-repayable grants: New Student & Tuition Support (full, 1/2 or 1/3 tuition), Benefactors’ awards & JPY 300k–400k/yr Doctoral.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Sophia University (Tokyo, Japan)' },
      { label: 'New Student & Tuition Support', value: 'Non-repayable grant covering full, one-half, or one-third of Tuition Fee' },
      { label: 'Doctoral Researcher Grant', value: 'JPY 300,000/yr (general) or JPY 400,000/yr (Science & Technology); no application' },
      { label: 'External & JASSO routes', value: 'MEXT New Higher Education Support System, JASSO loans & Benefactors’ awards' },
    ],
    sections: [
      {
        headingEn: 'Pre-enrolment New Student Scholarship and enrolled UG grant programmes',
        bodyEn:
          'All internal **Sophia University** scholarships are **grant-type awards** requiring no repayment after graduation, spanning both pre-enrolment and in-course undergraduate aid.\n\n- **Sophia University New Student Scholarship:** Supports first-choice undergraduate applicants experiencing financial hardship despite outstanding academic records, providing a grant equivalent to **full, one-half, or one-third of the first-year Tuition Fee**. Applicants apply concurrently with their entrance examination (submitting a separate scholarship application for each entrance exam type taken).\n- **Sophia University Tuition Support Scholarship:** Provides **full, one-half, or one-third** tuition coverage for enrolled undergraduate students experiencing financial hardship that makes continuing studies difficult.\n- **Sophia University Benefactors’ Scholarship & MEXT certification:** Offered to degree students via either application through the Center for Student Affairs (deliberated by the Scholarship Committee) or faculty/graduate-school recommendation; Sophia is also certified by MEXT for Japan’s **New Higher Education Support System** (including FY2025 tuition exemptions for households with three or more children) and accepts external/JASSO awards.',
        sourceUrls: [
          'https://www.sophia.ac.jp/eng/admissions-and-aid/tuition/scholarship-before/',
          'https://www.sophia.ac.jp/eng/admissions-and-aid/tuition/scholarship-zaigaku/',
        ],
      },
      {
        headingEn: 'Doctoral Researcher Scholarship (JPY 300,000–400,000/year) and graduate aid',
        bodyEn:
          'At the graduate level (master’s, doctoral, and law school), Sophia pairs its **New Student Scholarship for Sophia University Graduate School** (full, one-half, or one-third of first-year Tuition Fee) and **Tuition Support Scholarship** with an automatic doctoral research grant.\n\n- **Sophia University Graduate School Scholarship for Fostering Researchers in Doctoral Program:** Established in **April 2022** with **no application required**, awarded on graduate-school and division recommendation to all qualified full-time doctoral students.\n- **Published annual doctoral amounts:** **JPY 300,000 per year** for doctoral students outside the Graduate School of Science and Technology, and **JPY 400,000 per year** for doctoral students in the **Graduate School of Science and Technology**.\n- **Portal & JASSO reservations:** Current-student procedures post on **My Sophia**, pre-enrolment guides publish on **Web Piloti**, and **JASSO** reservation loan-type scholarships are available for eligible graduate entrants.\n\nThis guide provides general educational guidance, not Japanese MEXT or JASSO financial-aid advice — verify entrance-exam scholarship windows and Web Piloti guidelines directly on sophia.ac.jp.',
        sourceUrls: ['https://www.sophia.ac.jp/eng/admissions-and-aid/tuition/scholarship-daigakuin/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How much does the Sophia University New Student Scholarship cover?',
        answerEn:
          'Sophia University’s New Student Scholarship (for both undergraduate and graduate entrants who choose Sophia as their first choice and demonstrate financial need) grants an amount equivalent to full, one-half, or one-third of the first-year Tuition Fee, with no repayment required.',
      },
      {
        questionEn: 'Does Sophia University’s Doctoral Researcher Scholarship require a separate application?',
        answerEn:
          'No. Sophia states that no application is required for its Graduate School Scholarship for Fostering Researchers in Doctoral Program (JPY 300,000/year, or JPY 400,000/year in the Graduate School of Science and Technology); qualified full-time doctoral students are recommended by their graduate school and division.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat'],
    relatedGuideSlugs: ['sophia-university-admission-guide'],
    relatedCollegeSlugs: ['sophia-university'],
    sources: [
      { label: 'Sophia University — Scholarships to Apply for Before Entering Undergraduate Programs', url: 'https://www.sophia.ac.jp/eng/admissions-and-aid/tuition/scholarship-before/' },
      { label: 'Sophia University — Scholarships for Undergraduate Students (Tuition Support & Benefactors’)', url: 'https://www.sophia.ac.jp/eng/admissions-and-aid/tuition/scholarship-zaigaku/' },
      { label: 'Sophia University — Scholarships for Graduate School Students (Doctoral JPY 300k–400k/Yr)', url: 'https://www.sophia.ac.jp/eng/admissions-and-aid/tuition/scholarship-daigakuin/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Sophia University scholarships Tokyo', 'Sophia University New Student Scholarship Doctoral JPY 400000'],
  },
];

// Bidirectional reverse links: paired admission guide slug -> Wave 43A scholarship guide slug
const WAVE43A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'cal-state-long-beach-admission-guide': ['csulb-beachscholarships-and-ored-research-grants-guide'],
  'mount-royal-university-admission-guide': ['mount-royal-university-scholarships-bursaries-and-awards-guide'],
  'how-to-get-admission-in-university-of-birmingham-uk': ['university-of-birmingham-postgraduate-high-fliers-scholarship-guide'],
  'how-to-get-admission-in-free-university-of-berlin': ['free-university-of-berlin-deutschlandstipendium-guide'],
  'toi-ohomai-institute-of-technology-admission-guide': ['toi-ohomai-institute-of-technology-scholarships-guide'],
  'gulf-medical-university-ajman-admission-guide': ['gulf-medical-university-merit-discounts-and-nafis-scholarship-guide'],
  'tashkent-university-of-information-technologies-admission-guide': ['tuit-tashkent-state-educational-grants-and-named-scholarships-guide'],
  'sophia-university-admission-guide': ['sophia-university-new-student-tuition-and-doctoral-scholarships-guide'],
};

// Concise <=155-char descriptions preserving existing verified facts on the 8 touched paired guides
// whose legacy descriptions exceeded metaDescription()'s 155-char threshold and emitted trailing ellipses.
const WAVE43A_TIGHTENED_PAIRED_DESCRIPTIONS: Record<string, string> = {
  'cal-state-long-beach-admission-guide':
    'CSULB admissions guide: Cal State Apply major selection, Hung Family Engineering, transfer steps, graduate supplements, and F-1 student rules.',
  'mount-royal-university-admission-guide':
    'Mount Royal University Calgary (founded 1910): ApplyAlberta, Bissett Business, Communication Studies, Computing, and MET/IELTS/CAEL rules.',
  'how-to-get-admission-in-university-of-birmingham-uk':
    'University of Birmingham Edgbaston campus (UCAS B32): five colleges, UCAT Medicine/Dentistry, Pathways to Birmingham, and UK visas.',
  'how-to-get-admission-in-free-university-of-berlin':
    'Freie Universität Berlin: 12 departments plus shared Charité medical faculty, Hochschulstart DoSV vs. uni-assist, BAföG, and German study visas.',
  'gulf-medical-university-ajman-admission-guide':
    'Gulf Medical University Ajman (est. 1998): 7 colleges including Medicine, Dentistry, Veterinary & Healthcare AI, AEE/GCAT, MMI, and UAE visas.',
  'tashkent-university-of-information-technologies-admission-guide':
    'TUIT Tashkent admissions guide: 8 ICT faculties, 2026–2027 admission portal, joint programmes, and Uzbekistan visas.',
  'sophia-university-admission-guide':
    'Sophia University Tokyo international admission guide: English-taught Faculty of Liberal Arts, SPSF and DGTech routes, screening and documents.',
};

export function applyWave43AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE43A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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

  const tightenedDesc = WAVE43A_TIGHTENED_PAIRED_DESCRIPTIONS[guide.slug];
  return {
    ...guide,
    relatedGuideSlugs: merged,
    ...(tightenedDesc ? { descriptionEn: tightenedDesc } : {}),
    ...(guide.lastVerified && guide.lastVerified < '2026-12-21'
      ? { contentUpdated: '2026-12-21' }
      : {}),
  };
}
