import type { Guide } from '@/lib/guides';

/**
 * Wave 32B — 16 Net-New 1:1 Paired Institutional Admission Guides (3,966 -> 3,982 guides)
 * paired with the 16 Wave 32B regional city-hub unlocker colleges across Middle East (2),
 * East & Southeast Asia (4), and India (10), unlocking 8 city directories (443 -> 451).
 *
 * Every fact, academic unit, fee, requirement, test score, accreditation disclosure, and URL was
 * verified verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) official institutional subpages on 2026-12-15.
 */
export const WAVE32B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. Abdullah Al Salem University (AASU) — Kuwait City, Kuwait ───────────
  {
    slug: 'abdullah-al-salem-university-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Abdullah Al Salem University (AASU) Admission Guide',
    descriptionEn:
      'AASU Kuwait admissions: five colleges including MD with King’s College London, Mobile ID UG comparative scores, IELTS/TOEFL, and 3.0 GPA M.Sc. rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Firdous Street, Block 3, Khaldiya, Kuwait (Deanship at Shuwaikh Campus Building 1B); Law No. 76 of August 4, 2019' },
      { label: 'Five colleges', value: 'Systems & Computer Engineering, Engineering & Energy, Business & Entrepreneurship, Integrative Studies, Medicine & Health Sciences' },
      { label: 'UG comparative entry', value: '80% Science (85% Literary for Business); weighted high school + English & Math national tests (IELTS/TOEFL iBT/PBT alternative)' },
      { label: 'Graduate entry', value: '5 M.Sc. programmes (ABET/recognised bachelor’s, 3.0/4.0 GPA, English test within 2 years, admission exam)' },
    ],
    sections: [
      {
        headingEn: 'Kuwait’s second public university and five academic colleges',
        bodyEn:
          'Established under **Law No. 76** issued on **August 4, 2019** (with its Founding Administrative Board formed under **Amiri Decree No. 182 of 2021**), **Abdullah Al Salem University (AASU)** is the second public university in the State of Kuwait, headquartered at **Firdous Street, Block 3, Khaldiya, Kuwait**.\n\n- **College of Systems and Computer Engineering:** Offers B.Sc. and M.Sc. degrees in **Computer Systems Engineering**, **Cybersecurity Engineering**, **Data Science and Artificial Intelligence**, and **Software Engineering**.\n- **College of Engineering and Energy:** Delivers B.Sc. and M.Sc. tracks across **Energy Systems**, **Biomedical and Instrumentation Engineering**, **Robotics and Mechatronics**, **Materials Science**, **Environmental and Sustainability Engineering**, and **Bio-Resources and Agricultural Engineering**.\n- **College of Business and Entrepreneurship:** Offers B.Sc. degrees in **Entrepreneurship and Innovation**, **Digital Marketing**, and **Supply Chain and Logistics Management**, plus an M.Sc. in **FinTech and Risk Management**.\n- **College of Integrative Studies & College of Medicine and Health Sciences:** The **College of Integrative Studies** provides foundational coursework in Mathematics, Sciences, English, and Humanities across the university, while the **College of Medicine and Health Sciences** delivers a **Doctor of Medicine (MD)** programme in strategic partnership with **King’s College London**.',
        sourceUrls: [
          'https://aasu.edu.kw/pages/about-aasu',
          'https://aasu.edu.kw/colleges/',
          'https://aasu.edu.kw/pages/undergraduate-admissions',
          'https://aasu.edu.kw/pages/postgraduate-admissions',
        ],
      },
      {
        headingEn: 'Undergraduate comparative scores, Kuwait Mobile ID, and graduate admissions',
        bodyEn:
          'AASU runs separate electronic portals for undergraduate and graduate entry, with strict document verification deadlines.\n\n- **Undergraduate eligibility & comparative score:** For the **Spring 2026/2027** cycle (application window **27–30 December 2026**, excluding the College of Medicine and Health Sciences), applicants authenticate through the **Kuwait Mobile ID** app and upload files on the Online Admission System. Minimum high-school thresholds are **80% Science Track** for Engineering and Computing (**65% High School + 15% English + 20% Math** comparative score) and **80% Science / 85% Literary Track** for Business (**70% High School + 15% English + 15% Math**). **IELTS**, **TOEFL iBT**, or **TOEFL PBT** results submitted inside the application window may substitute for the English Language Academic Aptitude Test.\n- **Foreign certificates & eligible non-Kuwaiti categories:** Holders of secondary certificates issued outside Kuwait must submit original certificates and a **Private Education Department** equivalency certificate to the **Deanship of Admissions and Registration (Shuwaikh Campus, Building 1B)**. Eligible non-Kuwaiti groups include GCC graduates of Kuwait’s Unified Secondary School System, academically outstanding students (**95%+**), and children/spouses of university staff; self-funded international windows are announced only if seats remain.\n- **Master’s admissions (5 programmes):** Applicants for M.Sc. tracks in **Energy Systems Engineering**, **Biomedical Engineering**, **Cybersecurity Engineering**, **Data Science and Artificial Intelligence**, and **FinTech and Risk Management** need a bachelor’s degree accredited by **ABET** or a recognised equivalent (distance, correspondence, and open-university degrees are not accepted), a **3.0/4.0** minimum GPA, a valid English test within **two years**, Ministry of Higher Education equivalency (for non-Kuwait University graduates), and attendance at any required admission exam.\n\nThis guide provides general educational guidance, not immigration or legal advice — verify current intake windows, seat availability, and admission rules directly on aasu.edu.kw.',
        sourceUrls: [
          'https://aasu.edu.kw/pages/undergraduate-admissions',
          'https://aasu.edu.kw/pages/postgraduate-admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can IELTS or TOEFL replace the AASU English Language Academic Aptitude Test?',
        answerEn:
          'Yes. AASU’s undergraduate admissions page states that IELTS, TOEFL iBT, or TOEFL PBT results may be accepted as an alternative to the English Language Academic Aptitude Test when submitted within the designated admission application period.',
        sourceUrls: ['https://aasu.edu.kw/pages/undergraduate-admissions'],
      },
      {
        questionEn: 'What are the core eligibility requirements for AASU Master’s programmes?',
        answerEn:
          'Graduate applicants need an ABET- or recognised-body accredited bachelor’s degree (excluding distance, correspondence, or open-university degrees), a minimum 3.0 GPA on a 4.0 scale, an English test score valid within two years, Ministry of Higher Education equivalency if not a Kuwait University graduate, and completion of any programme admission exam.',
        sourceUrls: ['https://aasu.edu.kw/pages/postgraduate-admissions'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['abdullah-al-salem-university'],
    relatedGuideSlugs: [
      'paaet-kuwait-admission-guide',
      'how-to-apply-to-universities-in-kuwait',
    ],
    sources: [
      { label: 'AASU — About Abdullah Al Salem University', url: 'https://aasu.edu.kw/pages/about-aasu' },
      { label: 'AASU — Colleges & Degree Fields', url: 'https://aasu.edu.kw/colleges/' },
      { label: 'AASU — Undergraduate Admissions (AY 2026/2027)', url: 'https://aasu.edu.kw/pages/undergraduate-admissions' },
      { label: 'AASU — Postgraduate Admissions (AY 2026/2027)', url: 'https://aasu.edu.kw/pages/postgraduate-admissions' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Abdullah Al Salem University Kuwait admission guide', 'AASU Kuwait undergraduate postgraduate admissions'],
  },

  // ── 2. PAAET — Kuwait City, Kuwait ─────────────────────────────────────────
  {
    slug: 'paaet-kuwait-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'PAAET Kuwait Admission Guide',
    descriptionEn:
      'PAAET Kuwait admissions: Applied Education colleges, English-medium Nursing in Shuwaikh, ABET-accredited ICT tracks, and September/January registration.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Statutory founding', value: 'Established by Amiri Decree No. 63 of 1982 under Kuwait’s Minister of Education' },
      { label: 'Dual sector structure', value: 'Applied Education & Research colleges + specialised Training Sector institutes in Shuwaikh and across Kuwait' },
      { label: 'Accreditations', value: 'College of Nursing under ACEN accreditation review (English-medium); ABET accreditation for Computer Operation & Wireless Networking' },
      { label: 'Application intakes', value: 'Centralised online portal via Main Office of Registration twice yearly (September & January); 85% science high school for Health Sciences' },
    ],
    sections: [
      {
        headingEn: 'Applied Education colleges and specialised technical training institutes',
        bodyEn:
          'Created by **Amiri Decree No. 63 of 1982** under the supervision of Kuwait’s Minister of Education, the **Public Authority for Applied Education and Training (PAAET)** unifies Kuwait’s **Applied Education Sector** and **Training Sector**, aligned with its **2025–2030 Strategic Plan**.\n\n- **Applied Education colleges:** Following the 1986 restructuring, PAAET operates the **College of Basic Education**, **College of Business Studies**, **College of Health Sciences** (established 1974/1975 as the Kuwait Institute for Health Sciences), **College of Technological Studies**, and the **College of Nursing**.\n- **College of Nursing (Shuwaikh, English-medium):** Located near the **Al Sabah Health Region in Shuwaikh**, the College of Nursing uses **English** as its language of instruction, admits both male and female students across Associate Degree, Bachelor of Nursing, and specialised tracks, and undergoes accreditation evaluation by the **Accreditation Commission for Education in Nursing (ACEN)**.\n- **Higher Training Institutes:** Key institutes include the **Higher Institute for Communications and Navigation** (founded 1966; **ISO 9001** certified in 1997; **ABET** accreditation obtained in 2015 for Computer Operation and Wireless Networking, plus marine/aviation simulator complexes) and the **Higher Institute for Energy** (originating in 1968 and located in the 12-building **Shuwaikh Technological Complex**, offering 14 power, water, electrical, mechanical, and chemical specialisations).',
        sourceUrls: [
          'https://www.paaet.edu.kw/en/main/overview-the-public-authority/',
          'https://www.paaet.edu.kw/en/college-of-nursing/',
          'https://www.paaet.edu.kw/en/healthsecience/',
          'https://www.paaet.edu.kw/en/higher-institute-for-communications-and-navigation/',
          'https://www.paaet.edu.kw/en/higher-institute-for-energy/',
        ],
      },
      {
        headingEn: 'Centralised Main Office of Registration intakes and eligibility benchmarks',
        bodyEn:
          'Rather than accepting ad-hoc departmental applications, PAAET processes admission centrally through its official registration authority.\n\n- **Twice-yearly intakes:** Applications are submitted via the **online application form on the main PAAET portal** and processed centrally by the **Main Office of Registration** across two annual intake windows in **September** and **January**.\n- **Published programme eligibility (College of Health Sciences):** Applicants to the College of Health Sciences — which qualifies diploma-level graduates across Pharmaceutical Sciences, Environmental Sciences, Applied Medical Sciences, Medical Records, Food Science and Nutrition, Medical Laboratory Technology, and Oral and Dental Health — must have completed high school in the **science track** with a **minimum 85% score**.\n- **Entry levels across institutes:** While colleges admit secondary-school graduates, certain specialised training tracks under the Training Sector (such as the Construction Training Institute) publish intermediate-grade minimum thresholds depending on the qualification tier. For telephone guidance, PAAET’s published contact line is **+965 1808811**.\n\nThis guide provides general educational guidance — verify exact semester application dates, citizenship/residency eligibility, and college-level percentage cutoffs directly on paaet.edu.kw.',
        sourceUrls: [
          'https://www.paaet.edu.kw/en/healthsecience/',
          'https://www.paaet.edu.kw/en/main/overview-the-public-authority/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When does PAAET open admissions and where do applicants submit forms?',
        answerEn:
          'PAAET opens admissions twice each year in September and January. Applicants complete the online application on the main PAAET portal, and all submissions are processed centrally through PAAET’s Main Office of Registration.',
        sourceUrls: ['https://www.paaet.edu.kw/en/healthsecience/'],
      },
      {
        questionEn: 'What is the language of instruction at PAAET’s College of Nursing?',
        answerEn:
          'According to the College of Nursing page, the college is located in Shuwaikh near the Al Sabah Health Region, instructs in English, and admits both male and female students.',
        sourceUrls: ['https://www.paaet.edu.kw/en/college-of-nursing/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['paaet-kuwait'],
    relatedGuideSlugs: [
      'abdullah-al-salem-university-admission-guide',
      'how-to-apply-to-universities-in-kuwait',
    ],
    sources: [
      { label: 'PAAET — Overview of the Public Authority', url: 'https://www.paaet.edu.kw/en/main/overview-the-public-authority/' },
      { label: 'PAAET — College of Nursing (Shuwaikh, English-Medium)', url: 'https://www.paaet.edu.kw/en/college-of-nursing/' },
      { label: 'PAAET — College of Health Sciences Admissions & Eligibility', url: 'https://www.paaet.edu.kw/en/healthsecience/' },
      { label: 'PAAET — Higher Institute for Communications and Navigation', url: 'https://www.paaet.edu.kw/en/higher-institute-for-communications-and-navigation/' },
      { label: 'PAAET — Higher Institute for Energy', url: 'https://www.paaet.edu.kw/en/higher-institute-for-energy/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['PAAET Kuwait admission guide', 'Public Authority for Applied Education and Training Kuwait'],
  },

  // ── 3. Daegu National University of Education (DNUE) — Daegu, South Korea ──
  {
    slug: 'daegu-national-university-of-education-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Daegu National University of Education (DNUE) Guide',
    descriptionEn:
      'DNUE Daegu admissions: South Korea’s regional national teacher university, 13 UG specialisations, Graduate School tracks, and 43 exchange partners.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: '219 Jungang-daero, Nam-gu, Daegu, South Korea; founded in 1950' },
      { label: 'Published scale', value: '1,620 attending undergraduates (1,677 quota), 991 graduate students (1,119 quota), and 2 attached elementary schools (Daegu & Andong)' },
      { label: 'Undergraduate scope', value: '13 four-year elementary education specialisations covering languages, STEM, computing, arts, and inclusive education' },
      { label: 'Graduate & exchange', value: 'Graduate School of Education Master’s & Doctoral majors (incl. AI Education, IB Leadership); 43 partner institutions worldwide' },
    ],
    sections: [
      {
        headingEn: 'National elementary teacher education mission and 13 undergraduate specialisations',
        bodyEn:
          'Founded in **1950** at **219 Jungang-daero, Nam-gu, Daegu**, **Daegu National University of Education (DNUE)** is the sole national university focused on educating elementary school teachers for the **Daegu and Gyeongsangbuk-do** region. Alongside its four-year teacher-training degree, DNUE operates two attached elementary schools in **Daegu** and **Andong** (with 52 attached school staff) plus education training and lifelong education centres.\n\n- **Published enrollment scale:** DNUE’s official status register records **1,620 attending undergraduate students** (against a 1,677 four-year quota) and **991 attending graduate students** (against a 1,119 quota), supported by **172** university faculty and administrative personnel.\n- **13 undergraduate specialisations:** Undergraduates specialise across **Moral Education**, **Korean Language Education**, **Social Studies Education**, **Mathematics Education**, **Science Education**, **Physical Education**, **Music Education**, **School Art Education**, **Practical Arts Education**, **Education**, **English Education**, **Computer Education**, and **Inclusive Education**.',
        sourceUrls: [
          'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN018',
          'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN023',
          'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN056',
        ],
      },
      {
        headingEn: 'Graduate School of Education Master’s/Doctoral tracks and global exchanges',
        bodyEn:
          'Beyond initial elementary teacher preparation, DNUE offers extensive postgraduate study and international institutional partnerships.\n\n- **Master’s programmes:** The **Graduate School of Education** offers specialised Master’s majors including **Early Childhood and Elementary Education**, **Educational Administration and Educational Policy**, **Curriculum and Instructional Consulting**, **Educational Technology and HRD**, **Counseling Psychology**, **Artificial Intelligence Education**, **Multicultural Education**, **International Education**, **IB Leadership**, and subject-specific elementary education majors.\n- **Doctoral programmes:** Doctoral tracks span **Ethics and Character Education**, **Elementary Korean Language Education**, **Elementary Mathematics Education**, **Elementary Science Education**, **Physical Education**, **Elementary English Education**, **Artificial Intelligence Education**, **Special (Inclusive) & Early Childhood Education**, **Educational Administration**, **Social Studies Education**, **Practical Arts Education**, and **Counseling Psychology**.\n- **International exchange network:** DNUE lists **43 partner institutions** across Canada, China, France, Hong Kong, Indonesia, Japan, Mongolia, New Zealand, the Philippines, Russia, Taiwan, the UK (Edge Hill University), the USA (including Arizona State University and University of Georgia), and Vietnam.\n\nThis guide provides general educational guidance — verify current Korean-language domestic admission schedules, national teacher certification requirements, and graduate application deadlines directly on dnue.ac.kr.',
        sourceUrls: [
          'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN069',
          'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN156',
          'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN024',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What undergraduate specialisations can students pursue at DNUE?',
        answerEn:
          'DNUE publishes 13 undergraduate elementary education specialisations: Moral Education, Korean Language, Social Studies, Mathematics, Science, Physical Education, Music, School Art, Practical Arts, Education, English, Computer Education, and Inclusive Education.',
        sourceUrls: ['https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN056'],
      },
      {
        questionEn: 'Does DNUE offer doctoral programmes as well as Master’s degrees?',
        answerEn:
          'Yes. DNUE’s Graduate School of Education offers both Master’s and Doctoral programmes across 12 doctoral fields including Artificial Intelligence Education, Elementary Mathematics/Science/English Education, Educational Administration, Special (Inclusive) & Early Childhood Education, and Counseling Psychology.',
        sourceUrls: ['https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN156'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['daegu-national-university-of-education'],
    relatedGuideSlugs: [
      'taegu-science-university-admission-guide',
      'kyungpook-national-university-admission-guide',
    ],
    sources: [
      { label: 'DNUE — About DNUE & Overview (Founded 1950)', url: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN018' },
      { label: 'DNUE — University Staff, Student & Alumni Status', url: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN023' },
      { label: 'DNUE — Undergraduate Specializations', url: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN056' },
      { label: 'DNUE — Graduate School Master’s Programs', url: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN069' },
      { label: 'DNUE — Graduate School Doctoral Programs', url: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN156' },
      { label: 'DNUE — International Exchange Partner Institutions', url: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN024' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Daegu National University of Education DNUE admission', 'DNUE South Korea teacher education programs'],
  },

  // ── 4. Taegu Science University (TSU) — Daegu, South Korea ─────────────────
  {
    slug: 'taegu-science-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Taegu Science University (TSU) Admission Guide',
    descriptionEn:
      'Taegu Science University Daegu admissions: 2–4 year health, engineering & media programmes, TOPIK Level 3, 8-step international flow, and USD 18,000 proof.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: '47 Yeongsong-ro, Buk-gu, Daegu, South Korea; established in 1960 (51,394 alumni at 58th conferment)' },
      { label: 'Published certifications', value: 'Recorded MOE Higher Vocational Quality (2018–2021), 3-time Nursing (2017–2021) & dietetic (2021–2025) cycles; verify current status' },
      { label: 'International eligibility', value: 'Foreign national (applicant & both parents, no dual Korean citizenship), regular foreign high school, TOPIK Level 3+' },
      { label: 'Visa & bank proof', value: '8-step admissions process leading to D-2-1 student visa; minimum USD 18,000 bank deposit balance certificate' },
    ],
    sections: [
      {
        headingEn: 'Vocational degree divisions, 4-year Nursing, and advanced bachelor’s pathways',
        bodyEn:
          'Established in **1960** at **47 Yeongsong-ro, Buk-gu, Daegu**, **Taegu Science University (TSU)** records in its published institutional history acquiring the Korean Ministry of Education’s **2nd-cycle Higher Vocational Education Quality Certification (2018–2021)**, **Nursing Education Certification (2017–2021)** (the first institution in the Daegu and Gyeongsangbuk-do region certified three times), and dietetic training course certification **(2021–2025)**, counting **51,394 total alumni** as of its 58th degree conferment ceremony (verify current accreditation renewal cycles directly on tsu.ac.kr).\n\n- **Natural Sciences & Health:** Houses the **4-year Department of Nursing** (including trauma simulation labs and overseas clinical practice options), **3-year** degrees in **Dental Hygiene**, **Physical Therapy**, and **Ophthalmic Optics**, and **2-year** tracks in **Medical Administration** (established 1982) and **Food & Nutrition and Cook**.\n- **Engineering, Humanities & Broadcasting/Arts:** Engineering covers **Computer Application** (Big Data and Media Creator majors), **Geodetic and Cadastral Information** (surveying/GIS), **Semiconductor Electronics**, and **Architecture and Interior Design**. Humanities/Social Sciences cover **Early Childhood Education** (3-year), **Finance and Real Estate**, **Child and Youth Guidance**, **Police and Security Administration**, and **Social Welfare Counseling**, while the **College of Broadcasting and Arts** delivers **Broadcast Visual Arts Production**, **Musical Acting**, **Beauty Design**, and **Hair Design**.\n- **Advanced bachelor’s conversion courses:** Associate graduates can continue into **1- or 2-year Advanced Courses to Confer a Bachelor’s Degree** in fields including Dental Hygiene (1 year), Early Childhood Education (1 year), Child and Youth Guidance (2 years), Geodetic and Cadastral Information (2 years), and Beauty Design (1 year).',
        sourceUrls: [
          'https://www.tsu.ac.kr/eng/main/contents/652',
          'https://www.tsu.ac.kr/eng/main/contents/654',
          'https://www.tsu.ac.kr/eng/main/contents/655',
          'https://www.tsu.ac.kr/eng/main/contents/656',
          'https://www.tsu.ac.kr/eng/main/contents/657',
          'https://www.tsu.ac.kr/eng/main/contents/658',
          'https://www.tsu.ac.kr/eng/main/contents/659',
        ],
      },
      {
        headingEn: 'International eligibility, TOPIK Level 3, eight-step workflow, and document checklist',
        bodyEn:
          'TSU publishes clear eligibility criteria and an eight-step admissions sequence for overseas degree seekers.\n\n- **Nationality, schooling & TOPIK rules:** Both the applicant and both parents must be foreign nationals without Korean or dual citizenship. Applicants must graduate from a **regular foreign high school curriculum** — TSU explicitly states that **qualification exams, homeschooling, and cyber/online learning are not accepted**. Language eligibility requires **TOPIK Level 3 or higher**, and applicants must have no disqualifications for a **D-2-1** student visa.\n- **Eight-step admission sequence:** (1) Application and required documents, (2) applicant interview, (3) announcement of successful applications, (4) tuition payment, (5) Standard Letter of Admission, (6) visa application and issuance, (7) final visa approval, and (8) arrival in Korea.\n- **Required notarised & financial documents:** Submissions include the application form, cover letter, study-abroad expense pledge, history inquiry consent, notarised Korean/English translated graduation certificates and full transcripts (with Korean consular verification or **Apostille** approval for non-Chinese nationals, or Chinese MOE/consular authentication for graduates from China), passport and family-relations copies, **TOPIK scorecard**, and a **bank deposit balance certificate showing at least USD 18,000** (or equivalent; issued within 6 months if dated with an expiration).\n\nThis guide provides general educational guidance, not immigration advice — verify current semester deadlines, tuition schedules, and Korean D-2-1 visa rules directly on tsu.ac.kr and official Republic of Korea consular channels.',
        sourceUrls: [
          'https://www.tsu.ac.kr/eng/main/contents/665',
          'https://www.tsu.ac.kr/eng/main/contents/666',
          'https://www.tsu.ac.kr/eng/main/contents/667',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What TOPIK score and high school credentials does Taegu Science University require?',
        answerEn:
          'International applicants must hold TOPIK Level 3 or higher and graduate from a regular foreign high school curriculum. TSU states that qualification exams, homeschooling, and cyber/online high school credentials are not accepted.',
        sourceUrls: ['https://www.tsu.ac.kr/eng/main/contents/665'],
      },
      {
        questionEn: 'What bank balance proof is required for Taegu Science University international admission?',
        answerEn:
          'TSU’s Required Documents checklist specifies a bank deposit balance certificate showing a minimum of USD 18,000 (or equivalent), issued within six months of application submission if the certificate carries an expiration date.',
        sourceUrls: ['https://www.tsu.ac.kr/eng/main/contents/667'],
      },
    ],
    relatedExamSlugs: ['topik'],
    relatedCollegeSlugs: ['taegu-science-university'],
    relatedGuideSlugs: [
      'daegu-national-university-of-education-admission-guide',
      'kyungpook-national-university-admission-guide',
    ],
    sources: [
      { label: 'TSU — University History & Certifications', url: 'https://www.tsu.ac.kr/eng/main/contents/652' },
      { label: 'TSU — Academic Divisions & Organization', url: 'https://www.tsu.ac.kr/eng/main/contents/654' },
      { label: 'TSU — Natural Sciences & Nursing', url: 'https://www.tsu.ac.kr/eng/main/contents/655' },
      { label: 'TSU — Humanities & Social Sciences (Est. 1960)', url: 'https://www.tsu.ac.kr/eng/main/contents/656' },
      { label: 'TSU — Engineering Departments', url: 'https://www.tsu.ac.kr/eng/main/contents/657' },
      { label: 'TSU — Art & Physical Education', url: 'https://www.tsu.ac.kr/eng/main/contents/658' },
      { label: 'TSU — Advanced Courses to Confer a Bachelor’s Degree', url: 'https://www.tsu.ac.kr/eng/main/contents/659' },
      { label: 'TSU — International Application Eligibility (TOPIK Level 3)', url: 'https://www.tsu.ac.kr/eng/main/contents/665' },
      { label: 'TSU — International Admissions Process (8 Steps)', url: 'https://www.tsu.ac.kr/eng/main/contents/666' },
      { label: 'TSU — International Required Documents (USD 18,000 Proof)', url: 'https://www.tsu.ac.kr/eng/main/contents/667' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Taegu Science University Daegu admission guide', 'TSU Korea TOPIK Level 3 international admissions'],
  },

  // ── 5. Negros Oriental State University (NORSU) — Dumaguete, Philippines ───
  {
    slug: 'negros-oriental-state-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Negros Oriental State University (NORSU) Guide',
    descriptionEn:
      'NORSU Dumaguete admissions: RA 9299 public state university mandate, Ph.D./Ed.D./MBA/MPH/MSIT Graduate School checklist, and FISS international support.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & charter', value: 'Kagawasan Avenue, Capitol Area, Dumaguete City 6200; 1907 origins, state university via RA 9299 (June 25, 2004)' },
      { label: 'Statutory breadth', value: 'Arts & sciences, engineering & architecture, IT, business & accountancy, agriculture, law, public health, teacher education' },
      { label: 'Graduate School degrees', value: 'Ph.D., Ed.D., Doctor of Management, MBA, MPH, M.A., M.S. (IT, Agriculture), MTE, and Master of Public Management' },
      { label: 'Admission offices', value: 'University Registrar (+63 035 522-5050 loc. 1046), Graduate School (graduateschool@norsu.edu.ph), FISS (norsu.fiss@norsu.edu.ph)' },
    ],
    sections: [
      {
        headingEn: 'Republic Act No. 9299 state university charter and academic spectrum',
        bodyEn:
          'Tracing its beginnings to **1907** at the Negros Oriental Provincial School — progressing through Negros Oriental Trade School (1927), East Visayan School of Arts and Trades (1956), and Central Visayas Polytechnic College (1983) — **Negros Oriental State University (NORSU)** attained state university status on **June 25, 2004** under **Republic Act No. 9299**, integrating provincial colleges in Bais, Siaton, and Mabinay alongside its main campus on **Kagawasan Avenue, Capitol Area, Dumaguete City**.\n\n- **Statutory curricular mandate:** Sections 2 and 3 of RA 9299 authorise undergraduate and graduate studies across **arts and sciences**, **teacher education**, **engineering and architecture**, **industrial and information technology**, **business and accountancy**, **hotel/restaurant management and tourism**, **agriculture, forestry, and fishery**, **maritime education**, **criminology**, **public administration**, **public health**, **law**, and **medicine**.\n- **Graduate School portfolio:** NORSU’s Graduate School lists doctoral degrees (**Ph.D.** in Educational Management, Mathematics Education, and Applied Linguistics; **Ed.D.** in five tracks; **Doctor of Management** in HRM and Public Administration) plus **MBA**, **MPH**, **Master of Arts** (11 majors), **M.S.** (Agriculture, Agronomy, Animal Science, Information Technology), **Master of Technological Education**, and **Master of Public Management**.',
        sourceUrls: [
          'https://norsu.edu.ph/1',
          'https://norsu.edu.ph/3',
          'https://norsu.edu.ph/71',
        ],
      },
      {
        headingEn: 'Graduate document requirements, registrar contacts, and international student services',
        bodyEn:
          'Prospective students coordinate with NORSU’s Admission Services, University Registrar, Graduate School, or Foreign/International Student Services depending on level and citizenship.\n\n- **Graduate School admission checklist:** NORSU requires **1 original and 2 photocopies** of the official **Transcript of Records (TOR)**, **1 original and 2 photocopies** of **Honorable Dismissal (HD)**, **2 photocopies** of the **Birth Certificate**, **2 photocopies** of a **Good Moral** certificate, recent **2x2 ID photos** taken within the year, **2 long brown envelopes**, and **2 photocopies** of a marriage contract where applicable (inquiries: **graduateschool@norsu.edu.ph**, telephone **+63 035 522-5050 local 1061**).\n- **Foreign/International Student Services (FISS):** Overseas applicants and outbound exchange students are assisted by **NORSU FISS** (**norsu.fiss@norsu.edu.ph**, local **1192**) for academic onboarding, cultural integration, and Philippine student-immigration coordination alongside the University Registrar (local **1046**).\n\nThis guide provides general educational guidance, not immigration advice — verify current undergraduate entrance test schedules, tuition policies, and Philippine Bureau of Immigration visa requirements directly on norsu.edu.ph and official government channels.',
        sourceUrls: [
          'https://norsu.edu.ph/71',
          'https://norsu.edu.ph/86',
          'https://norsu.edu.ph/13',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What documents are required to apply to the NORSU Graduate School?',
        answerEn:
          'Applicants submit 1 original and 2 photocopies each of their Transcript of Records and Honorable Dismissal, 2 photocopies each of their Birth Certificate and Good Moral certificate, recent 2x2 ID photos taken within the year, 2 long brown envelopes, and 2 photocopies of a marriage contract if applicable.',
        sourceUrls: ['https://norsu.edu.ph/71'],
      },
      {
        questionEn: 'Which office supports international students applying to NORSU?',
        answerEn:
          'NORSU’s Foreign/International Student Services (norsu.fiss@norsu.edu.ph; +63 035 522-5050 local 1192) assists foreign and international students with academic, social, cultural, and immigration-related onboarding throughout their stay.',
        sourceUrls: ['https://norsu.edu.ph/86'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['negros-oriental-state-university'],
    relatedGuideSlugs: [
      'foundation-university-dumaguete-admission-guide',
      'silliman-university-admission-guide',
    ],
    sources: [
      { label: 'NORSU — About NORSU & Republic Act No. 9299 Mandate', url: 'https://norsu.edu.ph/1' },
      { label: 'NORSU — University History (1907 to RA 9299 in 2004)', url: 'https://norsu.edu.ph/3' },
      { label: 'NORSU — Graduate Studies Programs & Admission Requirements', url: 'https://norsu.edu.ph/71' },
      { label: 'NORSU — Foreign/International Student Services', url: 'https://norsu.edu.ph/86' },
      { label: 'NORSU — University Registrar Contact', url: 'https://norsu.edu.ph/13' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Negros Oriental State University NORSU Dumaguete admission', 'NORSU Graduate School requirements'],
  },

  // ── 6. Foundation University — Dumaguete, Philippines ──────────────────────
  {
    slug: 'foundation-university-dumaguete-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Foundation University Dumaguete Admission Guide',
    descriptionEn:
      'Foundation University Dumaguete admissions: non-sectarian charter (1969), colleges from Law & Nursing to Engineering, and five-step enrollment workflow.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Dr. Miciano Road, Dumaguete City 6200; founded July 4, 1949 (university charter January 28, 1969)' },
      { label: 'Governance & quality', value: 'Non-stock, non-profit, non-sectarian university; IAU member since 1963; ISO 21001:2025 EOMS policy' },
      { label: 'Academic structure', value: '9 Colleges, Dept. of Architecture & Fine Arts, School of Industrial Engineering & Tech., plus Graduate School (MAED, EDD, MPA, MBA)' },
      { label: 'Enrollment workflow', value: 'Five steps: online inquiry form, admissions counseling call, enrollment form & seat deposit, course-load finalisation, tuition payment' },
    ],
    sections: [
      {
        headingEn: 'Non-sectarian heritage, eleven undergraduate/professional units, and Graduate School',
        bodyEn:
          'Founded as Foundation College on **July 4, 1949** and granted its university charter by the Philippine Department of Education on **January 28, 1969**, **Foundation University** operates at **Dr. Miciano Road, Dumaguete City, Negros Oriental** (Main Campus and M5 Campus) as a **non-stock, non-profit, non-sectarian** institution. It joined the **International Association of Universities (IAU)** in 1963 and publishes an **ISO 21001:2025** Educational Organization Management System (EOMS) policy.\n\n- **Undergraduate & professional colleges:** Offerings span the **College of Agriculture**, **College of Arts and Sciences**, **College of Business Administration**, **College of Computer Studies**, **College of Criminology**, **College of Education**, **College of Hospitality Management**, **College of Law & Jurisprudence**, **College of Nursing**, **Department of Architecture and Fine Arts**, and **School of Industrial Engineering & Technology**, alongside **Non-Baccalaureate Programs**.\n- **Graduate School:** Provides postgraduate degrees including **Master of Arts in Education (MAED)**, **Doctor of Education (EDD)**, **Master in Public Administration (MPA)**, and **Master in Business Administration (MBA)**.',
        sourceUrls: [
          'https://www.foundationu.edu.ph/about',
          'https://www.foundationu.edu.ph/academics',
        ],
      },
      {
        headingEn: 'Five-step enrollment workflow and direct college admissions desks',
        bodyEn:
          'Foundation University publishes a streamlined five-step onboarding process for incoming **Foundation College** applicants alongside direct college email lines for programme advising.\n\n- **Five-step enrollment sequence:** (1) Submit the initial online inquiry form with basic information; (2) speak with the admissions team to review programme requirements, receive **academic counseling**, and schedule an optional campus tour; (3) complete the **official enrollment form** and pay the **seat-reservation deposit**; (4) finalise the **course load** with the selected college; and (5) submit **course tuition** for the finalised load.\n- **College-level contact & office hours:** Applicants may also initiate enrollment directly by emailing the relevant college desk listed on **foundationu.edu.ph/academics** (main switchboard **(035) 225-0617**; campus office hours **8:00 a.m.–5:00 p.m. Monday–Friday** and **8:00 a.m.–12:00 p.m. Saturday**).\n\nThis guide provides general educational guidance — verify current 2026–2027 collegiate calendar dates, programme accreditation status, and per-unit tuition rates directly on foundationu.edu.ph.',
        sourceUrls: [
          'https://www.foundationu.edu.ph/how-to-enroll',
          'https://www.foundationu.edu.ph/academics',
          'https://www.foundationu.edu.ph/contact',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the five steps to enroll at Foundation University in Dumaguete?',
        answerEn:
          'Applicants submit the short online inquiry form, complete an admissions counseling call (and optional campus tour), file the official enrollment form with a seat-reservation deposit, finalise their course load with their chosen college, and pay course tuition.',
        sourceUrls: ['https://www.foundationu.edu.ph/how-to-enroll'],
      },
      {
        questionEn: 'Which postgraduate degrees are listed under Foundation University’s Graduate School?',
        answerEn:
          'Foundation University’s Academics page lists Graduate School tracks for Master of Arts in Education (MAED), Doctor of Education (EDD), Master in Public Administration (MPA), and Master in Business Administration (MBA).',
        sourceUrls: ['https://www.foundationu.edu.ph/academics'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['foundation-university-dumaguete'],
    relatedGuideSlugs: [
      'negros-oriental-state-university-admission-guide',
      'silliman-university-admission-guide',
    ],
    sources: [
      { label: 'Foundation University — About (Founded 1949, Non-Sectarian Charter 1969)', url: 'https://www.foundationu.edu.ph/about' },
      { label: 'Foundation University — Academic Colleges & Graduate School', url: 'https://www.foundationu.edu.ph/academics' },
      { label: 'Foundation University — How to Enroll (Five-Step Process)', url: 'https://www.foundationu.edu.ph/how-to-enroll' },
      { label: 'Foundation University — Contact & Campus Hours', url: 'https://www.foundationu.edu.ph/contact' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Foundation University Dumaguete admission guide', 'Foundation University Philippines how to enroll'],
  },

  // ── 7. Biju Patnaik University of Technology (BPUT), Rourkela — India ──────
  {
    slug: 'bput-rourkela-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'BPUT Rourkela Admission Guide',
    descriptionEn:
      'BPUT Rourkela admissions: Odisha state technical university governing 167 colleges and CUPGS, five technical faculties, and Ph.D. Regulations 2023.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Chhend, Rourkela, Odisha; established November 2002 by Government of Odisha Act' },
      { label: 'Affiliating scale', value: '167 constituent and affiliated colleges serving 150,000+ students plus in-campus CUPGS' },
      { label: 'Five faculties', value: 'Engineering, Pharmacy, Management, Architecture, and Computer Application & Sciences' },
      { label: 'Doctoral framework', value: 'BPUT Ph.D. Regulations, 2023 across BPUT and approved NCR and other institutes for enrollment' },
    ],
    sections: [
      {
        headingEn: 'Odisha’s state technical university, 167 colleges, and five academic faculties',
        bodyEn:
          'Established in **November 2002** through an Act of the Government of Odisha with its headquarters at **Chhend, Rourkela**, **Biju Patnaik University of Technology (BPUT)** was created to ensure a common curriculum and uniform evaluation across Odisha’s technical colleges. Today BPUT oversees **167 constituent and affiliated colleges** serving **more than 150,000 students**, alongside its in-campus college, the **Centre for UG & PG Studies (CUPGS)**.\n\n- **Five academic faculties:** BPUT’s governance organises technical education under five deanships — **Engineering**, **Pharmacy**, **Management**, **Architecture**, and **Computer Application & Sciences** — delivering undergraduate, master’s, and doctoral programmes.\n- **Industry & digital initiatives:** BPUT’s development framework pairs its **Public-Private-Industry-Partnership (PPIP)** curriculum model with **Digital BPUT** ICT-based student training.',
        sourceUrls: [
          'https://www.bput.ac.in/history.html',
          'https://www.bput.ac.in/organisation-structure.html',
          'https://www.bput.ac.in/journey-of-bput.html',
        ],
      },
      {
        headingEn: 'Undergraduate, postgraduate, and BPUT Ph.D. Regulations 2023 pathways',
        bodyEn:
          'Because BPUT functions both as an in-campus technical institution (CUPGS) and Odisha’s affiliating technical university, applicants track two admission layers.\n\n- **UG & PG technical programmes:** Constituent and affiliated colleges across Odisha deliver BPUT-curriculum undergraduate and postgraduate programmes in engineering, architecture, planning, business management, pharmacy, and computer studies, with common university syllabi, examination rules, and uniform evaluation.\n- **Ph.D. enrollment (Regulations 2023):** Doctoral candidates apply under **BPUT Ph.D. Regulations, 2023** (following the earlier 2019 regulations) for enrollment either at BPUT or at approved **NCR and other institutes for enrollment**, completing mandatory doctoral coursework registration and examinations under published university forms and schedules.\n\nThis guide provides general educational guidance — verify current Odisha state counselling allocations, CUPGS intake notices, and BPUT Ph.D. Regulations 2023 notifications directly on bput.ac.in.',
        sourceUrls: [
          'https://www.bput.ac.in/history.html',
          'https://www.bput.ac.in/journey-of-bput.html',
          'https://www.bput.ac.in/phd.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many colleges and students come under BPUT Rourkela?',
        answerEn:
          'BPUT’s History page reports 167 constituent and affiliated colleges serving more than 150,000 students across Odisha under a common curriculum and uniform evaluation system, alongside its in-campus Centre for UG & PG Studies (CUPGS).',
        sourceUrls: ['https://www.bput.ac.in/history.html'],
      },
      {
        questionEn: 'Which regulations govern BPUT doctoral (Ph.D.) admissions?',
        answerEn:
          'Doctoral enrollment and coursework examinations are governed by BPUT Ph.D. Regulations, 2023 (alongside continuing cohorts under the 2019 regulations), operating across BPUT and approved NCR and other institutes for enrollment.',
        sourceUrls: ['https://www.bput.ac.in/phd.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['bput-rourkela'],
    relatedGuideSlugs: [
      'government-autonomous-college-rourkela-admission-guide',
      'how-to-get-admission-in-nit-rourkela',
    ],
    sources: [
      { label: 'BPUT — History (Established November 2002, 167 Colleges)', url: 'https://www.bput.ac.in/history.html' },
      { label: 'BPUT — Journey of BPUT (Degree Spectrum & PPIP Model)', url: 'https://www.bput.ac.in/journey-of-bput.html' },
      { label: 'BPUT — Organisation Structure & Five Faculties', url: 'https://www.bput.ac.in/organisation-structure.html' },
      { label: 'BPUT — Ph.D. Regulations 2023 & NCR Enrollment', url: 'https://www.bput.ac.in/phd.html' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['BPUT Rourkela admission guide', 'Biju Patnaik University of Technology Odisha PhD UG PG'],
  },

  // ── 8. Government Autonomous College, Rourkela — India ─────────────────────
  {
    slug: 'government-autonomous-college-rourkela-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Government Autonomous College Rourkela Guide',
    descriptionEn:
      'Government Autonomous College Rourkela admissions: 1961 Odisha autonomous college, UG & 17 Master’s subjects, self-financing CS/M.Com., and 2026–27 lists.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Rourkela, Odisha; started August 16, 1961 (Government of Odisha takeover 1963; autonomous status 2002)' },
      { label: 'Degree spectrum', value: 'UG in Arts, Science & Commerce; Master’s in 17 subjects; M.Phil. in Botany, English & Odia' },
      { label: 'Self-financing tracks', value: 'M.Sc. Computer Science, M.Com., UG Computer Science, ETC, MTC, PGDCA, and PGDCH (plus Science-stream BCA)' },
      { label: 'Admissions process', value: 'Government of Odisha rules via college Admission Committee; 2026–27 Phase-1, Phase-2 & Spot merit/waiting lists' },
    ],
    sections: [
      {
        headingEn: 'Autonomous public college history, regular departments, and self-financing programmes',
        bodyEn:
          'Started on **16 August 1961** as Rourkela Science College, taken over by the **Government of Odisha** on **1 July 1963**, bifurcated into **Government Autonomous College, Rourkela** from the **2001–2002** academic session, and conferred **autonomous status in 2002**, the institution serves as a multidisciplinary public college in Rourkela. It also hosts degree and PG courses under **Odisha State Open University** and an **IGNOU Study Centre**.\n\n- **Regular UG, Master’s & M.Phil. streams:** Offers Arts, Science, and Commerce at undergraduate level plus **Master’s degrees in 17 subjects** and **M.Phil. programmes in 3 subjects** (**Botany**, **English**, and **Odia**).\n- **Academic departments:** Spans **Biotechnology, Botany, Chemistry, Geology, Mathematics / Mathematics with Computer, Physics, Statistics, Zoology, Computer Science, Electronics and Telecommunication (ETC), BCA, Commerce**, and broad Humanities and Social Science disciplines including **Anthropology, Economics, Education, English, Geography, Hindi, History, Home Science, Industrial Sociology, Journalism & Mass Communication, Library & Information Science, Odia, Philosophy, Political Science, Psychology, Public Administration, Sanskrit, and Sociology**.\n- **Self-financing courses:** Includes **M.Sc. in Computer Science**, **M.Com.**, undergraduate **Computer Science**, **ETC**, **MTC (Mathematics with Computer)**, **PGDCA**, and **PGDCH**.',
        sourceUrls: [
          'https://www.gacrkl.ac.in/history.php',
          'https://www.gacrkl.ac.in/department.php',
          'https://www.gacrkl.ac.in/coursesofstudies.php',
        ],
      },
      {
        headingEn: 'Odisha government admission rules and 2026–27 Phase-1, Phase-2, and Spot lists',
        bodyEn:
          'Admissions are governed by the **Admission Rules of the Government of Odisha**, with college-level policy implementation handled by the statutory **Admission Committee** (chaired ex-officio by the Principal alongside the Administrative Bursar, Admission In-Charge, Academic and Accounts Bursars, and Establishment Officer).\n\n- **Multi-phase merit & spot admissions:** The college’s **2026–27 Admission Notice** board publishes sequential **UG and PG Phase-1 Merit Lists**, **Phase-1 Spot Admission Merit and Waiting Lists**, **Phase-2 Merit Lists**, and **Phase-2 Spot Admission Waiting Lists**.\n- **Readmission & helpline:** Separate readmission fee notices are issued for continuing UG 2nd/3rd-year and PG 2nd-year regular and self-financing students. Published college helplines are **0661-2664586** and **0661-3502418**.\n\nThis guide provides general educational guidance — verify current Odisha e-admission schedules, subject seat matrices, and self-financing fee notices directly on gacrkl.ac.in.',
        sourceUrls: [
          'https://www.gacrkl.ac.in/committees/admission-committee.php',
          'https://www.gacrkl.ac.in/noticeadmission.htm',
          'https://www.gacrkl.ac.in/history.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which self-financing courses are offered at Government Autonomous College, Rourkela?',
        answerEn:
          'The college’s History page lists self-financing programmes including M.Sc. in Computer Science, Master in Commerce, undergraduate Computer Science, Electronics and Telecommunication (ETC), Mathematics with Computer (MTC), PGDCA, and PGDCH (alongside Bachelor of Computer Application [BCA] listed under Science departments).',
        sourceUrls: [
          'https://www.gacrkl.ac.in/history.php',
          'https://www.gacrkl.ac.in/department.php',
        ],
      },
      {
        questionEn: 'How are UG and PG admission rounds published at Government Autonomous College, Rourkela?',
        answerEn:
          'The college publishes sequential Phase-1 merit lists, Phase-1 spot admission lists, Phase-2 merit lists, and Phase-2 spot waiting lists for UG and PG programmes on gacrkl.ac.in/noticeadmission.htm in accordance with Government of Odisha admission rules.',
        sourceUrls: [
          'https://www.gacrkl.ac.in/noticeadmission.htm',
          'https://www.gacrkl.ac.in/committees/admission-committee.php',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['government-autonomous-college-rourkela'],
    relatedGuideSlugs: [
      'bput-rourkela-admission-guide',
      'how-to-get-admission-in-nit-rourkela',
    ],
    sources: [
      { label: 'GAC Rourkela — Brief History (Est. 1961, Autonomous 2002)', url: 'https://www.gacrkl.ac.in/history.php' },
      { label: 'GAC Rourkela — Department Profile', url: 'https://www.gacrkl.ac.in/department.php' },
      { label: 'GAC Rourkela — Courses of Studies (UG & PG)', url: 'https://www.gacrkl.ac.in/coursesofstudies.php' },
      { label: 'GAC Rourkela — 2026–27 Admission Notices', url: 'https://www.gacrkl.ac.in/noticeadmission.htm' },
      { label: 'GAC Rourkela — Admission Committee', url: 'https://www.gacrkl.ac.in/committees/admission-committee.php' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Government Autonomous College Rourkela admission', 'GAC Rourkela UG PG BCA merit list'],
  },

  // ── 9. Sardar Patel University, Mandi — Himachal Pradesh, India ────────────
  {
    slug: 'sardar-patel-university-mandi-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Sardar Patel University, Mandi Admission Guide',
    descriptionEn:
      'SPU Mandi admissions: Himachal Pradesh’s second state university (2022), UGC 2(f) status, 119 affiliated colleges, campus departments, and RRME helpline.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Vivekananda Bhawan, Paddal, Mandi, HP 175001; established April 1, 2022 (Notification Feb 28, 2022)' },
      { label: 'Statutory recognition', value: 'Second State Government University in Himachal Pradesh; UGC Section 2(f) status' },
      { label: 'Affiliating jurisdiction', value: '119 colleges and institutions across Mandi, Kullu, Lahaul & Spiti, Chamba, and Kangra districts' },
      { label: 'Campus & RRME desk', value: 'Campus departments in Botany, Chemistry, History, Management Studies, Physics & Zoology; RRME helpline 01905-236895' },
    ],
    sections: [
      {
        headingEn: 'Himachal Pradesh’s second state university and five-district jurisdiction',
        bodyEn:
          '**Sardar Patel University, Mandi (SPU Mandi)** came into existence on **April 1, 2022** as a **State Government University** under Himachal Pradesh State Government Notification No. **EDN-A-Ka(1)-17/2021** dated **February 28, 2022**. Operating from **Vivekananda Bhawan, Paddal, Mandi** along the Beas River, SPU Mandi is a **residential-cum-affiliating university** holding **UGC Section 2(f)** status.\n\n- **Five-district affiliating mandate:** SPU Mandi exercises affiliating jurisdiction over **119 colleges and institutions** across five Himachal Pradesh districts — **Mandi**, **Kullu**, **Lahaul and Spiti**, **Chamba**, and **Kangra**.\n- **Campus teaching departments:** SPU Mandi offers **U.G., P.G., and Research** programmes on its university campus; its published **Faculties** directory lists teaching departments in **Botany**, **Chemistry**, **History**, **Management Studies**, **Physics**, and **Zoology**.',
        sourceUrls: [
          'https://www.spumandi.ac.in/about-spu-mandi',
          'https://www.spumandi.ac.in/faculties',
          'https://www.spumandi.ac.in/contact-us',
        ],
      },
      {
        headingEn: 'Campus admissions, affiliated-college eligibility, and administrative branches',
        bodyEn:
          'Students enter the SPU Mandi ecosystem either directly into university campus programmes or through one of its 119 affiliated colleges.\n\n- **Campus vs. affiliated pathways:** Campus-level U.G., P.G., and Research notifications and registration updates are published on **spumandi.ac.in**, while students enrolled across the **119 affiliated colleges and institutions** in Mandi, Kullu, Lahaul and Spiti, Chamba, and Kangra study under SPU Mandi’s affiliating jurisdiction.\n- **Registration, Migration & Eligibility (RRME) office:** SPU Mandi’s official contact directory lists dedicated administrative desks at Paddal and the VGC Complex, including the **Registrar** (**01905-292295**), **Dean Academic Affairs** (**01905-292995**), **Controller of Examination** (**01905-235495**), **College Development Council (CDC)** (**01905-235595**), and the **Result, Registration, Migration and Eligibility (RRME)** branch (**01905-236895**, **rme@spumandi.ac.in**).\n\nThis guide provides general educational guidance — verify current academic session prospectuses, entrance/merit schedules, and fee circulars directly on spumandi.ac.in.',
        sourceUrls: [
          'https://www.spumandi.ac.in/about-spu-mandi',
          'https://www.spumandi.ac.in/contact-us',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which districts and colleges fall under Sardar Patel University, Mandi?',
        answerEn:
          'SPU Mandi holds UGC Section 2(f) status and has affiliating jurisdiction over 119 colleges and institutions across five Himachal Pradesh districts: Mandi, Kullu, Lahaul and Spiti, Chamba, and Kangra.',
        sourceUrls: ['https://www.spumandi.ac.in/about-spu-mandi'],
      },
      {
        questionEn: 'Which SPU Mandi branch handles student registration, migration, and eligibility?',
        answerEn:
          'The Result, Registration, Migration and Eligibility (RRME) branch handles those services and lists contact phone 01905-236895 and email rme@spumandi.ac.in on the official SPU Mandi contact page.',
        sourceUrls: ['https://www.spumandi.ac.in/contact-us'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['sardar-patel-university-mandi'],
    relatedGuideSlugs: [
      'vallabh-government-college-mandi-admission-guide',
      'how-to-get-admission-in-iit-mandi',
    ],
    sources: [
      { label: 'SPU Mandi — About SPU Mandi (UGC 2(f), 119 Affiliated Colleges)', url: 'https://www.spumandi.ac.in/about-spu-mandi' },
      { label: 'SPU Mandi — Campus Teaching Departments', url: 'https://www.spumandi.ac.in/faculties' },
      { label: 'SPU Mandi — Contact Us & RRME Branch', url: 'https://www.spumandi.ac.in/contact-us' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Sardar Patel University Mandi admission guide', 'SPU Mandi Himachal Pradesh affiliated colleges'],
  },

  // ── 10. Vallabh Government College, Mandi — Himachal Pradesh, India ────────
  {
    slug: 'vallabh-government-college-mandi-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Vallabh Government College, Mandi Admission Guide',
    descriptionEn:
      'VGC Mandi admissions: 1948 SPU-affiliated college, UGC 2(f)/12(B), NAAC B (2023), NCTE 100-seat B.Ed., INR 50 registration, and disability fee exemption.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Mandi, Himachal Pradesh 175001; established in 1948 (nearly 7,000 enrolled students)' },
      { label: 'Affiliation & regulators', value: 'Affiliated to SPU Mandi; UGC 2(f) & 12(B); NAAC Grade B (3rd cycle, 2023); NCTE 100-seat B.Ed.' },
      { label: 'Courses offered', value: 'Govt.-aided B.A., B.Sc., B.Com., B.Voc., M.A., M.Sc., M.Com.; self-financing BBA, BCA, B.Ed. & PGDCA' },
      { label: 'Online registration & fees', value: 'vgcmandi.co.in online form (uploads <200 KB, INR 50 prospectus fee); HP fee exemption for >40% disability' },
    ],
    sections: [
      {
        headingEn: '1948 Himachal Pradesh heritage, SPU Mandi affiliation, and academic streams',
        bodyEn:
          'Established in **1948** as the first college of erstwhile Himachal Pradesh — growing from 70 students at founding to nearly **7,000 enrolled students** — **Vallabh Government College, Mandi (VGC Mandi)** is affiliated with **Sardar Patel University, Mandi** for undergraduate and postgraduate courses. It holds **UGC Sections 2(f) and 12(B)** recognition, **NAAC Grade B** accreditation (awarded in **2023** in its third cycle), and **NCTE** recognition to run a **100-seat annual B.Ed.** programme, alongside an **IGNOU Study Centre** serving over 2,200 learners.\n\n- **Government-aided degrees:** Covers **B.A.**, **B.Sc.**, **B.Com.**, **B.Voc. in Retail Management**, and **B.Voc. in Hospitality and Tourism** at UG level, plus postgraduate **M.A.**, **M.Sc.**, and **M.Com.** (with PG subjects including English, Economics, Hindi, Political Science, Mathematics, and Commerce).\n- **Self-financing degrees:** Offers **BBA** (introduced 1996), **BCA** (2001), **B.Ed.** (2005), and **PGDCA** (2012) under the Choice Based Credit System (CBCS).',
        sourceUrls: [
          'https://www.vgcmandi.co.in/About_us.aspx',
          'https://www.vgcmandi.co.in/Affiliation_accreditation.aspx',
          'https://www.vgcmandi.co.in/Govt_aided_courses.aspx',
          'https://www.vgcmandi.co.in/Self_financing_courses.aspx',
        ],
      },
      {
        headingEn: 'Online admission workflow, High Court compartment rule, and subsidised fee policies',
        bodyEn:
          'VGC Mandi conducts annual online admissions through **vgcmandi.co.in** (helpline **01905-235505**, **vgcmandi@yahoo.com**).\n\n- **10+2 eligibility & compartment bar:** Entry to 1st-year B.A., B.Sc., or B.Com. requires passing **Senior Secondary (10+2) Academic Stream** from HPBOSE or an accepted equivalent (science-stream preference for B.Sc. and commerce-stream preference for B.Com.). Per **High Court direction**, any candidate with a **compartment in 10+2** is ineligible for undergraduate admission.\n- **Step-by-step online registration:** Applicants create a portal account under **New Registration**, upload photos and documents kept **below 200 KB**, pay the **INR 50 registration/prospectus fee**, download the form PDF, await **Admission Committee** email approval, and pay course fees online via the **Pay Fee** tab. All initial admissions are provisional pending final approval by HPU Shimla or SPU Mandi; 2nd- and 3rd-year students advance on a **Roll-On basis**.\n- **Subsidised fee rules & disability exemption:** Under Government of Himachal Pradesh rules published on the college’s fee page, **students with special needs with more than 40% disability** are exempt from fees and funds (the published schedule also details nominal government tuition and university/college dues; verify current-session revisions before payment).\n\nThis guide provides general educational guidance — verify current academic-year cutoffs, prospectus dates, and revised self-financing fee schedules directly on vgcmandi.co.in.',
        sourceUrls: [
          'https://www.vgcmandi.co.in/Admission_process.aspx',
          'https://www.vgcmandi.co.in/Fee_structure.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can a student with a Class 10+2 compartment apply for UG admission at VGC Mandi?',
        answerEn:
          'No. VGC Mandi’s Admission Process page explicitly notes that as per the direction of the High Court, any candidate with a compartment in 10+2 is not eligible for admission to undergraduate courses.',
        sourceUrls: ['https://www.vgcmandi.co.in/Admission_process.aspx'],
      },
      {
        questionEn: 'What fee exemption applies to students with disabilities at VGC Mandi?',
        answerEn:
          'According to VGC Mandi’s Annual Fees and Funds page, students with special needs with more than 40% disability are not charged any fees or funds as per the direction of the Government of Himachal Pradesh.',
        sourceUrls: ['https://www.vgcmandi.co.in/Fee_structure.aspx'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['vallabh-government-college-mandi'],
    relatedGuideSlugs: [
      'sardar-patel-university-mandi-admission-guide',
      'how-to-get-admission-in-iit-mandi',
    ],
    sources: [
      { label: 'VGC Mandi — About VGC Mandi (Est. 1948, Nearly 7,000 Students)', url: 'https://www.vgcmandi.co.in/About_us.aspx' },
      { label: 'VGC Mandi — Affiliation & Accreditation (SPU Mandi, UGC, NCTE, NAAC B)', url: 'https://www.vgcmandi.co.in/Affiliation_accreditation.aspx' },
      { label: 'VGC Mandi — Government-Aided Courses', url: 'https://www.vgcmandi.co.in/Govt_aided_courses.aspx' },
      { label: 'VGC Mandi — Self-Financing Courses (BBA, BCA, B.Ed., PGDCA)', url: 'https://www.vgcmandi.co.in/Self_financing_courses.aspx' },
      { label: 'VGC Mandi — Admission Process & Eligibility', url: 'https://www.vgcmandi.co.in/Admission_process.aspx' },
      { label: 'VGC Mandi — Annual Fees, Funds & Disability Exemption', url: 'https://www.vgcmandi.co.in/Fee_structure.aspx' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Vallabh Government College Mandi admission guide', 'VGC Mandi BA BSc BCom BCA BEd online registration'],
  },

  // ── 11. CoE, Government College, Sanjauli, Shimla — India ──────────────────
  {
    slug: 'government-college-sanjauli-shimla-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Government College, Sanjauli, Shimla Guide',
    descriptionEn:
      'CoE Government College Sanjauli Shimla admissions: NAAC A+ Centre of Excellence (1969), DBT Star College grant, 10 programmes, and 2026–27 counselling.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Sanjauli, Shimla-171006 (~2 km from The Ridge); established July 1, 1969 (Centre of Excellence Jan 12, 2006)' },
      { label: 'Accreditation & grant', value: 'Graded NAAC A+ (after two published assessment cycles); three-year DBT Star College Scheme grant approved January 2023 across 6 science departments' },
      { label: 'Ten programmes', value: 'B.A., B.Com., B.Sc. (Life & Physical Sciences), BCA, BBA, B.Voc., PGDCA, and PG in English, Hindi, Pub. Admin. & Economics' },
      { label: 'Admissions desk', value: 'Merit-based admission against fixed department seats via gcsanjauli.edu.in/admission.html; phone (+0177) 2640332' },
    ],
    sections: [
      {
        headingEn: 'Centre of Excellence status, NAAC A+ record, and DBT Star College sciences',
        bodyEn:
          'Founded on **July 1, 1969** as the first degree college in Shimla and designated the first and only college in Himachal Pradesh’s pilot project to receive **Centre of Excellence** status with effect from **January 12, 2006**, **Government College, Sanjauli** sits roughly **2 km from The Ridge** in Shimla (its central building is recognised as a heritage structure by the Archaeological Survey of India).\n\n- **Accreditation & ten degree programmes:** Graded **NAAC A+** (after two published assessment cycles), the college delivers ten programmes: **B.A.**, **B.Com.**, **B.Sc. (Life Sciences)**, **B.Sc. (Physical Sciences)**, **BCA**, **BBA**, **B.Voc.** (started June 24, 2017), **PGDCA**, and **PG** degrees in **English**, **Hindi**, **Public Administration**, and **Economics**, supported by 20+ academic departments including Environmental Science, Geology, Geography, History, Journalism & Mass Communication, Political Science, Psychology, and Sociology.\n- **DBT Star College Scheme (2023):** In **January 2023**, the college received a three-year **DBT Star College Scheme** grant from the Department of Biotechnology, Ministry of Science and Technology, Government of India to upgrade undergraduate laboratories, workshops, and experimental science training across six participating departments: **Botany**, **Chemistry**, **Computer Science**, **Mathematics**, **Physics**, and **Zoology**.',
        sourceUrls: [
          'https://www.gcsanjauli.edu.in/about.html',
          'https://www.gcsanjauli.edu.in/departments.html',
          'https://www.gcsanjauli.edu.in/dbt_star_college_scheme.html',
        ],
      },
      {
        headingEn: 'Merit-based seat allotment, 2026–27 schedules, and hostel access',
        bodyEn:
          'First-year admission at CoE Government College, Sanjauli is strictly merit-based against fixed departmental seat caps.\n\n- **2026–27 portal workflow:** The college’s **Admission** portal (**gcsanjauli.edu.in/admission.html**) publishes each session’s **Prospectus** (including **Prospectus 2026–27**), **Admission Schedule 2026–27**, **NEP 2020** syllabus and curriculum framework, **Merit Lists**, **Waiting Merit Lists**, and **Counselling Notices** for UG programmes as well as **M.A. and PGDCA** applications.\n- **Campus services & contact:** A boys’ hostel serves students including those from tribal areas of Himachal Pradesh. Institutional admission inquiries are directed to **(+0177) 2640332** or **principalsanjauli@gmail.com**.\n\nThis guide provides general educational guidance — verify active 2026–27 seat vacancies, NEP 2020 subject combinations, and counselling dates directly on gcsanjauli.edu.in.',
        sourceUrls: [
          'https://www.gcsanjauli.edu.in/about.html',
          'https://www.gcsanjauli.edu.in/admission.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which departments participate in the DBT Star College Scheme at Government College, Sanjauli?',
        answerEn:
          'The three-year DBT Star College Scheme grant approved in January 2023 covers six undergraduate science departments: Botany, Chemistry, Computer Science, Mathematics, Physics, and Zoology.',
        sourceUrls: ['https://www.gcsanjauli.edu.in/dbt_star_college_scheme.html'],
      },
      {
        questionEn: 'How are first-year seats allocated at CoE Government College, Sanjauli?',
        answerEn:
          'Admission to the first year across the college’s ten UG and PG programmes is conducted strictly on the basis of merit against fixed departmental seats, following annual prospectuses, merit lists, and counselling notices posted on gcsanjauli.edu.in/admission.html.',
        sourceUrls: [
          'https://www.gcsanjauli.edu.in/about.html',
          'https://www.gcsanjauli.edu.in/admission.html',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['government-college-sanjauli-shimla'],
    relatedGuideSlugs: [
      'rkmv-shimla-admission-guide',
      'how-to-get-admission-in-hpnlu-shimla',
    ],
    sources: [
      { label: 'CoE GC Sanjauli — About Us (Est. 1969, CoE 2006, NAAC A+)', url: 'https://www.gcsanjauli.edu.in/about.html' },
      { label: 'CoE GC Sanjauli — Academic Departments', url: 'https://www.gcsanjauli.edu.in/departments.html' },
      { label: 'CoE GC Sanjauli — Admissions & 2026–27 Schedules', url: 'https://www.gcsanjauli.edu.in/admission.html' },
      { label: 'CoE GC Sanjauli — DBT Star College Scheme', url: 'https://www.gcsanjauli.edu.in/dbt_star_college_scheme.html' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Government College Sanjauli Shimla admission guide', 'CoE Sanjauli Shimla DBT Star NAAC A+ merit list'],
  },

  // ── 12. Rajkiya Kanya Mahavidyalaya (RKMV), Shimla — India ─────────────────
  {
    slug: 'rkmv-shimla-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'RKMV Shimla Admission Guide',
    descriptionEn:
      'RKMV Shimla admissions: Himachal Pradesh’s only government women’s college, NAAC B+, UG/PG & BCA/Biotech seats, merit DSC allotment, and subsidised fees.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & mandate', value: 'Elysium Hill, Longwood, Shimla; Govt. of HP takeover 1977, exclusively women’s college since 1978; NAAC Grade B+' },
      { label: 'Published UG seats', value: 'B.Sc. Non-Medical 200, Medical 200, B.Com. 260, BCA 60 (30 subsidised/30 non-subsidised), B.Sc. Hons. Biotech 25 & Micro 25' },
      { label: 'PG & diploma tracks', value: 'PGDCA (40 seats, H.P. University); Master’s degrees introduced in 2024 in Commerce, English, History & Political Science' },
      { label: 'Regular UG fee schedule', value: 'Published Year 1 regular BA/B.Sc./B.Com.: INR 25 govt. admission + INR 281 university funds (INR 131 IRDP/BPL) + INR 1,663 college charges' },
    ],
    sections: [
      {
        headingEn: 'Himachal Pradesh’s government women’s college, seat matrix, and 2024 PG expansion',
        bodyEn:
          'Taken over by the **Government of Himachal Pradesh in 1977** and designated an exclusively women’s college in **1978** on **Elysium Hill near Longwood, Shimla**, **Rajkiya Kanya Mahavidyalaya (RKMV)** holds **NAAC Grade B+** accreditation and is the only government college for girls in Himachal Pradesh. On-campus residential facilities include two girls’ hostels with combined published capacity for **162 students** (72 in the older hostel and 90 in the tribal hostel).\n\n- **Published undergraduate seat matrix:** Science offers **200 Non-Medical** and **200 Medical** seats; **Commerce** offers **260 B.Com. seats** prescribed by Himachal Pradesh University; Arts & Humanities publish subject-wise DSC-1+DSC-2 seat caps spanning Political Science (260), History (260), Sociology (240), Geography (240), Economics (240), Public Administration (140), Hindi (140), English (140), Mathematics (80), Physical Education (80), Psychology (60), Philosophy (60), Education (60), Journalism & Mass Communication (60), Tourism & Travel Management (60), and Fine/Performing Arts.\n- **Self-financing & postgraduate additions:** Self-financing programmes include **BCA** (**60 seats**: 30 subsidised and 30 non-subsidised), **B.Sc. (Hons.) Biotechnology (25 seats)**, **B.Sc. (Hons.) Microbiology (25 seats)**, and a **1-year H.P. University PGDCA (40 seats)**. In **2024**, RKMV also introduced **Master’s degree courses** in **Commerce**, **English**, **History**, and **Political Science**, alongside institutional research MoUs with Penn State University, JUIT Waknaghat, and Shoolini University.',
        sourceUrls: [
          'https://www.rkmvshimla.edu.in/about/',
          'https://www.rkmvshimla.edu.in/about/courses/',
        ],
      },
      {
        headingEn: 'Merit-based DSC-1/DSC-2 allotment and published government fee components',
        bodyEn:
          'Applications are submitted online via **rkmvshimla.edu.in** (helpline **0177-2807959**, **shimlarkmv@gmail.com**) with digital document uploads.\n\n- **B.A. subject preference & merit rule:** B.A. 1st-year applicants must list **four subject preferences** across prescribed subject groups (choosing at least one from each group). **DSC-1 and DSC-2** allotment is strictly **merit-based** — listing a preference does not guarantee a seat — and candidates **cannot select two practical subjects** as DSC-1 and DSC-2. Subject-wise merit lists are published on both the website and college notice board.\n- **Published regular UG fee structure:** For regular **B.A./B.Sc./B.Com.**, the college’s Fee Structure page itemises **INR 25** annual government admission charge, **INR 281** Year 1 university funds (**INR 131** for IRDP/BPL students; **INR 41** in Years 2–3), and **INR 1,663** Year 1 college annual charges (**INR 1,563** in Years 2–3, including refundable INR 100 library security in Year 1 and INR 600 PTA fund; separate B.Voc. fee tables on the same page list **INR 3,032** grand total).\n\nThis guide provides general educational guidance — verify current 2026–27 prospectus cutoffs, self-financing course fees, and NEP semester rules directly on rkmvshimla.edu.in.',
        sourceUrls: [
          'https://www.rkmvshimla.edu.in/studentscorner/admissionguidelines/',
          'https://www.rkmvshimla.edu.in/studentscorner/feestructure/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are DSC-1 and DSC-2 subjects allotted in B.A. 1st year at RKMV Shimla?',
        answerEn:
          'Applicants list four subject preferences across the prescribed groups on the online form. DSC-1 and DSC-2 are allotted purely on merit, and candidates cannot choose two practical subjects as DSC-1 and DSC-2.',
        sourceUrls: ['https://www.rkmvshimla.edu.in/studentscorner/admissionguidelines/'],
      },
      {
        questionEn: 'How many seats does RKMV Shimla publish for BCA, PGDCA, and B.Sc. (Hons.) Biotechnology/Microbiology?',
        answerEn:
          'RKMV’s Courses page lists 60 BCA seats (30 subsidised and 30 non-subsidised), 40 seats in the one-year H.P. University PGDCA, 25 seats in B.Sc. (Hons.) Biotechnology, and 25 seats in B.Sc. (Hons.) Microbiology.',
        sourceUrls: ['https://www.rkmvshimla.edu.in/about/courses/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['rkmv-shimla'],
    relatedGuideSlugs: [
      'government-college-sanjauli-shimla-admission-guide',
      'how-to-get-admission-in-hpnlu-shimla',
    ],
    sources: [
      { label: 'RKMV Shimla — About Us (Est. 1977, Women’s College 1978, NAAC B+)', url: 'https://www.rkmvshimla.edu.in/about/' },
      { label: 'RKMV Shimla — Courses & Seat Matrix', url: 'https://www.rkmvshimla.edu.in/about/courses/' },
      { label: 'RKMV Shimla — Admission Guidelines (DSC-1/DSC-2 Merit Rules)', url: 'https://www.rkmvshimla.edu.in/studentscorner/admissionguidelines/' },
      { label: 'RKMV Shimla — Regular UG Fee Structure', url: 'https://www.rkmvshimla.edu.in/studentscorner/feestructure/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['RKMV Shimla admission guide', 'Rajkiya Kanya Mahavidyalaya Shimla courses fees seats'],
  },

  // ── 13. Mohanlal Sukhadia University (MLSU), Udaipur — Rajasthan, India ────
  {
    slug: 'mohanlal-sukhadia-university-udaipur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Mohanlal Sukhadia University (MLSU) Guide',
    descriptionEn:
      'MLSU Udaipur admissions: 1962 Rajasthan State University serving 2.25+ lakh students across constituent Science, Commerce, Law, Management & Arts colleges.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Udaipur 313001, Rajasthan; established by State Act in 1962 (formerly Udaipur University)' },
      { label: 'Institutional scale', value: 'Public State University serving 2.25+ lakh students across Southern Rajasthan via constituent and affiliated colleges' },
      { label: 'Constituent campus units', value: 'University Colleges of Science, Commerce & Management Studies, Social Sciences & Humanities, Law, and Faculty of Management Studies' },
      { label: 'Degree breadth', value: 'CBCS & semester UG/PG degrees spanning B.A., B.Sc., B.Com., BBA, BCA, B.Pharm., B.Arch., B.Tech., B.Ed., B.A./B.Com. LL.B., LL.B. & MBA' },
    ],
    sections: [
      {
        headingEn: '1962 Rajasthan State University and constituent campus colleges',
        bodyEn:
          'Established by an Act in **1962** as the erstwhile Udaipur University, **Mohanlal Sukhadia University (MLSU)** in **Udaipur, Rajasthan** is a public **State University** serving **more than 2.25 lakh students** across Southern Rajasthan through its constituent campus colleges and affiliated institutions. Its campus also hosts a UGC-sponsored **Women’s Study Centre** and a Ministry of Health and Family Welfare-supported **Population Research Centre**.\n\n- **Faculty of Science (University College of Science):** Lists departments in **Bio-Technology**, **Botany**, **Chemistry**, **Computer Science**, **Geography**, **Industrial Chemistry**, **Mathematics and Statistics**, **Microbiology**, **Pharmaceutical Sciences**, **Physics**, **Polymer Science**, **Psychology**, and **Zoology**.\n- **Commerce, Management & Law:** **Faculty of Commerce** and **Faculty of Management Studies** cover Banking & Business Economics, Business Administration, Commerce, MBA tracks, and Tourism & Hotel Management, while the **Faculty of Law** (University College of Law) delivers core and self-finance legal studies including **Bachelor of Laws (LL.B.)**, **Bachelor of Arts & Bachelor of Laws (B.A. LL.B.)**, and **Bachelor of Commerce & Bachelor of Laws (B.Com. LL.B.)**.',
        sourceUrls: [
          'https://www.mlsu.ac.in/about-organisation',
          'https://www.mlsu.ac.in/Academics-Programmes',
          'https://www.mlsu.ac.in/Faculty-of-Science',
          'https://www.mlsu.ac.in/Faculty-of-Commerce',
          'https://www.mlsu.ac.in/Faculty-of-Law',
          'https://www.mlsu.ac.in/Faculty-of-Management',
        ],
      },
      {
        headingEn: 'CBCS/semester degree catalogue and applicant verification channels',
        bodyEn:
          'MLSU’s **Academic Programmes** catalogue documents a wide Choice Based Credit System (CBCS) and semester-based portfolio spanning liberal arts, STEM, management, pharmacy, architecture, engineering, law, and education.\n\n- **Undergraduate & professional options:** Includes **B.A.** (regular and Honours), **B.Sc.** (including Biotechnology), **B.Com.** (regular and Honours), **BBA** (including Entrepreneurship Development, Hotel Management, and Tourism & Travel Management), **BCA**, **B.Pharm.**, **B.Arch.**, **B.Tech.**, **B.Ed.**, **B.A. B.Ed. / B.Sc. B.Ed.**, **B.Lib.I.Sc.**, **B.Voc. (Accounting, Taxation and Auditing)**, **Bachelor of Laws (LL.B.)**, and semester-based **Bachelor of Arts & Bachelor of Laws** and **Bachelor of Commerce & Bachelor of Laws**.\n- **Postgraduate options & helpline:** Covers **M.A.** across Economics, English Literature, Geography, Hindi Literature, History, Journalism & Mass Communication, Music Vocal, Philosophy, Political Science, Psychology, Public Administration, Rajasthani, Sanskrit Literature, Sociology, and Urdu, alongside **MBA** (including Executive, E-Commerce, and Financial Services Management) and **Master of Banking and Insurance**. University EPABX helplines are **0294-2470918 / 2471035 / 2471969**.\n\nThis guide provides general educational guidance — verify active Online Admission portal dates, faculty-wise admission rules, and current fee notifications directly on mlsu.ac.in.',
        sourceUrls: [
          'https://www.mlsu.ac.in/Academics-Programmes',
          'https://www.mlsu.ac.in/about-organisation',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What constituent colleges operate on the MLSU Udaipur campus?',
        answerEn:
          'MLSU lists the University College of Science, University College of Commerce & Management Studies, University College of Social Sciences and Humanities, University College of Law, and the Faculty of Management Studies on its Udaipur campus.',
        sourceUrls: [
          'https://www.mlsu.ac.in/about-organisation',
          'https://www.mlsu.ac.in/Faculty-of-Law',
        ],
      },
      {
        questionEn: 'Which law degrees are listed under MLSU Udaipur’s Academic Programmes?',
        answerEn:
          'MLSU’s Academic Programmes catalogue lists Bachelor of Laws (LL.B.) alongside semester-based Bachelor of Arts & Bachelor of Laws (B.A. LL.B.) and Bachelor of Commerce & Bachelor of Laws (B.Com. LL.B.) under its Faculty of Law.',
        sourceUrls: [
          'https://www.mlsu.ac.in/Academics-Programmes',
          'https://www.mlsu.ac.in/Faculty-of-Law',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['mohanlal-sukhadia-university-udaipur'],
    relatedGuideSlugs: [
      'sir-padampat-singhania-university-udaipur-admission-guide',
      'how-to-get-admission-in-iim-udaipur',
    ],
    sources: [
      { label: 'MLSU Udaipur — About Organisation (Established 1962, 2.25+ Lakh Students)', url: 'https://www.mlsu.ac.in/about-organisation' },
      { label: 'MLSU Udaipur — Academic Programmes Catalogue', url: 'https://www.mlsu.ac.in/Academics-Programmes' },
      { label: 'MLSU Udaipur — Faculty of Science', url: 'https://www.mlsu.ac.in/Faculty-of-Science' },
      { label: 'MLSU Udaipur — Faculty of Commerce', url: 'https://www.mlsu.ac.in/Faculty-of-Commerce' },
      { label: 'MLSU Udaipur — Faculty of Law', url: 'https://www.mlsu.ac.in/Faculty-of-Law' },
      { label: 'MLSU Udaipur — Faculty of Management', url: 'https://www.mlsu.ac.in/Faculty-of-Management' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Mohanlal Sukhadia University MLSU Udaipur admission', 'MLSU Rajasthan UG PG Law Science Commerce'],
  },

  // ── 14. Sir Padampat Singhania University (SPSU), Udaipur — Rajasthan ──────
  {
    slug: 'sir-padampat-singhania-university-udaipur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Sir Padampat Singhania University (SPSU) Guide',
    descriptionEn:
      'SPSU Udaipur admissions: Rajasthan Act 2008 unitary university, 2026–27 UG/PG/Ph.D. fees, 30%–60% merit waivers, CAT/XAT/GMAT/GATE perks, and Ph.D. rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & statutory status', value: 'Bhatewar, Udaipur, Rajasthan (unitary campus, no off-campus centres); Act No. 4 of 2008; UGC 2(f) & 22; AIU member' },
      { label: '2026–27 UG annual fees', value: 'B.Tech. CSE INR 2,00,000; non-CSE INR 1,20,000; BBA-LL.B. INR 1,80,000; BBA INR 1,50,000; B.Des. INR 2,00,000; BCA INR 1,20,000' },
      { label: '2026–27 PG & Ph.D. fees', value: 'MBA INR 2,20,000; M.Tech./LL.M./Ph.D. INR 1,50,000; MCA INR 1,30,000; Integrated MBA-Tech INR 2,00,000; hostel INR 1,10,000–1,50,000' },
      { label: 'Merit & test waivers', value: '30%–60% Class XII/UG tuition scholarships (CGPA 7.0+ renewal); +5% MBA (CAT/XAT >85%ile, GMAT >650) or M.Tech. (GATE)' },
    ],
    sections: [
      {
        headingEn: 'Statutory unitary status in Udaipur and multidisciplinary schools',
        bodyEn:
          'Established by the **Sir Padampat Singhania University, Udaipur Act, 2008 (Act No. 4 of 2008)** of the Government of Rajasthan, **Sir Padampat Singhania University (SPSU)** operates as a **unitary university at Bhatewar, Udaipur** with **no off-campus study centres** in India or abroad. SPSU is recognised by the **UGC under Sections 2(f) and 22** of the UGC Act 1956 and has been a member of the **Association of Indian Universities (AIU)** since July 2013.\n\n- **School of Engineering & Sciences:** Delivers **B.Tech.** specialisations (CSE Core, AI & ML, Full Stack/DevOps, Cyber Security, Data Science, GenAI, ECE, Mechanical, Mining, Civil, Biotechnology, Electrical), **BCA (Hons.)**, **B.Sc. Applied Sciences**, **M.Tech.** (regular and working-professional tracks), **MCA**, **M.Sc. Applied Physics**, and **Ph.D.** research.\n- **Management, Design & Law:** The **School of Management & Liberal Studies** offers **BBA (Hons.)**, **MBA**, **5-year Integrated MBA-Tech**, and **B.Des.** (Interaction & Game Design; Fashion Design), while the **Faculty of Law** offers the **5-year BBA-LL.B.** and **2-year LL.M.**',
        sourceUrls: [
          'https://www.spsu.ac.in/accreditations-and-ranking/',
          'https://www.spsu.ac.in/explore-programs/',
          'https://www.spsu.ac.in/apply-now/',
          'https://www.spsu.ac.in/apply-now/fee-structure/',
          'https://www.spsu.ac.in/research-and-innovation/doctoral-programs-phd/',
        ],
      },
      {
        headingEn: '2026–27 fee schedule, merit and national-exam scholarships, and Ph.D. exemptions',
        bodyEn:
          'SPSU publishes transparent **Academic Session 2026–27** fees, tuition-only merit slabs, and UGC-aligned doctoral rules.\n\n- **2026–27 tuition, application & hostel charges:** Applications carry an **INR 1,200** form fee and an **INR 15,000** one-time registration charge (non-refundable once classes commence). Annual fees are **INR 2,00,000** (B.Tech. CSE, B.Des., 5-year MBA-Tech), **INR 1,80,000** (BBA-LL.B.), **INR 1,50,000** (BBA, M.Tech., LL.M., Ph.D.), **INR 1,20,000** (B.Tech. non-CSE, BCA), **INR 1,00,000** (B.Sc. Applied Sciences), **INR 2,20,000** (MBA), and **INR 1,30,000** (MCA). Annual hostel fees inclusive of mess are **INR 1,10,000** (Non-AC 2-seater) or **INR 1,50,000** (AC 2-seater), with up to 10% annual escalation noted for new admissions.\n- **Merit & test-score tuition scholarships:** Eligible UG and PG entrants (excluding LL.M. and Ph.D.) qualify for **60%** (90%+ in XII/UG), **40%** (85%–<90%), **35%** (75%–<85%), or **30%** (60%–<75%) tuition waivers, continuing with **CGPA >= 7.0 and no backlogs**. At most one **additional 5%** tuition waiver applies for eligible categories including MBA entrants with **CAT/XAT >85 percentile** or **GMAT >650**, M.Tech. entrants qualifying **GATE**, girl students, sports players, and alumni/student siblings.\n- **Ph.D. eligibility & exemptions:** Doctoral candidates require a UGC-recognised Master’s degree with **55%+ marks (5.5/10 CGPA)** (foreign Master’s degrees require university equivalence verification) plus the SPSU entrance exam and personal interview / research proposal presentation; holders of **M.Phil., UGC-CSIR NET, JRF, SLET, or GATE** are exempt from the entrance examination.\n\nThis guide provides general educational guidance — verify current scholarship continuation terms, statutory council approvals for specific professional degrees, and fee updates directly on spsu.ac.in.',
        sourceUrls: [
          'https://www.spsu.ac.in/apply-now/fee-structure/',
          'https://www.spsu.ac.in/research-and-innovation/doctoral-programs-phd/',
          'https://www.spsu.ac.in/apply-now/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What national entrance scores earn additional tuition scholarships at SPSU Udaipur?',
        answerEn:
          'SPSU’s 2026–27 fee schedule lists an additional 5% tuition scholarship for MBA applicants with CAT or XAT above the 85th percentile or GMAT above 650, and an additional 5% tuition scholarship for M.Tech. applicants qualifying GATE (maximum one additional scholarship per student).',
        sourceUrls: ['https://www.spsu.ac.in/apply-now/fee-structure/'],
      },
      {
        questionEn: 'Who is exempt from the SPSU Ph.D. entrance examination?',
        answerEn:
          'Applicants holding a UGC-recognised Master’s degree with at least 55% marks (or 5.5/10 CGPA) who have qualified M.Phil., UGC-CSIR NET, JRF, SLET, or GATE are exempt from the SPSU Ph.D. entrance test and proceed to interview and research proposal evaluation.',
        sourceUrls: ['https://www.spsu.ac.in/research-and-innovation/doctoral-programs-phd/'],
      },
    ],
    relatedExamSlugs: ['cat', 'xat', 'gmat', 'gate', 'ugc-net', 'csir-net'],
    relatedCollegeSlugs: ['sir-padampat-singhania-university-udaipur'],
    relatedGuideSlugs: [
      'mohanlal-sukhadia-university-udaipur-admission-guide',
      'how-to-get-admission-in-iim-udaipur',
    ],
    sources: [
      { label: 'SPSU Udaipur — Accreditations, Act No. 4 of 2008 & UGC 2(f)/22', url: 'https://www.spsu.ac.in/accreditations-and-ranking/' },
      { label: 'SPSU Udaipur — Explore Undergraduate & Postgraduate Programs', url: 'https://www.spsu.ac.in/explore-programs/' },
      { label: 'SPSU Udaipur — 2026–27 Fee Structure & Merit Scholarships', url: 'https://www.spsu.ac.in/apply-now/fee-structure/' },
      { label: 'SPSU Udaipur — Doctoral Programs (Ph.D.) Eligibility', url: 'https://www.spsu.ac.in/research-and-innovation/doctoral-programs-phd/' },
      { label: 'SPSU Udaipur — Apply Online Portal', url: 'https://www.spsu.ac.in/apply-now/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Sir Padampat Singhania University SPSU Udaipur admission', 'SPSU 2026 fee structure scholarship PhD'],
  },

  // ── 15. Guru Nanak Dev University (GNDU), Amritsar — Punjab, India ─────────
  {
    slug: 'guru-nanak-dev-university-amritsar-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Guru Nanak Dev University (GNDU) Admission Guide',
    descriptionEn:
      'GNDU Amritsar admissions: UGC Category-1 & NAAC A++ (3.85) state university, 46 campus departments, 2026–27 portals, Punjab Law, and foreign-student rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Grand Trunk Road, Off NH 1, Amritsar 143005 (500-acre campus); Punjab Act No. 21 of 1969 (Nov 24, 1969)' },
      { label: 'Accreditation & status', value: 'UGC Category-1, UGC University with Potential for Excellence (UPE), NAAC 4th-cycle A++ (3.85/4.00 CGPA, Dec 2022)' },
      { label: 'Academic scale', value: '46 campus departments, Regional Campuses at Jalandhar & Gurdaspur, 170 affiliated/constituent colleges, 20,000+ students' },
      { label: 'Admissions & foreign desk', value: 'gnduadmissions.org (Main, Regional, Punjab Law, Ph.D., ODL); foreign entrants need GOI NOC/sponsorship, Eligibility Cert. & Student Visa' },
    ],
    sections: [
      {
        headingEn: 'UGC Category-1 status, NAAC A++ (3.85) accreditation, and multi-campus reach',
        bodyEn:
          'Established on **November 24, 1969** by Punjab State Legislature **Act No. 21 of 1969** on a **500-acre campus** along Grand Trunk Road, Amritsar, **Guru Nanak Dev University (GNDU)** is a residential-cum-affiliating public university enrolling **more than 20,000 students** across **46 campus teaching departments**, two Regional Campuses (**Jalandhar** and **Gurdaspur**), and **170 affiliated, university, and constituent colleges**.\n\n- **National accreditation & autonomy:** GNDU holds **UGC Category-1** status (the first university in Punjab granted that autonomy), **UGC University with Potential for Excellence (UPE)** recognition, and **NAAC 4th-cycle Grade A++** with a **3.85/4.00 CGPA** (December 2022), alongside a UGC **Centre for Advanced Study in Chemistry**, a **BARC Nodal Calibration Centre**, and the **E-Sanad** paperless verification portal launched in 2025.\n- **Faculty breadth:** Programmes aligned with **NEP 2020** span **Engineering & Technology** (including Computer Engineering & Technology, Electronics, Civil, Mechanical, and Computational Statistics), **Sciences & Life Sciences**, **Economics & Business** (University Business School, Financial Studies, Punjab School of Economics, Hotel Management & Tourism), **Laws**, **Physical Planning & Architecture**, **Sports Medicine & Physiotherapy**, **Education**, **Agriculture & Forestry**, and **Arts, Languages & Social Sciences**.',
        sourceUrls: [
          'https://digital.gndu.ac.in/about-university.aspx',
        ],
      },
      {
        headingEn: '2026–27 online admission portals, Punjab Law counselling, and international student policy',
        bodyEn:
          'GNDU centralises applications across campuses and modes at **gnduadmissions.org** (Student Facilitation Center: **+91-183-2450613/14**, **fcgndu@gmail.com**).\n\n- **2026–27 domestic tracks:** Dedicated portals on **gnduadmissions.org** cover **Main Campus (Amritsar)** UG, PG, B.Tech., Five-Year Integrated Programmes (FYIP), and **Ph.D. (July 2026 session)** admissions (including an INR 1,500 online registration fee noted for vacant B.Tech. Computer Engineering seats), **Regional Campuses (Jalandhar & Gurdaspur)**, **University & Constituent Colleges**, **Main Campus Hostels**, **Directorate of ODL & Online Studies**, **centralized Punjab Law Admissions** (3-year and 5-year law across Punjab), and **3-year integrated B.Ed.–M.Ed.** counselling.\n- **International student admission policy:** Under GNDU’s published foreign-student policy, international applicants must obtain **Government of India sponsorship or a No Objection Certificate (NOC)** (with GOI-sponsored candidates given preference), satisfy course eligibility, secure an **Eligibility Certificate** from GNDU’s **General Branch**, apply before the Vice-Chancellor-approved cutoff date, and hold a **Government of India Student Visa**.\n\nThis guide provides general educational guidance, not immigration advice — verify current session prospectuses, departmental entrance test dates, and course-wise fee tables directly on gnduadmissions.org and digital.gndu.ac.in.',
        sourceUrls: [
          'https://www.gnduadmissions.org/index.html',
          'https://gnduadmissions.org/campusAdmissions/coursesoffered.aspx',
          'https://digital.gndu.ac.in/InternationalStudent.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What NAAC grade and UGC status does Guru Nanak Dev University hold?',
        answerEn:
          'GNDU was re-accredited by NAAC in December 2022 (4th cycle) with Grade A++ and a 3.85/4.00 CGPA, and holds both UGC Category-1 status and UGC University with Potential for Excellence (UPE) status.',
        sourceUrls: ['https://digital.gndu.ac.in/about-university.aspx'],
      },
      {
        questionEn: 'What approvals do international students need to enroll at GNDU Amritsar?',
        answerEn:
          'GNDU’s International Students policy requires Government of India sponsorship or a No Objection Certificate (NOC), meeting minimum course eligibility, obtaining an Eligibility Certificate from the University’s General Branch, and holding a Government of India Student Visa.',
        sourceUrls: ['https://digital.gndu.ac.in/InternationalStudent.aspx'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['guru-nanak-dev-university-amritsar'],
    relatedGuideSlugs: [
      'government-medical-college-amritsar-admission-guide',
      'how-to-get-admission-in-iim-amritsar',
    ],
    sources: [
      { label: 'GNDU Amritsar — About University (Act No. 21 of 1969, NAAC A++ 3.85)', url: 'https://digital.gndu.ac.in/about-university.aspx' },
      { label: 'GNDU Amritsar — 2026–27 Admissions Portal (Main, Regional, Law & Ph.D.)', url: 'https://www.gnduadmissions.org/index.html' },
      { label: 'GNDU Amritsar — Courses Offered After 10+2 (FYIP & B.Tech./Bachelor)', url: 'https://gnduadmissions.org/campusAdmissions/coursesoffered.aspx' },
      { label: 'GNDU Amritsar — International Students Admission Policy', url: 'https://digital.gndu.ac.in/InternationalStudent.aspx' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Guru Nanak Dev University GNDU Amritsar admission guide', 'GNDU 2026 admission portal NAAC A++'],
  },

  // ── 16. Government Medical College, Amritsar — Punjab, India ───────────────
  {
    slug: 'government-medical-college-amritsar-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Government Medical College, Amritsar Guide',
    descriptionEn:
      'GMC Amritsar admissions: 1864 heritage, 951 teaching beds, NEET-UG MBBS & NEET-PG 3-year MD/MS under BFUHS Faridkot guidelines, and nursing/allied tracks.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & heritage', value: 'Circular Road, Amritsar 143001; 1864 Lahore medical school origins, moved to Amritsar 1920, Medical College 1943' },
      { label: 'Clinical teaching beds', value: '951 beds across attached Sri Guru Teg Bahadur Hospital and Guru Nanak Dev Hospital (built 1974)' },
      { label: 'Medical entrance routes', value: 'NEET-UG for MBBS and NEET-PG for 3-year MD/MS Junior Residency under NMC & BFUHS Faridkot guidelines' },
      { label: 'Allied & fee portals', value: 'Post-MBBS Diplomas, DMLT/DR, B.Sc./M.Sc. Nursing & Allied Health; online fee payment via SBI Collect & Edu-cierge' },
    ],
    sections: [
      {
        headingEn: '1864 heritage, 951 teaching beds, and NMC-aligned medical and paramedical degrees',
        bodyEn:
          'Originating as a Medical School in Lahore in **1864**, relocating to Amritsar in **1920**, and upgraded to a full Medical College awarding the **MBBS** degree in **1943**, **Government Medical College, Amritsar** (**Circular Road, Amritsar 143001**) trains clinicians across its attached **Sri Guru Teg Bahadur Hospital** (established 1891) and **Guru Nanak Dev Hospital** (built 1974), offering **951 beds** with round-the-clock emergency, clinical laboratory, and radiological facilities.\n\n- **MBBS phase structure (NMC guidelines):** Year 1 covers pre-clinical Anatomy, Physiology, and Biochemistry (1st Professional Exam); the next 1.5 years cover Pathology, Microbiology, Pharmacology, and Forensic Medicine; and the final 2 years span clinical rotations ending in Final Professional Part 1 (Community Medicine, Ophthalmology, ENT, Orthopaedics) and Part 2 (Medicine, Surgery, Paediatrics, OBGYN), with **75% minimum attendance** and **35% internal assessment** required for professional exams.\n- **Postgraduate MD, MS, Diplomas & Paramedical courses:** **3-year MD** Junior Residencies cover 14 disciplines (Internal Medicine, Pathology, Paediatrics, Microbiology, Community Medicine, Pharmacology, Radio-diagnosis, Psychiatry, TB & Chest Diseases, Anaesthesiology, Forensic Medicine, Physiology, OBGYN, Biochemistry) and **3-year MS** residencies cover General Surgery, Orthopaedics, Anatomy, Otorhinolaryngology, and Ophthalmology, alongside **Post-MBBS Diplomas** (Child Health, Anaesthesia), **DMLT/DR**, **B.Sc.** (Nursing, Medical Laboratory Technology [MLT], and Medical Anatomy/Physiology/Biochemistry), and **M.Sc.** (Medical Anatomy, Physiology, and Biochemistry) tracks.',
        sourceUrls: [
          'https://www.gmc.edu.in/history',
          'https://www.gmc.edu.in/courses',
        ],
      },
      {
        headingEn: 'NEET-UG/NEET-PG entry, BFUHS Faridkot counselling, bond formalities, and fee portals',
        bodyEn:
          'Primary medical admissions follow national entrance tests paired with state health university counselling rules.\n\n- **BFUHS Faridkot authority:** GMC Amritsar states that **MBBS** (via **NEET-UG**) and **postgraduate MD/MS** (via **NEET-PG**) admissions are conducted strictly under prevailing guidelines of **Baba Farid University of Health Sciences & Research, Faridkot (bfuhs.ac.in)**. MD and MS candidates complete three years of residency plus thesis acceptance before appearing for final written, clinical/practical, and oral examinations.\n- **Quota reporting, MBBS bond & allied notices:** GMC Amritsar’s **Admissions** notice board publishes All India and Punjab State Quota MBBS reporting schedules, document checklists, **MBBS bond execution and surety undertaking formats**, and separate admission/counselling notices for **B.Sc. Allied & Healthcare Sciences**, **BMLS/APB**, and **M.Sc. Nursing** leftover seats.\n- **Online fee payment & contact:** Tuition and institutional fee collection runs through published **State Bank of India Collect** and **Edu-cierge** online payment portals (**gmc.edu.in/fees**; office contact **+91 183 242 6918**, **principal@gmc.edu.in**).\n\nThis guide provides general educational guidance, not medical licensing or legal advice — verify current NEET counselling cutoffs, Punjab MBBS bond terms, and BFUHS Faridkot schedules directly on bfuhs.ac.in and gmc.edu.in.',
        sourceUrls: [
          'https://www.gmc.edu.in/courses',
          'https://www.gmc.edu.in/admission',
          'https://www.gmc.edu.in/fees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which university’s counselling guidelines govern MBBS and MD/MS admissions at GMC Amritsar?',
        answerEn:
          'GMC Amritsar confirms that NEET-UG (MBBS) and NEET-PG (MD/MS) admissions are conducted in accordance with prevailing guidelines of Baba Farid University of Health Sciences & Research, Faridkot (bfuhs.ac.in).',
        sourceUrls: [
          'https://www.gmc.edu.in/admission',
          'https://www.gmc.edu.in/courses',
        ],
      },
      {
        questionEn: 'What attendance and internal assessment thresholds apply to GMC Amritsar MBBS professional exams?',
        answerEn:
          'Under National Medical Council guidelines summarised on GMC Amritsar’s Courses page, MBBS students need a minimum of 75% attendance and 35% internal assessment marks to appear in professional examinations.',
        sourceUrls: ['https://www.gmc.edu.in/courses'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['government-medical-college-amritsar'],
    relatedGuideSlugs: [
      'guru-nanak-dev-university-amritsar-admission-guide',
      'how-to-get-admission-in-iim-amritsar',
    ],
    sources: [
      { label: 'GMC Amritsar — History (1864 Origins, 951 Teaching Beds)', url: 'https://www.gmc.edu.in/history' },
      { label: 'GMC Amritsar — Medical & Paramedical Courses (NEET-UG/PG, NMC)', url: 'https://www.gmc.edu.in/courses' },
      { label: 'GMC Amritsar — Admissions & BFUHS Faridkot Guidelines', url: 'https://www.gmc.edu.in/admission' },
      { label: 'GMC Amritsar — Online Fee Payment Portals', url: 'https://www.gmc.edu.in/fees' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Government Medical College Amritsar admission guide', 'GMC Amritsar NEET UG MBBS NEET PG MD MS BFUHS'],
  },
];
