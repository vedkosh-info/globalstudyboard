import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 9C — Dedicated University Admission Guides for 13 Newly Added Regional
// City & Province Hub Institutions Across 4 Peer Destinations:
//   - UK & Ireland (5): Bristol Old Vic Theatre School, The Sheffield College,
//     Newcastle College, Cambridge School of Visual & Performing Arts,
//     Galway Business School
//   - Canada (3): Academy Canada, Université TÉLUQ, Gabriel Dumont Institute
//   - Australia & New Zealand (1): New Zealand Graduate School of Education
//   - India (4): University of Allahabad, Devi Ahilya Vishwavidyalaya,
//     Government Engineering College Kozhikode, Mahatma Gandhi Kashi Vidyapith
//
// All facts and URLs verified live HTTP 200 against official Tier-1 portals on 2026-12-06.
// ─────────────────────────────────────────────────────────────────────────────

export const WAVE9C_HUB_GUIDES: Guide[] = [
  // ─────────────────── UK & IRELAND (5) ───────────────────
  {
    slug: 'bristol-old-vic-theatre-school-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Bristol Old Vic Theatre School Admission Guide',
    descriptionEn:
      'Applying to Bristol Old Vic Theatre School in Clifton: UWE Bristol-validated MA/MFA degrees, Acting Foundation pathways, direct fee-free auditions, and visa rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & status', value: 'Conservatoire drama school at 1–3 Downside Road, Clifton, Bristol BS8 2XF; associate school of UWE Bristol (registered HE provider since Aug 2022)' },
      { label: 'Postgraduate degrees', value: 'MFA Professional Acting (40 weeks), MFA Professional Voice Studies, MA Screen Acting, MA Drama Directing, MA Drama Writing & MA Performance Design (38 weeks)' },
      { label: 'Foundation pathways', value: 'Acting for Stage & Screen Foundation (2-term full-time or 3-term part-time) and 10-week Acting Summer Intensive' },
      { label: 'Application rule', value: 'Direct online application to BOVTS (not UCAS); strictly 1 course per cycle; £0 application and audition fee (2027 entry closes 1 March 2027)' },
    ],
    sections: [
      {
        headingEn: 'Clifton conservatoire training & UWE Bristol degree validation',
        bodyEn:
          'Operating from Downside Road in Clifton, Bristol, Bristol Old Vic Theatre School (BOVTS) trains small, collaborative cohorts across stage performance, screen production, directing, dramatic writing, voice pedagogy, and performance design. Since 1 August 2022, BOVTS has operated as an associate school of the University of the West of England (UWE Bristol), which serves as its Office for Students-registered Higher Education provider and confers its validated degrees on a vocational pass/fail basis rather than honours classifications.\n\nFull-time postgraduate training spans six specialist awards: the 40-week Master of Fine Arts (MFA) in Professional Acting and five 38-week programmes — MFA Professional Voice Studies (voice and dialect coaching), MA Screen Acting (including BOVTV location shoots, self-tape craft, and Spotlight showreel preparation), MA Drama Directing, MA Drama Writing, and MA Performance Design. Alongside postgraduate degrees, the School runs three non-degree Acting Foundation pathways: a two-term full-time course, a three-term part-time course, and a ten-week Acting Summer Intensive.',
        sourceUrls: [
          'https://oldvic.ac.uk/about-us/',
          'https://oldvic.ac.uk/degree-courses/',
          'https://oldvic.ac.uk/acting-foundation-courses/',
          'https://oldvic.ac.uk/course/ma-screen-acting/',
        ],
      },
      {
        headingEn: 'Direct single-course applications, zero audition fees & March deadline',
        bodyEn:
          'Unlike standard UK university courses, BOVTS does not process applications through UCAS. Every candidate applies directly through the individual course page on the School’s portal, and BOVTS has removed application and audition fees across its courses. Applicants may submit only one application for a single course per admissions year; unsuccessful candidates cannot reapply within the same cycle, though there is no cap on reapplying in subsequent years.\n\nFor the 2027–2028 academic year, full-time postgraduate applications open on 1 October 2026 and close on 1 March 2027. Selection relies on multi-stage auditions, screen exercises, design portfolios, writing samples, or directing interviews tailored to each discipline; because cohorts are kept deliberately small, the School does not issue post-audition or post-interview feedback.',
        sourceUrls: [
          'https://oldvic.ac.uk/degree-courses/',
          'https://oldvic.ac.uk/about-us/faqs/',
        ],
      },
      {
        headingEn: 'UK & Common Travel Area home fees, funding & Bristol housing',
        audience: 'domestic',
        bodyEn:
          'Under UWE Bristol’s fee policy, BOVTS classifies UK nationals and permanent Irish residents (under the UK–Ireland Common Travel Area arrangement) as home fee payers. On the published 2027/28 postgraduate schedule, UK tuition stands at £18,000 for 38-week MA courses, £19,500 for the 38-week MFA Professional Voice Studies, and £28,000 for the 40-week MFA Professional Acting (compared with 2026/27 UK postgraduate fees of £16,500 and £27,150).\n\nBOVTS does not own halls of residence; enrolled trainees rent privately in Clifton, Redland, and neighbouring Bristol districts with guidance from the Admissions team. Acting Foundation applicants from underrepresented backgrounds or South West England can submit the additional bursary form referenced on the course fee pages.',
        sourceUrls: [
          'https://oldvic.ac.uk/about-us/fees-and-financial-support/',
          'https://oldvic.ac.uk/about-us/faqs/',
          'https://oldvic.ac.uk/acting-foundation-courses/',
        ],
      },
      {
        headingEn: 'International fee status & course-by-course UK study visa restrictions',
        audience: 'international',
        bodyEn:
          'Non-UK nationals (including EU/EEA citizens without UK settled/pre-settled or Irish Common Travel Area status) are assessed as international fee payers — for example, £27,010 on 38-week postgraduate courses and £27,150 on 40-week MFA Professional Acting on the 2026/27 schedule.\n\nCrucially, prospective international applicants must check visa sponsorship eligibility on each individual course page before preparing audition pieces: the MFA Professional Acting page explicitly states that for 2027–28 entry the School can only consider UK/Irish passport holders or international applicants who already hold a right to study in the UK without requiring study-visa sponsorship, whereas short-course trainees (such as the 10-week Summer Intensive) check UK Standard Visitor rules. This is general guidance, not immigration or financial advice; rules and course sponsorship change frequently — verify your visa and fee status directly with BOVTS Admissions and on gov.uk before acting.',
        sourceUrls: [
          'https://oldvic.ac.uk/course/mfa-professional-acting/',
          'https://oldvic.ac.uk/about-us/fees-and-financial-support/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which university validates degrees studied at Bristol Old Vic Theatre School?',
        answerEn:
          'Bristol Old Vic Theatre School is an associate school of the University of the West of England (UWE Bristol), which serves as its Office for Students-registered Higher Education provider and awards its MA and MFA qualifications on a pass/fail conservatoire assessment model.',
        sourceUrls: [
          'https://oldvic.ac.uk/course/ma-screen-acting/',
          'https://oldvic.ac.uk/about-us/fees-and-financial-support/',
        ],
      },
      {
        questionEn: 'Do applicants apply to Bristol Old Vic Theatre School through UCAS or pay an audition fee?',
        answerEn:
          'Neither. Since 2023 entry all applications have been submitted directly to the School with no application or audition fee, and candidates may apply to only one BOVTS course per admissions year.',
        sourceUrls: [
          'https://oldvic.ac.uk/about-us/faqs/',
        ],
      },
      {
        questionEn: 'Can applicants who need a UK Student visa apply for MFA Professional Acting in 2027–28?',
        answerEn:
          'No. The School’s MFA Professional Acting page states that for the 2027–28 academic year it cannot consider applicants who require a visa to study in the UK; only applicants with a UK/Irish passport or existing UK study permission without visa sponsorship are eligible for that intake.',
        sourceUrls: [
          'https://oldvic.ac.uk/course/mfa-professional-acting/',
        ],
      },
    ],
    relatedCollegeSlugs: ['bristol-old-vic-theatre-school', 'uwe-bristol', 'university-of-bristol'],
    relatedExamSlugs: ['ielts'],
    relatedGuideSlugs: ['uwe-bristol-admission-guide', 'how-to-get-admission-in-university-of-bristol'],
    sources: [
      {
        url: 'https://oldvic.ac.uk/about-us/',
        label: 'About Us — Bristol Old Vic Theatre School',
      },
      {
        url: 'https://oldvic.ac.uk/degree-courses/',
        label: 'Full-Time Postgraduate Training (MA & MFA) — Bristol Old Vic Theatre School',
      },
      {
        url: 'https://oldvic.ac.uk/acting-foundation-courses/',
        label: 'Acting Foundation Courses — Bristol Old Vic Theatre School',
      },
      {
        url: 'https://oldvic.ac.uk/course/ma-screen-acting/',
        label: 'MA Screen Acting & UWE Bristol Awarding Body — Bristol Old Vic Theatre School',
      },
      {
        url: 'https://oldvic.ac.uk/course/mfa-professional-acting/',
        label: 'MFA Professional Acting & 2027–28 Visa Notice — Bristol Old Vic Theatre School',
      },
      {
        url: 'https://oldvic.ac.uk/about-us/fees-and-financial-support/',
        label: 'Fees and Financial Support — Bristol Old Vic Theatre School',
      },
      {
        url: 'https://oldvic.ac.uk/about-us/faqs/',
        label: 'Admissions FAQs — Bristol Old Vic Theatre School',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Bristol Old Vic Theatre School admission', 'BOVTS MFA Professional Acting MA Screen Acting', 'UWE Bristol validated drama degrees', 'Acting Foundation Clifton Bristol'],
    tags: ['more-uk-ireland-universities', 'studying-art-design-and-architecture-uk-ireland'],
  },

  {
    slug: 'the-sheffield-college-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'The Sheffield College & UC Sheffield Admission Guide',
    descriptionEn:
      'Guide to UC Sheffield and The Sheffield College in South Yorkshire: UCAS HNCs, HNDs, HTQs, Foundation Degrees, BA Top-Ups, Student Finance, and Hillsborough EFL.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Main hub & scale', value: 'Granville Road (S2 2RL), Hillsborough, Peaks & Sheffield city sites; ~12,825 learners and apprentices across ~336 qualifications (2025/26)' },
      { label: 'Higher education arm', value: 'UC Sheffield: HNCs, HNDs, HN Flex, Institute-approved HTQs, two-year Foundation Degrees & one-year BA Top-Up degrees' },
      { label: 'Published UK HE tuition', value: '£7,950/year full-time on 2025/26 schedule for BA Top-Up, Foundation Degree, HND & HNC (£3,975–£5,300 part-time; £4,700 part-time ITT)' },
      { label: 'International EFL route', value: 'Hillsborough campus English as a Foreign Language with IELTS Focus (Course Code P00114; £275/wk for 2–14 wks, £255/wk for 15–33 wks)' },
    ],
    sections: [
      {
        headingEn: 'UC Sheffield university-level pathways & South Yorkshire campuses',
        bodyEn:
          'Serving roughly 12,825 students and apprentices across Granville Road, Hillsborough, Peaks Campus, and specialist centres in South Yorkshire, The Sheffield College delivers its university-level portfolio through UC Sheffield. Rather than jumping straight into a three-year lecture-hall degree, students can stack Level 4 Higher National Certificates (HNCs), Level 5 Higher National Diplomas (HNDs), modular HN Flex units, two-year Foundation Degrees, and one-year BA Top-Up honours degrees taught by the same tutor teams.\n\nUC Sheffield also offers employer-backed Higher Technical Qualifications (HTQs) approved by the Institute for Apprenticeships and Technical Education across five phased sectors: Business Leadership and Management, Construction, Computing and Digital, Engineering, and Health, alongside specialist Foundation Degrees in Dental Technology, Games Development, Music Performance and Production, Policing Studies, and Bakery, Confectionery and Patisserie Science.',
        sourceUrls: [
          'https://www.sheffcol.ac.uk/about-us',
          'https://ucsheffield.sheffcol.ac.uk/courses',
          'https://ucsheffield.sheffcol.ac.uk/courses/htqs',
          'https://ucsheffield.sheffcol.ac.uk/courses/foundation-degree-and-top-ups',
        ],
      },
      {
        headingEn: 'Entry qualifications from T Levels, BTECs, A-Levels & Access to HE',
        bodyEn:
          'Level 4 HNCs, HTQs, and Foundation Degrees welcome school-leavers progressing from A-Levels, T Levels, BTEC Nationals, or Advanced Apprenticeships as well as adult returners completing 19+ Access to Higher Education Diplomas. Applicants who already hold a relevant two-year Foundation Degree or HND apply directly into a one-year full-time (or two-year part-time) BA Top-Up or HND progression route.\n\nWhere a creative, health, or technical subject specifies an interview or practical review, UC Sheffield sends alerts through the UCAS Track portal after initial academic screening.',
        sourceUrls: [
          'https://ucsheffield.sheffcol.ac.uk/courses/hncs-and-hnds',
          'https://ucsheffield.sheffcol.ac.uk/courses/foundation-degree-and-top-ups',
          'https://ucsheffield.sheffcol.ac.uk/how-to-apply',
        ],
      },
      {
        headingEn: 'UK UCAS 10-step application, £7,950 fee cap & Student Finance England',
        audience: 'domestic',
        bodyEn:
          'UK full-time higher education applicants apply through UCAS (selecting up to five course choices, completing the 4,000-character / 47-line personal statement, attaching an academic reference, and paying the UCAS fee; current Sheffield College students enter a tutor-issued buzzword). On UC Sheffield’s published 2025/26 fee table, full-time annual tuition is £7,950 across BA Top-Up Degrees (1 year), Foundation Degrees (2 years), HNDs (2 years or 1-year top-up), and HNCs (1 year), with part-time rates of £3,975–£5,300 and £4,700 for part-time Initial Teacher Training.\n\nEligible UK students fund tuition and living costs through The Student Loans Company / Student Finance England (with three SFE-aligned termly liability points: 25%, 50%, and 100%), and learners who previously used a 19+ Advanced Learner Loan for a recognised Access to HE Diploma have that Access loan balance written off upon completing a full degree.',
        sourceUrls: [
          'https://ucsheffield.sheffcol.ac.uk/how-to-apply',
          'https://ucsheffield.sheffcol.ac.uk/paying-for-your-course',
        ],
      },
      {
        headingEn: 'International applications, Hillsborough EFL (P00114) & UK visa rules',
        audience: 'international',
        bodyEn:
          'The Sheffield College’s dedicated International Courses portal centres on face-to-face English as a Foreign Language (EFL) and EFL Summer School study at the Hillsborough campus Adult Learning Centre, including English as a Foreign Language with IELTS Focus (Course Code P00114, minimum age 16, termly enrolment following a diagnostic speaking, listening, reading, writing, vocabulary, and grammar placement test). Published tuition for P00114 is £275 per week for 2–14 weeks or £255 per week for 15–33 weeks, payable in full before course start (external Trinity, Cambridge, or IELTS exam booking fees of roughly £100–£200 are paid separately).\n\nInternational applicants download and return the College’s International Office application form by email or post rather than using UCAS for EFL study, then check whether a UK Short-Term Study Visa (6–11 months for English language courses) or Standard Visitor route applies. Verify current UKVI sponsorship scope for any higher-education course directly with admissions@sheffcol.ac.uk and on gov.uk before acting; this guide is factual information, not immigration or financial advice.',
        sourceUrls: [
          'https://www.sheffcol.ac.uk/international-courses',
          'https://www.sheffcol.ac.uk/international/courses/how-to-apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much are full-time Foundation Degree, HND, and BA Top-Up fees at UC Sheffield?',
        answerEn:
          'On UC Sheffield’s published 2025/26 higher education schedule, full-time annual tuition is £7,950 for BA Top-Up Degrees, Foundation Degrees, HNDs, and HNCs; always confirm the current cycle’s Office for Students Fee Summary with the College before enrolling.',
        sourceUrls: [
          'https://ucsheffield.sheffcol.ac.uk/paying-for-your-course',
        ],
      },
      {
        questionEn: 'Which sectors have Higher Technical Qualifications (HTQs) at UC Sheffield?',
        answerEn:
          'UC Sheffield lists Institute-approved Level 4 and Level 5 HTQs across Business Leadership and Management, Construction, Computing and Digital, Engineering, and Health.',
        sourceUrls: [
          'https://ucsheffield.sheffcol.ac.uk/courses/htqs',
        ],
      },
      {
        questionEn: 'How do international students enrol in English with IELTS Focus at The Sheffield College?',
        answerEn:
          'Applicants aged 16 or over submit the International Office application form directly for Course Code P00114 at Hillsborough campus, sit a four-skill + grammar/vocabulary placement test prior to termly enrolment, pay course fees upfront, and arrange the appropriate UK visa if required.',
        sourceUrls: [
          'https://www.sheffcol.ac.uk/international-courses',
          'https://www.sheffcol.ac.uk/international/courses/how-to-apply',
        ],
      },
    ],
    relatedCollegeSlugs: ['the-sheffield-college', 'sheffield-hallam-university', 'university-of-sheffield'],
    relatedExamSlugs: ['a-levels'],
    relatedGuideSlugs: ['sheffield-hallam-university-admission-guide', 'how-to-get-admission-in-university-of-sheffield'],
    sources: [
      {
        url: 'https://www.sheffcol.ac.uk/about-us',
        label: 'About Us & 2025/26 Student Statistics — The Sheffield College',
      },
      {
        url: 'https://ucsheffield.sheffcol.ac.uk/courses',
        label: 'University-Level Qualifications — UC Sheffield',
      },
      {
        url: 'https://ucsheffield.sheffcol.ac.uk/courses/hncs-and-hnds',
        label: 'HNCs and HNDs — UC Sheffield',
      },
      {
        url: 'https://ucsheffield.sheffcol.ac.uk/courses/htqs',
        label: 'Higher Technical Qualifications (HTQs) — UC Sheffield',
      },
      {
        url: 'https://ucsheffield.sheffcol.ac.uk/courses/foundation-degree-and-top-ups',
        label: 'Foundation Degrees & Top-Up Degrees — UC Sheffield',
      },
      {
        url: 'https://ucsheffield.sheffcol.ac.uk/how-to-apply',
        label: '10-Step UCAS Application Guide — UC Sheffield',
      },
      {
        url: 'https://ucsheffield.sheffcol.ac.uk/paying-for-your-course',
        label: 'Higher Education Tuition Fees & Student Finance — UC Sheffield',
      },
      {
        url: 'https://www.sheffcol.ac.uk/international-courses',
        label: 'International EFL Courses (Course Code P00114) — The Sheffield College',
      },
      {
        url: 'https://www.sheffcol.ac.uk/international/courses/how-to-apply',
        label: 'How to Apply (International Office) — The Sheffield College',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['The Sheffield College admission', 'UC Sheffield HNC HND HTQ Foundation Degree', 'UC Sheffield BA Top-Up £7,950', 'Hillsborough EFL IELTS Focus P00114'],
    tags: ['more-uk-ireland-universities', 'applying-to-uk-ireland-in-depth'],
  },

  {
    slug: 'newcastle-college-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Newcastle College University Centre Admission Guide',
    descriptionEn:
      'Admission guide to Newcastle College University Centre (NCUC): 60+ Rye Hill & Wallsend degrees, HTQs, direct free international applications, UKVI CAS, and £1,500 scholarships.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & group', value: 'Rye Hill Campus in Newcastle upon Tyne + Energy Academy (Wallsend); part of NCG with 13,000+ learners and UKVI Student Sponsor licence' },
      { label: 'University Centre scope', value: '60+ Honours degrees, 1-year Level 6 Top-Ups, 12 HTQs & Master’s degrees (incl. Aircraft Maintenance Engineering, Games Tech, Fine Art & Energy Engineering)' },
      { label: 'International route', value: 'Apply directly and free via International Application Pack to international@ncl-coll.ac.uk (do NOT apply via UCAS as an international student)' },
      { label: 'English & scholarship', value: 'Level 6–7: IELTS 6.0 (min 5.5), PTE 59, TOEFL iBT 72, or Cambridge 162–230 (Level 3–5 requires UKVI SELT); £1,500 International Student Scholarship on degrees' },
    ],
    sections: [
      {
        headingEn: 'Rye Hill Campus, Energy Academy & NCG degree-awarding ecosystem',
        bodyEn:
          'Situated ten minutes’ walk from central Newcastle upon Tyne as the flagship college of the national NCG group, Newcastle College educates around 13,000 learners across ten specialist buildings and £8 million+ of dedicated higher education studios at Newcastle College University Centre (NCUC). Its facilities span cyber-security and XR suites, creative production studios, advanced manufacturing robotics, the Aviation Academy, and the Energy Academy in Wallsend for renewable and subsea engineering.\n\nNCUC offers over 60 industry-aligned qualifications, including 12 Higher Technical Qualifications (HTQs), three-year Honours degrees (such as BSc Hons Aircraft Maintenance Engineering, BA Hons Fine Art, and BA Hons Illustration), one-year Level 6 Top-Up degrees (Computing, Games Technologies, Energy Engineering, Electrical Electronic Engineering, Mechanical Manufacturing Engineering, Film/TV, and Interior Design), and 12-month Master’s degrees such as MSc Games Design and Development, MA Illustration and Digital Design, and MA Childhood and Youth Wellbeing Studies.',
        sourceUrls: [
          'https://www.ncl-coll.ac.uk/about-the-college/',
          'https://www.ncuc.ac.uk/you-and-ncuc/',
          'https://www.ncuc.ac.uk/international/international-degrees/',
        ],
      },
      {
        headingEn: 'Qualification levels, UK ENIC comparability & English test rules',
        bodyEn:
          'Entry onto three-year Level 6 Honours degrees requires a relevant Level 3 qualification (A-Levels, BTEC, Access to HE, or international equivalent equated via UK ENIC) alongside GCSE grade 4/C equivalents in English and mathematics where specified. One-year Level 6 Top-Up degrees require a completed Level 5 Foundation Degree or HND, while Level 7 Master’s courses require a UK Honours degree equivalent. Experienced applicants can also request module or full-year exemptions under NCUC’s Recognise Me prior-learning service.\n\nInternational English rules split sharply by RQF level: candidates requiring a Student visa for Level 3, 4, or 5 courses must present a UKVI-approved Secure English Language Test (IELTS Academic UKVI or Pearson PTE Academic UKVI) dated within two years of course start. For Level 6 Honours/Top-Up and Level 7 Master’s degrees, a UKVI SELT is not mandatory; NCUC accepts centre-based IELTS Academic 6.0 overall (minimum 5.5 per skill), PTE Academic 59 in each component (online PTE excluded), TOEFL iBT 72 overall (min R18, W20, L17, S20; Special Home Edition excluded), or Cambridge FCE/CAE/CPE 162–230.',
        sourceUrls: [
          'https://www.ncuc.ac.uk/you-and-ncuc/',
          'https://www.ncuc.ac.uk/international/international-entry-requirements/',
        ],
      },
      {
        headingEn: 'UK domestic applications, Recognise Me RPL & cash bursaries',
        audience: 'domestic',
        bodyEn:
          'UK-domiciled applicants apply for full-time undergraduate degrees through UCAS or NCUC’s online course-application portal, and directly to NCUC for part-time, adult 19+, Higher Technical Qualification, and postgraduate Master’s study.\n\nEligible UK higher education students access Student Finance England tuition and maintenance support alongside NCUC support packages (including published cash bursaries of up to £1,000 and campus meal allowances for qualifying students — check current household-income and course criteria on ncuc.ac.uk).',
        sourceUrls: [
          'https://www.ncuc.ac.uk/you-and-ncuc/',
          'https://www.ncl-coll.ac.uk/about-the-college/',
        ],
      },
      {
        headingEn: 'Direct international pack, visa interview, 50% deposit & £1,500 scholarship',
        audience: 'international',
        bodyEn:
          'NCUC instructs international applicants NOT to apply via UCAS or the domestic website form. Instead, candidates download the International Application Pack and email it free of charge to international@ncl-coll.ac.uk with a colour passport copy, certified transcripts/certificates, English scores, and any prior UK visas (applicants whose last qualification is over five years old must add a statement of purpose, full CV, and employer references covering the study gap). NCUC aims to issue Conditional Offers within 10 working days and strictly enforces UKVI Academic Progression (your new course must sit above your highest prior UK qualification level).\n\nVisa-requiring offer-holders complete an online admissions interview, pay the Conditional Offer deposit (typically 50% of first-year tuition plus registration fee for RQF Levels 3–7, or 100% on most RQF Level 3 courses), and receive a Confirmation of Acceptance for Studies (CAS). Degree-level Bachelor’s and Master’s applicants are automatically considered for NCUC’s £1,500 International Student Scholarship fee discount. This is general guidance, not immigration or financial advice — verify current fees, deposit rules, and UKVI Student visa requirements on ncuc.ac.uk and gov.uk before acting.',
        sourceUrls: [
          'https://www.ncuc.ac.uk/international/how-to-apply-as-an-international-student/',
          'https://www.ncuc.ac.uk/international/international-entry-requirements/',
          'https://www.ncuc.ac.uk/international/fees-and-scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Should international students apply to Newcastle College University Centre through UCAS?',
        answerEn:
          'No. NCUC explicitly asks international applicants not to submit applications through UCAS or the domestic web portal; international applications are processed free of charge by emailing the completed International Application Pack and documents to international@ncl-coll.ac.uk.',
        sourceUrls: [
          'https://www.ncuc.ac.uk/international/how-to-apply-as-an-international-student/',
        ],
      },
      {
        questionEn: 'Does Newcastle College accept TOEFL Home Edition or PTE Online for Level 6–7 degrees?',
        answerEn:
          'No. For Level 6 Honours/Top-Up and Level 7 Master’s entry, NCUC accepts centre-based IELTS Academic (6.0, min 5.5), PTE Academic (min 59 per skill), TOEFL iBT (72 overall), and Cambridge 162–230, and explicitly excludes PTE Online and TOEFL iBT Special Home Edition.',
        sourceUrls: [
          'https://www.ncuc.ac.uk/international/international-entry-requirements/',
        ],
      },
      {
        questionEn: 'How does the £1,500 International Student Scholarship at NCUC work?',
        answerEn:
          'International applicants for NCUC Bachelor’s or Master’s degree programmes are automatically assessed for the £1,500 International Student Scholarship, applied as a tuition-fee discount; no separate scholarship form is required.',
        sourceUrls: [
          'https://www.ncuc.ac.uk/international/fees-and-scholarships/',
        ],
      },
    ],
    relatedCollegeSlugs: ['newcastle-college', 'newcastle-university', 'northumbria-university'],
    relatedExamSlugs: ['a-levels', 'ielts', 'pte-academic', 'toefl', 'cambridge-b2-first', 'cambridge-c1-advanced'],
    relatedGuideSlugs: ['northumbria-university-admission-guide', 'how-to-get-admission-in-newcastle-university'],
    sources: [
      {
        url: 'https://www.ncl-coll.ac.uk/about-the-college/',
        label: 'About Newcastle College & NCG — Newcastle College',
      },
      {
        url: 'https://www.ncuc.ac.uk/you-and-ncuc/',
        label: 'You and NCUC (Degrees, HTQs & Recognise Me) — Newcastle College University Centre',
      },
      {
        url: 'https://www.ncuc.ac.uk/international/international-degrees/',
        label: 'International Degrees — Newcastle College University Centre',
      },
      {
        url: 'https://www.ncuc.ac.uk/international/international-entry-requirements/',
        label: 'International Entry & English Requirements — Newcastle College University Centre',
      },
      {
        url: 'https://www.ncuc.ac.uk/international/how-to-apply-as-an-international-student/',
        label: 'How to Apply as an International Student — Newcastle College University Centre',
      },
      {
        url: 'https://www.ncuc.ac.uk/international/fees-and-scholarships/',
        label: 'International Fees, Deposits & £1,500 Scholarship — Newcastle College University Centre',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Newcastle College University Centre admission', 'NCUC international application pack', 'Newcastle College Rye Hill degrees HTQs', 'NCUC £1,500 international scholarship'],
    tags: ['more-uk-ireland-universities', 'applying-to-uk-ireland-in-depth'],
  },

  {
    slug: 'cambridge-school-of-visual-and-performing-arts-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'CSVPA Cambridge Admission Guide: Art, Design & Drama',
    descriptionEn:
      'Applying to Cambridge School of Visual & Performing Arts (CSVPA): UAL Foundation diplomas, Falmouth-validated BA and Hearst UK MA degrees, portfolios, and English scores.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Provider & regulator', value: 'Specialist creative arts school in Cambridge registered with the Office for Students under Cambridge Arts & Sciences Limited (UKPRN 10010308)' },
      { label: 'Awarding bodies', value: 'UAL Awarding Body (Level 3 & 4 Extended/Foundation Diplomas) and Falmouth University (all BA Hons, Graduate Diploma & MA degrees)' },
      { label: 'Industry partnership', value: 'Master’s programmes delivered in partnership with Hearst Magazines UK (publisher of ELLE, Harper’s Bazaar, Esquire & Cosmopolitan)' },
      { label: 'English benchmarks', value: 'BA & GradDip: IELTS 5.5 (min 5.5), PTE 59, or TOEFL iBT 72; MA pathways: IELTS 6.5 (min 5.5), PTE 61 (min 59), or TOEFL iBT 88' },
    ],
    sections: [
      {
        headingEn: 'Studio degrees in Cambridge: UAL, Falmouth University & Hearst UK',
        bodyEn:
          'Registered with the UK Office for Students (UKPRN 10010308), Cambridge School of Visual & Performing Arts (CSVPA) combines studio-intensive creative training in Cambridge with externally validated UK awards. At pre-degree and diploma level, University of the Arts London (UAL) Awarding Body validates CSVPA’s Level 3 Extended Diplomas (Creative Practice: Art, Design & Communication; Performing Arts – Drama; Music Production & Performance), Level 3 & 4 Foundation Diplomas in Art & Design across specialist pathways, and the Level 4 Professional Diploma in Performance.\n\nAt higher education level, Falmouth University validates all six BA (Hons) degrees — Fashion, Fashion Branding & Creative Communication, Graphic Design, Illustration, Visual Communication, and Creative Intelligence & Innovation (plus integrated foundation-year routes) — alongside the Graduate Diploma in Art & Design, Pre-Master’s, and five Master’s programmes (MA Art & Design, MA Fashion: Design, MA Fashion: Branding & Creative Communication, MA Visual Communication: Graphic Design, and MA Visual Communication: Illustration & Animation) delivered in industry partnership with Hearst Magazines UK.',
        sourceUrls: [
          'https://www.csvpa.com/validations-partnerships/',
          'https://www.csvpa.com/office-for-students/',
        ],
      },
      {
        headingEn: 'Portfolios, auditions & English language matrices across BA and MA levels',
        bodyEn:
          'Admission across CSVPA hinges on creative readiness — a structured visual portfolio for art, fashion, and communication design tracks, or a practical audition for drama, musical theatre, and music pathways — paired with academic transcripts, a personal statement, and an admissions interview where required. Academic qualifications must be completed within five years of the intake start date, and English tests within two years.\n\nFor non-SELT-requiring degree entrants, CSVPA’s Academic Board table sets IELTS 5.5 overall (min 5.5 per skill), PTE Academic 59 (min 59), TOEFL iBT 72 (R18, L17, S19, W17), or Cambridge B2 First 162 for all BA (Hons) courses and the Graduate Diploma in Art & Design. Master’s pathways step up to IELTS 6.5 overall (min 5.5 per skill), PTE Academic 61 (min 59), TOEFL iBT 88 (R20, L20, S21, W21), or Cambridge C1 Advanced 176 (min 162), with published high-school English waivers including IB English (5 SL / 4 HL), IGCSE C/5, and CBSE/CISCE Class XII English at 75%+.',
        sourceUrls: [
          'https://www.csvpa.com/admissions/',
          'https://www.csvpa.com/english-requirements/',
        ],
      },
      {
        headingEn: 'UK home applicant routes: UCAS undergraduate vs direct diplomas & MA',
        audience: 'domestic',
        bodyEn:
          'Application channels for UK home students depend on qualification level: candidates applying for BA (Hons) undergraduate degrees submit through UCAS (and may also enter via UCAS Clearing or late applications if places remain), whereas UK applicants for Level 3/4 Pre-Degree and Foundation diplomas or postgraduate Graduate Diploma and Master’s programmes apply directly via CSVPA’s online application form.\n\nSuccessful candidates receive Conditional or Unconditional offers by email or UCAS Track, and must accept through the same channel used to apply.',
        sourceUrls: [
          'https://www.csvpa.com/admissions/',
        ],
      },
      {
        headingEn: 'International direct/UCAS entry, CAS issuance & UK Student Route visas',
        audience: 'international',
        bodyEn:
          'International and EU students have flexible application entry: undergraduate BA (Hons) candidates may apply either directly through CSVPA’s online form or via UCAS, while Foundation/Extended Diploma and postgraduate applicants apply directly online. Applicants under age 18 should also note CSVPA’s alignment with AEGIS-accredited UK guardianship standards.\n\nOnce all academic, portfolio/audition, and English conditions are satisfied (making the offer Unconditional) and the required tuition deposit is paid, CSVPA issues the Confirmation of Acceptance for Studies (CAS) number required for a UK Student Route visa (required for full-time study exceeding six months). This is general information, not immigration or financial advice; rules and fees change each cycle — verify current tuition schedules and UKVI visa rules on csvpa.com and gov.uk before acting.',
        sourceUrls: [
          'https://www.csvpa.com/admissions/',
          'https://www.csvpa.com/validations-partnerships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Who awards the degrees studied at CSVPA in Cambridge?',
        answerEn:
          'Falmouth University validates and awards CSVPA’s BA (Hons) undergraduate degrees, Graduate Diploma in Art & Design, and MA postgraduate degrees (delivered in partnership with Hearst Magazines UK), while the University of the Arts London (UAL) Awarding Body validates CSVPA’s Level 3 and Level 4 Extended and Foundation Diplomas.',
        sourceUrls: [
          'https://www.csvpa.com/validations-partnerships/',
        ],
      },
      {
        questionEn: 'Do international undergraduate applicants to CSVPA have to use UCAS?',
        answerEn:
          'No. CSVPA’s admissions matrix allows international undergraduate BA (Hons) candidates to apply either directly via CSVPA’s online application form or through UCAS, whereas UK home undergraduate applicants apply through UCAS.',
        sourceUrls: [
          'https://www.csvpa.com/admissions/',
        ],
      },
      {
        questionEn: 'What IELTS or CBSE/CISCE Class XII English score does CSVPA accept?',
        answerEn:
          'For non-SELT degree entry, CSVPA lists IELTS 5.5 (minimum 5.5 in each element) for BA (Hons) and Graduate Diploma courses, IELTS 6.5 (minimum 5.5 per element) for MA pathways, or 75% in CBSE or CISCE Indian Standard XII English completed within five years of intake; verify whether UKVI requires a SELT for pre-degree levels before booking.',
        sourceUrls: [
          'https://www.csvpa.com/english-requirements/',
        ],
      },
    ],
    relatedCollegeSlugs: ['cambridge-school-of-visual-and-performing-arts', 'anglia-ruskin-university', 'university-of-cambridge'],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts', 'pte-academic', 'toefl', 'cambridge-b2-first', 'cambridge-c1-advanced'],
    relatedGuideSlugs: ['anglia-ruskin-university-admission-guide', 'how-to-get-admission-in-university-of-cambridge'],
    sources: [
      {
        url: 'https://www.csvpa.com/validations-partnerships/',
        label: 'Validations & Partnerships (UAL, Falmouth University & Hearst Magazines UK) — CSVPA',
      },
      {
        url: 'https://www.csvpa.com/office-for-students/',
        label: 'Office for Students Transparency & Provider Registration — CSVPA',
      },
      {
        url: 'https://www.csvpa.com/admissions/',
        label: 'Admissions Process, UCAS vs Direct Routes & CAS — CSVPA',
      },
      {
        url: 'https://www.csvpa.com/english-requirements/',
        label: 'English Language Requirements Matrix — CSVPA',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Cambridge School of Visual & Performing Arts admission', 'CSVPA Falmouth University BA MA degrees', 'CSVPA UAL Foundation Diploma portfolio', 'CSVPA Hearst Magazines UK Master’s'],
    tags: ['more-uk-ireland-universities', 'studying-art-design-and-architecture-uk-ireland'],
  },

  {
    slug: 'galway-business-school-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Galway Business School Admission Guide: QQI & CAO',
    descriptionEn:
      'Admission guide to Galway Business School in Salthill, Galway: QQI NFQ Level 6–8 degrees, TrustEd Ireland mark, CAO code GB001, non-EU deadlines, and B2 English rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & statutory mark', value: 'GCI House, Salthill, Galway H91 CDW4; QQI-validated college authorised on 26 Jan 2026 to use the TrustEd Ireland mark (Higher Education Pathway)' },
      { label: 'NFQ degree ladder', value: 'Higher Certificate in Business (Level 6 exit, 120 ECTS), Bachelor of Business (Level 7, CAO GB001), BBus Hons International Business & BA Hons Enterprise Management (Level 8)' },
      { label: 'Published EU fees', value: 'From €5,100/year for NFQ Level 6/7 business programmes and from €5,550/year for NFQ Level 8 Honours programmes (non-EU schedule published separately)' },
      { label: 'Non-EU deadlines & English', value: '1 July (September intake) & 31 October (January intake); IELTS 6.0 / PTE 59 / CEFR B2+ plus mandatory 3-week online pre-sessional business English' },
    ],
    sections: [
      {
        headingEn: 'Salthill campus, QQI validation & TrustEd Ireland statutory authorisation',
        bodyEn:
          'Located at GCI House on the Salthill coast in Galway (H91 CDW4) alongside sister language provider Galway Cultural Institute, Galway Business School (GBS) teaches small seminar cohorts of roughly 20 to 40 learners drawn from around 20 nationalities. Its degrees are validated by Quality and Qualifications Ireland (QQI) on the Irish National Framework of Qualifications (NFQ) and covered by statutory Irish Learner Protection arrangements. On 26 January 2026, QQI formally authorised GBS to carry the TrustEd Ireland international education mark under the Higher Education Pathway.\n\nUndergraduate business study spans a three-year NFQ Level 7 Bachelor of Business (with a 120-ECTS NFQ Level 6 Higher Certificate in Business exit award after Stages 1 and 2) and two NFQ Level 8 Honours qualifications — the Bachelor of Business (Honours) in International Business (including Level 8 progression) and the Bachelor of Arts (Hons) in Enterprise Management — alongside ACCA-aligned, Springboard+, part-time evening, and short professional certificates.',
        sourceUrls: [
          'https://www.galwaybusinessschool.ie/about-us/galway-business-school/',
          'https://www.galwaybusinessschool.ie/programmes/undergraduate/',
          'https://www.galwaybusinessschool.ie/prospectus-and-fees/',
        ],
      },
      {
        headingEn: 'CEFR B2+ English requirement & mandatory 3-week pre-sessional course',
        bodyEn:
          'Non-native English speakers across both EU and non-EU cohorts must demonstrate CEFR Level B2+ proficiency — benchmarked at IELTS 6.0+, PTE Academic 59, TOEIC 700–720, or equivalent TOEFL, Cambridge, or Duolingo scores (candidates may also be asked to sit GBS’s internal English Competency Test).\n\nIn addition to the 6.0 / B2+ entry score, GBS requires all international non-native English learners to complete a mandatory three-week extensive pre-sessional business English course delivered online before academic classes start, building academic writing and case-analysis skills.',
        sourceUrls: [
          'https://www.galwaybusinessschool.ie/application-process/gbs-application-process/',
          'https://www.galwaybusinessschool.ie/application-process/eu-students-application-process/',
        ],
      },
      {
        headingEn: 'Irish & EU/EEA CAO (GB001), mature 23+ RPEL & EU tuition rates',
        audience: 'domestic',
        bodyEn:
          'Full-time Irish, EU, EEA, and Swiss applicants aged under 23 apply through Ireland’s Central Applications Office (CAO, course code GB001). Standard entry to the Bachelor of Business requires at least five passes at O6/H7 in the Irish Leaving Certificate (or EU secondary equivalent), LCVP, or a full eight-module QQI/FETAC Level 5 award. Undergraduate EU course cards list starting tuition from €5,100 per year at NFQ Levels 6–7 and from €5,550 per year at NFQ Level 8.\n\nMature applicants (aged 23 or older on 1 January of the entry year — GBS enrols around 150 mature learners annually) and part-time evening students apply directly to GBS via info@galwaybusinessschool.ie, undergoing QQI-approved Recognition of Prior Experiential Learning (RPEL) review and an academic staff interview.',
        sourceUrls: [
          'https://www.galwaybusinessschool.ie/application-process/eu-students-application-process/',
          'https://www.galwaybusinessschool.ie/programmes/undergraduate/',
          'https://www.galwaybusinessschool.ie/prospectus-and-fees/',
        ],
      },
      {
        headingEn: 'Non-EU direct 48-hour review, July/October cutoffs & Irish Study D-Visa',
        audience: 'international',
        bodyEn:
          'Learners outside the EU/EEA/Switzerland/UK apply directly through GBS’s online Booking Portal or by emailing info@galwaybusinessschool.ie with certified secondary transcripts, passport copy, CEFR B2+ English proof, a typed personal statement (maximum 500 words), and two letters of recommendation; complete files normally receive a decision within roughly 48 hours. Visa-requiring applicants must submit documents and advance fee payment by 1 July for the September intake or 31 October for the January intake.\n\nNon-EEA students must enrol full-time, allow 8+ weeks for Irish Long-Stay Study (D) Visa processing via Irish Immigration Service Delivery, and note that advance tuition is refundable if a visa is refused (less a €300 deposit, barring fraudulent documents). This is general information, not immigration or financial advice — verify non-EU fee schedules and Irish Stamp 2 rules on galwaybusinessschool.ie and irishimmigration.ie before acting.',
        sourceUrls: [
          'https://www.galwaybusinessschool.ie/application-process/gbs-application-process/',
          'https://www.galwaybusinessschool.ie/prospectus-and-fees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Galway Business School hold Ireland’s TrustEd Ireland quality mark?',
        answerEn:
          'Yes. Quality and Qualifications Ireland (QQI) authorised Galway Business School on 26 January 2026 to use the statutory TrustEd Ireland international education mark under the Higher Education Pathway.',
        sourceUrls: [
          'https://www.galwaybusinessschool.ie/about-us/galway-business-school/',
        ],
      },
      {
        questionEn: 'How do Irish and EU school-leavers apply to Galway Business School?',
        answerEn:
          'Full-time EU/EEA applicants under age 23 apply through the Central Applications Office (CAO, course code GB001) with at least five Leaving Certificate passes at O6/H7 (or equivalent EU school-leaving or full FETAC Level 5 award), while mature (23+) and part-time applicants apply directly to GBS.',
        sourceUrls: [
          'https://www.galwaybusinessschool.ie/application-process/eu-students-application-process/',
        ],
      },
      {
        questionEn: 'What are the application deadlines and pre-sessional rules for non-EU applicants at GBS?',
        answerEn:
          'Visa-requiring non-EU applicants must submit applications, documents, and payment by 1 July for the September intake or 31 October for the January intake, meet IELTS 6.0 / CEFR B2+ English, and complete GBS’s mandatory three-week online pre-sessional business English course.',
        sourceUrls: [
          'https://www.galwaybusinessschool.ie/application-process/gbs-application-process/',
        ],
      },
    ],
    relatedCollegeSlugs: ['galway-business-school', 'university-of-galway', 'atlantic-technological-university'],
    relatedExamSlugs: ['irish-leaving-certificate', 'ielts', 'pte-academic', 'toefl', 'duolingo-english-test', 'toeic'],
    relatedGuideSlugs: ['how-to-get-admission-in-university-of-galway', 'atlantic-technological-university-admission-guide'],
    sources: [
      {
        url: 'https://www.galwaybusinessschool.ie/about-us/galway-business-school/',
        label: 'About Our School, QQI & TrustEd Ireland Authorisation — Galway Business School',
      },
      {
        url: 'https://www.galwaybusinessschool.ie/programmes/undergraduate/',
        label: 'Undergraduate Business Degrees (NFQ Levels 6, 7 & 8) — Galway Business School',
      },
      {
        url: 'https://www.galwaybusinessschool.ie/application-process/eu-students-application-process/',
        label: 'EU, CAO (GB001) & Mature Application Process — Galway Business School',
      },
      {
        url: 'https://www.galwaybusinessschool.ie/application-process/gbs-application-process/',
        label: 'International Student Application Process & Deadlines — Galway Business School',
      },
      {
        url: 'https://www.galwaybusinessschool.ie/prospectus-and-fees/',
        label: 'Prospectus, Tuition Schedules & Learner Protection — Galway Business School',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Galway Business School admission', 'GBS CAO GB001 Bachelor of Business', 'TrustEd Ireland QQI Galway Business School', 'Salthill Galway NFQ Level 8 International Business'],
    tags: ['more-uk-ireland-universities', 'applying-to-uk-ireland-in-depth'],
  },

  // ─────────────────── CANADA (3) ───────────────────
  {
    slug: 'academy-canada-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Academy Canada Admission Guide: St. John’s & NL Trades',
    descriptionEn:
      'Applying to Academy Canada in St. John’s and Corner Brook, Newfoundland and Labrador: seven career faculties, PACB trades, mature CAAT entry, and international admission.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campuses & founding', value: 'Founded 1985; three multi-program campuses in St. John’s (Kenmount Rd & Harding Rd Trades) and Corner Brook (University Dr), plus 13 NL ABE sites & World Classroom online' },
      { label: 'Seven career faculties', value: 'Construction, Trades & Mining; Business, Travel & Computers; Health & Personal Care; Animal Care & Nature; Creative Studies; Justice; Adult Basic Education' },
      { label: 'Diploma length & trades', value: '1 to 6 semesters (4–24 months), including pre-employment trades accredited by Newfoundland & Labrador’s Provincial Apprenticeship and Certification Board' },
      { label: 'International benchmarks', value: 'CAD 150 application fee; IELTS Academic 6.0, TOEFL iBT 79 (PBT 550), CAEL 60, MET 52, CLB 7, PELMO 58, or 3+ years of English-medium schooling' },
    ],
    sections: [
      {
        headingEn: 'St. John’s, Corner Brook & seven career diploma faculties in NL',
        bodyEn:
          'Established in 1985 as an independent career college in Newfoundland and Labrador, Academy Canada delivers 4-to-24-month (one- to six-semester) diploma programmes across two St. John’s campuses (167–169 Kenmount Road and Harding Road Trades), its Corner Brook campus (2 University Drive), 13 provincial Adult Basic Education (ABE) learning centres, and its remote World Classroom platform.\n\nProgrammes are grouped into seven faculties: Construction, Trades and Mining (Provincial Apprenticeship and Certification Board-accredited pre-employment trades including Electrician, Welder, Carpenter, Plumber, Steamfitter/Pipefitter, HVAC/R, Automotive, and CAD); Business, Travel and Computers; Health and Personal Care (Massage Therapy, Early Childhood Education, Child and Youth Care, Medical Device Reprocessing, Personal Care Attendant); Animal Care and Nature (Veterinary Assistant, Natural Resources); Creative Studies (Multimedia Graphic Design, Interior Decorating); Justice (Criminology, Paralegal Studies, Law Enforcement Foundations); and Adult Basic Education.',
        sourceUrls: [
          'https://www.academycanada.com/about-us/',
          'https://www.academycanada.com/programs/programs-overview/',
        ],
      },
      {
        headingEn: 'High school, CAEC/GED, Mature Student CAAT & program clearances',
        bodyEn:
          'Applicants aged at least 16 qualify under two main academic routes: High School graduation (or Adult Basic Education, GED, or Canadian Adult Education Credential CAEC equivalency), or Mature Student admission for candidates aged 19 or older who complete an admissions interview, supply their most recent school marks, and sit the Canadian Adult Achievement Test (CAAT) at no charge.\n\nRegulated health, justice, and technical diplomas attach specific clearances before full acceptance: Royal Newfoundland Constabulary (RNC) or RCMP Certificates of Conduct and Vulnerable Sector / Child Protection checks (for Criminology, Law Enforcement, ECE, and Child & Youth Care), Level 3 Academic Math or CNA Transition Math 1040/1041 (for Computer Aided Drafting), tetanus immunisation (Animal Grooming), or prior office-administration credentials.',
        sourceUrls: [
          'https://www.academycanada.com/admissions/program-entrance-requirements/',
        ],
      },
      {
        headingEn: 'Canadian domestic enrolment, 21-day window & NL student aid',
        audience: 'domestic',
        bodyEn:
          'Canadian citizens and permanent residents apply online or via the Academic Calendar paper form — ideally at least 30 days ahead of a monthly start date — receiving a conditional acceptance letter upon initial filing and full acceptance once NL Department of Education or out-of-province transcripts and program clearances arrive.\n\nAcademy Canada provides a 21-day post-start window to change programmes or withdraw, and domestic students coordinate provincial/federal student loans, government sponsorship, Apprenticeship Division funding, or RESPs with an Admissions Officer.',
        sourceUrls: [
          'https://www.academycanada.com/admissions/the-admissions-process/',
          'https://www.academycanada.com/admissions/program-entrance-requirements/',
        ],
      },
      {
        headingEn: 'International deadlines, English waivers & IRCC study-permit checks',
        audience: 'international',
        bodyEn:
          'International applicants apply online or via internationalstudent@academycanada.com with a non-refundable CAD 150 application fee, submitting PDF transcripts and proof of English proficiency ahead of published intake document cutoffs (for example, late January for April starts, late February for May starts, and late March for June starts). Accepted English scores include IELTS Academic 6.0, TOEFL iBT 79 (PBT 550 / CBT 213), CAEL 60, MET 52, CLB Level 7, or PELMO 58, waived for applicants from Academy Canada’s exempt-country list or with 3+ years of English-medium high school or post-secondary study.\n\nBefore paying deposits or applying to IRCC for a Canadian Study Permit with your Letter of Acceptance, check IRCC’s Designated Learning Institution (DLI) list on canada.ca to confirm study-permit, Provincial Attestation Letter (PAL), and Post-Graduation Work Permit (PGWP) rules — private career college diplomas in Canada generally differ from public college credentials for PGWP eligibility. This is general guidance, not immigration or financial advice.',
        sourceUrls: [
          'https://www.academycanada.com/admissions/international-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How can mature applicants without a high school diploma qualify for Academy Canada?',
        answerEn:
          'Under the Mature Student route, applicants aged 19 or older who have not completed High School, ABE, GED, or CAEC submit their most recent marks, complete an interview with a college representative, and sit the Canadian Adult Achievement Test (CAAT) at no cost.',
        sourceUrls: [
          'https://www.academycanada.com/admissions/program-entrance-requirements/',
        ],
      },
      {
        questionEn: 'Which English proficiency tests does Academy Canada accept from international students?',
        answerEn:
          'Academy Canada lists IELTS Academic 6.0 overall, TOEFL iBT 79 (or PBT 550), CAEL 60, MET 52, CLB Level 7, and PELMO 58, with exemptions for listed majority-English countries or three or more years of full-time English-medium secondary or post-secondary study.',
        sourceUrls: [
          'https://www.academycanada.com/admissions/international-students/',
        ],
      },
      {
        questionEn: 'Do Academy Canada diplomas automatically qualify international students for a Canadian PGWP?',
        answerEn:
          'Do not assume PGWP eligibility. Always verify Academy Canada’s current DLI and PGWP status directly on IRCC’s official Designated Learning Institution list at canada.ca before applying or paying fees.',
        sourceUrls: [
          'https://www.academycanada.com/admissions/international-students/',
        ],
      },
    ],
    relatedCollegeSlugs: ['academy-canada', 'memorial-university-of-newfoundland', 'college-of-the-north-atlantic'],
    relatedExamSlugs: ['ielts', 'toefl', 'cael'],
    relatedGuideSlugs: ['college-of-the-north-atlantic-admission-guide', 'memorial-university-newfoundland-international-guide'],
    sources: [
      {
        url: 'https://www.academycanada.com/about-us/',
        label: 'About Us & St. John’s / Corner Brook Campuses — Academy Canada',
      },
      {
        url: 'https://www.academycanada.com/programs/programs-overview/',
        label: 'Programs Overview Across Seven Faculties — Academy Canada',
      },
      {
        url: 'https://www.academycanada.com/admissions/program-entrance-requirements/',
        label: 'Program Entrance Requirements & Mature CAAT Route — Academy Canada',
      },
      {
        url: 'https://www.academycanada.com/admissions/the-admissions-process/',
        label: '10-Step Admissions Process — Academy Canada',
      },
      {
        url: 'https://www.academycanada.com/admissions/international-students/',
        label: 'International Students, Deadlines & English Requirements — Academy Canada',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Academy Canada admission', 'Academy Canada St. John’s Corner Brook diplomas', 'Newfoundland career college PACB trades', 'Academy Canada CAAT mature student international'],
    tags: ['canadian-college-diploma-programs-in-depth', 'atlantic-and-prairie-universities-canada'],
  },

  {
    slug: 'universite-teluq-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Université TÉLUQ Admission Guide: Distance Degrees',
    descriptionEn:
      'Guide to Université TÉLUQ in Quebec City: 140 French-language distance degrees, DEC and 21+ adult entry, BCI transcripts, per-credit tuition tiers, and IRCC rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Headquarters & network', value: '455 rue du Parvis, Quebec City (G1K 9H6) + Montreal office; founded 1972 as the 100% distance-learning university of the Université du Québec network' },
      { label: 'Academic structure', value: '140 programmes & 530+ asynchronous French-medium courses across Business Administration, Education, Science & Technology, and Human Sciences/Arts/Communication' },
      { label: 'Continuous intake & fees', value: 'Year-round rolling admission (CAD 85 file fee; 4–6 week decision); per-3-credit total from CAD 461.21 (Quebec) to CAD 1,122.50–1,473.98 (ROC) & CAD 2,065.73–2,418.95 (international in QC)' },
      { label: 'Study mode warning', value: '100% asynchronous French distance learning — check IRCC rules on canada.ca, as pure distance programmes do not support moving to Canada on a standard study permit' },
    ],
    sections: [
      {
        headingEn: 'North America’s 100% French-language public distance university in Quebec City',
        bodyEn:
          'Founded in 1972 within the public Université du Québec system and headquartered at 455 rue du Parvis in Quebec City (with an administrative office in Montreal), Université TÉLUQ delivers 140 undergraduate and postgraduate programmes and more than 530 courses entirely by asynchronous distance learning in French. Courses have no fixed live-screen timetable, allow flexible start dates and up to five semesters of break, and serve a largely working-adult cohort (average student age 37).\n\nAcademic programmes sit across four constituent units: the School of Business Administration (École des sciences de l’administration — accounting/CPA prep, finance, HR, management, economics, business law), the Department of Education, the Department of Science and Technology (computing, AI in business, environmental science), and the Department of Human Sciences, Arts and Communication, spanning short programmes (12–15 credits), 30-credit certificates, baccalauréats (including par cumul), DESS, master’s, and doctoral degrees.',
        sourceUrls: [
          'https://www.teluq.ca/en/etudes/programmes',
          'https://www.teluq.ca/universite/avantages-teluq',
          'https://www.teluq.ca/infos/nous-joindre',
        ],
      },
      {
        headingEn: '1st-cycle DEC / 21+ adult entry, 2nd/3rd-cycle BCI transcripts & French proficiency',
        bodyEn:
          'Because instruction, readings, and assessments are in French, candidates must hold functional academic French (and pass TÉLUQ’s CAD 77 French or mathematics admission test where a specific programme mandates it). First-cycle (undergraduate) certificates, majors, and baccalauréats accept candidates under three gateways: a Quebec Diplôme d’études collégiales (DEC) or out-of-province/foreign equivalent, adult entry at age 21+ with relevant experience and knowledge, or an existing university degree.\n\nSecond- and third-cycle (master’s, DESS, doctoral) applicants must hold an undergraduate or master’s degree respectively and arrange official transcripts sent directly from the issuing registrar in a sealed envelope or electronically via Quebec’s Bureau de coopération interuniversitaire (BCI) gateway — student-handled transcripts are refused.',
        sourceUrls: [
          'https://www.teluq.ca/admission/conditions-admission',
          'https://www.teluq.ca/admission/cout-etudes',
        ],
      },
      {
        headingEn: 'Quebec & Canadian continuous applications, MaTÉLUQ & French-tuition exemption',
        audience: 'domestic',
        bodyEn:
          'Université TÉLUQ accepts online admission files 365 days a year (CAD 85 non-refundable file analysis fee by Visa or Mastercard), issuing official admission decisions within 4 to 6 weeks so admitted students can enrol in courses via the MaTÉLUQ portal (visiting students at other Quebec universities apply via the BCI Entente interuniversitaire).\n\nOn TÉLUQ’s published per-course (3-credit) schedule, Quebec residents pay CAD 461.21 for a single 3-credit course — a total that includes CAD 311.76 tuition, CAD 51.36 per-course student-service/technology/copyright fees, and the per-term CAD 72.79 general and CAD 25.30 AÉTÉLUQ fees (with course materials and shipping extra). Canadian citizens and permanent residents outside Quebec pay CAD 1,473.98 for a single 3-credit course when studying from outside Quebec, or CAD 1,122.50 in Quebec — and Canadian citizens studying in French in Quebec may qualify for Quebec-resident tuition rates on eligible French-language programmes.',
        sourceUrls: [
          'https://www.teluq.ca/admission/demande-admission',
          'https://www.teluq.ca/admission/cout-etudes',
        ],
      },
      {
        headingEn: 'International distance study from abroad vs studying inside Quebec (CAQ & IRCC)',
        audience: 'international',
        bodyEn:
          'International learners can study TÉLUQ courses remotely from outside Canada without Canadian immigration documents, or enrol while lawfully residing in Quebec (where TÉLUQ’s published 3-credit fee is CAD 2,418.95 for 1st-cycle and non-thesis 2nd-cycle courses, CAD 2,284.31 for research master’s, and CAD 2,065.73 for 3rd-cycle doctoral courses, plus Desjardins health insurance unless RAMQ-covered).\n\nImportant immigration rule: under IRCC regulations on canada.ca, 100% distance-learning programmes do not qualify a foreign national abroad for a Canadian Study Permit to enter Canada and distance credits face strict IRCC Post-Graduation Work Permit (PGWP) exclusions. International students already in Quebec present a CAQ, valid study or work permit, passport, and Quebec residence proof as applicable. This is general information, not immigration or financial advice — verify current fees on teluq.ca and IRCC distance-learning rules on canada.ca before acting.',
        sourceUrls: [
          'https://www.teluq.ca/admission/cout-etudes',
          'https://www.teluq.ca/admission/demande-admission',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I study at Université TÉLUQ in English or on campus in Quebec City?',
        answerEn:
          'No. Although its programme directory provides English navigation, Université TÉLUQ is a 100% French-language distance-learning university; courses are delivered asynchronously online rather than in classroom lectures.',
        sourceUrls: [
          'https://www.teluq.ca/universite/avantages-teluq',
          'https://www.teluq.ca/en/etudes/programmes',
        ],
      },
      {
        questionEn: 'How must official graduate transcripts be sent to Université TÉLUQ?',
        answerEn:
          'For 2nd- and 3rd-cycle graduate admissions, TÉLUQ only accepts official transcripts transmitted directly between institutions — either mailed in a registrar-sealed envelope or sent electronically through Quebec’s BCI inter-university gateway.',
        sourceUrls: [
          'https://www.teluq.ca/admission/conditions-admission',
        ],
      },
      {
        questionEn: 'Does enrolling at Université TÉLUQ allow an international applicant to move to Canada on a study permit?',
        answerEn:
          'Because TÉLUQ’s programmes are 100% distance learning, international students abroad typically complete courses remotely from their home country rather than obtaining an IRCC Study Permit to travel to Canada; verify IRCC distance-learning and PGWP rules on canada.ca before applying.',
        sourceUrls: [
          'https://www.teluq.ca/universite/avantages-teluq',
          'https://www.teluq.ca/admission/cout-etudes',
        ],
      },
    ],
    relatedCollegeSlugs: ['universite-teluq', 'universite-laval', 'institut-national-de-la-recherche-scientifique'],
    relatedExamSlugs: [],
    relatedGuideSlugs: ['universite-laval-admission-guide', 'inrs-quebec-graduate-admission-guide'],
    sources: [
      {
        url: 'https://www.teluq.ca/en/etudes/programmes',
        label: 'Distance-Learning Programs & Departments — Université TÉLUQ',
      },
      {
        url: 'https://www.teluq.ca/universite/avantages-teluq',
        label: '100% French Asynchronous Distance Model (Founded 1972) — Université TÉLUQ',
      },
      {
        url: 'https://www.teluq.ca/infos/nous-joindre',
        label: 'Quebec City Head Office & Registrar Contacts — Université TÉLUQ',
      },
      {
        url: 'https://www.teluq.ca/admission/conditions-admission',
        label: '1st, 2nd & 3rd Cycle Admission Conditions — Université TÉLUQ',
      },
      {
        url: 'https://www.teluq.ca/admission/demande-admission',
        label: 'Year-Round Application Process — Université TÉLUQ',
      },
      {
        url: 'https://www.teluq.ca/admission/cout-etudes',
        label: 'Per-Credit Tuition & Residency Documentation — Université TÉLUQ',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Université TÉLUQ admission', 'TÉLUQ Quebec distance learning French degrees', 'MaTÉLUQ continuous admission DEC BCI', 'Université du Québec online programmes'],
    tags: ['more-canadian-universities-in-depth', 'application-and-funding-essentials-canada'],
  },

  {
    slug: 'gabriel-dumont-institute-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Gabriel Dumont Institute & SUNTEP Admission Guide',
    descriptionEn:
      'Admission guide to Saskatchewan’s Gabriel Dumont Institute (GDI) in Saskatoon: four-year SUNTEP BEd, Gabriel Dumont College USask/URegina pathways, and Dumont Technical Institute.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Mandate & head office', value: 'Founded Sept 1980 in Saskatoon as the official educational and cultural institute of the Métis Nation–Saskatchewan (Métis Centre of Excellence at head office)' },
      { label: 'University entities', value: 'SUNTEP (4-year BEd with USask & URegina in Saskatoon, Regina & Prince Albert) and Gabriel Dumont College (first 2 years of BA&Sc with USask + MEd cohorts with URegina)' },
      { label: 'Technical & skills arm', value: 'Dumont Technical Institute (DTI, incorporated 1991): Practical Nursing, demand-driven certificates/diplomas & Adult Basic Education across Saskatchewan' },
      { label: 'SUNTEP early deadlines', value: '1 February (Saskatoon) & 15 February (Prince Albert and Regina), then rolling until filled; tuition & required fees sponsored for qualified Métis SUNTEP interns' },
    ],
    sections: [
      {
        headingEn: 'Saskatoon headquarters & the GDI post-secondary family',
        bodyEn:
          'Founded on 20 September 1980 in Saskatoon as the Gabriel Dumont Institute of Native Studies and Applied Research — the official post-secondary educational arm of the Métis Nation–Saskatchewan — Gabriel Dumont Institute (GDI) delivers accredited university, technical, and adult-upgrading programmes infused with Métis history, Michif language, and land-based pedagogy across Saskatchewan.\n\nThree academic divisions anchor student admissions: the Saskatchewan Urban Native Teacher Education Program (SUNTEP), a four-year accredited Bachelor of Education delivered in Saskatoon, Regina, and Prince Albert in partnership with the University of Saskatchewan (USask), the University of Regina (URegina), and the Saskatchewan Ministry of Advanced Education; Gabriel Dumont College (GDC, established 1994), offering the first two years of a USask Bachelor of Arts and Science in Saskatoon and Prince Albert plus community-based Master of Education cohorts with URegina; and Dumont Technical Institute (DTI, incorporated 1991), one of Saskatchewan’s largest trainers of Practical Nurses alongside vocational diplomas, certificates, and Adult Basic Education.',
        sourceUrls: [
          'https://gdins.org/about/overview/',
          'https://gdins.org/about/overview/history/',
          'https://gdins.org/programs-and-courses/what-we-offer/',
        ],
      },
      {
        headingEn: 'SUNTEP BEd academic averages, interviews & SPTRB vulnerable-sector checks',
        bodyEn:
          'Standard academic entry to the four-year SUNTEP Bachelor of Education follows the partner university’s Grade 12 benchmark in approved secondary subjects: a 70% Grade 12 average for the University of Saskatchewan centre (Saskatoon / Prince Albert) or a 65% Grade 12 average for the University of Regina centre, alongside Adult or Special Admission for applicants aged 21 or older (Adult 12 preferred).\n\nEvery shortlisted SUNTEP candidate attends a screening-committee interview and, as a mandatory condition for Saskatchewan school practicum placements, submits a criminal record check with a vulnerable sector search to their SUNTEP centre (questions regarding teacher-registration eligibility are directed to the Saskatchewan Professional Teachers Regulatory Board, SPTRB).',
        sourceUrls: [
          'https://gdins.org/programs-and-courses/what-we-offer/suntep/',
        ],
      },
      {
        headingEn: 'Canadian & Métis application deadlines, tuition sponsorship & GDSF bursaries',
        audience: 'domestic',
        bodyEn:
          'SUNTEP early-admission deadlines fall annually on 1 February for the Saskatoon centre and 15 February for the Prince Albert and Regina centres, with later applications reviewed on an ongoing basis until seats fill. Qualified Métis applicants admitted to SUNTEP have all tuition and required university fees sponsored across the four-year BEd, supplementing living costs through Saskatchewan/Canada Student Loans and bi-annual awards from the Gabriel Dumont Scholarship Foundation (GDSF, established 1985).\n\nApplicants for Dumont Technical Institute skills diplomas, Practical Nursing, Essential Skills for the Workplace, or Gabriel Dumont College Arts & Science courses apply through GDI’s regional Saskatchewan centres and GDI Training and Employment counsellors.',
        sourceUrls: [
          'https://gdins.org/programs-and-courses/what-we-offer/suntep/',
          'https://gdins.org/about/overview/',
          'https://gdins.org/programs-and-courses/what-we-offer/',
        ],
      },
      {
        headingEn: 'International applicant eligibility & partner-university DLI boundaries',
        audience: 'international',
        bodyEn:
          'Prospective applicants outside Canada should understand GDI’s statutory mandate before applying: GDI is owned by and specifically serves Saskatchewan’s Métis community, SUNTEP tuition sponsorship is restricted to qualified Métis teacher candidates, and university degrees (BEd, BA&Sc, MEd) are conferred under affiliation agreements with the University of Saskatchewan and the University of Regina.\n\nNon-resident international students seeking general Canadian study-permit admission in Saskatoon should normally apply directly to USask or Saskatchewan Polytechnic (or confirm DLI and non-Métis seat eligibility directly with GDI and IRCC’s Designated Learning Institution list on canada.ca). This is general factual information, not immigration or financial advice.',
        sourceUrls: [
          'https://gdins.org/about/overview/',
          'https://gdins.org/programs-and-courses/what-we-offer/suntep/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which universities confer the Bachelor of Education earned through GDI’s SUNTEP?',
        answerEn:
          'SUNTEP is a four-year fully accredited Bachelor of Education delivered by the Gabriel Dumont Institute in partnership with the University of Saskatchewan, the University of Regina, and the Saskatchewan Ministry of Advanced Education across centres in Saskatoon, Prince Albert, and Regina.',
        sourceUrls: [
          'https://gdins.org/programs-and-courses/what-we-offer/suntep/',
        ],
      },
      {
        questionEn: 'What are the Grade 12 average and early deadline requirements for SUNTEP in Saskatoon?',
        answerEn:
          'Standard entry requires Grade 12 with a 70% average in approved courses for the USask requirement (65% for URegina) or Adult/Special admission at age 21+, a screening-committee interview, and a criminal record + vulnerable sector check; Saskatoon’s early deadline is 1 February annually (15 February for Prince Albert and Regina).',
        sourceUrls: [
          'https://gdins.org/programs-and-courses/what-we-offer/suntep/',
        ],
      },
      {
        questionEn: 'What is the difference between Gabriel Dumont College and Dumont Technical Institute?',
        answerEn:
          'Gabriel Dumont College (GDC) delivers university-credit coursework — the first two years of a USask Bachelor of Arts and Science plus community Master of Education cohorts — whereas Dumont Technical Institute (DTI) delivers Adult Basic Education and post-secondary vocational certificates and diplomas such as Practical Nursing.',
        sourceUrls: [
          'https://gdins.org/about/overview/',
          'https://gdins.org/about/overview/history/',
        ],
      },
    ],
    relatedCollegeSlugs: ['gabriel-dumont-institute', 'university-of-saskatchewan', 'saskatchewan-polytechnic'],
    relatedExamSlugs: [],
    relatedGuideSlugs: ['university-of-saskatchewan-admission-guide', 'saskatchewan-polytechnic-admission-guide'],
    sources: [
      {
        url: 'https://gdins.org/about/overview/',
        label: 'Overview of the GDI Family — Gabriel Dumont Institute',
      },
      {
        url: 'https://gdins.org/about/overview/history/',
        label: 'History of GDI, SUNTEP, DTI & Gabriel Dumont College — Gabriel Dumont Institute',
      },
      {
        url: 'https://gdins.org/programs-and-courses/what-we-offer/',
        label: 'What We Offer (University, Skills Training & ABE) — Gabriel Dumont Institute',
      },
      {
        url: 'https://gdins.org/programs-and-courses/what-we-offer/suntep/',
        label: 'SUNTEP Bachelor of Education Requirements & Deadlines — Gabriel Dumont Institute',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Gabriel Dumont Institute admission', 'SUNTEP Saskatoon Bachelor of Education', 'Gabriel Dumont College USask URegina', 'Dumont Technical Institute Saskatchewan Métis'],
    tags: ['canadian-college-diploma-programs-in-depth', 'atlantic-and-prairie-universities-canada'],
  },

  // ─────────────────── AUSTRALIA & NEW ZEALAND (1) ───────────────────
  {
    slug: 'new-zealand-graduate-school-of-education-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'New Zealand Graduate School of Education Admission Guide',
    descriptionEn:
      'Applying to NZGSE in Christchurch: Teaching Council-recognised Level 8 Postgraduate Diplomas in Teaching (Primary & Secondary), intakes, Public Trust fees, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & recognition', value: '826 Colombo Street, Ōtautahi Christchurch (founded 1996); NZQA private training establishment recognised by the Teaching Council of Aotearoa New Zealand' },
      { label: 'Level 8 ITE programmes', value: 'Postgraduate Diploma in Teaching (Primary: 155 credits, ~5 terms / 33 school weeks) & (Secondary: 120 credits, ~4 terms / 26 school weeks)' },
      { label: 'Published Jan 2027 fees', value: 'Domestic: NZD 13,133 (Primary) / NZD 9,594 (Secondary) on /fees; International: NZD 38,048 (Primary) / NZD 30,428 (Secondary), held via Public Trust' },
      { label: 'Intakes & vetting', value: 'January and July intakes; requires bachelor’s degree (300-level curriculum papers for Secondary), Teaching Council English, 2 referees, Fitness to Teach & NZ Police check' },
    ],
    sections: [
      {
        headingEn: 'Competency-based Level 8 teacher training in Ōtautahi Christchurch',
        bodyEn:
          'Founded in 1996 at 826 Colombo Street in central Christchurch, the New Zealand Graduate School of Education (NZGSE) is an NZQA-registered initial teacher education (ITE) specialist whose qualifications lead to provisional teacher registration with the Teaching Council of Aotearoa New Zealand. Every term follows a structured three-part rhythm: an intensive Centre Block of seminars and pedagogy, six to seven weeks of supervised Teaching Practice inside collaborating Canterbury primary or secondary classrooms with on-the-day tutor observation, and a portfolio Assessment Week.\n\nNZGSE offers two NZQF Level 8 graduate-entry pathways in person in Christchurch: the 155-credit Postgraduate Diploma in Teaching (Primary), usually completed across five terms (15 months, or four terms where competency is demonstrated early) including 33 classroom weeks across literacy, numeracy, science, social studies, technology, Te Ao Māori, arts, languages, and health/PE; and the 120-credit Postgraduate Diploma in Teaching (Secondary), usually completed across four terms (or three terms on accelerated competency) including 26 classroom weeks in subjects such as English, mathematics, sciences, social sciences, commerce, visual/performing arts, languages, health/PE, and technology.',
        sourceUrls: [
          'https://www.nzgse.ac.nz/about-us',
          'https://www.nzgse.ac.nz/primary-teacher-training',
          'https://www.nzgse.ac.nz/secondary-teacher-training',
        ],
      },
      {
        headingEn: 'Graduate degree prerequisites, 300-level secondary subjects & Teaching Council vetting',
        bodyEn:
          'Applicants to both diplomas must already hold a recognised bachelor’s degree; Secondary applicants must additionally present university papers up to at least 300-level (third-year bachelor’s depth) in a teaching subject aligned with the New Zealand secondary curriculum (technology specialists with alternative industry/tertiary credentials contact NZGSE for pre-application review).\n\nSelection evaluates four statutory pillars mandated by NZGSE and the Teaching Council of Aotearoa New Zealand: academic background, spoken and written English competency under Teaching Council educational-experience or approved test rules, Good Character (two referees, shortlisted interview, conviction disclosure, and New Zealand Police vetting), and physical/mental Fitness to Teach.',
        sourceUrls: [
          'https://www.nzgse.ac.nz/how-to-apply',
        ],
      },
      {
        headingEn: 'New Zealand & Australian citizen applications, StudyLink & TeachNZ scholarships',
        audience: 'domestic',
        bodyEn:
          'New Zealand and Australian citizens submit NZGSE’s Domestic Application Form by email or post to office@nzgse.ac.nz for either the late-January or mid-July intake. On NZGSE’s published January 2027 Fees & Scholarships schedule, domestic tuition is NZD 13,133 for the 155-credit Primary Postgraduate Diploma and NZD 9,594 for the 120-credit Secondary Postgraduate Diploma (note the Secondary overview page displays an earlier NZD 10,169* figure, so always confirm the exact intake invoice directly with NZGSE).\n\nDomestic teacher interns have full access to StudyLink student loans and allowances as well as Ministry of Education TeachNZ scholarships in high-demand teaching subjects, alongside modest enrolment incidentals (NZD 10 police vetting, NZD 10 refundable key bond, NZD 65/term administration, and NZD 175 First Aid if needed).',
        sourceUrls: [
          'https://www.nzgse.ac.nz/how-to-apply',
          'https://www.nzgse.ac.nz/fees',
        ],
      },
      {
        headingEn: 'International applications, NZQA assessment, Public Trust fee protection & visas',
        audience: 'international',
        bodyEn:
          'Graduates holding overseas degrees use NZGSE’s International Application Form (for example, mid-November closing for the late-January intake) and may need a New Zealand Qualifications Authority (NZQA) International Qualification Assessment before formal processing, alongside Teaching Council English-language competency evidence where prior English-medium schooling and tertiary study do not automatically satisfy the Teaching Council rule.\n\nFor the January 2027 intake, published international tuition is NZD 38,048 for Primary (155 credits) and NZD 30,428 for Secondary (120 credits). Under New Zealand immigration and NZQA rules, international fees are paid in full in advance into NZGSE’s independent Public Trust fee-protection account and released progressively during study. Admitted students apply to Immigration New Zealand for a Fee Paying Student Visa. This is general guidance, not immigration, teacher-registration, or financial advice — verify current fees, Teaching Council English rules, and INZ visa settings with the Teaching Council of Aotearoa New Zealand, on nzgse.ac.nz, and on immigration.govt.nz before acting.',
        sourceUrls: [
          'https://www.nzgse.ac.nz/how-to-apply',
          'https://www.nzgse.ac.nz/fees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How long are NZGSE’s Primary and Secondary Postgraduate Diplomas in Teaching?',
        answerEn:
          'Both are competency-based NZQF Level 8 programmes starting in January or July: Primary (155 credits) normally runs five terms (15 months) with 33 classroom weeks (completable in four terms), while Secondary (120 credits) normally runs four terms with 26 classroom weeks (completable in three terms).',
        sourceUrls: [
          'https://www.nzgse.ac.nz/primary-teacher-training',
          'https://www.nzgse.ac.nz/secondary-teacher-training',
        ],
      },
      {
        questionEn: 'How are international student tuition payments protected at NZGSE?',
        answerEn:
          'In compliance with NZQA private training establishment rules, all NZGSE tuition fees are paid into an independent Public Trust fee-protection account and released progressively to the School over the programme.',
        sourceUrls: [
          'https://www.nzgse.ac.nz/fees',
        ],
      },
      {
        questionEn: 'What subject background is required for NZGSE’s Secondary teacher training?',
        answerEn:
          'Applicants must hold a bachelor’s degree that includes university papers up to at least 300-level in a teaching subject aligned with the New Zealand secondary school curriculum (overseas degrees may require NZQA assessment first).',
        sourceUrls: [
          'https://www.nzgse.ac.nz/how-to-apply',
        ],
      },
    ],
    relatedCollegeSlugs: ['new-zealand-graduate-school-of-education', 'university-of-canterbury', 'ara-institute-of-canterbury'],
    relatedExamSlugs: [],
    relatedGuideSlugs: ['ara-institute-of-canterbury-admission-guide', 'victoria-university-of-wellington-and-canterbury-guide'],
    sources: [
      {
        url: 'https://www.nzgse.ac.nz/about-us',
        label: 'About NZGSE & Teaching Council Recognition — New Zealand Graduate School of Education',
      },
      {
        url: 'https://www.nzgse.ac.nz/primary-teacher-training',
        label: 'Postgraduate Diploma in Teaching (Primary) — NZGSE',
      },
      {
        url: 'https://www.nzgse.ac.nz/secondary-teacher-training',
        label: 'Postgraduate Diploma in Teaching (Secondary) — NZGSE',
      },
      {
        url: 'https://www.nzgse.ac.nz/how-to-apply',
        label: 'How to Apply, Academic & Fitness to Teach Criteria — NZGSE',
      },
      {
        url: 'https://www.nzgse.ac.nz/fees',
        label: 'Tuition Fees, Public Trust Protection & StudyLink / TeachNZ — NZGSE',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['New Zealand Graduate School of Education admission', 'NZGSE Christchurch Postgraduate Diploma in Teaching', 'Teaching Council Aotearoa Level 8 ITE', 'NZGSE Primary Secondary teacher training fees'],
    tags: ['new-zealand-universities-in-depth', 'more-study-cities-anz'],
  },

  // ─────────────────── INDIA (4) ───────────────────
  {
    slug: 'university-of-allahabad-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'University of Allahabad Admission: CUET, PGAT & RAT',
    descriptionEn:
      'Admission guide to the University of Allahabad in Prayagraj: Central University faculties, J.K. Institute & MONIRBA, CUET-UG Samarth counselling, PGAT, RAT PhD, and foreign entry.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Statutory status', value: 'Central University in Prayagraj, Uttar Pradesh; established 23 September 1887 by Act XVIII (originating from Muir Central College, 1873)' },
      { label: 'Core faculties & institutes', value: 'Faculties of Arts, Science (incl. J.K. Institute of Applied Physics & Technology), Commerce (incl. MONIRBA), Law, plus Inter-Disciplinary & Professional Studies' },
      { label: 'Domestic test stack', value: 'CUET-UG (B.A., B.Sc., B.Com., B.A. LL.B. Hons. & 5-yr BBA-MBA IPM), PGAT / MONIRBA / M.Tech counselling (PG, LL.B., LL.M., MBA, IPS & M.Tech), and RAT (Ph.D.)' },
      { label: 'Foreign nationals', value: 'Office of the International Students Advisor (Department of Chemistry / Administration) + ICCR & Study in India channels' },
    ],
    sections: [
      {
        headingEn: 'Prayagraj’s 1887 Central University: faculties, J.K. Institute & MONIRBA',
        bodyEn:
          'Constituted by Act XVIII on 23 September 1887 from Muir Central College (founded 1873) and operating today as a Central University in Prayagraj, Uttar Pradesh, the University of Allahabad organises teaching and research across four historic faculties — Arts, Science, Commerce, and Law — alongside constituent institutes and constituent colleges across Prayagraj.\n\nDistinctive professional units sit inside those faculties and university centres: the Department of Electronics and Communication (J.K. Institute of Applied Physics and Technology) under the Faculty of Science runs B.Tech and M.Tech programmes in Computer Science & Engineering and Electronics & Communication Engineering; Motilal Nehru Institute of Research and Business Administration (MONIRBA) and the Department of Commerce & Business Administration deliver the MBA and the five-year Integrated Programme in Management (IPM: BBA & MBA); the Faculty of Law teaches five-year B.A. LL.B. (Hons.), three-year LL.B. (Hons.), and LL.M.; the Institute of Professional Studies (IPS) runs computer, food-technology, media, and fashion-design centres; and the Institute of Inter-Disciplinary Studies anchors bioinformatics, biotechnology, material science, atmospheric/ocean studies, and cognitive/behavioural sciences.',
        sourceUrls: [
          'https://www.allduniv.ac.in/p/16/history',
          'https://allduniv.ac.in/p/244/department',
          'https://www.allduniv.ac.in/academics/courses',
        ],
      },
      {
        headingEn: 'Undergraduate CUET-UG Samarth registration, ABC ID & cutoff rounds',
        bodyEn:
          'First-degree entry at the University of Allahabad — spanning B.A., B.Sc. (Mathematics, Biology, Anthropology, Geography, Family & Community Science), B.Com., BFA, BPA, five-year B.A. LL.B. (Hons.), five-year Integrated Disaster Management & Environmental Studies, and the five-year BBA-MBA IPM — uses National Testing Agency CUET-UG scores.\n\nCandidates must map the exact domain, language, and General Test papers stipulated in the University of Allahabad UG Admission brochure when registering for CUET-UG, create an Academic Bank of Credits (ABC) ID, and complete separate post-result online counselling registration on the University’s Samarth portal as department-by-department merit cutoffs and physical document verification schedules release.',
        sourceUrls: [
          'https://www.allduniv.ac.in/academics/courses',
          'https://allduniv.ac.in/p/714/pg-admission-2026-2027',
        ],
      },
      {
        headingEn: 'Domestic PGAT, Law, MONIRBA MBA, M.Tech & RAT doctoral admissions',
        audience: 'domestic',
        bodyEn:
          'Unlike undergraduate seats, the University of Allahabad conducts its own annual Post Graduate Admission Test (PGAT — split across PGAT-I, PGAT-II, IPS, LL.B. Hons. 3-year, LL.M., and M.Com./M.A./M.Sc. papers) alongside dedicated MONIRBA MBA selection and first/second-round M.Tech (CSE & ECE) counselling at the Department of Electronics and Communication (J.K. Institute), publishing round-wise departmental cutoffs and online counselling windows on its PG Admission portal.\n\nDoctoral admission across university departments and constituent centres shortlists Group A and Group B candidates through national UGC-NET / CSIR-NET (and allied JRF/GATE/JEST/ICAR) cycles into the 30-mark in-person departmental Research Aptitude Test (RAT) before the Doctoral Programme Committee published on the Ph.D. Admission 2026–2027 portal (alongside Group C exempt categories and Visvesvaraya PhD Scheme seats), following central-university reservation norms (SC, ST, OBC-NCL, EWS, PwD, and sports/employee-ward quotas).',
        sourceUrls: [
          'https://allduniv.ac.in/p/714/pg-admission-2026-2027',
          'https://allduniv.ac.in/p/717/phd-admission-2026-2027',
        ],
      },
      {
        headingEn: 'International Students Advisor, ICCR scholarships & Study Visa rules',
        audience: 'international',
        bodyEn:
          'Foreign nationals seeking undergraduate, postgraduate, or doctoral study in Prayagraj apply either through Indian Council for Cultural Relations (ICCR) scholarship portals, the Government of India Study in India portal, or directly under the University of Allahabad’s International Students Admission Rules coordinated by the Office of the International Students Advisor.\n\nInternational applicants do not sit domestic PGAT or CUET papers unless applying under a domestic category; instead, the University evaluates foreign secondary or degree transcripts for equivalence, verifies passport and English readiness, and issues provisional admission letters for Indian Student Visa (S-Visa) filing and mandatory FRRO registration within 14 days of arrival. This is general guidance, not immigration or legal advice — verify current brochures, cutoffs, and fees on allduniv.ac.in before acting.',
        sourceUrls: [
          'https://www.allduniv.ac.in/administration/international-students-advisor',
          'https://www.allduniv.ac.in/academics/courses',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of Allahabad use CUET-PG or its own PGAT for postgraduate admission?',
        answerEn:
          'The University of Allahabad conducts its own Post Graduate Admission Test (PGAT, covering M.A., M.Sc., M.Com., three-year LL.B. Hons., LL.M., and IPS courses) alongside MONIRBA MBA counselling and M.Tech (CSE/ECE) counselling, while using NTA CUET-UG for undergraduate admissions; always check the current session’s brochure on allduniv.ac.in.',
        sourceUrls: [
          'https://allduniv.ac.in/p/714/pg-admission-2026-2027',
        ],
      },
      {
        questionEn: 'Where are B.Tech and M.Tech engineering courses taught at the University of Allahabad?',
        answerEn:
          'Engineering programmes in Electronics & Communication and Computer Science & Engineering are housed in the Department of Electronics and Communication (J.K. Institute of Applied Physics and Technology) under the Faculty of Science.',
        sourceUrls: [
          'https://allduniv.ac.in/p/244/department',
          'https://allduniv.ac.in/p/714/pg-admission-2026-2027',
        ],
      },
      {
        questionEn: 'How are Ph.D. candidates selected at the University of Allahabad?',
        answerEn:
          'Under the 2026–2027 Ph.D. Admission Brochure, candidates shortlisted via UGC-NET/CSIR-NET (Groups A & B) or Group C qualifying-exam exemptions appear in person before the departmental Doctoral Programme Committee for the 30-mark Research Aptitude Test (RAT), compiled on a 120-mark composite scale for Groups A & B.',
        sourceUrls: [
          'https://allduniv.ac.in/p/717/phd-admission-2026-2027',
        ],
      },
    ],
    relatedCollegeSlugs: ['university-of-allahabad', 'mnnit-allahabad', 'iiit-allahabad'],
    relatedExamSlugs: ['cuet-ug', 'ugc-net', 'csir-net', 'alld-rat'],
    relatedGuideSlugs: ['how-to-get-admission-in-mnnit-allahabad', 'how-to-get-admission-in-iiit-allahabad'],
    sources: [
      {
        url: 'https://www.allduniv.ac.in/p/16/history',
        label: 'History of the University of Allahabad (1887 Act XVIII) — University of Allahabad',
      },
      {
        url: 'https://allduniv.ac.in/p/244/department',
        label: 'Faculties & Academic Departments — University of Allahabad',
      },
      {
        url: 'https://www.allduniv.ac.in/academics/courses',
        label: 'Courses Offered Across Faculties, Institutes & Centres — University of Allahabad',
      },
      {
        url: 'https://allduniv.ac.in/p/714/pg-admission-2026-2027',
        label: 'PG Admission 2026–2027 Counselling Portal — University of Allahabad',
      },
      {
        url: 'https://allduniv.ac.in/p/717/phd-admission-2026-2027',
        label: 'Ph.D. Admission 2026–2027 & RAT Notices — University of Allahabad',
      },
      {
        url: 'https://www.allduniv.ac.in/administration/international-students-advisor',
        label: 'International Students Advisor — University of Allahabad',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['University of Allahabad admission', 'Allahabad University CUET UG PGAT counselling', 'J.K. Institute MONIRBA Prayagraj admission', 'Allahabad University RAT PhD'],
    tags: ['university-specific-admissions'],
  },

  {
    slug: 'devi-ahilya-vishwavidyalaya-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'Devi Ahilya Vishwavidyalaya (DAVV) Indore Admission Guide',
    descriptionEn:
      'Applying to NAAC A+ Devi Ahilya Vishwavidyalaya in Indore: IET, IMS, IIPS & Takshashila UTDs, CUET-UG/PG MP Online counselling, direct-merit tracks, and DET PhD.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campuses & accreditation', value: 'Established 1964 by Madhya Pradesh Act (formerly University of Indore); NAAC A+ state university across Nalanda (RNT Marg) & Takshashila (Khandwa Rd) campuses' },
      { label: 'Flagship Indore UTDs', value: 'IET (Engineering), IMS (Management), IIPS (Integrated IT/Management), SCSIT, Data Science & Forecasting, Law, Pharmacy, Economics & DAVID Design' },
      { label: 'Primary entry routes', value: 'CUET-UG & CUET-PG + DAVV MP Online counselling (programs under DAVV CET), Direct Merit-Basis UTD admissions, and dedicated M.E./M.Tech./M.Pharm. notifications' },
      { label: 'Doctoral & overseas', value: 'Doctoral Entrance Test (DAVV DET) + valid UGC-NET / CSIR-NET / JRF streams; International Cooperation Cell at Nalanda Campus' },
    ],
    sections: [
      {
        headingEn: 'Takshashila & Nalanda campuses: DAVV’s autonomous Indore UTDs',
        bodyEn:
          'Established in 1964 by an Act of the Madhya Pradesh Legislature (formerly University of Indore) and accredited at NAAC A+ grade, Devi Ahilya Vishwavidyalaya (DAVV) combines an affiliating jurisdiction across seven Indore-division districts (nearly 300 colleges) with ~10,500 on-campus students across 30+ autonomous University Teaching Departments (UTDs). Administration sits at Nalanda Campus on R.N.T. Marg (452001), while most teaching schools cluster at Takshashila Campus on Khandwa Road (452017) alongside the dedicated IET engineering campus.\n\nHigh-demand UTDs include the Institute of Engineering & Technology (IET), Institute of Management Studies (IMS), International Institute of Professional Studies (IIPS — five-year integrated M.Tech IT, MCA, and MBA tracks), School of Computer Science & Information Technology (SCSIT), School of Data Science & Forecasting (DSF), School of Law, School of Pharmacy, School of Economics, School of Commerce, School of Biotechnology, School of Journalism & Mass Communication, and the Devi Ahilya Vishwavidyalaya Institute of Design (DAVID).',
        sourceUrls: [
          'https://www.dauniv.ac.in/glance',
          'https://www.dauniv.ac.in/PG-Programmes',
        ],
      },
      {
        headingEn: 'CUET (UG) & CUET (PG) mapping vs Direct Merit-Basis UTD portals',
        bodyEn:
          'DAVV divides campus admissions by programme family, so applicants must verify which portal governs their target school before test registration closes. Programmes grouped under DAVV CET — including integrated five-year MBA/M.Tech/MCA/B.A. LL.B., B.Com. (Hons.), B.Pharm., and flagship two-year MBA, M.Sc., MA, and LL.M. tracks — admit through NTA CUET (UG) and CUET (PG) scores followed by separate DAVV MP Online choice-filling and document verification.\n\nAlongside CUET-mapped programmes, DAVV publishes dedicated UTD admission portals for Direct Merit-Basis Admission Programmes (including PG diplomas, certificates, and designated non-CET courses across Electronics, Social Sciences, Journalism & Mass Communication, and Lifelong Learning) as well as separate M.E./M.Tech./M.Pharm. and IET engineering admission notifications.',
        sourceUrls: [
          'https://www.dauniv.ac.in/cuet2026/cuet-ug-2026.php',
          'https://www.dauniv.ac.in/cuet2026/cuet-pg-2026.php',
          'https://www.dauniv.ac.in/admission-merit-level',
        ],
      },
      {
        headingEn: 'Domestic MP Online counselling rounds & DAVV DET / NET Ph.D. admissions',
        audience: 'domestic',
        bodyEn:
          'Appearing in CUET (UG) or CUET (PG) alone does not enter you into DAVV seat allotment: once NTA publishes scorecards, candidates must register on DAVV’s MP Online counselling portal, check subject-mapping eligibility, lock UTD programme preferences in First and Second Counseling (plus in-person department-level counselling where notified), and verify Madhya Pradesh domicile, SC/ST/OBC-NCL/EWS, or DAVV employee-ward certificates.\n\nDoctoral candidates apply via DAVV’s Doctoral Entrance Test (DET) portal — which publishes separate supervisor-wise Ph.D. seat lists for written DET-exam subjects alongside direct interview tracks for candidates holding a valid UGC-NET, UGC-CSIR-NET, or JRF scorecard.',
        sourceUrls: [
          'https://www.dauniv.ac.in/cuet2026/cuet-pg-2026.php',
          'https://www.dauniv.ac.in/det-dec2026',
        ],
      },
      {
        headingEn: 'International Cooperation Cell, NRI seats & Indian Study Visa checks',
        audience: 'international',
        bodyEn:
          'Foreign nationals, PIO/OCI cardholders, and NRI-category candidates coordinate UTD eligibility, Association of Indian Universities (AIU) equivalence certificates for overseas 10+2 or bachelor’s transcripts, and supernumerary international seat rules through DAVV’s International Cooperation Cell.\n\nAdmitted foreign nationals use DAVV’s provisional admission confirmation to apply for an Indian Student Visa and complete mandatory FRRO registration in Indore upon arrival. This is general factual guidance, not immigration or financial advice — verify current UTD fee structures, CUET paper-mapping tables, and MP Online dates on dauniv.ac.in before acting.',
        sourceUrls: [
          'https://www.dauniv.ac.in/international-cooperation-cell',
          'https://www.dauniv.ac.in/glance',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do students apply for MBA and five-year integrated courses at IMS and IIPS Indore?',
        answerEn:
          'Programs under the DAVV CET umbrella at IMS, IIPS, School of Economics, School of Commerce, and School of Law admit via NTA CUET (UG) for undergraduate/integrated tracks and CUET (PG) for postgraduate tracks, followed by mandatory registration and choice-filling on DAVV’s MP Online counselling portal.',
        sourceUrls: [
          'https://www.dauniv.ac.in/cuet2026/cuet-ug-2026.php',
          'https://www.dauniv.ac.in/cuet2026/cuet-pg-2026.php',
        ],
      },
      {
        questionEn: 'Does DAVV accept UGC-NET or CSIR-NET scores for Ph.D. admission?',
        answerEn:
          'Yes. DAVV’s Doctoral Entrance Test (DET) notifications publish dedicated supervisor-wise Ph.D. seat lists for candidates holding valid UGC-NET, CSIR-UGC-NET, or JRF scorecards alongside subjects examined via the written DAVV DET.',
        sourceUrls: [
          'https://www.dauniv.ac.in/det-dec2026',
        ],
      },
      {
        questionEn: 'Where are DAVV’s administrative and teaching campuses located in Indore?',
        answerEn:
          'University administration and Student Welfare sit at Nalanda Campus on R.N.T. Marg (Indore 452001), whereas most University Teaching Departments operate at Takshashila Campus on Khandwa Road (Indore 452017).',
        sourceUrls: [
          'https://www.dauniv.ac.in/vision',
        ],
      },
    ],
    relatedCollegeSlugs: ['devi-ahilya-vishwavidyalaya', 'iit-indore', 'iim-indore'],
    relatedExamSlugs: ['cuet-ug', 'cuet-pg', 'ugc-net', 'csir-net'],
    relatedGuideSlugs: ['how-to-get-admission-in-iit-indore', 'how-to-get-admission-in-iim-indore'],
    sources: [
      {
        url: 'https://www.dauniv.ac.in/glance',
        label: 'DAVV at a Glance (1964 Act, NAAC A+ & UTD Scale) — Devi Ahilya Vishwavidyalaya',
      },
      {
        url: 'https://www.dauniv.ac.in/vision',
        label: 'Vision, Mission & Nalanda / Takshashila Campus Addresses — Devi Ahilya Vishwavidyalaya',
      },
      {
        url: 'https://www.dauniv.ac.in/PG-Programmes',
        label: 'UTD Schools & Postgraduate Programmes — Devi Ahilya Vishwavidyalaya',
      },
      {
        url: 'https://www.dauniv.ac.in/cuet2026/cuet-ug-2026.php',
        label: 'CUET (UG) 2026 Counselling — Devi Ahilya Vishwavidyalaya',
      },
      {
        url: 'https://www.dauniv.ac.in/cuet2026/cuet-pg-2026.php',
        label: 'CUET (PG) 2026 Counselling — Devi Ahilya Vishwavidyalaya',
      },
      {
        url: 'https://www.dauniv.ac.in/admission-merit-level',
        label: 'Direct Merit / Certificate & Diploma UTD Admissions — Devi Ahilya Vishwavidyalaya',
      },
      {
        url: 'https://www.dauniv.ac.in/det-dec2026',
        label: 'Doctoral Entrance Test (DET) & UGC-NET/CSIR-NET Ph.D. Portal — DAVV Indore',
      },
      {
        url: 'https://www.dauniv.ac.in/international-cooperation-cell',
        label: 'International Cooperation Cell — Devi Ahilya Vishwavidyalaya',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Devi Ahilya Vishwavidyalaya admission', 'DAVV Indore CUET UG PG MP Online counselling', 'IET IMS IIPS Indore admission', 'DAVV DET PhD entrance'],
    tags: ['university-specific-admissions'],
  },

  {
    slug: 'government-engineering-college-kozhikode-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'GEC Kozhikode Admission Guide: KEAM (KKE), LET & M.Tech',
    descriptionEn:
      'Admission guide to Government Engineering College, Kozhikode (CEE code KKE): KTU-affiliated B.Tech branches, KEAM PCM rules, diploma lateral entry, and GATE M.Tech.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Institution & codes', value: 'Public engineering college established 1999 by DTE, Govt. of Kerala; affiliated to APJ Abdul Kalam Technological University (KTU); CEE Code KKE; AICTE ID 1-8252381' },
      { label: 'Six B.Tech branches', value: 'Applied Electronics & Instrumentation, Chemical, Mechanical, Civil, Electronics & Communication, and Computer Science & Design (8 semesters, 66-seat branch intake)' },
      { label: 'Four M.Tech tracks', value: 'Signal Processing (AE&I), Energy Systems Analysis & Design (ME), Computer Aided Process Design (Ch.E), and Structural Engineering (CE)' },
      { label: 'KEAM & LET rules', value: 'First-year B.Tech via CEE Kerala KEAM (50% Maths & 50% PCM; 45% SEBC; pass SC/ST); 3rd-semester diploma entry via LET (60% diploma; 50% SC/ST) by 31 May' },
    ],
    sections: [
      {
        headingEn: 'West Hill public engineering campus, KTU affiliation & NBA branches',
        bodyEn:
          'Sanctioned in 1999 by the Government of Kerala under the Directorate of Technical Education (DTE Kerala) and affiliated since 2015 to APJ Abdul Kalam Technological University (KTU), Government Engineering College, Kozhikode (GECK, CEE allotment code KKE, AISHE C-8170) provides state-subsidised public engineering education in Kozhikode.\n\nUndergraduate 8-semester B.Tech teaching spans six AICTE-approved branches (listed at an annual intake of 66 seats per branch on GECK’s profile): Applied Electronics and Instrumentation Engineering (1999), Chemical Engineering (1999), Mechanical Engineering (1999), Civil Engineering (2006), Electronics and Communication Engineering (2012), and Computer Science and Design (2022), with NBA accreditation across eligible UG and PG programmes. Postgraduate study covers four M.Tech specialisations — Signal Processing, Energy Systems Analysis and Design, Computer Aided Process Design, and Structural Engineering — alongside KTU-registered Ph.D. research.',
        sourceUrls: [
          'https://www.geckkd.ac.in/about.php',
          'https://www.geckkd.ac.in/nba.php',
          'https://www.geckkd.ac.in/research-prgm.php',
        ],
      },
      {
        headingEn: 'B.Tech PCM thresholds, KEAM (KKE) allotment & 3rd-semester Lateral Entry',
        bodyEn:
          'First-year B.Tech applicants must pass Kerala Higher Secondary (Plus Two) or an equivalent examination recognised by Kerala universities with at least 50% marks in Mathematics separately and 50% in Physics, Chemistry, and Mathematics (PCM) combined (relaxed to 45% in Mathematics and 45% PCM for Socially and Educationally Backward Classes within Kerala’s notified income ceiling, and a qualifying pass for SC/ST candidates), and qualify in the Kerala Engineering Architecture Medical (KEAM) entrance test conducted by the Commissioner for Entrance Examinations (CEE Kerala).\n\nThree-year AICTE-approved engineering diploma holders have two pathways on GECK’s admission regulations: first-year B.Tech entry with 50% cumulative second/third-year diploma marks plus KEAM qualification, or direct 3rd-semester B.Tech Lateral Entry (LET) with 60% diploma marks (50% SC/ST) and the Kerala state Lateral Entry Entrance Examination without first-year deficiency papers.',
        sourceUrls: [
          'https://www.geckkd.ac.in/admission.php',
        ],
      },
      {
        headingEn: 'Domestic CEE Kerala option registration, GATE M.Tech & HTTA stipends',
        audience: 'domestic',
        bodyEn:
          'During CEE Kerala’s Centralised Allotment Process (CAP) on cee.kerala.gov.in, eligible KEAM rank-holders select college code KKE to compete for state-merit Government Engineering College seats (which carry Kerala’s regulated government-college tuition structure plus AICTE Tuition Fee Waiver and E-Grantz scholarships for qualifying categories).\n\nPostgraduate M.Tech seats are allotted centrally through DTE Kerala (dtekerala.gov.in), giving priority to AICTE-approved B.E./B.Tech graduates holding valid GATE scores — who qualify for AICTE/Ministry Half Time Teaching Assistantship (HTTA) stipends — followed by sponsored and non-GATE Kerala merit rounds and college-level spot admissions if vacancies remain.',
        sourceUrls: [
          'https://www.geckkd.ac.in/admission.php',
          'https://www.geckkd.ac.in/mech.php',
        ],
      },
      {
        headingEn: 'PIO/OCI & overseas applicant eligibility under CEE Kerala and KTU rules',
        audience: 'international',
        bodyEn:
          'Because GEC Kozhikode is a Government of Kerala DTE institution rather than a private self-financing college with management-quota NRI seats, overseas citizens (OCI/PIO) and international students must check current nativity and Non-Keralite Category I/II rules in the annual CEE Kerala KEAM prospectus on cee.kerala.gov.in as well as KTU foreign-equivalence regulations before applying.\n\nCandidates educated outside India require an Association of Indian Universities (AIU) / KTU equivalency certificate and, where non-citizens are eligible, Indian Student Visa clearance. This is general factual guidance, not legal or immigration advice — verify current KEAM prospectus clauses, seat matrices, and DTE Kerala fees on geckkd.ac.in and cee.kerala.gov.in before acting.',
        sourceUrls: [
          'https://www.geckkd.ac.in/admission.php',
          'https://www.geckkd.ac.in/about.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is GEC Kozhikode’s college code in Kerala KEAM counselling?',
        answerEn:
          'Government Engineering College, Kozhikode uses CEE Kerala allotment code KKE across its six B.Tech branches (Applied Electronics & Instrumentation, Chemical, Mechanical, Civil, Electronics & Communication, and Computer Science & Design).',
        sourceUrls: [
          'https://www.geckkd.ac.in/about.php',
        ],
      },
      {
        questionEn: 'Are M.Tech students at GEC Kozhikode eligible for GATE HTTA stipends?',
        answerEn:
          'Yes. GECK’s admission regulations confirm that candidates admitted to its AICTE-approved M.Tech programmes with a valid GATE score are eligible for the Half Time Teaching Assistantship (HTTA) under AICTE/Ministry norms.',
        sourceUrls: [
          'https://www.geckkd.ac.in/admission.php',
        ],
      },
      {
        questionEn: 'Which B.Tech and M.Tech programmes at GEC Kozhikode hold NBA accreditation?',
        answerEn:
          'GECK’s NBA portal lists accreditation across B.Tech Applied Electronics & Instrumentation, Chemical, Civil, Mechanical, and Electronics & Communication Engineering (Computer Science & Design launched in 2022) as well as M.Tech Computer Aided Process Design and Energy Systems.',
        sourceUrls: [
          'https://www.geckkd.ac.in/nba.php',
          'https://www.geckkd.ac.in/about.php',
        ],
      },
    ],
    relatedCollegeSlugs: ['government-engineering-college-kozhikode', 'nit-calicut', 'iim-kozhikode'],
    relatedExamSlugs: ['keam', 'gate'],
    relatedGuideSlugs: ['how-to-get-admission-in-nit-calicut', 'how-to-get-admission-in-iim-kozhikode'],
    sources: [
      {
        url: 'https://www.geckkd.ac.in/about.php',
        label: 'About GEC Kozhikode (1999 Founding, Branches & KTU Affiliation) — GEC Kozhikode',
      },
      {
        url: 'https://www.geckkd.ac.in/admission.php',
        label: 'B.Tech (KEAM), Lateral Entry & M.Tech (GATE) Admission Rules — GEC Kozhikode',
      },
      {
        url: 'https://www.geckkd.ac.in/nba.php',
        label: 'NBA Accreditation Status — GEC Kozhikode',
      },
      {
        url: 'https://www.geckkd.ac.in/research-prgm.php',
        label: 'Doctoral Research Programmes — GEC Kozhikode',
      },
      {
        url: 'https://www.geckkd.ac.in/mech.php',
        label: 'Department of Mechanical Engineering — GEC Kozhikode',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Government Engineering College Kozhikode admission', 'GEC Kozhikode KEAM code KKE', 'GECK KTU B.Tech Lateral Entry M.Tech', 'GEC Kozhikode GATE HTTA'],
    tags: ['university-specific-admissions'],
  },

  {
    slug: 'mahatma-gandhi-kashi-vidyapith-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'MGKVP Varanasi Admission Guide: Courses & Samarth Portal',
    descriptionEn:
      'Applying to Mahatma Gandhi Kashi Vidyapith (MGKVP) in Varanasi: main, Gangapur, NTPC & Bhairav Talab campuses, UG/PG/Law/BCA/MBA entrance tests, and Samarth enrolment.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Statutory status', value: 'Uttar Pradesh State University in Varanasi (founded 10 Feb 1921; Deemed University 1963; UP State University since 15 Jan 1974; NAAC B++)' },
      { label: 'Campuses & reach', value: 'Varanasi Main Campus, Dr. Vibhuti Narayan Singh Gangapur Campus, NTPC Campus (Shaktinagar) & Bhairav Talab Campus + 350+ colleges across 5 UP districts' },
      { label: 'Major programmes', value: 'B.A., B.Com., B.Sc., B.F.A., B.Mus., B.S.W., B.B.A., B.C.A., B.A. LL.B., LL.B., B.Ed., B.P.Ed., M.A., M.Sc., M.Com., M.S.W., LL.M., M.B.A., M.C.A., M.T.T.M. & Ph.D.' },
      { label: 'Admission portal', value: 'MGKVP Online Admission & UP Samarth ERP portal (separate UG, PG, Professional, Diploma, Gangapur & NTPC brochures + pool counselling)' },
    ],
    sections: [
      {
        headingEn: 'Varanasi main campus, three regional campuses & five-district jurisdiction',
        bodyEn:
          'Founded in Varanasi on 10 February 1921, granted UGC Deemed University status in 1963, and constituted as a statutory Uttar Pradesh State University on 15 January 1974 (NAAC B++), Mahatma Gandhi Kashi Vidyapith (MGKVP) educates urban and rural students across its central Varanasi campus (near Varanasi Cantonment), Gangapur Campus, NTPC Campus, and Bhairav Talab Campus, while affiliating 350+ colleges across Varanasi, Chandauli, Bhadohi, Mirzapur, and Sonbhadra districts.\n\nTeaching spans nine university faculties — Science & Technology, Commerce & Management Studies, Law, Social Sciences, Social Work, Humanities, Education, Agriculture, and Medical Sciences — alongside specialist institutes for Journalism & Mass Communication, Management Studies, and Tourism Studies. Campus programmes carry dedicated numerical codes, including B.A. (101), B.Com. (102), B.Mus. (103), B.F.A. (104), B.A. Hons. Mass Communication (105), B.S.W. (106), B.Sc. Maths/Bio (111/112), AEDP B.Com. Retail & B.Sc. Tourism (113/116), B.P.Ed. (401), B.A. LL.B. (404), LL.B. (405), B.C.A. (409), B.B.A. (411), LL.M. (406), M.B.A. (422), M.C.A. (423), and M.S.W. (213).',
        sourceUrls: [
          'https://www.mgkvp.ac.in/TheUniversity/AboutUs',
          'https://www.mgkvp.ac.in/AcademicsHome/ListCourses',
          'https://www.mgkvp.ac.in/StudentHome/Admissions',
        ],
      },
      {
        headingEn: 'Separate UG, PG, Professional & off-campus admission brochures',
        bodyEn:
          'Each cycle, MGKVP publishes distinct 2026–27 Admission Brochures on its Admissions portal for Undergraduate, Postgraduate, Professional, and Diploma programmes at the Main Campus alongside separate brochures for Gangapur Campus and NTPC Campus, plus an Entrance Examination Syllabus.\n\nWhere applications exceed intake capacity — notably in B.A. LL.B., three-year LL.B., LL.M., B.C.A., B.B.A., M.B.A., M.C.A., B.F.A./M.F.A. (with practical skill evaluation), and B.P.Ed./M.P.Ed. (with physical-fitness norms at the Faculty of Education) — MGKVP conducts university entrance tests followed by faculty-level document verification and pool counselling; less-subscribed courses admit directly on qualifying merit.',
        sourceUrls: [
          'https://www.mgkvp.ac.in/StudentHome/Admissions',
          'https://www.mgkvp.ac.in/AcademicsHome/ListCourses',
        ],
      },
      {
        headingEn: 'Domestic online application, Samarth ERP & UP reservation rules',
        audience: 'domestic',
        bodyEn:
          'Indian candidates register online through MGKVP’s Admission portal, download entrance admit cards where an entrance test is scheduled, and — once merit lists or pool-counselling notices publish — generate their Gate Pass, pay semester fees online, download the Confirmation Letter, and complete Uttar Pradesh Samarth ERP and Academic Bank of Credits (ABC) registration.\n\nSeat reservation follows Uttar Pradesh State Government statutes (SC, ST, OBC-NCL, EWS, Freedom Fighter dependants, PwD, and Defence categories), and eligible UP-domiciled students apply for state post-matric fee reimbursement and scholarship schemes after enrolment confirmation.',
        sourceUrls: [
          'https://www.mgkvp.ac.in/StudentHome/Admissions',
          'https://www.mgkvp.ac.in/Home/Index',
        ],
      },
      {
        headingEn: 'International Student Cell, equivalence checks & Varanasi FRRO rules',
        audience: 'international',
        bodyEn:
          'MGKVP maintains an International Student Cell within its university administration to assist foreign nationals applying through ICCR or self-financed international channels across humanities, social work, fine arts, languages, commerce, computing, and doctoral research.\n\nOverseas applicants must verify Association of Indian Universities (AIU) equivalence for foreign 10+2 or bachelor’s credentials, secure a provisional admission letter from the Registrar’s office for an Indian Student Visa (S-Visa), and complete FRRO registration in Varanasi upon arrival. This is general factual guidance, not legal or immigration advice — verify current session brochures, semester fee orders, and counselling dates on mgkvp.ac.in before acting.',
        sourceUrls: [
          'https://www.mgkvp.ac.in/Home/Index',
          'https://www.mgkvp.ac.in/TheUniversity/AboutUs',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which campuses are covered under MGKVP’s online admission portal?',
        answerEn:
          'MGKVP’s online admission portal covers the Varanasi Main Campus alongside Gangapur Campus, NTPC Campus, and Bhairav Talab Campus, with separate 2026–27 brochures published for Undergraduate, Postgraduate, Professional, Diploma, Gangapur, and NTPC intakes.',
        sourceUrls: [
          'https://www.mgkvp.ac.in/StudentHome/Admissions',
          'https://www.mgkvp.ac.in/TheUniversity/AboutUs',
        ],
      },
      {
        questionEn: 'Does MGKVP offer both five-year B.A. LL.B. and three-year LL.B. degrees in Varanasi?',
        answerEn:
          'Yes. Under the Faculty of Law on the Varanasi campus, MGKVP lists both five-year integrated B.A. LL.B. (Programme Code 404) and three-year LL.B. (Programme Code 405), alongside postgraduate LL.M. (Programme Code 406).',
        sourceUrls: [
          'https://www.mgkvp.ac.in/AcademicsHome/ListCourses',
          'https://www.mgkvp.ac.in/StudentHome/Admissions',
        ],
      },
      {
        questionEn: 'What is Samarth registration in MGKVP’s admission and examination workflow?',
        answerEn:
          'MGKVP uses the Uttar Pradesh Samarth ERP student portal alongside Academic Bank of Credits (ABC) IDs for online semester admission fee submission, examination form filing, and academic record verification.',
        sourceUrls: [
          'https://www.mgkvp.ac.in/StudentHome/Admissions',
          'https://www.mgkvp.ac.in/Home/Index',
        ],
      },
    ],
    relatedCollegeSlugs: ['mahatma-gandhi-kashi-vidyapith', 'banaras-hindu-university', 'iit-bhu-varanasi'],
    relatedExamSlugs: [],
    relatedGuideSlugs: ['how-to-get-admission-in-banaras-hindu-university', 'how-to-get-admission-in-iit-bhu-varanasi'],
    sources: [
      {
        url: 'https://www.mgkvp.ac.in/TheUniversity/AboutUs',
        label: 'About Us (1921 Founding, 1974 UP State University Status & NAAC B++) — MGKVP Varanasi',
      },
      {
        url: 'https://www.mgkvp.ac.in/AcademicsHome/ListCourses',
        label: 'Programmes Offered (UG, PG, Professional, Diploma & Doctoral Codes) — MGKVP Varanasi',
      },
      {
        url: 'https://www.mgkvp.ac.in/StudentHome/Admissions',
        label: 'University Admissions 2026–27 Brochures & Counselling Notices — MGKVP Varanasi',
      },
      {
        url: 'https://www.mgkvp.ac.in/Home/Index',
        label: 'Faculties, Institutes, International Student Cell & Samarth Notices — MGKVP Varanasi',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Mahatma Gandhi Kashi Vidyapith admission', 'MGKVP Varanasi UG PG Law BCA MBA entrance', 'MGKVP Samarth portal Gangapur NTPC campus', 'Kashi Vidyapith admission brochure'],
    tags: ['university-specific-admissions'],
  },
];
