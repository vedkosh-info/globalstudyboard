import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 12C — Dedicated University Admission Guides for 13 Newly Added Regional
// City-Hub Institutions Across 8 Peer Destinations:
//   - UK & Ireland (1 — Coventry, England): Arden University
//   - Canada (2 — Sudbury, Ontario): Cambrian College, Collège Boréal
//   - USA (2 — Buffalo, New York): SUNY Buffalo State University,
//     SUNY Erie Community College
//   - Europe (2 — Geneva, Switzerland): Geneva Graduate Institute,
//     HES-SO Genève
//   - Australia & New Zealand (1 — Hamilton, New Zealand): Te Wānanga o Aotearoa
//   - East & Southeast Asia (1 — Hsinchu, Taiwan): Chung Hua University
//   - Russia & CIS (2 — Kazan, Russia): KNRTU-KAI, Kazan State Medical University
//   - India (2 — Thiruvananthapuram, Kerala): Indian Institute of Space Science
//     and Technology (IIST), University of Kerala
//
// All facts and URLs verified live HTTP 200 against official Tier-1 subpages on 2026-12-07.
// ─────────────────────────────────────────────────────────────────────────────

export const WAVE12C_HUB_GUIDES: Guide[] = [
  // ─────────────────── UK & IRELAND (1 — Coventry, England) ───────────────────
  {
    slug: 'arden-university-coventry-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Arden University Admission Guide',
    descriptionEn:
      'Applying to Coventry-headquartered Arden University (arden.ac.uk): Middlemarch Park registry, online and two-day UK study-centre blended BA/BSc/LLB & MA/MSc/MBA degrees, non-standard work-experience entry, and UKVI checks.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Head office', value: 'Arden House, Middlemarch Park, Coventry CV3 4FJ (UK university title 2015; distance-learning roots since 1990)' },
      { label: 'Blended & online hubs', value: '100% online worldwide + UK study centres in London (Ealing, Holborn, Stratford), Birmingham, Manchester, Leeds, Nottingham, Newcastle & Berlin' },
      { label: 'Degree portfolio', value: 'Foundation Year, BA/BSc/LLB honours, Top-Up degrees, MA/MSc/MBA master’s & degree apprenticeships across Business, Computing, Law, Psychology, Engineering & Design' },
      { label: 'Application route', value: 'Direct rolling online application via arden.ac.uk (eVision applicant portal)' },
    ],
    sections: [
      {
        headingEn: 'Middlemarch Park Coventry headquarters, UK study centres, and iLearn online delivery',
        bodyEn:
          'Headquartered at **Arden House, Middlemarch Park, Coventry (CV3 4FJ)** — joining the University of Warwick and Coventry University in Coventry’s higher-education ecosystem after receiving UK degree-awarding powers and university title in 2015 — **Arden University** specializes in flexible career-focused higher education combining global 100% online learning with two-day-per-week classroom blended study.\n\nBlended timetables operate across Arden’s urban UK campuses in London (**Ealing**, **Holborn**, and **Stratford Cross**), **Birmingham Crossways**, **Manchester Hardman Street**, **Leeds Park Square**, **Nottingham Castle Meadow**, and **Newcastle Helix**, plus an international campus in **Berlin**, spanning Business and Management, Computing and Data Science, Engineering, Finance and Accounting, Law, Criminology, Forensics, Psychology, Health and Social Care, and Graphic Design.',
        sourceUrls: [
          'https://arden.ac.uk/contact-us',
          'https://arden.ac.uk/our-courses',
          'https://arden.ac.uk/about-us/our-policies-standards',
        ],
      },
      {
        headingEn: 'Direct eVision rolling intakes, Foundation Years, and non-standard work-experience entry',
        bodyEn:
          'Unlike traditional autumn-only UCAS universities, Arden processes direct online applications year-round through its **eVision applicant portal** on arden.ac.uk across multiple modular intakes. Standard three-year honours entry typically evaluates GCE A-Levels, BTEC Level 3 Nationals, or equivalent qualifications alongside GCSE English and Mathematics, while four-year integrated **Foundation Year** routes widen entry for returners to learning.\n\nArden also operates a structured **non-standard entry pathway** on many undergraduate and postgraduate courses (including Top-Up degrees and MBAs), allowing admissions tutors to assess verified multi-year professional management or technical work experience alongside personal statements and professional accreditations (such as ACCA, CIMA, CMI, APM, BPS, or BCS alignments where published per course).',
        sourceUrls: [
          'https://arden.ac.uk/our-courses',
          'https://arden.ac.uk/about-us/accreditations',
          'https://arden.ac.uk/about-us/our-policies-standards',
        ],
      },
      {
        headingEn: 'UK domestic learners: Student Finance Tuition Fee Loans, blended schedules & apprenticeships',
        audience: 'domestic',
        bodyEn:
          'Eligible UK residents enrolling on designated full-time blended study-centre degrees or eligible distance-learning undergraduate/postgraduate tracks can check statutory **Student Finance England** (or devolved UK nation) Tuition Fee Loan and Postgraduate Master’s Loan eligibility, alongside employer-levy Degree Apprenticeships.\n\nBecause blended classes condense on-site attendance into structured daytime or evening blocks supported by Arden’s 24/7 online virtual classroom, confirm campus availability per intake city before signing enrolment agreements. This overview is general educational guidance, not financial advice — verify current fee schedules, scholarship terms, and loan eligibility directly on arden.ac.uk and gov.uk/student-finance.',
        sourceUrls: [
          'https://arden.ac.uk/our-courses',
          'https://arden.ac.uk/about-us/our-policies-standards',
          'https://www.gov.uk/student-finance',
        ],
      },
      {
        headingEn: 'International students: 100% online offshore study vs full-time UK campus CAS rules',
        audience: 'international',
        bodyEn:
          'International applicants choose between two distinct modes on arden.ac.uk/international-students: studying **100% online from their home country** (which requires no UK visa or relocation expenses and offers regional international online scholarships) OR applying for **full-time on-campus study in the UK** (or at Arden’s Berlin campus under German student-visa rules).\n\nNon-UK citizens seeking on-campus UK study must satisfy course-specific IELTS Academic or TOEFL iBT/SELT thresholds, complete credibility and financial maintenance checks, and verify Confirmation of Acceptance for Studies (CAS) sponsorship availability for their exact campus and course before paying deposits. This is factual information only, not immigration advice — verify active Student visa rules on arden.ac.uk and gov.uk/student-visa.',
        sourceUrls: [
          'https://arden.ac.uk/international-students',
          'https://arden.ac.uk/contact-us',
          'https://www.gov.uk/student-visa',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is Arden University’s registered UK head office located?',
        answerEn:
          'Arden University’s main UK head office and registry sit at Arden House, Middlemarch Park, Coventry CV3 4FJ, while face-to-face UK blended teaching takes place at its study centres in London, Birmingham, Manchester, Leeds, Nottingham, and Newcastle (arden.ac.uk/contact-us).',
        sourceUrls: ['https://arden.ac.uk/contact-us'],
      },
      {
        questionEn: 'Can working adults apply to Arden University without traditional A-Levels?',
        answerEn:
          'Yes — alongside integrated four-year Foundation Year degrees, many Arden undergraduate and master’s programmes assess non-standard entry based on documented relevant work experience and English proficiency; check individual course pages on arden.ac.uk/our-courses.',
        sourceUrls: ['https://arden.ac.uk/our-courses', 'https://arden.ac.uk/about-us/our-policies-standards'],
      },
      {
        questionEn: 'Does studying an Arden University degree 100% online qualify for a UK Student visa?',
        answerEn:
          'No — UKVI Student route visas apply strictly to eligible full-time, in-person UK campus courses carrying CAS sponsorship; 100% online distance degrees are designed to be completed from your country of residence without a UK Student visa (arden.ac.uk/international-students).',
        sourceUrls: ['https://arden.ac.uk/international-students', 'https://www.gov.uk/student-visa'],
      },
    ],
    relatedCollegeSlugs: ['arden-university', 'university-of-warwick', 'coventry-university'],
    relatedExamSlugs: ['a-levels', 'btec-nationals', 'ielts', 'toefl'],
    relatedGuideSlugs: [
      'arden-university-postgraduate-merit-scholarship-guide',
      'how-to-get-admission-in-coventry-university',
      'how-to-get-admission-in-university-of-warwick',
      'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
    ],
    sources: [
      {
        url: 'https://arden.ac.uk/contact-us',
        label: 'Arden University Head Office (Coventry CV3 4FJ) & UK/Berlin Campuses',
      },
      {
        url: 'https://arden.ac.uk/our-courses',
        label: 'Undergraduate, Foundation Year, MBA & Postgraduate Courses — Arden University',
      },
      {
        url: 'https://arden.ac.uk/about-us/accreditations',
        label: 'Professional Body Accreditations — Arden University',
      },
      {
        url: 'https://arden.ac.uk/about-us/our-policies-standards',
        label: 'Regulatory Framework & Academic Policies — Arden University',
      },
      {
        url: 'https://arden.ac.uk/international-students',
        label: 'International Students: Full-Time UK Campus & Online Study — Arden University',
      },
      {
        url: 'https://www.gov.uk/student-finance',
        label: 'UK Government — Student Finance Overview',
      },
      {
        url: 'https://www.gov.uk/student-visa',
        label: 'UK Government — Student Visa Route (UKVI)',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Arden University Coventry admission guide',
      'Arden House Middlemarch Park CV3 4FJ',
      'Arden University blended learning UK study centres',
      'Arden University non-standard work experience entry',
    ],
    tags: ['more-uk-ireland-universities', 'uk-entry-routes-and-qualifications'],
  },

  // ─────────────────── CANADA (2 — Sudbury, Ontario) ───────────────────
  {
    slug: 'cambrian-college-sudbury-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Cambrian College Sudbury Admission Guide',
    descriptionEn:
      'Applying to Cambrian College in Greater Sudbury, Ontario (cambriancollege.ca): Barry Downe campus mining/AI/health/trades diplomas, honours degrees & graduate certificates, OCAS code CAMB, IELTS/PTE/Duolingo tiers, and IRCC rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Main campus', value: '1400 Barry Downe Rd., Greater Sudbury, Ontario P3A 3V8 (founded 1967; regional sites in Espanola, Little Current & Val Caron)' },
      { label: 'Credentials', value: '80+ certificates, diplomas, advanced diplomas, honours bachelor’s degrees, graduate certificates & English for Academic Purposes (EAP)' },
      { label: 'Application portals', value: 'ontariocolleges.ca (code CAMB) for domestic students; OCAS International Portal (international.ocas.ca) for international applicants' },
      { label: 'Published English floors', value: 'IELTS 6.0 (5.5 bands) / PTE 58 / Duolingo 105–115 for diplomas; IELTS 6.5 (6.0 bands) / PTE 61 / Duolingo 120+ for grad certificates' },
    ],
    sections: [
      {
        headingEn: 'Barry Downe Road campus in Greater Sudbury and Northern Ontario applied labs',
        bodyEn:
          'Founded in 1967 at **1400 Barry Downe Road in Greater Sudbury (P3A 3V8)** — northeastern Ontario’s mining, healthcare, and regional service hub of 160,000+ residents, supplemented by satellite sites in Espanola, Little Current, and Val Caron — **Cambrian College** is northeastern Ontario’s largest English-language public College of Applied Arts and Technology.\n\nAcross more than 80 full-time and part-time programmes, Cambrian awards one-year Ontario College Certificates, two- and three-year Diplomas and Advanced Diplomas, Honours Bachelor’s Degrees, and post-baccalaureate Ontario College Graduate Certificates spanning Mining and Heavy Equipment Technology, Skilled Trades, Artificial Intelligence and Machine Learning, Computer Systems Technology – Security, Medical Laboratory Technology, Nursing, Business, and Social Service Worker tracks.',
        sourceUrls: [
          'https://cambriancollege.ca/about-cambrian',
          'https://cambriancollege.ca/programs',
        ],
      },
      {
        headingEn: 'Tiered IELTS, TOEFL iBT, PTE, and Duolingo cut-offs plus on-campus EAP bridging',
        bodyEn:
          'All classroom instruction, lab practicals, and assessments at Cambrian run in English, with published minimum test scores stratified by credential tier on cambriancollege.ca: standard **Diploma and Certificate** programmes require **IELTS Academic 6.0** (no band under 5.5), **PTE Academic 58**, **Duolingo 105–115**, or **TOEFL iBT 4.0** (on ETS’s updated 1–6 scale); **Graduate Certificates** (plus Social Service Worker SSPG/SSIS diplomas) require **IELTS Academic 6.5** (no band under 6.0), **PTE 61**, **Duolingo 120+**, or **TOEFL iBT 4.5–6.0**; and **Degrees** require **IELTS 6.5** (no band under 6.0) or **PTE 58** (Duolingo not accepted for degrees).\n\nApplicants who meet academic prerequisites without clearing direct English cut-offs can package Cambrian’s **General Arts and Science – English for Academic Purposes (EAP)** pathway ahead of their diploma or certificate, and Cambrian hosts an on-campus IELTS testing centre in partnership with Humber College.',
        sourceUrls: [
          'https://cambriancollege.ca/admissions/international-admissions/english-requirements',
          'https://cambriancollege.ca/admissions/international-admissions/how-to-apply',
        ],
      },
      {
        headingEn: 'Canadian citizens & Permanent Residents: ontariocolleges.ca (CAMB) & OSAP planning',
        audience: 'domestic',
        bodyEn:
          'Canadian citizens, Permanent Residents, and eligible protected persons submit applications centrally through **ontariocolleges.ca** under college code **CAMB**, attaching Ontario Secondary School Diploma (OSSD) transcripts (including required Grade 12 English ENG4C/ENG4U and programme-specific mathematics, biology, or chemistry credits) or mature-student assessment records.\n\nOntario residents can evaluate Ontario Student Assistance Program (OSAP) grants/loans, northern health bursaries, and Indigenous student services on campus. This guide provides general educational information, not financial advice — confirm equal-consideration deadlines, clinical health immunization rules, and tuition deposits on cambriancollege.ca and ontariocolleges.ca.',
        sourceUrls: [
          'https://cambriancollege.ca/admissions',
          'https://cambriancollege.ca/about-cambrian',
        ],
      },
      {
        headingEn: 'International students: international.ocas.ca dossier, notarised transcripts & IRCC PAL/PGWP checks',
        audience: 'international',
        bodyEn:
          'International applicants apply online via the **OCAS International Applicant Portal** (international.ocas.ca, referring college CAMB), uploading **official notarized academic transcripts** (with certified English translations and credential evaluations where issued in another language), a valid passport scan, and verified English test scores.\n\nAfter receiving a Letter of Acceptance and paying the required tuition deposit, international students obtain an Ontario Provincial Attestation Letter (PAL) unless exempt and apply to IRCC for a Canadian Study Permit — checking simultaneously whether their chosen non-degree college CIP code qualifies under IRCC’s Post-Graduation Work Permit (PGWP) field-of-study rules. This is general educational context, not immigration advice — verify active DLI, PAL, and PGWP rules on cambriancollege.ca and canada.ca.',
        sourceUrls: [
          'https://cambriancollege.ca/admissions/international-admissions/how-to-apply',
          'https://cambriancollege.ca/admissions/international-admissions/english-requirements',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Cambrian College accept the Duolingo English Test for Bachelor’s degrees?',
        answerEn:
          'Per Cambrian College’s published English proficiency table, Duolingo is accepted for Diplomas/Certificates (105–115) and Graduate Certificates (120+), whereas Cambrian’s Bachelor’s Degrees list N/A for Duolingo and require IELTS Academic 6.5 (no band under 6.0), TOEFL iBT, or PTE Academic 58.',
        sourceUrls: ['https://cambriancollege.ca/admissions/international-admissions/english-requirements'],
      },
      {
        questionEn: 'Which portal do international applicants use to apply to Cambrian College?',
        answerEn:
          'International applicants submit notarized transcripts, passport ID, and language scores through the OCAS International Applicant Portal (international.ocas.ca, referring college CAMB), while domestic Canadian applicants apply via ontariocolleges.ca.',
        sourceUrls: [
          'https://cambriancollege.ca/admissions/international-admissions/how-to-apply',
          'https://cambriancollege.ca/admissions',
        ],
      },
      {
        questionEn: 'Why should international college applicants check IRCC CIP field-of-study rules before enrolling?',
        answerEn:
          'Under federal IRCC rules on canada.ca, non-degree Canadian public-college graduates must complete a programme mapped to an eligible Classification of Instructional Programs (CIP) field and meet CLB language floors to qualify for a Post-Graduation Work Permit (PGWP); always verify live PGWP eligibility before paying deposits.',
        sourceUrls: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html'],
      },
    ],
    relatedCollegeSlugs: ['cambrian-college', 'college-boreal', 'laurentian-university'],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic', 'duolingo-english-test'],
    relatedGuideSlugs: [
      'ontario-learn-and-stay-grant-guide',
      'college-boreal-sudbury-admission-guide',
      'laurentian-university-admission-guide',
      'studying-in-ontario-guide',
    ],
    sources: [
      {
        url: 'https://cambriancollege.ca/about-cambrian',
        label: 'About Cambrian College (1400 Barry Downe Rd., Greater Sudbury, ON)',
      },
      {
        url: 'https://cambriancollege.ca/programs',
        label: 'Academic Programs — Cambrian College',
      },
      {
        url: 'https://cambriancollege.ca/admissions',
        label: 'Domestic & General Admissions — Cambrian College',
      },
      {
        url: 'https://cambriancollege.ca/admissions/international-admissions/how-to-apply',
        label: 'How to Apply as an International Student — Cambrian College',
      },
      {
        url: 'https://cambriancollege.ca/admissions/international-admissions/english-requirements',
        label: 'International English Proficiency Table — Cambrian College',
      },
      {
        url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        label: 'IRCC — Study Permit, DLI, PAL & PGWP Rules (Government of Canada)',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Cambrian College Sudbury admission guide',
      'ontariocolleges.ca CAMB Sudbury Ontario',
      'Cambrian College OCAS international portal',
      'Cambrian College Barry Downe mining nursing AI',
    ],
    tags: ['more-canadian-universities-in-depth', 'application-and-funding-essentials-canada'],
  },
  {
    slug: 'college-boreal-sudbury-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Collège Boréal Sudbury Admission Guide',
    descriptionEn:
      'Applying to Collège Boréal in Greater Sudbury, Ontario (collegeboreal.ca): publicly funded French-language CAAT diplomas, apprenticeships, bachelor’s degrees & graduate certificates, French proficiency, and IRCC Study Permit steps.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Main campus', value: 'Greater Sudbury, Ontario (established 1995; publicly funded French-language CAAT serving 26 Ontario communities across 30+ sites)' },
      { label: 'Language of instruction', value: 'Primarily French across 70+ certificates, diplomas, apprenticeships, bachelor’s degrees & graduate certificates' },
      { label: 'Key study sectors', value: 'Health Sciences, Mining & Skilled Trades Apprenticeships, Forestry & Environment, Business, Early Childhood/Social Work & IT' },
      { label: 'Application routes', value: 'ontariocolleges.ca for domestic applicants; Boréal International portal on collegeboreal.ca for international applicants' },
    ],
    sections: [
      {
        headingEn: 'Northern Ontario’s French-language public college headquartered in Greater Sudbury',
        bodyEn:
          'Established in **Greater Sudbury, Ontario in 1995**, **Collège Boréal** is a publicly funded French-language Ontario College of Applied Arts and Technology holding a dual mandate in post-secondary technical education and Franco-Ontarian community development across northern, central, and southwestern Ontario.\n\nAnchored by its main Sudbury campus (with residences, trades workshops, health simulation suites, and the Espace d’innovation, de recherche et d’incubation applied-research hub), Boréal delivers more than **70 post-secondary programmes** spanning one-year Certificates, two- and three-year Ontario College Diplomas, Skilled Trades Apprenticeships, Bachelor’s Degrees, and Graduate Certificates across Health Sciences, Mining and Construction Trades, Forestry and Environment, Business, Community Services, and Information Technology.',
        sourceUrls: [
          'https://collegeboreal.ca/en/about-us/',
          'https://collegeboreal.ca/en/programs-and-courses/post-secondary-programs/',
        ],
      },
      {
        headingEn: 'French-medium academic prerequisites, clinical/trades gates, and pathway upgrading',
        bodyEn:
          'Because Collège Boréal conducts instruction, clinical placements, and laboratory evaluations in **French**, applicants must demonstrate functional academic French alongside secondary-school subject prerequisites (such as Grade 12 French, Mathematics, Biology, or Chemistry depending on whether the target credential is a skilled trade, health diploma, bachelor’s degree, or post-baccalaureate certificate).\n\nFrancophone and immersion learners missing specific secondary prerequisites can inspect Boréal’s Adult Upgrading Centre (Centre d’éducation des adultes), pre-health preparatory certificates, and college-to-university credit-transfer agreements published on collegeboreal.ca.',
        sourceUrls: [
          'https://collegeboreal.ca/en/current-students-and-graduates/admission-and-registration-process/',
          'https://collegeboreal.ca/en/programs-and-courses/post-secondary-programs/',
        ],
      },
      {
        headingEn: 'Domestic Canadian & Franco-Ontarian applicants: ontariocolleges.ca and OSAP',
        audience: 'domestic',
        bodyEn:
          'Canadian citizens and Permanent Residents apply online through **ontariocolleges.ca** (or its French interface), ranking Collège Boréal Sudbury or regional campus intakes and submitting Ontario Secondary School Diploma (OSSD) or interprovincial transcripts.\n\nEligible Ontario students combine OSAP financial aid with Boréal’s French-language entrance bursaries and apprenticeship training grants. This summary is general educational guidance, not financial advice — verify current equal-consideration dates, ancillary fees, and health/immunization prerequisites directly on collegeboreal.ca.',
        sourceUrls: [
          'https://collegeboreal.ca/en/current-students-and-graduates/admission-and-registration-process/',
          'https://collegeboreal.ca/en/about-us/',
        ],
      },
      {
        headingEn: 'International Francophone applicants: Boréal International dossier, PAL & IRCC rules',
        audience: 'international',
        bodyEn:
          'Prospective international students follow the dedicated **Boréal International** process on collegeboreal.ca/en/future-students/international-applicants/ rather than the domestic route — submitting certified secondary or university diplomas/mark sheets, passport bio-page, and recognised French proficiency proof (such as TEF Canada or DELF/DALF where required for non-francophone schooling backgrounds).\n\nAdmitted students remit the required deposit to receive their DLI Letter of Acceptance and Ontario Provincial Attestation Letter (PAL) for IRCC Study Permit filing, and verify CIP field-of-study plus NCLC/CLB language rules on canada.ca if planning a Post-Graduation Work Permit. This is factual information, not immigration advice — confirm all permit and Francophone mobility rules directly on canada.ca and collegeboreal.ca.',
        sourceUrls: [
          'https://collegeboreal.ca/en/future-students/international-applicants/',
          'https://collegeboreal.ca/en/current-students-and-graduates/admission-and-registration-process/',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are Collège Boréal’s post-secondary diploma and degree courses taught in French or English?',
        answerEn:
          'Collège Boréal is a publicly funded French-language Ontario College of Applied Arts and Technology (established in Sudbury in 1995), so its 70+ post-secondary programmes are delivered in French; English-medium college applicants in Sudbury typically apply to Cambrian College instead.',
        sourceUrls: [
          'https://collegeboreal.ca/en/about-us/',
          'https://collegeboreal.ca/en/programs-and-courses/post-secondary-programs/',
        ],
      },
      {
        questionEn: 'Do international applicants use the same admission page as domestic Ontario students at Collège Boréal?',
        answerEn:
          'No — Collège Boréal directs international candidates to its dedicated International Applicants portal on collegeboreal.ca/en/future-students/international-applicants/, whereas domestic Canadian applicants apply through ontariocolleges.ca.',
        sourceUrls: [
          'https://collegeboreal.ca/en/current-students-and-graduates/admission-and-registration-process/',
          'https://collegeboreal.ca/en/future-students/international-applicants/',
        ],
      },
      {
        questionEn: 'Where do admitted international students verify Ontario PAL and PGWP eligibility for Collège Boréal?',
        answerEn:
          'Check Designated Learning Institution (DLI) PGWP status, Provincial Attestation Letter (PAL) rules, and eligible CIP field-of-study codes directly on IRCC’s official portal at canada.ca before remitting tuition deposits.',
        sourceUrls: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html'],
      },
    ],
    relatedCollegeSlugs: ['college-boreal', 'cambrian-college', 'laurentian-university'],
    relatedExamSlugs: ['tef-canada', 'delf-dalf', 'ielts'],
    relatedGuideSlugs: [
      'ontario-learn-and-stay-grant-guide',
      'cambrian-college-sudbury-admission-guide',
      'laurentian-university-admission-guide',
      'studying-in-ontario-guide',
    ],
    sources: [
      {
        url: 'https://collegeboreal.ca/en/about-us/',
        label: 'About Collège Boréal (Established in Sudbury, Ontario in 1995)',
      },
      {
        url: 'https://collegeboreal.ca/en/programs-and-courses/post-secondary-programs/',
        label: 'Post-Secondary College Programs & Apprenticeships — Collège Boréal',
      },
      {
        url: 'https://collegeboreal.ca/en/current-students-and-graduates/admission-and-registration-process/',
        label: 'Admission and Registration Process — Collège Boréal',
      },
      {
        url: 'https://collegeboreal.ca/en/future-students/international-applicants/',
        label: 'International Applicants Guide — Collège Boréal',
      },
      {
        url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        label: 'IRCC — Study Permit, PAL & DLI Rules (Government of Canada)',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Collège Boréal Sudbury admission guide',
      'ontariocolleges.ca BORE francophone Ontario',
      'College Boreal TEF Canada DELF DALF Sudbury',
      'Francophone college Ontario international students',
    ],
    tags: ['more-canadian-universities-in-depth', 'application-and-funding-essentials-canada'],
  },

  // ─────────────────── USA (2 — Buffalo, New York) ───────────────────
  {
    slug: 'suny-buffalo-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'SUNY Buffalo State University Admission Guide',
    descriptionEn:
      'Applying to SUNY Buffalo State University on Elmwood Avenue in Buffalo, NY (suny.buffalostate.edu): School of Arts & Sciences and School of Education, Art Conservation, SUNY/Common App test-optional entry, and F-1 I-20 steps.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Buffalo campus', value: '1300 Elmwood Avenue, Buffalo, NY 14222 (125-acre Museum District campus founded 1871; ~6,095 students)' },
      { label: 'Academic schools', value: 'School of Arts and Sciences & School of Education and Applied Professions (incl. Art Conservation, Teacher Ed, Engineering Tech & 4+1 pathways)' },
      { label: 'Application portals', value: 'SUNY Application or Common Application (test-optional SAT/ACT) for UG; Buffalo State Graduate School portal for master’s' },
      { label: 'International checks', value: 'Credential evaluation + TOEFL iBT / IELTS / Duolingo English proficiency + financial verification for SUNY Form I-20' },
    ],
    sections: [
      {
        headingEn: '125-acre Elmwood Avenue Museum District campus versus University at Buffalo (UB)',
        bodyEn:
          'Founded in **1871** on a walkable 125-acre urban campus at **1300 Elmwood Avenue** in Buffalo’s cultural Museum District (home to the on-campus Burchfield Penney Art Center and Rockwell Hall Performing Arts Center), **SUNY Buffalo State University** is a comprehensive public university of the State University of New York enrolling roughly 6,095 students (5,196 undergraduate and 899 graduate learners in Fall 2025).\n\nProspective applicants should distinguish Buffalo’s two public four-year SUNY universities clearly: while the University at Buffalo (UB) is a large multi-campus R1 doctoral research flagship across Amherst and South Buffalo, SUNY Buffalo State focuses on smaller undergraduate and master’s cohorts across its **School of Arts and Sciences** and **School of Education and Applied Professions** — including Teacher Education, Art Conservation, Fashion and Textile Technology, Engineering Technology, Computer Information Systems, Speech-Language Pathology, Criminal Justice, and 4+1 accelerated pathways.',
        sourceUrls: [
          'https://suny.buffalostate.edu/about',
          'https://suny.buffalostate.edu/academics',
        ],
      },
      {
        headingEn: 'SUNY Application vs Common App, test-optional review, and Graduate School portals',
        bodyEn:
          'First-year undergraduate candidates apply through either the **SUNY Application** or the **Common Application**, submitting official secondary transcripts (and optional SAT or ACT scores under SUNY’s test-optional undergraduate policy, alongside supplemental portfolios or auditions where required for studio visual/performing arts tracks). Transfer students from SUNY community colleges (such as neighbouring SUNY Erie) articulate credits seamlessly under SUNY General Education transfer frameworks.\n\nMaster’s degree and graduate-certificate applicants — including candidates for Buffalo State’s specialized **Art Conservation** graduate track, Speech-Language Pathology, and initial/professional New York teacher-certification master’s programmes — apply directly through the Buffalo State Graduate School online portal, observing earlier departmental dossier and prerequisite deadlines.',
        sourceUrls: [
          'https://suny.buffalostate.edu/admissions',
          'https://suny.buffalostate.edu/academics',
        ],
      },
      {
        headingEn: 'U.S. & New York State residents: SUNY tuition, FAFSA, TAP & Excelsior Scholarship',
        audience: 'domestic',
        bodyEn:
          'New York State residents pay statutory in-state SUNY undergraduate tuition and can combine federal **FAFSA** Title IV Pell Grants/Direct Loans with New York State Higher Education Services Corporation (HESC) awards — notably the **Tuition Assistance Program (TAP)** and the **Excelsior Scholarship** (subject to household AGI ceilings, 30-credit annual completion, and post-graduation New York residency rules), while Educational Opportunity Program (EOP) applicants undergo simultaneous academic and financial eligibility screening.\n\nOut-of-state U.S. students pay SUNY non-resident rates offset by merit awards where eligible. This guide offers general educational information, not financial advice — verify current Cost of Attendance tables and aid deadlines on suny.buffalostate.edu and studentaid.gov.',
        sourceUrls: [
          'https://suny.buffalostate.edu/admissions',
          'https://suny.buffalostate.edu/about',
        ],
      },
      {
        headingEn: 'International students: transcript evaluations, English tests, and SEVP Form I-20 rules',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants submit official secondary or university academic records (with NACES-member credential evaluations where specified), proof of English proficiency via **TOEFL iBT**, **IELTS Academic**, or **Duolingo English Test**, a passport bio-page scan, and certified bank/sponsor financial statements covering first-year tuition, SUNY international health insurance, and Buffalo living costs (suny.buffalostate.edu/admissions/international).\n\nNote that neighbouring **Canadian commuters and residents** also benefit from cross-border Peace Bridge proximity in Buffalo while still requiring SEVIS Form I-20 and F-1 status for U.S. campus study. This is general educational context, not immigration advice — verify active Form I-20, SEVIS I-901, and F-1 rules on suny.buffalostate.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://suny.buffalostate.edu/admissions/international',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are SUNY Buffalo State University and the University at Buffalo (UB) different institutions?',
        answerEn:
          'Yes — both belong to the public State University of New York (SUNY) system in Buffalo, NY, but SUNY Buffalo State University (1300 Elmwood Avenue, founded 1871) is a distinct comprehensive urban public university separate from the University at Buffalo (UB).',
        sourceUrls: ['https://suny.buffalostate.edu/about'],
      },
      {
        questionEn: 'Are SAT or ACT scores mandatory for first-year applicants to SUNY Buffalo State?',
        answerEn:
          'First-year undergraduate admission follows SUNY’s test-optional policy, evaluating high-school coursework and GPA with optional SAT or ACT submission (suny.buffalostate.edu/admissions).',
        sourceUrls: ['https://suny.buffalostate.edu/admissions'],
      },
      {
        questionEn: 'Where do international applicants verify Form I-20 financial and English requirements for Buffalo State?',
        answerEn:
          'Check current English-proficiency minimums, NACES transcript rules, and annual Form I-20 financial declaration figures on suny.buffalostate.edu/admissions/international alongside federal F-1 guidance at studyinthestates.dhs.gov/students.',
        sourceUrls: [
          'https://suny.buffalostate.edu/admissions/international',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    relatedCollegeSlugs: ['buffalo-state-university', 'university-at-buffalo', 'suny-erie-community-college'],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedGuideSlugs: [
      'say-yes-buffalo-tuition-scholarship-suny-guide',
      'how-to-get-into-university-at-buffalo',
      'monroe-community-college-admission-guide',
      'how-to-apply-to-us-universities-as-an-international-student',
    ],
    sources: [
      {
        url: 'https://suny.buffalostate.edu/about',
        label: 'About SUNY Buffalo State University (Founded 1871; 1300 Elmwood Ave., Buffalo, NY)',
      },
      {
        url: 'https://suny.buffalostate.edu/academics',
        label: 'Academic Schools, Departments & 4+1 Pathways — SUNY Buffalo State',
      },
      {
        url: 'https://suny.buffalostate.edu/admissions',
        label: 'Undergraduate Admissions — SUNY Buffalo State University',
      },
      {
        url: 'https://suny.buffalostate.edu/admissions/international',
        label: 'International Admissions — SUNY Buffalo State University',
      },
      {
        url: 'https://studyinthestates.dhs.gov/students',
        label: 'DHS Study in the States — F-1 International Student Regulations',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'SUNY Buffalo State University admission guide',
      'Buffalo State 1300 Elmwood Avenue admissions',
      'SUNY Buffalo State test-optional undergraduate graduate',
      'Buffalo State international F-1 admissions',
    ],
    tags: ['us-public-university-admissions', 'us-state-university-systems'],
  },
  {
    slug: 'suny-erie-community-college-buffalo-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'SUNY Erie Community College Buffalo Admission Guide',
    descriptionEn:
      'Applying to SUNY Erie Community College in Buffalo, NY (ecc.edu): City, North & South Erie County campuses, 150+ Associate/certificate/microcredential tracks, clinical health gates, SUNY 2+2 transfer, and F-1 I-20 steps.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Erie County campuses', value: 'City Campus (121 Ellicott St., downtown Buffalo), North Campus (Williamsville) & South Campus (Orchard Park), est. 1946' },
      { label: 'Programmes', value: 'Associate (A.A., A.S., A.A.S., A.O.S.) degrees, certificates & microcredentials across Allied Health, Engineering Tech, IT, Business & Liberal Arts' },
      { label: 'Application route', value: 'Free direct SUNY Erie online application at ecc.edu (open-access general entry + competitive clinical health prerequisites)' },
      { label: 'Transfer pathways', value: 'SUNY Seamless Transfer & 2+2 articulation into University at Buffalo, SUNY Buffalo State & four-year universities' },
    ],
    sections: [
      {
        headingEn: 'Downtown Buffalo City Campus and three-campus Erie County technical footprint',
        bodyEn:
          'Established in **1946** within the State University of New York system, **SUNY Erie Community College (ECC)** serves Western New York across three campuses anchored by its **City Campus** in downtown Buffalo (**121 Ellicott Street**, housed in the historic Old Post Office and adjacent urban academic buildings), **North Campus** in Williamsville, and **South Campus** in Orchard Park.\n\nSUNY Erie delivers Associate in Arts (A.A.), Associate in Science (A.S.), Associate in Applied Science (A.A.S.), and Associate in Occupational Studies (A.O.S.) degrees alongside short-term certificates, workforce trainings, and stackable microcredentials across Nursing, Dental Hygiene, Health Sciences, Engineering Science, Automotive and Industrial Trades, Cybersecurity/IT, Business, and Liberal Arts.',
        sourceUrls: [
          'https://www.ecc.edu/about/mission.html',
          'https://www.ecc.edu/academics/index.html',
        ],
      },
      {
        headingEn: 'Direct ecc.edu application, ACCUPLACER placement, clinical health prerequisites & SUNY 2+2 transfer',
        bodyEn:
          'General Associate and certificate applicants apply directly online through **ecc.edu/admissions-and-aid/how-to-apply.html** with an official high-school transcript or recognised high-school equivalency diploma (GED), completing English and mathematics placement review (including ACCUPLACER where high-school regents/GPA exemptions do not apply). Note that capped clinical degrees — such as **Nursing** and **Dental Hygiene** — enforce strict prerequisite laboratory-science grades and early departmental review cut-offs.\n\nStudents enrolled in A.A. and A.S. transfer tracks leverage **SUNY Seamless Transfer** and formal **2+2 articulation agreements** (ecc.edu/admissions-and-aid/transfer.html) to carry 60 lower-division credits with junior standing into nearby **University at Buffalo**, **SUNY Buffalo State University**, and other four-year campuses.',
        sourceUrls: [
          'https://www.ecc.edu/admissions-and-aid/how-to-apply.html',
          'https://www.ecc.edu/admissions-and-aid/transfer.html',
        ],
      },
      {
        headingEn: 'New York residents: Erie County Certificate of Residence, FAFSA, TAP & SUNY Reconnect',
        audience: 'domestic',
        bodyEn:
          'New York State residents qualify for SUNY Erie’s resident community-college tuition rate (New York residents living outside Erie County submit a county **Certificate of Residence** annually to avoid non-resident surcharges) and can apply for federal **FAFSA** Pell Grants, New York **TAP**, and **SUNY Reconnect** adult-learner tuition support on eligible high-demand associate tracks.\n\nBecause SUNY Erie operates commuter campuses without on-site college dormitories, out-of-area students budget separately for Buffalo private rentals. This summary is general educational guidance, not financial advice — verify current per-credit tuition, clinical lab fees, and aid rules directly on ecc.edu.',
        sourceUrls: [
          'https://www.ecc.edu/admissions-and-aid/how-to-apply.html',
          'https://www.ecc.edu/about/mission.html',
        ],
      },
      {
        headingEn: 'International F-1 students: secondary equivalency, TOEFL/IELTS, and Form I-20 issuance',
        audience: 'international',
        bodyEn:
          'International applicants seeking an **F-1 student visa** submit SUNY Erie’s online application alongside certified English translations of secondary-school completion records, official **TOEFL iBT** or **IELTS** English-proficiency scores, passport identification, and verified bank/sponsor financial affidavits demonstrating full first-year tuition, SUNY international health insurance, and off-campus Buffalo living funds.\n\nOnce SUNY Erie issues **SEVIS Form I-20**, students pay the federal I-901 fee, complete consular F-1 visa processing (or border inspection for visa-exempt Canadian citizens), and maintain 12+ credits per semester onshore. This is factual information, not immigration advice — verify active international deadlines on ecc.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://www.ecc.edu/admissions-and-aid/how-to-apply.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I transfer from SUNY Erie Community College into University at Buffalo or SUNY Buffalo State?',
        answerEn:
          'Yes — SUNY Erie’s A.A. and A.S. transfer programmes participate in SUNY Seamless Transfer and bilateral 2+2 articulation agreements (ecc.edu/admissions-and-aid/transfer.html) leading to junior-year entry at University at Buffalo, SUNY Buffalo State, and peer four-year institutions.',
        sourceUrls: ['https://www.ecc.edu/admissions-and-aid/transfer.html'],
      },
      {
        questionEn: 'Are Nursing and Dental Hygiene at SUNY Erie open-admission like general Liberal Arts tracks?',
        answerEn:
          'No — while general Associate degrees follow open-access high-school/GED admission, clinical Allied Health tracks such as Nursing and Dental Hygiene have capped clinical seats, specific biology/chemistry prerequisites, and competitive departmental review (ecc.edu/admissions-and-aid/how-to-apply.html).',
        sourceUrls: ['https://www.ecc.edu/admissions-and-aid/how-to-apply.html'],
      },
      {
        questionEn: 'Does SUNY Erie offer on-campus dormitories for international or out-of-county students?',
        answerEn:
          'SUNY Erie’s City (Buffalo), North (Williamsville), and South (Orchard Park) campuses are commuter campuses without college-operated residence halls, so incoming students arrange off-campus Buffalo housing independently.',
        sourceUrls: ['https://www.ecc.edu/about/mission.html', 'https://www.ecc.edu/admissions-and-aid/how-to-apply.html'],
      },
    ],
    relatedCollegeSlugs: ['suny-erie-community-college', 'university-at-buffalo', 'buffalo-state-university'],
    relatedExamSlugs: ['ged', 'accuplacer', 'toefl', 'ielts'],
    relatedGuideSlugs: [
      'say-yes-buffalo-tuition-scholarship-suny-guide',
      'how-to-get-into-university-at-buffalo',
      'monroe-community-college-admission-guide',
      'how-to-apply-to-us-universities-as-an-international-student',
    ],
    sources: [
      {
        url: 'https://www.ecc.edu/about/mission.html',
        label: 'Mission, Vision & SUNY Erie Overview — SUNY Erie Community College',
      },
      {
        url: 'https://www.ecc.edu/academics/index.html',
        label: 'Academic Programs, Certificates & Microcredentials — SUNY Erie Community College',
      },
      {
        url: 'https://www.ecc.edu/admissions-and-aid/how-to-apply.html',
        label: 'How to Apply — SUNY Erie Community College',
      },
      {
        url: 'https://www.ecc.edu/admissions-and-aid/transfer.html',
        label: 'Transfer Agreements & SUNY Articulation — SUNY Erie Community College',
      },
      {
        url: 'https://studyinthestates.dhs.gov/students',
        label: 'DHS Study in the States — F-1 Student Visa & SEVIS Rules',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'SUNY Erie Community College Buffalo admission guide',
      'ECC City North South Campus Buffalo NY',
      'SUNY Erie Associate degree 2+2 SUNY transfer',
      'SUNY Erie nursing dental hygiene admissions',
    ],
    tags: ['us-transfer-and-community-college', 'us-public-university-admissions'],
  },

  // ─────────────────── EUROPE (2 — Geneva, Switzerland) ───────────────────
  {
    slug: 'geneva-graduate-institute-iheid-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Geneva Graduate Institute (IHEID) Admission Guide',
    descriptionEn:
      'Applying to the Geneva Graduate Institute at Maison de la Paix (graduateinstitute.ch): MINT interdisciplinary master’s & 5 disciplinary Master/PhD departments, November/January admission rounds, financial aid, and Geneva Visa D steps.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus', value: 'Maison de la Paix, Chemin Eugène-Rigot 2A, CH-1211 Geneva 1 (founded 1927 adjacent to Palais des Nations)' },
      { label: 'Degree architecture', value: 'Postgraduate-only: Interdisciplinary Master (MINT) + 5 disciplinary Master & PhD tracks (Intl Law, Intl Economics, IR/PolSci, History & Politics, Anthropology & Sociology)' },
      { label: 'Instruction language', value: 'English-taught Master & PhD coursework within a bilingual English-French research institute' },
      { label: 'Application cycle', value: 'Single online portal at graduateinstitute.ch/admissions (mid-November priority & mid-January general annual deadlines for September entry)' },
    ],
    sections: [
      {
        headingEn: 'Maison de la Paix in International Geneva and postgraduate-only degree focus',
        bodyEn:
          'Founded in **1927** as one of the world’s earliest academic institutions dedicated wholly to international affairs and situated at **Maison de la Paix (Chemin Eugène-Rigot 2A, CH-1211 Geneva 1)** steps from the United Nations Office at Geneva, WTO, WHO, and UNHCR, the **Geneva Graduate Institute** (Institut de hautes études internationales et du développement / **IHEID**) is a Swiss federally accredited postgraduate university institute.\n\nIHEID admits no standalone bachelor’s cohort (operating only partner BA/MA Dual Degree and one-semester undergraduate visiting exchanges). Full-degree admissions centre on the two-year **Interdisciplinary Master in International and Development Studies (MINT)** alongside **five disciplinary Master and PhD departments**: **Anthropology and Sociology**, **International Economics**, **International History and Politics**, **International Law**, and **International Relations / Political Science**.',
        sourceUrls: [
          'https://www.graduateinstitute.ch/about-us',
          'https://www.graduateinstitute.ch/master-phd-programmes',
        ],
      },
      {
        headingEn: 'November early round vs January general deadline, dossier components & English proof',
        bodyEn:
          'All Master’s and doctoral candidates apply directly through **graduateinstitute.ch/admissions** for a single annual **September** autumn intake across two main application windows: an **early November deadline** (yielding decisions by early winter) and the **main mid-January deadline** (yielding spring decisions).\n\nMaster’s applicants present a recognised 180-ECTS Bachelor’s degree (or equivalent) in a cognate discipline, official transcripts, a motivation statement, a curriculum vitae, two academic letters of recommendation, and — for PhD candidates — a rigorous doctoral research proposal (with writing sample where specified by the department). Non-native English speakers without an eligible English-medium university degree submit **IELTS Academic**, **TOEFL iBT**, or **Cambridge C1 Advanced / C2 Proficiency** certificates; French proficiency is optional at entry though passive/bilingual French enriches Geneva fieldwork.',
        sourceUrls: [
          'https://www.graduateinstitute.ch/admissions',
          'https://www.graduateinstitute.ch/master-phd-programmes',
        ],
      },
      {
        headingEn: 'Swiss & resident applicants: CHF tuition tiers, cantonal grants & student residences',
        audience: 'domestic',
        bodyEn:
          'Swiss citizens and qualifying Swiss tax-resident learners pay the Institute’s Swiss-resident CHF annual tuition schedule published on **graduateinstitute.ch/fees-financial-aid**, and may combine cantonal education grants with Institute need-based tuition reductions, merit scholarships, and paid second-year/doctoral Teaching or Research Assistantships.\n\nAdmitted students moving from other cantons can apply early for rooms in the Grand Morillon or Picciotto student residences next to Maison de la Paix. This summary is general educational guidance, not financial advice — verify exact CHF tuition rates and aid deadlines on graduateinstitute.ch/fees-financial-aid.',
        sourceUrls: [
          'https://www.graduateinstitute.ch/fees-financial-aid',
          'https://www.graduateinstitute.ch/about-us',
        ],
      },
      {
        headingEn: 'International students: Institute financial-aid packages, Swiss Visa D & Geneva OCPM permits',
        audience: 'international',
        bodyEn:
          'International applicants submit their **Institute financial-aid application** concurrently inside the admissions portal (uploading verified household income/asset documentation for need-based cost-of-living stipends and tuition waivers, alongside external fellowships such as the Swiss Government Excellence Scholarships for eligible PhD researchers).\n\nNon-EU/EFTA nationals holding an unconditional offer apply through the competent Swiss embassy or consulate at least three months ahead of September orientation for a **Swiss National Visa D** followed by a **Canton of Geneva (OCPM) student residence permit** (documenting Geneva monthly CHF living-fund solvency and mandatory Swiss-recognised health insurance, with part-time term-time work restricted under Swiss federal law during the first six months for non-EU students). This is factual guidance, not immigration advice — verify active rules on graduateinstitute.ch and Swiss federal/cantonal portals.',
        sourceUrls: [
          'https://www.graduateinstitute.ch/fees-financial-aid',
          'https://www.graduateinstitute.ch/admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the Geneva Graduate Institute offer three-year undergraduate Bachelor’s degrees?',
        answerEn:
          'No — the Geneva Graduate Institute is an exclusively postgraduate institution awarding Master’s and PhD degrees (alongside an undergraduate visiting semester and joint BA/MA dual-degree tracks with partner universities; graduateinstitute.ch/master-phd-programmes).',
        sourceUrls: ['https://www.graduateinstitute.ch/master-phd-programmes'],
      },
      {
        questionEn: 'Do I need to speak French to study a Master’s or PhD at the Geneva Graduate Institute?',
        answerEn:
          'No — degree programmes are taught in English and require proof of English proficiency (IELTS, TOEFL iBT, or Cambridge C1/C2 where applicable), though the Institute encourages acquiring French inside Geneva’s bilingual international ecosystem (graduateinstitute.ch/admissions).',
        sourceUrls: ['https://www.graduateinstitute.ch/admissions'],
      },
      {
        questionEn: 'How do international applicants apply for Geneva Graduate Institute scholarships?',
        answerEn:
          'Financial-aid and scholarship requests are submitted directly alongside your academic application by the November or January deadline on graduateinstitute.ch/fees-financial-aid, combining merit awards with documented financial-need packages.',
        sourceUrls: ['https://www.graduateinstitute.ch/fees-financial-aid'],
      },
    ],
    relatedCollegeSlugs: ['geneva-graduate-institute', 'university-of-geneva', 'hes-so-geneve'],
    relatedExamSlugs: ['ielts', 'toefl', 'cambridge-c1-advanced', 'cambridge-c2-proficiency'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-epfl',
      'swiss-government-excellence-scholarships-guide',
      'how-to-study-in-switzerland-from-india-complete-guide',
    ],
    sources: [
      {
        url: 'https://www.graduateinstitute.ch/about-us',
        label: 'Discover the Geneva Graduate Institute (Maison de la Paix, Geneva)',
      },
      {
        url: 'https://www.graduateinstitute.ch/master-phd-programmes',
        label: 'Master & PhD Programmes — Geneva Graduate Institute',
      },
      {
        url: 'https://www.graduateinstitute.ch/admissions',
        label: 'How to Apply & Admissions Deadlines — Geneva Graduate Institute',
      },
      {
        url: 'https://www.graduateinstitute.ch/fees-financial-aid',
        label: 'Financing Your Studies: Tuition & Financial Aid — Geneva Graduate Institute',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Geneva Graduate Institute IHEID admission guide',
      'Maison de la Paix Geneva Master MINT PhD',
      'IHEID international law economics relations admissions',
      'Geneva Graduate Institute financial aid deadlines',
    ],
    tags: ['more-european-universities', 'europe-languages-and-english-taught'],
  },
  {
    slug: 'hes-so-geneve-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'HES-SO Genève Admission Guide',
    descriptionEn:
      'Applying to HES-SO Genève (hesge.ch): Geneva’s six public universities of applied sciences and arts (HEPIA, HEG, HEAD, HEdS, HETS & HEM), Maturité professionnelle vs 1-year practical internship requirement, and CHF semester fees.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Geneva schools', value: '6 public constituent schools: HEPIA (Engineering/Architecture), HEG (Business/Info), HEAD (Art/Design), HEdS (Health), HETS (Social Work) & HEM (Music)' },
      { label: 'Central coordination', value: 'Campus Battelle, Rue de la Tambourine 2, 1227 Carouge / Geneva (part of the Western Switzerland HES-SO network, est. 1998)' },
      { label: 'Core Bachelor rule', value: 'Maturité professionnelle + CFC or Maturité spécialisée, OR Maturité gymnasiale / foreign upper-secondary diploma + 1 year practical domain internship' },
      { label: 'Instruction language', value: 'Predominantly French (CEFR B2+), with English/bilingual tracks in International Business Management (HEG) & designated Master’s' },
    ],
    sections: [
      {
        headingEn: 'Six constituent Geneva schools of applied sciences and arts (HEPIA, HEG, HEAD, HEdS, HETS, HEM)',
        bodyEn:
          'Coordinated from **Campus Battelle in Carouge (Rue de la Tambourine 2, Canton of Geneva)** as the Geneva division of the Haute école spécialisée de Suisse occidentale (**HES-SO**), **HES-SO Genève** groups six specialized public institutions across the city: **HEPIA** (Landscape, Engineering, Architecture & Agronomy), **HEG** (Geneva School of Business Administration, including International Business Management and Information Science), **HEAD – Genève** (Art, Interior Architecture, Fashion, Cinema & Visual Communication), **HEdS** (Nursing, Midwifery, Physiotherapy, Nutrition & Medical Radiology), **HETS** (Social Work), and **HEM** (Geneva University of Music).\n\nUnlike cantonal academic research universities such as the University of Geneva, HES-SO Genève awards practice-oriented 180-ECTS Bologna Bachelor’s and 90-to-120-ECTS Master’s degrees closely integrated with Geneva laboratories, hospitals, design studios, and employers.',
        sourceUrls: [
          'https://www.hesge.ch/formations',
          'https://www.hesge.ch/formations/bachelors',
          'https://www.hesge.ch/formations/masters',
        ],
      },
      {
        headingEn: 'Intercantonal HES-SO admission titles: Maturité professionnelle vs 1-year practical experience',
        bodyEn:
          'Under harmonised intercantonal Swiss UAS law (**hesge.ch/formations/admissions-inscriptions-cout-des-etudes**), direct Year-1 Bachelor admission requires practical vocational preparation alongside secondary completion: the primary route is a Swiss **Maturité professionnelle** aligned with a Federal VET Diploma (**CFC**) in the target field (or a domain-matched **Maturité spécialisée**).\n\nHolders of a general academic **Maturité gymnasiale** — as well as holders of recognised foreign general upper-secondary diplomas or an International Baccalaureate — must additionally complete **at least one year of verified practical work experience (internship / stage pratique)** in the chosen professional field (or an integrated Année propédeutique / preparatory practical year where offered), while **HEAD**, **HEM**, **HEdS**, and **HETS** also run early spring portfolio, live-audition, or regulated-aptitude competitions.',
        sourceUrls: [
          'https://www.hesge.ch/formations/admissions-inscriptions-cout-des-etudes',
          'https://www.hesge.ch/formations/bachelors',
          'https://www.hesge.ch/formations/la-formation-la-hes-so-geneve',
        ],
      },
      {
        headingEn: 'Swiss & Geneva residents: constituent-school registration windows & public CHF semester tax',
        audience: 'domestic',
        bodyEn:
          'Swiss and resident applicants register online directly with the specific Geneva school (**HEPIA**, **HEG**, **HEAD**, **HEdS**, **HETS**, or **HEM** via hesge.ch), watching carefully for February–March regulated-health and arts/music competition deadlines versus spring engineering and business deadlines.\n\nAs a public Swiss UAS, HES-SO Genève charges modest statutory CHF semester tuition and material fees for Swiss tax-domiciled students, who can also apply to Geneva’s Service des bourses et prêts d’études (SBPE) for cantonal grants. This is general educational guidance, not financial advice — verify exact registration cut-offs and CHF fee schedules on hesge.ch.',
        sourceUrls: [
          'https://www.hesge.ch/formations/admissions-inscriptions-cout-des-etudes',
          'https://www.hesge.ch/formations',
        ],
      },
      {
        headingEn: 'International applicants: diploma comparability, 1-year work proof, B2 French & Geneva Visa D',
        audience: 'international',
        bodyEn:
          'Foreign secondary-diploma holders must satisfy three separate checks at HES-SO Genève: (1) Swiss upper-secondary comparability of their secondary certificate (check swissuniversities / school admissions rules), (2) **twelve months of documented domain-specific workplace experience** (unless holding an equivalent technical vocational diploma), and (3) **CEFR B2+ French** (such as DELF B2 / DALF, or English B2/C1 for HEG’s English-track International Business Management and designated Master’s courses), plus differentiated non-resident CHF tuition schedules where applicable.\n\nNon-EU/EFTA admittees apply months in advance for a Swiss National Visa D and Canton of Geneva (OCPM) student residence permit evidencing Geneva financial solvency and health cover. This is factual information, not immigration advice — verify active criteria directly on hesge.ch and Swiss official portals.',
        sourceUrls: [
          'https://www.hesge.ch/formations/admissions-inscriptions-cout-des-etudes',
          'https://www.hesge.ch/formations/bachelors',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why isn’t a standard academic high-school diploma or IB alone enough for direct Bachelor entry at HES-SO Genève?',
        answerEn:
          'Swiss federal University of Applied Sciences (HES/FH) law requires practical occupational grounding: applicants holding a general academic Maturité gymnasiale, IB, or foreign general high-school diploma must also complete one year of verified practical work experience in their chosen study domain (hesge.ch/formations/admissions-inscriptions-cout-des-etudes).',
        sourceUrls: ['https://www.hesge.ch/formations/admissions-inscriptions-cout-des-etudes'],
      },
      {
        questionEn: 'Which six Geneva schools belong to HES-SO Genève?',
        answerEn:
          'HES-SO Genève unites HEPIA (Engineering, Architecture & Landscape), HEG (Business & Information Science), HEAD (Art & Design), HEdS (Health), HETS (Social Work), and HEM (Music) under one public Geneva applied-sciences umbrella (hesge.ch/formations).',
        sourceUrls: ['https://www.hesge.ch/formations', 'https://www.hesge.ch/formations/bachelors'],
      },
      {
        questionEn: 'Are any HES-SO Genève programmes taught in English rather than French?',
        answerEn:
          'Most Bachelor’s programmes require French (CEFR B2+), while HEG’s Bachelor in International Business Management and selected specialised Master’s tracks offer English-medium teaching; check language requirements per school on hesge.ch.',
        sourceUrls: ['https://www.hesge.ch/formations/bachelors', 'https://www.hesge.ch/formations/masters'],
      },
    ],
    relatedCollegeSlugs: ['hes-so-geneve', 'university-of-geneva', 'geneva-graduate-institute'],
    relatedExamSlugs: ['delf-dalf', 'international-baccalaureate', 'ielts'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-epfl',
      'how-to-study-in-switzerland-from-india-complete-guide',
      'swiss-government-excellence-scholarships-guide',
    ],
    sources: [
      {
        url: 'https://www.hesge.ch/formations',
        label: 'Formations & Campus Battelle Overview — HES-SO Genève',
      },
      {
        url: 'https://www.hesge.ch/formations/bachelors',
        label: 'Bachelor’s Degree Domains — HES-SO Genève',
      },
      {
        url: 'https://www.hesge.ch/formations/masters',
        label: 'Master’s Degree Programmes — HES-SO Genève',
      },
      {
        url: 'https://www.hesge.ch/formations/admissions-inscriptions-cout-des-etudes',
        label: 'Admissions, Registration & Study Costs — HES-SO Genève',
      },
      {
        url: 'https://www.hesge.ch/formations/la-formation-la-hes-so-geneve',
        label: 'Applied University Study Structure — HES-SO Genève',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'HES-SO Genève admission guide',
      'HEPIA HEG HEAD HEdS HETS HEM Geneva admissions',
      'Swiss Maturité professionnelle UAS internship rule',
      'University of Applied Sciences Geneva Bachelor Master',
    ],
    tags: ['more-european-universities', 'europe-languages-and-english-taught'],
  },

  // ─────────────────── AUSTRALIA & NZ (1 — Hamilton, New Zealand) ───────────────────
  {
    slug: 'te-wananga-o-aotearoa-hamilton-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Te Wānanga o Aotearoa Hamilton Admission Guide',
    descriptionEn:
      'Enrolling at Te Wānanga o Aotearoa in Hamilton, New Zealand (twoa.ac.nz): Mangakōtukutuku (Glenview) & Raroera (Te Rapa) campuses, NZQF Levels 7–9 Teaching, Bicultural Social Work, Māori Art & Master’s degrees, and TEC domestic eligibility.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Hamilton campuses', value: 'Mangakōtukutuku Campus (254 Ohaupo Rd., Glenview, Hamilton 3206) & Raroera Campus (510 Te Rapa Rd., Te Rapa, Hamilton 3200); est. 1984 in Waikato' },
      { label: 'Statutory status', value: 'Crown-recognised public Wānanga under NZ Education and Training Act 2020 (open to learners of all backgrounds meeting residency criteria)' },
      { label: 'NZQF Levels 7–9 degrees', value: 'BEd Primary Teaching, Bachelor of Bicultural Social Work, Bachelor of Māori Art (Weaving/Visual Arts), PGDip Supervision & 2 Level 9 Master’s' },
      { label: 'Eligibility rule', value: 'TEC government-subsidised enrolment requires NZ/Cook Islands/Tokelau/Niue citizenship, NZ residence, onshore Australian citizenship/PR, or Notice 2025 status' },
    ],
    sections: [
      {
        headingEn: 'Statutory public Wānanga in Hamilton: Mangakōtukutuku (Glenview) and Raroera (Te Rapa) campuses',
        bodyEn:
          'Founded in the Waikato region in **1984** (growing out of the Te Awamutu Waipā Kokiri Arts Centre into one of New Zealand’s largest public tertiary education institutions under the **Education and Training Act 2020**), **Te Wānanga o Aotearoa (TWoA)** anchors its Hamilton city presence across two major campuses: **Mangakōtukutuku Campus** at **254 Ohaupo Road, Glenview, Hamilton 3206**, and **Raroera Campus** at **510 Te Rapa Road, Te Rapa, Hamilton 3200** (alongside the nearby Apakura Campus in Te Awamutu and 80+ delivery sites nationwide).\n\nOpen to qualifying learners of all ethnicities and backgrounds, Te Wānanga o Aotearoa combines classroom, noho (intensive block residential/marae-based study), online, and home-based learning from foundation certificates (including many zero-tuition te reo Māori, tikanga, business, and trades certificates) through **NZQF Levels 7, 8, and 9** undergraduate and postgraduate degrees.',
        sourceUrls: [
          'https://www.twoa.ac.nz/te-whare/our-history',
          'https://www.twoa.ac.nz/nga-rohe/waikato/hamoha-mangakotukutuku-campus-hamilton',
          'https://www.twoa.ac.nz/nga-rohe/waikato/hamter-raroera-campus-hamilton',
        ],
      },
      {
        headingEn: 'NZQF Levels 7–9 Bachelor’s, Postgraduate Diploma, and Master’s selection criteria',
        bodyEn:
          'On **twoa.ac.nz/nga-akoranga/degrees**, Te Wānanga o Aotearoa’s advanced degree portfolio spans **He Korowai Ākonga — Bachelor of Education (Primary Teaching, Level 7)**, **Ngā Poutoko Whakarara Oranga — Bachelor of Bicultural Social Work (4-year Level 7)**, **Maunga Kura Toi — Bachelor of Māori Art (Raranga Weaving or Rauangi Visual Arts, Level 7)**, **Kaitiakitanga — Postgraduate Diploma in Bicultural Professional Supervision (Level 8)**, **He Waka Hiringa — Master of Applied Indigenous Knowledge (Level 9)**, and **Te Tohu Paerua o Te Reo Kairangi — Master of Māori Language Excellence (Level 9)**.\n\nUndergraduate degree applicants under 20 present **NCEA University Entrance** (or equivalent Level 3 literacy/numeracy and approved credits), whereas adults aged 20+ may enter through special adult admission; regulated **Primary Teaching** and **Bicultural Social Work** degrees additionally require referee checks, New Zealand Police Children’s Act safety vetting, literacy/numeracy appraisals, and selection interviews.',
        sourceUrls: [
          'https://www.twoa.ac.nz/nga-akoranga/degrees',
          'https://www.twoa.ac.nz/nga-tauira/enrolment-support-study-experience',
        ],
      },
      {
        headingEn: 'Domestic New Zealand & onshore Australian learners: NSI verification, fee-free courses & StudyLink',
        audience: 'domestic',
        bodyEn:
          'Under Te Wānanga o Aotearoa’s **Terms and Conditions of Enrolment (updated January 2026)**, domestic government-subsidised enrolment covers New Zealand citizens (including Cook Islands, Tokelau, and Niue citizens), New Zealand residence-class visa holders, and Australian citizens or Permanent Residents **currently residing in New Zealand**, verified against an active **National Student Index (NSI)** number or certified birth/passport documentation.\n\nWhile many Level 1–4 certificates carry zero tuition fees, NZQF Level 7–9 degrees charge domestic tertiary tuition eligible for **StudyLink** Student Loans, Student Allowances, or Fees Free support where criteria are met. This is general educational guidance, not financial advice — verify campus availability in Hamilton and fee terms on twoa.ac.nz and tec.govt.nz.',
        sourceUrls: [
          'https://www.twoa.ac.nz/terms-conditions-of-enrolment',
          'https://www.twoa.ac.nz/nga-tauira/enrolment-support-study-experience',
        ],
      },
      {
        headingEn: 'International students: statutory TEC domestic-residency boundary & INZ visa notice',
        audience: 'international',
        bodyEn:
          'Offshore international applicants must check eligibility carefully before applying: unlike the University of Waikato and Wintec in Hamilton (which run large offshore Fee Paying Student Visa cohorts), Te Wānanga o Aotearoa’s published Enrolment Terms restrict government-subsidised admission to **domestic-eligible learners residing in New Zealand** plus narrow categories defined under New Zealand’s **Education (Domestic Student: Tertiary Education and Vocational Education and Training) Notice 2025** (such as recognised refugees/protected persons, onshore international PhD students, or specific diplomatic/work-visa categories).\n\nIf you are an overseas citizen outside those statutory categories seeking an onshore New Zealand Fee Paying Student Visa, confirm directly with Te Wānanga o Aotearoa (0800 355 553 / twoa.ac.nz) and Immigration New Zealand whether any international fee-paying Offer of Place exists for your intended programme. This is factual information only, not immigration advice — verify active rules on twoa.ac.nz, tec.govt.nz, and immigration.govt.nz.',
        sourceUrls: [
          'https://www.twoa.ac.nz/terms-conditions-of-enrolment',
          'https://www.immigration.govt.nz/study/study-visas/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where are Te Wānanga o Aotearoa’s two campuses in Hamilton located?',
        answerEn:
          'In Hamilton, Te Wānanga o Aotearoa operates Mangakōtukutuku Campus at 254 Ohaupo Road in Glenview (Hamilton 3206) and Raroera Campus at 510 Te Rapa Road in Te Rapa (Hamilton 3200), alongside its founding Waikato campus in nearby Te Awamutu.',
        sourceUrls: [
          'https://www.twoa.ac.nz/nga-rohe/waikato/hamoha-mangakotukutuku-campus-hamilton',
          'https://www.twoa.ac.nz/nga-rohe/waikato/hamter-raroera-campus-hamilton',
        ],
      },
      {
        questionEn: 'Do you have to be of Māori descent to enrol at Te Wānanga o Aotearoa?',
        answerEn:
          'No — while teaching is grounded in mātauranga Māori and bicultural values, Te Wānanga o Aotearoa is a public New Zealand tertiary institution open to domestic-eligible learners of all cultural backgrounds (twoa.ac.nz/nga-tauira/enrolment-support-study-experience).',
        sourceUrls: [
          'https://www.twoa.ac.nz/nga-tauira/enrolment-support-study-experience',
          'https://www.twoa.ac.nz/terms-conditions-of-enrolment',
        ],
      },
      {
        questionEn: 'Can offshore international students get a Fee Paying Student Visa through Te Wānanga o Aotearoa?',
        answerEn:
          'Te Wānanga o Aotearoa’s Terms and Conditions of Enrolment specify domestic New Zealand residency (or narrow statutory categories under the Education (Domestic Student) Notice 2025) for government-subsidised programmes; offshore international students seeking full-fee Hamilton degrees normally check the University of Waikato or Wintec and verify current rules on twoa.ac.nz and immigration.govt.nz.',
        sourceUrls: [
          'https://www.twoa.ac.nz/terms-conditions-of-enrolment',
          'https://www.immigration.govt.nz/study/study-visas/',
        ],
      },
    ],
    relatedCollegeSlugs: ['te-wananga-o-aotearoa', 'university-of-waikato', 'wintec-waikato-institute-of-technology'],
    relatedExamSlugs: ['ncea-ue'],
    relatedGuideSlugs: [
      'dr-buck-nin-scholarship-te-wananga-o-aotearoa-guide',
      'aut-and-university-of-waikato-guide',
      'wintec-waikato-institute-of-technology-admission-guide',
      'how-to-study-in-new-zealand-complete-guide',
    ],
    sources: [
      {
        url: 'https://www.twoa.ac.nz/te-whare/our-history',
        label: 'Ō Mātou Kōrero: History of Te Wānanga o Aotearoa',
      },
      {
        url: 'https://www.twoa.ac.nz/nga-rohe/waikato/hamoha-mangakotukutuku-campus-hamilton',
        label: 'Mangakōtukutuku Campus (254 Ohaupo Rd., Glenview, Hamilton 3206) — Te Wānanga o Aotearoa',
      },
      {
        url: 'https://www.twoa.ac.nz/nga-rohe/waikato/hamter-raroera-campus-hamilton',
        label: 'Raroera Campus (510 Te Rapa Rd., Te Rapa, Hamilton 3200) — Te Wānanga o Aotearoa',
      },
      {
        url: 'https://www.twoa.ac.nz/nga-akoranga/degrees',
        label: 'Bachelor & Graduate Degrees (NZQF Levels 7–9) — Te Wānanga o Aotearoa',
      },
      {
        url: 'https://www.twoa.ac.nz/nga-tauira/enrolment-support-study-experience',
        label: 'Enrolment Support & Study Experience — Te Wānanga o Aotearoa',
      },
      {
        url: 'https://www.twoa.ac.nz/terms-conditions-of-enrolment',
        label: 'Terms and Conditions of Enrolment (Updated Jan 2026) — Te Wānanga o Aotearoa',
      },
      {
        url: 'https://www.immigration.govt.nz/study/study-visas/',
        label: 'Immigration New Zealand — Study Visas Overview',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Te Wānanga o Aotearoa Hamilton admission guide',
      'TWOA NZQF Level 7 Bachelor Master degrees',
      'Wānanga New Zealand Education and Training Act 2020',
      'Te Rapa Mangakōtukutuku Hamilton tertiary admissions',
    ],
    tags: ['new-zealand-universities-in-depth', 'new-zealand-admissions-in-depth'],
  },

  // ─────────────────── EAST & SOUTHEAST ASIA (1 — Hsinchu, Taiwan) ───────────────────
  {
    slug: 'chung-hua-university-hsinchu-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    titleEn: 'Chung Hua University Hsinchu Admission Guide',
    descriptionEn:
      'Chung Hua University in Hsinchu City, Taiwan (chu.edu.tw): Taiwan MOE-approved merger with National Tsing Hua University (NTHU), new-student enrolment halt from ROC 114-2 (Spring 2026), continuing-cohort support, and active Hsinchu alternatives.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Hsinchu campus', value: '707, Sec. 2, WuFu Rd., Xiangshan District, Hsinchu City 30012, Taiwan (founded March 1990 near Hsinchu Science Park)' },
      { label: 'Intake & merger status', value: 'Taiwan MOE approved CHU’s merger with National Tsing Hua University (NTHU); new student enrolment halted starting ROC 114-2 (Spring 2026)' },
      { label: 'Continuing cohorts', value: 'IEET Engineering & AACSB Management colleges continue teaching enrolled students, outbound exchanges, and internships through graduation' },
      { label: 'Active Hsinchu intakes', value: 'Prospective new degree applicants in Hsinchu apply to National Tsing Hua University (NTHU) or National Yang Ming Chiao Tung University (NYCU)' },
    ],
    sections: [
      {
        headingEn: 'Xiangshan campus adjacent to Hsinchu Science Park and IEET + AACSB accreditations',
        bodyEn:
          'Founded in **March 1990** at **707, Section 2, WuFu Road, Xiangshan District, Hsinchu City 30012** — positioned alongside the **Hsinchu Science Park** (home to more than 400 semiconductor, optoelectronics, computer, and telecommunications enterprises) as well as the Zhunan Science Park — **Chung Hua University (CHU)** operates as an accredited private university in Hsinchu City.\n\nCHU’s degree portfolio spans **six constituent colleges**: the **IEET-accredited** (Washington Accord-aligned) **College of Computer Science and Electrical Engineering** (Electrical, Computer, Mechanical, Optoelectronics & Semiconductor, and Electronic Engineering, plus PhD in Engineering Science and an on-campus AI+ Center), the **AACSB-accredited College of Management** (Industrial Management, Information Management, Business Administration, and PhD in Management), the **College of Architecture and Design**, the **College of International Humanities, Social Sciences and Smart Commerce**, the **College of Tourism**, and the **College of Innovative Industries**.',
        sourceUrls: [
          'https://www1.chu.edu.tw/p/404-1000-22278.php?Lang=en',
          'https://www.chu.edu.tw/p/412-1000-565.php?Lang=zh-tw',
          'https://www.chu.edu.tw/p/412-1000-82.php?Lang=zh-tw',
        ],
      },
      {
        headingEn: 'Taiwan MOE-approved NTHU merger and halt of new student enrolment from ROC 114-2',
        bodyEn:
          'Prospective students checking third-party rankings or archived study-abroad brochures must note a binding statutory update confirmed by Chung Hua University’s Secretariat on **11 November 2026** (**chu.edu.tw/p/406-1000-47285,r1340.php?Lang=en**): **Taiwan’s Ministry of Education (MOE) approved Chung Hua University’s merger with National Tsing Hua University (NTHU), and CHU stopped enrolling new students starting in the second semester of the 2025 academic year (ROC year 114-2 / Spring 2026)**.\n\nConsistent with this statutory enrolment halt, CHU’s Office of International & Cross-Strait Affairs (**international.chu.edu.tw**) no longer opens new first-year undergraduate or graduate degree intakes after ROC 114-1, while the university continues investing in faculty-student teaching quality, overseas internships, and outbound international exchange programmes so all currently matriculated students complete their degrees.',
        sourceUrls: [
          'https://www.chu.edu.tw/p/406-1000-47285,r1340.php?Lang=en',
          'https://international.chu.edu.tw/p/412-1054-889.php?Lang=en',
          'https://www1.chu.edu.tw/p/404-1000-22325.php?Lang=en',
        ],
      },
      {
        headingEn: 'Domestic Taiwan students: continuing-student protections & active Hsinchu public flagships',
        audience: 'domestic',
        bodyEn:
          'Because CHU no longer admits incoming domestic freshmen via Taiwan’s national **GSAT** (Xuece), **AST** (Fenke), Star Plan, or **TVE** distribution channels from ROC 114-2 onward, domestic R.O.C. applicants seeking engineering, semiconductor, management, or architecture degrees in Hsinchu City apply instead to **National Tsing Hua University (NTHU)** — which is integrating CHU’s campus resources under the MOE-approved merger plan — or **National Yang Ming Chiao Tung University (NYCU)**.\n\nCurrently enrolled CHU cohorts continue studying on the WuFu Road campus (supported by CHU’s four student dormitories — Qin, Pu, Cheng, and Zheng halls — and Taiwan MOE educational-rights safeguards). This overview is general educational guidance, not financial or legal advice — verify post-merger transition notices directly on chu.edu.tw, nthu.edu.tw, and Taiwan MOE portals.',
        sourceUrls: [
          'https://www.chu.edu.tw/p/406-1000-47285,r1340.php?Lang=en',
          'https://www.chu.edu.tw/p/412-1000-82.php?Lang=zh-tw',
          'https://www.chu.edu.tw/p/412-1000-565.php?Lang=zh-tw',
        ],
      },
      {
        headingEn: 'International students: avoiding closed-intake agents, ARC/work rules for enrolled cohorts & Hsinchu alternatives',
        audience: 'international',
        bodyEn:
          'International applicants looking to begin a new degree in Hsinchu should **not** pay any intermediary or application deposit claiming to offer a 2026–2027 new-degree seat at Chung Hua University: new foreign degree admissions at CHU ceased from ROC 114-2 under the Taiwan MOE-approved NTHU merger. Instead, submit your international application directly to **National Tsing Hua University** or **National Yang Ming Chiao Tung University** (using TOCFL for Mandarin-taught tracks or TOEFL iBT / IELTS / TOEIC where accepted for EMI tracks).\n\nContinuing international students already enrolled at CHU maintain their **Alien Resident Certificate (ARC)** through Taiwan’s National Immigration Agency, **National Health Insurance (NHI)** enrolment, outbound exchange eligibility, and Workforce Development Agency **Student Work Permit** compliance through graduation. This is factual information, not immigration advice — verify active ARC, work-permit, and merger updates via international.chu.edu.tw and official Taiwan government portals.',
        sourceUrls: [
          'https://www.chu.edu.tw/p/406-1000-47285,r1340.php?Lang=en',
          'https://international.chu.edu.tw/p/412-1054-889.php?Lang=en',
          'https://www1.chu.edu.tw/p/404-1000-22325.php?Lang=en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is Chung Hua University still admitting new undergraduate or international degree students?',
        answerEn:
          'No — per Chung Hua University’s official 11 November 2026 Secretariat announcement (chu.edu.tw/p/406-1000-47285,r1340.php?Lang=en), Taiwan’s Ministry of Education approved CHU’s merger with National Tsing Hua University (NTHU), and CHU stopped enrolling new students starting in the second semester of the 2025 academic year (ROC year 114-2) while continuing full teaching and international mobility support for enrolled cohorts.',
        sourceUrls: ['https://www.chu.edu.tw/p/406-1000-47285,r1340.php?Lang=en'],
      },
      {
        questionEn: 'Which universities in Hsinchu City actively admit new domestic and international degree applicants?',
        answerEn:
          'Prospective domestic and international applicants targeting Hsinchu City near the Hsinchu Science Park can apply directly to National Tsing Hua University (NTHU) and National Yang Ming Chiao Tung University (NYCU), and monitor NTHU and Taiwan MOE announcements for post-merger campus programmes.',
        sourceUrls: [
          'https://www.chu.edu.tw/p/406-1000-47285,r1340.php?Lang=en',
          'https://international.chu.edu.tw/p/412-1054-889.php?Lang=en',
        ],
      },
      {
        questionEn: 'Which accreditations cover degrees completed by continuing cohorts at Chung Hua University?',
        answerEn:
          'Continuing students at CHU’s 707, Sec. 2, WuFu Road campus study within six colleges including the IEET-accredited College of Computer Science and Electrical Engineering and the AACSB-accredited College of Management (www1.chu.edu.tw/p/404-1000-22278.php?Lang=en).',
        sourceUrls: [
          'https://www1.chu.edu.tw/p/404-1000-22278.php?Lang=en',
          'https://www.chu.edu.tw/p/406-1000-47285,r1340.php?Lang=en',
        ],
      },
    ],
    relatedCollegeSlugs: [
      'chung-hua-university',
      'national-tsing-hua-university',
      'national-yang-ming-chiao-tung-university',
    ],
    relatedExamSlugs: ['tocfl', 'toefl', 'ielts', 'toeic'],
    relatedGuideSlugs: [
      'national-tsing-hua-university-taiwan-admission-guide',
      'national-yang-ming-chiao-tung-university-admission-guide',
      'taiwan-university-admission-for-international-students',
    ],
    sources: [
      {
        url: 'https://www.chu.edu.tw/p/406-1000-47285,r1340.php?Lang=en',
        label: 'Secretariat Notice (11 Nov 2026): MOE-Approved NTHU Merger, ROC 114-2 Enrolment Halt & Continuing Student Support — Chung Hua University',
      },
      {
        url: 'https://www1.chu.edu.tw/p/404-1000-22278.php?Lang=en',
        label: 'About Chung Hua University (Founded 1990; IEET & AACSB Accreditations)',
      },
      {
        url: 'https://www.chu.edu.tw/p/412-1000-565.php?Lang=zh-tw',
        label: 'Academic Units & Six Constituent Colleges — Chung Hua University',
      },
      {
        url: 'https://www1.chu.edu.tw/p/404-1000-22325.php?Lang=en',
        label: 'International Student Portal & Historical Admission Framework — Chung Hua University',
      },
      {
        url: 'https://international.chu.edu.tw/p/412-1054-889.php?Lang=en',
        label: 'Office of International & Cross-Strait Affairs — Chung Hua University',
      },
      {
        url: 'https://www.chu.edu.tw/p/412-1000-82.php?Lang=zh-tw',
        label: 'University Profile & AI+ Center — Chung Hua University',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Chung Hua University Hsinchu admission status',
      'Chung Hua University NTHU merger enrolment halt ROC 114-2',
      'CHU Hsinchu Science Park IEET AACSB',
      'Study in Hsinchu Taiwan NTHU NYCU alternatives',
    ],
    tags: ['taiwan-more-universities-and-programs', 'taiwan-fields-programs-and-life-in-depth'],
  },

  // ─────────────────── RUSSIA & CIS (2 — Kazan, Russia) ───────────────────
  {
    slug: 'knrtu-kai-kazan-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'KNRTU-KAI Kazan Aviation University Admission Guide',
    descriptionEn:
      'Applying to Kazan National Research Technical University named after A.N. Tupolev – KAI (kai.ru): aerospace, automation, computer security & photonics institutes in Kazan, Podfak Russian prep, Rossotrudnichestvo quota, and contract entry.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Main Kazan headquarters', value: '10 Karl Marx Street, Kazan 420111, Republic of Tatarstan (founded 1932 as Kazan Aviation Institute)' },
      { label: 'Core technical institutes', value: 'Aviation/Land Transport & Energetics, Automation & Electronic Instrumentation, Computer Tech & Info Protection, Radio-Electronics & Photonics, Physics/Maths & Engineering Economics' },
      { label: 'Degree tiers (273-FZ)', value: '4-yr Bakalavriat, 5–5.5-yr Engineering Spetsialitet, 2-yr Magistratura, Aspirantura + 1-yr International Preparatory Department (Podfak)' },
      { label: 'Foreign entry routes', value: 'Russian Government quota (education-in-russia.com) or direct fee-paying contract via KNRTU-KAI International Affairs Directorate' },
    ],
    sections: [
      {
        headingEn: 'Tupolev aerospace heritage at 10 Karl Marx Street and National Research University status',
        bodyEn:
          'Founded in **1932** as the Kazan Aviation Institute and named after aircraft designer **Andrei Nikolayevich Tupolev**, **Kazan National Research Technical University – KAI (KNRTU-KAI)** is a federal National Research University headquartered at **10 Karl Marx Street in central Kazan** (with eight academic buildings across Kazan alongside regional branches in Tatarstan).\n\nPer KNRTU-KAI’s official statutory disclosures (**kai.ru/sveden/struct**), teaching and laboratory R&D span the **Institute of Aviation, Land Transportation and Energetics** (aircraft/helicopter airframes, jet propulsion, thermal power, shipbuilding), **Institute of Automation and Electronic Instrumentation**, **Institute of Computer Technologies and Information Protection** (software engineering, cybersecurity, AI), **Institute of Radio-Electronics, Photonics and Digital Technologies** (quantum/optical telecommunications), **Institute of Physics, Mathematics and Advanced Technologies**, and **Institute of Engineering Economics and Entrepreneurship**.',
        sourceUrls: [
          'https://kai.ru/sveden/common',
          'https://kai.ru/sveden/struct',
        ],
      },
      {
        headingEn: 'Bakalavriat vs 5.5-year aircraft Spetsialitet, internal STEM exams & International Podfak',
        bodyEn:
          'Under Russian Federal Law on Education 273-FZ (**kai.ru/sveden/education**), KNRTU-KAI offers both four-year **Bakalavriat** (BSc) followed by two-year **Magistratura** (MSc) pathways AND integrated five- to five-and-a-half-year **Engineering Spetsialitet** degrees in aircraft/engine design and radio-electronic systems (which confer direct eligibility for doctoral **Aspirantura**).\n\nBecause most aerospace and engineering chairs teach in Russian, non-Russian-speaking international students commonly complete KNRTU-KAI’s **one-year International Preparatory Department (Podfak)** — studying intensive engineering-track Russian (TORFL A2/B1 readiness) alongside technical Mathematics, Physics, and Informatics terminology — before matriculating into Year 1 or sitting KNRTU-KAI’s internal entrance examinations.',
        sourceUrls: [
          'https://kai.ru/sveden/education',
          'https://kai.ru/sveden/struct',
          'https://kai.ru/sveden/inter',
        ],
      },
      {
        headingEn: 'Russian Federation citizens: Gosuslugi SuperService, EGE subjects & state-budget places',
        audience: 'domestic',
        bodyEn:
          'Russian citizens compete for federal **budget-funded (tuition-free)** and contract engineering seats via the **Gosuslugi** university admissions portal or KNRTU-KAI’s admissions office, presenting **Unified State Examination (EGE)** scores in Russian Language, Profile Mathematics, and Physics / Informatics (or internal university exams for SPO technical-college graduates).\n\nHigh-scoring Olympiad winners, Priorytet-2030 Advanced Engineering School (PISh) cohorts, and enterprise-sponsored tselevoy priem trainees access additional federal stipends. This summary is general educational guidance, not legal advice — verify current EGE subject minimums and summer consent-to-enrol cut-offs on kai.ru.',
        sourceUrls: [
          'https://kai.ru/sveden/education',
          'https://kai.ru/sveden/common',
        ],
      },
      {
        headingEn: 'International students: Rossotrudnichestvo quota vs contract admission, visa invitation & apostille',
        audience: 'international',
        bodyEn:
          'Foreign citizens apply through two official routes (**kai.ru/sveden/inter**): (1) the **Russian Government state scholarship quota** via **education-in-russia.com** (covering tuition plus a preparatory Russian year where needed), or (2) direct **fee-paying contract admission** with KNRTU-KAI’s International Affairs Directorate (passing online/on-site Mathematics, Physics/Informatics, and language entrance tests, paying RUB tuition strictly to the university’s official account, and verifying whether any aerospace specialty restricts foreign enrolment under export-control rules before choosing a major).\n\nAdmitted students await their official **MVD electronic student visa invitation**, legalise or Hague-apostille secondary/bachelor diplomas with notarised Russian translations (and Glavexcenter recognition where no bilateral treaty applies), and complete 7-day migration registration plus mandatory medical insurance in Kazan. This is factual context, not immigration advice — verify active procedures on kai.ru and education-in-russia.com.',
        sourceUrls: [
          'https://kai.ru/sveden/inter',
          'https://kai.ru/sveden/education',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does KNRTU-KAI differ from Kazan Federal University (KFU) in Kazan?',
        answerEn:
          'While Kazan Federal University is a broad classical research university, KNRTU-KAI (10 Karl Marx St., founded 1932 and named after A.N. Tupolev) is Russia’s specialized National Research Technical University in Kazan dedicated to aviation, jet propulsion, automation, computer security, radio-electronics, and photonics (kai.ru/sveden/common).',
        sourceUrls: ['https://kai.ru/sveden/common', 'https://kai.ru/sveden/struct'],
      },
      {
        questionEn: 'Can international applicants without Russian proficiency study engineering at KNRTU-KAI?',
        answerEn:
          'Yes — KNRTU-KAI operates a dedicated one-year International Preparatory Department (Podfak) teaching technical Russian alongside Physics and Mathematics ahead of degree Year 1, plus selected English-medium postgraduate modules (kai.ru/sveden/struct).',
        sourceUrls: ['https://kai.ru/sveden/struct', 'https://kai.ru/sveden/inter'],
      },
      {
        questionEn: 'Can every aerospace Spetsialitet track at KNRTU-KAI enrol foreign citizens?',
        answerEn:
          'While civil aviation, IT, cybersecurity, radio-electronics, automation, and economics tracks admit international students broadly, specific defence-linked propulsion or airframe specialties in Russia can carry citizenship restrictions — always confirm foreign-citizen seat availability per FGOS code directly with KNRTU-KAI’s International Directorate before applying.',
        sourceUrls: ['https://kai.ru/sveden/education', 'https://kai.ru/sveden/inter'],
      },
    ],
    relatedCollegeSlugs: ['knrtu-kai', 'kazan-federal-university', 'kazan-state-medical-university'],
    relatedExamSlugs: ['torfl', 'ielts', 'toefl'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-kazan-federal-university',
      'how-to-apply-to-russian-universities',
      'russia-student-visa-guide',
    ],
    sources: [
      {
        url: 'https://kai.ru/sveden/common',
        label: 'Statutory Disclosures & Kazan Headquarters — KNRTU-KAI',
      },
      {
        url: 'https://kai.ru/sveden/struct',
        label: 'Academic Structure & Constituent Institutes — KNRTU-KAI',
      },
      {
        url: 'https://kai.ru/sveden/education',
        label: 'Accredited Higher-Education Programmes — KNRTU-KAI',
      },
      {
        url: 'https://kai.ru/sveden/inter',
        label: 'International Cooperation & Foreign Student Framework — KNRTU-KAI',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'KNRTU-KAI Kazan Aviation University admission guide',
      'Tupolev Kazan National Research Technical University',
      'KNRTU-KAI Podfak aerospace computer security Kazan',
      'Study engineering in Kazan Russia foreign applicants',
    ],
    tags: ['more-russia-cis-universities', 'russian-universities-by-field-and-type-in-depth'],
  },
  {
    slug: 'kazan-state-medical-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Kazan State Medical University Admission Guide',
    descriptionEn:
      'Applying to Kazan State Medical University at 49 Butlerov St., Kazan (kazangmu.ru): Ministry of Healthcare 6-year General Medicine (31.05.01) & 5-year Dentistry/Pharmacy in English & Russian, Chemistry/Biology entrance tests, and NMC FMGL checks.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Federal medical campus', value: '49 Butlerov Street, Kazan 420012 (founded 14 May 1814; Ministry of Healthcare of the Russian Federation)' },
      { label: 'Clinical Spetsialitet degrees', value: '6-yr General Medicine (31.05.01 Lechebnoe delo) & Paediatrics; 5-yr Dentistry (31.05.03 Stomatologiya) & Pharmacy (33.05.01)' },
      { label: 'Medium of instruction', value: 'Full English-medium & Russian-medium cohorts (with compulsory clinical Russian training for hospital bedside rotations)' },
      { label: 'Foreign entrance exams', value: 'Chemistry, Biology & English/Russian entrance tests via kazangmu.ru (plus mandatory NEET-UG for Indian citizens targeting India licensure)' },
    ],
    sections: [
      {
        headingEn: 'Ministry of Healthcare medical university at 49 Butlerov Street (founded 1814)',
        bodyEn:
          'Tracing its origins to **14 May 1814** as Russia’s third-oldest medical school and operating as a Federal State Budgetary Institution directly under the **Ministry of Healthcare of the Russian Federation** at **49 Butlerov Street in central Kazan** (**kazangmu.ru/sveden/common**), **Kazan State Medical University (KSMU)** trains physicians, dentists, pharmacists, and biomedical researchers across Kazan’s municipal and republican teaching hospitals, dental polyclinic, and simulation/cadaveric centres.\n\nClinical training follows Russia’s integrated **Spetsialitet** architecture: **six-year General Medicine** (31.05.01 Lechebnoe delo) and **Paediatrics**, **five-year Dentistry** (31.05.03 Stomatologiya) and **Pharmacy** (33.05.01), Preventive Medicine, Medical Biochemistry/Biophysics, Nursing/Social Work Bakalavriat, and two-year **Ordinatura** clinical residencies.',
        sourceUrls: [
          'https://kazangmu.ru/sveden/common',
          'https://kazangmu.ru/universitet/ob-universitete/ob-universitete',
          'https://kazangmu.ru/sveden/struct',
        ],
      },
      {
        headingEn: 'Chemistry & Biology entrance exams, English vs Russian tracks, and hospital Russian',
        bodyEn:
          'Foreign applicants applying on a fee-paying contract or Russian Government quota (**kazangmu.ru/postupayushchim/postuplenie-v-kgmu/for-foreign-applicants**) choose between **English-medium** and **Russian-medium** General Medicine, Dentistry, or Pharmacy streams (or complete KSMU’s pre-university preparatory course first).\n\nSelection evaluates apostilled/legalised 12-year secondary science transcripts (with notarised Russian translations) alongside **KSMU’s internal entrance examinations in Chemistry, Biology, and English (or Russian)** scheduled during the summer/autumn admissions windows. Even inside the six-year English-medium General Medicine cohort, students study compulsory Russian language from Year 1 so they can take patient histories and pass federal **Primary Specialist Accreditation (Pervichnaya Akkreditatsiya)** upon graduation.',
        sourceUrls: [
          'https://kazangmu.ru/postupayushchim/postuplenie-v-kgmu/for-foreign-applicants',
          'https://kazangmu.ru/postupayushchim/priemnaya-komissiya',
        ],
      },
      {
        headingEn: 'Russian citizens: EGE Chemistry/Biology/Russian cut-offs & targeted Ministry seats',
        audience: 'domestic',
        bodyEn:
          'Russian Federation school-leavers apply via **Gosuslugi** or KSMU’s Admissions Committee (**49 Butlerov St., Office 222**) using **Unified State Examination (EGE)** scores in Chemistry, Biology, and Russian Language (while Medical-Pharmaceutical College SPO graduates sit KSMU’s internal medical-profile exams) to compete for federal budget seats, Republic of Tatarstan tselevoy priem healthcare contracts, or paid places.\n\nGraduates pass Russia’s three-stage Primary Accreditation exam (computer test, OSCE station simulation, and clinical case resolution) to practise or enter Ordinatura. This is general educational guidance, not clinical licensing advice — verify annual admission quotas and EGE floors on kazangmu.ru.',
        sourceUrls: [
          'https://kazangmu.ru/postupayushchim/priemnaya-komissiya',
          'https://kazangmu.ru/sveden/common',
        ],
      },
      {
        headingEn: 'International medical students: home-country licensing (NMC FMGL 2021 / USMLE / PLAB) & visa rules',
        audience: 'international',
        bodyEn:
          'Before paying any tuition deposit or intermediary fee, international medical applicants must verify two mandatory regulatory layers: first, remit RUB tuition strictly under an official KSMU contract (confirming official authorised admission partners on kazangmu.ru) and obtain KSMU’s MVD student visa invitation, HIV-negative medical certificate, Glavexcenter equivalence, and Russian student medical insurance.\n\nSecond, cross-check your **home country’s foreign-medical-graduate statute**: **Indian citizens** planning to practise in India MUST qualify **NEET-UG** prior to admission and verify compliance with India’s **NMC Foreign Medical Graduate Licentiate (FMGL) Regulations 2021** (minimum 54-month single-institution course + 12-month internship at the same institution, English medium, and full local Russian practitioner registration/accreditation eligibility via Russian-language Primary Accreditation). This guide provides general educational information, not medical, licensing, or immigration advice — verify active rules on kazangmu.ru and nmc.org.in.',
        sourceUrls: [
          'https://kazangmu.ru/postupayushchim/postuplenie-v-kgmu/for-foreign-applicants',
          'https://www.nmc.org.in/page/information-desk-for-students-to-study-abroad',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance subjects does Kazan State Medical University test for international General Medicine applicants?',
        answerEn:
          'Foreign applicants to KSMU’s English-medium General Medicine track sit university entrance assessments in Chemistry, Biology, and English Language (or Chemistry, Biology, and Russian Language for Russian-medium entry) alongside secondary transcript verification (kazangmu.ru).',
        sourceUrls: ['https://kazangmu.ru/postupayushchim/postuplenie-v-kgmu/for-foreign-applicants'],
      },
      {
        questionEn: 'Why must Indian students at Kazan State Medical University check Russian Primary Accreditation rules carefully?',
        answerEn:
          'Under India’s NMC FMGL Regulations 2021 (nmc.org.in), foreign medical graduates must qualify NEET-UG before starting and obtain full registration/licensure to practise medicine in the country where their degree was awarded — which in Russia requires passing Russia’s federal Primary Specialist Accreditation exam.',
        sourceUrls: [
          'https://kazangmu.ru/postupayushchim/postuplenie-v-kgmu/for-foreign-applicants',
          'https://www.nmc.org.in/page/information-desk-for-students-to-study-abroad',
        ],
      },
      {
        questionEn: 'Is Kazan State Medical University separate from Kazan Federal University’s Institute of Fundamental Medicine?',
        answerEn:
          'Yes — Kazan State Medical University (49 Butlerov St., founded 1814 under the Russian Ministry of Healthcare) is an independent federal medical university distinct from Kazan Federal University (which operates under the Ministry of Science and Higher Education).',
        sourceUrls: ['https://kazangmu.ru/sveden/common'],
      },
    ],
    relatedCollegeSlugs: ['kazan-state-medical-university', 'kazan-federal-university', 'knrtu-kai'],
    relatedExamSlugs: ['torfl'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-kazan-federal-university',
      'mbbs-in-russia-for-indian-students',
      'russia-student-visa-guide',
    ],
    sources: [
      {
        url: 'https://kazangmu.ru/sveden/common',
        label: 'Statutory Disclosures (Founded 14 May 1814; Ministry of Healthcare RF) — Kazan State Medical University',
      },
      {
        url: 'https://kazangmu.ru/universitet/ob-universitete/ob-universitete',
        label: 'About Kazan State Medical University — KSMU',
      },
      {
        url: 'https://kazangmu.ru/sveden/struct',
        label: 'Academic Structure, Faculties & Clinical Chairs — Kazan State Medical University',
      },
      {
        url: 'https://kazangmu.ru/postupayushchim/priemnaya-komissiya',
        label: 'Admissions Committee (49 Butlerov St., Kazan) — Kazan State Medical University',
      },
      {
        url: 'https://kazangmu.ru/postupayushchim/postuplenie-v-kgmu/for-foreign-applicants',
        label: 'For Foreign Applicants — Kazan State Medical University',
      },
      {
        url: 'https://www.nmc.org.in/page/information-desk-for-students-to-study-abroad',
        label: 'National Medical Commission (India) — Information Desk for Students to Study Abroad (FMGL Regulations)',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Kazan State Medical University KSMU admission guide',
      'KSMU 49 Butlerov Street General Medicine 31.05.01',
      'Kazan State Medical University English medium MBBS',
      'KSMU Chemistry Biology entrance exam NMC FMGL',
    ],
    tags: ['more-russia-cis-universities', 'russia-cis-medical-and-dental-deeper'],
  },

  // ─────────────────── INDIA (2 — Thiruvananthapuram, Kerala) ───────────────────
  {
    slug: 'iist-thiruvananthapuram-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIST Thiruvananthapuram Admission Guide',
    descriptionEn:
      'Applying to the Indian Institute of Space Science and Technology at Valiamala, Thiruvananthapuram (iist.ac.in): separate JEE (Advanced) rank portal outside JoSAA, B.Tech. Aerospace/Avionics/CS-Data Science & 5-yr Space Dual Degree, GATE M.Tech., and ISRO rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & ministry', value: 'Valiamala, Thiruvananthapuram, Kerala 695547 (est. 2007; Deemed to be University under Department of Space, Govt. of India)' },
      { label: 'UG & Dual Degrees', value: '4-yr B.Tech. (Aerospace Engineering, ECE-Avionics, CSE Data Science) + 5-yr Dual Degree (B.Tech. Eng. Physics + MS/M.Tech. in Astronomy, Earth System, Solid State or Optical Eng.)' },
      { label: 'Critical UG rule', value: 'Uses JEE (Advanced) scores via a SEPARATE online registration & IIST Admission Rank List on iist.ac.in (not allotted inside JoSAA)' },
      { label: 'PG & Ph.D. entry', value: '4-semester M.Tech./MS via GATE (plus DoS-sponsored stream); Ph.D. via GATE / UGC-CSIR NET-JRF / JEST + interview' },
    ],
    sections: [
      {
        headingEn: 'Valiamala space-technology campus near VSSC/LPSC and NEP-aligned B.Tech. & Dual Degrees',
        bodyEn:
          'Established in **2007** at **Valiamala, Thiruvananthapuram (695547)** in close scientific proximity to ISRO’s Vikram Sarabhai Space Centre (VSSC) and Liquid Propulsion Systems Centre (LPSC), the **Indian Institute of Space Science and Technology (IIST)** is an autonomous Deemed to be University sponsored by the **Department of Space (DoS), Government of India**.\n\nFollowing its NEP 2020-aligned undergraduate expansion (**iist.ac.in/admission/undergraduate-admission-overview**), IIST offers **three four-year B.Tech. programmes** — **Aerospace Engineering**, **Electronics and Communication Engineering (Avionics)**, and **Computer Science and Engineering (Data Science)** — alongside its **five-year (10-semester) Dual Degree**, which awards a B.Tech. in **Engineering Physics** paired (after Semester 6 merit/preference allotment, with no routine 4-year B.Tech. exit option) with an **MS in Astronomy and Astrophysics**, **MS in Solid State Physics**, **M.Tech. in Earth System Science**, or **M.Tech. in Optical Engineering**.',
        sourceUrls: [
          'https://www.iist.ac.in/about-iist',
          'https://www.iist.ac.in/admission/undergraduate-admission-overview',
          'https://www.iist.ac.in/institute/contact-us',
        ],
      },
      {
        headingEn: 'Separate iist.ac.in JEE (Advanced) registration (outside JoSAA) plus GATE M.Tech. & Ph.D. tracks',
        bodyEn:
          'One procedural rule catches JEE qualifiers out every June: **IIST undergraduate seats are NOT allocated through JoSAA counselling**. Candidates must qualify **JEE (Advanced)** in the current admission year, satisfy Class XII Physics/Chemistry/Mathematics aggregate criteria, AND complete a **separate online application and choice-filling registration directly on iist.ac.in**, from which IIST publishes its own category-wise **IIST Admission Rank List** and multi-round seat allotment.\n\nAt the postgraduate level (**iist.ac.in/admission/postgraduate-admission-overview**), four-semester M.Tech. and Master of Science specialisations (covering thermal/propulsion, aerodynamics, structures, RF/microwave, control systems, digital signal processing, VLSI, geoinformatics, astronomy, and quantum/optical technologies) shortlist regular applicants via valid **GATE** scores (plus interviews/written tests where notified), while **Ph.D.** admissions (**iist.ac.in/admission/phd-admission-overview**) evaluate **UGC/CSIR-NET JRF**, **GATE**, or **JEST** fellowships followed by departmental research interviews.',
        sourceUrls: [
          'https://www.iist.ac.in/admission/undergraduate-admission-overview',
          'https://www.iist.ac.in/admission/postgraduate-admission-overview',
          'https://www.iist.ac.in/admission/phd-admission-overview',
        ],
      },
      {
        headingEn: 'Indian citizens: DoS financial assistance, CGPA thresholds & ISRO/DoS absorption rules',
        audience: 'domestic',
        bodyEn:
          'Indian citizens admitted to IIST inspect two unique statutory sections in the annual IIST Undergraduate Information Brochure on **iist.ac.in/admission/undergraduate-admission-overview**: (1) performance-linked Department of Space tuition/book/hostel **Financial Assistance** tiers tied to maintaining prescribed semester CGPA floors, and (2) **Absorption in ISRO/DoS** policy terms (which depend strictly on clearing minimum CGPA thresholds AND actual vacant Scientist/Engineer "SC" post availability across ISRO/DoS centres in the year of graduation — never an unconditional job assurance!).\n\nCentral Government reservation rules (EWS, OBC-NCL, SC, ST, PwD) apply strictly per DoS notifications. This is general educational guidance, not career or financial advice — verify exact current-year brochure terms on iist.ac.in.',
        sourceUrls: [
          'https://www.iist.ac.in/admission/undergraduate-admission-overview',
          'https://www.iist.ac.in/about-iist',
        ],
      },
      {
        headingEn: 'International & OCI/PIO applicants: Department of Space citizenship restrictions',
        audience: 'international',
        bodyEn:
          'Because IIST operates directly under India’s **Department of Space** with curriculum and laboratory projects linked to national space infrastructure, standard B.Tech., Dual Degree, and regular M.Tech. admissions carry strict **Indian citizenship** requirements in IIST’s official admission brochures (unlike DASA/SII seats at NITs or state universities).\n\nForeign passport holders, OCI/PIO cardholders, or overseas researchers seeking short-term academic collaboration or visiting fellowships must verify eligibility and Ministry of Home Affairs / Department of Space security clearance directly with the IIST Registrar (iist.ac.in/institute/contact-us) before submitting any application. This is factual information only, not legal or immigration advice — verify active nationality rules in the latest IIST brochure on iist.ac.in.',
        sourceUrls: [
          'https://www.iist.ac.in/admission/undergraduate-admission-overview',
          'https://www.iist.ac.in/admission/postgraduate-admission-overview',
          'https://www.iist.ac.in/institute/contact-us',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I select IIST Thiruvananthapuram B.Tech. choices inside the JoSAA counselling portal?',
        answerEn:
          'No — although IIST requires a valid current-year JEE (Advanced) score, IIST conducts its own separate online registration, IIST Admission Rank List, and seat-allotment rounds directly on iist.ac.in outside JoSAA.',
        sourceUrls: ['https://www.iist.ac.in/admission/undergraduate-admission-overview'],
      },
      {
        questionEn: 'Which B.Tech. and 5-year Dual Degree programmes does IIST offer?',
        answerEn:
          'IIST offers 4-year B.Tech. degrees in Aerospace Engineering, Electronics and Communication Engineering (Avionics), and Computer Science and Engineering (Data Science), plus a 5-year Dual Degree combining B.Tech. Engineering Physics with an MS/M.Tech. in Astronomy & Astrophysics, Solid State Physics, Earth System Science, or Optical Engineering.',
        sourceUrls: ['https://www.iist.ac.in/admission/undergraduate-admission-overview'],
      },
      {
        questionEn: 'Does enrolling at IIST automatically assure placement as an ISRO Scientist/Engineer?',
        answerEn:
          'No — potential recruitment into ISRO/Department of Space centres is governed strictly by the annual IIST admission brochure’s minimum CGPA requirements AND actual year-of-graduation vacancy notifications at ISRO/DoS centres; verify exact current rules on iist.ac.in.',
        sourceUrls: ['https://www.iist.ac.in/admission/undergraduate-admission-overview'],
      },
    ],
    relatedCollegeSlugs: ['iist-thiruvananthapuram', 'iiser-thiruvananthapuram', 'university-of-kerala'],
    relatedExamSlugs: ['jee-advanced', 'gate', 'ugc-net', 'csir-net', 'jest'],
    relatedGuideSlugs: [
      'iist-jee-advanced-merit-tuition-waiver-scholarship-guide',
      'how-to-get-admission-in-iiser-thiruvananthapuram',
      'jee-advanced-eligibility-and-two-attempt-rule',
      'josaa-counselling-process-explained',
    ],
    sources: [
      {
        url: 'https://www.iist.ac.in/about-iist',
        label: 'About IIST (Established 2007 under Department of Space, Govt. of India)',
      },
      {
        url: 'https://www.iist.ac.in/admission/undergraduate-admission-overview',
        label: 'Undergraduate & 5-Year Dual Degree Admission Overview — IIST',
      },
      {
        url: 'https://www.iist.ac.in/admission/postgraduate-admission-overview',
        label: 'Postgraduate M.Tech. & MS Admission Overview — IIST',
      },
      {
        url: 'https://www.iist.ac.in/admission/phd-admission-overview',
        label: 'Ph.D. Research Admission Overview — IIST',
      },
      {
        url: 'https://www.iist.ac.in/institute/contact-us',
        label: 'Contact Us (Valiamala, Thiruvananthapuram 695547) — IIST',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'IIST Thiruvananthapuram admission guide',
      'Indian Institute of Space Science and Technology JEE Advanced',
      'IIST Valiamala Aerospace Avionics Engineering Physics',
      'IIST GATE JEST M.Tech PhD admissions Department of Space',
    ],
    tags: [],
  },
  {
    slug: 'university-of-kerala-thiruvananthapuram-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'University of Kerala Thiruvananthapuram Admission Guide',
    descriptionEn:
      'Applying to the University of Kerala in Thiruvananthapuram (keralauniversity.ac.in): Palayam & Kariavattom campuses, 4-year FYUGP & FYUGP-CSS entrance test, PG CSS, KEAM B.Tech., CEE KMAT Kerala / CAT / CMAT MBA, and Study in India steps.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Thiruvananthapuram campuses', value: 'Senate House Campus (Palayam) & 350+-acre Kariavattom Teaching & Research Campus (founded 1937 as University of Travancore)' },
      { label: 'Undergraduate routes', value: '4-Year Undergraduate Programme (FYUGP) centralised affiliated-college allotment + FYUGP-CSS entrance exam for Kariavattom departments; KEAM for B.Tech.' },
      { label: 'Postgraduate & Ph.D.', value: 'PG CSS entrance exam for campus master’s; CEE KMAT Kerala / CAT / CMAT + GD/PI for IMK MBA; UGC/CSIR-NET & University Ph.D. entrance' },
      { label: 'Official admissions hub', value: 'admissions.keralauniversity.ac.in (plus studyinindia.gov.in for foreign nationals)' },
    ],
    sections: [
      {
        headingEn: 'Palayam Senate House and Kariavattom research campuses (founded 1937 as University of Travancore)',
        bodyEn:
          'Promulgated in **1937** as the University of Travancore before becoming the **University of Kerala** upon state reorganisation, Kerala’s oldest state public research university anchors higher education across southern Kerala from two flagship Thiruvananthapuram sites: the historic **Senate House Campus at Palayam** in the city centre and the **Kariavattom Teaching and Research Campus** along the Technopark corridor (**keralauniversity.ac.in/deans-faculty**).\n\nSixteen statutory faculties — spanning **Science**, **Applied Sciences and Technology** (including Optoelectronics, Computational Biology & Bioinformatics, Computer Science, and Environmental Sciences), **Arts**, **Social Sciences**, **Oriental Studies**, **Commerce**, **Management Studies** (Institute of Management in Kerala / IMK), **Law**, **Education**, **Engineering & Technology** (University College of Engineering Kariavattom), and **Fine Arts** — coordinate 40+ university teaching departments alongside 150+ affiliated colleges, UITs, and UIMs.',
        sourceUrls: [
          'https://www.keralauniversity.ac.in/deans-faculty',
          'https://www.keralauniversity.ac.in/academic-council',
          'https://iqac.keralauniversity.ac.in/about-iqac',
        ],
      },
      {
        headingEn: 'FYUGP centralised allotment vs FYUGP-CSS & PG CSS Kariavattom entrance exams, KEAM & CEE KMAT',
        bodyEn:
          'Undergraduate admission splits cleanly on **admissions.keralauniversity.ac.in**: Kerala’s **Four-Year Undergraduate Programme (FYUGP)** offers 3-year Degree, 4-year Honours, and 4-year Honours with Research pathways (plus fast-track 5-semester/7-semester options and major/minor baskets across 63+ majors) — admitting students to affiliated colleges via **Class XII mark index centralized allotment** (fyugpHome.php), whereas direct 4-year Honours seats inside **Kariavattom/Palayam University Teaching Departments** select via the **FYUGP-CSS Entrance Examination** (cssug2026).\n\nSeparate statutory entrance tests govern professional and postgraduate tracks: **B.Tech.** seats at University College of Engineering Kariavattom allot through **CEE Kerala KEAM**; **MBA** seats at the Institute of Management in Kerala (IMK) and UIMs screen **CEE KMAT Kerala**, **CAT**, or **CMAT** scores (80:10:10 test/GD/interview weighting); campus **MA/MSc/MCom/LLM** departments run the **PG CSS Entrance Examination**; and **Ph.D.** scholars enter through **UGC-NET / CSIR-NET JRF** or the University’s doctoral entrance examination.',
        sourceUrls: [
          'https://admissions.keralauniversity.ac.in/fyugpHome.php',
          'https://admissions.keralauniversity.ac.in/cssug2026/',
          'https://cee.kerala.gov.in/kmat2026/',
        ],
      },
      {
        headingEn: 'Kerala & Indian applicants: Keralite reservation rules, e-Grantz scholarships & spot rounds',
        audience: 'domestic',
        bodyEn:
          'Indian citizens register online during the April–June FYUGP and PG CSS windows on **admissions.keralauniversity.ac.in**, inspecting the college-wise "College Basket" and "University Basket" major/minor combinations before locking options and downloading allotment memos ahead of college or Kariavattom spot admissions.\n\nUnder Government of Kerala admission orders, communal reservation (SEBC, SC, ST, and EWS) and **Kerala e-Grantz** fee concessions apply to eligible Keralite nativity holders presenting valid revenue/caste certificates, while All-India open merit seats welcome out-of-state Indian students. This is general educational guidance, not legal or financial advice — verify active prospectuses and fee structures on admissions.keralauniversity.ac.in.',
        sourceUrls: [
          'https://admissions.keralauniversity.ac.in/fyugpHome.php',
          'https://admissions.keralauniversity.ac.in/cssug2026/',
        ],
      },
      {
        headingEn: 'International students: Centre for Global Academics, ICCR & Thiruvananthapuram FRRO registration',
        audience: 'international',
        bodyEn:
          'Foreign nationals apply to University of Kerala undergraduate, postgraduate, and doctoral departments through the University’s **Centre for Global Academics (CGA)** at Kariavattom (**keralauniversity.ac.in/CGA**), **ICCR scholarship missions**, or Government of India **Study in India** channels — typically evaluated on academic transcript equivalence (AIU equivalence where required) and English proficiency without sitting domestic KEAM or FYUGP-CSS papers.\n\nAdmitted foreign students obtain an **Indian Student Visa (S-Visa)** using the official admission letter and complete online **e-FRRO registration** in Thiruvananthapuram within 14 days of arrival. This is factual guidance only, not immigration advice — verify active international fee schedules and visa rules on keralauniversity.ac.in/CGA before applying.',
        sourceUrls: [
          'https://www.keralauniversity.ac.in/CGA',
          'https://www.keralauniversity.ac.in/deans-faculty',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between FYUGP and FYUGP-CSS at the University of Kerala?',
        answerEn:
          'General FYUGP online allotment (admissions.keralauniversity.ac.in/fyugpHome.php) allocates 4-year undergraduate seats across 150+ affiliated colleges on Class XII index marks, whereas FYUGP-CSS (admissions.keralauniversity.ac.in/cssug2026/) conducts an entrance examination for direct 4-year Honours seats taught inside the University’s own Kariavattom/Palayam teaching departments.',
        sourceUrls: [
          'https://admissions.keralauniversity.ac.in/fyugpHome.php',
          'https://admissions.keralauniversity.ac.in/cssug2026/',
        ],
      },
      {
        questionEn: 'Which entrance tests are accepted for MBA admission at the University of Kerala?',
        answerEn:
          'MBA admissions across the Institute of Management in Kerala (IMK) and affiliated management institutes accept valid current-cycle CEE KMAT Kerala, CAT, or CMAT scores combined with Group Discussion (10%) and Personal Interview (10%) per Kerala government norms (cee.kerala.gov.in/kmat2026/).',
        sourceUrls: ['https://cee.kerala.gov.in/kmat2026/'],
      },
      {
        questionEn: 'How do international students apply to the University of Kerala?',
        answerEn:
          'International applicants apply through the University of Kerala’s Centre for Global Academics (keralauniversity.ac.in/CGA) or ICCR scholarship channels and complete academic equivalence and Indian Student Visa verification prior to enrolling at Kariavattom or Palayam.',
        sourceUrls: [
          'https://www.keralauniversity.ac.in/CGA',
          'https://www.keralauniversity.ac.in/deans-faculty',
        ],
      },
    ],
    relatedCollegeSlugs: ['university-of-kerala', 'iist-thiruvananthapuram', 'iiser-thiruvananthapuram'],
    relatedExamSlugs: ['keam', 'kmat-kerala', 'cat', 'cmat', 'ugc-net', 'csir-net'],
    relatedGuideSlugs: [
      'iist-jee-advanced-merit-tuition-waiver-scholarship-guide',
      'how-to-get-admission-in-iiser-thiruvananthapuram',
      'keam-exam-guide',
      'keam-allotment-process-explained',
    ],
    sources: [
      {
        url: 'https://www.keralauniversity.ac.in/deans-faculty',
        label: 'Academic Faculties & Deans — University of Kerala',
      },
      {
        url: 'https://www.keralauniversity.ac.in/academic-council',
        label: 'Academic Council — University of Kerala',
      },
      {
        url: 'https://admissions.keralauniversity.ac.in/fyugpHome.php',
        label: 'Four-Year Undergraduate Programme (FYUGP 2026–27) Portal — University of Kerala',
      },
      {
        url: 'https://admissions.keralauniversity.ac.in/cssug2026/',
        label: 'FYUGP-CSS & PG CSS 2026–27 Entrance Portal — University of Kerala',
      },
      {
        url: 'https://iqac.keralauniversity.ac.in/about-iqac',
        label: 'Internal Quality Assurance Cell (IQAC) — University of Kerala',
      },
      {
        url: 'https://cee.kerala.gov.in/kmat2026/',
        label: 'CEE Kerala — K-MAT 2026 Official MBA Entrance Portal',
      },
      {
        url: 'https://www.keralauniversity.ac.in/CGA',
        label: 'Centre for Global Academics & International Student Admissions — University of Kerala',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'University of Kerala Thiruvananthapuram admission guide',
      'Kerala University FYUGP and FYUGP-CSS Kariavattom',
      'University of Kerala MBA CEE KMAT Kerala IMK',
      'Centre for Global Academics University of Kerala',
    ],
    tags: [],
  },
];
