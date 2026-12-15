import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 10C — Dedicated University Admission Guides for 12 Newly Added Regional
// City-Hub Institutions Across 5 Peer Destinations:
//   - USA (2 — Rochester, NY): Rochester Institute of Technology (RIT),
//     Monroe Community College (MCC)
//   - Europe (4 — Rotterdam & Utrecht, Netherlands): Rotterdam University of
//     Applied Sciences, Codarts Rotterdam, HU University of Applied Sciences
//     Utrecht, HKU University of the Arts Utrecht
//   - East & Southeast Asia (2 — Kaohsiung, Taiwan): National Kaohsiung
//     University of Science and Technology (NKUST), National University of
//     Kaohsiung (NUK)
//   - Russia & CIS (2 — Samarkand, Uzbekistan): Samarkand State University,
//     Samarkand Institute of Economics and Service
//   - Middle East (2 — Manama, Bahrain): Arabian Gulf University (AGU),
//     Euro University of Bahrain (EUB)
//
// All facts and URLs verified live HTTP 200 against official Tier-1 subpages on 2026-12-06.
// ─────────────────────────────────────────────────────────────────────────────

export const WAVE10C_HUB_GUIDES: Guide[] = [
  // ─────────────────── USA (2 — Rochester, New York) ───────────────────
  {
    slug: 'rochester-institute-of-technology-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Rochester Institute of Technology (RIT) Admission Guide',
    descriptionEn:
      'Applying to RIT in Rochester, New York: nine colleges plus NTID and Golisano Sustainability, paid tuition-free co-op blocks, Common App / RIT portal review, and Tiger F-1 steps.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Main campus', value: '1 Lomb Memorial Drive, Rochester, NY 14623 (plus global campuses in Dubai, Dubrovnik, Zagreb & Kosovo)' },
      { label: 'Academic structure', value: '9 colleges + 2 degree-granting units (including Golisano Computing, Kate Gleason Engineering, Art & Design, Saunders Business & NTID)' },
      { label: 'Co-op model', value: 'Full-time paid cooperative education blocks integrated into most majors (students pay $0 RIT tuition during full-time co-op terms)' },
      { label: 'Application routes', value: 'Common Application or RIT Application; test-optional SAT/ACT for undergraduate entry; portfolio required for selected Art & Design majors' },
    ],
    sections: [
      {
        headingEn: 'Nine colleges, NTID & paid cooperative education in Henrietta–Rochester',
        bodyEn:
          'Anchored at 1 Lomb Memorial Drive in Rochester, New York, Rochester Institute of Technology (RIT) organises bachelor’s, combined accelerated bachelor’s/master’s, master’s, and doctoral education across nine colleges and two degree-granting units: the College of Art and Design, Saunders College of Business, Golisano College of Computing and Information Sciences, Kate Gleason College of Engineering, College of Engineering Technology, College of Health Sciences and Technology, College of Liberal Arts, College of Science, the federally supported National Technical Institute for the Deaf (NTID, serving over 1,100 deaf and hard-of-hearing students alongside mainstream cohorts), the Golisano Institute for Sustainability, and the School of Individualized Study.\n\nUnlike traditional four-year lecture schedules, RIT embeds full-time paid **cooperative education (co-op)** directly into the degree plan of most engineering, computing, business, and applied-science majors across 3,400+ hiring organisations. Students alternate academic semesters with one to four paid co-op blocks (completing five-year schedules on three- or four-block engineering/computing tracks without delaying degree requirements) and pay **zero RIT tuition** while working full-time on co-op, though securing an employer co-op offer remains competitive and is never guaranteed.',
        sourceUrls: [
          'https://www.rit.edu/about-rit',
          'https://www.rit.edu/colleges',
          'https://www.rit.edu/cooperative-education',
        ],
      },
      {
        headingEn: 'First-year, transfer & graduate review across Common App and RIT portals',
        bodyEn:
          'Undergraduate freshmen and transfer candidates apply via either the Common Application or the RIT Online Application. Selectors conduct differential major-based review — weighing senior-secondary calculus and physics preparation heavily for Kate Gleason Engineering, Golisano Computing, and Science majors, while evaluating visual slide portfolios for studio majors in the College of Art and Design. Undergraduate admission is SAT/ACT test-optional across standard majors, and applicants who are deaf or hard-of-hearing can apply for NTID-supported associate or bachelor’s tracks with specialised ASL interpreting, captioning, and reduced federal-supported NTID tuition rates.\n\nMaster’s, MFA, MBA, and PhD applicants file directly through RIT’s Graduate Admission portal with collegiate transcripts, statements of purpose, recommendations, portfolios (for design/film), and GRE or GMAT scores only where a specific graduate department still requests them.',
        sourceUrls: [
          'https://www.rit.edu/admissions/apply',
          'https://www.rit.edu/admissions/first-year-application',
          'https://www.rit.edu/colleges',
        ],
      },
      {
        headingEn: 'U.S. domestic financial aid, FAFSA & New York campus planning',
        audience: 'domestic',
        bodyEn:
          'U.S. citizens and eligible non-citizens considered for institutional merit scholarships automatically upon admission also file the Free Application for Federal Student Aid (FAFSA) to access federal Pell Grants, Direct Loans, work-study, and New York State aid where eligible.\n\nDomestic students budgeting across four- or five-year co-op plans factor paid co-op earnings conservatively as career experience and living-expense offsets rather than guaranteed tuition coverage, verifying current annual Rochester tuition, housing, and dining schedules on RIT’s Tuition and Fees pages.',
        sourceUrls: [
          'https://www.rit.edu/admissions/first-year-application',
          'https://www.rit.edu/cooperative-education',
        ],
      },
      {
        headingEn: 'International students: English scores, global campuses & F-1 co-op CPT',
        audience: 'international',
        bodyEn:
          'RIT enrolls roughly 2,400 international students on its Rochester, New York campus (distinct from separate overseas admissions at RIT Dubai, RIT Croatia in Dubrovnik and Zagreb, and RIT Kosovo). Applicants whose native language is not English submit official TOEFL, IELTS, PTE Academic, or Duolingo English Test scores per RIT’s international table unless eligible for an English-medium waiver, alongside certified original and English-translated academic records.\n\nAdmitted international Tigers submit financial support documentation to receive SEVIS Form I-20 for F-1 student visa processing; enrolled F-1 students completing required RIT co-op blocks must obtain prior Curricular Practical Training (CPT) authorisation before starting any off-campus employment. This is general guidance, not immigration or financial advice — verify current RIT deadlines, tuition, and federal SEVIS rules directly on official RIT and U.S. government portals before acting.',
        sourceUrls: [
          'https://www.rit.edu/admissions/international',
          'https://www.rit.edu/about-rit',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do RIT students pay university tuition during full-time cooperative education semesters?',
        answerEn:
          'No. RIT’s cooperative education table confirms that students pay no RIT tuition during full-time co-op terms and earn full-time wages from their hiring employer, though students interview for and secure co-op positions competitively.',
        sourceUrls: [
          'https://www.rit.edu/cooperative-education',
        ],
      },
      {
        questionEn: 'How does applying to RIT in Rochester differ from RIT Dubai?',
        answerEn:
          'Applications to the main campus at 1 Lomb Memorial Drive in Rochester, New York follow U.S. undergraduate Common App / RIT portal review and U.S. F-1 SEVIS visa rules, whereas RIT Dubai in Dubai Silicon Oasis processes applications under UAE MOHESR/KHDA accreditation and UAE student residence rules.',
        sourceUrls: [
          'https://www.rit.edu/about-rit',
          'https://www.rit.edu/admissions/international',
        ],
      },
      {
        questionEn: 'What makes RIT’s National Technical Institute for the Deaf (NTID) unique?',
        answerEn:
          'Established at RIT as the world’s first and largest technological college for deaf and hard-of-hearing students, NTID supports more than 1,100 students who live and study alongside hearing peers on the Rochester campus with dedicated access services and federal tuition support.',
        sourceUrls: [
          'https://www.rit.edu/colleges',
          'https://www.rit.edu/about-rit',
        ],
      },
    ],
    relatedCollegeSlugs: ['rochester-institute-of-technology', 'university-of-rochester', 'monroe-community-college', 'rit-dubai'],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'pte-academic', 'duolingo-english-test', 'gre'],
    relatedGuideSlugs: ['how-to-get-into-university-of-rochester', 'rit-dubai-admission-guide'],
    sources: [
      {
        url: 'https://www.rit.edu/about-rit',
        label: 'About RIT — Rochester Institute of Technology',
      },
      {
        url: 'https://www.rit.edu/colleges',
        label: 'Colleges and Degree-Granting Units — Rochester Institute of Technology',
      },
      {
        url: 'https://www.rit.edu/cooperative-education',
        label: 'Cooperative Education and Internships — Rochester Institute of Technology',
      },
      {
        url: 'https://www.rit.edu/admissions/apply',
        label: 'Apply to RIT — Undergraduate and Graduate Pathways',
      },
      {
        url: 'https://www.rit.edu/admissions/first-year-application',
        label: 'First-Year Undergraduate Application — Rochester Institute of Technology',
      },
      {
        url: 'https://www.rit.edu/admissions/international',
        label: 'International Student Information — Rochester Institute of Technology',
      },
      {
        url: 'https://studyinthestates.dhs.gov/students',
        label: 'Study in the States (F-1 SEVIS & Practical Training Guidance) — U.S. Department of Homeland Security',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Rochester Institute of Technology admission guide', 'RIT paid co-op blocks', 'NTID Rochester NY admissions', 'Golisano Computing Kate Gleason Engineering'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions', 'university-specific-admissions'],
  },
  {
    slug: 'monroe-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Monroe Community College (MCC) Admission Guide',
    descriptionEn:
      'Applying to SUNY’s Monroe Community College in Rochester, NY: $0 SUNY application with no essay or SAT/ACT, seven academic schools, 2+2 transfer pathways, and F-1 support.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Rochester sites', value: 'Brighton Campus (1000 E. Henrietta Rd), Downtown Campus (321 State St), Advanced Technology Center & Public Safety Training Facility' },
      { label: 'System & codes', value: 'State University of New York (SUNY) community college; FAFSA Federal School Code 002872, NY TAP Code 2180' },
      { label: 'Application policy', value: '$0 online SUNY Application fee, no admission essay required, and no SAT or ACT scores required' },
      { label: 'Academic clusters', value: '7 Areas of Interest spanning STEM, Health Sciences, Applied Tech, Business, Arts/Humanities, Social Sciences & Community Engagement' },
    ],
    sections: [
      {
        headingEn: 'Brighton & Downtown Rochester campuses across seven SUNY academic schools',
        bodyEn:
          'Operating within the State University of New York (SUNY) system across its suburban Brighton Campus on East Henrietta Road, urban Downtown Campus on State Street in central Rochester, Advanced Technology Center, and Public Safety Training Facility, Monroe Community College (MCC) delivers two-year Associate in Science (A.S.), Associate in Arts (A.A.), and Associate in Applied Science (A.A.S.) degrees alongside career certificates and short-term microcredentials.\n\nMCC groups its credit programmes into seven Areas of Interest that function as the College’s academic schools: Applied Sciences & Technologies (advanced manufacturing, automotive, construction, engineering technology), Arts & Humanities, Business & Entrepreneurial Studies, Community Engagement & Development (education, social work, public safety), Health Sciences & Physical Wellness (nursing, dental hygiene, clinical labs), Science, Technology, Engineering & Math (STEM), and Social Sciences & Global Studies — complemented by the MCC Honors Institute for university 2+2 transfer preparation.',
        sourceUrls: [
          'https://www.monroecc.edu/academics/index.html',
          'https://www.monroecc.edu/academics/areas-of-interest/index.html',
        ],
      },
      {
        headingEn: 'Zero-fee SUNY application, no SAT/ACT & selective health-program checks',
        bodyEn:
          'Applying to Monroe Community College through the online SUNY Application is completely **free ($0 application fee)**, requires **no personal statement or essay**, and requires **no SAT or ACT scores**. First-time college entrants, adult learners, returning students, dual-enrollment high-schoolers, and non-matriculated single-course learners select their entry path on MCC’s admissions page, supply official high-school graduation or GED/TASC transcripts (plus prior college transcripts for transfers), and complete placement steps where advised.\n\nNote that competitive clinical tracks within Health Sciences & Physical Wellness (such as Registered Nursing or Dental Hygiene) enforce specific prerequisite science/math grades and seat deadlines beyond open-access general admission — check the exact MCC catalog sheet early.',
        sourceUrls: [
          'https://www.monroecc.edu/admissions/how-to-apply/index.html',
          'https://www.monroecc.edu/academics/areas-of-interest/index.html',
        ],
      },
      {
        headingEn: 'New York residency certificates, FAFSA (002872), NY TAP (2180) & refund rules',
        audience: 'domestic',
        bodyEn:
          'Under SUNY community college billing rules, tuition differs between qualifying New York State / Monroe County residents (out-of-county NY residents submit an annual County Certificate of Residence to avoid double-tuition charges) and out-of-state students. Domestic students file the FAFSA (opening October 1 each year) using MCC Federal School Code **002872** and New York State’s Tuition Assistance Program (TAP) using TAP Code **2180**.\n\nPay close attention to SUNY’s statutory drop/withdrawal liability schedule published by MCC Student Accounts (as listed in December 2026): dropping before the semester starts yields a 100% tuition refund, dropping in Week 1 yields 75%, Week 2 yields 50%, Week 3 yields 25%, and withdrawing after Week 3 carries 0% refund. Always verify current per-credit SUNY tuition, County Certificate of Residence deadlines, and billing dates on monroecc.edu before registering.',
        sourceUrls: [
          'https://www.monroecc.edu/student-services/student-accounts/tuition-and-fees.html',
        ],
      },
      {
        headingEn: 'Incoming F-1 international students at Brighton Campus Building 11',
        audience: 'international',
        bodyEn:
          'MCC’s International Student Services office (Brighton Campus, Building 11, Room 211) supports incoming F-1 visa applicants and onshore status-change candidates pursuing full-time associate transfer or career degrees in Rochester. Prospective international students submit translated secondary credentials, English proficiency or placement documentation, financial sponsorship evidence, and enroll in mandatory international student health insurance to obtain SEVIS Form I-20.\n\nMany international students complete a two-year MCC associate degree before transferring junior-level credits to SUNY universities, RIT, or the University of Rochester. This is general guidance, not immigration or financial advice — verify current international deadlines, 2026–2027 SUNY tuition schedules, and F-1 status rules directly on monroecc.edu and official U.S. government sites.',
        sourceUrls: [
          'https://www.monroecc.edu/student-services/international/index.html',
          'https://www.monroecc.edu/student-services/student-accounts/tuition-and-fees.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Monroe Community College charge an application fee or require SAT/ACT scores?',
        answerEn:
          'Neither. Applying to MCC via the online SUNY Application costs $0, requires no personal essay, and does not require SAT or ACT scores.',
        sourceUrls: [
          'https://www.monroecc.edu/admissions/how-to-apply/index.html',
        ],
      },
      {
        questionEn: 'What are Monroe Community College’s FAFSA and New York TAP school codes?',
        answerEn:
          'MCC’s Federal School Code for the FAFSA is 002872, and its New York State Tuition Assistance Program (TAP) code is 2180.',
        sourceUrls: [
          'https://www.monroecc.edu/student-services/student-accounts/tuition-and-fees.html',
        ],
      },
      {
        questionEn: 'Where is MCC’s International Student Services office located in Rochester?',
        answerEn:
          'International Student Services is based on MCC’s Brighton Campus (Building 11, Room 211, 1000 East Henrietta Road, Rochester, NY) and advises F-1 students on Form I-20 issuance, full-time enrollment, health insurance, employment rules, and 2+2 university transfer.',
        sourceUrls: [
          'https://www.monroecc.edu/student-services/international/index.html',
        ],
      },
    ],
    relatedCollegeSlugs: ['monroe-community-college', 'rochester-institute-of-technology', 'university-of-rochester'],
    relatedExamSlugs: ['accuplacer', 'toefl', 'ielts'],
    relatedGuideSlugs: ['rochester-institute-of-technology-admission-guide', 'how-to-get-into-university-of-rochester'],
    sources: [
      {
        url: 'https://www.monroecc.edu/academics/index.html',
        label: 'Academics — Monroe Community College (SUNY)',
      },
      {
        url: 'https://www.monroecc.edu/academics/areas-of-interest/index.html',
        label: 'Areas of Interest (Seven Academic Schools) — Monroe Community College',
      },
      {
        url: 'https://www.monroecc.edu/admissions/how-to-apply/index.html',
        label: 'How to Apply to MCC ($0 SUNY Application) — Monroe Community College',
      },
      {
        url: 'https://www.monroecc.edu/student-services/international/index.html',
        label: 'International Student Services — Monroe Community College',
      },
      {
        url: 'https://www.monroecc.edu/student-services/student-accounts/tuition-and-fees.html',
        label: 'Tuition, Refund Schedule & FAFSA/TAP Codes — Monroe Community College',
      },
      {
        url: 'https://studyinthestates.dhs.gov/students',
        label: 'Study in the States (F-1 Student Visa & SEVIS Rules) — U.S. Department of Homeland Security',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Monroe Community College admission guide', 'MCC Rochester SUNY free application', 'Brighton Campus 2+2 SUNY transfer', 'MCC F-1 international student Rochester NY'],
    tags: ['us-public-university-admissions', 'us-student-life-and-logistics'],
  },

  // ─────────────────── EUROPE (4 — Rotterdam & Utrecht, Netherlands) ───────────────────
  {
    slug: 'rotterdam-university-of-applied-sciences-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Rotterdam University of Applied Sciences Admission Guide',
    descriptionEn:
      'Applying to Rotterdam University of Applied Sciences (Hogeschool Rotterdam): Rotterdam Business School 4-yr vs 3-yr Fast-Track, Willem de Kooning Academy, Studielink/OSIRIS, and IND visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Scale & model', value: '40,000+ students across 9 applied-sciences schools in Rotterdam, including Rotterdam Business School, Rotterdam Mainport Institute & Willem de Kooning Academy' },
      { label: 'Application portals', value: 'Register in Studielink, then upload diplomas/translations in RUAS OSIRIS Application (separate portfolio portals for Willem de Kooning & Piet Zwart)' },
      { label: 'Headline deadlines', value: 'Non-EU/EEA visa applicants: 1 April; EU/EEA applicants: 31 July; original certified hardcopy diploma due by 31 August' },
      { label: 'English test rule', value: 'In-person test-centre IELTS Academic 6.0, TOEFL iBT (80 / 4.0 per track), or Cambridge CAE 169; online/home editions strictly rejected' },
    ],
    sections: [
      {
        headingEn: 'Nine practice-led schools in Europe’s largest port city',
        bodyEn:
          'Serving over 40,000 students and 4,000 staff under the Dutch HBO (higher professional education) framework, Rotterdam University of Applied Sciences (RUAS / Hogeschool Rotterdam) organises applied degrees across nine schools: Rotterdam Business School (RBS), Rotterdam Mainport Institute (maritime, shipping, and port-industrial engineering), School of Built Environment, School of Communication, Media and Information Technology, School of Education, School of Engineering and Applied Science, School of Health Care Studies, School of Social Work, and the Willem de Kooning Academy (art, design, media, and the postgraduate Piet Zwart Institute).\n\nInternational English-taught cohorts cluster in Rotterdam Business School — which offers both a standard **4-year International Business Bachelor’s** (for HAVO / MBO-4 equivalents) and an intensive **3-year Fast-Track Bachelor’s** (for VWO / International Baccalaureate equivalents), alongside Pre-Master’s and full-time Master’s degrees such as International Supply Chain Management — and in studio Bachelor’s/Master’s tracks at Willem de Kooning Academy and Piet Zwart Institute.',
        sourceUrls: [
          'https://www.rotterdamuas.com/about/organisation/',
          'https://www.rotterdamuas.com/about/organisation/schools/',
          'https://www.rotterdamuas.com/study-information/enrolment/admission-requirements/bachelors/',
        ],
      },
      {
        headingEn: 'Studielink registration, OSIRIS uploads & in-centre English requirements',
        bodyEn:
          'Degree candidates begin in **Studielink** (watch carefully when selecting Supply Chain Master’s tracks so you pick the full-time rather than non-visa part-time code) and receive Centre of International Affairs (CoIA) login credentials for **OSIRIS Application**. Diplomas and transcripts issued in English, Dutch, German, French, or Spanish need no translation; all other languages require sworn English or Dutch translations, followed before **31 August** by an original school-stamped hardcopy sent by post, presented in person, or emailed directly by your school to CoIA.\n\nNon-exempt international Bachelor’s applicants must present an **in-person test-centre** English score (**IELTS Academic 6.0**, **Cambridge C1 Advanced 169**, or **TOEFL iBT** — listed on RUAS’s table at 4.0 on the 4-year track and 80 on the 3-year Fast-Track, valid within two years on Fast-Track); RUAS explicitly rejects all online/at-home English editions.',
        sourceUrls: [
          'https://www.rotterdamuas.com/study-information/enrolment/admission-requirements/bachelors/',
          'https://www.rotterdamuas.com/study-information/enrolment/application-procedures/',
        ],
      },
      {
        headingEn: 'Dutch & EU/EEA statutory tuition, Studielink payment & Rotterdam living costs',
        audience: 'domestic',
        bodyEn:
          'Dutch HAVO/VWO/MBO-4 graduates and EU/EEA nationals (general Studielink deadline **31 July**; check earlier portfolio dates for Willem de Kooning Academy) arrange annual statutory tuition payment directly inside Studielink and check Dutch DUO Student Finance or Life-long Learning Credit eligibility.\n\nRUAS’s finance guide (as published in December 2026) estimates monthly student living costs in Rotterdam (excluding tuition) at roughly **€1,000–€1,400 per month**, led by €600–€1,000 accommodation, €250 food, €60–€140 mandatory health insurance, and €60–€100 public transport. Verify current annual statutory tuition rates, Studielink cut-offs, and DUO student-finance rules on rotterdamuas.com before applying.',
        sourceUrls: [
          'https://www.rotterdamuas.com/study-information/enrolment/application-procedures/',
          'https://www.rotterdamuas.com/study-information/finance/tuition-fee/',
        ],
      },
      {
        headingEn: 'Non-EU 1 April deadline, mandatory Study Programme Check & MVV/VVR sponsorship',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA applicants requiring a Dutch study visa must apply by **1 April** and participate in a mandatory online **Study Programme Check / intake interview** (receiving a preparation questionnaire beforehand). Note that part-time Master’s tracks are ineligible for Dutch student residence sponsorship.\n\nOnce conditionally admitted, non-EU students pay the invoiced institutional tuition and visa-proof deposit so RUAS Student Support can file their **MVV entry visa and VVR residence permit** with the Dutch IND ahead of Rotterdam’s Welcome to ROFFA international introduction days. This is general guidance, not immigration or financial advice — verify live annual fees, Willem de Kooning portfolio dates, and IND rules on rotterdamuas.com and ind.nl before applying.',
        sourceUrls: [
          'https://www.rotterdamuas.com/study-information/enrolment/application-procedures/',
          'https://www.rotterdamuas.com/study-information/finance/tuition-fee/',
          'https://ind.nl/en/residence-permits/study/student-residence-permit-for-university-or-higher-professional-education',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between Rotterdam Business School’s 4-year and 3-year Fast-Track Bachelor’s?',
        answerEn:
          'The 4-year International Business programme admits students holding diplomas equivalent to Dutch HAVO, MBO-4, or VWO, whereas the intensive 3-year Fast-Track requires a higher pre-university diploma equivalent to Dutch VWO (such as the International Baccalaureate).',
        sourceUrls: [
          'https://www.rotterdamuas.com/study-information/enrolment/admission-requirements/bachelors/',
        ],
      },
      {
        questionEn: 'Does Rotterdam University of Applied Sciences accept TOEFL Home Edition or IELTS Online?',
        answerEn:
          'No. RUAS explicitly states that online or home-edition language tests are not accepted; English proficiency tests must be sat in person at an official test centre.',
        sourceUrls: [
          'https://www.rotterdamuas.com/study-information/enrolment/admission-requirements/bachelors/',
        ],
      },
      {
        questionEn: 'Do Willem de Kooning Academy and Piet Zwart Institute use standard RBS admission rules?',
        answerEn:
          'While enrolment starts in Studielink, both the Willem de Kooning Academy (Bachelor’s) and the Piet Zwart Institute (Master’s) run dedicated artistic portfolio and audition selection procedures on their own academy portals.',
        sourceUrls: [
          'https://www.rotterdamuas.com/study-information/enrolment/application-procedures/',
          'https://www.rotterdamuas.com/about/organisation/schools/',
        ],
      },
    ],
    relatedCollegeSlugs: ['rotterdam-university-of-applied-sciences', 'erasmus-university-rotterdam', 'codarts-rotterdam'],
    relatedExamSlugs: ['ielts', 'toefl', 'cambridge-c1-advanced'],
    relatedGuideSlugs: ['how-to-get-admission-in-erasmus-university-rotterdam', 'codarts-rotterdam-admission-guide'],
    sources: [
      {
        url: 'https://www.rotterdamuas.com/about/organisation/',
        label: 'Organisation Overview — Rotterdam University of Applied Sciences',
      },
      {
        url: 'https://www.rotterdamuas.com/about/organisation/schools/',
        label: 'Nine Schools of Rotterdam University of Applied Sciences',
      },
      {
        url: 'https://www.rotterdamuas.com/study-information/enrolment/admission-requirements/bachelors/',
        label: 'Bachelor Admission & English Requirements — Rotterdam University of Applied Sciences',
      },
      {
        url: 'https://www.rotterdamuas.com/study-information/enrolment/application-procedures/',
        label: 'Application Procedures (Studielink, OSIRIS, SPC Interview & MVV/VVR) — Rotterdam UAS',
      },
      {
        url: 'https://www.rotterdamuas.com/study-information/finance/tuition-fee/',
        label: 'Tuition Fees and Rotterdam Living Costs — Rotterdam UAS',
      },
      {
        url: 'https://ind.nl/en/residence-permits/study/student-residence-permit-for-university-or-higher-professional-education',
        label: 'Student Residence Permit for University or Higher Professional Education — Dutch IND',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Rotterdam University of Applied Sciences admission guide', 'Hogeschool Rotterdam RBS Fast Track', 'Willem de Kooning Academy Studielink OSIRIS', 'study applied sciences Rotterdam'],
    tags: ['more-european-universities', 'applying-and-living-in-europe'],
  },
  {
    slug: 'codarts-rotterdam-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Codarts Rotterdam Admission Guide: Music, Dance & Circus',
    descriptionEn:
      'Applying to Codarts University of the Arts in Rotterdam: Classical/Jazz/Pop/Global Musics, Dance, Circus Arts, RASL Dual Degree, Studielink registration, and auditions.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Main conservatoire', value: 'Kruisplein 26, 3012 CC Rotterdam (adjacent to De Doelen concert hall & Rotterdam Central Station)' },
      { label: 'Bachelor suite', value: 'Classical Music, Jazz, Pop, Global Musics, Dance, Circus Arts, Music Theatre, Dance/Music in Education & RASL Dual Degree' },
      { label: 'Master suite', value: 'Master of Music, Master Choreography & Master of Arts Therapies (plus Music Preparatory Courses)' },
      { label: 'Selection model', value: 'Studielink registration + multi-round artistic auditions, repertoire/video pre-selection & physical health checks (Dance/Circus)' },
    ],
    sections: [
      {
        headingEn: 'Kruisplein performing-arts conservatoire & the RASL Dual Degree',
        bodyEn:
          'Situated at Kruisplein 26 next to Rotterdam’s De Doelen concert venue, Codarts Rotterdam is a public Dutch specialized university of the arts dedicated to professional performing arts and arts therapies. Bachelor’s degrees span ten tracks: **Classical Music**, **Jazz**, **Pop**, **Global Musics**, **Dance**, **Circus** (one of Europe’s few accredited Bachelor of Circus Arts programmes), **Music Theatre**, **Dance in Education**, **Music in Education**, and the five-year **RASL Dual Degree** run jointly under the Rotterdam Arts and Sciences Lab with Erasmus University Rotterdam and Willem de Kooning Academy.\n\nAt postgraduate level, Codarts confers three accredited Master’s degrees — **Master of Music**, **Master Choreography**, and **Master of Arts Therapies** — supported by Codarts’ dedicated Student Life and Team Around the Artist performing-arts health and biomechanics specialists.',
        sourceUrls: [
          'https://www.codarts.nl/en/about-codarts/organisation/',
          'https://www.codarts.nl/en/education/bachelors/',
          'https://www.codarts.nl/en/education/masters/',
        ],
      },
      {
        headingEn: 'Studielink registration, video pre-selection & live/online auditions',
        bodyEn:
          'Every prospective Codarts degree student registers first in **Studielink** (selecting Codarts Hogeschool voor de Kunsten and the exact Bachelor or Master track) before completing Codarts’ internal artistic assessment. Admission to every conservatoire department is governed by **artistic talent and growth potential** alongside prior HAVO/VWO/MBO-4 (for Bachelor’s) or Bachelor’s degree equivalence (for Master’s).\n\nDepending on discipline, candidates submit repertoire lists, video recordings, or research/choreographic proposals for pre-selection, followed by live Rotterdam or structured online audition rounds (music theory and ear-training tests in Music; technical classes, improvisation, and mandatory sports-medical/physio screenings in Dance and Circus; dual-institution admission required for the RASL Dual Degree).',
        sourceUrls: [
          'https://www.codarts.nl/en/practical-matters/practical/register-studielink/',
          'https://www.codarts.nl/en/education/bachelors/',
          'https://www.codarts.nl/en/education/masters/',
        ],
      },
      {
        headingEn: 'Dutch & EU/EEA statutory tuition vs Dutch-taught education tracks',
        audience: 'domestic',
        bodyEn:
          'EU/EEA, Swiss, and Surinamese nationals earning their first Dutch higher-education degree qualify for the Dutch statutory tuition rate (wettelijk collegegeld) set annually by the Dutch Ministry of Education, paid via digital authorisation in Studielink.\n\nNote language divisions across departments: while Classical Music, Jazz, Pop, Global Musics, Dance, and Circus operate international English-medium cohorts, teacher-training tracks (**Dance in Education** and **Music in Education**) and **Music Theatre** prepare graduates for Dutch schools and theatres and require Dutch proficiency.',
        sourceUrls: [
          'https://www.codarts.nl/en/education/bachelors/',
          'https://www.codarts.nl/en/practical-matters/practical/tuition-fee/',
          'https://www.codarts.nl/en/practical-matters/practical/register-studielink/',
        ],
      },
      {
        headingEn: 'Non-EU audition timelines, institutional fees & Dutch IND residence permits',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA applicants register in Studielink without DigiD and must target winter/early-spring audition deadlines so artistic clearance, diploma/English verification, institutional tuition payment (instellingscollegegeld), and IND financial-means documentation finish in time for September enrolment.\n\nCodarts facilitates Dutch MVV/VVR student residence applications with the Immigration and Naturalisation Service (IND) once artistic and financial conditions are met, and eligible non-EEA newcomers can check NL Scholarship availability. This is general guidance, not immigration or financial advice — verify current audition dates, repertoire briefs, and annual tuition tables directly on codarts.nl before applying.',
        sourceUrls: [
          'https://www.codarts.nl/en/practical-matters/practical/tuition-fee/',
          'https://www.codarts.nl/en/practical-matters/practical/register-studielink/',
          'https://ind.nl/en/residence-permits/study/student-residence-permit-for-university-or-higher-professional-education',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the RASL Dual Degree at Codarts Rotterdam?',
        answerEn:
          'Through the Rotterdam Arts and Sciences Lab (RASL), students combine a Bachelor’s at Codarts (or Willem de Kooning Academy) with an academic Bachelor’s at Erasmus University Rotterdam over roughly five years, requiring admission at both institutions.',
        sourceUrls: [
          'https://www.codarts.nl/en/education/bachelors/',
        ],
      },
      {
        questionEn: 'Which Codarts Rotterdam programmes are taught in English?',
        answerEn:
          'International Bachelor’s tracks in Classical Music, Jazz, Pop, Global Musics, Dance, and Circus Arts plus Master of Music and Master Choreography run in English, whereas Dance in Education, Music in Education, and Music Theatre require Dutch.',
        sourceUrls: [
          'https://www.codarts.nl/en/education/bachelors/',
          'https://www.codarts.nl/en/education/masters/',
        ],
      },
      {
        questionEn: 'How do EU/EEA and non-EU tuition fees differ at Codarts?',
        answerEn:
          'Eligible first-degree EU/EEA nationals pay the annual Dutch statutory tuition rate via Studielink, while non-EU/EEA students (and second-degree holders) pay Codarts’ higher institutional tuition rate published on codarts.nl.',
        sourceUrls: [
          'https://www.codarts.nl/en/practical-matters/practical/tuition-fee/',
        ],
      },
    ],
    relatedCollegeSlugs: ['codarts-rotterdam', 'erasmus-university-rotterdam', 'rotterdam-university-of-applied-sciences'],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['rotterdam-university-of-applied-sciences-admission-guide', 'how-to-get-admission-in-erasmus-university-rotterdam'],
    sources: [
      {
        url: 'https://www.codarts.nl/en/about-codarts/organisation/',
        label: 'Organisation — Codarts Rotterdam',
      },
      {
        url: 'https://www.codarts.nl/en/education/bachelors/',
        label: 'Bachelor Programmes — Codarts Rotterdam',
      },
      {
        url: 'https://www.codarts.nl/en/education/masters/',
        label: 'Master Programmes — Codarts Rotterdam',
      },
      {
        url: 'https://www.codarts.nl/en/practical-matters/practical/register-studielink/',
        label: 'Register via Studielink — Codarts Rotterdam',
      },
      {
        url: 'https://www.codarts.nl/en/practical-matters/practical/tuition-fee/',
        label: 'Tuition and Course Fees — Codarts Rotterdam',
      },
      {
        url: 'https://ind.nl/en/residence-permits/study/student-residence-permit-for-university-or-higher-professional-education',
        label: 'Student Residence Permit for University or Higher Professional Education — Dutch IND',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Codarts Rotterdam admission guide', 'Rotterdam Conservatoire Dance Circus audition', 'RASL Dual Degree Codarts Erasmus', 'Codarts Studielink tuition fees'],
    tags: ['more-european-universities', 'europe-languages-and-english-taught'],
  },
  {
    slug: 'hu-university-of-applied-sciences-utrecht-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'HU University of Applied Sciences Utrecht Admission Guide',
    descriptionEn:
      'Applying to HU University of Applied Sciences Utrecht at Utrecht Science Park: 8-step Studielink & OSIRIS workflow, English Bachelor/Master tracks, 31 May non-EU deadline, and NL/HU Talent scholarships.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus', value: 'Utrecht Science Park (De Uithof), shared with Utrecht University, housing 35,000+ students and applied research centres' },
      { label: 'English Master suite', value: 'Data-Driven Design, Next-Level Engineering, Sustainable Business Transition & Teacher Education (English, French, German)' },
      { label: 'Non-EU deadlines', value: 'September intake: 31 May in Studielink / 15 June in OSIRIS; February intake: 31 October in Studielink / 15 November in OSIRIS' },
      { label: 'Scholarships', value: 'NL Scholarship (€5,000 in Year 1 for non-EEA Bachelor entrants) & HU Talent Scholarship (HTS, Year 2+ non-EEA Bachelor progress)' },
    ],
    sections: [
      {
        headingEn: 'Utrecht Science Park applied degrees & English vs NT2/CNaVT tracks',
        bodyEn:
          'Co-located on Utrecht Science Park alongside Utrecht University, HU University of Applied Sciences Utrecht (Hogeschool Utrecht) educates more than 35,000 full-time and part-time students around four applied research themes — Sustainable Together, Healthy Together, Learning Together, and Digital Together.\n\nInternational English-taught Bachelor’s tracks include Creative Business (plus Creative Business: Beyond Campus — selected inside Step 4 after registering for Creative Business in Studielink), International Business, and Teacher Education, while English-taught Master’s programmes span **Data-Driven Design**, **Next-Level Engineering**, **Sustainable Business Transition**, and **Teacher Education in English, French, or German**. Applicants targeting Dutch-taught HBO degrees must certify CEFR B2/C1 Dutch via the state **NT2 Diploma Programme II** (administered by DUO) or **CNaVT** (STRT B2 or EDUP C1).',
        sourceUrls: [
          'https://www.internationalhu.com/about-hu',
          'https://www.internationalhu.com/admissions-bachelor',
          'https://www.internationalhu.com/admissions-master',
        ],
      },
      {
        headingEn: 'Eight-step Studielink & OSIRIS PDF workflow (plus the 21+ test)',
        bodyEn:
          'HU processes degree admissions exclusively online (email or postal submissions are rejected): candidates register in **Studielink** for a 1 September or 1 February start and receive an email link to **OSIRIS Application**, uploading up to five separate PDFs — passport, Dutch residence permit (if held), secondary or bachelor’s diploma + grades list (Nuffic MBO-4/HAVO equivalence for Bachelor’s), sworn English or Dutch translations (exempt if issued in Dutch, English, German, French, Spanish, or — for Bachelor’s — Afrikaans), and English/Dutch proficiency scores. HU’s International Office evaluates complete files within roughly two to three weeks.\n\nApplicants aged **21 or older** on the start date who lack a qualifying secondary diploma may apply to sit HU’s **21+ admission test**, and every admit completes HU’s mandatory **Programme Selection Check** (Bachelor’s) or **Master matching process**.',
        sourceUrls: [
          'https://www.internationalhu.com/admissions-bachelor',
          'https://www.internationalhu.com/admissions-master',
        ],
      },
      {
        headingEn: 'Dutch & EU/EEA Studielink dates, DUO Stufi & Utrecht living budgets',
        audience: 'domestic',
        bodyEn:
          'For September entry, Studielink closes on **15 January** for numerus fixus capped programmes, **1 May** for Bachelor’s applicants already resident in the Netherlands (31 August for Master’s residents not needing visa services), and **1 August** for EU/EEA nationals living outside the Netherlands (1 January for February intakes). Tuition is authorized in Studielink and debited only when classes start.\n\nHU’s finance page (as published in December 2026) advises budgeting **€1,200–€1,500 per month** in Utrecht for housing, food, transport, and mandatory health insurance, plus roughly **€800 per year** for books and a laptop, while eligible EU/EEA students working sufficient hours check Dutch DUO Stufi student finance. Always confirm annual statutory tuition rates, Studielink deadlines, and DUO eligibility on internationalhu.com before applying.',
        sourceUrls: [
          'https://www.internationalhu.com/admissions-bachelor',
          'https://www.internationalhu.com/admissions-master',
          'https://www.internationalhu.com/fees-and-scholarships',
        ],
      },
      {
        headingEn: 'Non-EU 31 May / 15 June visa cut-offs, NL Scholarship & HU Talent Scholarship',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA applicants requiring HU immigration/MVV sponsorship must submit Studielink requests by **31 May** and complete their provisional OSIRIS admissions and immigration dossier by **15 June** (15 July if MVV-exempt; for February intakes, **31 October** in Studielink and **15 November** in OSIRIS). Visa-requiring students whose final school diploma will arrive after **1 June** must alert STIP@hu.nl early so visa timelines are not jeopardised.\n\nNon-EEA Bachelor’s entrants can compete for the **€5,000 NL Scholarship** in Year 1 (as published in December 2026) and apply in Year 2 and beyond for the performance-linked **HU Talent Scholarship (HTS)**. This is general guidance, not immigration or financial advice — verify current tuition rates, language scores, and IND visa rules on internationalhu.com and ind.nl before applying.',
        sourceUrls: [
          'https://www.internationalhu.com/admissions-bachelor',
          'https://www.internationalhu.com/fees-and-scholarships',
          'https://ind.nl/en/residence-permits/study/student-residence-permit-for-university-or-higher-professional-education',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which document languages are exempt from sworn translation in HU’s OSIRIS portal?',
        answerEn:
          'HU’s Bachelor admissions page exempts diplomas and grade lists issued in Dutch, English, German, French, Spanish, or Afrikaans (Dutch, English, German, French, or Spanish at Master’s level); other languages require certified Dutch or English translations.',
        sourceUrls: [
          'https://www.internationalhu.com/admissions-bachelor',
          'https://www.internationalhu.com/admissions-master',
        ],
      },
      {
        questionEn: 'How do the NL Scholarship and HU Talent Scholarship work together?',
        answerEn:
          'Non-EEA Bachelor freshmen can apply for the €5,000 NL Scholarship for their first year at HU, while non-EEA Bachelor students entering Year 2 or higher can apply for the HU Talent Scholarship (HTS) based on their prior HU academic results.',
        sourceUrls: [
          'https://www.internationalhu.com/fees-and-scholarships',
        ],
      },
      {
        questionEn: 'What are HU Utrecht’s Studielink and OSIRIS deadlines for non-EU visa students?',
        answerEn:
          'For September entry, non-EU students needing HU visa services apply in Studielink by 31 May and complete OSIRIS files by 15 June (for February entry, 31 October in Studielink and 15 November in OSIRIS).',
        sourceUrls: [
          'https://www.internationalhu.com/admissions-bachelor',
          'https://www.internationalhu.com/admissions-master',
        ],
      },
    ],
    relatedCollegeSlugs: ['hu-university-of-applied-sciences-utrecht', 'utrecht-university', 'hku-university-of-the-arts-utrecht'],
    relatedExamSlugs: ['ielts', 'toefl', 'cambridge-c1-advanced'],
    relatedGuideSlugs: ['how-to-get-admission-in-utrecht-university', 'hku-university-of-the-arts-utrecht-admission-guide'],
    sources: [
      {
        url: 'https://www.internationalhu.com/about-hu',
        label: 'About HU — HU University of Applied Sciences Utrecht',
      },
      {
        url: 'https://www.internationalhu.com/admissions-bachelor',
        label: 'Admissions Bachelor — HU University of Applied Sciences Utrecht',
      },
      {
        url: 'https://www.internationalhu.com/admissions-master',
        label: 'Admissions Master — HU University of Applied Sciences Utrecht',
      },
      {
        url: 'https://www.internationalhu.com/fees-and-scholarships',
        label: 'Fees and Scholarships — HU University of Applied Sciences Utrecht',
      },
      {
        url: 'https://ind.nl/en/residence-permits/study/student-residence-permit-for-university-or-higher-professional-education',
        label: 'Student Residence Permit for University or Higher Professional Education — Dutch IND',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['HU University of Applied Sciences Utrecht admission guide', 'Hogeschool Utrecht Studielink OSIRIS', 'HU Talent Scholarship NL Scholarship', 'Creative Business Data-Driven Design Utrecht'],
    tags: ['more-european-universities', 'applying-and-living-in-europe'],
  },
  {
    slug: 'hku-university-of-the-arts-utrecht-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'HKU University of the Arts Utrecht Admission Guide',
    descriptionEn:
      'Applying to HKU University of the Arts Utrecht: nine creative & conservatoire schools, 15 January deadline for guaranteed selection entry, Associate/Bachelor/Master tracks, and IND rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Structure', value: 'Public ANBI university of the arts in Utrecht spanning 9 specialist schools (Fine Art, Design, Games, Media, Music & Tech, Theatre, Conservatorium, Art & Economics, Creative Transformation)' },
      { label: 'Degree levels', value: '2-year Associate Degrees, 4-year Bachelor’s, Preparatory Courses, Pre-Masters & Master’s (MFA, MMus, MA Scenography, MEd Arts, Interior Architecture)' },
      { label: 'Priority deadline', value: '2027–2028 applications open 1 October 2026; applying before 15 January 2027 secures inclusion in the admissions procedure' },
      { label: 'Compliance', value: 'Signatory to the Dutch Code of Conduct for International Students (2024) covering accreditation, IELTS/language verification & IND reporting' },
    ],
    sections: [
      {
        headingEn: 'Nine Utrecht schools across Fine Art, Games, Music & Conservatorium',
        bodyEn:
          'Operating across multiple historic and studio buildings in Utrecht as one of Europe’s largest dedicated art and conservatoire institutions, HKU University of the Arts Utrecht (Hogeschool voor de Kunsten Utrecht) distributes its Associate Degree, Preparatory, Bachelor’s, Pre-Master’s, and Master’s programmes across nine schools: **HKU Fine Art**, **HKU Design** (Fashion, Product, Spatial Design, Master Interior Architecture), **HKU Games and Interaction** (Game Art, Game Design, Game Development), **HKU Art and Economics**, **HKU Media** (Animation, Film, Graphic Design, Illustration, Photography), **HKU Music and Technology** (Audio/Sound Design, Electronic & Media Composition), **HKU Theatre** (Acting, Theatre Design, Writing for Performance, MA Scenography), **HKU Utrechts Conservatorium** (Classical Music, Jazz & Pop, Historical Performance, Musician 3.0, Netherlands Carillon School, Master of Music), and **HKU Creative Transformation**.\n\nEach programme page states its exact teaching language: Utrechts Conservatorium, Master of Fine Art, MA Scenography, Master Interior Architecture, and selected Music & Technology pathways attract global English-speaking cohorts, whereas Dutch-medium Bachelor’s tracks (such as Acting, Theatre in Education, and Associate Degrees) require Dutch fluency.',
        sourceUrls: [
          'https://www.hku.nl/en/about-hku',
          'https://www.hku.nl/en/about-hku/organisation',
          'https://www.hku.nl/en/study-at-hku/all-programmes?contenttype=0',
        ],
      },
      {
        headingEn: '1 October opening, 15 January deadline & portfolio/audition selection',
        bodyEn:
          'For the 2027–2028 academic year, HKU opens applications on **1 October 2026**. Submitting your Studielink and HKU application **before 15 January 2027** guarantees you a place in that programme’s artistic admissions procedure; applications lodged after 15 January are considered only if seats remain in the selection rounds.\n\nEvery HKU school runs discipline-specific artistic selection — combining digital or physical portfolios, home creative assignments, motivation statements, and studio interviews for Fine Art, Design, Games, and Media, or live/recorded repertoire auditions and music-theory checks at Utrechts Conservatorium and Music & Technology — alongside HAVO/VWO/MBO-4 or Bachelor’s diploma verification.',
        sourceUrls: [
          'https://www.hku.nl/en/study-at-hku/explore-and-apply/application-and-admission',
          'https://www.hku.nl/en/study-at-hku/all-programmes?contenttype=0',
        ],
      },
      {
        headingEn: 'Dutch & EU/EEA statutory tuition, Associate Degrees & Erasmus+ mobility',
        audience: 'domestic',
        bodyEn:
          'Dutch and EU/EEA students enrolling in a state-funded HKU Associate Degree, Bachelor’s, or Master’s programme (as opposed to private contract tuition or preparatory courses) pay statutory Dutch tuition via Studielink where first-degree criteria are met.\n\nEnrolled students also participate in Internationalisation at Home cross-border studio briefs (such as Imagining Tomorrow across HKU Media and Art & Economics) and Erasmus+ exchanges across partner academies in 50 countries.',
        sourceUrls: [
          'https://www.hku.nl/en/study-at-hku/explore-and-apply/application-and-admission',
          'https://www.hku.nl/en/study-at-hku/explore-and-apply/international',
        ],
      },
      {
        headingEn: 'International applicants: Dutch Code of Conduct, IELTS & IND permits',
        audience: 'international',
        bodyEn:
          'Under the **Dutch Code of Conduct for International Students in Higher Education (2024)**, HKU verifies entry diplomas and minimum English proficiency (such as IELTS Academic) on English-taught programmes and reports non-EU student enrolment and study-progress milestones to the Dutch Immigration and Naturalisation Service (IND).\n\nNon-EEA newcomers applying by the winter priority window can also check **NL Scholarship** eligibility on HKU’s international pages and should secure Utrecht accommodation early. This is general guidance, not immigration or financial advice — confirm each HKU programme’s teaching language, portfolio brief, tuition rate, and IND residence rules directly on hku.nl before applying.',
        sourceUrls: [
          'https://www.hku.nl/en/study-at-hku/explore-and-apply/international',
          'https://www.hku.nl/en/study-at-hku/explore-and-apply/application-and-admission',
          'https://ind.nl/en/residence-permits/study/student-residence-permit-for-university-or-higher-professional-education',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why is 15 January such an important date when applying to HKU Utrecht?',
        answerEn:
          'Applications received before 15 January 2027 are guaranteed inclusion in HKU’s portfolio or audition admissions procedure for 2027–2028; later applications are processed only if selection places remain open.',
        sourceUrls: [
          'https://www.hku.nl/en/study-at-hku/explore-and-apply/application-and-admission',
        ],
      },
      {
        questionEn: 'How many specialist schools make up HKU University of the Arts Utrecht?',
        answerEn:
          'HKU comprises nine schools: Fine Art, Design, Games and Interaction, Art and Economics, Media, Music and Technology, Theatre, Utrechts Conservatorium, and Creative Transformation.',
        sourceUrls: [
          'https://www.hku.nl/en/about-hku/organisation',
        ],
      },
      {
        questionEn: 'Does HKU offer Games and Music Technology degrees alongside traditional fine art?',
        answerEn:
          'Yes. HKU Games and Interaction offers Bachelor’s tracks in Game Art, Game Design, and Game Development, while HKU Music and Technology offers Audio Design, Sound Design, Music Design for Games, and Electronic/Media Composition.',
        sourceUrls: [
          'https://www.hku.nl/en/study-at-hku/all-programmes?contenttype=0',
        ],
      },
    ],
    relatedCollegeSlugs: ['hku-university-of-the-arts-utrecht', 'utrecht-university', 'hu-university-of-applied-sciences-utrecht'],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['hu-university-of-applied-sciences-utrecht-admission-guide', 'how-to-get-admission-in-utrecht-university'],
    sources: [
      {
        url: 'https://www.hku.nl/en/about-hku',
        label: 'About HKU — HKU University of the Arts Utrecht',
      },
      {
        url: 'https://www.hku.nl/en/about-hku/organisation',
        label: 'Organisational Structure & Nine Schools — HKU Utrecht',
      },
      {
        url: 'https://www.hku.nl/en/study-at-hku/all-programmes?contenttype=0',
        label: 'All Study Programmes — HKU University of the Arts Utrecht',
      },
      {
        url: 'https://www.hku.nl/en/study-at-hku/explore-and-apply/application-and-admission',
        label: 'Application and Admission (2027–2028 Deadlines) — HKU Utrecht',
      },
      {
        url: 'https://www.hku.nl/en/study-at-hku/explore-and-apply/international',
        label: 'International at HKU & Dutch Code of Conduct — HKU Utrecht',
      },
      {
        url: 'https://ind.nl/en/residence-permits/study/student-residence-permit-for-university-or-higher-professional-education',
        label: 'Student Residence Permit for University or Higher Professional Education — Dutch IND',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['HKU University of the Arts Utrecht admission guide', 'Utrechts Conservatorium HKU Games Design portfolio', 'HKU 15 January deadline Studielink', 'art school Utrecht Netherlands'],
    tags: ['more-european-universities', 'europe-languages-and-english-taught'],
  },

  // ─────────────────── EAST & SOUTHEAST ASIA (2 — Kaohsiung, Taiwan) ───────────────────
  {
    slug: 'national-kaohsiung-university-of-science-and-technology-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    titleEn: 'NKUST Kaohsiung Admission Guide: Five Campuses & OIA',
    descriptionEn:
      'Applying to National Kaohsiung University of Science and Technology (NKUST): five Kaohsiung campuses, 11 engineering/maritime/EECS/business colleges, OIA EMI vs TOCFL entry, and ARC steps.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Establishment & scale', value: 'Taiwan’s largest national technological university, formed 1 February 2018 by merging three Kaohsiung universities across 5 campuses' },
      { label: 'Five campuses', value: 'Jiangong (Sanmin), Yanchao, First (Yanchao), Nanzih & Cijin (harbourfront maritime campus) across Kaohsiung City' },
      { label: 'Academic breadth', value: '11 colleges + International College covering EECS, Engineering, Mechatronics, Maritime, Hydrosphere Science, Management & Design' },
      { label: 'International OIA', value: 'Fall & Spring OIA intakes; EMI English-medium & Mandarin tracks; NKUST Outstanding International Student & MOE scholarships' },
    ],
    sections: [
      {
        headingEn: 'Taiwan’s five-campus industrial, semiconductor & maritime polytechnic',
        bodyEn:
          'Created on 1 February 2018 through the merger of National Kaohsiung University of Applied Sciences, National Kaohsiung First University of Science and Technology, and National Kaohsiung Marine University, National Kaohsiung University of Science and Technology (NKUST) is Taiwan’s largest national technological university.\n\nEach of NKUST’s five Kaohsiung campuses anchors specific colleges: **Jiangong** and **First/Yanchao** house the College of Engineering, College of Intelligence Mechanical and Electrical Engineering, College of Electrical Engineering and Computer Science (EECS — including Microelectronics and Photonics), Business Intelligence School, College of Management, Innovation & Design, and Foreign Languages, while **Nanzih** and **Cijin** anchor the **College of Maritime** (Naval Architecture, Marine Engineering, Offshore Wind Energy, Shipping Technology), **College of Hydrosphere Science** (Aquaculture, Seafood Science, Marine Biotechnology), and **College of Marine Commerce**.',
        sourceUrls: [
          'https://eng.nkust.edu.tw/p/404-1131-36828.php?Lang=en',
          'https://eng.nkust.edu.tw/p/404-1131-37221.php?Lang=en',
        ],
      },
      {
        headingEn: 'OIA international admissions: EMI English tracks vs Mandarin TOCFL tracks',
        bodyEn:
          'International degree-seeking candidates (holding foreign nationality and meeting Taiwan’s Ministry of Education nationality/residency regulations) apply online through NKUST’s **Office of International Affairs (OIA)** across Fall (September) and Spring (February) intakes, whereas Overseas Compatriot and Hong Kong/Macau applicants use dedicated University Entrance Committee / OIA channels.\n\nNKUST OIA publishes semester-by-semester **EMI (English as a Medium of Instruction)** course and degree lists across Bachelor’s, Master’s, and Ph.D. programmes alongside Mandarin-taught departments: EMI tracks assess TOEFL, IELTS, or TOEIC certificates, while Mandarin-taught tracks assess TOCFL proficiency alongside authenticated diplomas, transcripts, study/research plans, financial statements, and faculty recommendations.',
        sourceUrls: [
          'https://eng.nkust.edu.tw/p/412-1131-6244.php?Lang=en',
          'https://oia.nkust.edu.tw/en/unit-4-319-22.html',
        ],
      },
      {
        headingEn: 'Taiwanese TVE Joint College Entrance & graduate institute admissions',
        audience: 'domestic',
        bodyEn:
          'Domestic Taiwanese students from technological/vocational senior high schools enter NKUST’s four-year bachelor’s programmes primarily through Taiwan’s **TVE Joint College Entrance Examination** (Unified Entrance Test) screening, recommendation, and registration-distribution channels, alongside general high-school GSAT application quotas.\n\nDomestic Master’s, EMBA, and Ph.D. applicants compete via NKUST’s institutional graduate entrance examinations and dossier-plus-oral interviews across all five Kaohsiung campuses.',
        sourceUrls: [
          'https://eng.nkust.edu.tw/p/412-1131-6244.php?Lang=en',
          'https://eng.nkust.edu.tw/p/404-1131-37221.php?Lang=en',
        ],
      },
      {
        headingEn: 'NKUST scholarships, Resident Visa / ARC, NTD 480 health check & work permits',
        audience: 'international',
        bodyEn:
          'Eligible international admits can apply for the **NKUST Scholarship for Outstanding International Students** alongside external **MOE Taiwan** and **MOE Elite** scholarships. Upon admission, degree students obtain a Taiwan **Resident Visa** via their local Taipei representative office, convert it into an **Alien Resident Certificate (ARC)** after arrival, enroll in FSHI / National Health Insurance, and complete NKUST’s mandatory freshman medical check at E-DA or Jiannren Hospital (listed at NTD 480 on OIA’s campus-life guide as read in December 2026).\n\nAny part-time work requires obtaining an official Taiwan student work permit first. This is general guidance, not immigration or financial advice — verify current OIA deadlines, campus assignment, tuition tables, and BOCA/NIA rules on eng.nkust.edu.tw and oia.nkust.edu.tw before applying.',
        sourceUrls: [
          'https://oia.nkust.edu.tw/en/unit-4-319-22.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which three universities merged in 2018 to form NKUST in Kaohsiung?',
        answerEn:
          'On 1 February 2018, National Kaohsiung University of Applied Sciences, National Kaohsiung First University of Science and Technology, and National Kaohsiung Marine University merged to form NKUST across five Kaohsiung campuses.',
        sourceUrls: [
          'https://eng.nkust.edu.tw/p/404-1131-36828.php?Lang=en',
        ],
      },
      {
        questionEn: 'Does NKUST offer maritime and offshore wind engineering alongside EECS?',
        answerEn:
          'Yes. Alongside its EECS and Engineering colleges, NKUST houses dedicated Colleges of Maritime, Hydrosphere Science, and Marine Commerce covering Naval Architecture, Marine Engineering, Master’s in Offshore Wind Energy Engineering, Aquaculture, and Shipping Management.',
        sourceUrls: [
          'https://eng.nkust.edu.tw/p/404-1131-37221.php?Lang=en',
        ],
      },
      {
        questionEn: 'Do all new NKUST international degree students complete a campus health examination?',
        answerEn:
          'Yes — NKUST OIA requires every incoming freshman (including continuing NKUST bachelor-to-master graduates) to complete the designated hospital freshman health examination in Kaohsiung alongside ARC and insurance registration.',
        sourceUrls: [
          'https://oia.nkust.edu.tw/en/unit-4-319-22.html',
        ],
      },
    ],
    relatedCollegeSlugs: ['national-kaohsiung-university-of-science-and-technology', 'national-sun-yat-sen-university', 'national-university-of-kaohsiung', 'national-taiwan-university-of-science-and-technology'],
    relatedExamSlugs: ['tocfl', 'toefl', 'ielts', 'toeic'],
    relatedGuideSlugs: ['national-sun-yat-sen-university-admission-guide', 'national-university-of-kaohsiung-admission-guide', 'taiwan-tech-ntust-admission-guide'],
    sources: [
      {
        url: 'https://eng.nkust.edu.tw/p/404-1131-36828.php?Lang=en',
        label: 'Briefing of NKUST — National Kaohsiung University of Science and Technology',
      },
      {
        url: 'https://eng.nkust.edu.tw/p/404-1131-37221.php?Lang=en',
        label: 'Colleges & Departments — National Kaohsiung University of Science and Technology',
      },
      {
        url: 'https://eng.nkust.edu.tw/p/412-1131-6244.php?Lang=en',
        label: 'Admissions — National Kaohsiung University of Science and Technology',
      },
      {
        url: 'https://oia.nkust.edu.tw/en/unit-4-319-22.html',
        label: 'Degree Students, EMI Courses, Scholarships & Campus Life — NKUST OIA',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['NKUST admission guide', 'National Kaohsiung University of Science and Technology OIA', 'study maritime EECS Kaohsiung Taiwan', 'NKUST five campuses EMI'],
    tags: ['taiwan-fields-programs-and-life-in-depth'],
  },
  {
    slug: 'national-university-of-kaohsiung-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    titleEn: 'National University of Kaohsiung (NUK) Admission Guide',
    descriptionEn:
      'Applying to National University of Kaohsiung (NUK) in Nanzih District: five comprehensive colleges, IMBA & STEM graduate tracks, International Foundation Programme, and DIA admissions.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus', value: '700 Kaohsiung University Rd., Nanzih District, Kaohsiung 811, Taiwan (adjacent to Southern Taiwan Science Park Kaohsiung corridor)' },
      { label: 'Five colleges', value: 'Humanities & Social Sciences (incl. Architecture & Design), Law, Management (incl. IMBA), Science & Engineering' },
      { label: 'International routes', value: 'Fall & Spring International Degree Admissions + International Foundation Programme (1+4 Mandarin-plus-STEM/Management bridge) via DIA' },
      { label: 'Portal', value: 'Online filing on interadmission.nuk.edu.tw coordinated by NUK’s Division of International Affairs (dia.nuk.edu.tw)' },
    ],
    sections: [
      {
        headingEn: 'Five comprehensive colleges in Nanzih District, northern Kaohsiung',
        bodyEn:
          'Set on a spacious eco-campus at 700 Kaohsiung University Road in Nanzih District — northern Kaohsiung’s semiconductor and high-tech industrial corridor — National University of Kaohsiung (NUK) is a public comprehensive research university spanning five colleges: the **College of Humanities and Social Sciences** (Western & East Asian Languages, Architecture, Crafts & Creative Design, Kinesiology & Athletic Performance), the **College of Law** (Law, Government & Law, Economic & Financial Law), the **College of Management** (Applied Economics, Asia-Pacific Industrial & Business Management, Finance, Information Management, and the English-taught **International Master of Business Administration — IMBA**), the **College of Science** (Applied Mathematics, Life Sciences, Applied Chemistry, Applied Physics, Statistics), and the **College of Engineering** (Electrical, Civil & Environmental, Chemical & Materials, and Computer Science & Information Engineering).',
        sourceUrls: [
          'https://www.nuk.edu.tw/p/412-1000-221.php?Lang=en',
          'https://www.nuk.edu.tw/p/412-1000-220.php?Lang=en',
        ],
      },
      {
        headingEn: 'Division of International Affairs (DIA): Degree vs International Foundation entry',
        bodyEn:
          'NUK’s **Division of International Affairs (DIA)** runs separate online admission calls on **interadmission.nuk.edu.tw** for (1) **International Degree Students** (Fall and Spring intakes across Bachelor’s, Master’s, and Ph.D. departments), (2) the **International Foundation Programme** (Taiwan’s structured Mandarin-language foundation track enabling international high-school graduates to build TOCFL proficiency before progressing into designated STEM/management majors), and (3) **Overseas Chinese / Hong Kong / Macau** standalone recruitment.\n\nApplicants upload notarised/authenticated diplomas and transcripts, study or research plans, recommendation letters, financial proof, and language scores — TOCFL for Mandarin-taught departments or TOEFL, IELTS, or TOEIC for English-medium programmes such as IMBA and English-admitting Engineering/Science labs.',
        sourceUrls: [
          'https://dia.nuk.edu.tw/?Lang=en',
          'https://interadmission.nuk.edu.tw/index.php',
        ],
      },
      {
        headingEn: 'Domestic Taiwanese GSAT / AST undergraduate & graduate selection',
        audience: 'domestic',
        bodyEn:
          'Taiwanese senior-secondary graduates apply to NUK’s undergraduate departments through Taiwan’s national **GSAT** individual-application/star-plan channels and **AST** examination-distribution quotas, with Architecture, Creative Design, and Athletic Performance incorporating portfolio or skill components.\n\nDomestic Master’s and doctoral candidates apply directly through NUK’s Office of Academic Affairs dossier review and written/oral graduate examinations.',
        sourceUrls: [
          'https://www.nuk.edu.tw/p/412-1000-221.php?Lang=en',
          'https://www.nuk.edu.tw/p/412-1000-220.php?Lang=en',
        ],
      },
      {
        headingEn: 'Spring & Fall timelines, MOE/NUK scholarships & Resident Visa / ARC rules',
        audience: 'international',
        bodyEn:
          'NUK DIA publishes distinct seasonal windows (for example October–November calls for 2027 Spring International Degree and International Foundation intakes, and winter/spring calls for Fall entry). International applicants can pair NUK admission with **MOE Taiwan Scholarships** or NUK institutional international student tuition/stipend support.\n\nAdmitted students authenticate academic credentials at their local Taipei representative office for a Taiwan **Resident Visa**, apply onshore for an **Alien Resident Certificate (ARC)**, and obtain a Taiwan student work permit before any part-time employment. This is general guidance, not immigration or financial advice — verify active DIA guidelines, language thresholds, and Taiwan visa rules on dia.nuk.edu.tw before applying.',
        sourceUrls: [
          'https://dia.nuk.edu.tw/?Lang=en',
          'https://interadmission.nuk.edu.tw/index.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does National University of Kaohsiung (NUK) differ from NSYSU and NKUST in Kaohsiung?',
        answerEn:
          'NUK in Nanzih District combines comprehensive Law, Architecture/Design, Management (IMBA), Science, and CS/Electrical Engineering on a single modern campus, whereas NSYSU sits on Sizihwan Bay with marine/liberal-arts/semiconductor institutes and NKUST operates five applied polytechnic and maritime campuses.',
        sourceUrls: [
          'https://www.nuk.edu.tw/p/412-1000-221.php?Lang=en',
        ],
      },
      {
        questionEn: 'What is NUK’s International Foundation Programme?',
        answerEn:
          'Coordinated by NUK’s Division of International Affairs across Fall and Spring intakes, the International Foundation Programme allows international students without prior Mandarin fluency to complete intensive Mandarin training before matriculating into degree coursework.',
        sourceUrls: [
          'https://dia.nuk.edu.tw/?Lang=en',
        ],
      },
      {
        questionEn: 'Where do international applicants submit their NUK application online?',
        answerEn:
          'International degree and foundation applicants review the current intake brochure on dia.nuk.edu.tw and file applications online at interadmission.nuk.edu.tw.',
        sourceUrls: [
          'https://dia.nuk.edu.tw/?Lang=en',
          'https://interadmission.nuk.edu.tw/index.php',
        ],
      },
    ],
    relatedCollegeSlugs: ['national-university-of-kaohsiung', 'national-sun-yat-sen-university', 'national-kaohsiung-university-of-science-and-technology'],
    relatedExamSlugs: ['tocfl', 'toefl', 'ielts', 'toeic'],
    relatedGuideSlugs: ['national-sun-yat-sen-university-admission-guide', 'national-kaohsiung-university-of-science-and-technology-admission-guide'],
    sources: [
      {
        url: 'https://www.nuk.edu.tw/p/412-1000-221.php?Lang=en',
        label: 'Academics & Five Colleges — National University of Kaohsiung',
      },
      {
        url: 'https://www.nuk.edu.tw/p/412-1000-220.php?Lang=en',
        label: 'Administration & Campus Overview — National University of Kaohsiung',
      },
      {
        url: 'https://dia.nuk.edu.tw/?Lang=en',
        label: 'Division of International Affairs — National University of Kaohsiung',
      },
      {
        url: 'https://interadmission.nuk.edu.tw/index.php',
        label: 'International Student Admissions Portal — National University of Kaohsiung',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['National University of Kaohsiung NUK admission guide', 'NUK Nanzih IMBA CSIE Law Taiwan', 'interadmission.nuk.edu.tw International Foundation', 'study in Kaohsiung public university'],
    tags: ['taiwan-fields-programs-and-life-in-depth'],
  },

  // ─────────────────── RUSSIA & CIS (2 — Samarkand, Uzbekistan) ───────────────────
  {
    slug: 'samarkand-state-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Samarkand State University (SamSU) Admission Guide',
    descriptionEn:
      'Applying to Samarkand State University named after Sharof Rashidov (samdu.uz): 1927 classical research campus, AI/Nuclear/Biochemistry institutes, 72 degree tracks, and foreign-student admission.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & scale', value: 'University Boulevard 15, Samarkand; founded 1927; ~17,000 undergraduates, 700+ Master’s students, 72 programmes & 60+ PhD/DSc tracks' },
      { label: 'Research institutes', value: 'AI & Digital Technologies, Nuclear Technologies, Engineering Physics, Biochemistry, Agrobiotechnologies & Central Asian Languages' },
      { label: 'Faculties', value: 'Mathematics, Telecommunications & Computer Engineering, Law, Geography & Ecology, History, and Psychology & Social-Political Sciences' },
      { label: 'International tracks', value: 'Foreign-citizen interview admission, Center of International Education Programs joint degrees & Preparatory Center language courses' },
    ],
    sections: [
      {
        headingEn: 'Samarkand’s 1927 classical science, AI & humanities research university',
        bodyEn:
          'Founded in 1927 at University Boulevard 15 in historic Samarkand (distinct from Samarkand State Medical University, which separated into an independent medical institution in 1930), Samarkand State University named after Sharof Rashidov (SamSU) enrolls roughly 17,000 undergraduates, 700+ Master’s students across 50 specialisations, and doctoral researchers across 60+ PhD and DSc fields.\n\nSamSU pairs specialized research institutes — the **Institute of Artificial Intelligence and Digital Technologies** (alongside the Uzbekistan–India Joint Center for AI & Machine Learning), **SamSU Institute of Nuclear Technologies**, **Engineering Physics Institute**, **Institute of Biochemistry**, **Institute of Agrobiotechnologies and Food Safety**, **Institute of Human Resources and Neighborhood Development Management**, and **Institute of Languages and Culture of the Peoples of Central Asia** — with classical faculties in **Mathematics**, **Telecommunications and Computer Engineering**, **Law**, **Geography and Ecology**, **History**, and **Psychology and Social-Political Sciences**.',
        sourceUrls: [
          'https://www.samdu.uz/en/pages/university',
          'https://www.samdu.uz/en/pages/university_structure',
        ],
      },
      {
        headingEn: 'Center of International Education Programs, joint degrees & language routes',
        bodyEn:
          'SamSU teaches mainstream cohorts in Uzbek and Russian while expanding English-medium and partner-university double-degree tracks through its **Center of International Education Programs** and **Master’s Center**.\n\nApplicants entering Uzbek- or Russian-medium faculties without prior fluency can train first in SamSU’s **Preparatory Center**, whereas Master’s and international joint-programme candidates submit recognised foreign-language proficiency certificates (such as IELTS or TOEFL) per Uzbekistan’s higher-education admission statutes.',
        sourceUrls: [
          'https://www.samdu.uz/en/pages/university',
          'https://www.samdu.uz/en/pages/university_structure',
        ],
      },
      {
        headingEn: 'Uzbekistan domestic state-grant & paid-contract admission quotas',
        audience: 'domestic',
        bodyEn:
          'Citizens of Uzbekistan compete for annual **state-grant** and **paid-contract** Bachelor’s quotas administered under national subject-block entrance testing (plus dedicated channels for Academic Lyceum/technical-school graduates and second higher education).\n\nDomestic Magistracy (Master’s) applicants apply online with a Bachelor’s GPA record and a valid national or international foreign-language certificate matching the specialty’s threshold.',
        sourceUrls: [
          'https://www.samdu.uz/en/pages/university',
          'https://www.samdu.uz/en/pages/university_structure',
        ],
      },
      {
        headingEn: 'Foreign-student interview admission, paid-contract fees & Uzbek study visas',
        audience: 'international',
        bodyEn:
          'Under Uzbekistan’s foreign-citizen admission regulations, international applicants apply through SamSU’s **Department of International Cooperation** (Study in Uzbekistan / Admission for foreign students) via credential review and an institutional interview — exempt from Uzbekistan’s domestic written test.\n\nAdmitted international students sign SamSU’s paid-contract training agreement (or apply under bilateral/foreign scholarship calls), obtain university visa support for an Uzbekistan student entry visa, and complete mandatory temporary residence registration upon arrival in Samarkand hostel or private accommodation. This is general guidance, not immigration or legal advice — verify current tuition contracts, language tracks, and Uzbek consular rules directly on samdu.uz before applying.',
        sourceUrls: [
          'https://www.samdu.uz/en/pages/university',
          'https://www.samdu.uz/en/pages/university_structure',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Samarkand State University teach clinical MBBS / General Medicine?',
        answerEn:
          'No. Clinical medicine in Samarkand is taught separately at Samarkand State Medical University (sammu.uz), whereas Samarkand State University (samdu.uz) focuses on AI, physics, nuclear technology, mathematics, biochemistry, agrobiotechnology, law, and humanities.',
        sourceUrls: [
          'https://www.samdu.uz/en/pages/university_structure',
        ],
      },
      {
        questionEn: 'Do international applicants sit Uzbekistan’s domestic state entrance exam for SamSU?',
        answerEn:
          'No. Foreign nationals apply through SamSU’s international admission channel on the basis of secondary or bachelor’s credential verification and an institutional interview.',
        sourceUrls: [
          'https://www.samdu.uz/en/pages/university_structure',
        ],
      },
      {
        questionEn: 'Can international students study preparatory Russian or Uzbek before Year 1 at SamSU?',
        answerEn:
          'Yes — SamSU operates a dedicated Preparatory Center alongside its Center of International Education Programs for international students preparing for Uzbek- or Russian-taught degree tracks.',
        sourceUrls: [
          'https://www.samdu.uz/en/pages/university_structure',
        ],
      },
    ],
    relatedCollegeSlugs: ['samarkand-state-university', 'samarkand-state-medical-university', 'samarkand-institute-of-economics-and-service', 'national-university-of-uzbekistan'],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['samarkand-state-medical-university-admission-guide', 'samarkand-institute-of-economics-and-service-admission-guide', 'national-university-of-uzbekistan-admission-guide'],
    sources: [
      {
        url: 'https://www.samdu.uz/en/pages/university',
        label: 'About Samarkand State University named after Sharof Rashidov',
      },
      {
        url: 'https://www.samdu.uz/en/pages/university_structure',
        label: 'The Structure of the University — Samarkand State University',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Samarkand State University admission guide', 'SamDU Sharof Rashidov AI physics mathematics', 'study in Samarkand Uzbekistan international students', 'Center of International Education Programs SamSU'],
    tags: ['more-russia-cis-universities', 'russia-cis-fields-and-careers-more'],
  },
  {
    slug: 'samarkand-institute-of-economics-and-service-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Samarkand Institute of Economics and Service Admission Guide',
    descriptionEn:
      'Applying to Samarkand Institute of Economics and Service (SamISI, sies.uz): 1931 economics, banking, accounting, tourism & hospitality specialist institute, quotas, and foreign interview entry.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & heritage', value: '9 Amir Temur Street, Samarkand; founded 13 February 1931; designated under Cabinet of Ministers Decree No. 144 (2004) for tourism & service economics' },
      { label: 'Core faculties', value: 'Economics, Banking & Financial Services, Accounting, Management & Marketing, Service, International Economic Relations + Master’s & Distance faculties' },
      { label: 'Study modes', value: 'Full-time Bachelor’s, Evening, Extramural/Distance, Magistracy (Master’s), PhD councils & joint international educational programmes' },
      { label: 'Foreign entry', value: 'Interview-based foreign-student admission via Department of International Cooperation / Study in Uzbekistan (2026–2027 criteria published)' },
    ],
    sections: [
      {
        headingEn: 'Uzbekistan’s 1931 specialist economics, banking & Silk Road tourism institute',
        bodyEn:
          'Founded on 13 February 1931 at 9 Amir Temur Street in central Samarkand and designated by Uzbekistan Cabinet of Ministers Decree No. 144 (26 May 2004) as the republic’s specialist higher-education institution for tourism and service-sector economics, Samarkand Institute of Economics and Service (SamISI / SIES) has trained roughly 65,000 economists, bankers, accountants, and hospitality managers across more than 15 fields of study.\n\nAcademic departments sit across full-time and flexible faculties: **Faculty of Economics**, **Faculty of Banking and Financial Services**, **Accounting**, **Management and Marketing**, **Faculty of Service** (tourism, hospitality, and catering operations), **International Economic Relations**, the **Master’s Degree** department, **Faculty of Distance Education**, evening-education divisions, and a dedicated unit coordinating **joint educational programmes with foreign universities** (including Webster cooperation).',
        sourceUrls: [
          'https://sies.uz/en/structure/institute/history-of-institute',
          'https://sies.uz/en/structure/institute/faculties',
        ],
      },
      {
        headingEn: 'Teaching languages, HEMIS digital platform & Master’s/PhD progression',
        bodyEn:
          'Mainstream undergraduate instruction at SamISI runs in Uzbek and Russian alongside designated **subjects taught in a foreign language** (English) and international joint-curriculum tracks, managed academically on Uzbekistan’s national **HEMIS** higher-education information platform.\n\nAt postgraduate level, SamISI’s Master’s Department trains MSc cohorts in sector economics, finance, accounting, and tourism management (requiring a recognised foreign-language certificate at admission), while specialized doctoral councils host **PhD dissertations in Economic Sciences**.',
        sourceUrls: [
          'https://sies.uz/en/structure/institute/faculties',
          'https://sies.uz/en/structure/institute/history-of-institute',
          'https://sies.uz/en/sitemap',
        ],
      },
      {
        headingEn: 'Domestic Uzbekistan Bachelor’s, evening, distance & 5-year work-experience routes',
        audience: 'domestic',
        bodyEn:
          'Uzbekistan citizens apply under annual **Admission Quotas** spanning state-grant and paid-contract full-time Bachelor’s seats (reviewing SamISI’s published 3-year pass-score statistics), evening and extramural/distance quotas, Academic Lyceum graduate pathways, and the interview-based route for applicants holding at least five years of relevant work experience.',
        sourceUrls: [
          'https://sies.uz/en/structure/institute/faculties',
          'https://sies.uz/en/sitemap',
        ],
      },
      {
        headingEn: 'Foreign-student 2026–2027 interview admission & Uzbekistan visa rules',
        audience: 'international',
        bodyEn:
          'International applicants apply through SamISI’s **Department of International Cooperation** (Admission for foreign students / Study in Uzbekistan) using SamISI’s published **Interview Questions and Evaluation Criteria for 2026–2027**, submitting notarised translations of secondary or bachelor’s transcripts and passport copies without sitting Uzbekistan’s domestic state test.\n\nOnce admitted under a tuition contract, SamISI coordinates visa invitation support and student residence registration in Samarkand. This is general guidance, not immigration or financial advice — confirm exact language medium per major, annual contract tuition, and Uzbek student-visa rules directly on sies.uz before applying.',
        sourceUrls: [
          'https://sies.uz/en/structure/institute/faculties',
          'https://sies.uz/en/sitemap',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which academic fields does Samarkand Institute of Economics and Service specialise in?',
        answerEn:
          'Founded in 1931 and mandated under Cabinet of Ministers Decree No. 144 (2004), SamISI specialises in Economics, Banking & Financial Services, Accounting, Management & Marketing, International Economic Relations, and Tourism/Hospitality Service management.',
        sourceUrls: [
          'https://sies.uz/en/structure/institute/history-of-institute',
          'https://sies.uz/en/structure/institute/faculties',
        ],
      },
      {
        questionEn: 'How are foreign citizens assessed for admission to SamISI?',
        answerEn:
          'Foreign nationals apply via SamISI’s Department of International Cooperation / Study in Uzbekistan track and are evaluated through credential verification and an institutional interview against SamISI’s published 2026–2027 evaluation criteria.',
        sourceUrls: [
          'https://sies.uz/en/structure/institute/faculties',
        ],
      },
      {
        questionEn: 'Does SamISI offer doctoral research in economics as well as bachelor’s and master’s degrees?',
        answerEn:
          'Yes — alongside full-time, evening, distance Bachelor’s and Master’s programmes, SamISI hosts Doctor of Philosophy (PhD) dissertation defences in Economic Sciences.',
        sourceUrls: [
          'https://sies.uz/en/structure/institute/history-of-institute',
        ],
      },
    ],
    relatedCollegeSlugs: ['samarkand-institute-of-economics-and-service', 'samarkand-state-university', 'samarkand-state-medical-university'],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['samarkand-state-university-admission-guide', 'samarkand-state-medical-university-admission-guide'],
    sources: [
      {
        url: 'https://sies.uz/en/structure/institute/history-of-institute',
        label: 'History of the Institute — Samarkand Institute of Economics and Service',
      },
      {
        url: 'https://sies.uz/en/structure/institute/faculties',
        label: 'Faculties & Admission Links — Samarkand Institute of Economics and Service',
      },
      {
        url: 'https://sies.uz/en/sitemap',
        label: 'Academic Structure & Foreign Student Admission Map — SamISI',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Samarkand Institute of Economics and Service admission guide', 'SamISI SIES banking accounting tourism Samarkand', 'study economics in Uzbekistan', 'sies.uz foreign students'],
    tags: ['more-russia-cis-universities', 'russia-cis-fields-and-careers-more'],
  },

  // ─────────────────── MIDDLE EAST (2 — Manama, Bahrain) ───────────────────
  {
    slug: 'arabian-gulf-university-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Arabian Gulf University (AGU) Manama Admission Guide',
    descriptionEn:
      'Applying to GCC-governed Arabian Gulf University in Manama, Bahrain: College of Medicine & Health Sciences, Education/Technical graduate suites, 7-step portal, and GCC vs international rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Status & campus', value: 'Autonomous regional public university in Manama, Kingdom of Bahrain, established in 1980 by the six GCC member states' },
      { label: 'Two colleges', value: 'College of Medicine & Health Sciences (CMHS) + College of Education, Administrative & Technical Sciences (CEATS — 31 programmes)' },
      { label: 'Clinical & UN centres', value: 'King Abdullah Medical City, Princess Al Jawhara Molecular Medicine Center, WHO Collaborating Center & UN Water Learning Center' },
      { label: 'Portal workflow', value: '7-step online AGU Admissions Portal + entrance test / English placement check & structured admissions interview' },
    ],
    sections: [
      {
        headingEn: 'Joint GCC-governed medical & graduate research university in Manama',
        bodyEn:
          'Founded in 1980 and governed jointly by the Ministers of Higher Education and Scientific Research of the six Gulf Cooperation Council (GCC) states from its campus in Manama, Kingdom of Bahrain, Arabian Gulf University (AGU) operates 31 specialized undergraduate, higher-diploma, master’s, and doctoral programmes across two colleges.\n\nThe **College of Medicine & Health Sciences (CMHS)** delivers problem-based undergraduate Medicine, BSc in Emergency Medical Services, and postgraduate medical/molecular-genetics/gerontological-nursing degrees backed by Clinical Skills & Simulation suites, the Princess Al Jawhara Center for Molecular Medicine & Inherited Diseases, and King Abdullah Medical City. The **College of Education & Administrative & Technical Sciences (CEATS)** delivers strictly postgraduate Master’s, PhD, and Professional Diploma programmes — including Digital Education, Innovative Developmental STEM, Cybersecurity Technologies, Non-Profit/Endowment Investment Management, water/arid-land resources (UN Water Learning Center), and innovation management.',
        sourceUrls: [
          'https://www.agu.edu.bh/en/about-university/',
          'https://www.agu.edu.bh/en/college-of-medicine-health-sciences/bsc-in-emergency-medical-services/',
          'https://www.agu.edu.bh/en/master-of-science-in-digital-education/',
          'https://www.agu.edu.bh/en/professional-diploma-program-in-cybersecurity-technologies/',
        ],
      },
      {
        headingEn: 'Seven-step online AGU Admissions Portal, English placement & interviews',
        bodyEn:
          'AGU processes both undergraduate (CMHS) and postgraduate (CMHS and CEATS) applications through a unified **seven-step online AGU Admissions Portal**: (1) create an account matching your passport name exactly, (2) verify your email link, (3) sign in, (4) select Academic Level, Admissions Term, College, and Program, (5) upload attested transcripts, passport/ID scans, and supporting certificates, (6) receive submission confirmation, and (7) undergo Admission & Registration Directorate evaluation.\n\nShortlisted candidates who meet minimum GPA and science/degree prerequisites are invited to complete AGU’s programme-specific **science/aptitude entrance assessment, English placement test (where IELTS/TOEFL exemption does not apply), and structured faculty interview**.',
        sourceUrls: [
          'https://www.agu.edu.bh/en/how-to-apply/',
        ],
      },
      {
        headingEn: 'Bahraini & GCC member-state nominations vs self-funded seats',
        audience: 'domestic',
        bodyEn:
          'As a joint GCC public university, AGU allocates state-supported seats nominated through the Ministries of Education / Higher Education of Bahrain, Saudi Arabia, Kuwait, UAE, Qatar, and Oman alongside self-sponsored/private-expense GCC seats.\n\nGCC candidates should check both their national ministry’s annual AGU nomination circular and AGU’s direct portal deadlines for the 2026–2027 academic calendar.',
        sourceUrls: [
          'https://www.agu.edu.bh/en/about-university/',
          'https://www.agu.edu.bh/en/how-to-apply/',
          'https://www.nmc.org.in/page/information-desk-for-students-to-study-abroad',
        ],
      },
      {
        headingEn: 'Regional/international eligibility checks, medical licensure & Bahrain visas',
        audience: 'international',
        bodyEn:
          'Prospective non-GCC residents and international postgraduate researchers must check nationality and seat-category rules on each individual AGU programme page before applying (certain undergraduate medical quotas prioritise GCC citizens and GCC-resident cohorts, whereas selected postgraduate diplomas and MSc/PhD tracks consider wider regional/international self-funded or sponsored applicants).\n\nInternational medical applicants planning to practise later in a home country (for example Indian citizens subject to NTA NEET-UG and NMC Foreign Medical Graduate regulations) must verify home-regulator compliance upfront, and admitted non-Bahraini students coordinate Bahrain student residence permits and AGU housing through the Deanship of Student Affairs. This is general guidance, not immigration, medical-licensing, or financial advice — verify live seat eligibility and fees on agu.edu.bh before applying.',
        sourceUrls: [
          'https://www.agu.edu.bh/en/about-university/',
          'https://www.agu.edu.bh/en/how-to-apply/',
          'https://www.nmc.org.in/page/information-desk-for-students-to-study-abroad',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does AGU’s College of Education, Administrative & Technical Sciences offer bachelor’s degrees?',
        answerEn:
          'No. Undergraduate entry at AGU sits within the College of Medicine & Health Sciences (such as Medicine and BSc Emergency Medical Services), while the College of Education, Administrative & Technical Sciences offers postgraduate Higher Diplomas, Professional Diplomas, Master’s, and PhD programmes.',
        sourceUrls: [
          'https://www.agu.edu.bh/en/how-to-apply/',
          'https://www.agu.edu.bh/en/about-university/',
        ],
      },
      {
        questionEn: 'Who governs Arabian Gulf University in Manama?',
        answerEn:
          'AGU is an autonomous government university established in 1980 and governed jointly by the General Conference of Ministers of Education / Higher Education of the Gulf Cooperation Council (GCC) member states and a Gulf Board of Trustees.',
        sourceUrls: [
          'https://www.agu.edu.bh/en/about-university/',
        ],
      },
      {
        questionEn: 'What happens after submitting documents on the AGU Admissions Portal?',
        answerEn:
          'In Step 7 of AGU’s evaluation workflow, eligible applicants are invited by email to complete any required English placement test, entrance exam, and admissions interview before final offer notifications issue.',
        sourceUrls: [
          'https://www.agu.edu.bh/en/how-to-apply/',
        ],
      },
    ],
    relatedCollegeSlugs: ['arabian-gulf-university', 'ahlia-university', 'euro-university-of-bahrain', 'rcsi-medical-university-of-bahrain', 'university-of-bahrain'],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['ahlia-university-admission-guide', 'euro-university-of-bahrain-admission-guide', 'university-of-bahrain-admission-guide'],
    sources: [
      {
        url: 'https://www.agu.edu.bh/en/about-university/',
        label: 'About University — Arabian Gulf University',
      },
      {
        url: 'https://www.agu.edu.bh/en/how-to-apply/',
        label: 'How To Apply — Arabian Gulf University',
      },
      {
        url: 'https://www.agu.edu.bh/en/college-of-medicine-health-sciences/bsc-in-emergency-medical-services/',
        label: 'BSc in Emergency Medical Services (CMHS) — Arabian Gulf University',
      },
      {
        url: 'https://www.agu.edu.bh/en/master-of-science-in-digital-education/',
        label: 'Master of Science in Digital Education — Arabian Gulf University',
      },
      {
        url: 'https://www.agu.edu.bh/en/professional-diploma-program-in-cybersecurity-technologies/',
        label: 'Professional Diploma Program in Cybersecurity Technologies — AGU',
      },
      {
        url: 'https://www.nmc.org.in/page/information-desk-for-students-to-study-abroad',
        label: 'Information Desk for Students to Study Abroad (FMGL Rules) — National Medical Commission (India)',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Arabian Gulf University AGU admission guide', 'study medicine Manama Bahrain GCC', 'AGU CMHS CEATS postgraduate diplomas', 'how to apply Arabian Gulf University'],
    tags: ['gulf-degrees-and-fields', 'gulf-student-visas-in-depth'],
  },
  {
    slug: 'euro-university-of-bahrain-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Euro University of Bahrain (EUB) Manama Admission Guide',
    descriptionEn:
      'Applying to Euro University of Bahrain on Government Avenue, Manama: University of London BSc Business, Computing & LLB Law degrees, International Foundation (75%+ / IELTS 5.5), and direct entry.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus', value: 'City Campus, 57 Government Avenue, Manama (steps from Bab Al-Bahrain in Manama’s banking district)' },
      { label: 'Awarding partner', value: '100% English-medium University of London degrees across Business (Royal Holloway academic direction), Computing & LLB Law' },
      { label: 'Foundation entry', value: 'University of London International Foundation Programme (IFP): 75%+ Years 10–12 secondary average + IELTS 5.5 / TOEFL 75 / Duolingo 95' },
      { label: 'Direct BSc/LLB entry', value: 'A-Levels, IB Diploma, or transfer Foundation + IELTS 6.0 (min 5.5) / TOEFL iBT 87 / PTE 54 / Duolingo 105 / C1 Advanced (within 3 years)' },
    ],
    sections: [
      {
        headingEn: 'University of London Business, Computing & LLB degrees on Government Avenue',
        bodyEn:
          'Located at 57 Government Avenue near Bab Al-Bahrain in central Manama’s financial district, Euro University of Bahrain (EUB) delivers full-time, on-campus English-medium programmes leading to **University of London** qualifications across three secular colleges plus a foundation pathway.\n\nThe **College of Business** teaches the BSc in Business Administration (with academic direction from **Royal Holloway, University of London**, including pathways in International Business, Human Resources Management, and Marketing); the **College of Computing** teaches the BSc in Computer Science (including Machine Learning & AI, Data Science, Web & Mobile Development, and Games Development); and the **College of Law** teaches the Bachelor of Laws (**LLB**). Applicants entering with a standard 12-year school certificate start in the **University of London International Foundation Programme (IFP)**, which combines University of London academic modules with Academic English and Bahrain national compulsory modules.',
        sourceUrls: [
          'https://eub.edu.bh/about-eub/',
          'https://eub.edu.bh/city-campus/',
          'https://eub.edu.bh/academic-programmes/',
          'https://eub.edu.bh/ifp/',
        ],
      },
      {
        headingEn: 'Direct entry (A-Levels / IB) vs International Foundation thresholds',
        bodyEn:
          'EUB publishes two clear academic and English entry tiers on its Academic Programmes FAQ:\n\n- **International Foundation Programme (IFP) entry:** General Secondary Education Certificate (or equivalent) with **75% average or above across Years 10, 11, and 12**, plus **IELTS 5.5**, **TOEFL 75**, **Duolingo 95**, **APTIS 140**, or **Oxford 111**.\n- **Direct Undergraduate (BSc / LLB) entry:** **GCE A-Levels**, **International Baccalaureate (IB) Diploma**, or an accredited Foundation Year certificate (transfers), plus an English qualification awarded within the **past three years** — **IELTS 6.0 overall** (minimum 5.5 in each sub-test), **TOEFL iBT 87 overall** (21+ Reading & Writing, 19+ Speaking & Listening), **PTE Academic 54 overall** (54+ Reading & Writing), **Duolingo 105**, **APTIS CEFR B2** in all components, or **Cambridge Certificate of Advanced English (C1 Advanced)**.',
        sourceUrls: [
          'https://eub.edu.bh/academic-programmes/',
          'https://eub.edu.bh/ifp/',
        ],
      },
      {
        headingEn: 'Bahraini Thanawiya applicants, HEC compliance & EUB scholarships',
        audience: 'domestic',
        bodyEn:
          'Students graduating from Bahrain’s 12-year national Thanawiya or private schools with a 75%+ three-year average enter the one-year University of London IFP at Manama’s City Campus before progressing into degree study, whereas Bahrain-based British/IB school graduates holding A-Levels or the IB Diploma enter BSc or LLB Year 1 directly.\n\nProspective students review annual Bahraini dinar (BHD) fee tables and merit/bursary criteria on EUB’s Fees and **Scholarships, Bursaries, and Incentives** pages prior to submitting the online Application Form.',
        sourceUrls: [
          'https://eub.edu.bh/academic-programmes/',
          'https://eub.edu.bh/fees/',
          'https://eub.edu.bh/sbi/',
        ],
      },
      {
        headingEn: 'International students in Manama: attestation, visas & LLB bar rules',
        audience: 'international',
        bodyEn:
          'Situated an hour’s drive from Saudi Arabia’s Eastern Province via the King Fahd Causeway, EUB welcomes GCC and wider international students, coordinating partner student accommodation and Bahrain student residency after secondary-transcript verification and fee deposit.\n\nIf you choose the University of London LLB in Manama with plans to qualify as a lawyer in another jurisdiction (such as England & Wales SQE, Bahrain, or India’s Bar Council of India rules for foreign/transnational law degrees), verify that bar regulator’s recognition rules before enrolling. This is general guidance, not legal, immigration, or financial advice — confirm live tuition, HEC rules, and Bahrain student-visa steps directly on eub.edu.bh before applying.',
        sourceUrls: [
          'https://eub.edu.bh/international-students/',
          'https://eub.edu.bh/academic-programmes/',
          'https://eub.edu.bh/fees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which university awards degrees studied at Euro University of Bahrain?',
        answerEn:
          'Undergraduate degrees at EUB’s Manama City Campus are awarded by the University of London across Business Administration (with academic direction from Royal Holloway), Computer Science, and Law (LLB), alongside the University of London International Foundation Programme.',
        sourceUrls: [
          'https://eub.edu.bh/academic-programmes/',
          'https://eub.edu.bh/ifp/',
        ],
      },
      {
        questionEn: 'What English test scores are accepted for direct BSc or LLB entry at EUB?',
        answerEn:
          'Direct undergraduate entry accepts scores awarded within the past three years, including IELTS 6.0 overall (5.5 minimum per sub-test), TOEFL iBT 87 (21+ Reading/Writing, 19+ Speaking/Listening), PTE Academic 54 (54+ Reading/Writing), Duolingo 105, or Cambridge C1 Advanced.',
        sourceUrls: [
          'https://eub.edu.bh/academic-programmes/',
        ],
      },
      {
        questionEn: 'Where is Euro University of Bahrain’s campus located?',
        answerEn:
          'EUB’s City Campus sits at 57 Government Avenue in central Manama, Kingdom of Bahrain, near Bab Al-Bahrain in the capital’s banking district.',
        sourceUrls: [
          'https://eub.edu.bh/city-campus/',
        ],
      },
    ],
    relatedCollegeSlugs: ['euro-university-of-bahrain', 'ahlia-university', 'arabian-gulf-university', 'university-of-bahrain'],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts', 'toefl', 'pte-academic', 'duolingo-english-test', 'cambridge-c1-advanced'],
    relatedGuideSlugs: ['ahlia-university-admission-guide', 'arabian-gulf-university-admission-guide', 'university-of-bahrain-admission-guide'],
    sources: [
      {
        url: 'https://eub.edu.bh/about-eub/',
        label: 'About EUB — Euro University of Bahrain',
      },
      {
        url: 'https://eub.edu.bh/city-campus/',
        label: 'City Campus (57 Government Avenue, Manama) — Euro University of Bahrain',
      },
      {
        url: 'https://eub.edu.bh/academic-programmes/',
        label: 'Academic Programmes & Entry Requirements — Euro University of Bahrain',
      },
      {
        url: 'https://eub.edu.bh/ifp/',
        label: 'International Foundation Programme (IFP) — Euro University of Bahrain',
      },
      {
        url: 'https://eub.edu.bh/international-students/',
        label: 'International Students — Euro University of Bahrain',
      },
      {
        url: 'https://eub.edu.bh/sbi/',
        label: 'Scholarships, Bursaries, and Incentives — Euro University of Bahrain',
      },
      {
        url: 'https://eub.edu.bh/fees/',
        label: 'Fees — Euro University of Bahrain',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Euro University of Bahrain EUB admission guide', 'University of London degrees Manama Bahrain', 'EUB Royal Holloway Business Computing LLB', '57 Government Avenue Manama university'],
    tags: ['gulf-degrees-and-fields', 'gulf-student-visas-in-depth'],
  },
];
