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
];
