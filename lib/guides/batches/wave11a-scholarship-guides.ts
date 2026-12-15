import type { Guide } from '../../guides';

/**
 * Wave 11A — Canonical Single-Award Scholarship Guides across 6 Peer Destinations:
 *   1. hu-talent-scholarship-utrecht-guide                                 [Europe — Netherlands]
 *   2. founders-falcon-scholarship-euro-university-bahrain-guide           [Middle East — Bahrain]
 *   3. nkust-scholarship-for-outstanding-international-students-guide      [East & Southeast Asia — Taiwan]
 *   4. rgu-international-merit-scholarship-masters-guide                   [UK & Ireland — Scotland]
 *   5. memorial-university-early-scholar-program-guide                     [Canada — Newfoundland & Labrador]
 *   6. waikato-vice-chancellors-international-excellence-scholarship-guide [Australia & NZ — New Zealand]
 *
 * Every hard fact, eligibility rule, award structure, and portal step was verified
 * against live HTTP 200 Tier-1 official institutional pages on 2026-12-06.
 */
export const WAVE11A_SCHOLARSHIP_GUIDES: Guide[] = [
  {
    slug: 'hu-talent-scholarship-utrecht-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'HU Talent Scholarship (HTS) at HU Utrecht Guide',
    descriptionEn:
      'How continuing non-EEA Bachelor’s students at HU University of Applied Sciences Utrecht qualify for the €3,000 HU Talent Scholarship: 50/60 EC threshold, Mobility-Online filing, and 1 September deadline.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'HU University of Applied Sciences Utrecht (Utrecht Science Park)' },
      { label: 'Published value', value: '€3,000 for one academic year (as published on internationalhu.com in December 2026)' },
      { label: 'Eligible cohort', value: 'Non-EU/EEA institutional-fee Bachelor’s students entering Year 2 or higher with ≥50 of 60 EC' },
      { label: 'Portal & deadline', value: 'Online submission via Mobility-Online by 1 September (after prior-year credits are recorded)' },
    ],
    sections: [
      {
        headingEn: '€3,000 progress-based support for Year 2+ non-EEA Bachelor’s students',
        bodyEn:
          'While first-year non-EEA newcomers at HU University of Applied Sciences Utrecht compete for the €5,000 NL Scholarship at entry, continuing international undergraduates fund subsequent years through the **HU Talent Scholarship (HTS)** — a performance-linked award worth **€3,000** for one academic year (as published in December 2026).\n\nHTS applies strictly to non-EU/EEA Bachelor’s students paying HU’s higher institutional tuition fee who do not qualify for Dutch statutory student finance or any other scholarship/grant, and who are entering their second or higher year at HU (including eligible transfer students meeting the credit rule).',
        bullets: [
          'Worth €3,000 for one academic year (re-applied annually if you continue meeting credit rules)',
          'Open only to non-EU/EEA nationals paying the institutional Bachelor’s tuition rate at HU',
          'Ineligible if you qualify for Dutch DUO student grants or another scholarship',
          'Requires earning at least 50 out of 60 European Credits (EC) in the preceding academic year',
        ],
        sourceUrls: [
          'https://www.internationalhu.com/hu-talent-scholarship',
          'https://www.internationalhu.com/fees-and-scholarships',
        ],
      },
      {
        headingEn: '50-EC credit verification and the 1 September Mobility-Online deadline',
        bodyEn:
          'To apply for the HU Talent Scholarship, you must wait until all grades and credits from your previous academic year (at least **50 out of 60 EC**) have been officially entered into HU’s academic records, then log into HU’s **Mobility-Online** portal to upload your study-progress overview before **1 September**.\n\nWhen eligible applicants exceed the annual scholarship budget, HU ranks candidates by **average grades and total credits obtained**. Because €3,000 covers only part of HU’s non-EEA institutional fee (€10,747 in 2026–2027) and Utrecht living costs, non-EEA students must still document full annual financial means for Dutch IND residence-permit renewal. This guide offers general educational information rather than financial or immigration advice — verify current HTS amounts, credit rules, and IND rules on internationalhu.com and ind.nl before applying.',
        sourceUrls: [
          'https://www.internationalhu.com/hu-talent-scholarship',
          'https://www.internationalhu.com/tuition-fees-and-payment',
          'https://ind.nl/en/residence-permits/study/student-residence-permit-for-university-or-higher-professional-education',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can incoming first-year freshmen apply for the HU Talent Scholarship?',
        answerEn:
          'No. Incoming non-EEA first-year Bachelor’s students apply for the €5,000 NL Scholarship instead; the €3,000 HU Talent Scholarship is reserved for students starting Year 2 or higher who achieved at least 50 out of 60 EC in the prior academic year.',
        sourceUrls: [
          'https://www.internationalhu.com/hu-talent-scholarship',
          'https://www.internationalhu.com/fees-and-scholarships',
        ],
      },
      {
        questionEn: 'How does HU select recipients if more students reach 50 EC than awards available?',
        answerEn:
          'HU states that when eligible applicants exceed the number of available scholarships, selection is based on average grades and the number of credits obtained in the preceding academic year.',
        sourceUrls: [
          'https://www.internationalhu.com/hu-talent-scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cambridge-c1-advanced'],
    relatedCollegeSlugs: ['hu-university-of-applied-sciences-utrecht'],
    relatedGuideSlugs: ['hu-university-of-applied-sciences-utrecht-admission-guide'],
    sources: [
      {
        label: 'HU University of Applied Sciences Utrecht — HU Talent Scholarship (€3,000, 50 EC & 1 September Deadline)',
        url: 'https://www.internationalhu.com/hu-talent-scholarship',
      },
      {
        label: 'HU University of Applied Sciences Utrecht — Fees and Scholarships Overview',
        url: 'https://www.internationalhu.com/fees-and-scholarships',
      },
      {
        label: 'HU University of Applied Sciences Utrecht — Tuition Fees and Payment (2026–2027)',
        url: 'https://www.internationalhu.com/tuition-fees-and-payment',
      },
      {
        label: 'Dutch Immigration and Naturalisation Service (IND) — Student Residence Permit',
        url: 'https://ind.nl/en/residence-permits/study/student-residence-permit-for-university-or-higher-professional-education',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['HU Talent Scholarship HTS', 'Hogeschool Utrecht €3000 scholarship', 'Mobility-Online 50 EC scholarship Utrecht', 'non-EEA Bachelor funding HU Utrecht'],
  },
  {
    slug: 'founders-falcon-scholarship-euro-university-bahrain-guide',
    category: 'scholarships',
    region: 'middle-east',
    titleEn: 'Founders’ Falcon Scholarship (Euro University of Bahrain) Guide',
    descriptionEn:
      'Eligibility thresholds (90%+ High School CGPA, IB 30+, or A-Levels BBB / one A), IELTS 6.0 requirement, and 500-word statement rules for Euro University of Bahrain’s Founders’ Falcon Scholarship.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Euro University of Bahrain (City Campus, 57 Government Avenue, Manama)' },
      { label: 'Published coverage', value: 'Merit-based full-tuition Elite Scholarship for the academic year (as listed on eub.edu.bh)' },
      { label: 'Academic cut-offs', value: 'High School CGPA ≥90%, IB Diploma ≥30 points, or A-Levels BBB (or at least one A)' },
      { label: 'Supporting dossier', value: 'IELTS 6.0 (or equivalent), max 500-word personal statement & updated CV with achievements' },
    ],
    sections: [
      {
        headingEn: 'Full-tuition merit award for University of London degrees in Manama',
        bodyEn:
          'Among Euro University of Bahrain’s (EUB) merit scholarships, bursaries, and fee incentives at its Manama City Campus, the **Founders’ Falcon Scholarship** sits in EUB’s **Elite Scholarships** tier — offering a merit-based **full-tuition scholarship for the academic year** (as published on EUB’s scholarships pages in December 2026) to undergraduate entrants demonstrating strong academic records, communication skills, critical thinking, and leadership potential.\n\nUnlike EUB’s automatic 25% Bahraini Academic Scholarship (for Bahraini nationals with an 85%+ CGPA), the Founders’ Falcon Scholarship requires a dedicated selection dossier alongside your application to EUB’s University of London BSc (Business Administration or Computer Science), LLB Law, or transfer pathway.',
        bullets: [
          'Covers full tuition for the academic year under EUB’s Elite Scholarships category',
          'Open to high-achieving applicants meeting one of three published secondary benchmarks',
          'Requires IELTS 6.0 or an accepted English proficiency equivalent',
          'Separate from EUB’s 25% Academic Scholarship, 15% Athlete/E-Sports awards, and up to 40% need bursaries',
        ],
        sourceUrls: [
          'https://eub.edu.bh/scholarship/founders-falcon-scholarship/',
          'https://eub.edu.bh/sbi/',
        ],
      },
      {
        headingEn: 'Academic thresholds, 500-word statement & online application steps',
        bodyEn:
          'To apply on EUB’s portal, candidates select **Founders’ Falcon Scholarship** inside the online form and upload proof of at least one qualifying academic credential — **High School CGPA of 90% or higher**, **International Baccalaureate (IB) minimum 30 points**, or **GCE A-Level grades of BBB (or at least one A)** (transfer students also attach their Foundation Year Certificate) — together with **IELTS 6.0 or equivalent**, a **Personal Statement of at most 500 words** explaining how the award shapes your future goals, and an **updated CV** detailing recent achievements and voluntary service.\n\nThis guide provides general educational guidance, not financial or immigration advice. Always confirm current academic-year renewal conditions, registration fees, and Bahrain student-residency requirements directly on eub.edu.bh before accepting an offer.',
        sourceUrls: [
          'https://eub.edu.bh/scholarship/founders-falcon-scholarship/',
          'https://eub.edu.bh/sbi/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What high-school, IB, or A-Level grades are required for EUB’s Founders’ Falcon Scholarship?',
        answerEn:
          'Applicants need a High School CGPA of 90% or higher, an International Baccalaureate score of at least 30 points, or GCE A-Level results of BBB or at least one A, alongside IELTS 6.0 or equivalent.',
        sourceUrls: [
          'https://eub.edu.bh/scholarship/founders-falcon-scholarship/',
        ],
      },
      {
        questionEn: 'What written documents must accompany a Founders’ Falcon Scholarship application?',
        answerEn:
          'In addition to academic transcripts and IELTS 6.0 (or equivalent), applicants submit a personal statement of up to 500 words and an updated CV covering recent achievements and voluntary work.',
        sourceUrls: [
          'https://eub.edu.bh/scholarship/founders-falcon-scholarship/',
        ],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['euro-university-of-bahrain'],
    relatedGuideSlugs: ['euro-university-of-bahrain-admission-guide'],
    sources: [
      {
        label: 'Euro University of Bahrain — Founders’ Falcon Scholarship Eligibility & Documents',
        url: 'https://eub.edu.bh/scholarship/founders-falcon-scholarship/',
      },
      {
        label: 'Euro University of Bahrain — Scholarships, Bursaries, and Incentives Overview',
        url: 'https://eub.edu.bh/sbi/',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Founders Falcon Scholarship EUB', 'Euro University of Bahrain full tuition scholarship', 'Manama University of London scholarship', 'EUB Elite Scholarship Bahrain'],
  },
  {
    slug: 'nkust-scholarship-for-outstanding-international-students-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'NKUST Outstanding International Student Scholarship Guide',
    descriptionEn:
      'How National Kaohsiung University of Science and Technology (NKUST) regulates its Outstanding International Student Scholarship across Bachelor’s, Master’s & Ph.D. cohorts.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'National Kaohsiung University of Science and Technology (NKUST — Office of International Affairs)' },
      { label: 'Regulation split', value: 'Separate 2024 Amended Regulations for Foreign Undergraduate/Master’s vs Foreign Doctoral Students' },
      { label: 'Governing rule', value: 'Bound to the OIA scholarship regulation version published in your entry cohort’s admission brochure' },
      { label: 'Continuation checks', value: 'Monthly evaluation forms and research-paper point calculations (for doctoral renewal)' },
    ],
    sections: [
      {
        headingEn: 'Separate Undergraduate/Master’s and Doctoral regulations across five campuses',
        bodyEn:
          'Administered by the Office of International Affairs (OIA) across all five Kaohsiung campuses, the **NKUST Scholarship for Outstanding International Students** is National Kaohsiung University of Science and Technology’s primary institutional funding scheme for full-time foreign degree-seeking students.\n\nOIA divides the scheme into two distinct regulatory tracks (updated in the 113 Academic Year / 2024 Amended Versions on OIA’s portal): the **Regulations for NKUST Scholarship for Outstanding Foreign Undergraduate and Master’s Degree Students** and the **Regulations for NKUST Scholarship for Outstanding Foreign Doctoral Degree Students**. Crucially, OIA stipulates that a student’s award remains governed by the exact regulation edition announced in the admission guidelines at the time of their entry.',
        bullets: [
          'Dedicated institutional regulations for Undergraduate/Master’s vs Doctoral international cohorts',
          'Cohort-locked rule: eligibility and renewal follow the guideline edition from your admission intake',
          'Distinct from external Taiwan Ministry of Education (MOE) Taiwan and MOE Elite scholarships',
          'International base tuition at NKUST is set at twice the domestic Taiwanese rate when unwaived',
        ],
        sourceUrls: [
          'https://oia.nkust.edu.tw/en/unit-4-325-22.html',
          'https://eng.nkust.edu.tw/p/412-1131-6244.php?Lang=en',
        ],
      },
      {
        headingEn: 'Admission-stage filing, monthly evaluations & research-point tracking',
        bodyEn:
          'New international applicants opt into NKUST Outstanding International Student Scholarship review during their online OIA degree admission window, submitting academic transcripts, language proficiency certificates (EMI English or TOCFL Mandarin), study/research plans, and letters of recommendation.\n\nEnrolled recipients maintain active standing by submitting OIA’s **International Outstanding Scholarship Monthly Evaluation Form**, while doctoral recipients additionally document scholarly output using NKUST’s **Research Paper Point Calculation Form**. Remember to budget separately for mandatory Group Foreign Students Health Insurance (**TWD 3,000** over the first six months prior to NHI), the **NTD 480** freshman hospital check (as listed in December 2026), and dormitory fees. This is general educational guidance, not financial or immigration advice — verify active OIA waiver/stipend tiers and Taiwan Resident Visa/ARC rules on oia.nkust.edu.tw before applying.',
        sourceUrls: [
          'https://oia.nkust.edu.tw/en/unit-4-325-22.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which version of NKUST’s Outstanding International Student Scholarship rules applies to me?',
        answerEn:
          'NKUST OIA states that each student’s scholarship is governed by the specific regulation edition announced in the admission application guidelines at the time of that student’s admission.',
        sourceUrls: [
          'https://oia.nkust.edu.tw/en/unit-4-325-22.html',
        ],
      },
      {
        questionEn: 'Do doctoral scholarship holders at NKUST have additional evaluation requirements?',
        answerEn:
          'Yes — alongside monthly evaluation forms, foreign doctoral scholarship students are assessed under separate Doctoral Degree Student Regulations and NKUST’s Research Paper Point Calculation Form.',
        sourceUrls: [
          'https://oia.nkust.edu.tw/en/unit-4-325-22.html',
        ],
      },
    ],
    relatedExamSlugs: ['tocfl', 'toefl', 'ielts', 'toeic'],
    relatedCollegeSlugs: ['national-kaohsiung-university-of-science-and-technology'],
    relatedGuideSlugs: ['national-kaohsiung-university-of-science-and-technology-admission-guide', 'taiwan-moe-and-icdf-scholarships-guide'],
    sources: [
      {
        label: 'NKUST Office of International Affairs — NKUST Scholarship Regulations for Outstanding International Students',
        url: 'https://oia.nkust.edu.tw/en/unit-4-325-22.html',
      },
      {
        label: 'National Kaohsiung University of Science and Technology — Admissions, Tuition & Scholarships Portal',
        url: 'https://eng.nkust.edu.tw/p/412-1131-6244.php?Lang=en',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['NKUST Outstanding International Student Scholarship', 'National Kaohsiung University of Science and Technology scholarship', 'Kaohsiung PhD Master scholarship Taiwan', 'oia.nkust.edu.tw scholarship'],
  },
  {
    slug: 'rgu-international-merit-scholarship-masters-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'RGU £8,000 International Merit Master’s Scholarship Guide',
    descriptionEn:
      'Eligibility, First-Class Honours requirement, 3-award quota, and 1 June 2027 deadline for Robert Gordon University’s £8,000 International Merit-Based Master’s Scholarship in Aberdeen.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Robert Gordon University (RGU — Garthdee Campus, Aberdeen, Scotland)' },
      { label: 'Published value', value: '£8,000 discount on postgraduate tuition fees (minus any prior RGU award)' },
      { label: 'Quota & intake', value: '3 awards across all full-time on-campus Master’s subjects for September 2027 entry' },
      { label: 'Application deadline', value: '1 June 2027 (requires conditional/unconditional RGU offer & First-Class Honours equivalent)' },
    ],
    sections: [
      {
        headingEn: '£8,000 fee reduction for three First-Class Honours Master’s entrants',
        bodyEn:
          'Robert Gordon University’s **RGU International Merit-Based Scholarship for Master’s Students** awards a **£8,000 tuition-fee reduction** to **three** self-funding international students entering any full-time, on-campus postgraduate taught Master’s course in Aberdeen in **September 2027**.\n\nOpen to all countries of residence across every RGU postgraduate subject area, the award is applied directly against your postgraduate tuition fee, **minus any other RGU scholarship or discount already assigned** — meaning it tops up rather than stacks on top of an automatic RGU international discount.',
        bullets: [
          '£8,000 postgraduate tuition-fee reduction (net of any previously assigned RGU discount)',
          'Competitive quota of 3 awards across all full-time on-campus Master’s courses',
          'Open to self-funding international fee-paying students of any nationality/residence',
          'Requires an undergraduate degree equivalent to a UK First-Class Honours (1st) classification',
        ],
        sourceUrls: [
          'https://rgu.ac.uk/study/finance-funding/funding-and-scholarships/rgu-international-merit-based-scholarship-for-masters-students',
        ],
      },
      {
        headingEn: 'Offer precondition, 1 June 2027 deadline & UKVI CAS budgeting',
        bodyEn:
          'Before submitting the separate RGU scholarship application form, you must **already hold an offer** for a full-time on-campus postgraduate course starting in September 2027, meet all conditions of that offer by its stated offer deadline, and lodge the online scholarship form before **1 June 2027**.\n\nBecause only three £8,000 awards are granted university-wide and the award reduces tuition rather than paying living costs, international applicants planning a UK Student Route visa must still prepare full remaining tuition plus UKVI maintenance funds outside London. This guide is informational and not financial or immigration advice — confirm active terms on rgu.ac.uk and UKVI Student Route rules on gov.uk.',
        sourceUrls: [
          'https://rgu.ac.uk/study/finance-funding/funding-and-scholarships/rgu-international-merit-based-scholarship-for-masters-students',
          'https://www.rgu.ac.uk/study/finance-funding/funding-and-scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can Sponsored or online distance-learning Master’s students apply for RGU’s £8,000 Merit Scholarship?',
        answerEn:
          'No. RGU restricts the scholarship to self-funding, international fee-paying students holding an offer for a full-time, on-campus postgraduate Master’s programme starting in September 2027.',
        sourceUrls: [
          'https://rgu.ac.uk/study/finance-funding/funding-and-scholarships/rgu-international-merit-based-scholarship-for-masters-students',
        ],
      },
      {
        questionEn: 'Does the £8,000 RGU Merit Scholarship stack in full with automatic RGU fee discounts?',
        answerEn:
          'No — RGU states that the scholarship provides an £8,000 reduction in postgraduate tuition fees minus any other scholarships already assigned by RGU.',
        sourceUrls: [
          'https://rgu.ac.uk/study/finance-funding/funding-and-scholarships/rgu-international-merit-based-scholarship-for-masters-students',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['robert-gordon-university'],
    relatedGuideSlugs: ['robert-gordon-university-admission-guide'],
    sources: [
      {
        label: 'Robert Gordon University — RGU International Merit-Based Scholarship for Master’s Students (Sep 2027)',
        url: 'https://rgu.ac.uk/study/finance-funding/funding-and-scholarships/rgu-international-merit-based-scholarship-for-masters-students',
      },
      {
        label: 'Robert Gordon University — Funding and Scholarships A–Z Directory',
        url: 'https://www.rgu.ac.uk/study/finance-funding/funding-and-scholarships',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['RGU International Merit Based Scholarship Masters', 'Robert Gordon University £8000 scholarship', 'Aberdeen postgraduate scholarship 2027', 'First Class Honours Master scholarship Scotland'],
  },
  {
    slug: 'memorial-university-early-scholar-program-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'domestic',
    titleEn: 'Memorial University Early Scholar Program Guide (Fall 2027)',
    descriptionEn:
      'Grade 11/Level 2 average bands ($1,000 to $6,000), 1 March domestic deadline, priority registration, and international entrance rules for Memorial University’s Early Scholar Program.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Memorial University of Newfoundland (St. John’s & Grenfell Campuses)' },
      { label: 'Fall 2027 domestic tiers', value: '98%+: CAD 6,000 · 95%–97.9%: CAD 2,000 · 93%–94.9%: CAD 1,000 (non-renewable Year 1)' },
      { label: 'Average formula', value: 'Mean of highest completed Level 2 (Grade 11) / early Level 3 grades in Math, Science & English' },
      { label: 'Domestic deadline', value: 'Apply for undergraduate admission by 1 March of your high-school graduation year' },
    ],
    sections: [
      {
        headingEn: 'Fall 2027 domestic grade bands ($1,000–$6,000) & Level 2 average formula',
        bodyEn:
          'Administered by Memorial University of Newfoundland’s Scholarships and Awards Office, the **Memorial University Early Scholar Program** awards automatic, non-renewable first-year entrance scholarships to qualifying **domestic Canadian high-school applicants** at the point of early acceptance.\n\nFor the **Fall 2027 intake**, domestic students applying for undergraduate admission by **1 March** of their graduation year receive **CAD 6,000** for an early admission average of **98% and higher**, **CAD 2,000** for **95%–97.9%**, or **CAD 1,000** for **93%–94.9%**. Memorial computes the early admission average strictly from the highest completed **Mathematics**, **Science**, and **English** course grades at Level 2 (Grade 11) or Level 3 (Grade 12) completed by the end of Grade 11 — excluding first-semester Grade 12 final marks so semesterized and non-semesterized Canadian provinces are treated identically.',
        bullets: [
          'Automatic consideration upon undergraduate admission application by 1 March (no separate form)',
          'Award value remains fixed once offered at early acceptance (unless upgraded to a larger named scholarship)',
          'Includes priority Fall 2027 / Winter 2028 course registration and potential early St. John’s residence room selection',
          'Credited to your Memorial student account once high-school graduation and full-time 2027–2028 registration are confirmed',
        ],
        sourceUrls: [
          'https://www.mun.ca/scholarships/entrance-scholarships/early-scholar/',
          'https://www.mun.ca/scholarships/entrance-scholarships/',
        ],
      },
      {
        headingEn: 'Named scholarship replacement, Year 2 standing & international entrance review',
        bodyEn:
          'If your final Grade 12 admission average qualifies you for one of Memorial’s higher-value **named entrance scholarships**, that named award replaces your Early Scholar offer; continuing scholarships in Year 2 require achieving **scholarship standing** during Year 1 at Memorial.\n\nNote that the Early Scholar Program’s $1,000–$6,000 grid applies to domestic students, whereas **international high-school applicants** are automatically reviewed for separate **Memorial International Entrance Scholarships** based on academic merit until allocated annual funds are exhausted. This guide is general information rather than financial advice — verify current Memorial Calendar rules and deadlines on mun.ca/scholarships before applying.',
        sourceUrls: [
          'https://www.mun.ca/scholarships/entrance-scholarships/early-scholar/',
          'https://www.mun.ca/scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are first-semester Grade 12 marks included in Memorial’s Early Scholar average?',
        answerEn:
          'No. To treat semesterized and non-semesterized Canadian high schools consistently, Memorial calculates the Early Scholar average from the highest Mathematics, Science, and English grades at Level 2 (Grade 11) or Level 3 completed by the end of Grade 11, excluding first-semester Grade 12 marks.',
        sourceUrls: [
          'https://www.mun.ca/scholarships/entrance-scholarships/early-scholar/',
        ],
      },
      {
        questionEn: 'Do international students qualify under the domestic Early Scholar $1,000–$6,000 grid?',
        answerEn:
          'The $1,000–$6,000 Early Scholar tiers and 1 March cutoff apply to domestic students; international high-school applicants are considered automatically upon admission application for Memorial’s separate merit-based international entrance scholarships until funds are exhausted.',
        sourceUrls: [
          'https://www.mun.ca/scholarships/entrance-scholarships/early-scholar/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael'],
    relatedCollegeSlugs: ['memorial-university-of-newfoundland'],
    relatedGuideSlugs: ['memorial-university-newfoundland-international-guide'],
    sources: [
      {
        label: 'Memorial University of Newfoundland — Memorial University Early Scholar Program (Fall 2027)',
        url: 'https://www.mun.ca/scholarships/entrance-scholarships/early-scholar/',
      },
      {
        label: 'Memorial University of Newfoundland — Entrance Scholarships Overview',
        url: 'https://www.mun.ca/scholarships/entrance-scholarships/',
      },
      {
        label: 'Memorial University of Newfoundland — Scholarships, Bursaries and Awards Office',
        url: 'https://www.mun.ca/scholarships/',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Memorial University Early Scholar Program', 'MUN entrance scholarship Fall 2027', 'Newfoundland high school scholarship 1 March', 'mun.ca early scholar $6000'],
  },
  {
    slug: 'waikato-vice-chancellors-international-excellence-scholarship-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'University of Waikato International Excellence Scholarship',
    descriptionEn:
      'Up to NZD 15,000 tuition support, rolling Trimester A/B/C/H/X deadlines, and MyWaikato application steps for first-time University of Waikato international students.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'University of Waikato (Hamilton & Tauranga campuses, New Zealand)' },
      { label: 'Published value', value: 'Up to NZD 15,000 applied directly towards University of Waikato tuition fees' },
      { label: 'Eligible levels', value: 'First-time international Undergraduate and Postgraduate (Taught) degree entrants across all subjects' },
      { label: 'Trimester cut-offs', value: 'Reviewed monthly: 30 Nov (Trimester A), 31 May (Trimester B), 31 Aug (Trimester C), 31 Oct (H/X)' },
    ],
    sections: [
      {
        headingEn: 'Up to NZD 15,000 tuition credit across Undergraduate & Postgraduate Taught subjects',
        bodyEn:
          'The **Vice-Chancellor’s International Excellence Scholarship** supports high-achieving international students enrolling **for the first time** in a full-time Undergraduate or Postgraduate (Taught) degree at the University of Waikato across Arts, Business & Management, Computer Science, Mathematics, Education, Health, Engineering, Law, Māori & Indigenous Studies, Science, and Social Sciences.\n\nWorth **up to NZD 15,000 towards tuition fees** (as published on waikato.ac.nz in December 2026), the scholarship offsets tuition rather than paying cash living stipends and excludes Higher Research Degrees (which use Waikato’s separate Doctoral Scholarship scheme).',
        bullets: [
          'Up to NZD 15,000 credited towards University of Waikato tuition fees',
          'Covers first-time international Undergraduate and Postgraduate (Taught) entrants across all faculties',
          'Assessed on academic achievement on a rolling monthly basis',
          'Requires lodging an Application to Enrol first so you hold a MyWaikato portal account',
        ],
        sourceUrls: [
          'https://www.waikato.ac.nz/study/scholarships/find-a-scholarship/vice-chancellors-international-excellence-scholarship/',
          'https://www.waikato.ac.nz/study/scholarships/',
        ],
      },
      {
        headingEn: 'Two-step MyWaikato workflow & Trimester A, B, C, H/X closing dates',
        bodyEn:
          'New international applicants cannot open the scholarship form until they **first submit an Application to Enrol** at the University of Waikato. Once your MyWaikato account is active, sign into **MyWaikato**, open the **Scholarships** tab, and submit the Vice-Chancellor’s International Excellence Scholarship application by your intake’s trimester cutoff:\n\n- **Trimester A offers of place:** apply by **30 November**\n- **Trimester B offers of place:** apply by **31 May**\n- **Trimester C offers of place:** apply by **31 August**\n- **Trimester H or X offers of place:** apply by **31 October**\n\nBecause NZD 15,000 covers only part of annual international tuition (for example NZD 42,635/year on Bachelor of Computer Science), recipients must still show full remaining tuition plus Immigration New Zealand living-cost funds. This guide provides general educational guidance, not financial or immigration advice — read the official 167 KB Scholarship Regulations PDF on waikato.ac.nz and check Fee Paying Student Visa rules on immigration.govt.nz.',
        sourceUrls: [
          'https://www.waikato.ac.nz/study/scholarships/find-a-scholarship/vice-chancellors-international-excellence-scholarship/',
          'https://www.waikato.ac.nz/study/qualifications/bachelor-of-computer-science/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I apply for Waikato’s Vice-Chancellor’s International Excellence Scholarship before applying to enrol?',
        answerEn:
          'No. New applicants must complete an Application to Enrol at the University of Waikato first in order to receive MyWaikato login access to the Scholarships tab.',
        sourceUrls: [
          'https://www.waikato.ac.nz/study/scholarships/find-a-scholarship/vice-chancellors-international-excellence-scholarship/',
        ],
      },
      {
        questionEn: 'What are the trimester closing dates for the Waikato International Excellence Scholarship?',
        answerEn:
          'Applications are reviewed monthly and must arrive by 30 November for Trimester A, 31 May for Trimester B, 31 August for Trimester C, or 31 October for Trimester H or X offers of place.',
        sourceUrls: [
          'https://www.waikato.ac.nz/study/scholarships/find-a-scholarship/vice-chancellors-international-excellence-scholarship/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-waikato'],
    relatedGuideSlugs: ['aut-and-university-of-waikato-guide', 'new-zealand-university-scholarships-guide'],
    sources: [
      {
        label: 'University of Waikato — Vice-Chancellor’s International Excellence Scholarship (Up to NZD 15,000)',
        url: 'https://www.waikato.ac.nz/study/scholarships/find-a-scholarship/vice-chancellors-international-excellence-scholarship/',
      },
      {
        label: 'University of Waikato — Scholarships Overview',
        url: 'https://www.waikato.ac.nz/study/scholarships/',
      },
      {
        label: 'University of Waikato — Bachelor of Computer Science Fees & Scholarships',
        url: 'https://www.waikato.ac.nz/study/qualifications/bachelor-of-computer-science/',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['University of Waikato Vice-Chancellors International Excellence Scholarship', 'Waikato NZD 15000 scholarship', 'MyWaikato Trimester A B scholarship', 'study in Hamilton New Zealand scholarship'],
  },
];
