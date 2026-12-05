import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 2 — Dedicated Admission Guides for 18 Live-Verified State, Central & Deemed Universities
// (8 State Engineering/Tech, 5 Central/State Multidisciplinary, 2 Chandigarh Public, 3 Deemed)
// All facts & URLs verified against live HTTP 200 Tier-1 official portals on 2026-12-01.
// ─────────────────────────────────────────────────────────────────────────────

export const INDIA_WAVE2_STATE_CENTRAL_GUIDES: Guide[] = [
  // ─────────────────── State Engineering & Tech Universities (8) ───────────────────
  {
    slug: 'how-to-get-admission-in-nsut-delhi',
    category: 'admissions',
    region: 'india',
    titleEn: 'NSUT Delhi Admission Guide: JAC Delhi, B.Arch., B.Des. & PG',
    descriptionEn:
      'Step-by-step guide to Netaji Subhas University of Technology (Dwarka, East & West Delhi): JAC Delhi B.Tech. & B.Arch., UCEED B.Des., M.Tech./MBA/Ph.D. & DASA.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Dwarka main campus plus East & West Delhi engineering campuses',
        bodyEn:
          'Founded in 1983 as Delhi Institute of Technology and upgraded to Netaji Subhas University of Technology (NSUT) in 2018, NSUT teaches across its Dwarka Sector-3 main campus and East/West Delhi campuses covering CSE, IT, ECE, Electrical, Instrumentation & Control, Mechanical, Civil, Biotechnology, Architecture & Planning, Design, Management, Sciences, and Humanities.',
        sourceUrls: [
          'https://www.nsut.ac.in/en/about-nsut-0',
          'https://www.nsut.ac.in/en/departments',
        ],
      },
      {
        headingEn: 'JAC Delhi B.Tech./B.Arch. (85% Delhi quota) & NSUT B.Des./LEET',
        audience: 'domestic',
        bodyEn:
          'First-year B.Tech. (JEE Main Paper 1) and B.Arch. (JEE Main Paper 2 / NATA rules) seats are allotted through Joint Admission Counselling (JAC) Delhi, reserving 85% of seats for candidates who passed Class 12 inside NCT of Delhi and 15% for Outside Delhi.\n\nSeparately on `nsut.ac.in/en/ug-admission`, NSUT conducts direct counselling for four-year B.Des. (using UCEED scores), BBA, and B.Tech. Lateral Entry.',
        sourceUrls: ['https://www.nsut.ac.in/en/ug-admission'],
      },
      {
        headingEn: 'M.Tech., MBA, M.Sc./M.A., Ph.D. & DASA international seats',
        bodyEn:
          'Postgraduate applications for M.Tech. (GATE stipendiary and non-GATE university test tracks), MBA (CAT/MAT/CUET-PG), M.Sc., M.A., and Ph.D. fellowships run directly through NSUT’s PG and Ph.D. registration portals.\n\nForeign nationals, OCI/PIO cardholders, and NRI undergraduates apply via the Direct Admission of Students Abroad (DASA) scheme. Rules change frequently — verify current JAC Delhi and NSUT brochures before acting.',
        sourceUrls: [
          'https://www.nsut.ac.in/en/pg-admission',
          'https://www.nsut.ac.in/en/phd-admission',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How is the 85% Delhi Region quota determined at NSUT in JAC Delhi?',
        answerEn:
          'Eligibility for the 85% Delhi Region pool is based on passing the qualifying Class 12 examination from a recognized school located within NCT of Delhi.',
        sourceUrls: ['https://www.nsut.ac.in/en/ug-admission'],
      },
      {
        questionEn: 'Are NSUT B.Des. seats filled through JAC Delhi?',
        answerEn:
          'No. While B.Tech. and B.Arch. run through JAC Delhi, B.Des. and B.Tech. Lateral Entry applications are submitted directly on NSUT’s UG Admission portal.',
        sourceUrls: ['https://www.nsut.ac.in/en/ug-admission'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'nata', 'uceed', 'gate', 'cat'],
    relatedCollegeSlugs: ['nsut-delhi', 'iiit-delhi', 'iit-delhi'],
    relatedGuideSlugs: [
      'jac-delhi-counselling-process-explained',
      'how-to-get-admission-in-iiit-delhi',
    ],
    sources: [
      { label: 'About NSUT (1983) — Netaji Subhas University of Technology', url: 'https://www.nsut.ac.in/en/about-nsut-0' },
      { label: 'Academic Departments — NSUT Delhi', url: 'https://www.nsut.ac.in/en/departments' },
      { label: 'UG Admission (JAC Delhi, B.Des. & Lateral Entry) — NSUT', url: 'https://www.nsut.ac.in/en/ug-admission' },
      { label: 'PG Admission (M.Tech., MBA, M.Sc., M.A.) — NSUT', url: 'https://www.nsut.ac.in/en/pg-admission' },
      { label: 'Ph.D. Admission — NSUT Delhi', url: 'https://www.nsut.ac.in/en/phd-admission' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['NSUT Delhi admission', 'NSUT JAC Delhi 85 percent quota', 'NSUT BDes UCEED', 'NSUT Dwarka East West campus'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-coep-pune',
    category: 'admissions',
    region: 'india',
    titleEn: 'COEP Pune Admission Guide: MHT-CET CAP, JEE Main & PG',
    descriptionEn:
      'Complete guide to COEP Technological University in Pune: Maharashtra CAP B.Tech. & B.Planning (MHT-CET & All-India JEE Main), M.Tech./MBA/Ph.D. & FN/NRI/CIWGC.',
    readMinutes: 6,
    sections: [
      {
        headingEn: '1854 heritage unitary technological university in Shivajinagar',
        bodyEn:
          'Tracing its origins to the Poona Engineering Class and Mechanical School founded in 1854 and now a Unitary Public University of the Government of Maharashtra in Pune, COEP Technological University spans Civil, CSE, Electrical, E&TC, Instrumentation & Control, Mechanical, Metallurgy & Materials, Manufacturing & Industrial Management, Planning, Physics, Mathematics, and Management Studies.',
        sourceUrls: [
          'https://www.coeptech.ac.in/about-us/about-university/',
          'https://www.coeptech.ac.in/academics/schools/',
        ],
      },
      {
        headingEn: 'Maharashtra CET Cell CAP rounds: MHT-CET & All-India JEE Main',
        audience: 'domestic',
        bodyEn:
          'First-year B.Tech. and four-year B.Planning seats are allotted strictly on inter-se merit through the Maharashtra State Common Entrance Test Cell Centralised Admission Process (CAP), covering both Maharashtra State Candidature seats (via MHT-CET) and All-India Candidature seats (via JEE Main), plus Direct Second-Year diploma lateral entry.',
        sourceUrls: ['https://www.coeptech.ac.in/admissions/undergraduate/'],
      },
      {
        headingEn: 'M.Tech., M.Planning, MBA, PG Diplomas & CIWGC/NRI/SII routes',
        bodyEn:
          'Postgraduate M.Tech. and M.Planning seats admit GATE qualifiers under Maharashtra CAP / university notifications alongside two-year MBA, one-year PG Diplomas, and Ph.D. research.\n\nSupernumerary undergraduate seats for Foreign Nationals (FN), OCI/PIO, NRI, and Children of Indian Workers in Gulf Countries (CIWGC) run on COEP Tech’s international portal based on Class 12 PCM merit, while international PG applicants apply via Study in India. Rules change frequently — verify Maharashtra CET Cell and COEP circulars before acting.',
        sourceUrls: [
          'https://www.coeptech.ac.in/admissions/undergraduate/',
          'https://www.coeptech.ac.in/admissions/post-graduate/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can students outside Maharashtra get into COEP Pune using JEE Main?',
        answerEn:
          'Yes. Non-Maharashtra candidates compete for COEP Technological University’s All-India quota seats inside Maharashtra CET Cell CAP counselling using their JEE (Main) scores.',
        sourceUrls: ['https://www.coeptech.ac.in/admissions/undergraduate/'],
      },
      {
        questionEn: 'Does COEP Pune have a management quota for B.Tech.?',
        answerEn:
          'No. Domestic admissions are strictly merit-based through State CET Cell CAP rounds; separate supernumerary seats exist only for statutory FN/OCI/PIO/CIWGC/NRI categories.',
        sourceUrls: ['https://www.coeptech.ac.in/admissions/undergraduate/'],
      },
    ],
    relatedExamSlugs: ['mht-cet', 'jee-main', 'gate'],
    relatedCollegeSlugs: ['coep-pune', 'vjti-mumbai', 'vnit-nagpur'],
    relatedGuideSlugs: [
      'mht-cet-cap-rounds-and-seat-allotment',
      'how-to-get-admission-in-vnit-nagpur',
    ],
    sources: [
      { label: 'About University (1854) — COEP Technological University', url: 'https://www.coeptech.ac.in/about-us/about-university/' },
      { label: 'Schools & Departments — COEP Technological University', url: 'https://www.coeptech.ac.in/academics/schools/' },
      { label: 'Undergraduate Admissions (CAP & FN/NRI/CIWGC) — COEP Tech', url: 'https://www.coeptech.ac.in/admissions/undergraduate/' },
      { label: 'Post Graduate Admissions — COEP Technological University', url: 'https://www.coeptech.ac.in/admissions/post-graduate/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['COEP Pune admission', 'COEP Tech MHT CET JEE Main', 'COEP BPlanning MTech', 'COEP CIWGC NRI admission'],
    tags: ['engineering-entrance-exams', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-vjti-mumbai',
    category: 'admissions',
    region: 'india',
    titleEn: 'VJTI Mumbai Admission Guide: MHT-CET CAP, MCA & M.Tech.',
    descriptionEn:
      'Step-by-step guide to Veermata Jijabai Technological Institute (Matunga, Mumbai): Maharashtra MHT-CET CAP B.Tech. merit, GATE M.Tech., MAH-MCA-CET & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: '1887 autonomous government-aided institute in Matunga, Mumbai',
        bodyEn:
          'Founded in 1887 as Victoria Jubilee Technical Institute in Matunga, Mumbai and academically autonomous (affiliated to the University of Mumbai), Veermata Jijabai Technological Institute (VJTI) spans Civil & Environmental, Computer & IT, Electrical, Electronics, Mechanical, Production, Structural, and Textile Manufactures Engineering, plus MCA, Sciences, and Humanities & Management.',
        sourceUrls: ['https://vjti.ac.in/about/'],
      },
      {
        headingEn: 'Strictly MHT-CET CAP merit for B.Tech. (zero management seats)',
        audience: 'domestic',
        bodyEn:
          'First-year B.Tech. admissions across all nine VJTI branches (Computer, IT, Electronics, Electronics & Telecommunication, Electrical, Mechanical, Civil, Production, and Textile Technology) run exclusively through the Government of Maharashtra State CET Cell online Centralised Admission Process (CAP) using MHT-CET scores (plus Direct Second-Year diploma lateral entry); VJTI has no institutional or management quota.',
        sourceUrls: ['https://vjti.ac.in/undergraduate-admission/'],
      },
      {
        headingEn: 'State CAP M.Tech. & MCA, direct Ph.D. interviews & NRI/CIWGC',
        bodyEn:
          'Postgraduate M.Tech. specializations (via GATE) and the Master of Computer Applications (MCA, via MAH-MCA-CET) are allotted centrally through the Maharashtra State CET Cell / DTE CAP portal, whereas Ph.D. scholars apply directly to VJTI for written screening and interviews.\n\nSupernumerary CIWGC/OCI/PIO/FN seats follow Maharashtra DTE / CET Cell international guidelines. Rules change frequently — verify official Maharashtra CET Cell schedules before acting.',
        sourceUrls: [
          'https://vjti.ac.in/post-graduate-admission/',
          'https://vjti.ac.in/ph-d-admission/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are JEE Main All-India seats used for first-year B.Tech. at VJTI Mumbai?',
        answerEn:
          'Unlike private unaided colleges, government-aided VJTI Mumbai fills its regular CAP B.Tech. seats on MHT-CET State CET Cell merit rules (verify the annual Maharashtra CET Cell brochure for category candidatures).',
        sourceUrls: ['https://vjti.ac.in/undergraduate-admission/'],
      },
      {
        questionEn: 'Which entrance exam is required for VJTI Mumbai’s MCA programme?',
        answerEn:
          'VJTI’s MCA seats are allotted through the Maharashtra State CET Cell CAP based on MAH-MCA-CET scores.',
        sourceUrls: ['https://vjti.ac.in/post-graduate-admission/'],
      },
    ],
    relatedExamSlugs: ['mht-cet', 'gate'],
    relatedCollegeSlugs: ['vjti-mumbai', 'coep-pune', 'iit-bombay'],
    relatedGuideSlugs: [
      'mht-cet-cap-rounds-and-seat-allotment',
      'lateral-entry-after-diploma-explained',
    ],
    sources: [
      { label: 'About Us (1887) — VJTI Mumbai', url: 'https://vjti.ac.in/about/' },
      { label: 'Under Graduate Admission (MHT-CET CAP) — VJTI Mumbai', url: 'https://vjti.ac.in/undergraduate-admission/' },
      { label: 'Post Graduate Admission (M.Tech. & MCA) — VJTI Mumbai', url: 'https://vjti.ac.in/post-graduate-admission/' },
      { label: 'Ph.D. Admission — VJTI Mumbai', url: 'https://vjti.ac.in/ph-d-admission/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['VJTI Mumbai admission', 'VJTI MHT CET CAP cutoff', 'VJTI MCA MAH CET', 'VJTI Matunga Textile Computer'],
    tags: ['engineering-entrance-exams', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-bmsce-bengaluru',
    category: 'admissions',
    region: 'india',
    titleEn: 'BMSCE Bengaluru Admission Guide: KCET, COMEDK, PG & NRI',
    descriptionEn:
      'Applying to B.M.S. College of Engineering (Basavanagudi, Bengaluru): KCET, COMEDK UGET & Trust B.E. seats, Karnataka PGCET/GATE/KMAT PG entry & NRI/SII.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Autonomous Basavanagudi engineering campus in Bengaluru (1946)',
        bodyEn:
          'Founded in 1946 on Bull Temple Road in Basavanagudi, Bengaluru and operating as an autonomous college affiliated to Visvesvaraya Technological University (VTU), B.M.S. College of Engineering (BMSCE) spans Civil, Mechanical, EEE, ECE, CSE, Information Science & Engineering, AI/ML, Aerospace, Chemical, and Biotechnology, alongside MCA and Management Studies.',
        sourceUrls: ['https://bmsce.ac.in/home/About-BMSCE'],
      },
      {
        headingEn: 'Three undergraduate B.E. routes: KEA KCET, COMEDK & BMS Trust',
        audience: 'domestic',
        bodyEn:
          'Undergraduate Bachelor of Engineering (B.E.) seats fill across three transparent channels: Karnataka government-quota seats counselled by KEA on KCET ranks; All-India private-consortium seats counselled via COMEDK UGET; and management-quota seats processed through the BMS Educational Trust office (requiring qualification in KCET, COMEDK, or JEE Main Paper 1 plus minimum 10+2 PCM thresholds).',
        sourceUrls: ['https://bmsce.ac.in/home/Under-Graduation'],
      },
      {
        headingEn: 'Karnataka PGCET / GATE / KMAT PG entry & International Division',
        bodyEn:
          'Postgraduate seats in M.Tech. (GATE / Karnataka PGCET), MBA (PGCET / KMAT / CMAT / MAT), and MCA (PGCET / KMAT) combine KEA counselling with institutional quota seats.\n\nForeign nationals, PIO/OCI cardholders, Nepal citizens, Gulf-worker NRI wards, and Study in India applicants apply through the Office of the Director (Admissions), International Division at BMSCE. Rules change frequently — verify KEA, COMEDK, and VTU eligibility certificates before acting.',
        sourceUrls: [
          'https://bmsce.ac.in/home/Post-Graduation',
          'https://bmsce.ac.in/home/International-Admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How can students outside Karnataka apply for merit seats at BMSCE Bengaluru?',
        answerEn:
          'Non-Karnataka domestic candidates compete on an All-India merit basis through COMEDK UGET online counselling.',
        sourceUrls: ['https://bmsce.ac.in/home/Under-Graduation'],
      },
      {
        questionEn: 'Which office handles OCI, Gulf NRI, and Nepal student applications at BMSCE?',
        answerEn:
          'All foreign, PIO/OCI, Nepal, Gulf NRI, and Study in India applications are processed by BMSCE’s International Division under the Director (Admissions).',
        sourceUrls: ['https://bmsce.ac.in/home/International-Admissions'],
      },
    ],
    relatedExamSlugs: ['kcet', 'comedk-uget', 'jee-main', 'gate'],
    relatedCollegeSlugs: ['bmsce-bengaluru', 'iiit-bangalore', 'nit-surathkal'],
    relatedGuideSlugs: [
      'kea-kcet-counselling-process-explained',
      'comedk-uget-counselling-process-explained',
    ],
    sources: [
      { label: 'About BMSCE (1946) — B.M.S. College of Engineering, Bengaluru', url: 'https://bmsce.ac.in/home/About-BMSCE' },
      { label: 'Under Graduation Admissions (KCET, COMEDK & Trust) — BMSCE', url: 'https://bmsce.ac.in/home/Under-Graduation' },
      { label: 'Post Graduation Admissions (M.Tech., MBA & MCA) — BMSCE', url: 'https://bmsce.ac.in/home/Post-Graduation' },
      { label: 'International & NRI Admissions — BMSCE Bengaluru', url: 'https://bmsce.ac.in/home/International-Admissions' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['BMSCE Bengaluru admission', 'BMS College of Engineering KCET COMEDK', 'BMSCE PGCET MTech MBA', 'BMSCE International NRI'],
    tags: ['engineering-entrance-exams', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-jadavpur-university',
    category: 'admissions',
    region: 'india',
    titleEn: 'Jadavpur University Admission Guide: WBJEE, Arts/Sci & PG',
    descriptionEn:
      'Complete guide to Jadavpur University in Kolkata: WBJEE FET B.E./B.Pharm./B.Arch. counselling, direct Arts & Science UG tests/merit, GATE M.E. & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Four faculties across Jadavpur and Salt Lake campuses (1955)',
        bodyEn:
          'Constituted by legislation in December 1955 out of the historic National Council of Education (1906) in Kolkata, Jadavpur University operates across its Jadavpur main campus and Salt Lake second campus with four faculties: Engineering & Technology (FET), Science, Arts, and Interdisciplinary Studies, Law & Management (FISLM).',
        sourceUrls: [
          'https://jadavpuruniversity.in/about/',
          'https://jadavpuruniversity.in/about/history/',
          'https://jadavpuruniversity.in/academic/',
        ],
      },
      {
        headingEn: 'WBJEE counselling for Engineering, Pharmacy & Architecture',
        audience: 'domestic',
        bodyEn:
          'All four-year B.E. / B.Tech. branches, B.Pharm., and five-year B.Arch. (additionally requiring valid NATA qualification) under the Faculty of Engineering & Technology are allotted through West Bengal Joint Entrance Examinations Board (`WBJEE`) centralised counselling (where West Bengal domicile reservation applies to the majority of seats alongside a small All-India general pool) plus decentralized JU spot rounds.',
        sourceUrls: ['https://jadavpuruniversity.in/admission/'],
      },
      {
        headingEn: 'Direct JU portals for Arts, Science, M.E./M.Tech. & Ph.D.',
        bodyEn:
          'Unlike FET, undergraduate Honours degrees in Arts and Science do NOT use CUET — applicants apply directly on Jadavpur University’s online portals and are selected via Class 12 marks and/or departmental admission tests.\n\nPostgraduate M.E./M.Tech./M.Pharm./M.Arch. seats admit GATE/GPAT and sponsored candidates on JU’s FET PG portal, alongside M.A., M.Sc., MCA, and Ph.D. intakes; international students apply via ICCR or JU’s International Cell. Rules change frequently — check `jadavpuruniversity.in/admission/` notices before acting.',
        sourceUrls: ['https://jadavpuruniversity.in/admission/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Jadavpur University accept JEE Main for B.E. or CUET for B.A./B.Sc.?',
        answerEn:
          'No. Jadavpur University FET B.E. seats require a WBJEE rank (not JEE Main), and Arts/Science undergraduate Honours admissions run directly on JU’s own portals (board merit + departmental tests where applicable).',
        sourceUrls: ['https://jadavpuruniversity.in/admission/'],
      },
      {
        questionEn: 'What extra requirement applies to five-year B.Arch. at Jadavpur University?',
        answerEn:
          'Candidates seeking B.Arch. through WBJEE counselling must also hold a valid NATA qualification as prescribed by the Council of Architecture.',
        sourceUrls: ['https://jadavpuruniversity.in/admission/'],
      },
    ],
    relatedExamSlugs: ['wbjee', 'nata', 'gate'],
    relatedCollegeSlugs: ['jadavpur-university', 'isi-kolkata', 'iiser-kolkata'],
    relatedGuideSlugs: [
      'wbjee-counselling-process-explained',
      'domicile-and-state-quota-eligibility-explained',
    ],
    sources: [
      { label: 'About Us — Jadavpur University', url: 'https://jadavpuruniversity.in/about/' },
      { label: 'History (1906 NCE; 1955 Act) — Jadavpur University', url: 'https://jadavpuruniversity.in/about/history/' },
      { label: 'Academic Faculties — Jadavpur University', url: 'https://jadavpuruniversity.in/academic/' },
      { label: 'Admissions Hub (FET, Science, Arts & FISLM) — Jadavpur University', url: 'https://jadavpuruniversity.in/admission/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Jadavpur University admission', 'JU Kolkata WBJEE FET', 'Jadavpur University BA BSc entrance', 'JU ME MTech GATE'],
    tags: ['engineering-entrance-exams', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-anna-university-chennai',
    category: 'admissions',
    region: 'india',
    titleEn: 'Anna University Chennai Admission Guide: TNEA, CEG, MIT & PG',
    descriptionEn:
      'Step-by-step guide to Anna University’s four Chennai campuses (CEG, MIT, ACT, SAP): Class-12 TNEA B.E./B.Tech., NATA B.Arch., CEETA-PG/TANCET & FN/NRI/CIWGC.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Four Chennai University Department campuses: CEG, MIT, ACT & SAP',
        bodyEn:
          'Established in 1978 as a unitary/affiliating technical university in Chennai, Tamil Nadu, Anna University’s own University Departments operate across four historic city campuses: College of Engineering Guindy (CEG), Madras Institute of Technology (MIT, Chromepet), Alagappa College of Technology (ACT), and School of Architecture and Planning (SAP).',
        sourceUrls: [
          'https://www.annauniv.edu/index.php',
          'https://www.annauniv.edu/deans.php',
          'https://www.annauniv.edu/constituent.php',
        ],
      },
      {
        headingEn: 'TNEA Class-12 cut-off counselling & NATA B.Arch. entry',
        audience: 'domestic',
        bodyEn:
          'Domestic Tamil Nadu candidates enter four-year B.E./B.Tech. courses at CEG, MIT, and ACT without an entrance exam through Tamil Nadu Engineering Admissions (`TNEA`) single-window online counselling based on scaled Class 12 Mathematics, Physics, and Chemistry marks (plus a limited Other-State quota conducted by Anna University’s Centre for Admissions). Five-year B.Arch. at SAP combines Class 12 marks with valid NATA scores.',
        sourceUrls: ['https://www.annauniv.edu/index.php'],
      },
      {
        headingEn: 'CEETA-PG / GATE M.E., TANCET MBA/MCA, Ph.D. & CIWGC/FN/NRI',
        bodyEn:
          'The Centre for Admissions conducts M.E./M.Tech./M.Arch./M.Plan. counselling via CEETA-PG and GATE, and MBA/MCA counselling via TANCET, while the Centre for Research (`cfr.annauniv.edu`) runs January and July Ph.D. and M.S. (By Research) intakes.\n\nForeign Nationals (FN), Non-Resident Indians (NRI), and Children of Indian Workers in Gulf Countries (CIWGC) apply directly on Anna University’s Centre for Admissions international portal based on Class 12/degree marks. Rules change frequently — verify current TNEA and Centre for Admissions notifications before acting.',
        sourceUrls: [
          'https://www.annauniv.edu/deans.php',
          'https://cfr.annauniv.edu/research/academics/index.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is JEE Main required for B.E./B.Tech. at CEG Guindy or MIT Chromepet?',
        answerEn:
          'No. Domestic seats at Anna University’s Chennai campuses are filled on Class 12 PCM normalized marks through TNEA (plus Anna University’s Other-State and FN/NRI/CIWGC portals).',
        sourceUrls: ['https://www.annauniv.edu/index.php'],
      },
      {
        questionEn: 'Which tests are used for M.E./M.Tech. vs MBA/MCA at Anna University?',
        answerEn:
          'M.E., M.Tech., M.Arch., and M.Plan. seats use CEETA-PG or GATE, whereas MBA and MCA admissions use TANCET.',
        sourceUrls: ['https://www.annauniv.edu/index.php'],
      },
    ],
    relatedExamSlugs: ['nata', 'gate'],
    relatedCollegeSlugs: ['anna-university-chennai', 'iit-madras', 'cmi-chennai'],
    relatedGuideSlugs: [
      'tnea-counselling-process-explained',
      'b-arch-architecture-course-guide',
    ],
    sources: [
      { label: 'Official Portal & Centre for Admissions — Anna University, Chennai', url: 'https://www.annauniv.edu/index.php' },
      { label: 'Deans of CEG, MIT, ACT & SAP Campuses — Anna University', url: 'https://www.annauniv.edu/deans.php' },
      { label: 'Constituent Colleges — Anna University', url: 'https://www.annauniv.edu/constituent.php' },
      { label: 'Centre for Research (Ph.D. & M.S. by Research) — Anna University', url: 'https://cfr.annauniv.edu/research/academics/index.php' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Anna University Chennai admission', 'CEG Guindy MIT Chromepet TNEA', 'Anna University CIWGC NRI', 'CEETA PG TANCET Anna University'],
    tags: ['engineering-entrance-exams', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-jntu-hyderabad',
    category: 'admissions',
    region: 'india',
    titleEn: 'JNTU Hyderabad Admission Guide: TG EAPCET, PGECET & Ph.D.',
    descriptionEn:
      'Applying to JNTUH Kukatpally in Hyderabad: TG EAPCET (TS EAMCET) B.Tech. & ECET lateral entry, Integrated 5-year Dual Degrees, GATE/PGECET M.Tech., ICET & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Kukatpally technological campus & Directorate of Admissions (1972)',
        bodyEn:
          'Established in 1972 in Hyderabad, Telangana, Jawaharlal Nehru Technological University Hyderabad (JNTUH) anchors its Kukatpally University College of Engineering, Science & Technology across Civil, EEE, Mechanical, ECE, CSE, IT, Metallurgical, Chemical, Biotechnology, Mathematics, Physics, and Chemistry.',
        sourceUrls: [
          'https://jntuh.ac.in/about-us',
          'https://jntuh.ac.in/content/departments---centres/128/b263df2f013183974fc74734a4ea8692',
        ],
      },
      {
        headingEn: 'TG EAPCET regular B.Tech., TG ECET lateral entry & Dual Degrees',
        audience: 'domestic',
        bodyEn:
          'Regular four-year B.Tech. seats at JNTUH Kukatpally and its constituent Telangana colleges are allotted through TGCHE web counselling on TG EAPCET (TS EAMCET) ranks, while polytechnic diploma holders enter Year 2 via TG ECET; JNTUH’s Directorate of Admissions also notifies five-year Integrated Dual-Degree B.Tech. + M.Tech./MBA intakes.',
        sourceUrls: ['https://jntuh.ac.in/admissions'],
      },
      {
        headingEn: 'M.Tech. (GATE/TG PGECET), MBA/MCA (TG ICET), Ph.D. & UFRO',
        bodyEn:
          'Full-time M.Tech. and M.Pharm. seats prioritise GATE/GPAT qualifiers followed by TG PGECET ranks, MBA and MCA seats use TG ICET counselling, and Part-Time PG plus Ph.D. programmes run directly through the Directorate of Admissions, JNTUH.\n\nForeign nationals, NRIs, and PIO/OCI students apply via JNTUH’s University Foreign Relations Office / Directorate of Admissions without TG EAPCET under international eligibility norms. Rules change frequently — verify TGCHE and `jntuh.ac.in/admissions` circulars before acting.',
        sourceUrls: ['https://jntuh.ac.in/admissions'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance test fills first-year B.Tech. seats at JNTUH Kukatpally?',
        answerEn:
          'Regular first-year B.Tech. seats are filled through Telangana TG EAPCET (formerly TS EAMCET) web counselling conducted by TGCHE.',
        sourceUrls: ['https://jntuh.ac.in/admissions'],
      },
      {
        questionEn: 'How are GATE and TG PGECET candidates prioritized for JNTUH M.Tech.?',
        answerEn:
          'Valid GATE qualifiers receive first preference in M.Tech. seat allotment (and AICTE stipends where eligible), with remaining seats allotted on TG PGECET ranks.',
        sourceUrls: ['https://jntuh.ac.in/admissions'],
      },
    ],
    relatedExamSlugs: ['ts-eamcet', 'gate'],
    relatedCollegeSlugs: ['jntu-hyderabad', 'university-of-hyderabad', 'kakatiya-university'],
    relatedGuideSlugs: [
      'eapcet-web-counselling-process-explained',
      'lateral-entry-after-diploma-explained',
    ],
    sources: [
      { label: 'About Us (1972) — JNTU Hyderabad', url: 'https://jntuh.ac.in/about-us' },
      { label: 'Admissions (Directorate of Admissions) — JNTU Hyderabad', url: 'https://jntuh.ac.in/admissions' },
      { label: 'Departments & Centres — JNTU Hyderabad', url: 'https://jntuh.ac.in/content/departments---centres/128/b263df2f013183974fc74734a4ea8692' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['JNTU Hyderabad admission', 'JNTUH Kukatpally TG EAPCET', 'JNTUH PGECET MTech', 'JNTUH Integrated Dual Degree'],
    tags: ['engineering-entrance-exams', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-cusat-kochi',
    category: 'admissions',
    region: 'india',
    titleEn: 'CUSAT Kochi Admission Guide: CUSAT CAT, B.Tech., Law & MBA',
    descriptionEn:
      'Complete guide to Cochin University of Science and Technology (Kochi): CUSAT CAT for B.Tech. (Naval Architecture, Safety & Fire, CS), Int. M.Sc., Law, M.Tech. & MBA.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Thrikkakara & Lakeside campuses in Kochi, Kerala (1971)',
        bodyEn:
          'Established in 1971 in Kochi, Kerala, Cochin University of Science and Technology (CUSAT) spans Engineering (including Naval Architecture & Ship Building, Safety & Fire Engineering, Marine Engineering, Polymer Science, Photonics, CSE, IT, and ECE), Marine/Atmospheric Sciences, School of Legal Studies, School of Management Studies, Applied Economics, and Aquatic Animal Health.',
        sourceUrls: [
          'https://www.cusat.ac.in/about.php',
          'https://www.cusat.ac.in/academics.php',
        ],
      },
      {
        headingEn: 'CUSAT Common Admission Test (CAT) — separate from KEAM',
        audience: 'domestic',
        bodyEn:
          'Unlike Kerala government engineering colleges under KEAM, CUSAT runs its own national computer-based CUSAT Common Admission Test (CAT) on `admissions.cusat.ac.in` to fill four-year B.Tech. branches (covering All-India Merit and State Merit seats), five-year Integrated M.Sc. (Sciences, Photonics, AI & Data Science), five-year BBA/BCom/BSc LL.B. (Hons.), three-year LL.B., M.Sc., and M.A. degrees (with IMU-CET used specifically where notified for B.Tech. Marine Engineering).',
        sourceUrls: ['https://admissions.cusat.ac.in/index.php'],
      },
      {
        headingEn: 'GATE/DAT M.Tech., CAT/CMAT/KMAT MBA & International/NRI seats',
        bodyEn:
          'M.Tech. admissions prioritise valid GATE scores (with Departmental Admission Tests where GATE seats remain), while MBA candidates at the School of Management Studies apply with IIM-CAT, CMAT, or KMAT Kerala scores followed by Group Discussion and Personal Interview.\n\nInternational citizens and NRI/OCI wards apply for supernumerary seats via CUSAT’s Unit for International Relations & Academic Admissions without sitting CUSAT CAT where exempted. Rules change frequently — check `admissions.cusat.ac.in` before acting.',
        sourceUrls: ['https://admissions.cusat.ac.in/index.php'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does CUSAT Kochi admit B.Tech. students through KEAM or JEE Main?',
        answerEn:
          'No. CUSAT conducts its own national computer-based CUSAT Common Admission Test (CAT) for B.Tech., Integrated M.Sc., and Law programmes (alongside IMU-CET for Marine Engineering).',
        sourceUrls: ['https://admissions.cusat.ac.in/index.php'],
      },
      {
        questionEn: 'Which distinctive engineering branches is CUSAT known for?',
        answerEn:
          'CUSAT offers specialized B.Tech. degrees in Naval Architecture & Ship Building, Safety & Fire Engineering, Marine Engineering, Polymer Science & Engineering, and Instrumentation alongside CSE, IT, and ECE.',
        sourceUrls: ['https://www.cusat.ac.in/academics.php'],
      },
    ],
    relatedExamSlugs: ['gate', 'cat'],
    relatedCollegeSlugs: ['cusat-kochi', 'nit-calicut', 'iim-kozhikode'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-nit-calicut',
      'how-to-join-merchant-navy',
    ],
    sources: [
      { label: 'About CUSAT (1971) — Cochin University of Science and Technology', url: 'https://www.cusat.ac.in/about.php' },
      { label: 'Academic Faculties & Schools — CUSAT Kochi', url: 'https://www.cusat.ac.in/academics.php' },
      { label: 'Academic Admissions Portal (CUSAT CAT) — CUSAT', url: 'https://admissions.cusat.ac.in/index.php' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['CUSAT Kochi admission', 'CUSAT CAT BTech Naval Architecture Safety Fire', 'CUSAT Integrated MSc Law', 'CUSAT SMS MBA'],
    tags: ['university-specific-admissions', 'foreign-nri-admission-routes'],
  },

  // ─────────────── Central & State Multidisciplinary Universities (5) ───────────────
  {
    slug: 'how-to-get-admission-in-university-of-hyderabad',
    category: 'admissions',
    region: 'india',
    titleEn: 'University of Hyderabad Admission Guide: CUET, GATE & CAT',
    descriptionEn:
      'Step-by-step guide to University of Hyderabad (Gachibowli): CUET-UG 5-year Integrated PG, CUET-PG Master’s/MCA, CCMT GATE M.Tech., CAT MBA, Ph.D. & 15% Foreign.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Twelve multidisciplinary schools on the Gachibowli campus (1974)',
        bodyEn:
          'Founded by an Act of Parliament in 1974 as a research-intensive Central University in Gachibowli, Hyderabad, University of Hyderabad (UoH) comprises 12 Schools covering Mathematics & Statistics, Physics, Chemistry, Life Sciences, Computer & Information Sciences, Engineering Sciences & Technology, Economics, Humanities, Social Sciences, Management Studies, Sarojini Naidu School of Arts & Communication, and Medical Sciences.',
        sourceUrls: [
          'https://uohyd.ac.in/about/history/',
          'https://uohyd.ac.in/academics/schools-departments/',
        ],
      },
      {
        headingEn: 'CUET-UG Integrated 5-year degrees & CUET-PG / CCMT / CAT Master’s',
        audience: 'domestic',
        bodyEn:
          'Class 12 qualifiers apply via NTA CUET-UG (plus Samarth counselling on UoH’s portal) for five-year Integrated M.Sc., Integrated M.A., Integrated M.Optom., and 5-year Integrated B.Tech.-M.Tech. (via JEE Main/CSAB).\n\nTwo-year M.A., M.Sc., MPH, MPA, MFA, and MCA degrees use NTA CUET-PG (plus practical/interview rounds in Performing/Fine Arts); M.Tech. seats allocate GATE qualifiers via CCMT; general MBA shortlists on IIM-CAT; and Ph.D. admissions combine UGC/CSIR-JRF or UoH tests with interviews.',
        sourceUrls: ['https://uohyd.ac.in/academics/schools-departments/'],
      },
      {
        headingEn: '15% supernumerary International Student intake (Direct & ICCR)',
        audience: 'international',
        bodyEn:
          'Foreign passport holders (including PIO/OCI cardholders holding foreign passports) apply in absentia without national entrance exams against UoH’s 15% supernumerary international intake — either directly through the Study in India Programme at Hyderabad (SIP) / UoH International Office with qualifying transcripts and IELTS/TOEFL scores, or through ICCR scholarships. Rules change frequently — verify deadlines and visa rules on `uohyd.ac.in` before acting.',
        sourceUrls: ['https://uohyd.ac.in/admissions/international-students/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How do students enter 5-year Integrated M.Sc. and M.A. tracks at UoH?',
        answerEn:
          'Applicants sit the designated subject papers in NTA CUET-UG and then submit a separate counselling application on University of Hyderabad’s Samarth admission portal.',
        sourceUrls: ['https://uohyd.ac.in/academics/schools-departments/'],
      },
      {
        questionEn: 'Do foreign-passport applicants need CUET or GATE for University of Hyderabad?',
        answerEn:
          'No. Foreign nationals are evaluated in absentia on prior academic credentials and English proficiency (IELTS/TOEFL) under UoH’s 15% supernumerary international quota.',
        sourceUrls: ['https://uohyd.ac.in/admissions/international-students/'],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'cuet-pg', 'gate', 'cat', 'ugc-net', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-hyderabad', 'jntu-hyderabad', 'banaras-hindu-university'],
    relatedGuideSlugs: [
      'cuet-pg-exam-guide',
      'iccr-scholarships-a2a-portal-guide',
    ],
    sources: [
      { label: 'History (1974 Parliamentary Act) — University of Hyderabad', url: 'https://uohyd.ac.in/about/history/' },
      { label: 'Schools & Departments — University of Hyderabad', url: 'https://uohyd.ac.in/academics/schools-departments/' },
      { label: 'Admission of International Students (15% Quota) — University of Hyderabad', url: 'https://uohyd.ac.in/admissions/international-students/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['University of Hyderabad admission', 'UoH CUET UG Integrated MSc MA', 'UoH CUET PG MCA', 'UoH international students'],
    tags: ['cuet', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-jamia-millia-islamia',
    category: 'admissions',
    region: 'india',
    titleEn: 'Jamia Millia Islamia Admission Guide: JMI Test, JEE & CUET',
    descriptionEn:
      'Complete guide to Jamia Millia Islamia in New Delhi: JEE Main B.Tech., NATA B.Arch., NEET BDS, CUET-UG/PG courses, JMI Entrance Tests (Law, Media, MBA) & Foreign/NRI.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Central university faculties in Jamia Nagar, New Delhi (1920)',
        bodyEn:
          'Founded in 1920 and enacted as a Central University by Parliament in 1988 in New Delhi, Jamia Millia Islamia (JMI) encompasses Engineering & Technology, Architecture & Ekistics, Sciences, Life Sciences, Social Sciences, Humanities & Languages, Law, Management Studies, Dentistry, Education, Fine Arts, and the A.J.K. Mass Communication Research Centre.',
        sourceUrls: [
          'https://www.jmi.ac.in/About-Jamia-Dashboard/About-Jamia-Dashboard',
          'https://www.jmi.ac.in/ACADEMICS/Overview/Overview',
        ],
      },
      {
        headingEn: 'National tests (JEE, NEET, NATA, CUET) + JMI Entrance Tests',
        audience: 'domestic',
        bodyEn:
          'All candidates must register on the JMI Controller of Examinations portal (`jmicoe.in` / `jmi.ac.in`) before JMI’s deadline — even for national-exam programmes.\n\nB.Tech. admits on JEE (Main) Paper 1 ranks; B.Arch. uses NATA / JEE Paper 2; Bachelor of Dental Surgery (BDS) uses MCC NEET-UG counselling; designated B.A./B.Sc./M.A./M.Sc. papers use CUET-UG / CUET-PG; and JMI conducts its own JMI Entrance Tests (plus interviews/portfolios where required) for B.A. LL.B. (Hons.), MBA, Mass Communication, BFA, B.Ed., M.Tech., and Ph.D.',
        sourceUrls: ['https://www.jmi.ac.in/ACADEMICS/Admissions/Admissions-(University-And-Jamia-Schools)'],
      },
      {
        headingEn: 'Foreign Nationals & NRI Ward supernumerary admission channel',
        audience: 'international',
        bodyEn:
          'Foreign passport holders and NRI Wards apply online under the Foreign/NRI category on JMI’s Admissions portal (supported by the Office of International Institutional Relations) on academic equivalency merit, or through ICCR scholarships. Rules change frequently — verify JMI’s annual Prospectus and Student Visa / FRRO rules before acting.',
        sourceUrls: [
          'https://www.jmi.ac.in/ACADEMICS/Admissions/Admissions-(University-And-Jamia-Schools)',
          'https://www.jmi.ac.in/About-Jamia/International-Relations/International-Relations',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do JEE Main or CUET applicants still need to fill a separate JMI form?',
        answerEn:
          'Yes. Candidates applying to JMI’s B.Tech. (JEE Main), B.Arch. (NATA), or CUET-mapped courses must also submit JMI’s online application form on the Controller of Examinations portal within the notified window.',
        sourceUrls: ['https://www.jmi.ac.in/ACADEMICS/Admissions/Admissions-(University-And-Jamia-Schools)'],
      },
      {
        questionEn: 'How is BDS admission conducted at Jamia Millia Islamia’s Faculty of Dentistry?',
        answerEn:
          'BDS seats at Jamia Millia Islamia are allotted centrally by the Medical Counselling Committee (MCC) based on NTA NEET-UG scores.',
        sourceUrls: ['https://www.jmi.ac.in/ACADEMICS/Admissions/Admissions-(University-And-Jamia-Schools)'],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'cuet-pg', 'jee-main', 'neet-ug', 'nata'],
    relatedCollegeSlugs: ['jamia-millia-islamia', 'aligarh-muslim-university', 'nsut-delhi'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-banaras-hindu-university',
      'iccr-scholarships-a2a-portal-guide',
    ],
    sources: [
      { label: 'About Jamia (1920; 1988 Central University Act) — JMI', url: 'https://www.jmi.ac.in/About-Jamia-Dashboard/About-Jamia-Dashboard' },
      { label: 'Academics Overview & Faculties — Jamia Millia Islamia', url: 'https://www.jmi.ac.in/ACADEMICS/Overview/Overview' },
      { label: 'University Admissions Portal — Jamia Millia Islamia', url: 'https://www.jmi.ac.in/ACADEMICS/Admissions/Admissions-(University-And-Jamia-Schools)' },
      { label: 'Office of International Institutional Relations — JMI', url: 'https://www.jmi.ac.in/About-Jamia/International-Relations/International-Relations' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Jamia Millia Islamia admission', 'JMI Entrance Test BTech BDS Law', 'JMI CUET UG PG', 'JMI Foreign NRI Ward'],
    tags: ['cuet', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-aligarh-muslim-university',
    category: 'admissions',
    region: 'india',
    titleEn: 'AMU Aligarh Admission Guide: AMUEEE, NEET, CUET & PG Tests',
    descriptionEn:
      'Step-by-step guide to Aligarh Muslim University (AMU): ZHCET AMUEEE B.Tech., JNMC NEET MBBS/BDS/MD, AMU Law/MBA/B.Sc. tests, CUET-UG & Foreign/NRI seats.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Residential Central University faculties & constituent colleges (1920)',
        bodyEn:
          'Established as a Central University in 1920 in Aligarh, Uttar Pradesh (with off-campus centres in Malappuram, Murshidabad, and Kishanganj), Aligarh Muslim University (AMU) comprises Zakir Husain College of Engineering & Technology (ZHCET), Jawaharlal Nehru Medical College (JNMC), Dr. Ziauddin Ahmad Dental College, Law, Management Studies & Research, Science, Life Sciences, Commerce, Arts, Social Sciences, International Studies, and Agricultural Sciences.',
        sourceUrls: [
          'https://www.amu.ac.in/about-us/facts',
          'https://www.amu.ac.in/department-list',
        ],
      },
      {
        headingEn: 'AMU Admission Tests (AMUEEE, Law, MBA), MCC NEET & CUET-UG',
        audience: 'domestic',
        bodyEn:
          'The Office of the Controller of Examinations (`amucontrollerexams.com`) conducts AMU’s own admission tests for the majority of courses — including AMUEEE for B.Tech./B.Arch. at ZHCET, the AMU B.A. LL.B. test (for Aligarh and off-campus centres), the AMU MBA test, core B.Sc./B.Com./B.A. Honours papers, M.Tech. (GATE + departmental tests), and Ph.D.\n\nMBBS, BDS, MD/MS, and MDS seats at JNMC and the Dental College run centrally through MCC counselling on NTA NEET-UG / NEET-PG ranks, while designated undergraduate courses accept NTA CUET-UG scores paired with AMU registration.',
        sourceUrls: ['https://www.amucontrollerexams.com/notices'],
      },
      {
        headingEn: 'Foreign Nationals (FN) & NRI application portal',
        audience: 'international',
        bodyEn:
          'Foreign Nationals and Non-Resident Indian (NRI) / NRI-sponsored candidates apply through the dedicated Foreign Nationals / NRI Guide to Admissions published by the AMU Controller of Examinations (and AIU equivalence where foreign boards apply). Rules change frequently — verify the current Guide to Admissions on `amucontrollerexams.com` before acting.',
        sourceUrls: ['https://www.amucontrollerexams.com/notices'],
      },
    ],
    faqs: [
      {
        questionEn: 'How are B.Tech. seats at ZHCET (AMU Aligarh) filled — JEE Main or AMUEEE?',
        answerEn:
          'AMU conducts its own engineering entrance examination (AMUEEE) through the Office of the Controller of Examinations to fill first-year B.Tech. and B.Arch. seats at ZHCET.',
        sourceUrls: ['https://www.amucontrollerexams.com/notices'],
      },
      {
        questionEn: 'Which counselling body allots MBBS and BDS seats at AMU?',
        answerEn:
          'MBBS and BDS seats at AMU’s JNMC and Dental College are counselled centrally by the Medical Counselling Committee (MCC) on NTA NEET-UG merit.',
        sourceUrls: ['https://www.amucontrollerexams.com/notices'],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'neet-ug', 'neet-pg', 'gate'],
    relatedCollegeSlugs: ['aligarh-muslim-university', 'jamia-millia-islamia', 'banaras-hindu-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-banaras-hindu-university',
      'state-quota-vs-aiq-neet-counselling-explained',
    ],
    sources: [
      { label: 'University Facts (1920) — Aligarh Muslim University', url: 'https://www.amu.ac.in/about-us/facts' },
      { label: 'Faculties, Colleges & Departments — AMU Aligarh', url: 'https://www.amu.ac.in/department-list' },
      { label: 'Office of the Controller of Examinations Notices — AMU', url: 'https://www.amucontrollerexams.com/notices' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['AMU Aligarh admission', 'ZHCET AMUEEE BTech', 'JNMC Aligarh MBBS NEET MCC', 'AMU Controller Exams CUET'],
    tags: ['cuet', 'neet', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-kakatiya-university',
    category: 'admissions',
    region: 'india',
    titleEn: 'Kakatiya University Admission Guide: EAPCET, CPGET & Law',
    descriptionEn:
      'Applying to Kakatiya University in Warangal: Telangana TG EAPCET B.Tech./B.Pharm., CPGET M.A./M.Sc./M.Com., ICET MBA/MCA, LAWCET, PGECET & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Eight faculties on the Vidyaranyapuri campus in Warangal (1976)',
        bodyEn:
          'Established in 1976 in Warangal, Telangana, Kakatiya University spans eight faculties across its main campus and constituent colleges: Arts, Science, Commerce & Business Management, Social Sciences, Education, Engineering & Technology, Pharmaceutical Sciences, and Law.',
        sourceUrls: [
          'https://kakatiya.ac.in/origin-and-history',
          'https://kakatiya.ac.in/programmes_offered',
        ],
      },
      {
        headingEn: 'Telangana CET web counselling: EAPCET, DOST, LAWCET, ICET & CPGET',
        audience: 'domestic',
        bodyEn:
          'Professional undergraduate seats in B.Tech. and B.Pharm. use TG EAPCET web counselling; conventional degree colleges use Telangana DOST; LL.B. and LL.M. seats use TG LAWCET / PGLCET; MBA and MCA seats use TG ICET; M.Tech. and M.Pharm. seats use GATE/GPAT and TG PGECET; and M.A., M.Sc., and M.Com. seats across campus departments fill through Telangana Common Post Graduate Entrance Tests (CPGET).',
        sourceUrls: ['https://kakatiya.ac.in/programmes_offered'],
      },
      {
        headingEn: 'Doctoral notifications and ICCR / Foreign Student admissions',
        bodyEn:
          'Ph.D. scholars enter Kakatiya University faculties via UGC/CSIR-NET/JRF categories and university Ph.D. entrance notifications.\n\nForeign citizens apply through ICCR or Kakatiya University’s Foreign Relations / Directorate of Admissions office with credential equivalence verification. Rules change frequently — verify TGCHE CET portals and `kakatiya.ac.in` circulars before acting.',
        sourceUrls: [
          'https://kakatiya.ac.in/origin-and-history',
          'https://kakatiya.ac.in/programmes_offered',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance test fills campus M.A., M.Sc., and M.Com. seats at Kakatiya University?',
        answerEn:
          'Postgraduate Arts, Science, Social Science, and Commerce seats at Kakatiya University participate in Telangana’s state-wide Common Post Graduate Entrance Tests (CPGET).',
        sourceUrls: ['https://kakatiya.ac.in/programmes_offered'],
      },
      {
        questionEn: 'Which exams govern B.Pharm. and M.Pharm. at Kakatiya University?',
        answerEn:
          'Undergraduate B.Pharm. uses TG EAPCET counselling, while postgraduate M.Pharm. uses GPAT and TG PGECET.',
        sourceUrls: ['https://kakatiya.ac.in/programmes_offered'],
      },
    ],
    relatedExamSlugs: ['ts-eamcet', 'gate', 'ugc-net'],
    relatedCollegeSlugs: ['kakatiya-university', 'jntu-hyderabad', 'rgukt-basar'],
    relatedGuideSlugs: [
      'eapcet-web-counselling-process-explained',
      'b-pharm-pharmacy-course-guide',
    ],
    sources: [
      { label: 'Origin & History (1976) — Kakatiya University, Warangal', url: 'https://kakatiya.ac.in/origin-and-history' },
      { label: 'Faculties & Programmes Offered — Kakatiya University', url: 'https://kakatiya.ac.in/programmes_offered' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Kakatiya University admission', 'KU Warangal EAPCET BPharm BTech', 'Kakatiya University CPGET ICET LAWCET', 'KU Warangal PhD'],
    tags: ['engineering-entrance-exams', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-rgukt-basar',
    category: 'admissions',
    region: 'india',
    titleEn: 'RGUKT Basar Admission Guide: 6-Year PUC + B.Tech. & M.Tech.',
    descriptionEn:
      'Step-by-step guide to RGUKT Basar (IIIT Basar) in Telangana: Class-10 entry into the 6-year residential PUC + B.Tech., GATE/PGECET M.Tech. & Global/NRI seats.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Six-year integrated residential campus at Basar, Nirmal (2008)',
        bodyEn:
          'Established in March 2008 by an Act of the Legislature in Basar, Nirmal district, Telangana, Rajiv Gandhi University of Knowledge Technologies (RGUKT Basar) operates an IT-intensive residential campus spanning CSE, ECE, EEE, Mechanical, Civil, Chemical, and Metallurgical & Materials Engineering alongside Biosciences, Mathematics, Management, and Humanities.',
        sourceUrls: [
          'https://www.rgukt.ac.in/about-introduction.html',
          'https://www.rgukt.ac.in/departments.html',
        ],
      },
      {
        headingEn: 'Post-Class-10 admission into the 6-year Integrated PUC + B.Tech.',
        audience: 'domestic',
        bodyEn:
          'Unlike four-year post-Class-12 colleges, RGUKT Basar admits students directly after Class 10 (SSC or equivalent) based on Class 10 GPA/grade merit (including statutory rural-school deprivation score provisions where notified by Telangana Government rules) into a continuous six-year residential programme: two years of Pre-University Course (PUC) followed by four years of B.Tech.',
        sourceUrls: ['https://www.rgukt.ac.in/academicprogrammes.html'],
      },
      {
        headingEn: 'M.Tech. admissions & Global / NRI / International supernumerary seats',
        bodyEn:
          'Engineering graduates apply to RGUKT Basar’s two-year M.Tech. specializations using GATE / TG PGECET scores under university PG notifications.\n\nRGUKT Basar also earmarks supernumerary Global (other Indian states), NRI, and Foreign/International seats in its six-year integrated B.Tech. intake on Class 10 merit. Rules change frequently — verify the annual RGUKT Basar Admission Notification on `rgukt.ac.in` before acting.',
        sourceUrls: [
          'https://www.rgukt.ac.in/academicprogrammes.html',
          'https://www.rgukt.ac.in/about-introduction.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'At which grade level do students enter RGUKT Basar’s main B.Tech. track?',
        answerEn:
          'Students apply right after completing Class 10 (SSC/equivalent) to enter RGUKT Basar’s six-year integrated two-year PUC + four-year B.Tech. programme.',
        sourceUrls: ['https://www.rgukt.ac.in/academicprogrammes.html'],
      },
      {
        questionEn: 'Can non-Telangana or NRI Class 10 students apply to RGUKT Basar?',
        answerEn:
          'Yes. RGUKT Basar’s annual admission brochure includes supernumerary Global category seats (open to candidates from across India) as well as NRI/International seats.',
        sourceUrls: ['https://www.rgukt.ac.in/academicprogrammes.html'],
      },
    ],
    relatedExamSlugs: ['gate'],
    relatedCollegeSlugs: ['rgukt-basar', 'jntu-hyderabad', 'kakatiya-university'],
    relatedGuideSlugs: ['how-to-choose-a-stream-after-10th'],
    sources: [
      { label: 'About RGUKT Basar (March 2008 Act)', url: 'https://www.rgukt.ac.in/about-introduction.html' },
      { label: 'Academic Programmes (6-Year Integrated PUC + B.Tech. & M.Tech.) — RGUKT Basar', url: 'https://www.rgukt.ac.in/academicprogrammes.html' },
      { label: 'Academic Departments — RGUKT Basar', url: 'https://www.rgukt.ac.in/departments.html' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['RGUKT Basar admission', 'IIIT Basar 6 year BTech after 10th', 'RGUKT Basar PUC BTech', 'RGUKT Basar Global NRI quota'],
    tags: ['university-specific-admissions'],
  },

  // ─────────────── Chandigarh Public Medical & Technical Institutes (2) ───────────────
  {
    slug: 'how-to-get-admission-in-gmch-chandigarh',
    category: 'admissions',
    region: 'india',
    titleEn: 'GMCH Chandigarh Admission Guide: MBBS UT Pool, NRI & MD/MS',
    descriptionEn:
      'Complete guide to Government Medical College & Hospital, Sector 32, Chandigarh: NEET-UG MBBS (15% AIQ, UT Chandigarh Pool & NRI), B.Sc. Paramedical & NEET-PG.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Sector 32 Chandigarh Administration teaching hospital (1991)',
        bodyEn:
          'Started in 1991 under the Chandigarh Administration in Sector 32 and affiliated to Panjab University, Government Medical College and Hospital (GMCH Chandigarh) offers MBBS, B.Sc. Nursing & Paramedical degrees, MD/MS residencies, and M.Phil. tracks.',
        sourceUrls: [
          'https://gmch.gov.in/about-us/about-gmch',
          'https://gmch.gov.in/educational/courses',
        ],
      },
      {
        headingEn: 'NEET-UG MBBS: 15% MCC AIQ vs UT Chandigarh Pool on gmch.gov.in',
        audience: 'domestic',
        bodyEn:
          'All MBBS entrants must qualify in NTA NEET-UG. Fifteen percent of seats fill centrally through MCC All-India Quota counselling, while the UT Chandigarh Pool is counselled directly on `gmch.gov.in` (requiring strict UT Chandigarh schooling/residence documentation as defined in GMCH’s annual MBBS Prospectus). B.Sc. Nursing and Paramedical courses (Medical Lab Technology, Anaesthesia & OT, X-Ray, Optometry) admit via GMCH’s GCET entrance test.',
        sourceUrls: [
          'https://gmch.gov.in/educationalcourses/mbbs-courses',
          'https://gmch.gov.in/educational/courses',
        ],
      },
      {
        headingEn: 'NEET-PG MD/MS residencies & Foreign Indian Student (NRI) seats',
        bodyEn:
          'MD/MS postgraduate seats divide between the 50% MCC All-India NEET-PG quota and the 50% UT Chandigarh / institutional pool administered under Panjab University & GMCH rules.\n\nGMCH Chandigarh’s MBBS intake also includes dedicated Foreign Indian Student (NRI) category seats requiring a qualifying NEET-UG score and direct application on `gmch.gov.in`. Rules change frequently — verify UT Pool eligibility clauses in GMCH’s current Centralized Admission Prospectus before acting.',
        sourceUrls: ['https://gmch.gov.in/educationalcourses/mbbs-courses'],
      },
    ],
    faqs: [
      {
        questionEn: 'Where do UT Chandigarh Pool and NRI MBBS applicants register for GMCH Sector 32?',
        answerEn:
          'While the 15% AIQ runs on MCC, UT Chandigarh Pool and Foreign Indian Student (NRI) MBBS applicants must submit a separate online application directly on `gmch.gov.in` before GMCH’s deadline.',
        sourceUrls: ['https://gmch.gov.in/educationalcourses/mbbs-courses'],
      },
      {
        questionEn: 'How are B.Sc. Paramedical and Nursing seats filled at GMCH Chandigarh?',
        answerEn:
          'GMCH conducts the GMCH Combined Entrance Test (GCET) as notified on `gmch.gov.in` for its B.Sc. Nursing and Allied/Paramedical courses.',
        sourceUrls: ['https://gmch.gov.in/educational/courses'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['gmch-chandigarh', 'panjab-university', 'aiims-rishikesh'],
    relatedGuideSlugs: [
      'state-quota-vs-aiq-neet-counselling-explained',
      'how-to-get-admission-in-panjab-university',
    ],
    sources: [
      { label: 'About GMCH (1991) — GMCH Sector 32, Chandigarh', url: 'https://gmch.gov.in/about-us/about-gmch' },
      { label: 'Educational Courses (MBBS, MD/MS & B.Sc. Paramedical) — GMCH', url: 'https://gmch.gov.in/educational/courses' },
      { label: 'MBBS Courses & Prospectus Rules — GMCH Chandigarh', url: 'https://gmch.gov.in/educationalcourses/mbbs-courses' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['GMCH Chandigarh admission', 'GMCH Sector 32 UT Pool MBBS', 'GMCH Chandigarh NRI MBBS NEET', 'GMCH GCET Paramedical'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-nitttr-chandigarh',
    category: 'admissions',
    region: 'india',
    titleEn: 'NITTTR Chandigarh Admission Guide: Regular & Modular M.E.',
    descriptionEn:
      'Applying to NITTTR Sector 26, Chandigarh: GATE & non-GATE Regular Master of Engineering (M.E.), Modular M.E. for faculty/industry, Ph.D., and Study in India.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Ministry of Education postgraduate engineering & pedagogy institute (1967)',
        bodyEn:
          'Established in 1967 by the Ministry of Education in Sector 26, Chandigarh (with AICTE-approved programmes affiliated to Panjab University), National Institute of Technical Teachers Training and Research (NITTTR Chandigarh) focuses exclusively on postgraduate engineering, technical pedagogy, and research across Civil, CSE, Electrical, ECE, Mechanical, Applied Science, Education & Educational Management, and Media Engineering.',
        sourceUrls: ['https://www.nitttrchd.ac.in/core/aboutus.php'],
      },
      {
        headingEn: 'Regular two-year M.E. (GATE & Entrance) and Modular M.E. tracks',
        audience: 'domestic',
        bodyEn:
          'NITTTR Chandigarh admits B.E./B.Tech. graduates to full-time two-year Regular Master of Engineering (M.E.) programmes — giving first preference (and AICTE PG scholarship eligibility) to valid GATE qualifiers, followed by institute/PU entrance merit for remaining seats — alongside spell-based Modular M.E. programmes tailored for in-service polytechnic/engineering college faculty and sponsored industry professionals, plus Ph.D. research.',
        sourceUrls: ['https://www.nitttrchd.ac.in/core/pg_regularadmission.php'],
      },
      {
        headingEn: 'Study in India (SII) & sponsored international trainees',
        audience: 'international',
        bodyEn:
          'International postgraduate applicants apply through the Study in India (SII) portal linked on NITTTR Chandigarh’s website (alongside ITEC/ICCR international training fellowships). Rules change frequently — verify current M.E. seat notices and visa requirements on `nitttrchd.ac.in` before acting.',
        sourceUrls: ['https://www.nitttrchd.ac.in/core/aboutus.php'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does NITTTR Chandigarh offer undergraduate B.Tech. programmes?',
        answerEn:
          'No. NITTTR Chandigarh is a dedicated postgraduate, doctoral, and faculty-development institute offering Regular M.E., Modular M.E., and Ph.D. programmes.',
        sourceUrls: ['https://www.nitttrchd.ac.in/core/pg_regularadmission.php'],
      },
      {
        questionEn: 'Who is the Modular M.E. programme at NITTTR Chandigarh designed for?',
        answerEn:
          'Modular M.E. tracks allow serving technical teachers and sponsored working engineers to complete coursework across scheduled contact spells while continuing employment.',
        sourceUrls: ['https://www.nitttrchd.ac.in/core/pg_regularadmission.php'],
      },
    ],
    relatedExamSlugs: ['gate'],
    relatedCollegeSlugs: ['nitttr-chandigarh', 'pec-chandigarh', 'panjab-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-pec-chandigarh',
      'how-to-get-admission-in-panjab-university',
    ],
    sources: [
      { label: 'About Us (1967) — NITTTR Chandigarh', url: 'https://www.nitttrchd.ac.in/core/aboutus.php' },
      { label: 'Regular Postgraduate (M.E.) Admission — NITTTR Chandigarh', url: 'https://www.nitttrchd.ac.in/core/pg_regularadmission.php' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['NITTTR Chandigarh admission', 'NITTTR Sector 26 ME GATE', 'NITTTR Modular ME', 'NITTTR Chandigarh Study in India'],
    tags: ['university-specific-admissions'],
  },

  // ─────────────────── Deemed-to-be Universities (3) ───────────────────
  {
    slug: 'how-to-get-admission-in-symbiosis-international-pune',
    category: 'admissions',
    region: 'india',
    titleEn: 'Symbiosis (SIU Pune) Admission Guide: SNAP, SET, SLAT & SCIE',
    descriptionEn:
      'Step-by-step guide to Symbiosis International (Deemed University), Pune: two-step SNAP + institute MBA registration (GE-PI), SET/SLAT/SITEEE/SEED UG exams & SCIE.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Eight faculties across Pune Lavale & multi-city SIU campuses (1971)',
        bodyEn:
          'Founded in 1971 in Pune and headquartered at Lavale (with constituent institutes across Pune, Bengaluru, Noida, Hyderabad, Nagpur, and Nashik), Symbiosis International (Deemed University) spans Management (SIBM, SCMHRD, SIIB, SIOM, SIMS), Law (SLS), Engineering (SIT), Computer Studies, Design (SID), Media & Communication (SIMC), Health Sciences, and Liberal Arts.',
        sourceUrls: ['https://www.siu.edu.in/about-us/overview'],
      },
      {
        headingEn: 'SNAP two-step MBA process & SET / SLAT / SITEEE / SEED UG exams',
        audience: 'domestic',
        bodyEn:
          'MBA applicants must complete a two-part registration: (1) register and sit the Symbiosis National Aptitude Test (`SNAP`), AND (2) pay the programme registration fee for each target Symbiosis institute (such as SIBM Pune or SCMHRD) before its individual deadline, progressing to Group Exercise and Personal Interaction (GE-PI).\n\nUndergraduate entrants register for SET (BBA, BCA, B.A., B.Sc., Liberal Arts), SLAT (5-year B.A./B.B.A. LL.B. followed by PI), SITEEE or JEE Main / MHT-CET (B.Tech. at SIT), and SEED + portfolio review (B.Des. at SID); MBBS at Symbiosis Medical College for Women runs exclusively via MCC NEET-UG.',
        sourceUrls: ['https://www.siu.edu.in/admissions/overview'],
      },
      {
        headingEn: 'Centralized International, OCI/PIO & NRI entry via SCIE',
        audience: 'international',
        bodyEn:
          'Foreign Nationals, OCI, PIO, and NRI applicants across all constituent Symbiosis institutes apply through one single window — the Symbiosis Centre for International Education (`SCIE`) — using academic equivalency and English/aptitude checks rather than domestic SNAP/SET/SLAT (except MBBS, which follows MCC NEET rules). Rules change frequently — verify institute-specific SNAP/SET cut-off dates and SCIE rules on `siu.edu.in` before acting.',
        sourceUrls: ['https://www.siu.edu.in/admissions/international-admissions'],
      },
    ],
    faqs: [
      {
        questionEn: 'Is registering for the SNAP exam alone enough to get shortlisted by SIBM Pune or SCMHRD?',
        answerEn:
          'No. SNAP candidates must also separately select and pay the programme registration fee for every individual Symbiosis constituent institute they wish to apply to before that institute’s closing date.',
        sourceUrls: ['https://www.siu.edu.in/admissions/overview'],
      },
      {
        questionEn: 'Which office handles Foreign National, OCI, and NRI admissions across Symbiosis?',
        answerEn:
          'All international, OCI/PIO, and NRI applications across SIU constituent institutes are centralized through the Symbiosis Centre for International Education (SCIE).',
        sourceUrls: ['https://www.siu.edu.in/admissions/international-admissions'],
      },
    ],
    relatedExamSlugs: ['snap', 'jee-main', 'mht-cet', 'neet-ug'],
    relatedCollegeSlugs: ['symbiosis-international-pune', 'nmims-mumbai', 'coep-pune'],
    relatedGuideSlugs: [
      'mat-cmat-xat-other-mba-entrance-exams',
      'bba-course-guide',
    ],
    sources: [
      { label: 'University Overview (1971) — Symbiosis International (Deemed University)', url: 'https://www.siu.edu.in/about-us/overview' },
      { label: 'Admissions Overview (SNAP, SET, SLAT, SITEEE & SEED) — SIU', url: 'https://www.siu.edu.in/admissions/overview' },
      { label: 'International Admissions (SCIE) — Symbiosis International', url: 'https://www.siu.edu.in/admissions/international-admissions' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Symbiosis Pune admission', 'SNAP SIBM SCMHRD GE PI', 'SLAT SET SITEEE SEED Symbiosis', 'SCIE Symbiosis international'],
    tags: ['mba', 'law', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-nmims-mumbai',
    category: 'admissions',
    region: 'india',
    titleEn: 'NMIMS Mumbai Admission Guide: NMAT, NPAT, NMIMS-CET & SAT',
    descriptionEn:
      'Complete guide to SVKM’s NMIMS (Mumbai HQ & campuses): NMAT by GMAC MBA rules, NPAT BBA/BCom/Economics, NMIMS-CET B.Tech./MBA Tech, NLAT/CLAT Law & SAT/ACT.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Vile Parle Mumbai schools & multi-campus structure (1981)',
        bodyEn:
          'Established by SVKM in 1981 in Vile Parle, Mumbai (with off-campuses in Bengaluru, Hyderabad, Navi Mumbai, Indore, Shirpur, Dhule, and Chandigarh), NMIMS encompasses the School of Business Management (SBM), Mukesh Patel School of Technology Management & Engineering (MPSTME), Pharmacy (SPPSPTM), Commerce (ASMSOC), Economics (SAMSOE), Law (KPMSOL), Science, Mathematical/Analytics (NSOMASA), Architecture, and Design.',
        sourceUrls: ['https://www.nmims.edu/about'],
      },
      {
        headingEn: 'Undergraduate portals: NPAT, NMIMS-CET, NLAT/CLAT, NATA & SAT/ACT',
        audience: 'domestic',
        bodyEn:
          'Candidates register on `nmims.edu/admission` for school-specific tests: NPAT for BBA, B.Com. (Hons.), B.Sc. Finance, and B.Sc. Economics; NMIMS-CET for four-year B.Tech., five-year MBA Tech, and B.Pharm. + MBA (Pharma Tech); NLAT or CLAT for five-year B.A./B.B.A. LL.B. (Hons.); MST for Mathematics/Data Science; NATA for B.Arch.; and NMIMS-DAT for B.Des.\n\nNMIMS also operates a separate SAT / ACT score pathway for undergraduate applicants across designated schools.',
        sourceUrls: ['https://www.nmims.edu/admission'],
      },
      {
        headingEn: 'MBA via NMAT by GMAC (first-attempt rule) & International seats',
        bodyEn:
          'SBM MBA, MBA-HR, MBA Pharmaceutical Management, and MBA Business Analytics candidates must register BOTH on `nmat.org` AND on `nmims.edu` BEFORE sitting their NMAT exam — NMIMS accepts only the candidate’s first NMAT attempt of the cycle, followed by NMIMS’s campus Competency Assessment and Personal Interview.\n\nForeign Nationals, PIO/OCI, and Gulf/NRI wards apply under NMIMS’s International Student category. Rules change frequently — verify NMAT registration sequencing and cut-off dates on `nmims.edu/admission` before acting.',
        sourceUrls: ['https://www.nmims.edu/admission'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does NMIMS Mumbai accept NMAT retake scores for MBA shortlisting?',
        answerEn:
          'No. Under NMIMS SBM’s MBA admission policy, only the score from the candidate’s first NMAT by GMAC attempt is considered, and the NMIMS application form must be submitted prior to the scheduled exam date.',
        sourceUrls: ['https://www.nmims.edu/admission'],
      },
      {
        questionEn: 'Can applicants use SAT or ACT scores for NMIMS undergraduate degrees?',
        answerEn:
          'Yes. Alongside NPAT and NMIMS-CET, NMIMS publishes a dedicated SAT/ACT undergraduate admission pathway across Commerce, Management, Economics, Engineering, and Liberal Arts schools.',
        sourceUrls: ['https://www.nmims.edu/admission'],
      },
    ],
    relatedExamSlugs: ['clat', 'nata', 'sat', 'act'],
    relatedCollegeSlugs: ['nmims-mumbai', 'symbiosis-international-pune', 'vjti-mumbai'],
    relatedGuideSlugs: [
      'mat-cmat-xat-other-mba-entrance-exams',
      'bcom-honours-course-guide',
    ],
    sources: [
      { label: 'About SVKM’s NMIMS (1981) — NMIMS Mumbai', url: 'https://www.nmims.edu/about' },
      { label: 'UG, MBA (NMAT) & Doctoral Admissions Portal — NMIMS', url: 'https://www.nmims.edu/admission' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['NMIMS Mumbai admission', 'NMAT NMIMS first attempt MBA', 'NPAT NMIMS CET MBA Tech', 'NMIMS SAT ACT admission'],
    tags: ['mba', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-sri-balaji-vidyapeeth',
    category: 'admissions',
    region: 'india',
    titleEn: 'Sri Balaji Vidyapeeth Admission Guide: MCC NEET & Allied',
    descriptionEn:
      'Applying to Sri Balaji Vidyapeeth (MGMCRI & IGIDS, Puducherry): MCC Deemed University NEET counselling for MBBS/BDS/MD/MS/MDS, Nursing, Pharmacy & NRI seats.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Health-sciences deemed university in Pillaiyarkuppam, Puducherry (2008)',
        bodyEn:
          'Granted Deemed-to-be-University status in 2008 in Puducherry, Sri Balaji Vidyapeeth (SBV) unites Mahatma Gandhi Medical College & Research Institute (MGMCRI), Indira Gandhi Institute of Dental Sciences (IGIDS), Kasturba Gandhi Nursing College (KGNC), and constituent schools in Pharmacy, Physiotherapy, Allied Health Sciences, and Biomedical Sciences (plus its off-campus Shri Sathya Sai Medical College unit).',
        sourceUrls: [
          'https://sbvu.ac.in/about/',
          'https://sbvu.ac.in/academiccalendar/',
        ],
      },
      {
        headingEn: 'MCC Deemed University NEET counselling for MBBS, BDS & PG medical',
        audience: 'domestic',
        bodyEn:
          'All MBBS, BDS, MD/MS, MDS, and DM/M.Ch. seats at MGMCRI, SSSMCRI, and IGIDS are allotted centrally by the Medical Counselling Committee (`mcc.nic.in`) under the Deemed Universities category on NTA NEET-UG, NEET-PG, NEET-MDS, and NEET-SS ranks (open to candidates from all states without Puducherry domicile restrictions).\n\nB.Sc. Nursing, B.Pharm./Pharm.D., BPT (Physiotherapy), B.Sc. Allied Health Sciences, M.Sc., and Ph.D. applicants apply directly through SBV’s admissions portal.',
        sourceUrls: ['https://sbvu.ac.in/admissions/'],
      },
      {
        headingEn: 'NRI Deemed-University medical quota & international allied tracks',
        audience: 'international',
        bodyEn:
          'NRI, OCI/PIO, and eligible foreign-national medical/dental applicants must qualify in NEET-UG / NEET-PG and select SBV’s NRI Quota seats inside MCC Deemed University counselling (submitting MCC’s required embassy/relationship sponsorship documents), while international allied-health and Ph.D. candidates apply directly to SBV. Rules change frequently — verify MCC Deemed University and `sbvu.ac.in/admissions/` notices before acting.',
        sourceUrls: ['https://sbvu.ac.in/admissions/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Are MGMCRI Puducherry MBBS seats counselled by CENTAC Puducherry or MCC?',
        answerEn:
          'Because Sri Balaji Vidyapeeth is a Deemed-to-be University, all MGMCRI MBBS and IGIDS BDS seats (both Management/General and NRI) are counselled centrally by MCC on `mcc.nic.in`.',
        sourceUrls: ['https://sbvu.ac.in/admissions/'],
      },
      {
        questionEn: 'How do students apply for Nursing, Pharmacy, and Physiotherapy at SBV?',
        answerEn:
          'Non-NEET courses in Nursing, Pharmacy, Physiotherapy, Allied Health Sciences, Biomedical Sciences, and Ph.D. admit directly through Sri Balaji Vidyapeeth’s online admissions portal.',
        sourceUrls: ['https://sbvu.ac.in/admissions/'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['sri-balaji-vidyapeeth', 'jipmer-puducherry', 'pondicherry-university'],
    relatedGuideSlugs: [
      'state-quota-vs-aiq-neet-counselling-explained',
      'bpt-physiotherapy-course-guide',
    ],
    sources: [
      { label: 'About SBV (2008 Deemed University) — Sri Balaji Vidyapeeth', url: 'https://sbvu.ac.in/about/' },
      { label: 'Constituent Colleges & Academic Calendar — Sri Balaji Vidyapeeth', url: 'https://sbvu.ac.in/academiccalendar/' },
      { label: 'Admissions (MCC NEET & Direct Allied Health) — SBV Puducherry', url: 'https://sbvu.ac.in/admissions/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Sri Balaji Vidyapeeth admission', 'MGMCRI Puducherry MBBS MCC NEET', 'IGIDS Puducherry BDS', 'SBV Allied Health Nursing BPT'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
];
