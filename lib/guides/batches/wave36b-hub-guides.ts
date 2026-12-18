import type { Guide } from '@/lib/guides';

/**
 * Wave 36B — 18 Net-New 1:1 Paired Institutional Admission Guides (4,069 -> 4,087 guides)
 * paired with the 18 Wave 36B secular regional city-hub unlocker colleges (1,322 -> 1,340 colleges),
 * unlocking 6 brand-new regional city directories (471 -> 477 published place pages):
 *   - USA (6): Syracuse, New York & El Paso, Texas
 *   - Europe (3): Stuttgart, Germany
 *   - East & Southeast Asia (3): Kumamoto, Japan
 *   - India (6): Salem, Tamil Nadu & Durgapur, West Bengal
 *
 * Every fact, academic unit, fee, deadline, test policy, accreditation disclosure, and URL was verified
 * verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-16.
 */
export const WAVE36B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. Syracuse University — Syracuse, New York, USA ──────────────────────
  {
    slug: 'syracuse-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Syracuse University Admission Guide: Deadlines & Schools',
    descriptionEn:
      'Syracuse University admissions: 13 schools, Common/Coalition App ED I/EA Nov 1 & ED II/RD Jan 5 deadlines, test-optional SAT/ACT & aid overview.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & scale', value: 'Syracuse, NY (900 South Crouse Ave.; 1870 legacy; R1; 14:1 ratio; 6,000+ grad students)' },
      { label: 'Academic structure', value: '13 schools and colleges; 200+ majors & minors; 200+ advanced degree programs' },
      { label: 'First-year rounds', value: 'Common App or Coalition with Scoir: ED I & EA Nov 1; ED II & RD Jan 5; Spring Nov 15' },
      { label: 'Testing & aid', value: 'SAT (2823)/ACT (2968) optional through Spring 2028; 82% receive aid; FAFSA + CSS Profile' },
    ],
    sections: [
      {
        headingEn: 'Thirteen schools and colleges across undergraduate, graduate, and professional study',
        bodyEn:
          'Tracing its history back to **1870** at **900 South Crouse Ave., Syracuse, New York**, **Syracuse University** is a Carnegie **R1** research university with a **14:1 student-to-faculty ratio**, more than **40 research centers and institutes**, more than **200 customizable majors and minors**, over **200 advanced degree programs**, and five study abroad centers with international programs in **60 countries**.\n\n- **Schools and colleges:** **School of Architecture** (five-year B.Arch.), **College of Arts and Sciences** (natural sciences, mathematics, humanities, and social sciences in partnership with Maxwell), **School of Education**, **College of Engineering and Computer Science** (10 undergraduate majors), **David B. Falk College of Sport** (exercise science, public health, and human development), **School of Information Studies (iSchool)**, **College of Law** (founded 1895, housed in Dineen Hall), **Martin J. Whitman School of Management**, **Maxwell School of Citizenship and Public Affairs**, **S.I. Newhouse School of Public Communications**, **College of Visual and Performing Arts** (Art, Design, Drama, Setnor School of Music, Film and Media Arts, Creative Arts Therapy, and Communication and Rhetorical Studies), **College of Professional Studies** (part-time and online credentials), and the **Graduate School** (6,000+ graduate students).',
        sourceUrls: [
          'https://www.syracuse.edu/about/',
          'https://www.syracuse.edu/academics/',
          'https://www.syracuse.edu/academics/schools-colleges/',
          'https://www.syracuse.edu/admissions-aid/apply/graduate/',
        ],
      },
      {
        headingEn: 'Common/Coalition App rounds, test-optional policy, financial aid, and international paths',
        bodyEn:
          'Domestic and international first-year and transfer undergraduates apply via the **Common Application** or the **Coalition Application powered by Scoir** (counselor-submitted financial hardship fee waivers are sent on school letterhead as a PDF to **orange@syr.edu**). **SAT (code 2823)** and **ACT (code 2968)** scores are optional through **Spring 2028**; submitted scores are superscored and may be self-reported until enrollment.\n\n- **Undergraduate deadlines:** **Early Decision I** (binding) **November 1** (reply February 15), **Early Action** (non-binding) **November 1** (reply May 1), **Early Decision II** (binding) **January 5** (reply March 1), **Regular Decision** **January 5** (reply May 1), **Spring Start** **November 15** (reply December 30), and **Fall Transfer** **July 1** (rolling decisions from late February). Visual and Performing Arts and Architecture carry earlier portfolio or audition dates.\n- **Financial aid & international status:** More than **82%** of Syracuse University students receive financial support totaling over **USD 571 million** (including **USD 433 million** in institutional grants and scholarships, meeting **95%** of demonstrated need for full-time undergraduates who applied). Eligible U.S. students file the **FAFSA** annually (plus the **CSS Profile** in year one for a Syracuse University Grant). Non-U.S. citizens and non-permanent residents apply as international students (typically F-1 or J-1 status) and review graduate or international cost of attendance directly on syracuse.edu.\n\nThis guide provides general educational guidance, not U.S. financial aid or F-1/J-1 immigration advice — confirm active tuition, portfolio dates, and visa steps directly on syracuse.edu.',
        sourceUrls: [
          'https://www.syracuse.edu/admissions-aid/apply/',
          'https://www.syracuse.edu/admissions-aid/apply/application-process/',
          'https://www.syracuse.edu/admissions-aid/cost-of-attendance/',
          'https://www.syracuse.edu/admissions-aid/financial-aid-scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are Syracuse University’s first-year admission deadlines and test rules?',
        answerEn:
          'Syracuse University accepts the Common Application and Coalition Application powered by Scoir with November 1 deadlines for Early Decision I and Early Action, January 5 for Early Decision II and Regular Decision, and November 15 for Spring Start. SAT (2823) and ACT (2968) scores are optional through Spring 2028.',
        sourceUrls: ['https://www.syracuse.edu/admissions-aid/apply/application-process/'],
      },
      {
        questionEn: 'Which financial aid forms do Syracuse University undergraduates file?',
        answerEn:
          'Eligible undergraduates file the FAFSA each year and also submit the CSS Profile in their first year when applying for a Syracuse University Grant; confirm active aid deadlines and international aid policies on syracuse.edu.',
        sourceUrls: ['https://www.syracuse.edu/admissions-aid/financial-aid-scholarships/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['syracuse-university'],
    relatedGuideSlugs: [
      'suny-esf-admission-guide',
      'onondaga-community-college-admission-guide',
    ],
    sources: [
      { label: 'Syracuse University — About (1870 Legacy, R1 & 13 Schools)', url: 'https://www.syracuse.edu/about/' },
      { label: 'Syracuse University — Academics (200+ Majors & 14:1 Ratio)', url: 'https://www.syracuse.edu/academics/' },
      { label: 'Syracuse University — 13 Schools and Colleges Directory', url: 'https://www.syracuse.edu/academics/schools-colleges/' },
      { label: 'Syracuse University — Apply to Syracuse (UG, Grad & International)', url: 'https://www.syracuse.edu/admissions-aid/apply/' },
      { label: 'Syracuse University — Application Process, Deadlines & Test-Optional Policy', url: 'https://www.syracuse.edu/admissions-aid/apply/application-process/' },
      { label: 'Syracuse University — Cost of Attendance Overview', url: 'https://www.syracuse.edu/admissions-aid/cost-of-attendance/' },
      { label: 'Syracuse University — Financial Aid & Scholarships (FAFSA/CSS Profile)', url: 'https://www.syracuse.edu/admissions-aid/financial-aid-scholarships/' },
      { label: 'Syracuse University — Graduate Admissions Overview', url: 'https://www.syracuse.edu/admissions-aid/apply/graduate/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Syracuse University admission guide', 'Syracuse Common App deadlines test optional'],
  },

  // ── 2. SUNY ESF — Syracuse, New York, USA ─────────────────────────────────
  {
    slug: 'suny-esf-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'SUNY ESF Admission Guide: Departments, SU Access & Aid',
    descriptionEn:
      'SUNY ESF (Syracuse, NY) admissions: 8 environmental departments, 23 BS & 42 grad programs, Syracuse University cross-registration & SUNY tuition.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & scale', value: '1 Forestry Drive, Syracuse, NY (founded 1911; 2,137 students: 1,733 UG, 404 grad)' },
      { label: 'Academic scope', value: '8 departments; 23 B.S., 3 associate (Ranger School), 29 minors & 42 graduate programs' },
      { label: 'SU partnership', value: 'Cross-registration, libraries, dining & clubs across adjacent Syracuse University' },
      { label: 'Published NYS tuition', value: '2025–2026 NYS resident: USD 7,070 UG / USD 11,310 grad per year (FAFSA code 002851)' },
    ],
    sections: [
      {
        headingEn: 'Eight environmental departments, field properties, and the Syracuse University partnership',
        bodyEn:
          'Founded in **1911** at **1 Forestry Drive, Syracuse, New York**, the **State University of New York College of Environmental Science and Forestry (SUNY ESF)** is dedicated to the study of the environment and sustainability, enrolling **2,137 students** (**1,733 undergraduate** and **404 graduate**) across **26 undergraduate programs**, **42 graduate programs**, and **25,000 acres** of statewide field properties including the **2,800-acre Ranger School** campus in Wanakena.\n\n- **Eight academic departments:** **Chemical Engineering**, **Chemistry**, **Environmental Biology**, **Environmental Resources Engineering**, **Environmental Science**, **Environmental Studies**, **Landscape Architecture**, and **Sustainable Resources Management**. ESF also offers an online B.S. in **Sustainability Management**, online graduate certificates, and a **3+3 Doctor of Physical Therapy (DPT)** pathway with SUNY Upstate Medical.\n- **Syracuse University partnership:** Under a relationship dating to 1911, ESF students cross-register for Syracuse University courses, use SU libraries, computer labs, and dining halls, join 350+ SU clubs, and receive diplomas bearing both the SUNY ESF and Syracuse University seals.',
        sourceUrls: [
          'https://www.esf.edu/about/index.php',
          'https://www.esf.edu/about/fastfacts.php',
          'https://www.esf.edu/academics/',
          'https://www.esf.edu/about/esfsu.php',
        ],
      },
      {
        headingEn: 'Undergraduate, Ranger School, graduate pathways, tuition, and international aid rules',
        bodyEn:
          'SUNY ESF admits first-year students, transfer students (approximately **30%** of ESF undergraduates transfer in), two-year **Ranger School** associate students, and international applicants across **23 Bachelor of Science** programs, **29 minors**, and **three associate** degrees.\n\n- **Graduate School:** The Graduate School at ESF (227 Bray Hall) awards thesis-granting **master’s** and **doctoral** degrees alongside non-thesis **Master of Professional Studies (MPS)** degrees across six program areas.\n- **Published NYS tuition & aid:** ESF’s published **2025–2026** New York State resident rates are **USD 7,070** per year for undergraduate tuition (with **USD 18,730** standard on-campus room and board) and **USD 11,310** per year for graduate tuition (**USD 11,770** standard off-campus room and board). Federal School Code is **002851** (NYS TAP codes **0950** UG / **5555** grad). Federal and New York State financial aid apply to U.S. citizens, permanent residents, and eligible non-citizens; **international students** are considered for **academic merit-based scholarships, graduate assistantships, and fellowships**, not need-based aid.\n\nThis guide provides general educational guidance, not U.S. financial aid or F-1 immigration advice — confirm active non-resident/international tuition, deadlines, and visa steps directly on esf.edu.',
        sourceUrls: [
          'https://www.esf.edu/academics/',
          'https://www.esf.edu/admissions/',
          'https://www.esf.edu/admissions/undergraduate/index.php',
          'https://www.esf.edu/graduate/index.php',
          'https://www.esf.edu/tuition-aid/index.php',
          'https://www.esf.edu/tuition-aid/financialaid/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can SUNY ESF students take classes at Syracuse University?',
        answerEn:
          'Yes. Dating back to 1911, ESF’s partnership with adjacent Syracuse University gives ESF students access to supplementary SU courses, libraries, computer labs, dining halls, and 350+ SU clubs, with diplomas carrying both institutional seals.',
        sourceUrls: ['https://www.esf.edu/about/esfsu.php'],
      },
      {
        questionEn: 'What financial aid is open to international students at SUNY ESF?',
        answerEn:
          'International students are not eligible for U.S. federal or New York State need-based aid, but SUNY ESF considers them for academic merit-based scholarships, graduate assistantships, tuition scholarships, and fellowships; confirm current rates on esf.edu.',
        sourceUrls: ['https://www.esf.edu/tuition-aid/financialaid/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['suny-esf'],
    relatedGuideSlugs: [
      'syracuse-university-admission-guide',
      'onondaga-community-college-admission-guide',
    ],
    sources: [
      { label: 'SUNY ESF — About ESF & Mission', url: 'https://www.esf.edu/about/index.php' },
      { label: 'SUNY ESF — Fast Facts (2,137 Students & 25,000 Acres)', url: 'https://www.esf.edu/about/fastfacts.php' },
      { label: 'SUNY ESF — Academics & Eight Academic Departments', url: 'https://www.esf.edu/academics/' },
      { label: 'SUNY ESF — ESF/SU Relationship (1911 Partnership)', url: 'https://www.esf.edu/about/esfsu.php' },
      { label: 'SUNY ESF — Admissions Overview (UG, Graduate & Ranger School)', url: 'https://www.esf.edu/admissions/' },
      { label: 'SUNY ESF — Undergraduate Admissions (23 B.S. & 30% Transfers)', url: 'https://www.esf.edu/admissions/undergraduate/index.php' },
      { label: 'SUNY ESF — Graduate School Overview (MPS & Thesis Degrees)', url: 'https://www.esf.edu/graduate/index.php' },
      { label: 'SUNY ESF — Tuition & Aid (2025–2026 NYS Rates)', url: 'https://www.esf.edu/tuition-aid/index.php' },
      { label: 'SUNY ESF — Financial Aid Codes & International Merit Rules', url: 'https://www.esf.edu/tuition-aid/financialaid/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['SUNY ESF admission guide', 'SUNY Environmental Science Forestry Syracuse tuition'],
  },

  // ── 3. Onondaga Community College — Syracuse, New York, USA ───────────────
  {
    slug: 'onondaga-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'SUNY OCC Admission Guide: Open Access, Tuition & F-1',
    descriptionEn:
      'Onondaga Community College (Syracuse, NY): free open-access application, 4 schools, SUNY Reconnect & F-1 USD 27,196 bank proof.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & governance', value: '4585 West Seneca Turnpike, Syracuse, NY (280-acre SUNY two-year campus)' },
      { label: 'Four academic schools', value: 'Technology/Engineering/Computing; Health/Wellness; Arts/Business; Liberal Arts' },
      { label: 'Semester tuition', value: 'USD 2,781 in-county; USD 5,562 out-of-county/out-of-state/international per semester' },
      { label: 'F-1 financial proof', value: 'SUNY International Financial Statement showing USD 27,196 (2025–26 total USD 27,788.73)' },
    ],
    sections: [
      {
        headingEn: 'Four academic schools, Box of Books pricing, and SUNY Reconnect adult pathways',
        bodyEn:
          'Located on a **280-acre campus** at **4585 West Seneca Turnpike, Syracuse, New York**, **Onondaga Community College (SUNY OCC)** is a two-year **State University of New York** college sponsored by Onondaga County that pairs flat-rate **Box of Books** textbook pricing with both direct-to-career certificates and two-year transfer associate degrees.\n\n- **Four academic schools:** **School of Technology, Engineering & Computing** (including Computer Science A.S., Cybersecurity A.S., Computer Information Systems A.A.S., Architectural Design Studies A.A.S., Construction Management A.A.S., and Advanced Manufacturing certificates), **School of Health, Wellness & Human Services**, **School of Arts, Communication, Business & Entrepreneurship** (Business Administration A.S., Business & Entrepreneurship A.A.S., Communication Studies A.A., Art A.A.S., Culinary Management A.A.S.), and **School of Liberal Arts & Sciences**.\n- **SUNY Reconnect for adult learners:** Eligible New York State residents aged **25–55** (at least 25 when classes begin and no older than 55 on January 1 of the enrollment year) enrolling in approved high-demand associate programs such as advanced manufacturing, nursing and health professions, and cybersecurity can access free associate degrees under **SUNY Reconnect**.',
        sourceUrls: [
          'https://www.sunyocc.edu/about-college',
          'https://www.sunyocc.edu/programs',
          'https://www.sunyocc.edu/freecc',
        ],
      },
      {
        headingEn: 'Free open-access admissions, tuition rates, financial aid, and F-1 international requirements',
        bodyEn:
          'OCC operates under **open-access admissions** with a **free online application** (**occadmissions@sunyocc.edu**). Domestic applicants submit official high school transcripts, a **GED**, or a homeschool Letter of Substantial Equivalency, activate **MyOCC**, and register with an academic advisor.\n\n- **Published tuition & aid:** OCC lists **USD 2,781 per semester** for in-county tuition and **USD 5,562 per semester** for out-of-county, out-of-state, and international students (excluding fees, books, and supplies). In 2024–25, **85%** of students received financial aid totaling over **USD 30 million** in federal/state aid (via annual **FAFSA** and **New York State TAP**) plus over **USD 1 million** in institutional scholarships (including OCC Foundation scholarships).\n- **International F-1 admissions:** Applicants requiring an **F-1 visa** submit the **International Student Application**, official high school transcripts and proof of graduation (with English translations if needed), official college transcripts (credential evaluation where required for non-U.S. coursework), passport copy, **MMR and meningococcal meningitis** immunization documentation, and the **SUNY International Student Financial Statement** with bank statements detailing **USD 27,196** (plus **USD 3,000** for a spouse and **USD 5,000** per dependent child). OCC’s published **2025–2026** international cost table totals **USD 27,788.73** (including **USD 11,124** annual tuition, **USD 10,400** double-occupancy room and 14-meal plan, **USD 350** one-time international fee, **USD 1,006.73** Fall and **USD 1,396** Spring/Summer health insurance).\n\nThis guide provides general educational guidance, not U.S. financial aid or F-1 immigration advice — confirm active tuition, SUNY Reconnect eligibility, and I-20 requirements directly on sunyocc.edu.',
        sourceUrls: [
          'https://www.sunyocc.edu/apply',
          'https://www.sunyocc.edu/paying-college',
          'https://www.sunyocc.edu/financial-aid',
          'https://www.sunyocc.edu/international-student-services/international-student-admission',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Onondaga Community College charge an application fee?',
        answerEn:
          'No. OCC states that applying for domestic open-access admission is free on sunyocc.edu, requiring high school transcripts, a GED, or a homeschool Letter of Substantial Equivalency; international F-1 applicants use the separate International Student Application.',
        sourceUrls: ['https://www.sunyocc.edu/apply'],
      },
      {
        questionEn: 'How much funding must F-1 international applicants document for SUNY OCC?',
        answerEn:
          'OCC’s International Student Admission page lists a SUNY International Student Financial Statement and original bank statements showing USD 27,196 (plus USD 3,000 for a spouse and USD 5,000 per child), alongside a 2025–2026 estimated cost table totaling USD 27,788.73; verify current year rates on sunyocc.edu.',
        sourceUrls: ['https://www.sunyocc.edu/international-student-services/international-student-admission'],
      },
    ],
    relatedExamSlugs: ['ged'],
    relatedCollegeSlugs: ['onondaga-community-college'],
    relatedGuideSlugs: [
      'syracuse-university-admission-guide',
      'suny-esf-admission-guide',
    ],
    sources: [
      { label: 'SUNY OCC — About the College (280-Acre Campus & Box of Books)', url: 'https://www.sunyocc.edu/about-college' },
      { label: 'SUNY OCC — Search Programs & Four Academic Schools', url: 'https://www.sunyocc.edu/programs' },
      { label: 'SUNY OCC — SUNY Reconnect Free Associate Degrees (Ages 25–55)', url: 'https://www.sunyocc.edu/freecc' },
      { label: 'SUNY OCC — How to Apply (Open Access, Free Application & GED)', url: 'https://www.sunyocc.edu/apply' },
      { label: 'SUNY OCC — Paying For College (Semester Tuition Rates)', url: 'https://www.sunyocc.edu/paying-college' },
      { label: 'SUNY OCC — Financial Aid (FAFSA, NYS TAP & Foundation Scholarships)', url: 'https://www.sunyocc.edu/financial-aid' },
      { label: 'SUNY OCC — International Student Admission & 2025–2026 Cost Table', url: 'https://www.sunyocc.edu/international-student-services/international-student-admission' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Onondaga Community College admission guide', 'SUNY OCC Syracuse tuition international'],
  },

  // ── 4. UTEP — El Paso, Texas, USA ─────────────────────────────────────────
  {
    slug: 'university-of-texas-at-el-paso-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'UTEP Admission Guide: ApplyTexas, Fees & Exam Rules',
    descriptionEn:
      'UTEP (El Paso, TX) admissions: 8 colleges, ApplyTexas (USD 0 domestic / USD 65 intl), TOEFL/PTE rules (no IELTS) & ScholarMine awards.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & scale', value: '500 W. University Ave., El Paso, TX (founded 1914; R1; 26,297 students Fall 2025)' },
      { label: 'Colleges & degrees', value: '8 colleges/schools; 169–170 degree programs (75 bachelor’s, 68 master’s, 26 doctoral)' },
      { label: 'Application & fees', value: 'ApplyTexas opens July 1 (year-round); USD 0 domestic / no essay; USD 65 international' },
      { label: 'Intl exam policy', value: 'SAT 1070, ACT 23, TOEFL iBT 61 (code 6829), PAA 1000, or PTE 44; IELTS not accepted' },
    ],
    sections: [
      {
        headingEn: 'Open-access R1 public research university across eight colleges and schools',
        bodyEn:
          'Opened on **September 23, 1914** as the Texas State School of Mines and Metallurgy on a **420-acre campus** at **500 W. University Ave., El Paso, Texas**, **The University of Texas at El Paso (UTEP)** is a Carnegie **R1** public research university enrolling **26,297 students** (Fall 2025) with **USD 162 million** in annual research expenditures and **169 degree programs** (**75 bachelor’s**, **68 master’s**, and **26 doctoral**).\n\n- **Eight colleges and schools:** **College of Education**, **Miguel A. Loya College of Engineering**, **College of Health Sciences**, **College of Liberal Arts**, **College of Nursing**, **College of Science**, **School of Pharmacy**, and **Woody L. Hunt College of Business**, alongside the **Graduate School** and **Extended University**.',
        sourceUrls: [
          'https://www.utep.edu/about/',
          'https://www.utep.edu/initiatives/at-a-glance/',
          'https://www.utep.edu/colleges-and-schools/',
        ],
      },
      {
        headingEn: 'ApplyTexas admissions, international test policy (no IELTS), graduate paths, and scholarships',
        bodyEn:
          'Undergraduate applicants apply via **ApplyTexas** (summer/fall opens **July 1**; applications accepted year-round) with **no domestic application fee** and **no essay requirement**.\n\n- **Domestic first-year checklist:** Official high school transcripts sent directly by the school (via Texas TREx where available) or GED transcripts/certificate, plus applicable **SAT (code 6829)**, **ACT (code 4223)**, or **TSI** scores (UTEP evaluates the strongest single test date and does not superscore).\n- **International undergraduate rules:** International applicants pay a **USD 65** application fee, send official transcripts directly from prior institutions (certified English translations required for languages other than English or Spanish), file the **Confirmation of Financial Resources**, and submit one approved entrance/English score: **SAT 1070** (minimum 480 Reading), **ACT 23** (minimum 19 English), **TOEFL iBT 61** or UTEP institutional paper-based **500** (code 6829), **PAA 1000**, or **PTE 44**. UTEP explicitly notes that it **does not accept IELTS** scores for admission.\n- **Graduate study & scholarships:** Graduate candidates explore Fast-Track credits, program timelines, and doctoral funding via the **Graduate School**. Undergraduate merit awards in **ScholarMine** include the **UTEP Excellence Scholarship** (**USD 8,000–USD 32,000** over four years, open to U.S. and international high school seniors, deadline **January 31**) and **UTEP Presidential Scholarship** (covers full cost of attendance after other grants and scholarships and includes living on campus at no cost, deadline **January 31**), alongside Texas/federal grants such as the **Paydirt Promise** and **TEXAS Grant**.\n\nThis guide provides general educational guidance, not U.S. financial aid or F-1 immigration advice — confirm active tuition, test exemptions, and scholarship deadlines directly on utep.edu.',
        sourceUrls: [
          'https://www.utep.edu/admissions/first-time-in-college/',
          'https://www.utep.edu/admissions/international-student/',
          'https://www.utep.edu/graduate/future-students/',
          'https://www.utep.edu/paying-for-college/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does UTEP accept IELTS scores for international undergraduate admission?',
        answerEn:
          'No. UTEP’s official International Admissions page explicitly states that UTEP does not accept IELTS scores for admission; accepted international entrance/English tests include TOEFL iBT (min 61), PTE (min 44), SAT (min 1070 with 480 Reading), ACT (min 23 with 19 English), or PAA (min 1000).',
        sourceUrls: ['https://www.utep.edu/admissions/international-student/'],
      },
      {
        questionEn: 'Can international applicants apply for UTEP Excellence and Presidential Scholarships?',
        answerEn:
          'Yes. UTEP’s Paying For College page lists both the UTEP Excellence Scholarship (USD 8,000–USD 32,000 over four years) and the UTEP Presidential Scholarship (covers full cost of attendance after other grants and scholarships and includes living on campus at no cost) as open to U.S. and international high school seniors via ScholarMine by January 31.',
        sourceUrls: ['https://www.utep.edu/paying-for-college/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ged', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-texas-at-el-paso'],
    relatedGuideSlugs: [
      'texas-tech-health-el-paso-admission-guide',
      'el-paso-community-college-admission-guide',
    ],
    sources: [
      { label: 'UTEP — About UTEP (1914 Founding & 420-Acre Campus)', url: 'https://www.utep.edu/about/' },
      { label: 'UTEP — At a Glance (26,297 Students, R1 & 169 Degree Programs)', url: 'https://www.utep.edu/initiatives/at-a-glance/' },
      { label: 'UTEP — Eight Colleges and Schools Directory', url: 'https://www.utep.edu/colleges-and-schools/' },
      { label: 'UTEP — Freshman Admissions (ApplyTexas, USD 0 Fee & SAT/ACT Codes)', url: 'https://www.utep.edu/admissions/first-time-in-college/' },
      { label: 'UTEP — International Undergraduate Admissions (USD 65 Fee & No-IELTS Rule)', url: 'https://www.utep.edu/admissions/international-student/' },
      { label: 'UTEP — Graduate School Future Students', url: 'https://www.utep.edu/graduate/future-students/' },
      { label: 'UTEP — Paying For College & ScholarMine Scholarships', url: 'https://www.utep.edu/paying-for-college/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['UTEP admission guide', 'University of Texas El Paso ApplyTexas TOEFL PTE'],
  },

  // ── 5. TTUHSC El Paso — El Paso, Texas, USA ───────────────────────────────
  {
    slug: 'texas-tech-health-el-paso-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'TTUHSC El Paso Admission Guide: MD, DMD, BSN & PhD',
    descriptionEn:
      'Texas Tech Health El Paso admissions: 4 schools (Medicine MCAT 509, Dental TMDSAS, 16-mo BSN & Biomedical Sciences MS/PhD windows).',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & governance', value: '130 Rick Francis St., El Paso, TX (est. 2013 in TTU System; SACSCOC accredited)' },
      { label: 'Scale & four schools', value: '1,151 students/residents & 333 faculty across Medicine, Dentistry, Nursing & GSBS' },
      { label: 'M.D. class profile', value: '2026 Foster SOM entering class: 138 spots from 5,213 applicants; avg MCAT 509, GPA 3.86' },
      { label: 'GSBS 2026–27 dates', value: 'M.S. & Post-Bac Cert: Sep 7, 2026–May 28, 2027; Ph.D.: Sep 7, 2026–Feb 26, 2027' },
    ],
    sections: [
      {
        headingEn: 'Four standalone health sciences schools in El Paso’s Borderplex',
        bodyEn:
          'Established in **2013** as an independent public university in the **Texas Tech University System** at **130 Rick Francis St., El Paso, Texas**, **Texas Tech University Health Sciences Center El Paso (TTUHSC El Paso)** is accredited by **SACSCOC** to award baccalaureate, master’s, and doctoral degrees and educates **1,151 students and medical residents** alongside **333 faculty** with **24,000 square feet** of simulation laboratory space.\n\n- **Four health sciences schools & degrees:** **Paul L. Foster School of Medicine** (**Doctor of Medicine — M.D.**, integrated organ-system clinical-presentation curriculum commended by the LCME, with pass/fail grading and Spanish language immersion), **Woody L. Hunt School of Dental Medicine** (**Doctor of Dental Medicine — D.M.D.** and Community Health Certificate, featuring first-semester patient care and required clinical Spanish), **Gayle Greve Hunt School of Nursing** (**16-month Accelerated B.S.N.**, **R.N. to B.S.N.**, **M.S.N. in Leadership**, and Post-Baccalaureate Nursing Leadership Certificate), and **L. Frederick Francis Graduate School of Biomedical Sciences** (**M.S. in Biomedical Sciences**, **Ph.D. in Biomedical Sciences**, and **Post-Baccalaureate Certificate in Biomedical Sciences**).',
        sourceUrls: [
          'https://ttuhscep.edu/about/index.aspx',
          'https://ttuhscep.edu/academics/index.aspx',
          'https://ttuhscep.edu/academics/degree-programs.aspx',
          'https://ttuhscep.edu/som/admissions/index.aspx',
          'https://ttuhscep.edu/sdm/index.aspx',
          'https://ttuhscep.edu/son/index.aspx',
          'https://ttuhscep.edu/gsbs/admissions/index.aspx',
        ],
      },
      {
        headingEn: 'School-by-school admission portals, 2026 M.D. profile, TMDSAS, and GSBS deadlines',
        bodyEn:
          'Because TTUHSC El Paso operates four professional health schools, applicants apply through the relevant centralized service or school admissions portal listed on **ttuhscep.edu**.\n\n- **Foster School of Medicine (M.D.):** Evaluates candidates holistically for clinical readiness and border-health commitment; the **2026 entering class** of **138** was drawn from **5,213 applicants** (**695** interviewed), with matriculants averaging a **509 MCAT** (range 500–522) and **3.86 GPA** (range 3.0–4.0). Joint **M.D./M.B.A.** and **M.D./M.P.H.** tracks and **JAMP** pathways are also listed.\n- **Hunt School of Dental Medicine (D.M.D.):** Participates in the **Texas Medical and Dental Schools Application Service (TMDSAS)** and applies holistic review across academic records, personal statements, recommendations, and interviews without relying exclusively on any single factor.\n- **Francis Graduate School of Biomedical Sciences (GSBS):** Published **2026–2027** application windows run **September 7, 2026 – May 28, 2027** for the **M.S. in Biomedical Sciences** and **Post-Baccalaureate Certificate**, and **September 7, 2026 – February 26, 2027** for the **Ph.D. in Biomedical Sciences** and **SABR** summer research program (**GSBSEP@ttep.edu**).\n- **Hunt School of Nursing:** Publishes separate prerequisite course checklists and application steps for its **16-month Accelerated B.S.N.**, **R.N. to B.S.N.**, and **M.S.N.** tracks.\n\nThis guide provides general educational guidance, not medical/dental licensure or immigration advice — confirm active prerequisites, tuition, residency rules, and TMDSAS timelines directly on ttuhscep.edu.',
        sourceUrls: [
          'https://ttuhscep.edu/academics/admissions-and-aid.aspx',
          'https://ttuhscep.edu/academics/degree-programs.aspx',
          'https://ttuhscep.edu/som/admissions/index.aspx',
          'https://ttuhscep.edu/sdm/admissions/index.aspx',
          'https://ttuhscep.edu/son/index.aspx',
          'https://ttuhscep.edu/gsbs/admissions/index.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What were the 2026 entering class MCAT and GPA averages at Foster School of Medicine?',
        answerEn:
          'TTUHSC El Paso’s Foster School of Medicine reports that its 2026 entering class of 138 students (selected from 5,213 applicants and 695 interviewees) had an average MCAT score of 509 (range 500–522) and an average GPA of 3.86.',
        sourceUrls: ['https://ttuhscep.edu/som/admissions/index.aspx'],
      },
      {
        questionEn: 'When are the application windows for TTUHSC El Paso’s Biomedical Sciences MS and PhD programs?',
        answerEn:
          'The Francis Graduate School of Biomedical Sciences lists September 7, 2026 – May 28, 2027 for its M.S. and Post-Baccalaureate Certificate programs, and September 7, 2026 – February 26, 2027 for its Ph.D. in Biomedical Sciences program.',
        sourceUrls: ['https://ttuhscep.edu/gsbs/admissions/index.aspx'],
      },
    ],
    relatedExamSlugs: ['mcat'],
    relatedCollegeSlugs: ['texas-tech-health-el-paso'],
    relatedGuideSlugs: [
      'university-of-texas-at-el-paso-admission-guide',
      'el-paso-community-college-admission-guide',
    ],
    sources: [
      { label: 'TTUHSC El Paso — About (2013 Establishment, Four Schools & SACSCOC)', url: 'https://ttuhscep.edu/about/index.aspx' },
      { label: 'TTUHSC El Paso — Academics Overview (1,151 Students & 333 Faculty)', url: 'https://ttuhscep.edu/academics/index.aspx' },
      { label: 'TTUHSC El Paso — Degree Programs Directory', url: 'https://ttuhscep.edu/academics/degree-programs.aspx' },
      { label: 'TTUHSC El Paso — Admissions and Aid Portal', url: 'https://ttuhscep.edu/academics/admissions-and-aid.aspx' },
      { label: 'TTUHSC El Paso — Foster School of Medicine Admissions (2026 Stats)', url: 'https://ttuhscep.edu/som/admissions/index.aspx' },
      { label: 'TTUHSC El Paso — Hunt School of Dental Medicine Overview', url: 'https://ttuhscep.edu/sdm/index.aspx' },
      { label: 'TTUHSC El Paso — Hunt School of Dental Medicine Admissions (TMDSAS)', url: 'https://ttuhscep.edu/sdm/admissions/index.aspx' },
      { label: 'TTUHSC El Paso — Hunt School of Nursing Overview (16-Month BSN)', url: 'https://ttuhscep.edu/son/index.aspx' },
      { label: 'TTUHSC El Paso — Francis GSBS Admissions Windows (2026–2027)', url: 'https://ttuhscep.edu/gsbs/admissions/index.aspx' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['TTUHSC El Paso admission guide', 'Foster School of Medicine MCAT Hunt Dental Nursing'],
  },

  // ── 6. El Paso Community College — El Paso, Texas, USA ────────────────────
  {
    slug: 'el-paso-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'EPCC Admission Guide: ApplyTexas, Health & F-1/F-3',
    descriptionEn:
      'El Paso Community College (EPCC): 130+ programs, ApplyTexas checklist (FAFSA 010387), USD 25 international SEVIS fee, TOEFL 45 & NACES.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campuses & scale', value: 'Five El Paso County campuses; ~29,000 students/semester; 80,000+ graduates' },
      { label: 'Academic catalogue', value: '130+ academic programs & 350+ continuing education courses; 8-week & flexible tracks' },
      { label: 'Domestic onboarding', value: 'ApplyTexas, FAFSA code 010387, transcripts/GED, meningitis vaccine (<22) & placement' },
      { label: 'International F-1/F-3', value: 'USD 25 SEVIS I-20 fee, TOEFL 45 iBT / 450 PBT / 133 CBT & NACES transcript evaluation' },
    ],
    sections: [
      {
        headingEn: 'Five El Paso County campuses, flexible scheduling, and competitive Health Programs',
        bodyEn:
          'Operating **five campuses** across El Paso County, Texas, **El Paso Community College (EPCC)** has grown from an initial enrollment of 901 students to an average of **29,000 students per semester** and more than **80,000 graduates**, offering more than **130 academic programs** and more than **350 personal enrichment and continuing education courses**.\n\n- **Flexible study formats:** EPCC offers **8-Week College**, **Texas Course Sharing**, **Tejano Flex Learning**, and alternative credit options alongside transfer and career-technical credentials.\n- **Health Programs note:** While general college admission is accessible, EPCC specifies that acceptance into designated **Health Programs** is determined by individual academic performance based on a **competitive ranking** under Health Programs Admissions.',
        sourceUrls: [
          'https://www.epcc.edu/About',
          'https://www.epcc.edu/About/history',
          'https://www.epcc.edu/Admissions',
        ],
      },
      {
        headingEn: 'ApplyTexas enrollment checklist, tuition payment plans, and F-1 / F-3 international steps',
        bodyEn:
          'Domestic new students follow EPCC’s step-by-step **Enrollment Checklist**: submit an online **ApplyTexas** application (allow five business days in non-peak periods), file the **FAFSA** using EPCC school code **010387**, send official high school, **GED**, or college transcripts directly from prior institutions, provide proof of **bacterial meningitis vaccination** within the prior five years if under age **22**, complete reading, writing, and math **placement testing**, meet an advisor, register via **Self Service Banner**, and attend **New Student Orientation**.\n\n- **Tuition & installment plans:** Tuition rates follow Texas Higher Education Coordinating Board residency classifications (residents of **Doña Ana** or **Otero** counties in New Mexico may qualify for in-district tuition). Online **Installment Payment Plans** prior to the first day of class split fall/spring balances into one-half at registration plus two equal quarters in weeks six and eleven (**USD 25** late fee per missed due date; **USD 50** administrative fee if unpaid by semester end).\n- **International F-1 & F-3 Border Commuter rules:** International students applying for a **SEVIS I-20** submit an EPCC Admissions Application, valid passport, **USD 25** admission fee, official transcripts (a **NACES** translation for high school transcripts not in English or Spanish, and a **NACES course-by-course evaluation** for all foreign post-secondary transcripts, including those in English or Spanish), a Financial Responsibility Statement with bank statement (for full-time F-1 residence in the U.S.), and English proficiency proof (**TOEFL 45 iBT**, **450 paper-based**, or **133 computerized**, U.S. high school graduation, 12 U.S. college credits at 2.0+ GPA, or completion of EPCC’s English Language Program). Mexican residents commuting daily may enroll part-time under **F-3 Border Commuter** status.\n\nThis guide provides general educational guidance, not U.S. financial aid or F-1/F-3 immigration advice — confirm active tuition rates, Health Program rankings, and SEVIS deadlines directly on epcc.edu.',
        sourceUrls: [
          'https://www.epcc.edu/Admissions/enrollment-checklist',
          'https://www.epcc.edu/Admissions/Tuition',
          'https://www.epcc.edu/Admissions/international-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What TOEFL score and transcript evaluation does EPCC require for international students?',
        answerEn:
          'EPCC accepts a minimum TOEFL score of 45 (iBT), 450 (paper-based), or 133 (computerized) or completion of EPCC’s English Language Program, alongside a USD 25 admission fee and a NACES course-by-course evaluation for all foreign college transcripts (including English and Spanish records).',
        sourceUrls: ['https://www.epcc.edu/Admissions/international-students'],
      },
      {
        questionEn: 'What is EPCC’s FAFSA school code and domestic application platform?',
        answerEn:
          'Domestic students apply online through ApplyTexas and use FAFSA school code 010387, then submit official high school, GED, or college transcripts, bacterial meningitis proof (if under 22), and placement tests before New Student Orientation.',
        sourceUrls: ['https://www.epcc.edu/Admissions/enrollment-checklist'],
      },
    ],
    relatedExamSlugs: ['ged', 'toefl'],
    relatedCollegeSlugs: ['el-paso-community-college'],
    relatedGuideSlugs: [
      'university-of-texas-at-el-paso-admission-guide',
      'texas-tech-health-el-paso-admission-guide',
    ],
    sources: [
      { label: 'EPCC — About (130+ Academic Programs & Five Campuses)', url: 'https://www.epcc.edu/About' },
      { label: 'EPCC — Historical Timeline (~29,000 Semester Enrollment)', url: 'https://www.epcc.edu/About/history' },
      { label: 'EPCC — Admissions & Aid (Competitive Health Programs & Flexible Options)', url: 'https://www.epcc.edu/Admissions' },
      { label: 'EPCC — Enrollment Checklist (ApplyTexas, GED & FAFSA 010387)', url: 'https://www.epcc.edu/Admissions/enrollment-checklist' },
      { label: 'EPCC — Tuition & Fees (Installment Plan & New Mexico County Exemption)', url: 'https://www.epcc.edu/Admissions/Tuition' },
      { label: 'EPCC — International Students (F-1/F-3 SEVIS, USD 25, TOEFL 45 & NACES)', url: 'https://www.epcc.edu/Admissions/international-students' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['El Paso Community College admission guide', 'EPCC ApplyTexas F-1 F-3 TOEFL NACES'],
  },

  // ── 7. University of Stuttgart — Stuttgart, Germany ───────────────────────
  {
    slug: 'university-of-stuttgart-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Stuttgart Admission Guide: C@MPUS & M.Sc.',
    descriptionEn:
      'University of Stuttgart (TU9) admissions: 10 faculties, ~160 programs, English M.Sc. options, C@MPUS portal & GRADUS doctoral steps.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & heritage', value: 'Stuttgart city center & Vaihingen campuses (founded 1829; university 1967; TU9)' },
      { label: 'Academic structure', value: '10 faculties, ~150 institutes, nearly 26,000 students & ~160 Bachelor/Master programs' },
      { label: 'Application portal', value: '100% online via C@MPUS for all nationalities; doctoral registration via C@MPUS + GRADUS' },
      { label: 'English Master’s', value: 'M.Sc. tracks include Computer Science, Electrical Eng., COMMAS, WASTE & Chemical Sciences' },
    ],
    sections: [
      {
        headingEn: 'Ten faculties, TU9 engineering core, and ~160 Bachelor’s and Master’s programs',
        bodyEn:
          'Founded in **1829** (achieving university status in **1967**) and a member of Germany’s **TU9** alliance of leading Universities of Technology, the **University of Stuttgart** operates two campuses (**city center** and **Vaihingen**) with over **5,600 employees** and nearly **26,000 students** across **10 faculties**, around **150 institutes**, and roughly **160 Bachelor’s and Master’s study programs**.\n\n- **Ten faculties:** **Faculty 1 – Architecture and Urban Planning**, **Faculty 2 – Civil and Environmental Engineering**, **Faculty 3 – Chemistry and Materials Science**, **Faculty 4 – Energy-, Process- and Bio-Engineering**, **Faculty 5 – Computer Science, Electrical Engineering and Information Technology**, **Faculty 6 – Aerospace Engineering and Geodesy**, **Faculty 7 – Engineering Design, Production Engineering and Automotive Engineering**, **Faculty 8 – Mathematics and Physics**, **Faculty 9 – Humanities**, and **Faculty 10 – Management, Economics and Social Sciences**.\n- **English-taught Master’s degrees:** Alongside German-taught Bachelor’s and Master’s programs, English-taught **M.Sc.** offerings listed on uni-stuttgart.de include **Air Quality Control, Solid Waste and Waste Water Process Engineering (WASTE)**, **Chemical Sciences**, **Computational Linguistics**, **Computational Mechanics of Materials and Structures (COMMAS)**, **Computer Science**, and **Electrical Engineering**.',
        sourceUrls: [
          'https://www.uni-stuttgart.de/en/university/profile/',
          'https://www.uni-stuttgart.de/en/study/',
          'https://www.uni-stuttgart.de/en/university/faculties-institutes/',
          'https://www.uni-stuttgart.de/en/study/study-programs/',
          'https://www.uni-stuttgart.de/en/study/master-programs/',
        ],
      },
      {
        headingEn: 'Three-step C@MPUS online application, enrollment, and GRADUS doctoral registration',
        bodyEn:
          'All prospective Bachelor’s and Master’s applicants—regardless of nationality, prior credential, or study program—apply entirely online via the **C@MPUS** campus-management portal.\n\n- **C@MPUS 3-step workflow:** (1) Create a **C@MPUS basis account**, complete the form, upload required PDF documents (including digital copies of secondary diplomas), confirm accuracy, and submit before the program deadline; (2) upon email offer, accept the study place in C@MPUS, upload enrollment documents, pay required semester fees/charges, and ensure your health insurance provider sends electronic notification; (3) activate the new student account within two months to download study certifications and receive the **ECUS** student ID card by mail.\n- **Doctoral candidates (GRADUS):** Under the Baden-Württemberg Higher Education Act (**LHG**), all doctoral candidates must register in **C@MPUS**, submit a signed agreement on doctoral studies (with work plan, CV, certified degree transcripts, and Formal Equivalence of Foreign Degrees where applicable; applicants from China include **CDGDC** and **CHSI** English verification reports) to the **Graduate Academy (GRADUS)**, and complete enrollment after acceptance.\n\nThis guide provides general educational guidance, not German visa or Baden-Württemberg tuition advice — confirm active deadlines, non-EU tuition rules, language certificates, and residence permit steps directly on uni-stuttgart.de.',
        sourceUrls: [
          'https://www.uni-stuttgart.de/en/study/application/',
          'https://www.uni-stuttgart.de/en/study/application/online/',
          'https://www.uni-stuttgart.de/en/study/international/',
          'https://www.uni-stuttgart.de/en/research/early-career-researchers/doctoral-degree-studies/enrollment/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do international students apply to the University of Stuttgart?',
        answerEn:
          'All prospective Bachelor’s and Master’s students—domestic and international—submit their applications entirely online via the C@MPUS campus-management portal by uploading PDF documents, accepting an offer online, paying semester charges, and confirming health insurance.',
        sourceUrls: ['https://www.uni-stuttgart.de/en/study/application/online/'],
      },
      {
        questionEn: 'Does the University of Stuttgart offer English-taught Master’s degrees?',
        answerEn:
          'Yes. Its Master’s directory lists English-taught M.Sc. programs including Computer Science, Electrical Engineering, Chemical Sciences, Computational Linguistics, COMMAS, and Air Quality Control (WASTE); check individual program entry rules on uni-stuttgart.de.',
        sourceUrls: ['https://www.uni-stuttgart.de/en/study/master-programs/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-stuttgart'],
    relatedGuideSlugs: [
      'university-of-hohenheim-admission-guide',
      'hft-stuttgart-admission-guide',
    ],
    sources: [
      { label: 'University of Stuttgart — Profile (1829 Founding, 1967 & TU9)', url: 'https://www.uni-stuttgart.de/en/university/profile/' },
      { label: 'University of Stuttgart — Studying Overview (Two Campuses)', url: 'https://www.uni-stuttgart.de/en/study/' },
      { label: 'University of Stuttgart — Ten Faculties & ~150 Institutes', url: 'https://www.uni-stuttgart.de/en/university/faculties-institutes/' },
      { label: 'University of Stuttgart — ~160 Study Programs Directory', url: 'https://www.uni-stuttgart.de/en/study/study-programs/' },
      { label: 'University of Stuttgart — Master’s Programs (German & English)', url: 'https://www.uni-stuttgart.de/en/study/master-programs/' },
      { label: 'University of Stuttgart — Applying and Enrolling Overview', url: 'https://www.uni-stuttgart.de/en/study/application/' },
      { label: 'University of Stuttgart — C@MPUS Online Application 3-Step Guide', url: 'https://www.uni-stuttgart.de/en/study/application/online/' },
      { label: 'University of Stuttgart — International Applicants & Office Hours', url: 'https://www.uni-stuttgart.de/en/study/international/' },
      { label: 'University of Stuttgart — Doctoral Registration & GRADUS', url: 'https://www.uni-stuttgart.de/en/research/early-career-researchers/doctoral-degree-studies/enrollment/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['University of Stuttgart admission guide', 'Stuttgart C@MPUS English Master TU9'],
  },

  // ── 8. University of Hohenheim — Stuttgart, Germany ───────────────────────
  {
    slug: 'university-of-hohenheim-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Hohenheim Admission Guide: HohCampus',
    descriptionEn:
      'University of Hohenheim (Stuttgart) admissions: 3 faculties, 40+ degrees, English M.Sc. options, HohCampus & 2027/28 deadlines.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & heritage', value: 'Schloss Hohenheim 1, 70599 Stuttgart (founded 1818 by King William I of Württemberg)' },
      { label: 'Three faculties', value: 'Agricultural Sciences; Natural Sciences; Business, Economics & Social Sciences (40+ degrees)' },
      { label: 'Application portal', value: 'HohCampus portal for German Abitur, EU, and non-EU Bachelor’s & Master’s applicants' },
      { label: 'Key 2027/28 dates', value: 'Non-EU M.Sc. opens Nov 16, 2026 (Jan 15 Env. Sci.; Mar 15 Agri/Crop/Earth); most B.Sc. Jul 15' },
    ],
    sections: [
      {
        headingEn: 'Three faculties and English-taught Master’s degrees in agriculture, life sciences, and economics',
        bodyEn:
          'Started in **1818** by King William I of Württemberg at **Schloss Hohenheim 1, 70599 Stuttgart**, the **University of Hohenheim** offers more than **40 Bachelor’s, Master’s, and doctoral programs** organised into **three faculties**.\n\n- **Faculty of Agricultural Sciences:** Undergraduate **B.Sc.** degrees (Agricultural Sciences, Agricultural Biology, Biobased Products and Bioenergy, Sustainable Agriculture and Food Systems) and an extensive suite of **English-taught M.Sc. programs**, including Agricultural Science majors (Advisory & Innovation Services, Agricultural Economics, Animal Science, Transformation Management), **Agricultural Sciences in the Tropics and Subtropics**, **Bioeconomy**, **Crop Sciences**, **Environmental Protection and Agricultural Food Production**, **Environmental Science – Soil, Water and Biodiversity**, **Landscape Ecology**, and **Organic Agriculture and Food Systems** (alongside German-taught M.Sc. tracks).\n- **Faculty of Natural Sciences:** Focuses on biology, nutritional sciences, food chemistry, and food biotechnology, including **English-taught M.Sc.** programs in **Earth and Climate System Science**, **Biotechnology**, **Food Science and Technology**, **Food Systems**, and **Bioeconomy**.\n- **Faculty of Business, Economics and Social Sciences:** Combines business, economics, social sciences, and legal dimensions across **Digital Business Management**, **Communication Science**, **Information Systems**, **Sustainability & Change**, **Business Administration and Economics**, **Economics with Data Science**, **Master’s in Finance**, **International Business and Economics**, and **Management**.',
        sourceUrls: [
          'https://www.uni-hohenheim.de/en/history',
          'https://www.uni-hohenheim.de/en/faculties-institutes',
          'https://www.uni-hohenheim.de/en/studyoffers',
        ],
      },
      {
        headingEn: 'HohCampus application workflow and Summer 2027 / Winter 2027–28 deadlines',
        bodyEn:
          'Applicants holding a German **Abitur**, an EU university entrance qualification, or a recognised non-EU credential apply and track admission letters online via the **HohCampus** application portal (the **Office of International Affairs** supports international degree-seeking, exchange, free-mover, and doctoral candidates).\n\n- **Summer semester 2027:** Applications open from **mid-December 2026** for first-semester Agricultural Sciences, Horticultural Sciences, and Biobased Products and Bioenergy B.Sc. tracks and Agricultural Sciences, Agribusiness, and Sustainable Biobased Technology M.Sc. tracks; published Summer 2027 **March 15** deadline rows cover those B.Sc. tracks plus Agricultural Sciences M.Sc. and Sustainable Biobased Technology M.Sc. (confirm active Agribusiness M.Sc. Summer deadline directly on uni-hohenheim.de; higher subject-related semesters in other programs close **January 15**; semester starts **April 1, 2027**, lectures **April 5, 2027**).\n- **Winter semester 2027/28:** Applications for **non-EU citizens** open **November 16, 2026** for **Environmental Science – Soil, Water and Biodiversity, M.Sc.** (deadline **January 15** for non-EU/EEA citizens; **April 15** for EU/EEA) and for English-taught Master’s degrees in **Agricultural Sciences** (Advisory & Innovation Services, Agricultural Economics, Animal Science, Transformation Management), **Agricultural Sciences in the Tropics and Subtropics**, **Crop Sciences**, **Environmental Protection and Agricultural Food Production**, **Landscape Ecology**, **Organic Agriculture and Food Systems**, and **Earth and Climate System Science** (deadline **March 15** for non-EU/EEA citizens). Most Winter Bachelor’s tracks open from **mid-May 2027** and close **July 15** (**September 30** for Agricultural Biology, Agricultural Sciences, and Biobased Products and Bioenergy; non-EU applicants for Sustainable Agriculture and Food Systems B.Sc. close **March 15**). Enrollment deadlines are specified individually in each admission letter, and student ID cards dispatch within three weeks of document/fee completion.\n\nThis guide provides general educational guidance, not German immigration or Baden-Württemberg tuition advice — confirm active semester fees, non-EU tuition rules, and program prerequisites directly on uni-hohenheim.de.',
        sourceUrls: [
          'https://www.uni-hohenheim.de/en/studyoffers',
          'https://www.uni-hohenheim.de/en/international-applicants',
          'https://www.uni-hohenheim.de/en/cost-funding',
          'https://dein-studium.uni-hohenheim.de/en/applying-and-enrolling/applying',
          'https://dein-studium.uni-hohenheim.de/en/applying-and-enrolling/application-deadlines',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When do Winter 2027/28 applications open for non-EU Master’s applicants at Hohenheim?',
        answerEn:
          'Non-EU applications open from November 16, 2026 on HohCampus for Environmental Science – Soil, Water and Biodiversity, M.Sc. (non-EU/EEA deadline January 15) and for English-taught Master’s tracks in Agricultural Sciences majors, Tropics & Subtropics, Crop Sciences, Environmental Protection & Agricultural Food Production, Landscape Ecology, Organic Agriculture, and Earth & Climate System Science (non-EU/EEA deadline March 15).',
        sourceUrls: [
          'https://www.uni-hohenheim.de/en/studyoffers',
          'https://dein-studium.uni-hohenheim.de/en/applying-and-enrolling/application-deadlines',
        ],
      },
      {
        questionEn: 'Which three faculties make up the University of Hohenheim?',
        answerEn:
          'The University of Hohenheim is organised into the Faculty of Agricultural Sciences, the Faculty of Natural Sciences, and the Faculty of Business, Economics and Social Sciences, offering more than 40 Bachelor’s, Master’s, and doctoral programs.',
        sourceUrls: [
          'https://www.uni-hohenheim.de/en/faculties-institutes',
          'https://www.uni-hohenheim.de/en/studyoffers',
        ],
      },
    ],
    relatedExamSlugs: ['german-abitur'],
    relatedCollegeSlugs: ['university-of-hohenheim'],
    relatedGuideSlugs: [
      'university-of-stuttgart-admission-guide',
      'hft-stuttgart-admission-guide',
    ],
    sources: [
      { label: 'University of Hohenheim — History (Founded 1818)', url: 'https://www.uni-hohenheim.de/en/history' },
      { label: 'University of Hohenheim — Three Faculties & Institutes', url: 'https://www.uni-hohenheim.de/en/faculties-institutes' },
      { label: 'University of Hohenheim — Range of 40+ Degree Programs', url: 'https://www.uni-hohenheim.de/en/studyoffers' },
      { label: 'University of Hohenheim — International Applicants Overview', url: 'https://www.uni-hohenheim.de/en/international-applicants' },
      { label: 'University of Hohenheim — Costs & Financing Overview', url: 'https://www.uni-hohenheim.de/en/cost-funding' },
      { label: 'University of Hohenheim — Applying via HohCampus & Abitur', url: 'https://dein-studium.uni-hohenheim.de/en/applying-and-enrolling/applying' },
      { label: 'University of Hohenheim — Summer 2027 & Winter 2027/28 Deadlines', url: 'https://dein-studium.uni-hohenheim.de/en/applying-and-enrolling/application-deadlines' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['University of Hohenheim admission guide', 'Hohenheim HohCampus deadlines English Master'],
  },

  // ── 9. HFT Stuttgart — Stuttgart, Germany ─────────────────────────────────
  {
    slug: 'hft-stuttgart-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'HFT Stuttgart Admission Guide: Hochschulstart & Fees',
    descriptionEn:
      'HFT Stuttgart admissions: 3 applied sciences faculties, Hochschulstart.de, Studienkolleg Konstanz, TestDaF 4.0 & EUR 1,500 non-EU fee.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & heritage', value: 'Schellingstr. 24, central Stuttgart (founded 1832; UAS 1971; ~4,000 students)' },
      { label: 'Three faculties', value: 'Architecture & Design; Civil Eng./Building Physics/Business; Geomatics/CS/Math' },
      { label: 'Domestic route', value: 'Hochschulstart.de + HFT campus portal (up to 3 apps; Summer 2027: Nov 4–Jan 15)' },
      { label: 'International rules', value: 'Studienkolleg Konstanz recognition, DSH-2/TestDaF 4.0 & EUR 1,500 non-EU tuition' },
    ],
    sections: [
      {
        headingEn: 'Practice-oriented applied sciences across three central Stuttgart faculties',
        bodyEn:
          'Founded in **1832** as a winter school for building craftsmen, converted into a University of Applied Sciences (**HAW**) in **1971**, and transitioned to the Bologna Bachelor–Master system in **2005**, **Stuttgart University of Applied Sciences (HFT Stuttgart)** enrols around **4,000 students** with **125 professors**, **390 lecturers**, about **100 researchers**, and **75 partner universities worldwide** across **36 Bachelor’s and Master’s degree programs**.\n\n- **Three faculties:** **Faculty A – Faculty of Architecture and Design** (Breitscheidstraße 5; creative, technical, ecological, and urban planning of buildings and cities), **Faculty B – Faculty of Civil Engineering, Building Physics and Business Management** (Schellingstr. 24; Civil Engineering, Building Physics, and Business Management / **Stuttgart Business School**), and **Faculty C – Faculty of Geomatics, Computer Science and Mathematics** (Surveying and Geoinformatics, Computer Science and Information Logistics, and Applied Mathematics, with Master’s degrees offered in English and German).',
        sourceUrls: [
          'https://www.hft-stuttgart.com/hft/about-us/our-mission',
          'https://www.hft-stuttgart.com/hft/about-us/history',
          'https://www.hft-stuttgart.com/hft/faculties',
        ],
      },
      {
        headingEn: 'Hochschulstart.de application steps, Studienkolleg Konstanz, TestDaF, and EUR 1,500 non-EU fee',
        bodyEn:
          'All Bachelor’s places at HFT Stuttgart are allocated via the centralized dialogue-oriented service procedure: applicants first register on **Hochschulstart.de** and then apply through the **HFT Stuttgart campus portal** (up to **three parallel** Bachelor’s or Master’s applications). For **Summer semester 2027**, the published Bachelor’s and German-language Master’s window runs **November 4 – January 15** (English-language and continuing education Master’s programs manage direct deadlines; Master Environmental Protection is administered via HfWU).\n\n- **International credential recognition & languages:** International degree-seeking applicants with foreign qualifications obtain certificate recognition from **Studienkolleg Konstanz** (non-EU school-leaving holders may require a **Feststellungsprüfung**), though designated English-language Master’s programs handle recognition internally without Studienkolleg Konstanz. German-taught programs accept **DSH-2 or DSH-3**, **TestDaF (average 4.0)**, or **DSD Level II**; English-taught Master’s programs require English proficiency instead of German.\n- **International non-EU tuition fee:** HFT Stuttgart discloses **tuition fees of EUR 1,500** for international students from outside the EU (confirm per-semester billing, regular semester charges, and exemptions directly on hft-stuttgart.com). The **International Office** coordinates incoming and outgoing exchanges across Europe, the Americas, Asia, Africa, and Oceania.\n\nThis guide provides general educational guidance, not German visa or Baden-Württemberg fee-exemption advice — confirm active deadlines, Studienkolleg rules, and tuition exemptions directly on hft-stuttgart.com.',
        sourceUrls: [
          'https://www.hft-stuttgart.com/studies/application',
          'https://www.hft-stuttgart.com/studies/students-from-abroad',
          'https://www.hft-stuttgart.com/studies/international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do all international applicants to HFT Stuttgart need Studienkolleg Konstanz recognition?',
        answerEn:
          'Foreign certificate recognition through Studienkolleg Konstanz is compulsory for all Bachelor’s programs, whereas designated English-language Master’s programs recognise foreign degrees directly without Studienkolleg Konstanz; verify your target Master’s status on hft-stuttgart.com.',
        sourceUrls: ['https://www.hft-stuttgart.com/studies/students-from-abroad'],
      },
      {
        questionEn: 'What German language tests and non-EU tuition fee does HFT Stuttgart publish?',
        answerEn:
          'For German-taught degrees, HFT Stuttgart recognises DSH-2/DSH-3, TestDaF (average 4.0), and DSD Level II, and discloses tuition fees of EUR 1,500 for international students outside the EU (English-language Master’s programs require English proof instead of German; confirm per-semester billing and exemptions on hft-stuttgart.com).',
        sourceUrls: ['https://www.hft-stuttgart.com/studies/students-from-abroad'],
      },
    ],
    relatedExamSlugs: ['testdaf'],
    relatedCollegeSlugs: ['hft-stuttgart'],
    relatedGuideSlugs: [
      'university-of-stuttgart-admission-guide',
      'university-of-hohenheim-admission-guide',
    ],
    sources: [
      { label: 'HFT Stuttgart — Mission & Facts (4,000 Students & 36 Programs)', url: 'https://www.hft-stuttgart.com/hft/about-us/our-mission' },
      { label: 'HFT Stuttgart — History (1832 Founding & 1971 UAS)', url: 'https://www.hft-stuttgart.com/hft/about-us/history' },
      { label: 'HFT Stuttgart — Three Faculties Directory', url: 'https://www.hft-stuttgart.com/hft/faculties' },
      { label: 'HFT Stuttgart — Application Steps, Hochschulstart.de & Summer 2027', url: 'https://www.hft-stuttgart.com/studies/application' },
      { label: 'HFT Stuttgart — Prospective Students from Abroad (TestDaF & EUR 1,500)', url: 'https://www.hft-stuttgart.com/studies/students-from-abroad' },
      { label: 'HFT Stuttgart — International Office Overview', url: 'https://www.hft-stuttgart.com/studies/international' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['HFT Stuttgart admission guide', 'Stuttgart University of Applied Sciences TestDaF Hochschulstart'],
  },

  // ── 10. Kumamoto University — Kumamoto, Japan ─────────────────────────────
  {
    slug: 'kumamoto-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Kumamoto University Admission Guide: Faculties & Grad',
    descriptionEn:
      'Kumamoto University (Japan) overview: 10,000 students, 9 undergraduate faculties/schools, 6 graduate schools (GSST, Medical, Health, GSSCS).',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & scale', value: '2-39-1 Kurokami, Chuo-ku, Kumamoto (10,000 students; ~470 intl from 47 countries)' },
      { label: 'Undergraduate units', value: '9 units: Letters, Education, Law, Science, Medicine, Pharmacy, Eng., Informatics & Social Innovation' },
      { label: 'Graduate schools', value: '6 graduate schools: Education, GSSCS, GSST, Medical, Health & Pharmaceutical Sciences' },
      { label: 'Global graduate options', value: 'GSST Global Joint Education Center (GJEC) & GSSCS–UMass Boston Conflict Resolution JDP' },
    ],
    sections: [
      {
        headingEn: 'Nine undergraduate faculties and schools at a comprehensive public research university in Kumamoto',
        bodyEn:
          'Located at **2-39-1 Kurokami, Chuo-ku, Kumamoto, Japan**, **Kumamoto University** enrols **10,000 students** across undergraduate and graduate levels, including approximately **470 international students from 47 countries**.\n\n- **Undergraduate faculties and schools:** **Faculty of Letters**, **Faculty of Education**, **Faculty of Law**, **Faculty of Science**, **School of Medicine**, **School of Pharmacy**, **Faculty of Engineering**, **School of Informatics**, and **School of Social Innovation**.\n- **Research faculties supporting graduate instruction:** Faculty of Humanities and Social Sciences, Faculty of Advanced Science and Technology, and Faculty of Life Sciences (established in 2010), alongside affiliated institutes including the Institute of Molecular Embryology and Genetics (**IMEG**) and Institute of Resource Development and Analysis (**IRDA**).',
        sourceUrls: [
          'https://ewww.kumamoto-u.ac.jp/en/prospective/',
          'https://ewww.kumamoto-u.ac.jp/en/faculties/',
          'https://ewww.kumamoto-u.ac.jp/en/faculties/pharmaceutical/',
        ],
      },
      {
        headingEn: 'Six graduate schools, intake structures, and international pathways',
        bodyEn:
          'Graduate admissions and program structures at Kumamoto University are governed directly by each of its **six graduate schools**.\n\n- **Graduate School of Science and Technology (GSST):** Organised into **five Master’s departments** (Science; Civil and Environmental Engineering and Architecture; Mechanical and Mathematical Engineering; Computer Science and Electrical Engineering; Materials Science and Applied Chemistry) and **two Doctoral departments** (Science; Advanced Industrial Science), supported by the **Global Joint Education Center for Science and Technology (GJEC)**.\n- **Graduate School of Social and Cultural Sciences (GSSCS):** Open to working professionals and overseas students across **five Master’s divisions**—including the **Joint Degree Program in Conflict Resolution with University of Massachusetts Boston** (established April 2021)—and **three Doctoral divisions**.\n- **Medical, Health, Pharmaceutical & Education graduate schools:** The **Graduate School of Medical Sciences** runs a two-year Master’s (20 students/year), four-year Doctoral course (88 students/year), and MD/PhD **Shibasaburo Program**; the **Graduate School of Health Sciences** trains Nursing, Radiological Sciences, and Medical Laboratory Sciences specialists (two-year Master’s, 24 seats/year; three-year Doctoral, 6 seats/year); the **Graduate School of Pharmaceutical Sciences** combines drug discovery and translational biomedical training; and the professional **Graduate School of Education** awards the Master of Education across three teaching tracks.\n\nThis guide provides general educational guidance, not Japanese visa or MEXT scholarship advice — confirm active application guidelines, language requirements, and tuition fees directly on ewww.kumamoto-u.ac.jp.',
        sourceUrls: [
          'https://ewww.kumamoto-u.ac.jp/en/faculties/graduate_science/',
          'https://ewww.kumamoto-u.ac.jp/en/faculties/social/',
          'https://ewww.kumamoto-u.ac.jp/en/faculties/medical/',
          'https://ewww.kumamoto-u.ac.jp/en/faculties/health/',
          'https://ewww.kumamoto-u.ac.jp/en/faculties/graduate_education/',
          'https://ewww.kumamoto-u.ac.jp/en/faculties/pharmaceutical/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What departments does Kumamoto University’s Graduate School of Science and Technology (GSST) cover?',
        answerEn:
          'GSST comprises five Master’s departments (Science, Civil & Environmental Engineering & Architecture, Mechanical & Mathematical Engineering, Computer Science & Electrical Engineering, and Materials Science & Applied Chemistry) and two Doctoral departments, paired with the Global Joint Education Center (GJEC).',
        sourceUrls: ['https://ewww.kumamoto-u.ac.jp/en/faculties/graduate_science/'],
      },
      {
        questionEn: 'Are Kumamoto University’s Social and Cultural Sciences graduate programs open to overseas students?',
        answerEn:
          'Yes. GSSCS states that both its Master’s (five divisions including a Joint Degree Program in Conflict Resolution with UMass Boston) and Doctoral programs are open to working professionals and overseas students; verify current entry dates on kumamoto-u.ac.jp.',
        sourceUrls: ['https://ewww.kumamoto-u.ac.jp/en/faculties/social/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['kumamoto-university'],
    relatedGuideSlugs: [
      'prefectural-university-of-kumamoto-admission-guide',
      'sojo-university-admission-guide',
    ],
    sources: [
      { label: 'Kumamoto University — Prospective Students (10,000 Students & ~470 Intl)', url: 'https://ewww.kumamoto-u.ac.jp/en/prospective/' },
      { label: 'Kumamoto University — Faculties and Graduate Schools Directory', url: 'https://ewww.kumamoto-u.ac.jp/en/faculties/' },
      { label: 'Kumamoto University — Graduate School of Science and Technology (GSST)', url: 'https://ewww.kumamoto-u.ac.jp/en/faculties/graduate_science/' },
      { label: 'Kumamoto University — Graduate School of Social and Cultural Sciences', url: 'https://ewww.kumamoto-u.ac.jp/en/faculties/social/' },
      { label: 'Kumamoto University — Graduate School of Medical Sciences', url: 'https://ewww.kumamoto-u.ac.jp/en/faculties/medical/' },
      { label: 'Kumamoto University — Graduate School of Health Sciences', url: 'https://ewww.kumamoto-u.ac.jp/en/faculties/health/' },
      { label: 'Kumamoto University — Graduate School of Pharmaceutical Sciences', url: 'https://ewww.kumamoto-u.ac.jp/en/faculties/pharmaceutical/' },
      { label: 'Kumamoto University — Graduate School of Education', url: 'https://ewww.kumamoto-u.ac.jp/en/faculties/graduate_education/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Kumamoto University admission guide', 'Kumamoto GSST GSSCS Medical graduate Japan'],
  },

  // ── 11. Prefectural University of Kumamoto — Kumamoto, Japan ──────────────
  {
    slug: 'prefectural-university-of-kumamoto-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Prefectural Univ. of Kumamoto Guide: EJU & Grad Dates',
    descriptionEn:
      'Prefectural University of Kumamoto (PUK) admissions: 3 faculties, EJU international UG Jan–Feb schedule, grad windows & housing support.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & location', value: '3-1-100 Tsukide, Higashi-ku, Kumamoto 862-8502, Japan (public prefectural university)' },
      { label: 'Three faculties', value: 'Letters (90), Environmental & Symbiotic Sciences (110) & Administrative Studies (280)' },
      { label: 'Intl UG route', value: 'Non-Japanese citizens with 12 yrs schooling + EJU; apply early Jan, exam early Feb' },
      { label: 'Graduate windows', value: 'Fall (mid-Jul/late Aug) & Spring (early Jan) intakes; Master’s enrollment in April' },
    ],
    sections: [
      {
        headingEn: 'Three integrated undergraduate faculties and three matching graduate schools',
        bodyEn:
          'Located at **3-1-100 Tsukide, Higashi-ku, Kumamoto, Japan**, the **Prefectural University of Kumamoto (PUK)** integrates the humanities, natural sciences, and social sciences across **three undergraduate faculties** and **three graduate schools**, paired with a **Center for General Education**.\n\n- **Undergraduate faculties & annual capacities:** **Faculty of Letters** (Department of Japanese Language & Literature: **45**; Department of Global Studies: **45**), **Faculty of Environmental & Symbiotic Sciences** (Division of Environmental Resources: **30**; Division of Human Habitats: **40**; Division of Food & Health Environmental Sciences: **40**), and **Faculty of Administrative Studies** (Department of Administrative Studies: **280**, spanning sociology, public administration, social welfare, management, and information science).\n- **Three graduate schools:** **Graduate School of Language & Literature**, **Graduate School of Environmental & Symbiotic Sciences**, and **Graduate School of Administrative Studies**.',
        sourceUrls: [
          'https://www.pu-kumamoto.ac.jp/english/',
          'https://www.pu-kumamoto.ac.jp/english/undergraduate/',
          'https://www.pu-kumamoto.ac.jp/english/graduate/',
        ],
      },
      {
        headingEn: 'International EJU undergraduate schedule, graduate admissions, and exchange housing support',
        bodyEn:
          'PUK publishes dedicated admission procedures for privately funded international undergraduate and graduate applicants.\n\n- **International undergraduate admission (EJU):** Applicants must hold non-Japanese citizenship, have completed **12 years of education** outside Japan (or MEXT equivalent), and earn sufficient faculty-specified scores in the **Examination for Japanese University Admission for International Students (EJU)**. Typical annual milestones run: **early January** application submission to the Academic Affairs & Entrance Examination Division, **early February** faculty entrance examination and interview at PUK (evaluated with application documents and EJU scores), **mid-February** results, **early March** entrance procedures, and **early April** enrollment.\n- **International graduate admission:** Master’s applicants hold a bachelor’s degree (or **16 years** of education outside Japan) and doctoral applicants hold a master’s degree. All three graduate schools hold **Fall admission** (application **mid-July** for Environmental & Symbiotic Sciences or **late August** for Language & Literature and Administrative Studies; exams **late August** / **late September**) and **Spring admission** (applications **early January**; exams **early February**; enrollment procedures **mid-March**). Master’s students enroll only in **April** regardless of selection round (the **International Postgraduate Scholarship for Research on Mercury** follows a separate procedure).\n- **Housing & campus life:** PUK does not operate a student dormitory; it introduces furnished single-occupancy private apartments and offers exchange students a **Rent Subsidy Program** covering half of monthly rent up to **JPY 28,000** per month under exchange agreements.\n\nThis guide provides general educational guidance, not Japanese immigration or housing-contract advice — confirm exact yearly exam dates and tuition fees directly on pu-kumamoto.ac.jp.',
        sourceUrls: [
          'https://www.pu-kumamoto.ac.jp/english/admission-undergraduate-students/',
          'https://www.pu-kumamoto.ac.jp/english/admission-graduate/',
          'https://www.pu-kumamoto.ac.jp/english/college-life/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Prefectural University of Kumamoto require EJU for international undergraduates?',
        answerEn:
          'Yes. Privately funded international undergraduate applicants must be non-Japanese citizens with 12 years of education outside Japan and sufficient EJU scores, followed by PUK’s early-February faculty entrance exam and interview.',
        sourceUrls: ['https://www.pu-kumamoto.ac.jp/english/admission-undergraduate-students/'],
      },
      {
        questionEn: 'Does PUK provide student dormitories or rent support?',
        answerEn:
          'PUK does not have a student dormitory, so it introduces furnished single-occupancy private apartments and offers a Rent Subsidy Program for eligible exchange students reimbursing half of monthly rent up to JPY 28,000 per month.',
        sourceUrls: ['https://www.pu-kumamoto.ac.jp/english/college-life/'],
      },
    ],
    relatedExamSlugs: ['eju'],
    relatedCollegeSlugs: ['prefectural-university-of-kumamoto'],
    relatedGuideSlugs: [
      'kumamoto-university-admission-guide',
      'sojo-university-admission-guide',
    ],
    sources: [
      { label: 'PUK — English Overview Portal', url: 'https://www.pu-kumamoto.ac.jp/english/' },
      { label: 'PUK — Undergraduate Faculties & Student Capacities', url: 'https://www.pu-kumamoto.ac.jp/english/undergraduate/' },
      { label: 'PUK — Three Graduate Schools Overview', url: 'https://www.pu-kumamoto.ac.jp/english/graduate/' },
      { label: 'PUK — International Undergraduate Admissions (EJU Schedule)', url: 'https://www.pu-kumamoto.ac.jp/english/admission-undergraduate-students/' },
      { label: 'PUK — International Graduate Admissions (Fall & Spring Windows)', url: 'https://www.pu-kumamoto.ac.jp/english/admission-graduate/' },
      { label: 'PUK — Campus Life, Annual Schedule & Exchange Rent Subsidy', url: 'https://www.pu-kumamoto.ac.jp/english/college-life/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Prefectural University of Kumamoto admission guide', 'PUK EJU international Japan'],
  },

  // ── 12. Sojo University — Kumamoto, Japan ─────────────────────────────────
  {
    slug: 'sojo-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Sojo University Admission Guide: Faculties & Grad',
    descriptionEn:
      'Sojo University (Kumamoto, Japan) admissions: 5 faculties, 9 departments, 3 graduate schools, Sojo International Center & residence notes.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & location', value: '4-22-1 Ikeda, Nishi-ku, Kumamoto City 860-0082, Japan (private university)' },
      { label: 'Undergraduate structure', value: '5 faculties & 9 departments: Pharmacy, Biotech/Life Sci., Engineering, CS & Art' },
      { label: 'Graduate schools', value: 'Engineering (9 divisions), Art (Fine Arts, Design & Art) & Pharmaceutical Sciences' },
      { label: 'International contact', value: 'Sojo International Center (kokusai@ofc.sojo-u.ac.jp); max 28 hrs/week part-time permit' },
    ],
    sections: [
      {
        headingEn: 'Five science, engineering, pharmacy, computing, and art faculties across nine departments',
        bodyEn:
          '**Sojo University** trains technical and creative specialists through **nine departments across five undergraduate faculties**.\n\n- **Five undergraduate faculties:** **Faculty of Pharmaceutical Sciences** (Department of Pharmaceutical Sciences), **Faculty of Biotechnology and Life Sciences** (Biofunctional Science and Applied Life Science courses, plus clinical engineering), **Faculty of Engineering** (Departments of Mechanical Engineering, Nanoscience, Architecture [JABEE-certified course], and Aerospace Systems Engineering—including Aerospace Systems, Aircraft Maintenance, and Airline Pilots courses), **Faculty of Computer and Information Sciences** (Future Science, Computer and Intelligence, and Electronics and Communications courses), and **Faculty of Art** (Departments of Fine Arts and Design, including Japanese/Western painting, product design, graphic design, and manga media).',
        sourceUrls: [
          'https://www.sojo-u.ac.jp/en/about/',
          'https://www.sojo-u.ac.jp/en/faculty/',
        ],
      },
      {
        headingEn: 'Three graduate schools, published intake capacities, and Sojo International Center support',
        bodyEn:
          'Located at **4-22-1 Ikeda, Nishi-ku, Kumamoto City 860-0082**, Sojo University operates **three graduate schools** with division-level Master’s and Doctoral entrance examinations coordinated for overseas inquiries through the **Sojo International Center** (**kokusai@ofc.sojo-u.ac.jp**).\n\n- **Graduate School intake capacities (published FY 2023 reference table):** **Graduate School of Engineering**—Mechanical Engineering (10 Master’s), Applied Chemistry (10 Master’s, 5 Doctoral), Construction Systems Technology (10 Master’s), Aerospace Systems Engineering (5 Master’s), Mechanical Systems Engineering (2 Doctoral), Socio-Environmental Engineering (2 Doctoral), Applied Information Sciences (10 Master’s, 4 Doctoral), Applied Microbial Technology (10 Master’s, 5 Doctoral), and Applied Life Sciences (10 Master’s, 5 Doctoral); **Graduate School of Art**—Fine Arts (6 Master’s), Design (6 Master’s), Art (3 Doctoral); and **Graduate School of Pharmaceutical Sciences**—Pharmaceutical Sciences (5 Doctoral).\n- **International student residence & career notes:** The Sojo International Center assists degree and exchange students with residence card updates (available up to three months before expiry) and daily life in Kumamoto. International students may work part-time up to **28 hours per week** only after obtaining Immigration Bureau permission (MEXT scholars are not permitted to work part-time). Sojo also advises international students to pursue job offers prior to graduation, noting that as a general rule it does not issue recommendation letters for post-graduation “Designated Activities” job-hunting visa changes.\n\nThis guide provides general educational guidance, not Japanese immigration or employment advice — confirm active application deadlines, entrance exam syllabi, and current tuition fees directly on sojo-u.ac.jp.',
        sourceUrls: [
          'https://www.sojo-u.ac.jp/en/admission/',
          'https://www.sojo-u.ac.jp/en/international/',
          'https://www.sojo-u.ac.jp/en/life/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which five undergraduate faculties does Sojo University operate in Kumamoto?',
        answerEn:
          'Sojo University comprises nine departments across five faculties: Pharmaceutical Sciences, Biotechnology and Life Sciences, Engineering (Mechanical, Nanoscience, Architecture, and Aerospace Systems), Computer and Information Sciences, and Art (Fine Arts and Design).',
        sourceUrls: [
          'https://www.sojo-u.ac.jp/en/about/',
          'https://www.sojo-u.ac.jp/en/faculty/',
        ],
      },
      {
        questionEn: 'How do international graduate applicants contact Sojo University for entrance exams?',
        answerEn:
          'Sojo University directs overseas Master’s and Doctoral applicants to contact the Sojo International Center at kokusai@ofc.sojo-u.ac.jp for current entrance examination procedures and scholarship lists across Engineering, Art, and Pharmaceutical Sciences.',
        sourceUrls: ['https://www.sojo-u.ac.jp/en/admission/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['sojo-university'],
    relatedGuideSlugs: [
      'kumamoto-university-admission-guide',
      'prefectural-university-of-kumamoto-admission-guide',
    ],
    sources: [
      { label: 'Sojo University — About (Five Faculties & Nine Departments)', url: 'https://www.sojo-u.ac.jp/en/about/' },
      { label: 'Sojo University — Faculty and Graduate School Directory', url: 'https://www.sojo-u.ac.jp/en/faculty/' },
      { label: 'Sojo University — Graduate Admissions & Intake Table', url: 'https://www.sojo-u.ac.jp/en/admission/' },
      { label: 'Sojo University — For International Students (Residence & Work Rules)', url: 'https://www.sojo-u.ac.jp/en/international/' },
      { label: 'Sojo University — Information about Kumamoto', url: 'https://www.sojo-u.ac.jp/en/life/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Sojo University admission guide', 'Sojo University Kumamoto Engineering Pharmacy Art'],
  },

  // ── 13. Periyar University — Salem, Tamil Nadu, India ─────────────────────
  {
    slug: 'periyar-university-salem-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Periyar University Salem Guide: 9 Schools & Prospectus',
    descriptionEn:
      'Periyar University, Salem (NAAC A++ state public university): 9 academic schools, UG B.Voc., 5-year integrated PG, M.A./M.Sc./MBA/MCA & Ph.D.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & status', value: 'Salem 636 011, Tamil Nadu (State Public University; NAAC A++ Grade; UGC 2(f)/12(B))' },
      { label: 'Nine academic schools', value: 'Biosciences, Mathematics, Physical, Business, Languages, Professional, Social, Life & Energy' },
      { label: 'University dept degrees', value: 'B.Voc., 5-yr Integrated PG, 10 PG Arts, 22 PG Science, M.Tech. Energy Tech, M.Phil. & Ph.D.' },
      { label: 'Admissions & fees', value: 'Annual UG/PG Prospectus & University Department / Dharmapuri PG Centre fee schedules' },
    ],
    sections: [
      {
        headingEn: 'Nine academic schools and University Department degree portfolio in Salem',
        bodyEn:
          'Located in **Salem (636 011), Tamil Nadu**, **Periyar University** is a **NAAC A++-accredited** state public university organised across **nine academic schools** within its on-campus University Departments (alongside its Centre for Post Graduate and Research Studies in Dharmapuri and affiliated colleges).\n\n- **Nine academic schools:** **School of Biosciences** (Biochemistry, Biotechnology, Microbiology), **School of Mathematics** (Computer Science, Library and Information Science, Mathematics, Statistics), **School of Physical Sciences** (Physics, Chemistry, Geology), **School of Business Studies** (Commerce, Economics, Management Studies), **School of Languages** (English, Tamil), **School of Professional Studies** (Education, Food Science and Nutrition, Textiles and Apparel Design), **School of Social Sciences** (Sociology, Psychology, Journalism and Mass Communication, History), **School of Life Sciences** (Botany, Zoology, Nutrition and Dietetics), and **School of Energy & Environmental Sciences** (Energy Science and Technology, Environmental Science).\n- **On-campus programmes:** Two **B.Voc.** undergraduate degrees (Food Science and Nutrition; Textiles and Apparel Design), part-time **B.Ed.**, two **five-year integrated PG** tracks (M.Sc. Environmental Science; M.A. Journalism and Mass Communication – Electronic Media), **10 PG Arts/Management** degrees (M.A., M.Com., M.B.A., M.B.A. Export Management, M.Ed.), **22 PG Science/Computing** degrees (including M.C.A., M.L.I.S., M.Sc. Data Science, Computer Science, Clinical Nutrition, Biotechnology, Mathematics, and Physics), **M.Tech. Energy Technology**, plus **M.Phil.**, **Ph.D.**, **D.Litt.**, and **D.Sc.** research awards.',
        sourceUrls: [
          'https://www.periyaruniversity.ac.in/dept',
          'https://www.periyaruniversity.ac.in/AboutUs.php',
          'https://www.periyaruniversity.ac.in/Programmes_offered.php',
        ],
      },
      {
        headingEn: 'Admission prospectus, Dharmapuri PG Centre, and published fee schedules',
        bodyEn:
          'Periyar University publishes annual **Admission Process and Guidelines / Prospectus** documents separately for **University Departments (UG/PG)** in Salem and for the **Periyar University Centre for Post Graduate and Research Studies, Dharmapuri (PG)**, together with its institutional **Fee Refund Policy**.\n\n- **Fee schedules & cycle verification:** Separate **Fees Structure** notifications are archived by academic session on **periyaruniversity.ac.in** for Salem University Departments and the Dharmapuri PG Centre. Applicants confirm active eligibility rules, entrance test/merit criteria for specific postgraduate or doctoral departments, reservation norms under Tamil Nadu state policy, and current semester fee structures directly from the active cycle prospectus before applying.\n\nThis guide provides general educational guidance — confirm active admission dates, department eligibility, and fee circulars directly on periyaruniversity.ac.in.',
        sourceUrls: [
          'https://www.periyaruniversity.ac.in/Prospectus.php',
          'https://www.periyaruniversity.ac.in/fees.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many academic schools operate in Periyar University’s Salem departments?',
        answerEn:
          'Periyar University organises its University Departments into nine schools: Biosciences, Mathematics, Physical Sciences, Business Studies, Languages, Professional Studies, Social Sciences, Life Sciences, and Energy & Environmental Sciences.',
        sourceUrls: ['https://www.periyaruniversity.ac.in/dept'],
      },
      {
        questionEn: 'Does Periyar University offer five-year integrated postgraduate programmes?',
        answerEn:
          'Yes. Its Programmes Offered directory lists two five-year integrated PG courses in its University Departments: M.Sc. Environmental Science and M.A. Journalism and Mass Communication (Electronic Media), alongside B.Voc., M.A., M.Sc., M.B.A., M.C.A., M.Tech. Energy Technology, and Ph.D. tracks.',
        sourceUrls: ['https://www.periyaruniversity.ac.in/Programmes_offered.php'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['periyar-university-salem'],
    relatedGuideSlugs: [
      'gce-salem-admission-guide',
      'sona-college-of-technology-admission-guide',
    ],
    sources: [
      { label: 'Periyar University — Nine Schools & Departments (NAAC A++)', url: 'https://www.periyaruniversity.ac.in/dept' },
      { label: 'Periyar University — About University (Vision & Graduate Attributes)', url: 'https://www.periyaruniversity.ac.in/AboutUs.php' },
      { label: 'Periyar University — Programmes Offered by University Departments', url: 'https://www.periyaruniversity.ac.in/Programmes_offered.php' },
      { label: 'Periyar University — Admission Process & Prospectus Archive', url: 'https://www.periyaruniversity.ac.in/Prospectus.php' },
      { label: 'Periyar University — Fees Structure Archive', url: 'https://www.periyaruniversity.ac.in/fees.php' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Periyar University Salem admission guide', 'Periyar University Tamil Nadu schools prospectus'],
  },

  // ── 14. GCE Salem — Salem, Tamil Nadu, India ──────────────────────────────
  {
    slug: 'gce-salem-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'GCE Salem Admission Guide: 7 B.E., 6 M.E. & Aid',
    descriptionEn:
      'Government College of Engineering, Salem (Anna Univ. autonomous): 7 AICTE B.E. intakes (540 seats), 6 M.E. tracks & Tamil Nadu fee exemptions.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & governance', value: 'NH-47 Salem–Bangalore Hwy, Salem 636011 (initial B.E. 1966; Anna Univ. autonomous)' },
      { label: 'UG B.E. intake', value: '7 AICTE 4-year B.E. branches (540 seats total), including B.E. CSE (AI & ML) from 2025' },
      { label: 'PG M.E. intake', value: '6 AICTE 2-year M.E. tracks (18 seats each; 108 total): Structural, CAD, Thermal, PED, Welding, Comm.' },
      { label: 'State fee exemptions', value: 'Tamil Nadu First Graduate & SC/ST tuition fee exemptions plus state/central scholarships' },
    ],
    sections: [
      {
        headingEn: 'Seven B.E. and six M.E. AICTE-approved programmes under Anna University autonomy',
        bodyEn:
          'Situated on **NH-47 Salem–Bangalore Highway, Salem 636011, Tamil Nadu**, **Government College of Engineering, Salem (GCE Salem)** operates as an autonomous public engineering college affiliated with **Anna University** under the **Directorate of Technical Education (DoTE)**, Tamil Nadu, with foundational B.E. courses dating to **1966**.\n\n- **Seven 4-year AICTE-approved B.E. programmes (540 combined annual intake):** **Civil Engineering** (120 seats, started 1966), **Mechanical Engineering** (120 seats, 1966), **Electrical and Electronics Engineering** (60 seats, 1966), **Metallurgical Engineering** (60 seats, 1973), **Electronics and Communication Engineering** (60 seats, 1985), **Computer Science and Engineering** (60 seats, 2001), and **Computer Science and Engineering (AI and ML)** (60 seats, started **2025**), supported by Science & Humanities departments (Mathematics, Physics, Chemistry, English) and part-time B.E. offerings.\n- **Six 2-year AICTE-approved M.E. programmes (18 seats each; 108 combined intake):** **Structural Engineering** (1995), **CAD** (1995), **Thermal Engineering** (2003), **PED** (2003), **Welding Technology** (2003), and **Communication Systems** (2019).',
        sourceUrls: [
          'https://gcesalem.edu.in/courses-offered',
          'https://gcesalem.edu.in/vision-mission',
          'https://gcesalem.edu.in/principal-legacy',
        ],
      },
      {
        headingEn: 'Fee portals, Tamil Nadu First Graduate exemptions, and government scholarships',
        bodyEn:
          'GCE Salem publishes dedicated sections for **B.E. Full-Time & Lateral Entry** fee structures, **M.E. PG** fee structures, hostel fees, and **SBI Collect** online examination fee payments.\n\n- **Tuition exemptions & scholarships:** GCE Salem’s scholarships page highlights **full tuition fee exemption** for **all First Graduates** and for **all SC/ST students** irrespective of parental income (under G.O. Ms. No. 722), alongside Tamil Nadu BC/MBC/DNC scholarship support (INR 5,425 full-fee / INR 6,825 half-fee subject to income and first-graduate rules), Government of India Post-Matric Scholarships for SC/ST students (INR 8,750/year day scholars; INR 17,800/year hostellers within income ceilings), and Adi Dravidar Welfare bright-student/degree merit awards.\n\nThis guide provides general educational guidance — confirm active DoTE Tamil Nadu engineering counselling schedules, lateral-entry rules, and current fee/scholarship income thresholds directly on gcesalem.edu.in.',
        sourceUrls: [
          'https://gcesalem.edu.in/be-regular',
          'https://gcesalem.edu.in/me-regular',
          'https://gcesalem.edu.in/exam-fees',
          'https://gcesalem.edu.in/scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which B.E. engineering branches and seat intakes does GCE Salem list?',
        answerEn:
          'GCE Salem lists seven AICTE-approved 4-year B.E. courses totaling 540 seats: Civil (120), Mechanical (120), EEE (60), Metallurgical (60), ECE (60), CSE (60), and CSE AI & ML (60, launched in 2025).',
        sourceUrls: ['https://gcesalem.edu.in/courses-offered'],
      },
      {
        questionEn: 'What tuition fee exemptions are documented on GCE Salem’s scholarships page?',
        answerEn:
          'GCE Salem notes that eligible First Graduates and SC/ST students are exempted from paying tuition fees under Tamil Nadu government orders, alongside BC/MBC/DNC and Government of India Post-Matric scholarships; verify active income limits on gcesalem.edu.in.',
        sourceUrls: ['https://gcesalem.edu.in/scholarships'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['gce-salem'],
    relatedGuideSlugs: [
      'periyar-university-salem-admission-guide',
      'sona-college-of-technology-admission-guide',
    ],
    sources: [
      { label: 'GCE Salem — Courses Offered (7 B.E. & 6 M.E. Intakes)', url: 'https://gcesalem.edu.in/courses-offered' },
      { label: 'GCE Salem — Vision & Mission', url: 'https://gcesalem.edu.in/vision-mission' },
      { label: 'GCE Salem — Principal’s Legacy (1966 Succession & Academic Menu)', url: 'https://gcesalem.edu.in/principal-legacy' },
      { label: 'GCE Salem — B.E. Regular & Lateral Entry Fees Portal', url: 'https://gcesalem.edu.in/be-regular' },
      { label: 'GCE Salem — M.E. Regular PG Fees Portal', url: 'https://gcesalem.edu.in/me-regular' },
      { label: 'GCE Salem — Examination Online Fees (SBI Collect)', url: 'https://gcesalem.edu.in/exam-fees' },
      { label: 'GCE Salem — Scholarships & Tuition Exemptions', url: 'https://gcesalem.edu.in/scholarships' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['GCE Salem admission guide', 'Government College of Engineering Salem BE ME seats'],
  },

  // ── 15. Sona College of Technology — Salem, Tamil Nadu, India ─────────────
  {
    slug: 'sona-college-of-technology-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Sona College of Technology Guide: 18 UG, PG & Ph.D.',
    descriptionEn:
      'Sona College of Technology, Salem (NAAC A++ CGPA 3.65, Anna Univ. autonomous): 18 B.E./B.Tech., 10 PG tracks, NBA status & Ph.D. admissions.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & accreditation', value: 'Junction Main Road, Salem 636 005 (est. 1997; NAAC A++ 3.65/4.00; UGC 2(f)/12(B))' },
      { label: 'Affiliation & NBA', value: 'Permanently affiliated to Anna University (autonomous); 8 active NBA-accredited programs' },
      { label: 'UG & PG portfolio', value: '18 four-year B.E./B.Tech. branches; 8 M.E./M.Tech., MBA (180 seats) & MCA (90 seats)' },
      { label: 'Doctoral research', value: '10 recognised Ph.D. research departments; Anna Univ. CFR January & July cycles' },
    ],
    sections: [
      {
        headingEn: 'NAAC A++ autonomous engineering campus with 18 undergraduate and 10 postgraduate tracks',
        bodyEn:
          'Operating since **1997** on **Junction Main Road, Salem 636 005, Tamil Nadu**, **Sona College of Technology** is an **AICTE-approved**, **UGC Section 2(f) and 12(B)** autonomous institution permanently affiliated with **Anna University, Chennai**, holding **NAAC A++ accreditation (CGPA 3.65/4.00)** and **ISO 9001:2015** certification, with **5,000+ students**, **500+ faculty**, and **30+ research and development centres**.\n\n- **NBA-accredited programmes:** Active NBA accreditation covers **B.E. Civil**, **B.E. CSE**, and **B.E. ECE** (valid through **December 31, 2031**), **B.E. EEE**, **B.E. Mechanical**, and **B.Tech. Fashion Technology** (through **June 30, 2028**), and **B.Tech. IT** and **MBA** (through **December 31, 2028**).\n- **18 B.E./B.Tech. branches:** Mechanical, Mechatronics, Safety and Fire Engineering, Bio-Medical, EEE, Electrical and Computer Engineering, ECE, Electronics and Computer Engineering, Electronics Engineering (VLSI Design and Technology), Computer Science and Design, CSE, CSE (Cyber Security), CSE (AI & ML), CSBS, AI & Data Science, IT, Civil, and Fashion Technology.',
        sourceUrls: [
          'https://www.sonatech.ac.in/about/vision-mission',
          'https://www.sonatech.ac.in/academics/naac-a-plus-plus-grade',
          'https://www.sonatech.ac.in/nba-accredited-programmes',
          'https://www.sonatech.ac.in/admission/indian-students-approval',
          'https://www.sonatech.ac.in/admission/engineering-courses',
        ],
      },
      {
        headingEn: '2026–2027 seat matrix, Anna University / DoTE confirmation, and CFR doctoral admissions',
        bodyEn:
          'Sona College of Technology publishes its **2026–2027** regular (four-year) and lateral-entry (three-year) seat matrix across all 18 undergraduate branches—including **CSE (180 regular / 18 lateral)**, **Mechanical (150 / 15)**, **ECE (150 / 15)**, **EEE (120 / 12)**, **IT (120 / 12)**, **AI & Data Science (120 / 6)**, **Mechatronics (90 / 9)**, and **60 regular / 6 lateral** across Civil, Fashion Technology, Bio-Medical, CSE AI & ML, Computer Science & Design, CSE Cyber Security, VLSI, CSBS, Electrical & Computer, and Electronics & Computer Engineering (**Safety & Fire**: 30 / 3).\n\n- **Postgraduate intakes:** **MBA (180 seats)**, **MCA (90 seats)**, **M.E. Industrial Safety and Engineering (30)**, **M.E. Structural Engineering (12)**, **M.E. Construction Engineering & Management (12)**, and **6 seats each** in M.E. CSE, VLSI Design, Product Design and Development, Power System Engineering, and M.Tech. IT. All institutional selections are provisional and subject to confirmation by **Anna University** and **DoTE, Chennai**.\n- **Ph.D. / M.S. (By Research):** Admissions across **10 recognised Ph.D. departments** (Civil, Mechanical, EEE, ECE, CSE, IT, Fashion Technology, Mechatronics, Mathematics/Physics/Chemistry, and Management Studies) are conducted twice a year (**January** and **July** sessions) by the **Centre for Research (CFR), Anna University, Chennai**; candidates first secure consent from an Anna University-recognised supervisor at Sona.\n\nThis guide provides general educational guidance — confirm active Tamil Nadu counselling codes, management/government quota rules, and tuition fees directly on sonatech.ac.in.',
        sourceUrls: [
          'https://www.sonatech.ac.in/admission/introduction',
          'https://www.sonatech.ac.in/departments',
          'https://www.sonatech.ac.in/academics/research-programmes',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which programmes at Sona College of Technology hold active NBA accreditation?',
        answerEn:
          'Sona’s NBA table lists active accreditation for B.E. Civil, CSE, and ECE (through December 31, 2031), B.E. EEE, Mechanical, and B.Tech. Fashion Technology (through June 30, 2028), and B.Tech. IT and MBA (through December 31, 2028), alongside NAAC A++ (CGPA 3.65/4.00).',
        sourceUrls: [
          'https://www.sonatech.ac.in/nba-accredited-programmes',
          'https://www.sonatech.ac.in/academics/naac-a-plus-plus-grade',
        ],
      },
      {
        questionEn: 'How are Ph.D. admissions conducted at Sona College of Technology?',
        answerEn:
          'Ph.D. and M.S. (By Research) admissions across Sona’s 10 recognised research departments are conducted twice annually (January and July sessions) by the Centre for Research, Anna University, Chennai, after identifying a recognised supervisor.',
        sourceUrls: ['https://www.sonatech.ac.in/academics/research-programmes'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['sona-college-of-technology'],
    relatedGuideSlugs: [
      'periyar-university-salem-admission-guide',
      'gce-salem-admission-guide',
    ],
    sources: [
      { label: 'Sona College of Technology — Vision & Mission (1997 & 5,000+ Students)', url: 'https://www.sonatech.ac.in/about/vision-mission' },
      { label: 'Sona College of Technology — NAAC A++ Grade (CGPA 3.65/4.00)', url: 'https://www.sonatech.ac.in/academics/naac-a-plus-plus-grade' },
      { label: 'Sona College of Technology — NBA Accredited Programmes Table', url: 'https://www.sonatech.ac.in/nba-accredited-programmes' },
      { label: 'Sona College of Technology — Approval, Anna Univ. & UGC 2(f)/12(B)', url: 'https://www.sonatech.ac.in/admission/indian-students-approval' },
      { label: 'Sona College of Technology — Courses Offered (18 UG & 10 PG)', url: 'https://www.sonatech.ac.in/admission/engineering-courses' },
      { label: 'Sona College of Technology — Admission Criteria & 2026–2027 Seats', url: 'https://www.sonatech.ac.in/admission/introduction' },
      { label: 'Sona College of Technology — Departments Directory', url: 'https://www.sonatech.ac.in/departments' },
      { label: 'Sona College of Technology — Doctoral Research Programmes (Anna Univ. CFR)', url: 'https://www.sonatech.ac.in/academics/research-programmes' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Sona College of Technology admission guide', 'Sona Salem NAAC A++ NBA seats PhD'],
  },

  // ── 16. NIT Durgapur — Durgapur, West Bengal, India ───────────────────────
  {
    slug: 'nit-durgapur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'NIT Durgapur Admission Guide: 14 Depts, UG, PG & Ph.D.',
    descriptionEn:
      'NIT Durgapur (est. 1960, 187-acre residential campus): 14 departments, B.Tech./M.Tech./M.Sc./MBA/MSW/Ph.D., MEA/ICCR foreign seats & 2026 notices.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & heritage', value: 'Durgapur, West Bengal (est. 1960 by Act of Parliament; 187-acre residential campus)' },
      { label: '14 departments', value: 'BT, CE, CH, CS, CY, EC, EE, ES, HS, MA, ME, MM, MS & PH' },
      { label: 'Degree levels', value: 'B.Tech. (1,000+ UG intake/yr), M.Tech., M.Sc., M.B.A., M.S.W., M.C.A. & Ph.D.' },
      { label: '2026 & foreign tracks', value: 'UG/PG/Ph.D. Odd & Even Sem cycles, Visvesvaraya/TCS PhD & MEA/ICCR foreign seats' },
    ],
    sections: [
      {
        headingEn: '187-acre Government of India residential campus and 14 academic departments',
        bodyEn:
          'Established in **1960** by an **Act of Parliament** (formerly Regional Engineering College, Durgapur) about **160 km north-west of Kolkata** along the Howrah–Delhi main railway route and National Highway 2, **National Institute of Technology Durgapur (NIT Durgapur)** is a fully funded, autonomous **Government of India** technological university on a **187-acre** co-educational residential campus with an annual undergraduate intake exceeding **1,000 students**.\n\n- **14 academic departments:** **Biotechnology (BT)**, **Civil Engineering (CE)**, **Chemical Engineering (CH)**, **Computer Science & Engineering (CS)**, **Chemistry (CY)**, **Electronics and Communication Engineering (EC)**, **Electrical Engineering (EE)**, **Earth and Environmental Studies (ES)**, **Humanities and Social Sciences (HS)**, **Mathematics (MA)**, **Mechanical Engineering (ME)**, **Metallurgical & Materials Engineering (MM)**, **Management Studies (MS)**, and **Physics (PH)**, awarding **B.Tech., M.Tech., M.Sc., M.B.A., M.C.A., and Ph.D.** degrees (with National Board of Accreditation disclosures published under Accreditation).',
        sourceUrls: [
          'https://nitdgp.ac.in/p/about-us-3',
          'https://nitdgp.ac.in/p/departments-1',
          'https://nitdgp.ac.in/p/accreditation-1',
        ],
      },
      {
        headingEn: '2026 undergraduate, postgraduate, doctoral, and foreign-student admission tracks',
        bodyEn:
          'NIT Durgapur publishes annual admission brochures, selection lists, and withdrawal/refund notices centrally under its **Admission 2026**, **UG & PG Courses**, and **PhD** portals on **nitdgp.ac.in**.\n\n- **Undergraduate & international nominations:** Annual **UG Admission Notices** govern domestic reporting and enrolment schedules; in addition to standard domestic intake, NIT Durgapur reserves seats for **foreign students** nominated by the **Ministry of External Affairs** and the **Indian Council for Cultural Relations (ICCR)**, Government of India.\n- **Postgraduate tracks (2026–2028):** Published 2026 cycles span regular, sponsored, and self-sponsored **M.Tech.** programmes, **M.Sc.** and **DBT-sponsored M.Sc. Life Sciences**, two-year **M.B.A.** (with brochure, shortlisting, merit/waitlist, and spot round notices), and two-year **M.S.W.** (with admission test shortlists and merit lists).\n- **Doctoral tracks (2026–27):** NIT Durgapur conducts separate **Odd Semester** and **Even Semester Ph.D.** admission cycles with institute admission tests and viva voce schedules, alongside **Visvesvaraya PhD Scheme for Electronics & IT (Phase-II)** (sponsored by Digital India Corporation, MeitY) and the **TCS Research Scholar Program**.\n\nThis guide provides general educational guidance — confirm active national entrance test rules, seat allocations, fee structures, and reporting calendars directly on nitdgp.ac.in.',
        sourceUrls: [
          'https://nitdgp.ac.in/p/about-us-3',
          'https://nitdgp.ac.in/p/admission-2026',
          'https://nitdgp.ac.in/p/academic-courses-1',
          'https://nitdgp.ac.in/p/academic-research-1',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which postgraduate and doctoral schemes are listed on NIT Durgapur’s Admission 2026 portal?',
        answerEn:
          'NIT Durgapur’s Admission 2026 portal lists UG notices, M.Tech. (including sponsored and self-sponsored), M.Sc. and DBT-sponsored M.Sc. Life Sciences, two-year MBA and MSW programmes, and Odd/Even Semester Ph.D. cycles including Visvesvaraya PhD Phase-II and TCS Research Scholar tracks.',
        sourceUrls: ['https://nitdgp.ac.in/p/admission-2026'],
      },
      {
        questionEn: 'How are foreign student seats handled in NIT Durgapur’s institutional overview?',
        answerEn:
          'NIT Durgapur notes that beyond normal domestic intake, designated seats are reserved for foreign students nominated by the Ministry of External Affairs and the Indian Council for Cultural Relations (ICCR), Government of India; verify active international channels on nitdgp.ac.in.',
        sourceUrls: ['https://nitdgp.ac.in/p/about-us-3'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['nit-durgapur'],
    relatedGuideSlugs: [
      'durgapur-government-college-admission-guide',
      'dr-bc-roy-engineering-college-durgapur-admission-guide',
    ],
    sources: [
      { label: 'NIT Durgapur — About Us (1960, 187 Acres & Foreign Seats)', url: 'https://nitdgp.ac.in/p/about-us-3' },
      { label: 'NIT Durgapur — 14 Academic Departments Directory', url: 'https://nitdgp.ac.in/p/departments-1' },
      { label: 'NIT Durgapur — NBA Accreditation Disclosures', url: 'https://nitdgp.ac.in/p/accreditation-1' },
      { label: 'NIT Durgapur — Admission 2026 Portal (UG, PG & Ph.D.)', url: 'https://nitdgp.ac.in/p/admission-2026' },
      { label: 'NIT Durgapur — UG and PG Courses Portal', url: 'https://nitdgp.ac.in/p/academic-courses-1' },
      { label: 'NIT Durgapur — PhD Academic Research Portal', url: 'https://nitdgp.ac.in/p/academic-research-1' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['NIT Durgapur admission guide', 'NIT Durgapur 14 departments BTech MTech MBA PhD'],
  },

  // ── 17. Durgapur Government College — Durgapur, West Bengal, India ────────
  {
    slug: 'durgapur-government-college-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Durgapur Govt. College Guide: 27 UG, 3 PG & Ph.D.',
    descriptionEn:
      'Durgapur Government College (est. 1969, NAAC A CGPA 3.02, KNU affiliated): 27 UG, 3 M.Sc., Ph.D., DBT Star College & 2026–27 admission portal.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & governance', value: 'Jawaharlal Nehru Ave., Durgapur 713214 (est. 1969; 25 acres; sole govt college in district)' },
      { label: 'Affiliation & NAAC', value: 'Affiliated to Kazi Nazrul University, Asansol; UGC 2(f)/12(B); NAAC A (CGPA 3.02, 2017)' },
      { label: 'Academic programmes', value: '27 UG (Arts, Science, Commerce), 3 PG & Ph.D. in Chemistry, Geology & Conservation Biology' },
      { label: 'Faculty & DBT Star', value: '90 teaching faculty (76 WBES + 14 SACT; 54 Ph.D.); DBT Star College across 6 science depts' },
    ],
    sections: [
      {
        headingEn: 'Paschim Bardhaman’s sole public-funded government college and DBT Star science units',
        bodyEn:
          'Established in **1969** on a **25-acre campus** along **Jawaharlal Nehru Avenue, Durgapur (Paschim Bardhaman, West Bengal 713214)**, **Durgapur Government College** is the sole government college in Paschim Bardhaman district, recognised by **UGC** under Sections **2(f) and 12(B)** and accredited by **NAAC** with **A Grade (CGPA 3.02)** in 2017 (following B++ in 2007). Formerly affiliated with the University of Burdwan, it is affiliated with **Kazi Nazrul University (KNU), Asansol** and staffed by **90 teaching faculty** (**76** West Bengal Educational Service teachers recommended via WBPSC and **14** State Aided College Teachers; **54** holding Ph.D. degrees).\n\n- **Degrees & DBT Star College Scheme:** The college delivers **27 undergraduate programmes** across **Arts, Science, and Commerce**, **three postgraduate programmes** in **Chemistry, Applied Geology, and Conservation Biology**, and **Ph.D. programmes** in **Chemistry, Geology, and Conservation Biology** (launched **2021** under KNU affiliation, alongside two NSOU distance study centres). Six undergraduate science departments—**Botany, Chemistry, Geology, Mathematics, Physics, and Zoology**—received the **Department of Biotechnology (DBT), Government of India Star College Scheme** grant in September 2022.',
        sourceUrls: [
          'https://durgapurgovtcollege.ac.in/tuhin/',
          'https://durgapurgovtcollege.ac.in/department/',
          'https://durgapurgovtcollege.ac.in/about-the-dbt-scheme/',
        ],
      },
      {
        headingEn: '2026–2027 admission portal, government fee structure, and West Bengal scholarships',
        bodyEn:
          'Durgapur Government College operates under West Bengal government-college fee norms—maintaining a public-funded fee structure published via its **Admission** portal (**De-Centralized Admission Portal 2026–2027** and **Fees Structure** links on **durgapurgovtcollege.ac.in**).\n\n- **Student support & statutory links:** The college links eligible West Bengal students to **Swami Vivekananda Merit-Cum-Means Scholarship (SVMCM)**, **Kanyashree Prakalpa**, and **West Bengal Department of Higher Education (WBHED)** notices alongside IQAC academic audit and NAAC records (**office_principal@durgapurgovtcollege.ac.in**).\n\nThis guide provides general educational guidance — confirm active centralized/decentralized West Bengal UG/PG admission schedules, KNU Ph.D. eligibility, and current fee sheets directly on durgapurgovtcollege.ac.in.',
        sourceUrls: [
          'https://durgapurgovtcollege.ac.in/admission/',
          'https://durgapurgovtcollege.ac.in/iqac-profile/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which university is Durgapur Government College affiliated with, and what PG/Ph.D. fields does it offer?',
        answerEn:
          'Durgapur Government College is affiliated with Kazi Nazrul University, Asansol, and offers 27 undergraduate courses alongside postgraduate programmes in Chemistry, Applied Geology, and Conservation Biology and Ph.D. programmes in Chemistry, Geology, and Conservation Biology.',
        sourceUrls: ['https://durgapurgovtcollege.ac.in/tuhin/'],
      },
      {
        questionEn: 'Which science departments are covered by Durgapur Government College’s DBT Star College Scheme?',
        answerEn:
          'Six undergraduate science departments hold the DBT Star College Scheme grant: Botany, Chemistry, Geology, Mathematics, Physics, and Zoology.',
        sourceUrls: ['https://durgapurgovtcollege.ac.in/about-the-dbt-scheme/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['durgapur-government-college'],
    relatedGuideSlugs: [
      'nit-durgapur-admission-guide',
      'dr-bc-roy-engineering-college-durgapur-admission-guide',
    ],
    sources: [
      { label: 'Durgapur Government College — Our College (1969, 27 UG, 3 PG, Ph.D. & NAAC A)', url: 'https://durgapurgovtcollege.ac.in/tuhin/' },
      { label: 'Durgapur Government College — Academic Departments Overview', url: 'https://durgapurgovtcollege.ac.in/department/' },
      { label: 'Durgapur Government College — DBT Star College Scheme (6 Science Depts)', url: 'https://durgapurgovtcollege.ac.in/about-the-dbt-scheme/' },
      { label: 'Durgapur Government College — Admission 2026–2027 Portal', url: 'https://durgapurgovtcollege.ac.in/admission/' },
      { label: 'Durgapur Government College — IQAC Profile & Accreditation Links', url: 'https://durgapurgovtcollege.ac.in/iqac-profile/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Durgapur Government College admission guide', 'DGC Paschim Bardhaman KNU UG PG PhD'],
  },

  // ── 18. Dr. B. C. Roy Engineering College — Durgapur, West Bengal, India ──
  {
    slug: 'dr-bc-roy-engineering-college-durgapur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'BCREC Durgapur Admission Guide: 10 B.Tech., MBA & MCA',
    descriptionEn:
      'Dr. B. C. Roy Engineering College, Durgapur (est. 2000, MAKAUT autonomous, AICTE/NBA/NAAC): 10 B.Tech., 5 M.Tech., MBA (90) & MCA (120).',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & affiliation', value: 'Durgapur, WB (est. Aug 2000; 17 acres; autonomous; AICTE, NBA, NAAC & MAKAUT)' },
      { label: '10 B.Tech. streams', value: 'CSE (240), ECE (120), EE (60 AY26–27), Civil (60), ME (60), IT (60), AIML (60), CSD (60), DS, CS' },
      { label: 'M.Tech. portfolio', value: '5 autonomous M.Tech. streams (18 seats each): CSE, Power System, ECE, ME & Construction Tech' },
      { label: 'MBA & MCA intakes', value: '2-yr MBA (90 seats), MBA Hospital Management (2026) & 2-yr MCA (120 seats)' },
    ],
    sections: [
      {
        headingEn: 'Autonomous MAKAUT-affiliated engineering campus with NBA-accredited B.Tech. streams',
        bodyEn:
          'Established in **August 2000** on a **17-acre campus** in **Durgapur, West Bengal**, **Dr. B. C. Roy Engineering College (BCREC)** is an **AICTE-approved**, **NBA-** and **NAAC-accredited** autonomous engineering and management institute affiliated with **Maulana Abul Kalam Azad University of Technology (MAKAUT)**, maintaining a **1:15 teacher-to-student ratio**, an **AICTE IDEA Lab**, and separate boys’ and girls’ hostels.\n\n- **10 autonomous four-year B.Tech. streams & department intakes:** **Computer Science & Engineering** (**240** seats, NBA-accredited), **Electronics and Communication Engineering** (**120** seats; NBA re-accredited for AY 2023–24 to 2025–26 per department page — verify active renewal), **Electrical Engineering** (**60** seats from AY 2026–27, NBA-accredited through June 2028), **Civil Engineering** (**60** seats), **Mechanical Engineering** (**60** seats, NBA-accredited), **Information Technology** (**60** seats, NBA-accredited), **CSE (Artificial Intelligence & Machine Learning)** (**60** seats), **Computer Science and Design** (**60** seats), **CSE (Data Science)**, and **CSE (Cyber Security)**, anchored in first-year science and communication training by the **Department of Basic Science and Humanities**.',
        sourceUrls: [
          'https://bcrec.ac.in/overview',
          'https://bcrec.ac.in/department-fms',
          'https://bcrec.ac.in/under-graduate-new-syllabus',
          'https://bcrec.ac.in/depertment-details/b-tech-computer-science-and-engineering',
          'https://bcrec.ac.in/depertment-details/b-tech-electronics-and-communication-engineering',
          'https://bcrec.ac.in/depertment-details/b-tech-electrical-engineering',
          'https://bcrec.ac.in/depertment-details/b-tech-civil-engineering',
          'https://bcrec.ac.in/depertment-details/b-tech-mechanical-engineering',
          'https://bcrec.ac.in/depertment-details/b-tech-information-technology',
          'https://bcrec.ac.in/depertment-details/b-tech-computer-science-and-engineering-artificial-intelligence-and-machine-learning',
          'https://bcrec.ac.in/depertment-details/b-tech-computer-science-and-design',
          'https://bcrec.ac.in/depertment-details/b-tech-basic-science-and-humanities',
        ],
      },
      {
        headingEn: 'Autonomous M.Tech., dual-specialization MBA, Hospital Management, and 120-seat MCA',
        bodyEn:
          'BCREC’s postgraduate autonomous syllabi span engineering, management, and computer applications under **AICTE** approval and **MAKAUT** affiliation.\n\n- **Five two-year M.Tech. streams (18 seats each):** **Computer Science & Engineering**, **Power System Engineering** (Department of Electrical Engineering), **Electronics & Communication Engineering**, **Mechanical Engineering**, and **Construction Technology and Management** (Department of Civil Engineering, commenced AY **2026–27**, expanding beyond the four M.Tech. programmes listed on BCREC’s general overview).\n- **Faculty of Management Studies (FMS):** Offers the two-year dual-specialization **MBA** (**90 seats**, spanning Marketing, Finance, HR, and Operations) alongside **MBA (Hospital Management)** launched in **2026** for healthcare operations and clinical workflow management.\n- **Department of Computer Applications (MCA):** Established in **2005**, offering a two-year **MCA** (**120 seats**) covering machine learning, artificial intelligence, data science, and computer vision across three taught semesters plus a final-semester project/industrial training.\n\nThis guide provides general educational guidance — confirm active West Bengal centralised counselling rules, entrance exam scores, and annual tuition fee structures directly on bcrec.ac.in.',
        sourceUrls: [
          'https://bcrec.ac.in/overview',
          'https://bcrec.ac.in/post-graduate-new-syllabus',
          'https://bcrec.ac.in/mba-mca-new-syllabus',
          'https://bcrec.ac.in/department-fms',
          'https://bcrec.ac.in/depertment-details/masters-of-computer-applications',
          'https://bcrec.ac.in/depertment-details/b-tech-computer-science-and-engineering',
          'https://bcrec.ac.in/depertment-details/b-tech-electrical-engineering',
          'https://bcrec.ac.in/depertment-details/b-tech-electronics-and-communication-engineering',
          'https://bcrec.ac.in/depertment-details/b-tech-mechanical-engineering',
          'https://bcrec.ac.in/depertment-details/b-tech-civil-engineering',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which B.Tech. departments at BCREC Durgapur carry NBA accreditation?',
        answerEn:
          'BCREC’s departmental pages document NBA accreditation for B.Tech. Computer Science & Engineering (240 seats), Electrical Engineering (60 from AY 2026–27; accredited till June 2028), Mechanical Engineering (60), and Information Technology (60), plus Electronics & Communication Engineering (120 seats; NBA re-accredited for AY 2023–24 to 2025–26 per department page — verify active renewal).',
        sourceUrls: [
          'https://bcrec.ac.in/depertment-details/b-tech-computer-science-and-engineering',
          'https://bcrec.ac.in/depertment-details/b-tech-electronics-and-communication-engineering',
          'https://bcrec.ac.in/depertment-details/b-tech-electrical-engineering',
          'https://bcrec.ac.in/depertment-details/b-tech-mechanical-engineering',
          'https://bcrec.ac.in/depertment-details/b-tech-information-technology',
        ],
      },
      {
        questionEn: 'What are the seat intakes for BCREC Durgapur’s MBA and MCA programmes?',
        answerEn:
          'BCREC lists a current intake of 90 seats for its two-year dual-specialization MBA (alongside a new 2026 MBA in Hospital Management) and 120 seats for its two-year AICTE-approved MCA under MAKAUT affiliation.',
        sourceUrls: [
          'https://bcrec.ac.in/department-fms',
          'https://bcrec.ac.in/depertment-details/masters-of-computer-applications',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['dr-bc-roy-engineering-college-durgapur'],
    relatedGuideSlugs: [
      'nit-durgapur-admission-guide',
      'durgapur-government-college-admission-guide',
    ],
    sources: [
      { label: 'BCREC Durgapur — Overview (2000 Founding, 17 Acres & MAKAUT)', url: 'https://bcrec.ac.in/overview' },
      { label: 'BCREC Durgapur — Undergraduate Autonomous Syllabus (10 B.Tech.)', url: 'https://bcrec.ac.in/under-graduate-new-syllabus' },
      { label: 'BCREC Durgapur — Postgraduate Autonomous M.Tech. Syllabus (5 Streams)', url: 'https://bcrec.ac.in/post-graduate-new-syllabus' },
      { label: 'BCREC Durgapur — MBA & MCA Autonomous Syllabus', url: 'https://bcrec.ac.in/mba-mca-new-syllabus' },
      { label: 'BCREC Durgapur — Department of CSE (240 B.Tech. / 18 M.Tech., NBA)', url: 'https://bcrec.ac.in/depertment-details/b-tech-computer-science-and-engineering' },
      { label: 'BCREC Durgapur — Department of ECE (120 B.Tech. / 18 M.Tech., NBA)', url: 'https://bcrec.ac.in/depertment-details/b-tech-electronics-and-communication-engineering' },
      { label: 'BCREC Durgapur — Department of Electrical Engineering (NBA till June 2028)', url: 'https://bcrec.ac.in/depertment-details/b-tech-electrical-engineering' },
      { label: 'BCREC Durgapur — Department of Civil Engineering (B.Tech. & 2026 M.Tech.)', url: 'https://bcrec.ac.in/depertment-details/b-tech-civil-engineering' },
      { label: 'BCREC Durgapur — Department of Mechanical Engineering (NBA)', url: 'https://bcrec.ac.in/depertment-details/b-tech-mechanical-engineering' },
      { label: 'BCREC Durgapur — Department of Information Technology (NBA)', url: 'https://bcrec.ac.in/depertment-details/b-tech-information-technology' },
      { label: 'BCREC Durgapur — Department of CSE AI & ML (60 Intake)', url: 'https://bcrec.ac.in/depertment-details/b-tech-computer-science-and-engineering-artificial-intelligence-and-machine-learning' },
      { label: 'BCREC Durgapur — Department of Computer Science & Design (60 Intake)', url: 'https://bcrec.ac.in/depertment-details/b-tech-computer-science-and-design' },
      { label: 'BCREC Durgapur — Department of Basic Science & Humanities', url: 'https://bcrec.ac.in/depertment-details/b-tech-basic-science-and-humanities' },
      { label: 'BCREC Durgapur — Faculty of Management Studies (MBA 90 & Hospital Mgmt)', url: 'https://bcrec.ac.in/department-fms' },
      { label: 'BCREC Durgapur — Department of Computer Applications (MCA 120 Seats)', url: 'https://bcrec.ac.in/depertment-details/masters-of-computer-applications' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['BCREC Durgapur admission guide', 'Dr BC Roy Engineering College Durgapur BTech MBA MCA'],
  },
];
