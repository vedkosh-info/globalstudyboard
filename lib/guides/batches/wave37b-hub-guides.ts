import type { Guide } from '@/lib/guides';

/**
 * Wave 37B — 18 Net-New 1:1 Paired Institutional Admission Guides (4,096 -> 4,114 guides,
 * crossing 4,100+ published guides!) paired with the 18 Wave 37B secular regional city-hub
 * unlocker colleges (1,340 -> 1,358 colleges), unlocking 6 brand-new regional city directories
 * (477 -> 483 published place pages, crossing 480+):
 *   - USA (6): Albany, New York & Dallas, Texas
 *   - Europe (3): Dresden, Germany
 *   - East & Southeast Asia (3): Incheon, South Korea
 *   - India (6): Mysuru, Karnataka & Kolhapur, Maharashtra
 *
 * Every fact, academic unit, fee, deadline, test policy, accreditation disclosure, and URL was verified
 * verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-16.
 */
export const WAVE37B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. University at Albany, SUNY — Albany, New York, USA ─────────────────
  {
    slug: 'university-at-albany-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'University at Albany (SUNY) Admission Guide: Schools & Costs',
    descriptionEn:
      'University at Albany (SUNY) admissions: 9 schools, 65+ UG majors, 150+ grad programs, 2025-2026 SUNY tuition & USD 82,000 max international award.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & scale', value: 'Albany, NY (founded 1844; SUNY University Center 1962; R1; 17,000+ students)' },
      { label: 'Academic structure', value: '9 schools & colleges; 65+ UG majors; 150+ grad programs; 16:1 ratio' },
      { label: 'Published 2025–2026 costs', value: 'NYS Resident USD 7,070; Out-of-State USD 24,910; Room/Board/Fees USD 20,398' },
      { label: 'International scope', value: '1,800+ international students from 100+ countries; IELP; up to USD 82,000 4-yr award' },
    ],
    sections: [
      {
        headingEn: 'Nine schools and colleges, Carnegie R1 scope, and program accreditations',
        bodyEn:
          'Founded in **1844** as a normal school and joining the State University of New York as one of four **University Centers** in **1962**, the **University at Albany** is a Carnegie **R1** public research university at **1400 Washington Avenue, Albany, New York**, enrolling more than **17,000 undergraduate and graduate students** (**12,889 undergraduates** and **4,537 graduate students** across **170+ research labs and centers**).\n\n- **Schools and colleges:** **College of Arts & Sciences** (humanities, social sciences, atmospheric/environmental sciences, biology, chemistry, physics, mathematics and statistics), **College of Emergency Preparedness, Homeland Security & Cybersecurity (CEHC)**, **College of Integrated Health Sciences** (School of Social Welfare, Biomedical Sciences, Environmental Health Sciences, Epidemiology and Biostatistics, Health Policy, and Nursing Programs), **College of Nanotechnology, Science, and Engineering** (Computer Science, Electrical & Computer Engineering, Environmental & Sustainable Engineering, Mechanical & Mechatronic Engineering, and Nanoscale Science & Engineering), **Massry School of Business**, **Rockefeller College of Public Affairs & Policy** (School of Criminal Justice, Political Science, and Public Administration and Policy), and the **School of Education**, alongside the Honors College, Graduate School, AI & Society College, and an **Albany Law School** affiliation.\n- **Accreditations:** Institutionally accredited by the **Middle States Commission on Higher Education (MSCHE)** with specialized accreditations from **ABET** (B.S. Computer Science and B.S. Electrical and Computer Engineering), **AACSB**, **APA**, **ACS**, **ALA**, **AAQEP**, and **CCNE**.',
        sourceUrls: [
          'https://www.albany.edu/about-ualbany',
          'https://www.albany.edu/academics',
          'https://www.albany.edu/admissions',
        ],
      },
      {
        headingEn: 'Undergraduate, dual-admission, graduate, and international pathways',
        bodyEn:
          'Undergraduate applicants apply as first-year, transfer, visiting, readmission, or **dual-admission** students through partnerships with **SUNY Adirondack**, **Borough of Manhattan Community College (BMCC)**, **Fulton-Montgomery Community College (SUNY FMCC)**, and **Hudson Valley Community College (HVCC)**.\n\n- **Published 2025–2026 undergraduate costs:** **NYS Resident Tuition** **USD 7,070**, **Out-of-State Tuition** **USD 24,910**, and **Room, Board & Fees** **USD 20,398**.\n- **Graduate study:** Graduate Admissions covers graduate certificates, master’s degrees, doctoral degrees, and non-degree enrollment of up to **12 graduate credits**.\n- **International applicants:** UAlbany enrolls **1,800+ international students** from over **100 countries**, offers an **Intensive English Language Program (IELP)** plus Pre-Law, Pre-Health, and Teacher Preparation advising, and publishes a maximum four-year international scholarship award of **USD 82,000**.\n\nThis guide provides general educational information, not U.S. financial aid or F-1/J-1 immigration advice — confirm active deadlines, tuition rates, and visa rules directly on albany.edu.',
        sourceUrls: [
          'https://www.albany.edu/admissions',
          'https://www.albany.edu/graduate/admissions',
          'https://www.albany.edu/international-admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the published 2025–2026 undergraduate tuition rates at the University at Albany?',
        answerEn:
          'UAlbany Undergraduate Admissions publishes 2025–2026 New York State Resident Tuition at USD 7,070, Out-of-State Tuition at USD 24,910, and Room, Board & Fees at USD 20,398; verify active academic-year billing on albany.edu.',
        sourceUrls: ['https://www.albany.edu/admissions'],
      },
      {
        questionEn: 'Does UAlbany offer dual admission with community colleges or non-degree graduate study?',
        answerEn:
          'Yes. UAlbany publishes dual-admission partnerships with SUNY Adirondack, BMCC, SUNY FMCC, and HVCC, and its Graduate Admissions portal allows non-degree students to take up to 12 graduate credits without entering a full degree.',
        sourceUrls: [
          'https://www.albany.edu/admissions',
          'https://www.albany.edu/graduate/admissions',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-at-albany'],
    relatedGuideSlugs: [
      'albany-college-of-pharmacy-and-health-sciences-admission-guide',
      'albany-law-school-admission-guide',
    ],
    sources: [
      { label: 'University at Albany — About UAlbany (1844 Legacy, R1 & Accreditations)', url: 'https://www.albany.edu/about-ualbany' },
      { label: 'University at Albany — Academics (9 Schools & Colleges)', url: 'https://www.albany.edu/academics' },
      { label: 'University at Albany — Undergraduate Admissions & 2025-2026 Costs', url: 'https://www.albany.edu/admissions' },
      { label: 'University at Albany — Graduate Admissions Overview', url: 'https://www.albany.edu/graduate/admissions' },
      { label: 'University at Albany — International Admissions & IELP', url: 'https://www.albany.edu/international-admissions' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['University at Albany SUNY admission guide', 'UAlbany schools tuition 2025-2026'],
  },

  // ── 2. Albany College of Pharmacy and Health Sciences — Albany, NY, USA ───
  {
    slug: 'albany-college-of-pharmacy-and-health-sciences-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'ACPHS Admission Guide: PharmD, Health Sciences & Accreditations',
    descriptionEn:
      'Albany College of Pharmacy and Health Sciences (ACPHS) admissions: 6-year PharmD, PharmCAS direct P1 entry, B.S./M.S. degrees & ACPE/MSCHE status.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & history', value: '106 New Scotland Ave., Albany, NY 12208 (incorporated August 27, 1881)' },
      { label: 'Pharmacy track', value: '6-year PharmD (Early Assurance HS entry, pre-prof transfer, or PharmCAS P1)' },
      { label: 'Research & training', value: 'USD 5.3M research/sponsored projects; CBET biopharma center; 500+ practice sites' },
      { label: 'Accreditations', value: 'MSCHE institutional; ACPE (2033), NAACLS (2029), CAAHEP (2028), CEPH (2033)' },
    ],
    sections: [
      {
        headingEn: 'Health-sciences degree catalogue, PharmD structure, and research facilities',
        bodyEn:
          'Incorporated on **August 27, 1881** (opening its first lectures on October 3, 1881) at **106 New Scotland Ave., Albany, New York**, **Albany College of Pharmacy and Health Sciences (ACPHS)** focuses on pharmacy, biomedical research, clinical laboratory diagnostics, and public health, reporting **USD 5.3 million** in research and sponsored projects alongside the **Stack Family Center for Biopharmaceutical Education and Training (CBET)** and **The Collaboratory** community center.\n\n- **Bachelor of Science (B.S.) programmes:** Applied Health Sciences, Biomedical Sciences, Biotechnology, Clinical Laboratory Sciences, Forensic Psychology, Forensic Science, Microbiology, Nursing, Pharmaceutical Sciences, Psychology, and Public Health.\n- **Master of Science (M.S.) programmes:** Biomedical Sciences (in-person and online), Biotechnology (on-campus or hybrid STEM track), Clinical Laboratory Sciences, Cytotechnology and Molecular Cytology, Health Data Science, and Pharmaceutical Sciences.\n- **Doctor of Pharmacy (PharmD):** Combines pharmaceutical, clinical, and administrative sciences with **500+ practice experiences** across national and international sites.',
        sourceUrls: [
          'https://www.acphs.edu/about/',
          'https://www.acphs.edu/about/history/',
          'https://www.acphs.edu/programs/',
          'https://www.acphs.edu/programs/doctor-of-pharmacy-pharmd/',
        ],
      },
      {
        headingEn: 'PharmCAS and Early Assurance entry routes plus specialized accreditations',
        bodyEn:
          'Admissions are organized across four applicant tracks through the Office of Admissions (**admissions@acphs.edu**): Undergraduate Admissions, Graduate Admissions, Pharmacy Admissions, and Transfer Agreements.\n\n- **PharmD entry points:** High school graduates entering the **Pharmacy Early Assurance Program** secure a seat in the four-year professional PharmD sequence; transfer students with college credit may enter pre-professional year 1 or year 2 of the six-year doctoral programme; applicants who completed prerequisites elsewhere apply directly to the first professional (**P1**) year via **PharmCAS**.\n- **Accreditation disclosures:** Institutionally accredited by the **Middle States Commission on Higher Education (MSCHE)**, with four programme-level accreditations: **ACPE** for PharmD (through **2033**), **NAACLS** for Clinical Laboratory Sciences (through **2029**), **CAAHEP** for Cytotechnology and Molecular Cytology (through **2028**), and **CEPH** for the Standalone B.S. in Public Health (through **December 31, 2033**).\n\nThis guide provides general educational guidance, not pharmacy licensure or financial aid advice — verify current prerequisites, tuition, and state licensure rules directly on acphs.edu.',
        sourceUrls: [
          'https://www.acphs.edu/admissions-aid/',
          'https://www.acphs.edu/programs/doctor-of-pharmacy-pharmd/',
          'https://www.acphs.edu/about/accreditation/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How can applicants enter the Doctor of Pharmacy (PharmD) programme at ACPHS?',
        answerEn:
          'High school graduates may enter the six-year Pharmacy Early Assurance Program, transfer students with college credits may enter pre-professional year 1 or 2, and students who completed prerequisites elsewhere apply directly into the P1 professional year via PharmCAS.',
        sourceUrls: ['https://www.acphs.edu/programs/doctor-of-pharmacy-pharmd/'],
      },
      {
        questionEn: 'Which specialized accreditors cover ACPHS academic programmes?',
        answerEn:
          'Alongside MSCHE institutional accreditation, ACPHS holds ACPE accreditation for PharmD (through 2033), NAACLS for Clinical Laboratory Sciences (through 2029), CAAHEP for Cytotechnology and Molecular Cytology (through 2028), and CEPH for the B.S. in Public Health (through December 31, 2033).',
        sourceUrls: ['https://www.acphs.edu/about/accreditation/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['albany-college-of-pharmacy-and-health-sciences'],
    relatedGuideSlugs: [
      'university-at-albany-admission-guide',
      'albany-law-school-admission-guide',
    ],
    sources: [
      { label: 'ACPHS — About (CBET, The Collaboratory & Research Projects)', url: 'https://www.acphs.edu/about/' },
      { label: 'ACPHS — Institutional History (1881 Incorporation)', url: 'https://www.acphs.edu/about/history/' },
      { label: 'ACPHS — B.S. & M.S. Academic Programs Archive', url: 'https://www.acphs.edu/programs/' },
      { label: 'ACPHS — Doctor of Pharmacy (PharmD) & PharmCAS Entry', url: 'https://www.acphs.edu/programs/doctor-of-pharmacy-pharmd/' },
      { label: 'ACPHS — Admissions & Aid Overview', url: 'https://www.acphs.edu/admissions-aid/' },
      { label: 'ACPHS — Institutional & Specialized Accreditation Disclosures', url: 'https://www.acphs.edu/about/accreditation/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['ACPHS Albany admission guide', 'Albany College of Pharmacy PharmD PharmCAS'],
  },

  // ── 3. Albany Law School — Albany, New York, USA ──────────────────────────
  {
    slug: 'albany-law-school-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Albany Law School Admission Guide: J.D., LL.M. & LSAC Rules',
    descriptionEn:
      'Albany Law School admissions: Traditional, 2-Year & Flex J.D., online LL.M./M.S., LSAC international process, TOEFL 100 / IELTS 6.0 & UAlbany duals.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & founding', value: '80 New Scotland Ave., Albany, NY 12208 (founded 1851; 54-acre shared campus)' },
      { label: 'J.D. tracks', value: 'Traditional 3-Year, Accelerated 2-Year, 4-Year, Flex J.D. & Transfer' },
      { label: 'Graduate offerings', value: '100% online asynchronous LL.M., M.S. & Advanced Certificates + residential tracks' },
      { label: 'International testing', value: 'Apply via LSAC; TOEFL 100 iBT (580 paper / 250 CBT) or IELTS 6.0 min band' },
    ],
    sections: [
      {
        headingEn: 'Independent J.D. formats, online graduate degrees, and University at Albany dual degrees',
        bodyEn:
          'Founded in **1851** at **80 New Scotland Avenue, Albany, New York**, **Albany Law School** is the oldest independent school of law in the United States, sharing a **54-acre campus** with three neighboring colleges and maintaining an institutional affiliation with the **University at Albany** that enables combined pathways such as **J.D./MBA** and **J.D./Master of Public Administration and Policy**.\n\n- **Juris Doctor (J.D.) formats:** Traditional **Three-Year** residential track, **Accelerated Two-Year** track, **Four-Year** track, **Flex J.D.**, and Transfer admissions.\n- **Graduate legal studies:** **100% online asynchronous** **LL.M.**, **Master of Science (M.S.)**, and **Advanced Certificate** programmes alongside residential international graduate degrees.',
        sourceUrls: [
          'https://www.albanylaw.edu/about',
          'https://www.albanylaw.edu/about/the-history-albany-law-school',
          'https://www.albanylaw.edu/applications-admissions',
          'https://www.albanylaw.edu/graduate',
        ],
      },
      {
        headingEn: 'Academic prerequisites, LSAC international rules, English scores, and F-1 I-20 steps',
        bodyEn:
          'J.D. applicants must hold (or complete requirements for) a baccalaureate or higher degree from a regionally accredited institution containing at least **45 semester hours in liberal arts and sciences**; candidates without a bachelor’s degree are admitted only with exceptional credentials after completing three-fourths of bachelor’s coursework.\n\n- **International applications via LSAC:** International J.D., LL.M., I.L.L.M., and M.S. candidates apply and submit supporting documentation through the **Law School Admission Council (LSAC)**; transcripts from non-English-instruction institutions must be evaluated by **LSAC**.\n- **English proficiency minimums:** When prior instruction was not in English, Albany Law School prefers **TOEFL** (published minimum **100** Internet-based, **580** paper, or **250** computer-based) or **IELTS** (minimum band score **6.0**).\n- **F-1 I-20 documentation & term dates:** Admitted international students submit their seat deposit, signed **International Student Financial Statement Form (ISFS)**, Affidavit(s) of Support and Bank Statement(s), foreign-government sponsorship letter if applicable, and valid passport copy. Separate term calendars are published for J.D./Flex J.D., Online Graduate, and Residential Graduate programmes.\n\nThis guide provides general educational information, not legal, bar-admission, or F-1 immigration advice — confirm active LSAC dates, tuition, and visa rules directly on albanylaw.edu.',
        sourceUrls: [
          'https://www.albanylaw.edu/applications-admissions/juris-doctor-jd-program-admissions',
          'https://www.albanylaw.edu/applications-admissions/international-applicants',
          'https://www.albanylaw.edu/applications-admissions/application-dates-and-deadlines',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What English test scores does Albany Law School list for international applicants?',
        answerEn:
          'Albany Law School lists TOEFL or IELTS as preferred proof of English proficiency when prior education was not delivered in English, publishing minimums of 100 Internet-based TOEFL (580 paper / 250 computer-based) or an IELTS minimum band score of 6.0.',
        sourceUrls: ['https://www.albanylaw.edu/applications-admissions/international-applicants'],
      },
      {
        questionEn: 'What degree prerequisite applies to Albany Law School J.D. applicants?',
        answerEn:
          'J.D. applicants must hold a baccalaureate or higher degree from a regionally accredited institution with at least 45 semester hours in liberal arts and sciences, unless admitted under exceptional criteria with three-fourths of a bachelor’s degree completed.',
        sourceUrls: ['https://www.albanylaw.edu/applications-admissions/juris-doctor-jd-program-admissions'],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts'],
    relatedCollegeSlugs: ['albany-law-school'],
    relatedGuideSlugs: [
      'university-at-albany-admission-guide',
      'albany-college-of-pharmacy-and-health-sciences-admission-guide',
    ],
    sources: [
      { label: 'Albany Law School — About & University at Albany Dual Degrees', url: 'https://www.albanylaw.edu/about' },
      { label: 'Albany Law School — History (1851 Founding)', url: 'https://www.albanylaw.edu/about/the-history-albany-law-school' },
      { label: 'Albany Law School — Admissions & Degree Programs Hub', url: 'https://www.albanylaw.edu/applications-admissions' },
      { label: 'Albany Law School — Juris Doctor (J.D.) Program Admissions', url: 'https://www.albanylaw.edu/applications-admissions/juris-doctor-jd-program-admissions' },
      { label: 'Albany Law School — Online Graduate Programs (LL.M., M.S. & Certificates)', url: 'https://www.albanylaw.edu/graduate' },
      { label: 'Albany Law School — International Applicants (LSAC, TOEFL/IELTS & I-20)', url: 'https://www.albanylaw.edu/applications-admissions/international-applicants' },
      { label: 'Albany Law School — Application Dates and Deadlines Portal', url: 'https://www.albanylaw.edu/applications-admissions/application-dates-and-deadlines' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Albany Law School admission guide', 'Albany Law JD Flex JD LSAC TOEFL IELTS'],
  },

  // ── 4. UT Southwestern Medical Center — Dallas, Texas, USA ────────────────
  {
    slug: 'ut-southwestern-medical-center-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'UT Southwestern Admission Guide: Four Schools, TMDSAS & Aid',
    descriptionEn:
      'UT Southwestern (Dallas, TX) admissions: 4 schools, TMDSAS M.D. & AMCAS M.D./Ph.D., MCAT/Casper rules, 10% out-of-state cap & MS1 costs.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & scale', value: 'Dallas, TX (4,000+ learners/yr; 15.5M sq ft facilities; USD 700M+ research funding)' },
      { label: 'Four schools', value: 'Medical School, Graduate School of Biomedical Sciences, Health Professions & Public Health' },
      { label: 'M.D. & tests', value: 'TMDSAS (docs Oct 15, secondary Nov 1) + MCAT & Casper (Oct 27, 2026); AMCAS for MSTP' },
      { label: 'Residency & M.D. aid', value: '10% non-Texas cap; U.S. citizens/PR only for M.D.; MS1 TX tuition USD 23,023 (2023–24)' },
    ],
    sections: [
      {
        headingEn: 'Four health-sciences schools and clinical/research departments in Dallas',
        bodyEn:
          'Located in **Dallas, Texas**, **UT Southwestern Medical Center** trains more than **4,000 learners annually** across **four schools** within **15.5 million square feet** of academic and clinical facilities supported by more than **USD 700 million** in annual research funding, counting **6 Nobel Prize laureates**, **28 National Academy of Sciences members**, and **26 National Academy of Medicine members**.\n\n- **Four constituent schools:** **Medical School** (M.D. plus dual-degree tracks **M.D./MBA**, **M.D./M.P.H.**, and **M.D./Ph.D.**), **Graduate School of Biomedical Sciences**, **School of Health Professions** (including Physical Therapy, Physician Assistant Studies, and Prosthetics-Orthotics departments), and **School of Public Health**.\n- **Departments & institutes:** Academic and clinical units span Bioinformatics, Immunology, Microbiology, Molecular Biology, Neuroscience, Pharmacology, Physiology, Internal Medicine, Neurology, Obstetrics & Gynecology, Pathology, Pediatrics, Psychiatry, Radiation Oncology, Radiology, and Surgery, alongside specialized centers such as the Harold C. Simmons Comprehensive Cancer Center and the Peter O’Donnell Jr. Brain Institute.',
        sourceUrls: [
          'https://www.utsouthwestern.edu/about-us/',
          'https://www.utsouthwestern.edu/education/',
          'https://www.utsouthwestern.edu/departments/',
          'https://medschool.utsouthwestern.edu/admissions/',
        ],
      },
      {
        headingEn: 'TMDSAS/AMCAS Medical School timelines, residency cap, citizenship rule, and FAFSA',
        bodyEn:
          'Prospective **M.D.** students apply through the **Texas Medical and Dental Schools Application Service (TMDSAS)**, while **M.D./Ph.D. (Medical Scientist Training Program — MSTP)** applicants apply separately through **AMCAS**.\n\n- **Medical School cycle milestones & required exams:** Applicants must submit **MCAT** scores (taken between **January 2022 and September 2026** for 2027 entry) and complete the online **Casper** situational judgment assessment (deadline to test **October 27, 2026**; score distribution by **November 1, 2026**; scores must arrive before any interview date). Supporting documents are due to TMDSAS by **October 15** and the UT Southwestern secondary application by **November 1**. Interview invitations begin in mid-July and run **August through early December** (conducted virtually for the **2026–2027** cycle). Rolling offers begin **October 15, 2026**, with an **April 30** multi-offer enrollment selection date. Roughly **70%** of accepted M.D. students hold science majors and **30%** come from non-science fields.\n- **Statutory residency & citizenship rules:** Texas state law limits non-Texas resident enrollment to **10%** of the overall Medical School class. Furthermore, UT Southwestern Medical School considers **only U.S. citizens and permanent U.S. residents** for M.D. interview and admission (no international M.D. applicants).\n- **Published M.D. cost & aid:** The Medical School lists **2023–2024** Texas resident **MS1 Tuition & Fees** at **USD 23,023** within a total estimated MS1 cost of attendance of **USD 58,238**. Financial aid is requested solely through the **FAFSA** (opening **October 1**) with no parental data and no supplemental institutional aid forms required.\n\nThis guide provides general educational guidance, not medical licensure, residency-classification, or federal financial aid advice — confirm active TMDSAS/AMCAS dates and current academic-year tuition directly on utsouthwestern.edu.',
        sourceUrls: [
          'https://medschool.utsouthwestern.edu/admissions/',
          'https://medschool.utsouthwestern.edu/admissions/cost-financial-aid.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does UT Southwestern Medical School accept international M.D. applicants?',
        answerEn:
          'No. UT Southwestern Medical School states that only U.S. citizens and permanent U.S. residents are considered for M.D. interview and admission, and Texas state law limits non-Texas residents to 10% of the overall class.',
        sourceUrls: ['https://medschool.utsouthwestern.edu/admissions/'],
      },
      {
        questionEn: 'Which application portals and financial aid forms does UT Southwestern Medical School use?',
        answerEn:
          'M.D. candidates apply through TMDSAS (supporting documents October 15; secondary November 1), M.D./Ph.D. (MSTP) candidates apply via AMCAS, and eligible financial aid applicants file only the FAFSA (opening October 1) with no parental data or supplemental aid forms.',
        sourceUrls: [
          'https://medschool.utsouthwestern.edu/admissions/',
          'https://medschool.utsouthwestern.edu/admissions/cost-financial-aid.html',
        ],
      },
    ],
    relatedExamSlugs: ['mcat', 'casper'],
    relatedCollegeSlugs: ['ut-southwestern-medical-center'],
    relatedGuideSlugs: [
      'university-of-north-texas-at-dallas-admission-guide',
      'dallas-college-admission-guide',
    ],
    sources: [
      { label: 'UT Southwestern — About Us (4,000+ Learners & Research Facts)', url: 'https://www.utsouthwestern.edu/about-us/' },
      { label: 'UT Southwestern — Education and Training (Four Schools)', url: 'https://www.utsouthwestern.edu/education/' },
      { label: 'UT Southwestern — Academic & Clinical Departments Directory', url: 'https://www.utsouthwestern.edu/departments/' },
      { label: 'UT Southwestern Medical School — Admissions (TMDSAS, AMCAS & Residency Rules)', url: 'https://medschool.utsouthwestern.edu/admissions/' },
      { label: 'UT Southwestern Medical School — Cost & Financial Aid (MS1 & FAFSA)', url: 'https://medschool.utsouthwestern.edu/admissions/cost-financial-aid.html' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['UT Southwestern Medical Center admission guide', 'UTSW TMDSAS AMCAS Dallas TX'],
  },

  // ── 5. University of North Texas at Dallas — Dallas, Texas, USA ───────────
  {
    slug: 'university-of-north-texas-at-dallas-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'UNT Dallas Admission Guide: ApplyTexas, Test-Optional & Fees',
    descriptionEn:
      'UNT Dallas admissions: 4 colleges including Law, ApplyTexas/MyTexasFuture with USD 0 upfront fee, Test-Optional SAT/ACT, GED & scholarship deadlines.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & founding', value: '7300 University Hills Blvd., Dallas, TX 75241 (est. 2010; 264-acre campus)' },
      { label: 'Colleges & degrees', value: 'Business & Tech, Education & Human Dev., Liberal Arts & Sciences, College of Law' },
      { label: 'Application & fee rule', value: 'ApplyTexas / MyTexasFuture; USD 0 upfront fee (USD 100 1st-term enrollment fee)' },
      { label: 'Testing & scholarships', value: 'Test-Optional SAT (5999)/ACT (6366); GED accepted; Fall aid Dec 1 / May 1' },
    ],
    sections: [
      {
        headingEn: 'Four academic colleges awarding bachelor’s, master’s, and Juris Doctor degrees',
        bodyEn:
          'Established in **2010** on a **264-acre campus** at **7300 University Hills Blvd., Dallas, Texas**, the **University of North Texas at Dallas (UNT Dallas)** is the only public, accredited four-year university located inside the City of Dallas awarding bachelor’s, master’s, and Juris Doctor (J.D.) degrees.\n\n- **College of Business and Technology:** Bachelor’s degrees in Accounting, Business Analytics, Cybersecurity, Finance, General Business, Hospitality Management, Information Technology, Management, Marketing, BAS Applied Logistics, Organizational Behavior & HR Management, and Supply Chain & Logistics Management, plus Master’s degrees in Business Administration (MBA) and Management.\n- **College of Education and Human Development:** Bachelor’s degrees in Child Development and Family Studies, Human Services Management and Leadership, Public Health, and Social Work, Texas EC-6 / 4-8 / EC-12 / Special Education certifications, and Master’s degrees in Clinical Mental Health Counseling, Clinical School Counseling, Curriculum & Instruction, and Educational Leadership.\n- **College of Liberal Arts and Sciences & College of Law:** Bachelor’s degrees across Biology, Chemistry, Mathematics, Applied English, Applied Spanish, Communication and Digital Media, Criminal Justice, Emergency Services Administration, History, Justice and Social Policy, Political Science, Psychology, Public Health, Sociology, and transfer-only BAAS; Master’s degrees in Criminal Justice and Public Leadership and Administration; plus the **UNT Dallas College of Law** offering the Juris Doctor (J.D.).',
        sourceUrls: [
          'https://www.untdallas.edu/about-us/index.php',
          'https://www.untdallas.edu/academics/index.php',
          'https://www.untdallas.edu/academics/programs.php',
        ],
      },
      {
        headingEn: 'ApplyTexas/MyTexasFuture steps, USD 0 upfront fee, test-optional policy, and transcripts',
        bodyEn:
          'Undergraduate freshman applicants apply via **ApplyTexas** or **MyTexasFuture**, while the **UNT Dallas Graduate School** coordinates master’s degrees, graduate certifications, and federal/state financial aid (**FAFSA** and **TASFA**).\n\n- **Fee structure:** UNT Dallas charges **no upfront application fee** (no fee waiver is needed for review). Admitted students who enroll are billed a one-time, non-waivable **USD 100 enrollment fee** during their first semester (financial aid may be applied toward it).\n- **Test-Optional & GED pathways:** Submitting **SAT (code 5999)** or **ACT (code 6366)** scores is optional for admission, though scores are encouraged for **Texas Success Initiative (TSI)** and academic placement. Official **GED** certificates and scores are accepted in lieu of a high school transcript (applicants aged 22 and under meet freshman criteria; those five or more years beyond high school or GED with no prior college may use the Adult Admission Program).\n- **Published freshman deadlines & international transcripts:** Published **Spring 2026** final deadline is **January 5, 2026**; published **Fall 2026** dates require admission by **December 1** for priority scholarship consideration, **May 1** for final scholarship consideration, and **August 10, 2026** final application. Electronic transcripts are accepted via Parchment, E-Script, National Student Clearinghouse, Scoir, or GreenLight to **admissions@untdallas.edu**; transcripts from international colleges or universities require translation and course-by-course authentication with U.S. GPA conversion and diploma conferral by a recognized U.S. evaluation company.\n\nThis guide provides general educational guidance, not financial aid or visa advice — confirm active academic-year dates, tuition, and College of Law admissions directly on untdallas.edu.',
        sourceUrls: [
          'https://www.untdallas.edu/admissions/index.php',
          'https://www.untdallas.edu/admissions/freshman/index.php',
          'https://www.untdallas.edu/gradschool/index.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does UNT Dallas charge an upfront undergraduate application fee?',
        answerEn:
          'No. UNT Dallas charges no upfront application fee to review an ApplyTexas or MyTexasFuture application; admitted students who decide to enroll are instead billed a one-time, non-waivable USD 100 enrollment fee during their first semester.',
        sourceUrls: ['https://www.untdallas.edu/admissions/freshman/index.php'],
      },
      {
        questionEn: 'Are SAT, ACT, or GED scores accepted at UNT Dallas?',
        answerEn:
          'UNT Dallas is Test Optional for SAT (5999) and ACT (6366) admission review — though scores are encouraged for TSI placement — and accepts official GED certificates and scores in lieu of a high school transcript.',
        sourceUrls: ['https://www.untdallas.edu/admissions/freshman/index.php'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ged'],
    relatedCollegeSlugs: ['university-of-north-texas-at-dallas'],
    relatedGuideSlugs: [
      'ut-southwestern-medical-center-admission-guide',
      'dallas-college-admission-guide',
    ],
    sources: [
      { label: 'UNT Dallas — About Us (2010 Founding & 264-Acre Campus)', url: 'https://www.untdallas.edu/about-us/index.php' },
      { label: 'UNT Dallas — Academics Overview', url: 'https://www.untdallas.edu/academics/index.php' },
      { label: 'UNT Dallas — Academic Programs Directory (Four Colleges)', url: 'https://www.untdallas.edu/academics/programs.php' },
      { label: 'UNT Dallas — Undergraduate Admissions Overview', url: 'https://www.untdallas.edu/admissions/index.php' },
      { label: 'UNT Dallas — Freshman Admissions (ApplyTexas, Test-Optional, GED & USD 100 Fee)', url: 'https://www.untdallas.edu/admissions/freshman/index.php' },
      { label: 'UNT Dallas — Graduate School & Financial Aid (FAFSA/TASFA)', url: 'https://www.untdallas.edu/gradschool/index.php' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['UNT Dallas admission guide', 'University of North Texas at Dallas ApplyTexas test optional'],
  },

  // ── 6. Dallas College — Dallas, Texas, USA ────────────────────────────────
  {
    slug: 'dallas-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Dallas College Admission Guide: 7 Campuses, Degrees & F-1 Dates',
    descriptionEn:
      'Dallas College admissions: 7 campuses, 300+ degrees & certificates, USD 99/credit bachelor’s degrees, free application & F-1 visa windows.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campuses & scale', value: '7 Dallas campuses (since 1965; united 2020); 100k+ students; 3,200+ faculty' },
      { label: 'Degrees & tuition', value: '300+ degrees & certificates; bachelor’s at USD 99/credit; 300+ scholarships' },
      { label: 'Application rule', value: 'Free Dallas College Application (mandatory for international & dual-credit students)' },
      { label: 'F-1 visa windows', value: 'Fall Apr 1–Jun 1 (Tr Jul 1); Spring Sep 1–Oct 1 (Tr Dec 1); Summer Feb 1–Mar 1' },
    ],
    sections: [
      {
        headingEn: 'Seven united campuses, 300+ degrees and certificates, and USD 99/credit bachelor’s options',
        bodyEn:
          'Serving Dallas County since **1965** and uniting its seven independently accredited colleges (**Brookhaven**, **Cedar Valley**, **Eastfield**, **El Centro**, **Mountain View**, **North Lake**, and **Richland**) under a single institution in **2020**, **Dallas College** enrols **100,000+ credit and continuing education students** taught by **3,200+ full-time and adjunct faculty**.\n\n- **Academic & workforce range:** More than **300 academic and technical degrees and certificates** and **100+ career training programmes** spanning Guided Pathways transfer degrees, certificates, online/hybrid credentials, Credit for Prior Learning, Dual Credit, Honors Programs, **ESL/ESOL**, and **GED/HSE** preparation (WorkReadyU).\n- **Bachelor’s degrees:** Industry-partner **bachelor’s degree programmes** are offered in online, hybrid, and in-person formats at published tuition of **USD 99 per credit hour**, supported by **300+ scholarships**.',
        sourceUrls: [
          'https://www.dallascollege.edu/about/',
          'https://www.dallascollege.edu/classes-degrees/',
        ],
      },
      {
        headingEn: 'Free admission workflow, required documents, and F-1 international deadlines',
        bodyEn:
          'Applying to Dallas College is **free** across new credit, transfer, dual-credit, international, returning, visiting, and continuing-education tracks.\n\n- **Application platform rule:** All credit-seeking students may use the preferred **Dallas College Application**; domestic credit students applying to multiple Texas colleges may alternatively use **ApplyTexas**, but **international and dual-credit students cannot use ApplyTexas and must submit the Dallas College Application**.\n- **Required enrollment documents:** After receiving the welcome student ID email (typically 24–48 hours), students submit: (1) final official high school and/or college transcripts sent directly from the issuing institution (preferred electronically or via **StudentTranscripts@DallasCollege.edu** — transcripts from personal emails are not accepted), (2) **TSI assessment** or official **ACT, SAT, TAKS, or STAAR** scores, and (3) proof of **meningitis vaccination** if younger than age **22**.\n- **F-1 international deadlines & DSO support:** Dallas College serves students from over **100 countries** with a **Designated School Official (DSO)** available on each campus (**International@DallasCollege.edu**). Published **F-1 admission periods**: **Fall** **April 1–June 1** (F-1 transfer **April 1–July 1**), **Spring** **September 1–October 1** (transfer **September 1–December 1**), and **Summer** **February 1–March 1** (transfer **February 1–April 1**).\n\nThis guide provides general educational guidance, not U.S. F-1 immigration or financial aid advice — verify current residency tuition brackets, TSI rules, and SEVIS forms directly on dallascollege.edu.',
        sourceUrls: [
          'https://www.dallascollege.edu/admissions/',
          'https://www.dallascollege.edu/admissions/application/',
          'https://www.dallascollege.edu/admissions/international/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international or dual-credit applicants apply to Dallas College through ApplyTexas?',
        answerEn:
          'No. Dallas College states that international and dual-credit students cannot apply using ApplyTexas and must submit the free Dallas College Application directly on dallascollege.edu.',
        sourceUrls: ['https://www.dallascollege.edu/admissions/application/'],
      },
      {
        questionEn: 'What are Dallas College’s published F-1 international admission deadlines?',
        answerEn:
          'New F-1 applicants have published windows of April 1–June 1 for Fall, September 1–October 1 for Spring, and February 1–March 1 for Summer; U.S. F-1 transfer deadlines extend to July 1 (Fall), December 1 (Spring), and April 1 (Summer).',
        sourceUrls: ['https://www.dallascollege.edu/admissions/international/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['dallas-college'],
    relatedGuideSlugs: [
      'ut-southwestern-medical-center-admission-guide',
      'university-of-north-texas-at-dallas-admission-guide',
    ],
    sources: [
      { label: 'Dallas College — About (1965 Founding, 2020 Consolidation & 7 Campuses)', url: 'https://www.dallascollege.edu/about/' },
      { label: 'Dallas College — Classes, Certificates & USD 99/Credit Bachelor’s Degrees', url: 'https://www.dallascollege.edu/classes-degrees/' },
      { label: 'Dallas College — Admissions Hub & Transcript Submission Rules', url: 'https://www.dallascollege.edu/admissions/' },
      { label: 'Dallas College — Apply for Admission (Application Channels, SAT/ACT/TSI & Meningitis)', url: 'https://www.dallascollege.edu/admissions/application/' },
      { label: 'Dallas College — International Student Admissions & F-1 Deadlines', url: 'https://www.dallascollege.edu/admissions/international/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Dallas College admission guide', 'Dallas College F-1 deadlines USD 99 credit'],
  },

  // ── 7. Technische Universität Dresden — Dresden, Germany ──────────────────
  {
    slug: 'tu-dresden-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'TU Dresden Admission Guide: 17 Faculties, SINS & Deadlines',
    descriptionEn:
      'Technische Universität Dresden admissions: 5 departments, 17 faculties, University of Excellence, SINS NC checks, SCS advising & PhD windows.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & status', value: 'Dresden, Saxony, Germany (founded 1828; University of Excellence since 2012)' },
      { label: 'Academic structure', value: '5 departments & 17 faculties (STEM, engineering, medicine, humanities & social sciences)' },
      { label: 'Degree catalogue', value: 'Study Information System (SINS): Bachelor, Diplom, Staatsexamen, Master & PhD' },
      { label: 'Doctoral windows', value: 'Winter: 1 June–15 September; Summer: 1 December–15 March (SCS first contact)' },
    ],
    sections: [
      {
        headingEn: 'Five departments, 17 faculties, and the DRESDEN-concept research ecosystem',
        bodyEn:
          'Founded in **1828** as Technische Bildungsanstalt Dresden and designated one of Germany’s **Universities of Excellence** since **2012**, **Technische Universität Dresden (TUD)** unites **5 departments and 17 faculties** covering natural sciences, engineering, humanities, social sciences, and the **Faculty of Medicine**.\n\n- **Research priorities:** TUD anchors the **DRESDEN-concept Science and Innovation Campus** uniting university and non-university research partners around Life and Health Care, Advanced Materials, and Microelectronics/Information Sciences/AI across STEM, medicine, social sciences, and humanities.\n- **Degree formats:** First-degree undergraduate tracks (**Bachelor**, **Diplom**, and **Staatsexamen**), postgraduate programmes (**Master** and **Aufbaustudium**), and **PhD** doctoral tracks are catalogued centrally in TUD’s **Study Information System (SINS)**.',
        sourceUrls: [
          'https://tu-dresden.de/tu-dresden/profil?set_language=en',
          'https://tu-dresden.de/tu-dresden/organisation?set_language=en',
          'https://tu-dresden.de/studium/vor-dem-studium/bewerbung/studienvoraussetzungen?set_language=en',
          'https://tu-dresden.de/studium/vor-dem-studium/bewerbung/bewerbungsfristen?set_language=en',
        ],
      },
      {
        headingEn: 'SINS eligibility checks, Numerus Clausus (NC), doctoral windows, and ServiceCenterStudies',
        bodyEn:
          'Because admission procedures, language proofs, and deadlines vary by degree and applicant origin, TUD instructs every prospective student to verify programme-specific rules inside the **Study Information System (SINS)** before starting an online application.\n\n- **Start semesters & Numerus Clausus (NC):** Most first-semester degree entries start in the **Winter semester**, with only a limited subset open for **Summer semester** first-semester entry. SINS specifies whether a degree has restricted admission (**Numerus Clausus / NC**), past-year NC grade thresholds, or preliminary academic aptitude tests, alongside separate deadlines for German and international applicants.\n- **Published doctoral application periods:** Doctoral studies applications open **1 June to 15 September** for Winter semester entry and **1 December to 15 March** for Summer semester entry.\n- **Applicant support offices:** First contact for application questions runs through **ServiceCenterStudies (SCS)** at **Fritz-Foerster-Bau, Mommsenstr. 6, 01069 Dresden**, which coordinates with the **Admissions Office**, the **International Office** (Akademisches Auslandsamt), and the **Faculty of Medicine** branch office (Fiedlerstr. 27; IHI Zittau applicants contact Zittau directly).\n\nThis guide provides general educational guidance, not German visa or statutory admissions advice — confirm active SINS deadlines, NC cutoffs, and German residence rules directly on tu-dresden.de.',
        sourceUrls: [
          'https://tu-dresden.de/studium/vor-dem-studium/bewerbung?set_language=en',
          'https://tu-dresden.de/studium/vor-dem-studium/bewerbung/studienvoraussetzungen?set_language=en',
          'https://tu-dresden.de/studium/vor-dem-studium/bewerbung/bewerbungsfristen?set_language=en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where do applicants check TU Dresden degree requirements and Numerus Clausus (NC) limits?',
        answerEn:
          'TU Dresden publishes entry rules, start semesters, restricted-admission (NC) status, and aptitude-test requirements for every Bachelor, Diplom, Staatsexamen, Master, and PhD programme in its Study Information System (SINS).',
        sourceUrls: [
          'https://tu-dresden.de/studium/vor-dem-studium/bewerbung?set_language=en',
          'https://tu-dresden.de/studium/vor-dem-studium/bewerbung/studienvoraussetzungen?set_language=en',
          'https://tu-dresden.de/studium/vor-dem-studium/bewerbung/bewerbungsfristen?set_language=en',
        ],
      },
      {
        questionEn: 'What are TU Dresden’s published doctoral application windows?',
        answerEn:
          'TU Dresden lists doctoral studies application periods of 1 June to 15 September for a Winter semester start and 1 December to 15 March for a Summer semester start.',
        sourceUrls: ['https://tu-dresden.de/studium/vor-dem-studium/bewerbung/bewerbungsfristen?set_language=en'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['tu-dresden'],
    relatedGuideSlugs: [
      'htw-dresden-admission-guide',
      'hfm-dresden-admission-guide',
    ],
    sources: [
      { label: 'TU Dresden — Profile (1828 Founding, Excellence & DRESDEN-concept)', url: 'https://tu-dresden.de/tu-dresden/profil?set_language=en' },
      { label: 'TU Dresden — Organization (5 Departments & 17 Faculties)', url: 'https://tu-dresden.de/tu-dresden/organisation?set_language=en' },
      { label: 'TU Dresden — Application Overview & Numerus Clausus', url: 'https://tu-dresden.de/studium/vor-dem-studium/bewerbung?set_language=en' },
      { label: 'TU Dresden — Entry Requirements, SINS & ServiceCenterStudies', url: 'https://tu-dresden.de/studium/vor-dem-studium/bewerbung/studienvoraussetzungen?set_language=en' },
      { label: 'TU Dresden — Application Deadlines, Doctoral Windows & Offices', url: 'https://tu-dresden.de/studium/vor-dem-studium/bewerbung/bewerbungsfristen?set_language=en' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['TU Dresden admission guide', 'Technische Universität Dresden SINS NC deadlines'],
  },

  // ── 8. HTW Dresden — Dresden, Germany ─────────────────────────────────────
  {
    slug: 'htw-dresden-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'HTW Dresden Admission Guide: 8 Faculties, Degrees & Intakes',
    descriptionEn:
      'HTW Dresden admissions: 8 applied-sciences faculties, Bachelor/Diplom (FH)/Master formats, German/English tracks, Winter/Summer intakes & partners.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus location', value: 'Friedrich-List-Platz 1, 01069 Dresden, Germany' },
      { label: 'Eight faculties', value: 'Civil, Electrical & Mechanical Engg, Design, Informatics/Math, Spatial, Agri/Env/Chem, Business' },
      { label: 'Degree & language mix', value: 'Bachelor, Diplom (FH) & Master; full/part-time, correspondence, double degree; German/English/mixed' },
      { label: 'Global network', value: '160 partner universities in 50 countries; 103 Erasmus+ agreements across 19 European countries' },
    ],
    sections: [
      {
        headingEn: 'Eight applied-sciences faculties, degree types, and teaching languages',
        bodyEn:
          'Headquartered at **Friedrich-List-Platz 1, 01069 Dresden**, **Hochschule für Technik und Wirtschaft Dresden (HTW Dresden)** organizes its applied teaching and research across **eight faculties**:\n\n- **Engineering, Design & Computing:** **Civil Engineering**, **Electrical Engineering**, **Mechanical Engineering**, **Design**, and **Informatics / Mathematics**.\n- **Environment, Geomatics & Business:** **Agriculture/Environment/Chemistry**, **Spatial Information**, and **Business Administration**.\n- **Formats & languages:** The HTW Dresden study programme catalogue spans **Bachelor**, **Diplom (FH)**, and **Master** qualifications across **full-time**, **part-time**, **correspondence**, and **double-degree** formats delivered in **German**, **English**, or **mixed languages** (with NC admission restriction status flagged per programme).',
        sourceUrls: [
          'https://www.htw-dresden.de/en/university',
          'https://www.htw-dresden.de/en/university/faculties',
          'https://www.htw-dresden.de/en/studies/before-the-study/study-programmes',
        ],
      },
      {
        headingEn: 'Winter and Summer intake structure, applicant channels, and international partnerships',
        bodyEn:
          'HTW Dresden divides admission intake timing by degree stage and separates domestic from international entrance credentials.\n\n- **Intake schedule:** **Winter semester** entry covers **Bachelor’s**, **Diplom (FH)**, higher subject semester transfers, and selected **Master’s** programmes; **Summer semester** entry covers higher subject semester transfers and selected **Master’s** programmes.\n- **Applicant channels:** Distinct workflows are maintained for **German applicants and educational residents (Bildungsinländer)** versus **international prospective students** holding foreign higher education entrance qualifications, alongside guest-student admission and doctoral procedures.\n- **International exchange scale:** HTW Dresden partners with **160 universities across 50 countries** and maintains **103 Erasmus+ agreements** spanning **19 European countries**.\n\nThis guide provides general educational guidance, not German visa or admissions advice — confirm active semester deadlines, NC lists, and language requirements directly on htw-dresden.de.',
        sourceUrls: [
          'https://www.htw-dresden.de/en/studies/before-the-study/application-and-admission',
          'https://www.htw-dresden.de/en/international/international-profile/zahlen-und-fakten',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which degree types and teaching languages does HTW Dresden offer?',
        answerEn:
          'HTW Dresden’s programme catalogue lists Bachelor, Diplom (FH), and Master degrees across full-time, part-time, correspondence, and double-degree formats taught in German, English, or mixed languages.',
        sourceUrls: ['https://www.htw-dresden.de/en/studies/before-the-study/study-programmes'],
      },
      {
        questionEn: 'When can new Bachelor’s and Master’s students start at HTW Dresden?',
        answerEn:
          'Bachelor’s and Diplom (FH) programmes start in the Winter semester (alongside selected Master’s and higher-semester transfers), while the Summer semester admits higher subject semesters and selected Master’s programmes.',
        sourceUrls: ['https://www.htw-dresden.de/en/studies/before-the-study/application-and-admission'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['htw-dresden'],
    relatedGuideSlugs: [
      'tu-dresden-admission-guide',
      'hfm-dresden-admission-guide',
    ],
    sources: [
      { label: 'HTW Dresden — University Overview', url: 'https://www.htw-dresden.de/en/university' },
      { label: 'HTW Dresden — Eight Faculties Directory', url: 'https://www.htw-dresden.de/en/university/faculties' },
      { label: 'HTW Dresden — Study Programmes Catalogue', url: 'https://www.htw-dresden.de/en/studies/before-the-study/study-programmes' },
      { label: 'HTW Dresden — Application and Admission', url: 'https://www.htw-dresden.de/en/studies/before-the-study/application-and-admission' },
      { label: 'HTW Dresden — International Profile Facts & Figures', url: 'https://www.htw-dresden.de/en/international/international-profile/zahlen-und-fakten' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['HTW Dresden admission guide', 'Dresden University of Applied Sciences faculties'],
  },

  // ── 9. Carl Maria von Weber College of Music Dresden — Dresden, Germany ───
  {
    slug: 'hfm-dresden-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'HfM Dresden Admission Guide: Auditions, 2027/28 Dates & Aid',
    descriptionEn:
      'Carl Maria von Weber College of Music Dresden admissions: Winter 2027/28 window (Mar 1–31, 2027), auditions, non-EU tuition rules & scholarships.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & facilities', value: 'Central Dresden; concert halls, recording studio, Hybrid Music Lab & Voice Research' },
      { label: 'Degree portfolio', value: '2 faculties: Bachelor, Master, Meisterklasse, State Exam teaching & Doctorate/Habilitation' },
      { label: 'Winter 2027/28 dates', value: 'Apply 1–31 March 2027; entrance exams 31 May–11 June 2027; no age limit' },
      { label: 'Fees & scholarships', value: 'Processing + semester fee; non-EU tuition may apply; partial non-EU & national grants' },
    ],
    sections: [
      {
        headingEn: 'Two music faculties, Meisterklasse, State Exam teaching, and research institutes',
        bodyEn:
          'Located in central Dresden between Neustadt and Altstadt, **Hochschule für Musik Carl Maria von Weber Dresden (HfM Dresden)** pairs historic and modern conservatory facilities — concert halls, ensemble rooms, rehearsal stages, a recording studio, library, **Hybrid Music Lab**, and **Studio for Voice Research**.\n\n- **Degree tracks across two faculties:** **Bachelor’s** and **Master’s** degrees in performance and music education, the postgraduate **Meisterklasse** artistic qualification, **State Examination** music teacher training (**Gymnasium/Oberschule** and **Grundschule**), plus **Doctorate and Habilitation** research tracks.\n- **Disciplines & research units:** Study areas span Bowed Strings, Wind Instruments, Timpani/Percussion, Piano, Guitar, Harp, Vocal Studies, Composition, Conducting/Correpetition, Jazz/Rock/Pop, Music Theory, New Music, and Rhythmics/Elementary Music Pedagogy, supported by institutes for Musicology, Musicians’ Medicine, Music Pedagogy, Music Theory, New Music, and Ensemble/Orchestra Development.',
        sourceUrls: [
          'https://www.hfmdd.de/en/university',
          'https://www.hfmdd.de/en/university/campus',
          'https://www.hfmdd.de/en/study',
        ],
      },
      {
        headingEn: 'Winter 2027/28 entrance examination schedule, fee rules, and scholarship options',
        bodyEn:
          'Admission is based on programme-specific artistic and music-theory/aural-training entrance examinations, with **no age limit** across all courses of study.\n\n- **Published Winter Semester 2027/28 dates:** Applications open **1 March to 31 March 2027**, and **entrance examinations** take place **31 May to 11 June 2027**. **Bachelor’s** and **State Examination** programmes may only be started in the **Winter semester**.\n- **Processing, semester & tuition fees:** All applicants pay a processing fee, and enrolled students pay a mandatory semester fee each term (including the semester ticket). Under section 5 fee regulations, tuition fees may apply to **non-EU citizens** who did not earn their higher education entrance qualification in Germany or hold a permanent residence permit, as well as to second-degree programmes.\n- **Financing & scholarships:** Published options include HfM Dresden’s **partial non-EU tuition scholarship**, **Deutschlandstipendium**, **Studienstiftung des deutschen Volkes**, **Ad Infinitum Foundation**, **Hans-Böckler-Stiftung** (15 annual Böckler arts/music scholarships for first- and second-year first-degree artistic students, with separate 1 February and 1 August tracks for teacher-training, pedagogical/therapeutic, and Master’s programmes), **Oscar und Vera Ritter-Stiftung**, and **BAföG**.\n\nThis guide provides general educational guidance, not German residence-permit or financial aid advice — confirm repertoire sheets, section 5 fee rules, and scholarship dates directly on hfmdd.de.',
        sourceUrls: [
          'https://www.hfmdd.de/en/study/application',
          'https://www.hfmdd.de/en/study/scholarships-financing-studies',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When are HfM Dresden’s Winter Semester 2027/28 application and audition dates?',
        answerEn:
          'HfM Dresden publishes a Winter Semester 2027/28 application window of 1 March to 31 March 2027, with entrance examinations held from 31 May to 11 June 2027; Bachelor’s and State Examination tracks start in Winter only.',
        sourceUrls: ['https://www.hfmdd.de/en/study/application'],
      },
      {
        questionEn: 'Do non-EU students pay tuition fees at HfM Dresden?',
        answerEn:
          'Tuition fees may be charged to non-EU citizens who did not earn their higher education entrance qualification in Germany or hold a permanent residence permit (as well as for second degrees); HfM Dresden also lists a partial non-EU tuition scholarship.',
        sourceUrls: [
          'https://www.hfmdd.de/en/study/application',
          'https://www.hfmdd.de/en/study/scholarships-financing-studies',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['hfm-dresden'],
    relatedGuideSlugs: [
      'tu-dresden-admission-guide',
      'htw-dresden-admission-guide',
    ],
    sources: [
      { label: 'HfM Dresden — University Portrait', url: 'https://www.hfmdd.de/en/university' },
      { label: 'HfM Dresden — Campus Facilities & Research Institutes', url: 'https://www.hfmdd.de/en/university/campus' },
      { label: 'HfM Dresden — Study Programmes Overview', url: 'https://www.hfmdd.de/en/study' },
      { label: 'HfM Dresden — Application, Entrance Exams (2027/28) & Fees', url: 'https://www.hfmdd.de/en/study/application' },
      { label: 'HfM Dresden — Scholarships & Student Financing', url: 'https://www.hfmdd.de/en/study/scholarships-financing-studies' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['HfM Dresden admission guide', 'Carl Maria von Weber College of Music auditions'],
  },

  // ── 10. Inha University — Incheon, South Korea ────────────────────────────
  {
    slug: 'inha-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Inha University Admission Guide: 14 Colleges, Intakes & GKS',
    descriptionEn:
      'Inha University (Incheon, South Korea) admissions: 14 colleges, 85 Master’s & 77 Ph.D. tracks, Spring/Fall document screening & GKS designation.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & founding', value: '100 Inha-ro, Michuhol-gu, Incheon 22212 (opened April 24, 1954)' },
      { label: 'Undergraduate scope', value: '14 colleges & schools spanning engineering, AI, bio, medicine, business & humanities' },
      { label: 'Graduate scale', value: 'Graduate School (est. 1958): 85 Master’s & 77 Ph.D. tracks + 11 specialized grad schools' },
      { label: 'International UG dates', value: 'Document screening: Spring (Mar) mid-Oct–early Nov; Fall (Sep) mid-Apr–mid-May' },
    ],
    sections: [
      {
        headingEn: 'Fourteen undergraduate colleges, 162 graduate tracks, and research institutes in Incheon',
        bodyEn:
          'Opened on **April 24, 1954** (with its Graduate School established in **1958**) at **100 Inha-ro, Michuhol-gu, Incheon**, **Inha University** is a comprehensive private research university organized across **14 undergraduate colleges and schools** and a wide research-institute network.\n\n- **Undergraduate colleges:** Frontier College of Creative Studies, **Engineering** (Mechanical, Aerospace, Naval Architecture & Ocean, Industrial, Chemical, Polymer, Materials, Civil, Environmental, Geoinformatic, Architectural, Electrical & Electronic, Semiconductor Systems, Secondary Battery Convergence, Future Vehicle), **Natural Sciences**, **Business Administration**, **Education**, **Social Sciences**, **Humanities**, **Medicine**, **School of Nursing**, **Future Convergence**, **Arts & Sports**, **International Studies**, **AI Convergence**, and **Bio-Innovation**.\n- **Graduate & professional schools:** The General Graduate School spans **85 Master’s** and **77 Doctoral** programmes, joined by **11** specialized and professional graduate schools (**Engineering**, **Business Administration**, **Education**, **Policy Science (GSPS)**, **Counseling Psychology**, **Public Health**, **Law School**, **Medical School**, **Logistics**, **Manufacturing Innovation School**, and **Graduate School of IT and Telecommunications**), alongside research centers across aerospace, semiconductors, clean technology, marine engineering, and AI.',
        sourceUrls: [
          'https://eng.inha.ac.kr/eng/3762/subview.do',
          'https://eng.inha.ac.kr/eng/3772/subview.do',
          'https://eng.inha.ac.kr/eng/3588/subview.do',
          'https://eng.inha.ac.kr/eng/3606/subview.do',
          'https://eng.inha.ac.kr/eng/3714/subview.do',
        ],
      },
      {
        headingEn: 'International undergraduate document screening, graduate entry, and GKS status',
        bodyEn:
          'Inha University operates two main annual intakes for international applicants alongside domestic South Korean admissions.\n\n- **International undergraduate windows:** Applications for **March (Spring semester)** entry typically open **mid-October to early November** of the preceding year; applications for **September (Fall semester)** entry run **mid-April to mid-May**.\n- **Review method & core documents:** Undergraduate international selection is conducted via **document screening** of the online application form, high school diploma, foreign language proficiency certificate, cover letter, study plan, recommendation letter, bank account certificate, and passport copy.\n- **Graduate & scholarship designation:** Inha Graduate School is a designated university for the **Korean Government Scholarship Program (GKS)** for international graduate students; individual professional graduate schools maintain dedicated admission offices.\n\nThis guide provides general educational guidance, not South Korean visa or scholarship advice — confirm active International Center timelines, language thresholds, and tuition directly on inha.ac.kr.',
        sourceUrls: [
          'https://eng.inha.ac.kr/eng/3713/subview.do',
          'https://eng.inha.ac.kr/eng/3714/subview.do',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When do international undergraduate applications open at Inha University?',
        answerEn:
          'Inha University publishes international undergraduate application periods of mid-October to early November (prior year) for March (Spring) entry and mid-April to mid-May for September (Fall) entry, reviewed via document screening.',
        sourceUrls: ['https://eng.inha.ac.kr/eng/3713/subview.do'],
      },
      {
        questionEn: 'How many graduate degree tracks does Inha University offer and is it GKS-designated?',
        answerEn:
          'Inha Graduate School offers 85 Master’s and 77 Doctoral programmes alongside professional schools (including Law, Medicine, Engineering, Business, Public Health, and Logistics) and is a designated Korean Government Scholarship Program university.',
        sourceUrls: ['https://eng.inha.ac.kr/eng/3714/subview.do'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['inha-university'],
    relatedGuideSlugs: [
      'suny-korea-admission-guide',
      'ghent-university-global-campus-admission-guide',
    ],
    sources: [
      { label: 'Inha University — Foundation Ideals & 1954 Profile', url: 'https://eng.inha.ac.kr/eng/3762/subview.do' },
      { label: 'Inha University — Institutional History (1954 & 1958 Milestones)', url: 'https://eng.inha.ac.kr/eng/3772/subview.do' },
      { label: 'Inha University — 14 Undergraduate Colleges & Departments', url: 'https://eng.inha.ac.kr/eng/3588/subview.do' },
      { label: 'Inha University — Research Institutes Overview', url: 'https://eng.inha.ac.kr/eng/3606/subview.do' },
      { label: 'Inha University — International Undergraduate Admissions', url: 'https://eng.inha.ac.kr/eng/3713/subview.do' },
      { label: 'Inha University — Graduate School & GKS Overview', url: 'https://eng.inha.ac.kr/eng/3714/subview.do' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Inha University admission guide', 'Inha University Incheon international GKS'],
  },

  // ── 11. SUNY Korea — Incheon, South Korea ─────────────────────────────────
  {
    slug: 'suny-korea-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'SUNY Korea Admission Guide: SBU, FIT, 2027 Dates & D-2 Visa',
    descriptionEn:
      'SUNY Korea (Incheon) admissions: Stony Brook STEM/business & FIT fashion AAS tracks, Spring/Fall 2027 deadlines, grad GPA/GRE rules & D-2 visa steps.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus location', value: '119-2 Songdo Munhwa-ro, Yeonsu-gu, Incheon 21985 (SUNY extended campus)' },
      { label: 'Academic partners', value: 'Stony Brook University (6 UG majors, MS/PhD) & FIT (2-yr Fashion AAS degrees)' },
      { label: '2027 UG & Grad dates', value: 'SBU UG Fall 2027 Priorities Dec 16 / Mar 18 / Jun 24; Grad Dec 1 & Jun 1' },
      { label: 'Grad checklist & visa', value: 'Min 3.00/4.00 GPA; USD 100 / KRW 120,000 fee; program GRE rules; D-2 visa + RC' },
    ],
    sections: [
      {
        headingEn: 'Stony Brook University Korea and Fashion Institute of Technology (FIT) Korea programmes',
        bodyEn:
          'Operating at **119-2 Songdo Munhwa-ro, Yeonsu-gu, Incheon** under the **State University of New York (SUNY)** system, **SUNY Korea** delivers full-degree programmes from two SUNY institutions:\n\n- **Stony Brook University (SBU), Korea:** Six undergraduate majors — **Applied Mathematics and Statistics**, **Business Management**, **Computer Science**, **Electrical Engineering**, **Mechanical Engineering**, and **Technological Systems Management** (with double-major, minor, and accelerated engineering master’s paths) — plus graduate STEM programmes in **Applied Mathematics and Statistics** (MS/PhD), **Computer Science** (MS/PhD), **Data Science** (MS), **Electrical Engineering** (MS), **Mechanical Engineering** (MS/PhD), and **Technology, AI, and Society** (MS/PhD).\n- **Fashion Institute of Technology (FIT), Korea:** Two-year **Associate in Applied Science (AAS)** degrees in **Fashion Business Management** and **Fashion Design**; FIT Korea graduates are eligible to apply to FIT’s bachelor’s degree programmes in New York City.',
        sourceUrls: [
          'https://www.sunykorea.ac.kr/en/html/sub01/0101.html',
          'https://www.sunykorea.ac.kr/en/html/sub03/030101.html',
          'https://www.sunykorea.ac.kr/adm/html/sub02/0201.html',
          'https://www.sunykorea.ac.kr/adm/html/sub03/030301.html',
        ],
      },
      {
        headingEn: 'Published 2027 deadlines, graduate GRE/GPA rules, and D-2 student visa procedures',
        bodyEn:
          'Applications are submitted electronically through the SUNY Korea admissions portals (**admission@sunykorea.ac.kr** for undergraduate and **gradadmission@sunykorea.ac.kr** for graduate).\n\n- **Published 2027 Stony Brook Korea deadlines:** **Spring 2027 UG** opens **August 3, 2026** (Priority 1 **September 28, 2026**, Priority 2 **December 16, 2026**, Priority 3 **January 20, 2027**); **Fall 2027 UG** opens **October 19, 2026** (Priority 1 **December 16, 2026**, Priority 2 **March 18, 2027**, Priority 3 **June 24, 2027**). Graduate deadlines are **December 1, 2026** (Spring 2027) and **June 1, 2027** (Fall 2027).\n- **Graduate checklist, English & GRE policy:** Applicants need a minimum **3.00/4.00 cumulative GPA**, an application fee of **USD 100 or KRW 120,000**, a personal statement, three online recommendation letters, official transcripts showing degree conferral, and English proficiency scores unless exempt as U.S. citizens/permanent residents or holders of prior English-medium degrees/TA roles (**TOEFL iBT** code **7499**: **90** doctoral / **80** master’s pre-1/21/2026 or **5** doctoral / **4.5** master’s post-1/21/2026; **IELTS** **6.5** overall; or Gateway English Test **495**). **GRE** is required for **Computer Science MS** (not required for U.S. citizens or permanent residents) and **Mechanical Engineering MS/PhD** (optional for U.S. college/university graduates), waived for Fall 2026 in Applied Mathematics and Data Science, and not required for Technology, AI, and Society.\n- **D-2 Student Visa & Residence Card:** Non-Korean nationals without a qualifying residence visa obtain a **D-2 Student Visa** (supported by SUNY Korea’s Certificate of Admission and Business Registration Certificate). The grant notice is valid **90 days** for entry (permitted from **30 days** before semester start), and students must apply for a **Residence Card (RC)** within **90 days** of arrival (typical processing roughly **8 weeks**).\n\nThis guide provides general educational guidance, not South Korean immigration or visa advice — confirm current FIT/SBU dates, tuition, and D-2 rules directly on sunykorea.ac.kr.',
        sourceUrls: [
          'https://www.sunykorea.ac.kr/adm/html/sub04/040101.html',
          'https://www.sunykorea.ac.kr/adm/html/sub03/030301.html',
          'https://www.sunykorea.ac.kr/en/html/sub04/04020202.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which graduate programmes at SUNY Korea require the GRE?',
        answerEn:
          'SUNY Korea requires the GRE for Computer Science MS (except U.S. citizens/permanent residents) and Mechanical Engineering MS/PhD (optional for U.S. college graduates); GRE was waived for Fall 2026 in Applied Mathematics and Statistics and Data Science, and is not required for Technology, AI, and Society.',
        sourceUrls: ['https://www.sunykorea.ac.kr/adm/html/sub03/030301.html'],
      },
      {
        questionEn: 'What are the arrival and Residence Card rules for SUNY Korea’s D-2 student visa?',
        answerEn:
          'A D-2 visa grant notice is valid for 90 days (students may enter Korea starting 30 days before the semester begins), and international students must apply for their Residence Card within 90 days of arrival, with processing taking roughly 8 weeks.',
        sourceUrls: ['https://www.sunykorea.ac.kr/en/html/sub04/04020202.html'],
      },
    ],
    relatedExamSlugs: ['gre', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['suny-korea'],
    relatedGuideSlugs: [
      'inha-university-admission-guide',
      'ghent-university-global-campus-admission-guide',
    ],
    sources: [
      { label: 'SUNY Korea — About SUNY System', url: 'https://www.sunykorea.ac.kr/en/html/sub01/0101.html' },
      { label: 'SUNY Korea — Majors, Minors & Graduate Programmes', url: 'https://www.sunykorea.ac.kr/en/html/sub03/030101.html' },
      { label: 'SUNY Korea — Undergraduate Academics (SBU Korea & FIT Korea)', url: 'https://www.sunykorea.ac.kr/adm/html/sub02/0201.html' },
      { label: 'SUNY Korea — Spring & Fall 2027 Application Deadlines', url: 'https://www.sunykorea.ac.kr/adm/html/sub04/040101.html' },
      { label: 'SUNY Korea — Graduate Admission Requirements, Fees & GRE Policy', url: 'https://www.sunykorea.ac.kr/adm/html/sub03/030301.html' },
      { label: 'SUNY Korea — Student Visa (D-2) & Residence Card Guidance', url: 'https://www.sunykorea.ac.kr/en/html/sub04/04020202.html' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['SUNY Korea admission guide', 'Stony Brook Korea FIT deadlines GRE D-2 visa'],
  },

  // ── 12. Ghent University Global Campus — Incheon, South Korea ─────────────
  {
    slug: 'ghent-university-global-campus-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Ghent University Global Campus Admission Guide: B.Sc. & Fees',
    descriptionEn:
      'Ghent University Global Campus (Incheon) admissions: 3 dual-accredited 240-ECTS B.Sc. degrees, BA1-March entry, KRW 300,000/credit tuition & refunds.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & status', value: '119-5 Songdomunhwa-ro, Yeonsu-gu, Incheon 21985 (branch of Universiteit Gent, Belgium)' },
      { label: 'Three B.Sc. degrees', value: '240-ECTS Environmental Technology, Food Technology & Molecular Biotechnology' },
      { label: 'Duration & entry', value: '4 years (Fall entry) or 4.5 years (BA1-March credit-bearing preparatory semester)' },
      { label: 'Tuition structure', value: 'Annual non-refundable basic fixed fee + KRW 300,000 per credit (60 credits/yr std)' },
    ],
    sections: [
      {
        headingEn: 'Dual-accredited 240-ECTS B.Sc. degrees, BA1-March entry, and research training',
        bodyEn:
          'Situated at **119-5 Songdomunhwa-ro, Yeonsu-gu, Incheon**, **Ghent University Global Campus (GUGC)** is an extended branch campus of **Universiteit Gent (Ghent University, Belgium)**, a Flemish Community higher education institution.\n\n- **Three 240-ECTS Bachelor of Science programmes:** **Environmental Technology**, **Food Technology**, and **Molecular Biotechnology** — all accredited in both **Flanders (Belgium)** and **South Korea**. Students share the same first two years of basic and biodata sciences (chemistry, biology, physics, mathematics, informatics), Academic English, and programme teaser courses before entering two specialization years.\n- **Fall vs. BA1-March duration:** Fall entrants follow a standard **4-year** trajectory; Spring entrants may enroll in the half-year credit-bearing **BA1-March** preparatory semester aligned with the Korean academic calendar for a **4.5-year** degree timeline.\n- **Career & research integration:** GUGC Career Development pairs academics with placements across **six on-campus research centers**, winter and summer **Intensive Research Training Program (IRTP)** sessions, external internships, and advising.',
        sourceUrls: [
          'https://www.ghent.ac.kr/~aboutghent',
          'https://www.ghent.ac.kr/~study_programmes',
          'https://www.ghent.ac.kr/~programme_overview',
        ],
      },
      {
        headingEn: 'Independent foreign-university admissions, KRW 300,000/credit billing, and refund schedule',
        bodyEn:
          'Operating as a foreign university branch campus in South Korea, GUGC conducts Spring and Fall online admissions and an online entrance examination (**admission@ghent.ac.kr**) **independently of domestic South Korean Susi and Jeongsi application caps**.\n\n- **Basic fixed fee & per-credit tuition:** Students pay an annual **non-refundable basic fixed fee** (valid two semesters for September entrants, or three semesters for BA1-March entrants; waived after five consecutive enrollments) plus semester tuition billed at **KRW 300,000 per ECTS credit** in KRW (**60 credits** in a standard academic year).\n- **Payment windows & installment option:** Spring tuition is generally due **mid-February** (new students) or **end of March** (continuing students); Fall tuition is due **mid-August** (new) or **end of September** (continuing), with a **Tuition Installment Payment (TIP)** option.\n- **Strict withdrawal refund brackets (excluding basic fixed fee):** Within **5 weeks** of semester start (**100%**), **6 weeks** (**75%**), **7 weeks** (**50%**), **8 weeks** (**25%**), and **no refund after 56 days**.\n\nThis guide provides general educational guidance, not South Korean visa or financial advice — verify active intake schedules, entrance exam rules, and tuition invoices directly on ghent.ac.kr and admissions.ghent.ac.kr.',
        sourceUrls: [
          'https://admissions.ghent.ac.kr/user/index.php',
          'https://www.ghent.ac.kr/~tuition_payment',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How is tuition calculated at Ghent University Global Campus?',
        answerEn:
          'Students pay an annual non-refundable basic fixed fee plus semester tuition billed in KRW at KRW 300,000 per ECTS credit (a standard learning track takes 60 credits per academic year), with lump-sum or installment payment options.',
        sourceUrls: ['https://www.ghent.ac.kr/~tuition_payment'],
      },
      {
        questionEn: 'What is the BA1-March programme at Ghent University Global Campus?',
        answerEn:
          'BA1-March is a credit-bearing half-year Spring preparatory semester aligned with the Korean academic calendar; students entering via BA1-March follow a 4.5-year timeline compared with the standard 4-year Fall entry track.',
        sourceUrls: ['https://www.ghent.ac.kr/~study_programmes'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['ghent-university-global-campus'],
    relatedGuideSlugs: [
      'inha-university-admission-guide',
      'suny-korea-admission-guide',
    ],
    sources: [
      { label: 'Ghent University Global Campus — About Ghent University', url: 'https://www.ghent.ac.kr/~aboutghent' },
      { label: 'Ghent University Global Campus — 240-ECTS Study Programmes & BA1-March', url: 'https://www.ghent.ac.kr/~study_programmes' },
      { label: 'Ghent University Global Campus — Career Development & Research Centers', url: 'https://www.ghent.ac.kr/~programme_overview' },
      { label: 'Ghent University Global Campus — Admissions Portal & Entrance Exam', url: 'https://admissions.ghent.ac.kr/user/index.php' },
      { label: 'Ghent University Global Campus — Tuition, Basic Fixed Fee & Refunds', url: 'https://www.ghent.ac.kr/~tuition_payment' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Ghent University Global Campus admission guide', 'GUGC Incheon BSc KRW 300000 credit'],
  },

  // ── 13. The National Institute of Engineering, Mysuru — Karnataka, India ──
  {
    slug: 'nie-mysuru-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'NIE Mysuru Admission Guide: KEA/COMEDK Codes, Seats & PG',
    descriptionEn:
      'NIE Mysuru admissions: 1,140 B.E. & 210 PG seats, KEA CET (E022/E056/E178) & COMEDK (E142/E085) codes, Management criteria, MCA & VTU Ph.D. tracks.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & status', value: 'Mysuru, Karnataka (est. 1946; UGC Autonomous under VTU; AICTE, NAAC & Tier-I NBA)' },
      { label: 'UG seat matrix', value: '1,140 B.E. seats across 6 branches (South & North Campuses; 10 departments)' },
      { label: 'Counselling codes', value: 'KEA CET: E022 (Aided), E056 (Unaided), E178 (North); COMEDK: E142 / E085' },
      { label: 'PG & doctoral scope', value: '210 PG seats (7 M.Tech. + 120-seat MCA via PGCET/GMAT) & rolling VTU Ph.D.' },
    ],
    sections: [
      {
        headingEn: 'Two Mysuru campuses, 10 departments, and UGC-autonomous VTU status',
        bodyEn:
          'Established in **1946** in **Mysuru, Karnataka**, **The National Institute of Engineering (NIE)** is an autonomous engineering institution under **Visvesvaraya Technological University (VTU)** with permanent UGC autonomy (since 2005), AICTE approval, **NAAC** accreditation, **Tier-I NBA** programme accreditations, **12 Centers of Excellence**, and **15 research centers**.\n\n- **South Campus engineering departments:** Civil Engineering, Mechanical Engineering, Electrical & Electronics Engineering, and Electronics & Communication Engineering.\n- **North Campus computing departments:** Computer Science & Engineering, CSE (AI & Machine Learning), and Master of Computer Applications (MCA).\n- **Science Departments (Service Departments):** Mathematics, Physics, and Chemistry.',
        sourceUrls: [
          'https://nie.ac.in/about/',
          'https://nie.ac.in/academics/',
        ],
      },
      {
        headingEn: 'UG/PG seat matrix, KEA CET and COMEDK codes, Management criteria, and VTU Ph.D. entry',
        bodyEn:
          'Undergraduate and postgraduate admissions combine Karnataka centralized counselling with direct institutional seats published on **nie.ac.in**.\n\n- **Published 2025–2026 B.E. seat matrix (1,140 seats):** Computer Science (**480**), Electronics & Communication (**180**), Civil (**120**), Mechanical (**120**), Electrical & Electronics (**120**), and CSE AI & ML (**120**), spanning Aided, Unaided, COMEDK, and Management categories.\n- **Counselling codes & Management quota:** Select **KEA CET** codes **E022** (South Campus Aided), **E056** (South Campus Unaided), or **E178** (North Campus CSE AI & ML), or **COMEDK UGET** codes **E142** (South Campus) and **E085** (North Campus). Management quota applicants apply online at **nie.ac.in** and must hold at least **60%** separately in 10th and 12th standard Mathematics and Science/Physics plus a valid **CET, COMEDK, or JEE Mains** rank.\n- **Postgraduate & Ph.D. admissions (210 PG seats):** Seven **M.Tech.** specializations (Structural Engineering 18 seats; Hydraulics, Power Systems, IT, Industrial Automation & Robotics, Computer Networking, and Embedded Systems at 12 seats each; 50% B.E./B.Tech. aggregate [45% SC/ST/Cat-I], with a valid **GATE** score required for KEA seats) and a **2-year, 120-seat MCA** (50% graduation aggregate; **KEA PGCET / GMAT** plus Management quota). Rolling **VTU Ph.D.** and **M.Sc. (Engineering by Research)** admissions cover **9 disciplines** (minimum **55%** aggregate).\n\nThis guide provides general educational guidance, not statutory counselling or fee advice — confirm active KEA, COMEDK, and academic-year fee circulars directly on nie.ac.in.',
        sourceUrls: [
          'https://nie.ac.in/admissions/',
          'https://nie.ac.in/admissions/apply/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are NIE Mysuru’s KEA CET and COMEDK college codes?',
        answerEn:
          'NIE Mysuru publishes KEA CET codes E022 (South Campus Aided), E056 (South Campus Unaided), and E178 (North Campus CSE AI & ML), alongside COMEDK UGET codes E142 (South Campus) and E085 (North Campus).',
        sourceUrls: ['https://nie.ac.in/admissions/'],
      },
      {
        questionEn: 'What eligibility rules apply to NIE Mysuru’s B.E. Management quota and MCA?',
        answerEn:
          'UG Management quota applicants require at least 60% separately in 10th and 12th standard Mathematics and Science/Physics plus a valid CET, COMEDK, or JEE Mains rank; the 120-seat 2-year MCA requires 50% in graduation via KEA PGCET, GMAT, or Management quota.',
        sourceUrls: ['https://nie.ac.in/admissions/'],
      },
    ],
    relatedExamSlugs: ['kcet', 'comedk-uget', 'jee-main', 'gate', 'gmat'],
    relatedCollegeSlugs: ['nie-mysuru'],
    relatedGuideSlugs: [
      'aiish-mysuru-admission-guide',
      'vvce-mysuru-admission-guide',
    ],
    sources: [
      { label: 'NIE Mysuru — About (1946 Legacy, Autonomy & Accreditations)', url: 'https://nie.ac.in/about/' },
      { label: 'NIE Mysuru — Academics (10 Departments & Campuses)', url: 'https://nie.ac.in/academics/' },
      { label: 'NIE Mysuru — Admissions (Seat Matrix, KEA/COMEDK Codes & PG/Ph.D.)', url: 'https://nie.ac.in/admissions/' },
      { label: 'NIE Mysuru — Direct Application Portal', url: 'https://nie.ac.in/admissions/apply/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['NIE Mysuru admission guide', 'National Institute of Engineering KCET COMEDK codes'],
  },

  // ── 14. All India Institute of Speech and Hearing, Mysuru — India ─────────
  {
    slug: 'aiish-mysuru-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'AIISH Mysuru Admission Guide: B.ASLP, M.Sc., Special Ed & Ph.D.',
    descriptionEn:
      'AIISH Mysuru admissions: MoHFW-funded autonomous institute, 11 departments, 14 programmes (B.ASLP, M.Sc., B.Ed./M.Ed. HI, Ph.D.) & 2026–27 Prospectus.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Status & campus', value: 'Manasagangothri, Mysuru (est. 1966; MoHFW autonomous; 32-acre + Panchvati & Varuna)' },
      { label: 'Departments & grade', value: '11 academic/clinical departments; accredited NAAC ‘A’ grade' },
      { label: 'Academic ladder', value: '14 long-term programmes: 3 Diplomas, B.ASLP, B.Ed. HI, M.Sc., M.Ed. HI, PGDAVT & Ph.D.' },
      { label: 'Entrance & syllabi', value: 'Annual AIISH Prospectus (2026–27), AIISH entrance exams & RCI-aligned syllabi' },
    ],
    sections: [
      {
        headingEn: 'Ministry-funded national mandate, 11 departments, and 14 academic programmes',
        bodyEn:
          'Established in **1966** as an autonomous institute fully funded by the **Ministry of Health and Family Welfare, Government of India**, the **All India Institute of Speech and Hearing (AIISH)** occupies a **32-acre campus** at **Manasagangothri, Mysuru** (alongside the **Panchvati** and **Varuna** campuses) and holds **NAAC ‘A’ grade** accreditation.\n\n- **Eleven departments:** Audiology, Speech-Language Pathology, Speech-Language Sciences, Clinical Psychology, Clinical Services, Otorhinolaryngology, Special Education, Electronics, Material Development, Prevention of Communication Disorders (POCD), and Tele-Center for Persons with Communication Disorders (TCPD).\n- **Full programme ladder (14 long-term tracks):** **Diplomas** — DECSE (HI), DHA & ET, and DHLS (quasi-distance mode); **Undergraduate** — **Bachelor of Audiology and Speech-Language Pathology (B.ASLP)** and **B.Ed. Special Education (Hearing Impairment)**; **Postgraduate** — **M.Sc. (Audiology & Speech-Language Pathology)**, **M.Ed. Special Education (Hearing Impairment)**, and **P.G. Diploma in Auditory Verbal Therapy (PGDAVT)**; **Doctoral & Post-Doctoral** — **Ph.D.** in Speech & Hearing, Audiology, Speech-Language Pathology, Education, Psychology, and Linguistics, plus Post-Doctoral Fellowships.',
        sourceUrls: [
          'https://aiishmysore.in/about-us/about-aiish/introduction-to-aiish',
          'https://aiishmysore.in/about-us/about-aiish/history-of-aiish',
          'https://aiishmysore.in/departments',
          'https://aiishmysore.in/academics/courses-offered',
        ],
      },
      {
        headingEn: 'Prospectus 2026–27, AIISH entrance examinations, and RCI-aligned syllabi',
        bodyEn:
          'Admission rules, seat allocations, fee schedules, and scholarship notices are published each cycle in the **AIISH Prospectus (2026–27)** on **aiishmysore.in**.\n\n- **Entrance exams & past papers:** AIISH publishes multi-year model question papers for **B.ASLP (PCM and PCB streams)**, **M.Sc. (Audiology)**, **M.Sc. (Speech-Language Pathology)**, **M.Ed. Special Education**, and **Ph.D.** (Audiology, SLP, and Special Education), alongside **Rehabilitation Council of India (RCI)** aligned syllabi for postgraduate tracks.\n- **Helpline & academic calendar:** Admission queries are handled through the AIISH admission desk (**admission@aiishmysore.in**) alongside the published **UG Academic Calendar for 2026–27**.\n\nThis guide provides general educational guidance, not clinical-registration or statutory counselling advice — verify active 2026–27 Prospectus deadlines, eligibility cutoffs, and RCI norms directly on aiishmysore.in.',
        sourceUrls: [
          'https://aiishmysore.in/academics/admission',
          'https://aiishmysore.in/academics/courses-offered',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which undergraduate and postgraduate degrees does AIISH Mysuru offer?',
        answerEn:
          'AIISH Mysuru offers three diplomas (DECSE-HI, DHA&ET, DHLS), B.ASLP and B.Ed. Special Education (HI) at undergraduate level, M.Sc. (Audiology & Speech-Language Pathology), M.Ed. Special Education (HI), and PGDAVT at postgraduate level, plus Ph.D. tracks and Post-Doctoral Fellowships.',
        sourceUrls: ['https://aiishmysore.in/academics/courses-offered'],
      },
      {
        questionEn: 'Does AIISH Mysuru publish model question papers for B.ASLP and M.Sc. admissions?',
        answerEn:
          'Yes. The AIISH Admission & Examination portal hosts the 2026–27 Prospectus, RCI syllabi, and past entrance question papers for B.ASLP (both PCM and PCB streams), M.Sc. (Audiology and SLP), M.Ed. Special Education, and Ph.D. tracks.',
        sourceUrls: ['https://aiishmysore.in/academics/admission'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['aiish-mysuru'],
    relatedGuideSlugs: [
      'nie-mysuru-admission-guide',
      'vvce-mysuru-admission-guide',
    ],
    sources: [
      { label: 'AIISH Mysuru — Introduction to AIISH (1966 Founding & MoHFW Funding)', url: 'https://aiishmysore.in/about-us/about-aiish/introduction-to-aiish' },
      { label: 'AIISH Mysuru — History of AIISH', url: 'https://aiishmysore.in/about-us/about-aiish/history-of-aiish' },
      { label: 'AIISH Mysuru — Eleven Academic & Clinical Departments', url: 'https://aiishmysore.in/departments' },
      { label: 'AIISH Mysuru — Academic Programs (Diploma to Post-Doctoral)', url: 'https://aiishmysore.in/academics/courses-offered' },
      { label: 'AIISH Mysuru — Admission & Examination (2026–27 Prospectus & Model Papers)', url: 'https://aiishmysore.in/academics/admission' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['AIISH Mysuru admission guide', 'All India Institute of Speech and Hearing BASLP MSc'],
  },

  // ── 15. Vidyavardhaka College of Engineering, Mysuru — Karnataka, India ───
  {
    slug: 'vvce-mysuru-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'VVCE Mysuru Admission Guide: B.E., MBA, Evening College & Aid',
    descriptionEn:
      'VVCE Mysuru (est. 1997): 1,440 B.E. seats (E071/E147), Working Professionals Evening College (E722), MBA/MCA/M.Tech. PGCET codes & INR 1 Cr aid.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & scale', value: 'Mysuru, Karnataka (est. 1997 under VVS; autonomous VTU; 5,000+ students; NAAC A)' },
      { label: 'UG & Evening tracks', value: '1,440 full-time B.E. seats + Working Professionals Evening College (E722, 90 seats)' },
      { label: 'Counselling codes', value: 'CET E071; COMED-K E147; PGCET MBA B315 / M.Tech T886 / MCA C613; Working Prof E722' },
      { label: 'Institutional aid', value: 'INR 1 crore annual scholarship pool (INR 50,000 awards) + SKF/waiver & SSP support' },
    ],
    sections: [
      {
        headingEn: '1997 VTU-autonomous institution, Working Professionals Evening College, and student ecosystem',
        bodyEn:
          'Established in **1997** under **Vidyavardhaka Sangha (VVS, founded 1949)** in Mysuru, **Vidyavardhaka College of Engineering (VVCE)** is a VTU-affiliated autonomous college serving **over 5,000 students** across **six UG programmes**, **six PG programmes**, and **nine Ph.D. research centres**, holding **NAAC ‘A’ grade** (since 2017) and **NBA** accreditation for six undergraduate programmes, alongside **40+ student-led clubs** and free student start-up incubation facilities.\n\n- **Full-time B.E. intake (1,440 seats):** Computer Science & Engineering (**540**), CSE Artificial Intelligence & Machine Learning (**360**), Electronics & Communication (**300**), Mechanical (**120**), Electrical & Electronics (**60**), and Civil (**60**).\n- **Evening College for Working Professionals (launched AY 2024–25, code E722):** AICTE- and VTU-approved evening engineering degrees admitting **30 seats each** in Electronics & Communication, Electrical & Electronics, and Mechanical Engineering.\n- **Management & computing postgraduate hub:** **Department of Business Administration** runs a two-year **MBA (180 intake)** covering Finance, Marketing, Human Resources, Project Management, Business Analytics, and Banking & Insurance, paired with **MCA (120 intake)** and **M.Tech.** specializations in CSE (AI & ML / Data Science), Civil (Structural / Infrastructure), and ECE (**18 seats** each).',
        sourceUrls: [
          'https://vvce.ac.in/about/',
          'https://vvce.ac.in/admissions/',
          'https://vvce.ac.in/departments/department-of-computer-science-engineering/',
          'https://vvce.ac.in/departments/department-of-business-administration/',
        ],
      },
      {
        headingEn: 'Entrance codes (E071, E147, B315, T886, C613), PG exam ratios, and INR 1 crore scholarship pool',
        bodyEn:
          'VVCE publishes distinct quota ratios and entrance-test eligibility across its undergraduate, postgraduate, and institutional aid channels.\n\n- **B.E. quotas & entry norms:** Sanctioned undergraduate seats divide **45% KEA CET (code E071)** for Karnataka domicile candidates (online verification via **kea.kar.nic.in**), **30% COMED-K (code E147)** for Karnataka and non-Karnataka applicants (**comedk.org**), and **25% Management quota** (opening April/May via **ao@vvce.ac.in** / **admissions@vvce.ac.in**). Applicants require 2nd PUC/12th with English and **45%** PCM+optional aggregate (**40%** for Karnataka SC/ST/Cat-1/2A/2B/3A/3B) plus a qualifying CET, COMED-K, or JEE rank.\n- **PG ratios & tests:** **M.Tech. (PGCET code T886)** fills **80% via KEA** and **20% Management** requiring a **PGCET or GATE** rank (50% GM / 45% reserved). **MBA (PGCET code B315)** fills **50% KEA PGCET** and **50% Management** requiring a **PGCET, KMAT, or CMAT** rank (50% GM / 45% reserved bachelor’s). **MCA (PGCET code C613)** fills **50% KEA PGCET** and **50% Management** requiring a **PGCET or KMAT** rank with Mathematics at 10+2 or graduation.\n- **Scholarships & waivers:** VVCE earmarks **INR 1 crore annually** in **INR 50,000** scholarships for needy and meritorious students after admission, alongside corporate/NGO aid (such as the SKF Scholarship of roughly **INR 40,000**, supporting 137 students in 2024–25, and tuition-fee waivers supporting 53 students in 2024–25) plus Karnataka **State Scholarship Portal (SSP)** grants.\n\nThis guide provides general educational guidance, not statutory counselling or fee advice — confirm active KEA, COMED-K, AY 2026–27 fee tables, and scholarship terms directly on vvce.ac.in.',
        sourceUrls: ['https://vvce.ac.in/admissions/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which counselling codes and PG entrance tests does VVCE Mysuru publish?',
        answerEn:
          'VVCE Mysuru lists CET code E071 (45% B.E.), COMED-K code E147 (30% B.E.), Working Professionals code E722, and PGCET codes B315 (MBA via PGCET/KMAT/CMAT), T886 (M.Tech. via PGCET/GATE), and C613 (MCA via PGCET/KMAT).',
        sourceUrls: ['https://vvce.ac.in/admissions/'],
      },
      {
        questionEn: 'What Evening College and institutional scholarship options does VVCE Mysuru offer?',
        answerEn:
          'Launched in AY 2024–25 under AICTE/VTU approval, VVCE’s Evening College for Working Professionals offers 30 seats each in ECE, EEE, and Mechanical Engineering; VVCE also earmarks INR 1 crore annually for INR 50,000 student scholarships alongside SSP and corporate awards.',
        sourceUrls: ['https://vvce.ac.in/admissions/'],
      },
    ],
    relatedExamSlugs: ['kcet', 'comedk-uget', 'gate', 'cmat'],
    relatedCollegeSlugs: ['vvce-mysuru'],
    relatedGuideSlugs: [
      'nie-mysuru-admission-guide',
      'aiish-mysuru-admission-guide',
    ],
    sources: [
      { label: 'VVCE Mysuru — About College & Vidyavardhaka Sangha', url: 'https://vvce.ac.in/about/' },
      { label: 'VVCE Mysuru — Admissions (1,440 Seats, KEA E071, COMED-K E147 & PG)', url: 'https://vvce.ac.in/admissions/' },
      { label: 'VVCE Mysuru — Department of Computer Science & Engineering (540 Intake)', url: 'https://vvce.ac.in/departments/department-of-computer-science-engineering/' },
      { label: 'VVCE Mysuru — Department of Business Administration (MBA 180 Intake)', url: 'https://vvce.ac.in/departments/department-of-business-administration/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['VVCE Mysuru admission guide', 'Vidyavardhaka College of Engineering E071 E147'],
  },

  // ── 16. Shivaji University, Kolhapur — Maharashtra, India ─────────────────
  {
    slug: 'shivaji-university-kolhapur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Shivaji University, Kolhapur Admission Guide: 2026–27 & CDOE',
    descriptionEn:
      'Shivaji University, Kolhapur admissions: 34 PG departments, 280 affiliated colleges, NAAC A, 2026–27 UG/PG/CDOE/Ph.D. portals & Merit Scholarships.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Jurisdiction & scale', value: 'Kolhapur, Sangli & Satara, Maharashtra (1962 Act; ~300,000 students; 280 colleges)' },
      { label: 'Campus departments', value: '34 on-campus Postgraduate Departments + School of Nanoscience & CDOE' },
      { label: 'Accreditation', value: 'Re-accredited NAAC ‘A’ grade (CGPA 3.16); Maharashtra Public Universities Act 2016' },
      { label: '2026–27 portals & aid', value: 'UG, PG, Distance/Online (CDOE), Ph.D. & ADF Ph.D. 2026–27; 500 Merit Scholarships' },
    ],
    sections: [
      {
        headingEn: 'Statutory regional university, four faculties, and 34 campus Postgraduate Departments',
        bodyEn:
          'Founded by the **Shivaji University Act of 1962**, **Shivaji University, Kolhapur** serves the Maharashtra districts of **Kolhapur, Sangli, and Satara**, spanning roughly **300,000 students** across **280 affiliated colleges** and **34 on-campus Postgraduate Departments**, with **NAAC ‘A’ grade** accreditation (**CGPA 3.16**).\n\n- **Four statutory faculties (Maharashtra Public Universities Act 2016):** **Faculty of Science and Technology**, **Faculty of Commerce and Management**, **Faculty of Humanities**, and **Faculty of Inter-Disciplinary Studies**.\n- **On-campus academic departments:** Agrochemicals & Pest Management, Applied Chemistry, Bio-Chemistry, Biotechnology, Botany, Chemistry, Computer Science, Commerce & Management (including M.B.A.), Economics, Education, Electronics, English, Environmental Science, Food Science & Technology, Foreign Languages, Geography, Hindi, History, Industrial Chemistry, Journalism & Communication, Law, Lifelong Learning & Extension, Library & Information Science, Marathi, Mathematics, Microbiology, Music & Dramatics, Physics, Political Science, Sociology, Sports, Statistics, Technology, Zoology, and the **School of Nanoscience and Technology**.',
        sourceUrls: [
          'https://www.unishivaji.ac.in/about_suk/about-us',
          'https://www.unishivaji.ac.in/about_suk/faculty-of-science-and-technology',
          'https://www.unishivaji.ac.in/about_suk/faculty-of-commerce-and-management',
          'https://www.unishivaji.ac.in/about_suk/faculty-of-Humanities',
          'https://www.unishivaji.ac.in/bcud/faculty-of-inter-Disciplinary-studies',
        ],
      },
      {
        headingEn: '2026–2027 UG, PG, CDOE distance/online, and Ph.D. admission cycles plus scholarships',
        bodyEn:
          'The university publishes dedicated **2026–2027** admission channels covering regular campus programmes, affiliated colleges, and open/distance learning.\n\n- **Admission portals:** Separate 2026–2027 schedules are posted for **UG Admission**, **PG Admission**, **Distance Mode Admission (CDOE)**, **Online Mode Admission (CDOE)**, **Ph.D. Admission 2026–2027**, and **AICTE Doctoral Fellow (ADF) Ph.D. Admission 2026–2027**, alongside the **UGC Fee Refund Policy** and **Academic Calendar 2026–2027**.\n- **University scholarships & fellowships:** Shivaji University administers the **Shivaji University Merit Scholarship** (offering **500 scholarships** across affiliated colleges with an internal budget of roughly **INR 45 lakh**), departmental Ph.D. research fellowships, and central/Maharashtra government scholarship schemes, alongside an **International Affairs Cell**.\n\nThis guide provides general educational guidance, not statutory counselling or fee advice — confirm active department entrance notifications and eligibility rules directly on unishivaji.ac.in.',
        sourceUrls: [
          'https://www.unishivaji.ac.in/admission/Admission-2026-27',
          'https://www.unishivaji.ac.in/about_suk/about-us',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which admission tracks are listed on Shivaji University’s 2026–2027 portal?',
        answerEn:
          'Shivaji University lists UG Admission 2026–27, PG Admission 2026–27, Distance Mode and Online Mode Admission (CDOE), Ph.D. Admission 2026–27, and AICTE Doctoral Fellow (ADF) Ph.D. Admission 2026–27, along with the UGC fee refund policy.',
        sourceUrls: ['https://www.unishivaji.ac.in/admission/Admission-2026-27'],
      },
      {
        questionEn: 'What is the Shivaji University Merit Scholarship?',
        answerEn:
          'Funded from the university’s own budget (about INR 45 lakh), the Shivaji University Merit Scholarship grants 500 merit awards to students in affiliated colleges alongside Ph.D. fellowships for campus postgraduate departments.',
        sourceUrls: ['https://www.unishivaji.ac.in/about_suk/about-us'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['shivaji-university-kolhapur'],
    relatedGuideSlugs: [
      'dyp-education-society-kolhapur-admission-guide',
      'kit-college-of-engineering-kolhapur-admission-guide',
    ],
    sources: [
      { label: 'Shivaji University, Kolhapur — About Us (1962 Act, 280 Colleges & Scholarships)', url: 'https://www.unishivaji.ac.in/about_suk/about-us' },
      { label: 'Shivaji University — Faculty of Science and Technology', url: 'https://www.unishivaji.ac.in/about_suk/faculty-of-science-and-technology' },
      { label: 'Shivaji University — Faculty of Commerce and Management', url: 'https://www.unishivaji.ac.in/about_suk/faculty-of-commerce-and-management' },
      { label: 'Shivaji University — Faculty of Humanities', url: 'https://www.unishivaji.ac.in/about_suk/faculty-of-Humanities' },
      { label: 'Shivaji University — Faculty of Inter-Disciplinary Studies', url: 'https://www.unishivaji.ac.in/bcud/faculty-of-inter-Disciplinary-studies' },
      { label: 'Shivaji University — Admission 2026–27 & Ph.D. Notices', url: 'https://www.unishivaji.ac.in/admission/Admission-2026-27' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Shivaji University Kolhapur admission guide', 'SUK Kolhapur 2026-27 CDOE PhD'],
  },

  // ── 17. D. Y. Patil Education Society, Kolhapur — Maharashtra, India ──────
  {
    slug: 'dyp-education-society-kolhapur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'D. Y. Patil Education Society, Kolhapur: MBBS, Nursing & PG',
    descriptionEn:
      'D. Y. Patil Education Society (Deemed University), Kolhapur: 50+ programmes, 10+ schools, MBBS via NEET, 100-seat B.Sc. Nursing, M.P.Th. & Fellowships.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & status', value: 'Kasaba Bavada, Kolhapur 416006 (Deemed to be University; 10+ colleges & schools)' },
      { label: 'Academic scale', value: '50+ programmes; 1,000+ seats; 3–6 year Ph.D. duration; International Student Cell' },
      { label: 'MBBS entry rule', value: '4.5 yrs + 12-month internship; 10+2 PCBE >=50% PCB + NEET >=50th percentile' },
      { label: 'Nursing & PG tracks', value: 'B.Sc. Nursing (100 seats, Univ CET); M.Sc. Nursing, M.P.Th. (AICET) & M.D. Fellowships' },
    ],
    sections: [
      {
        headingEn: 'Ten constituent colleges and schools across health sciences, engineering, and management',
        bodyEn:
          'Located at **D. Y. Patil Vidyanagar, Kasaba Bavada, Kolhapur 416006**, **D. Y. Patil Education Society (Deemed to be University)** offers **50+ programmes** and **1,000+ seats** across **10+ constituent colleges and schools**, supported by a teaching hospital, simulation and cadaveric bioskill labs, and **3- to 6-year Ph.D.** tracks.\n\n- **Medical & health sciences units:** **D. Y. Patil Medical College** (MBBS, M.D./M.S., and clinical Fellowships), **Centre for Interdisciplinary Research** (M.Sc. in Medical Physics, Stem Cell & Regenerative Medicine, and Medical Biotechnology; Ph.D.), **College of Nursing** (B.Sc., Post Basic B.Sc., and M.Sc. Nursing), **School of Allied Health Sciences**, **College of Physiotherapy** (B.P.Th. and M.P.Th.), **College of Pharmacy** (D.Pharm, B.Pharm, and Ph.D.), and **School of Sports Science**.\n- **Engineering, management & hospitality units:** **School of Engineering & Management** (Computer Science & Engineering, CSE Data Science, Electronics & Telecommunication, Electrical Engineering, MCA, and MBA) and **School of Hospitality**.',
        sourceUrls: [
          'https://dypatilunikop.org/about-us-hei/',
          'https://dypatilunikop.org/admission-2025-26/',
          'https://dypatilunikop.org/research-academic-activities/',
        ],
      },
      {
        headingEn: 'MBBS NEET criteria, B.Sc. Nursing CET, postgraduate seats, and M.D. fellowships',
        bodyEn:
          'Eligibility and selection vary by constituent school, combining national medical testing with university-level entrance exams.\n\n- **MBBS (4.5 years + 12-month compulsory internship):** Candidates must pass **10+2** individually in Physics, Chemistry, Biology/Biotechnology, and English (English as compulsory/core subject) with at least **50%** combined marks in PCB/Biotechnology and qualify **NEET** at or above the **50th percentile**.\n- **B.Sc. Nursing (4 years, 100 seats):** Requires **10+2** science (**PCBE**) with at least **45%** aggregate, minimum age **17** on or before **December 31** of the admission year, and selection via the **University Common Entrance Test** and personal interview.\n- **Postgraduate & clinical fellowships:** Published **2026–27** PG routes include **M.Sc. Nursing** (2 years, 5 seats per specialty; published 2026–27 fee **INR 1,12,000**; Registered Nurse/Midwife with 55% B.Sc. Nursing and 1 year experience), **M.P.Th.** specializations (2 years, 50% B.P.Th. + 6-month internship + compulsory University **AICET**; Neurosciences 2026–27 fee listed at **INR 2,52,000**), and postgraduate **M.D. Fellowships** spanning Critical Care Medicine, Advanced & Complex Trauma Surgery, Spine Surgery, Endoscopic Sinus Surgery, Dialysis Medicine, Assisted Reproduction, Pediatric/Neonatal ICU, Minimal Access Surgery, Chronic Pain & Palliative Care, and Regional/Obstetric Anesthesia.\n\nThis guide provides general educational guidance, not NMC/MCC counselling or fee advice — confirm active 2026–27 counselling rules, seat matrices, and fee schedules directly on dypatilunikop.org.',
        sourceUrls: [
          'https://dypatilunikop.org/admission/undergraduate-programmes/mbbs/',
          'https://dypatilunikop.org/admission/undergraduate-programmes/b-sc-nursing/',
          'https://dypatilunikop.org/admission-2025-26/',
          'https://dypatilunikop.org/fellowships-programme/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the MBBS eligibility and NEET criteria at D. Y. Patil Education Society, Kolhapur?',
        answerEn:
          'MBBS (4.5 years plus 12 months compulsory internship) requires passing 10+2 individually in Physics, Chemistry, Biology/Biotechnology, and English with at least 50% PCB aggregate plus NEET qualification at or above the 50th percentile.',
        sourceUrls: ['https://dypatilunikop.org/admission/undergraduate-programmes/mbbs/'],
      },
      {
        questionEn: 'How are students selected for B.Sc. Nursing at D. Y. Patil College of Nursing, Kolhapur?',
        answerEn:
          'The four-year B.Sc. Nursing programme (100 seats) requires 10+2 PCBE with at least 45% aggregate, minimum age 17 by December 31, and admission via the University Common Entrance Test and personal interview.',
        sourceUrls: ['https://dypatilunikop.org/admission/undergraduate-programmes/b-sc-nursing/'],
      },
    ],
    relatedExamSlugs: ['neet-ug'],
    relatedCollegeSlugs: ['dyp-education-society-kolhapur'],
    relatedGuideSlugs: [
      'shivaji-university-kolhapur-admission-guide',
      'kit-college-of-engineering-kolhapur-admission-guide',
    ],
    sources: [
      { label: 'D. Y. Patil Education Society, Kolhapur — About Us (Deemed University Units)', url: 'https://dypatilunikop.org/about-us-hei/' },
      { label: 'D. Y. Patil Education Society — Admission Open 2026–27 & PG Eligibility', url: 'https://dypatilunikop.org/admission-2025-26/' },
      { label: 'D. Y. Patil Education Society — Research & Academic Activities', url: 'https://dypatilunikop.org/research-academic-activities/' },
      { label: 'D. Y. Patil Medical College — MBBS Eligibility & NEET Criteria', url: 'https://dypatilunikop.org/admission/undergraduate-programmes/mbbs/' },
      { label: 'D. Y. Patil College of Nursing — B.Sc. Nursing (100 Seats & CET)', url: 'https://dypatilunikop.org/admission/undergraduate-programmes/b-sc-nursing/' },
      { label: 'D. Y. Patil Education Society — Postgraduate M.D. Fellowships Programme', url: 'https://dypatilunikop.org/fellowships-programme/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['D. Y. Patil Education Society Kolhapur admission guide', 'DY Patil Kolhapur MBBS NEET Nursing'],
  },

  // ── 18. KIT's College of Engineering, Kolhapur — Maharashtra, India ───────
  {
    slug: 'kit-college-of-engineering-kolhapur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: "KIT's College of Engineering, Kolhapur: B.Tech., M.Tech. & CAP",
    descriptionEn:
      "KIT's College of Engineering (Kolhapur) admissions: Empowered Autonomous, NAAC A+ (3.33), 10 departments, 2026–27 CET Cell CAP, IL/ACAP & Ph.D.",
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & status', value: 'Gokul-Shirgaon, Kolhapur 416234 (est. 1983; Empowered Autonomous)' },
      { label: 'Accreditations', value: 'NAAC A+ grade (CGPA 3.33 in 2023) & NBA-accredited engineering departments' },
      { label: 'Departments & intakes', value: '10 departments (CSE 180 B.Tech. / 6 M.Tech., Civil 120, CSBS, AI/ML, Biotech, E&TC)' },
      { label: '2026–27 entry tracks', value: 'FY/DSY B.Tech. & FY M.Tech. via Maharashtra CET Cell CAP + IL/ACAP & 4 Ph.D. centers' },
    ],
    sections: [
      {
        headingEn: 'Empowered Autonomous campus, NAAC A+ status, 10 departments, and Ph.D. centers',
        bodyEn:
          'Established in **1983** at **Gokul-Shirgaon, Kolhapur 416234, Maharashtra**, **KIT’s College of Engineering (Empowered Autonomous)** holds **NAAC A+ accreditation (CGPA 3.33 in 2023)** alongside **NBA** programme accreditations (including Computer Science & Engineering accredited in 2008, 2018, and 2023) and operates under **NEP-2020** undergraduate and postgraduate regulations.\n\n- **Ten academic departments:** Biotechnology, **Civil Engineering** (established 1988; intake expanded to **120** with 10 laboratories), Civil & Environmental Engineering, **Computer Science & Engineering** (established 1999; **180 B.Tech.** and **6 M.Tech.** intake), Computer Science & Business Systems (CSBS), Computer Science Engineering — Artificial Intelligence and Machine Learning, Electrical Engineering, Electronics & Telecommunication Engineering, Mechanical Engineering, and Basic Sciences & Humanities.\n- **Doctoral research:** Four **Ph.D. Research Centers** cover **Electronic Engineering**, **Mechanical Engineering**, **Civil Engineering**, and **Electronics & Telecommunication Engineering**.',
        sourceUrls: [
          'https://www.kitcoek.in/college-administration',
          'https://www.kitcoek.in/phd-research-center',
          'https://www.kitcoek.in/best-cse-college-kolhapur-best-computer-science-engineering-college',
          'https://www.kitcoek.in/best-civil-engineering-college-kolhapur-civil-engineering-college',
        ],
      },
      {
        headingEn: '2026–2027 B.Tech. and M.Tech. CET Cell CAP, FRA fees, and Institute Level / ACAP rounds',
        bodyEn:
          'Undergraduate and postgraduate engineering admissions combine centralized **Maharashtra State CET Cell** allocation with transparent institutional vacancy rounds published on **kitcoek.in**.\n\n- **Undergraduate B.Tech. (2026–2027):** Covers both **First Year B.Tech.** and **Direct Second Year (DSY)** entry, publishing the CET Cell schedule, KIT choice codes, prior-year General and Ladies cutoffs, **Fee Regulating Authority (FRA) Fee Structure AY 2026–27**, KIT Merit Scholarship details, and **Institute Level (IL) and Against CAP (ACAP)** provisional and final merit lists across **PCM, PCB, JEE, NEET, and Diploma** streams.\n- **Postgraduate M.Tech. (2026–2027):** Publishes the **First Year M.Tech.** CET Cell information brochure, FRA fee structure, and dedicated **Non-Sponsored** and **Sponsored** Institute Level and ACAP merit and vacancy rounds.\n\nThis guide provides general educational guidance, not Maharashtra CET Cell counselling or fee advice — confirm active choice codes, FRA fees, and cutoffs directly on kitcoek.in.',
        sourceUrls: [
          'https://www.kitcoek.in/admission-undergraduate',
          'https://www.kitcoek.in/admission-postgraduate',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What accreditation does KIT’s College of Engineering, Kolhapur hold?',
        answerEn:
          'KIT’s College of Engineering, Kolhapur is an Empowered Autonomous institute accredited with NAAC A+ grade (CGPA 3.33 in 2023) alongside NBA-accredited engineering programmes including CSE.',
        sourceUrls: [
          'https://www.kitcoek.in/phd-research-center',
          'https://www.kitcoek.in/best-cse-college-kolhapur-best-computer-science-engineering-college',
        ],
      },
      {
        questionEn: 'How are 2026–2027 B.Tech. and M.Tech. seats filled at KIT’s College of Engineering?',
        answerEn:
          'First Year and Direct Second Year B.Tech. and First Year M.Tech. seats follow Maharashtra CET Cell CAP schedules plus Institute Level (IL) and Against CAP (ACAP) merit rounds (covering PCM, PCB, JEE, NEET, and Diploma streams for B.Tech. and Non-Sponsored/Sponsored tracks for M.Tech.).',
        sourceUrls: [
          'https://www.kitcoek.in/admission-undergraduate',
          'https://www.kitcoek.in/admission-postgraduate',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['kit-college-of-engineering-kolhapur'],
    relatedGuideSlugs: [
      'shivaji-university-kolhapur-admission-guide',
      'dyp-education-society-kolhapur-admission-guide',
    ],
    sources: [
      { label: "KIT's College of Engineering — Administration & 10 Departments", url: 'https://www.kitcoek.in/college-administration' },
      { label: "KIT's College of Engineering — Ph.D. Research Centers & 1983 Founding", url: 'https://www.kitcoek.in/phd-research-center' },
      { label: "KIT's College of Engineering — CSE Department (180 Intake, NBA & NAAC A+)", url: 'https://www.kitcoek.in/best-cse-college-kolhapur-best-computer-science-engineering-college' },
      { label: "KIT's College of Engineering — Civil Engineering Department (120 Intake)", url: 'https://www.kitcoek.in/best-civil-engineering-college-kolhapur-civil-engineering-college' },
      { label: "KIT's College of Engineering — Undergraduate B.Tech. 2026–2027 Admissions", url: 'https://www.kitcoek.in/admission-undergraduate' },
      { label: "KIT's College of Engineering — Postgraduate M.Tech. 2026–2027 Admissions", url: 'https://www.kitcoek.in/admission-postgraduate' },
    ],
    lastVerified: '2026-12-16',
    keywords: ["KIT's College of Engineering Kolhapur admission guide", 'KITCoEK BTech MTech CET Cell CAP'],
  },
];
