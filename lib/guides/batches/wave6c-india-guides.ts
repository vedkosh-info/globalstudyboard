import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 6C — Dedicated University Admission Guides for 14 Categorized Indian
// Profiles (lifting India guided coverage to 263/263 = 100.0%):
//   - CNLU Patna, NIT Kurukshetra, AIIMS Raipur, NIT Hamirpur,
//     NIT Uttarakhand, UPES Dehradun, NIT Silchar, Tezpur University,
//     AIIMS Guwahati, IIM Ranchi, BIT Mesra, MGPGIDS Puducherry,
//     AIIMS Bibinagar, IIM Nagpur
//
// All facts and URLs verified live HTTP 200 against official Tier-1 portals on 2026-12-04.
// ─────────────────────────────────────────────────────────────────────────────

export const WAVE6C_INDIA_GUIDES: Guide[] = [
  {
    slug: 'cnlu-patna-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'CNLU Patna Admission Guide: CLAT LL.B., 3-Year LL.B. & CSDF',
    descriptionEn:
      'Step-by-step admission guide to Chanakya National Law University (CNLU) in Mithapur, Patna: CLAT 5-year B.A./B.B.A. LL.B. & LL.M., 3-Year LL.B., M.Sc. Cyber Security (CSDF), Ph.D., and Study in India.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus in Bihar', value: 'Public National Law University at Nyaya Nagar, Mithapur, Patna, Bihar' },
      { label: 'Undergraduate law tracks', value: '5-year B.A., LL.B. (Hons.) & B.B.A., LL.B. (Hons.) via CLAT + 3-Year LL.B. (Hons.)' },
      { label: 'Postgraduate & cyber forensics', value: '1-Year LL.M., 2-Year M.Sc. in Cyber Security & Digital Forensics (CSDF) & PG Diplomas' },
      { label: 'Research & global entry', value: 'Ph.D., LL.D. & Study in India / foreign-candidate notifications on cnlu.ac.in' },
    ],
    sections: [
      {
        headingEn: 'Nyaya Nagar campus in Patna & CNLU’s law and cyber-forensics portfolio',
        bodyEn:
          'Situated at Nyaya Nagar in Mithapur, Patna, Bihar, Chanakya National Law University (CNLU) combines five-year integrated honours law degrees—B.A., LL.B. (Hons.) and B.B.A., LL.B. (Hons.)—with a three-year LL.B. (Hons.) degree, a one-year Master of Laws (LL.M.), postgraduate diplomas, Ph.D. and LL.D. research programmes, and specialised technology-law offerings through its Cyber Security & Digital Forensics Centre (CSDFC) and DPIIT-IPR Chair.',
        sourceUrls: [
          'https://www.cnlu.ac.in/under-graduate-courses/',
          'https://www.cnlu.ac.in/post-graduate-courses/',
          'https://www.cnlu.ac.in/admissions/',
        ],
      },
      {
        headingEn: 'CLAT five-year integrated law, 3-Year LL.B. & Bihar counselling steps',
        audience: 'domestic',
        bodyEn:
          'Domestic Class 12 qualifiers enter CNLU’s five-year B.A., LL.B. (Hons.) and B.B.A., LL.B. (Hons.) programmes through Common Law Admission Test (CLAT) merit and counselling rounds, while graduates can also track CNLU’s three-year LL.B. (Hons.) regulations and admission notices on cnlu.ac.in/admissions/. Candidates complete seat confirmation, proforma uploads, and fee submission under CNLU’s annual Admission Process notifications.',
        sourceUrls: [
          'https://www.cnlu.ac.in/under-graduate-courses/',
          'https://www.cnlu.ac.in/admissions/',
        ],
      },
      {
        headingEn: 'One-Year LL.M., M.Sc. Cyber Security & Digital Forensics, and Ph.D.',
        bodyEn:
          'At postgraduate level, CNLU offers the one-year LL.M. (admitted via CLAT PG and university merit/counselling rounds) alongside the four-semester M.Sc. in Cyber Security and Digital Forensics (M.Sc. CSDF) run by CSDFC—plus short blended certificate courses with C-DAC Patna—and annual Ph.D. entrance selections.',
        sourceUrls: [
          'https://www.cnlu.ac.in/post-graduate-courses/',
          'https://www.cnlu.ac.in/admissions/',
        ],
      },
      {
        headingEn: 'Study in India & overseas applicant verification at CNLU Patna',
        audience: 'international',
        bodyEn:
          'CNLU’s navigation and admissions pages include a Study in India admission-procedure link alongside annual prospectus and eligibility circulars for foreign nationals and NRI-category applicants. Rules change frequently — verify current CLAT/CNLU seat matrices, fee refund policies, and Indian Student Visa requirements on cnlu.ac.in before acting.',
        sourceUrls: [
          'https://www.cnlu.ac.in/under-graduate-courses/',
          'https://www.cnlu.ac.in/admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What postgraduate degrees does CNLU Patna offer beyond the one-year LL.M.?',
        answerEn:
          'Alongside its one-year Master of Laws (LL.M.), CNLU’s Cyber Security & Digital Forensics Centre offers a two-year (four-semester) M.Sc. in Cyber Security and Digital Forensics (M.Sc. CSDF), PG Diplomas, and Ph.D./LL.D. research programmes.',
        sourceUrls: ['https://www.cnlu.ac.in/post-graduate-courses/', 'https://www.cnlu.ac.in/admissions/'],
      },
      {
        questionEn: 'Which undergraduate law degrees are taught at CNLU Patna?',
        answerEn:
          'CNLU offers five-year integrated B.A., LL.B. (Hons.) and B.B.A., LL.B. (Hons.) programmes entered via CLAT as well as a three-year LL.B. (Hons.) course.',
        sourceUrls: ['https://www.cnlu.ac.in/under-graduate-courses/', 'https://www.cnlu.ac.in/admissions/'],
      },
    ],
    relatedExamSlugs: ['clat'],
    relatedCollegeSlugs: ['cnlu-patna', 'iit-patna', 'nit-patna', 'iim-bodh-gaya'],
    relatedGuideSlugs: [
      'clat-eligibility-and-exam-pattern',
      'how-to-get-admission-in-nalsar-hyderabad',
      'aiu-equivalence-certificate-foreign-boards-and-degrees-india',
    ],
    sources: [
      { label: 'Chanakya National Law University — Undergraduate Law Courses (B.A., LL.B., B.B.A., LL.B. & 3-Year LL.B.)', url: 'https://www.cnlu.ac.in/under-graduate-courses/' },
      { label: 'Chanakya National Law University — Postgraduate Courses (One-Year LL.M. & M.Sc. CSDF)', url: 'https://www.cnlu.ac.in/post-graduate-courses/' },
      { label: 'Chanakya National Law University — Admissions, CLAT Notifications & Ph.D. Calls', url: 'https://www.cnlu.ac.in/admissions/' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['CNLU Patna admission guide', 'Chanakya National Law University CLAT', 'CNLU MSc Cyber Security Digital Forensics', 'CNLU 3 year LLB LLM'],
    tags: ['law', 'law-entrance-preparation', 'university-specific-admissions'],
  },

  {
    slug: 'nit-kurukshetra-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIT Kurukshetra Admission Guide: JEE Main, VLSI, AI/ML & PG',
    descriptionEn:
      'Complete admission guide to NIT Kurukshetra in Haryana: JoSAA B.Tech. (Computer, IT, AI & ML, Microelectronics & VLSI, IIoT, Robotics), CCMT M.Tech., CCMN M.Sc., MCA, and MBA.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Haryana INI status', value: 'Public technical university in Kurukshetra, Haryana (INI status December 2008)' },
      { label: 'Computing & VLSI intakes', value: 'B.Tech. Computer Engg (210), IT (140), AI & ML (60), plus Microelectronics & VLSI and IIoT' },
      { label: 'Centralised counselling', value: 'JEE (Main) via JoSAA for B.Tech.; GATE via CCMT for M.Tech.; JAM via CCMN for M.Sc.' },
      { label: 'Management & applications', value: 'MBA via CAT/GMAT/CMAT/MAT + GD/PI; MCA in Computer Applications; Ph.D. rounds' },
    ],
    sections: [
      {
        headingEn: 'Kurukshetra engineering, VLSI, energy & computing departments',
        bodyEn:
          'Recognised as an Institute of National Importance in December 2008 in Kurukshetra, Haryana, National Institute of Technology Kurukshetra spans Civil Engineering, Computer Engineering (offering B.Tech. in Computer Engineering with a 210-seat intake, Information Technology with 140 seats, and Artificial Intelligence & Machine Learning with 60 seats), Electronics & Communication Engineering (ECE and Industrial IoT curricula), Electrical Engineering, Mechanical Engineering (dating to 1963, covering Mechanical, Production & Industrial, and Robotics & Automation), Energy Science and Engineering, VLSI Design and Systems Engineering (offering B.Tech. in Microelectronics and VLSI Engineering), Architecture, Mathematics & Computing, Physics, Chemistry, Computer Applications, Business Administration, and Humanities & Social Sciences.',
        sourceUrls: [
          'https://nitkkr.ac.in/about-us/',
          'https://nitkkr.ac.in/programmes/',
          'https://nitkkr.ac.in/about-us-me/',
          'https://nitkkr.ac.in/department-energy-science-and-engineering/',
          'https://nitkkr.ac.in/department-of-vlsi-design-and-systems-engineering/',
        ],
      },
      {
        headingEn: 'JEE (Main) JoSAA B.Tech. seat allocation in Haryana & all-India pools',
        audience: 'domestic',
        bodyEn:
          'Undergraduate B.Tech. admissions at NIT Kurukshetra are filled on JEE (Main) scores through Joint Seat Allocation Authority (JoSAA) counselling across Home State (Haryana) and Other State quotas, followed by institute verification, roll-sheet registration, and fee payment.',
        sourceUrls: [
          'https://nitkkr.ac.in/education-admission-system/',
          'https://nitkkr.ac.in/about-us/',
        ],
      },
      {
        headingEn: 'CCMT M.Tech., CCMN M.Sc., MCA, MBA (CAT/GMAT/CMAT/MAT) & Ph.D.',
        bodyEn:
          'Postgraduate M.Tech. seats admit GATE-qualified candidates (eligible for GATE scholarships) via Centralized Counselling for M.Tech./M.Arch./M.Plan. (CCMT), while two-year M.Sc. programmes admit IIT JAM qualifiers via CCMN. NIT Kurukshetra also runs MCA in the Department of Computer Applications, two-year MBA admissions screened on CAT, GMAT, CMAT, and MAT scores followed by group discussion and personal interview, and doctoral Ph.D. research across all departments and schools.',
        sourceUrls: [
          'https://nitkkr.ac.in/education-admission-system/',
          'https://nitkkr.ac.in/about-us-elec/',
        ],
      },
      {
        headingEn: 'Overseas, NRI & OCI engineering pathways for NIT Kurukshetra',
        audience: 'international',
        bodyEn:
          'Foreign nationals, OCI/PIO cardholders, and NRI students targeting NIT Kurukshetra track Government of India technical-education channels (such as DASA, Study in India, and ICCR fellowships) alongside institute admission circulars on nitkkr.ac.in. Rules change frequently — verify annual branch intakes, fee schedules, and Indian Student Visa rules on official portals before acting.',
        sourceUrls: [
          'https://nitkkr.ac.in/education-admission-system/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which specialized computing, semiconductor, and automation B.Tech. tracks run at NIT Kurukshetra?',
        answerEn:
          'NIT Kurukshetra’s departmental pages detail B.Tech. programmes in Computer Engineering, Information Technology, Artificial Intelligence & Machine Learning, Microelectronics and VLSI Engineering, Industrial IoT (ECE), Production & Industrial Engineering, and Robotics & Automation.',
        sourceUrls: [
          'https://nitkkr.ac.in/about-us/',
          'https://nitkkr.ac.in/programmes/',
          'https://nitkkr.ac.in/about-us-me/',
          'https://nitkkr.ac.in/department-of-vlsi-design-and-systems-engineering/',
        ],
      },
      {
        questionEn: 'Which entrance scores are accepted for MBA admission at NIT Kurukshetra?',
        answerEn:
          'NIT Kurukshetra’s Education & Admission System page specifies that MBA candidates are shortlisted using CAT, GMAT, CMAT, or MAT scores followed by group discussion and interview rounds.',
        sourceUrls: ['https://nitkkr.ac.in/education-admission-system/'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'iit-jam', 'nimcet', 'cat', 'gmat', 'cmat', 'mat'],
    relatedCollegeSlugs: ['nit-kurukshetra', 'iim-rohtak', 'mdi-gurgaon', 'ashoka-university'],
    relatedGuideSlugs: [
      'josaa-counselling-process-explained',
      'coap-and-ccmt-mtech-counselling-through-gate-explained',
      'dasa-scheme-for-foreign-and-nri-students',
    ],
    sources: [
      { label: 'NIT Kurukshetra — Admission Process & Education System (JoSAA, CCMT, CCMN & MBA)', url: 'https://nitkkr.ac.in/education-admission-system/' },
      { label: 'NIT Kurukshetra — Computer Engineering, IT & AI/ML Intakes', url: 'https://nitkkr.ac.in/about-us/' },
      { label: 'NIT Kurukshetra — ECE & IIoT Academic Programmes', url: 'https://nitkkr.ac.in/programmes/' },
      { label: 'NIT Kurukshetra — Department of Electrical Engineering', url: 'https://nitkkr.ac.in/about-us-elec/' },
      { label: 'NIT Kurukshetra — Department of Mechanical, Production & Robotics Engineering', url: 'https://nitkkr.ac.in/about-us-me/' },
      { label: 'NIT Kurukshetra — Department of Energy Science and Engineering (INI 2008)', url: 'https://nitkkr.ac.in/department-energy-science-and-engineering/' },
      { label: 'NIT Kurukshetra — Department of VLSI Design and Systems Engineering', url: 'https://nitkkr.ac.in/department-of-vlsi-design-and-systems-engineering/' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['NIT Kurukshetra admission guide', 'NITKKR JEE Main JoSAA BTech VLSI AIML', 'NIT Kurukshetra CCMT MBA MCA', 'NIT Haryana engineering admissions'],
    tags: ['jee', 'university-specific-admissions', 'counselling-and-seat-allotment'],
  },

  {
    slug: 'aiims-raipur-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'AIIMS Raipur Admission Guide: NEET MBBS, INI-CET, MPH & Ph.D.',
    descriptionEn:
      'Admissions guide to AIIMS Raipur in Chhattisgarh: NEET-UG MBBS reporting rounds, College of Nursing, INI-CET MD/MS & DM/M.Ch., School of Public Health MPH, PDCC, and Ph.D. exams.',
    readMinutes: 6,
    keyFacts: [
      { label: 'PMSSY institute in Chhattisgarh', value: 'Autonomous MoHFW medical institute in Raipur established in the first six-AIIMS PMSSY group' },
      { label: 'Five academic divisions', value: 'UG Medical, PG Medical, Doctoral Courses, Nursing Education & Dental Education (+ School of Public Health)' },
      { label: 'Undergraduate medical & nursing', value: 'MBBS via NEET-UG central counselling rounds; Nursing & Paramedical courses' },
      { label: 'Postgraduate & research', value: 'MD/MS, DM/M.Ch., Master of Public Health (MPH), PDCC & multi-stage Ph.D. entrance exam' },
    ],
    sections: [
      {
        headingEn: 'Raipur medical college, College of Nursing & School of Public Health',
        bodyEn:
          'Established in Raipur, Chhattisgarh by the Ministry of Health & Family Welfare under the first six-institute phase of Pradhan Mantri Swasthya Suraksha Yojana (PMSSY), All India Institute of Medical Sciences, Raipur organises teaching across Under Graduate Medical Education, Post Graduate Medical Education, Doctoral Courses, Nursing Education (College of Nursing), Dental Education, and its School of Public Health.\n\nClinical, para-clinical, and pre-clinical departments span General Medicine, Cardiology, CTVS, Surgical & Medical Oncology, Gastroenterology, Nephrology, Urology, Trauma & Emergency Medicine, Pediatrics, Orthopaedics, Psychiatry, Endocrinology, Dentistry, Pathology, Microbiology, Pharmacology, Anatomy, Biochemistry, Physiology, and Community & Family Medicine.',
        sourceUrls: [
          'https://www.aiimsraipur.edu.in/user/about.php',
          'https://www.aiimsraipur.edu.in/user/academic.php',
        ],
      },
      {
        headingEn: 'NEET-UG MBBS counselling rounds, Nursing & Paramedical entry',
        audience: 'domestic',
        bodyEn:
          'Domestic MBBS candidates qualify through NEET-UG and complete central counselling rounds (Round 1, Round 2, Round 3, and online stray-vacancy rounds), reporting physically at AIIMS Raipur with original documents, medical examination clearance, and fee submission as scheduled on student-admissions.php. Separate admission notices cover the College of Nursing and Para-Medical & Certificate Courses.',
        sourceUrls: [
          'https://www.aiimsraipur.edu.in/user/student-admissions.php',
          'https://www.aiimsraipur.edu.in/user/academic.php',
        ],
      },
      {
        headingEn: 'MD/MS, DM/M.Ch., Master of Public Health (MPH), PDCC & Ph.D.',
        bodyEn:
          'Broad-specialty MD/MS and super-specialty DM/M.Ch. seats follow national AIIMS INI-CET / INI-SS allocations (plus any institute spot-counselling notices). In addition, AIIMS Raipur conducts dedicated admissions for its Master of Public Health (MPH) at the School of Public Health, Post-Doctoral Certificate Courses (PDCC), Executive Certificate Program in Hospital Management, and multi-stage Ph.D. entrance examinations.',
        sourceUrls: [
          'https://www.aiimsraipur.edu.in/user/about.php',
          'https://www.aiimsraipur.edu.in/user/admission-to-phd-programme.php',
        ],
      },
      {
        headingEn: 'Foreign-national seat verification & statutory reporting rules',
        audience: 'international',
        bodyEn:
          'Foreign nationals interested in central AIIMS medical or postgraduate seats verify current foreign-national quota allocations through the AIIMS Examination Section and central counselling notices before reporting to AIIMS Raipur. Rules change frequently — verify annual prospectuses, bond/reporting circulars, and Indian Student Visa requirements on aiimsraipur.edu.in before acting.',
        sourceUrls: [
          'https://www.aiimsraipur.edu.in/user/student-admissions.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What academic courses run at AIIMS Raipur beyond MBBS and MD/MS?',
        answerEn:
          'AIIMS Raipur’s academic and course portals list DM/M.Ch. super-specialty courses, College of Nursing programmes, Master of Public Health (MPH), Para-Medical & Certificate Courses, Post-Doctoral Certificate Courses (PDCC), Hospital Management executive training, and Ph.D. programmes.',
        sourceUrls: [
          'https://www.aiimsraipur.edu.in/user/about.php',
          'https://www.aiimsraipur.edu.in/user/academic.php',
          'https://www.aiimsraipur.edu.in/user/admission-to-phd-programme.php',
        ],
      },
      {
        questionEn: 'Where does AIIMS Raipur publish physical-reporting instructions for NEET-UG MBBS admittees?',
        answerEn:
          'Round-by-round MBBS physical reporting, medical check-up, hostel allotment, and orientation schedules are posted on AIIMS Raipur’s Student Admissions page (student-admissions.php).',
        sourceUrls: ['https://www.aiimsraipur.edu.in/user/student-admissions.php'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'ini-cet'],
    relatedCollegeSlugs: ['aiims-raipur', 'nit-raipur', 'iim-raipur', 'hnlu-raipur'],
    relatedGuideSlugs: [
      'state-quota-vs-aiq-neet-counselling-explained',
      'how-to-get-admission-in-aiims-delhi',
      'ini-cet-exam-guide',
    ],
    sources: [
      { label: 'AIIMS Raipur — About Us, PMSSY Mandate & Medical College Departments', url: 'https://www.aiimsraipur.edu.in/user/about.php' },
      { label: 'AIIMS Raipur — Academic Divisions (UG, PG, Doctoral, Nursing & Dental)', url: 'https://www.aiimsraipur.edu.in/user/academic.php' },
      { label: 'AIIMS Raipur — Student Admissions & NEET-UG MBBS Reporting Notices', url: 'https://www.aiimsraipur.edu.in/user/student-admissions.php' },
      { label: 'AIIMS Raipur — Admission to Ph.D. Programme Notifications & Guidelines', url: 'https://www.aiimsraipur.edu.in/user/admission-to-phd-programme.php' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['AIIMS Raipur admission guide', 'AIIMS Raipur NEET UG MBBS reporting', 'AIIMS Raipur MPH Nursing PhD INI-CET', 'AIIMS Chhattisgarh admissions'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions'],
  },

  {
    slug: 'nit-hamirpur-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIT Hamirpur Admission Guide: B.Tech., B.Arch., M.Plan. & DASA',
    descriptionEn:
      'Step-by-step guide to NIT Hamirpur in Himachal Pradesh: JEE Main B.Tech. & B.Arch., M.Tech./M.Arch./M.Plan., M.Sc., MBA, Ph.D., and dedicated DASA & ICCR international portals.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Himachal Pradesh INI', value: 'Established 7 August 1986 as REC Hamirpur; one of India’s 31 NITs' },
      { label: 'Degree portals', value: 'B.Tech./B.Arch., M.Tech./M.Arch./M.Plan., M.Sc./M.Sc.(Tech.), MBA & Ph.D.' },
      { label: 'Core departments & centre', value: 'Architecture, Civil, CSE, Chemical, ECE, Electrical, Mechanical, Materials, Sciences, Management & Energy' },
      { label: 'International channels', value: 'Dedicated foreign-admissions portal covering DASA (B.Tech./M.Tech.) & ICCR (UG/PG/Ph.D.)' },
    ],
    sections: [
      {
        headingEn: 'Hamirpur campus departments, Architecture & Centre for Energy Studies',
        bodyEn:
          'Founded on 7 August 1986 in Hamirpur as a joint venture of the Government of India and Government of Himachal Pradesh, National Institute of Technology Hamirpur runs teaching and research across Architecture, Civil Engineering, Computer Science & Engineering, Chemical Engineering, Electronics & Communication Engineering, Electrical Engineering, Mechanical Engineering, Material Science & Engineering, Sciences, Management Studies, and the Centre for Energy Studies.',
        sourceUrls: [
          'https://nith.ac.in/nith-history',
          'https://nith.ac.in/head-of-departments',
        ],
      },
      {
        headingEn: 'Undergraduate B.Tech. & five-year B.Arch. entry via JEE (Main)',
        audience: 'domestic',
        bodyEn:
          'Domestic Class 12 applicants enter NIT Hamirpur’s B.Tech. and B.Arch. portals on JEE (Main) Paper 1 and Paper 2 ranks through central JoSAA/CSAB counselling under Himachal Pradesh Home State and Other State seat pools, completing semester registration and hostel formalities via the NIT Hamirpur Admissions Desk.',
        sourceUrls: [
          'https://nith.ac.in/admissions-nith',
          'https://nith.ac.in/nith-history',
        ],
      },
      {
        headingEn: 'M.Tech., M.Arch., M.Plan., M.Sc., MBA & Doctoral admissions',
        bodyEn:
          'NIT Hamirpur’s Admissions hub groups five dedicated degree portals: B.Tech / B.Arch, M.Tech / M.Arch / M.Plan. (via GATE/CCMT), M.Sc / M.Sc (Tech.) (via IIT JAM/CCMN), MBA (in Management Studies), and Ph.D. research programmes governed by the institute’s Master and Doctoral Ordinances.',
        sourceUrls: [
          'https://nith.ac.in/admissions-nith',
        ],
      },
      {
        headingEn: 'Foreign Nationals, NRIs & OCIs: DASA (B.Tech./M.Tech.) and ICCR',
        audience: 'international',
        bodyEn:
          'NIT Hamirpur hosts a dedicated International Admissions portal (nith.ac.in/international/index.html) coordinating Foreign National, NRI, PIO, and OCI entry through Direct Admission of Students Abroad (DASA, covering participating B.Tech. and M.Tech. seats) as well as Indian Council for Cultural Relations (ICCR) scholarships across UG, PG, and Ph.D. levels.\n\nRules change frequently — verify annual DASA/ICCR seat matrices, fee structures, and Indian Student Visa rules on nith.ac.in before acting.',
        sourceUrls: [
          'https://nith.ac.in/international/index.html',
          'https://nith.ac.in/admissions-nith',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which architecture and planning degrees are listed on NIT Hamirpur’s Admissions page?',
        answerEn:
          'Alongside B.Tech., M.Tech., M.Sc., MBA, and Ph.D., NIT Hamirpur’s admissions portal lists undergraduate B.Arch. and postgraduate M.Arch. and M.Plan. programmes.',
        sourceUrls: ['https://nith.ac.in/admissions-nith', 'https://nith.ac.in/head-of-departments'],
      },
      {
        questionEn: 'Which international admission schemes operate on NIT Hamirpur’s foreign-student portal?',
        answerEn:
          'NIT Hamirpur’s international portal details Direct Admission of Students Abroad (DASA) for Foreign Nationals, NRIs, PIOs, and OCIs (B.Tech. and M.Tech.) and ICCR scholarships for UG, PG, and Ph.D. programmes.',
        sourceUrls: ['https://nith.ac.in/international/index.html'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'iit-jam', 'cat', 'cmat'],
    relatedCollegeSlugs: ['nit-hamirpur', 'iit-mandi', 'aiims-bilaspur', 'iim-sirmaur'],
    relatedGuideSlugs: [
      'josaa-counselling-process-explained',
      'coap-and-ccmt-mtech-counselling-through-gate-explained',
      'dasa-scheme-for-foreign-and-nri-students',
    ],
    sources: [
      { label: 'NIT Hamirpur — Institutional History (Established 7 August 1986) & Departments', url: 'https://nith.ac.in/nith-history' },
      { label: 'NIT Hamirpur — Heads of Academic Departments Directory', url: 'https://nith.ac.in/head-of-departments' },
      { label: 'NIT Hamirpur — Undergraduate, Postgraduate & Doctoral Admission Portals', url: 'https://nith.ac.in/admissions-nith' },
      { label: 'NIT Hamirpur — Official Foreign Student Admissions Portal (DASA & ICCR)', url: 'https://nith.ac.in/international/index.html' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['NIT Hamirpur admission guide', 'NITH JEE Main BArch MArch MPlan', 'NIT Hamirpur DASA ICCR international', 'NIT Himachal Pradesh admissions'],
    tags: ['jee', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },

  {
    slug: 'nit-uttarakhand-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIT Uttarakhand Admission Guide: JoSAA B.Tech., GATE, DASA & SII',
    descriptionEn:
      'Complete admission guide to NIT Uttarakhand in Srinagar (Pauri Garhwal): 5 core JEE Main B.Tech. branches, CCMT M.Tech., CCMN M.Sc., Ph.D., and DASA & SAT-based Study in India entry.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Garhwal campus', value: 'Institute of National Importance established in 2009 at Srinagar, Pauri Garhwal, Uttarakhand' },
      { label: 'Five B.Tech. disciplines', value: 'Civil, CSE, ECE, Electrical & Electronics, and Mechanical Engineering via JEE Main' },
      { label: 'Postgraduate & research', value: 'GATE/CCMT M.Tech., CCMN M.Sc., written-test Ph.D. & Post-Doctoral Fellowships' },
      { label: 'DASA & Study in India', value: 'DASA B.Tech. seats + Study in India (SII) B.Tech./M.Tech. (65% PCM/Diploma + valid SAT)' },
    ],
    sections: [
      {
        headingEn: 'Alaknanda valley campus in Srinagar Garhwal & core departments',
        bodyEn:
          'Established in 2009 under an Act of Parliament on the banks of the Alaknanda River at Srinagar in Pauri Garhwal, Uttarakhand, National Institute of Technology, Uttarakhand (NITUK) houses engineering, science, and humanities departments covering Civil Engineering, Computer Science & Engineering, Electronics & Communication Engineering, Electrical & Electronics Engineering, Mechanical Engineering, Physics, Chemistry, Mathematics, and Humanities & Social Sciences.',
        sourceUrls: [
          'https://nituk.ac.in/history',
          'https://nituk.ac.in/programmes',
        ],
      },
      {
        headingEn: 'JEE (Main) JoSAA & CSAB B.Tech. admissions for 2026–27',
        audience: 'domestic',
        bodyEn:
          'Domestic undergraduate seats across NIT Uttarakhand’s five B.Tech. branches—Civil, CSE, ECE, Electrical & Electronics, and Mechanical Engineering—are allotted on JEE (Main) ranks through JoSAA and CSAB counselling, followed by institute reporting and fee submission under the published 2026–2027 B.Tech. admission instructions.',
        sourceUrls: [
          'https://nituk.ac.in/history',
          'https://nituk.ac.in/admissions',
        ],
      },
      {
        headingEn: 'GATE/CCMT M.Tech., CCMN M.Sc., Ph.D. written tests & Post-Doc',
        bodyEn:
          'Postgraduate engineering candidates enter M.Tech. programmes on GATE scores via CCMT, science graduates enter M.Sc. programmes via CCMN, and doctoral scholars enter Engineering, Sciences, and Humanities Ph.D. tracks (alongside Post-Doctoral Fellowships) through semesterly document verification and written-test cycles.',
        sourceUrls: [
          'https://nituk.ac.in/history',
          'https://nituk.ac.in/programmes',
          'https://nituk.ac.in/admissions',
        ],
      },
      {
        headingEn: 'DASA & Study in India (SII) SAT-based international admissions',
        audience: 'international',
        bodyEn:
          'NIT Uttarakhand’s Admissions page details two dedicated overseas routes: Direct Admission of Students Abroad (DASA) for Foreign Nationals, PIOs, OCIs, and NRIs entering B.Tech., and the Ministry of Education’s Study in India (SII) channel offering limited B.Tech. and M.Tech. seats (for SII B.Tech., NITUK specifies 10+2 with Physics, Chemistry, and Mathematics or a relevant Diploma with at least 65% marks plus a valid SAT score).\n\nRules change frequently — verify annual DASA/SII deadlines, fee schedules, and Indian Student Visa rules on nituk.ac.in before acting.',
        sourceUrls: [
          'https://nituk.ac.in/admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What eligibility rule does NIT Uttarakhand list for Study in India (SII) B.Tech. applicants?',
        answerEn:
          'NIT Uttarakhand’s 2026–27 Admissions page specifies 10+2 with Physics, Chemistry, and Mathematics (PCM)—or a Diploma in a relevant branch—with a minimum of 65% marks together with a valid SAT score.',
        sourceUrls: ['https://nituk.ac.in/admissions'],
      },
      {
        questionEn: 'Which five B.Tech. branches are offered at NIT Uttarakhand?',
        answerEn:
          'NIT Uttarakhand admits B.Tech. students in Civil Engineering, Computer Science and Engineering, Electronics and Communication Engineering, Electrical and Electronics Engineering, and Mechanical Engineering.',
        sourceUrls: ['https://nituk.ac.in/history'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'iit-jam', 'sat'],
    relatedCollegeSlugs: ['nit-uttarakhand', 'iit-roorkee', 'iim-kashipur', 'upes-dehradun'],
    relatedGuideSlugs: [
      'josaa-counselling-process-explained',
      'coap-and-ccmt-mtech-counselling-through-gate-explained',
      'dasa-scheme-for-foreign-and-nri-students',
    ],
    sources: [
      { label: 'NIT Uttarakhand — Institutional History (2009 Act of Parliament) & 5 B.Tech. Streams', url: 'https://nituk.ac.in/history' },
      { label: 'NIT Uttarakhand — UG, PG & Ph.D. Programmes & Counselling Links', url: 'https://nituk.ac.in/programmes' },
      { label: 'NIT Uttarakhand — 2026–27 JoSAA/CSAB, DASA & Study in India (SII) Admissions', url: 'https://nituk.ac.in/admissions' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['NIT Uttarakhand admission guide', 'NITUK Srinagar Garhwal JEE Main JoSAA', 'NIT Uttarakhand Study in India SAT DASA', 'NITUK MTech PhD'],
    tags: ['jee', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },

  {
    slug: 'upes-dehradun-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'UPES Dehradun Admission Guide: 7 Schools, National Exams & NRI',
    descriptionEn:
      'Applying to UPES at Bidholi & Kandoli in Dehradun: 7 schools across Engineering, CS, Law, Business, Design, Health & Liberal Studies, national test routes, scholarships, and NRI/SAARC rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Dehradun campuses', value: 'UGC-recognised private university (UPES Act, 2003) across Bidholi & Kandoli campuses' },
      { label: 'Seven academic schools', value: 'Advanced Engineering, Computer Science, Business, Law, Design, Health Sciences & Liberal Studies' },
      { label: 'Published rankings', value: 'NIRF 2025 #45 Universities (#18 Law, #36 Management, #43 Engineering); THE 2026 501–600' },
      { label: 'International & SAARC policy', value: 'Dedicated International/NRI route; SAARC nationals & qualifying NRIs pay domestic-aligned fees' },
    ],
    sections: [
      {
        headingEn: 'Bidholi & Kandoli campuses in Dehradun across seven UPES schools',
        bodyEn:
          'Established by the UPES Act, 2003 of the Uttarakhand State Legislature and recognised by the UGC across its Bidholi and Kandoli campuses in Dehradun (ranked 45th among universities in NIRF 2025—18th in Law, 36th in Management, and 43rd in Engineering—and in the 501–600 band of THE World University Rankings 2026), UPES delivers 100+ undergraduate, integrated, postgraduate, and doctoral programmes.\n\nIts seven schools comprise Advanced Engineering, Computer Science (including CSE, Mathematics & Computing, Robotics/AI/Autonomous Systems, CS & Economics, BCA, MCA, M.Tech.), Business (BBA, B.Com. Hons, Integrated BBA-MBA, MBA), Law (BA LL.B., BBA LL.B., 3-Year LL.B., BA AI & Law, LL.M.), Design (B.Des., M.Des.), Health Sciences & Technology (B.Pharm., B.Sc., Nutrition & Dietetics, B.Tech., M.Sc.), and Liberal Studies & Humanities.',
        sourceUrls: [
          'https://www.upes.ac.in/about-us',
          'https://www.upes.ac.in/academics',
          'https://www.upes.ac.in/school-of-advanced-engineering',
          'https://www.upes.ac.in/school-of-business',
        ],
      },
      {
        headingEn: 'Domestic UG, Integrated & Lateral-Entry admissions plus scholarships',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants apply online on upes.ac.in/admissions across undergraduate, integrated, lateral-entry, and postgraduate tracks using UPES selection tests or accepted national/board scores (such as JEE Main, CUET-UG, SAT, CLAT, CAT, and GATE where applicable), and customise cross-school minors under UPES’s “Design Your Own Degree” structure.\n\nPublished tuition-fee scholarships on upes.ac.in/academics include Shakti (20% tuition scholarship for eligible girl students with >60% Class XII marks), Vijay (economically weaker sections), and Jyoti (35%–100% sports scholarships).',
        sourceUrls: [
          'https://www.upes.ac.in/academics',
          'https://www.upes.ac.in/admissions',
        ],
      },
      {
        headingEn: 'Postgraduate MBA, M.Tech., M.Des., LL.M. & Doctoral tracks',
        bodyEn:
          'At postgraduate and research levels, UPES runs specialised MBA streams in the School of Business, M.Tech. and M.Sc. tracks in Advanced Engineering, Computer Science, and Health Sciences, M.Des. in the School of Design, LL.M. in the School of Law, Global Pathways options, and Ph.D. cohorts across all seven schools.',
        sourceUrls: [
          'https://www.upes.ac.in/about-us',
          'https://www.upes.ac.in/academics',
          'https://www.upes.ac.in/school-of-business',
        ],
      },
      {
        headingEn: 'International, SAARC & foreign-board Indian passport admissions',
        audience: 'international',
        bodyEn:
          'UPES’s International / NRI Admissions page classifies both foreign-passport holders and Indian-passport holders who completed higher-secondary or undergraduate study outside India under its international application stream. Notably, citizens of SAARC nations (Afghanistan, Bangladesh, Bhutan, Maldives, Nepal, Pakistan, and Sri Lanka) and qualifying NRIs in those countries pay fees aligned with domestic students.\n\nRules change frequently — verify current school-wise eligibility, fee schedules, AIU equivalence, and Indian Student Visa rules on upes.ac.in before acting.',
        sourceUrls: [
          'https://www.upes.ac.in/international-admissions',
          'https://www.upes.ac.in/admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which seven academic schools operate at UPES Dehradun?',
        answerEn:
          'UPES comprises the School of Advanced Engineering, School of Computer Science, School of Design, School of Law, School of Business, School of Health Sciences & Technology, and School of Liberal Studies and Humanities.',
        sourceUrls: ['https://www.upes.ac.in/about-us'],
      },
      {
        questionEn: 'How does UPES define International / NRI applicants and SAARC fee parity?',
        answerEn:
          'Foreign passport holders—and Indian passport holders whose qualifying Class 12 or undergraduate degree was earned outside India—apply through UPES International Admissions, with SAARC nationals and qualifying NRIs in SAARC countries billed in line with domestic fee schedules.',
        sourceUrls: ['https://www.upes.ac.in/international-admissions'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'cuet-ug', 'sat', 'cat', 'clat', 'gate', 'ceed'],
    relatedCollegeSlugs: ['upes-dehradun', 'iit-roorkee', 'nit-uttarakhand', 'iim-kashipur'],
    relatedGuideSlugs: [
      'nit-uttarakhand-admission-guide',
      'aiu-equivalence-certificate-foreign-boards-and-degrees-india',
      'dasa-scheme-for-foreign-and-nri-students',
    ],
    sources: [
      { label: 'UPES Dehradun — About Us (UPES Act 2003, NIRF 2025 & THE 2026 Rankings, 7 Schools)', url: 'https://www.upes.ac.in/about-us' },
      { label: 'UPES Dehradun — Academics, Design Your Own Degree & Shakti/Vijay/Jyoti Scholarships', url: 'https://www.upes.ac.in/academics' },
      { label: 'UPES Dehradun — UG, Integrated, PG & PhD Admissions Overview', url: 'https://www.upes.ac.in/admissions' },
      { label: 'UPES Dehradun — International, SAARC & NRI Admissions Policy', url: 'https://www.upes.ac.in/international-admissions' },
      { label: 'UPES — School of Advanced Engineering (Bidholi & Kandoli Campuses)', url: 'https://www.upes.ac.in/school-of-advanced-engineering' },
      { label: 'UPES — School of Business Programmes', url: 'https://www.upes.ac.in/school-of-business' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['UPES Dehradun admission guide', 'UPES Bidholi Kandoli 7 schools', 'UPES Law Engineering Computer Science Business', 'UPES international SAARC NRI admission'],
    tags: ['engineering', 'law', 'mba', 'university-specific-admissions'],
  },

  {
    slug: 'nit-silchar-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIT Silchar Admission Guide: JEE Main B.Tech., EIE, MBA & CCMT',
    descriptionEn:
      'Step-by-step admission guide to NIT Silchar on its 540-acre Assam campus: 6 B.Tech. branches (including EIE), industrial training curriculum, CCMT M.Tech., CCMN M.Sc., MBA, Ph.D., and DASA.',
    readMinutes: 6,
    keyFacts: [
      { label: '540-acre Assam campus', value: 'Established in 1967 as India’s 15th REC on the outskirts of Silchar, Assam' },
      { label: 'Engineering & science units', value: '6 engineering departments (Civil, Mechanical, Electrical, ECE, CSE, EIE) + Maths, Physics, Chemistry, HSS & Management' },
      { label: 'B.Tech. structure', value: '4-year L-T-P credit degree with mandatory 6–8 week post-6th-semester industrial internship' },
      { label: 'PG & international routes', value: 'CCMT M.Tech., CCMN (JAM) M.Sc., GD/PI MBA, Ph.D. & DASA / International Student reporting' },
    ],
    sections: [
      {
        headingEn: 'Silchar 540-acre campus, 11 departments & B.Tech. internship design',
        bodyEn:
          'Officially established in 1967 in Silchar, Assam (admitting its first B.E. cohort in 1977 on a 540-acre campus), National Institute of Technology Silchar encompasses six engineering departments—Civil, Mechanical, Electrical, Electronics & Communication, Computer Science & Engineering, and Electronics & Instrumentation Engineering (EIE)—alongside Mathematics, Physics, Chemistry, Humanities & Social Sciences, and Management Studies.\n\nIts four-year B.Tech. Senate curriculum combines Lecture-Tutorial-Practical (L-T-P) credits, non-credit Extra Academic Activity in the first two years, compulsory 6–8 week industrial or IIT/research-lab training after the 6th semester, and a 15–20 credit final project.',
        sourceUrls: [
          'https://www.nits.ac.in/about-nits/history',
          'https://www.nits.ac.in/academic/programmes-and-curriculum',
        ],
      },
      {
        headingEn: 'JoSAA & CSAB B.Tech. reporting for Assam & all-India qualifiers',
        audience: 'domestic',
        bodyEn:
          'Domestic B.Tech. candidates enter NIT Silchar on JEE (Main) ranks via JoSAA and CSAB counselling, completing physical reporting, document verification, anti-ragging affidavits, hostel fee submission, and balance-fee payment according to NIT Silchar’s 2026 B.Tech. Admission Notices.',
        sourceUrls: [
          'https://www.nits.ac.in/admission-details/admission-notices',
          'https://www.nits.ac.in/about-nits/history',
        ],
      },
      {
        headingEn: 'CCMT M.Tech., CCMN (JAM) M.Sc., Management Studies MBA & Ph.D.',
        bodyEn:
          'Postgraduate M.Tech. seats admit via GATE and CCMT, two-year M.Sc. seats admit via IIT JAM and CCMN, two-year MBA cohorts in the Department of Management Studies shortlist applicants for Group Discussion (GD) and Personal Interview (PI), and Ph.D. research calls run across sessions (including the July–December 2026 advertisement).',
        sourceUrls: [
          'https://www.nits.ac.in/admission-details/admission-notices',
        ],
      },
      {
        headingEn: 'DASA & international student account and reporting notices',
        audience: 'international',
        bodyEn:
          'Foreign nationals, OCIs, PIOs, and NRIs enter undergraduate engineering via DASA (alongside government fellowship tracks) and follow NIT Silchar’s published International Students account and physical-reporting notices on nits.ac.in/admission-details/admission-notices.\n\nRules change frequently — verify current 2026–2027 fee structures, DASA schedules, and Indian Student Visa requirements on nits.ac.in before acting.',
        sourceUrls: [
          'https://www.nits.ac.in/admission-details/admission-notices',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which six engineering departments operate at NIT Silchar?',
        answerEn:
          'NIT Silchar runs Civil Engineering, Mechanical Engineering, Electrical Engineering, Electronics & Communication Engineering, Computer Science & Engineering, and Electronics & Instrumentation Engineering, alongside three science departments, Humanities & Social Sciences, and Management Studies.',
        sourceUrls: ['https://www.nits.ac.in/about-nits/history'],
      },
      {
        questionEn: 'Does NIT Silchar’s B.Tech. curriculum include mandatory industrial training?',
        answerEn:
          'Yes. NIT Silchar’s Programmes & Curriculum page mandates a 6–8 week industrial or research-organisation training placement after the 6th semester (assessed in the 7th semester) alongside 15–20 credits of project work.',
        sourceUrls: ['https://www.nits.ac.in/academic/programmes-and-curriculum'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'iit-jam', 'cat', 'cmat'],
    relatedCollegeSlugs: ['nit-silchar', 'iit-guwahati', 'iiit-guwahati', 'tezpur-university'],
    relatedGuideSlugs: [
      'josaa-counselling-process-explained',
      'coap-and-ccmt-mtech-counselling-through-gate-explained',
      'tezpur-university-admission-guide',
    ],
    sources: [
      { label: 'NIT Silchar — Institutional History (1967 REC Establishment & 540-Acre Campus)', url: 'https://www.nits.ac.in/about-nits/history' },
      { label: 'NIT Silchar — Programmes, L-T-P Credit System & Industrial Training Curriculum', url: 'https://www.nits.ac.in/academic/programmes-and-curriculum' },
      { label: 'NIT Silchar — 2026 Admission Notices (B.Tech., M.Tech./M.Sc., MBA, Ph.D. & International)', url: 'https://www.nits.ac.in/admission-details/admission-notices' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['NIT Silchar admission guide', 'NITS Assam JEE Main JoSAA EIE CSE', 'NIT Silchar MBA CCMT CCMN DASA', 'NIT Silchar BTech curriculum'],
    tags: ['jee', 'university-specific-admissions', 'counselling-and-seat-allotment'],
  },

  {
    slug: 'tezpur-university-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'Tezpur University Admission Guide: CUET, JEE NE Quota, TUEE & GAT-B',
    descriptionEn:
      'Complete admission guide to Tezpur University in Assam: JoSAA/CSAB & North-East Quota JEE Main B.Tech./B.Des., SAMARTH CUET-UG integrated degrees, CUET-PG & TUEE, GAT-B MBBT, and MBA.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Central university in Assam', value: 'Public central research university in Tezpur, Assam across Engineering, Sciences, Management & HSS' },
      { label: 'B.Tech., B.Des. & Dual Degree', value: 'JoSAA/CSAB (including Dual B.Tech.–MBA) + JEE (Main) North-East Quota (with NE state PRC)' },
      { label: 'CUET-UG SAMARTH tracks', value: 'Integrated M.Sc., Integrated M.A./M.Com., Integrated B.Sc.B.Ed., B.Tech. Food Engg & B.A. tracks' },
      { label: 'PG & specialist portals', value: 'CUET-PG & TUEE, GAT-B (M.Sc. MBBT), MBA/MBA-Exec (CAT/XAT/CMAT/MAT/GMAT/CUET) & Visvesvaraya PhD' },
    ],
    sections: [
      {
        headingEn: 'Engineering, Design, Integrated Sciences & Humanities in Tezpur',
        bodyEn:
          'Tezpur University in Assam operates multi-channel national and university admissions across engineering, design, sciences, management, education, law, and languages—ranging from B.Tech. (including Food Engineering and Technology and Dual Degree B.Tech.–MBA) and B.Des./M.Des. to Integrated M.Sc. (Mathematics, Chemistry, Physics, Life Science), Integrated M.Com., Integrated M.A. English, Integrated B.Sc.B.Ed., and B.A. degrees in Linguistics & Language Technology, Sociology, and Chinese.',
        sourceUrls: [
          'https://www.tezu.ernet.in/academic/admission2025/',
          'https://www.tezu.ernet.in/Academic/convo_xxiii/',
        ],
      },
      {
        headingEn: 'JoSAA/CSAB, North-East Quota JEE (Main) & CUET-UG SAMARTH entry',
        audience: 'domestic',
        bodyEn:
          'Undergraduate engineering and design applicants enter through two distinct JEE (Main) tracks—all-India JoSAA/CSAB counselling (covering B.Tech. and Dual Degree B.Tech.–MBA) and Tezpur University’s separate North-East Quota portal for B.Tech. and B.Des. (requiring a Permanent Residence Certificate from one of India’s North-Eastern states)—while Integrated M.Sc./M.A./M.Com./B.Sc.B.Ed., B.Tech. Food Engineering & Technology, and B.A. applicants apply through the CUET-UG SAMARTH portal using Tezpur’s paper-code mapping.',
        sourceUrls: [
          'https://www.tezu.ernet.in/academic/admission2025/',
        ],
      },
      {
        headingEn: 'CUET-PG, TUEE, GAT-B Biotechnology, MBA & Visvesvaraya Ph.D.',
        bodyEn:
          'Postgraduate and lateral-entry admissions combine CUET-PG and the Tezpur University Entrance Examination (TUEE, covering B.Tech. Lateral Entry, B.Des., M.Des., M.Tech., M.A., M.Sc., MCA, LL.M., M.Ed., and Ph.D., alongside direct merit B.A. in Chinese). Separate portals handle M.Sc. in Molecular Biology and Biotechnology (MBBT) via GAT-B, full-time MBA (on MAT/CAT/XAT/ATMA/GMAT/CMAT/CUET) plus MBA Executive and EDP-REEM, and the Visvesvaraya Ph.D. Scheme in CSE, ECE, and Physics.',
        sourceUrls: [
          'https://www.tezu.ernet.in/academic/admission2025/',
        ],
      },
      {
        headingEn: 'Official payment safety notice & overseas applicant verification',
        audience: 'international',
        bodyEn:
          'Tezpur University’s admissions portal highlights an anti-phishing advisory reminding all domestic and international applicants that the university never solicits advance fees through unofficial emails—every application and payment is processed exclusively on official tezu.ernet.in / SAMARTH portals. Overseas candidates verify ICCR, Study in India, and Indian Student Visa rules directly on official portals. Rules change frequently — verify current prospectuses and deadlines on tezu.ernet.in before acting.',
        sourceUrls: [
          'https://www.tezu.ernet.in/academic/admission2025/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does Tezpur University’s North-East Quota B.Tech. and B.Des. route work?',
        answerEn:
          'Alongside all-India JoSAA/CSAB seats, Tezpur University runs a separate JEE (Main)-based North-East Quota application for B.Tech. and B.Des. requiring a Permanent Residence Certificate (PRC) of one of India’s North-Eastern states.',
        sourceUrls: ['https://www.tezu.ernet.in/academic/admission2025/'],
      },
      {
        questionEn: 'Which entrance test is used for M.Sc. in Molecular Biology and Biotechnology (MBBT) at Tezpur University?',
        answerEn:
          'Admissions to Tezpur University’s M.Sc. in Molecular Biology and Biotechnology (MBBT) are conducted through a dedicated GAT-B score portal.',
        sourceUrls: ['https://www.tezu.ernet.in/academic/admission2025/'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'cuet-ug', 'cuet-pg', 'gate', 'ceed', 'uceed', 'gat-b', 'ncet', 'cat', 'xat', 'cmat', 'gmat', 'mat'],
    relatedCollegeSlugs: ['tezpur-university', 'iit-guwahati', 'nit-silchar', 'aiims-guwahati'],
    relatedGuideSlugs: [
      'cuet-ug-eligibility-and-exam-pattern',
      'nit-silchar-admission-guide',
      'josaa-counselling-process-explained',
    ],
    sources: [
      { label: 'Tezpur University — Admissions Portal (CUET-UG/PG, JoSAA/CSAB, NE Quota, TUEE, GAT-B & MBA)', url: 'https://www.tezu.ernet.in/academic/admission2025/' },
      { label: 'Tezpur University — Official Academic & Convocation Portal', url: 'https://www.tezu.ernet.in/Academic/convo_xxiii/' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['Tezpur University admission guide', 'Tezpur University TUEE CUET SAMARTH', 'Tezpur BTech North East Quota JEE Main', 'Tezpur MBBT GAT-B MBA'],
    tags: ['cuet', 'jee', 'university-specific-admissions'],
  },

  {
    slug: 'aiims-guwahati-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'AIIMS Guwahati Admission Guide: 100 MBBS, 60 Nursing, MD/MS & PhD',
    descriptionEn:
      'Applying to AIIMS Guwahati at Changsari in Assam: 100-seat NEET-UG MBBS, 60-seat B.Sc. Nursing, INI-CET MD/MS broad specialties, PDCC/PDF fellowships, and Ph.D. intakes.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Changsari campus', value: 'Autonomous Northeast medical institute in Assam established in May 2017' },
      { label: 'Annual degree seats', value: '100 MBBS places (launched Jan 2021) + 60 B.Sc. Nursing places (launched Aug 2024)' },
      { label: 'Advanced training', value: 'MD/MS broad specialties (since Jan 2024), Ph.D. (since Aug 2024) & PDF / PDCC certificates' },
      { label: 'Hospital wings', value: 'Over 30 medical, surgical, diagnostic & community-health units in Changsari' },
    ],
    sections: [
      {
        headingEn: 'Changsari campus in Assam & published MBBS, Nursing and MD/MS intakes',
        bodyEn:
          'Founded in May 2017 at Changsari outside Guwahati under the Pradhan Mantri Swasthya Suraksha Yojna, All India Institute of Medical Sciences, Guwahati serves Northeast India across clinical, diagnostic, and foundational departments including Burns & Plastic Surgery, Cardiothoracic & Vascular Surgery, Neurosurgery, Diagnostic & Interventional Radiology, ENT – Head & Neck Surgery, Physical Medicine & Rehabilitation, Pulmonary Medicine, Surgical Oncology, Transfusion Medicine & Blood Bank, Trauma & Emergency, Paediatrics, and Community & Family Medicine.\n\nAccording to aiimsguwahati.ac.in/page/courses, undergraduate MBBS teaching began in January 2021 with a current annual intake of 100 students, while B.Sc. Nursing began in August 2024 with 60 annual seats.',
        sourceUrls: [
          'https://aiimsguwahati.ac.in/page/about',
          'https://aiimsguwahati.ac.in/page/departments',
          'https://aiimsguwahati.ac.in/page/courses',
        ],
      },
      {
        headingEn: 'Qualifying for Changsari’s 100 MBBS & 60 B.Sc. Nursing seats',
        audience: 'domestic',
        bodyEn:
          'School-leavers seeking MBBS admission at Changsari compete in NEET-UG and lock AIIMS Guwahati during central Medical Counselling Committee (MCC) seat-allotment rounds, whereas B.Sc. Nursing candidates sit the national AIIMS Nursing entrance test for the 60-seat Changsari cohort.',
        sourceUrls: [
          'https://aiimsguwahati.ac.in/page/courses',
          'https://aiimsguwahati.ac.in/page/admissions',
        ],
      },
      {
        headingEn: 'Broad-specialty MD/MS (INI-CET), January 2027 Ph.D. & PDF/PDCC',
        bodyEn:
          'Residency-level MD/MS programmes in medical broad specialties (started January 2024) draw candidates from national INI-CET ranks. Alongside MD/MS, the Changsari Dean (Academics) office publishes session advertisements on aiimsguwahati.ac.in/page/admissions for its Ph.D. programme (commenced August 2024, including the January 2027 session call) and for Post-Doctoral Fellowship (PDF) and Post-Doctoral Certificate Courses (PDCC).',
        sourceUrls: [
          'https://aiimsguwahati.ac.in/page/courses',
          'https://aiimsguwahati.ac.in/page/admissions',
        ],
      },
      {
        headingEn: 'Overseas medical candidates & official Guwahati notices',
        audience: 'international',
        bodyEn:
          'Non-Indian passport holders review central AIIMS Examination Section prospectuses and MCC seat tables to check whether any sponsored or foreign-national places are notified for Changsari in a given cycle. Rules change frequently — verify current advertisements, bond terms, and Indian Student Visa rules on aiimsguwahati.ac.in before acting.',
        sourceUrls: [
          'https://aiimsguwahati.ac.in/page/admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many annual MBBS and B.Sc. Nursing seats are listed on AIIMS Guwahati’s Courses page?',
        answerEn:
          'AIIMS Guwahati’s official Courses page lists 100 annual places in MBBS (commenced January 2021) and 60 annual places in B.Sc. Nursing (commenced August 2024).',
        sourceUrls: ['https://aiimsguwahati.ac.in/page/courses'],
      },
      {
        questionEn: 'Which doctoral and post-doctoral credentials are advertised by AIIMS Guwahati?',
        answerEn:
          'Beyond broad-specialty MD/MS residencies, AIIMS Guwahati advertises Ph.D. intakes, Post-Doctoral Fellowships (PDF), and Post-Doctoral Certificate Courses (PDCC).',
        sourceUrls: ['https://aiimsguwahati.ac.in/page/courses', 'https://aiimsguwahati.ac.in/page/admissions'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'ini-cet'],
    relatedCollegeSlugs: ['aiims-guwahati', 'iit-guwahati', 'tezpur-university', 'nit-silchar'],
    relatedGuideSlugs: [
      'state-quota-vs-aiq-neet-counselling-explained',
      'ini-cet-exam-guide',
      'how-to-get-admission-in-aiims-delhi',
    ],
    sources: [
      { label: 'AIIMS Guwahati — Overview of the Institute (Established May 2017 under PMSSY)', url: 'https://aiimsguwahati.ac.in/page/about' },
      { label: 'AIIMS Guwahati — Clinical, Para-Clinical & Pre-Clinical Departments', url: 'https://aiimsguwahati.ac.in/page/departments' },
      { label: 'AIIMS Guwahati — Courses & Annual Intakes (100 MBBS, 60 B.Sc. Nursing, MD/MS & PhD)', url: 'https://aiimsguwahati.ac.in/page/courses' },
      { label: 'AIIMS Guwahati — Admissions Advertisements (Ph.D. January 2027 & PDF/PDCC)', url: 'https://aiimsguwahati.ac.in/page/admissions' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['AIIMS Guwahati admission guide', 'AIIMS Guwahati 100 MBBS seats NEET UG', 'AIIMS Changsari BSc Nursing MD MS PhD', 'AIIMS Assam admissions'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions'],
  },

  {
    slug: 'iim-ranchi-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIM Ranchi Admission Guide: MBA, MBA-HRM, MBA-BA, IPM & PhD',
    descriptionEn:
      'Complete admission guide to IIM Ranchi at Prabandhan Nagar, Nayasarai: 5-year IPM, CAT-based MBA, MBA-HRM & MBA-BA, Executive MBA, Ph.D., PM-Vidyalaxmi loans, and International portals.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Nayasarai campus', value: 'Public management institute established in 2009 at Prabandhan Nagar, Ranchi (+ ni-msme Hyderabad centre)' },
      { label: 'Full-time degrees', value: '5-year IPM (2026–31), 2-year MBA, MBA-HRM & MBA-Business Analytics (2026–28)' },
      { label: 'Executive & doctoral', value: 'MBA (Executive) Winter batch (2027–29), Ph.D. (2027–31) & Executive Ph.D.' },
      { label: 'International & aid', value: 'Separate online portals for International Candidates (IPM/MBA/MBA-BA/MBA-HRM) + PM-Vidyalaxmi' },
    ],
    sections: [
      {
        headingEn: 'Prabandhan Nagar campus in Ranchi & ni-msme Hyderabad footprint',
        bodyEn:
          'Established in 2009 and operating from its residential campus at Prabandhan Nagar, Nayasarai, Ranchi in Jharkhand—alongside a dedicated executive education centre at ni-msme in Hyderabad—Indian Institute of Management Ranchi delivers the five-year Integrated Programme in Management (IPM), two-year MBA, MBA in Human Resource Management (MBA-HRM), MBA in Business Analytics (MBA-BA), MBA (Executive), Ph.D., and Executive Ph.D.',
        sourceUrls: [
          'https://iimranchi.ac.in/about/',
          'https://iimranchi.ac.in/admissions/',
        ],
      },
      {
        headingEn: 'Domestic 5-year IPM, CAT-shortlisted MBA/MBA-HRM/MBA-BA & loans',
        audience: 'domestic',
        bodyEn:
          'Class 12 applicants enter IIM Ranchi’s five-year IPM (2026–31) under its published IPM admission criteria and interview process, while graduates enter the two-year full-time MBA, MBA-HRM, and MBA-BA (2026–28) via CAT shortlisting and Personal Interviews.\n\nIIM Ranchi’s Admissions page links Merit and Merit-cum-Means scholarships as well as collateral-free, guarantor-free education loans under the Government of India’s PM-Vidyalaxmi Scheme.',
        sourceUrls: [
          'https://iimranchi.ac.in/admissions/',
        ],
      },
      {
        headingEn: 'MBA (Executive), Ph.D. (2027–31) & Executive Ph.D. pathways',
        bodyEn:
          'Working professionals and researchers apply directly on iimranchi.ac.in/admissions/ for the MBA (Executive) (including the 2027–2029 Winter cohort), the full-time residential Ph.D. (2027–31 batch), and the Executive Ph.D., while enrolled students access global exchange partnerships coordinated by the International Relations Office (IRO), including Shastri Indo-Canadian Institute (SICI) ties.',
        sourceUrls: [
          'https://iimranchi.ac.in/admissions/',
          'https://iimranchi.ac.in/internationalization/',
        ],
      },
      {
        headingEn: 'Dedicated International Candidate portals for IPM, MBA, MBA-BA & MBA-HRM',
        audience: 'international',
        bodyEn:
          'IIM Ranchi publishes separate online application and fee links specifically for International Candidates applying to IPM, MBA, MBA-BA, and MBA-HRM (with programme-specific application fees paid per track where applying to multiple MBA streams).\n\nRules change frequently — verify current international eligibility criteria (GMAT/SAT/CAT), deadlines, fee withdrawal policies, and Indian Student Visa rules on iimranchi.ac.in before acting.',
        sourceUrls: [
          'https://iimranchi.ac.in/admissions/',
          'https://iimranchi.ac.in/internationalization/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which full-time specialized MBA and integrated degrees run at IIM Ranchi?',
        answerEn:
          'Alongside its general two-year MBA, IIM Ranchi runs full-time residential programmes in MBA-Human Resource Management (MBA-HRM), MBA-Business Analytics (MBA-BA), and the five-year Integrated Programme in Management (IPM).',
        sourceUrls: ['https://iimranchi.ac.in/about/', 'https://iimranchi.ac.in/admissions/'],
      },
      {
        questionEn: 'Does IIM Ranchi host separate application portals for international candidates?',
        answerEn:
          'Yes. IIM Ranchi’s Admissions page hosts dedicated International Candidate eligibility criteria, FAQs, and separate Apply links for MBA, MBA-BA, MBA-HRM, and IPM.',
        sourceUrls: ['https://iimranchi.ac.in/admissions/'],
      },
    ],
    relatedExamSlugs: ['cat', 'ipmat', 'gmat', 'gre', 'gate', 'ugc-net'],
    relatedCollegeSlugs: ['iim-ranchi', 'bit-mesra', 'iit-ism-dhanbad', 'xlri-jamshedpur'],
    relatedGuideSlugs: [
      'cat-exam-eligibility-and-pattern',
      'ipmat-and-integrated-bba-mba-guide',
      'bit-mesra-admission-guide',
    ],
    sources: [
      { label: 'IIM Ranchi — About the Institute (Established 2009, Prabandhan Nagar & ni-msme Centre)', url: 'https://iimranchi.ac.in/about/' },
      { label: 'IIM Ranchi — Admissions Hub (MBA, MBA-HRM, MBA-BA, IPM, PhD, International & PM-Vidyalaxmi)', url: 'https://iimranchi.ac.in/admissions/' },
      { label: 'IIM Ranchi — International Relations Office (IRO) & Exchange Programmes', url: 'https://iimranchi.ac.in/internationalization/' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['IIM Ranchi admission guide', 'IIM Ranchi IPM MBA HRM MBA Business Analytics', 'IIM Ranchi international candidates', 'Prabandhan Nagar IIM Ranchi'],
    tags: ['mba', 'mba-and-management-entrances', 'university-specific-admissions'],
  },

  {
    slug: 'bit-mesra-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'BIT Mesra Admission Guide: JoSAA B.Tech., B.Pharm., MBA & PG',
    descriptionEn:
      'Admissions guide to Birla Institute of Technology, Mesra (Ranchi): CSAB/JoSAA JEE Main B.Tech. & 5-year Integrated M.Sc., NATA/JEE B.Arch., 60:40 B.Pharm., MBA, MCA, M.Tech., and NRI/FN rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Mesra & off-campuses', value: 'Deemed university in Mesra, Ranchi (+ Jaipur, Patna, Deoghar, Lalpur, Noida & Polytechnic units)' },
      { label: 'JoSAA/CSAB Mesra tracks', value: '4-year B.Tech. & 5-year Integrated M.Sc. (Maths & Computing, Physics, Quant Econ & Data Analytics)' },
      { label: 'B.Arch. & B.Pharm. formulas', value: 'B.Arch. via NATA / JEE Paper-2; B.Pharm. on 60% JEE-Main/NEET-UG + 40% Class 12 marks' },
      { label: 'M.Tech./M.Pharm. weightage', value: '80% GATE/GPAT/JAM/CUET + 20% academics (or Non-GATE 20% interview + 80% academics)' },
    ],
    sections: [
      {
        headingEn: 'Mesra main-campus departments in Ranchi & multi-city BIT off-campuses',
        bodyEn:
          'Headquartered at Mesra in Ranchi, Jharkhand with AICTE-approved programmes and off-campuses in Jaipur, Patna, Deoghar, Lalpur, Noida, and the University Polytechnic, Birla Institute of Technology, Mesra (BIT Mesra) spans Architecture & Planning, Bioengineering & Biotechnology, Chemical, Civil & Environmental, CSE, EEE, ECE, Mechanical, Production & Industrial Engineering, Space Engineering & Rocketry, Remote Sensing & Geoinformatics, Pharmaceutical Sciences & Technology, Quantitative Economics & Data Science, Management Studies, Food Engineering & Technology, and core sciences.',
        sourceUrls: [
          'https://bitmesra.ac.in/Other-Department-Pages/content/1/202/65',
          'https://bitmesra.ac.in/admission/content/1/28',
        ],
      },
      {
        headingEn: 'CSAB/JoSAA B.Tech. & Integrated M.Sc., B.Arch. & 60:40 B.Pharm.',
        audience: 'domestic',
        bodyEn:
          'On BIT Mesra’s published Admission Procedures table (bitmesra.ac.in/admission/content/1/20), Indian applicants enter 4-year B.Tech. and 5-year Integrated M.Sc. (Mathematics & Computing, Physics, and Quantitative Economics & Data Analytics) at the Mesra campus on JEE-Main CRL via CSAB/JoSAA.\n\nFive-year B.Arch. admits on valid NATA or JEE (Main) Paper-2 scores; 4-year B.Pharm. prepares merit lists with 60% weightage to JEE-Main or NEET-UG score and 40% weightage to Class 12 marks; and 4-year BHM, 5-year Integrated MBA (Class 12 + PI), and 5-year Integrated B.Sc.-M.Sc. Chemistry (Class 12 + Screening Test) run through institute portals.',
        sourceUrls: [
          'https://bitmesra.ac.in/admission/content/1/20',
        ],
      },
      {
        headingEn: 'MBA, MCA, 80:20 GATE/GPAT M.Tech./M.Pharm. & Ph.D. selection',
        bodyEn:
          'Two-year MBA admissions shortlist on CAT, MAT, XAT, or CMAT percentiles followed by GD and PI (plus an Online MBA via institute screening), while two-year MCA admits via an Online Entrance Test and Interview.\n\nTwo-year M.Tech., M.Plan., M.Pharm., and M.Sc. tracks evaluate GATE/GPAT/JAM/CUET qualifiers on 80% test score + 20% academic performance, and Non-GATE/Non-GPAT/Non-JAM/Non-CUET applicants on 20% interview + 80% academic performance; Ph.D. candidates sit an entrance test and interview.',
        sourceUrls: [
          'https://bitmesra.ac.in/admission/content/1/20',
        ],
      },
      {
        headingEn: 'NRI, OCI & Foreign National (FN) Class 12 & Study in India entry',
        audience: 'international',
        bodyEn:
          'BIT Mesra’s Admission Procedures table specifies that NRI, OCI, and Foreign National (FN) candidates applying to 4-year B.Tech. and 5-year Integrated M.Sc. at the Mesra campus are evaluated on marks obtained in Class 12 or equivalent qualifying examinations, alongside Study in India listings on BIT Mesra’s portal.\n\nRules change frequently — verify annual 2026–27 admission calendars, refund rules, AIU equivalence, and Indian Student Visa requirements on bitmesra.ac.in before acting.',
        sourceUrls: [
          'https://bitmesra.ac.in/admission/content/1/20',
          'https://bitmesra.ac.in/Other-Department-Pages/content/1/202/65',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How is the B.Pharm. merit list calculated at BIT Mesra?',
        answerEn:
          'BIT Mesra prepares its 4-year B.Pharm. merit list by giving 60% weightage to total marks in JEE (Main) or NEET-UG and 40% weightage to Class 12 (or equivalent) marks.',
        sourceUrls: ['https://bitmesra.ac.in/admission/content/1/20'],
      },
      {
        questionEn: 'Can Non-GATE or Non-GPAT graduates apply for M.Tech. or M.Pharm. at BIT Mesra?',
        answerEn:
          'Yes. Alongside GATE/GPAT/JAM/CUET applicants (80% test score + 20% academics), BIT Mesra evaluates Non-GATE/Non-GPAT/Non-JAM/Non-CUET candidates using 20% interview weightage and 80% academic performance.',
        sourceUrls: ['https://bitmesra.ac.in/admission/content/1/20'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'nata', 'neet-ug', 'gate', 'iit-jam', 'cuet-pg', 'cat', 'xat', 'cmat', 'mat'],
    relatedCollegeSlugs: ['bit-mesra', 'iim-ranchi', 'iit-ism-dhanbad', 'nusrl-ranchi'],
    relatedGuideSlugs: [
      'josaa-counselling-process-explained',
      'iim-ranchi-admission-guide',
      'dasa-scheme-for-foreign-and-nri-students',
    ],
    sources: [
      { label: 'BIT Mesra — Official UG, Integrated, PG & Ph.D. Admission Procedures & Weightages', url: 'https://bitmesra.ac.in/admission/content/1/20' },
      { label: 'BIT Mesra — 2026–27 AICTE Approvals & Off-Campuses Directory', url: 'https://bitmesra.ac.in/admission/content/1/28' },
      { label: 'BIT Mesra — Academic Departments (Including Space Engineering & Rocketry) & Collaborations', url: 'https://bitmesra.ac.in/Other-Department-Pages/content/1/202/65' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['BIT Mesra admission guide', 'Birla Institute of Technology Mesra JEE Main JoSAA', 'BIT Mesra BPharm Integrated MSc Space Engineering', 'BIT Mesra NRI OCI admission'],
    tags: ['jee', 'engineering', 'university-specific-admissions'],
  },

  {
    slug: 'mgpgids-puducherry-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'MGPGIDS Puducherry Admission Guide: NEET BDS, MDS & CENTAC',
    descriptionEn:
      'Step-by-step admission guide to Mahatma Gandhi Postgraduate Institute of Dental Sciences (MGPGIDS), Puducherry: 125-seat BDS & 19-seat MDS across 7 specialties via CENTAC & DGHS All-India Quota.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Government dental institute', value: 'Autonomous Govt. of Puducherry institute (est. 1990), DCI-recognised & affiliated to Pondicherry University' },
      { label: 'BDS annual intake (125)', value: '51 UT Puducherry Domicile (CENTAC) + 19 All-India Quota (DGHS) + Self-Financing & NRI/Foreign seats' },
      { label: 'MDS annual intake (19)', value: '7 dental specialties — 50% UT Puducherry (CENTAC) & 50% All-India Quota (DGHS) on NEET-MDS merit' },
      { label: 'Course durations', value: '5-year BDS (including 1-year paid Compulsory Rotatory Internship) & 3-year MDS' },
    ],
    sections: [
      {
        headingEn: 'Government of Puducherry dental institute affiliated to Pondicherry University',
        bodyEn:
          'Established in 1990 as Pondicherry Dental College and upgraded on 8 September 2005 to Mahatma Gandhi Postgraduate Institute of Dental Sciences (MGPGIDS), this autonomous Government of Puducherry institution is recognised by the Dental Council of India (DCI) and Ministry of Health & Family Welfare and permanently affiliated to Pondicherry University.\n\nMGPGIDS delivers a five-year BDS degree (four academic years plus a one-year paid Compulsory Rotatory Internship) and three-year MDS degrees across seven dental specialties: Prosthodontics, Oral & Maxillofacial Surgery, Oral Pathology & Microbiology, Periodontics, Oral Medicine & Radiology, Pediatric & Preventive Dentistry, and Conservative Dentistry & Endodontics.',
        sourceUrls: [
          'https://mgpgi.py.gov.in/about-us',
          'https://mgpgi.py.gov.in/admission',
        ],
      },
      {
        headingEn: '125-seat BDS allocation: CENTAC Puducherry Domicile vs DGHS All-India Quota',
        audience: 'domestic',
        bodyEn:
          'All 125 annual BDS seats at MGPGIDS require NEET-UG qualification. On mgpgi.py.gov.in/admission, 51 seats are allotted to Union Territory of Puducherry domicile candidates by the Centralised Admission Committee (CENTAC), Government of Puducherry; 19 seats are allotted under the All-India Quota by the Directorate General of Health Services (DGHS); and the remaining seats cover Self-Financing / Management Quota and NRI / Foreign / NRI-Sponsored categories allotted on NEET-UG merit via CENTAC.',
        sourceUrls: [
          'https://mgpgi.py.gov.in/admission',
          'https://mgpgi.py.gov.in/programmes-schemes',
        ],
      },
      {
        headingEn: '19-seat MDS admissions across seven specialties on NEET-MDS merit',
        bodyEn:
          'MGPGIDS admits 19 postgraduate students annually into its three-year MDS specialties on NEET-MDS merit: 50% of seats go to UT Puducherry domicile candidates counselled by CENTAC, and 50% go to the All-India Quota filled by DGHS (including 1 reserved NRI / Foreign / NRI-Sponsored / Management Quota seat counselled on NEET-MDS merit by CENTAC).',
        sourceUrls: [
          'https://mgpgi.py.gov.in/admission',
          'https://mgpgi.py.gov.in/about-us',
        ],
      },
      {
        headingEn: 'NRI, NRI-Sponsored & Foreign Student BDS/MDS seats via CENTAC',
        audience: 'international',
        bodyEn:
          'Foreign nationals, NRIs, and NRI-sponsored applicants qualify through NEET-UG (for BDS) or NEET-MDS (for MDS) and apply through CENTAC, Government of Puducherry against MGPGIDS’s earmarked NRI / Foreign / NRI-Sponsored seats.\n\nRules change frequently — verify annual CENTAC seat matrices (for example, 5 earmarked BDS seats vs filled category counts in each cycle), fee circulars, and Indian Student Visa rules on mgpgi.py.gov.in before acting.',
        sourceUrls: [
          'https://mgpgi.py.gov.in/admission',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are the 125 BDS seats divided at MGPGIDS Puducherry?',
        answerEn:
          'MGPGIDS’s Admission page lists 125 annual BDS seats filled on NEET-UG merit: 51 UT Puducherry Domicile seats via CENTAC, 19 All-India Quota seats via DGHS, and the remaining Self-Financing/Management and NRI/Foreign/NRI-Sponsored seats via CENTAC.',
        sourceUrls: ['https://mgpgi.py.gov.in/admission'],
      },
      {
        questionEn: 'Which seven MDS specialties are taught at MGPGIDS Puducherry?',
        answerEn:
          'MGPGIDS offers three-year MDS degrees in Prosthodontics, Oral & Maxillofacial Surgery, Oral Pathology & Microbiology, Periodontics, Oral Medicine & Radiology, Pediatric & Preventive Dentistry, and Conservative Dentistry & Endodontics.',
        sourceUrls: ['https://mgpgi.py.gov.in/admission'],
      },
    ],
    relatedExamSlugs: ['neet-ug'],
    relatedCollegeSlugs: ['mgpgids-puducherry', 'jipmer-puducherry', 'pondicherry-university', 'sri-balaji-vidyapeeth'],
    relatedGuideSlugs: [
      'state-quota-vs-aiq-neet-counselling-explained',
      'neet-mds-exam-guide',
      'how-to-get-admission-in-pondicherry-university',
    ],
    sources: [
      { label: 'MGPGIDS Puducherry — About Us (1990 Founding, 2005 Upgrade, DCI & Pondicherry University Affiliation)', url: 'https://mgpgi.py.gov.in/about-us' },
      { label: 'MGPGIDS Puducherry — Programmes & Schemes Summary', url: 'https://mgpgi.py.gov.in/programmes-schemes' },
      { label: 'MGPGIDS Puducherry — BDS (125) & MDS (19) Seat Matrix Across CENTAC, DGHS & NRI Quotas', url: 'https://mgpgi.py.gov.in/admission' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['MGPGIDS Puducherry admission guide', 'Mahatma Gandhi Postgraduate Institute of Dental Sciences BDS MDS', 'CENTAC Puducherry NEET BDS MDS', 'government dental college Puducherry'],
    tags: ['neet', 'medical-pg-and-specialisation', 'counselling-and-seat-allotment'],
  },

  {
    slug: 'aiims-bibinagar-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'AIIMS Bibinagar (Hyderabad HMR) Admission: NEET MBBS & INI-CET',
    descriptionEn:
      'Admissions guide to AIIMS Bibinagar on NH-163 in the Hyderabad Metropolitan Region, Telangana: 200-acre Phase-VII PMSSY campus, NEET-UG MBBS, College of Nursing, and INI-CET MD/MS.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Hyderabad HMR campus', value: '200-acre campus on NH-163 in Yadadri Bhuvanagiri District, Telangana (commenced August 2019)' },
      { label: 'Statutory status', value: 'Autonomous Institute of National Importance under the AIIMS Act & MoHFW (PMSSY Phase-VII)' },
      { label: 'Departments & Nursing', value: 'College of Nursing + 30+ pre-clinical, para-clinical & super-specialty clinical departments' },
      { label: 'National exam channels', value: 'NEET-UG (MCC central counselling) for MBBS; AIIMS exams for Nursing & INI-CET for PG medical' },
    ],
    sections: [
      {
        headingEn: '200-acre NH-163 campus in Telangana’s Hyderabad Metropolitan Region',
        bodyEn:
          'Established under the AIIMS Act in Phase-VII of Pradhan Mantri Swasthya Suraksha Yojana (PMSSY) as an autonomous Institute of National Importance under the Ministry of Health & Family Welfare, AIIMS Bibinagar commenced academic operations in August 2019 on a 200-acre campus along the Hyderabad–Warangal Highway (NH-163) in Yadadri Bhuvanagiri District within the Hyderabad Metropolitan Region (Telangana).\n\nIts published departmental roster includes the College of Nursing alongside Anatomy, Physiology, Biochemistry, Pathology & Lab Medicine, Microbiology, Pharmacology, Forensic Medicine & Toxicology, Community & Family Medicine, General Medicine, General Surgery, Pediatrics, Pediatric Surgery, Cardiology, CTVS, Medical & Radiation Oncology, Neonatology, Nephrology, Neurology, Obstetrics & Gynecology, Orthopedics, Psychiatry, Dentistry, and Hospital Administration.',
        sourceUrls: [
          'https://aiimsbibinagar.edu.in/About_Institute.html',
          'https://aiimsbibinagar.edu.in/Department.html',
        ],
      },
      {
        headingEn: 'NEET-UG MBBS choice-locking & Nursing selection at Bibinagar',
        audience: 'domestic',
        bodyEn:
          'Indian nationals qualify in NEET-UG and lock AIIMS Bibinagar during central All-India seat allocation to join the Yadadri Bhuvanagiri MBBS cohort, while nursing aspirants apply under central AIIMS Nursing test announcements for the Bibinagar College of Nursing.',
        sourceUrls: [
          'https://aiimsbibinagar.edu.in/About_Institute.html',
          'https://aiimsbibinagar.edu.in/Department.html',
        ],
      },
      {
        headingEn: 'Specialty residency placements via INI-CET across Bibinagar wings',
        bodyEn:
          'Medical graduates seeking residency training across Bibinagar’s surgical, diagnostic, and foundational science wings compete in the twice-yearly INI-CET test administered centrally for Institutes of National Importance.',
        sourceUrls: [
          'https://aiimsbibinagar.edu.in/Department.html',
        ],
      },
      {
        headingEn: 'Checking overseas medical quotas & Yadadri Bhuvanagiri onboarding',
        audience: 'international',
        bodyEn:
          'International passport holders consult central AIIMS Examination Section prospectuses and All-India seat bulletins to confirm whether foreign-national places are earmarked at Bibinagar for their target intake.\n\nRules change frequently — verify current annual seat tables, document checklists, and Indian Student Visa rules on aiimsbibinagar.edu.in before acting.',
        sourceUrls: [
          'https://aiimsbibinagar.edu.in/About_Institute.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is AIIMS Bibinagar located and when did its MBBS teaching start?',
        answerEn:
          'AIIMS Bibinagar sits on a 200-acre campus on the Hyderabad–Warangal Highway (NH-163) in Yadadri Bhuvanagiri District within the Hyderabad Metropolitan Region of Telangana, where its inaugural MBBS batch started on 27 August 2019.',
        sourceUrls: ['https://aiimsbibinagar.edu.in/About_Institute.html'],
      },
      {
        questionEn: 'Does AIIMS Bibinagar include a College of Nursing alongside medical departments?',
        answerEn:
          'Yes. AIIMS Bibinagar’s official Departments directory lists the College of Nursing alongside more than 30 pre-clinical, para-clinical, medical, surgical, and super-specialty departments.',
        sourceUrls: ['https://aiimsbibinagar.edu.in/Department.html'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'ini-cet'],
    relatedCollegeSlugs: ['aiims-bibinagar', 'iit-hyderabad', 'nalsar-hyderabad', 'isb-hyderabad'],
    relatedGuideSlugs: [
      'state-quota-vs-aiq-neet-counselling-explained',
      'ini-cet-exam-guide',
      'how-to-get-admission-in-aiims-delhi',
    ],
    sources: [
      { label: 'AIIMS Bibinagar — About Institute (PMSSY Phase-VII, 200-Acre NH-163 Campus & 2019 Start)', url: 'https://aiimsbibinagar.edu.in/About_Institute.html' },
      { label: 'AIIMS Bibinagar — Clinical, Para-Clinical & College of Nursing Departments', url: 'https://aiimsbibinagar.edu.in/Department.html' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['AIIMS Bibinagar admission guide', 'AIIMS Hyderabad HMR Telangana NEET UG', 'AIIMS Bibinagar College of Nursing INI-CET', 'NH-163 Bibinagar AIIMS'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions'],
  },

  {
    slug: 'iim-nagpur-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIM Nagpur Admission Guide: MIHAN MBA, Blended MBA & Ph.D.',
    descriptionEn:
      'Complete admission guide to IIM Nagpur on its 132-acre MIHAN campus: CAT residential MBA (Field & International Immersions), Hybrid & Blended MBAs (Data Science, Energy, Pune), Ph.D., and Overseas MBA.',
    readMinutes: 6,
    keyFacts: [
      { label: '132-acre MIHAN campus', value: 'Commenced July 2015 (mentored by IIM Ahmedabad); 132-acre MIHAN Nagpur campus + Pune satellite' },
      { label: 'Residential MBA (PGP)', value: '2-year MBA (PGP) with 3 terms/year, Field Immersion Module, Summer Internship & International Immersion' },
      { label: 'Working-professional MBAs', value: 'Executive MBA (Hybrid at Nagpur & Pune), Blended MBA, Blended MBA Data Science & EMBA Energy' },
      { label: 'Doctoral & overseas', value: 'Ph.D. (Regular) & Ph.D. (Executive), AACSB membership & dedicated Overseas MBA Admissions Policy' },
    ],
    sections: [
      {
        headingEn: '132-acre MIHAN Nagpur campus, AACSB alliance & Centres of Excellence',
        bodyEn:
          'Started in July 2015 under the mentorship of IIM Ahmedabad and operating since November 2021 from its 132-acre permanent campus in Sector 20, MIHAN (Non-SEZ), Nagpur, Maharashtra (with a satellite campus in Pune), Indian Institute of Management Nagpur is a member of AACSB.\n\nAlongside its InFED entrepreneurship incubator, IIM Nagpur runs six Centres of Excellence covering Case Research (CRC), Cybersecurity & Data Analytics (CCDA), Corporate Governance CSR & Sustainability (CGCS), Leadership Excellence (CLEAD), Logistics, Infrastructure & Project Management (CLIP), and the Indo-Japan Research Center (IJRC).',
        sourceUrls: [
          'https://www.iimnagpur.ac.in/about-iimn-2/about-iim-nagpur/',
          'https://www.iimnagpur.ac.in/programmes/mba/about-mba/',
        ],
      },
      {
        headingEn: 'Two-year residential MBA (PGP): CAT selection & Field/Global Immersions',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants enter IIM Nagpur’s two-year full-time residential Master in Business Administration (MBA / PGP) under its annual CAT-based MBA Admissions Policy and interview rounds, supported by published Financial Aid & Scholarship schemes.\n\nStructured into three terms per year, the residential MBA embeds a Field Immersion Module (FIM), a Summer Internship, and an International Immersion upon completing year one, alongside student-exchange seats.',
        sourceUrls: [
          'https://www.iimnagpur.ac.in/about-iimn-2/about-iim-nagpur/',
          'https://www.iimnagpur.ac.in/programmes/mba/about-mba/',
        ],
      },
      {
        headingEn: 'Hybrid & Blended MBAs (Pune/Nagpur, Data Science, Energy) and Ph.D.',
        bodyEn:
          'For working professionals and researchers, IIM Nagpur runs separate online admission cycles for the Executive MBA (Hybrid) at both the Nagpur and Pune campuses, Blended MBA for Working Professionals (BMBA), Blended MBA in Data Science & Management (BMBA-DSM), Executive MBA in Energy Management (EMBA-EM), full-time Ph.D. (Regular), and Ph.D. (Executive).',
        sourceUrls: [
          'https://www.iimnagpur.ac.in/about-iimn-2/about-iim-nagpur/',
          'https://www.iimnagpur.ac.in/programmes/mba/about-mba/',
        ],
      },
      {
        headingEn: 'Overseas MBA Admissions Policy for international candidates',
        audience: 'international',
        bodyEn:
          'IIM Nagpur’s MBA Admissions menu publishes a standalone Overseas Admissions Policy—with dedicated Overseas Important Dates, Fees, Financial Aid & Scholarship details, Application Form, and FAQs—for international candidates applying to the residential MBA at MIHAN.\n\nRules change frequently — verify current CAT/GMAT overseas criteria, deadlines, fee schedules, and Indian Student Visa rules on iimnagpur.ac.in before acting.',
        sourceUrls: [
          'https://www.iimnagpur.ac.in/programmes/mba/about-mba/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What experiential immersions are built into IIM Nagpur’s two-year residential MBA?',
        answerEn:
          'IIM Nagpur’s residential MBA combines three academic terms per year with a Field Immersion Module, a Summer Internship, and an International Immersion after the first year.',
        sourceUrls: ['https://www.iimnagpur.ac.in/programmes/mba/about-mba/'],
      },
      {
        questionEn: 'Which executive and specialized MBA programmes run alongside IIM Nagpur’s residential MBA?',
        answerEn:
          'IIM Nagpur offers an Executive MBA (Hybrid) at Nagpur and Pune, a Blended MBA for Working Professionals, a Blended MBA in Data Science & Management, and an Executive MBA in Energy Management, plus Regular and Executive Ph.D. tracks.',
        sourceUrls: ['https://www.iimnagpur.ac.in/about-iimn-2/about-iim-nagpur/'],
      },
    ],
    relatedExamSlugs: ['cat', 'gmat', 'gre', 'gate', 'ugc-net'],
    relatedCollegeSlugs: ['iim-nagpur', 'vnit-nagpur', 'aiims-nagpur', 'mnlu-nagpur'],
    relatedGuideSlugs: [
      'cat-exam-eligibility-and-pattern',
      'how-to-get-admission-in-iim-ahmedabad',
      'iim-ranchi-admission-guide',
    ],
    sources: [
      { label: 'IIM Nagpur — About IIM Nagpur (July 2015 Launch, 132-Acre MIHAN Campus, AACSB & CoEs)', url: 'https://www.iimnagpur.ac.in/about-iimn-2/about-iim-nagpur/' },
      { label: 'IIM Nagpur — About Residential MBA, Immersions, Hybrid/Blended MBAs & Overseas Policy', url: 'https://www.iimnagpur.ac.in/programmes/mba/about-mba/' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['IIM Nagpur admission guide', 'IIM Nagpur MIHAN CAT MBA', 'IIM Nagpur Blended MBA Data Science Energy Pune', 'IIM Nagpur Overseas Admissions'],
    tags: ['mba', 'mba-and-management-entrances', 'university-specific-admissions'],
  },
];
