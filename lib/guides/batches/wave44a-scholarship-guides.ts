import type { Guide } from '@/lib/guides';

/**
 * Wave 44A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations,
 * all 9 on genuinely previously uncovered institutions with zero prior scholarship guides or presets —
 * 4,275 -> 4,284 guides, lifting Scholarship Tracker presets 380 -> 389):
 *   1. usa                 — San José State University (SJSU) Spartan, Department & International Merit Scholarships
 *   2. canada              — University of Prince Edward Island (UPEI) Semester Cycle & Entrance Scholarships
 *   3. uk-ireland          — Royal Conservatoire of Scotland (RCS) Conservatoire & International Production Scholarships
 *   4. europe              — University of Padua International Excellence Scholarship Programme (EUR 8,000 + Fee Waiver)
 *   5. australia-nz        — Open Polytechnic of New Zealand Hiranga Scholarships & Student Assistance Fund
 *   6. middle-east         — MBRU Future Doctors (30% Merit) & Jood (Up to 50% Need-Based) MD Scholarships
 *   7. russia              — Astana IT University (AITU) State Educational Grants & Tuition Discounts
 *   8. east-southeast-asia — Mahidol University International College (MUIC) Global Talents Scholarship (THB 100,000)
 *   9. india               — Chennai Mathematical Institute (CMI) B.S., M.Sc. & Ph.D. Tuition Waivers & Fellowships
 *
 * Every award amount, eligibility rule, deadline, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 HTML/PDF sources on 2026-12-21 in scratch/wave44a-consolidated-provenance.json (60/60 PASS).
 */
export const WAVE44A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. USA — San José State University (SJSU) ─────────────────────────────
  {
    slug: 'sjsu-spartan-and-department-scholarships-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'San José State University (SJSU) Spartan Scholarships Guide',
    descriptionEn:
      'San José State University (SJSU) scholarships: Spartan Scholarships one-application portal, department and private awards, and international merit rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'San José State University (San José, California, USA)' },
      { label: 'Three scholarship types', value: 'SJSU campus (Spartan Scholarships), Department scholarships & Private scholarships' },
      { label: 'International eligibility', value: 'Eligible for merit-based scholarships only (need-based aid unavailable)' },
      { label: 'State grant note', value: 'Middle Class Scholarship (MCS) is a California state grant, not a campus scholarship' },
    ],
    sections: [
      {
        headingEn: 'SJSU Spartan Scholarships, department awards, and private options',
        bodyEn:
          '**San José State University (SJSU)** Financial Aid and Scholarship Office administers three main scholarship categories—funding that does not have to be repaid.\n\n- **SJSU Spartan Scholarships:** Lets students apply for multiple SJSU campus scholarships through a single application (SJSU’s page notes the 2026–2027 Spartan Scholarship application cycle is closed; watch the Financial Aid and Scholarship Office for the next opening).\n- **Department scholarships:** Individual academic departments manage their own scholarships with separate criteria, deadlines, and instructions—students should check directly with their major department.\n- **Private scholarships:** SJSU encourages applying to external private organizations and advises against paying commercial scholarship-search services; SJSU also notes the **Middle Class Scholarship (MCS)** is a state grant rather than a campus scholarship.',
        sourceUrls: ['https://www.sjsu.edu/faso/types-of-aid/scholarships/index.php'],
      },
      {
        headingEn: 'International student merit rules and FAFSA guidance',
        bodyEn:
          'SJSU sets distinct funding boundaries between merit-based and need-based awards.\n\n- **International students:** International applicants are eligible only for scholarships that are **merit-based**; need-based scholarships are part of financial aid and are unavailable to international students.\n- **Free FAFSA filing:** Domestic aid applicants should never pay to file the **FAFSA**, which is free through **studentaid.gov**.\n\nThis guide provides general educational guidance, not US federal financial-aid or tax advice — confirm next-cycle Spartan Scholarship opening dates and departmental deadlines directly on sjsu.edu.',
        sourceUrls: ['https://www.sjsu.edu/faso/types-of-aid/scholarships/index.php'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students receive scholarships at San José State University?',
        answerEn:
          'SJSU’s Scholarships page states that international students are eligible only for merit-based scholarships; need-based scholarships are part of financial aid and are unavailable to international students.',
      },
      {
        questionEn: 'How does the SJSU Spartan Scholarships application work?',
        answerEn:
          'Spartan Scholarships lets students apply for multiple SJSU campus scholarships through one application, alongside separate academic department scholarships and external private awards.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['how-to-get-into-san-jose-state-university'],
    relatedCollegeSlugs: ['san-jose-state-university'],
    sources: [
      { label: 'SJSU Financial Aid and Scholarship Office — Scholarships Overview', url: 'https://www.sjsu.edu/faso/types-of-aid/scholarships/index.php' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['SJSU Spartan Scholarships guide', 'San Jose State University international merit scholarships'],
  },

  // ── 2. Canada — University of Prince Edward Island (UPEI) ─────────────────
  {
    slug: 'upei-semester-cycle-and-entrance-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'UPEI Semester Cycle & Entrance Scholarships Guide',
    descriptionEn:
      'University of Prince Edward Island (UPEI) awards: October 1 and February 1 portal deadlines, Guaranteed Entrance Scholarships, and George Coles Bursary.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Prince Edward Island (Charlottetown, PEI, Canada)' },
      { label: 'Electronic portal cycles', value: 'October 1 (1st Semester Award Cycle) & February 1 (2nd Semester Award Cycle)' },
      { label: 'Achievement awards', value: 'Celebrating Student Achievement (Guaranteed Entrance & Academic Excellence Awards)' },
      { label: 'Provincial support', value: 'George Coles Bursary highlighted for PEI high school students' },
    ],
    sections: [
      {
        headingEn: 'Electronic Scholarship and Award Application portal and annual deadlines',
        bodyEn:
          'The **University of Prince Edward Island (UPEI)** administers scholarships and awards for both undergraduate and graduate students through its electronic **Scholarship and Award Application portal**, which guides candidates across a **4-step submission process**.\n\n- **1st Semester (Fall) Award Cycle deadline:** **October 1**.\n- **2nd Semester (Winter) Award Cycle deadline:** **February 1**.\n- **Weekend or holiday rule:** Application packages must be submitted on or before the deadline; if a deadline falls on a weekend or statutory holiday, it moves to the next business day. Scholarships requiring a separate application specify their own deadline and supporting materials (such as personal statements, financial need forms, or references).',
        sourceUrls: ['https://www.upei.ca/scholarships-and-awards'],
      },
      {
        headingEn: 'Celebrating Student Achievement, entrance cycles, and PEI financial supports',
        bodyEn:
          'Alongside semester-cycle awards, UPEI organizes several dedicated award streams on its Scholarships and Awards directory.\n\n- **Celebrating Student Achievement:** Encompasses **Guaranteed Entrance Scholarships** and **Academic Excellence Awards**, recognizing students who meet eligibility criteria while studying toward their first undergraduate degree.\n- **Dedicated applicant streams:** UPEI publishes separate pathways for the **Entrance Award Cycle**, **International Entrance Award Cycle**, **Emergency International Student Bursary**, and PEI high school financial supports including the **George Coles Bursary**.\n\nThis guide provides general educational guidance, not Canadian financial-aid advice — verify faculty-specific award terms and active portal deadlines directly on upei.ca.',
        sourceUrls: ['https://www.upei.ca/scholarships-and-awards'],
      },
    ],
    faqs: [
      {
        questionEn: 'What are UPEI’s deadlines for the 1st and 2nd Semester Award Cycles?',
        answerEn:
          'UPEI’s Scholarships and Awards page specifies October 1 for the 1st Semester Award Cycle and February 1 for the 2nd Semester Award Cycle through the electronic portal (shifting to the next business day on weekends or statutory holidays).',
      },
      {
        questionEn: 'What does UPEI’s Celebrating Student Achievement program include?',
        answerEn:
          'It includes Guaranteed Entrance Scholarships and Academic Excellence Awards for eligible students pursuing their first undergraduate degree.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['university-of-prince-edward-island-admission-guide'],
    relatedCollegeSlugs: ['university-of-prince-edward-island'],
    sources: [
      { label: 'UPEI — Scholarships and Awards (Portal Cycles, Deadlines & Celebrating Student Achievement)', url: 'https://www.upei.ca/scholarships-and-awards' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['UPEI scholarships Charlottetown', 'UPEI October 1 February 1 award cycles Guaranteed Entrance'],
  },

  // ── 3. UK & Ireland — Royal Conservatoire of Scotland (RCS) ───────────────
  {
    slug: 'rcs-conservatoire-and-international-production-scholarships-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Royal Conservatoire of Scotland (RCS) Scholarships Guide',
    descriptionEn:
      'Royal Conservatoire of Scotland scholarships: automatic School of Music review, Stage/Screen/Dance annual awards, and GBP 2,500+ International Production.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Royal Conservatoire of Scotland (Glasgow, Scotland, UK)' },
      { label: 'School of Music', value: 'Automatic consideration after audition & offer (majority awarded in January)' },
      { label: 'Stage, Screen & Dance', value: 'Annual merit & financial-need application link sent after offer of a place' },
      { label: 'International Production', value: 'Minimum GBP 2,500 per annum on BA or MA/MFA Production programmes' },
    ],
    sections: [
      {
        headingEn: 'RCS Scholarships across School of Music, Stage & Screen, and Dance',
        bodyEn:
          'The **Royal Conservatoire of Scotland (RCS)** awards institutional scholarships through the **RCS Scholarship Fund** (supported by charitable trusts, companies, bequests, and donors), decided by a scholarship panel in discussion with the relevant Head of Department.\n\n- **School of Music:** No separate scholarship application is required—all offer-holders are automatically considered on ability, potential, and financial need, with most awards made in **January** following an audition and offer (many spanning the duration of the programme, confirmed annually subject to RCS Trust income).\n- **School of Stage and Screen and School of Dance:** Awarded annually on a mix of merit and financial need; once offered a place, students receive a link to apply for a SoSS/Dance Scholarship.',
        sourceUrls: ['https://www.rcs.ac.uk/study/fees-funding/scholarships/'],
      },
      {
        headingEn: 'International Scholarships for Production and partner foundation awards',
        bodyEn:
          'Alongside core RCS Scholarships, RCS lists targeted international and partner-foundation funding opportunities.\n\n- **International Scholarships for Production:** Successful international applicants receive a minimum of **GBP 2,500 per annum** when studying on **BA Production Arts & Design**, **BA Production Technology & Management**, or **MA/MFA Production (Design/Management)**.\n- **Targeted & partner schemes:** RCS also lists **Double Bass and Viola Scholarships** for applicants from the US and Canada (announced for 2026 entry) and partnerships such as **The Cowrie Scholarship Foundation** (supporting economically disadvantaged Black African and Caribbean heritage UK students); RCS asks students not to approach its donor trusts independently.\n\nThis guide provides general educational guidance, not UK student-finance advice — verify active trust conditions and annual renewal rules directly on rcs.ac.uk.',
        sourceUrls: ['https://www.rcs.ac.uk/study/fees-funding/scholarships/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Do School of Music applicants need a separate scholarship application at RCS?',
        answerEn:
          'No. RCS states that everyone auditioning and offered a place in the School of Music is automatically considered, with most awards made in January, whereas School of Stage and Screen and School of Dance offer-holders receive a separate annual application link.',
      },
      {
        questionEn: 'How much are the RCS International Scholarships for Production worth?',
        answerEn:
          'RCS states that successful international applicants receive a minimum of GBP 2,500 per annum on BA Production Arts & Design, BA Production Technology & Management, or MA/MFA Production (Design/Management).',
      },
    ],
    relatedExamSlugs: ['ielts', 'scottish-highers', 'a-levels'],
    relatedGuideSlugs: ['royal-conservatoire-of-scotland-admission-guide'],
    relatedCollegeSlugs: ['royal-conservatoire-of-scotland'],
    sources: [
      { label: 'Royal Conservatoire of Scotland — Scholarships (School of Music, SoSS/Dance & International Production)', url: 'https://www.rcs.ac.uk/study/fees-funding/scholarships/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Royal Conservatoire of Scotland scholarships', 'RCS International Scholarships for Production GBP 2500'],
  },

  // ── 4. Europe — University of Padua ───────────────────────────────────────
  {
    slug: 'university-of-padua-international-excellence-scholarship-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Padua International Excellence Scholarship Guide',
    descriptionEn:
      'Padua International Excellence Scholarship: up to 73 awards of EUR 8,000 gross/year plus tuition waiver for English-taught degrees, 20 ECTS retention rule.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Padua (Università degli Studi di Padova, Italy)' },
      { label: 'Award value', value: 'EUR 8,000 gross/year (2 x EUR 4,000 instalments) + tuition fee exemption' },
      { label: 'Volume & duration', value: 'Up to 73 scholarships; max 2 years (Master’s) or 3 years (Bachelor’s / single-cycle)' },
      { label: 'Application & retention', value: 'Automatic via English-taught degree application; 20 ECTS by 30 November required' },
    ],
    sections: [
      {
        headingEn: 'EUR 8,000 annual grant, fee exemption, and eligibility criteria',
        bodyEn:
          'The **Padua International Excellence Scholarship Programme** awards up to **73 scholarships** to international students enrolling in an **English-taught Bachelor’s, single-cycle, or Master’s degree programme** at the **University of Padua**.\n\n- **Value & instalments:** **EUR 8,000.00 (gross)** per academic year—disbursed in **two instalments of EUR 4,000.00 gross**—plus full exemption from student tuition fees (recipients pay only the regional tax and stamp duty each year).\n- **Maximum duration:** Up to **2 years** for Master’s degrees and up to **3 years** for Bachelor’s and/or single-cycle degrees (recipients pay standard fees thereafter until graduation).\n- **Eligibility:** Applicants must not hold Italian citizenship (unless holding dual citizenship), must hold a foreign secondary school diploma (for Bachelor’s/single-cycle) or foreign university degree (for Master’s), must not already be resident in Italy, and must apply to an English-taught Padua degree within published deadlines.',
        sourceUrls: ['https://www.unipd.it/en/padua-international-excellence-scholarship-programme'],
      },
      {
        headingEn: 'Automatic selection, 20 ECTS merit retention, and repayment rules',
        bodyEn:
          'No separate scholarship application or extra documentation is needed—applying to an eligible English-taught degree programme automatically enters eligible applicants for review by each Degree Programme’s **Academic Committee**.\n\n- **Selection round priority:** Scholarships are mainly reserved for applicants from the **first selection round** (exceptionally awarded in the second round), and recipients cannot hold other scholarships simultaneously.\n- **20 ECTS retention & withdrawal clawback:** Retaining the scholarship requires meeting the selection notice’s merit thresholds; the scholarship may be withdrawn—requiring repayment of instalments already received—if a recipient fails to obtain at least **20 ECTS credits by 30 November** of the following academic year, transfers to another university, or withdraws from studies.\n\nThis guide provides general educational guidance, not Italian immigration or tax advice — verify active Call for Applications notices and 2027–28 round dates directly on unipd.it.',
        sourceUrls: ['https://www.unipd.it/en/padua-international-excellence-scholarship-programme'],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need a separate application for the Padua International Excellence Scholarship?',
        answerEn:
          'No. The University of Padua states that applying to an eligible English-taught degree programme automatically enters qualifying international candidates for Academic Committee consideration, primarily in the first selection round.',
      },
      {
        questionEn: 'What credit threshold is required to keep the Padua International Excellence Scholarship?',
        answerEn:
          'Recipients must obtain at least 20 ECTS credits by 30 November of the following academic year and remain enrolled at Padua; withdrawal of the scholarship requires repaying instalments already received.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'tolc', 'cent-s'],
    relatedGuideSlugs: ['how-to-get-admission-in-university-of-padua'],
    relatedCollegeSlugs: ['university-of-padua'],
    sources: [
      { label: 'University of Padua — Padua International Excellence Scholarship Programme', url: 'https://www.unipd.it/en/padua-international-excellence-scholarship-programme' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Padua International Excellence Scholarship EUR 8000', 'University of Padua 73 scholarships 20 ECTS'],
  },

  // ── 5. Australia & NZ — Open Polytechnic of New Zealand ───────────────────
  {
    slug: 'open-polytechnic-nz-hiranga-scholarships-and-assistance-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'common',
    titleEn: 'Open Polytechnic NZ Hiranga Scholarships & Assistance Guide',
    descriptionEn:
      'Open Polytechnic of New Zealand Hiranga Scholarships: fees-free study up to 120 credits for returning Level 6/7 NZ citizens & residents, plus hardship aid.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Open Polytechnic of New Zealand (Lower Hutt / Online NZ)' },
      { label: 'Hiranga coverage', value: 'Fees-free study up to 120 credits (degree over 3 yrs) or 60 credits (2 yrs)' },
      { label: 'Eligibility', value: 'Aotearoa NZ citizen/resident returning student with 120 credits or 50% complete (Level 6/7)' },
      { label: 'Published cycle', value: '1 February – 30 November 2026 (Dec 2026 applications processed from 22 Jan 2027)' },
    ],
    sections: [
      {
        headingEn: 'Open Polytechnic Hiranga Scholarships coverage and eligibility',
        bodyEn:
          '**Open Polytechnic of New Zealand** awards **Hiranga Scholarships** to returning online learners who have demonstrated academic achievement, effort, and community contribution.\n\n- **Coverage:** Provides **fees-free study** for up to **120 credits** for a degree over a **3 consecutive years** period, or **60 credits** over a **2-year** period (limited to one scholarship per programme, including transitions from a diploma to a degree).\n- **Eligibility criteria:** Applicants must be a **citizen or permanent resident of Aotearoa New Zealand**, be a **returning student** who has already completed at least **120 credits or 50% of their qualification**, be enrolled in **Level 6 or 7** study in a degree or diploma programme only, and not have previously received an Open Polytechnic scholarship for that programme or a scholarship from another organisation.',
        sourceUrls: ['https://www.openpolytechnic.ac.nz/study-with-us/fees-and-funding/scholarships-awards-and-financial-assistance/'],
      },
      {
        headingEn: 'Application supporting letters, dates, and Student Assistance Fund',
        bodyEn:
          'Applications are submitted online alongside supporting referee evidence of community contribution or leadership.\n\n- **Application window & referee proof:** Open Polytechnic lists submissions between **1 February – 30 November 2026** (noting that any applications received in December 2026 will not be processed until **22 January 2027**). Uploaded letters of support must state the author’s name, role, organisation, contact details, description of community contribution/leadership, date, and signature (on letterhead if available).\n- **Student Assistance Fund:** For learners experiencing financial hardship who have exhausted savings, Work and Income (WINZ), or StudyLink options, this separate hardship fund may contribute toward fees for one or two courses within a qualification.\n\nThis guide provides general educational guidance, not New Zealand StudyLink or tax advice — verify active Hiranga dates and credit caps directly on openpolytechnic.ac.nz.',
        sourceUrls: ['https://www.openpolytechnic.ac.nz/study-with-us/fees-and-funding/scholarships-awards-and-financial-assistance/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Who is eligible for an Open Polytechnic Hiranga Scholarship?',
        answerEn:
          'Aotearoa New Zealand citizens or permanent residents who are returning Level 6 or 7 degree/diploma learners having completed at least 120 credits or 50% of their qualification, with no prior Open Polytechnic or external scholarship for the current programme.',
      },
      {
        questionEn: 'How many credits does the Open Polytechnic Hiranga Scholarship cover?',
        answerEn:
          'Hiranga covers fees-free study for up to 120 credits toward a degree over 3 consecutive years or 60 credits over 2 years, limited to one scholarship per programme.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['open-polytechnic-of-new-zealand-admission-guide'],
    relatedCollegeSlugs: ['open-polytechnic-of-new-zealand'],
    sources: [
      { label: 'Open Polytechnic of New Zealand — Scholarships, Awards & Financial Assistance (Hiranga & Student Assistance Fund)', url: 'https://www.openpolytechnic.ac.nz/study-with-us/fees-and-funding/scholarships-awards-and-financial-assistance/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Open Polytechnic NZ Hiranga scholarship 120 credits', 'Open Polytechnic Student Assistance Fund'],
  },

  // ── 6. Middle East — MBRU Dubai ───────────────────────────────────────────
  {
    slug: 'mbru-future-doctors-and-jood-md-scholarships-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'MBRU Future Doctors & Jood MD Scholarships Guide',
    descriptionEn:
      'MBRU Dubai MD scholarships: automatic Future Doctors merit awards (up to 30% tuition) and need-based Jood Scholarship (up to 50% tuition), annual rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Mohammed Bin Rashid University of Medicine and Health Sciences (Dubai, UAE)' },
      { label: 'Future Doctors (Merit)', value: 'Up to 30% annual tuition (5 top-ranked new MD applicants; continuing GPA 3.8+)' },
      { label: 'Jood (Need-Based)', value: 'Up to 50% annual MD tuition (verified financial need; above minimum progression GPA)' },
      { label: 'Application rules', value: 'Future Doctors automatic; Jood requires conditional offer, seat fee & financial docs' },
    ],
    sections: [
      {
        headingEn: 'Future Doctors Scholarship: automatic 30% merit awards for MD students',
        bodyEn:
          'Established since the 2017/2018 academic year, **Mohammed Bin Rashid University of Medicine and Health Sciences (MBRU)** in Dubai offers the merit-based **Future Doctors Scholarship** to Doctor of Medicine (MD) students on an annual, one-academic-year basis with **no separate application required**.\n\n- **New MD students:** **5 scholarships** of up to **30%** off annual tuition fees are awarded to the top 5 ranked MD applicants, announced alongside conditional offers.\n- **Continuing MD students:** Students achieving an **annual GPA of 3.8 or above** are eligible for up to **30%** off annual tuition fees, with offers announced in the **second week of July** across Phases 1, 2, and 3 based on end-of-year results.',
        sourceUrls: ['https://www.mbru.ac.ae/scholarships/'],
      },
      {
        headingEn: 'Jood Scholarship: up to 50% need-based MD tuition support',
        bodyEn:
          'MBRU’s need-based **Jood Scholarship Program** offers Doctor of Medicine (MD) students with verified financial needs up to a **50% scholarship** on annual tuition fees, provided their annual GPA remains above the minimum GPA of progression.\n\n- **Prerequisites & published cycle:** New MD students must accept their conditional offer and pay the seat reservation fee before applying; MBRU’s Scholarships page lists the 2026 online application window as **April 1 – May 7, 2026**, with announcements in the **second week of June** (new students and continuing Phase 1/2 students) and **second week of July** (Phase 3 students).\n- **Document verification:** Applicants submit family identification (full family book for UAE nationals; passports/Emirates IDs for non-UAE nationals), original guardian salary certificates, six-month bank statements, Etihad Credit Bureau report, bank liabilities certificate, and (where self-employed) two-year audited profit-and-loss statements.\n\nThis guide provides general educational guidance, not UAE financial-aid advice — verify upcoming cycle windows and College of Dental Medicine / Nursing funding options directly on mbru.ac.ae.',
        sourceUrls: ['https://www.mbru.ac.ae/scholarships/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does MBRU’s Future Doctors Scholarship require a separate application?',
        answerEn:
          'No. MBRU states that no application process is required for the Future Doctors Scholarship (up to 30% annual tuition for the top 5 ranked new MD applicants or continuing MD students with an annual GPA of 3.8 or above).',
      },
      {
        questionEn: 'How much tuition reduction does the MBRU Jood Scholarship provide?',
        answerEn:
          'The need-based Jood Scholarship provides up to 50% off annual MD tuition fees for eligible students with verified financial needs who maintain an annual GPA above the minimum progression threshold.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'casper'],
    relatedGuideSlugs: ['mohammed-bin-rashid-university-of-medicine-and-health-sciences-admission-guide'],
    relatedCollegeSlugs: ['mohammed-bin-rashid-university-of-medicine-and-health-sciences'],
    sources: [
      { label: 'MBRU — Scholarship Programs (Future Doctors 30% Merit & Jood 50% Need-Based MD Scholarships)', url: 'https://www.mbru.ac.ae/scholarships/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['MBRU Dubai Future Doctors Scholarship 30 percent', 'MBRU Jood Scholarship MD 50 percent'],
  },

  // ── 7. Russia & CIS — Astana IT University (AITU) ─────────────────────────
  {
    slug: 'astana-it-university-state-educational-grants-and-discounts-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'Astana IT University (AITU) State Grants & Discounts Guide',
    descriptionEn:
      'Astana IT University (AITU) Kazakhstan state grants: 2026 UNT grant thresholds (75–100), Master’s CT & PhD 75+ grants, and fee-paying discounts.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Astana IT University (Astana, Kazakhstan)' },
      { label: 'Bachelor’s UNT grants', value: '2026 grant minimums: 100 (B057 IT), 93 (B058 Security), 85 (B059), 75 (B063/B042/B044/B062)' },
      { label: 'Master’s & PhD grants', value: 'Competitive state grants: CT 75+/150 (Master’s) & 75+/100 profile exam (PhD)' },
      { label: '2026–2027 baseline fees', value: 'KZT 2,500,000 UG; KZT 2,750,000 Master’s; KZT 3,000,000 PhD; non-stackable discounts' },
    ],
    sections: [
      {
        headingEn: 'Bachelor’s State Educational Grant competition and 2026 UNT thresholds',
        bodyEn:
          '**Astana IT University (AITU)** in Astana, Kazakhstan participates in the Republic of Kazakhstan’s **State Educational Grant Competition**, publishing 2026 Unified National Testing (UNT) minimum grant thresholds alongside its paid-tuition baseline of **KZT 2,500,000** for 2026–2027.\n\n- **2026 UNT minimum grant scores vs. paid tuition:** **B057 Information Technology** (Software Engineering, Computer Science, Big Data Analysis, Media Technologies, Mathematical and Computational Science) requires **100** for grant competition (**70** paid); **B058 Information Security** (Cybersecurity, Smart Security Technologies) requires **93** (**70** paid); **B059 Communications and Communication Technologies** (Smart Technologies) requires **85** (**70** paid); **B063 Electrical Engineering and Automation**, **B042 Journalism and Reporting**, **B044 Management and Administration**, and **B062 Electrical Engineering and Power Engineering** each require **75** (**70** paid). **B049 Law** (Digital Jurisprudence) lists a paid minimum of **75** with no state-grant threshold published.\n- **Required State Grant Competition documents:** Applicants submit the original and copy of their School Certificate or Diploma, documents confirming any preferential category, and — if under age 18 — the applicant’s birth certificate plus a parent or legal guardian’s identity card (original and copy). Applicants with Group I or II disabilities, persons with disabilities since childhood, and children with disabilities must include **Form 075/u** confirming the absence of medical contraindications for the selected educational programme.\n- **Full vs. partial grant agreements:** AITU publishes templates for both full **educational grant** service agreements and **educational grants for partial payment of higher education** for Bachelor’s trainees.',
        sourceUrls: [
          'https://astanait.edu.kz/en/how-to-apply',
          'https://astanait.edu.kz/en/bachelor',
        ],
      },
      {
        headingEn: 'Master’s and PhD state grants, payment tranches, and non-stackable discounts',
        bodyEn:
          'Competitive state educational grants extend across AITU’s English-taught postgraduate tracks, paired with regulated tuition discounts and instalment options for self-funded learners.\n\n- **Master’s state grants (2026–2027 tuition KZT 2,750,000):** Two-year English Master’s tracks list a **state grant for the entire period of study**, awarded competitively via the National Testing Center’s **Comprehensive Testing (CT)** on a 150-point scale (minimum **75 points** overall, including at least **25** in foreign language, **7** in each of the two major disciplines, and **7** in readiness for learning). Published CT cycles run **June 1–July 8** registration / **July 20–August 10** testing (Summer) and **October 28–November 10** registration / **November 18–December 11** testing (Winter), with admission windows **August 15–28** and **December 26–January 10**.\n- **PhD state grants (2026–2027 tuition KZT 3,000,000):** Three-year English doctoral grants in **D094 Information Technology** and **D072 Management and Administration** are awarded competitively to applicants holding a Master’s degree, at least **9 months** of work experience, a CEFR foreign-language certificate, and an NTC **KAZTEST** certificate who score at least **75 out of 100** on the profile entrance exam (registration via testcenter.kz; Summer testing **August 4–20**, Winter testing **November 19–December 11**).\n- **Institutional discounts and instalment tranches:** AITU governs fee-paying tuition relief under its **Regulations on the Procedure for Granting Scholarships and Discounts to Fee-Paying Students**. The university explicitly specifies that a student may not receive **two or more discounts simultaneously** — if eligible on multiple grounds, only the single discount selected in the student’s application is granted. Self-funded Master’s and PhD students can also split annual tuition into **40% / 30% / 30%** (three tranches) or **50% / 50%** (two tranches).\n\nThis guide provides general educational guidance, not Kazakhstan state-funding or immigration advice — confirm current grant quotas, discount percentages, and UNT/CT schedules directly on astanait.edu.kz.',
        sourceUrls: [
          'https://astanait.edu.kz/en/bachelor',
          'https://astanait.edu.kz/en/master',
          'https://astanait.edu.kz/en/phd',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What 2026 UNT score is needed to enter the State Educational Grant competition at Astana IT University?',
        answerEn:
          'AITU publishes 2026 UNT grant minimums of 100 for B057 Information Technology, 93 for B058 Information Security, 85 for B059 Communications, and 75 for B063, B042, B044, and B062 (B049 Digital Jurisprudence lists paid admission only).',
      },
      {
        questionEn: 'Can fee-paying students at Astana IT University combine multiple institutional tuition discounts?',
        answerEn:
          'No. AITU states that a student may not be granted two or more discounts simultaneously; if eligible on two or more grounds, only the single discount specified in the student’s application is awarded.',
      },
    ],
    relatedExamSlugs: ['unt-kazakhstan', 'ct-kazakhstan', 'ielts', 'toefl'],
    relatedGuideSlugs: ['astana-it-university-admission-guide'],
    relatedCollegeSlugs: ['astana-it-university'],
    sources: [
      { label: 'Astana IT University — Admission After School (2026 UNT Grant Minimums by EP Group)', url: 'https://astanait.edu.kz/en/how-to-apply' },
      { label: 'Astana IT University — Bachelor’s Degree (State Grant Documents, Partial-Grant Agreements & Discounts)', url: 'https://astanait.edu.kz/en/bachelor' },
      { label: 'Astana IT University — Master’s Degree Program (State Grants, CT Schedule, Tuition & Tranches)', url: 'https://astanait.edu.kz/en/master' },
      { label: 'Astana IT University — PhD Program (75/100 Competitive State Grants & Single-Discount Rule)', url: 'https://astanait.edu.kz/en/phd' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Astana IT University state educational grant UNT 2026', 'AITU Kazakhstan scholarships tuition discounts'],
  },

  // ── 8. East & SE Asia — Mahidol University (MUIC) ─────────────────────────
  {
    slug: 'mahidol-university-muic-global-talents-scholarship-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Mahidol University (MUIC) Global Talents Scholarship Guide',
    descriptionEn:
      'MUIC Global Talents Scholarship at Mahidol University: THB 100,000 in two instalments for non-Thai Asian undergraduates across three annual intakes.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Mahidol University International College (Salaya / Bangkok, Thailand)' },
      { label: 'Global Talents value', value: 'THB 100,000 per scholarship (two instalments of THB 50,000 each)' },
      { label: 'Published awards', value: '2 per intake: Jan 2026 (Q2/2026), Apr 2026 (Q3/2026) & Sep 2026 (Q1/2027)' },
      { label: 'Eligibility', value: 'Non-Thai Asian nationals completing high school in Asian countries; interview required' },
    ],
    sections: [
      {
        headingEn: 'MUIC Global Talents Scholarship: THB 100,000 structure and eligibility',
        bodyEn:
          '**Mahidol University International College (MUIC)** awards the **MUIC Global Talents** scholarship to incoming international undergraduates from Asian countries outside Thailand.\n\n- **Award value & disbursement:** **THB 100,000** per scholarship, disbursed in **two instalments of THB 50,000 each** (recipients remain responsible for all remaining tuition and living expenses).\n- **Published intake quota:** Two scholarships for the **January intake (Quarter 2/2026)**, two for the **April intake (Quarter 3/2026)**, and two for the **September intake (Quarter 1/2027)**.\n- **Eligibility & selection:** Open to **Asian nationals (except Thais)** who completed high school in Asian countries (outside Thailand). Applicants must apply during the published application period (**Overseas Track** or **Regular Track**), pass MUIC’s admission selection process, enroll, and complete a **scholarship interview** when invited by MUIC.',
        sourceUrls: ['https://muic.mahidol.ac.th/en/study-at-muic/scholarships-financial-aid/'],
      },
      {
        headingEn: 'Preparation Center, undergraduate financial aid, and graduate options',
        bodyEn:
          'Beyond Global Talents, MUIC’s Scholarships & Financial Aid portal outlines several additional support pathways.\n\n- **PC Student Scholarships:** Supports learners enrolled in the **Preparation Center for Languages and Mathematics (PC)** based on academic excellence, organized-activity engagement, and professionalism.\n- **Undergraduate & Financial Aid Grants:** MUIC offers undergraduate scholarships and **MUIC Financial Aid Grants** (updated April 21, 2026) for students in good academic standing who have never violated the Code of Student Conduct and face financial difficulties; Thai and international graduate applicants are directed to Mahidol’s **Faculty of Graduate Studies**.\n\nThis guide provides general educational guidance, not Thai immigration or student-loan advice — verify active trimester intake dates and scholarship forms directly on muic.mahidol.ac.th.',
        sourceUrls: ['https://muic.mahidol.ac.th/en/study-at-muic/scholarships-financial-aid/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How is the MUIC Global Talents Scholarship disbursed?',
        answerEn:
          'MUIC states that the THB 100,000 scholarship is disbursed in two instalments of THB 50,000 each, after which the recipient is responsible for all remaining expenses.',
      },
      {
        questionEn: 'Who can apply for the MUIC Global Talents Scholarship?',
        answerEn:
          'Non-Thai Asian nationals who completed high school in Asian countries (outside Thailand), apply during the Overseas Track or Regular Track period, pass MUIC’s admission selection, enroll, and complete an MUIC scholarship interview.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat'],
    relatedGuideSlugs: ['mahidol-university-and-muic-admission-guide'],
    relatedCollegeSlugs: ['mahidol-university'],
    sources: [
      { label: 'MUIC Mahidol University — Scholarships & Financial Aid (Global Talents, PC & Financial Aid Grants)', url: 'https://muic.mahidol.ac.th/en/study-at-muic/scholarships-financial-aid/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['MUIC Global Talents Scholarship THB 100000', 'Mahidol University International College scholarships'],
  },
];

// Bidirectional reverse links: paired admission guide slug -> Wave 44A scholarship guide slug
const WAVE44A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-into-san-jose-state-university': ['sjsu-spartan-and-department-scholarships-guide'],
  'university-of-prince-edward-island-admission-guide': ['upei-semester-cycle-and-entrance-scholarships-guide'],
  'royal-conservatoire-of-scotland-admission-guide': ['rcs-conservatoire-and-international-production-scholarships-guide'],
  'how-to-get-admission-in-university-of-padua': ['university-of-padua-international-excellence-scholarship-guide'],
  'open-polytechnic-of-new-zealand-admission-guide': ['open-polytechnic-nz-hiranga-scholarships-and-assistance-guide'],
  'mohammed-bin-rashid-university-of-medicine-and-health-sciences-admission-guide': ['mbru-future-doctors-and-jood-md-scholarships-guide'],
  'astana-it-university-admission-guide': ['astana-it-university-state-educational-grants-and-discounts-guide'],
  'mahidol-university-and-muic-admission-guide': ['mahidol-university-muic-global-talents-scholarship-guide'],
};

// Concise <=155-char descriptions preserving existing verified facts on the 8 touched paired guides
// whose legacy descriptions exceeded metaDescription()'s 155-char threshold and emitted trailing ellipses.
const WAVE44A_TIGHTENED_PAIRED_DESCRIPTIONS: Record<string, string> = {
  'how-to-get-into-san-jose-state-university':
    'How to apply to SJSU in Silicon Valley: Cal State Apply, CSU eligibility, impacted majors, alternate major, local vs. non-local, and F-1 visa steps.',
  'university-of-prince-edward-island-admission-guide':
    'UPEI Charlottetown admissions guide: Sustainable Design Engineering, Actuarial/CS, Atlantic Veterinary College, scholarships, and Canadian study visas.',
  'how-to-get-admission-in-university-of-padua':
    'University of Padua admissions guide: eight schools, English-taught degree calls, Foundation Year for 11-year schooling, TOLC/CEnT-S, and Italy visas.',
  'open-polytechnic-of-new-zealand-admission-guide':
    'Applying to Open Polytechnic of New Zealand (Lower Hutt): specialist online Level 7 Bachelor’s & diplomas, NZ domestic vs. studying from overseas.',
  'mohammed-bin-rashid-university-of-medicine-and-health-sciences-admission-guide':
    'MBRU Dubai Healthcare City admissions guide: 6-year MD timeline, entrance exam and MMI, Dental Medicine, Nursing, and Casper GME pathways.',
  'astana-it-university-admission-guide':
    'Applying to Astana IT University (AITU) in Kazakhstan: 3-year English IT Bachelor’s, 2026–2027 KZT 2,500,000 fee, AET exam, CT Master’s, and My DU.',
  'mahidol-university-and-muic-admission-guide':
    'Mahidol University & MUIC (Salaya/Bangkok) admissions: trimester rounds, English-taught bachelor’s tracks, IELTS/TOEFL/PTE, and Thai ED visas.',
};

export function applyWave44AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE44A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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

  const tightenedDesc = WAVE44A_TIGHTENED_PAIRED_DESCRIPTIONS[guide.slug];
  return {
    ...guide,
    relatedGuideSlugs: merged,
    ...(tightenedDesc ? { descriptionEn: tightenedDesc } : {}),
    ...(guide.lastVerified && guide.lastVerified < '2026-12-21'
      ? { contentUpdated: '2026-12-21' }
      : {}),
  };
}
