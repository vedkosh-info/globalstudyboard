import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 7B Batch 2 (2026-12-06) — Subject- and statutory-body differentiation
 * for 9 East & Southeast Asia guides resolving all East & SE Asia same-region
 * full-body Jaccard overlap pairs in the 0.45–0.47 band.
 *
 * Strictly preserves every verified fact, `sources[]`, `lastVerified`, exact
 * section counts, `#anchor` IDs, and `audience` tags (`contentUpdated: '2026-12-06'`).
 */
export const WAVE7B_ASIA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  'chung-ang-university-admission-guide': {
    descriptionEn:
      'International admission to Chung-Ang University (CAU) across Seoul (Dongjak-gu) and Anseong: film/theatre/photography portfolios, pharmacy & media faculties, TOPIK vs English tracks, CAYSS/CAU scholarships, and D-2 visas.',
    sections: [
      {
        headingEn: 'Seoul Dongjak-gu & Da Vinci Anseong Campuses at Chung-Ang University',
        bodyEn:
          'Chung-Ang University (CAU, neweng.cau.ac.kr) is a major private research university headquartered in Heukseok-dong, Dongjak-gu in southern Seoul, paired with its specialized Da Vinci Campus in Anseong, Gyeonggi Province.\n\nAcross South Korea, CAU holds distinct recognition for theatre, cinema/film studies, photography, design, and media & communication alongside competitive colleges of pharmacy, medicine, nursing, business & economics, and ICT engineering. Verify which campus hosts your exact major on oia.cau.ac.kr before applying.',
      },
      {
        headingEn: 'Creative Arts Portfolios, Practical Auditions & Academic Screening',
        bodyEn:
          'International degree admissions are coordinated by CAU’s Office of International Affairs (oia.cau.ac.kr) across Spring (March) and Fall (September) intakes, evaluating non-Korean citizenship eligibility (typically requiring both applicant and parents to hold foreign nationality under Korean Ministry of Education international-track rules) and academic transcripts.\n\nWhile humanities, social-science, business, and engineering majors rely primarily on dossier evaluation, CAU’s performing arts, film, design, and fine-arts departments frequently add portfolio submissions, practical auditions, or departmental interviews — check departmental guidelines each semester.',
      },
      {
        headingEn: 'TOPIK Requirements, CAU Korean Language Institute & English Tracks',
        bodyEn:
          'The majority of undergraduate departments at Chung-Ang teach in Korean and require a department-specified Test of Proficiency in Korean (TOPIK) level — or completion of a designated level at CAU’s Korean Language Institute — either at admission or prior to upper-year graduation.\n\nSelect undergraduate tracks (such as Global School of Media or international business options) and English-medium graduate laboratories accept IELTS or TOEFL iBT instead; confirm exact TOPIK/English cut-offs in the active CAU International Admission Guide.',
      },
      {
        headingEn: 'CAU First-Semester Tuition Waivers & Global Korea Scholarship (GKS)',
        bodyEn:
          'Chung-Ang links incoming first-semester international tuition reductions to submitted TOPIK or IELTS/TOEFL tiers, while continuing semesters tie scholarship retention to maintaining a required CAU semester GPA; graduate researchers may also compete for CAU research assistantships (such as CAYSS — Chung-Ang Young Scientist Scholarship — where offered) or the Korean Government’s Global Korea Scholarship (GKS) on studyinkorea.go.kr.\n\nScholarship percentages, GPA retention rules, and quotas change every intake — reject any intermediary claiming a paid “guaranteed CAU scholarship” and verify current terms on oia.cau.ac.kr.',
      },
      {
        headingEn: 'Certificate of Admission, D-2 Student Visa & Seoul/Anseong Onboarding',
        bodyEn:
          'Admitted international students pay tuition within the registration window to receive CAU’s official Certificate of Admission, used to apply for South Korea’s D-2 degree-student visa at a Korean embassy or consulate.\n\nAfter arrival, students complete Foreign Resident Registration, mandatory National Health Insurance (NHIS) enrolment, and dormitory check-in at Dongjak-gu or Anseong. This is general information, not immigration advice — rules change frequently, so verify D-2 financial-proof and apostille/consular-legalisation rules with your Korean diplomatic mission and oia.cau.ac.kr before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does Chung-Ang University evaluate international undergraduate applicants?',
        answerEn:
          'CAU’s Office of International Affairs (oia.cau.ac.kr) conducts document-based academic and nationality screening for most majors, adding portfolio or interview/practical assessments for designated arts, film, and design departments.',
      },
      {
        questionEn: 'Is TOPIK compulsory for every degree at Chung-Ang University?',
        answerEn:
          'Korean-taught majors generally require a specified TOPIK level (or CAU Korean Language Institute level), whereas designated English-taught undergraduate and graduate tracks accept IELTS or TOEFL iBT; verify your major’s row in the live CAU admission booklet.',
      },
      {
        questionEn: 'Where do I confirm Chung-Ang’s Spring and Fall deadlines and tuition schedules?',
        answerEn:
          'CAU publishes separate Spring (March) and Fall (September) Undergraduate and Graduate International Admission Guides with exact tuition tables and upload windows on oia.cau.ac.kr and neweng.cau.ac.kr.',
      },
      {
        questionEn: 'Can international students combine CAU merit waivers or apply via GKS?',
        answerEn:
          'CAU awards entrance tuition waivers tied to language scores and GPA-linked continuing scholarships, and also participates as a host institution under the Korean Government’s Global Korea Scholarship (studyinkorea.go.kr); verify current rules officially, as no award is guaranteed.',
      },
    ],
  },

  'harbin-institute-of-technology-admission-for-international-students': {
    descriptionEn:
      'International admission to Harbin Institute of Technology (HIT) via studyathit.hit.edu.cn: C9 aerospace/engineering heritage in Heilongjiang, Chinese vs Chinese-&-English majors, HSK/IELTS rules, CSC, and X1 visas.',
    sections: [
      {
        headingEn: 'Engineering & Aerospace Profile of Harbin Institute of Technology (HIT)',
        bodyEn:
          'Founded in 1920 in Harbin, capital of Heilongjiang Province in north-east China, Harbin Institute of Technology (en.hit.edu.cn) is a public C9 League research university renowned for astronautics, robotics, civil and cold-climate engineering, materials science, computer science, and mechanical engineering.\n\nOverseas degree and language admissions are centralised under HIT’s College of International Education on studyathit.hit.edu.cn.',
      },
      {
        headingEn: 'Bachelor’s, Master’s & Doctoral Catalogues by Teaching Medium',
        bodyEn:
          'HIT’s College of International Education publishes annual international major catalogues across bachelor’s, master’s, and doctoral levels.\n\nOn HIT’s undergraduate catalogue (studyathit.hit.edu.cn), standard bachelor’s programmes run in Chinese, while majors explicitly tagged “Chinese & English” offer English-medium delivery; at master’s and PhD levels, broad engineering, computing, and management schools publish English-taught research tracks. Always check the current cycle’s major table before selecting a school.',
        bullets: [
          'Undergraduate, Master’s, and PhD admissions managed via studyathit.hit.edu.cn',
          'Bachelor’s majors run in Chinese unless specifically marked “Chinese & English” for English delivery',
          'Expanded English-medium master’s and doctoral research tracks across engineering and sciences',
        ],
      },
      {
        headingEn: 'Non-Chinese Passport Rules, CSCA/Academic Checks & HSK vs IELTS/TOEFL',
        bodyEn:
          'International applicants must be non-Chinese citizens holding a valid foreign passport, meet Ministry of Education nationality/residency regulations where applicable, pass the Foreigner Physical Examination criteria, and hold a senior-secondary diploma (for bachelor’s), bachelor’s degree (for master’s), or master’s degree (for PhD).\n\nChinese-medium majors require HSK certification at the level specified by the school, whereas English-medium tracks require IELTS or TOEFL iBT (unless exempt through prior English-medium study); confirm any academic readiness test or interview requirement on studyathit.hit.edu.cn.',
      },
      {
        headingEn: 'Online CIE Portal Submission & Supervisor Acceptance for Research Degrees',
        bodyEn:
          'Candidates register directly on the HIT College of International Education online portal, upload notarised diplomas and transcripts, study/research plans, two recommendation letters (for postgraduate tracks), non-criminal record certificates, physical-exam forms, and language certificates, and remit the application fee.\n\nPostgraduate research applicants are strongly encouraged — and in several HIT schools required — to contact a faculty supervisor for provisional acceptance before final submission; no external agent can guarantee an HIT offer.',
      },
      {
        headingEn: 'Chinese Government Scholarship (CSC) & HIT Tuition Funding',
        bodyEn:
          'HIT is a designated host university for the Chinese Government Scholarship (CSC High-Level Postgraduate / Silk Road / bilateral routes via campuschina.org alongside HIT’s portal) and administers institutional scholarships for self-financed international students.\n\nBecause CSC agency numbers, nomination quotas, stipends, and early winter/spring deadlines change annually, verify all funding rules directly on studyathit.hit.edu.cn and campuschina.org — treat any paid “guaranteed CSC scholarship” pitch as fraud.',
      },
      {
        headingEn: 'Admission Notice, JW201/JW202 Visa Form, X1 Visa & Harbin Arrival',
        bodyEn:
          'Accepted degree students receive HIT’s Admission Notice and Visa Application Form (JW201/JW202 equivalent) to apply for China’s X1 student visa (for programmes exceeding 180 days, converted within 30 days of arrival in Harbin into a Residence Permit for Study; short-term courses under 180 days use the X2 visa), alongside preparing for Heilongjiang’s sub-zero winter climate.\n\nThis is general information, not immigration advice — verify current consular X1 visa and post-arrival medical/residence steps with your Chinese embassy and studyathit.hit.edu.cn before travel.',
      },
    ],
    faqs: [
      {
        questionEn: 'How can I tell which HIT bachelor’s majors are available in English?',
        answerEn:
          'On studyathit.hit.edu.cn, standard undergraduate majors are taught in Chinese while those offering English instruction are explicitly labelled “Chinese & English” in the annual programme catalogue; master’s and PhD lists mark English-taught options separately.',
      },
      {
        questionEn: 'Which language certificates does Harbin Institute of Technology require?',
        answerEn:
          'Chinese-medium tracks require HSK at the school’s published level, while English-medium tracks require IELTS or TOEFL iBT (subject to official English-medium prior-degree exemptions).',
      },
      {
        questionEn: 'Does HIT nominate candidates for the Chinese Government Scholarship (CSC)?',
        answerEn:
          'Yes — HIT reviews eligible postgraduate/scholarship applicants and recommends selected candidates to the China Scholarship Council alongside offering university scholarships; check annual deadlines on studyathit.hit.edu.cn and campuschina.org.',
      },
      {
        questionEn: 'Which Chinese visa applies to full-time degree study in Harbin?',
        answerEn:
          'Degree programmes longer than 180 days use the X1 visa (converted to a study residence permit within 30 days of entering China), whereas short-term study up to 180 days uses the X2 visa; verify current consular rules before travelling.',
      },
    ],
  },

  'living-as-a-student-in-beijing': {
    descriptionEn:
      'Practical guide to international student life in Beijing: Haidian Wudaokou/Zhongguancun campus cluster, ring-road Yikatong subway commutes, 24-hour NIA accommodation registration, Alipay/WeChat Pay, and winter prep.',
    sections: [
      {
        headingEn: 'Haidian’s University Corridor, Ring-Road Scale & Continental Winters',
        bodyEn:
          'China’s capital concentrates dozens of national universities — including Tsinghua University (tsinghua.edu.cn), Peking University, Beihang, BIT, and RUC — inside northwestern Beijing’s Haidian District around Wudaokou and Zhongguancun, within a vast metropolis structured around concentric ring roads and historic central hutong wards.\n\nUnlike humid coastal cities in southern China, Beijing experiences dry, sub-zero continental winters (with municipal central heating indoors) and warm summers, so incoming students budget for insulated winter outerwear alongside district-specific living expenses verified through their host university.',
      },
      {
        headingEn: 'International Student Dormitories vs Off-Campus Agency Leases',
        bodyEn:
          'New international arrivals typically apply first for on-campus international student dormitories (such as Tsinghua’s Zijing International Student Apartments), which sit inside gated campus precincts near dining halls and libraries and simplify arrival paperwork.\n\nBecause on-campus rooms fill rapidly each autumn, upper-year or off-campus students often lease flats in Haidian or neighbouring districts through licensed real-estate agencies (normally requiring multi-month rent blocks plus deposit and agency commission). Confirm lease terms in writing with the landlord and never pay unverified overseas intermediaries claiming “guaranteed Beijing dorm rooms”.',
        bullets: [
          'On-campus international dormitories: reserve immediately upon admission; single or twin layouts near lecture halls',
          'Off-campus Haidian/subway-corridor flats: leased via licensed agencies with deposit and quarterly/monthly payment terms',
          'Private tenants must confirm landlord cooperation for statutory police accommodation registration',
          'Cross-check campus housing portals and english.beijing.gov.cn guidance before signing any lease',
        ],
      },
      {
        headingEn: '24-Hour Accommodation Registration (NIA), Residence Permits & Bank Setup',
        bodyEn:
          'Under National Immigration Administration rules (en.nia.gov.cn), foreign nationals in Beijing must complete Accommodation Registration shortly after check-in (typically within 24 hours): university dormitory reception desks lodge this electronically for resident students, whereas off-campus tenants register via the local Public Security Bureau police station or Beijing’s official online police registration portal.\n\nKeep the stamped/digital Registration Form of Temporary Residence safely — it is required when converting an X1 entry visa into a Study Residence Permit, opening a Chinese UnionPay bank account, and activating a real-name Chinese SIM card. This is general information, not immigration advice; verify exact timelines with en.nia.gov.cn and your International Students Office.',
      },
      {
        headingEn: 'Beijing Subway Lines, Yikatong Transit Cards & Campus Bike-Sharing',
        bodyEn:
          'Spanning vast ring-road distances, daily student movement in Beijing relies on the Beijing Subway (including Lines 4, 13, 15, and Changping Line serving Haidian campuses) paired with municipal buses and dockless shared bicycles bridging subway exits to large multi-gate campuses.\n\nStudents tap in using a Beijing Municipal Administration & Communication Card (Yikatong — physical card or NFC phone pass) or transit QR codes inside mobile payment apps. Check current distance-based subway fares on english.beijing.gov.cn.',
      },
      {
        headingEn: 'Cashless Campus Canteens, Mobile Super-Apps & Work-Study Approval Rules',
        bodyEn:
          'Everyday transactions in Beijing — from subsidised university dining-hall cards and convenience stores to Meituan/Ele.me delivery, Didi ride-hailing, and hospital appointments — run almost entirely through WeChat Pay and Alipay linked to a local Chinese bank card (or supported international cards during initial arrival).\n\nOff-campus internships or part-time work on a Study Residence Permit are strictly regulated under NIA rules and require prior written endorsement from both your Beijing university and the Beijing Exit-Entry Administration on your residence permit before starting any activity — never accept informal or unapproved paid work.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does police accommodation registration work for students arriving in Beijing?',
        answerEn:
          'On-campus dormitories register resident students electronically at check-in, whereas off-campus renters must register their lease address with the local police station (or Beijing’s official online portal) within the statutory window; confirm current steps on en.nia.gov.cn.',
      },
      {
        questionEn: 'Can I navigate daily student life in Beijing while still learning Mandarin?',
        answerEn:
          'Subway signage, campus international offices, and translation features inside major super-apps support English speakers on arrival, though basic conversational Mandarin and character recognition greatly smooth off-campus errands and canteen ordering.',
      },
      {
        questionEn: 'What is the most practical way to commute across Beijing’s ring-road layout?',
        answerEn:
          'Living within walking or shared-bike distance of a Beijing Subway station (especially near Haidian’s Lines 4, 13, or 15) and using an NFC/physical Yikatong card or transit QR avoids surface ring-road traffic.',
      },
      {
        questionEn: 'Which digital tools should new students set up in their first week in Beijing?',
        answerEn:
          'Activate a Chinese mobile number, open a local bank account (using your passport, admission notice, and accommodation registration slip), bind WeChat Pay and Alipay, and enable your university’s campus smartcard/app.',
      },
      {
        questionEn: 'Are international students in Beijing allowed to take off-campus internships or part-time jobs?',
        answerEn:
          'Only after obtaining formal written consent from your university and having an off-campus work-study/internship annotation added to your Study Residence Permit by the Exit-Entry Administration (en.nia.gov.cn).',
      },
    ],
  },

  'living-as-a-student-in-kyoto': {
    descriptionEn:
      'International student life in Kyoto, Japan: Sakyo-ku/Imadegawa university wards, International Houses vs UR/share-house rentals, City Bus + Karasuma/Tozai subway & bicycle registration, ward-office Zairyu/NHI setup, and 28-hour work permits.',
    sections: [
      {
        headingEn: 'Kansai’s Compact University Basin & Walkable Ward Layout',
        bodyEn:
          'Situated in a three-sided mountain basin in Japan’s Kansai region within rapid rail reach of Osaka and Nara, Kyoto educates a remarkably high share of its population across national, municipal, and private campuses — led by Kyoto University (kyoto-u.ac.jp) in Sakyo-ku alongside Doshisha, Ritsumeikan, Kyoto Institute of Technology, and Kyoto City University of Arts.\n\nLow-rise building height rules, gridded north–south/east–west streets, and riverside paths along the Kamogawa give Kyoto a quieter, bike-friendly rhythm distinct from Greater Tokyo; compare current ward-level rent estimates through your university’s international office.',
      },
      {
        headingEn: 'University International Houses, Share Houses & Guarantor-Free UR Flats',
        bodyEn:
          'Incoming students choose among three main Kyoto housing models: university-run International Houses (kaikan) and student dormitories, furnished share houses, and private single-room manshon/apato leases.\n\nUniversity dormitories offer the lowest monthly charges near campus or transit lines but cap tenancy length (often six months to one year), whereas share houses skip traditional Japanese key money (reikin) and guarantor hurdles, and Urban Renaissance (UR) public housing waives key money, renewal fees, and personal guarantors; always confirm exact yen terms in writing.',
        bullets: [
          'University International Houses (kaikan): apply immediately after admission; tenancy often capped at 6–12 months',
          'Furnished share houses: shared kitchen/lounge, low move-in fees, popular in Sakyo-ku and Nakagyo-ku',
          'Private manshon/apato or UR rentals: independent studio living; private leases usually require an institutional/rent-guarantee company',
          'Verify fire-insurance, deposit, and move-out cleaning clauses in writing before signing',
        ],
      },
      {
        headingEn: 'Kyoto City Buses, Karasuma/Tozai Subways, ICOCA & Mandatory Bike Registration',
        bodyEn:
          'Kyoto City Transportation Bureau (www2.city.kyoto.lg.jp/kotsu/webguide/en/) operates just two municipal subway lines — the north–south Karasuma Line and the east–west Tozai Line intersecting at Karasuma Oike — supplemented by dense Kyoto City Bus routes, Keihan/Hankyu/JR commuter rail into Osaka, and smartcard payment via ICOCA.\n\nBecause Kyoto’s central basin is flat, bicycles are the everyday student vehicle: Japanese law requires Crime Prevention Registration (bohan toroku) in your name when buying a new or second-hand bike, bicycle liability insurance (mandatory under Kyoto ordinance), and parking strictly inside paid/designated cycle racks so municipal trucks do not impound your bicycle.',
        bullets: [
          'Kyoto City Buses + commuter rail (Keihan, Hankyu, JR) connect Sakyo-ku, Katsura, and Uji campuses',
          'Two municipal subways — Karasuma Line (N–S) and Tozai Line (E–W) — cross at Karasuma Oike',
          'Cycling requires statutory bohan toroku anti-theft registration, Kyoto bicycle liability insurance & designated rack parking',
        ],
      },
      {
        headingEn: 'Zairyu Card Ward-Office Registration (14 Days), National Health Insurance & Post Bank',
        bodyEn:
          'Students entering Japan on a mid-to-long-term Student visa receive a Residence Card (Zairyu Card) at major arrival airports and must visit their local Kyoto Ward Office (Kuyakusho — e.g., Sakyo Ward Office) within 14 days of moving into an address to register residency and enrol in Japan’s statutory National Health Insurance (Kokumin Kenko Hoken, which covers 70% of eligible medical bills after student-income reduction).\n\nWith the registered Zairyu Card and student ID, students open a Japan Post Bank (Yucho) account and contract a Japanese voice/data SIM. This is general information, not immigration advice — verify procedures with isa.go.jp and your Kyoto Ward Office.',
      },
      {
        headingEn: 'Co-op Seikyo Cafeterias, Nishiki/Supermarket Budgeting & Shikakugai Work Rules',
        bodyEn:
          'University Co-op (Seikyo) dining halls serve balanced, low-cost hot meals by weight and calorie count, complemented by neighbourhood supermarkets, shotengai arcades, and convenience stores.\n\nUnder Immigration Services Agency of Japan rules (isa.go.jp / studyinjapan.go.jp), Student-status holders may work part-time (arubaito) only after receiving a “Permission to Engage in Activity Other Than That Permitted under the Status of Residence Previously Granted” (Shikakugai Katsudo Kyoka) stamp/record, strictly respecting the statutory weekly hour cap during term time (typically up to 28 hours/week, with vacation-period rules and adult-entertainment prohibitions enforced strictly). Verify current limits on isa.go.jp before accepting any shift.',
      },
    ],
    faqs: [
      {
        questionEn: 'How much Japanese do I need for ward-office admin and daily life in Kyoto?',
        answerEn:
          'Kyoto University and major campuses offer English arrival guides and tutor/support desks, and ward offices provide multilingual forms, though learning survival Japanese phrases and katakana/kanji signage makes bus travel, clinics, and supermarkets far easier.',
      },
      {
        questionEn: 'How should I compare Kyoto rent and transport budgets against Tokyo?',
        answerEn:
          'Student studio rents in university wards such as Sakyo-ku and cycling commutes often lower monthly transport outlays compared with multi-train Tokyo commutes, but costs vary by building age and campus location — check your Kyoto university’s current cost-of-living sheet.',
      },
      {
        questionEn: 'Why do so many Kyoto students combine cycling with the two subway lines?',
        answerEn:
          'Because Kyoto’s municipal subway comprises just the Karasuma (north–south) and Tozai (east–west) lines meeting at Karasuma Oike, cycling across the flat basin avoids crowded tourist bus corridors — provided you complete bohan toroku registration, carry Kyoto bike insurance, and use designated cycle parking.',
      },
      {
        questionEn: 'Why should I apply early for Kyoto university International Houses?',
        answerEn:
          'University kaikan dormitories have limited rooms and fixed application windows (often 6-to-12-month stays for new arrivals), after which students transition to vetted share houses, UR flats, or private apartments.',
      },
      {
        questionEn: 'What immigration permission is required before starting a part-time job in Kyoto?',
        answerEn:
          'You must hold Immigration’s Shikakugai Katsudo Kyoka (permission to engage in activity other than that permitted) on your Residence Card and stay strictly within statutory weekly hour caps and sector restrictions on isa.go.jp and studyinjapan.go.jp.',
      },
    ],
  },

  'monash-university-malaysia-admission-guide': {
    descriptionEn:
      'Monash University Malaysia in Subang Jaya (Selangor): Australian Group of Eight degree conferral, MQA & TEQSA quality assurance, MUFY foundation route, Jeffrey Cheah School of Medicine & 6 peer schools, and EMGS Student Pass.',
    sections: [
      {
        headingEn: 'Australian Group of Eight Degree Conferral in Subang Jaya, Selangor',
        bodyEn:
          'Established in 1998 in Bandar Sunway / Subang Jaya, Selangor as Malaysia’s first foreign university branch campus, Monash University Malaysia (monash.edu.my) is a full campus of Monash University (Australia).\n\nGraduates earn a Monash University (Australia) testamur regulated simultaneously by Australia’s Tertiary Education Quality and Standards Agency (TEQSA) and the Malaysian Qualifications Agency (MQA, mqa.gov.my), while paying Malaysian ringgit (MYR) tuition and living costs in Greater Kuala Lumpur.',
      },
      {
        headingEn: 'Seven Academic Schools Including Pharmacy & Jeffrey Cheah Medicine',
        bodyEn:
          'Monash Malaysia organises bachelor’s, honours, master’s, and PhD degrees across Arts and Social Sciences, Business, Engineering, Information Technology, Science, Pharmacy, and the Jeffrey Cheah School of Medicine and Health Sciences (including clinical teaching sites in Malaysia).\n\nClinical and accredited professional degrees — such as Medicine, Pharmacy, Psychology, and Engineering — enforce strict subject prerequisites, interviews/ISAT or situational tests where applicable, and intake quotas; confirm the Subang Jaya course catalogue directly on monash.edu.my.',
      },
      {
        headingEn: 'Direct Pre-University Entry vs Monash University Foundation Year (MUFY)',
        bodyEn:
          'Undergraduate applicants qualify directly with recognized pre-university credentials (such as GCE A-Levels, STPM, IB Diploma, UEC, Australian ATAR/Year 12, Canadian OSSD, or strong Class 12 national board marks such as CBSE/ISC mapped to Monash point equivalents) plus course-specific Maths or Science prerequisites.\n\nStudents completing Year 11 / IGCSE / SPM — or needing an academic bridge — commonly complete the Monash University Foundation Year (MUFY) or Monash College Diploma pathways in Malaysia before articulating into Year 1 or Year 2; verify exact subject and score tables on monash.edu.my.',
        bullets: [
          'GCE A-Levels, STPM, International Baccalaureate (IB) Diploma, or Australian ATAR',
          'Recognised Class 12 national boards (e.g. CBSE/ISC/All-India Senior School Certificate) mapped per course',
          'Monash University Foundation Year (MUFY) for post-IGCSE/SPM/Year-11 entrants',
          'Approved diploma articulation routes (subject to credit-transfer and prerequisite rules)',
        ],
      },
      {
        headingEn: 'Course-Tiered English Proficiency Rules (IELTS, TOEFL, PTE & C1)',
        bodyEn:
          'Because all instruction and assessment run in English, applicants whose prior schooling does not satisfy Monash’s English-medium criteria submit IELTS Academic, TOEFL iBT, PTE Academic, or Cambridge C1 Advanced / C2 Proficiency scores.\n\nMonash categorises courses into distinct English-requirement levels — standard bachelor’s degrees sit at the baseline Monash threshold, whereas Medicine, Pharmacy, and select postgraduate courses stipulate higher overall and sub-band minimums; check your exact course code on monash.edu.my.',
      },
      {
        headingEn: 'Inter-Campus Exchange & Transfer Between Malaysia and Clayton/Caulfield',
        bodyEn:
          'Enrolled Monash Malaysia students in eligible non-quota degrees can apply for one- or two-semester inter-campus mobility to Monash’s Melbourne campuses (paying their home-campus Malaysia tuition on approved exchange schemes) or apply competitively for permanent inter-campus transfer.\n\nInter-campus transfers require meeting Melbourne course prerequisites, WAM (Weighted Average Mark) cut-offs, seat availability, and separate Australian Subclass 500 visa approval — neither exchange nor transfer is automatic, so confirm rules for your specific degree before enrolling.',
      },
      {
        headingEn: 'Direct Online Application, MYR Tuition & EMGS Val/Student Pass Steps',
        bodyEn:
          'International applicants submit certified transcripts, passport bio-pages, and English scores through Monash University Malaysia’s online application portal across February, July, and October intakes (not every course opens in all three intakes).\n\nOnce an unconditional offer is accepted, Student Pass processing runs through Education Malaysia Global Services (EMGS, educationmalaysia.gov.my): EMGS issues the Electronic Visa Approval Letter (eVAL), followed by single-entry travel clearance where required, post-arrival Malaysian medical screening, and endorsement of the annual Student Pass. This is general information, not immigration advice — verify current EMGS fees and timelines on educationmalaysia.gov.my.',
      },
      {
        headingEn: 'Dual MQA/Professional Accreditation Checks & Avoiding Agent Guarantees',
        bodyEn:
          'Before committing to regulated fields (Engineering under Washington Accord/BEM, Accounting, Pharmacy, or Medicine — where international students must also verify home-country medical-council licensing rules before enrolling), cross-check the programme’s listing on the Malaysian Qualifications Register (mqa.gov.my).\n\nMonash Malaysia accepts direct student applications; reject any agency claiming a “guaranteed Medicine seat” or “guaranteed EMGS visa”.',
      },
    ],
    faqs: [
      {
        questionEn: 'Who confers the degree when you graduate from Monash University Malaysia?',
        answerEn:
          'Your degree is conferred by Monash University (Australia) under Australian TEQSA and Monash academic governance, while being accredited locally in Malaysia by the Malaysian Qualifications Agency (mqa.gov.my).',
      },
      {
        questionEn: 'How does the Monash University Foundation Year (MUFY) fit into admission?',
        answerEn:
          'MUFY is a pre-university foundation year (commonly entered after IGCSE/O-Levels/SPM or Year 11) whose graduates articulate into Monash bachelor’s degrees upon meeting the target course’s MUFY score and subject prerequisites.',
      },
      {
        questionEn: 'Can Monash Malaysia students spend a semester at Monash in Melbourne?',
        answerEn:
          'Eligible students in participating degrees can apply for inter-campus exchange to Melbourne (subject to WAM, seat caps, and visa approval), while permanent transfers require a separate competitive assessment and Australian tuition.',
      },
      {
        questionEn: 'Do Medicine and Pharmacy require higher English scores than standard Monash degrees?',
        answerEn:
          'Yes — Monash groups programmes into tiered English levels, with clinical and health degrees setting higher overall and individual-band minimums in IELTS, TOEFL iBT, or PTE Academic on monash.edu.my.',
      },
      {
        questionEn: 'How is the Malaysian Student Pass processed after accepting a Monash offer?',
        answerEn:
          'Monash Malaysia lodges your Student Pass file through Education Malaysia Global Services (EMGS, educationmalaysia.gov.my) to obtain the eVAL before travel, followed by post-arrival medical screening in Malaysia.',
      },
    ],
  },

  'shanghai-jiao-tong-university-admission-for-international-students': {
    descriptionEn:
      'Shanghai Jiao Tong University (SJTU) international admissions via isc.sjtu.edu.cn: Minhang & Xuhui campuses, UM-SJTU Joint Institute & Antai/Medicine schools, UG entrance test vs PG supervisor pre-admission, and SJTU/CSC scholarships.',
    sections: [
      {
        headingEn: 'SJTU’s Minhang & Xuhui Research Campuses and Flagship Joint Institutes',
        bodyEn:
          'Founded in 1896 as Nanyang Public School in Shanghai, Shanghai Jiao Tong University (en.sjtu.edu.cn) is a C9 League national research university operating primarily across its main Minhang Campus, historic urban Xuhui Campus, and Chongqing South Road SJTU School of Medicine campus.\n\nInternational applicants target SJTU for naval architecture & ocean engineering, mechanical/electrical engineering, computer science & AI, clinical medicine, Antai College of Economics and Management, and international joint schools such as the UM–SJTU Joint Institute (with the University of Michigan) and SJTU Paris Elite Institute of Technology.',
      },
      {
        headingEn: 'Apply Online Through the SJTU International Student Center (isc.sjtu.edu.cn)',
        bodyEn:
          'Degree-seeking international admissions are administered centrally on the SJTU International Student Center portal (isc.sjtu.edu.cn, linked from en.sjtu.edu.cn/admission/), where annual undergraduate and graduate brochures, scholarship matrices, and rolling round deadlines are posted.\n\nSubmit your dossier directly inside SJTU’s Study@SJTU online portal; SJTU never delegates admission decisions to paid agents, and any promise of a “guaranteed SJTU seat” is fraudulent.',
      },
      {
        headingEn: 'Undergraduate Entrance Assessments vs Graduate School Review',
        bodyEn:
          'SJTU separates international undergraduate and postgraduate admission pipelines. Undergraduate candidates submit senior-secondary transcripts, standardized international curriculum scores (such as SAT/ACT, IB, A-Levels, or national exam results where held), language proof, and sit SJTU’s academic/aptitude assessment and interview rounds.\n\nMaster’s and PhD candidates apply directly to a named SJTU school and discipline (mostly for September autumn entry) with bachelor’s/master’s transcripts, two academic references, a study/research proposal, and optional or school-recommended GRE/GMAT scores.',
      },
      {
        headingEn: 'Securing Faculty Supervisor Pre-Admission for SJTU Master’s & PhD Tracks',
        bodyEn:
          'Across SJTU’s engineering, science, and biomedical graduate schools, identifying an aligned faculty advisor early — and obtaining a signed Supervisor Acceptance / Pre-Admission Form where specified by the target school’s brochure — is a pivotal part of competitive evaluation.\n\nReview faculty lab publications on the target SJTU school website and email a concise CV, transcript summary, and tailored research statement well ahead of the winter/spring scholarship rounds.',
      },
      {
        headingEn: 'SJTU Municipal/University Scholarships & CSC Type-B Hosting',
        bodyEn:
          'Incoming international students can apply simultaneously (within designated scholarship rounds) for the Chinese Government Scholarship (CSC Type B Chinese University Program on campuschina.org paired with Study@SJTU), Shanghai Government Scholarships (SGS), and multi-tier SJTU International Student Scholarships covering full or partial tuition, accommodation, and/or stipends.\n\nScholarship deadlines fall months earlier than self-funded final rounds — verify exact dates and dual-portal steps on isc.sjtu.edu.cn and campuschina.org.',
      },
      {
        headingEn: 'HSK vs IELTS/TOEFL Rules, Visa Paperwork & Arrival Checklist',
        bodyEn:
          'Chinese-medium undergraduate and graduate majors stipulate HSK certificates (commonly HSK 5+ depending on major), whereas English-taught bachelor’s tracks (such as UM–SJTU Joint Institute engineering majors) and English-medium graduate programmes require IELTS Academic or TOEFL iBT unless waived by prior English-medium degrees.',
        bullets: [
          'Verify whether your target SJTU school/joint institute teaches in English or Chinese on isc.sjtu.edu.cn',
          'Contact prospective SJTU graduate supervisors early if your school uses Supervisor Acceptance Letters',
          'Upload notarised transcripts, passport, study plan, two references, non-criminal record & physical check',
          'Submit on Study@SJTU (and campuschina.org if seeking CSC Type B) before your round closes, then apply for an X1 student visa using SJTU’s Admission Notice — verify current consular rules officially',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which SJTU schools and joint institutes attract English-track international students?',
        answerEn:
          'Alongside English-medium master’s and PhD programmes across engineering, computing, life sciences, and Antai Business, the UM–SJTU Joint Institute offers English-taught undergraduate and graduate engineering degrees on the Minhang Campus.',
      },
      {
        questionEn: 'Is a supervisor acceptance letter needed for SJTU graduate applications?',
        answerEn:
          'Many SJTU engineering and science schools either require or strongly weight a provisional Supervisor Acceptance Form during research master’s and doctoral review; check your target school’s annual table on isc.sjtu.edu.cn.',
      },
      {
        questionEn: 'What language certificates apply to Chinese- vs English-taught SJTU degrees?',
        answerEn:
          'Chinese-taught programmes require HSK at the published band, while English-taught programmes require TOEFL iBT or IELTS Academic (with documented waivers for qualifying English-medium degrees).',
      },
      {
        questionEn: 'How do I apply for a CSC scholarship hosted by Shanghai Jiao Tong University?',
        answerEn:
          'For CSC Type B, applicants complete both the China Scholarship Council application on campuschina.org (using SJTU’s agency code) and SJTU’s online application on isc.sjtu.edu.cn within the early scholarship window.',
      },
      {
        questionEn: 'Where do I submit my official SJTU international application?',
        answerEn:
          'Directly on the Study@SJTU online portal run by SJTU’s International Student Center (isc.sjtu.edu.cn) — no third-party agency is needed or able to guarantee admission.',
      },
    ],
  },

  'tokyo-metropolitan-university-admission-guide': {
    descriptionEn:
      'Tokyo Metropolitan University (TMU, tmu.ac.jp) international admissions: Tokyo Metropolitan Government public university at Minami-Osawa, Hino & Arakawa, EJU undergraduate Special Selection, English STEM graduate/researcher routes, and Tokyo Global Partner scholarships.',
    sections: [
      {
        headingEn: 'Tokyo’s Public Metropolitan University Across Minami-Osawa, Hino & Arakawa',
        bodyEn:
          'Operated by the Tokyo Metropolitan Public University Corporation (founded by the Tokyo Metropolitan Government and completely separate from the national University of Tokyo), Tokyo Metropolitan University (TMU, tmu.ac.jp/english/) anchors its main campus in Minami-Osawa (Hachioji, western Tokyo), paired with the Hino Campus (Systems Design — aerospace, mechanical, electronic, and computer systems) and the Arakawa Campus (Health Sciences).\n\nTMU’s seven faculties and corresponding graduate schools span Humanities and Social Sciences, Law and Politics, Economics and Business Administration, Science, Urban Environmental Sciences, Systems Design, and Health Sciences.',
      },
      {
        headingEn: 'Undergraduate Special Selection for International Students (EJU + TMU Exam)',
        bodyEn:
          'Undergraduate degrees at TMU are delivered predominantly in Japanese. International bachelor’s candidates enter through TMU’s Special Selection for Privately Financed International Students, which combines designated subjects from JASSO’s Examination for Japanese University Admission for International Students (EJU — Japanese as a Foreign Language plus faculty-required Japan & the World, Mathematics Course 1/2, and Science subjects) with TMU’s own secondary subject/essay test and oral interview.\n\nSeveral faculties also require an external English score (TOEFL iBT or TOEIC/IELTS as specified) and publish distinct schedules depending on residence status — verify the annual Japanese-language guideline booklet on tmu.ac.jp/english/admission.html.',
        bullets: [
          'Two-stage screening: designated EJU subjects/sessions + TMU faculty written exam and interview',
          'Many science, engineering, and economics faculties additionally require an external TOEFL/English score sheet',
          'Check exact EJU sitting windows (June/November) accepted for your target TMU faculty each year',
        ],
      },
      {
        headingEn: 'English-Supervised Graduate Schools, Tokyo Global Partners & Research Students',
        bodyEn:
          'At master’s and doctoral levels — particularly inside Science, Urban Environmental Sciences, and Systems Design at Minami-Osawa and Hino — international candidates can complete thesis/doctoral research in English under consenting faculty supervisors, including special English-track doctoral fellowships such as TMU’s Tokyo Global Partner Scholarship Program where advertised.\n\nApplicants targeting standard Japanese/English graduate entrance exams frequently enrol first as a non-degree International Research Student (Kenkyusei) via TMU’s International Center (ic.tmu.ac.jp) after obtaining prior faculty supervisor consent, then sit the graduate school examination in Tokyo.',
      },
      {
        headingEn: 'Metropolitan Tuition Waivers, MEXT & Privately Financed Stipends',
        bodyEn:
          'As a Tokyo metropolitan public university, TMU charges public-sector Japanese yen admission and annual tuition rates (distinct from higher private-university fees) and administers partial or full tuition-exemption/reduction reviews for eligible enrolled students alongside JASSO Honors Scholarships, MEXT embassy/university-recommended awards, and TMU international fellowships.\n\nEligibility, GPA rules, and monthly stipends are set annually on tmu.ac.jp and studyinjapan.go.jp — never pay third parties claiming “guaranteed MEXT or TMU scholarships”.',
        bullets: [
          'Public metropolitan tuition structure plus competitive half/full tuition-fee exemption applications',
          'Participation in MEXT Scholarships, JASSO Monbukagakusho Honors, and TMU doctoral fellowship calls',
          'All financial-aid selections are merit- and need-screened directly by TMU and public agencies',
        ],
      },
      {
        headingEn: 'JLPT/EJU vs TOEFL/IELTS Preparation & Certificate of Eligibility (CoE)',
        bodyEn:
          'Match your test timeline to your entry level: Japanese-medium undergraduates prioritise EJU Japanese + Science/Maths (plus TOEFL where required by the faculty), whereas English-track graduate/doctoral applicants prepare TOEFL iBT or IELTS Academic and contact a TMU lab supervisor months before the application window.\n\nFollowing admission, TMU coordinates Certificate of Eligibility (CoE) filings for Japan’s Student residence status. This is general information, not immigration advice — verify current CoE and consular visa steps on studyinjapan.go.jp and ic.tmu.ac.jp.',
      },
    ],
    faqs: [
      {
        questionEn: 'How is Tokyo Metropolitan University (TMU) different from the University of Tokyo (UTokyo)?',
        answerEn:
          'TMU (tmu.ac.jp) is a public university funded by the Tokyo Metropolitan Government across Minami-Osawa, Hino, and Arakawa campuses, whereas the University of Tokyo (u-tokyo.ac.jp) is a separate national university corporation.',
      },
      {
        questionEn: 'How does TMU’s undergraduate Special Selection for International Students work?',
        answerEn:
          'Applicants submit required EJU subject scores (and TOEFL/English scores where stipulated by the faculty) and sit TMU’s own faculty entrance examination and interview in Japanese.',
      },
      {
        questionEn: 'Is EJU required for graduate Master’s or PhD applicants at TMU?',
        answerEn:
          'No — EJU is an undergraduate admission exam; graduate schools evaluate bachelor’s/master’s transcripts, supervisor research alignment, language proof (Japanese or TOEFL/IELTS), and graduate-school exams.',
      },
      {
        questionEn: 'Which TMU campuses host English-friendly STEM graduate research?',
        answerEn:
          'Science and Urban Environmental Sciences at Minami-Osawa and Systems Design (aerospace, robotics, mechanical, and ICT) at Hino regularly supervise international master’s and doctoral researchers in English; confirm lab availability on tmu.ac.jp/english/.',
      },
      {
        questionEn: 'Where are current TMU tuition rates, fee waivers, and graduate calls published?',
        answerEn:
          'On TMU’s official English Admissions page (tmu.ac.jp/english/admission.html) and International Center site (ic.tmu.ac.jp).',
      },
    ],
  },

  'ucsi-university-admission-guide': {
    descriptionEn:
      'UCSI University international admissions (ucsiuniversity.edu.my): mandatory annual Co-Operative (Co-Op) work placements, Kuala Lumpur vs Springhill Hospital vs Kuching campuses, MQA register checks, EMGS Student Pass, and NMC medical caveats.',
    sections: [
      {
        headingEn: 'Mandatory Co-Operative (Co-Op) Placements & Institute of Music Heritage',
        bodyEn:
          'Headquartered at UCSI Heights in Taman Connaught (Cheras), Kuala Lumpur, UCSI University (ucsiuniversity.edu.my) is a comprehensive Malaysian private university distinguished by its Co-Operative Education (Co-Op) model — embedding at least two months of structured industry placement after each academic year across participating degrees so graduates accumulate multi-employer work logs before finishing.\n\nAlongside engineering, computing, pharmacy, business, architecture, and medicine, UCSI’s Institute of Music is widely recognised in Southeast Asia for classical and contemporary performance degrees, with programmes regulated by the Malaysian Qualifications Agency (MQA).',
        bullets: [
          'Malaysian private university headquartered at UCSI Heights, Cheras, Kuala Lumpur',
          'Multi-year Co-Operative (Co-Op) placement model integrated across non-clinical bachelor’s degrees',
          'Distinctive Institute of Music conservatory degrees alongside Pharmacy, Medicine, Engineering & Computing',
          'Programmes subject to Malaysian Qualifications Agency (MQA) Provisional or Full Accreditation',
        ],
      },
      {
        headingEn: 'Matching Your Degree to Kuala Lumpur, Springhill (Port Dickson) or Kuching',
        bodyEn:
          'UCSI divides faculties across three distinct Malaysian campuses (ucsiuniversity.edu.my/campuses), so verifying campus location before booking housing or flights is essential.\n\nCheras in Kuala Lumpur hosts Engineering, Computing, Business, Architecture, Applied Sciences, Social Sciences, and Music; the Springhill Campus in Lukut, Port Dickson (Negeri Sembilan) sits directly beside UCSI Hospital as the clinical hub for Medicine (MD), Nursing, and Optometry/Health Sciences; and the Kuching Campus in Sarawak specialises in Hospitality, Culinary Arts, Tourism, Event Management, and Business.',
        bullets: [
          'Kuala Lumpur Campus (Cheras): main urban campus for Engineering, Computing, Pharmacy, Music, Architecture & Business',
          'Springhill Campus (Port Dickson, Negeri Sembilan): clinical health precinct adjacent to UCSI Hospital for MD & Health Sciences',
          'Kuching Campus (Sarawak, Borneo): dedicated hub for Hospitality, Culinary Arts, Tourism, Events & Commerce',
        ],
      },
      {
        headingEn: 'Foundation-to-Degree Ladders, Music Auditions & Intake Windows',
        bodyEn:
          'Students holding IGCSE / O-Levels / SPM can enter UCSI’s one-year Foundation in Science or Foundation in Arts before progressing into three- or four-year Honours degrees, whereas A-Level, STPM, IB, UEC, Australian Year 12, or Class 12 board qualifiers apply directly to bachelor’s Year 1 (with portfolio or live/recorded audition checks for Music and Architecture).\n\nConfirm intake months (commonly January, May, and September for general faculties, with single/annual intakes for Medicine and Pharmacy) on ucsiuniversity.edu.my.',
      },
      {
        headingEn: 'MQA Register Verification, IELTS/TOEFL & EMGS Student Pass Workflow',
        bodyEn:
          'International applicants submit academic transcripts, passport copies, health declarations, and English proficiency scores (IELTS Academic, TOEFL iBT, PTE Academic, Cambridge English, or MUET at the MQA-mandated band for their discipline — or sit UCSI’s Intensive English bridge where permitted by EMGS rules).\n\nCheck whether your exact course holds Full Accreditation on the Malaysian Qualifications Register or Provisional Accreditation on MQA’s portal. After offer acceptance, UCSI lodges your eVAL and Student Pass application with Education Malaysia Global Services (educationmalaysia.gov.my), including mandatory pre- and post-arrival medical screening. This is general information, not immigration advice — verify steps on educationmalaysia.gov.my.',
      },
      {
        headingEn: 'Home-Country Medical Licensing & India NMC / NEET-UG Compliance Check',
        bodyEn:
          'Applicants targeting UCSI’s Doctor of Medicine (MD) at Springhill must verify home-country medical-council recognition before paying any deposit. For Indian citizens specifically, National Medical Commission (nmc.org.in) Foreign Medical Graduate Licentiate (FMGL) Regulations require qualifying in NEET-UG prior to foreign admission alongside meeting mandatory course-duration, medium-of-instruction, clinical-clerkship, local-registration eligibility in Malaysia, and Indian NExT/FMGE licensing rules.\n\nReject any recruitment agent promising “guaranteed NMC registration” or “guaranteed medical seats”; verify statutory rules directly on nmc.org.in and Malaysian Medical Council / MQA registers before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does UCSI University’s Co-Op placement differ from a single final-year internship?',
        answerEn:
          'Participating UCSI bachelor’s degrees schedule structured two-month Co-Op industry placements at the end of each academic year rather than a single placement at graduation; confirm Co-Op modules on your specific course page.',
      },
      {
        questionEn: 'How do I check a UCSI programme’s accreditation status in Malaysia?',
        answerEn:
          'Search the exact programme title and campus on the Malaysian Qualifications Agency’s Malaysian Qualifications Register (for Full Accreditation) or Provisional Accreditation list on mqa.gov.my.',
      },
      {
        questionEn: 'Where is UCSI’s Doctor of Medicine (MD) programme taught?',
        answerEn:
          'UCSI’s clinical medical and nursing precinct operates at the Springhill Campus adjacent to UCSI Hospital in Port Dickson (Negeri Sembilan), separate from the Cheras campus in Kuala Lumpur; confirm phase-by-phase campus schedules on ucsiuniversity.edu.my/campuses.',
      },
      {
        questionEn: 'What statutory checks must Indian citizens complete before studying Medicine at UCSI?',
        answerEn:
          'Indian citizens must qualify in NEET-UG before enrolling abroad and independently verify that programme duration, internship, and local licensing eligibility satisfy every clause of India’s NMC FMGL Regulations on nmc.org.in.',
      },
      {
        questionEn: 'Who processes the Malaysian Student Pass for UCSI international students?',
        answerEn:
          'Education Malaysia Global Services (EMGS, educationmalaysia.gov.my) coordinates the Electronic Visa Approval Letter (eVAL), health screening, and Malaysian Immigration Student Pass endorsement.',
      },
    ],
  },

  'xiamen-university-malaysia-admission-guide': {
    descriptionEn:
      'Xiamen University Malaysia (XMUM, xmu.edu.my) in Sepang, Selangor: China’s first overseas Double First-Class branch campus, English-taught STEM/Business/Marine degrees vs Chinese Studies/TCM, apply.xmu.edu.my portal, MQA status, and EMGS Student Pass.',
    sections: [
      {
        headingEn: 'China’s Overseas Research Branch Campus in Sepang, Selangor',
        bodyEn:
          'Located in Bandar Sunsuria, Sepang (Selangor) — near Kuala Lumpur International Airport (KLIA) and Putrajaya — Xiamen University Malaysia (XMUM, xmu.edu.my) is the first overseas branch campus established by a Double First-Class Chinese research university.\n\nEnrolled students study on XMUM’s 150-acre Malaysian campus and earn bachelor’s, master’s, and doctoral degrees conferred by Xiamen University (China) while regulated locally by Malaysia’s Ministry of Higher Education and the Malaysian Qualifications Agency (mqa.gov.my).',
      },
      {
        headingEn: 'English-Medium Faculties vs Chinese Studies & Traditional Chinese Medicine',
        bodyEn:
          'Nearly all XMUM programmes — spanning New Energy Science & Engineering, Artificial Intelligence, Computer Science, Software Engineering, Cyber Security, Electrical & Electronics, Data Science, Marine Biotechnology & Marine Environmental Chemistry, Mathematics, Physics, Chemical Engineering, International Business, Accounting, Finance, E-Commerce, Journalism, Advertising, and English — are taught and examined in English.\n\nTwo notable exceptions use Chinese (or bilingual Chinese-English instruction): Chinese Studies and Traditional Chinese Medicine (TCM); verify medium of instruction and clinical/language prerequisites on each XMUM programme sheet at xmu.edu.my.',
      },
      {
        headingEn: 'Academic Prerequisites & Direct Submission on apply.xmu.edu.my',
        bodyEn:
          'International applicants apply directly via XMUM’s online portal (apply.xmu.edu.my) following the published Guidelines for International Students (xmu.edu.my/admissions/international-students-guidelines) across February, April, and September intakes (with specific majors restricted to selected intakes).\n\nDirect bachelor’s entry accepts GCE A-Levels, STPM, IB Diploma, UEC, XMUM Foundation (in Science, IT, or Arts & Social Science), or recognized overseas Year-12 qualifications meeting subject-specific Mathematics/Physics/Chemistry/Biology grades; upload certified transcripts, graduation certificates, passport scan, health declaration, and application-fee receipt.',
      },
      {
        headingEn: 'Programme-Specific IELTS, TOEFL & PTE Academic Cut-Offs',
        bodyEn:
          'Under MQA and XMUM international admission guidelines, non-native English applicants entering English-medium foundations, bachelor’s, or postgraduate degrees submit IELTS Academic, TOEFL iBT, PTE Academic, Cambridge English, or MUET scores meeting the minimum band assigned to their specific discipline (for example, Journalism/English/Communication and Medicine/TCM vs Engineering/Computing/Business).\n\nConfirm the exact test score table for your major on xmu.edu.my/admissions/how-to-apply before registering.',
      },
      {
        headingEn: 'MYR Tuition, Merit Scholarships & MQA Accreditation Register',
        bodyEn:
          'XMUM publishes annual Malaysian ringgit (MYR) tuition schedules, on-campus twin-room residence fees, and entrance merit scholarships/tuition-waiver tiers tied to pre-university exam grades on xmu.edu.my.\n\nCross-check your chosen degree’s MQA accreditation record on mqa.gov.my and — for regulated professions such as Accounting, Engineering, or Traditional Chinese Medicine — verify statutory board recognition in the country where you intend to work.',
      },
      {
        headingEn: 'EMGS eVAL Processing, Sepang Arrival Medicals & Student Pass Renewal',
        bodyEn:
          'Once you accept an XMUM Offer Letter, XMUM’s Visa Unit submits your passport, academic documents, and pre-arrival health forms to Education Malaysia Global Services (educationmalaysia.gov.my) for Electronic Visa Approval Letter (eVAL) issuance.\n\nDo not travel to Malaysia on a tourist pass expecting conversion — wait for your official eVAL (and single-entry visa if required for your passport), complete the mandatory post-arrival EMGS clinic medical screening within seven days of landing at KLIA, and maintain required attendance/CGPA for annual Student Pass renewal. This is general information, not immigration advice; verify current rules on educationmalaysia.gov.my.',
      },
    ],
    faqs: [
      {
        questionEn: 'Who awards the degree at Xiamen University Malaysia (XMUM)?',
        answerEn:
          'Degrees are conferred by Xiamen University (China) while every programme offered at the Sepang campus is regulated in Malaysia under the Malaysian Qualifications Agency (mqa.gov.my).',
      },
      {
        questionEn: 'Which XMUM programmes teach in Mandarin rather than English?',
        answerEn:
          'All XMUM degrees are taught in English except Chinese Studies (taught in Chinese) and Traditional Chinese Medicine (bilingual Chinese and English); verify exact language requirements on xmu.edu.my.',
      },
      {
        questionEn: 'Where do international applicants upload documents for XMUM?',
        answerEn:
          'Directly on XMUM’s official online application portal at apply.xmu.edu.my after reviewing xmu.edu.my/admissions/international-students-guidelines.',
      },
      {
        questionEn: 'Do all XMUM majors share the same IELTS or TOEFL score requirement?',
        answerEn:
          'No — minimum IELTS, TOEFL iBT, PTE Academic, or Cambridge scores follow MQA discipline standards and vary between STEM/Business and language-intensive majors; check your course row on xmu.edu.my.',
      },
      {
        questionEn: 'Can I fly to Kuala Lumpur before EMGS issues my XMUM eVAL?',
        answerEn:
          'International students should wait until EMGS (educationmalaysia.gov.my) issues the Electronic Visa Approval Letter (eVAL) and any required Single-Entry Visa before travelling to Malaysia for enrolment; verify current immigration instructions with XMUM’s Visa Unit.',
      },
    ],
  },
};
