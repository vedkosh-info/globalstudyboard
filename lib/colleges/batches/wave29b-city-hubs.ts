import type { College } from '@/lib/colleges';

/**
 * Wave 29B — Peer-Destination Regional City-Hub Unlockers Across 3 Regions
 * (16 categorized College profiles — zero religious content per Rule C — 1,207 -> 1,223 colleges,
 * unlocking 8 brand-new regional city directories [419 -> 427 published place pages]):
 *
 *   - East & Southeast Asia (4 -> unlocks Hangzhou, China & Taichung, Taiwan):
 *       1. Zhejiang University of Technology (ZJUT)
 *       2. Zhejiang Sci-Tech University (ZSTU)
 *       3. Feng Chia University (FCU)
 *       4. Asia University, Taiwan
 *   - USA (4 -> unlocks Troy, New York & Lincoln, Nebraska [Nebraska's 2nd city hub]):
 *       5. Russell Sage College
 *       6. Hudson Valley Community College (HVCC)
 *       7. Southeast Community College (SCC)
 *       8. Bryan College of Health Sciences
 *   - India (8 -> unlocks Kurukshetra, Haryana; Silchar, Assam; Jamshedpur, Jharkhand [Jharkhand's 3rd city hub]; Aligarh, UP):
 *       9. Kurukshetra University
 *      10. National Institute of Design, Haryana (NID Haryana)
 *      11. Assam University, Silchar
 *      12. Gurucharan University, Silchar
 *      13. Jamshedpur Women’s University (JWU)
 *      14. ARKA JAIN University, Jamshedpur
 *      15. Raja Mahendra Pratap Singh State University, Aligarh
 *      16. Mangalayatan University, Aligarh
 *
 * Every fact, academic unit, instruction note, admission pathway, and URL was verified verbatim
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-15.
 */
export const WAVE29B_CITY_HUBS_BATCH: College[] = [
  // ───────────── East & SE Asia — Hangzhou, China (2 -> unlocks Hangzhou, China) ─────────────
  {
    id: 'zhejiang-university-of-technology',
    slug: 'zhejiang-university-of-technology',
    nameEn: 'Zhejiang University of Technology (ZJUT)',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'china',
    city: 'Hangzhou',
    established: 1953,
    admissionExams: [
      'Direct ZJUT International Online Application System (intlstudent.zjut.edu.cn)',
      'Chinese National College Entrance & Postgraduate Admissions (domestic cycles)',
    ],
    applicationPlatform: 'ZJUT International Online Application System (intlstudent.zjut.edu.cn)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
    descriptionEn:
      'Zhejiang University of Technology (ZJUT) is a public research university in Hangzhou, China, established in 1953.',
    courses: [],
    instructionNote: {
      text: 'A comprehensive key university owned by the Zhejiang Provincial Government tracing its origins to 1910 (established as ZJUT in 1953), operating across three campuses in Hangzhou with around 30,000 full-time students, over 800 international students, and bachelor’s, master’s, MBA, and doctoral programmes.',
      sourceUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'College of Chemical and Material Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Mechanical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Civil Engineering and Architecture',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Information Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Computing Science/Software',
        specialization: 'computing',
        sourceUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Business and Administration',
        specialization: 'business',
        sourceUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Biological and Environmental Engineering',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Pharmaceutical Science',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Law',
        specialization: 'law',
        sourceUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Humanities & College of Foreign Studies',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Art',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Educational Science and Technology',
        specialization: 'education',
        sourceUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'As a Zhejiang provincial key comprehensive university, ZJUT enrols full-time undergraduate, master’s, MBA, and doctoral candidates across its three Hangzhou campuses, alongside graduate recommendation pathways and recruitment from Hong Kong, Macao, and Taiwan.',
        sourceUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants register online via intlstudent.zjut.edu.cn, submit required documents, and pay a non-refundable RMB 400 application fee; ZJUT reviews materials within 30 working days, issues an electronic pre-admission notice requiring timely tuition payment, and then provides the electronic Admission Letter and JW202 Form download link (inquiries: iec@zjut.edu.cn).',
        sourceUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/prospectivestudents/how-to-apply',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/zjut',
        label: 'ZJUT International College — About ZJUT',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.gjxy.zjut.edu.cn/index.php/en/prospectivestudents/application-guidance',
        label: 'ZJUT International College — Application Guidance & English-Taught Programmes',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.gjxy.zjut.edu.cn/index.php/en/prospectivestudents/how-to-apply',
        label: 'ZJUT International College — How to Apply (RMB 400 Fee & JW202 Steps)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.gjxy.zjut.edu.cn/index.php/en/aboutus/admission-student-affairs-office',
        label: 'ZJUT International College — Admission & Student Affairs Office Contacts',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'zhejiang-sci-tech-university',
    slug: 'zhejiang-sci-tech-university',
    nameEn: 'Zhejiang Sci-Tech University (ZSTU)',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'china',
    city: 'Hangzhou',
    established: 1897,
    admissionExams: [
      'ZSTU Online Service Platform for International Students (admission.zstu.edu.cn)',
      'Chinese National Undergraduate & Postgraduate Admissions (domestic cycles)',
    ],
    applicationPlatform: 'ZSTU Online Service Platform for International Students (admission.zstu.edu.cn/En/AboutUs)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://admission.zstu.edu.cn/En/AboutUs',
    descriptionEn:
      'Zhejiang Sci-Tech University (ZSTU) is a public research university in Hangzhou, China, established in 1897.',
    courses: [],
    instructionNote: {
      text: 'Tracing its origins to the Silkworm School founded in 1897 in Hangzhou and renamed Zhejiang Sci-Tech University in 2004 (doctoral degree authority granted in 2006), ZSTU is a Zhejiang provincial key construction university enrolling over 26,000 full-time students across 63 undergraduate programmes, master’s degrees, and doctoral disciplines.',
      sourceUrl: 'https://admission.zstu.edu.cn/En/AboutUs',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'School of Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://admission.zstu.edu.cn/En/AboutUs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Textile Science and Engineering & School of Materials Science and Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://admission.zstu.edu.cn/En/AboutUs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Mechanical Engineering & School of Chemistry and Chemical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://admission.zstu.edu.cn/En/AboutUs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Computer Science and Technology & School of Information Science and Engineering',
        specialization: 'computing',
        sourceUrl: 'https://admission.zstu.edu.cn/En/AboutUs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Civil Engineering and Architecture, Fashion School & School of Art & Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://admission.zstu.edu.cn/En/AboutUs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Life Science and Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://admission.zstu.edu.cn/En/AboutUs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Economics & Management',
        specialization: 'business',
        sourceUrl: 'https://admission.zstu.edu.cn/En/AboutUs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Law and Humanities',
        specialization: 'law',
        sourceUrl: 'https://admission.zstu.edu.cn/En/AboutUs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Foreign Languages',
        specialization: 'arts-humanities',
        sourceUrl: 'https://admission.zstu.edu.cn/En/AboutUs',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'ZSTU offers 63 undergraduate programmes across 17 affiliated schools or colleges and 1 independent college, alongside 17 master’s first-level disciplines (including ME, MFA, MBA, JM, MAP, and MTI professional master’s degrees) and doctoral disciplines.',
        sourceUrl: 'https://admission.zstu.edu.cn/En/AboutUs',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply online via the ZSTU Online Service Platform for International Students for degree and non-degree programmes and review scholarship categories (Chinese Government, Zhejiang Provincial Government, ZSTU President, and ZSTU Freshmen Scholarships) directly on admission.zstu.edu.cn.',
        sourceUrl: 'https://admission.zstu.edu.cn/En/AboutUs',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://admission.zstu.edu.cn/En/AboutUs',
        label: 'Zhejiang Sci-Tech University — About ZSTU & Academic Schools',
        readOn: '2026-12-15',
      },
      {
        url: 'https://admission.zstu.edu.cn/En/AboutUs?classId=11',
        label: 'Zhejiang Sci-Tech University — International Portal Overview',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  // ───────────── East & SE Asia — Taichung, Taiwan (2 -> unlocks Taichung, Taiwan) ─────────────
  {
    id: 'feng-chia-university',
    slug: 'feng-chia-university',
    nameEn: 'Feng Chia University (FCU)',
    type: 'private-university',
    category: 'private-research-university',
    region: 'east-southeast-asia',
    country: 'taiwan',
    city: 'Taichung',
    established: 1961,
    admissionExams: [
      'Direct Feng Chia University Admissions Portal (fcu.edu.tw/en/apply/)',
      'Taiwan National University Entrance Pathways (domestic cycles)',
    ],
    applicationPlatform: 'Feng Chia University Online Admissions Portal (fcu.edu.tw/en/apply/)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.fcu.edu.tw/en/about/',
    descriptionEn:
      'Feng Chia University (FCU) is a private research university in Taichung, Taiwan, established in 1961.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1961 in Taichung and restructured into a university in 1980, Feng Chia University enrols more than 20,000 students across 10 colleges, holding AACSB accreditation for business education, IEET accreditation across engineering departments, and Taiwan’s first 2+2 international dual-degree programmes through ISTM.',
      sourceUrl: 'https://www.fcu.edu.tw/en/about/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'College of Engineering and Science',
        specialization: 'engineering',
        sourceUrl: 'https://www.fcu.edu.tw/en/about/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Information and Electrical Engineering & iSchool',
        specialization: 'computing',
        sourceUrl: 'https://www.fcu.edu.tw/en/about/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Business, College of Finance & School of Management Development',
        specialization: 'business',
        sourceUrl: 'https://www.fcu.edu.tw/en/about/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Construction and Development',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.fcu.edu.tw/en/about/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Humanities and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.fcu.edu.tw/en/about/',
        readOn: '2026-12-15',
      },
      {
        name: 'International School of Technology and Management (ISTM)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.fcu.edu.tw/en/about/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Domestic undergraduate and graduate applicants review active degree admissions, academic calendars, and tuition calculators through Feng Chia University’s official Admissions portal (fcu.edu.tw/en/apply/).',
        sourceUrl: 'https://www.fcu.edu.tw/en/apply/',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International and overseas applicants apply through FCU’s Admissions and New Overseas Students portal sections for undergraduate, graduate, and ISTM dual-degree tracks, verifying active application windows and scholarship details directly on fcu.edu.tw.',
        sourceUrl: 'https://www.fcu.edu.tw/en/apply/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.fcu.edu.tw/en/about/',
        label: 'Feng Chia University — About FCU (History, Colleges & Accreditations)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.fcu.edu.tw/en/apply/',
        label: 'Feng Chia University — Admissions Portal',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'asia-university-taiwan',
    slug: 'asia-university-taiwan',
    nameEn: 'Asia University, Taiwan',
    type: 'private-university',
    category: 'private-research-university',
    region: 'east-southeast-asia',
    country: 'taiwan',
    city: 'Taichung',
    admissionExams: [
      'TOEFL iBT (42 iBT or 460 ITP minimum for English-taught tracks, CEFR B1)',
      'IELTS (4.0 minimum for English-taught tracks, CEFR B1)',
      'TOEIC (550 minimum for English-taught tracks, CEFR B1)',
      'Direct Asia University CIAE Online Application Portal',
    ],
    applicationPlatform: 'Asia University Center for International Academic Exchange (ciae.asia.edu.tw)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://ciae.asia.edu.tw/en/teachingresearch/Colleges01',
    descriptionEn:
      'Asia University, Taiwan is a private research university in Taichung, Taiwan.',
    courses: [],
    instructionNote: {
      text: 'Asia University, Taiwan organizes its academic offerings across six colleges supported by its Center for International Academic Exchange (CIAE), spanning medical and health sciences, information and electrical engineering, management, humanities and social sciences, creative design, and nursing.',
      sourceUrl: 'https://ciae.asia.edu.tw/en/teachingresearch/Colleges01',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'College of Medical and Health Science',
        specialization: 'medicine-health',
        sourceUrl: 'https://ciae.asia.edu.tw/en/teachingresearch/Colleges01',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Nursing',
        specialization: 'medicine-health',
        sourceUrl: 'https://ciae.asia.edu.tw/en/teachingresearch/Colleges01',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Information and Electrical Engineering',
        specialization: 'computing',
        sourceUrl: 'https://ciae.asia.edu.tw/en/teachingresearch/Colleges01',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Management',
        specialization: 'business',
        sourceUrl: 'https://ciae.asia.edu.tw/en/teachingresearch/Colleges01',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Humanities and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://ciae.asia.edu.tw/en/teachingresearch/Colleges01',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Creative Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://ciae.asia.edu.tw/en/teachingresearch/Colleges01',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'The Center for International Academic Exchange (CIAE) supports both international and local students at Asia University with exchange and degree-programme information, international partnerships, and scholarship options.',
        sourceUrl: 'https://ciae.asia.edu.tw/en/ABOUTUS01/OURMISSION',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants to English-taught BS/BA, MS/MA/MBA, and Ph.D. programmes (including Computer Science and Information Engineering, Healthcare Administration, Psychology, Business Administration, Finance, Accounting and Information Systems, Foreign Languages and Literature, and Digital Media Design) must demonstrate at least CEFR B1 English proficiency (TOEFL ITP 460, TOEFL iBT 42, TOEIC 550, or IELTS 4.0; exempt if holding a diploma or degree from an English-speaking country).',
        sourceUrl: 'https://ciae.asia.edu.tw/en/APPLICATION01/DEGREESTUDENT/ENGLISHTAUGHT',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://ciae.asia.edu.tw/en/teachingresearch/Colleges01',
        label: 'Asia University CIAE — Academic Colleges',
        readOn: '2026-12-15',
      },
      {
        url: 'https://ciae.asia.edu.tw/en/APPLICATION01/DEGREESTUDENT/ENGLISHTAUGHT',
        label: 'Asia University CIAE — English-Taught Degree Programmes & CEFR B1 Criteria',
        readOn: '2026-12-15',
      },
      {
        url: 'https://ciae.asia.edu.tw/en/ABOUTUS01/OURMISSION',
        label: 'Asia University CIAE — Mission & International Student Recruitment',
        readOn: '2026-12-15',
      },
      {
        url: 'https://ciae.asia.edu.tw/en/ABOUTUS01/STAFF',
        label: 'Asia University CIAE — Office Address & Contact (Wufeng, Taichung)',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  // ───────────── USA — Troy, New York (2 -> unlocks Troy, New York) ─────────────
  {
    id: 'russell-sage-college',
    slug: 'russell-sage-college',
    nameEn: 'Russell Sage College',
    type: 'liberal-arts',
    category: 'liberal-arts-college',
    control: 'private',
    region: 'usa',
    country: 'usa',
    state: 'New York',
    city: 'Troy',
    established: 1916,
    admissionExams: [
      'SAT (optional for general admission; Reading & Writing 530+ recommended for non-native English speakers)',
      'TOEFL iBT (80 or higher recommended for non-native English speakers)',
      'GED (accepted high school equivalency credential)',
      'Common Application or Direct Russell Sage College Online Application',
    ],
    applicationPlatform: 'Common Application or Direct Online Application (catalog.sage.edu/admission)',
    programLevels: ['bachelors', 'masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://catalog.sage.edu/history-of-russell-sage-college',
    descriptionEn:
      'Russell Sage College is a liberal arts college in Troy, New York, USA, established in 1916.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1916 in downtown Troy, New York and chartered by the New York State Board of Regents in 1927, Russell Sage College unified its Troy campus, Albany campus, and graduate schools under one co-educational college name effective July 1, 2020.',
      sourceUrl: 'https://catalog.sage.edu/history-of-russell-sage-college',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Health & Rehabilitation Sciences (Nursing B.S./ABSN/RN, Nutrition Science, Occupational Therapy 3+2/4+2 M.S., Physical Therapy 3+3/4+3 D.P.T., Speech-Language Pathology)',
        specialization: 'medicine-health',
        sourceUrl: 'https://catalog.sage.edu/degrees',
        readOn: '2026-12-15',
      },
      {
        name: 'Business Administration (B.B.A./B.S.)',
        specialization: 'business',
        sourceUrl: 'https://catalog.sage.edu/degrees',
        readOn: '2026-12-15',
      },
      {
        name: 'Law, Criminal Justice & Behavioral Sciences (Albany Law School 3+3 Joint Degree, Criminal Justice, Forensic Psychology, Psychology, Sociology)',
        specialization: 'social-sciences',
        sourceUrl: 'https://catalog.sage.edu/degrees',
        readOn: '2026-12-15',
      },
      {
        name: 'Education (Childhood & Early Childhood Education, Middle Childhood Certification, Special Education, Physical Education)',
        specialization: 'education',
        sourceUrl: 'https://catalog.sage.edu/degrees',
        readOn: '2026-12-15',
      },
      {
        name: 'Arts, Design & Humanities (Art + Extended Media B.F.A., Graphic + Media Design B.F.A., Interior + Spatial Design B.F.A., Musical Theatre, English, History)',
        specialization: 'architecture-design',
        sourceUrl: 'https://catalog.sage.edu/degrees',
        readOn: '2026-12-15',
      },
      {
        name: 'Natural Sciences & Pre-Medical Studies (Biology B.A./B.S., Pre-Medical Studies Post-Baccalaureate Certificate)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://catalog.sage.edu/degrees',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply via the online application or Common Application with an official high school transcript or GED score, a teacher or guidance counselor recommendation, a written essay (minimum 250 words), and an art portfolio for BFA majors; standardized tests are optional unless required by an externally linked programme (admission@sage.edu).',
        sourceUrl: 'https://catalog.sage.edu/admission',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants submit certified English translations of secondary/university records, a certified course-by-course credential evaluation via NACES or AICE (required if prior college study was not in English), a Student Financial Statement with supporting bank documents for I-20 issuance (note: financial assistance is not available to international students), and English proof (TOEFL iBT 80+ recommended, SAT Reading & Writing 530+ recommended, or ELS transcript).',
        sourceUrl: 'https://catalog.sage.edu/admission',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://catalog.sage.edu/history-of-russell-sage-college',
        label: 'Russell Sage College Catalog — History (1916 Founding & Troy/Albany Campuses)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://catalog.sage.edu/accreditation-organizations-and-affiliations',
        label: 'Russell Sage College Catalog — MSCHE & Programmatic Accreditations',
        readOn: '2026-12-15',
      },
      {
        url: 'https://catalog.sage.edu/degrees',
        label: 'Russell Sage College Catalog — Degrees & Linked Programmes',
        readOn: '2026-12-15',
      },
      {
        url: 'https://catalog.sage.edu/admission',
        label: 'Russell Sage College Catalog — First-Year, Transfer & International Admission',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'hudson-valley-community-college',
    slug: 'hudson-valley-community-college',
    nameEn: 'Hudson Valley Community College (HVCC)',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'New York',
    city: 'Troy',
    established: 1953,
    admissionExams: [
      'Direct HVCC Online Admissions & Placement Testing (hvcc.edu/admissions/index.html)',
    ],
    applicationPlatform: 'Direct Hudson Valley Community College Online Application (hvcc.edu/admissions/index.html)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.hvcc.edu/about/index.html',
    descriptionEn:
      'Hudson Valley Community College (HVCC) is a community college in Troy, New York, USA, established in 1953.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1953 in Troy, New York and sponsored by Rensselaer County as one of 30 community colleges in the State University of New York (SUNY) system, Hudson Valley Community College enrols more than 19,000 credit and non-credit students across three academic schools with a 19:1 student-faculty ratio and more than 90,000 alumni.',
      sourceUrl: 'https://www.hvcc.edu/about/index.html',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'School of Business and Liberal Arts',
        specialization: 'business',
        sourceUrl: 'https://www.hvcc.edu/programs/index.html',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.hvcc.edu/programs/index.html',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Science, Technology, Engineering and Math (STEM)',
        specialization: 'engineering',
        sourceUrl: 'https://www.hvcc.edu/programs/index.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Honors College & Educational Opportunity Center',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.hvcc.edu/programs/index.html',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Students apply through HVCC Admissions (admissions@hvcc.edu) for degree, certificate, microcredential, or individual course offerings, complete placement testing and academic advisement, and can utilize Dual Admission transfer pathways with the University at Albany, SUNY Oneonta, and SUNY Plattsburgh.',
        sourceUrl: 'https://www.hvcc.edu/admissions/index.html',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants follow Hudson Valley Community College’s dedicated International Students admissions workflow linked under Admissions & Aid on hvcc.edu and verify current U.S. F-1 visa procedures with Admissions and official government channels.',
        sourceUrl: 'https://www.hvcc.edu/admissions/index.html',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.hvcc.edu/about/index.html',
        label: 'Hudson Valley Community College — About HVCC (1953 Founding & SUNY Overview)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.hvcc.edu/about/middle-states/index.html',
        label: 'Hudson Valley Community College — Middle States Accreditation',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.hvcc.edu/programs/index.html',
        label: 'Hudson Valley Community College — Programs, Schools & Microcredentials',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.hvcc.edu/admissions/index.html',
        label: 'Hudson Valley Community College — Admissions, Dual Admission & Financial Aid',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  // ───────────── USA — Lincoln, Nebraska (2 -> unlocks Lincoln, Nebraska [Nebraska's 2nd city hub]) ─────────────
  {
    id: 'southeast-community-college',
    slug: 'southeast-community-college',
    nameEn: 'Southeast Community College (SCC)',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Nebraska',
    city: 'Lincoln',
    admissionExams: [
      'GED (accepted high school equivalency credential)',
      'ACT (accepted college-readiness placement option)',
      'SAT (accepted college-readiness placement option)',
      'ACCUPLACER (Next Generation — accepted basic-skills placement option)',
    ],
    applicationPlatform: 'Direct Southeast Community College Online Application (southeast.edu/admissions/apply.php)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.southeast.edu/about/locations/index.php',
    descriptionEn:
      'Southeast Community College (SCC) is a community college in Lincoln, Nebraska, USA.',
    courses: [],
    instructionNote: {
      text: 'Operating its largest campus in Lincoln, Nebraska (8800 O St., enrolling approximately 7,000 students annually, with a Health Sciences building, 250-bed residence hall opened January 2024, and Sandhills Global Technology Center) alongside campuses in Beatrice and Milford and six learning centers across its 15-county service area, SCC delivers multiple academic programmes plus credit and non-credit courses.',
      sourceUrl: 'https://www.southeast.edu/about/locations/index.php',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Health Sciences, Healthcare Management, Dental Assisting & Long Term Care Administration',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.southeast.edu/academics/programs/index.php',
        readOn: '2026-12-15',
      },
      {
        name: 'Computer Support, Cybersecurity, Network Management, Data Science & Electronic Systems Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.southeast.edu/academics/programs/index.php',
        readOn: '2026-12-15',
      },
      {
        name: 'Design & Drafting Technology, Electrical/Electromechanical Technology & Land Surveying/GIS/Civil Engineering Technology',
        specialization: 'engineering',
        sourceUrl: 'https://www.southeast.edu/academics/programs/index.php',
        readOn: '2026-12-15',
      },
      {
        name: 'Culinary Arts, Hospitality Management & Business/Transfer Pathways',
        specialization: 'business',
        sourceUrl: 'https://www.southeast.edu/academics/programs/index.php',
        readOn: '2026-12-15',
      },
      {
        name: 'Early Childhood Education & Human Services',
        specialization: 'education',
        sourceUrl: 'https://www.southeast.edu/academics/programs/index.php',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Applicants verify high school or GED completion (via self-certification on the application or official transcripts where required by programme accreditation or financial aid) and demonstrate reading and mathematics college readiness through Next Generation ACCUPLACER, ACT, or SAT scores (or prior college coursework).',
        sourceUrl: 'https://www.southeast.edu/admissions/admissions-requirements.php',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants seeking an initial, transfer, or change-of-status Form I-20 for an F-1 visa use SCC’s International Student Application; SCC explicitly notes that it cannot issue a Form I-20 for its English as a Second Language (ESL) programme.',
        sourceUrl: 'https://www.southeast.edu/admissions/apply.php',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.southeast.edu/about/locations/index.php',
        label: 'Southeast Community College — Campuses & Locations (Lincoln, Beatrice, Milford)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.southeast.edu/academics/programs/index.php',
        label: 'Southeast Community College — Programs of Study',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.southeast.edu/admissions/admissions-requirements.php',
        label: 'Southeast Community College — Admissions Requirements & Placement Testing',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.southeast.edu/admissions/apply.php',
        label: 'Southeast Community College — Apply (Degree, Dual Credit & International F-1 I-20)',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'bryan-college-of-health-sciences',
    slug: 'bryan-college-of-health-sciences',
    nameEn: 'Bryan College of Health Sciences',
    type: 'medical-school',
    category: 'specialist-school',
    control: 'private',
    region: 'usa',
    country: 'usa',
    state: 'Nebraska',
    city: 'Lincoln',
    established: 2001,
    admissionExams: [
      'GED (accepted high school equivalency for BSN and Sonography entry)',
      'TOEFL iBT (79 iBT or 550 PBT minimum for non-native English speakers; School code 6058)',
      'Direct Bryan College of Health Sciences Rolling Online Application (Aug 15 – Aug 1)',
    ],
    applicationPlatform: 'Direct Bryan College of Health Sciences Online Application (catalog.bryanhealthcollege.edu/admission-requirements)',
    programLevels: ['associate', 'bachelors', 'masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://catalog.bryanhealthcollege.edu/history',
    descriptionEn:
      'Bryan College of Health Sciences is a specialist school in Lincoln, Nebraska, USA, established in 2001.',
    courses: [],
    instructionNote: {
      text: 'Authorized by the Nebraska Coordinating Commission for Postsecondary Education and approved by the Nebraska State Board of Nursing, Bryan College of Health Sciences is accredited by the Higher Learning Commission (HLC), with ACEN-accredited baccalaureate nursing and CAAHEP-accredited cardiovascular and diagnostic medical sonography programmes.',
      sourceUrl: 'https://catalog.bryanhealthcollege.edu/accreditation-information',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Nursing (BSN & Accelerated BSN)',
        specialization: 'medicine-health',
        sourceUrl: 'https://catalog.bryanhealthcollege.edu/degrees',
        readOn: '2026-12-15',
      },
      {
        name: 'Health Professions & Healthcare Studies (Sonography, Associate of Science in Health Sciences & Healthcare Studies)',
        specialization: 'medicine-health',
        sourceUrl: 'https://catalog.bryanhealthcollege.edu/degrees',
        readOn: '2026-12-15',
      },
      {
        name: 'Biomedical Sciences (BS, KCU Partner, Medical Laboratory Science & PharmD Assurance Tracks)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://catalog.bryanhealthcollege.edu/degrees',
        readOn: '2026-12-15',
      },
      {
        name: 'Graduate Studies — School of Nurse Anesthesia & School of Graduate Nursing and Health Professions',
        specialization: 'medicine-health',
        sourceUrl: 'https://catalog.bryanhealthcollege.edu/history',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Applications are reviewed on a rolling basis from August 15 to August 1 with official transcripts from all institutions attended; Traditional BSN requires high school/GED completion and a 2.75 cumulative and combined math/science GPA (2.5 transfer), Accelerated 12-month BSN requires a 3.0 college GPA and C+ prerequisites, and Sonography requires a 3.0 high school GPA (2.75 transfer) plus an awareness essay, and qualified applicants may be invited for a personal interview.',
        sourceUrl: 'https://catalog.bryanhealthcollege.edu/admission-requirements',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Applicants for whom English is a learned language must score at least 550 PBT or 79 iBT on the TOEFL (School code: 6058), unless exempt by holding a high school diploma or higher degree from an accredited U.S. institution or an institution abroad where English is the official language of instruction.',
        sourceUrl: 'https://catalog.bryanhealthcollege.edu/admission-requirements',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://catalog.bryanhealthcollege.edu/history',
        label: 'Bryan College of Health Sciences Catalog — History & Academic Divisions',
        readOn: '2026-12-15',
      },
      {
        url: 'https://catalog.bryanhealthcollege.edu/accreditation-information',
        label: 'Bryan College of Health Sciences Catalog — HLC, ACEN & CAAHEP Accreditation',
        readOn: '2026-12-15',
      },
      {
        url: 'https://catalog.bryanhealthcollege.edu/degrees',
        label: 'Bryan College of Health Sciences Catalog — Degrees & Certificates',
        readOn: '2026-12-15',
      },
      {
        url: 'https://catalog.bryanhealthcollege.edu/admission-requirements',
        label: 'Bryan College of Health Sciences Catalog — Admission & TOEFL Requirements',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  // ───────────── India — Kurukshetra, Haryana (2 -> unlocks Kurukshetra, Haryana) ─────────────
  {
    id: 'kurukshetra-university',
    slug: 'kurukshetra-university',
    nameEn: 'Kurukshetra University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'india',
    country: 'india',
    state: 'Haryana',
    city: 'Kurukshetra',
    established: 1956,
    admissionExams: [
      'Kurukshetra University IUMS Online Admission & Entrance Portal (iums.kuk.ac.in)',
    ],
    applicationPlatform: 'Kurukshetra University IUMS Admission Portal (iums.kuk.ac.in/anon_admissionHome.htm)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://iums.kuk.ac.in/anon_admissionHome.htm',
    descriptionEn:
      'Kurukshetra University is a public research university in Kurukshetra, Haryana, India, established in 1956.',
    courses: [],
    instructionNote: {
      text: 'Established by State Legislature Act XII of 1956, Kurukshetra University is a NAAC A++ Grade accredited Category-I state university on a 473-acre Wi-Fi campus in Kurukshetra, Haryana, delivering undergraduate, postgraduate, certificate, diploma, and Ph.D. programmes through University Teaching Departments (UTD), UIET, and IIHS.',
      sourceUrl: 'https://iums.kuk.ac.in/anon_admissionHome.htm',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'University Teaching Departments (UTD — UG, PG, Certificate, Diploma & Ph.D.)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://iums.kuk.ac.in/anon_admissionHome.htm',
        readOn: '2026-12-15',
      },
      {
        name: 'University Institute of Engineering & Technology (UIET)',
        specialization: 'engineering',
        sourceUrl: 'https://iums.kuk.ac.in/anon_admissionHome.htm',
        readOn: '2026-12-15',
      },
      {
        name: 'Institute of Integrated & Honors Studies (IIHS — B.A., B.Sc., B.Com. & honours tracks)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://iums.kuk.ac.in/anon_admissionHome.htm',
        readOn: '2026-12-15',
      },
      {
        name: 'Centre for Distance and Online Education (CDOE, est. 1976 — ODL & Online UG, PG, Certificate, Diploma & Professional Programmes)',
        specialization: 'education',
        sourceUrl: 'https://cdoekuk.ac.in/about-cdoe.html',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Campus applicants for UG/PG, Certificate/Diploma, and Ph.D. courses across UTD/UIET and IIHS register, check entrance syllabi/answer keys/results, and track merit lists and online fee payment through Kurukshetra University’s IUMS admission portal (iums.kuk.ac.in/anon_admissionHome.htm).',
        sourceUrl: 'https://iums.kuk.ac.in/anon_admissionHome.htm',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://iums.kuk.ac.in/anon_admissionHome.htm',
        label: 'Kurukshetra University — IUMS Admissions Home (UTD, UIET, IIHS & Ph.D.)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://cdoekuk.ac.in/about-cdoe.html',
        label: 'Kurukshetra University CDOE — About Centre for Distance & Online Education',
        readOn: '2026-12-15',
      },
      {
        url: 'https://cdoekuk.ac.in/odl-programme.html',
        label: 'Kurukshetra University CDOE — ODL Programme Categories',
        readOn: '2026-12-15',
      },
      {
        url: 'https://cdoekuk.ac.in/online-programme.html',
        label: 'Kurukshetra University CDOE — Online Programme Categories',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'national-institute-of-design-haryana',
    slug: 'national-institute-of-design-haryana',
    nameEn: 'National Institute of Design, Haryana (NID Haryana)',
    type: 'research-university',
    category: 'specialist-school',
    control: 'public',
    region: 'india',
    country: 'india',
    state: 'Haryana',
    city: 'Kurukshetra',
    admissionExams: [
      'National Institute of Design Haryana Official Admissions Portal (nidh.ac.in/admissions27-28)',
    ],
    applicationPlatform: 'NID Haryana Admissions Portal (nidh.ac.in/admissions27-28)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.nidh.ac.in/programmes',
    descriptionEn:
      'National Institute of Design, Haryana (NID Haryana) is a specialist school in Kurukshetra, Haryana, India.',
    courses: [],
    instructionNote: {
      text: 'An Institute of National Importance under DPIIT, Ministry of Commerce and Industry, Government of India, offering 4-year B.Des., 5.5-year Integrated Masters in Design, 2.5-year M.Des., and Ph.D. programmes.',
      sourceUrl: 'https://www.nidh.ac.in/programmes',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Bachelors in Design (4-year B.Des. programme)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.nidh.ac.in/programmes',
        readOn: '2026-12-15',
      },
      {
        name: 'Integrated Masters in Design (5.5-year Professional Education programme)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.nidh.ac.in/programmes',
        readOn: '2026-12-15',
      },
      {
        name: 'Masters in Design (2.5-year M.Des. programme) & Ph.D. Programme',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.nidh.ac.in/programmes',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Prospective B.Des., 5.5-year Integrated Master of Design, and M.Des. applicants consult NID Haryana’s Academic Year 2027–28 Admissions page for programme links, annual fee schedules, scholarship/SBI Scholar Loan details, and helpline contacts (admission@nidh.ac.in; 01744-278100/101).',
        sourceUrl: 'https://www.nidh.ac.in/admissions27-28',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.nidh.ac.in/programmes',
        label: 'NID Haryana — Design Programmes (B.Des., Integrated M.Des., M.Des. & Ph.D.)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.nidh.ac.in/admissions27-28',
        label: 'NID Haryana — Admissions Details (Academic Year 2027–28)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.nidh.ac.in/contact',
        label: 'NID Haryana — Campus Location & Contact Information (Umri, Kurukshetra)',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  // ───────────── India — Silchar, Assam (2 -> unlocks Silchar, Assam) ─────────────
  {
    id: 'assam-university-silchar',
    slug: 'assam-university-silchar',
    nameEn: 'Assam University, Silchar',
    type: 'public-university',
    category: 'public-research-university',
    region: 'india',
    country: 'india',
    state: 'Assam',
    city: 'Silchar',
    established: 1994,
    admissionExams: [
      'CUET UG (listed on Assam University Admissions Portal for undergraduate entry)',
      'CUET PG (listed on Assam University Admissions Portal for postgraduate entry)',
      'NON-CUET / Institutional Selection & Interview Routes (aus.ac.in/ausadmission/)',
    ],
    applicationPlatform: 'Assam University Admission Portal (aus.ac.in/ausadmission/)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.aus.ac.in/about/',
    descriptionEn:
      'Assam University, Silchar is a public research university in Silchar, Assam, India, established in 1994.',
    courses: [],
    instructionNote: {
      text: 'A Central University established in 1994 under the Assam (Central) University Act 1989, operating its 600-acre main campus at Dargakona near Silchar and a second campus at Diphu (Karbi Anglong) with jurisdiction across five Assam districts and 16 academic schools.',
      sourceUrl: 'https://www.aus.ac.in/about/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Triguna Sen School of Technology (Agricultural Engineering, CSE, ECE, Applied Science & Humanities)',
        specialization: 'engineering',
        sourceUrl: 'https://www.aus.ac.in/about/',
        readOn: '2026-12-15',
      },
      {
        name: 'Albert Einstein School of Physical Sciences (Physics, Chemistry, Mathematics, Computer Science, Statistics)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.aus.ac.in/about/',
        readOn: '2026-12-15',
      },
      {
        name: 'Hargobind Khurana School of Life Sciences & Susruta School of Medical and Paramedical Sciences (Pharmaceutical Science)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.aus.ac.in/about/',
        readOn: '2026-12-15',
      },
      {
        name: 'E. P. Odum School of Environmental Sciences & Aryabhatta School of Earth Sciences',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.aus.ac.in/about/',
        readOn: '2026-12-15',
      },
      {
        name: 'Jawaharlal Nehru School of Management Studies & Mahatma Gandhi School of Economics and Commerce',
        specialization: 'business',
        sourceUrl: 'https://www.aus.ac.in/about/',
        readOn: '2026-12-15',
      },
      {
        name: 'Deshabandhu Chittaranjan School of Legal Studies',
        specialization: 'law',
        sourceUrl: 'https://www.aus.ac.in/about/',
        readOn: '2026-12-15',
      },
      {
        name: 'Ashutosh Mukhopadhyay School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.aus.ac.in/about/',
        readOn: '2026-12-15',
      },
      {
        name: 'Jadunath Sarkar School of Social Sciences, Sarvepalli Radhakrishnan School of Philosophy & Swami Vivekananda School of Library Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.aus.ac.in/about/',
        readOn: '2026-12-15',
      },
      {
        name: 'Rabindranath Tagore School of Languages and Cultural Studies & Suniti Kumar Chattopadhyay School of English and Foreign Languages Studies',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.aus.ac.in/about/',
        readOn: '2026-12-15',
      },
      {
        name: 'Abanindranath Tagore School of Creative Arts and Communication Studies',
        specialization: 'media-communication',
        sourceUrl: 'https://www.aus.ac.in/about/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Assam University routes admissions through CUET-UG, CUET-PG, and NON-CUET channels on its Admissions Portal (aus.ac.in/ausadmission/), alongside Samarth AUS, Academic Bank of Credits registration, and published UG/PG/FYIPG and Ph.D. ordinances.',
        sourceUrl: 'https://www.aus.ac.in/ausadmission/',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Assam University notes that international students pursue studies on its Silchar campus; confirm active international seat eligibility, credential equivalence, and Indian student visa requirements directly with Assam University and official Indian portals.',
        sourceUrl: 'https://www.aus.ac.in/about/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.aus.ac.in/about/',
        label: 'Assam University — About Assam University & 16 Academic Schools',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.aus.ac.in/ausadmission/',
        label: 'Assam University — Admissions Portal (CUET-UG, CUET-PG & NON-CUET)',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'gurucharan-university-silchar',
    slug: 'gurucharan-university-silchar',
    nameEn: 'Gurucharan University, Silchar',
    type: 'public-university',
    category: 'public-research-university',
    region: 'india',
    country: 'india',
    state: 'Assam',
    city: 'Silchar',
    established: 2023,
    admissionExams: [
      'Assam State Higher Education Admission Portal (Samarth) & Gurucharan University Online Portal',
    ],
    applicationPlatform: 'Assam State Higher Education Admission Portal (Samarth) & gurucharanuniversity.ac.in/admission.php',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.gurucharanuniversity.ac.in/university-profile.php',
    descriptionEn:
      'Gurucharan University, Silchar is a public research university in Silchar, Assam, India, established in 2023.',
    courses: [],
    instructionNote: {
      text: 'A State University in Silchar, Cachar district, Assam established under Assam Act No. LVII of 2023 by upgrading Gurucharan College (founded 1935) and recognized by the UGC under Section 2(f), serving 6,000+ students across 25+ programmes from Higher Secondary and FYUGP through Integrated Master’s, Master’s, and Ph.D.',
      sourceUrl: 'https://www.gurucharanuniversity.ac.in/university-profile.php',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Faculty of Arts & Humanities (Literature, History, Political Science, Economics)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.gurucharanuniversity.ac.in/university-profile.php',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Sciences (Physics, Chemistry, Mathematics, Computer Science, Life Sciences, Environmental Science, Biotechnology)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.gurucharanuniversity.ac.in/university-profile.php',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Languages',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.gurucharanuniversity.ac.in/university-profile.php',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Commerce & Management Studies (Commerce, Business Administration, Management Studies)',
        specialization: 'business',
        sourceUrl: 'https://www.gurucharanuniversity.ac.in/university-profile.php',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate applicants apply for Four-Year Undergraduate Programme (FYUGP) and Five-Year Integrated Master’s Programme (FYIMP) seats through the Assam State Higher Education Admission Portal (Samarth) and active notifications on gurucharanuniversity.ac.in/admission.php.',
        sourceUrl: 'https://www.gurucharanuniversity.ac.in/admission.php',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Two-Year Master’s and Ph.D. applicants follow the 2026–27 admission portal notices on gurucharanuniversity.ac.in/admission.php (Ph.D. selection includes a written test and personal interview per the published Ph.D. prospectus).',
        sourceUrl: 'https://www.gurucharanuniversity.ac.in/admission.php',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.gurucharanuniversity.ac.in/university-profile.php',
        label: 'Gurucharan University, Silchar — University Profile (Assam Act LVII of 2023 & UGC 2(f))',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.gurucharanuniversity.ac.in/admission.php',
        label: 'Gurucharan University, Silchar — Admissions 2026–27 (FYIMP, Master’s & Ph.D.)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.gurucharanuniversity.ac.in/FYUGP.php',
        label: 'Gurucharan University, Silchar — Four-Year Undergraduate Programme (FYUGP)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.gurucharanuniversity.ac.in/undergraduate.php',
        label: 'Gurucharan University, Silchar — Undergraduate Programmes',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  // ───────────── India — Jamshedpur, Jharkhand (2 -> unlocks Jamshedpur, Jharkhand [Jharkhand's 3rd city hub]) ─────────────
  {
    id: 'jamshedpur-womens-university',
    slug: 'jamshedpur-womens-university',
    nameEn: 'Jamshedpur Women’s University (JWU)',
    type: 'public-university',
    category: 'public-research-university',
    region: 'india',
    country: 'india',
    state: 'Jharkhand',
    city: 'Jamshedpur',
    established: 2019,
    admissionExams: [
      'Jharkhand Chancellor Portal & JWU Online Admission System (jwu.ac.in)',
    ],
    applicationPlatform: 'Jharkhand Chancellor Portal & JWU Admission Login (jwu.ac.in)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.jwu.ac.in/about_university.aspx',
    descriptionEn:
      'Jamshedpur Women’s University (JWU) is a public research university in Jamshedpur, Jharkhand, India, established in 2019.',
    courses: [],
    instructionNote: {
      text: 'Jharkhand’s first women’s state university, created by upgrading Jamshedpur Women’s College (founded 1953) via Jharkhand Government Gazette (Extra Ordinary) No. 127 dated 15 February 2019, serving more than 12,000 students across two Jamshedpur campuses spanning 25 acres (including Sidhgora Campus).',
      sourceUrl: 'https://www.jwu.ac.in/about_university.aspx',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Faculty of Humanities (English, Hindi, Urdu, Odia, Bangla, Sanskrit, Philosophy, Music)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.jwu.ac.in/faculty_school.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Social Science (Economics, History, Geography, Home Science, Political Science, Psychology)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.jwu.ac.in/faculty_school.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Science (Botany, Chemistry, Mathematics, Physics, Zoology)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.jwu.ac.in/faculty_school.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Commerce & Business Studies (Commerce)',
        specialization: 'business',
        sourceUrl: 'https://www.jwu.ac.in/faculty_school.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Education & Faculty of Library & Information Science',
        specialization: 'education',
        sourceUrl: 'https://www.jwu.ac.in/faculty_school.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Vocational Self-Financing Courses (DJMC, Computer Science, Biotechnology, Business Administration, MLISc, B.P.Ed., Clinical Nutrition)',
        specialization: 'computing',
        sourceUrl: 'https://www.jwu.ac.in/faculty_school.aspx',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate applicants apply for Regular UG tracks across Humanities, Social Science, Science, and B.Com., or vocational/professional degrees (BBA, BCA, Biotechnology, CND, B.A. in Mass Communication, B.Ed.), via the Jharkhand Chancellor Portal and JWU Admission notices.',
        sourceUrl: 'https://www.jwu.ac.in/program_offered.aspx',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Postgraduate and Ph.D. applicants apply for Regular PG tracks across Humanities, Social Science, Science, and M.Com., vocational/professional PG degrees (MBA, MCA, M Lis, M.Sc. in Biotechnology, M.Ed.), and doctoral seats across Humanities, Social Science, Science, and Commerce.',
        sourceUrl: 'https://www.jwu.ac.in/program_offered.aspx',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.jwu.ac.in/about_university.aspx',
        label: 'Jamshedpur Women’s University — About University (2019 Gazette & Campuses)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.jwu.ac.in/university_history.aspx',
        label: 'Jamshedpur Women’s University — University History',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.jwu.ac.in/faculty_school.aspx',
        label: 'Jamshedpur Women’s University — Faculties & University Departments',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.jwu.ac.in/program_offered.aspx',
        label: 'Jamshedpur Women’s University — UG, PG, Vocational & Ph.D. Programmes Offered',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'arka-jain-university-jamshedpur',
    slug: 'arka-jain-university-jamshedpur',
    nameEn: 'ARKA JAIN University, Jamshedpur',
    type: 'private-university',
    category: 'private-research-university',
    region: 'india',
    country: 'india',
    state: 'Jharkhand',
    city: 'Jamshedpur',
    established: 2017,
    admissionExams: [
      'AJU-CET (ARKA JAIN University Common Entrance Test — 100-question online/offline test, no negative marking)',
      'MAT (AIMA – MAT 90-question pattern listed for MBA entry via AJU-CET)',
    ],
    applicationPlatform: 'ARKA JAIN University Admissions & AJU-CET Portal (arkajainuniversity.ac.in/admissions/aju-cet)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://arkajainuniversity.ac.in/about/aju-overview-history',
    descriptionEn:
      'ARKA JAIN University, Jamshedpur is a private research university in Jamshedpur, Jharkhand, India, established in 2017.',
    courses: [],
    instructionNote: {
      text: 'Established in 2017 by the Jharkhand State Legislature under The ARKA JAIN University Act and recognized by the UGC, with its main campus at Mohanpur, Gamharia (Seraikela–Kharsawan) and City Office in Dhatkidih, Jamshedpur, delivering diploma, undergraduate, postgraduate, and Ph.D. programmes.',
      sourceUrl: 'https://arkajainuniversity.ac.in/about/aju-overview-history',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Engineering & Computing (B.Tech. CSE/AI-ML/AI-DS/Mechanical/EEE, M.Tech. CSE/Manufacturing/EV, BCA, MCA, Diplomas)',
        specialization: 'engineering',
        sourceUrl: 'https://arkajainuniversity.ac.in/about/aju-overview-history',
        readOn: '2026-12-15',
      },
      {
        name: 'Business & Commerce (BBA, B.Com. Hons., MBA)',
        specialization: 'business',
        sourceUrl: 'https://arkajainuniversity.ac.in/about/aju-overview-history',
        readOn: '2026-12-15',
      },
      {
        name: 'Legal Studies (BBA LL.B. Hons., LL.B. Hons.)',
        specialization: 'law',
        sourceUrl: 'https://arkajainuniversity.ac.in/about/aju-overview-history',
        readOn: '2026-12-15',
      },
      {
        name: 'Pharmacy, Nursing & Allied Health (B.Pharm., D.Pharm., M.Pharm., B.Sc. Nursing, GNM, B.Sc. Biotechnology, Optometry, MLT, A&OTT, CVT, MRIT)',
        specialization: 'medicine-health',
        sourceUrl: 'https://arkajainuniversity.ac.in/about/aju-overview-history',
        readOn: '2026-12-15',
      },
      {
        name: 'Humanities, Media & Design (B.A. English Hons., B.A./M.A. Journalism & Mass Communication, B.A. Fashion Design, B.Sc. Forensics)',
        specialization: 'media-communication',
        sourceUrl: 'https://arkajainuniversity.ac.in/about/aju-overview-history',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants sit the ARKA JAIN University Common Entrance Test (AJU-CET), structured as four-option objective tests with no negative marking (100 questions in 120 minutes for most UG/PG programmes, 60 questions in 60 minutes for B.Pharm. Lateral, and 90 questions in 90 minutes on the AIMA–MAT pattern for MBA) with mandatory photo admit cards.',
        sourceUrl: 'https://arkajainuniversity.ac.in/admissions/aju-cet',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://arkajainuniversity.ac.in/about/aju-overview-history',
        label: 'ARKA JAIN University — Overview, History & 2017 Jharkhand State Act',
        readOn: '2026-12-15',
      },
      {
        url: 'https://arkajainuniversity.ac.in/about/act-statutes-and-ordinance',
        label: 'ARKA JAIN University — Act, Statutes & Ordinance',
        readOn: '2026-12-15',
      },
      {
        url: 'https://arkajainuniversity.ac.in/admissions/aju-cet',
        label: 'ARKA JAIN University — AJU-CET Entrance Test Pattern & Syllabus',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  // ───────────── India — Aligarh, Uttar Pradesh (2 -> unlocks Aligarh, Uttar Pradesh) ─────────────
  {
    id: 'raja-mahendra-pratap-singh-state-university-aligarh',
    slug: 'raja-mahendra-pratap-singh-state-university-aligarh',
    nameEn: 'Raja Mahendra Pratap Singh State University, Aligarh',
    type: 'public-university',
    category: 'public-research-university',
    region: 'india',
    country: 'india',
    state: 'Uttar Pradesh',
    city: 'Aligarh',
    admissionExams: [
      'RMPSSU Aligarh Online Admissions & Affiliated Colleges System (rmpssu.ac.in)',
    ],
    applicationPlatform: 'Raja Mahendra Pratap Singh State University Portal (rmpssu.ac.in)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.rmpssu.ac.in/Pages/introduction-about-university',
    descriptionEn:
      'Raja Mahendra Pratap Singh State University, Aligarh is a public research university in Aligarh, Uttar Pradesh, India.',
    courses: [],
    instructionNote: {
      text: 'A residential-cum-affiliating State University of Uttar Pradesh located on Palwal Road in Lodha, Aligarh, operating university campus departments alongside an affiliated colleges network.',
      sourceUrl: 'https://www.rmpssu.ac.in/Pages/introduction-about-university',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Faculty of Agriculture (Department of Agriculture)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.rmpssu.ac.in/Pages/board-of-faculties',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Arts (Ancient History, English & Modern European Languages, Fine Arts & Music, Geography, Hindi, Medieval & Modern History, Library & Information Science, Philosophy, Political Science, Psychology, Sanskrit, Sociology, Urdu)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.rmpssu.ac.in/Pages/board-of-faculties',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Commerce (Commerce, Business Administration, Economics)',
        specialization: 'business',
        sourceUrl: 'https://www.rmpssu.ac.in/Pages/board-of-faculties',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Education (Education, Adult/Continuing Education, Physical Education)',
        specialization: 'education',
        sourceUrl: 'https://www.rmpssu.ac.in/Pages/board-of-faculties',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Science (Biotechnology, Botany, Chemistry, Computer Science, Electronics, Home Science, Mathematics & Statistics, Physics, Zoology, Geology, Industrial Microbiology)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.rmpssu.ac.in/Pages/board-of-faculties',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Law (Department of Law)',
        specialization: 'law',
        sourceUrl: 'https://www.rmpssu.ac.in/Pages/board-of-faculties',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Domestic applicants for university campus departments, affiliated-college degree tracks, and Ph.D. programmes apply through the official Admissions links and notices published on rmpssu.ac.in (registrar.rmpu@gmail.com).',
        sourceUrl: 'https://www.rmpssu.ac.in/Pages/introduction-about-university',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.rmpssu.ac.in/Pages/introduction-about-university',
        label: 'RMPSSU Aligarh — Introduction & About the University',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.rmpssu.ac.in/Pages/board-of-faculties',
        label: 'RMPSSU Aligarh — Board of Faculties & Academic Departments',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.rmpssu.ac.in/Pages/AffiliatedColleges',
        label: 'RMPSSU Aligarh — Affiliated Colleges Directory',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'mangalayatan-university-aligarh',
    slug: 'mangalayatan-university-aligarh',
    nameEn: 'Mangalayatan University, Aligarh',
    type: 'private-university',
    category: 'private-research-university',
    region: 'india',
    country: 'india',
    state: 'Uttar Pradesh',
    city: 'Aligarh',
    established: 2006,
    admissionExams: [
      'Direct Mangalayatan University Online Admissions (mangalayatan.in)',
    ],
    applicationPlatform: 'Mangalayatan University Online Admissions Portal (mangalayatan.in/prospectus/)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.mangalayatan.in/about-mangalayatan/overview/',
    descriptionEn:
      'Mangalayatan University, Aligarh is a private research university in Aligarh, Uttar Pradesh, India, established in 2006.',
    courses: [],
    instructionNote: {
      text: 'Founded in 2006 on a 70+ acre residential campus at the 33rd Milestone on the Aligarh–Mathura Highway in Beswan, Aligarh (20 km from the Yamuna Expressway), Mangalayatan University offers 70+ diploma, undergraduate, postgraduate, and Ph.D. programmes alongside distance and online learning tracks.',
      sourceUrl: 'https://www.mangalayatan.in/about-mangalayatan/overview/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Engineering, Technology & Computer Applications (B.Tech., M.Tech., Engineering Diplomas, DCA, BCA, MCA)',
        specialization: 'engineering',
        sourceUrl: 'https://www.mangalayatan.in/courses-fee-structure/',
        readOn: '2026-12-15',
      },
      {
        name: 'Pharmacy, Biotechnology, Nursing & Paramedical Sciences (B.Pharm., D.Pharm., Pharm.D., M.Pharm., B.Sc./M.Sc. Biotechnology, B.Sc. Nursing, GNM, BPT, MLT/OTT/RMIT)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.mangalayatan.in/courses-fee-structure/',
        readOn: '2026-12-15',
      },
      {
        name: 'Agriculture, Applied Sciences & Forensic Science (B.Sc./M.Sc. Agriculture, MBA Agri-Business, Physics, Chemistry, Mathematics)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.mangalayatan.in/courses-fee-structure/',
        readOn: '2026-12-15',
      },
      {
        name: 'Management & Commerce (BBA, MBA, PGDBM, B.Com., M.Com.)',
        specialization: 'business',
        sourceUrl: 'https://www.mangalayatan.in/courses-fee-structure/',
        readOn: '2026-12-15',
      },
      {
        name: 'Legal Studies (B.A. LL.B., LL.B., LL.M.)',
        specialization: 'law',
        sourceUrl: 'https://www.mangalayatan.in/courses-fee-structure/',
        readOn: '2026-12-15',
      },
      {
        name: 'Education, Humanities, Fine Arts, Journalism & Hospitality (B.Ed., ITEP B.A./B.Sc. B.Ed., M.Ed., B.A./M.A., B.F.A./M.F.A., BJMC/MJMC, B.L.I.S./M.L.I.S., BHMCT)',
        specialization: 'education',
        sourceUrl: 'https://www.mangalayatan.in/courses-fee-structure/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Prospective students consult the Prospectus 2026–27 on mangalayatan.in and apply directly through Mangalayatan University Admissions (admissions@mangalayatan.edu.in) across regular campus, WILP, distance, and online programmes.',
        sourceUrl: 'https://www.mangalayatan.in/prospectus/',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Mangalayatan University enrols students from India and abroad and participates in Study in India (SII); international applicants verify eligibility, fee schedules, and Indian student visa requirements directly with admissions@mangalayatan.edu.in and official portals.',
        sourceUrl: 'https://www.mangalayatan.in/about-mangalayatan/overview/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.mangalayatan.in/about-mangalayatan/overview/',
        label: 'Mangalayatan University — Overview & Campus Profile (Founded 2006)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.mangalayatan.in/courses-fee-structure/',
        label: 'Mangalayatan University — Courses & Fee Structure 2026–27',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.mangalayatan.in/prospectus/',
        label: 'Mangalayatan University — Prospectus 2026–27 & Admissions Links',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },
];
