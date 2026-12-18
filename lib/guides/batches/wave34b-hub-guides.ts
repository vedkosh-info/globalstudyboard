import type { Guide } from '@/lib/guides';

/**
 * Wave 34B — 17 Net-New 1:1 Paired Institutional Admission Guides (4,016 -> 4,033 guides)
 * paired with the 17 Wave 34B secular regional city-hub unlocker colleges (1,287 -> 1,304 —
 * crossing 1,300+ colleges!) across USA (6: Denver CO & Richmond VA), Europe (3: Hamburg DE),
 * East & Southeast Asia (3: Yokohama JP), and India (5: Noida UP & Kashipur UK), unlocking
 * 6 brand-new regional city directories (459 -> 465 published place pages).
 *
 * Every fact, academic unit, fee, requirement, test policy, accreditation disclosure, and URL
 * was verified verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false,
 * soft404=false, exactMatch=true) official institutional subpages on 2026-12-16.
 */
export const WAVE34B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. University of Colorado Denver — Denver, Colorado, USA ──────────────
  {
    slug: 'university-of-colorado-denver-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'CU Denver Admission Guide: Deadlines & Schools',
    descriptionEn:
      'University of Colorado Denver admissions: HLC-accredited R1 public university, 7 schools, 135+ degrees, and Spring/Summer/Fall 2027 deadlines.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & status', value: '1201 Larimer Street, Denver, Colorado (public urban R1 university; independent CU campus since 1973)' },
      { label: 'Accreditation', value: 'Accredited by the Higher Learning Commission (HLC); part of the University of Colorado System' },
      { label: 'Academic breadth', value: '7 schools & colleges; 135+ degree programmes (41 bachelor’s, 59 master’s, 14 doctoral) & 75+ certificates' },
      { label: '2027 UG deadlines', value: 'Spring 2027: Jan 1, 2027; Summer 2027: May 1, 2027; Fall 2027: July 15, 2027' },
    ],
    sections: [
      {
        headingEn: 'Seven schools and colleges at Colorado’s downtown urban R1 university',
        bodyEn:
          'Originating in **1912** as a University of Colorado extension centre and established as an independent institution within the **University of Colorado System** by Colorado constitutional amendment in **1973**, the **University of Colorado Denver (CU Denver)** operates at **1201 Larimer Street, Denver, Colorado 80204** and is accredited by the **Higher Learning Commission (HLC)**.\n\n- **Seven academic schools & colleges:** CU Denver organises over **135 degree programmes** (**41 bachelor’s**, **59 master’s**, and **14 doctoral degrees**) plus **75+ certificate programmes** across the **College of Architecture and Planning**, **College of Arts & Media**, **Business School**, **College of Engineering, Design and Computing**, **College of Liberal Arts and Sciences**, **School of Education & Human Development**, and **School of Public Affairs**.\n- **Research & student community:** Designated an **R1 (very high research activity)** university, CU Denver enrols approximately **13,000 students** across in-person, online, and hybrid formats.',
        sourceUrls: [
          'https://www.cudenver.edu/about-cu-denver',
          'https://www.cudenver.edu/about-cu-denver/who-we-are',
          'https://www.cudenver.edu/about-cu-denver/who-we-are/our-history',
          'https://www.cudenver.edu/academics',
        ],
      },
      {
        headingEn: '2027 undergraduate deadlines, average score profile, and graduate/international routes',
        bodyEn:
          'CU Denver publishes clear 2027 undergraduate deadlines alongside separate transfer, graduate, online, non-degree, and international admissions tracks.\n\n- **2027 undergraduate dates:** **Spring 2027** closes **January 1, 2027** (semester begins January 19, 2027); **Summer 2027** closes **May 1, 2027** (begins June 7, 2027); **Fall 2027** closes **July 15, 2027** (begins August 16, 2027).\n- **Published undergraduate profile averages:** CU Denver’s admissions page lists averages of **3.5 GPA**, **23.2 ACT Composite**, and **554 SAT Math / 559 SAT Verbal** for admitted undergraduates, and directs applicants with questions to Admissions (**admissions@ucdenver.edu**, 303-315-2601).\n\nThis guide provides general educational guidance, not U.S. financial or immigration advice — confirm active tuition schedules, programme checklists, and F-1 visa documentation directly on cudenver.edu.',
        sourceUrls: [
          'https://www.cudenver.edu/admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the 2027 undergraduate application deadlines for the University of Colorado Denver?',
        answerEn:
          'CU Denver publishes undergraduate application deadlines of January 1, 2027 for Spring 2027, May 1, 2027 for Summer 2027, and July 15, 2027 for Fall 2027.',
        sourceUrls: ['https://www.cudenver.edu/admissions'],
      },
      {
        questionEn: 'How many schools and degree programmes does CU Denver operate?',
        answerEn:
          'CU Denver operates seven schools and colleges offering over 135 degree programmes (41 bachelor’s, 59 master’s, and 14 doctoral degrees) plus more than 75 certificate programmes.',
        sourceUrls: [
          'https://www.cudenver.edu/about-cu-denver/who-we-are',
          'https://www.cudenver.edu/academics',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['university-of-colorado-denver'],
    relatedGuideSlugs: [
      'metropolitan-state-university-of-denver-admission-guide',
      'university-of-denver-admission-guide',
      'how-to-get-into-cu-boulder',
    ],
    sources: [
      { label: 'CU Denver — About CU Denver & Seven Schools', url: 'https://www.cudenver.edu/about-cu-denver' },
      { label: 'CU Denver — Who We Are & HLC Accreditation', url: 'https://www.cudenver.edu/about-cu-denver/who-we-are' },
      { label: 'CU Denver — History (1912–1973)', url: 'https://www.cudenver.edu/about-cu-denver/who-we-are/our-history' },
      { label: 'CU Denver — Academics & R1 Research', url: 'https://www.cudenver.edu/academics' },
      { label: 'CU Denver — Admissions & 2027 Deadlines', url: 'https://www.cudenver.edu/admissions' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['University of Colorado Denver admission guide', 'CU Denver 2027 deadlines seven schools'],
  },

  // ── 2. Metropolitan State University of Denver — Denver, Colorado, USA ────
  {
    slug: 'metropolitan-state-university-of-denver-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'MSU Denver Admission Guide: GPA & International',
    descriptionEn:
      'MSU Denver admissions: HLC-accredited public university on Auraria Campus, 2.0 GPA/GED 145 guaranteed entry, 6 colleges, and 2027 deadlines.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & status', value: 'Auraria Campus, downtown Denver, Colorado (public baccalaureate & master’s university)' },
      { label: 'Accreditation', value: 'Higher Learning Commission (HLC) accredited; FAFSA school code 001360' },
      { label: 'Guaranteed UG entry', value: '2.0+ unweighted high school GPA, or age 20+ with HS diploma or GED 145+ on all 4 sections' },
      { label: 'Application fees & dates', value: 'Free domestic Roadrunner/Common App (Jan 5, 2027); International USD 50 (Fall 2027: June 15, 2027)' },
    ],
    sections: [
      {
        headingEn: 'Six colleges and schools on Denver’s Auraria Campus',
        bodyEn:
          'Located on downtown Denver’s three-institution **Auraria Campus**, **Metropolitan State University of Denver (MSU Denver)** is a **Higher Learning Commission (HLC)**-accredited public urban university offering **195 majors and minors**, **42 certificate programmes**, **40+ PreK–12 licensure options**, and **10+ graduate programmes**.\n\n- **Six academic colleges & schools:** Degree programmes sit across the **College of Aerospace, Computing, Engineering, and Design**, **College of Business**, **College of Health and Human Sciences**, **College of Letters, Arts and Sciences**, **School of Education**, and **School of Hospitality**, complemented by in-person and online master’s offerings timed for working students through **MSU Denver Graduate Studies**.',
        sourceUrls: [
          'https://www.msudenver.edu/about/',
          'https://www.msudenver.edu/academics/',
          'https://www.msudenver.edu/accreditation/',
          'https://www.msudenver.edu/graduate-studies/',
        ],
      },
      {
        headingEn: 'Guaranteed domestic admission, international USD 50 track, and 2027 deadlines',
        bodyEn:
          'MSU Denver accepts both its institutional **Roadrunner Application** and the **Common Application**, with distinct rules for domestic first-time and international applicants.\n\n- **Domestic first-time entry & affordability:** Domestic undergraduate applications are **free**, with **Guaranteed Admission** for candidates holding a **2.0+ unweighted high school GPA** or applicants age **20 and over** with a high school diploma or **GED score of 145+ on all four sections** (other applicants undergo reviewed admission with transcript, personal statement, and optional recommendation). Published dates list **January 5, 2027** (Spring 2027 final deadline and Summer/Fall 2027 priority deadline); **FAFSA school code is 001360**, and eligible full-time (12+ credit) first-year students qualify for MSU Denver’s four-year **Tuition Lock**.\n- **Undergraduate international track:** International applicants pay a **USD 50** application fee and submit official secondary transcripts directly from the issuing school, ministry, or exam board plus professional certified literal English translations where non-English (no credential evaluation required for secondary records). Published first-time international deadlines are **November 1, 2026** (Spring 2027; U.S. transfer December 1, 2026), **April 1, 2027** (Summer 2027; transfer May 1, 2027), and **June 15, 2027** (Fall 2027; transfer July 1, 2027).\n\nThis guide provides general educational guidance, not U.S. financial or immigration advice — confirm active tuition schedules, COF/Roadrunner Promise rules, and F-1 visa requirements directly on msudenver.edu.',
        sourceUrls: [
          'https://www.msudenver.edu/admissions/student-types/first-time-college-student/',
          'https://www.msudenver.edu/admissions/student-types/international-student/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are MSU Denver’s guaranteed undergraduate admission requirements?',
        answerEn:
          'MSU Denver guarantees admission to first-time students with an unweighted high school GPA of 2.0 or higher, and to applicants age 20 and over holding a high school diploma or a GED score of 145 or higher on all four sections.',
        sourceUrls: ['https://www.msudenver.edu/admissions/student-types/first-time-college-student/'],
      },
      {
        questionEn: 'What are the 2027 undergraduate international application deadlines and fee at MSU Denver?',
        answerEn:
          'International applicants pay a USD 50 fee via the Roadrunner Application or Common Application; first-time deadlines are November 1, 2026 (Spring 2027), April 1, 2027 (Summer 2027), and June 15, 2027 (Fall 2027), with slightly later dates for transfers from U.S. institutions.',
        sourceUrls: ['https://www.msudenver.edu/admissions/student-types/international-student/'],
      },
    ],
    relatedExamSlugs: ['ged'],
    relatedCollegeSlugs: ['metropolitan-state-university-of-denver'],
    relatedGuideSlugs: [
      'university-of-colorado-denver-admission-guide',
      'university-of-denver-admission-guide',
      'how-to-get-into-colorado-school-of-mines',
    ],
    sources: [
      { label: 'MSU Denver — About MSU Denver', url: 'https://www.msudenver.edu/about/' },
      { label: 'MSU Denver — Higher Learning Commission Accreditation', url: 'https://www.msudenver.edu/accreditation/' },
      { label: 'MSU Denver — Academics & Six Colleges', url: 'https://www.msudenver.edu/academics/' },
      { label: 'MSU Denver — First-Time College Student Admissions', url: 'https://www.msudenver.edu/admissions/student-types/first-time-college-student/' },
      { label: 'MSU Denver — Undergraduate International Admissions', url: 'https://www.msudenver.edu/admissions/student-types/international-student/' },
      { label: 'MSU Denver — Office of Graduate Studies', url: 'https://www.msudenver.edu/graduate-studies/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['MSU Denver admission guide', 'Metropolitan State University of Denver international 2027'],
  },

  // ── 3. University of Denver — Denver, Colorado, USA ───────────────────────
  {
    slug: 'university-of-denver-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'University of Denver (DU) Admission Guide',
    descriptionEn:
      'University of Denver admissions: private R1 quarter-system university (1864), HLC-accredited since 1914, Nov 1/Jan 15 UG dates, and 2.5 GPA grad entry.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Denver, Colorado (chartered March 5, 1864; reopened as University of Denver in 1880)' },
      { label: 'Status & accreditation', value: 'Private Carnegie R1 university; HLC Open Pathway accredited since 1914 (reaffirmed Dec 2020)' },
      { label: 'UG plans & deadlines', value: 'Common App (test-optional SAT/ACT): Nov 1 (ED I / EA) & Jan 15 (ED II / RD); rolling transfer' },
      { label: 'Graduate minimum', value: 'Accredited baccalaureate + min 2.5 UG GPA (or 3.0 graduate GPA); 7,000+ grad students' },
    ],
    sections: [
      {
        headingEn: 'Quarter-system R1 private university and professional schools in Denver',
        bodyEn:
          'Chartered on **March 5, 1864** in Denver, Colorado (reopening under its current name in **1880** and establishing its University Park campus in **1890**), the **University of Denver (DU)** is a private **Carnegie R1 (Very High Research)** institution operating on a **quarter system** and continuously accredited by the **Higher Learning Commission (HLC)** since **1914** (reaffirmed December 2020 on the 10-year Open Pathway).\n\n- **Academic schools & colleges:** DU spans the **College of Arts, Humanities & Social Sciences**, **College of Natural Sciences & Mathematics**, **Daniel Felix Ritchie School of Engineering & Computer Science**, **Daniels College of Business** (founded 1908), **Josef Korbel School of Global and Public Affairs**, **Morgridge College of Education**, **Sturm College of Law** (JD and master’s programmes), **Graduate School of Professional Psychology** (including PsyD and MA tracks), **Graduate School of Social Work**, and **College of Professional Studies** (adult/online programmes), with an **11:1** student-to-faculty ratio.',
        sourceUrls: [
          'https://www.du.edu/about/overview',
          'https://www.du.edu/about/history-traditions',
          'https://www.du.edu/about/our-leadership/office-provost/accreditation',
          'https://www.du.edu/academics',
          'https://www.du.edu/academics/schools-colleges',
          'https://www.du.edu/admission-aid',
        ],
      },
      {
        headingEn: 'Undergraduate Common App rounds and graduate 2.5 GPA admission rules',
        bodyEn:
          'DU separates undergraduate admissions (via Common Application) from graduate and law admissions whose requirements vary by programme and school.\n\n- **Undergraduate Common App & deadlines:** Applicants submit the **Common Application**, official high school/college transcripts, and an essay (**ACT/SAT scores** and additional recommendations are **optional**). First-year deadlines are **November 1** (**Early Decision I** binding and **Early Action** non-binding) and **January 15** (**Early Decision II** binding and **Regular Decision** non-binding); transfer applications are reviewed on a rolling basis. DU notes an additional **USD 5,000** merit aid award for Early Decision admits (available to international ED admits as merit aid, though international students are not eligible for ED need-based aid; music majors and athletic-aid recipients are excluded from ED financial incentives).\n- **Graduate admission baseline:** Over **7,000 graduate students** from **80 countries** study across DU’s **200+ doctoral, master’s, and certificate programmes**. Minimum requirements include a DU online application, a regionally accredited bachelor’s degree (or international equivalent), and a minimum **2.5 undergraduate GPA** (superseded by an earned master’s or **3.0 GPA** across completed graduate coursework), plus programme-specific items and English translations of transcripts for international applicants.\n\nThis guide provides general educational guidance, not U.S. financial or immigration advice — confirm active tuition schedules, departmental test policies, and F-1 visa requirements directly on du.edu.',
        sourceUrls: [
          'https://www.du.edu/admission-aid',
          'https://www.du.edu/admission-aid/undergraduate/how-to-apply',
          'https://www.du.edu/admission-aid/graduate',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the University of Denver’s undergraduate application deadlines?',
        answerEn:
          'DU uses the Common Application with first-year deadlines of November 1 for Early Decision I and Early Action, and January 15 for Early Decision II and Regular Decision, while transfer files are reviewed rolling.',
        sourceUrls: ['https://www.du.edu/admission-aid/undergraduate/how-to-apply'],
      },
      {
        questionEn: 'What minimum GPA is required for University of Denver graduate admission?',
        answerEn:
          'Graduate applicants must hold a regionally accredited baccalaureate degree (or international equivalent) with at least a 2.5 undergraduate GPA, though an earned master’s degree or 3.0 graduate GPA supersedes the undergraduate GPA minimum.',
        sourceUrls: ['https://www.du.edu/admission-aid/graduate'],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['university-of-denver'],
    relatedGuideSlugs: [
      'university-of-colorado-denver-admission-guide',
      'metropolitan-state-university-of-denver-admission-guide',
      'how-to-get-into-cu-boulder',
    ],
    sources: [
      { label: 'University of Denver — About DU & R1 Status', url: 'https://www.du.edu/about/overview' },
      { label: 'University of Denver — History (1864 Charter)', url: 'https://www.du.edu/about/history-traditions' },
      { label: 'University of Denver — HLC Accreditation', url: 'https://www.du.edu/about/our-leadership/office-provost/accreditation' },
      { label: 'University of Denver — Academics & Quarter System', url: 'https://www.du.edu/academics' },
      { label: 'University of Denver — Schools & Colleges', url: 'https://www.du.edu/academics/schools-colleges' },
      { label: 'University of Denver — Admission & Financial Aid Overview', url: 'https://www.du.edu/admission-aid' },
      { label: 'University of Denver — Undergraduate How to Apply', url: 'https://www.du.edu/admission-aid/undergraduate/how-to-apply' },
      { label: 'University of Denver — Graduate Admission Requirements', url: 'https://www.du.edu/admission-aid/graduate' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['University of Denver admission guide', 'DU Colorado Common App Nov 1 Jan 15'],
  },

  // ── 4. Virginia Commonwealth University — Richmond, Virginia, USA ─────────
  {
    slug: 'virginia-commonwealth-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'VCU Richmond Admission Guide: Deadlines & Fees',
    descriptionEn:
      'Virginia Commonwealth University (Richmond, VA) admissions: 200+ programmes, health sciences schools, 3.5+ GPA guaranteed entry, and 2026–27 tuition.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & scale', value: 'Richmond, Virginia (public research university; 29,275 students, 17:1 student-faculty ratio)' },
      { label: 'Unique health scope', value: 'Only Virginia university offering dentistry, health professions, medicine, nursing, pharmacy & public health' },
      { label: 'First-year deadlines', value: 'Common App: Nov 1 (Fall scholarship & Spring); Jan 15 (Regular Decision & 3.5+ GPA Guaranteed Admission)' },
      { label: '2026–27 UG tuition', value: 'Virginia resident USD 17,963/yr; Nonresident USD 41,127/yr (30 credits, excl. major fees)' },
    ],
    sections: [
      {
        headingEn: 'Over 200 programmes across arts, engineering, and Virginia’s broadest health sciences hub',
        bodyEn:
          'Located in **Richmond, Virginia**, **Virginia Commonwealth University (VCU)** is a public research university enrolling **29,275 students** (**21,711 undergraduates**, **6,124 graduates**, **1,437 first-professional students**, and **1,018 international students** from **98 countries**) with a **17:1** student-to-faculty ratio across more than **200 degree programmes**.\n\n- **Comprehensive academic units:** VCU spans the **College of Engineering**, **College of Humanities and Sciences**, **School of Life Sciences and Sustainability**, **School of the Arts**, **Richard T. Robertson School of Communication**, **School of Business**, **School of Education**, **L. Douglas Wilder School of Government and Public Affairs**, **School of Social Work**, **School of World Studies**, **Honors College**, and **Graduate School**.\n- **Health sciences distinction:** VCU is the only Virginia university awarding degrees across all six health disciplines — **Dentistry**, **Health Professions**, **Medicine**, **Nursing**, **Pharmacy**, and **Public Health**.',
        sourceUrls: [
          'https://www.vcu.edu/about-vcu/',
          'https://www.vcu.edu/about-vcu/facts-and-rankings/',
          'https://www.vcu.edu/programs/colleges-and-schools/',
        ],
      },
      {
        headingEn: 'Common App deadlines, 3.5+ GPA Guaranteed Admission, and 2026–27 costs',
        bodyEn:
          'Incoming first-year students apply through the **Common Application** (submitting one application per term for one undergraduate degree programme) with transcripts, recommendations, and **optional test scores**.\n\n- **Key first-year dates:** **November 1** serves as both the **Fall scholarship consideration** deadline and the **Spring** application deadline (rolling thereafter); **January 15** is the **Fall Regular Decision** and **Guaranteed University Admission** deadline (automatic acceptance for applicants holding a **3.5+ GPA**, with notifications by **April 1**).\n- **2026–27 published tuition & fees:** Based on 30 credit hours per academic year (15 per semester), VCU publishes 2026–27 undergraduate tuition and fees of **USD 17,963** for Virginia residents and **USD 41,127** for nonresidents (plus estimated room and board of **USD 15,889** and a one-time first-semester Transition Fee of **USD 250** for first-years or **USD 175** for transfers; programme-specific fees apply separately, and full-time Ph.D. and First Professional students require health insurance unless waived).\n\nThis guide provides general educational guidance, not U.S. financial or immigration advice — confirm active major fees, graduate checklists, and F-1 visa requirements directly on admissions.vcu.edu.',
        sourceUrls: [
          'https://admissions.vcu.edu/apply-to-vcu/undergraduate/first-year/',
          'https://www.vcu.edu/about-vcu/facts-and-rankings/',
          'https://admissions.vcu.edu/cost-aid/tuition-fees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What GPA qualifies for Guaranteed University Admission at VCU?',
        answerEn:
          'VCU publishes Guaranteed University Admission (automatic acceptance) for first-year Fall applicants holding a 3.5+ GPA who submit their Common Application by the January 15 deadline.',
        sourceUrls: ['https://admissions.vcu.edu/apply-to-vcu/undergraduate/first-year/'],
      },
      {
        questionEn: 'What are VCU’s published 2026–27 undergraduate tuition and fee rates?',
        answerEn:
          'Based on 30 credit hours for the 2026–27 academic year, VCU lists USD 17,963 for Virginia residents and USD 41,127 for nonresidents, excluding major-specific fees and the one-time USD 250 first-year (USD 175 transfer) Transition Fee.',
        sourceUrls: [
          'https://www.vcu.edu/about-vcu/facts-and-rankings/',
          'https://admissions.vcu.edu/cost-aid/tuition-fees/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['virginia-commonwealth-university'],
    relatedGuideSlugs: [
      'university-of-richmond-admission-guide',
      'reynolds-community-college-admission-guide',
      'university-of-virginia-admission-guide',
    ],
    sources: [
      { label: 'VCU — About Virginia Commonwealth University', url: 'https://www.vcu.edu/about-vcu/' },
      { label: 'VCU — Facts & 2026–27 Tuition Schedule', url: 'https://www.vcu.edu/about-vcu/facts-and-rankings/' },
      { label: 'VCU — Colleges and Schools Directory', url: 'https://www.vcu.edu/programs/colleges-and-schools/' },
      { label: 'VCU Admissions — First-Year Application & Deadlines', url: 'https://admissions.vcu.edu/apply-to-vcu/undergraduate/first-year/' },
      { label: 'VCU Admissions — Tuition & Fees Footnotes', url: 'https://admissions.vcu.edu/cost-aid/tuition-fees/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Virginia Commonwealth University admission guide', 'VCU Richmond deadlines 2026 2027 tuition'],
  },

  // ── 5. University of Richmond — Richmond, Virginia, USA ───────────────────
  {
    slug: 'university-of-richmond-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'University of Richmond Admission Guide',
    descriptionEn:
      'University of Richmond admissions: SACSCOC/AACSB/ABA accredited private liberal arts university, 5 schools, ED/EA/RD deadlines, and test-optional policy.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & founding', value: '410 Westhampton Way, Richmond, Virginia (founded 1830; 378-acre private campus)' },
      { label: 'Accreditations', value: 'SACSCOC (associate through doctoral); AACSB (Robins Business); ABA (Richmond School of Law)' },
      { label: 'First-year deadlines', value: 'Common/Coalition App: Nov 1 (ED I / EA), Dec 1 (Richmond Scholars), Jan 1 (ED II / RD)' },
      { label: 'Course & test rules', value: 'Min 16 secondary units; test-optional SAT/ACT for 2027 (no ACT science required; superscored)' },
    ],
    sections: [
      {
        headingEn: 'Five schools, SACSCOC/AACSB/ABA accreditation, and the Richmond Guarantee',
        bodyEn:
          'Founded in **1830** on a **378-acre** campus in **Richmond, Virginia**, the **University of Richmond** is a private national liberal arts university with a **7:1** undergraduate student-to-faculty ratio, average class size of **16** (with zero undergraduate classes taught by teaching assistants), and more than **60 undergraduate majors**.\n\n- **Five accredited schools:** Accredited by **SACSCOC** to award associate, baccalaureate, master’s, and doctoral degrees, Richmond comprises the **School of Arts & Sciences**, **Robins School of Business** (**AACSB** accredited in Business and Accounting), **Jepson School of Leadership Studies**, **University of Richmond School of Law** (**ABA** approved and AALS member), and **School of Professional & Continuing Studies**.\n- **Undergraduate experiential funding:** Through **The Richmond Guarantee**, every undergraduate student is eligible for a fellowship of up to **USD 5,500** supporting an unpaid or underpaid summer internship or faculty-mentored research project.',
        sourceUrls: [
          'https://www.richmond.edu/about/',
          'https://www.richmond.edu/about/accreditation.html',
          'https://www.richmond.edu/about/facts.html',
        ],
      },
      {
        headingEn: 'Application plans, 16-unit preparation, and 2027 test-optional testing rules',
        bodyEn:
          'Undergraduate applicants do not apply separately to individual schools at admission and may file through either the **Common Application** or the **Coalition Application**.\n\n- **Application deadlines:** **Early Decision I** (binding) and **Early Action** (non-binding) both close **November 1**; first-year candidates applying by **December 1** are automatically considered for the **Richmond Scholars Program**; **Early Decision II** (binding) and **Regular Decision** close **January 1**. Transfer deadlines are **November 1** (Spring) and **March 1** (Fall).\n- **Academic units & testing:** Candidates need a high school diploma (or equivalent) with at least **16 secondary units**: **4** English, **3** college-preparatory mathematics (Algebra I, II, and Geometry), and at least **2** each in social science, laboratory science, and one second language (including ASL). Richmond is **test-optional** for **2027 applicants** (SAT/ACT not required; **ACT science section is not required**, and Richmond superscores across old and new ACT formats; AP, IB, Gaokao, and A-Levels may also be reported).\n\nThis guide provides general educational guidance, not U.S. financial or immigration advice — confirm active financial aid policies, law/MBA entry standards, and F-1 visa requirements directly on admission.richmond.edu.',
        sourceUrls: [
          'https://admission.richmond.edu/process/index.html',
          'https://admission.richmond.edu/process/materials/requirements.html',
          'https://admission.richmond.edu/process/materials/test-optional.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the University of Richmond’s first-year application deadlines?',
        answerEn:
          'First-year deadlines are November 1 (Early Decision I and Early Action), December 1 (automatic Richmond Scholars consideration), and January 1 (Early Decision II and Regular Decision).',
        sourceUrls: ['https://admission.richmond.edu/process/index.html'],
      },
      {
        questionEn: 'Does the University of Richmond require SAT or ACT scores for 2027 applicants?',
        answerEn:
          'No. Richmond operates a test-optional policy for 2027 applicants, does not require the ACT science section, and superscores across old and new ACT versions.',
        sourceUrls: ['https://admission.richmond.edu/process/materials/test-optional.html'],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['university-of-richmond'],
    relatedGuideSlugs: [
      'virginia-commonwealth-university-admission-guide',
      'reynolds-community-college-admission-guide',
      'university-of-virginia-admission-guide',
    ],
    sources: [
      { label: 'University of Richmond — About & Five Schools', url: 'https://www.richmond.edu/about/' },
      { label: 'University of Richmond — SACSCOC, AACSB & ABA Accreditation', url: 'https://www.richmond.edu/about/accreditation.html' },
      { label: 'University of Richmond — Facts & Richmond Guarantee', url: 'https://www.richmond.edu/about/facts.html' },
      { label: 'University of Richmond — How to Apply & Deadlines', url: 'https://admission.richmond.edu/process/index.html' },
      { label: 'University of Richmond — Minimum Admission Requirements', url: 'https://admission.richmond.edu/process/materials/requirements.html' },
      { label: 'University of Richmond — Testing Requirements (2027)', url: 'https://admission.richmond.edu/process/materials/test-optional.html' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['University of Richmond admission guide', 'Richmond Scholars Dec 1 test optional 2027'],
  },

  // ── 6. Reynolds Community College — Richmond, Virginia, USA ───────────────
  {
    slug: 'reynolds-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Reynolds Community College (Richmond) Guide',
    descriptionEn:
      'J. Sargeant Reynolds Community College (Richmond, VA): VCCS transfer pathways, 100+ associate & certificate programmes, and 2026–27 per-credit tuition.',
    readMinutes: 4,
    keyFacts: [
      { label: 'System & founding', value: 'Founded 1972; one of 23 public colleges in the Virginia Community College System (VCCS)' },
      { label: 'Campuses', value: 'Parham Road, Downtown Richmond, The Kitchens at Reynolds (Richmond) & Goochland Campus' },
      { label: 'Programmes & transfer', value: '100+ Associate, Certificate & Career Studies programmes; guaranteed transfer to 50+ 4-year colleges' },
      { label: '2026–27 per-credit rate', value: 'In-state USD 187.60/credit; Out-of-state USD 433.20/credit (effective Fall 2026)' },
    ],
    sections: [
      {
        headingEn: 'Greater Richmond VCCS campuses, career pathways, and 50+ transfer agreements',
        bodyEn:
          'Founded in **1972** as one of the **23 colleges** in the **Virginia Community College System (VCCS)**, **J. Sargeant Reynolds Community College** serves the City of Richmond and Goochland, Hanover, Henrico, Louisa, and Powhatan counties across four sites: **Parham Road Campus**, **Downtown Campus**, **The Kitchens at Reynolds** (all in Richmond), and **Goochland Campus**.\n\n- **Degrees & delivery formats:** Reynolds offers more than **100 programmes** spanning **Associate Degrees**, **Certificates (C)**, and **Career Studies Certificates (C.S.C.)** delivered on-campus, hybrid, and 100% online across 12 Career Pathways — including **Computer and Information Technology**, **Science, Math, and Engineering**, **Healthcare**, **Business and Hospitality**, **Advanced Manufacturing and Skilled Trades**, **Arts and Communication**, **Education**, **Logistics and Transportation**, **Agriculture**, **Public Service and Safety**, **Personal Enrichment and Professional Development**, and **College and University Transfer**.\n- **Four-year transfer bridges:** Reynolds maintains **guaranteed admission agreements with more than 50 four-year colleges and universities**, alongside workforce training through the Community College Workforce Alliance (CCWA).',
        sourceUrls: [
          'https://www.reynolds.edu/who_we_are/about/default.html',
          'https://www.reynolds.edu/who_we_are/about/history.html',
          'https://www.reynolds.edu/programs/career-pathways.html',
          'https://www.reynolds.edu/programs/program-finder.html',
        ],
      },
      {
        headingEn: '2026–27 per-credit tuition rates and CTE course fees',
        bodyEn:
          'Effective **Fall 2026** (covering Fall 2026, Spring 2027, and Summer 2027 under State Board for Community Colleges of Virginia rates), Reynolds publishes transparent per-semester-credit-hour charges.\n\n- **2026–27 standard rates:** Virginia **In-State** tuition and fees total **USD 187.60 per credit hour** (USD 179.10 tuition including technology fees plus USD 8.50 fees); **Out-of-State** tuition and fees total **USD 433.20 per credit hour** (USD 396.20 tuition plus USD 37.00 fees); Business Contract Out-of-State is **USD 304.60 per credit hour**.\n- **CTE course fees (effective Fall 2026):** Select Career & Technical Education courses carry discounted 2026–27 per-credit fees (50% off full post-2026–27 rates): **USD 25/credit** for **Healthcare** (full rate USD 50), and **USD 12.50/credit** for **Skilled Trades** and **Agriculture and Natural Resources** (full rate USD 25), alongside Virginia **G3** tuition-assistance eligible programmes.\n\nThis guide provides general educational guidance, not U.S. financial or immigration advice — confirm active State Board tuition updates, residency rules, and transfer-agreement GPA thresholds directly on reynolds.edu.',
        sourceUrls: [
          'https://www.reynolds.edu/pay_for_college/tuition.html',
          'https://www.reynolds.edu/programs/program-finder.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are Reynolds Community College’s 2026–27 tuition rates per credit hour?',
        answerEn:
          'Effective Fall 2026 (Fall 2026 through Summer 2027), Virginia in-state tuition and fees are USD 187.60 per semester credit hour and out-of-state tuition and fees are USD 433.20 per semester credit hour.',
        sourceUrls: ['https://www.reynolds.edu/pay_for_college/tuition.html'],
      },
      {
        questionEn: 'Does Reynolds Community College offer guaranteed transfer agreements to four-year universities?',
        answerEn:
          'Yes. Reynolds publishes guaranteed admission agreements with more than 50 four-year colleges and universities alongside over 100 Associate Degree, Certificate, and Career Studies Certificate programmes.',
        sourceUrls: ['https://www.reynolds.edu/who_we_are/about/default.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['reynolds-community-college'],
    relatedGuideSlugs: [
      'virginia-commonwealth-university-admission-guide',
      'university-of-richmond-admission-guide',
      'university-of-virginia-admission-guide',
    ],
    sources: [
      { label: 'Reynolds Community College — About Reynolds & Campuses', url: 'https://www.reynolds.edu/who_we_are/about/default.html' },
      { label: 'Reynolds Community College — VCCS History (1972)', url: 'https://www.reynolds.edu/who_we_are/about/history.html' },
      { label: 'Reynolds Community College — Career Pathways', url: 'https://www.reynolds.edu/programs/career-pathways.html' },
      { label: 'Reynolds Community College — Program Finder', url: 'https://www.reynolds.edu/programs/program-finder.html' },
      { label: 'Reynolds Community College — 2026–27 Tuition & Fees', url: 'https://www.reynolds.edu/pay_for_college/tuition.html' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Reynolds Community College Richmond admission guide', 'Reynolds VCCS 2026 2027 tuition transfer'],
  },

  // ── 7. University of Hamburg — Hamburg, Germany ───────────────────────────
  {
    slug: 'university-of-hamburg-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Hamburg (UHH) Admission Guide',
    descriptionEn:
      'University of Hamburg (Universität Hamburg) admissions: University of Excellence, 8 faculties, 187 degree programmes, and paperless Summer 2027 dates.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Status & scale', value: 'Public University of Excellence (4 research clusters) in Hamburg; 43,134 students, 720 professors' },
      { label: 'Academic structure', value: '8 faculties & 187 degree programmes (BA/BSc/LLB, MA/MSc/LLM/MEd, Staatsexamen, 899 doctorates)' },
      { label: 'Summer 2027 window', value: '1 December 2026 – 15 January 2027 via Universität Hamburg Campus Center portal' },
      { label: 'Paperless filing', value: 'Online-only Bachelor’s/Staatsexamen applications (mailed paper files are disposed of)' },
    ],
    sections: [
      {
        headingEn: 'Eight faculties and 187 degree programmes at Northern Germany’s University of Excellence',
        bodyEn:
          'Recognised as one of Germany’s **11 Universities of Excellence** (with **4 federal and state research clusters**), the **University of Hamburg (Universität Hamburg, UHH)** is northern Germany’s largest research and educational institution, enrolling **43,134 students** across **8 faculties** and **187 degree programmes** (including **899 doctoral studies**).\n\n- **Eight faculties:** Degree programmes span **Law (JUR)**, **Economics and Social Sciences (WISO)**, **Medicine (MED)**, **Education (EW)**, **Humanities (GW)**, **Mathematics, Informatics and Natural Sciences (MIN)**, **Psychology and Human Movement Science (PB)**, and **Business (Hamburg Business School — BWL)**, awarding **BA/MA**, **BSc/MSc**, **LLB/LLM**, **MEd**, and **Staatsexamen (SE)** qualifications in German and English.',
        sourceUrls: [
          'https://www.uni-hamburg.de/en/uhh/profil.html',
          'https://www.uni-hamburg.de/en/uhh/profil/fakten.html',
          'https://www.uni-hamburg.de/en/campuscenter/studienangebot.html',
        ],
      },
      {
        headingEn: 'Paperless Campus Center application, Summer 2027 window, and international pathways',
        bodyEn:
          'Universität Hamburg manages degree applications centrally through its **Campus Center** online application system.\n\n- **Summer Semester 2027 window & paperless rule:** The published **Summer Semester 2027** application period runs **1 December 2026 to 15 January 2027**. For Bachelor’s and Staatsexamen tracks, **no paper documents should be mailed** (paper submissions sent to the Campus Center are disposed of) — applicants upload supporting files inside the online form only if prompted.\n- **International prospective students:** Applicants holding a secondary diploma or university degree obtained outside Germany follow dedicated international routes for **Bachelor’s / Staatsexamen**, **Master’s**, **Erasmus / direct exchange**, **Free Mover**, or **doctoral** admission.\n\nThis guide provides general educational guidance, not German legal or immigration advice — verify subject-specific German/English language rules, semester contributions, and student-visa requirements directly on uni-hamburg.de.',
        sourceUrls: [
          'https://www.uni-hamburg.de/en/campuscenter/bewerbung.html',
          'https://www.uni-hamburg.de/en/campuscenter/bewerbung/international.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When is the Summer Semester 2027 application window at the University of Hamburg?',
        answerEn:
          'Universität Hamburg publishes the Summer Semester 2027 application period as 1 December 2026 through 15 January 2027 via its online Campus Center portal.',
        sourceUrls: ['https://www.uni-hamburg.de/en/campuscenter/bewerbung.html'],
      },
      {
        questionEn: 'Do Bachelor’s or Staatsexamen applicants need to mail paper documents to the University of Hamburg?',
        answerEn:
          'No. Universität Hamburg states that no paper documents are required when applying for Bachelor’s or Staatsexamen programmes (mailed paper documents are disposed of); required files are uploaded online only when requested.',
        sourceUrls: ['https://www.uni-hamburg.de/en/campuscenter/bewerbung.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-hamburg'],
    relatedGuideSlugs: [
      'hamburg-university-of-technology-admission-guide',
      'haw-hamburg-admission-guide',
      'how-to-get-admission-in-tu-munich',
    ],
    sources: [
      { label: 'University of Hamburg — Profile & Excellence Strategy', url: 'https://www.uni-hamburg.de/en/uhh/profil.html' },
      { label: 'University of Hamburg — Facts and Figures', url: 'https://www.uni-hamburg.de/en/uhh/profil/fakten.html' },
      { label: 'University of Hamburg — Degree Programs & Eight Faculties', url: 'https://www.uni-hamburg.de/en/campuscenter/studienangebot.html' },
      { label: 'University of Hamburg — Applying & Summer 2027 Window', url: 'https://www.uni-hamburg.de/en/campuscenter/bewerbung.html' },
      { label: 'University of Hamburg — International Prospective Students', url: 'https://www.uni-hamburg.de/en/campuscenter/bewerbung/international.html' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['University of Hamburg admission guide', 'Universitat Hamburg Summer 2027 Campus Center'],
  },

  // ── 8. Hamburg University of Technology (TUHH) — Hamburg, Germany ─────────
  {
    slug: 'hamburg-university-of-technology-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'TU Hamburg (TUHH) Admission Guide: Master’s & PhD',
    descriptionEn:
      'Hamburg University of Technology (TUHH) admissions: Summer & Winter 2027 English Master’s deadlines, online pre-check, dual@tuhh, and doctoral rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & focus', value: 'Am Schwarzenberg-Campus 1, 21073 Hamburg (public engineering & technology university)' },
      { label: 'Degree tracks', value: 'German Orientation & Bachelor’s, dual@tuhh, German & English Master’s, Dr.-Ing./Dr. rer. nat./pol./phil.' },
      { label: 'Summer 2027 Master’s', value: '1 Dec 2026 – 15 Jan 2027 (all German Master’s + 4 named English Master’s tracks)' },
      { label: 'Winter 2027 Intl Master’s', value: '1 Dec 2026 – 1 Mar 2027 (including mandatory online pre-check within the same window)' },
    ],
    sections: [
      {
        headingEn: 'Engineering degree tracks, English Master’s programmes, and doctoral degrees at TUHH',
        bodyEn:
          'Guided by its principle **Technology for Humanity** at **Am Schwarzenberg-Campus 1, 21073 Hamburg**, **Hamburg University of Technology (TUHH)** offers a German-language **Orientation Program**, **Bachelor’s programmes**, **dual@tuhh** tracks, German- and English-taught **Master’s programmes** (including Technology Management double-degree Master/MBA), and four doctoral awards.\n\n- **Doctoral degrees awarded:** Under its Doctoral Degree Regulations (Promotionsordnung), TUHH awards **Dr.-Ing.** (engineering), **Dr. rer. nat.** (natural sciences), **Dr. rer. pol.** (economics and social sciences), and **Dr. phil.** (philosophy). Doctoral candidates first identify and contact a TUHH supervisor directly before applying to the doctoral committee (cumulative dissertations require written co-author confirmation of a >50% scientific contribution per included publication).',
        sourceUrls: [
          'https://www.tuhh.de/tuhh/en/tu-hamburg/profile',
          'https://www.tuhh.de/tuhh/en/studying/before-studying/degree-courses',
          'https://www.tuhh.de/tuhh/en/studying/before-studying/application',
          'https://www.tuhh.de/tuhh/en/studying/after-graduation/doctoral-degrees',
        ],
      },
      {
        headingEn: '2026–2027 Master’s application windows and mandatory online pre-check',
        bodyEn:
          'TUHH operates its own online application portal with separate windows for Summer Semester and Winter Semester Master’s intakes.\n\n- **Summer Semester window (1 December 2026 – 15 January 2027):** Open for all German-language Master’s programmes plus four English-language Master’s tracks: **Electrical Engineering and Information Technology**, **Informatik-Ingenieurwesen**, **Computer Science**, and **Naval Architecture and Ocean Engineering** (**International Industrial Engineering and Management** admits for the Winter Semester only).\n- **Winter Semester international Master’s (1 December 2026 – 1 March 2027):** Applications for all international English-language Master’s programmes — together with TUHH’s **required pre-check** — must be completed between **1 December 2026 and 1 March 2027**.\n\nThis guide provides general educational guidance, not German legal or immigration advice — verify programme-specific curriculum prerequisites, language certificates, semester fees, and German student-visa steps directly on tuhh.de.',
        sourceUrls: [
          'https://www.tuhh.de/tuhh/en/studying/before-studying/application',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When is the Winter Semester application deadline for international English Master’s programmes at TUHH?',
        answerEn:
          'TUHH opens applications — including the required pre-check — for all international English-language Master’s programmes for the upcoming Winter Semester from 1 December 2026 through 1 March 2027.',
        sourceUrls: ['https://www.tuhh.de/tuhh/en/studying/before-studying/application'],
      },
      {
        questionEn: 'Which English-language Master’s programmes at TUHH accept Summer Semester applications?',
        answerEn:
          'From 1 December 2026 to 15 January 2027, TUHH accepts Summer Semester applications for Electrical Engineering and Information Technology, Informatik-Ingenieurwesen, Computer Science, and Naval Architecture and Ocean Engineering (while International Industrial Engineering and Management is Winter-only).',
        sourceUrls: ['https://www.tuhh.de/tuhh/en/studying/before-studying/application'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['hamburg-university-of-technology'],
    relatedGuideSlugs: [
      'university-of-hamburg-admission-guide',
      'haw-hamburg-admission-guide',
      'karlsruhe-institute-of-technology-admission-guide',
    ],
    sources: [
      { label: 'TUHH — Profile & Guiding Principles', url: 'https://www.tuhh.de/tuhh/en/tu-hamburg/profile' },
      { label: 'TUHH — Degree Courses Overview', url: 'https://www.tuhh.de/tuhh/en/studying/before-studying/degree-courses' },
      { label: 'TUHH — Application Windows & Pre-Check (2026–2027)', url: 'https://www.tuhh.de/tuhh/en/studying/before-studying/application' },
      { label: 'TUHH — Doctoral Degrees & Habilitation', url: 'https://www.tuhh.de/tuhh/en/studying/after-graduation/doctoral-degrees' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['TUHH Hamburg admission guide', 'Hamburg University of Technology English Masters 2027'],
  },

  // ── 9. HAW Hamburg — Hamburg, Germany ─────────────────────────────────────
  {
    slug: 'haw-hamburg-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'HAW Hamburg Admission Guide: uni-assist & Fees',
    descriptionEn:
      'HAW Hamburg admissions: 39 Bachelor’s & 37 Master’s applied-sciences courses, uni-assist international evaluation, and EUR 400 semester contribution.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Scale & campuses', value: '16,675 students (3,098 international, 177 doctoral, WS 2025/26); Armgartstrasse, Bergedorf, Berliner Tor & Finkenau' },
      { label: 'Degree portfolio', value: '39 Bachelor’s (+3 joint Shanghai) & 37 Master’s courses (incl. cooperative & English-taught tracks)' },
      { label: 'International filing', value: 'Mandatory uni-assist credential evaluation (allow up to 8 weeks before deadline; Studienkolleg if needed)' },
      { label: 'Winter 2026/27 fee', value: 'No general tuition on most courses; EUR 400.00 semester contribution (incl. EUR 226.80 transit ticket)' },
    ],
    sections: [
      {
        headingEn: 'Practice-oriented Bachelor’s, Master’s, and cooperative programmes at HAW Hamburg',
        bodyEn:
          'Enrolling **16,675 students** (including **3,098 international students** and **177 doctoral students** in Winter Semester 2025/2026), **Hamburg University of Applied Sciences (HAW Hamburg)** delivers **39 Bachelor’s programmes** (plus 3 joint Bachelor’s courses with the University of Shanghai for Science and Technology) and **37 Master’s programmes** across its **Armgartstrasse**, **Bergedorf**, **Berliner Tor**, and **Finkenau** campuses.\n\n- **Applied study areas:** Courses span **Aviation and Automotive Systems**, **Sustainable Engineering**, **Computer Science and Digital Society**, **Electrical Engineering, Media and Information Technology**, **Design** (Communication Design, Illustration, Fashion/Costume Design), **Health** and **Life Sciences** (Biotechnology, Biomedical Engineering, Health Sciences), **Management, Governance and Media**, and **Social Work and Childhood Education**, with cooperative and part-time formats available.',
        sourceUrls: [
          'https://www.haw-hamburg.de/en/university/about-us/',
          'https://www.haw-hamburg.de/en/study/degree-courses-a-z/',
        ],
      },
      {
        headingEn: 'uni-assist international pathway and Winter 2026/27 EUR 400 semester contribution',
        bodyEn:
          'Domestic applicants apply via the **myHAW** portal, while international applicants holding non-German qualifications follow HAW Hamburg’s **uni-assist** workflow.\n\n- **uni-assist check & entrance tests:** HAW Hamburg states there are **no entrance exams** except for select courses in Design and Electrical Engineering, Media and Information Technology. Foreign school or university certificates must be formally evaluated by **uni-assist** (even if listed in the DAAD database); processing takes **up to 8 weeks**, so apply well ahead of programme deadlines (applicants whose school credential is not directly equivalent may complete a **Studienkolleg** preparatory year, normally requiring German proficiency).\n- **Tuition-free policy & EUR 400.00 semester contribution:** Most HAW Hamburg degrees charge **no tuition fees** (including for international students). For **Winter Semester 2026/27**, the mandatory semester contribution totals **EUR 400.00**: **EUR 101.00** Studierendenwerk, **EUR 22.10** Students’ Union (AStA), **EUR 226.80** public-transport semester ticket, **EUR 0.10** semester-ticket hardship fund, and **EUR 50.00** administrative fee (waived for eligible exchange/publicly funded visiting students).\n\nThis guide provides general educational guidance, not German financial or immigration advice — confirm course-specific deadlines, language proofs, and visa rules directly on haw-hamburg.de.',
        sourceUrls: [
          'https://www.haw-hamburg.de/en/study/',
          'https://www.haw-hamburg.de/en/international/international-students/applying-to-haw-hamburg/',
          'https://www.haw-hamburg.de/en/study/tuition-fees-living-expenses-and-scholarships/',
          'https://www.haw-hamburg.de/en/international/international-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much is the semester contribution at HAW Hamburg for Winter Semester 2026/27?',
        answerEn:
          'Most HAW Hamburg degree programmes charge no tuition fees; the Winter Semester 2026/27 semester contribution is EUR 400.00 (including EUR 226.80 for the public-transport semester ticket, EUR 101.00 Studierendenwerk, EUR 50.00 administrative fee, EUR 22.10 AStA, and EUR 0.10 hardship fund).',
        sourceUrls: ['https://www.haw-hamburg.de/en/study/tuition-fees-living-expenses-and-scholarships/'],
      },
      {
        questionEn: 'Do international applicants to HAW Hamburg need uni-assist?',
        answerEn:
          'Yes. HAW Hamburg requires foreign school or university credentials to be formally evaluated by uni-assist (taking up to 8 weeks before the programme deadline), even when the DAAD database indicates eligibility.',
        sourceUrls: ['https://www.haw-hamburg.de/en/international/international-students/applying-to-haw-hamburg/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['haw-hamburg'],
    relatedGuideSlugs: [
      'university-of-hamburg-admission-guide',
      'hamburg-university-of-technology-admission-guide',
      'hm-munich-admission-guide',
    ],
    sources: [
      { label: 'HAW Hamburg — About Us & 2025/2026 Facts', url: 'https://www.haw-hamburg.de/en/university/about-us/' },
      { label: 'HAW Hamburg — Study & myHAW Portal', url: 'https://www.haw-hamburg.de/en/study/' },
      { label: 'HAW Hamburg — Degree Courses A–Z', url: 'https://www.haw-hamburg.de/en/study/degree-courses-a-z/' },
      { label: 'HAW Hamburg — Winter 2026/27 Semester Contribution', url: 'https://www.haw-hamburg.de/en/study/tuition-fees-living-expenses-and-scholarships/' },
      { label: 'HAW Hamburg — Applying via uni-assist', url: 'https://www.haw-hamburg.de/en/international/international-students/applying-to-haw-hamburg/' },
      { label: 'HAW Hamburg — International Students Overview', url: 'https://www.haw-hamburg.de/en/international/international-students/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['HAW Hamburg admission guide', 'HAW Hamburg uni-assist EUR 400 semester contribution'],
  },

  // ── 10. Yokohama National University (YNU) — Yokohama, Japan ──────────────
  {
    slug: 'yokohama-national-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Yokohama National University (YNU) Guide',
    descriptionEn:
      'Yokohama National University (YNU) admissions: 5 colleges, 6 graduate schools, bilingual YOKOHAMA Socrates, YGEP-N1, and English graduate degrees.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Status & founding', value: 'National University Corporation in Yokohama, Japan (established 1949; incorporated 2004)' },
      { label: 'Academic structure', value: '5 undergraduate colleges & 6 graduate schools (Education, Economics/Business, Engineering, Urban, Env/Info)' },
      { label: 'International UG tracks', value: 'YOKOHAMA Socrates Program (bilingual EN/JP, launched Apr 2024) & YGEP-N1 (no prior JLPT required to apply)' },
      { label: 'English graduate tracks', value: 'All Graduate School of Engineering Science courses in English + IGSI, IMP, Economics, Business & Law PhD' },
    ],
    sections: [
      {
        headingEn: 'Five undergraduate colleges and six graduate schools in Yokohama',
        bodyEn:
          'Established in **1949** under Japan’s National School Establishment Law and incorporated as a **National University Corporation** in **2004**, **Yokohama National University (YNU)** organises undergraduate and graduate study across **five colleges** and **six graduate schools**.\n\n- **Five undergraduate colleges:** **Education**, **Economics**, **Business Administration**, **Engineering Science**, and **Urban Sciences**.\n- **Six graduate schools:** **Education**, **International Social Sciences** (Master’s and Doctoral tracks in Economics, Business Administration, International and Business Law, and Law), **Engineering Science**, **Environment and Information Sciences**, **Urban Innovation**, and the **Interfaculty Graduate School of Innovative and Practical Studies**.',
        sourceUrls: [
          'https://www.ynu.ac.jp/english/about/overview/history/',
          'https://www.ynu.ac.jp/english/education/',
          'https://global.ynu.ac.jp/en/admissions/graduate_outline/',
        ],
      },
      {
        headingEn: 'YOKOHAMA Socrates bilingual bachelor’s, YGEP-N1, and English-taught graduate pathways',
        bodyEn:
          'YNU offers both Japanese-medium and English-medium entry routes for international degree candidates, supported by MEXT, JICA, World Bank, CSC-YNU, and YNU’s post-2020 international tuition waiver programme.\n\n- **Undergraduate international routes:** Launched in **April 2024** within the College of Urban Sciences, the **YOKOHAMA Socrates Program** delivers a bilingual bachelor’s degree focused on social resilience and sustainability (initial coursework in English alongside Japanese language training, transitioning into Japanese-medium seminars and co-supervised graduation theses). For standard Japanese-taught undergraduate degrees, **YGEP-N1** (Yokohama Global Education Program, Standard and Pre-arrival Admission; July 2026 outlines published) targets JLPT N1-level proficiency while noting that applicants are **not required to take the JLPT prior to applying**.\n- **English-taught Master’s & Doctoral degrees:** While most other graduate classes run in Japanese, **all courses in the Graduate School of Engineering Science are taught in English**, supplemented by special English-taught Master’s tracks (Mechanical/Materials/Ocean Engineering, Chemistry & Life Science, Math/Physics/EE/CS, International Infrastructure **IGSI**, and **IMP**) and Doctoral tracks in Economics, Business Administration, Transnational Law and Policy, and Engineering.\n\nThis guide provides general educational guidance, not Japanese immigration or financial advice — confirm each college/graduate school’s current Japanese or English Application Guidelines and student-visa rules directly on ynu.ac.jp.',
        sourceUrls: [
          'https://www.ynu.ac.jp/english/admissions/',
          'https://global.ynu.ac.jp/en/admissions/college_outline/',
          'https://global.ynu.ac.jp/en/admissions/graduate_outline/',
          'https://global.ynu.ac.jp/en/admissions/allenglish/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Yokohama National University offer English-taught graduate programmes?',
        answerEn:
          'Yes. All courses at YNU’s Graduate School of Engineering Science are taught in English, alongside special English-taught Master’s and Doctoral programmes including IGSI, IMP, Economics, Business Administration, and Transnational Law and Policy.',
        sourceUrls: [
          'https://global.ynu.ac.jp/en/admissions/allenglish/',
          'https://www.ynu.ac.jp/english/admissions/',
        ],
      },
      {
        questionEn: 'What is the YOKOHAMA Socrates Program at YNU?',
        answerEn:
          'Launched in April 2024 in the College of Urban Sciences, the YOKOHAMA Socrates Program is a bilingual English/Japanese bachelor’s degree centred on social resilience and sustainability, combining initial English coursework and Japanese language training with Socratic seminars.',
        sourceUrls: ['https://global.ynu.ac.jp/en/admissions/college_outline/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['yokohama-national-university'],
    relatedGuideSlugs: [
      'yokohama-city-university-admission-guide',
      'kanagawa-university-admission-guide',
      'university-of-tokyo-admission-guide',
    ],
    sources: [
      { label: 'YNU — University History (1949–2004)', url: 'https://www.ynu.ac.jp/english/about/overview/history/' },
      { label: 'YNU — Education, Five Colleges & Six Graduate Schools', url: 'https://www.ynu.ac.jp/english/education/' },
      { label: 'YNU — Admissions and Aid Hub', url: 'https://www.ynu.ac.jp/english/admissions/' },
      { label: 'YNU Global — Undergraduate Admissions (YGEP-N1 & Socrates)', url: 'https://global.ynu.ac.jp/en/admissions/college_outline/' },
      { label: 'YNU Global — Graduate Student Admissions', url: 'https://global.ynu.ac.jp/en/admissions/graduate_outline/' },
      { label: 'YNU Global — Degree Programs Offered in English', url: 'https://global.ynu.ac.jp/en/admissions/allenglish/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Yokohama National University admission guide', 'YNU YOKOHAMA Socrates YGEP-N1 English Masters'],
  },

  // ── 11. Yokohama City University (YCU) — Yokohama, Japan ──────────────────
  {
    slug: 'yokohama-city-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Yokohama City University (YCU) Admission Guide',
    descriptionEn:
      'Yokohama City University admissions: municipal public university (1928), 5 schools incl. Data Science & Medicine, 6 graduate schools, and 2026–27 growth.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & heritage', value: '22-2 Seto, Kanazawa-ku, Yokohama (founding municipal college 1928; centennial in 2028)' },
      { label: 'Undergraduate schools', value: '5 schools: International Liberal Arts, Economics & Business, Science, Data Science, Medicine (Med/Nursing)' },
      { label: 'Graduate schools', value: '6 graduate schools, 2 affiliated research institutes & 2 affiliated hospitals' },
      { label: '2026–2027 expansions', value: 'Dept. of Science 120 -> 140 (Apr 2026); Faculty of Data Science 60 -> 120 (Apr 2027)' },
    ],
    sections: [
      {
        headingEn: 'Five undergraduate schools, six graduate schools, and 2026–2027 STEM expansions',
        bodyEn:
          'Recognising **1928** (the establishment of Yokohama Municipal Yokohama Commercial College) as its founding milestone ahead of its **2028 centennial**, **Yokohama City University (YCU)** is a municipal public university headquartered at **22-2 Seto, Kanazawa-ku, Yokohama 236-0027** with **five undergraduate schools**, **six graduate schools**, **two affiliated research institutes**, and **two affiliated hospitals**.\n\n- **Five undergraduate schools:** In 2018 YCU launched the metropolitan area’s first undergraduate Data Science school, and since 2019 operates the **School of International Liberal Arts**, **School of Economics and Business Administration**, **School of Science**, **School of Data Science**, and **School of Medicine** (Medical Course and Nursing Course). YCU increased Department of Science capacity from **120 to 140** in **April 2026** and plans to double Faculty of Data Science capacity from **60 to 120** in **April 2027**.\n- **Six graduate schools:** **Urban Social and Cultural Studies**, **International Management**, **Nanobioscience**, **Data Science**, **Medical Life Science**, and **Medicine**.',
        sourceUrls: [
          'https://www.yokohama-cu.ac.jp/english/about/index.html',
          'https://www.yokohama-cu.ac.jp/english/academics/Undergraduate/index.html',
          'https://www.yokohama-cu.ac.jp/english/academics/graduate/index.html',
        ],
      },
      {
        headingEn: 'Admissions structure, financial-aid policy, and international career support',
        bodyEn:
          'YCU maintains dedicated **Undergraduate**, **Graduate**, and **Non-Degree** admissions pathways alongside small-group seminar instruction and research supervision.\n\n- **Need-blind & financial-aid commitment:** YCU’s admissions portal states that the university admits and enrols students without regard to financial circumstances and supports demonstrated financial need for eligible local and international students (full domestic application guidelines are published on YCU’s Japanese website).\n- **Career development:** YCU’s **Career Support Center** delivers career-design workshops, resume advising, and an **International Student Career Development Program** from enrolment through graduation.\n\nThis guide provides general educational guidance, not Japanese immigration or financial advice — confirm active Japanese-language requirements, entrance examination dates, tuition schedules, and student-visa steps directly on yokohama-cu.ac.jp.',
        sourceUrls: [
          'https://www.yokohama-cu.ac.jp/english/admissions/index.html',
          'https://www.yokohama-cu.ac.jp/english/academics/index.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What five undergraduate schools does Yokohama City University operate?',
        answerEn:
          'YCU operates the School of International Liberal Arts, School of Economics and Business Administration, School of Science, School of Data Science, and School of Medicine (Medical and Nursing courses).',
        sourceUrls: ['https://www.yokohama-cu.ac.jp/english/academics/Undergraduate/index.html'],
      },
      {
        questionEn: 'How is Yokohama City University expanding enrolment in 2026 and 2027?',
        answerEn:
          'YCU increased Department of Science enrolment from 120 to 140 in April 2026 and announced doubling Faculty of Data Science enrolment capacity from 60 to 120 in April 2027.',
        sourceUrls: ['https://www.yokohama-cu.ac.jp/english/about/index.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['yokohama-city-university'],
    relatedGuideSlugs: [
      'yokohama-national-university-admission-guide',
      'kanagawa-university-admission-guide',
      'tokyo-metropolitan-university-admission-guide',
    ],
    sources: [
      { label: 'YCU — About & 2026–2027 Enrolment Expansions', url: 'https://www.yokohama-cu.ac.jp/english/about/index.html' },
      { label: 'YCU — Academics & Career Support', url: 'https://www.yokohama-cu.ac.jp/english/academics/index.html' },
      { label: 'YCU — Five Undergraduate Schools', url: 'https://www.yokohama-cu.ac.jp/english/academics/Undergraduate/index.html' },
      { label: 'YCU — Six Graduate Schools', url: 'https://www.yokohama-cu.ac.jp/english/academics/graduate/index.html' },
      { label: 'YCU — Admissions & Financial Aid Overview', url: 'https://www.yokohama-cu.ac.jp/english/admissions/index.html' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Yokohama City University admission guide', 'YCU Japan Data Science Medicine schools'],
  },

  // ── 12. Kanagawa University — Yokohama, Japan ─────────────────────────────
  {
    slug: 'kanagawa-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Kanagawa University (Yokohama) Admission Guide',
    descriptionEn:
      'Kanagawa University admissions: Yokohama & Minato Mirai campuses (11 faculties, 8 graduate schools), Kyuhisei scholarship exam, and international entry.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campuses & heritage', value: 'Yokohama Campus (Rokkakubashi) & 2021 Minato Mirai Campus (founded 1928; chartered 1949)' },
      { label: 'Academic structure', value: '11 faculties & 8 graduate schools consolidated in Yokohama since 2023' },
      { label: 'Domestic UG routes', value: 'Comprehensive, Recommendation, Kyuhisei Scholarship Exam, General Exam & Common Test Utilization' },
      { label: 'International support', value: 'Dedicated International Student Exam, tuition reductions, Buddy programme & Kuritaya Academia dorm' },
    ],
    sections: [
      {
        headingEn: 'Eleven faculties across Yokohama (Rokkakubashi) and Minato Mirai campuses',
        bodyEn:
          'Founded in Yokohama in **1928** as Yokohama Gakuin and chartered as **Kanagawa University** in **1949**, the university opened its urban **Minato Mirai Campus** in **2021** and consolidated all university faculties inside Yokohama in **2023** (serving approximately **20,000** total students across university, graduate, and affiliated schools).\n\n- **Yokohama Campus (Rokkakubashi, Kanagawa-ku — 8 faculties, 6 graduate schools):** Houses the Faculties of **Law**, **Economics**, **Human Sciences**, **Science**, **Engineering**, **Architecture**, **Chemistry and Life Sciences**, and **Informatics**, plus Graduate Schools of Law, Economics, Human Sciences, Science, Engineering, and History and Folklore Studies (with a library exceeding 1.5 million volumes).\n- **Minato Mirai Campus (Nishi-ku — 3 global faculties, 2 graduate schools):** Houses the Faculties of **Business Administration**, **Foreign Languages**, and **Cross-Cultural and Japanese Studies**, alongside Graduate Schools of Business Administration and Humanities.',
        sourceUrls: [
          'https://www.kanagawa-u.ac.jp/aboutus/timeline/',
          'https://www.kanagawa-u.ac.jp/aboutus/information/facilities/yokohama/',
          'https://www.kanagawa-u.ac.jp/aboutus/information/facilities/minatomirai/',
        ],
      },
      {
        headingEn: 'Entrance examination pathways, Kyuhisei scholarship test, and international admissions',
        bodyEn:
          'Kanagawa University administers web-based applications through its **Admissions Center** (3-26-1 Rokkakubashi, Kanagawa-ku, Yokohama) across undergraduate and Master’s/Doctoral tracks.\n\n- **Undergraduate selection tracks:** Domestic routes span **Comprehensive Selection** (holistic and aptitude types), **School Recommendation** (designated-school and public self-recommendation), Kanagawa University’s signature **Scholarship Student Examination (Kyuhisei Exam)** (originating in 1933), **General Entrance Examination**, and **Common Test for University Admissions Utilization**, plus transfer and adult-learner tracks.\n- **International student admissions & housing:** Foreign applicants apply through the dedicated **International Student Entrance Examination** (Gaikokujin Ryugakusei Nyushi). International Centers on both Yokohama campuses coordinate **tuition-reduction programmes**, **Buddy peer support**, biannual short-term Japanese language/culture courses, and housing including the **Kuritaya Academia** international dormitory (an 8-minute walk from Yokohama Campus).\n\nThis guide provides general educational guidance, not Japanese immigration or financial advice — confirm active 2027 examination guidelines, Japanese-proficiency thresholds, and visa procedures directly on kanagawa-u.ac.jp.',
        sourceUrls: [
          'https://www.kanagawa-u.ac.jp/admissions/',
          'https://www.kanagawa-u.ac.jp/admissions/faculty/about_application/',
          'https://www.kanagawa-u.ac.jp/international/about/',
          'https://www.kanagawa-u.ac.jp/aboutus/timeline/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which faculties are located at Kanagawa University’s Yokohama versus Minato Mirai campuses?',
        answerEn:
          'Yokohama Campus (Rokkakubashi) hosts 8 faculties (Law, Economics, Human Sciences, Science, Engineering, Architecture, Chemistry & Life Sciences, and Informatics) and 6 graduate schools, while Minato Mirai Campus hosts 3 faculties (Business Administration, Foreign Languages, and Cross-Cultural & Japanese Studies) and 2 graduate schools.',
        sourceUrls: [
          'https://www.kanagawa-u.ac.jp/aboutus/information/facilities/yokohama/',
          'https://www.kanagawa-u.ac.jp/aboutus/information/facilities/minatomirai/',
        ],
      },
      {
        questionEn: 'Does Kanagawa University offer a dedicated entrance route and housing for international students?',
        answerEn:
          'Yes. Kanagawa University administers a dedicated International Student Entrance Examination alongside tuition-reduction schemes, Buddy peer support, and the Kuritaya Academia international dormitory near Yokohama Campus.',
        sourceUrls: [
          'https://www.kanagawa-u.ac.jp/admissions/faculty/about_application/',
          'https://www.kanagawa-u.ac.jp/international/about/',
        ],
      },
    ],
    relatedExamSlugs: ['common-test-japan'],
    relatedCollegeSlugs: ['kanagawa-university'],
    relatedGuideSlugs: [
      'yokohama-national-university-admission-guide',
      'yokohama-city-university-admission-guide',
      'institute-of-science-tokyo-admission-guide',
    ],
    sources: [
      { label: 'Kanagawa University — University History (1928–2023)', url: 'https://www.kanagawa-u.ac.jp/aboutus/timeline/' },
      { label: 'Kanagawa University — Yokohama Campus', url: 'https://www.kanagawa-u.ac.jp/aboutus/information/facilities/yokohama/' },
      { label: 'Kanagawa University — Minato Mirai Campus', url: 'https://www.kanagawa-u.ac.jp/aboutus/information/facilities/minatomirai/' },
      { label: 'Kanagawa University — Admissions Portal', url: 'https://www.kanagawa-u.ac.jp/admissions/' },
      { label: 'Kanagawa University — Application Guidelines & Entrance Tracks', url: 'https://www.kanagawa-u.ac.jp/admissions/faculty/about_application/' },
      { label: 'Kanagawa University — International Support & Dormitory', url: 'https://www.kanagawa-u.ac.jp/international/about/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Kanagawa University Yokohama admission guide', 'Kanagawa University Minato Mirai Kyuhisei exam'],
  },

  // ── 13. JIIT Noida — Noida, Uttar Pradesh, India ──────────────────────────
  {
    slug: 'jiit-noida-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'JIIT Noida Admission Guide: JEE, 10+2 & PG',
    descriptionEn:
      'Jaypee Institute of Information Technology (JIIT) Noida: UGC Section 3 Deemed University, B.Tech. JEE & 10+2 tracks, GAT-B M.Tech., MBA, and Ph.D.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & status', value: 'A-10, Sector-62, Noida, Uttar Pradesh (est. 2001; UGC Section 3 Deemed University 2004)' },
      { label: 'Campus & scale', value: '46.94-acre campus, 5 hostels; flagship CSE & IT dept with 135+ faculty (80%+ Ph.D.)' },
      { label: 'B.Tech. entry routes', value: 'JEE-based, 10+2-based, B.Tech. Lateral Entry & Integrated M.Tech. Biotechnology (10+2)' },
      { label: 'Other degrees', value: 'BBA, B.Com., BCA, B.Sc., BA-JMC, M.Tech. (incl. GAT-B), MBA, MCA, M.Sc., M.Des., Ph.D. & Foreign Nationals' },
    ],
    sections: [
      {
        headingEn: 'UGC Section 3 Deemed University and credit-based programmes in Sector-62, Noida',
        bodyEn:
          'Established in **2001** and declared a **Deemed-to-be University** under **Section 3 of the UGC Act 1956** in **2004**, **Jaypee Institute of Information Technology (JIIT), Noida** operates a **46.94-acre** campus at **A-10, Sector-62, Noida-201309, Uttar Pradesh** with five hostels and a credit-based academic ordinance system.\n\n- **Flagship CSE & IT & multidisciplinary degrees:** Its founding **Department of Computer Science & Engineering and Information Technology** (135+ faculty, >80% Ph.D., 50+ computer labs) offers 3-year Diploma, 4-year **B.Tech.**, 5-year **Integrated M.Tech.**, 2-year **M.Tech.**, and **Ph.D.** tracks. Across the university and **Jaypee Business School**, JIIT’s ordinances cover **B.Tech. (4 years)**, **Integrated M.Tech. (5 years)**, **M.Tech. (2 years)**, **MBA (2 years)**, **MCA (2 years)**, **M.Sc. (2 years)**, **BBA (3 years)**, **B.Sc. (3/4 years)**, **BCA (3/4 years)**, **BA-JMC / MA-JMC**, 3-year **Diploma**, and **Ph.D.** programmes.',
        sourceUrls: [
          'https://www.jiit.ac.in/about-jiit',
          'https://www.jiit.ac.in/academics/academic-system-ordinances',
          'https://www.jiit.ac.in/academics/computer-science-and-it',
        ],
      },
      {
        headingEn: 'JEE-based, 10+2-based, GAT-B, and Foreign Nationals admission pathways',
        bodyEn:
          'JIIT publishes programme-wise online and offline application windows on its official Admission Procedures portal (cautioning applicants against touts or paid-seat claims).\n\n- **Undergraduate pathways:** **B.Tech.** admissions operate via separate **JEE-based** and **10+2-based** merit channels, alongside **B.Tech. / Integrated M.Tech. Biotechnology (10+2-based)**, **B.Tech. Lateral Entry**, **BCA**, **B.Sc.**, **BBA**, and **B.Com.**\n- **Postgraduate, Ph.D. & international routes:** Postgraduate entry covers **M.Tech.** (including a dedicated **GAT-B** track for M.Tech. Biotechnology), **MBA**, **M.Des.**, **M.Sc.**, **MCA**, **Ph.D.**, and a dedicated **Foreign Nationals** application category (admission enquiries: **admission@mail.jiit.ac.in**).\n\nThis guide provides general educational guidance, not financial or legal advice — confirm active 2027 brochure cut-offs, tuition fee structures, and seat status directly on jiit.ac.in.',
        sourceUrls: [
          'https://www.jiit.ac.in/prospective-student/admission/admission-procedures',
          'https://www.jiit.ac.in/academics/academic-system-ordinances',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can students apply for B.Tech. at JIIT Noida using Class 12 marks as well as JEE Main?',
        answerEn:
          'Yes. JIIT Noida’s Admission Procedures portal lists separate B.Tech. (JEE-based) and B.Tech. (10+2-based) application routes, alongside B.Tech. Lateral Entry and 10+2-based Biotechnology tracks.',
        sourceUrls: ['https://www.jiit.ac.in/prospective-student/admission/admission-procedures'],
      },
      {
        questionEn: 'Does JIIT Noida accept GAT-B and have a Foreign Nationals admission route?',
        answerEn:
          'Yes. JIIT publishes a dedicated GAT-B route for M.Tech. Biotechnology alongside a separate Foreign Nationals online/offline application category.',
        sourceUrls: ['https://www.jiit.ac.in/prospective-student/admission/admission-procedures'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gat-b'],
    relatedCollegeSlugs: ['jiit-noida'],
    relatedGuideSlugs: [
      'amity-university-noida-admission-guide',
      'fddi-noida-admission-guide',
      'how-to-get-admission-in-iit-kanpur',
    ],
    sources: [
      { label: 'JIIT Noida — About JIIT (2001 & UGC Section 3 Deemed University)', url: 'https://www.jiit.ac.in/about-jiit' },
      { label: 'JIIT Noida — Admission Procedures (JEE, 10+2, GAT-B & Foreign Nationals)', url: 'https://www.jiit.ac.in/prospective-student/admission/admission-procedures' },
      { label: 'JIIT Noida — Academic System & Ph.D. Ordinances', url: 'https://www.jiit.ac.in/academics/academic-system-ordinances' },
      { label: 'JIIT Noida — Department of CSE & IT', url: 'https://www.jiit.ac.in/academics/computer-science-and-it' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['JIIT Noida admission guide', 'Jaypee Institute of Information Technology JEE 10+2 GAT-B'],
  },

  // ── 14. Amity University Uttar Pradesh, Noida — Noida, UP, India ──────────
  {
    slug: 'amity-university-noida-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Amity University Noida Admission Guide',
    descriptionEn:
      'Amity University Uttar Pradesh (Noida) admissions: UGC-recognised private university, CUET acceptance, Admission Microsite, scholarships, and 2026 refunds.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Recognition & campus', value: 'Established by State Legislature Act & UGC-recognised; flagship Noida campus (Okhla Bird Sanctuary/Botanical Garden Metro)' },
      { label: 'Application & deposits', value: 'Opens Jan/Feb; INR 1,500 non-refundable form fee (Noida); INR 20,000 one-time academic security deposit' },
      { label: 'Entrance & categories', value: 'Accepts CUET scores (AY 2025–26 & 2026–27) plus Non-Sponsored & Sponsored selection categories' },
      { label: 'Noida merit waivers', value: '1st-year 100% (95%+ CBSE/ISC XII or 90+ CUET %ile + 85% XII) & 50% tiers; Amizone 2026 refund rules' },
    ],
    sections: [
      {
        headingEn: 'Admission Microsite process, CUET acceptance, and Non-Sponsored vs Sponsored tracks',
        bodyEn:
          'Established by an Act of the State Legislature and recognised by the **University Grants Commission (UGC)**, **Amity University Uttar Pradesh** operates its flagship **Noida** campus (near Okhla Bird Sanctuary and Botanical Garden Metro stations) across engineering, management (**Amity Business School**), law, sciences, fashion, and multidisciplinary fields.\n\n- **Online application & Admission Microsite:** UG and PG admissions commence in **January/February** with an **INR 1,500** non-refundable application fee at Noida (requiring scanned Class 10 board mark sheet and passport photograph; typical processing **2–3 working days**). All registration, selection, and offer status updates are communicated exclusively through the **Admission Microsite** (portal.amity.edu/login.aspx). Provisional applications are permitted before final 10+2 or graduation results, subject to original document submission at joining.\n- **CUET & selection categories:** Amity confirms accepting **CUET** scores (AY 2025–26 and AY 2026–27) and admits students into either **Non-Sponsored** (standard merit/fee) or **Sponsored** (differential cut-off/higher fee) categories. Admission requires a one-time **INR 20,000** academic security deposit, and published semester fees increase by approximately **5% each year**.',
        sourceUrls: [
          'https://www.amity.edu/about-university.aspx',
          'https://www.amity.edu/faqsAdmission.aspx',
        ],
      },
      {
        headingEn: 'Noida first-year merit scholarships and 2026 Amizone withdrawal refund rules',
        bodyEn:
          'Amity publishes campus-specific first-year merit scholarships (first-come-first-served, limited seats; continuation criteria apply from Year 2) alongside formal 2026 fee-withdrawal timelines.\n\n- **Noida campus Class XII & CUET tiers:** **100% first-year scholarship** for **>=95%** in CBSE/ISC Class XII (English + 3 academic subjects) or **>=90 CUET percentile + >=85% Class XII** (CBSE/ISC/State); **50% first-year scholarship** for **90–94.99%** CBSE/ISC Class XII or **85–89.99 CUET percentile + >=80% Class XII** (additional JEE Main, CLAT, NEET, IB, A-Level, and SAT/ACT tabs are published on amity.edu/scholarships/).\n- **2026 academic fee withdrawal scale (via Amizone + physical submission):** Up to 15 days before session start: **100%** semester fee + security deposit refund minus up to 5% processing charge (capped at **INR 5,000**); <15 days before start: **90%**; up to 15 days after start: **80%**; 16–30 days after start: **50%**; on/after 30 days: security deposit only (hostel refunds follow a separate 45/30/15-day pre-start schedule).\n\nThis guide provides general educational guidance, not financial or legal advice — confirm active Noida programme fee tables, scholarship deadlines, and prospectus terms directly on amity.edu.',
        sourceUrls: [
          'https://www.amity.edu/scholarships/',
          'https://www.amity.edu/admissions_guidelines.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Amity University Noida accept CUET scores?',
        answerEn:
          'Yes. Amity’s official Admission FAQs confirm accepting CUET scores in AY 2025–26 and AY 2026–27, and its Scholarship Scheme also publishes CUET percentile-based Noida scholarship tiers.',
        sourceUrls: [
          'https://www.amity.edu/faqsAdmission.aspx',
          'https://www.amity.edu/scholarships/',
        ],
      },
      {
        questionEn: 'How are admission withdrawal refunds processed at Amity University Noida?',
        answerEn:
          'Students must submit the withdrawal form on Amizone followed by a physical copy to the University; 2026 academic-fee refunds scale from 100% (minus up to 5%, max INR 5,000) up to 15 days before session start down to security deposit only from 30 days after session start.',
        sourceUrls: ['https://www.amity.edu/admissions_guidelines.aspx'],
      },
    ],
    relatedExamSlugs: ['cuet-ug'],
    relatedCollegeSlugs: ['amity-university-noida'],
    relatedGuideSlugs: [
      'jiit-noida-admission-guide',
      'fddi-noida-admission-guide',
      'university-of-lucknow-admission-guide',
    ],
    sources: [
      { label: 'Amity University — About University & UGC Recognition', url: 'https://www.amity.edu/about-university.aspx' },
      { label: 'Amity University Noida — Admission FAQs & CUET Policy', url: 'https://www.amity.edu/faqsAdmission.aspx' },
      { label: 'Amity University Noida — 2026 Withdrawal & Refund Guidelines', url: 'https://www.amity.edu/admissions_guidelines.aspx' },
      { label: 'Amity University — Scholarship Scheme Criteria', url: 'https://www.amity.edu/scholarships/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Amity University Noida admission guide', 'Amity Noida CUET scholarship refund 2026'],
  },

  // ── 15. FDDI Noida — Noida, Uttar Pradesh, India ──────────────────────────
  {
    slug: 'fddi-noida-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'FDDI Noida Admission Guide: AIST 2027 & Seats',
    descriptionEn:
      'FDDI Noida admissions: Institution of National Importance, 420 UG/PG seats, May 9, 2027 AIST exam, and CUET/UCEED/CAT/MAT/CEED national-score route.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Statutory status', value: 'Institution of National Importance (FDDI Act 2017) under Ministry of Commerce & Industry; est. 1986' },
      { label: 'Noida campus & seats', value: '10-acre Noida CoE: 290 UG seats (B.Des. Footwear/Fashion/Leather 80 each, BBA 50) & 130 PG seats' },
      { label: 'AIST 2027 exam date', value: 'May 9, 2027 (Paper-Based Test across 40 cities); forms Nov 16, 2026 – Apr 20, 2027' },
      { label: 'Fees & national scores', value: 'Form fee INR 600 (Gen/OBC-NCL/EWS) / INR 300 (SC/ST/PwD); accepts CUET/UCEED/CUET-PG/CAT/MAT/CEED' },
    ],
    sections: [
      {
        headingEn: 'Institution of National Importance status and Noida Centre of Excellence seat matrix',
        bodyEn:
          'Established in **1986** under the **Ministry of Commerce and Industry, Government of India**, and accorded **Institution of National Importance** status under the **FDDI Act 2017**, the **Footwear Design and Development Institute (FDDI)** operates **12 campuses** nationwide, anchored by its **10-acre Noida Centre of Excellence** (also established in 1986).\n\n- **FDDI Noida Undergraduate seats (4 Years / 8 Semesters):** **B.Des. (Footwear Design & Production)** — **80 seats**; **B.Des. (Fashion Design)** — **80 seats**; **B.Des. (Leather, Lifestyle & Product Design)** — **80 seats**; and **BBA (3+1 Years) Retail & Fashion Merchandise** — **50 seats**.\n- **FDDI Noida Postgraduate seats (2 Years / 4 Semesters):** **M.Des. (Footwear Design & Production)** — **50 seats**; **M.Des. (Fashion Design)** — **30 seats**; and **MBA (Retail & Fashion Merchandise)** — **50 seats**.',
        sourceUrls: [
          'https://fddiindia.com/about-us',
          'https://fddiindia.com/campus-noida',
        ],
      },
      {
        headingEn: 'AIST 2027–28 admission calendar and national entrance exam exemption route',
        bodyEn:
          'FDDI conducts admissions for **2027–28** primarily through its **All India Selection Test (AIST 2027)** alongside a percentile-mapped pathway for valid national entrance scorecards.\n\n- **AIST 2027 schedule & fees:** Online applications open **16 November 2026** and close **20 April 2027** (edit window **21–22 April 2027**; admit cards **3 May 2027**). The Paper-Based Test (PBT) is scheduled on **9 May 2027 (Sunday)** across **40 cities** (candidates select one exam city; tentative counselling **June 2027**). Non-refundable registration fees are **INR 600** (General/OBC-NCL/GEN-EWS) and **INR 300** (SC/ST/PwD), excluding payment-gateway charges.\n- **National-level exam alternative (2027–28):** Eligible candidates with valid **CUET** or **UCEED** scores (UG) or **CUET-PG**, **MAT**, **CAT**, or **CEED** scores (PG) may register online for 2027–28 with exemption from sitting AIST 2027 via aggregate-percentile mapping against AIST ranks (or for vacant post-counselling seats; if a candidate sits AIST 2027, their AIST performance determines rank).\n\nThis guide provides general educational guidance, not financial or legal advice — confirm active 2027–28 prospectus eligibility, fee structures, and counselling dates directly on fddiindia.com.',
        sourceUrls: [
          'https://fddiindia.com/admission-process',
          'https://fddiindia.com/Admission-in-UG&PG',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When is FDDI AIST 2027 scheduled, and what is the application fee?',
        answerEn:
          'FDDI AIST 2027 is scheduled as a Paper-Based Test on May 9, 2027 across 40 cities (applications open November 16, 2026 through April 20, 2027), with non-refundable registration fees of INR 600 for General/OBC-NCL/GEN-EWS and INR 300 for SC/ST/PwD candidates.',
        sourceUrls: ['https://fddiindia.com/admission-process'],
      },
      {
        questionEn: 'Can candidates use CUET, UCEED, CAT, MAT, or CEED scores instead of sitting FDDI AIST 2027?',
        answerEn:
          'Yes. For 2027–28, candidates holding valid UG (CUET, UCEED) or PG (CUET-PG, MAT, CAT, CEED) national-level entrance scores can apply online for AIST exemption via percentile mapping against AIST ranks (note that sitting AIST 2027 overrides the national score).',
        sourceUrls: ['https://fddiindia.com/Admission-in-UG&PG'],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'cuet-pg', 'uceed', 'ceed', 'cat', 'mat'],
    relatedCollegeSlugs: ['fddi-noida'],
    relatedGuideSlugs: [
      'jiit-noida-admission-guide',
      'amity-university-noida-admission-guide',
      'nift-raebareli-admission-guide',
    ],
    sources: [
      { label: 'FDDI — About Us (1986 & FDDI Act 2017)', url: 'https://fddiindia.com/about-us' },
      { label: 'FDDI — Noida Campus & Programme Seat Matrix', url: 'https://fddiindia.com/campus-noida' },
      { label: 'FDDI — AIST 2027–28 Calendar & 40 Exam Cities', url: 'https://fddiindia.com/admission-process' },
      { label: 'FDDI — UG & PG Admission via National Entrance Scores', url: 'https://fddiindia.com/Admission-in-UG&PG' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['FDDI Noida admission guide', 'FDDI AIST 2027 May 9 CUET UCEED seats'],
  },

  // ── 16. Radhey Hari Govt PG College — Kashipur, Uttarakhand, India ────────
  {
    slug: 'radhey-hari-government-pg-college-kashipur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'Radhey Hari Govt PG College Kashipur Guide',
    descriptionEn:
      'Radhey Hari Government PG College, Kashipur (Kumaun University): UGC 2(f)/12(B), B.A./B.Sc./B.Com. & 13 PG tracks, NCTE B.Ed. exam, and IGNOU centre.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & affiliation', value: '33-acre Bazpur Road campus, Kashipur (U.S. Nagar, Uttarakhand; est. 1973; Kumaun University, Nainital)' },
      { label: 'Recognition', value: 'UGC Sections 2(f) & 12(B); two-year B.Ed. approved by NCTE Jaipur' },
      { label: 'Regular UG & PG', value: '3 faculties (Arts, Science, Commerce): merit entry (10+2 >=40%, 5% SC/ST relaxation), 13 PG & Ph.D.' },
      { label: 'Professional & IGNOU', value: 'Self-financed B.Ed. (Kumaun Univ. entrance, INR 35,000), Tourism Diploma, M.A. Yoga & 32 IGNOU courses' },
    ],
    sections: [
      {
        headingEn: 'Arts, Science, and Commerce faculties under Kumaun University, Nainital',
        bodyEn:
          'Established in **1973** on a **33-acre** campus along Bazpur Road in **Kashipur (Udham Singh Nagar, Uttarakhand)**, **Radhey Hari Government Postgraduate College** is a co-educational state college affiliated to **Kumaun University, Nainital** and recognised by the **UGC** under **Sections 2(f) and 12(B)**.\n\n- **Undergraduate programmes (3-year merit entry):** Requires Intermediate (**10+2**) with at least **40% marks** (5% relaxation for SC/ST candidates) across **B.A.** (480 seats per subject across Hindi Lit, English Lit, History, Sociology, Economics, Political Science, Education, Home Science, Sanskrit, and Geography), **B.Sc.** (240 seats across Maths, Physics, Chemistry, Botany, and Zoology), and **B.Com.** (480 seats across Management, Accounts, and Business Economics groups).\n- **Postgraduate & Ph.D. programmes:** **13 PG programmes** governed by Kumaun University norms — **M.A.** (minimum 40% in same-subject B.A.; up to 80 seats per subject, 20 in Geography), **M.Sc.** (minimum 45% in B.Sc.; Maths 80, Physics/Chemistry/Botany/Zoology 36 each), and **M.Com.** (96 seats; minimum 40% in B.Com.) — plus **Ph.D.** research in Science, Arts, and Commerce.',
        sourceUrls: [
          'https://rhgpgckashipur.ac.in/about-college/',
          'https://rhgpgckashipur.ac.in/academic-courses/',
        ],
      },
      {
        headingEn: 'NCTE-approved B.Ed. entrance route, self-financed diplomas, and IGNOU study centre',
        bodyEn:
          'Alongside regular state-aided degrees, Radhey Hari Government PG College conducts self-financed professional programmes and hosts an **IGNOU** study centre.\n\n- **Two-year B.Ed. (self-financed):** Approved by **NCTE, Jaipur** and affiliated to Kumaun University, Nainital (published fee **INR 35,000**; page notes a single 100-seat batch alongside an intake table listing 110 — verify active sanctioned intake each cycle). Admission is granted strictly on merit from the **Kumaun University, Nainital B.Ed. Entrance Examination**.\n- **Additional professional & IGNOU offerings:** Published self-financed courses include the **Diploma in Tourism Studies & Hotel Management** (10+2 eligibility; published fee **INR 4,000**), **M.A. in Yoga** (graduate eligibility; **INR 7,500**), **PG Diploma in Yoga and Holistic Health**, and **32 IGNOU programmes/certificate courses** (published range **INR 1,600–10,000**).\n\nThis guide provides general educational guidance, not financial advice — verify active Uttarakhand higher-education portals, NEP credit structures, seat counts, and current fee notifications directly on rhgpgckashipur.ac.in and Kumaun University notices.',
        sourceUrls: [
          'https://rhgpgckashipur.ac.in/about-college/',
          'https://rhgpgckashipur.ac.in/professional-courses/',
          'https://rhgpgckashipur.ac.in/department-of-b-ed/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are undergraduate and B.Ed. admissions conducted at Radhey Hari Government PG College, Kashipur?',
        answerEn:
          'Regular B.A., B.Sc., and B.Com. admissions are merit-based on 10+2 marks (minimum 40%, 5% relaxation for SC/ST) under Kumaun University rules, whereas self-financed two-year B.Ed. admissions require qualifying the Kumaun University, Nainital entrance examination.',
        sourceUrls: [
          'https://rhgpgckashipur.ac.in/academic-courses/',
          'https://rhgpgckashipur.ac.in/department-of-b-ed/',
        ],
      },
      {
        questionEn: 'Which university is Radhey Hari Government PG College, Kashipur affiliated to?',
        answerEn:
          'The college is affiliated to Kumaun University, Nainital, is recognised by the UGC under Sections 2(f) and 12(B), and also hosts an on-campus IGNOU study centre.',
        sourceUrls: ['https://rhgpgckashipur.ac.in/about-college/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['radhey-hari-government-pg-college-kashipur'],
    relatedGuideSlugs: [
      'government-polytechnic-kashipur-admission-guide',
      'how-to-get-admission-in-iim-kashipur',
      'hnbgu-srinagar-garhwal-admission-guide',
    ],
    sources: [
      { label: 'RHGPGC Kashipur — About College (1973 & Kumaun University)', url: 'https://rhgpgckashipur.ac.in/about-college/' },
      { label: 'RHGPGC Kashipur — Academic Courses & Eligibility', url: 'https://rhgpgckashipur.ac.in/academic-courses/' },
      { label: 'RHGPGC Kashipur — Professional Courses & Fees', url: 'https://rhgpgckashipur.ac.in/professional-courses/' },
      { label: 'RHGPGC Kashipur — Department of B.Ed. (NCTE Jaipur)', url: 'https://rhgpgckashipur.ac.in/department-of-b-ed/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Radhey Hari Government PG College Kashipur admission', 'RHGPGC Kashipur Kumaun University BEd'],
  },

  // ── 17. Government Polytechnic, Kashipur — Kashipur, Uttarakhand, India ───
  {
    slug: 'government-polytechnic-kashipur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'Government Polytechnic Kashipur Admission Guide',
    descriptionEn:
      'Government Polytechnic, Kashipur (Uttarakhand): established 1975, UBTE Roorkee affiliation, JEEP entrance exam & counselling, and 10 diploma courses.',
    readMinutes: 3,
    keyFacts: [
      { label: 'Location & founding', value: 'Manpur Road, Kashipur, Udham Singh Nagar, Uttarakhand (established 1975)' },
      { label: 'Affiliating board', value: 'Uttarakhand Board of Technical Education (UBTE), Roorkee' },
      { label: 'Entrance & selection', value: 'Annual UBTE Roorkee Joint Entrance Examination Polytechnics (JEEP) & counselling' },
      { label: '10 diploma branches', value: 'Agricultural, Chemical, Chemical (Paint), Civil, CSE, Electronics, Electrical, IT, Mechanical & Pharmacy' },
    ],
    sections: [
      {
        headingEn: 'Ten state-board diploma branches in engineering, agriculture, and pharmacy',
        bodyEn:
          'Established in **1975** on **Manpur Road, Kashipur (Udham Singh Nagar, Uttarakhand)**, **Government Polytechnic, Kashipur** is a public technical institute affiliated to the **Uttarakhand Board of Technical Education (UBTE), Roorkee**.\n\n- **Ten published diploma courses:** **Agricultural Engineering**, **Chemical Engineering** (noted by the institute as uniquely offered among Uttarakhand government polytechnics at Kashipur), **Chemical Engineering (Paint)**, **Civil Engineering**, **Computer Science and Engineering**, **Electronics Engineering**, **Electrical Engineering**, **Information Technology**, **Mechanical Engineering**, and **Pharmacy**.',
        sourceUrls: [
          'https://gpkashipur.in/about-us/',
          'https://gpkashipur.in/courses/',
        ],
      },
      {
        headingEn: 'UBTER JEEP entrance examination and counselling process',
        bodyEn:
          'Admission to **Government Polytechnic, Kashipur** follows Uttarakhand’s state technical-education entrance cycle administered by **UBTE Roorkee**.\n\n- **JEEP & counselling:** Candidates appear in the annual **Joint Entrance Examination Polytechnics (JEEP)** conducted by **UBTE Roorkee**; qualifying candidates are allotted seats across Government Polytechnic, Kashipur’s diploma branches through state counselling (including spot/offline counselling rounds where published by the institute).\n- **Institute contact:** Official campus desk at **Manpur Road, Kashipur, U.S. Nagar, Uttarakhand** (phone 05947-297200 — confirm active admission notices and AICTE Extension of Approval circulars directly on gpkashipur.in and UBTER portals).\n\nThis guide provides general educational guidance, not legal or financial advice — confirm active JEEP registration schedules, reservation norms, and annual diploma fee structures directly with UBTE Roorkee and gpkashipur.in.',
        sourceUrls: [
          'https://gpkashipur.in/about-us/',
          'https://gpkashipur.in/contact/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance exam is required for Government Polytechnic, Kashipur?',
        answerEn:
          'Admission is based on qualifying the annual Joint Entrance Examination Polytechnics (JEEP) conducted by the Uttarakhand Board of Technical Education (UBTE), Roorkee, followed by state counselling.',
        sourceUrls: ['https://gpkashipur.in/about-us/'],
      },
      {
        questionEn: 'What diploma courses are offered at Government Polytechnic, Kashipur?',
        answerEn:
          'Government Polytechnic, Kashipur lists 10 diploma courses: Agricultural Engineering, Chemical Engineering, Chemical Engineering (Paint), Civil Engineering, Computer Science and Engineering, Electronics Engineering, Electrical Engineering, Information Technology, Mechanical Engineering, and Pharmacy.',
        sourceUrls: ['https://gpkashipur.in/courses/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['government-polytechnic-kashipur'],
    relatedGuideSlugs: [
      'radhey-hari-government-pg-college-kashipur-admission-guide',
      'how-to-get-admission-in-iim-kashipur',
      'coer-university-roorkee-admission-guide',
    ],
    sources: [
      { label: 'Government Polytechnic Kashipur — About Us & UBTE JEEP', url: 'https://gpkashipur.in/about-us/' },
      { label: 'Government Polytechnic Kashipur — Ten Diploma Courses', url: 'https://gpkashipur.in/courses/' },
      { label: 'Government Polytechnic Kashipur — Contact & Address', url: 'https://gpkashipur.in/contact/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Government Polytechnic Kashipur admission guide', 'GP Kashipur UBTER JEEP diploma courses'],
  },
];
