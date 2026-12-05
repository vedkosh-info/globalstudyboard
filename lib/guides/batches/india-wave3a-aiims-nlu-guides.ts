import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 3A — Dedicated Admission Guides for 17 Newly Added Indian AIIMS, NLUs & Flagships
// (6 AIIMS, 9 NLUs, NIMHANS Bengaluru, Pondicherry University)
// All facts & URLs verified against live HTTP 200 Tier-1 official portals on 2026-12-02.
// ─────────────────────────────────────────────────────────────────────────────

export const INDIA_WAVE3A_AIIMS_NLU_GUIDES: Guide[] = [
  // ─────────────────────────── AIIMS (6) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-aiims-bathinda',
    category: 'admissions',
    region: 'india',
    titleEn: 'AIIMS Bathinda Admission Guide: MBBS, INER & INI-CET',
    descriptionEn:
      'Step-by-step guide to AIIMS Bathinda in Punjab (started 2019): MCC NEET-UG MBBS, INER B.Sc./M.Sc. Nursing & Allied Health, INI-CET MD/MS/MDS & DM/M.Ch.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Malwa Punjab referral hospital & Institute of Nursing (INER)',
        bodyEn:
          'Operational since 2019 on Mandi Dabwali Road in Bathinda, Punjab, All India Institute of Medical Sciences Bathinda integrates medical, surgical, dental, and diagnostic departments with its Institute of Nursing Education and Research (INER) and Allied Health Sciences unit.',
        sourceUrls: [
          'https://aiimsbathinda.edu.in/About.aspx',
          'https://aiimsbathinda.edu.in/Departments.aspx',
          'https://aiimsbathinda.edu.in/INER.aspx',
        ],
      },
      {
        headingEn: 'MCC Open-Seat NEET-UG MBBS, INER Nursing & Allied Health',
        audience: 'domestic',
        bodyEn:
          'Undergraduate MBBS entrants qualify in NTA NEET-UG and lock AIIMS Bathinda under the Open-Seat category on `mcc.nic.in`, while four-year B.Sc. (Hons.) Nursing at INER and allied health courses admit through national AIIMS entrance examinations.',
        sourceUrls: [
          'https://aiimsbathinda.edu.in/About.aspx',
          'https://aiimsbathinda.edu.in/INER.aspx',
        ],
      },
      {
        headingEn: 'INI-CET MD/MS/MDS, 6-year & 3-year DM/M.Ch. & M.Sc. Nursing',
        bodyEn:
          'Postgraduate residencies in MD, MS, MDS, and direct six-year DM/M.Ch. allocate via biannual INI-CET sessions, three-year DM/M.Ch. super-specialties via INI-SS, and M.Sc. Nursing via AIIMS nursing tests.\n\nForeign-national candidates check AIIMS Examination Section and MCC notices before applying. Rules change frequently — verify official prospectuses before acting.',
        sourceUrls: ['https://aiimsbathinda.edu.in/PGCourses.aspx'],
      },
    ],
    faqs: [
      {
        questionEn: 'What is INER at AIIMS Bathinda?',
        answerEn:
          'INER is AIIMS Bathinda’s Institute of Nursing Education and Research, hosting undergraduate B.Sc. (Hons.) Nursing and postgraduate M.Sc. Nursing programmes.',
        sourceUrls: ['https://aiimsbathinda.edu.in/INER.aspx'],
      },
      {
        questionEn: 'Does AIIMS Bathinda offer super-specialty DM and M.Ch. courses?',
        answerEn:
          'Yes. AIIMS Bathinda’s PG Courses page lists six-year and three-year DM/M.Ch. super-specialty tracks admitted through INI-CET and INI-SS.',
        sourceUrls: ['https://aiimsbathinda.edu.in/PGCourses.aspx'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['aiims-bathinda', 'aiims-delhi', 'gmch-chandigarh'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-aiims-delhi',
      'state-quota-vs-aiq-neet-counselling-explained',
    ],
    sources: [
      { label: 'About AIIMS Bathinda (2019)', url: 'https://aiimsbathinda.edu.in/About.aspx' },
      { label: 'Clinical & Pre-Clinical Departments — AIIMS Bathinda', url: 'https://aiimsbathinda.edu.in/Departments.aspx' },
      { label: 'Institute of Nursing Education & Research (INER) — AIIMS Bathinda', url: 'https://aiimsbathinda.edu.in/INER.aspx' },
      { label: 'Postgraduate & Super-Specialty Courses — AIIMS Bathinda', url: 'https://aiimsbathinda.edu.in/PGCourses.aspx' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['AIIMS Bathinda admission', 'AIIMS Bathinda INER Nursing', 'AIIMS Bathinda MBBS NEET', 'AIIMS Bathinda INI CET'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-aiims-gorakhpur',
    category: 'admissions',
    region: 'india',
    titleEn: 'AIIMS Gorakhpur Admission Guide: MBBS, Paramedical & PG',
    descriptionEn:
      'Complete guide to AIIMS Gorakhpur in Uttar Pradesh (started 2019): MCC NEET-UG MBBS, College of Nursing B.Sc./M.Sc., Paramedical Wing, INI-CET MD/MS & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Kunraghat medical college, Nursing College & Paramedical Wing',
        bodyEn:
          'Having begun academic sessions in 2019 at Kunraghat in Gorakhpur, Eastern Uttar Pradesh, AIIMS Gorakhpur organises health-professions education across its MBBS Medical College, College of Nursing, and Paramedical Courses Wing.',
        sourceUrls: [
          'https://aiimsgorakhpur.edu.in/student/',
          'https://aiimsgorakhpur.edu.in/nursing-college/',
          'https://aiimsgorakhpur.edu.in/para-medical-course/',
        ],
      },
      {
        headingEn: 'NEET-UG MBBS (MCC) plus AIIMS Nursing & Paramedical entrances',
        audience: 'domestic',
        bodyEn:
          'MBBS seats fill on NTA NEET-UG All-India ranks via MCC Open-Seat counselling, whereas B.Sc. (Hons.) Nursing and B.Sc. Paramedical programmes (such as Medical Lab Technology, Optometry, Operation Theatre, and Medical Radiology/Imaging) admit via AIIMS entrance examinations.',
        sourceUrls: [
          'https://aiimsgorakhpur.edu.in/medical-courses/',
          'https://aiimsgorakhpur.edu.in/para-medical-course/',
        ],
      },
      {
        headingEn: 'INI-CET MD/MS residencies, M.Sc. Nursing & Ph.D. notifications',
        bodyEn:
          'Doctors enter MD/MS specializations via INI-CET, registered nurses enter M.Sc. Nursing via AIIMS PG Nursing tests, and doctoral scholars enter Ph.D. tracks via AIIMS Gorakhpur research notices.\n\nForeign-national applicants verify nominated/foreign quotas on AIIMS Examination Section and MCC bulletins. Rules change frequently — check official portals before acting.',
        sourceUrls: [
          'https://aiimsgorakhpur.edu.in/medical-courses/',
          'https://aiimsgorakhpur.edu.in/nursing-college/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does AIIMS Gorakhpur run undergraduate paramedical courses alongside MBBS?',
        answerEn:
          'Yes. AIIMS Gorakhpur operates a dedicated Paramedical Courses Wing admitting students through the national AIIMS paramedical entrance exam.',
        sourceUrls: ['https://aiimsgorakhpur.edu.in/para-medical-course/'],
      },
      {
        questionEn: 'Which counselling portal allots MBBS seats at AIIMS Gorakhpur?',
        answerEn:
          'All MBBS seats are allotted centrally by the Medical Counselling Committee (MCC) on NTA NEET-UG ranks without state-domicile quotas.',
        sourceUrls: ['https://aiimsgorakhpur.edu.in/medical-courses/'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['aiims-gorakhpur', 'aiims-raebareli', 'banaras-hindu-university'],
    relatedGuideSlugs: [
      'paramedical-courses-after-12th',
      'state-quota-vs-aiq-neet-counselling-explained',
    ],
    sources: [
      { label: 'Student & Medical Education (2019) — AIIMS Gorakhpur', url: 'https://aiimsgorakhpur.edu.in/student/' },
      { label: 'Medical & Ph.D. Courses — AIIMS Gorakhpur', url: 'https://aiimsgorakhpur.edu.in/medical-courses/' },
      { label: 'College of Nursing — AIIMS Gorakhpur', url: 'https://aiimsgorakhpur.edu.in/nursing-college/' },
      { label: 'Paramedical Courses — AIIMS Gorakhpur', url: 'https://aiimsgorakhpur.edu.in/para-medical-course/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['AIIMS Gorakhpur admission', 'AIIMS Gorakhpur Paramedical Nursing', 'AIIMS Gorakhpur MBBS MCC', 'AIIMS Kunraghat'],
    tags: ['neet', 'allied-and-paramedical-health', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-aiims-raebareli',
    category: 'admissions',
    region: 'india',
    titleEn: 'AIIMS Raebareli Guide: Munshiganj Phase-II INI, MBBS & PG',
    descriptionEn:
      'Joining AIIMS Raebareli on Lucknow-Prayagraj Highway at Munshiganj (2013 Amendment Act): MCC vs UPDGME distinction, Nursing/Paramedical & INI-CET.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Phase-II statutory medical institute at Munshiganj, Awadh (2013)',
        bodyEn:
          'Gazetted in August 2013 under the All-India Institute of Medical Sciences (Amendment) Act, 2012/2013 along the Lucknow–Prayagraj corridor at Munshiganj in Raebareli, Uttar Pradesh (mentored initially by PGIMER Chandigarh), AIIMS Raebareli runs multi-specialty hospital wards, pre/para-clinical labs, and a constituent College of Nursing.',
        sourceUrls: [
          'https://aiimsrbl.edu.in/about-us',
          'https://aiimsrbl.edu.in/departments',
        ],
      },
      {
        headingEn: 'Why MBBS uses central MCC (not UP DGME) plus Nursing & Paramedical',
        audience: 'domestic',
        bodyEn:
          'Prospective doctors holding NTA NEET-UG scores bid for AIIMS Raebareli inside the central Medical Counselling Committee (`mcc.nic.in`) AIIMS Open-Seat window — Uttar Pradesh DGME state counselling plays zero role here. Meanwhile, B.Sc. (Hons.) Nursing (female candidates as per AIIMS prospectus) and B.Sc. Paramedical degrees recruit via separate AIIMS Delhi CBT tests.',
        sourceUrls: ['https://aiimsrbl.edu.in/courses'],
      },
      {
        headingEn: 'January & July clinical residencies (INI-CET / INI-SS)',
        bodyEn:
          'Junior Resident (Academic) MD/MS specialties and six-year/three-year DM/M.Ch. super-specialty fellowships recruit every January and July via AIIMS INI-CET and INI-SS.\n\nSponsored and foreign-national doctors review seat matrices published by the AIIMS Examination Section (`aiimsexams.ac.in`) and `aiimsrbl.edu.in` ahead of each session.',
        sourceUrls: ['https://aiimsrbl.edu.in/courses'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does UP NEET (UPDGME) counsel MBBS seats at AIIMS Raebareli?',
        answerEn:
          'No. Every MBBS seat at AIIMS Raebareli is counselled centrally by MCC (`mcc.nic.in`) without Uttar Pradesh domicile quotas.',
        sourceUrls: ['https://aiimsrbl.edu.in/courses'],
      },
      {
        questionEn: 'How often are MD/MS postgraduate intakes held at AIIMS Raebareli?',
        answerEn:
          'Postgraduate MD/MS intakes run twice a year (January and July sessions) through INI-CET.',
        sourceUrls: ['https://aiimsrbl.edu.in/courses'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['aiims-raebareli', 'aiims-gorakhpur', 'aiims-delhi'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-aiims-delhi',
      'state-quota-vs-aiq-neet-counselling-explained',
    ],
    sources: [
      { label: 'About History (2013 Gazette & Act) — AIIMS Raebareli', url: 'https://aiimsrbl.edu.in/about-us' },
      { label: 'Academic & Clinical Departments — AIIMS Raebareli', url: 'https://aiimsrbl.edu.in/departments' },
      { label: 'Courses Offered (MBBS, Nursing, Paramedical & PG) — AIIMS Raebareli', url: 'https://aiimsrbl.edu.in/courses' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['AIIMS Raebareli admission', 'AIIMS Munshiganj MBBS NEET', 'AIIMS Raebareli Nursing INI CET', 'AIIMS UP'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-aiims-bilaspur',
    category: 'admissions',
    region: 'india',
    titleEn: 'AIIMS Bilaspur Guide: Kothipura Govind Sagar MBBS & Allied',
    descriptionEn:
      'How to enter AIIMS Bilaspur on NH-205 at Kothipura in Himachal Pradesh: NEET-UG MBBS, Dialysis/Perfusion/Radiology Allied B.Sc., Nursing & INI-CET.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Himachal hill-state tertiary hospital overlooking Govind Sagar (2017)',
        bodyEn:
          'Laid down in October 2017 along the Shimla–Kangra highway (NH-205) at Kothipura in Bilaspur district, Himachal Pradesh, AIIMS Bilaspur serves Himalayan hill districts through clinical/surgical specialties, its College of Nursing, and an Allied Health Sciences division.',
        sourceUrls: [
          'https://www.aiimsbilaspur.edu.in/about-us/history-background',
          'https://www.aiimsbilaspur.edu.in/academics/departments',
        ],
      },
      {
        headingEn: 'MBBS via MCC plus Dialysis, Perfusion, Radiology & OT B.Sc. tracks',
        audience: 'domestic',
        bodyEn:
          'School-leavers enter the five-and-a-half-year MBBS (including rotatory internship) strictly via NTA NEET-UG and MCC nationwide choice-filling (separate from AMRU Himachal state counselling), whereas B.Sc. (Hons.) Nursing and specialized B.Sc. Allied Health degrees (Medical Laboratory, Medical Radiology & Imaging, Operation Theatre, Dialysis Therapy, Perfusion Technology) recruit via AIIMS UG tests.',
        sourceUrls: ['https://www.aiimsbilaspur.edu.in/academics/courses/undergraduate-programs'],
      },
      {
        headingEn: 'Specialty residencies (MD/MS/MDS), DM/M.Ch. & doctoral calls',
        bodyEn:
          'Medical and dental graduates join three-year MD, MS, and MDS residencies via INI-CET, super-specialty DM/M.Ch. training via INI-SS, and doctoral fellowships via institute Ph.D. advertisements on `aiimsbilaspur.edu.in`.\n\nSponsored or foreign candidates confirm seat availability in the active INI-CET/MCC prospectus prior to applying.',
        sourceUrls: ['https://www.aiimsbilaspur.edu.in/academics/courses/postgraduate-programs'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Atal Medical and Research University (AMRU HP) fill AIIMS Bilaspur seats?',
        answerEn:
          'No. AMRU counsels Himachal Pradesh state medical colleges, whereas AIIMS Bilaspur MBBS seats are filled nationwide by MCC (`mcc.nic.in`).',
        sourceUrls: ['https://www.aiimsbilaspur.edu.in/academics/courses/undergraduate-programs'],
      },
      {
        questionEn: 'Which B.Sc. Allied Health technologies are taught at AIIMS Bilaspur?',
        answerEn:
          'AIIMS Bilaspur’s undergraduate portal lists allied health degrees in Medical Lab Technology, Radiology & Imaging, Operation Theatre, Dialysis Therapy, and Perfusion Technology alongside B.Sc. (Hons.) Nursing.',
        sourceUrls: ['https://www.aiimsbilaspur.edu.in/academics/courses/undergraduate-programs'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['aiims-bilaspur', 'iit-mandi', 'aiims-rishikesh'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-aiims-rishikesh',
      'state-quota-vs-aiq-neet-counselling-explained',
    ],
    sources: [
      { label: 'History & Background (2017) — AIIMS Bilaspur', url: 'https://www.aiimsbilaspur.edu.in/about-us/history-background' },
      { label: 'Academic Departments — AIIMS Bilaspur', url: 'https://www.aiimsbilaspur.edu.in/academics/departments' },
      { label: 'Undergraduate Programmes — AIIMS Bilaspur', url: 'https://www.aiimsbilaspur.edu.in/academics/courses/undergraduate-programs' },
      { label: 'Postgraduate Programmes — AIIMS Bilaspur', url: 'https://www.aiimsbilaspur.edu.in/academics/courses/postgraduate-programs' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['AIIMS Bilaspur admission', 'AIIMS Kothipura Himachal MBBS', 'AIIMS Bilaspur Nursing Allied Health', 'AIIMS Bilaspur INI CET'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-aiims-jammu',
    category: 'admissions',
    region: 'india',
    titleEn: 'AIIMS Vijaypur Jammu Guide: Samba NH-44 MBBS, Nursing & PG',
    descriptionEn:
      'Studying at AIIMS Vijaypur in Samba district near Jammu: MCC vs JKBOPEE MBBS distinction, College of Nursing, INI-CET MD/MS/MDS & tri-institute collaborations.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Samba NH-44 medical complex & joint J&K INI ecosystem (2019)',
        bodyEn:
          'Established in February 2019 at Vijaypur in Samba district along NH-44 south of Jammu city, AIIMS Vijaypur, Jammu combines tertiary teaching wards and a College of Nursing with cross-institute academic initiatives alongside IIM Jammu and IIT Jammu (including joint Hospital Administration & Healthcare Management teaching).',
        sourceUrls: [
          'https://www.aiimsjammu.edu.in/about-our-hospital/',
          'https://www.aiimsjammu.edu.in/department-here/',
          'https://www.aiimsjammu.edu.in/college-of-nursing/',
        ],
      },
      {
        headingEn: 'How MCC (not JKBOPEE) fills MBBS & AIIMS CBT fills Nursing',
        audience: 'domestic',
        bodyEn:
          'Whereas GMC Jammu and GMC Srinagar allocate UT seats via JKBOPEE, AIIMS Vijaypur is a central INI whose entire MBBS batch is selected nationwide on NTA NEET-UG scores via `mcc.nic.in`, followed by physical document & medical-board verification per `aiimsjammu.edu.in/mbbs-counselling/`. Four-year B.Sc. (Hons.) Nursing recruits via the national AIIMS Nursing exam.',
        sourceUrls: [
          'https://www.aiimsjammu.edu.in/mbbs-counselling/',
          'https://www.aiimsjammu.edu.in/college-of-nursing/',
        ],
      },
      {
        headingEn: 'MD, MS & MDS specialty training via biannual INI-CET',
        bodyEn:
          'Postgraduate medical and dental doctors join MD, MS, and MDS departments at Vijaypur through the biannual INI-CET test.\n\nForeign-national and sponsored applicants verify seat tables in the official AIIMS Examination Section prospectus and `aiimsjammu.edu.in/post-graduates/` notices.',
        sourceUrls: ['https://www.aiimsjammu.edu.in/post-graduates/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does JKBOPEE counsel MBBS seats at AIIMS Vijaypur, Jammu?',
        answerEn:
          'No. JKBOPEE counsels UT government medical colleges; AIIMS Vijaypur MBBS seats are allotted 100% by the Medical Counselling Committee (MCC) on `mcc.nic.in`.',
        sourceUrls: ['https://www.aiimsjammu.edu.in/mbbs-counselling/'],
      },
      {
        questionEn: 'Does AIIMS Jammu admit dental postgraduates (MDS) alongside MD/MS?',
        answerEn:
          'Yes. AIIMS Vijaypur’s postgraduate offerings cover MD, MS, and MDS specializations admitted via INI-CET.',
        sourceUrls: ['https://www.aiimsjammu.edu.in/post-graduates/'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['aiims-jammu', 'iim-jammu', 'aiims-bathinda'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iim-jammu',
      'state-quota-vs-aiq-neet-counselling-explained',
    ],
    sources: [
      { label: 'About Our Hospital (2019) — AIIMS Vijaypur, Jammu', url: 'https://www.aiimsjammu.edu.in/about-our-hospital/' },
      { label: 'Departments — AIIMS Vijaypur, Jammu', url: 'https://www.aiimsjammu.edu.in/department-here/' },
      { label: 'College of Nursing — AIIMS Vijaypur, Jammu', url: 'https://www.aiimsjammu.edu.in/college-of-nursing/' },
      { label: 'MBBS Counselling (NEET-UG) — AIIMS Vijaypur, Jammu', url: 'https://www.aiimsjammu.edu.in/mbbs-counselling/' },
      { label: 'Postgraduate Programmes (MD/MS/MDS) — AIIMS Jammu', url: 'https://www.aiimsjammu.edu.in/post-graduates/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['AIIMS Jammu admission', 'AIIMS Vijaypur MBBS MCC NEET', 'AIIMS Jammu Nursing INI CET', 'AIIMS Jammu and Kashmir'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-aiims-madurai',
    category: 'admissions',
    region: 'india',
    titleEn: 'AIIMS Madurai Admission Guide: NEET-UG MCC MBBS Process',
    descriptionEn:
      'Applying to All India Institute of Medical Sciences, Madurai (established July 2020): NTA NEET-UG qualification, MCC Open-Seat MBBS counselling & reporting.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Southern Tamil Nadu PMSSY institute established in July 2020',
        bodyEn:
          'Established on 3 July 2020 by Government of India Gazette notification under PMSSY for southern Tamil Nadu, All India Institute of Medical Sciences, Madurai conducts its undergraduate MBBS curriculum across pre-clinical, para-clinical, and clinical departments.',
        sourceUrls: [
          'https://aiimsmadurai.edu.in/aboutus.php',
          'https://aiimsmadurai.edu.in/departments.php',
        ],
      },
      {
        headingEn: '100% MCC Open-Seat MBBS allotment via NTA NEET-UG',
        audience: 'domestic',
        bodyEn:
          'Unlike Tamil Nadu government medical colleges (which reserve 85% for TN DME state counselling), 100% of MBBS seats at AIIMS Madurai are Open-Seat All-India allocations filled through the Medical Counselling Committee (`mcc.nic.in`) on NTA NEET-UG ranks, followed by physical document verification, medical board check, and fee submission as listed on `aiimsmadurai.edu.in/admission2026.php`.',
        sourceUrls: ['https://aiimsmadurai.edu.in/admission2026.php'],
      },
      {
        headingEn: 'OCI / foreign-national eligibility & official verification',
        audience: 'international',
        bodyEn:
          'OCI cardholders and foreign-national candidates consult the annual NTA NEET-UG Information Bulletin, MCC Open-Seat rules, and AIIMS Madurai’s admission brochure for current nationality and seat eligibility. Rules change frequently — verify campus/reporting venue instructions directly on `aiimsmadurai.edu.in` before acting.',
        sourceUrls: ['https://aiimsmadurai.edu.in/admission2026.php'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does TN Health (TN Medical Selection) counsel AIIMS Madurai MBBS seats?',
        answerEn:
          'No. Every MBBS seat at AIIMS Madurai is allotted centrally by the Medical Counselling Committee (MCC) on `mcc.nic.in` using NTA NEET-UG All-India ranks.',
        sourceUrls: ['https://aiimsmadurai.edu.in/admission2026.php'],
      },
      {
        questionEn: 'Where does AIIMS Madurai publish its MBBS reporting checklist and fee circular?',
        answerEn:
          'Reporting dates, required original certificates, medical examination steps, and fee instructions for MCC-allotted candidates are posted on `aiimsmadurai.edu.in/admission2026.php`.',
        sourceUrls: ['https://aiimsmadurai.edu.in/admission2026.php'],
      },
    ],
    relatedExamSlugs: ['neet-ug'],
    relatedCollegeSlugs: ['aiims-madurai', 'jipmer-puducherry', 'aiims-mangalagiri'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-jipmer-puducherry',
      'state-quota-vs-aiq-neet-counselling-explained',
    ],
    sources: [
      { label: 'About Us (July 2020 Gazette) — AIIMS Madurai', url: 'https://aiimsmadurai.edu.in/aboutus.php' },
      { label: 'Academic Departments — AIIMS Madurai', url: 'https://aiimsmadurai.edu.in/departments.php' },
      { label: 'MBBS Admission & Reporting Instructions — AIIMS Madurai', url: 'https://aiimsmadurai.edu.in/admission2026.php' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['AIIMS Madurai admission', 'AIIMS Madurai MBBS MCC NEET', 'AIIMS Tamil Nadu MBBS', 'AIIMS Madurai reporting'],
    tags: ['neet', 'university-specific-admissions'],
  },

  // ─────────────────────────── NLUs (9) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-nliu-bhopal',
    category: 'admissions',
    region: 'india',
    titleEn: 'NLIU Bhopal Admission Guide: CLAT, Cyber Law BSc & MCLIS',
    descriptionEn:
      'Step-by-step guide to NLIU Bhopal (1997 Act): CLAT B.A.LL.B. & B.Sc.LL.B. (Cyber Security), one-year LL.M., two-year MCLIS, Ph.D., and Foreign/NRI seats.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Kerwa Dam campus & Cyber Law specialisation in Bhopal (1997)',
        bodyEn:
          'Established under Madhya Pradesh Act No. 41 of 1997 in Bhopal, National Law Institute University (NLIU) pairs traditional legal education with technology-focused degrees across B.A.LL.B. (Hons.), B.Sc.LL.B. (Hons.) [Cyber Security], LL.M., Master of Cyber Law and Information Security (MCLIS), and Ph.D.',
        sourceUrls: ['https://nliu.ac.in/about-nliu/'],
      },
      {
        headingEn: 'CLAT UG tracks: B.A.LL.B. (Hons.) & Science-stream B.Sc.LL.B. Cyber',
        audience: 'domestic',
        bodyEn:
          'Both five-year undergraduate law degrees admit through CLAT (including All-India and Madhya Pradesh domicile categories): B.A.LL.B. (Hons.) is open to 10+2 qualifiers from any stream, whereas B.Sc.LL.B. (Hons.) [Cyber Security] specifically requires 10+2 in the Science stream.',
        sourceUrls: [
          'https://nliu.ac.in/b-a-ll-b-admissions/',
          'https://nliu.ac.in/b-sc-ll-b-hons-cyber-security-admission/',
        ],
      },
      {
        headingEn: 'CLAT-PG LL.M., standalone MCLIS entrance, Ph.D. & Foreign/NRI',
        bodyEn:
          'One-year LL.M. seats fill via CLAT-PG, whereas bachelor’s graduates from any discipline sit NLIU’s own All-India written test and interview for the two-year Master of Cyber Law and Information Security (MCLIS).\n\nNRI/NRI-sponsored candidates require CLAT, while Foreign Nationals apply directly against supernumerary Foreign Student seats across UG, LL.M., and MCLIS. Rules change frequently — verify NLIU and Consortium notices before acting.',
        sourceUrls: ['https://nliu.ac.in/mclis-admissions/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Who is eligible for NLIU Bhopal’s B.Sc.LL.B. (Hons.) [Cyber Security]?',
        answerEn:
          'Applicants must have completed 10+2 in the Science stream (meeting CLAT minimum marks) and hold a valid CLAT UG rank.',
        sourceUrls: ['https://nliu.ac.in/b-sc-ll-b-hons-cyber-security-admission/'],
      },
      {
        questionEn: 'Does MCLIS at NLIU Bhopal require an LL.B. degree or CLAT-PG?',
        answerEn:
          'No. MCLIS is open to recognized bachelor’s graduates from any stream and admits through NLIU Bhopal’s own written test and interview rather than CLAT-PG.',
        sourceUrls: ['https://nliu.ac.in/mclis-admissions/'],
      },
    ],
    relatedExamSlugs: ['clat', 'ugc-net'],
    relatedCollegeSlugs: ['nliu-bhopal', 'wbnujs-kolkata', 'nlsiu-bengaluru'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-wbnujs-kolkata',
      'how-to-get-admission-in-nlsiu-bengaluru',
    ],
    sources: [
      { label: 'About NLIU (MP Act 41 of 1997) — NLIU Bhopal', url: 'https://nliu.ac.in/about-nliu/' },
      { label: 'B.A.LL.B. (Hons.) Admissions — NLIU Bhopal', url: 'https://nliu.ac.in/b-a-ll-b-admissions/' },
      { label: 'B.Sc.LL.B. (Hons.) [Cyber Security] Admissions — NLIU Bhopal', url: 'https://nliu.ac.in/b-sc-ll-b-hons-cyber-security-admission/' },
      { label: 'MCLIS & Foreign Student Seats — NLIU Bhopal', url: 'https://nliu.ac.in/mclis-admissions/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NLIU Bhopal admission', 'NLIU BSc LLB Cyber Security CLAT', 'NLIU MCLIS Cyber Law', 'NLIU Foreign NRI'],
    tags: ['law', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-nluo-cuttack',
    category: 'admissions',
    region: 'india',
    titleEn: 'NLUO Cuttack Admission Guide: CLAT, 3-Yr LLB & MBA-HML',
    descriptionEn:
      'Complete guide to National Law University Odisha (Naraj, Cuttack): CLAT 5-year BA/BBA LL.B. & LL.M., 3-year LL.B., MBA (Healthcare Management & Law) & FN/NRI.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Naraj riverside campus in Cuttack, Odisha (established 2009)',
        bodyEn:
          'Established in 2009 under NLUO Act 4 of 2008 at Naraj in Cuttack, National Law University Odisha offers five-year integrated B.A. LL.B. (Hons.) and B.B.A. LL.B. (Hons.), three-year LL.B., B.A. (Law), one-year LL.M., MBA in Healthcare Management and Law (MBA-HML), and Ph.D. degrees.',
        sourceUrls: [
          'https://nluo.ac.in/about/',
          'https://nluo.ac.in/ug-programmes/',
        ],
      },
      {
        headingEn: 'CLAT 5-year BA/BBA LL.B. plus standalone 3-year LL.B. entry',
        audience: 'domestic',
        bodyEn:
          'Five-year B.A. LL.B. (Hons.) and B.B.A. LL.B. (Hons.) seats allocate through CLAT counselling (including All-India and Odisha domicile pools), whereas graduates from any discipline apply directly under NLUO admission notifications for its three-year LL.B. programme.',
        sourceUrls: [
          'https://nluo.ac.in/ug-programmes/',
          'https://nluo.ac.in/admissions-2026-5-years-ll-b-and-ll-m-through-clat/',
        ],
      },
      {
        headingEn: 'CLAT-PG LL.M., MBA-HML, Ph.D. & direct Foreign National seats',
        bodyEn:
          'One-year LL.M. seats admit via CLAT-PG, while NLUO runs separate selection processes for its interdisciplinary MBA in Healthcare Management and Law (MBA-HML) and Ph.D. programmes.\n\nForeign Nationals apply directly to NLUO without CLAT (`nluo.ac.in/foreign-national-2025/`), whereas NRI/OCI/PIO sponsored candidates follow CLAT + NLUO category rules. Rules change frequently — verify official NLUO notices before acting.',
        sourceUrls: [
          'https://nluo.ac.in/admissions-2026-5-years-ll-b-and-ll-m-through-clat/',
          'https://nluo.ac.in/foreign-national-2025/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does NLUO Cuttack offer a three-year LL.B. alongside 5-year CLAT degrees?',
        answerEn:
          'Yes. Alongside its CLAT-allotted B.A. LL.B. (Hons.) and B.B.A. LL.B. (Hons.), NLUO runs a three-year postgraduate LL.B. for bachelor’s graduates.',
        sourceUrls: ['https://nluo.ac.in/ug-programmes/'],
      },
      {
        questionEn: 'Do Foreign Nationals need CLAT to apply to NLUO Cuttack?',
        answerEn:
          'No. Foreign Nationals apply directly to NLUO under its Foreign National category notification, whereas NRI/NRI-sponsored candidates require CLAT.',
        sourceUrls: ['https://nluo.ac.in/foreign-national-2025/'],
      },
    ],
    relatedExamSlugs: ['clat', 'ugc-net'],
    relatedCollegeSlugs: ['nluo-cuttack', 'dsnlu-visakhapatnam', 'wbnujs-kolkata'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-dsnlu-visakhapatnam',
      'how-to-get-admission-in-wbnujs-kolkata',
    ],
    sources: [
      { label: 'About NLUO (2009) — National Law University Odisha', url: 'https://nluo.ac.in/about/' },
      { label: 'Undergraduate Law Programmes — NLUO Cuttack', url: 'https://nluo.ac.in/ug-programmes/' },
      { label: '5-Year LL.B. & LL.M. CLAT Admissions — NLUO', url: 'https://nluo.ac.in/admissions-2026-5-years-ll-b-and-ll-m-through-clat/' },
      { label: 'Foreign National Admissions — NLUO Cuttack', url: 'https://nluo.ac.in/foreign-national-2025/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NLUO Cuttack admission', 'NLU Odisha CLAT 3 year LLB', 'NLUO MBA Healthcare Management Law', 'NLUO Foreign NRI'],
    tags: ['law', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-mnlu-mumbai',
    category: 'admissions',
    region: 'india',
    titleEn: 'MNLU Mumbai Admission Guide: CLAT, Securities LLM & MBA',
    descriptionEn:
      'Applying to Maharashtra National Law University Mumbai (Powai): CLAT B.A. LL.B. & regular LL.M., Securities Law LL.M., Executive LL.M., Corporate Finance MBA & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Financial-capital law university at Powai, Mumbai (2014)',
        bodyEn:
          'Established in June 2014 under Maharashtra Act VI of 2014 in Powai, Mumbai, Maharashtra National Law University Mumbai offers five-year B.A., LL.B. (Hons.), regular and Executive LL.M., specialized financial/securities LL.M. tracks, MBA in Corporate Finance, Banking and Law, M.A., and Ph.D. programmes.',
        sourceUrls: ['https://mnlumumbai.edu.in/profile.php'],
      },
      {
        headingEn: 'Five-year B.A., LL.B. (Hons.) & regular LL.M. via CLAT',
        audience: 'domestic',
        bodyEn:
          'Undergraduate B.A., LL.B. (Hons.) and regular one-year LL.M. seats (Corporate & Commercial, Constitutional & Administrative, Maritime Law) are allotted through CLAT counselling across All-India and statutory Maharashtra state reservation categories.',
        sourceUrls: [
          'https://mnlumumbai.edu.in/adballb.php',
          'https://mnlumumbai.edu.in/llmreg.php',
        ],
      },
      {
        headingEn: 'Executive/Securities LL.M., Finance MBA, Ph.D. & FN/NRI seats',
        bodyEn:
          'Outside CLAT counselling, MNLU Mumbai conducts direct university admissions for its LL.M. (Professional/Executive), joint LL.M. in Investment & Securities Laws, MBA in Corporate Finance, Banking & Law, and Ph.D. in Law (`mnlumumbai.edu.in/phdadmission.php`).\n\nForeign National and NRI/NRI-sponsored category rules are notified on MNLU Mumbai’s admission pages. Rules change frequently — verify Consortium and MNLU Mumbai circulars before acting.',
        sourceUrls: [
          'https://mnlumumbai.edu.in/adballb.php',
          'https://mnlumumbai.edu.in/phdadmission.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which specialized finance and securities programmes are offered at MNLU Mumbai?',
        answerEn:
          'Leveraging its Mumbai location, MNLU Mumbai offers an MBA in Corporate Finance, Banking & Law alongside specialized LL.M. tracks in Corporate, Maritime, and Investment & Securities Laws.',
        sourceUrls: [
          'https://mnlumumbai.edu.in/profile.php',
          'https://mnlumumbai.edu.in/llmreg.php',
        ],
      },
      {
        questionEn: 'Does MNLU Mumbai apply Maharashtra domicile reservations in CLAT?',
        answerEn:
          'Yes. Statutory Maharashtra state reservation categories apply alongside All-India seats in MNLU Mumbai’s CLAT seat matrix.',
        sourceUrls: ['https://mnlumumbai.edu.in/adballb.php'],
      },
    ],
    relatedExamSlugs: ['clat', 'ugc-net'],
    relatedCollegeSlugs: ['mnlu-mumbai', 'mnlu-nagpur', 'nmims-mumbai'],
    relatedGuideSlugs: [
      'domicile-and-state-quota-eligibility-explained',
      'how-to-get-admission-in-nlsiu-bengaluru',
    ],
    sources: [
      { label: 'University Profile (Maharashtra Act VI of 2014) — MNLU Mumbai', url: 'https://mnlumumbai.edu.in/profile.php' },
      { label: 'B.A., LL.B. (Hons.) Admissions — MNLU Mumbai', url: 'https://mnlumumbai.edu.in/adballb.php' },
      { label: 'One-Year Regular LL.M. — MNLU Mumbai', url: 'https://mnlumumbai.edu.in/llmreg.php' },
      { label: 'Ph.D. in Law Admissions — MNLU Mumbai', url: 'https://mnlumumbai.edu.in/phdadmission.php' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['MNLU Mumbai admission', 'MNLU Powai CLAT domicile', 'MNLU Mumbai Securities Law MBA', 'MNLU Mumbai LLM'],
    tags: ['law', 'mba', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-mnlu-nagpur',
    category: 'admissions',
    region: 'india',
    titleEn: 'MNLU Nagpur Admission Guide: CLAT & Adjudication Honours',
    descriptionEn:
      'Step-by-step guide to Maharashtra National Law University, Nagpur (Waranga): CLAT BA/BBA LL.B., B.A.LL.B. (Honours in Adjudication & Justicing), LL.M. & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Waranga residential campus in Nagpur (Maharashtra Act VI of 2014)',
        bodyEn:
          'Established in 2014 at Waranga in Nagpur, Maharashtra National Law University, Nagpur offers five-year B.A.LL.B. (Hons.), B.B.A.LL.B. (Hons.), the judiciary-oriented B.A.LL.B. (Honours in Adjudication and Justicing), one-year regular and Executive LL.M., and Ph.D. programmes.',
        sourceUrls: ['https://www.nlunagpur.ac.in/about_nlu.php'],
      },
      {
        headingEn: 'CLAT BA/BBA LL.B. vs standalone Adjudication & Justicing selection',
        audience: 'domestic',
        bodyEn:
          'Five-year B.A.LL.B. (Hons.) and B.B.A.LL.B. (Hons.) seats fill through CLAT counselling (All-India + Maharashtra reservation categories).\n\nSeparately, MNLU Nagpur conducts its own multi-stage selection (CLAT/application screening, Group Discussion, Psychometric Test, and Personal Interview) for its residential five-year B.A.LL.B. (Honours in Adjudication and Justicing) judicial-service preparation degree.',
        sourceUrls: ['https://www.nlunagpur.ac.in/admi_undergraduate_course.php'],
      },
      {
        headingEn: 'CLAT-PG LL.M., Executive LL.M., Ph.D. & Foreign/NRI categories',
        bodyEn:
          'Regular one-year LL.M. seats admit via CLAT-PG, while Executive LL.M. and Ph.D. scholars apply via MNLU Nagpur’s own entrance tests and research proposals.\n\nNRI and Foreign National category rules are posted on MNLU Nagpur’s UG and PG admission pages. Rules change frequently — verify deadlines on `nlunagpur.ac.in` before acting.',
        sourceUrls: [
          'https://www.nlunagpur.ac.in/admi_postgraduate_course.php',
          'https://www.nlunagpur.ac.in/admi_phd_programme.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does admission to B.A.LL.B. (Honours in Adjudication and Justicing) work at MNLU Nagpur?',
        answerEn:
          'Unlike general CLAT seat allotment, MNLU Nagpur runs a dedicated multi-stage process (including psychometric testing, group discussion, and interview) for its Adjudication and Justicing honours cohort.',
        sourceUrls: ['https://www.nlunagpur.ac.in/admi_undergraduate_course.php'],
      },
      {
        questionEn: 'Which five-year degrees at MNLU Nagpur are allotted directly via CLAT counselling?',
        answerEn:
          'Both five-year B.A.LL.B. (Hons.) and five-year B.B.A.LL.B. (Hons.) are allotted through Consortium CLAT counselling.',
        sourceUrls: ['https://www.nlunagpur.ac.in/admi_undergraduate_course.php'],
      },
    ],
    relatedExamSlugs: ['clat', 'ugc-net'],
    relatedCollegeSlugs: ['mnlu-nagpur', 'mnlu-mumbai', 'aiims-nagpur'],
    relatedGuideSlugs: [
      'how-to-become-a-judge-judiciary-exams',
      'how-to-get-admission-in-mnlu-mumbai',
    ],
    sources: [
      { label: 'About NLU Nagpur (2014) — MNLU Nagpur', url: 'https://www.nlunagpur.ac.in/about_nlu.php' },
      { label: 'Undergraduate Admissions (BA/BBA LL.B. & Adjudication) — MNLU Nagpur', url: 'https://www.nlunagpur.ac.in/admi_undergraduate_course.php' },
      { label: 'Postgraduate Admissions (LL.M.) — MNLU Nagpur', url: 'https://www.nlunagpur.ac.in/admi_postgraduate_course.php' },
      { label: 'Ph.D. Programme Admissions — MNLU Nagpur', url: 'https://www.nlunagpur.ac.in/admi_phd_programme.php' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['MNLU Nagpur admission', 'NLU Nagpur Adjudication and Justicing', 'MNLU Nagpur BBA LLB CLAT', 'MNLU Waranga Nagpur'],
    tags: ['law', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-nusrl-ranchi',
    category: 'admissions',
    region: 'india',
    titleEn: 'NUSRL Ranchi Admission Guide: CLAT BA LL.B., LL.M. & PhD',
    descriptionEn:
      'Complete guide to National University of Study and Research in Law, Ranchi (Nagri): CLAT B.A. LL.B. (Hons.) & one-year LL.M., Jharkhand quotas, Ph.D. & NRI/FN.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Nagri residential campus in Ranchi under NUSRL Act 2010',
        bodyEn:
          'Established by Jharkhand Act No. 4 of 2010 at Nagri in Ranchi, National University of Study and Research in Law (NUSRL) delivers five-year integrated B.A. LL.B. (Hons.), one-year LL.M. (Center of Post Graduate Studies), and Ph.D. programmes.',
        sourceUrls: [
          'https://nusrlranchi.ac.in/about-us/nusrl-act-2010/',
          'https://nusrlranchi.ac.in/Academic-Programmes/',
        ],
      },
      {
        headingEn: 'CLAT counselling for B.A. LL.B. (Hons.) & one-year LL.M.',
        audience: 'domestic',
        bodyEn:
          'Both five-year B.A. LL.B. (Hons.) and one-year LL.M. intakes are allotted on CLAT UG and CLAT PG ranks across All-India and Jharkhand state domicile categories, supplemented by NUSRL Ranchi vacant-seat notifications after Consortium rounds.',
        sourceUrls: ['https://nusrlranchi.ac.in/clat-2026-admission/'],
      },
      {
        headingEn: 'Doctoral research calls and NRI / Foreign National seats',
        bodyEn:
          'Ph.D. candidates qualify via UGC-NET/JRF or NUSRL’s doctoral entrance test and research-proposal interview.\n\nNRI and Foreign National category applicants consult the Consortium of NLUs brochure and `nusrlranchi.ac.in/clat-2026-admission/` for category seat counts and direct documentation rules. Rules change frequently — verify official notifications before acting.',
        sourceUrls: [
          'https://nusrlranchi.ac.in/Academic-Programmes/',
          'https://nusrlranchi.ac.in/clat-2026-admission/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does NUSRL Ranchi have Jharkhand state-domicile reservation in CLAT?',
        answerEn:
          'Yes. NUSRL Ranchi’s CLAT seat matrix partitions seats between All-India categories and Jharkhand domicile categories.',
        sourceUrls: ['https://nusrlranchi.ac.in/clat-2026-admission/'],
      },
      {
        questionEn: 'Which degrees are offered at NUSRL Ranchi?',
        answerEn:
          'NUSRL Ranchi offers the five-year integrated B.A. LL.B. (Hons.), one-year LL.M., and Ph.D. in Law.',
        sourceUrls: ['https://nusrlranchi.ac.in/Academic-Programmes/'],
      },
    ],
    relatedExamSlugs: ['clat', 'ugc-net'],
    relatedCollegeSlugs: ['nusrl-ranchi', 'iit-ism-dhanbad', 'xlri-jamshedpur'],
    relatedGuideSlugs: [
      'domicile-and-state-quota-eligibility-explained',
      'how-to-get-admission-in-wbnujs-kolkata',
    ],
    sources: [
      { label: 'NUSRL Act 2010 — NUSRL Ranchi', url: 'https://nusrlranchi.ac.in/about-us/nusrl-act-2010/' },
      { label: 'Academic Programmes — NUSRL Ranchi', url: 'https://nusrlranchi.ac.in/Academic-Programmes/' },
      { label: 'CLAT Admission Notices — NUSRL Ranchi', url: 'https://nusrlranchi.ac.in/clat-2026-admission/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NUSRL Ranchi admission', 'NUSRL Jharkhand domicile CLAT', 'NUSRL BA LLB LLM', 'NLU Ranchi'],
    tags: ['law', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-tnnlu-trichy',
    category: 'admissions',
    region: 'india',
    titleEn: 'TNNLU Trichy Admission Guide: BA/BCom LL.B., LLM & PhD',
    descriptionEn:
      'Applying to Tamil Nadu National Law University in Tiruchirappalli: CLAT B.A. LL.B. (Hons.) & B.Com. LL.B. (Hons.), All-India & TN Resident pools, LL.M. & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Tiruchirappalli residential campus under TN Act No. 9 of 2012',
        bodyEn:
          'Established by the Government of Tamil Nadu in 2012 on the Dindigul Highway at Navalurkuttapattu in Tiruchirappalli, Tamil Nadu National Law University (TNNLU) runs five-year B.A. LL.B. (Hons.) and B.Com. LL.B. (Hons.), one-year LL.M., and Ph.D. programmes.',
        sourceUrls: ['https://www.tnnlu.ac.in/About-TNNLU'],
      },
      {
        headingEn: 'CLAT five-year B.A. LL.B. (Hons.) and B.Com. LL.B. (Hons.)',
        audience: 'domestic',
        bodyEn:
          'Undergraduate entrants compete via CLAT for two separate five-year integrated honours degrees — B.A. LL.B. (Hons.) and B.Com. LL.B. (Hons.) (where Commerce/Accountancy preparation applies as per TNNLU rules) — split across All-India and Resident of Tamil Nadu categories.',
        sourceUrls: ['https://www.tnnlu.ac.in/Course/Undergraduate-Programmes'],
      },
      {
        headingEn: 'Center for PG Legal Studies LL.M., Ph.D. & NRI/Foreign seats',
        bodyEn:
          'One-year LL.M. specializations (Corporate & Securities Laws, Intellectual Property Laws, Natural Resources Laws) admit via CLAT-PG, while Ph.D. in Law and Interdisciplinary Research runs via TNNLU’s entrance test / UGC-JRF exemption and interview.\n\nNRI and foreign-national candidates verify seat procedures in TNNLU’s Admissions Brochure and Consortium notices. Rules change frequently — check `tnnlu.ac.in` before acting.',
        sourceUrls: [
          'https://www.tnnlu.ac.in/Course/Postgraduate-Programmes',
          'https://www.tnnlu.ac.in/Course/Ph.D.-in-Law',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which two five-year undergraduate law degrees does TNNLU Trichy offer?',
        answerEn:
          'TNNLU offers both five-year B.A. LL.B. (Hons.) and five-year B.Com. LL.B. (Hons.) through CLAT.',
        sourceUrls: ['https://www.tnnlu.ac.in/Course/Undergraduate-Programmes'],
      },
      {
        questionEn: 'Which LL.M. streams are taught at TNNLU’s Center for PG Legal Studies?',
        answerEn:
          'TNNLU’s PG centre offers one-year LL.M. tracks in Corporate & Securities Laws, Intellectual Property Laws, and Natural Resources Laws via CLAT-PG.',
        sourceUrls: ['https://www.tnnlu.ac.in/Course/Postgraduate-Programmes'],
      },
    ],
    relatedExamSlugs: ['clat', 'ugc-net'],
    relatedCollegeSlugs: ['tnnlu-trichy', 'nit-trichy', 'iim-trichy'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iim-trichy',
      'domicile-and-state-quota-eligibility-explained',
    ],
    sources: [
      { label: 'About TNNLU (TN Act 9 of 2012)', url: 'https://www.tnnlu.ac.in/About-TNNLU' },
      { label: 'Undergraduate B.A. & B.Com. LL.B. (Hons.) — TNNLU', url: 'https://www.tnnlu.ac.in/Course/Undergraduate-Programmes' },
      { label: 'Postgraduate LL.M. (CPGLS) — TNNLU', url: 'https://www.tnnlu.ac.in/Course/Postgraduate-Programmes' },
      { label: 'Ph.D. in Law — TNNLU Trichy', url: 'https://www.tnnlu.ac.in/Course/Ph.D.-in-Law' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['TNNLU Trichy admission', 'TNNLU BCom LLB CLAT', 'TNNLU Tamil Nadu resident quota', 'TNNLU LLM PhD'],
    tags: ['law', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-nlujaa-assam',
    category: 'admissions',
    region: 'india',
    titleEn: 'NLUJA Assam Admission Guide: CLAT, LL.M. & Foreign Entry',
    descriptionEn:
      'Step-by-step guide to National Law University and Judicial Academy, Assam (Amingaon, Guwahati): CLAT B.A. LL.B. & LL.M., Ph.D., and International Student seats.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Law university & Judicial Academy at Amingaon, Guwahati (2009)',
        bodyEn:
          'Established under Assam Act No. XXV of 2009 on the northern bank of the Brahmaputra at Amingaon, Guwahati, National Law University and Judicial Academy, Assam (NLUJAA) integrates judicial training with residential five-year B.A., LL.B. (Hons.), one-year LL.M., and Ph.D. degrees.',
        sourceUrls: ['https://www.nluassam.ac.in/about_us.php'],
      },
      {
        headingEn: 'CLAT B.A., LL.B. (Hons.) & one-year LL.M. (All-India & Assam)',
        audience: 'domestic',
        bodyEn:
          'Admission to the five-year B.A., LL.B. (Hons.) and the Centre for Post Graduate Legal Studies (CPGLS) one-year LL.M. runs on CLAT UG and CLAT PG merit across All-India and Assam Permanent Resident Certificate (PRC) categories, plus vacant-seat spot calls on `nluassam.ac.in`.',
        sourceUrls: [
          'https://www.nluassam.ac.in/admission_procedure.php',
          'https://www.nluassam.ac.in/acad_llm.php',
        ],
      },
      {
        headingEn: 'Ph.D. admissions & direct International Student Admission (ISA)',
        bodyEn:
          'Doctoral scholars apply directly under NLUJAA Ph.D. notifications (UGC-JRF or university entrance test + interview).\n\nForeign citizens (especially from SAARC and BIMSTEC/partner nations) apply directly without CLAT through NLUJA Assam’s International Student Admission page (`nluassam.ac.in/isa.php`). Rules change frequently — verify Assam PRC and ISA guidelines before acting.',
        sourceUrls: [
          'https://www.nluassam.ac.in/admission_procedure.php',
          'https://www.nluassam.ac.in/isa.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do foreign nationals apply to NLUJA Assam in Guwahati?',
        answerEn:
          'Foreign passport holders apply directly to NLUJA Assam on prior academic credentials under its International Student Admission (`isa.php`) notification without sitting CLAT.',
        sourceUrls: ['https://www.nluassam.ac.in/isa.php'],
      },
      {
        questionEn: 'What document is required for Assam state-quota seats at NLUJAA?',
        answerEn:
          'Candidates claiming Assam domicile reservation in CLAT must furnish a valid Permanent Resident Certificate (PRC) of Assam and category certificates as specified on `nluassam.ac.in`.',
        sourceUrls: ['https://www.nluassam.ac.in/admission_procedure.php'],
      },
    ],
    relatedExamSlugs: ['clat', 'ugc-net'],
    relatedCollegeSlugs: ['nlujaa-assam', 'iit-guwahati', 'nlut-agartala'],
    relatedGuideSlugs: [
      'domicile-and-state-quota-eligibility-explained',
      'how-to-get-admission-in-iit-guwahati',
    ],
    sources: [
      { label: 'About Us (Assam Act XXV of 2009) — NLUJA Assam', url: 'https://www.nluassam.ac.in/about_us.php' },
      { label: 'UG & PG Admission Procedure (CLAT) — NLUJA Assam', url: 'https://www.nluassam.ac.in/admission_procedure.php' },
      { label: 'One-Year LL.M. (CPGLS) — NLUJA Assam', url: 'https://www.nluassam.ac.in/acad_llm.php' },
      { label: 'International Student Admission (ISA) — NLUJA Assam', url: 'https://www.nluassam.ac.in/isa.php' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NLUJA Assam admission', 'NLU Guwahati CLAT PRC', 'NLUJAA Amingaon LLM', 'NLU Assam international students'],
    tags: ['law', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-nlut-agartala',
    category: 'admissions',
    region: 'india',
    titleEn: 'NLU Tripura Guide: Narsingarh Agartala CLAT & Domicile',
    descriptionEn:
      'Joining National Law University, Tripura in Agartala (Tripura Act 4 of 2022): Narsingarh legal education hub, CLAT B.A.LL.B. & LL.M., PRTC domicile & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'North-East India’s 2022 statutory law university in Agartala',
        bodyEn:
          'Created by the Tripura Legislative Assembly through Tripura Act No. 4 of 2022 (operating in Agartala alongside Tripura Judicial Academy / Narsingarh infrastructure), National Law University, Tripura expands Bar Council-approved legal study in North-East India across five-year B.A.LL.B. (Hons.), one-year LL.M., and Ph.D. research.',
        sourceUrls: [
          'https://nlutripura.ac.in/about-nlut/nlu-tripura-act/',
          'https://nlutripura.ac.in/undergraduate-programme/',
        ],
      },
      {
        headingEn: 'Consortium CLAT counselling & Tripura PRTC state reservation',
        audience: 'domestic',
        bodyEn:
          'School-leavers (10+2) and LL.B. graduates bid for NLU Tripura in centralized CLAT UG and CLAT PG rounds — where seats divide between nationwide open categories and Permanent Resident of Tripura Certificate (PRTC) domicile reservations — followed by institute spot-counselling rounds if seats remain unfilled.',
        sourceUrls: [
          'https://nlutripura.ac.in/undergraduate-programme/',
          'https://nlutripura.ac.in/postgraduate-programme/',
          'https://nlutripura.ac.in/ug-pg-admission-for-ay-2026-27/',
        ],
      },
      {
        headingEn: 'Doctoral selection & overseas / NRI supernumerary rules',
        bodyEn:
          'Legal researchers enter NLU Tripura’s Ph.D. cohort via UGC-NET/JRF credentials or the university’s written doctoral test and proposal presentation.\n\nForeign passport holders and NRI-sponsored applicants consult annual admission notifications on `nlutripura.ac.in` and the Consortium brochure before submitting applications.',
        sourceUrls: ['https://nlutripura.ac.in/ug-pg-admission-for-ay-2026-27/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How are undergraduate and LL.M. seats allotted at NLU Tripura?',
        answerEn:
          'Both five-year B.A.LL.B. (Hons.) and one-year LL.M. seats are filled via the Common Law Admission Test (CLAT) conducted by the Consortium of NLUs.',
        sourceUrls: ['https://nlutripura.ac.in/ug-pg-admission-for-ay-2026-27/'],
      },
      {
        questionEn: 'Does NLU Tripura reserve seats for permanent residents of Tripura?',
        answerEn:
          'Yes. NLU Tripura’s statutory seat matrix includes dedicated Tripura Domicile reservations alongside nationwide seats.',
        sourceUrls: ['https://nlutripura.ac.in/ug-pg-admission-for-ay-2026-27/'],
      },
    ],
    relatedExamSlugs: ['clat', 'ugc-net'],
    relatedCollegeSlugs: ['nlut-agartala', 'nlujaa-assam', 'nit-agartala'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-nlujaa-assam',
      'domicile-and-state-quota-eligibility-explained',
    ],
    sources: [
      { label: 'NLU Tripura Act 2022 — NLU Tripura', url: 'https://nlutripura.ac.in/about-nlut/nlu-tripura-act/' },
      { label: 'Undergraduate B.A.LL.B. (Hons.) — NLU Tripura', url: 'https://nlutripura.ac.in/undergraduate-programme/' },
      { label: 'Postgraduate LL.M. — NLU Tripura', url: 'https://nlutripura.ac.in/postgraduate-programme/' },
      { label: 'UG & PG Admissions — National Law University, Tripura', url: 'https://nlutripura.ac.in/ug-pg-admission-for-ay-2026-27/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NLU Tripura admission', 'NLUT Agartala CLAT domicile', 'NLU Tripura BA LLB LLM', 'National Law University Tripura'],
    tags: ['law', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-hpnlu-shimla',
    category: 'admissions',
    region: 'india',
    titleEn: 'HPNLU Shimla Admission Guide: CLAT, Corporate MBA & PhD',
    descriptionEn:
      'Applying to Himachal Pradesh National Law University, Shimla (Ghandal): CLAT B.A./B.B.A. LL.B. & LL.M., MBA (Corporate Law & Management), Ph.D. & CIS Foreign/NRI.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Ghandal campus near Shimla under HP Act 16 of 2016',
        bodyEn:
          'Established in 2016 on NH-205 at Ghandal near Shimla, Himachal Pradesh National Law University (HPNLU) offers five-year B.A. LL.B. (Hons.) and B.B.A. LL.B. (Hons.), one-year LL.M., MBA (Corporate Law and Management), and Ph.D. programmes.',
        sourceUrls: ['https://www.hpnlu.ac.in/page.aspx?page=1'],
      },
      {
        headingEn: 'CLAT five-year BA/BBA LL.B. (Hons.) and one-year LL.M.',
        audience: 'domestic',
        bodyEn:
          'HPNLU allots five-year B.A. LL.B. (Hons.), five-year B.B.A. LL.B. (Hons.), and one-year LL.M. seats on CLAT UG and CLAT PG merit (including All-India and Himachal Pradesh bonafide/domicile quotas plus vacant-seat rounds on `hpnlu.ac.in/clat-admission.aspx`).',
        sourceUrls: ['https://www.hpnlu.ac.in/clat-admission.aspx'],
      },
      {
        headingEn: 'MBA (Corporate Law & Management), Ph.D. & International Centre',
        bodyEn:
          'Graduates apply directly to HPNLU for its two-year MBA (Corporate Law and Management) and Ph.D. in Law.\n\nHPNLU’s Centre for International Students (`CIS`) coordinates Foreign National and NRI/NRI-sponsored admissions. Rules change frequently — check `hpnlu.ac.in` and Consortium brochures before acting.',
        sourceUrls: [
          'https://www.hpnlu.ac.in/clat-admission.aspx',
          'https://www.hpnlu.ac.in/page.aspx?page=115',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which management programme is offered at HPNLU Shimla?',
        answerEn:
          'Alongside CLAT law degrees, HPNLU Shimla offers a specialized MBA in Corporate Law and Management.',
        sourceUrls: ['https://www.hpnlu.ac.in/page.aspx?page=1'],
      },
      {
        questionEn: 'Which office assists Foreign National and NRI applicants at HPNLU Shimla?',
        answerEn:
          'HPNLU’s Centre for International Students (CIS) publishes international and NRI seat guidelines alongside CLAT admission notices.',
        sourceUrls: ['https://www.hpnlu.ac.in/page.aspx?page=115'],
      },
    ],
    relatedExamSlugs: ['clat', 'ugc-net'],
    relatedCollegeSlugs: ['hpnlu-shimla', 'rgnul-patiala', 'iim-sirmaur'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-rgnul-patiala',
      'domicile-and-state-quota-eligibility-explained',
    ],
    sources: [
      { label: 'Overview (HP Act 16 of 2016) — HPNLU Shimla', url: 'https://www.hpnlu.ac.in/page.aspx?page=1' },
      { label: 'CLAT Admission Notices — HPNLU Shimla', url: 'https://www.hpnlu.ac.in/clat-admission.aspx' },
      { label: 'Centre for International Students (CIS) — HPNLU Shimla', url: 'https://www.hpnlu.ac.in/page.aspx?page=115' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['HPNLU Shimla admission', 'HPNLU BBA LLB CLAT', 'HPNLU MBA Corporate Law', 'HPNLU Ghandal Shimla'],
    tags: ['law', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },

  // ─────────────────────── National Flagship INIs / Central (2) ───────────────────────
  {
    slug: 'how-to-get-admission-in-nimhans-bengaluru',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIMHANS Bengaluru Guide: INI-CET, M.Phil., Neuro & B.Sc.',
    descriptionEn:
      'Complete guide to NIMHANS Bengaluru (2012 INI Act): INI-CET/INI-SS MD Psychiatry & DM/M.Ch. Neurology/Neurosurgery, NIMHANS UG B.Sc. tests, M.Phil., MPH & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Mental health & neurosciences INI on Hosur Road, Bengaluru',
        bodyEn:
          'Amalgamated in December 1974 and declared an Institute of National Importance under the NIMHANS Act 2012 in Bengaluru, National Institute of Mental Health and Neuro Sciences focuses exclusively on psychiatry, neurology, neurosurgery, clinical psychology, psychiatric social work, biophysics, nursing, and allied neurosciences (NIMHANS does not offer an undergraduate MBBS).',
        sourceUrls: [
          'https://www.nimhans.ac.in/about-us/history-and-milestones',
          'https://www.nimhans.ac.in/about-us',
          'https://www.nimhans.ac.in/departments',
        ],
      },
      {
        headingEn: 'NIMHANS UG Entrance Test for B.Sc. Nursing & Neuro-Allied degrees',
        audience: 'domestic',
        bodyEn:
          'Class 12 science qualifiers sit NIMHANS’s own Undergraduate Entrance Test (not NEET counselling) for four-year B.Sc. degrees in Nursing, Anaesthesia Technology, Radiography, and Clinical Neurophysiology Technology.',
        sourceUrls: ['https://www.nimhans.ac.in/academics/admissions'],
      },
      {
        headingEn: 'INI-CET / INI-SS medical residencies plus NIMHANS M.Phil./MPH/Ph.D.',
        bodyEn:
          'Medical residencies — MD in Psychiatry and 3-year / 6-year DM and M.Ch. super-specialties (Neurology, Neurosurgery, Neuroanaesthesia, Neuroradiology, Child & Adolescent Psychiatry, Addiction Psychiatry) — admit through AIIMS **INI-CET and INI-SS**.\n\nNon-medical and public-health postgraduate tracks — MPH, M.Sc. (Biostatistics, Psychiatric Nursing, Neuroscience), M.Phil. / RCI clinical training in Clinical Psychology and Psychiatric Social Work, PDF, and Ph.D. — run through NIMHANS’s own online entrance tests. Foreign nationals require Government of India / MoHFW sponsorship and NMC/INC temporary registration; verify the latest NIMHANS Prospectus before acting.',
        sourceUrls: ['https://www.nimhans.ac.in/academics/admissions'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does NIMHANS Bengaluru offer MBBS, or start medical training at MD/DM/M.Ch.?',
        answerEn:
          'NIMHANS does not offer MBBS; medical graduates enter NIMHANS for MD Psychiatry or 6-year/3-year DM and M.Ch. neuroscience super-specialties via INI-CET and INI-SS, while Class 12 students can join its B.Sc. Nursing and neuro-allied programmes.',
        sourceUrls: ['https://www.nimhans.ac.in/academics/admissions'],
      },
      {
        questionEn: 'How are Clinical Psychology and Biostatistics seats filled at NIMHANS?',
        answerEn:
          'Non-INI-CET programmes — including Clinical Psychology, Psychiatric Social Work, MPH, M.Sc. Biostatistics/Neuroscience, and Ph.D. — admit via NIMHANS’s own computer-based entrance examinations and interviews.',
        sourceUrls: ['https://www.nimhans.ac.in/academics/admissions'],
      },
    ],
    relatedExamSlugs: ['neet-pg', 'ugc-net', 'csir-net'],
    relatedCollegeSlugs: ['nimhans-bengaluru', 'iisc-bangalore', 'aiims-delhi'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-aiims-delhi',
      'paramedical-courses-after-12th',
    ],
    sources: [
      { label: 'History & Milestones (1974) — NIMHANS Bengaluru', url: 'https://www.nimhans.ac.in/about-us/history-and-milestones' },
      { label: 'About NIMHANS (INI Act 2012)', url: 'https://www.nimhans.ac.in/about-us' },
      { label: 'Academic & Clinical Departments — NIMHANS', url: 'https://www.nimhans.ac.in/departments' },
      { label: 'Academics & Admissions Prospectus — NIMHANS Bengaluru', url: 'https://www.nimhans.ac.in/academics/admissions' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NIMHANS Bengaluru admission', 'NIMHANS MD Psychiatry DM Neurology INI CET', 'NIMHANS Clinical Psychology MPhil', 'NIMHANS BSc Neurophysiology'],
    tags: ['medical-pg-and-specialisation', 'allied-and-paramedical-health', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-pondicherry-university',
    category: 'admissions',
    region: 'india',
    titleEn: 'Pondicherry University Guide: CUET-UG, CUET-PG, MBA & PhD',
    descriptionEn:
      'Step-by-step guide to Pondicherry University (Kalapet, Karaikal & Port Blair): CUET-UG 4-yr Honours & 5-yr Integrated PG, CUET-PG Master’s/MBA/MCA, Ph.D. & SII.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Kalapet coastal campus plus Karaikal & Port Blair centres (1985)',
        bodyEn:
          'Incepted in 1985 by an Act of Parliament on its 800-acre coastal campus at Kalapet, Puducherry (with off-campuses in Karaikal and Port Blair, Andaman & Nicobar Islands), Pondicherry University spans Management, Ramanujan School of Mathematical Sciences, Physical/Chemical/Applied Sciences, Life Sciences, Engineering & Technology, Green Energy Technologies, Humanities, Social Sciences, Law, Education, and Media.',
        sourceUrls: [
          'https://www.pondiuni.edu.in/acts-statutes/',
          'https://www.pondiuni.edu.in/schools/',
        ],
      },
      {
        headingEn: 'CUET-UG 4-year Honours & 5-year Integrated PG + CUET-PG Master’s',
        audience: 'domestic',
        bodyEn:
          'Class 12 qualifiers sit NTA CUET-UG and register on Pondicherry University’s Samarth counselling portal for four-year B.A./B.Sc./B.Tech./BBA Honours and five-year Integrated M.Sc./M.A. degrees.\n\nGraduates apply via NTA CUET-PG for M.A., M.Sc., M.Com., MCA, M.Tech., LL.M., and specialized MBAs (Tourism, Banking Tech, International Business, FinTech, Data Analytics), with GAT-B used for DBT-supported Biotechnology/Marine Biology tracks and NET/JRF + interviews for Ph.D.',
        sourceUrls: ['https://www.pondiuni.edu.in/program/'],
      },
      {
        headingEn: 'Dean – International Relations & Study in India pathways',
        audience: 'international',
        bodyEn:
          'Foreign nationals and NRI/OCI students apply in absentia on academic credentials through the Office of the Dean – International Relations (`pondiuni.edu.in/department/international-relations/`), Study in India (SII), ICCR, or Madanjeet Singh South Asia Foundation scholarships. Rules change frequently — verify Samarth deadlines and visa rules before acting.',
        sourceUrls: ['https://www.pondiuni.edu.in/department/international-relations/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which exam is required for Pondicherry University’s MBA and MCA programmes?',
        answerEn:
          'Pondicherry University admits domestic MBA, MCA, M.Sc., M.A., and LL.M. candidates on NTA CUET-PG scores followed by university Samarth registration.',
        sourceUrls: ['https://www.pondiuni.edu.in/program/'],
      },
      {
        questionEn: 'Does Pondicherry University operate a campus in the Andaman & Nicobar Islands?',
        answerEn:
          'Yes. Alongside its Kalapet (Puducherry) main campus and Karaikal campus, Pondicherry University runs marine biology and disaster management programmes at Port Blair.',
        sourceUrls: ['https://www.pondiuni.edu.in/schools/'],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'cuet-pg', 'ugc-net', 'csir-net'],
    relatedCollegeSlugs: ['pondicherry-university', 'jipmer-puducherry', 'university-of-hyderabad'],
    relatedGuideSlugs: [
      'cuet-pg-exam-guide',
      'how-to-get-admission-in-university-of-hyderabad',
    ],
    sources: [
      { label: 'Acts & Statutes (1985) — Pondicherry University', url: 'https://www.pondiuni.edu.in/acts-statutes/' },
      { label: 'Academic Schools — Pondicherry University', url: 'https://www.pondiuni.edu.in/schools/' },
      { label: 'Programmes & Admissions (CUET-UG/PG) — Pondicherry University', url: 'https://www.pondiuni.edu.in/program/' },
      { label: 'Office of the Dean – International Relations — Pondicherry University', url: 'https://www.pondiuni.edu.in/department/international-relations/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Pondicherry University admission', 'Pondiuni CUET UG Integrated MSc', 'Pondicherry University MBA CUET PG', 'Pondicherry University Kalapet'],
    tags: ['cuet', 'mba', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
];
