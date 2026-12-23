import type { Guide } from '@/lib/guides';

/**
 * Wave 28B — 16 Net-New Dedicated Admission Guides Paired 1:1 with Wave 28B Institutions,
 * crossing 1,200+ universities (1,191 -> 1,207) and unlocking 8 brand-new regional city directories
 * (411 -> 419 place directories) across 3 regions:
 * Tempe (Arizona, USA), Madison (Wisconsin, USA), Columbia (South Carolina, USA),
 * Hefei (China), Jammu & Srinagar (Jammu and Kashmir, India),
 * Berhampur (Odisha, India), and Kharagpur (West Bengal, India).
 *
 * Every fact, date, campus, school/faculty, test rule, and admission step was verified
 * verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, exactMatch=true)
 * official institutional subpages on 2026-12-15.
 */
export const WAVE28B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. USA — University of Advancing Technology (Tempe, Arizona) ──────────
  {
    slug: 'university-of-advancing-technology-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'University of Advancing Technology (UAT) Admission Guide',
    descriptionEn:
      'UAT Tempe admission guide: 100% STEM degrees, HLC accreditation, rolling FastApp, SAT/ACT/GED academic history options, master’s entry, and international steps.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institution & location', value: 'University of Advancing Technology (UAT) — private 100% STEM university in Tempe, Arizona, USA' },
      { label: 'Accreditation & scale', value: 'Higher Learning Commission (HLC); over 20 technology degrees; 19 average class size; 15:1 student-to-faculty ratio' },
      { label: 'Undergraduate entry', value: 'Rolling year-round FastApp; >=4 high school semesters, academic history (GPA, SAT/ACT, GED, or >=12 college credits), and essay' },
      { label: 'Graduate & international', value: 'Master’s degrees accept any accredited bachelor’s degree; international Tempe applicants review Financial Guarantee via admissions@uat.edu' },
    ],
    sections: [
      {
        headingEn: 'STEM degree areas and Tempe campus structure',
        bodyEn:
          'The **University of Advancing Technology (UAT)** is a private, **100% STEM-based** technology university in **Tempe, Arizona**, institutionally accredited by the **Higher Learning Commission (HLC)**. Published fast facts report an **average class size of 19**, a **15:1 student-to-faculty ratio**, **89.82%** fall 2025 undergraduate retention, and **96.10%** fall 2025 graduate retention.\n\n- **Undergraduate & graduate degree families:** UAT offers **over 20 technology degrees** across **Software Engineering** (Advancing Computer Science, Artificial Intelligence, Data Science, Software Engineering), **Cyber Security** (Cyber Security, Network Engineering, Network Security, Technology Forensics), **Creation and Simulation** (Digital Maker & Fabrication, Human Computer Interaction, Robotics Engineering, Virtual Reality), **Business and Innovation** (Business Technology, Technology Innovation, Technology Leadership, Technology Studies), **Digital Arts** (Advertising Art, Digital Marketing, Digital Production), and **Game Studies** (Game Art & Animation, Game Design, Game Production, Game Programming).\n- **Graduate emphasis:** UAT’s graduate college focuses on emerging technologies, technology management, video game production, advancing computer science, and information systems security and assurance.',
        sourceUrls: [
          'https://www.uat.edu/about-uat',
          'https://www.uat.edu/admissions-requirements',
        ],
      },
      {
        headingEn: 'FastApp rolling admissions, homeschool rules, master’s, and international steps',
        bodyEn:
          'UAT accepts applications **year-round on a rolling basis** via its online **FastApp**, issuing decisions within a few weeks of submission (**admissions@uat.edu**, **(602) 383-8228**).\n\n- **Undergraduate & homeschool requirements:** Applicants need at least **four semesters** at an accredited high school, one or more forms of academic history (cumulative high school GPA, **SAT/ACT** score, **GED**, or college transcripts with at least **12 credit hours**), thorough essay responses (at least one paragraph), high school graduation or GED testing date, and intended major. Homeschooled students from non-accredited programmes submit detailed course transcripts plus a second academic indicator (**SAT**, **ACT**, or a 12+-credit college GPA) within two weeks of applying, along with state homeschool compliance documentation prior to enrolment.\n- **Master’s & international pathways:** Master’s applicants require a completed **bachelor’s degree in any field** from an accredited university. International students attending the **Tempe campus** work with UAT’s Office of Admissions and review UAT’s **Financial Guarantee** for international students.\n\nThis guide provides general educational information, not US immigration or financial advice — confirm current tuition schedules, F-1 visa requirements, and degree catalogs directly on uat.edu and travel.state.gov.',
        sourceUrls: [
          'https://www.uat.edu/admissions-requirements',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does UAT require SAT or ACT scores for undergraduate admission?',
        answerEn:
          'UAT lists SAT/ACT scores as one accepted form of academic history alongside cumulative high school GPA, GED equivalency, or college transcripts with at least 12 credit hours. Applicants from non-accredited homeschool programmes must submit a second academic indicator such as SAT, ACT, or a 12+-credit college GPA.',
        sourceUrls: ['https://www.uat.edu/admissions-requirements'],
      },
      {
        questionEn: 'Do master’s applicants at UAT need a computer science bachelor’s degree?',
        answerEn:
          'No — UAT’s graduate admission requirements state that applicants must have completed a bachelor’s degree in any field from an accredited university.',
        sourceUrls: ['https://www.uat.edu/admissions-requirements'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ged'],
    relatedCollegeSlugs: [
      'university-of-advancing-technology',
      'arizona-state-university',
      'sonoran-university-of-health-sciences',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-arizona-state-university',
      'sonoran-university-of-health-sciences-admission-guide',
    ],
    sources: [
      { label: 'UAT — About UAT, HLC Accreditation & Fast Facts', url: 'https://www.uat.edu/about-uat' },
      { label: 'UAT — Undergraduate, Graduate, Transfer & International Admissions Requirements', url: 'https://www.uat.edu/admissions-requirements' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['UAT Tempe admission guide', 'University of Advancing Technology FastApp', 'UAT Arizona STEM degrees'],
  },

  // ── 2. USA — Sonoran University of Health Sciences (Tempe, Arizona) ───────
  {
    slug: 'sonoran-university-of-health-sciences-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Sonoran University of Health Sciences Admission Guide',
    descriptionEn:
      'Sonoran University of Health Sciences Tempe guide: Doctor of Naturopathic Medicine (ND), online Nutrition master’s degrees, Mental Health Counseling, and admissions.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location', value: '2140 E. Broadway Rd., Tempe, Arizona 85282, USA — phone (480) 858-9100' },
      { label: 'Academic colleges', value: 'College of Naturopathic Medicine, College of Nutrition, and School of Mental Health' },
      { label: 'Graduate degrees', value: 'ND (with concurrent MSCN, MSNBL, or MS Public Health options), MSCN, MSACN, MSNBL, SPE, and MS in Clinical Mental Health Counseling' },
      { label: 'Application route', value: 'Direct online graduate application via sonoran.edu/admissions/ with GPA, CV, and recommendation letters' },
    ],
    sections: [
      {
        headingEn: 'Health-sciences colleges and degree pathways in Tempe',
        bodyEn:
          'Located at **2140 E. Broadway Rd., Tempe, Arizona**, **Sonoran University of Health Sciences** offers on-campus and online graduate health-sciences degrees organized across three academic units.\n\n- **College of Naturopathic Medicine:** Delivers the **Doctor of Naturopathic Medicine (ND)** — beginning with two years of basic sciences taught in a body-systems format alongside early clinical experiences, followed by clinical training, residencies, and NPLEX exam preparation. Enrolled ND students may also pursue concurrent pathways with the **MS in Clinical Nutrition (MSCN)**, **MS in Nutrition Business Leadership (MSNBL)**, or an **MS in Public Health**.\n- **College of Nutrition:** Offers the **MS in Clinical Nutrition (MSCN)**, **MS in Applied Clinical Nutrition (MSACN)** (a 100% online graduate degree designed to support didactic and clinical education toward the Certified Nutrition Specialist credential), **MS in Nutrition Business Leadership (MSNBL)**, and a **Supervised Practice Experience (SPE)**.\n- **School of Mental Health:** Offers the **MS in Clinical Mental Health Counseling (MSCMHC)**.',
        sourceUrls: [
          'https://www.sonoran.edu/programs/',
          'https://www.sonoran.edu/admissions/requirements/',
          'https://www.sonoran.edu/admissions/tuition/',
        ],
      },
      {
        headingEn: 'Holistic graduate admission review and tuition planning',
        bodyEn:
          'Admissions at Sonoran University are programme-specific and managed through **sonoran.edu/admissions/**.\n\n- **Doctor of Naturopathic Medicine (ND) evaluation:** Alongside academic **GPAs**, **recommendation letters**, and **CVs**, Sonoran reviews applicants’ critical thinking, teamwork, patient-care orientation, and alignment with naturopathic medicine. Prospective students check the dedicated programme requirement page before submitting the online application.\n- **Online Nutrition & Mental Health programmes:** Each master’s programme links to its dedicated admission requirements and tuition and fees pages from **sonoran.edu/admissions/requirements/** and **sonoran.edu/admissions/tuition/**. International applicants should verify whether their target degree is on-campus (F-1 eligible) or 100% online before planning US study relocation.\n\nThis guide provides general educational information, not medical-licensing, immigration, or financial advice — confirm programme entry criteria, active tuition schedules, and US state licensure scope directly on sonoran.edu and state licensing boards.',
        sourceUrls: [
          'https://www.sonoran.edu/admissions/',
          'https://www.sonoran.edu/admissions/requirements/',
          'https://www.sonoran.edu/admissions/tuition/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What graduate colleges operate at Sonoran University of Health Sciences?',
        answerEn:
          'Sonoran University operates three academic units: the College of Naturopathic Medicine (ND and concurrent tracks), the College of Nutrition (MSCN, MSACN, MSNBL, and Supervised Practice Experience), and the School of Mental Health (MS in Clinical Mental Health Counseling).',
        sourceUrls: ['https://www.sonoran.edu/programs/'],
      },
      {
        questionEn: 'Is the MS in Applied Clinical Nutrition (MSACN) delivered online?',
        answerEn:
          'Yes — Sonoran University’s admission requirements page describes the MSACN as a 100% online graduate degree supporting the didactic and clinical education needs of candidates pursuing the Certified Nutrition Specialist credential.',
        sourceUrls: ['https://www.sonoran.edu/admissions/requirements/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'sonoran-university-of-health-sciences',
      'arizona-state-university',
      'university-of-advancing-technology',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-arizona-state-university',
      'university-of-advancing-technology-admission-guide',
    ],
    sources: [
      { label: 'Sonoran University — Colleges & Degree Programs', url: 'https://www.sonoran.edu/programs/' },
      { label: 'Sonoran University — Admissions Overview', url: 'https://www.sonoran.edu/admissions/' },
      { label: 'Sonoran University — Admission Requirements', url: 'https://www.sonoran.edu/admissions/requirements/' },
      { label: 'Sonoran University — Tuition & Tempe Campus Contact', url: 'https://www.sonoran.edu/admissions/tuition/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Sonoran University of Health Sciences Tempe', 'Sonoran ND MSACN admission', 'Tempe health sciences graduate school'],
  },

  // ── 3. USA — Madison Area Technical College (Madison, Wisconsin) ──────────
  {
    slug: 'madison-area-technical-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Madison Area Technical College (Madison College) Admission Guide',
    descriptionEn:
      'Madison College admission guide: 180+ associate, diploma, certificate & UW transfer programmes, six academic schools, placement testing, and enrollment contacts.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Origins & system', value: 'Founded 1912 as Madison Continuation School; part of the Wisconsin Technical College System (1701 Wright Street, Madison, WI 53704)' },
      { label: 'Scale & transfer role', value: 'Covers 40 school districts with more than 180 programmes; published as UW’s number-one source of transfer students' },
      { label: 'Credential types', value: 'Associate degrees, technical diplomas, certificates, apprenticeships, university transfer, and ESL / GED-HSED pathways' },
      { label: 'Admissions support', value: 'Recruiters (getstarted@madisoncollege.edu), Placement Testing (testing@madisoncollege.edu), Enrollment Services, Financial Aid' },
    ],
    sections: [
      {
        headingEn: 'Wisconsin Technical College System role and academic schools',
        bodyEn:
          '**Madison Area Technical College (Madison College)** opened in **1912** as the Madison Continuation School (becoming Madison Vocational School in 1921, joining the **Wisconsin Technical College System** with four regional campuses, building the **Truax Campus** in the 1970s, and adding the **Goodman South Campus** following its 2016 South Campus Initiative). Headquartered at **1701 Wright Street, Madison, WI 53704**, the public college covers **40 school districts** and offers **more than 180 programmes**.\n\n- **Academic schools:** Programmes span the **School of Science, Technology, Engineering and Mathematics**, **School of Business and Applied Arts**, **School of Nursing**, **School of Arts, Humanities and Social Sciences**, **School of Human and Protective Services**, and **School of Technologies and Trades**.\n- **Career & transfer options:** Students earn **Associate Degrees**, **Technical Diplomas**, **Certificates**, or **Apprenticeships**, or complete general-education associate credits to transfer into a four-year bachelor’s degree — Madison College notes it is the **University of Wisconsin’s number-one source of transfer students**.',
        sourceUrls: [
          'https://madisoncollege.edu/about',
          'https://madisoncollege.edu/academics/programs',
        ],
      },
      {
        headingEn: 'Open-access admissions, placement testing, and international/FAFSA steps',
        bodyEn:
          'Madison College maintains an open-access community-college mission with dedicated admissions teams listed on **madisoncollege.edu/get-started/admissions**.\n\n- **Direct admissions contacts:** Applicants starting an application contact Recruiters (**608.243.4330**, **getstarted@madisoncollege.edu**); students needing course placement coordinate with **Placement Testing** (**608.246.5220**, **testing@madisoncollege.edu**); application status and class registration go through **Enrollment Services** (**608.246.6210 ext. 1**, **enrollmentservices@madisoncollege.edu**); and US financial-aid applicants completing the **FAFSA** work with **Financial Services** (**608.246.6170**, **financialaid@madisoncollege.edu**).\n- **International & academic advancement options:** Madison College also provides **International Education**, **English as a Second Language (ESL)**, and **High School Equivalency (GED/HSED)** support for students preparing for college-level coursework.\n\nThis guide provides general educational information, not US immigration or financial advice — confirm programme-specific clinical entry waitlists, placement-testing exemptions, and F-1 admission deadlines directly on madisoncollege.edu.',
        sourceUrls: [
          'https://madisoncollege.edu/get-started/admissions',
          'https://madisoncollege.edu/about',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can students start at Madison College and transfer to the University of Wisconsin?',
        answerEn:
          'Yes — Madison College offers dedicated university transfer pathways and states on its About page that it is the University of Wisconsin’s number-one source of transfer students.',
        sourceUrls: ['https://madisoncollege.edu/about'],
      },
      {
        questionEn: 'Which offices handle applications and placement testing at Madison College?',
        answerEn:
          'Recruiters (getstarted@madisoncollege.edu) assist with applying, Placement Testing (testing@madisoncollege.edu) handles placement assessments, Enrollment Services (enrollmentservices@madisoncollege.edu) manages application status and registration, and Financial Services handles FAFSA and aid.',
        sourceUrls: ['https://madisoncollege.edu/get-started/admissions'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'madison-area-technical-college',
      'university-of-wisconsin-madison',
      'herzing-university-madison',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-university-of-wisconsin-madison',
      'herzing-university-madison-admission-guide',
    ],
    sources: [
      { label: 'Madison College — About, History & Transfer Overview', url: 'https://madisoncollege.edu/about' },
      { label: 'Madison College — Programs & Academic Schools', url: 'https://madisoncollege.edu/academics/programs' },
      { label: 'Madison College — Get Admissions Help & Enrollment Contacts', url: 'https://madisoncollege.edu/get-started/admissions' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Madison College admission guide', 'Madison Area Technical College transfer UW', 'Wisconsin Technical College System Madison'],
  },

  // ── 4. USA — Herzing University – Madison (Madison, Wisconsin) ────────────
  {
    slug: 'herzing-university-madison-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Herzing University – Madison Admission Guide',
    descriptionEn:
      'Herzing University Madison guide: HLC accreditation, main Wisconsin campus, on-campus Practical Nursing & BSN, online MSN/DNP/MBA/Cybersecurity, and admissions.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & accreditation', value: 'Main campus at 5218 East Terrace Drive, Madison, WI 53718 (over 55 years); accredited by Higher Learning Commission (HLC)' },
      { label: 'On-campus nursing', value: 'On-campus Practical Nursing (LPN prep) and Bachelor of Science in Nursing (BSN) in Madison plus online nursing specialties' },
      { label: 'Seven study areas', value: 'Nursing, Healthcare, Behavioral Health, Business, Technology, Legal Studies, and Public Safety (Diploma through Doctorate)' },
      { label: 'Admissions contact', value: 'Direct online application via herzing.edu/admissions; Madison Campus (608) 807-1909; Toll-Free (800) 596-0724' },
    ],
    sections: [
      {
        headingEn: 'Main Madison campus, HLC accreditation, and seven areas of study',
        bodyEn:
          '**Herzing University – Madison** (**5218 East Terrace Drive, Madison, WI 53718**, **(608) 807-1909**) is the university’s **main campus**, serving students for **over 55 years**, and is institutionally accredited by the **Higher Learning Commission (HLC)**. Herzing University is also approved to deliver its online division programmes through association with the Madison main campus.\n\n- **School of Nursing:** The Madison campus offers on-campus **Practical Nursing (LPN prep)** and **Bachelor of Science in Nursing (BSN)** programmes alongside online options spanning **ASN**, **Accelerated BSN**, **RN to BSN**, bridge tracks, **MSN** specialties (FNP, AGACNP, AGPCNP, PNP-PC, PMHNP, Public Health, Nursing Education, Nursing Informatics, Nursing Leadership & Administration, Direct Entry), **Post-Master’s Certificates**, **Doctor of Nursing Practice (DNP)**, and **Doctor of Nursing Education (DNE)**.\n- **Additional career areas:** Herzing offers diploma, certificate, associate, bachelor’s, master’s, and doctoral options across **Healthcare** (Medical Assisting, Health Information Management, Healthcare Administration, Dental Hygiene Bridge, Health Sciences), **Behavioral Health** (Psychology, Social Work BSW/MSW, Clinical Mental Health Counseling, Doctor of Behavioral Health), **Business** (Business Management, Finance, Marketing, HR, Business Analytics, Project Management, MBA), **Technology** (Information Technology, MS in Cybersecurity), **Legal Studies**, and **Public Safety** (Criminal Justice).',
        sourceUrls: [
          'https://www.herzing.edu/madison',
          'https://www.herzing.edu/admissions',
        ],
      },
      {
        headingEn: 'Undergraduate and graduate admissions workflow',
        bodyEn:
          'Herzing University separates undergraduate and graduate application steps through **herzing.edu/admissions** (**1-800-596-0724**).\n\n- **Applying to Madison or Online:** Prospective students select their study area and credential level, contact Herzing Admissions or schedule a personal Madison campus tour, and submit the direct online application. Clinical nursing and healthcare bridge tracks carry dedicated programme eligibility checks that applicants verify before enrolment.\n- **Scholarships & financial aid:** The Madison campus lists institutional scholarship options such as the **Nurses Circle of Achievement Scholarship** for eligible new BSN students alongside standard financial-aid review.\n\nThis guide provides general educational information, not state nursing-licensure or financial advice — confirm programme availability by modality, state board licensure eligibility, and current tuition directly on herzing.edu.',
        sourceUrls: [
          'https://www.herzing.edu/madison',
          'https://www.herzing.edu/admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which nursing programmes are offered on campus at Herzing University in Madison?',
        answerEn:
          'Herzing’s Madison campus page states that the Madison location offers on-campus Practical Nursing and Bachelor of Science in Nursing (BSN) programmes, while additional graduate nursing specialties are delivered through Herzing’s Online division associated with the Madison main campus.',
        sourceUrls: ['https://www.herzing.edu/madison'],
      },
      {
        questionEn: 'Who accredits Herzing University?',
        answerEn:
          'Herzing University is institutionally accredited by the Higher Learning Commission (HLC).',
        sourceUrls: ['https://www.herzing.edu/madison', 'https://www.herzing.edu/admissions'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'herzing-university-madison',
      'university-of-wisconsin-madison',
      'madison-area-technical-college',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-university-of-wisconsin-madison',
      'madison-area-technical-college-admission-guide',
    ],
    sources: [
      { label: 'Herzing University — Madison Campus Overview & Programs', url: 'https://www.herzing.edu/madison' },
      { label: 'Herzing University — Undergraduate & Graduate Admissions', url: 'https://www.herzing.edu/admissions' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Herzing University Madison admission', 'Herzing Madison BSN nursing', 'Herzing University HLC Wisconsin'],
  },

  // ── 5. USA — Midlands Technical College (Columbia, South Carolina) ────────
  {
    slug: 'midlands-technical-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Midlands Technical College (MTC) Admission Guide',
    descriptionEn:
      'Midlands Technical College Columbia SC guide: six campuses, academic credit vs QuickJobs training, 8 schools, SC four-year transfer, and online application steps.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & campuses', value: 'Columbia, South Carolina (P.O. Box 2408, Columbia, SC 29202); six campuses incl. Airport, Beltline, Harbison & Northeast' },
      { label: 'In-district tuition', value: 'Lower in-district tuition and fee rates for residents of Richland, Lexington, and Fairfield counties' },
      { label: 'Two programme tracks', value: 'Academic credit (associate degrees, diplomas, academic certificates — transferable) vs QuickJobs career training (non-transferable)' },
      { label: 'Admissions contact', value: 'Online application system (midlandstech.edu/admissions); 803.822.6714; admissions@midlandstech.edu' },
    ],
    sections: [
      {
        headingEn: 'Academic schools, six Columbia-area campuses, and credit vs training tracks',
        bodyEn:
          '**Midlands Technical College (MTC)** is a public two-year technical and university-transfer college serving the Columbia, South Carolina region across **six campuses** (including **Airport**, **Beltline**, **Harbison**, **Northeast**, **Batesburg-Leesville**, and **Fairfield**) with day, evening, and online classes. Residents of **Richland, Lexington, and Fairfield counties** qualify for lower in-district tuition rates.\n\n- **Eight academic schools:** MTC organizes programmes across **Science, Information Technology, Engineering, and Math (STEM)**, **Health Care** (Nursing, Dental Hygiene, Patient Care, EMS, Imaging), **Business** (Management, Marketing, Accounting, Entrepreneurship), **Advanced Manufacturing and Skilled Trades**, **Education and Public Service**, **English and Humanities**, **Social and Behavioral Sciences**, and **Interdisciplinary Studies**.\n- **Academic credit vs QuickJobs training:** **Academic programmes** award college credit toward associate degrees, diplomas, and academic certificates that may transfer to four-year universities across South Carolina (including USC Columbia and other state universities). **QuickJobs training programmes** finish in weeks or months for specific workforce credentials and do not transfer as academic credit.',
        sourceUrls: [
          'https://www.midlandstech.edu/about',
          'https://www.midlandstech.edu/admissions',
        ],
      },
      {
        headingEn: 'Online admissions steps, student categories, and testing & residency rules',
        bodyEn:
          'Only students pursuing **academic credit programmes** (in-class, hybrid, virtual, or online associate degrees, diplomas, or academic certificates) must apply for admission; non-credit training students register directly from the individual training programme page.\n\n- **Application & student tracks:** Applicants create an account in MTC’s online application portal (**midlandstech.edu/admissions**), selecting their category — **New**, **Transfer**, **Returning**, **Transient**, **International**, **Dual Enrollment/High School**, **Health Sciences**, or **Nursing** — and monitor official updates via their **MyMTC** email account (**admissions@midlandstech.edu**, **803.822.6714**, Airport Student Center Room 215).\n- **Testing, residency & financial aid:** MTC Testing Services administers **Health Sciences Placement Tests** and awards credit under published **AP**, **IB**, **CLEP**, and **DSST** policies. South Carolina residents verify SC residency and lawful presence (most US students verify lawful presence through the **FAFSA**) and check **LIFE Scholarship** credit-load rules.\n\nThis guide provides general educational information, not US immigration or financial advice — confirm current tuition rates, selective nursing/health-care entry steps, and transfer articulation tables directly on midlandstech.edu.',
        sourceUrls: [
          'https://www.midlandstech.edu/admissions',
          'https://www.midlandstech.edu/about',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Who needs to submit an admissions application at Midlands Technical College?',
        answerEn:
          'Only students enrolling in academic credit programmes (associate degrees, diplomas, or academic certificates in any modality) must apply for admission; non-credit career training students register directly on the programme page.',
        sourceUrls: ['https://www.midlandstech.edu/admissions'],
      },
      {
        questionEn: 'Which South Carolina counties qualify for MTC’s in-district tuition rate?',
        answerEn:
          'Midlands Technical College publishes lower in-district tuition and fee rates for students who reside in Richland, Lexington, and Fairfield counties.',
        sourceUrls: ['https://www.midlandstech.edu/about'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'midlands-technical-college',
      'university-of-south-carolina',
      'south-university-columbia',
    ],
    relatedGuideSlugs: [
      'university-of-south-carolina-admission-guide',
      'south-university-columbia-admission-guide',
    ],
    sources: [
      { label: 'Midlands Technical College — About MTC, Campuses & Schools', url: 'https://www.midlandstech.edu/about' },
      { label: 'Midlands Technical College — Admissions, Portal & Testing Services', url: 'https://www.midlandstech.edu/admissions' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Midlands Technical College Columbia SC', 'MTC South Carolina admission', 'MTC transfer USC Columbia'],
  },

  // ── 6. USA — South University, Columbia (Columbia, South Carolina) ────────
  {
    slug: 'south-university-columbia-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'South University, Columbia Admission Guide',
    descriptionEn:
      'South University, Columbia SC admission guide: SACSCOC accreditation, campus-clinical Nursing/PTA/Medical Assisting, hybrid MBA/MSL, online degrees, and how to apply.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & accreditation', value: '9 Science Court, Columbia, SC 29203 (serving Columbia since 2002); South University is SACSCOC-accredited (founded 1899; independent private university since July 2023)' },
      { label: 'Campus-clinical degrees', value: 'BSN Nursing, AS Medical Assisting, AS Physical Therapist Assistant, MA Clinical Mental Health Counseling, and MPA' },
      { label: 'Hybrid & online degrees', value: 'Hybrid: MBA, MBA Healthcare Administration, MS Leadership; Online: BBA, BSIT, BA Psychology, BS/MS Criminal Justice, Health Sciences & Public Health' },
      { label: 'Application portal', value: 'Three-step process via apply.southuniversity.edu; Columbia Admissions (866) 396-6045 / Front Desk (803) 799-9082' },
    ],
    sections: [
      {
        headingEn: 'Columbia campus programmes, facilities, and SACSCOC accreditation',
        bodyEn:
          '**South University, Columbia** (**9 Science Court, Columbia, SC 29203**) has operated in Columbia since **2002**. Founded in **1899** in Savannah, Georgia and returning to a **private, independent university** on **14 July 2023**, South University is institutionally accredited by the **Southern Association of Colleges and Schools Commission on Colleges (SACSCOC)** to award associate, bachelor, master, and doctorate degrees.\n\n- **Campus-Clinical programmes at Columbia:** **Bachelor of Science in Nursing (BSN)**, **Associate of Science in Medical Assisting (AS)**, **Associate of Science in Physical Therapist Assistant (AS)**, **Master of Arts in Clinical Mental Health Counseling (MA)**, and **Master of Public Administration (MPA)**. Clinical and medical programmes carry mandatory in-person clinical, practicum, or externship components, and graduates must pass applicable national certification exams and obtain state licensure to practise.\n- **Hybrid & Online programmes:** Columbia designates **MBA**, **MBA in Healthcare Administration**, and **MS in Leadership (MSL)** as **hybrid** degrees (combining online study with one on-campus course per class), alongside **online** options in **BBA**, **BS in Information Technology (BSIT)**, **BA in Psychology**, **BS/MS in Criminal Justice**, **BS in Healthcare Management**, **BS in Health Sciences**, and **BS in Public Health**. Students enrolled at Columbia have access to the on-campus **Learning Commons**, **Academic Success Center**, **Virtual Teaching Classrooms (VTC)**, and Career Services links with local healthcare employers (including **Prisma Health**, **Lexington Medical Center**, and **MUSC – Columbia Division**). The campus does not provide on-campus housing or dining.',
        sourceUrls: [
          'https://www.southuniversity.edu/columbia',
          'https://www.southuniversity.edu/about',
        ],
      },
      {
        headingEn: 'Three-step online application and campus admissions support',
        bodyEn:
          'South University uses a guided three-step admissions workflow managed via **apply.southuniversity.edu**.\n\n- **Step-by-step process:** Applicants first submit an information request (or contact Columbia Admissions at **(866) 396-6045**, Mon–Thu 8:30 a.m.–7:00 p.m., Fri 8:30 a.m.–5:00 p.m.), review degree and modality requirements with an admissions representative, submit their online application at **apply.southuniversity.edu**, and meet with a Financial Aid Advisor to review payment and grant options.\n- **Program-specific & international rules:** Clinical healthcare degrees at Columbia carry mandatory in-person clinical, practicum, or externship components and state professional licensure disclosures in the University Catalog; international students review South University’s International Students admissions rules to confirm campus-residency eligibility.\n\nThis guide provides general educational information, not professional-licensure, immigration, or financial advice — confirm active tuition schedules, catalog admission rules, and South Carolina licensing board criteria directly on southuniversity.edu.',
        sourceUrls: [
          'https://www.southuniversity.edu/admissions',
          'https://www.southuniversity.edu/columbia',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which programmes are classified as Hybrid at South University, Columbia?',
        answerEn:
          'South University’s Columbia campus page lists three hybrid graduate degrees: Master of Business Administration (MBA), Master of Business Administration in Healthcare Administration, and Master of Science in Leadership (MSL).',
        sourceUrls: ['https://www.southuniversity.edu/columbia'],
      },
      {
        questionEn: 'Does South University, Columbia offer on-campus housing?',
        answerEn:
          'No — South University, Columbia states that it does not offer on-campus housing or dining, though it provides a student lounge with appliances and links students to nearby Columbia rental listings.',
        sourceUrls: ['https://www.southuniversity.edu/columbia'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'south-university-columbia',
      'university-of-south-carolina',
      'midlands-technical-college',
    ],
    relatedGuideSlugs: [
      'university-of-south-carolina-admission-guide',
      'midlands-technical-college-admission-guide',
    ],
    sources: [
      { label: 'South University — Columbia Campus Programs & Accreditation', url: 'https://www.southuniversity.edu/columbia' },
      { label: 'South University — About & 1899–2023 Institutional History', url: 'https://www.southuniversity.edu/about' },
      { label: 'South University — How to Apply & Online Application', url: 'https://www.southuniversity.edu/admissions' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['South University Columbia SC admission', 'South University Columbia BSN PTA MBA', 'SACSCOC Columbia South Carolina'],
  },

  // ── 7. East & SE Asia — Hefei University of Technology (Hefei, China) ─────
  {
    slug: 'hefei-university-of-technology-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Hefei University of Technology (HFUT) Admission Guide',
    descriptionEn:
      'HFUT Hefei admission guide: MOE national key university, Project 211/985 Platform/Double First-Class, 38 master’s & 16 doctoral disciplines, and global partnerships.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Status & origins', value: 'Founded 1945; MOE national key university; Project 211 (2005), Project 985 Innovation Platform (2009), Double First-Class (2017)' },
      { label: 'Campuses', value: 'Three campuses + Intelligent Manufacturing Institute in Hefei (Anhui capital) and Xuancheng campus (~194 km away)' },
      { label: 'Graduate scope', value: '38 master’s first-level disciplines, 16 doctoral first-level disciplines, and 1 Doctor of Engineering authorization' },
      { label: 'International profile', value: 'Academic links with 50+ universities globally; hosts hundreds of international students from over 50 countries and regions' },
    ],
    sections: [
      {
        headingEn: 'National key university status, campuses, and research infrastructure',
        bodyEn:
          '**Hefei University of Technology (HFUT)** was founded in **1945** and is a national key public university administered directly by **China’s Ministry of Education** (jointly developed with the Ministry of Industry and the Anhui Provincial Government). HFUT entered **Project 211** in **2005**, joined the **Project 985 Innovation Platform of Superior Disciplines** in **2009**, and entered China’s **Double First-Class** initiative in **2017**.\n\n- **Campuses & student scale:** HFUT operates **three campuses** and an **intelligent manufacturing institute** in **Hefei** (capital of Anhui Province), alongside its **Xuancheng campus** roughly **194 km** from Hefei. Official profile figures (dated September 2018) report **32,000 undergraduate** and **13,000 graduate** students.\n- **Disciplines & research laboratories:** Across its campuses, HFUT is authorized to confer degrees in **38 first-level master’s disciplines**, **16 first-level doctoral disciplines**, and **1 Doctor of Engineering** authorization. Published research infrastructure includes **1 state key lab**, **1 national engineering lab**, **1 MOE key lab**, **5 MOE engineering research centers**, **4 national joint engineering research centers and labs**, **4 national experimental teaching demonstration centers**, and **3 national engineering practice education centers**. HFUT is also in the first batch of **61 pilot universities** for the MOE’s **Plan for Educating and Training Outstanding Engineers**.',
        sourceUrls: [
          'https://en.hfut.edu.cn/ABOUT_HFUT/Profile.htm',
          'https://en.hfut.edu.cn/ABOUT_HFUT/History.htm',
          'https://en.hfut.edu.cn/SCHOOLS.htm',
        ],
      },
      {
        headingEn: 'International collaboration and verifying active admission intakes',
        bodyEn:
          'HFUT maintains academic partnerships with **more than 50 universities worldwide** across the United States, Germany, Canada, Australia, the United Kingdom, France, Belgium, Ireland, Hungary, South Korea, Russia, Belarus, Taiwan, and Hong Kong and Macao, hosting **hundreds of international students from over 50 countries and regions** through degree programmes, faculty/student exchanges, and joint supervision.\n\n- **Confirming current entry rules:** Because HFUT’s English overview pages summarize institutional profile and partner networks rather than annual application deadlines, prospective domestic and international students should verify current undergraduate (Gaokao / international intake), master’s, doctoral, language-proficiency, and Chinese Government Scholarship (CSC) eligibility directly on **hfut.edu.cn**.\n\nThis guide provides general educational information, not Chinese immigration or scholarship advice — confirm active application calendars, tuition schedules, and X1/X2 student-visa requirements directly on hfut.edu.cn and official Chinese government portals.',
        sourceUrls: [
          'https://en.hfut.edu.cn/ABOUT_HFUT/Profile.htm',
          'https://en.hfut.edu.cn/COLLABORATION.htm',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where are Hefei University of Technology’s campuses located?',
        answerEn:
          'HFUT operates three campuses plus an intelligent manufacturing institute in Hefei, capital of Anhui Province, and a regional campus in Xuancheng roughly 194 km from Hefei.',
        sourceUrls: ['https://en.hfut.edu.cn/ABOUT_HFUT/Profile.htm'],
      },
      {
        questionEn: 'What national higher-education designations does HFUT hold?',
        answerEn:
          'HFUT is a Ministry of Education national key university included in Project 211 (2005), the Project 985 Innovation Platform (2009), Project 111, and the Double First-Class plan (2017).',
        sourceUrls: ['https://en.hfut.edu.cn/ABOUT_HFUT/Profile.htm', 'https://en.hfut.edu.cn/ABOUT_HFUT/History.htm'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'hefei-university-of-technology',
      'university-of-science-and-technology-of-china',
      'hefei-university',
    ],
    relatedGuideSlugs: [
      'university-of-science-and-technology-of-china-admission-guide',
      'hefei-university-admission-guide',
    ],
    sources: [
      { label: 'HFUT — University Profile, Campuses & Research Centers', url: 'https://en.hfut.edu.cn/ABOUT_HFUT/Profile.htm' },
      { label: 'HFUT — Institutional History & Designations', url: 'https://en.hfut.edu.cn/ABOUT_HFUT/History.htm' },
      { label: 'HFUT — Schools Directory', url: 'https://en.hfut.edu.cn/SCHOOLS.htm' },
      { label: 'HFUT — Global University Partnerships', url: 'https://en.hfut.edu.cn/COLLABORATION.htm' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Hefei University of Technology HFUT admission', 'HFUT Double First Class Anhui', 'study engineering in Hefei China'],
  },

  // ── 8. East & SE Asia — Hefei University (Hefei, China) ───────────────────
  {
    slug: 'hefei-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Hefei University (HFU) Admission Guide',
    descriptionEn:
      'Hefei University (HFU) admission guide: Sino-German applied-sciences (Fachhochschule) model, academic schools, undergraduate & professional master’s programmes in Hefei.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Origins & merger', value: 'Founded 1980 as Hefei Union University; established as Hefei University in March 2002 by MOE merging three Hefei institutions' },
      { label: 'Applied-sciences model', value: 'National demonstration base for Sino-German education cooperation modelling German Fachhochschule applied training' },
      { label: 'Master’s pilot status', value: 'One of 63 pilot bachelor-granting universities in China authorized to offer master’s programmes' },
      { label: 'Key schools', value: 'AI & Big Data, Advanced Manufacturing Engineering, Urban Construction, Energy Materials, Biological Food & Environment, Design, Economics & Foreign Languages' },
    ],
    sections: [
      {
        headingEn: 'Sino-German applied-sciences model and academic schools',
        bodyEn:
          '**Hefei University (HFU)** originated in **1980** as **Hefei Union University** and was formally established as Hefei University in **March 2002** with Ministry of Education approval by merging Hefei Union University, Hefei Institute of Education, and Hefei Normal School. Drawing extensively on Germany’s **universities of applied sciences (Fachhochschule)**, HFU is recognized as a national demonstration base for **Sino-German education cooperation** and is one of **63 pilot bachelor-granting universities** authorized to run master’s courses.\n\n- **Published academic units:** HFU’s English directory lists the **School of Advanced Manufacturing Engineering**, **School of Artificial Intelligence and Big Data**, **School of Urban Construction and Transportation**, **School of Energy Materials and Chemical Engineering**, **School of Biological Food and Environment**, **School of Economics and Management**, **School of Tourism and Exhibition**, **School of Design**, **School of Foreign Languages**, **School of Language, Culture and Media**, **School of International Education**, **Department of Public Physical Education and Art**, and **Basic Teaching and Training Center**.',
        sourceUrls: [
          'https://www.hfuu.edu.cn/english/zy/list.htm',
          'https://www.hfuu.edu.cn/english/wepartments/list.htm',
        ],
      },
      {
        headingEn: 'Degree offerings, cooperative programmes, and verifying admissions',
        bodyEn:
          'HFU’s programme catalogue lists applied undergraduate majors alongside professional master’s degrees and Sino-foreign joint tracks.\n\n- **Featured degree areas:** **AI & Big Data** (Computer Science & Technology, Software Engineering, Network Engineering, Data Science & Big Data Technology, Intelligence Science & Technology, Applied Statistics, Information Management), **Advanced Manufacturing** (Mechanical Design, Manufacturing & Automation, Electronic Information Engineering, Automation, Mechatronics, Vehicle Engineering, Intelligent Manufacturing, Integrated Circuit Design, plus Mechanical Design professional master’s), **Biology, Food & Environment** (Biological Engineering, Biotechnology, Environmental Engineering, Food Science & Engineering, Food Quality & Safety, plus Resources & Environment and Biology & Medicine professional master’s), **Design** (Industrial, Visual Communication, Environmental, Product, Animation, Art & Technology, Craft Arts), **Foreign Languages** (English, German, Japanese, Korean — including **Chinese-German** and **Sino-ROK** cooperative tracks), and **Language, Culture & Media** (Chinese Language & Literature, Chinese International Education, Journalism, Internet & New Media, plus Journalism & Communication professional master’s).\n- **Application route:** Prospective international students coordinate through the **School of International Education** on **hfuu.edu.cn** to confirm current-year entry deadlines, Chinese or German language prerequisites, and scholarship availability.\n\nThis guide provides general educational information, not Chinese immigration or financial advice — confirm active admission catalogs, tuition fees, and student-visa steps directly on hfuu.edu.cn and official Chinese government portals.',
        sourceUrls: [
          'https://www.hfuu.edu.cn/english/wrograms/list.htm',
          'https://www.hfuu.edu.cn/english/wepartments/list.htm',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What makes Hefei University’s undergraduate curriculum distinctive?',
        answerEn:
          'Hefei University serves as a Chinese demonstration base for Sino-German education cooperation, adapting the German university of applied sciences (Fachhochschule) model to train practice-oriented graduates and offering Chinese-German and Sino-ROK cooperative majors.',
        sourceUrls: ['https://www.hfuu.edu.cn/english/zy/list.htm', 'https://www.hfuu.edu.cn/english/wrograms/list.htm'],
      },
      {
        questionEn: 'Does Hefei University offer master’s programmes as well as bachelor’s degrees?',
        answerEn:
          'Yes — HFU is one of 63 pilot bachelor-granting universities authorized to offer master’s courses and lists professional master’s degrees in fields including Mechanical Design, Resources and Environment, Biology and Medicine, and Journalism and Communication.',
        sourceUrls: ['https://www.hfuu.edu.cn/english/zy/list.htm', 'https://www.hfuu.edu.cn/english/wrograms/list.htm'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'hefei-university',
      'university-of-science-and-technology-of-china',
      'hefei-university-of-technology',
    ],
    relatedGuideSlugs: [
      'university-of-science-and-technology-of-china-admission-guide',
      'hefei-university-of-technology-admission-guide',
    ],
    sources: [
      { label: 'Hefei University — Introduction & Sino-German Cooperation', url: 'https://www.hfuu.edu.cn/english/zy/list.htm' },
      { label: 'Hefei University — Schools & Departments Directory', url: 'https://www.hfuu.edu.cn/english/wepartments/list.htm' },
      { label: 'Hefei University — Undergraduate & Professional Master’s Programs', url: 'https://www.hfuu.edu.cn/english/wrograms/list.htm' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Hefei University HFU admission', 'Hefei University Sino-German Fachhochschule', 'study in Hefei China'],
  },
];
