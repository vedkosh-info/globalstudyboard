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

  // ── 9. India — University of Jammu (Jammu, Jammu and Kashmir) ─────────────
  {
    slug: 'university-of-jammu-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'University of Jammu Admission Guide',
    descriptionEn:
      'University of Jammu admission guide: 1969 statutory origins, NAAC A++ grade, 11 faculties, UIET Kathua, MBA/BA LLB/UG/PG/Ph.D. portals, and international admissions.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Origins & accreditation', value: 'Established 1969 via Kashmir and Jammu Universities Act 1969; accredited NAAC A++ Grade' },
      { label: 'Location', value: 'Baba Saheb Ambedkar Road, Jammu Tawi, Jammu and Kashmir 180006, India' },
      { label: 'Faculties', value: '11 faculties spanning Sciences, Life Sciences, Mathematical Science, Engineering (UIET Kathua), Business Studies, Law, Medicine, Social Science, Arts, Education & Fine Arts' },
      { label: 'Admission portals', value: 'UG Admission, PG Admission, MBA Admission 2026–27, BA LLB, Ph.D., International Students, and Distance/Online Education (helpdesk@jammuuniversity.ac.in)' },
    ],
    sections: [
      {
        headingEn: '1969 statutory university structure and 11 academic faculties',
        bodyEn:
          'The **University of Jammu** came into existence in **1969** under the **Kashmir and Jammu Universities Act 1969** following the bifurcation of the erstwhile University of Jammu and Kashmir. Accredited with a **NAAC A++ Grade**, the university operates from **Baba Saheb Ambedkar Road, Jammu Tawi (J&K – 180006)** alongside offsite campuses, a **Centre for Distance and Online Education**, and affiliated colleges.\n\n- **Published faculties:** **Faculty of Sciences** (Chemistry, Geology, Geography, Home Science, Physics, Electronics, Remote Sensing & GIS), **Faculty of Life Sciences** (School of Biotechnology, Botany, Environmental Science, Zoology, Institute of Human Genetics), **Faculty of Mathematical Science** (Mathematics, Statistics, Computer Science & IT), **Faculty of Engineering** (**University Institute of Engineering and Technology, Kathua**), **Faculty of Business Studies** (**The Business School**, School of Hospitality & Tourism Management, Commerce, International Centre for Cross Cultural Research & HRM), **Faculty of Law** (Department of Law, **The Law School**), **Faculty of Social Science** (Economics, History, Political Science, Library & Information Science, Psychology, Philosophy, Sociology, Lifelong Learning), **Faculty of Arts/Oriental Languages** (Dogri, English, Hindi, Punjabi, Sanskrit, Urdu, Journalism & Media Studies, Foreign Languages), **Faculty of Education**, **Faculty of Medicine**, **Faculty of Music and Fine Arts**, and **Five Year UG-PG Integrated Programmes**.',
        sourceUrls: [
          'https://www.jammuuniversity.ac.in/university/about-university',
          'https://www.jammuuniversity.ac.in/academics/faculties',
          'https://www.jammuuniversity.ac.in/academics/academics-ju',
        ],
      },
      {
        headingEn: 'UG, PG, MBA, BA LLB, Ph.D., and international admission routes',
        bodyEn:
          'Admissions are organized by programme level under the University of Jammu’s **Academics** and **Admissions** menus (**helpdesk@jammuuniversity.ac.in**).\n\n- **Domestic portals:** Separate admission links operate for **UG Admission**, **PG Admission**, **MBA Admission 2026–27**, **BA LLB / B.Ed.**, **Open Electives**, and **Ph.D. Admissions**, aligned with **NEP** frameworks and the **Academic Bank of Credits (ABC) / NAD**.\n- **International students:** Foreign applicants apply through the dedicated **Admission: International Students** route on **jammuuniversity.ac.in** and confirm degree equivalence, hostel availability, and Indian student-visa requirements before enrolment.\n\nThis guide provides general educational information, not legal or immigration advice — confirm active entrance-exam criteria, counselling dates, and fee notifications directly on jammuuniversity.ac.in.',
        sourceUrls: [
          'https://www.jammuuniversity.ac.in/academics/academics-ju',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What NAAC accreditation grade does the University of Jammu hold?',
        answerEn:
          'The University of Jammu’s About page states that the university is accredited as an A++ Grade University by the National Assessment and Accreditation Council (NAAC) of India.',
        sourceUrls: ['https://www.jammuuniversity.ac.in/university/about-university'],
      },
      {
        questionEn: 'Does the University of Jammu offer engineering, law, and management programmes?',
        answerEn:
          'Yes — its Faculties directory lists the Faculty of Engineering (UIET Kathua), Faculty of Law (Department of Law and The Law School), and Faculty of Business Studies (The Business School, Hospitality & Tourism Management, and Commerce).',
        sourceUrls: ['https://www.jammuuniversity.ac.in/academics/faculties'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'university-of-jammu',
      'iim-jammu',
      'cluster-university-of-jammu',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iim-jammu',
      'cluster-university-of-jammu-admission-guide',
    ],
    sources: [
      { label: 'University of Jammu — About University (1969 Act & NAAC A++)', url: 'https://www.jammuuniversity.ac.in/university/about-university' },
      { label: 'University of Jammu — Faculties & Departments', url: 'https://www.jammuuniversity.ac.in/academics/faculties' },
      { label: 'University of Jammu — Academics & Admission Portals', url: 'https://www.jammuuniversity.ac.in/academics/academics-ju' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['University of Jammu admission guide', 'Jammu University NAAC A++ faculties', 'UIET Kathua Jammu University MBA BA LLB'],
  },

  // ── 10. India — Cluster University of Jammu (Jammu, Jammu and Kashmir) ────
  {
    slug: 'cluster-university-of-jammu-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Cluster University of Jammu Admission Guide',
    descriptionEn:
      'Cluster University of Jammu admission guide: 2016 RUSA Cluster Act, five constituent colleges, university schools, CLUJET-2026 PG/Integrated, and Samarth FYUGP.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Statutory basis', value: 'Srinagar and Jammu Cluster Universities Act 2016 (assent 8 July 2016; set up 1 March 2017); RUSA initiative; UGC Section 2(f)' },
      { label: 'Structure', value: 'State university uniting five constituent colleges in Jammu across dedicated University Schools' },
      { label: 'UG admissions (2026–27)', value: 'Non-CUET (10+2 Merit-Based) Admission System via Samarth eGov portal for Four-Year Undergraduate Programme (FYUGP)' },
      { label: 'PG & Integrated entry', value: 'CLUJET (clujet@clujammu.ac.in) for PG and Integrated programmes, plus separate ITEP and Ph.D. selection tracks' },
    ],
    sections: [
      {
        headingEn: 'RUSA cluster-university model and university schools in Jammu',
        bodyEn:
          '**Cluster University of Jammu (CLUJ)** was established under the **Srinagar and Jammu Cluster Universities Act 2016** (receiving gubernatorial assent on **8 July 2016** and formally set up on **1 March 2017**) as an initiative of the **Rashtriya Uchchatar Shiksha Abhiyan (RUSA)** scheme to unite **five constituent colleges** in Jammu. The university is recognized under **UGC Section 2(f)**.\n\n- **University Schools:** **School of Sciences** (established August 2017; Mathematics, Chemistry, Physics, Geology, Botany, and Zoology), **School of Humanities and Liberal Arts** (established July 2017; transitioned under **NEP 2020** from 3-year Honours / 5-year Integrated courses to **4-year UG Honours** and **2-year PG** programmes in English and Linguistics & Literature), **School of Teacher Education** (established 2017 at Govt. College of Education; **3-year NCTE-framed B.Ed.–M.Ed. Integrated** programme following CBCS), and **School of Engineering and Computer Technology** (established 2017 inside Govt. P.G. College for Women, Gandhi Nagar, planning B.Tech. programmes in CSE, ECE, and Electrical Engineering).',
        sourceUrls: [
          'https://clujammu.ac.in/v1/about-us.php',
          'https://clujammu.ac.in/v1/science-school.php',
          'https://clujammu.ac.in/v1/arts-school.php',
          'https://clujammu.ac.in/v1/education-school.php',
          'https://clujammu.ac.in/v1/eng-school.php',
        ],
      },
      {
        headingEn: 'FYUGP 10+2 Samarth admissions, CLUJET-2026, ITEP, and Ph.D. notices',
        bodyEn:
          'Official 2026–27 admission notices published on **clujammu.ac.in** distinguish undergraduate, postgraduate, teacher-education, and doctoral admission channels.\n\n- **FYUGP (Undergraduate):** For Academic Session **2026–27**, Government Degree Colleges in Jammu & Kashmir adopted the **Non-CUET (10+2 Merit-Based) Admission System** for Four-Year Undergraduate Programmes via the **Samarth eGov** portal; NEP students also create an **Academic Bank of Credits (ABC) ID** on DigiLocker.\n- **PG, Integrated, ITEP & Ph.D.:** Postgraduate and Integrated programme admissions are conducted through **CLUJET** (**Cluster University of Jammu Entrance Test**, **clujet@clujammu.ac.in**), alongside separate notifications for **ITEP 2026–27** and **Ph.D.** selection under exempted and non-exempted categories.\n\nThis guide provides general educational information, not legal or policy advice — confirm active CLUJET dates, Samarth counselling rounds, and constituent-college seat availability directly on clujammu.ac.in.',
        sourceUrls: [
          'https://clujammu.ac.in/v1/about-us.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are FYUGP undergraduate and PG admissions handled at Cluster University of Jammu?',
        answerEn:
          'CLUJ’s 2026–27 notifications publish a Non-CUET (10+2 Merit-Based) admission system via the Samarth portal for FYUGP undergraduate seats, while PG and Integrated admissions run through the university’s CLUJET entrance examination.',
        sourceUrls: ['https://clujammu.ac.in/v1/about-us.php'],
      },
      {
        questionEn: 'What programme does CLUJ’s School of Teacher Education offer?',
        answerEn:
          'Established in 2017 at Govt. College of Education, the School of Teacher Education offers an NCTE-framed, CBCS-based 3-year B.Ed.–M.Ed. Integrated course.',
        sourceUrls: ['https://clujammu.ac.in/v1/education-school.php'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'cluster-university-of-jammu',
      'iim-jammu',
      'university-of-jammu',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iim-jammu',
      'university-of-jammu-admission-guide',
    ],
    sources: [
      { label: 'Cluster University of Jammu — About Us & 2026–27 Admission Notices', url: 'https://clujammu.ac.in/v1/about-us.php' },
      { label: 'Cluster University of Jammu — School of Sciences', url: 'https://clujammu.ac.in/v1/science-school.php' },
      { label: 'Cluster University of Jammu — School of Humanities and Liberal Arts', url: 'https://clujammu.ac.in/v1/arts-school.php' },
      { label: 'Cluster University of Jammu — School of Teacher Education', url: 'https://clujammu.ac.in/v1/education-school.php' },
      { label: 'Cluster University of Jammu — School of Engineering and Computer Technology', url: 'https://clujammu.ac.in/v1/eng-school.php' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Cluster University of Jammu admission', 'CLUJET 2026 Jammu', 'CLUJ Samarth FYUGP Jammu'],
  },

  // ── 11. India — Cluster University Srinagar (Srinagar, Jammu and Kashmir) ─
  {
    slug: 'cluster-university-srinagar-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Cluster University Srinagar Admission Guide',
    descriptionEn:
      'Cluster University Srinagar admission guide: 2016 Act, five constituent colleges, five schools, 20 PG departments, integrated honours pathways, and admission rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Origins & location', value: 'State university under Srinagar and Jammu Cluster Universities Act 2016 (RUSA-funded); Gogji-Bagh, Srinagar 190008' },
      { label: 'Five constituent colleges', value: 'Amar Singh College, Sri Pratap College, Govt. College for Women (M. A. Road), Govt. Degree College (Bemina), Govt. College of Education' },
      { label: 'Schools & PG departments', value: 'Schools of Social Sciences (SSS), Sciences (SSC), Humanities & Liberal Arts (SHA), Engineering & Technology (SET), Education (STE) + 20 PG departments' },
      { label: 'Admission framework', value: 'Class 12 merit (UG) & 50% Class 10/12 + 50% General Aptitude Test (Integrated); P.G. Admissions-2026 via cusrinagar.edu.in' },
    ],
    sections: [
      {
        headingEn: 'Five constituent colleges, five schools, and 20 PG departments',
        bodyEn:
          '**Cluster University Srinagar (CUS)** (**Gogji-Bagh, Srinagar, Jammu & Kashmir 190008**) is an independent state university established under the **Srinagar and Jammu Cluster Universities Act 2016** (passed **8 July 2016**) with RUSA infrastructure funding by pooling **five constituent colleges**: **Amar Singh College**, **Sri Pratap College**, **Govt. College for Women (M. A. Road)**, **Govt. Degree College (Bemina)**, and **Govt. College of Education**.\n\n- **Five constituent schools & courses:** **School of Social Sciences (SSS)** at **Abdul Ahad Azad Memorial Degree College** (10-semester Integrated Political Science, Business Administration BBA/MBA, History, and Commerce; 6-semester Professional **BBA**; and 6-semester Honours in Political Science, History, and Commerce), **School of Sciences (SSC)** at Sri Pratap College (10-semester Integrated and 6-semester Honours in Chemistry, Botany, Bio-Chemistry, Environmental Science, IT, Physics, Geography, and Zoology), **School of Humanities and Liberal Arts (SHA)** at Amar Singh College (10-semester Integrated Economics, Geography, and English; 6-semester Professional **BCA**; and 6-semester Honours in History, Geography, English, Commerce, and Economics), **School of Engineering & Technology (SET)** at Govt. College for Women (10-semester Integrated BCA/MCA and Journalism & Mass Communication, Professional BCA, and English / Journalism & Mass Communication Honours), and **School of Education (STE)** at the Institute of Advanced Studies in Education (B.A. B.Ed., B.Sc. B.Ed., B.Ed.–M.Ed., B.Ed., and M.Ed.).\n- **Postgraduate departments:** CUS lists **20 PG departments** spanning **AI & Machine Learning**, **Data Science**, **Computer Application**, **Information Technology**, **Business Management**, **Commerce**, **Physics**, **Chemistry**, **Botany**, **Zoology**, **Bio-Chemistry**, **Environmental Science**, **Geography**, **Economics**, **Education**, **English**, **History**, **Journalism & Mass Communication**, **Music**, and **Political Science**.',
        sourceUrls: [
          'https://www.cusrinagar.edu.in/Home/AboutCUS',
          'https://www.cusrinagar.edu.in/Course/CUSCourses',
          'https://www.cusrinagar.edu.in/DepartmentDetails/PGDepartments',
        ],
      },
      {
        headingEn: 'Undergraduate, 5-year integrated, and postgraduate admissions',
        bodyEn:
          'CUS awards its own undergraduate, integrated, and postgraduate degrees under **UGC** and **AICTE** regulations.\n\n- **UG & Integrated selection:** On its About page, CUS explains that undergraduate admissions use **Class 12 marks**, while 5-year Integrated programmes combine **50% weightage from Class 10 and Class 12 marks** with **50% from a General Aptitude Test** covering **General English, Reasoning, and Basic Mathematics** (with a 3-year B.A./B.Sc. Honours exit option and continuation into the 2-year PG component).\n- **2026 NEP & PG Admissions:** Applicants check the **Directorate of Admissions** menus (**NEP Integrated/Professional** and **P.G. Admissions-2026**) on **cusrinagar.edu.in** for active intake notifications, entrance dates, and fee structures.\n\nThis guide provides general educational information — confirm active NEP FYUGP/PG eligibility, seat capacities, and counselling dates directly on cusrinagar.edu.in.',
        sourceUrls: [
          'https://www.cusrinagar.edu.in/Home/AboutCUS',
          'https://www.cusrinagar.edu.in/DepartmentDetails/PGDepartments',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which five constituent colleges make up Cluster University Srinagar?',
        answerEn:
          'Cluster University Srinagar pools Amar Singh College, Sri Pratap College, Govt. College for Women (M. A. Road), Govt. Degree College (Bemina), and Govt. College of Education.',
        sourceUrls: ['https://www.cusrinagar.edu.in/Home/AboutCUS'],
      },
      {
        questionEn: 'Does Cluster University Srinagar offer postgraduate AI, Data Science, and Management departments?',
        answerEn:
          'Yes — CUS’s Postgraduate Departments directory lists Artificial Intelligence and Machine Learning, Data Science, Computer Application, Information Technology, Business Management, and Commerce alongside science and humanities departments.',
        sourceUrls: ['https://www.cusrinagar.edu.in/DepartmentDetails/PGDepartments'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'cluster-university-srinagar',
      'university-of-kashmir',
      'skims-srinagar',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-kashmir',
      'skims-srinagar-admission-guide',
    ],
    sources: [
      { label: 'Cluster University Srinagar — About CUS & Constituent Colleges', url: 'https://www.cusrinagar.edu.in/Home/AboutCUS' },
      { label: 'Cluster University Srinagar — Schools & Courses Offered', url: 'https://www.cusrinagar.edu.in/Course/CUSCourses' },
      { label: 'Cluster University Srinagar — Postgraduate Departments', url: 'https://www.cusrinagar.edu.in/DepartmentDetails/PGDepartments' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Cluster University Srinagar admission', 'CUS Srinagar constituent colleges', 'CUS Srinagar PG AI Data Science'],
  },

  // ── 12. India — SKIMS Srinagar (Srinagar, Jammu and Kashmir) ──────────────
  {
    slug: 'skims-srinagar-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'SKIMS Srinagar Admission Guide',
    descriptionEn:
      'SKIMS Soura, Srinagar admission guide: 1983 Deemed University medical institute, MBBS, MD/MS, DM/M.Ch., DNB, Ph.D., B.Sc./M.Sc. Nursing & Medical Technology courses.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Origins & status', value: 'Construction started 1976; commissioned 5 Dec 1982; Deemed University by Act of Legislature on 19 August 1983' },
      { label: 'Campus', value: 'Sher-i-Kashmir Institute of Medical Sciences, Soura, Srinagar, Jammu and Kashmir 190011, India' },
      { label: 'Graduate & nursing', value: 'M.B.B.S., B.Sc. Nursing (4-year), and 6 B.Sc. Medical/Allied Technology specialisations (3-year)' },
      { label: 'Postgraduate & doctoral', value: '13 MD/MS specialties, 10 DM/M.Ch. super-specialties, 2 DNB specialties, 4 Ph.D. disciplines, plus M.Sc. Nursing & Technology' },
    ],
    sections: [
      {
        headingEn: 'Deemed University medical institute and clinical degree spectrum',
        bodyEn:
          '**Sher-i-Kashmir Institute of Medical Sciences (SKIMS)** at **Soura, Srinagar (J&K – 190011)** began construction in **1976**, was partially commissioned on **5 December 1982**, and was granted **Deemed University** status by an **Act of Legislature on 19 August 1983** for postgraduate medical training, research, and tertiary patient care.\n\n- **Graduate Medical, Nursing & Allied Technology:** **M.B.B.S.**, **B.Sc. Nursing**, and **B.Sc. Technology** programmes in **Radiation Technology**, **Radiology & Imaging Technology**, **Anesthesia, Critical Care & Operation Theater Technology**, **Medical Lab Technology**, **Medical Technology**, and **Perfusionist Technology**.\n- **Post Graduate (MD / MS) & DNB:** **13 MD/MS specialties** (General Medicine, General Surgery, Anesthesiology, Microbiology, Pathology, Radiotherapy, Radio-Diagnosis, Pediatrics, Community Medicine, Obstetrics & Gynecology, Hospital Administration, Orthopedics, and Ophthalmology) plus **DNB** training in **Radio-Diagnosis & Imaging** and **Nuclear Medicine**.\n- **Post-Doctoral (DM / M.Ch.) & Ph.D.:** **D.M.** in Cardiology, Gastroenterology, Endocrinology, Medical Oncology, and Neurology; **M.Ch.** in Cardiovascular Thoracic Surgery, Neuro Surgery, Plastic & Reconstructive Surgery, Pediatric Surgery, and Urology; and **Ph.D.** in Clinical Biochemistry, Clinical Pharmacology, Immunology & Molecular Medicine, and Nuclear Medicine.',
        sourceUrls: [
          'https://www.skims.ac.in/index.php/home/about-us.html',
          'https://www.skims.ac.in/index.php/academics/training/graduate-courses.html',
          'https://www.skims.ac.in/index.php/academics/training/post-graduate.html',
          'https://www.skims.ac.in/index.php/academics/training/post-doctoral.html',
          'https://www.skims.ac.in/index.php/academics/training/doctoral.html',
          'https://www.skims.ac.in/index.php/academics/training/dnb.html',
        ],
      },
      {
        headingEn: 'Tracking SKIMS admission, registration, and joining notices',
        bodyEn:
          'SKIMS publishes course-wise admission, registration, and joining orders under **Academics → Admissions** (**skims.ac.in/index.php/academics/admissions.html**), including notices for **MD/MS/Diploma**, **DM/M.Ch./DrNB**, **4-year B.Sc. Nursing**, **3-year B.Sc. Technology**, **Paramedical Internship**, **M.Sc. Nursing**, and **M.Sc. Technology** intakes.\n\n- **National & UT counselling alignment:** Because statutory medical, postgraduate, and super-specialty seats in India are governed by **NMC** and central/UT counselling authorities alongside institutional joining notices, candidates must verify the current cycle’s counselling agency, seat matrix, and registration schedule directly on **skims.ac.in** and official NMC/counselling portals.\n\nThis guide provides general educational information, not medical-licensing or legal advice — confirm active eligibility rules, seat intake, and joining deadlines directly on skims.ac.in.',
        sourceUrls: [
          'https://www.skims.ac.in/index.php/academics/admissions.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When was SKIMS Srinagar granted Deemed University status?',
        answerEn:
          'Following partial commissioning on 5 December 1982, SKIMS was granted Deemed University status by an Act of Legislature on 19 August 1983.',
        sourceUrls: ['https://www.skims.ac.in/index.php/home/about-us.html'],
      },
      {
        questionEn: 'Which super-specialty (DM and M.Ch.) programmes does SKIMS Srinagar list?',
        answerEn:
          'SKIMS lists D.M. programmes in Cardiology, Gastroenterology, Endocrinology, Medical Oncology, and Neurology, and M.Ch. programmes in Cardiovascular Thoracic Surgery, Neuro Surgery, Plastic & Reconstructive Surgery, Pediatric Surgery, and Urology.',
        sourceUrls: ['https://www.skims.ac.in/index.php/academics/training/post-doctoral.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'skims-srinagar',
      'university-of-kashmir',
      'cluster-university-srinagar',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-kashmir',
      'cluster-university-srinagar-admission-guide',
    ],
    sources: [
      { label: 'SKIMS — About Us (1982–1983 History & Deemed University Act)', url: 'https://www.skims.ac.in/index.php/home/about-us.html' },
      { label: 'SKIMS — Graduate Courses (MBBS, Nursing & Allied Technology)', url: 'https://www.skims.ac.in/index.php/academics/training/graduate-courses.html' },
      { label: 'SKIMS — Post Graduate (MD/MS) Courses', url: 'https://www.skims.ac.in/index.php/academics/training/post-graduate.html' },
      { label: 'SKIMS — Post-Doctoral (DM/M.Ch.) Courses', url: 'https://www.skims.ac.in/index.php/academics/training/post-doctoral.html' },
      { label: 'SKIMS — Doctoral (Ph.D.) Courses', url: 'https://www.skims.ac.in/index.php/academics/training/doctoral.html' },
      { label: 'SKIMS — DNB Courses', url: 'https://www.skims.ac.in/index.php/academics/training/dnb.html' },
      { label: 'SKIMS — Admissions Notices Portal', url: 'https://www.skims.ac.in/index.php/academics/admissions.html' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['SKIMS Srinagar admission guide', 'Sher-i-Kashmir Institute of Medical Sciences MBBS MD DM', 'SKIMS Soura Deemed University'],
  },

  // ── 13. India — Khallikote Unitary University (Berhampur, Odisha) ─────────
  {
    slug: 'khallikote-unitary-university-berhampur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Khallikote Unitary University, Berhampur Admission Guide',
    descriptionEn:
      'Khallikote Unitary University Berhampur guide: 1856 heritage, NAAC A Grade, Science/Arts/Commerce UG & PG departments, and 2026–27 Self-Financing admission steps.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Heritage & milestones', value: 'Started 1856 (Zilla School); 1878 Union College; 1893 Khallikote College; 1944 degree classes; 1971 Govt. takeover; 1990 autonomy; 2006 UGC CPE; Jan 2017 NAAC A' },
      { label: 'Location', value: 'Berhampur, Ganjam, Odisha 760001, India (registrar@kuu.ac.in)' },
      { label: 'Regular UG & PG streams', value: 'Science (Biotechnology, Botany, Chemistry, CS, Geology, Math, Physics, Zoology), Arts (10 subjects), and Commerce' },
      { label: 'Self-Financing courses', value: 'UG: B.Ed., B.Sc. ETC, BBA; PG: M.Sc. ETC, MFA, MCA, MBA-FM — online admissions on kuu.ac.in' },
    ],
    sections: [
      {
        headingEn: '1856 South Odisha heritage and undergraduate/postgraduate departments',
        bodyEn:
          '**Khallikote Unitary University** in **Berhampur, Ganjam, Odisha (PIN 760001)** traces its history to a Zilla School established in **1856**, advancing to Intermediate status as Union College in **1878**, renamed **Khallikote College** on **16 August 1893**, starting degree classes in **1944**, coming under **Government management in 1971**, earning **autonomy in 1990**, receiving **UGC College with Potential for Excellence (CPE)** status in **May 2006**, and achieving **NAAC A Grade** in **January 2017** before becoming a state unitary university.\n\n- **Undergraduate & Postgraduate Science, Arts & Commerce:** Published syllabi cover **Science** (Biotechnology, Botany, Chemistry, Computer Science, Geology, Mathematics, Physics, Zoology, EVS), **Arts** (Anthropology, Economics, Education, English, Hindi, History, Odia, Philosophy, Political Science, Statistics), and **Commerce**.\n- **Self-Financing professional programmes:** Undergraduate Self-Financing courses include **B.Ed.**, **B.Sc. ETC**, and **BBA**, while postgraduate Self-Financing courses include **M.Sc. ETC**, **MFA**, **MCA**, and **MBA-FM**.',
        sourceUrls: [
          'https://kuu.ac.in/history/',
          'https://kuu.ac.in/syllabus-ug/',
          'https://kuu.ac.in/syllabus-pg/',
        ],
      },
      {
        headingEn: '2026–27 Self-Financing online admissions and regular intake verification',
        bodyEn:
          'Khallikote Unitary University publishes its step-by-step **Self-Financing Admissions** procedure for Academic Year **2026–27** directly on **kuu.ac.in/admission-for-self-finance/**.\n\n- **Self-Financing workflow:** Applicants open **kuu.ac.in**, download the Admission Prospectus, pay the prescribed application fee via the official online bank transfer details listed on the portal before proceeding, enter personal and qualification fields, upload required photographs/documents, review and submit before the published closing date (late applications are not accepted), and print the acknowledgment receipt.\n- **Regular UG & PG admissions:** Confirm active Odisha Higher Education / SAMS and university counselling schedules directly on **kuu.ac.in** before applying.\n\nThis guide provides general educational information — confirm current-year fee structures, reservation rules, and deadline extensions directly on kuu.ac.in.',
        sourceUrls: [
          'https://kuu.ac.in/admission-for-self-finance/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What Self-Financing undergraduate and postgraduate courses does Khallikote Unitary University list?',
        answerEn:
          'KUU’s syllabus pages list B.Ed., B.Sc. ETC, and BBA under UG Self-Financing courses, and M.Sc. ETC, MFA, MCA, and MBA-FM under PG Self-Financing courses.',
        sourceUrls: ['https://kuu.ac.in/syllabus-ug/', 'https://kuu.ac.in/syllabus-pg/'],
      },
      {
        questionEn: 'When did Khallikote Unitary University’s parent institution begin?',
        answerEn:
          'It began as a Zilla School in 1856, became an Intermediate college in 1878, was renamed Khallikote College in August 1893, started degree classes in 1944, and came under Government management in 1971.',
        sourceUrls: ['https://kuu.ac.in/history/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'khallikote-unitary-university-berhampur',
      'iiser-berhampur',
      'parala-maharaja-engineering-college-berhampur',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iiser-berhampur',
      'parala-maharaja-engineering-college-berhampur-admission-guide',
    ],
    sources: [
      { label: 'Khallikote Unitary University — History (1856–2017)', url: 'https://kuu.ac.in/history/' },
      { label: 'Khallikote Unitary University — UG Syllabus & Subjects', url: 'https://kuu.ac.in/syllabus-ug/' },
      { label: 'Khallikote Unitary University — PG & Self-Financing Syllabus', url: 'https://kuu.ac.in/syllabus-pg/' },
      { label: 'Khallikote Unitary University — 2026–27 Self-Financing Admissions', url: 'https://kuu.ac.in/admission-for-self-finance/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Khallikote Unitary University Berhampur admission', 'KUU Odisha UG PG Self Finance', 'Berhampur university Odisha'],
  },

  // ── 14. India — Parala Maharaja Engineering College (Berhampur, Odisha) ───
  {
    slug: 'parala-maharaja-engineering-college-berhampur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Parala Maharaja Engineering College (PMEC), Berhampur Admission Guide',
    descriptionEn:
      'PMEC Berhampur admission guide: 8 AICTE B.Tech. branches (726 seats), JEE Main & OJEE lateral entry, 7 M.Tech. specs (incl. 2026–27 AI & ML/VLSI), BPUT Ph.D. & fees.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Affiliation & location', value: 'Govt. engineering college (established 26 April 2009) at Sitalapalli, Brahmapur (Berhampur), Odisha 761003; AICTE-approved; autonomous institution affiliated with BPUT, Odisha (since 2021)' },
      { label: 'B.Tech. intake', value: '8 branches — 726 total seats (630 regular + 33 TFW + 63 Lateral Entry); admission via JEE Main (regular) & OJEE (lateral entry)' },
      { label: 'M.Tech. & Ph.D.', value: '7 full-time 2-year M.Tech. specializations (117 seats, incl. 2026–27 CSE AI & ML and ETC Embedded System & VLSI); BPUT Ph.D. Nodal Center' },
      { label: 'Published regular fees', value: 'INR 33,400 regular course annual breakdown (INR 12,000 tuition + development/lab/activity/exam/placement + one-time deposits; hostel separate)' },
    ],
    sections: [
      {
        headingEn: 'AICTE-approved B.Tech., M.Tech., and BPUT Ph.D. programmes',
        bodyEn:
          '**Parala Maharaja Engineering College (PMEC)** (**Sitalapalli, Brahmapur, PIN 761003, Odisha**) was established on **26 April 2009** on nearly **80 acres** as a **Govt. Engineering college** in South Odisha and has operated as an **autonomous institution affiliated with BPUT, Odisha** since **2021**.\n\n- **Eight full-time B.Tech. branches (726 total seats: 630 regular + 33 TFW + 63 LE):** **Civil Engineering** (138 total), **Electrical Engineering** (138), **Mechanical Engineering** (138), **Computer Science & Engineering** (104), **Chemical Engineering** (69), **Electronics & Telecommunication Engineering** (69), **Automobile Engineering** (35), and **Metallurgical & Materials Engineering** (35).\n- **Seven 2-year full-time M.Tech. specializations (117 seats):** **CSE — Artificial Intelligence and Machine Learning** (18 seats, started 2026–27), **ETC — Embedded System and VLSI Design** (18 seats, started 2026–27), **Civil — Structural Engineering** (18), **Electrical — Power System Engineering** (18), **Mechanical — Mechanical System Engineering** (9), **Production Engineering** (18), and **Thermal Engineering** (18).\n- **Doctoral research:** PMEC serves as a **Ph.D. Nodal Center of Research of BPUT, Odisha** across Engineering, Computer Application & Sciences (Physics, Chemistry, Mathematics), and Management.',
        sourceUrls: [
          'https://pmec.ac.in/welcome-to-pmec/',
          'https://pmec.ac.in/academic-programmes/',
        ],
      },
      {
        headingEn: 'JEE Main and OJEE entry, published fees, and BPUT academic rules',
        bodyEn:
          'PMEC’s official admission page sets clear statutory entrance routes and transparent annual fee components.\n\n- **Entrance exams & counselling:** Regular undergraduate **B.Tech.** admissions are made **through JEE Main only**, while **Lateral Entry** admissions are made **through OJEE**. Reservation, eligibility, and medical standards follow the official **OJEE brochure** and **BPUT** regulations.\n- **Published fee structure (subject to change):** Regular course annual fees list **INR 12,000** tuition, **INR 7,000** development, **INR 1,500** lab maintenance, **INR 1,500** student activities, **INR 1,800** internal exam, **INR 5,000** training & placement, **INR 600** site visit, plus one-time **INR 2,500** refundable caution money and **INR 1,500** alumni fee (total listed **INR 33,400**). Separate hostel fees list **INR 25,360** in the odd semester (including INR 12,000 mess advance + annual seat rent/establishment/electricity/water charges) and **INR 12,000** mess advance in the even semester.\n- **BPUT academic norms:** Courses follow BPUT’s **10-point SGPA/CGPA** grading scale across two semesters per year (**85 net instruction days** per semester), requiring **75% minimum attendance** in theory and practical classes and at least 25/50 in two internal tests.\n\nThis guide provides general educational information — confirm active OJEE counselling rounds, current BPUT notices, and revised hostel/academic fees directly on pmec.ac.in and ojee.nic.in.',
        sourceUrls: [
          'https://pmec.ac.in/admission-2/',
          'https://pmec.ac.in/academic-regulation/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance exams are required for B.Tech. admission at PMEC Berhampur?',
        answerEn:
          'PMEC’s admissions page states that regular undergraduate B.Tech. admissions are conducted through JEE Main only and Lateral Entry admissions through OJEE, under BPUT Odisha and OJEE brochure rules.',
        sourceUrls: ['https://pmec.ac.in/admission-2/'],
      },
      {
        questionEn: 'Did PMEC Berhampur introduce new M.Tech. specializations for 2026–27?',
        answerEn:
          'Yes — PMEC’s Academic Programmes table lists two M.Tech. specializations starting in 2026–27: Computer Science & Engineering (Artificial Intelligence and Machine Learning, 18 seats) and Electronics & Telecommunication Engineering (Embedded System and VLSI Design, 18 seats).',
        sourceUrls: ['https://pmec.ac.in/academic-programmes/'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'ojee'],
    relatedCollegeSlugs: [
      'parala-maharaja-engineering-college-berhampur',
      'iiser-berhampur',
      'khallikote-unitary-university-berhampur',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iiser-berhampur',
      'khallikote-unitary-university-berhampur-admission-guide',
    ],
    sources: [
      { label: 'PMEC Berhampur — Welcome to PMEC (2009 Founding & Autonomous BPUT Affiliation)', url: 'https://pmec.ac.in/welcome-to-pmec/' },
      { label: 'PMEC Berhampur — B.Tech., M.Tech. & Ph.D. Programmes', url: 'https://pmec.ac.in/academic-programmes/' },
      { label: 'PMEC Berhampur — JEE Main / OJEE Admissions & Fee Structure', url: 'https://pmec.ac.in/admission-2/' },
      { label: 'PMEC Berhampur — BPUT Academic & Examination Regulations', url: 'https://pmec.ac.in/academic-regulation/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['PMEC Berhampur admission guide', 'Parala Maharaja Engineering College JEE Main OJEE', 'PMEC Berhampur fees M.Tech 2026'],
  },

  // ── 15. India — Kharagpur College (Kharagpur, West Bengal) ────────────────
  {
    slug: 'kharagpur-college-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Kharagpur College Admission Guide',
    descriptionEn:
      'Kharagpur College West Bengal admission guide: 1949 founding, Vidyasagar University affiliation, 16 UG Honours subjects (B.A./B.Sc./BCA/B.Com.) & 3 PG courses.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Founding & location', value: 'Founded 29 August 1949; permanent campus at Inda, Kharagpur (OT Road, ~2.5 km from Kharagpur Railway Station), West Bengal' },
      { label: 'Affiliation', value: 'Affiliated with Vidyasagar University, West Bengal' },
      { label: 'Undergraduate Honours', value: '16 Honours subjects across B.A. (7), B.Sc. & BCA (8), and B.Com. Accountancy (1), plus General streams' },
      { label: 'Postgraduate courses', value: '2-year postgraduate courses in Bengali (58 seats), English (60 seats), and History (55 seats) with NPTEL/UGC MOOC electives' },
    ],
    sections: [
      {
        headingEn: '1949 Inda campus origins and Vidyasagar University affiliation',
        bodyEn:
          '**Kharagpur College** was founded on **29 August 1949** at Puratan Bazar before moving to its permanent campus at **Inda, Kharagpur** (construction began **2 July 1951**), situated beside the Orissa Trunk Road roughly **2.5 km** from both Kharagpur Railway Station and the Kolkata–Mumbai National Highway. Affiliated with **Vidyasagar University**, the college offers undergraduate degrees across Arts, Science, Computing (BCA), and Commerce alongside postgraduate Arts programmes.\n\n- **Undergraduate Honours intake (16 subjects):** **B.A. Honours** in Bengali (133 seats), English (103), Hindi (94), History (110), Philosophy (103), Political Science (117), and Sanskrit (94); **B.Sc. Honours** in Botany (32), Chemistry (70), **BCA** (50), Economics (85), Physics (77), Mathematics (32), Zoology (32), and Geography (61); and **B.Com. Honours** in Accountancy (32). General degree streams also operate in B.A. (Morning Section), B.Sc. (Pure Science & Bio Science), and B.Com. General.',
        sourceUrls: [
          'https://kharagpurcollege.ac.in/About-us.aspx',
          'https://kharagpurcollege.ac.in/College-history.aspx',
          'https://kharagpurcollege.ac.in/UG-course.aspx',
        ],
      },
      {
        headingEn: 'Postgraduate programmes and verifying active West Bengal admission rules',
        bodyEn:
          'Beyond its undergraduate streams, Kharagpur College conducts **2-year postgraduate courses** in **Bengali** (58 seats), **English** (60 seats), and **History** (55 seats), incorporating **NPTEL**, **UGC**, and **INI MOOC** electives for postgraduate semesters.\n\n- **Confirming current admission cycles:** Undergraduate and postgraduate admission notifications, NEP/four-year degree updates, subject combinations, and merit lists follow **Vidyasagar University** and West Bengal Department of Higher Education notices. Applicants should verify current-cycle eligibility, intake limits, and application portal windows directly on **kharagpurcollege.ac.in**.\n\nThis guide provides general educational information — verify active seat matrices, fee schedules, and centralised/college portal dates directly on kharagpurcollege.ac.in.',
        sourceUrls: [
          'https://kharagpurcollege.ac.in/PG-course.aspx',
          'https://kharagpurcollege.ac.in/UG-course.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which university is Kharagpur College affiliated with?',
        answerEn:
          'Kharagpur College is affiliated with Vidyasagar University, West Bengal.',
        sourceUrls: ['https://kharagpurcollege.ac.in/About-us.aspx'],
      },
      {
        questionEn: 'Which postgraduate degrees are offered at Kharagpur College?',
        answerEn:
          'Kharagpur College lists 2-year postgraduate courses in Bengali (58 seats), English (60 seats), and History (55 seats).',
        sourceUrls: ['https://kharagpurcollege.ac.in/PG-course.aspx'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'kharagpur-college',
      'iit-kharagpur',
      'hijli-college-kharagpur',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iit-kharagpur',
      'hijli-college-kharagpur-admission-guide',
    ],
    sources: [
      { label: 'Kharagpur College — About Us (1949 Founding)', url: 'https://kharagpurcollege.ac.in/About-us.aspx' },
      { label: 'Kharagpur College — College History & Inda Campus', url: 'https://kharagpurcollege.ac.in/College-history.aspx' },
      { label: 'Kharagpur College — UG Honours & General Courses', url: 'https://kharagpurcollege.ac.in/UG-course.aspx' },
      { label: 'Kharagpur College — PG Courses & Intake', url: 'https://kharagpurcollege.ac.in/PG-course.aspx' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Kharagpur College admission guide', 'Kharagpur College Vidyasagar University UG PG', 'Inda Kharagpur college courses'],
  },

  // ── 16. India — Hijli College, Kharagpur (Kharagpur, West Bengal) ─────────
  {
    slug: 'hijli-college-kharagpur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Hijli College, Kharagpur Admission Guide',
    descriptionEn:
      'Hijli College Kharagpur admission guide: 1995 origins, Vidyasagar University affiliation, B.A./B.Sc. Honours, Computer Science & BCA streams, and online merit portal.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Origins & location', value: 'Functioning since August 1995 at Kuchlachati, Post: Hijli Co-operative, Kharagpur, Paschim Medinipur, PIN 721306, West Bengal' },
      { label: 'Affiliation', value: 'Affiliated with Vidyasagar University, Midnapore' },
      { label: 'Subjects offered', value: '12 Honours subjects (Bengali, English, Sanskrit, Education, Philosophy, Sociology, History, Geography, Physics, Chemistry, Math, CS), BCA, B.A. & B.Sc. General' },
      { label: 'Admission portal', value: 'Online portal at hijlicollege.ac.in/admission/index.aspx (notices, seat capacity, fees, subject combinations & merit lists)' },
    ],
    sections: [
      {
        headingEn: '1995 Kharagpur origins and undergraduate Arts, Science, and BCA offerings',
        bodyEn:
          '**Hijli College** began functioning in **August 1995** at **Kuchlachati** (Post: **Hijli Co-operative, Kharagpur, Paschim Medinipur, PIN 721306, West Bengal**) to expand local access to higher education, and is affiliated with **Vidyasagar University, Midnapore**.\n\n- **Published subjects:** Hijli College lists undergraduate Honours courses in **Bengali**, **English**, **Sanskrit**, **Education**, **Philosophy**, **Sociology**, **History**, **Geography**, **Physics**, **Chemistry**, **Mathematics**, and **Computer Science**, alongside **Bachelor of Computer Applications (BCA)**, **B.A. (General)**, and **B.Sc. (General)**.',
        sourceUrls: [
          'https://hijlicollege.ac.in/College-history.aspx',
          'https://hijlicollege.ac.in/Admission-norms.aspx',
        ],
      },
      {
        headingEn: 'Online merit-based admission workflow and document verification',
        bodyEn:
          'Admissions follow **Vidyasagar University** regulations through online applications, published subject merit lists, government reservation norms, and mandatory physical verification of original documents.\n\n- **Required records & portal links:** Applicants prepare their date-of-birth proof (secondary admit card), Higher Secondary mark sheet, active mobile number and email, postal address with PIN code, and passport photograph, and retain auto-generated fee receipts for verification (provisional admission is cancelled if documents do not match online declarations). Hijli College’s live portal (**hijlicollege.ac.in/admission/index.aspx**) links current **Admission Notices**, **Seat Capacity**, **Fees Structure**, **Subject Combinations**, **Vacancy Lists**, and **Final Merit Lists**.\n- **Verify current cycle rules:** Because the static Admission Norms page retains archived 2020–21 dates, always confirm active cycle schedules, NEP/FYUGP degree structure, and West Bengal centralised or college admission dates directly on **hijlicollege.ac.in**.\n\nThis guide provides general educational information — verify active seat intake, eligibility criteria, and fee notifications directly on hijlicollege.ac.in.',
        sourceUrls: [
          'https://hijlicollege.ac.in/Admission-norms.aspx',
          'https://hijlicollege.ac.in/admission/index.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Hijli College offer Computer Science Honours and BCA?',
        answerEn:
          'Yes — Hijli College’s Admission Norms page lists both Computer Science (Honours) and Bachelor of Computer Applications (BCA) alongside Humanities, Social Science, and Natural Science programmes.',
        sourceUrls: ['https://hijlicollege.ac.in/Admission-norms.aspx'],
      },
      {
        questionEn: 'Which university affiliates Hijli College, Kharagpur?',
        answerEn:
          'Hijli College is affiliated with Vidyasagar University, Midnapore, West Bengal.',
        sourceUrls: ['https://hijlicollege.ac.in/College-history.aspx'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'hijli-college-kharagpur',
      'iit-kharagpur',
      'kharagpur-college',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iit-kharagpur',
      'kharagpur-college-admission-guide',
    ],
    sources: [
      { label: 'Hijli College — College History (1995) & Location', url: 'https://hijlicollege.ac.in/College-history.aspx' },
      { label: 'Hijli College — Subjects Offered & Admission Norms', url: 'https://hijlicollege.ac.in/Admission-norms.aspx' },
      { label: 'Hijli College — Online Admission Portal', url: 'https://hijlicollege.ac.in/admission/index.aspx' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Hijli College Kharagpur admission', 'Hijli College Vidyasagar University BCA', 'Kharagpur West Bengal degree college'],
  },
];
