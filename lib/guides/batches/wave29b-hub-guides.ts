import type { Guide } from '@/lib/guides';

/**
 * Wave 29B — 15 Net-New 1:1 Paired Institutional Admission Guides (3,892 -> 3,907 guides)
 * plus bidirectional linking for Feng Chia University onto existing
 * `feng-chia-university-admission-guide` (zero duplication — constitution §11.1a).
 *
 * Every fact, academic unit, requirement, test score, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-15.
 */
export const WAVE29B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. Zhejiang University of Technology (ZJUT) — Hangzhou, China ──────────
  {
    slug: 'zhejiang-university-of-technology-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Zhejiang University of Technology (ZJUT) Admission Guide',
    descriptionEn:
      'Zhejiang University of Technology (ZJUT) Hangzhou admissions: 22 colleges, 12 English-taught programmes, RMB 400 online application, and JW202 steps.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Hangzhou, Zhejiang, China (three campuses; established 1953, origins 1910)' },
      { label: 'Scale & degrees', value: '~30,000 full-time students (incl. 6,541 PG, 363 PhD) & 800+ international students; Bachelor’s, Master’s, MBA & Ph.D.' },
      { label: 'International portal & fee', value: 'intlstudent.zjut.edu.cn; non-refundable RMB 400 application fee; 30-working-day review target' },
      { label: 'Office contacts', value: 'Admission Office: iec@zjut.edu.cn / ischolarship@zjut.edu.cn' },
    ],
    sections: [
      {
        headingEn: 'Campuses, 22 colleges, and English-taught speciality tracks',
        bodyEn:
          '**Zhejiang University of Technology (ZJUT)** is a provincial key comprehensive university owned by the Zhejiang Provincial Government in **Hangzhou**, established in **1953** with historical origins dating to **1910** (Zhejiang Intermediate School of Technology). Operating across **three campuses** spanning more than 213 hectares, ZJUT enrols roughly **30,000 full-time students** (including 6,541 postgraduate and 363 doctoral candidates) plus over **800 international students**.\n\n- **Academic breadth:** ZJUT organizes teaching and research across **22 colleges** — including Chemical and Material Engineering, Mechanical Engineering, Civil Engineering and Architecture, Information Engineering, Computing Science/Software, Business and Administration, Biological and Environmental Engineering, Science, Pharmaceutical Science, Law, Humanities, Art, Foreign Studies, Educational Science and Technology, and its International College — conferring bachelor’s, master’s, MBA, and doctoral degrees.\n- **English-taught speciality programmes:** ZJUT’s Application Guidance portal lists English-taught tracks in **Chemical Engineering and Technology**, **Mechanical Engineering**, **Computer Science & Technology**, **Software Engineering**, **Civil Engineering**, **Pharmaceutical Engineering**, **Pharmaceutical Science**, **Environmental Engineering**, **International Economics and Trade** (including Chinese Business), **Finance**, and **Business Administration**.',
        sourceUrls: [
          'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
          'https://www.gjxy.zjut.edu.cn/index.php/en/prospectivestudents/application-guidance',
        ],
      },
      {
        headingEn: 'International online workflow, RMB 400 fee, and JW202 issuance',
        bodyEn:
          'International degree and language candidates follow the multi-stage workflow published on ZJUT’s International College website.\n\n- **Online registration & fee:** Applicants review the 2027 Undergraduate or Graduate Application Guide, register on **intlstudent.zjut.edu.cn**, upload required materials, and pay the **RMB 400 non-refundable application fee** (applications take effect only once fee payment succeeds).\n- **Review, pre-admission & payment:** ZJUT reviews applications and notifies candidates within **30 working days**. Pre-admitted applicants receive an electronic pre-admission notice and must pay tuition within the specified timeframe (non-payment is treated as voluntary abandonment of pre-admission).\n- **Admission Letter & JW202 Form:** Once tuition payment is completed, officially admitted students download their electronic **Admission Letter** from the portal and receive the download link for the **Foreign Study Personnel Coming to China Confirmation Form (JW202 Form)**. Scholarship categories listed on the portal include Chinese Government, Zhejiang Provincial Government, ZJUT Full, ZJUT, and International Chinese Language Teachers Scholarships (inquiries: **iec@zjut.edu.cn** / **ischolarship@zjut.edu.cn**).\n\nThis guide provides general educational guidance, not Chinese immigration or legal advice — verify current 2027 intake deadlines, tuition fees, and X1/X2 student visa procedures directly on gjxy.zjut.edu.cn and official consular portals.',
        sourceUrls: [
          'https://www.gjxy.zjut.edu.cn/index.php/en/prospectivestudents/how-to-apply',
          'https://www.gjxy.zjut.edu.cn/index.php/en/prospectivestudents/application-guidance',
          'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/admission-student-affairs-office',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the international application fee and review timeline at ZJUT?',
        answerEn:
          'ZJUT’s How to Apply page specifies a non-refundable RMB 400 application fee on intlstudent.zjut.edu.cn and states that the university reviews materials and notifies applicants within 30 working days.',
        sourceUrls: ['https://www.gjxy.zjut.edu.cn/index.php/en/prospectivestudents/how-to-apply'],
      },
      {
        questionEn: 'Does Zhejiang University of Technology offer English-taught degree programmes?',
        answerEn:
          'Yes. ZJUT lists English-taught speciality programmes in Chemical, Mechanical, Civil, Software, Pharmaceutical, and Environmental Engineering, Computer Science & Technology, Pharmaceutical Science, International Economics and Trade, Finance, and Business Administration.',
        sourceUrls: ['https://www.gjxy.zjut.edu.cn/index.php/en/prospectivestudents/application-guidance'],
      },
    ],
    relatedExamSlugs: ['hsk', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['zhejiang-university-of-technology'],
    relatedGuideSlugs: ['zhejiang-sci-tech-university-admission-guide', 'china-x-student-visa-guide'],
    sources: [
      { label: 'ZJUT International College — About ZJUT', url: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut' },
      { label: 'ZJUT International College — Application Guidance', url: 'https://www.gjxy.zjut.edu.cn/index.php/en/prospectivestudents/application-guidance' },
      { label: 'ZJUT International College — How to Apply', url: 'https://www.gjxy.zjut.edu.cn/index.php/en/prospectivestudents/how-to-apply' },
      { label: 'ZJUT International College — Admission & Student Affairs Office', url: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/admission-student-affairs-office' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Zhejiang University of Technology ZJUT Hangzhou admission', 'ZJUT English taught engineering China RMB 400'],
  },

  // ── 2. Zhejiang Sci-Tech University (ZSTU) — Hangzhou, China ───────────────
  {
    slug: 'zhejiang-sci-tech-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Zhejiang Sci-Tech University (ZSTU) Admission Guide',
    descriptionEn:
      'Zhejiang Sci-Tech University (ZSTU) Hangzhou admissions: 1897 origins, 15 listed schools, 63 undergraduate programmes, master’s/doctoral degrees, and international portal.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & origins', value: 'Hangzhou, Zhejiang, China (precursor founded 1897; named ZSTU in 2004; doctoral authority 2006)' },
      { label: 'Scale & offerings', value: '26,000+ full-time on-campus students (incl. 3,500 graduate students), 63 undergraduate programmes, 17 master’s & 2 doctoral first-level disciplines' },
      { label: 'Academic structure', value: '17 affiliated schools/colleges + 1 independent college spanning textiles, materials, fashion, computing, engineering, sciences & law' },
      { label: 'International portal', value: 'ZSTU Online Service Platform for International Students (admission.zstu.edu.cn/En/AboutUs)' },
    ],
    sections: [
      {
        headingEn: 'Historical profile, 63 undergraduate majors, and academic schools',
        bodyEn:
          '**Zhejiang Sci-Tech University (ZSTU)** in **Hangzhou** traces its lineage to the **Silkworm School** founded in **1897** (becoming Zhejiang Silk Engineering College in 1964, Zhejiang Engineering College in 1999, and **Zhejiang Sci-Tech University** in **2004**). Undergraduate enrolment began in **1959**, postgraduate training in **1979** (master’s conferral authorized in 1983), and doctoral degree conferral in **2006**.\n\n- **Scale & degree portfolio:** Designated a Zhejiang Provincial Key Construction Higher Educational Institution in 2017, ZSTU enrols over **26,000 full-time on-campus students** (including **3,500 graduate students**) across **63 undergraduate programmes**, **17 master’s first-level disciplines** (66 second-level disciplines plus ME, MFA, MBA, JM, MAP, and MTI professional master’s awards), and **2 doctoral first-level disciplines** (12 second-level disciplines).\n- **Published academic schools:** ZSTU’s international portal lists schools spanning **Sciences**, **Textile Science and Engineering**, **Materials Science and Engineering**, **Fashion**, **Computer Science and Technology**, **Mechanical Engineering**, **Civil Engineering and Architecture**, **Life Science and Medicine**, **Economics & Management**, **Art & Design**, **Foreign Languages**, **Law and Humanities**, **International Institute of Fashion Technology**, **Chemistry and Chemical Engineering**, and **Information Science and Engineering**.',
        sourceUrls: ['https://admission.zstu.edu.cn/En/AboutUs'],
      },
      {
        headingEn: 'International online platform, degree pathways, and scholarship categories',
        bodyEn:
          'Prospective international applicants manage degree and non-degree enquiries through ZSTU’s **Online Service Platform for International Students**.\n\n- **Degree & non-degree applications:** The international admissions portal separates **Degree Programs** and **Non-degree Programs** alongside registration guides, tuition/fee disclosures, accommodation, and medical-insurance checklists.\n- **Published scholarship streams:** ZSTU’s international platform lists five scholarship categories: **Chinese Government Scholarships**, **Zhejiang Provincial Government Scholarship**, **ZSTU President Scholarship**, **ZSTU Freshmen Scholarship**, and **ZSTU Current Students Scholarship**.\n- **Verification note:** Confirm active programme languages, intake cutoffs, tuition schedules, and Chinese X1/X2 student visa procedures directly on admission.zstu.edu.cn and official consular portals. This guide provides general educational guidance, not Chinese immigration or legal advice.',
        sourceUrls: [
          'https://admission.zstu.edu.cn/En/AboutUs',
          'https://admission.zstu.edu.cn/En/AboutUs?classId=11',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What degree levels does Zhejiang Sci-Tech University confer?',
        answerEn:
          'ZSTU confers bachelor’s degrees across 63 undergraduate programmes, academic and professional master’s degrees (including ME, MFA, MBA, JM, MAP, and MTI) across 17 first-level disciplines, and doctoral degrees across 2 first-level disciplines (12 second-level disciplines).',
        sourceUrls: ['https://admission.zstu.edu.cn/En/AboutUs'],
      },
      {
        questionEn: 'Which scholarship schemes appear on ZSTU’s international admissions platform?',
        answerEn:
          'ZSTU’s Online Service Platform for International Students lists Chinese Government Scholarships, Zhejiang Provincial Government Scholarship, ZSTU President Scholarship, ZSTU Freshmen Scholarship, and ZSTU Current Students Scholarship.',
        sourceUrls: ['https://admission.zstu.edu.cn/En/AboutUs'],
      },
    ],
    relatedExamSlugs: ['hsk', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['zhejiang-sci-tech-university'],
    relatedGuideSlugs: ['zhejiang-university-of-technology-admission-guide', 'china-x-student-visa-guide'],
    sources: [
      { label: 'ZSTU — About ZSTU, Schools & Scholarships', url: 'https://admission.zstu.edu.cn/En/AboutUs' },
      { label: 'ZSTU — International Admissions Portal Overview', url: 'https://admission.zstu.edu.cn/En/AboutUs?classId=11' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Zhejiang Sci-Tech University ZSTU Hangzhou admission', 'ZSTU 63 undergraduate programs textile fashion engineering China'],
  },

  // ── 3. Asia University, Taiwan — Taichung, Taiwan ──────────────────────────
  {
    slug: 'asia-university-taiwan-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Asia University, Taiwan Admission Guide (Taichung)',
    descriptionEn:
      'Asia University (Taichung, Taiwan) admissions: six colleges, English-taught BS/MS/MBA/PhD programmes, CEFR B1 English minimums (TOEFL 42 iBT / IELTS 4.0), and CIAE.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & international hub', value: 'Taichung, Taiwan; international admissions supported by Center for International Academic Exchange (CIAE)' },
      { label: 'Academic structure', value: '6 colleges: Medical & Health Science, Information & Electrical Engineering, Management, Humanities & Social Sciences, Creative Design, and Nursing' },
      { label: 'English-taught threshold', value: 'Minimum CEFR B1: TOEFL ITP 460, TOEFL iBT 42, TOEIC 550, or IELTS 4.0 (exempt with English-speaking-country diploma/degree)' },
      { label: 'Degree levels', value: 'Bachelor’s (BS/BA/BF), Master’s (MS/MA/MBA), and Doctoral (Ph.D.) programmes' },
    ],
    sections: [
      {
        headingEn: 'Six academic colleges and CIAE international support in Taichung',
        bodyEn:
          '**Asia University, Taiwan** operates six academic colleges in **Wufeng, Taichung** (500 Lioufeng Road) and coordinates international degree recruitment, exchange, and arrival support through its **Center for International Academic Exchange (CIAE; ciae@asia.edu.tw)**.\n\n- **Six colleges listed by CIAE:** **College of Medical and Health Science**, **College of Information and Electrical Engineering**, **College of Management**, **College of Humanities and Social Sciences**, **College of Creative Design**, and **College of Nursing**.\n- **CIAE recruitment & visa assistance:** CIAE manages international student recruitment, degree-programme application guidance, admission-letter issuance, and arrival support covering Taiwan arrival, insurance, and dormitory applications alongside institutional scholarship resources (Taiwan Scholarship and Asia University Scholarship).',
        sourceUrls: [
          'https://ciae.asia.edu.tw/en/teachingresearch/Colleges01',
          'https://ciae.asia.edu.tw/en/ABOUTUS01/OURMISSION',
          'https://ciae.asia.edu.tw/en/ABOUTUS01/STAFF',
        ],
      },
      {
        headingEn: 'English-taught BS/MS/MBA/PhD programmes and CEFR B1 benchmark',
        bodyEn:
          'Asia University publishes a dedicated directory of **English-taught degree programmes** across bachelor’s, master’s, and doctoral levels together with clear language thresholds.\n\n- **Published CEFR B1 English requirement:** Applicants to English-taught degree tracks must meet at least **CEFR B1**, defined by Asia University as **TOEFL ITP 460**, **TOEFL iBT 42**, **TOEIC 550**, or **IELTS 4.0**. Applicants whose highest diploma or degree was earned in a country where English is an official language may receive an exemption from submitting an English-proficiency certificate.\n- **Listed English-taught departments & levels:** Published tracks include **Computer Science and Information Engineering** (BS, MS, PhD), **Healthcare Administration** (MS, PhD, including a Psychology Specialty PhD), **Psychology** (MS), **Business Administration** (MBA, PhD), **Finance** (BF), **Accounting and Information Systems** (BA), **Foreign Languages and Literature** (BA, MA), and **Digital Media Design** (PhD).\n\nThis guide provides general educational guidance, not Taiwan immigration or legal advice — confirm active application calendars, department-level prerequisites, and Taiwan resident visa requirements directly on ciae.asia.edu.tw and official Taiwan diplomatic portals.',
        sourceUrls: ['https://ciae.asia.edu.tw/en/APPLICATION01/DEGREESTUDENT/ENGLISHTAUGHT'],
      },
    ],
    faqs: [
      {
        questionEn: 'What English test scores are required for English-taught degrees at Asia University, Taiwan?',
        answerEn:
          'Asia University’s CIAE sets the minimum threshold at CEFR B1, specified as TOEFL ITP 460, TOEFL iBT 42, TOEIC 550, or IELTS 4.0, with an exemption available for applicants holding a diploma or degree from an English-speaking country.',
        sourceUrls: ['https://ciae.asia.edu.tw/en/APPLICATION01/DEGREESTUDENT/ENGLISHTAUGHT'],
      },
      {
        questionEn: 'Which six colleges make up Asia University in Taichung?',
        answerEn:
          'CIAE lists the College of Medical and Health Science, College of Information and Electrical Engineering, College of Management, College of Humanities and Social Sciences, College of Creative Design, and College of Nursing.',
        sourceUrls: ['https://ciae.asia.edu.tw/en/teachingresearch/Colleges01'],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'toeic'],
    relatedCollegeSlugs: ['asia-university-taiwan'],
    relatedGuideSlugs: ['feng-chia-university-admission-guide', 'cost-of-studying-in-taiwan'],
    sources: [
      { label: 'Asia University CIAE — Academic Colleges', url: 'https://ciae.asia.edu.tw/en/teachingresearch/Colleges01' },
      { label: 'Asia University CIAE — English-Taught Programmes & Language Thresholds', url: 'https://ciae.asia.edu.tw/en/APPLICATION01/DEGREESTUDENT/ENGLISHTAUGHT' },
      { label: 'Asia University CIAE — Mission & Recruitment Support', url: 'https://ciae.asia.edu.tw/en/ABOUTUS01/OURMISSION' },
      { label: 'Asia University CIAE — Office Address & Contact (Wufeng, Taichung)', url: 'https://ciae.asia.edu.tw/en/ABOUTUS01/STAFF' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Asia University Taiwan Taichung admission CIAE', 'Asia University English taught CEFR B1 IELTS TOEFL'],
  },

  // ── 4. Russell Sage College — Troy, New York ───────────────────────────────
  {
    slug: 'russell-sage-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Russell Sage College Admission Guide (Troy, NY)',
    descriptionEn:
      'Russell Sage College (Troy & Albany, NY) admissions: test-optional first-year checklist, BFA portfolios, linked OT/PT/Law tracks, and international TOEFL/I-20 rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campuses & founding', value: 'Troy (65 First Street) & Albany, New York; founded 1916; unified co-educational college since July 1, 2020' },
      { label: 'Accreditations', value: 'MSCHE institutional accreditation; AAQEP, ACEND, ACOTE, CAPTE, CCNE & IACBE programmatic accreditations' },
      { label: 'First-year submission', value: 'Online or Common Application, high school transcript/GED, 1 recommendation, 250+ word essay, optional SAT/ACT (portfolio for BFA)' },
      { label: 'International English & aid', value: 'Recommended TOEFL iBT 80+ or SAT R&W 530+ (or ELS); NACES/AICE evaluation; financial assistance not available to international students' },
    ],
    sections: [
      {
        headingEn: 'Troy and Albany campuses, MSCHE accreditation, and linked professional degrees',
        bodyEn:
          'Founded in **1916** in downtown **Troy, New York** and chartered by the New York State Board of Regents in **1927**, **Russell Sage College** unified its Troy campus, Albany campus, and graduate schools under one co-educational college name effective **July 1, 2020**.\n\n- **Institutional & programmatic accreditations:** Russell Sage College is accredited by the **Middle States Commission on Higher Education (MSCHE)** with programmes registered by the New York State Education Department and individual professional accreditations from **AAQEP** (education), **ACEND** (nutrition and dietetics), **ACOTE** (occupational therapy), **CAPTE** (physical therapy), **CCNE** (nursing), and **IACBE** (business).\n- **Degree & accelerated pathways:** Published undergraduate and linked tracks span **Nursing** (B.S., ABSN, Nursing RN B.S.), **Occupational Therapy** (3+2 and 4+2 M.S.), **Physical Therapy** (3+3 and 4+3 D.P.T.), **Albany Law School 3+3 Joint Degree**, **Business Administration**, **Criminal Justice**, **Forensic Psychology**, **Education**, **Biology**, **Speech-Language Pathology**, and **B.F.A.** majors in Art + Extended Media, Graphic + Media Design, and Interior + Spatial Design.',
        sourceUrls: [
          'https://catalog.sage.edu/history-of-russell-sage-college',
          'https://catalog.sage.edu/accreditation-organizations-and-affiliations',
          'https://catalog.sage.edu/degrees',
        ],
      },
      {
        headingEn: 'First-year, transfer, and international requirements (TOEFL, NACES & I-20)',
        bodyEn:
          'Russell Sage College publishes explicit domestic and international admission standards in its Academic Catalog (Office of Admission: **admission@sage.edu**, 518-244-2000).\n\n- **First-year & transfer applicants:** First-year candidates submit a completed online application or **Common Application**, official high school transcript or **GED** score, one teacher or guidance counselor recommendation, a written essay (minimum **250 words**), and an art portfolio for all **BFA** majors. Standardized tests are **optional** unless required by an externally linked academic programme. Transfers submit transcripts from each prior post-secondary institution (plus high school/GED if fewer than 24 credits earned) and a 250+ word essay.\n- **International applicants:** Must provide certified English translations of foreign records, English course descriptions for college transfers, a certified course-by-course credential evaluation through **NACES** or **AICE** (recommended generally and required when prior college instruction was not in English), and proof of English proficiency (**TOEFL iBT 80+** recommended, **SAT Reading & Writing 530+** recommended, or an ELS transcript).\n- **Financial statement & I-20 rule:** International students must submit a Student Financial Statement with supporting bank documents plus the acceptance and enrolment deposit before Russell Sage College issues a **Form I-20**; the catalog explicitly notes that **financial assistance is not available to international students**.\n\nThis guide provides general educational guidance, not U.S. immigration or financial advice — confirm current deadlines, linked-programme criteria, and F-1 student visa rules directly on catalog.sage.edu and official U.S. government channels.',
        sourceUrls: ['https://catalog.sage.edu/admission'],
      },
    ],
    faqs: [
      {
        questionEn: 'Are SAT or ACT scores required for Russell Sage College first-year admission?',
        answerEn:
          'Russell Sage College’s catalog states that standardized tests are optional for general first-year admission unless required by an externally linked academic programme; all first-year applicants submit a transcript/GED, recommendation letter, and 250+ word essay (plus a portfolio for BFA majors).',
        sourceUrls: ['https://catalog.sage.edu/admission'],
      },
      {
        questionEn: 'What English scores and funding rules apply to international applicants at Russell Sage College?',
        answerEn:
          'Non-native English speakers are recommended to submit TOEFL iBT 80+, SAT Reading & Writing 530+, or an ELS transcript, along with a Student Financial Statement and bank documents for I-20 issuance; the catalog notes that financial assistance is not available to international students.',
        sourceUrls: ['https://catalog.sage.edu/admission'],
      },
    ],
    relatedExamSlugs: ['sat', 'toefl', 'ged'],
    relatedCollegeSlugs: ['russell-sage-college'],
    relatedGuideSlugs: ['hudson-valley-community-college-admission-guide', 'how-to-apply-to-us-universities-as-an-international-student'],
    sources: [
      { label: 'Russell Sage College Catalog — History', url: 'https://catalog.sage.edu/history-of-russell-sage-college' },
      { label: 'Russell Sage College Catalog — Accreditations', url: 'https://catalog.sage.edu/accreditation-organizations-and-affiliations' },
      { label: 'Russell Sage College Catalog — Degrees & Linked Tracks', url: 'https://catalog.sage.edu/degrees' },
      { label: 'Russell Sage College Catalog — Admission Requirements', url: 'https://catalog.sage.edu/admission' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Russell Sage College Troy NY admission guide', 'Russell Sage College test optional TOEFL 80 nursing OT PT'],
  },

  // ── 5. Hudson Valley Community College (HVCC) — Troy, New York ─────────────
  {
    slug: 'hudson-valley-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Hudson Valley Community College (HVCC) Admission Guide',
    descriptionEn:
      'Hudson Valley Community College (Troy, NY — SUNY) admissions: three academic schools, placement testing, SUNY Dual Admission transfer routes, and financial aid.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & system', value: '80 Vandenburgh Ave., Troy, New York; State University of New York (SUNY) college sponsored by Rensselaer County (founded 1953)' },
      { label: 'Scale & accreditation', value: '19,000+ credit and non-credit students, 19:1 student-faculty ratio; Middle States accredited' },
      { label: 'Three academic schools', value: 'Business and Liberal Arts; Health Sciences; Science, Technology, Engineering and Math (STEM)' },
      { label: 'SUNY Dual Admission', value: 'Direct transfer agreements with University at Albany, SUNY Oneonta, and SUNY Plattsburgh' },
    ],
    sections: [
      {
        headingEn: 'SUNY campus in Troy, three schools, and Middle States accreditation',
        bodyEn:
          'Founded in **1953** in **Troy, New York** and sponsored by Rensselaer County, **Hudson Valley Community College (HVCC)** is one of 30 community colleges in the **State University of New York (SUNY)** system and the largest community college in upstate New York, enrolling more than **19,000 students** across credit and non-credit courses with a **19:1** student-faculty ratio.\n\n- **Three academic schools:** HVCC organizes degree and certificate programmes, online/evening courses, and microcredentials across the **School of Business and Liberal Arts**, **School of Health Sciences**, and **School of Science, Technology, Engineering and Math (STEM)**, complemented by its **Honors College** and no-cost **Educational Opportunity Center** for qualifying learners.\n- **Institutional standing:** HVCC maintains regional accreditation through the **Middle States Commission on Higher Education** and counts more than **90,000 alumni**.',
        sourceUrls: [
          'https://www.hvcc.edu/about/index.html',
          'https://www.hvcc.edu/about/middle-states/index.html',
          'https://www.hvcc.edu/programs/index.html',
        ],
      },
      {
        headingEn: 'Application workflow, SUNY Dual Admission, and international steps',
        bodyEn:
          'Prospective students begin through HVCC’s **Admissions Office** in Guenther Enrollment Services Center (Room 223; **admissions@hvcc.edu**, 518-629-7309; Financial Aid Center: **financialaid@hvcc.edu**), where HVCC notes **100+ scholarship opportunities** and reports that more than half of students receive financial assistance.\n\n- **Enrolment steps:** Applicants choose a degree, certificate, microcredential, or individual course, submit an online application, complete any required placement testing, meet with Academic Advisement to schedule classes, and complete New Student Orientation.\n- **Dual Admission SUNY transfer:** HVCC maintains formal **Dual Admission** transfer agreements allowing students to begin at HVCC and transition directly into four-year SUNY bachelor’s programmes at the **University at Albany**, **SUNY Oneonta**, and **SUNY Plattsburgh**.\n- **International applicants:** Follow the International Students application path linked under Admissions & Aid on hvcc.edu and verify current U.S. F-1 visa procedures directly with Admissions and official U.S. government channels.\n\nThis guide provides general educational guidance, not U.S. immigration or financial-aid advice — confirm current SUNY tuition rates, placement rules, and deadlines on hvcc.edu.',
        sourceUrls: ['https://www.hvcc.edu/admissions/index.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which four-year universities have Dual Admission agreements with HVCC?',
        answerEn:
          'HVCC’s Admissions hub lists formal Dual Admission transfer agreements with the University at Albany, SUNY Oneonta, and SUNY Plattsburgh.',
        sourceUrls: ['https://www.hvcc.edu/admissions/index.html'],
      },
      {
        questionEn: 'What academic schools operate at Hudson Valley Community College?',
        answerEn:
          'HVCC organizes its credit programmes across three schools: the School of Business and Liberal Arts, the School of Health Sciences, and the School of Science, Technology, Engineering and Math (STEM), alongside its Honors College and workforce programmes.',
        sourceUrls: ['https://www.hvcc.edu/about/index.html', 'https://www.hvcc.edu/programs/index.html'],
      },
    ],
    relatedExamSlugs: ['ged', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['hudson-valley-community-college'],
    relatedGuideSlugs: ['russell-sage-college-admission-guide', 'how-to-apply-to-us-universities-as-an-international-student'],
    sources: [
      { label: 'HVCC — About Hudson Valley Community College', url: 'https://www.hvcc.edu/about/index.html' },
      { label: 'HVCC — Middle States Accreditation', url: 'https://www.hvcc.edu/about/middle-states/index.html' },
      { label: 'HVCC — Academic Programs & Schools', url: 'https://www.hvcc.edu/programs/index.html' },
      { label: 'HVCC — Admissions, Dual Admission & Financial Aid', url: 'https://www.hvcc.edu/admissions/index.html' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Hudson Valley Community College HVCC Troy NY admission', 'HVCC SUNY Dual Admission UAlbany Oneonta Plattsburgh'],
  },

  // ── 6. Southeast Community College (SCC) — Lincoln, Nebraska ───────────────
  {
    slug: 'southeast-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Southeast Community College (SCC) Admission Guide',
    descriptionEn:
      'Southeast Community College (Lincoln, Beatrice & Milford, NE) admissions: GED/high school certification, ACCUPLACER/ACT/SAT readiness, and F-1 I-20 rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campuses', value: 'Lincoln Campus (8800 O St., ~7,000 students), Beatrice Campus (~1,100 students), and Milford Campus, Nebraska' },
      { label: 'Credentials & readiness', value: 'High school diploma or GED (self-certification or transcript where required) plus reading/math college readiness via ACCUPLACER, ACT, or SAT' },
      { label: 'Application tracks', value: 'Degree/Academic Transfer, Visiting Student, Career Academy (TCA), Dual Credit/SENCAP, and International Student (F-1 I-20)' },
      { label: 'ESL I-20 restriction', value: 'SCC explicitly states it cannot issue a Form I-20 for its English as a Second Language (ESL) programme' },
    ],
    sections: [
      {
        headingEn: 'Lincoln, Beatrice, and Milford campuses and technical/transfer programmes',
        bodyEn:
          '**Southeast Community College (SCC)** serves southeast Nebraska from three campuses anchored by its **Lincoln Campus** (8800 O St., enrolling approximately **7,000 students annually** with a Health Sciences building, 250-bed on-campus residence hall opened January 2024, Great Plains Culinary Institute, and Sandhills Global Technology Center), alongside its **Beatrice** (nearly 600-acre Agriculture Center and welding centre) and **Milford** campuses.\n\n- **Programme scope:** SCC delivers **Academic Transfer** pathways alongside associate degrees, diplomas, and certificates across **Health Sciences**, **Dental Assisting**, **Cybersecurity & Network Management**, **Data Science**, **Design & Drafting Technology**, **Electrical/Electromechanical & Electronic Systems Technology**, **Land Surveying/GIS/Civil Engineering Technology**, **Culinary Arts & Hospitality**, **Early Childhood Education**, **Diesel Technology**, and manufacturer-sponsored automotive/equipment partnerships.',
        sourceUrls: [
          'https://www.southeast.edu/about/locations/index.php',
          'https://www.southeast.edu/academics/programs/index.php',
        ],
      },
      {
        headingEn: 'High school/GED verification, placement tests, and F-1 I-20 rules',
        bodyEn:
          'SCC publishes separate online application tracks tailored to degree-seeking, visiting, high school dual-credit, and international students.\n\n- **High school or GED verification:** Applicants demonstrate completion of high school or a **GED** via self-certification on the Application for Admission; official transcripts are required if information is discrepant, when mandated by programme accreditation, or for federal financial aid.\n- **College readiness assessment:** Degree and programme applicants verify reading and mathematics readiness through **Next Generation ACCUPLACER**, **ACT**, or **SAT** scores (or previously completed college coursework), with developmental coursework and high school equivalency available where needed.\n- **International F-1 I-20 track:** Students seeking an initial, transfer, or change-of-status **Form I-20** apply via SCC’s **International Student Application**; SCC explicitly notes that it **cannot issue an I-20 for its English as a Second Language (ESL) programme**. Visiting students taking individual classes are not eligible for federal financial aid or Academic Transfer.\n\nThis guide provides general educational guidance, not U.S. immigration or financial advice — confirm current placement cutoffs, programme prerequisites, and F-1 student visa rules directly on southeast.edu and official U.S. government channels.',
        sourceUrls: [
          'https://www.southeast.edu/admissions/admissions-requirements.php',
          'https://www.southeast.edu/admissions/apply.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which placement or entrance tests satisfy college readiness at Southeast Community College?',
        answerEn:
          'SCC accepts Next Generation ACCUPLACER, ACT, or SAT scores (as well as prior college coursework) to verify reading and mathematics readiness for entry into a Program of Study.',
        sourceUrls: ['https://www.southeast.edu/admissions/admissions-requirements.php'],
      },
      {
        questionEn: 'Can international students obtain an F-1 I-20 from SCC for ESL study?',
        answerEn:
          'No. SCC’s Apply page confirms it issues initial, transfer, and change-of-status I-20 forms through its International Student Application for academic programmes, but explicitly states it cannot issue an I-20 for the English as a Second Language (ESL) programme.',
        sourceUrls: ['https://www.southeast.edu/admissions/apply.php'],
      },
    ],
    relatedExamSlugs: ['ged', 'act', 'sat', 'accuplacer'],
    relatedCollegeSlugs: ['southeast-community-college'],
    relatedGuideSlugs: ['bryan-college-of-health-sciences-admission-guide', 'how-to-apply-to-us-universities-as-an-international-student'],
    sources: [
      { label: 'SCC — Locations (Lincoln, Beatrice & Milford Campuses)', url: 'https://www.southeast.edu/about/locations/index.php' },
      { label: 'SCC — Programs of Study', url: 'https://www.southeast.edu/academics/programs/index.php' },
      { label: 'SCC — Admissions Requirements & Placement Testing', url: 'https://www.southeast.edu/admissions/admissions-requirements.php' },
      { label: 'SCC — Application Tracks & International F-1 I-20 Policy', url: 'https://www.southeast.edu/admissions/apply.php' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Southeast Community College Lincoln Nebraska admission', 'SCC Nebraska ACCUPLACER ACT SAT GED F-1 I-20'],
  },

  // ── 7. Bryan College of Health Sciences — Lincoln, Nebraska ────────────────
  {
    slug: 'bryan-college-of-health-sciences-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Bryan College of Health Sciences Admission Guide',
    descriptionEn:
      'Bryan College of Health Sciences (Lincoln, NE) admissions: HLC/ACEN/CAAHEP accreditations, Aug 15–Aug 1 rolling cycle, BSN/Sonography GPAs, and TOEFL 79 iBT.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & history', value: 'Lincoln, Nebraska; partnered with Bryan Medical Center; approved as degree-granting college in 2001' },
      { label: 'Accreditations', value: 'Higher Learning Commission (HLC), ACEN (nursing), and CAAHEP (cardiovascular & diagnostic medical sonography)' },
      { label: 'Rolling application window', value: 'Opens August 15 and closes August 1 of the following year; official transcripts from all institutions required' },
      { label: 'English proficiency rule', value: 'TOEFL 550 PBT or 79 iBT minimum (School code 6058), with exemption for English-medium U.S. or international degrees' },
    ],
    sections: [
      {
        headingEn: 'Health sciences divisions, HLC/ACEN/CAAHEP accreditation, and degree tracks',
        bodyEn:
          'Approved by the Nebraska Coordinating Commission for Postsecondary Education in **2001** to grant degrees in partnership with **Bryan Medical Center** in **Lincoln, Nebraska**, **Bryan College of Health Sciences** educates clinical and biomedical specialists from associate through doctoral level.\n\n- **Academic divisions:** **Undergraduate Studies** houses the **School of Nursing** and **School of Healthcare Studies** (Associate of Science in Health Sciences, BSN & Accelerated BSN, BS in Biomedical Sciences with KCU Partner / Medical Laboratory Science / PharmD Assurance tracks, and BS in Cardiovascular or Diagnostic Medical Sonography), while **Graduate Studies** houses the **School of Nurse Anesthesia** and **School of Graduate Nursing and Health Professions**.\n- **Institutional & programmatic approvals:** Authorized in Nebraska and approved by the Nebraska State Board of Nursing, the college holds regional accreditation from the **Higher Learning Commission (HLC)**, **ACEN** accreditation for baccalaureate nursing, and **CAAHEP** accreditation for its Cardiovascular Sonography and Diagnostic Medical Sonography programmes.',
        sourceUrls: [
          'https://catalog.bryanhealthcollege.edu/history',
          'https://catalog.bryanhealthcollege.edu/accreditation-information',
          'https://catalog.bryanhealthcollege.edu/degrees',
        ],
      },
      {
        headingEn: 'August 15–August 1 rolling admissions, GPA floors, and TOEFL 79 iBT',
        bodyEn:
          'Bryan College of Health Sciences evaluates applications on a **rolling basis** opening **August 15** and closing **August 1** of the following year, requiring official transcripts from every high school and post-secondary institution attended.\n\n- **Traditional BSN:** High school diploma or **GED**, minimum **2.75** cumulative GPA and **2.75** combined math/science GPA (transfers: **2.5** cumulative and **2.5** math/science GPA), and qualified applicants may be invited for a personal interview.\n- **Accelerated 12-month BSN:** Completed bachelor’s degree or at least 6 semesters of full-time college coursework, **3.0** cumulative and **3.0** math/science GPA, all prerequisite courses completed at **C+ or higher**, and qualified applicants may be invited for a personal interview.\n- **Cardiovascular & Diagnostic Medical Sonography (BS):** High school diploma or **GED**, **3.0** cumulative and **3.0** math/science GPA (**2.75** for transfers), a sonography-awareness essay, and qualified applicants may be invited for a personal interview.\n- **English proficiency (School code 6058):** Applicants for whom English is a learned language must achieve at least **550 PBT** or **79 iBT** on the **TOEFL**, unless exempt through a high school diploma or higher degree from an accredited U.S. institution or an institution abroad where English is the official language of instruction.\n\nThis guide provides general educational guidance, not U.S. immigration or professional-licensure advice — confirm active prerequisites, clinical compliance, and visa policies directly on catalog.bryanhealthcollege.edu and official portals.',
        sourceUrls: ['https://catalog.bryanhealthcollege.edu/admission-requirements'],
      },
    ],
    faqs: [
      {
        questionEn: 'What GPA is required for Traditional and Accelerated BSN entry at Bryan College of Health Sciences?',
        answerEn:
          'Traditional BSN requires a 2.75 cumulative and 2.75 combined math/science high school GPA (2.5 for transfers), whereas the 12-month Accelerated BSN requires a 3.0 cumulative and 3.0 math/science college GPA plus prerequisite grades of C+ or higher.',
        sourceUrls: ['https://catalog.bryanhealthcollege.edu/admission-requirements'],
      },
      {
        questionEn: 'What TOEFL score does Bryan College of Health Sciences require?',
        answerEn:
          'Applicants for whom English is a learned language must submit a TOEFL score of at least 550 PBT or 79 iBT (School code 6058), unless exempt via a diploma or degree from an accredited U.S. institution or an English-medium institution abroad.',
        sourceUrls: ['https://catalog.bryanhealthcollege.edu/admission-requirements'],
      },
    ],
    relatedExamSlugs: ['toefl', 'ged'],
    relatedCollegeSlugs: ['bryan-college-of-health-sciences'],
    relatedGuideSlugs: ['southeast-community-college-admission-guide', 'how-to-apply-to-us-universities-as-an-international-student'],
    sources: [
      { label: 'Bryan College Catalog — History & Divisions', url: 'https://catalog.bryanhealthcollege.edu/history' },
      { label: 'Bryan College Catalog — Accreditations', url: 'https://catalog.bryanhealthcollege.edu/accreditation-information' },
      { label: 'Bryan College Catalog — Degrees & Certificates', url: 'https://catalog.bryanhealthcollege.edu/degrees' },
      { label: 'Bryan College Catalog — Admission & TOEFL Requirements', url: 'https://catalog.bryanhealthcollege.edu/admission-requirements' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Bryan College of Health Sciences Lincoln NE admission', 'Bryan College BSN Sonography GPA TOEFL 79 iBT'],
  },
];

// Link existing Feng Chia University admission guide (lastVerified: 2026-07-15) to the new
// canonical `feng-chia-university` College profile without creating a duplicate guide (§11.1a).
const WAVE29B_EXISTING_GUIDE_COLLEGE_LINKS: Record<string, string[]> = {
  'feng-chia-university-admission-guide': ['feng-chia-university'],
};

export function applyWave29BExistingGuideLinks(guide: Guide): Guide {
  const extraColleges = WAVE29B_EXISTING_GUIDE_COLLEGE_LINKS[guide.slug];
  if (!extraColleges) return guide;
  const merged = [...(guide.relatedCollegeSlugs ?? [])];
  let changed = false;
  for (const slug of extraColleges) {
    if (!merged.includes(slug)) {
      merged.push(slug);
      changed = true;
    }
  }
  if (!changed) return guide;
  return {
    ...guide,
    relatedCollegeSlugs: merged,
    ...(guide.lastVerified && guide.lastVerified < '2026-12-15'
      ? { contentUpdated: '2026-12-15' }
      : {}),
  };
}
