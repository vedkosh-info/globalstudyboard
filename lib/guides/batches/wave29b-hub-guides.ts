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

  // ── 8. Kurukshetra University — Kurukshetra, Haryana ───────────────────────
  {
    slug: 'kurukshetra-university-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'Kurukshetra University Admission Guide (IUMS & CDOE)',
    descriptionEn:
      'Kurukshetra University (Haryana) admissions: NAAC A++ Category-I campus UTD, UIET & IIHS entry via IUMS portal plus CDOE ODL and Online programmes.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & accreditation', value: 'Kurukshetra, Haryana, India; NAAC A++ Grade Accredited, Category-I University' },
      { label: 'Campus admission portal', value: 'Kurukshetra University IUMS Admission Portal (iums.kuk.ac.in/anon_admissionHome.htm)' },
      { label: 'Campus units', value: 'University Teaching Departments (UTD), UIET, and IIHS across UG, PG, Certificate/Diploma, and Ph.D.' },
      { label: 'Distance & online wing', value: 'Centre for Distance and Online Education (CDOE, est. 1976; cdoekuk.ac.in) covering ODL and Online UG/PG/Diploma tracks' },
    ],
    sections: [
      {
        headingEn: 'NAAC A++ campus programmes via IUMS (UTD, UIET & IIHS)',
        bodyEn:
          '**Kurukshetra University** in **Kurukshetra, Haryana** holds **NAAC A++ Grade** accreditation and **Category-I University** status, managing campus registrations, entrance testing, and merit lists through its centralized **IUMS** admission portal.\n\n- **Campus merit & admission tracks:** The IUMS Admissions Home separates **UG/PG courses (UTD/UIET)**, **Certificate/Diploma courses (UTD/UIET)**, **Ph.D. courses (UTD/UIET)**, and **IIHS Merit List** cohorts.\n- **Unified candidate workflow:** Prospective campus students complete New Registration on **iums.kuk.ac.in**, consult published entrance syllabi, answer keys, and entrance results directly on the dashboard, track programme-specific merit lists, and log in to pay admission fees online.',
        sourceUrls: ['https://iums.kuk.ac.in/anon_admissionHome.htm'],
      },
      {
        headingEn: 'Centre for Distance and Online Education (CDOE) ODL and Online tracks',
        bodyEn:
          'Alongside regular on-campus teaching, Kurukshetra University operates its **Centre for Distance and Online Education (CDOE)**, established in **1976** to provide flexible higher education beyond regular campus study.\n\n- **ODL & Online levels:** CDOE publishes dedicated **ODL Programme** and **Online Programme** streams spanning **Undergraduate (UG)**, **Postgraduate (PG)**, **Certificate**, **Diploma**, and **PG Diploma** credentials.\n- **Learner support ecosystem:** CDOE delivers structured admissions, study materials, **Personal Contact Programmes (PCPs)**, LMS access, counselling, and examinations (helpline: **01744-238518**).\n\nThis guide provides general educational guidance, not legal or regulatory advice — verify active intake calendars, entrance eligibility, and seat matrices directly on iums.kuk.ac.in and cdoekuk.ac.in.',
        sourceUrls: [
          'https://cdoekuk.ac.in/about-cdoe.html',
          'https://cdoekuk.ac.in/odl-programme.html',
          'https://cdoekuk.ac.in/online-programme.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which portal handles campus UTD, UIET, IIHS, and Ph.D. admissions at Kurukshetra University?',
        answerEn:
          'Kurukshetra University handles campus registrations, entrance syllabi, answer keys, results, merit lists, and online fee payments through its IUMS admission portal at iums.kuk.ac.in/anon_admissionHome.htm.',
        sourceUrls: ['https://iums.kuk.ac.in/anon_admissionHome.htm'],
      },
      {
        questionEn: 'What flexible-learning programmes does Kurukshetra University CDOE offer?',
        answerEn:
          'Established in 1976, Kurukshetra University’s Centre for Distance and Online Education (CDOE) offers both Open and Distance Learning (ODL) and Online programmes across UG, PG, Certificate, Diploma, and PG Diploma levels.',
        sourceUrls: [
          'https://cdoekuk.ac.in/about-cdoe.html',
          'https://cdoekuk.ac.in/odl-programme.html',
          'https://cdoekuk.ac.in/online-programme.html',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['kurukshetra-university'],
    relatedGuideSlugs: ['national-institute-of-design-haryana-admission-guide', 'nit-kurukshetra-admission-guide'],
    sources: [
      { label: 'Kurukshetra University — IUMS Admission Home', url: 'https://iums.kuk.ac.in/anon_admissionHome.htm' },
      { label: 'Kurukshetra University CDOE — About CDOE', url: 'https://cdoekuk.ac.in/about-cdoe.html' },
      { label: 'Kurukshetra University CDOE — ODL Programmes', url: 'https://cdoekuk.ac.in/odl-programme.html' },
      { label: 'Kurukshetra University CDOE — Online Programmes', url: 'https://cdoekuk.ac.in/online-programme.html' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Kurukshetra University IUMS admission UTD UIET IIHS', 'Kurukshetra University CDOE ODL online 2026'],
  },

  // ── 9. National Institute of Design, Haryana (NID Haryana) ─────────────────
  {
    slug: 'national-institute-of-design-haryana-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'NID Haryana (Kurukshetra) Admission Guide 2027–28',
    descriptionEn:
      'National Institute of Design, Haryana (Kurukshetra) admissions: Institute of National Importance under DPIIT, 4-year B.Des., 5.5-year Integrated M.Des., 2.5-year M.Des., and Ph.D.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Statutory status', value: 'Institute of National Importance under DPIIT, Ministry of Commerce & Industry, Government of India' },
      { label: 'Campus location', value: 'National Highway 44, Village Umri, Kurukshetra, Haryana 136131' },
      { label: 'Design programmes', value: '4-year B.Des., 5.5-year Integrated Masters in Design, 2.5-year M.Des., and Ph.D.' },
      { label: 'Admissions helpline', value: 'nidh.ac.in/admissions27-28; admission@nidh.ac.in; 01744-278100, 278101' },
    ],
    sections: [
      {
        headingEn: 'Statutory status and four-tier design curriculum in Kurukshetra',
        bodyEn:
          'Designated an **Institute of National Importance** under **DPIIT**, Ministry of Commerce and Industry, Government of India, **National Institute of Design, Haryana (NID Haryana)** operates its campus on **National Highway 44 at Village Umri, Kurukshetra** (Pin 136131).\n\n- **Published degree pathways:** NID Haryana structures design education across four levels — **Bachelors in Design (4-year B.Des.)**, **Integrated Masters in Design (5.5-year Professional Education programme)**, **Masters in Design (2.5-year M.Des.)**, and **Ph.D.**\n- **Pedagogical focus:** The curriculum emphasizes interdisciplinary making, technology, research, material and digital fluency, human-centred inquiry, and systems thinking.',
        sourceUrls: [
          'https://www.nidh.ac.in/programmes',
          'https://www.nidh.ac.in/contact',
        ],
      },
      {
        headingEn: 'Academic Year 2027–28 admissions hub, fees, and campus support',
        bodyEn:
          'NID Haryana’s dedicated **Admissions Details – Academic Year (2027–28)** hub centralizes application links and student-support disclosures.\n\n- **2027–28 application tracks:** The page links separate Programme Details and application workflows for the **5.5-Year Professional Integrated Master of Design / B.Des.** and **M.Des. Programmes**, alongside the B.Des. fee structure reference (2026–27) and annual fee links.\n- **Campus facilities & financial support:** Published student-support provisions include scholarship grants, the **SBI Scholar Loan Scheme**, a Mentor–Mentee Scheme, on-campus hostel accommodation with mess, gym, and common room, daily campus doctor visits, and an anti-ragging committee (Admissions Helpline: **admission@nidh.ac.in**, **01744-278100 / 101**).\n\nThis guide provides general educational guidance, not legal or financial advice — confirm active 2027–28 entrance schedules, seat matrices, and fee notifications directly on nidh.ac.in.',
        sourceUrls: ['https://www.nidh.ac.in/admissions27-28'],
      },
    ],
    faqs: [
      {
        questionEn: 'What degree durations are offered at National Institute of Design, Haryana?',
        answerEn:
          'NID Haryana’s Programmes page lists four degree tracks: a 4-year B.Des., a 5.5-year Integrated Masters in Design (Professional Education programme), a 2.5-year M.Des., and a Ph.D.',
        sourceUrls: ['https://www.nidh.ac.in/programmes'],
      },
      {
        questionEn: 'Where is NID Haryana located and how can applicants contact admissions?',
        answerEn:
          'NID Haryana is located on National Highway 44, Village Umri, Kurukshetra, Haryana 136131. Its 2027–28 Admissions page lists the helpline email admission@nidh.ac.in and phone numbers 01744-278100 and 01744-278101.',
        sourceUrls: ['https://www.nidh.ac.in/admissions27-28', 'https://www.nidh.ac.in/contact'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['national-institute-of-design-haryana'],
    relatedGuideSlugs: ['kurukshetra-university-admission-guide', 'nit-kurukshetra-admission-guide'],
    sources: [
      { label: 'NID Haryana — Programmes (B.Des., Integrated M.Des., M.Des. & Ph.D.)', url: 'https://www.nidh.ac.in/programmes' },
      { label: 'NID Haryana — Admissions Details (Academic Year 2027–28)', url: 'https://www.nidh.ac.in/admissions27-28' },
      { label: 'NID Haryana — Campus Address & Contacts', url: 'https://www.nidh.ac.in/contact' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['NID Haryana Kurukshetra admission 2027 28', 'National Institute of Design Haryana B.Des Integrated M.Des'],
  },

  // ── 10. Assam University, Silchar — Silchar, Assam ─────────────────────────
  {
    slug: 'assam-university-silchar-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Assam University, Silchar Admission Guide (CUET & Schools)',
    descriptionEn:
      'Assam University, Silchar admissions: 1994 Central University across Silchar and Diphu campuses, 16 academic schools, CUET-UG, CUET-PG, and NON-CUET channels.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Status & campuses', value: 'Central University (est. 1994 under Assam (Central) University Act 1989); 600-acre main campus at Dargakona (Silchar) + Diphu Campus' },
      { label: 'Academic structure', value: '16 named academic schools covering Technology, Physical & Life Sciences, Pharmacy, Management, Law, Education, Arts & Languages' },
      { label: 'Admission channels', value: 'CUET-UG, CUET-PG, and NON-CUET portals on aus.ac.in/ausadmission/ (with Samarth AUS & ABC integration)' },
      { label: 'Territorial jurisdiction', value: 'Five Assam districts: Cachar, Karimganj, Hailakandi, Dima Hasao, and Karbi Anglong' },
    ],
    sections: [
      {
        headingEn: 'Central University status, twin campuses, and 16 academic schools',
        bodyEn:
          '**Assam University, Silchar** came into existence in **1994** following enactment of the **Assam (Central) University Act 1989**. Its 600-acre main campus lies at **Dargakona**, roughly 20 km from Silchar, complemented by a second campus at **Diphu** in Karbi Anglong district, exercising territorial jurisdiction over five districts of Assam (**Cachar**, **Karimganj**, **Hailakandi**, **Dima Hasao**, and **Karbi Anglong**).\n\n- **16 published academic schools:** Spanning **Triguna Sen School of Technology** (Agricultural Engineering, CSE, ECE, Applied Science & Humanities), **Albert Einstein School of Physical Sciences** (Physics, Chemistry, Mathematics, Computer Science, Statistics), **Hargobind Khurana School of Life Sciences** (Bioinformatics, Microbiology, Biotechnology), **Susruta School of Medical and Paramedical Sciences** (Pharmaceutical Science), **E. P. Odum School of Environmental Sciences**, **Aryabhatta School of Earth Sciences**, **Jawaharlal Nehru School of Management Studies**, **Mahatma Gandhi School of Economics and Commerce**, **Deshabandhu Chittaranjan School of Legal Studies**, **Ashutosh Mukhopadhyay School of Education**, **Jadunath Sarkar School of Social Sciences**, **Sarvepalli Radhakrishnan School of Philosophy**, **Swami Vivekananda School of Library Sciences**, **Rabindranath Tagore School of Languages and Cultural Studies**, **Suniti Kumar Chattopadhyay School of English and Foreign Languages Studies**, and **Abanindranath Tagore School of Creative Arts and Communication Studies**.',
        sourceUrls: ['https://www.aus.ac.in/about/'],
      },
      {
        headingEn: 'CUET-UG, CUET-PG, NON-CUET portals, and FYIPG/Ph.D. ordinances',
        bodyEn:
          'Assam University structures student entry through dedicated online streams on **aus.ac.in/ausadmission/**.\n\n- **Three admission tracks:** Prospective students select **CUET-UG**, **CUET-PG**, or **NON-CUET** (which includes published interview schedules, document verification, and merit lists), supported by **Samarth AUS** and **Academic Bank of Credits (ABC)** registration.\n- **Published academic ordinances:** Assam University’s official portals maintain active **UG & PG Ordinances**, **AUS FYIPG Regulations 2026**, and **Assam University Ordinance on PhD Programme-2023**, alongside scholarship links to the National Scholarship Portal.\n- **International students:** Assam University notes that international students pursue studies on campus; overseas candidates should verify current seat availability, equivalence norms, and Indian student visa procedures directly on aus.ac.in and official Indian consular portals. This guide provides general educational guidance, not legal or immigration advice.',
        sourceUrls: [
          'https://www.aus.ac.in/ausadmission/',
          'https://www.aus.ac.in/about/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance channels are used on Assam University’s admission portal?',
        answerEn:
          'Assam University’s admission portal (aus.ac.in/ausadmission/) routes applicants through three published channels: CUET-UG, CUET-PG, and NON-CUET (with institutional interview, document verification, and merit-list steps).',
        sourceUrls: ['https://www.aus.ac.in/ausadmission/'],
      },
      {
        questionEn: 'Where are Assam University’s campuses located?',
        answerEn:
          'Assam University operates its 600-acre main campus at Dargakona near Silchar and a second campus at Diphu in Karbi Anglong district, Assam.',
        sourceUrls: ['https://www.aus.ac.in/about/'],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'cuet-pg'],
    relatedCollegeSlugs: ['assam-university-silchar'],
    relatedGuideSlugs: ['gurucharan-university-silchar-admission-guide', 'nit-silchar-admission-guide'],
    sources: [
      { label: 'Assam University — About & 16 Academic Schools', url: 'https://www.aus.ac.in/about/' },
      { label: 'Assam University — Admissions Portal (CUET-UG, CUET-PG & NON-CUET)', url: 'https://www.aus.ac.in/ausadmission/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Assam University Silchar admission CUET UG PG', 'Assam University 16 schools Diphu Dargakona'],
  },

  // ── 11. Gurucharan University, Silchar — Silchar, Assam ────────────────────
  {
    slug: 'gurucharan-university-silchar-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'Gurucharan University, Silchar Admission Guide 2026–27',
    descriptionEn:
      'Gurucharan University, Silchar (Assam Act LVII of 2023) admissions: UGC 2(f) state university, FYUGP via Samarth, FYIMP, Two-Year Master’s, and Ph.D. tracks.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Statutory establishment', value: 'State University under Assam Act No. LVII of 2023 upgrading Gurucharan College (est. 1935); UGC Section 2(f) recognized' },
      { label: 'Location & scale', value: 'Silchar, Cachar, Assam 788004; 6,000+ students, 200+ faculty/staff, 25+ programmes' },
      { label: 'Degree tracks', value: 'HS, Four-Year Undergraduate (FYUGP), Five-Year Integrated Master’s (FYIMP), Two-Year Master’s, and Ph.D.' },
      { label: 'Portals & contact', value: 'Assam State Higher Education Admission Portal (Samarth) & gurucharanuniversity.ac.in/admission.php (info@gurucharanuniversity.ac.in)' },
    ],
    sections: [
      {
        headingEn: 'Assam Act LVII of 2023 upgrade, UGC 2(f) recognition, and faculties',
        bodyEn:
          '**Gurucharan University, Silchar** is a public **State University** in Cachar district, Assam established by upgrading **Gurucharan College** (founded in **1935**) under **Assam Act No. LVII of 2023** and recognized by the **UGC under Section 2(f)**. The university serves **6,000+ students** with **200+ faculty and staff** across **25+ academic programmes**.\n\n- **Academic faculties:** Programmes span the **Faculty of Arts & Humanities** (Literature, History, Political Science, Economics), **Faculty of Sciences** (Physics, Chemistry, Mathematics, Computer Science, Life Sciences, Environmental Science, Biotechnology), **Faculty of Languages**, and **Faculty of Commerce & Management Studies** (Commerce, Business Administration, Management Studies).\n- **Statutory governance:** Oversight runs through the University Court, Executive Council, Academic Council, and Finance Committee.',
        sourceUrls: ['https://www.gurucharanuniversity.ac.in/university-profile.php'],
      },
      {
        headingEn: 'Samarth FYUGP, FYIMP, Master’s, and 2026–27 Ph.D. admission cycles',
        bodyEn:
          'Gurucharan University coordinates admissions across its **Assam State Higher Education Admission Portal (Samarth)** integration and dedicated **Admissions 2026–27** hub.\n\n- **Undergraduate & Integrated tracks:** Students apply for **Four-Year Undergraduate Programmes (FYUGP)**, **Five-Year Integrated Master’s Programmes (FYIMP)**, and **Higher Secondary (HS)** seats per published online notifications.\n- **Master’s & Ph.D. selection:** Two-Year Master’s programmes open alongside FYIMP on **gurucharanuniversity.ac.in/admission.php**, while **Ph.D. Admission 2026–27** runs through an online application, published prospectus, **written test and personal interview**, and final merit list.\n\nThis guide provides general educational guidance, not legal or regulatory advice — verify active intake dates, eligibility norms, and fee breakups directly on gurucharanuniversity.ac.in (info@gurucharanuniversity.ac.in; +91-3842-267042).',
        sourceUrls: [
          'https://www.gurucharanuniversity.ac.in/admission.php',
          'https://www.gurucharanuniversity.ac.in/FYUGP.php',
          'https://www.gurucharanuniversity.ac.in/undergraduate.php',
          'https://www.gurucharanuniversity.ac.in/university-profile.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When was Gurucharan College upgraded to Gurucharan University, Silchar?',
        answerEn:
          'Gurucharan University was established as a State University by upgrading Gurucharan College (founded in 1935) under Assam Act No. LVII of 2023 and is recognized by the UGC under Section 2(f).',
        sourceUrls: ['https://www.gurucharanuniversity.ac.in/university-profile.php'],
      },
      {
        questionEn: 'What degree levels are listed on Gurucharan University’s Admissions 2026–27 page?',
        answerEn:
          'The university lists Higher Secondary (HS), Four-Year Undergraduate Programme (FYUGP), Five-Year Integrated Master’s Programme (FYIMP), Two-Year Master’s Programme, and Ph.D. admission tracks.',
        sourceUrls: ['https://www.gurucharanuniversity.ac.in/admission.php', 'https://www.gurucharanuniversity.ac.in/university-profile.php'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['gurucharan-university-silchar'],
    relatedGuideSlugs: ['assam-university-silchar-admission-guide', 'nit-silchar-admission-guide'],
    sources: [
      { label: 'Gurucharan University — University Profile', url: 'https://www.gurucharanuniversity.ac.in/university-profile.php' },
      { label: 'Gurucharan University — Admissions 2026–27', url: 'https://www.gurucharanuniversity.ac.in/admission.php' },
      { label: 'Gurucharan University — FYUGP Framework', url: 'https://www.gurucharanuniversity.ac.in/FYUGP.php' },
      { label: 'Gurucharan University — Undergraduate Programmes', url: 'https://www.gurucharanuniversity.ac.in/undergraduate.php' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Gurucharan University Silchar admission 2026 27', 'Gurucharan University Assam FYUGP FYIMP Samarth'],
  },

  // ── 12. Jamshedpur Women’s University (JWU) — Jamshedpur, Jharkhand ────────
  {
    slug: 'jamshedpur-womens-university-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'Jamshedpur Women’s University (JWU) Admission Guide',
    descriptionEn:
      'Jamshedpur Women’s University (Jharkhand’s first women’s state university, est. 2019) admissions: 7 faculties, UG/PG/vocational/Ph.D. programmes, and Chancellor Portal.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Statutory establishment', value: 'Upgraded from Jamshedpur Women’s College (est. 1953) via Jharkhand Govt. Gazette No. 127 dated 15 February 2019' },
      { label: 'Campuses & enrolment', value: 'Two Jamshedpur campuses (~25 acres total, incl. 17-acre Sidhgora Campus with 500-bed women’s hostel); 12,000+ students' },
      { label: 'Academic structure', value: '7 faculties: Humanities, Social Science, Science, Commerce & Business Studies, Education, Library & Information Science, and Vocational Self-Financing Courses' },
      { label: 'Admission portals', value: 'Jharkhand Chancellor Portal & JWU Admission Login (jwu.ac.in; helpline 0657-2249105)' },
    ],
    sections: [
      {
        headingEn: 'Jharkhand’s first women’s state university, twin campuses, and seven faculties',
        bodyEn:
          '**Jamshedpur Women’s University (JWU)** became Jharkhand’s first women’s state university through the upgradation of Jamshedpur Women’s College (founded **1953**) under **Jharkhand Government Gazette (Extra Ordinary) No. 127 dated 15 February 2019**. Enrolling **12,000+ students**, JWU operates across **two campuses** in Jamshedpur covering roughly **25 acres** — an 8-acre older campus and a 17-acre 9-floor new campus at **Sidhgora** with centralized library facilities and a 500-bed women’s hostel.\n\n- **Faculties & departments:** JWU’s directory lists the **Faculty of Humanities** (English, Hindi, Urdu, Odia, Bangla, Sanskrit, Philosophy, Music), **Faculty of Social Science** (Economics, History, Geography, Home Science, Political Science, Psychology), **Faculty of Science** (Botany, Chemistry, Mathematics, Physics, Zoology), **Faculty of Commerce & Business Studies**, **Faculty of Education**, **Faculty of Library & Information Science**, and **Faculty of Vocational Self-Financing Courses** (Journalism & Mass Communication, Computer Science, Biotechnology, Business Administration, MLISc, B.P.Ed., Clinical Nutrition, Yoga).',
        sourceUrls: [
          'https://www.jwu.ac.in/about_university.aspx',
          'https://www.jwu.ac.in/faculty_school.aspx',
        ],
      },
      {
        headingEn: 'UG, PG, vocational, and Ph.D. programmes via Chancellor Portal',
        bodyEn:
          'JWU publishes distinct undergraduate, postgraduate, vocational, and doctoral offerings administered under Government of Jharkhand NEP regulations and the **Chancellor Portal**.\n\n- **Regular UG & PG streams:** Degree tracks cover **School of Humanities** (English, Hindi, Urdu, Odia, Bangla, Sanskrit, Philosophy), **School of Social Science** (Economics, Geography, History, Mathematics, Political Science, Psychology, Home Science), **School of Science** (Physics, Chemistry, Mathematics, Botany, Zoology), and **School of Commerce & Management Studies** (B.Com., M.Com.).\n- **Vocational & professional programmes:** Undergraduate tracks include **BBA**, **BCA**, **Biotechnology**, **CND**, **B.A. in Mass Communication**, and **B.Ed.**; postgraduate tracks include **MBA**, **MCA**, **M.L.I.S.** (listed as M Lis), **M.Sc. in Biotechnology**, and **M.Ed.**, alongside **Ph.D.** programmes across Humanities, Social Science, Science, and Commerce.\n\nThis guide provides general educational guidance, not legal or regulatory advice — verify active Chancellor Portal dates, NEP eligibility criteria, and seat capacities directly on jwu.ac.in.',
        sourceUrls: [
          'https://www.jwu.ac.in/program_offered.aspx',
          'https://www.jwu.ac.in/university_history.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When was Jamshedpur Women’s University formally established?',
        answerEn:
          'Jamshedpur Women’s University came into existence via Jharkhand Government Gazette (Extra Ordinary) No. 127 dated 15 February 2019, upgrading Jamshedpur Women’s College (established in 1953).',
        sourceUrls: ['https://www.jwu.ac.in/about_university.aspx'],
      },
      {
        questionEn: 'Which vocational and professional postgraduate courses does JWU offer?',
        answerEn:
          'JWU’s Program Offered page lists MBA, MCA, M.L.I.S. (listed as M Lis), M.Sc. in Biotechnology, and M.Ed. at the postgraduate vocational/professional level, alongside BBA, BCA, Biotechnology, CND, B.A. Mass Communication, and B.Ed. at the undergraduate level.',
        sourceUrls: ['https://www.jwu.ac.in/program_offered.aspx'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['jamshedpur-womens-university'],
    relatedGuideSlugs: ['arka-jain-university-jamshedpur-admission-guide'],
    sources: [
      { label: 'JWU — About University & 2019 Gazette', url: 'https://www.jwu.ac.in/about_university.aspx' },
      { label: 'JWU — University History & Chancellor Portal Links', url: 'https://www.jwu.ac.in/university_history.aspx' },
      { label: 'JWU — Faculties & Departments', url: 'https://www.jwu.ac.in/faculty_school.aspx' },
      { label: 'JWU — Programmes Offered (UG, PG, Vocational & Ph.D.)', url: 'https://www.jwu.ac.in/program_offered.aspx' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Jamshedpur Womens University JWU admission Jharkhand', 'JWU Sidhgora Chancellor Portal UG PG vocational PhD'],
  },

  // ── 13. ARKA JAIN University, Jamshedpur — Jamshedpur, Jharkhand ───────────
  {
    slug: 'arka-jain-university-jamshedpur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'ARKA JAIN University, Jamshedpur Admission Guide',
    descriptionEn:
      'ARKA JAIN University (Jamshedpur, Jharkhand) admissions: 2017 Jharkhand State Act, UGC recognition, degree portfolio, and AJU-CET exam pattern with zero negative marking.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Establishment & status', value: 'Established in 2017 by Jharkhand State Legislature under The ARKA JAIN University Act; UGC-recognized private university' },
      { label: 'Campus & city office', value: 'Main campus at Mohanpur, Gamharia (Seraikela–Kharsawan, Pin 832108); City Office at Dhatkidih, Jamshedpur 831001' },
      { label: 'Entrance examination', value: 'AJU-CET: 4-option objective tests with no negative marking (100 Q / 120 min for most tracks; 90 Q / 90 min AIMA–MAT pattern for MBA)' },
      { label: 'Degree span', value: 'Diploma, Undergraduate (B.Tech., BBA, B.Com., BCA, B.Pharm., Nursing, Law, Humanities), Postgraduate (M.Tech., MBA, MCA, M.Pharm., M.A.), and Ph.D.' },
    ],
    sections: [
      {
        headingEn: '2017 Jharkhand State Act establishment and multidisciplinary offerings',
        bodyEn:
          '**ARKA JAIN University (AJU)** was established in **2017** by the Jharkhand State Legislature under **The ARKA JAIN University Act** and is recognized by the **UGC**, sponsored by the ARKA Educational & Cultural Trust (registered 2009) with its main campus at Mohanpur, Gamharia and its City Office in Dhatkidih, **Jamshedpur**.\n\n- **Published academic programmes:** AJU’s 2026 catalogue covers **Engineering & Computing** (B.Tech. CSE, AI & ML, AI & Data Science, Mechanical, EEE; M.Tech. CSE, Manufacturing, Electric Vehicle Technology; BCA, MCA, Diplomas), **Business, Commerce & Law** (BBA, B.Com. Hons., MBA, BBA LL.B. Hons., LL.B. Hons.), **Health & Life Sciences** (B.Pharm., D.Pharm., M.Pharm., B.Sc. Nursing, GNM, B.Sc. Biotechnology, Optometry, MLT, A&OTT, CVT, MRIT), **Humanities & Design** (B.A. English Hons., B.A./M.A. Journalism & Mass Communication, B.A. Fashion Design, B.Sc. Forensics), and **Ph.D.** programmes across nine disciplines.',
        sourceUrls: [
          'https://arkajainuniversity.ac.in/about/aju-overview-history',
          'https://arkajainuniversity.ac.in/about/act-statutes-and-ordinance',
        ],
      },
      {
        headingEn: 'AJU-CET entrance structure, MBA MAT pattern, and admit card rules',
        bodyEn:
          'ARKA JAIN University outlines programme-wise entrance patterns on its dedicated **AJU-CET** portal.\n\n- **Objective pattern with no negative marking:** Each question presents four answer choices with **no negative marking** for incorrect responses.\n- **Published test durations:** Most 10+2 undergraduate tracks (B.Pharm., D.Pharm., B.Sc. Biotechnology, B.Optom., BBA, B.Com. Hons., BBA LL.B. Hons., BCA, B.A. Hons.) and graduation-level postgraduate tracks (M.Tech., MCA, M.A., LL.B. Hons., M.Com.) run **100 questions in 120 minutes**; **B.Pharm. Lateral** runs **60 questions in 60 minutes**; and **MBA** follows the **AIMA – MAT 90-question / 90-minute** structure covering Verbal Ability, Qualitative Aptitude, Data Analysis & Interpretation, Logical Reasoning, and General Awareness.\n- **Admit card requirement:** Every candidate receives a photo **Hall Ticket / Admit Card** specifying the online or offline test venue, without which entry to AJU-CET is not permitted.\n\nThis guide provides general educational guidance, not legal or financial advice — confirm active AJU-CET dates, eligibility, and fee schedules directly on arkajainuniversity.ac.in.',
        sourceUrls: ['https://arkajainuniversity.ac.in/admissions/aju-cet'],
      },
    ],
    faqs: [
      {
        questionEn: 'Is there negative marking in the ARKA JAIN University Common Entrance Test (AJU-CET)?',
        answerEn:
          'No. AJU’s official AJU-CET page states that each question has four alternatives and there is no negative marking for wrong answers.',
        sourceUrls: ['https://arkajainuniversity.ac.in/admissions/aju-cet'],
      },
      {
        questionEn: 'What test pattern does AJU-CET list for MBA admission?',
        answerEn:
          'For MBA, the AJU-CET table specifies an AIMA – MAT pattern of 90 questions in 90 minutes covering Verbal Ability, Qualitative Aptitude, Data Analysis & Interpretation, Logical Reasoning, and General Awareness.',
        sourceUrls: ['https://arkajainuniversity.ac.in/admissions/aju-cet'],
      },
    ],
    relatedExamSlugs: ['mat'],
    relatedCollegeSlugs: ['arka-jain-university-jamshedpur'],
    relatedGuideSlugs: ['jamshedpur-womens-university-admission-guide'],
    sources: [
      { label: 'ARKA JAIN University — Overview & History', url: 'https://arkajainuniversity.ac.in/about/aju-overview-history' },
      { label: 'ARKA JAIN University — Act, Statutes & Ordinance', url: 'https://arkajainuniversity.ac.in/about/act-statutes-and-ordinance' },
      { label: 'ARKA JAIN University — AJU-CET Entrance Test Pattern', url: 'https://arkajainuniversity.ac.in/admissions/aju-cet' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['ARKA JAIN University Jamshedpur admission AJU-CET', 'ARKA JAIN University Jharkhand B.Tech MBA Law Pharmacy'],
  },

  // ── 14. Raja Mahendra Pratap Singh State University, Aligarh ───────────────
  {
    slug: 'raja-mahendra-pratap-singh-state-university-aligarh-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'RMPSSU Aligarh Admission Guide: Faculties & Colleges',
    descriptionEn:
      'Raja Mahendra Pratap Singh State University, Aligarh (Uttar Pradesh) admissions: residential-cum-affiliating state university, six faculties, departments, and Ph.D. portal.',
    readMinutes: 5,
    keyFacts: [
      { label: 'University type & location', value: 'Residential-cum-affiliating State University of Uttar Pradesh; Palwal Road, Lodha, Aligarh 202140' },
      { label: 'Six academic faculties', value: 'Agriculture, Arts, Commerce, Education, Science, and Law' },
      { label: 'Degree levels', value: 'Undergraduate, Postgraduate, and Ph.D. programmes across university departments and affiliated colleges' },
      { label: 'Official portal & office', value: 'rmpssu.ac.in (registrar.rmpu@gmail.com)' },
    ],
    sections: [
      {
        headingEn: 'Residential-cum-affiliating state university and six academic faculties',
        bodyEn:
          '**Raja Mahendra Pratap Singh State University, Aligarh (RMPSSU)** operates as a residential-cum-affiliating **State University** of Uttar Pradesh at **Palwal Road, Lodha, Aligarh** (Pin 202140), overseeing both on-campus departments and a broad regional network of affiliated colleges.\n\n- **Six faculties on the Board of Faculties:** **Faculty of Agriculture** (Department of Agriculture); **Faculty of Arts** (Ancient History, Archaeology & Culture, English & Modern European Languages, Fine Arts & Music, Geography, Hindi & Modern Indian Languages, Medieval & Modern History, Library & Information Science, Philosophy, Political Science, Psychology, Sanskrit & Prakrit Languages, Sociology, Urdu); **Faculty of Commerce** (Commerce, Business Administration, Economics); **Faculty of Education** (Education, Adult/Continuing & Extension Education, Physical Education); **Faculty of Science** (Biotechnology, Botany, Chemistry, Computer Science, Electronics, Home Science, Mathematics & Statistics, Physics, Zoology, Geology, Industrial Microbiology); and **Faculty of Law** (Department of Law).',
        sourceUrls: [
          'https://www.rmpssu.ac.in/Pages/introduction-about-university',
          'https://www.rmpssu.ac.in/Pages/board-of-faculties',
        ],
      },
      {
        headingEn: 'Online admissions, affiliated colleges directory, and Ph.D. notices',
        bodyEn:
          'RMPSSU centralizes academic notices, college affiliation records, and admission links on **rmpssu.ac.in**.\n\n- **Campus & affiliated admissions:** Prospective UG and PG students verify whether their chosen degree runs on the university campus or through an affiliated institution via the published **Affiliated Colleges** directory, then complete registration under the Online **Admissions** portal alongside current syllabus and ordinance disclosures.\n- **Doctoral research:** Prospective doctoral scholars follow the Research section’s **Ph.D. Admissions** and **D.R.C.** notices on rmpssu.ac.in.\n\nThis guide provides general educational guidance, not legal or regulatory advice — verify active session schedules, eligibility, and fee rules directly on rmpssu.ac.in (registrar.rmpu@gmail.com).',
        sourceUrls: [
          'https://www.rmpssu.ac.in/Pages/introduction-about-university',
          'https://www.rmpssu.ac.in/Pages/AffiliatedColleges',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many academic faculties are listed on RMPSSU Aligarh’s Board of Faculties?',
        answerEn:
          'RMPSSU’s Board of Faculties lists six academic faculties: Agriculture, Arts, Commerce, Education, Science, and Law.',
        sourceUrls: ['https://www.rmpssu.ac.in/Pages/board-of-faculties'],
      },
      {
        questionEn: 'Where is Raja Mahendra Pratap Singh State University located?',
        answerEn:
          'The university’s permanent address is Palwal Road, Lodha, Aligarh, Uttar Pradesh 202140, serving as both a residential campus and an affiliating state university.',
        sourceUrls: ['https://www.rmpssu.ac.in/Pages/introduction-about-university'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['raja-mahendra-pratap-singh-state-university-aligarh'],
    relatedGuideSlugs: ['mangalayatan-university-aligarh-admission-guide', 'how-to-get-admission-in-aligarh-muslim-university'],
    sources: [
      { label: 'RMPSSU Aligarh — Introduction & About University', url: 'https://www.rmpssu.ac.in/Pages/introduction-about-university' },
      { label: 'RMPSSU Aligarh — Board of Faculties', url: 'https://www.rmpssu.ac.in/Pages/board-of-faculties' },
      { label: 'RMPSSU Aligarh — Affiliated Colleges Directory', url: 'https://www.rmpssu.ac.in/Pages/AffiliatedColleges' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Raja Mahendra Pratap Singh State University Aligarh admission', 'RMPSSU Aligarh faculties affiliated colleges PhD'],
  },

  // ── 15. Mangalayatan University, Aligarh — Aligarh, Uttar Pradesh ──────────
  {
    slug: 'mangalayatan-university-aligarh-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Mangalayatan University, Aligarh Admission Guide 2026–27',
    descriptionEn:
      'Mangalayatan University (Aligarh, UP — founded 2006) admissions: 70+ acre residential campus, 70+ programmes across engineering, pharmacy, law & nursing, and 2026–27 prospectus.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & founding', value: 'Founded 2006; 70+ acre residential campus at 33rd Milestone, Aligarh–Mathura Highway, Beswan, Aligarh 202146' },
      { label: 'Programme breadth', value: '70+ programmes across Engineering, Computing, Pharmacy, Nursing, Agriculture, Management, Law, Education, Arts & Sciences' },
      { label: 'Delivery modes', value: 'Regular residential campus, WILP, Distance Education, and Online programmes; NEP-2020 Multiple Entry/Exit' },
      { label: 'Admissions contact', value: 'mangalayatan.in/prospectus/; admissions@mangalayatan.edu.in; +91 9358-333-333 / +91 9359-555-555' },
    ],
    sections: [
      {
        headingEn: 'Beswan campus profile and 2026–27 multidisciplinary catalogue',
        bodyEn:
          'Founded in **2006** and situated 20 km from the Yamuna Expressway on the **Aligarh–Mathura Highway in Beswan, Aligarh** (Uttar Pradesh 202146), **Mangalayatan University** operates a **70+ acre** residential Wi-Fi campus with 150+ laboratories and hostel accommodation, enrolling students from India and abroad.\n\n- **2026–27 academic streams:** The university’s published **2026–27 Courses & Fee Structure** spans **Engineering & Technology** (B.Tech. CSE, AI & ML, Cyber Security, Data Science, ECE, Mechanical, Civil, Electrical; M.Tech.; Diplomas), **Computer Applications** (DCA, BCA, MCA), **Pharmacy & Biotechnology** (B.Pharm., D.Pharm., Pharm.D., M.Pharm., B.Sc./M.Sc. Biotechnology), **Nursing & Paramedical Sciences** (B.Sc. Nursing, GNM, BPT, MLT, OTT, RMIT), **Agriculture** (Diploma, B.Sc., M.Sc., MBA Agri-Business), **Management & Commerce** (BBA, MBA, PGDBM, B.Com., M.Com.), **Law** (B.A. LL.B., LL.B., LL.M.), **Education** (B.Ed., ITEP B.A./B.Sc. B.Ed., B.El.Ed., M.Ed.), **Applied Sciences, Forensics, Arts, Fine Arts, Journalism, Library Science, and Hospitality**.',
        sourceUrls: [
          'https://www.mangalayatan.in/about-mangalayatan/overview/',
          'https://www.mangalayatan.in/courses-fee-structure/',
        ],
      },
      {
        headingEn: '2026–27 prospectus, online/distance tracks, and international entry',
        bodyEn:
          'Prospective learners review the **Prospectus 2026–27**, **Student Handbook**, and **Fee Structure 2026–27** directly on **mangalayatan.in** before applying.\n\n- **Admission workflow:** Domestic applicants apply via the Admission portal for regular campus programmes, **WILP Programmes**, **Directorate of Distance and Online Education**, or **Ph.D.** tracks, reviewing published scholarship policy, payment procedure, and education-loan links.\n- **International applicants:** Mangalayatan University notes students studying from India and abroad and lists **Study in India (SII)** participation; international candidates should confirm current eligibility, tuition fees, and Indian student visa requirements directly with **admissions@mangalayatan.edu.in** and official government portals.\n\nThis guide provides general educational guidance, not legal, financial, or immigration advice — confirm active 2026–27 fee schedules and eligibility rules directly on mangalayatan.in.',
        sourceUrls: [
          'https://www.mangalayatan.in/prospectus/',
          'https://www.mangalayatan.in/about-mangalayatan/overview/',
          'https://www.mangalayatan.in/courses-fee-structure/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is Mangalayatan University located and when was it founded?',
        answerEn:
          'Mangalayatan University was founded in 2006 and is located at the 33rd Milestone on the Aligarh–Mathura Highway, Beswan, Aligarh, Uttar Pradesh 202146.',
        sourceUrls: ['https://www.mangalayatan.in/about-mangalayatan/overview/'],
      },
      {
        questionEn: 'Does Mangalayatan University publish a 2026–27 prospectus and distance/online tracks?',
        answerEn:
          'Yes. Its Prospectus page provides the 2026–27 Prospectus download alongside links to regular campus admissions, WILP programmes, Distance Education, Online Programs, and the 2026–27 Fee Structure.',
        sourceUrls: ['https://www.mangalayatan.in/prospectus/', 'https://www.mangalayatan.in/courses-fee-structure/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['mangalayatan-university-aligarh'],
    relatedGuideSlugs: ['raja-mahendra-pratap-singh-state-university-aligarh-admission-guide', 'how-to-get-admission-in-aligarh-muslim-university'],
    sources: [
      { label: 'Mangalayatan University — Overview & Campus Profile', url: 'https://www.mangalayatan.in/about-mangalayatan/overview/' },
      { label: 'Mangalayatan University — Courses & Fee Structure 2026–27', url: 'https://www.mangalayatan.in/courses-fee-structure/' },
      { label: 'Mangalayatan University — Prospectus 2026–27', url: 'https://www.mangalayatan.in/prospectus/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Mangalayatan University Aligarh admission 2026 27', 'Mangalayatan University B.Tech Pharmacy Law Nursing prospectus'],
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
