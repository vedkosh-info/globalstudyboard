import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 5B (2026-12-04) — Substantive subject- and jurisdiction-specific differentiation
 * for East & Southeast Asia (12 guides) and India (7 guides) legacy 0.50–0.55 overlap pairs.
 */
export const WAVE5B_ASIA_INDIA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  // ── East & Southeast Asia (12 guides) ─────────────────────────────────────
  'studying-veterinary-science-across-asia': {
    descriptionEn:
      'BVSc and DVM veterinary degrees across Japan, South Korea, the Philippines, Malaysia, and Taiwan — large/small-animal hospital rotations, local-language barriers, and VCI registration rules for India.',
    sections: [
      {
        headingEn: 'Six-year DVM and BVSc professional veterinary curricula',
        bodyEn:
          'Professional veterinary education across East and Southeast Asia is delivered through extended five-to-six-year Bachelor of Veterinary Science (BVSc) or Doctor of Veterinary Medicine (DVM) degrees — distinct from shorter three-to-four-year BSc Animal Science degrees, which do not license graduates for clinical veterinary surgery. Curricula progress from veterinary anatomy, physiology, pharmacology, and pathology into companion-animal clinics, equine/livestock farm practice, and food-animal public health.\n\nPostgraduate MSc and PhD programmes in zoonotic epidemiology, veterinary microbiology, and animal nutrition sit separately and admit international researchers far more widely in English. This guide describes academic pathways only, never veterinary clinical advice.',
      },
      {
        headingEn: 'Why clinical farm and animal-hospital years use local languages',
        bodyEn:
          'Veterinary schools at national universities in Japan (6-year veterinary faculties), South Korea, Taiwan, Malaysia, Thailand, and the Philippines train students directly with livestock farmers and pet owners in university teaching hospitals.\n\nConsequently, undergraduate DVM/BVSc instruction in Japan, Korea, and Taiwan runs predominantly in Japanese, Korean, or Mandarin, while the Philippines and selected Malaysian tracks use English alongside local client communication. Verify both lecture language and clinical-rotation language on each veterinary faculty’s official website.',
      },
      {
        headingEn: 'Biology/Chemistry prerequisites, faculty exams, and English/local tests',
        bodyEn:
          'Direct entry into an Asian DVM or BVSc requires strong upper-secondary Biology and Chemistry (often with Mathematics/Physics), animal-handling motivation interviews or faculty science exams, and proof of the teaching language (JLPT/EJU in Japan, TOPIK in Korea, TOCFL in Taiwan, or IELTS/TOEFL where taught in English).\n\nConfirm international seat availability and exact test minimums directly on the veterinary college’s official admissions page.',
      },
      {
        headingEn: 'India-side statutory rules: NEET-UG for BVSc & AH and VCI registration',
        bodyEn:
          'Indian applicants planning veterinary careers in India must check two statutory authorities before applying abroad. Inside India, admission to 5.5-year BVSc & AH seats under the all-India VCI quota uses **NEET-UG** (neet.nta.nic.in). For graduates returning with an overseas veterinary diploma, clinical veterinary practice in India is unlawful without registration in the Indian Veterinary Practitioners’ Register maintained by the **Veterinary Council of India (VCI, vci.dahd.gov.in)** under the Indian Veterinary Council Act, 1984.\n\nInspect VCI’s Schedules of recognised qualifications and Foreign Veterinary Graduate Registration Rules directly on vci.dahd.gov.in before enrolling abroad — no agent can guarantee VCI registration.',
      },
      {
        headingEn: 'Clinical laboratory fees, student visas, and official verification',
        bodyEn:
          'Veterinary degrees carry higher clinical and laboratory tuition tiers than classroom-based science courses. Confirm year-stamped tuition and scholarship options on official university pages, and verify student-visa rules (such as Japan’s Student residence status, Korea’s D-2, or Malaysia’s EMGS Student Pass) on official government immigration portals before acting. Rules change frequently — this is general factual information, not legal or immigration advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do I check whether a foreign DVM/BVSc allows veterinary practice in India?',
        answerEn:
          'Practising veterinary medicine in India requires statutory registration with the Veterinary Council of India (vci.dahd.gov.in) under the Indian Veterinary Council Act, 1984 and VCI’s Foreign Veterinary Graduate Registration Rules. Verify recognition directly with VCI before enrolling.',
      },
      {
        questionEn: 'Which entrance exam governs BVSc & AH admissions inside India?',
        answerEn:
          'NEET-UG conducted by NTA (neet.nta.nic.in) is the qualifying entrance test used for VCI-regulated BVSc & AH admissions in India; confirm current VCI counselling notifications each cycle.',
      },
      {
        questionEn: 'Is a BSc in Animal Science the same as a DVM or BVSc?',
        answerEn:
          'No — BSc Animal Science covers livestock production, nutrition, and genetics without licensing clinical veterinary surgery, whereas DVM/BVSc is the regulated clinical veterinary degree.',
      },
      {
        questionEn: 'Are English-taught veterinary degrees common in East Asia?',
        answerEn:
          'Full English-medium undergraduate DVM courses are scarce in Japan, South Korea, and Taiwan because clinical rotations serve local animal owners, whereas English-taught MSc/PhD veterinary research is widely available.',
      },
    ],
  },

  'city-university-of-hong-kong-admission-guide': {
    descriptionEn:
      'Applying to City University of Hong Kong (CityUHK) in Kowloon Tong as a non-local undergraduate — ADMO direct portal, Creative Media/Veterinary/Data Science colleges, IELTS/IB/A-Level entry, and visas.',
    sections: [
      {
        headingEn: 'Direct Non-JUPAS applications via CityUHK’s Admissions Office (ADMO)',
        bodyEn:
          'City University of Hong Kong (CityU / CityUHK, cityu.edu.hk), located at Kowloon Tong in Hong Kong, is a UGC-funded English-medium public research university spanning Business, Engineering, Computing, Science, Liberal Arts and Social Sciences, the School of Creative Media, the School of Energy and Environment, the Jockey Club College of Veterinary Medicine and Life Sciences, and the School of Law.\n\nHolders of overseas secondary qualifications apply directly through CityUHK’s Admissions Office online system (**cityu.edu.hk/admo/**) under the Non-JUPAS international/non-local route rather than Hong Kong’s local HKDSE JUPAS clearinghouse.',
      },
      {
        headingEn: 'International secondary diplomas evaluated by ADMO',
        bodyEn:
          'CityUHK evaluates non-local applicants on upper-secondary academic rigour and programme-specific subject prerequisites (such as higher-level calculus or sciences for engineering, computing, and veterinary medicine).\n\nMeeting the university’s published general entrance baseline makes an application eligible for review, while competitive offers depend on cohort strength inside each College or School.',
        bullets: [
          'IB Diploma (total points plus HL subject requirements per CityUHK major)',
          'GCE A-Levels / International A-Levels (typically three A-Level passes in required subjects)',
          'Indian CBSE / CISCE (ISC) and recognised state Class XII boards with strong subject scores',
          'American High School Diploma paired with SAT / ACT or AP examinations per ADMO rules',
          'Check major-specific prerequisite tables on cityu.edu.hk/admo/ before submitting choices',
        ],
      },
      {
        headingEn: 'CityUHK English-proficiency pathways (IELTS, TOEFL, IB/IGCSE English)',
        bodyEn:
          'Because undergraduate teaching and assessment at CityUHK run in English, applicants must satisfy CityUHK’s English Language Requirement via an official IELTS Academic or TOEFL iBT score, or through specified grades in accepted qualifications such as IB English, GCE/IGCSE English, or CBSE/ISC English where listed by ADMO.\n\nSelective programmes such as Law and Veterinary Medicine enforce higher English thresholds than the university baseline — verify exact score minimums on cityu.edu.hk/admo/.',
      },
      {
        headingEn: 'College-level vs major-specific entry, portfolios, and interviews',
        bodyEn:
          'Depending on the faculty, CityUHK applicants choose either a direct four-year named major (or six-year BVM in Veterinary Medicine) or a broad College/department option where the specific major is declared after foundational Year 1 courses.\n\nProgrammes in the School of Creative Media, Architecture/Design tracks, Veterinary Medicine, and Law commonly add creative portfolios, clinical/work-experience logs, or online admissions interviews; inspect each programme code’s additional requirements early.',
      },
      {
        headingEn: 'Early/Main ADMO rounds, HKD tuition, merit scholarships, and Hong Kong visas',
        bodyEn:
          'CityUHK runs Early, Main, and Clearing/Rolling non-local application rounds on cityu.edu.hk/admo/, considering strong international applicants automatically for entrance tuition/accommodation scholarships alongside specialised diversity awards.\n\nAdmitted non-local students apply through CityUHK sponsorship for a Hong Kong SAR student entry visa/permit reviewed by the Hong Kong Immigration Department (studyinhongkong.edu.hk). This is general factual information, not immigration advice; fees, scholarship tiers, and visa rules change frequently — verify all details on official CityUHK and Hong Kong SAR government websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'Where do international school-leavers submit a CityUHK undergraduate application?',
        answerEn:
          'Through CityUHK’s Admissions Office (ADMO) online portal at cityu.edu.hk/admo/ under the International / Non-Local Admissions route (separate from JUPAS).',
      },
      {
        questionEn: 'What distinctive schools set CityUHK apart among Hong Kong universities?',
        answerEn:
          'Alongside Business, Engineering, Computing, Science, Humanities, and Law, CityUHK houses Hong Kong’s UGC-funded Jockey Club College of Veterinary Medicine and Life Sciences, the School of Creative Media, and the School of Energy and Environment.',
      },
      {
        questionEn: 'Can IGCSE, IB, or Indian Class XII English satisfy CityUHK’s English requirement?',
        answerEn:
          'ADMO publishes specific grade thresholds in IELTS Academic, TOEFL iBT, IB English, GCE/IGCSE English, and selected national boards, while degrees such as Law and Veterinary Medicine set higher bands. Verify your exact qualification on cityu.edu.hk/admo/.',
      },
      {
        questionEn: 'Do CityUHK entrance scholarships require a separate form?',
        answerEn:
          'Many ADMO non-local merit entrance scholarships are assessed automatically alongside your admission application, though specific named schemes may request extra materials. Check cityu.edu.hk/admo/ for current-cycle terms.',
      },
      {
        questionEn: 'Can an external agency guarantee an offer at CityUHK?',
        answerEn:
          'No — ADMO evaluates applications competitively and issues offers directly; reject any paid "guaranteed admission" claim.',
      },
    ],
  },

  'beijing-institute-of-technology-admission-for-international-students': {
    descriptionEn:
      'Applying to Beijing Institute of Technology (BIT) via isc.bit.edu.cn — Zhongguancun vs Liangxiang campuses, mandatory CSCA undergraduate testing (csca.cn), English/HSK tracks, and CSC scholarships.',
    sections: [
      {
        headingEn: 'BIT’s engineering, ICT, optics, and automation profile in Beijing',
        bodyEn:
          'Beijing Institute of Technology (BIT, english.bit.edu.cn) is a national Double First-Class engineering-and-science university in Beijing focused on mechanical and vehicular engineering, aerospace/automation, electronics, photonics/optics, computer science, materials science, chemical engineering, and management.\n\nInternational degree, exchange, and Chinese-language admissions are managed centrally by BIT’s Office of International Students (**isc.bit.edu.cn**). Always check current-year major catalogues and fee tables directly on isc.bit.edu.cn.',
      },
      {
        headingEn: 'Zhongguancun (Haidian) vs Liangxiang (Fangshan) vs Xishan campuses',
        bodyEn:
          'BIT operates three separate Beijing sites: **Zhongguancun Campus** in urban Haidian’s technology corridor, **Liangxiang University Town Campus** in suburban Fangshan District (where many undergraduate cohorts and modern residential colleges sit), and **Xishan Campus** in Haidian.\n\nBecause Zhongguancun and Liangxiang sit roughly an hour apart across south-west Beijing, confirm on isc.bit.edu.cn which campus hosts your school and degree level before arranging off-campus housing or estimating commute times.',
        bullets: [
          'Zhongguancun Campus (Haidian District) — urban research, graduate labs, and senior engineering schools',
          'Liangxiang Campus (Fangshan District) — main undergraduate teaching and residential campus town',
          'Xishan Campus (Haidian District) — specialised research facilities',
        ],
      },
      {
        headingEn: 'English-medium availability across Bachelor’s, Master’s, and PhD levels',
        bodyEn:
          'BIT admits international cohorts into four-year bachelor’s, two-to-three-year master’s, and four-year doctoral degrees alongside one-semester/one-year Chinese-language preparatory tracks. While BIT offers selected English-taught bachelor’s majors (such as mechanical, electronic, computer science, and international economics tracks) alongside a wide roster of English-taught MSc and PhD engineering degrees, many undergraduate majors remain Chinese-taught.\n\nDownload BIT’s current annual Admission Book from isc.bit.edu.cn to verify whether your intended major runs in English or Chinese for the upcoming September intake.',
        bullets: [
          'Broad English-medium MSc and PhD catalog across ICT, mechanical/automation, materials, and management',
          'Selected English-taught BEng/BEcon majors alongside full Chinese-medium undergraduate schools',
          'Non-degree Chinese-language and pre-university science foundation tracks available',
        ],
      },
      {
        headingEn: 'Mandatory CSCA exam for international bachelor’s applicants (csca.cn)',
        bodyEn:
          'Under Chinese Ministry of Education / CSC reforms effective from the 2026/2027 cycle, international applicants seeking **bachelor’s** admission in China sit the **China Scholastic Competency Assessment (CSCA, csca.cn)** prior to university admission.\n\nCSCA tests Chinese (STEM or Humanities track) alongside Mathematics, Physics, and Chemistry (available in Chinese or English depending on your target BIT track). Check exact required CSCA subject papers, test-language rules, and sitting dates on **csca.cn** and **isc.bit.edu.cn** well before BIT’s portal deadline.',
      },
      {
        headingEn: 'HSK vs IELTS/TOEFL thresholds and online ISC submission',
        bodyEn:
          'Chinese-medium programmes at BIT require an official HSK score (commonly HSK 5 for degree entry, verified per major on isc.bit.edu.cn), whereas English-medium programmes require official IELTS Academic or TOEFL iBT results unless exempt under BIT’s native/English-instruction policy.\n\nApplicants register on BIT’s online international portal via isc.bit.edu.cn, uploading passport pages, notarised diplomas/transcripts, two academic references, a study/research proposal (plus supervisor pre-acceptance where encouraged for MSc/PhD), physical-examination form, and non-criminal record certificate.',
        bullets: [
          'Register directly on BIT’s online international portal linked from isc.bit.edu.cn',
          'Prepare notarised transcripts, study/research plan, two references, medical form, and police clearance',
          'Confirm exact HSK or IELTS/TOEFL minimums and application-fee payment deadlines per cycle',
        ],
      },
      {
        headingEn: 'CSC / Beijing scholarships, X1 student visas, and official-domain safety',
        bodyEn:
          'Eligible international applicants at BIT can apply for the Chinese Government Scholarship via **campuschina.org** and BIT’s university-track quotas, Beijing Municipal Government awards, or International Chinese Language Teachers Scholarships (strictly for Chinese-language education tracks).\n\nAdmitted degree students use BIT’s Admission Notice and JW201/JW202 visa form to apply for an **X1 student visa** (converting to a Beijing residence permit within 30 days of arrival). This is general factual information, not immigration advice; verify current visa rules with your Chinese embassy/consulate and apply strictly on campuschina.org and isc.bit.edu.cn — never pay commercial CSC-lookalike sites.',
      },
    ],
    faqs: [
      {
        questionEn: 'What is the CSCA exam required for BIT bachelor’s applicants?',
        answerEn:
          'From the 2026/2027 cycle, China requires international bachelor’s applicants to sit the China Scholastic Competency Assessment (csca.cn), covering Chinese plus Mathematics, Physics, and Chemistry. Confirm required BIT subjects and test language on csca.cn and isc.bit.edu.cn.',
      },
      {
        questionEn: 'Why should BIT applicants check Zhongguancun vs Liangxiang campus placement?',
        answerEn:
          'BIT splits teaching between urban Haidian (Zhongguancun) and Fangshan University Town (Liangxiang), so knowing your hosting campus on isc.bit.edu.cn is essential before planning dormitories or city travel.',
      },
      {
        questionEn: 'Are BIT master’s and PhD engineering programmes taught in English?',
        answerEn:
          'Yes — BIT offers extensive English-medium MSc and PhD programmes across engineering, computing, electronics, and management, plus selected English-taught bachelor’s majors. Check the current year’s list on isc.bit.edu.cn.',
      },
      {
        questionEn: 'Which language certificates does BIT require?',
        answerEn:
          'Chinese-taught majors require official HSK scores (typically HSK 5+, per major), while English-taught majors require IELTS Academic or TOEFL iBT unless exempt under BIT’s published rules.',
      },
      {
        questionEn: 'How do I verify authentic CSC scholarship instructions for BIT?',
        answerEn:
          'Use only China Scholarship Council’s official campuschina.org portal and BIT’s isc.bit.edu.cn scholarship announcements; avoid commercial websites imitating CSC.',
      },
    ],
  },

  'kobe-university-admission-guide': {
    descriptionEn:
      'International admission to Kobe University in Hyogo/Kansai, Japan — EJU Japanese-medium undergraduate exams, Graduate School "Courses in English" (including Maritime Sciences & Economics), Kenkyusei research students, and MEXT.',
    sections: [
      {
        headingEn: 'Kobe University’s Rokkodai, Kusunoki, and Fukae campuses in Kansai',
        bodyEn:
          'Kobe University (kobe-u.ac.jp) is a flagship Japanese national research university set between Mount Rokko and Osaka Bay in Hyogo Prefecture (Kansai), renowned historically for economics, business administration (home to Japan’s MBA tradition), law, international cooperation, science, engineering, medicine, and its distinctive Faculty/Graduate School of Oceanology and Maritime Sciences at Fukae.\n\nAdmission rules at Japanese national universities are decentralised by faculty and graduate school, so begin with the official admissions booklets at **kobe-u.ac.jp/en/academics/**.',
      },
      {
        headingEn: 'Undergraduate admission: JASSO EJU + Kobe’s secondary faculty exam',
        bodyEn:
          'Standard four-year undergraduate faculties at Kobe University (and six-year Medicine) teach predominantly in Japanese. International privately financed applicants sit JASSO’s **Examination for Japanese University Admission for International Students (EJU, jasso.go.jp)** in Japanese as a Foreign Language plus faculty-designated Basic Academic Subjects (Science or Japan and the World, and Mathematics Course 1 or 2), then travel to Kobe for the faculty’s secondary written exam and interview.\n\nBecause wholly English-taught undergraduate degree tracks at Kobe are narrow (such as specific global interdisciplinary initiatives when open), verify exact current undergraduate English vs Japanese availability on kobe-u.ac.jp/en/academics/admissions/undergraduate/.',
        bullets: [
          'Standard undergraduate route: specific EJU subject/session scores + Kobe faculty exam & interview',
          'English-taught degree seats sit primarily at Master’s and Doctoral graduate schools',
          'Check EJU sitting sessions (June vs November) accepted by your target Kobe faculty',
        ],
      },
      {
        headingEn: 'Graduate schools, "Courses in English", and the Kenkyusei pathway',
        bodyEn:
          'At Master’s and Doctoral level, several Kobe graduate schools — including International Cooperation Studies (GSICS), Economics, Law (GMAP in Law), Science, Engineering, Agricultural Science, and Maritime Sciences — run full English-medium degree tracks listed under Kobe’s official "Courses in English" directory.\n\nFor Japanese-medium or lab-based graduate schools, many overseas candidates first apply as a non-degree **Research Student (Kenkyusei)** for six to twelve months after securing prior consent from a Kobe faculty supervisor, preparing on campus for the formal Master’s/Doctoral entrance examination.',
      },
      {
        headingEn: 'MEXT Scholarship nomination (Embassy vs Kobe University track)',
        bodyEn:
          'International graduate candidates can compete for the Japanese Government (**MEXT**) Scholarship either through the **Embassy Recommendation** route in their home country (obtaining a Letter of Provisional Acceptance from a Kobe professor after passing initial embassy screening) or through Kobe University’s **University Recommendation** quota for designated international graduate programmes.\n\nMEXT stipends, round-trip airfare rules, and priority programmes change annually — verify current guidelines on **studyinjapan.go.jp** and kobe-u.ac.jp.',
      },
      {
        headingEn: 'TOEFL/IELTS/TOEIC and JLPT/EJU score submission rules',
        bodyEn:
          'English-medium graduate schools require official TOEFL iBT, IELTS Academic, or TOEIC L&R scores (plus GMAT/GRE on selected business/economics tracks), often requiring direct institutional score delivery or original Test Report Forms taken within two years.\n\nJapanese-medium applicants demonstrate proficiency via EJU Japanese scores or JLPT N1/N2 depending on the school. Confirm exact score validity windows in the current Application Guidelines PDF on kobe-u.ac.jp.',
      },
      {
        headingEn: 'National-university JPY fees, tuition waivers, and COE / Student visas',
        bodyEn:
          'As a Japanese national university corporation, Kobe University publishes standard JPY examination, admission, and annual tuition schedules alongside partial/full tuition-exemption applications and JASSO stipends on its official website.\n\nAdmitted overseas students apply with Kobe University’s support for a Japanese **Certificate of Eligibility (COE)** to obtain the "Student" residence status at a Japanese embassy/consulate. This is general factual information, not immigration advice; verify current visa and fee rules on official Japanese government portals and kobe-u.ac.jp.',
        bullets: [
          'Download the exact faculty/graduate-school Application Guidelines PDF from kobe-u.ac.jp',
          'Contact prospective graduate lab supervisors months ahead of formal filing windows',
          'Confirm JPY examination, admission, and annual tuition schedules officially',
          'Follow COE and Student-visa steps via official Japanese embassy/immigration channels',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I complete a degree in English at Kobe University?',
        answerEn:
          'Kobe University offers several full English-taught Master’s and Doctoral programmes (for example in GSICS, Economics, Law GMAP, Science, Engineering, and Maritime Sciences), whereas undergraduate faculties teach primarily in Japanese. Check Kobe’s current "Courses in English" page.',
      },
      {
        questionEn: 'Which EJU subjects are needed for Kobe University undergraduate entry?',
        answerEn:
          'Each Kobe undergraduate faculty specifies whether June, November, or both EJU sessions count, plus required EJU Science/Japan-and-the-World and Mathematics Course 1 or 2 papers. Read the annual Undergraduate Application Guidelines on kobe-u.ac.jp.',
      },
      {
        questionEn: 'How does the Kenkyusei (Research Student) route work at Kobe?',
        answerEn:
          'Kenkyusei is a non-degree research enrolment under an agreed Kobe professor; many international students use it to conduct preliminary research and sit the subsequent Master’s or Doctoral entrance exam in Kobe.',
      },
      {
        questionEn: 'How do Embassy vs University MEXT recommendations differ at Kobe?',
        answerEn:
          'Embassy Recommendation starts at the Japanese embassy in your home country (followed by requesting a provisional acceptance letter from Kobe), while University Recommendation applies directly through participating Kobe graduate tracks.',
      },
      {
        questionEn: 'Are tuition fees uniform across Kobe University faculties?',
        answerEn:
          'Japanese national universities publish standard JPY admission and annual tuition schedules (with separate scales for specific professional degrees), subject to periodic revision; verify current figures on kobe-u.ac.jp.',
      },
    ],
  },

  'wuhan-university-admission-for-international-students': {
    descriptionEn:
      'International admission to Wuhan University (WHU) at Luojiashan / East Lake in Hubei — remote sensing/GIS, hydraulic engineering, law & medical faculties, admission.whu.edu.cn portal, HSK/IELTS rules, and X1 visas.',
    sections: [
      {
        headingEn: 'Wuhan University on Luojiashan Hill beside East Lake',
        bodyEn:
          'Wuhan University (WHU, en.whu.edu.cn), situated on Luojiashan Hill overlooking East Lake in Wuhan, Hubei Province, is one of China’s oldest comprehensive Project 985 / Double First-Class research universities. International applications, dormitories, and scholarships are coordinated by WHU’s **School of International Education (admission.whu.edu.cn)**.\n\nConfirm current-year bachelor’s, master’s, doctoral, and Chinese-language brochures directly on admission.whu.edu.cn before starting an application.',
      },
      {
        headingEn: 'Signature WHU disciplines (Geomatics/Remote Sensing, Hydraulics, Law) and teaching language',
        bodyEn:
          'Internationally, WHU holds distinct research depth in photogrammetry, remote sensing, satellite navigation and geographic information science (LIESMARS / School of Geodesy and Geomatics), water resources and hydraulic engineering, economics and management, international law, information management, biology, and clinical medicine.\n\nMost WHU undergraduate majors are taught in Mandarin Chinese, accompanied by designated English-medium bachelor’s, master’s, and PhD programmes (for example in software engineering, international business, geospatial sciences, and postgraduate STEM/social sciences). Check the exact teaching language per major on admission.whu.edu.cn.',
      },
      {
        headingEn: 'Academic eligibility, CSCA/entrance checks, and HSK vs IELTS/TOEFL',
        bodyEn:
          'Non-Chinese passport holders meeting WHU’s age, health, and prior-diploma criteria submit language certificates matched to their track: Chinese-medium degrees require official **HSK** bands (commonly HSK 4–5 depending on discipline and entry/graduation rules), whereas English-medium degrees require official **IELTS Academic** or **TOEFL iBT** scores unless exempt.\n\nUndergraduate applicants to Chinese universities from the 2026/2027 cycle should also verify applicable CSCA academic test requirements alongside WHU’s interview/academic review on admission.whu.edu.cn.',
      },
      {
        headingEn: 'Applying directly on admission.whu.edu.cn',
        bodyEn:
          'Candidates file directly on Wuhan University’s online international application portal (**admission.whu.edu.cn**), uploading notarised diplomas and transcripts, passport bio-pages, language score reports, a study/research plan, two professor recommendation letters (for MSc/PhD), the Foreigner Physical Examination Form, and a valid certificate of non-criminal record.\n\nShortlisted faculties conduct online academic interviews or supervisor assessments before final Admission Notices issue; never pay third-party agents claiming guaranteed WHU seats.',
      },
      {
        headingEn: 'CSC Type A/B, Wuhan University scholarships, and RMB tuition schedules',
        bodyEn:
          'WHU publishes annual RMB tuition and campus-dormitory rates by discipline on admission.whu.edu.cn and participates in Chinese Government Scholarship routes (administered via China Scholarship Council) as well as Wuhan University merit scholarships.\n\nScholarship windows close months earlier than self-financed deadlines — verify exact annual closing dates and stipend coverage on official WHU and CSC portals.',
      },
      {
        headingEn: 'China X1/X2 student visas and NMC precautions for clinical medicine',
        bodyEn:
          'Admitted degree students (>180 days) apply at a Chinese embassy/visa centre with WHU’s Admission Notice and JW201/JW202 form for an **X1 visa**, converting it into a Foreigner Residence Permit in Wuhan within 30 days of entry (short study <=180 days uses X2). This is general factual information, not immigration advice — verify current consular rules before travelling.\n\nIndian students considering clinical medicine (MBBS) in China must first qualify in NEET-UG and verify MOE English-taught clinical university lists, Chinese medical-licensing/HSK rules, and strict compliance with India’s NMC FMGL regulations on **nmc.org.in** prior to applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which academic fields is Wuhan University especially recognised for?',
        answerEn:
          'Wuhan University is internationally known for remote sensing, surveying/geomatics and GIS, hydraulic/water engineering, law, information management, economics, sciences, and medicine. Check English vs Chinese medium on admission.whu.edu.cn.',
      },
      {
        questionEn: 'Where do international students submit applications to Wuhan University?',
        answerEn:
          'Directly through WHU’s School of International Education online system at admission.whu.edu.cn — no intermediary agent is required.',
      },
      {
        questionEn: 'Does Wuhan University require HSK if my master’s or bachelor’s track is taught in English?',
        answerEn:
          'English-medium tracks require IELTS Academic or TOEFL iBT at entry rather than HSK (though basic Chinese classes or graduation HSK milestones may still form part of the degree curriculum — confirm on admission.whu.edu.cn).',
      },
      {
        questionEn: 'What must Indian applicants check before applying for MBBS at a Chinese university?',
        answerEn:
          'Qualifying in NEET-UG is mandatory, and you must verify directly on nmc.org.in how China’s MOE-approved English-medium clinical programmes, Chinese HSK/licensing rules, and internship requirements align with NMC’s FMGL regulations and FMGE/NExT screening.',
      },
    ],
  },

  'studying-engineering-and-computer-science-in-china': {
    descriptionEn:
      'Studying BEng, MSc, and PhD Engineering and Computer Science in China — Double First-Class STEM labs, English postgraduate vs Chinese undergraduate patterns, CSCA/HSK/IELTS rules, and campuschina.org checks.',
    sections: [
      {
        headingEn: 'STEM research universities and laboratory ecosystems across China',
        bodyEn:
          'Chinese public research universities — led by comprehensive STEM flagships such as Tsinghua University and Peking University alongside specialised institutes of technology in Beijing, Shanghai, Hangzhou, Harbin, Xi’an, Wuhan, and Shenzhen — enrol large international cohorts across computer science, AI, robotics, telecommunications, civil/high-speed rail, power systems, materials, and chemical engineering.\n\nUse China’s Ministry of Education pages (en.moe.gov.cn), Gov.cn’s Study in China service, and the China Scholarship Council directory (**campuschina.org**) to cross-check recognised public institutions.',
      },
      {
        headingEn: 'Language split: English-taught MSc/PhD labs vs Chinese-taught BEng cohorts',
        bodyEn:
          'Language availability in Chinese STEM faculties differs sharply by degree cycle. At two-to-three-year MSc and three-to-four-year PhD level, leading engineering and computer-science schools publish extensive **English-taught** graduate tracks (for example Tsinghua’s English-Taught Graduate Programs) where thesis supervision and seminars run in English.\n\nAt four-year undergraduate BEng level, mainstream engineering faculties teach primarily in Mandarin (requiring HSK 4–5+), with a smaller set of designated English-medium BEng tracks in software, civil, mechanical, or electronic engineering.',
        bullets: [
          'Chinese-medium BEng/MSc: requires official HSK score (level set per university)',
          'English-medium MSc/PhD & selected BEng: requires IELTS Academic or TOEFL iBT (plus basic Chinese graduation coursework)',
          'Verify each university’s current-year English-Taught Program catalogue directly on its .edu.cn site',
        ],
      },
      {
        headingEn: 'Direct .edu.cn portals, CSCA undergraduate testing, and supervisor pre-acceptance',
        bodyEn:
          'International applicants apply directly on each university’s International Student Office portal (.edu.cn) rather than sitting China’s domestic Gaokao, though from the 2026/2027 cycle international **bachelor’s** candidates must check China’s **CSCA** academic competency test rules alongside math/physics interviews.\n\nFor MSc and PhD computer-science or engineering entry, securing a provisional acceptance letter from a faculty lab supervisor — paired with transcripts, GitHub/project or publication summaries, two professor references, and IELTS/TOEFL or GRE scores — strengthens both admission and scholarship review.',
      },
      {
        headingEn: 'China Scholarship Council (CSC) Type A/B and municipal STEM awards',
        bodyEn:
          'Full and partial funding routes include the **Chinese Government Scholarship** via **campuschina.org** (Type A bilateral/embassy channel and Type B university-nominated graduate channel), municipal/provincial scholarships (such as Beijing or Shanghai Government Scholarships), and university tuition waivers.\n\nStipend levels and eligible majors change annually; consult campuschina.org and official .edu.cn financial-aid pages, and never pay fees to commercial websites mimicking CSC.',
      },
      {
        headingEn: 'Degree apostille, home-country engineering recognition, and X1 visas',
        bodyEn:
          'Before enrolling, confirm how an overseas BEng or MSc is recognised in the country where you intend to work (for example AIU equivalence or Washington Accord / statutory engineering council rules in your home jurisdiction), and plan around China’s X1 student visa and 30-day residence-permit conversion upon arrival.\n\nThis is general factual guidance, not legal or immigration advice; rules change frequently — verify every admission, scholarship, and visa requirement on official .edu.cn and Chinese government websites before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Are Computer Science and AI degrees in China taught in English?',
        answerEn:
          'Many Chinese research universities offer full English-taught MSc and PhD degrees in Computer Science, Software Engineering, and AI, plus selected English-medium BEng tracks, while most undergraduate engineering classes remain in Mandarin. Check each .edu.cn catalogue.',
      },
      {
        questionEn: 'Do international STEM master’s applicants need a supervisor letter in China?',
        answerEn:
          'Many Chinese engineering and CS graduate schools either require or strongly recommend a Pre-Admission / Supervisor Acceptance Letter from a faculty member, especially when applying for CSC Type B funding. Verify per school.',
      },
      {
        questionEn: 'Where do I verify official Chinese Government Scholarship (CSC) rules?',
        answerEn:
          'Exclusively on China Scholarship Council’s official portal at campuschina.org and the admitting university’s official .edu.cn international admissions website.',
      },
      {
        questionEn: 'Are Chinese engineering degrees covered by international accreditation?',
        answerEn:
          'China’s CAST is a Washington Accord signatory for accredited domestic engineering programmes, though English-taught international tracks may carry separate accreditation status — confirm accredited status on the university’s official page and check your home country’s recognition body.',
      },
    ],
  },

  'chiang-mai-university-international-programs-admission-guide': {
    descriptionEn:
      'Applying to Chiang Mai University (CMU) English-taught international programmes in northern Thailand — Registration Office CMU-IPAS rounds, graduate tracks, Suthep campus life, and Non-Immigrant ED visas.',
    sections: [
      {
        headingEn: 'Northern Thailand’s public research flagship at the foot of Doi Suthep',
        bodyEn:
          'Chiang Mai University (CMU, cmu.ac.th), founded as Thailand’s first provincial public research university in Chiang Mai, runs English-taught **International Programs** across faculties including Engineering, Economics, Humanities, Social Sciences, Nursing, Digital Innovation/CAMT, Science, and Agriculture.\n\nInternational student support is coordinated by CMU’s International Relations Division (**ird.oou.cmu.ac.th/interstudent/**) alongside the Registration Office (**reg.cmu.ac.th**). Always verify active English-medium majors on CMU’s official admission portal before applying.',
      },
      {
        headingEn: 'CMU-IPAS undergraduate rounds vs Graduate School admissions',
        bodyEn:
          'Foreign and international-track undergraduate candidates apply centrally through the **CMU International Program Admission System (CMU-IPAS, admission.reg.cmu.ac.th/ipas/)**, which groups admissions into published IPAS rounds across the year. Master’s and PhD applicants apply through CMU’s Graduate School portal in coordination with the hosting department.\n\nWithin CMU-IPAS, each participating faculty specifies which rounds it opens to overseas passport holders and whether online interviews or math/aptitude tests follow document screening.',
      },
      {
        headingEn: 'High-school equivalency, IELTS/TOEFL scores, and CMU-IPAS checklists',
        bodyEn:
          'CMU-IPAS undergraduate applicants submit upper-secondary graduation certificates/transcripts (equivalent to Mattayom 6 / Grade 12 under Thai criteria, with GED/IGCSE+A-Level/IB equivalency rules stated per faculty), passport bio-pages, and official English scores.\n\nAccepted English tests and minimum bands (commonly IELTS Academic, TOEFL iBT, or CMU-eTEGS where offered) vary between engineering, economics, nursing, and digital media — read the exact PDF announcement for your IPAS round on admission.reg.cmu.ac.th/ipas/.',
        bullets: [
          'Grade 12 / Mattayom 6 equivalent transcripts (check faculty rules on GED, IB, A-Levels, or national boards)',
          'Official IELTS Academic, TOEFL iBT, or faculty-accepted English test report within validity',
          'Valid passport, digital photograph, and faculty-specific portfolio or statement of purpose',
          'Online interview or subject test if scheduled by the CMU faculty',
        ],
      },
      {
        headingEn: 'Thai academic-year calendar and IPAS round planning',
        bodyEn:
          'CMU’s international academic calendar typically starts Semester 1 around June–August and Semester 2 around November–January (verify exact Registration Office dates on reg.cmu.ac.th/webreg/en/). CMU-IPAS opens multiple numbered admission rounds starting months ahead of Semester 1.\n\nOverseas applicants needing visa sponsorship should apply in earlier IPAS rounds so offer acceptance, tuition confirmation, and Thai e-Visa processing finish before orientation.',
      },
      {
        headingEn: 'Living and studying in Chiang Mai vs central Bangkok',
        bodyEn:
          'CMU’s leafy main Suan Sak campus sits minutes from Nimmanhaemin and Chiang Mai’s old city rather than inside Bangkok’s high-rise rail core. Day-to-day student transport relies on electric campus shuttles, red songthaews, and light motorbike/car transit rather than metro lines, and faculties emphasise environmental, agricultural, health, digital, and ASEAN regional studies.\n\nCompare official THB semester tuition and housing options directly on CMU’s official pages rather than relying on informal cost blogs.',
      },
      {
        headingEn: 'Non-Immigrant "ED" / "ED Plus" student visas and 90-day reporting',
        bodyEn:
          'Once you accept a CMU offer and enrol, CMU’s International Relations Division issues official university supporting letters used to apply for Thailand’s **Non-Immigrant "ED" (Education)** or eligible **"ED Plus"** degree-student visa via the official Royal Thai e-Visa portal, followed by Thai Immigration extension and mandatory 90-day address reporting in Chiang Mai.\n\nThis is general factual information, not immigration advice. Thai visa categories and financial documents change frequently — verify current rules with your Royal Thai Embassy/Consulate and CMU’s IRD office before travelling.',
      },
    ],
    faqs: [
      {
        questionEn: 'What is CMU-IPAS at Chiang Mai University?',
        answerEn:
          'CMU-IPAS (admission.reg.cmu.ac.th/ipas/) is Chiang Mai University’s official Registration Office portal for undergraduate admission into CMU’s English-taught International Programs across multiple annual rounds.',
      },
      {
        questionEn: 'Are all courses at Chiang Mai University taught in English?',
        answerEn:
          'Only programmes designated under CMU’s International Programs (and English-medium graduate degrees) are taught in English; mainstream CMU tracks teach in Thai. Confirm your exact major on admission.reg.cmu.ac.th/ipas/.',
      },
      {
        questionEn: 'Which English tests are accepted for CMU international undergraduate entry?',
        answerEn:
          'Participating CMU faculties commonly accept IELTS Academic and TOEFL iBT (plus other tests named in each IPAS announcement, such as Duolingo or CMU-eTEGS on specified majors). Check the round announcement PDF for exact minimums.',
      },
      {
        questionEn: 'When should overseas students apply in CMU-IPAS?',
        answerEn:
          'Target the earlier CMU-IPAS rounds ahead of Semester 1 so there is sufficient time after admission to obtain CMU visa letters and process a Thai Non-Immigrant ED / ED Plus e-Visa.',
      },
      {
        questionEn: 'Can an agent guarantee a seat in CMU-IPAS?',
        answerEn:
          'No — CMU faculties review academic transcripts, English scores, and interviews directly through CMU-IPAS; never pay anyone claiming guaranteed admission.',
      },
    ],
  },

  'studying-pharmacy-across-asia': {
    descriptionEn:
      'Studying B.Pharm, 6-year Pharm.D, and MSc/PhD Pharmaceutical Sciences across Singapore, Malaysia, South Korea, Japan, and Taiwan — clinical language rules and Pharmacy Council of India (PCI) registration.',
    sections: [
      {
        headingEn: 'Four-year B.Pharm, six-year clinical Pharm.D, and pharmaceutical R&D degrees',
        bodyEn:
          'Higher education in pharmacy across Asia divides into two distinct pathways: **licensure-oriented professional degrees** — four-year Bachelor of Pharmacy (B.Pharm / BSc Pharmacy Honours, as in Singapore and Malaysia) or six-year clinical pharmacy / Pharm.D tracks (as in Japan, South Korea, Thailand, and Taiwan) — and **research-focused degrees** (BSc/MSc/PhD in Pharmaceutical Sciences, Pharmacology, Medicinal Chemistry, or Biopharmaceutics) aimed at formulation R&D and regulatory science rather than retail/hospital dispensing.\n\nThis guide covers academic pathways and statutory registration facts only, never medication or clinical advice.',
      },
      {
        headingEn: 'English-taught Singapore/Malaysia degrees vs local-language clinical tracks',
        bodyEn:
          'Because licensed pharmacists counsel local patients and read national prescription regulations, undergraduate clinical pharmacy in Japan, South Korea, and Taiwan is taught primarily in Japanese, Korean, or Mandarin and tied to national pharmacist board exams.\n\nFull English-medium undergraduate pharmacy is concentrated in Singapore (such as NUS Pharmacy) and Malaysian public/private faculties (check Education Malaysia Global Services, educationmalaysia.gov.my), whereas English-taught MSc and PhD pharmaceutical-science laboratories are widely open across Korea (studyinkorea.go.kr), Japan, Singapore, Taiwan, and Hong Kong.',
      },
      {
        headingEn: 'Chemistry/Biology prerequisites and IELTS/TOEFL entry standards',
        bodyEn:
          'Undergraduate pharmacy admissions require strong upper-secondary **Chemistry** and **Biology** (frequently alongside Mathematics) plus competitive interviews or aptitude assessments at selective schools. Postgraduate pharmaceutical-sciences entry requires a B.Pharm, chemistry, or life-sciences bachelor’s degree.\n\nEnglish-medium faculties require IELTS Academic or TOEFL iBT scores meeting clinical or graduate thresholds; verify exact subject and band minimums on each university’s official admissions page.',
      },
      {
        headingEn: 'India-side statutory check: Pharmacy Council of India (PCI) Section 14 approval',
        bodyEn:
          'Indian students who plan to practise as a **registered pharmacist** in India (hospital/community dispensing, drug-control roles, or statutory manufacturing supervision) must check **Pharmacy Council of India (PCI, pci.gov.in)** rules before enrolling abroad. Under the Pharmacy Act, 1948, foreign pharmacy qualifications are eligible for Indian pharmacist registration only when specifically approved by PCI.\n\nBecause an overseas B.Pharm or Pharm.D that is not approved under the Pharmacy Act will not automatically grant State Pharmacy Council registration in India (even if valid for industry R&D or postgraduate study), verify current foreign-qualification rules directly on **pci.gov.in** prior to applying.',
      },
      {
        headingEn: 'Tuition verification, student passes, and licensure cautions',
        bodyEn:
          'Laboratory-intensive pharmacy fees, pre-registration hospital training (such as pre-registration pharmacist training rules for non-citizens in Singapore or Malaysia), and student-visa rules vary by country. Confirm year-stamped tuition on official university sites and student-pass requirements on official government portals (such as educationmalaysia.gov.my or studyinkorea.go.kr). Rules change frequently — verify on official sources before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does any foreign B.Pharm or Pharm.D automatically register with the Pharmacy Council of India?',
        answerEn:
          'No — under the Pharmacy Act, 1948, a foreign pharmacy qualification permits registration as a pharmacist in India only if approved by the Pharmacy Council of India (pci.gov.in). Always verify current PCI rules before enrolling abroad.',
      },
      {
        questionEn: 'Where in Asia are undergraduate pharmacy degrees taught fully in English?',
        answerEn:
          'Primarily in Singapore and Malaysia (plus selected international tracks), whereas undergraduate clinical pharmacy in Japan, South Korea, and Taiwan generally requires high local-language fluency. Postgraduate MSc/PhD pharmaceutical sciences are widely available in English across the region.',
      },
      {
        questionEn: 'How does BSc/MSc Pharmaceutical Sciences differ from B.Pharm?',
        answerEn:
          'Pharmaceutical Sciences focuses on drug discovery, formulation, pharmacokinetics, and biotech R&D without licensing retail/hospital dispensing, whereas B.Pharm / Pharm.D is structured around statutory clinical pharmacist licensure.',
      },
      {
        questionEn: 'Is NEET-UG mandatory to study pharmacy abroad?',
        answerEn:
          'NEET-UG governs medicine/dentistry/veterinary statutory routes under NMC/DCI/VCI rather than PCI pharmacy; however, Indian pharmacist registration still depends strictly on PCI approval under the Pharmacy Act, 1948 (pci.gov.in).',
      },
    ],
  },

  'studying-mechanical-engineering-across-asia': {
    descriptionEn:
      'BEng, MSc, and PhD Mechanical Engineering across Singapore, Japan, South Korea, Taiwan, and China — robotics, semiconductor-equipment, thermofluids, and aerospace labs, Washington Accord boards, and entry rules.',
    sections: [
      {
        headingEn: 'Precision machinery, robotics, and semiconductor-equipment ecosystems',
        bodyEn:
          'Mechanical engineering across East and Southeast Asia sits directly beside global supply chains in industrial robotics, EV powertrains, semiconductor wafer-handling machinery, marine propulsion, and aerospace structures. University departments — such as NTU Singapore’s School of Mechanical and Aerospace Engineering (ntu.edu.sg/mae/) and NUS Mechanical Engineering (cde.nus.edu.sg/me/) — pair classical solid/fluid mechanics with cleanroom micro-fabrication and autonomous systems.\n\nMatching your application to a department’s laboratory focus matters far more than generic country labels.',
      },
      {
        headingEn: 'Regional engineering hubs across Singapore, Japan, Korea, Taiwan, and China',
        bodyEn:
          'In **Singapore**, NUS and NTU teach undergraduate and graduate mechanical engineering entirely in English with integrated industrial attachment terms. **Japan** (studyinjapan.go.jp) and **South Korea** (studyinkorea.go.kr) anchor humanoid/industrial robotics, precision Tribology, and automotive systems across national universities and KAIST. **Taiwan** specialises in CNC machine tools, thermal packaging for semiconductors, and mechatronics, while **China**, **Hong Kong**, **Malaysia**, and **Thailand** run large-scale manufacturing, rail, and thermal-energy faculties.',
        bullets: [
          'Singapore (NUS, NTU) — full English-medium BEng/MSc/PhD in robotics, aerospace, and advanced manufacturing',
          'Japan & South Korea — robotics, automotive powertrains, and precision mechatronics (wide English MSc/PhD)',
          'Taiwan — semiconductor thermal/mechanical packaging and CNC precision machinery',
          'China, Hong Kong & Malaysia — large manufacturing, energy, and Washington-Accord engineering faculties',
        ],
      },
      {
        headingEn: 'Core mechanical sub-disciplines and capstone labs',
        bodyEn:
          'Most four-year BEng and two-year MSc mechanical curricula branch after foundational statics, dynamics, thermodynamics, fluid mechanics, and CAD/FEA into specialised laboratory streams.\n\nInspect each school’s final-year design project and research-centre roster on its official website before choosing.',
        bullets: [
          'Robotics, mechatronics, control theory, and autonomous actuators',
          'Thermofluids, heat transfer, HVAC, battery thermal management, and clean combustion',
          'Additive manufacturing, CNC precision machining, CAD/CAM, and digital twins',
          'Solid mechanics, composite aerospace structures, vibrations, and tribology',
        ],
      },
      {
        headingEn: 'Calculus/Physics entry standards and English vs local instruction',
        bodyEn:
          'Singapore, Hong Kong, Malaysia, and international colleges in Thailand/Korea (such as KAIST) offer full English-medium BEng Mechanical Engineering, whereas national undergraduate faculties in Japan, Korea, Taiwan, and China frequently teach in the local language while offering wide **English-taught MSc and PhD** tracks.\n\nUndergraduate admission requires strong Calculus/Further Mathematics and Physics plus IELTS Academic or TOEFL iBT (and SAT/AP where applicable); graduate tracks require a mechanical/allied BEng, transcripts, IELTS/TOEFL, and GRE or supervisor pre-approval depending on the school.',
      },
      {
        headingEn: 'Washington Accord engineering accreditation across Asian boards',
        bodyEn:
          'If chartered/professional engineer (PE/CEng) mobility matters to you, check whether the specific BEng track is accredited by the jurisdiction’s **Washington Accord** signatory body — such as Singapore’s EAB (IES), Japan’s JABEE, Korea’s ABEEK, Taiwan’s IEET, Hong Kong’s HKIE, Malaysia’s BEM/EAC, or China’s CAST.\n\nProfessional licensure after graduation involves separate post-degree work experience and national board exams; verify accreditation per programme code on official sites.',
      },
      {
        headingEn: 'R&D, manufacturing, and cross-disciplinary engineering roles',
        bodyEn:
          'Mechanical engineering graduates work across robotics integration, semiconductor equipment design, aerospace maintenance/structures, automotive/EV thermal systems, energy utilities, and computational CAE simulation. We publish no salary claims or placement guarantees — outcomes depend on technical skills, internships, local language ability, and work-visa sponsorship rules.',
      },
      {
        headingEn: 'Shortlisting labs and verifying official deadlines and visas',
        bodyEn:
          'Shortlist departments by track and accreditation, read official tuition and scholarship pages (such as MOE Tuition Grant rules in Singapore, MEXT in Japan, or GKS in Korea), and submit directly through university portals. Student-visa and post-study work rules change frequently — verify current requirements on official government portals (such as studyinjapan.go.jp and studyinkorea.go.kr) before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Where in Asia can I study an undergraduate BEng in Mechanical Engineering entirely in English?',
        answerEn:
          'NUS and NTU in Singapore, Hong Kong universities, Malaysian universities, international engineering schools in Thailand (such as Chula ISE), KAIST in Korea, and selected English-track programmes in Japan (G30/international tracks) and China teach BEng courses in English. Always verify per course page.',
      },
      {
        questionEn: 'Why check Washington Accord accreditation (EAB, JABEE, ABEEK, HKIE, IEET, BEM)?',
        answerEn:
          'Graduating from a Washington Accord-accredited four-year BEng streamlines academic-credential recognition toward professional engineer registration across fellow Accord countries. Check the exact degree’s accreditation status officially.',
      },
      {
        questionEn: 'Which school subjects are essential for undergraduate Mechanical Engineering?',
        answerEn:
          'Higher-level Mathematics (especially calculus and vectors) and Physics are mandatory across nearly all Asian mechanical engineering faculties; some also consider Chemistry or Further Mathematics.',
      },
      {
        questionEn: 'Do Asian MSc/PhD Mechanical Engineering programmes require the GRE?',
        answerEn:
          'Selected graduate schools in Singapore and Hong Kong require or recommend GRE General scores alongside IELTS/TOEFL, while Japanese and Korean labs emphasise prior research fit and professor pre-acceptance. Confirm on the department’s official site.',
      },
      {
        questionEn: 'Does studying mechanical engineering in Asia guarantee a local work visa?',
        answerEn:
          'No — post-graduation employment visas depend on securing a qualifying employer offer and meeting national immigration rules, which change periodically.',
      },
    ],
  },

  'chulalongkorn-university-admission-guide': {
    descriptionEn:
      'Applying to Chulalongkorn University (Chula) in Pathum Wan, Bangkok — BALAC, CBS BBA, EBA, and ISE faculty-run English international rounds, SAT/IELTS thresholds, and Thai Non-Immigrant ED / ED Plus e-Visas.',
    sections: [
      {
        headingEn: 'Faculty-run English "International Programs" at Chula in central Bangkok',
        bodyEn:
          'Chulalongkorn University (**chula.ac.th**), Thailand’s oldest public research university situated at Pathum Wan / Siam in central Bangkok, delivers a distinct portfolio of four-year bachelor’s and postgraduate degrees taught 100% in English alongside its Thai-medium faculties.\n\nEstablished undergraduate international programmes include **BALAC** (BA in Language and Culture, arts.chula.ac.th), **BBA International Program** (Chulalongkorn Business School), **EBA** (BA in Economics), **BSAC** (Applied Chemistry), **BBTech** (Biotechnology), **COMMDE / JIPP**, and BEng majors inside the **International School of Engineering (ISE)** such as Nano, Aero, Automotive, Information & Communication, and Robotics/AI. Check Chula’s official International Programs directory for the current cycle’s full list.',
      },
      {
        headingEn: 'Decentralised Non-Resident / International rounds (outside Thai TCAS)',
        bodyEn:
          'Unlike Thai domestic school-leavers competing in Thailand’s central TCAS clearinghouse, foreign nationals holding non-Thai passports apply **directly to each Chula international programme or faculty** during its dedicated International / Non-Thai Applicant Admission Round (typically opening between November and March for the August Semester 1 intake).\n\nBecause ISE, BBA, EBA, and BALAC each operate separate online portals, rubrics, and seat caps, read the target programme’s official admission announcement PDF on chula.ac.th.',
      },
      {
        headingEn: 'IELTS/TOEFL English proof paired with SAT / math-science aptitude scores',
        bodyEn:
          'Nearly all Chula undergraduate international programmes evaluate two testing pillars: **English proficiency** (commonly IELTS Academic or TOEFL iBT, or CU-TEP where accepted) AND **quantitative/aptitude readiness** — such as official **SAT** (Math + Reading/Writing), ACT, IB/A-Level subject scores, or CU-AAT/CU-ATS science tests for ISE and BSAC.\n\nMinimum score cut-offs, superscore policies, and interview weights change every academic year — confirm exact thresholds on the individual programme’s chula.ac.th website before booking test dates.',
      },
      {
        headingEn: 'Core Chula international application dossier',
        bodyEn:
          'Prepare certified scans early, as Chula faculties enforce strict single-window upload deadlines and verify high-school equivalency (Mathayom 6 equivalent under Thai Ministry of Higher Education rules) prior to enrolment.',
        bullets: [
          'Valid non-Thai passport bio-page and secondary-school transcripts / graduation certificate (or predicted grades)',
          'High-school equivalency certificate (HSCES) where required for foreign curricula such as IGCSE/A-Level, IB, or GED',
          'Official IELTS Academic / TOEFL iBT report and required SAT / ACT / A-Level / IB subject scores',
          'Statement of purpose, academic recommendation letters, or design portfolio (programme-dependent)',
          'Programme-specific online application form and THB application-fee receipt',
        ],
      },
      {
        headingEn: 'Application-to-enrolment sequence and Thai Non-Immigrant ED / ED Plus e-Visa',
        bodyEn:
          'Shortlisted candidates sit online interviews before conditional offers and enrolment-confirmation deposits fall due. Admitted degree students then obtain official Chula supporting letters to apply online via the **Royal Thai e-Visa portal (thaievisa.go.th)** for Thailand’s **Non-Immigrant "ED"** visa or — for eligible bachelor’s-and-above students under Thai MFA rules — the **Non-Immigrant "ED Plus"** visa.\n\nThis is general factual information, not immigration advice. Visa categories, embassy jurisdictions (such as newdelhi.thaiembassy.org), and extension rules change frequently — verify current requirements on thaievisa.go.th before applying.',
        bullets: [
          'Download the exact Non-Thai / International Applicant Announcement PDF from the Chula faculty site',
          'Transmit official IELTS/TOEFL and SAT/subject scores within the published round window',
          'Complete the faculty online interview and confirm your seat by the deposit deadline',
          'Apply on thaievisa.go.th for the Non-Immigrant ED or ED Plus student visa using Chula’s official letter',
        ],
      },
      {
        headingEn: 'Verifying THB semester fees, ASEAN/non-ASEAN scholarships, and scam warnings',
        bodyEn:
          'Chula international programmes charge a Thai-baht (THB) international programme fee alongside standard university tuition, while offering competitive Chula / ASEAN & Non-ASEAN scholarships on official university pages.\n\nConfirm all THB fee schedules directly on chula.ac.th, and reject any third party promising "guaranteed admission" to Chulalongkorn for a fee.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do foreign applicants apply to Chulalongkorn through TCAS or directly to the programme?',
        answerEn:
          'Non-Thai international applicants normally apply directly to the individual Chula international programme (such as ISE, BBA, EBA, or BALAC) during its dedicated International Applicant round rather than through Thai domestic TCAS. Check chula.ac.th.',
      },
      {
        questionEn: 'Do Chula international programmes require the SAT as well as IELTS/TOEFL?',
        answerEn:
          'Many Chula undergraduate international programmes (including ISE engineering, BBA, and EBA) evaluate SAT, ACT, IB, or A-Level math/aptitude scores alongside IELTS Academic or TOEFL iBT. Verify the exact combination on the programme’s official page.',
      },
      {
        questionEn: 'What is Thailand’s Non-Immigrant "ED Plus" visa mentioned in MFA guidance?',
        answerEn:
          'Alongside the standard Non-Immigrant "ED" visa, Thailand’s Ministry of Foreign Affairs introduced the Non-Immigrant "ED Plus" category for international students enrolled at bachelor’s degree level or above in Thai universities. Confirm current eligibility on thaievisa.go.th and with Chula.',
      },
      {
        questionEn: 'Where is Chulalongkorn University’s campus located?',
        answerEn:
          'Chula’s main campus sits in Pathum Wan / Samyan in central Bangkok, directly linked to BTS Siam/National Stadium and MRT Sam Yan stations.',
      },
      {
        questionEn: 'Does meeting minimum IELTS and SAT scores guarantee a Chula offer?',
        answerEn:
          'No — published scores are eligibility floors; seats in programmes like BBA, ISE, and BALAC are awarded competitively after holistic review and interviews.',
      },
    ],
  },

  'national-university-of-singapore-admission-guide': {
    descriptionEn:
      'Undergraduate admission to the National University of Singapore (NUS) at Kent Ridge — OAM international-qualification portals, CHS/Computing/CDE/Law/Medicine selection, MOE Tuition Grant bond, and ICA Student’s Pass.',
    sections: [
      {
        headingEn: 'Kent Ridge’s multidisciplinary colleges and NUS Office of Admissions (OAM)',
        bodyEn:
          'The National University of Singapore (**nus.edu.sg/oam**), centred at Kent Ridge (with Bukit Timah for Law), organises undergraduate degrees across the College of Humanities and Sciences (CHS), School of Computing, College of Design and Engineering (CDE), NUS Business School, Yong Loo Lin School of Medicine, Faculty of Dentistry, Faculty of Law, and the residential interdisciplinary **NUS College**.\n\nAll international undergraduate applications run through a single online NUS Office of Admissions (**OAM**) portal grouped by the Secondary Qualification you hold — never through an external clearinghouse.',
      },
      {
        headingEn: 'Direct-honours colleges vs interview-gated Medicine, Dentistry, and Law',
        bodyEn:
          'Most NUS majors admit into flexible four-year direct Honours structures (such as common-curriculum entry in CHS or CDE), whereas **Medicine, Dentistry, Law, Nursing, Architecture, Industrial Design, and Music** enforce strict aptitude tests, portfolios, or multi-station interviews and restrict which preference rank you must list them at on your OAM form.\n\nRead OAM’s subject-prerequisite table (especially H2/HL/Class XII Calculus & Sciences for Computing and Engineering) on nus.edu.sg/oam before ranking your choices.',
        bullets: [
          'School of Computing & College of Design and Engineering (rigorous calculus/science prerequisites)',
          'College of Humanities and Sciences (CHS) & NUS Business School',
          'Interview/test-gated professional faculties: Medicine, Dentistry, Law, Architecture, Nursing',
          'NUS College — optional interdisciplinary residential honours experience paired with a home major',
        ],
      },
      {
        headingEn: 'Qualification-specific OAM rules (IB, A-Levels, CBSE/ISC, US High School + AP)',
        bodyEn:
          'NUS OAM publishes dedicated requirement pages under **International Qualifications for Foreigners** (`nus.edu.sg/oam/admissions/international-qualifications-for-foreigners`) for IB Diploma, International/UK A-Levels, Indian Standard XII (CBSE, ISC, and state boards), US High School Diploma (where AP Calculus/science exams and SAT/ACT rules apply), and European/Asian national diplomas.\n\nWhere OAM requires additional English proof or standardised testing for your specific board, IELTS Academic, TOEFL iBT, C1 Advanced, or SAT/AP thresholds are specified on your qualification’s OAM page. NUS uses competitive cohort selection rather than fixed guaranteed cut-offs.',
      },
      {
        headingEn: 'Annual OAM application calendar and Mandatory Aptitude-Based Admissions (ABA)',
        bodyEn:
          'NUS OAM opens international undergraduate windows on fixed dates partitioned by qualification release schedules (typically late autumn through February/March, with actual Year 12 board scores uploaded within days of release for boards like CBSE/ISC).\n\nApplicants complete NUS’s short **Aptitude-Based Admissions (ABA)** personal-insight questions and achievement entries inside the single OAM form alongside transcripts and referee details; verify exact closing dates for your board on nus.edu.sg/oam.',
      },
      {
        headingEn: 'MOE Tuition Grant three-year work bond and ICA Student’s Pass (SOLAR)',
        bodyEn:
          'NUS undergraduate tuition is published in Singapore dollars (SGD) across subsidised and non-subsidised columns. International undergraduates who opt in and receive the Singapore **Ministry of Education (MOE) Tuition Grant** (`moe.gov.sg/financial-matters/tuition-grant-scheme`) pay reduced subsidised tuition in exchange for a contractual **three-year bond** to work for a Singapore-based entity after graduation (Medicine/Dentistry carry longer statutory service bonds).\n\nAfter accepting an NUS offer, international students complete registration via Singapore’s **Immigration & Checkpoints Authority (ICA, ica.gov.sg)** SOLAR system to obtain an In-Principle Approval and **Student’s Pass**. This is general factual information, not financial or immigration advice; verify current grant, fee, and visa rules on nus.edu.sg/oam, moe.gov.sg, and ica.gov.sg.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why are NUS application deadlines different for IB, A-Levels, and Indian Standard XII?',
        answerEn:
          'NUS OAM groups application opening/closing dates and document upload deadlines around each exam board’s official result-release calendar on nus.edu.sg/oam/admissions/international-qualifications-for-foreigners.',
      },
      {
        questionEn: 'What is the Singapore MOE Tuition Grant bond for international NUS students?',
        answerEn:
          'International undergraduates who take the MOE Tuition Grant receive substantial tuition subsidy and sign a legal agreement to work in Singapore-based entities for three years upon graduation (longer for Medicine/Dentistry). Verify current rules on moe.gov.sg.',
      },
      {
        questionEn: 'Do Indian CBSE/ISC or IB applicants always need IELTS/TOEFL for NUS?',
        answerEn:
          'It depends on your exact school board and English subject grade: OAM’s qualification-specific page states when board English satisfies NUS requirements versus when IELTS, TOEFL, or SAT/AP scores are required.',
      },
      {
        questionEn: 'Can international students apply to Medicine or Law at NUS?',
        answerEn:
          'International seats in Medicine, Dentistry, and Law are extremely limited, require top-preference ranking on the OAM form plus in-person/shortlisted tests and interviews, and carry specific service/regulatory rules. Check nus.edu.sg/oam.',
      },
      {
        questionEn: 'How is the Singapore Student’s Pass obtained after an NUS offer?',
        answerEn:
          'NUS registers admitted foreign students on ICA’s SOLAR portal so you can submit eForm 16 and obtain In-Principle Approval and your final Student’s Pass from ica.gov.sg.',
      },
    ],
  },

  'mbbs-in-china-and-philippines-for-indian-students': {
    descriptionEn:
      'Structural comparison of Clinical Medicine (MBBS) in China vs BS + NMAT + 4-year MD in the Philippines for Indian students — CHED vs Chinese MOE rules, HSK vs English rotations, and NMC FMGL compliance.',
    sections: [
      {
        headingEn: 'Why China and the Philippines represent two fundamentally different medical models',
        bodyEn:
          'Indian students comparing China and the Philippines are comparing two completely different degree architectures rather than minor cost variations: China runs a **single-entry integrated undergraduate Clinical Medicine (MBBS)** degree at MOE-designated public universities, whereas the Philippines uses a **North American two-degree sequence** (a pre-medical Bachelor of Science followed through NMAT by a four-year Doctor of Medicine, MD, regulated by CHED at ched.gov.ph).\n\nBecause India’s National Medical Commission evaluates every foreign medical graduate against uniform statutory rules regardless of country, mapping each structure against **nmc.org.in** must come before comparing tuition or living costs.',
      },
      {
        headingEn: 'Non-negotiable Indian statutory rules (NEET-UG, NMC FMGL, and FMGE/NExT)',
        bodyEn:
          'Whichever country you examine, Indian citizens and OCIs planning to practise in India must: (1) qualify in **NTA NEET-UG** (`neet.nta.nic.in`) *prior* to admission into the primary medical qualification; (2) satisfy every clause of NMC’s **Foreign Medical Graduate Licentiate (FMGL) Regulations 2021** (`nmc.org.in`) — minimum 54 months of medical study, a 12-month clerkship/internship in the same foreign institution, English-medium delivery, and legal eligibility to register/practise medicine in that foreign country; and (3) pass **NBEMS’s FMGE / NExT** (`natboard.edu.in`) plus a further 12-month Indian internship.\n\nRead NMC’s country-specific public notices on nmc.org.in — especially NMC’s advisories regarding pre-medical BS courses in the Philippines and bilingual/licensing rules in China — before paying any fee.',
        bullets: [
          'Valid NEET-UG scorecard mandatory prior to starting the primary medical qualification (MD/MBBS)',
          'NMC FMGL 2021: >=54 months medical curriculum + 12-month same-institution clerkship + local licence eligibility',
          'Post-return NBEMS FMGE / NExT pass + 12-month Indian hospital internship required for State Medical Council registration',
        ],
      },
      {
        headingEn: 'Degree architecture: Chinese MOE 6-year MBBS vs Philippine BS + NMAT + 4-year MD',
        bodyEn:
          'In **China**, only universities specifically authorised on China’s Ministry of Education annual English-medium Clinical Medicine list may admit international MBBS cohorts (commonly five years of medical coursework plus a one-year hospital internship).\n\nIn the **Philippines** (`ched.gov.ph`), direct entry from Class 12 into the four-year MD does not exist: candidates must hold an accepted four-year bachelor’s degree (or pre-med BSc — note that NMC issued specific advisories clarifying that pre-medical BS coursework does not count toward the 54-month medical curriculum and checking when NEET validity applies) and sit the Philippines’ **National Medical Admission Test (NMAT)** to enter the four-year MD + clerkship.',
      },
      {
        headingEn: 'Bedside clinical language (HSK Mandarin vs English/Tagalog) and local licensing',
        bodyEn:
          'Hospital bedside communication and host-country licensing eligibility differ sharply between the two routes. In China, even on MOE-approved English-medium MBBS tracks, students must pass **HSK** Mandarin benchmarks to communicate with patients during clinical hospital rotations, and you must verify how foreign graduates qualify for Chinese medical practitioner licensing under FMGL.\n\nIn the Philippines, medical textbooks and ward rounds run in English (with Tagalog/Visayan used informally by patients), while Indian applicants must verify **Philippine Physician Licensure Examination / reciprocity** eligibility rules for foreign nationals against NMC’s FMGL Clause 4(b) requirement.',
      },
      {
        headingEn: 'Comparing transparent university fee schedules and X1 vs 9(f) student visas',
        bodyEn:
          'Ignore bundled "package" brochures quoted in rupees: check official RMB tuition/hostel schedules on Chinese .edu.cn portals (paired with China’s X1 visa) versus official PHP semester fees at CHED-recognised Philippine medical schools (paired with the Philippines’ 9(f) student visa after CHED and Bureau of Immigration steps).\n\nThis is general factual information, not legal, medical, or immigration advice; verify current visa and regulatory rules on official government websites before acting.',
      },
      {
        headingEn: 'Red-flag claims to reject when shortlisting either country',
        bodyEn:
          'Treat any consultancy claiming "NMAT waiver", "BS credits counted inside MD duration", "bilingual Chinese MBBS approved by NMC", or "100% guaranteed NMC registration" as a serious compliance risk.\n\nDemand official written confirmation from the university and cross-check every clause directly against **nmc.org.in**, **ched.gov.ph**, and **natboard.edu.in**.',
        bullets: [
          'For China: enrol ONLY in universities on China MOE’s active English-medium MBBS list and check FMGL local-licensing rules',
          'For Philippines: check NMC advisories on BS pre-med vs 4-year MD duration and Philippine licensure reciprocity',
          'Verify institution-wise historical FMGE pass rates published officially by NBEMS / NMC',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why did NMC issue special advisories affecting the Philippines BS + MD route?',
        answerEn:
          'Because the Philippines separates pre-medical BS study from the four-year MD (entered via NMAT), NMC clarified that pre-med BS study does not count as primary medical training under FMGL 2021 and requires careful verification of MD duration, clerkship, and Philippine licensure eligibility on nmc.org.in.',
      },
      {
        questionEn: 'Can any Chinese university admit Indian students for English-taught MBBS?',
        answerEn:
          'No — only Chinese public medical faculties explicitly authorised for English-medium MBBS by China’s Ministry of Education for that academic year may teach clinical medicine in English, and students must still check NMC FMGL host-country licensing rules.',
      },
      {
        questionEn: 'Is NEET-UG mandatory before starting medical study in both China and the Philippines?',
        answerEn:
          'Yes — qualifying in NTA NEET-UG (neet.nta.nic.in) within its statutory validity window is compulsory for Indian citizens/OCIs pursuing primary medicine abroad.',
      },
      {
        questionEn: 'Do I need Mandarin (HSK) in China or NMAT in the Philippines?',
        answerEn:
          'Chinese English-medium MBBS schools require HSK Mandarin proficiency prior to clinical hospital internships, while Philippine medical colleges require sitting the NMAT alongside a bachelor’s degree to enter the MD.',
      },
      {
        questionEn: 'Where do I verify official FMGE pass rates by university and country?',
        answerEn:
          'NBEMS (natboard.edu.in) and NMC (nmc.org.in) publish official session-by-session, college-wise Foreign Medical Graduate Examination performance reports.',
      },
    ],
  },

  // ── India (7 guides) ──────────────────────────────────────────────────────
  'kcet-exam-guide': {
    descriptionEn:
      'Karnataka UGCET (KCET) conducted by KEA (cetonline.karnataka.gov.in/kea) — offline OMR 1st/2nd PUC papers, 50:50 PCM board-plus-CET engineering rank, Horanadu/Gadinadu clauses, and KEA option entry.',
    sections: [
      {
        headingEn: 'KEA’s Karnataka UGCET for B.E./B.Tech, B.Sc (Agri), B.Pharm, and Allied Health',
        bodyEn:
          'The Karnataka Common Entrance Test (**KCET / UGCET**), administered annually by the **Karnataka Examinations Authority (KEA, cetonline.karnataka.gov.in/kea)** in Bengaluru, determines merit ranks for Government-quota and KEA-allotted private/aided seats across Karnataka in B.E./B.Tech, B.Sc (Hons) Agriculture/Sericulture/Forestry, B.V.Sc & A.H., B.Pharm, Pharm-D, B.Sc Nursing, and BNYS.\n\nNote that MBBS/BDS/AYUSH seats use NEET-UG scores (counselling via KEA) and B.Arch uses NATA/JEE Paper 2 alongside KEA registration.',
      },
      {
        headingEn: 'KEA Eligibility Clauses (A to O), 2nd PUC subjects, and Horanadu/Gadinadu rules',
        bodyEn:
          'KEA classifies applicants under detailed statutory **Eligibility Clauses (Clauses A through O)** — covering candidates with at least seven years of study in Karnataka (including 1st or 2nd PUC / Std 10), Kannada-speaking **Horanadu** and **Gadinadu** border-area candidates (who sit KEA’s Kannada Language Test), children of defence/central-government personnel posted in Karnataka, and OCI/PIO rules per court/government orders.\n\nEngineering candidates must pass 2nd PUC / Class 12 with Physics and Mathematics plus Chemistry/Biotechnology/Biology/CS/Electronics. Read KEA’s current UGCET Information Bulletin on cetonline.karnataka.gov.in/kea to match your exact Clause code.',
        bullets: [
          '2nd PUC / Class 12 pass or appearing with PCM (for B.E./B.Tech) or PCB/PCMB (for Farm Science, BVSc, Nursing, Pharmacy)',
          'Document verification matched strictly to KEA Eligibility Clauses (7-year Karnataka study, Horanadu/Gadinadu, Defence, etc.)',
          'Kannada Language Test mandatory for Horanadu & Gadinadu Clause C/D applicants',
          'Verify current reservation, Hyderabad-Karnataka (371J), and SNQ tuition-waiver rules on KEA’s portal',
        ],
      },
      {
        headingEn: 'Offline OMR paper pattern on 1st & 2nd PUC NCERT syllabus',
        bodyEn:
          'Unlike computer-based state CETs, KCET is conducted in **offline pen-and-paper (OMR sheet)** mode across Physics, Chemistry, Mathematics, and Biology papers set from Karnataka’s 1st PUC and 2nd PUC Department of Pre-University Education (NCERT-aligned) syllabus (traditionally 60 multiple-choice questions per 80-minute subject paper with **no negative marking**, subject to each year’s KEA bulletin).\n\nDownload the current cycle’s official KEA syllabus and question-count notification before starting mock papers.',
      },
      {
        headingEn: '50:50 PUC + KCET rank calculation and SATS / KEA online option entry',
        bodyEn:
          'A signature feature of Karnataka engineering admissions is KEA’s **equal-weightage composite merit**: for B.E./B.Tech ranks, KEA normally combines **50% of 2nd PUC / Class 12 qualifying marks in PCM** with **50% of KCET PCM marks** (whereas B.V.Sc & A.H. uses KCET PCB marks alone, and Farm Sciences includes practical/qualifying weights per KEA rules).\n\nQualified candidates complete SATS/online document verification, receive a verification slip, and enter prioritised college-branch codes during KEA’s Mock, Round 1, Round 2, and Extended Round web-based option entry (including Supernumerary Quota, SNQ, low-income fee-waiver seats).',
      },
      {
        headingEn: 'Verifying current KEA schedules vs COMEDK UGET for non-Karnataka candidates',
        bodyEn:
          'All official UGCET dates, application fees, Clause-wise certificates, and seat matrices are published exclusively at **cetonline.karnataka.gov.in/kea**. Non-Karnataka candidates who do not satisfy any KEA Clause for government-quota engineering seats typically examine private-consortium routes such as COMEDK UGET or JEE Main; always confirm current Karnataka Government rules on KEA’s official website.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does KEA calculate the KCET engineering rank using Class 12 / 2nd PUC marks?',
        answerEn:
          'Under KEA’s standard B.E./B.Tech rule, engineering rank combines 50% of qualifying 2nd PUC / Class 12 aggregate marks in Physics, Chemistry, and Mathematics with 50% of KCET PCM marks. Confirm current-year rules for repeaters or other boards in the KEA UGCET brochure.',
      },
      {
        questionEn: 'Is KCET conducted on computer or OMR sheets, and is there negative marking?',
        answerEn:
          'KCET is traditionally held offline on optical mark recognition (OMR) sheets with four separate subject papers and zero negative marking; verify the latest KEA Information Bulletin on cetonline.karnataka.gov.in/kea.',
      },
      {
        questionEn: 'Can non-Karnataka students apply for B.E./B.Tech through KCET?',
        answerEn:
          'Government-quota engineering seats through KCET require satisfying one of KEA’s statutory Eligibility Clauses (such as 7-year Karnataka schooling, Horanadu/Gadinadu Kannada speaker, or central/defence posting). Check Clause eligibility on cetonline.karnataka.gov.in/kea.',
      },
    ],
  },

  'occupational-therapy-course-guide': {
    descriptionEn:
      'Bachelor of Occupational Therapy (BOT) in India — 4.5-year sensory, hand, paediatric, and neuro-rehabilitation degree, SVNIRTAR/NIEPMD/state medical entrances, and NCAHP Act 2021 registration.',
    sections: [
      {
        headingEn: 'How Occupational Therapy restores functional independence across daily life',
        bodyEn:
          'Occupational Therapy (OT) enables infants, children, working adults, and older adults to perform meaningful daily occupations — dressing, handwriting, workplace tasks, cognitive routines, and assistive-device use — following stroke, spinal or hand trauma, cerebral palsy, autism/sensory-processing differences, arthritis, or mental-health conditions.\n\nIn India, the entry-level degree is the **Bachelor of Occupational Therapy (BOT)** (commonly four academic years plus a compulsory six-month supervised rotatory clinical internship), taught at national rehabilitation institutes, government medical colleges, and health-sciences universities. This guide outlines educational pathways only, not medical or clinical advice.',
      },
      {
        headingEn: 'Biomechanics, ergonomics, splinting, and neuro/paediatric clinical blocks',
        bodyEn:
          'Unlike purely diagnostic or exercise-only courses, BOT curricula integrate human anatomy, neurophysiology, kinesiology, and developmental/clinical psychology with hands-on **ergonomics, orthotics/splint fabrication, assistive technology, Activities of Daily Living (ADL) training, and environmental modification**.\n\nConfirm exact semester credits and compulsory six-month hospital internship hours on the awarding university’s and NCAHP’s official websites.',
        bullets: [
          'Foundational sciences: human anatomy, neuroanatomy, physiology, pathology, and pharmacology basics',
          'Behavioural & cognitive core: lifespan developmental psychology, psychiatry, and cognitive perception',
          'OT therapeutics: hand rehabilitation, custom splint/orthosis fabrication, sensory integration, and ergonomics',
          'Six-month compulsory rotatory internship across neurological, orthopaedic, paediatric, and psychiatric units',
        ],
      },
      {
        headingEn: 'Class 12 PCB eligibility and national/state rehabilitation entrance routes',
        bodyEn:
          'BOT admission requires passing Class 12 (10+2) with **Physics, Chemistry, and Biology** (plus English) meeting the minimum aggregate and age criteria set by the admitting university.\n\nDepending on the institute, seats are filled through national rehabilitation entrances (such as CET for national institutes under DEPwD like SVNIRTAR/NIEPMD/NILD), state health-university/paramedical counselling (using NEET-UG scores in states like Maharashtra or dedicated state CETs), or university-level tests (such as CMC Vellore or MAHE). Check each institute’s annual prospectus directly.',
      },
      {
        headingEn: 'Statutory recognition under the NCAHP Act, 2021 (ncahp.abdm.gov.in)',
        bodyEn:
          'Under the **National Commission for Allied and Healthcare Professions (NCAHP) Act, 2021**, Occupational Therapy Professionals form a distinct recognised healthcare category governed by NCAHP (**ncahp.abdm.gov.in**) and State Allied and Healthcare Councils (alongside state OT councils where constituted).\n\nBefore enrolling in any private or deemed college, verify that its BOT curriculum, duration, and clinical hospital attachments conform to NCAHP competency-based standards and state council registration rules on ncahp.abdm.gov.in.',
      },
      {
        headingEn: 'Rehabilitation hospitals, inclusive schools, ergonomics, and MOT specialisations',
        bodyEn:
          'Registered occupational therapists work in acute neuro/stroke and hand-surgery units, paediatric early-intervention and special-education centres, geriatric and mental-health clinics, corporate workplace-ergonomics programmes, and assistive-technology services, or pursue a **Master of Occupational Therapy (MOT)** in Neurosciences, Paediatrics, Orthopaedics/Hand, or Mental Health.\n\nWe state no salary figures or placement guarantees; verify institutional recognition and current healthcare recruitment criteria directly on official sources.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does Bachelor of Occupational Therapy (BOT) differ from BPT (Physiotherapy)?',
        answerEn:
          'Physiotherapy focuses primarily on gross motor movement, joint mobility, strength, and pain relief, whereas Occupational Therapy focuses on functional daily living tasks (fine-motor hand skills, sensory integration, cognitive adaptation, custom splints, and home/workplace ergonomics). Both are separate NCAHP-recognised professions.',
      },
      {
        questionEn: 'Is NEET-UG required for every BOT college in India?',
        answerEn:
          'Not nationwide — some states (such as Maharashtra state-quota seats) use NEET-UG ranks for BOT counselling, whereas national DEPwD institutes and deemed/state universities conduct separate CETs. Verify the exact route on your target institute’s official site.',
      },
      {
        questionEn: 'Which statutory body regulates Occupational Therapy education in India?',
        answerEn:
          'Occupational Therapy falls under the National Commission for Allied and Healthcare Professions (NCAHP, ncahp.abdm.gov.in) constituted under the NCAHP Act, 2021, together with State Allied and Healthcare Councils.',
      },
      {
        questionEn: 'How long is the BOT degree including internship?',
        answerEn:
          'Standard Indian BOT degrees span four academic years plus a mandatory six-month supervised clinical internship (4.5 years total); confirm exact competency-curriculum rules on ncahp.abdm.gov.in and the university’s website.',
      },
    ],
  },

  'medical-lab-technology-course-guide': {
    descriptionEn:
      'B.Sc MLT / BMLT and DMLT diagnostic laboratory degrees in India — histopathology, clinical biochemistry, microbiology & blood-bank training, NCAHP Act 2021 registration, and admission routes.',
    sections: [
      {
        headingEn: 'Clinical pathology, microbiology, biochemistry, and transfusion labs',
        bodyEn:
          'Medical Laboratory Technology (MLT / Medical Laboratory Sciences) powers hospital and reference diagnostics: technologists handle phlebotomy and specimen QC, run automated clinical-biochemistry and immunoassay analysers, culture and identify pathogens in microbiology, prepare tissue sections in histopathology/cytology, and cross-match units in transfusion medicine / blood banks.\n\nStudents enter the field in India mainly via a three-to-four-year **Bachelor of Medical Laboratory Technology (BMLT / B.Sc MLT)** or a shorter **Diploma in Medical Laboratory Technology (DMLT)**. This guide provides academic information only, never diagnostic or medical advice.',
      },
      {
        headingEn: 'Comparing 2-year DMLT diplomas with NCAHP-aligned BMLT / B.Sc MLS degrees',
        bodyEn:
          'A **DMLT** (typically two years via state paramedical boards) trains technicians rapidly for routine sample processing and bench testing, whereas a **BMLT / B.Sc Medical Laboratory Sciences** (three to four years including supervised hospital-lab internship under competency curricula) covers molecular diagnostics (PCR), quality management (NABL ISO 15189 principles), immunology, and supervisory laboratory science, unlocking M.Sc MLT and teaching/research progressions.\n\nMany universities also offer second-year **lateral entry into BMLT** for holders of recognised DMLT diplomas.',
        bullets: [
          'DMLT (Diploma) — shorter state-board/institute technical training for bench specimen testing',
          'BMLT / B.Sc MLS — full undergraduate degree + clinical lab internship covering pathology, molecular diagnostics, and QC',
          'Lateral-entry BMLT — direct Year 2 degree progression offered by several health universities to DMLT graduates',
        ],
      },
      {
        headingEn: '10+2 Science eligibility and AIIMS / CUET / state paramedical entrances',
        bodyEn:
          'BMLT / B.Sc MLT admission typically requires Class 12 (10+2) with **Physics, Chemistry, and Biology** (some technical boards also permit PCM for DMLT — confirm per state board). Seats at central medical institutes (such as AIIMS paramedical B.Sc courses, JIPMER, or PGIMER Chandigarh) use dedicated institute entrance exams, central/participating universities may use **CUET-UG**, and state government medical colleges run state paramedical counselling.\n\nVerify current-year eligibility, minimum PCB percentage, and application dates on each official institute or state-council website.',
      },
      {
        headingEn: 'Statutory registration under the NCAHP Act, 2021 (ncahp.abdm.gov.in)',
        bodyEn:
          'Medical Laboratory and Life Sciences professionals are statutorily regulated under the **National Commission for Allied and Healthcare Professions (NCAHP) Act, 2021** (`ncahp.abdm.gov.in`) alongside State Allied and Healthcare Councils. NCAHP’s model curricula set minimum credit hours and mandatory clinical internship standards for degree-level Medical Laboratory Technologists.\n\nBefore joining any college, verify that the awarding university and State Allied & Healthcare Council recognise the programme on **ncahp.abdm.gov.in** rather than relying on unrecognised certificate centres.',
      },
      {
        headingEn: 'Hospital labs, NABL reference chains, blood centres, and M.Sc pathways',
        bodyEn:
          'Graduates work across tertiary hospital pathology labs, NABL-accredited diagnostic chains, licensed blood centres, clinical-trial central labs, and public-health surveillance units, or advance into an **M.Sc in Medical Biochemistry, Medical Microbiology, Haematology & Transfusion, or Molecular Diagnostics**.\n\nPay scales and designations vary by hospital and qualification tier — we publish no salary promises or job guarantees.',
      },
    ],
    faqs: [
      {
        questionEn: 'Should I choose DMLT or BMLT (B.Sc Medical Laboratory Technology) after Class 12?',
        answerEn:
          'BMLT / B.Sc MLS is a full undergraduate degree with clinical internship required for senior technologist roles, NCAHP degree-level registration, and M.Sc entry, while DMLT is a shorter technician diploma (often with later lateral-entry options into BMLT). Compare official NCAHP and state-council rules on ncahp.abdm.gov.in.',
      },
      {
        questionEn: 'Which entrance exams admit students to top government B.Sc MLT colleges?',
        answerEn:
          'Central institutes such as AIIMS, PGIMER, and JIPMER run their own B.Sc Paramedical entrance exams (or NEET-UG linkage where notified), some universities use CUET-UG, and states conduct state paramedical counselling. Check each official prospectus.',
      },
      {
        questionEn: 'How does NCAHP regulate Medical Lab Technology in India?',
        answerEn:
          'Constituted under the NCAHP Act, 2021, NCAHP (ncahp.abdm.gov.in) defines national competency curricula and maintains central/state professional registers for Medical Laboratory Sciences.',
      },
      {
        questionEn: 'Can a DMLT holder upgrade to a BMLT bachelor’s degree later?',
        answerEn:
          'Yes — many Indian state health-sciences and private universities offer a BMLT Lateral Entry route into the second year for candidates holding a recognised two-year DMLT; confirm eligibility on the university’s official website.',
      },
    ],
  },

  'mba-in-marketing-specialisation': {
    descriptionEn:
      'MBA / PGDM in Marketing in India — Year 1 core vs Year 2 brand, B2B, pricing, retail, and marketing-analytics electives, CAT/XAT/GMAT entry, summer internships, and IIM curriculum checks.',
    sections: [
      {
        headingEn: 'How Marketing electives fit inside a two-year Indian MBA or PGDM',
        bodyEn:
          'At Indian Institutes of Management (such as IIM Ahmedabad, iima.ac.in) and AICTE-approved PGDM / university MBA schools, students typically do **not** enter a siloed "Marketing-only" degree on Day 1: Year 1 covers a mandatory general-management core (microeconomics, financial accounting, corporate finance, operations, quantitative methods, organisational behaviour, and marketing fundamentals), followed by a compulsory summer internship and Year 2 elective bidding.\n\nChoosing a Marketing concentration or major means clustering your Year 2 credits around demand generation, pricing, channel design, brand equity, and customer analytics. Check whether your target institute offers a general flagship PGP/MBA with open electives or a separate MBA (Marketing) intake.',
      },
      {
        headingEn: 'Year 2 syllabus: consumer insights, channel sales, pricing, and MarTech',
        bodyEn:
          'Rigorous B-school marketing tracks combine qualitative buyer behaviour with econometric pricing and digital funnel attribution rather than focusing solely on advertising creatives.',
        bullets: [
          'Consumer & B2B Buying Behaviour, Qualitative Ethnography, and Conjoint / Market Research',
          'Strategic Brand Management, New Product Development, and Pricing Analytics',
          'Sales Force & Channel Distribution Management (FMCG general trade, modern retail, quick-commerce)',
          'B2B Enterprise Solution Selling, Key Account Management, and Services Marketing',
          'Performance Marketing, CRM Lifecycle Retention, Marketing Mix Modelling, and Customer Analytics',
        ],
      },
      {
        headingEn: 'Functional tracks after graduation (ASM, Brand, PMM, B2B Growth)',
        bodyEn:
          'Campus and lateral roles tied to marketing electives span consumer goods, technology/SaaS, banking/fintech, healthcare, and e-commerce. The functions below illustrate typical responsibilities rather than guaranteed campus placements or compensation.',
        bullets: [
          'Area Sales Management (ASM) → Brand Management progression in FMCG and consumer durables',
          'Product Marketing Management (PMM), Go-To-Market (GTM) strategy, and B2B enterprise growth in SaaS/tech',
          'Category management, pricing, and marketplace growth in e-commerce and retail',
          'Consumer insights, market-research consulting, and marketing-mix analytics',
        ],
      },
      {
        headingEn: 'Pairing Marketing with Analytics, Strategy, or Product electives',
        bodyEn:
          'Because modern brand and growth budgets rely heavily on cohort retention, SQL/Python experimentation, and unit-economics P&L ownership, many second-year MBA students pair Marketing electives with Business Analytics, Competitive Strategy, or Digital Product Management.\n\nCase competitions, live industry projects, and the two-month summer internship between Term 3 and Term 4 provide practical evidence when interviewing for sales, brand, or PMM tracks.',
      },
      {
        headingEn: 'Entrance exams (CAT, XAT, SNAP, NMAT, GMAT) and official fee/placement audits',
        bodyEn:
          'Admission to leading Indian two-year MBA/PGDM programmes runs through national entrance tests led by **CAT** (**iimcat.ac.in**, open to bachelor’s graduates of any stream meeting statutory percentage norms) alongside XAT, SNAP, CMAT, or GMAT depending on the school, followed by Written Ability Tests (WAT) and Personal Interviews (PI).\n\nVerify current eligibility, fee structures, and audited placement reports (such as IPRS-audited reports where published) directly on **iimcat.ac.in** and each B-school’s official website — no specialisation guarantees an offer or salary.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do engineering, commerce, and arts graduates all qualify for an MBA in Marketing via CAT?',
        answerEn:
          'Yes — CAT (iimcat.ac.in) and mainstream Indian MBA/PGDM programmes accept bachelor’s degree holders from any academic discipline who meet the minimum graduation percentage/CGPA criteria in the official CAT notification.',
      },
      {
        questionEn: 'Why do FMCG recruiters often start MBA Marketing graduates in Area Sales Management?',
        answerEn:
          'In Indian consumer-goods firms, field distributor and retail channel stints (ASM) commonly precede headquarters Brand Manager roles so managers understand pricing, trade margins, and shopper execution firsthand.',
      },
      {
        questionEn: 'Do I select Marketing before taking CAT or in the second year of the MBA?',
        answerEn:
          'In flagship general PGP/MBA programmes (such as the IIMs), you apply to the overall programme and bid for Marketing electives in Year 2, whereas a few institutes also run dedicated Marketing-only PGDM/MBA cohorts — check each institute’s official site.',
      },
      {
        questionEn: 'How quantitative is a modern MBA Marketing curriculum?',
        answerEn:
          'Substantially quantitative: pricing elasticity, conjoint analysis, attribution modelling, customer lifetime value (CLV), and P&L budgeting sit alongside brand strategy and communications.',
      },
    ],
  },

  'political-science-courses-and-careers': {
    descriptionEn:
      'BA (Hons) and MA Political Science in India — NEP 3/4-year FYUP structure, CUET-UG & DU CSAS admissions, constitutional/comparative/IR papers, UGC-NET JRF, and policy/law/civil-services pathways.',
    sections: [
      {
        headingEn: 'Academic scope of BA (Honours) Political Science under UGC / NEP frameworks',
        bodyEn:
          'As a university social-science discipline, Political Science examines constitutional design, public institutions, administrative governance, comparative state systems, political philosophy, and international relations through empirical and textual scholarship rather than partisan opinion.\n\nUnder UGC’s Curriculum and Credit Framework (NEP 2020), central and state universities in India offer three-year BA / BA (Hons) degrees alongside four-year undergraduate Honours / Honours with Research (**FYUP**) tracks covering classical and Indian political thought, constitutional government in India, public administration, global politics, and quantitative/qualitative research methods.',
      },
      {
        headingEn: 'CUET-UG domain mapping, DU CSAS, and state/private university entry',
        bodyEn:
          'Central universities — including the University of Delhi (**admission.uod.ac.in** via its **CSAS** seat-allocation portal), JNU, BHU, Jamia Millia Islamia, and University of Hyderabad — admit undergraduate Political Science cohorts through **NTA’s CUET-UG (cuet.nta.nic.in)**. For DU BA (Hons) Political Science, candidates typically combine one CUET Language paper with three Class 12 domain papers per DU’s current Bulletin of Information (open to Science and Commerce Class 12 students as well as Humanities).\n\nState, autonomous, and private liberal-arts universities admit via state CETs, Class 12 board merit, or institutional essays/interviews — confirm exact paper combinations on cuet.nta.nic.in and admission.uod.ac.in.',
      },
      {
        headingEn: 'Analytical writing, policy evaluation, and constitutional literacy',
        bodyEn:
          'Honours coursework trains students to read primary statutory texts, parliamentary committee reports, treaties, and empirical survey datasets, distilling complex institutional trade-offs into structured analytical essays.\n\nInstruction in accredited university departments is strictly academic and analytical — evaluating institutional frameworks and public-policy evidence rather than advocating any political party or ideology.',
      },
      {
        headingEn: 'Postgraduate routes (CUET-PG MA, MPP, 3-Year LLB) and UGC-NET / JRF',
        bodyEn:
          'Graduates commonly progress into a two-year **MA in Political Science, International Relations, Public Administration, or Development Studies** (frequently via NTA CUET-PG), a two-year **Master of Public Policy (MPP)**, or a **three-year LLB** for legal practice.\n\nCandidates targeting university teaching or funded doctoral research sit the **UGC-NET in Political Science (Subject Code 02, ugcnet.nta.nic.in)** conducted by NTA on behalf of the UGC, which determines eligibility for Junior Research Fellowship (JRF), Assistant Professor recruitment, and PhD admissions categories.',
      },
      {
        headingEn: 'Policy think tanks, journalism, law, development, and competitive exams',
        bodyEn:
          'Graduates apply their training across public-policy and legislative research fellowships, print/digital journalism, multilateral and CSR/development organisations, corporate public-affairs teams, school/college teaching (with B.Ed or Master’s + UGC-NET), litigation/policy law (after LLB), and UPSC / State PSC Civil Services examinations (where General Studies II and the Political Science & International Relations optional paper overlap substantially with Honours syllabuses).\n\nNo degree guarantees exam selection or employment — verify all current CUET-UG, university, and UGC-NET rules on official websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can Class 12 Science or Commerce students apply for BA (Hons) Political Science via CUET-UG?',
        answerEn:
          'Yes at most central universities including the University of Delhi (admission.uod.ac.in), provided you sit CUET-UG (cuet.nta.nic.in) in the language and Class 12 domain subjects required by that university’s current information bulletin.',
      },
      {
        questionEn: 'How does BA Political Science connect to UPSC Civil Services preparation?',
        answerEn:
          'Constitutional polity, governance, public administration, and international relations overlap directly with UPSC CSE General Studies Paper II and the PSIR optional syllabus, though clearing any competitive exam depends on dedicated exam preparation rather than degree title.',
      },
      {
        questionEn: 'What does UGC-NET in Political Science (ugcnet.nta.nic.in) qualify you for?',
        answerEn:
          'NTA conducts UGC-NET across three categories: JRF + Assistant Professor, Assistant Professor + PhD admission, and PhD admission only. Check current age/percentage criteria on ugcnet.nta.nic.in.',
      },
      {
        questionEn: 'Is a 4-year Honours with Research degree different from a 3-year BA?',
        answerEn:
          'Under UGC NEP 2020 FYUP regulations, completing a 4-year BA (Honours / Honours with Research) with the stipulated CGPA can allow direct PhD or 1-year Master’s eligibility where implemented — confirm exact NEP exit/entry rules at your university.',
      },
    ],
  },

  'ap-eapcet-exam-guide': {
    descriptionEn:
      'Andhra Pradesh EAPCET (formerly AP EAMCET) conducted by JNTU Kakinada for APSCHE (cets.apsche.ap.gov.in) — 160-MCQ CBT format, Engineering (MPC) vs Agriculture & Pharmacy (BiPC) streams, and web counselling.',
    sections: [
      {
        headingEn: 'APSCHE’s state-wide CBT conducted by JNTU Kakinada',
        bodyEn:
          'The **Andhra Pradesh Engineering, Agriculture and Pharmacy Common Entrance Test (AP EAPCET**, formerly AP EAMCET), conducted by **Jawaharlal Nehru Technological University (JNTU) Kakinada** on behalf of the **Andhra Pradesh State Council of Higher Education (APSCHE, cets.apsche.ap.gov.in)**, is the statutory state entrance test for Convener-quota seats in university and private unaided professional colleges across Andhra Pradesh.\n\nAP EAPCET runs two distinct streams: the **Engineering (E) stream** for B.Tech / B.E. (including Biotechnology, Dairy, Food Tech, and Agricultural Engineering) and B.Pharm (MPC), and the **Agriculture & Pharmacy (AP) stream** for B.Sc (Hons) Agriculture, B.Sc Horticulture, B.V.Sc & A.H., B.F.Sc, B.Pharm (BiPC), and Pharm-D.',
      },
      {
        headingEn: 'AP Intermediate (MPC / BiPC) eligibility and AU / SVU local-area rules',
        bodyEn:
          'Applicants must have passed or appeared in the final-year Intermediate Examination (10+2) conducted by the **Board of Intermediate Education, Andhra Pradesh (BIEAP)** or an equivalent board with Mathematics, Physics, and Chemistry (MPC) for Engineering, or Biology, Physics, and Chemistry (BiPC) for Agriculture/Veterinary/Pharmacy, alongside statutory age floors (16 years for Engineering/Pharmacy; 17 years for B.V.Sc/Farm tracks per APSCHE rules).\n\nSeat allocation applies Andhra Pradesh Presidential Order local-area definitions (Andhra University **AU** vs Sri Venkateswara University **SVU** regions) and statutory reservation rules — verify your exact local/non-local status on cets.apsche.ap.gov.in.',
        bullets: [
          'MPC Intermediate stream → Engineering B.Tech/B.E., B.Pharm (MPC), and Pharm-D',
          'BiPC Intermediate stream → B.Sc (Hons) Agriculture/Horticulture, B.V.Sc & A.H., B.F.Sc, B.Pharm (BiPC), Pharm-D',
          'AU / SVU university-area domicile and category reservation rules governed by APSCHE orders',
          'MBBS, BDS, and AYUSH seats are NOT allotted via AP EAPCET (those require NTA NEET-UG)',
        ],
      },
      {
        headingEn: '160-question Computer-Based Test (CBT) on BIEAP 1st & 2nd Year syllabus',
        bodyEn:
          'AP EAPCET is administered entirely as an **online Computer-Based Test (CBT)** across multiple shifts (using APSCHE’s statistical multi-session normalisation formula). Traditionally, the 3-hour paper comprises **160 multiple-choice questions** (80 Mathematics + 40 Physics + 40 Chemistry for Engineering; 80 Biology [40 Botany + 40 Zoology] + 40 Physics + 40 Chemistry for Agriculture/Pharmacy) with **1 mark per question and zero negative marking**, set strictly from the BIEAP First- and Second-Year Intermediate syllabus.\n\nAlways verify current-year question counts, Intermediate weightage notifications, and bilingual English/Telugu paper options in the official JNTUK/APSCHE Information Booklet on cets.apsche.ap.gov.in.',
      },
      {
        headingEn: 'Normalised AP EAPCET ranks and APSCHE web-options counselling',
        bodyEn:
          'Qualifying candidates (meeting APSCHE’s minimum qualifying score rule where applicable) participate in **APSCHE centralised web counselling**: online certificate verification / Help Line Centre (HLC) scrutiny, exercising prioritised college-branch web options across AU/SVU regions, seat allotment, fee reimbursement (such as eligible state post-metric scholarship schemes), and physical college reporting.',
      },
      {
        headingEn: 'Official portal verification (cets.apsche.ap.gov.in) vs TG EAPCET',
        bodyEn:
          'Note that Andhra Pradesh’s **AP EAPCET** (`cets.apsche.ap.gov.in`, conducted by JNTU Kakinada) is completely separate from Telangana’s TG EAPCET (conducted by JNTU Hyderabad). Download official mock CBT links, syllabus PDFs, hall tickets, and counselling dates exclusively from **cets.apsche.ap.gov.in**.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why was AP EAMCET renamed AP EAPCET, and does it cover MBBS?',
        answerEn:
          'Because medical and dental (MBBS/BDS) admissions moved nationwide to NTA NEET-UG, Andhra Pradesh renamed the test AP EAPCET to reflect its exact scope: Engineering, Agriculture, and Pharmacy.',
      },
      {
        questionEn: 'What is the exam mode and question breakdown of AP EAPCET?',
        answerEn:
          'AP EAPCET is a 3-hour online Computer-Based Test (traditionally 160 MCQs: 80 Maths/Biology + 40 Physics + 40 Chemistry, no negative marking) normalized across shifts; verify the current year’s JNTUK Information Booklet on cets.apsche.ap.gov.in.',
      },
      {
        questionEn: 'Is AP EAPCET separate from Telangana’s EAPCET?',
        answerEn:
          'Yes — AP EAPCET is conducted by JNTU Kakinada for colleges in Andhra Pradesh under APSCHE (cets.apsche.ap.gov.in), whereas Telangana conducts a separate TG EAPCET.',
      },
    ],
  },

  'ba-courses-and-career-options': {
    descriptionEn:
      'Bachelor of Arts (BA / BA Honours / NEP 4-year FYUP) in India — economics, psychology, humanities & language combinations, CUET-UG + college merit admissions, and postgraduate/law/civil-services routes.',
    sections: [
      {
        headingEn: '3-year BA vs NEP 2020 4-year Honours / Honours with Research (FYUP)',
        bodyEn:
          'In Indian higher education regulated by the **University Grants Commission (UGC, ugc.gov.in)**, the Bachelor of Arts (BA) spans traditional three-year undergraduate programmes alongside the four-year **Curriculum and Credit Framework for Undergraduate Programmes (FYUP)** under NEP 2020 — where completing Year 3 awards a BA / BA (Honours) degree and completing Year 4 awards a **BA (Honours) or BA (Honours with Research)** with a dissertation.\n\nDepending on the university, you enrol either in a single-discipline **BA (Honours)** major paired with Generic Electives/Minors or in a multidisciplinary **BA Programme** combining two core disciplines.',
      },
      {
        headingEn: 'Social-science, quantitative-economics, psychology, and language majors',
        bodyEn:
          'Modern Indian BA curricula span quantitative social sciences, behavioural sciences, humanities, and global languages — each carrying very different mathematical or writing prerequisites (for example, BA (Hons) Economics at leading central universities requires Class 12 Mathematics).',
        bullets: [
          'Social & Behavioural Sciences: Economics (often requiring Class 12 Maths), Psychology, Political Science, Sociology, Geography',
          'Humanities: History, English Literature, Hindi, Philosophy, Linguistics, Journalism & Mass Communication',
          'Foreign & Indian Languages: intensive undergraduate majors in French, German, Spanish, Japanese, Korean, Mandarin, and regional literatures (such as at JNU and EFLU)',
        ],
      },
      {
        headingEn: 'CUET-UG central-university allocation vs state and liberal-arts admissions',
        bodyEn:
          'Admissions split across three main tracks in India. Central universities (DU, JNU, BHU, Allahabad University, EFLU, Hyderabad) use **NTA CUET-UG (cuet.nta.nic.in)** scores mapped into university counselling portals (such as DU CSAS). State public and affiliated colleges in several states admit on Class 12 board aggregate or state admission portals. Private liberal-arts universities assess applications holistically via aptitude tests, essays, and interviews.\n\nStudents from Class 12 Science (PCM/PCB), Commerce, and Humanities streams are all eligible for most BA disciplines — verify exact subject-mapping rules (especially Mathematics for Economics) on **cuet.nta.nic.in** and your target college’s prospectus.',
        bullets: [
          'Central universities: NTA CUET-UG score + university seat-allocation portal (e.g. DU CSAS)',
          'State & autonomous colleges: Class 12 board percentage or state higher-education portal',
          'Check subject-specific prerequisites (such as compulsory Class 12 Mathematics for BA Hons Economics)',
        ],
      },
      {
        headingEn: 'Structured post-BA pathways: Master’s/PhD, 3-Year LLB, MBA, and Civil Services',
        bodyEn:
          'A BA provides statutory academic eligibility across major Indian postgraduate, professional, and competitive-exam tracks — provided you plan prerequisite skills early (such as quantitative aptitude for CAT/Economics or writing/current affairs for law and policy).',
        bullets: [
          'Postgraduate & Research: CUET-PG / university MA, M.Sc (Economics/Psychology), or direct PhD / 1-year Master’s rules after a 4-year FYUP per UGC norms (ugc.gov.in)',
          'Law & Policy: 3-year LLB (via CUET-PG / NLSAT / MHCET Law) or 2-year Master of Public Policy (MPP)',
          'Management & Corporate: MBA / PGDM via CAT, XAT, or GMAT across marketing, HR, strategy, and consulting',
          'Public Service & Teaching: UPSC CSE / State PSC / SSC CGL / RBI Grade B, or B.Ed / UGC-NET teaching routes',
        ],
      },
      {
        headingEn: 'Choosing by discipline depth rather than stream stereotypes',
        bodyEn:
          'Treating "Arts" as a fallback label ignores sharp differences between econometric modelling in BA Economics, experimental statistics in Psychology, foreign-language translation at JNU/EFLU, and archival/constitutional research in History or Political Science.\n\nEvaluate colleges on faculty depth, UGC recognition (**ugc.gov.in**), library/research opportunities, and transparent curriculum syllabuses; confirm all current admission rules on official university websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can a Class 12 PCM, PCB, or Commerce student switch to a BA Honours degree?',
        answerEn:
          'Yes — Indian universities admit Science and Commerce school-leavers into BA programmes. Check CUET-UG (cuet.nta.nic.in) subject-mapping rules (for example DU requires taking CUET in subjects studied in Class 12, and BA Hons Economics generally requires Class 12 Mathematics).',
      },
      {
        questionEn: 'How does the NEP 2020 4-year BA (FYUP) differ from the traditional 3-year BA?',
        answerEn:
          'Under UGC’s NEP 2020 framework (ugc.gov.in), students can exit after 3 years with a BA degree or complete a 4th year for BA (Honours / Honours with Research), which can unlock 1-year Master’s or direct PhD eligibility subject to CGPA rules.',
      },
      {
        questionEn: 'What is the difference between BA (Honours) and a multidisciplinary BA Programme?',
        answerEn:
          'BA (Honours) concentrates the majority of your credits in one specialised discipline (such as Economics, Psychology, or History), whereas a BA Programme distributes credits across two core subjects alongside skill/ability-enhancement courses.',
      },
    ],
  },
};
