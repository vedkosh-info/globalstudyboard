import type { Guide } from '@/lib/guides';

const STUDY_IN_RUSSIA_URL = 'https://studyinrussia.ru/en/';
const RUSSIA_VISA_MFA_URL = 'https://www.kdmid.ru/';
const GOSUSLUGI_VUZ_URL = 'https://www.gosuslugi.ru/vuzonline';
const ROSOBRNADZOR_GIA11_URL = 'https://obrnadzor.gov.ru/gia/gia-11/';
const KAZAKHSTAN_GOV_URL = 'https://www.gov.kz/?lang=en';
const UZBEKISTAN_GOV_URL = 'https://gov.uz/en';
const ARMENIA_MFA_VISA_URL = 'https://www.mfa.am/en/visa/';

export const RUSSIA_FLAGSHIP_GUIDES: Guide[] = [
  {
    slug: 'sechenov-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Sechenov University (Moscow) Admission: Medicine, Dentistry & PhD',
    descriptionEn:
      'Step-by-step admissions guide to Sechenov University (First Moscow State Medical University): General Medicine, Dentistry & Pharmacy Specialist degrees, abiturient.sechenov.ru competition, Preparatory Department, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Moscow medical hub', value: 'Moscow (origins 1758; federal medical research university under Russia’s Ministry of Health)' },
      { label: 'Core clinical tracks', value: 'Specialist degrees in General Medicine, Dentistry & Pharmacy + Institutes of Molecular/Translational Medicine & Bionic Engineering' },
      { label: 'Admissions portal', value: '`abiturient.sechenov.ru` (domestic EGE/internal track vs separate foreign-citizen competition)' },
      { label: 'Teaching languages', value: 'English-taught & Russian-taught Specialist degrees + Russian/English Clinical Medicine PhD' },
    ],
    sections: [
      {
        headingEn: 'Clinical Specialist degrees and biomedical research institutes in Moscow',
        bodyEn:
          'Tracing its origins to Moscow’s imperial medical faculty in 1758, I.M. Sechenov First Moscow State Medical University (Sechenov University) operates under the Ministry of Health of the Russian Federation with its own University Clinical Center hospitals and research institutes — including the Institute of Dentistry, Institute of Molecular Medicine, Institute of Translational Medicine & Biotechnology, and Institute of Bionic Technology & Engineering.\n\nInternational and domestic clinicians enter long-cycle Specialist degrees in General Medicine (6 years), Dentistry (5 years), and Pharmacy (5 years), alongside bachelor’s, master’s, clinical residency, and doctoral tracks.',
        sourceUrls: [
          'https://www.sechenov.ru/eng/about/',
          'https://www.sechenov.ru/eng/study/',
          'https://www.sechenov.ru/eng/education-study/undergraduate/',
        ],
      },
      {
        headingEn: 'Domestic Russian EGE, Specialist & Residency admission',
        audience: 'domestic',
        bodyEn:
          'Russian Federation citizens apply via `abiturient.sechenov.ru` or the federal Gosuslugi VuzOnline service using Unified State Examination (EGE / GIA-11) results in chemistry, biology, and Russian language (plus targeted Sechenov Olympiad or internal tests where eligible), and apply through the applicant personal account for Master’s, Clinical Residency (Ordinatura), and PhD programmes.',
        sourceUrls: [
          'https://www.sechenov.ru/eng/education-study/admission/',
          'https://www.sechenov.ru/eng/education-study/postgraduate/',
          ROSOBRNADZOR_GIA11_URL,
          GOSUSLUGI_VUZ_URL,
        ],
      },
      {
        headingEn: 'Foreign-citizen competition, Preparatory Year, licensing & Russian visas',
        audience: 'international',
        bodyEn:
          'International applicants apply online through `abiturient.sechenov.ru` under Sechenov’s dedicated competition for foreign citizens, sitting Sechenov’s entrance examinations (typically chemistry and biology/language according to the chosen English-taught or Russian-taught track); students choosing Russian-medium study without prior fluency can first complete Sechenov’s Preparatory Department (`sechenov.ru`) covering Russian, biology, chemistry, and physics. Doctoral candidates can pursue and defend a Clinical Medicine PhD in either Russian or English.\n\nBefore enrolling in any overseas medical degree, verify home-country medical council licensing rules (for example, Indian citizens must hold a valid qualifying NEET-UG score and verify NMC FMGL regulations). Admitted students receive an official visa invitation for a Russian Student Visa (`kdmid.ru`) and complete migration registration after arrival; rules change frequently, so verify current requirements on official portals before acting.',
        sourceUrls: [
          'https://www.sechenov.ru/eng/education-study/undergraduate/',
          'https://www.sechenov.ru/eng/education-study/admission/',
          'https://www.sechenov.ru/eng/education-study/postgraduate/',
          'https://www.sechenov.ru/eng/education-study/preparatory-department/preparatory-department.php',
          RUSSIA_VISA_MFA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students study General Medicine, Dentistry, or Pharmacy in English at Sechenov University?',
        answerEn:
          'Yes. Sechenov University publishes English-taught Specialist degree tracks in General Medicine, Dentistry, and Pharmacy alongside its Russian-medium tracks and Preparatory Department.',
        sourceUrls: ['https://www.sechenov.ru/eng/education-study/undergraduate/', 'https://www.sechenov.ru/eng/education-study/preparatory-department/preparatory-department.php'],
      },
      {
        questionEn: 'Does Sechenov University allow English-language PhD study and dissertation defence in Clinical Medicine?',
        answerEn:
          'Yes. Sechenov’s postgraduate Clinical Medicine PhD programme allows international doctoral researchers to study and defend their dissertation in either Russian or English.',
        sourceUrls: ['https://www.sechenov.ru/eng/education-study/postgraduate/'],
      },
    ],
    relatedExamSlugs: ['torfl', 'neet-ug', 'ielts', 'toefl'],
    relatedCollegeSlugs: [
      'sechenov-university',
      'lomonosov-moscow-state-university',
      'north-western-state-medical-university',
      'kazan-federal-university',
    ],
    relatedGuideSlugs: [
      'mbbs-abroad-eligibility-neet-and-nmc-rules',
      'verify-medical-university-who-world-directory-russia-cis',
      'russia-student-visa-guide',
    ],
    sources: [
      { label: 'Sechenov University — About (Origins in 1758)', url: 'https://www.sechenov.ru/eng/about/' },
      { label: 'Sechenov University — Academic Institutes & Degree Levels', url: 'https://www.sechenov.ru/eng/study/' },
      { label: 'Sechenov University — English & Russian Specialist Medical Degrees', url: 'https://www.sechenov.ru/eng/education-study/undergraduate/' },
      { label: 'Sechenov University — Admissions Portal (`abiturient.sechenov.ru`)', url: 'https://www.sechenov.ru/eng/education-study/admission/' },
      { label: 'Sechenov University — Postgraduate & Clinical Medicine PhD', url: 'https://www.sechenov.ru/eng/education-study/postgraduate/' },
      { label: 'Sechenov University — Preparatory Department for Foreign Citizens', url: 'https://www.sechenov.ru/eng/education-study/preparatory-department/preparatory-department.php' },
      { label: 'Rosobrnadzor — State Final Attestation (GIA-11 / EGE)', url: ROSOBRNADZOR_GIA11_URL },
      { label: 'Gosuslugi VuzOnline — Russian Federal University Admission Portal', url: GOSUSLUGI_VUZ_URL },
      { label: 'Consular Department, Russian MFA — Official Visa Portal', url: RUSSIA_VISA_MFA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Sechenov University admission', 'First Moscow State Medical University MBBS English', 'abiturient sechenov ru'],
    tags: ['russia-cis-admissions', 'russia-cis-universities', 'russia-cis-mbbs'],
  },
  {
    slug: 'spbstu-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'SPbPU Polytechnic (Saint Petersburg) Admission & Open Doors',
    descriptionEn:
      'Complete admissions guide to Peter the Great St. Petersburg Polytechnic University (SPbPU): 10+ engineering, computing & physics institutes, English-taught Bachelor’s & Master’s, Open Doors scholarship, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & founding', value: 'Politekhnicheskaya campus, Saint Petersburg (founded 1899; national research polytechnic)' },
      { label: 'Ten+ institutes', value: 'Cybersecurity & CS, Civil, Machinery/Materials, Electronics, Energy, Physics & Math, Biomedical Systems, Industrial Management, Humanities' },
      { label: 'English degrees', value: 'International Bachelor’s & Master’s programmes in English (`english.spbstu.ru`)' },
      { label: 'Funding channels', value: 'Russian Government Quota & Open Doors: Russian Scholarship Project (tuition-free Master’s/PhD)' },
    ],
    sections: [
      {
        headingEn: 'Saint Petersburg’s 1899 polytechnic campus across engineering, CS & physics',
        bodyEn:
          'Founded in 1899 in Saint Petersburg, Peter the Great St. Petersburg Polytechnic University (SPbPU) is a technical national research university structured into specialized institutes covering Cybersecurity and Computer Science; Civil Engineering; Machinery, Materials, and Transport; Electronics and Telecommunications; Energy; Physics and Mathematics; Physics and Mechanics; Biomedical Systems and Biotechnology; Industrial Management, Economics and Trade; and Humanities.',
        sourceUrls: [
          'https://english.spbstu.ru/university/about-the-university/history/',
          'https://english.spbstu.ru/structure/institutes/',
        ],
      },
      {
        headingEn: 'Domestic Russian Bachelor’s, Specialist & Master’s admissions',
        audience: 'domestic',
        bodyEn:
          'Domestic Russian applicants enter Bachelor’s and 5–5.5-year Specialist engineering tracks using EGE scores (or internal SPbPU exams for vocational graduates) via SPbPU’s electronic admissions commission (`enroll.spbstu.ru`) and Gosuslugi VuzOnline, and compete for Master’s and Aspirantura places through institute-level examinations and portfolios.',
        sourceUrls: [
          'https://enroll.spbstu.ru/',
          ROSOBRNADZOR_GIA11_URL,
          GOSUSLUGI_VUZ_URL,
        ],
      },
      {
        headingEn: 'International English degrees, Foundation year, Open Doors & visas',
        audience: 'international',
        bodyEn:
          'International students can apply directly online to SPbPU (`english.spbstu.ru/education/admissions/`) for University Foundation (pre-university Russian + STEM), Russian-medium degrees, or English-taught Bachelor’s and Master’s programmes in business, civil/energy/mechanical engineering, intelligent systems, and physics. Applicants seeking full tuition waivers compete through the Russian Government Quota or the online Open Doors: Russian Scholarship Project Olympiad (for Master’s and doctoral tracks).\n\nAdmitted foreign nationals receive an official Ministry-issued electronic visa invitation from SPbPU to obtain a Russian Student Visa (`kdmid.ru`); rules change frequently, so verify current legalisation, translation, and migration rules on official portals before acting.',
        sourceUrls: [
          'https://english.spbstu.ru/education/admissions/',
          'https://english.spbstu.ru/education/programs/programs-in-english/',
          STUDY_IN_RUSSIA_URL,
          RUSSIA_VISA_MFA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Peter the Great St. Petersburg Polytechnic University teach full degrees in English?',
        answerEn:
          'Yes. SPbPU offers full English-taught international Bachelor’s and Master’s programmes across engineering, energy, computer science, physics, and international business without requiring prior Russian for admission.',
        sourceUrls: ['https://english.spbstu.ru/education/programs/programs-in-english/'],
      },
      {
        questionEn: 'How can international Master’s or PhD applicants win tuition-free study at SPbPU?',
        answerEn:
          'SPbPU participates in both the bilateral Russian Government Scholarship quota and the online Open Doors: Russian Scholarship Project competition, where winners and prize-winners qualify for state-funded tuition places.',
        sourceUrls: ['https://english.spbstu.ru/education/admissions/'],
      },
    ],
    relatedExamSlugs: ['torfl', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['spbstu', 'itmo-university', 'saint-petersburg-state-university', 'etu-leti'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-itmo-university',
      'russian-government-scholarship-and-open-doors',
      'russia-student-visa-guide',
    ],
    sources: [
      { label: 'SPbPU — History of St. Petersburg Polytechnic University (1899)', url: 'https://english.spbstu.ru/university/about-the-university/history/' },
      { label: 'SPbPU — Academic Institutes & Higher Schools', url: 'https://english.spbstu.ru/structure/institutes/' },
      { label: 'SPbPU — International Admissions & Open Doors Scholarship', url: 'https://english.spbstu.ru/education/admissions/' },
      { label: 'SPbPU — Degree Programmes Taught in English', url: 'https://english.spbstu.ru/education/programs/programs-in-english/' },
      { label: 'SPbPU Electronic Admissions Commission (`enroll.spbstu.ru`)', url: 'https://enroll.spbstu.ru/' },
      { label: 'Rosobrnadzor — State Final Attestation (GIA-11 / EGE)', url: ROSOBRNADZOR_GIA11_URL },
      { label: 'Gosuslugi VuzOnline — Russian Federal University Admission Portal', url: GOSUSLUGI_VUZ_URL },
      { label: 'Study in Russia — Official Government Portal', url: STUDY_IN_RUSSIA_URL },
      { label: 'Consular Department, Russian MFA — Official Visa Portal', url: RUSSIA_VISA_MFA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['SPbPU admission', 'Peter the Great St Petersburg Polytechnic University English programs', 'SPbSTU Open Doors'],
    tags: ['russia-cis-admissions', 'russia-cis-universities', 'more-russia-cis-universities'],
  },
  {
    slug: 'tomsk-state-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Tomsk State University (TSU) Admission: 22 Faculties & Master’s',
    descriptionEn:
      'Admissions guide to National Research Tomsk State University (TSU) in Siberia: 22 faculties & institutes including Higher IT School and Applied Math, Russian preparatory vs English Master’s tracks, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Siberian university city', value: 'Tomsk, Western Siberia (established 1878)' },
      { label: '22 faculties/institutes', value: 'Applied Math & CS, Higher IT School, Radiophysics, Mechanics & Math, Biological Institute, Geology, Economics, Law, Journalism, Languages' },
      { label: 'International tracks', value: 'Pre-university Russian Faculty + Russian Bachelor’s/Specialist & English-taught Master’s degrees' },
      { label: 'Doctoral research', value: 'Candidate & Doctor of Science dissertation councils across natural, IT, and social sciences' },
    ],
    sections: [
      {
        headingEn: 'Classical research university in Siberia across 22 faculties',
        bodyEn:
          'Founded in 1878 in the university city of Tomsk, National Research Tomsk State University (TSU) spans 22 faculties and institutes — including the Institute of Applied Mathematics and Computer Science, Higher IT School (HITs), Faculty of Mechanics and Mathematics, Faculty of Radiophysics, Biological Institute, Geology and Geography, Institute of Economics and Management, Institute of Law, Journalism, Foreign Languages, and Arts & Culture.',
        sourceUrls: [
          'https://en.tsu.ru/about/history.php',
          'https://en.tsu.ru/faculties/',
          'https://en.tsu.ru/about/tsu_facts.php',
        ],
      },
      {
        headingEn: 'Domestic Russian EGE, Master’s & doctoral admissions',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants apply across TSU’s 22 faculties for state-budget and contract Bachelor’s and Specialist seats via EGE scores or Olympiad privileges (`abiturient.tsu.ru` and Gosuslugi VuzOnline), and enter Master’s and Candidate of Science doctoral tracks via faculty entrance assessments.',
        sourceUrls: [
          'https://abiturient.tsu.ru/',
          ROSOBRNADZOR_GIA11_URL,
          GOSUSLUGI_VUZ_URL,
        ],
      },
      {
        headingEn: 'International English Master’s, Russian Prep Year & student visas',
        audience: 'international',
        bodyEn:
          'International applicants choose between TSU’s English-medium Master’s programmes (plus selected English-taught IT/software tracks) and Russian-medium Bachelor’s, Specialist, and postgraduate degrees preceded by TSU’s Pre-University Russian Language programme. Candidates submit educational diplomas with required legalisation or apostille and notarized Russian translations, then sit TSU’s online or on-campus entrance assessments (or apply via the Russian Government Quota / Open Doors).\n\nOnce admitted, TSU prepares your official student visa invitation for submission at a Russian embassy or consulate (`kdmid.ru`); rules change frequently, so verify current intake dates and migration steps on `en.tsu.ru` and official Russian government portals before acting.',
        sourceUrls: [
          'https://en.tsu.ru/about/tsu_facts.php',
          'https://en.tsu.ru/faculties/',
          STUDY_IN_RUSSIA_URL,
          RUSSIA_VISA_MFA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does Tomsk State University differ from Tomsk Polytechnic University?',
        answerEn:
          'Both sit in central Tomsk within walking distance of each other: Tomsk State University (founded 1878) is a classical comprehensive research university spanning sciences, IT, law, economics, and humanities across 22 faculties, whereas Tomsk Polytechnic University (founded 1896) specialises in engineering, nuclear science, robotics, and energy.',
        sourceUrls: ['https://en.tsu.ru/about/history.php', 'https://en.tsu.ru/faculties/'],
      },
      {
        questionEn: 'Does Tomsk State University offer Master’s programmes taught in English?',
        answerEn:
          'Yes. TSU offers international Master’s programmes taught in English alongside pre-university Russian language training for students pursuing Russian-medium degrees.',
        sourceUrls: ['https://en.tsu.ru/about/tsu_facts.php'],
      },
    ],
    relatedExamSlugs: ['torfl', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['tomsk-state-university', 'tomsk-polytechnic-university', 'siberian-state-medical-university', 'kazan-federal-university'],
    relatedGuideSlugs: [
      'tomsk-polytechnic-university-admission-guide',
      'russian-government-scholarship-and-open-doors',
      'russia-student-visa-guide',
    ],
    sources: [
      { label: 'Tomsk State University — History (Established 1878)', url: 'https://en.tsu.ru/about/history.php' },
      { label: 'Tomsk State University — Faculties & Institutes', url: 'https://en.tsu.ru/faculties/' },
      { label: 'Tomsk State University — Facts, English Master’s & Doctoral Overview', url: 'https://en.tsu.ru/about/tsu_facts.php' },
      { label: 'Tomsk State University — Domestic Admissions Portal (`abiturient.tsu.ru`)', url: 'https://abiturient.tsu.ru/' },
      { label: 'Rosobrnadzor — State Final Attestation (GIA-11 / EGE)', url: ROSOBRNADZOR_GIA11_URL },
      { label: 'Gosuslugi VuzOnline — Russian Federal University Admission Portal', url: GOSUSLUGI_VUZ_URL },
      { label: 'Study in Russia — Official Government Portal', url: STUDY_IN_RUSSIA_URL },
      { label: 'Consular Department, Russian MFA — Official Visa Portal', url: RUSSIA_VISA_MFA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Tomsk State University admission', 'TSU Tomsk international students', 'study in Tomsk Siberia'],
    tags: ['russia-cis-admissions', 'russia-cis-universities', 'more-russia-cis-universities'],
  },
  {
    slug: 'tomsk-polytechnic-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Tomsk Polytechnic (TPU) Admission: Engineering, Prep & Olympiad',
    descriptionEn:
      'Step-by-step admissions guide to National Research Tomsk Polytechnic University (TPU): Robotics, Nuclear Science, Manufacturing & Biomedical engineering schools, Global Universities Olympiad, document legalisation, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & roots', value: 'Tomsk, Western Siberia (founded 1896 as Tomsk Technological Institute)' },
      { label: 'Research schools', value: 'CS & Robotics, Nuclear Science & Engineering, Advanced Manufacturing, Non-Destructive Testing, Chemistry & Biomedical, High-Energy Physics, Business' },
      { label: 'Scholarship track', value: 'International Olympiad of Global Universities Association (Open Doors) & Russian Government Quota' },
      { label: 'Language pathway', value: 'Pre-university Russian & STEM courses (`tpu.ru/en`) for Russian-medium engineering & science degrees' },
    ],
    sections: [
      {
        headingEn: 'Engineering, nuclear science, robotics & physics schools in Tomsk',
        bodyEn:
          'Founded in 1896 as Tomsk Technological Institute, National Research Tomsk Polytechnic University (TPU) organises education and research through specialised engineering and research schools: Computer Science & Robotics; Nuclear Science & Engineering; Advanced Manufacturing Technologies; Non-Destructive Testing; Chemistry & Applied Biomedical Sciences; High-Energy Physics; Business; and Social Sciences.',
        sourceUrls: [
          'https://tpu.ru/en/about/history/',
          'https://tpu.ru/en/about/schools/',
        ],
      },
      {
        headingEn: 'Domestic Russian engineering & specialist admissions',
        audience: 'domestic',
        bodyEn:
          'Domestic Russian candidates apply via TPU’s online admission system and Gosuslugi VuzOnline for state-funded and contract Bachelor’s, Specialist, Master’s, and Postgraduate seats using EGE scores in mathematics, physics/informatics/chemistry, and Russian, or TPU entrance examinations where eligible.',
        sourceUrls: [
          'https://tpu.ru/en/education/admission/',
          ROSOBRNADZOR_GIA11_URL,
          GOSUSLUGI_VUZ_URL,
        ],
      },
      {
        headingEn: 'International online submission, legalisation, Open Doors & visas',
        audience: 'international',
        bodyEn:
          'International applicants complete TPU’s online application form (`tpu.ru/en/education/admission/`), submit scanned passport and educational transcripts in English or Russian to TPU Admissions for initial evaluation and entrance testing, and complete consular legalisation or apostille plus notarized Russian translation prior to enrolment. Non-Russian speakers entering Russian-taught engineering tracks start with TPU’s Pre-University Russian and STEM profile courses (`tpu.ru`), while graduate candidates can compete for tuition-free places through the International Olympiad of Global Universities Association (Open Doors).\n\nTPU issues official student visa invitations for Russian embassies (`kdmid.ru`); rules change frequently, so verify current legalisation and migration deadlines on `tpu.ru` before acting.',
        sourceUrls: [
          'https://tpu.ru/en/education/admission/',
          'https://tpu.ru/en/education/pre-university-language-courses/',
          RUSSIA_VISA_MFA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When do international TPU applicants need notarized Russian translations and apostille/legalisation?',
        answerEn:
          'TPU allows initial online application review with English or Russian scans, requiring full consular legalisation (or apostille, depending on your country’s treaty status) and notarized Russian translation of educational certificates prior to arrival and formal enrolment.',
        sourceUrls: ['https://tpu.ru/en/education/admission/'],
      },
      {
        questionEn: 'Does Tomsk Polytechnic University run a pre-university Russian foundation course for engineers?',
        answerEn:
          'Yes. TPU’s pre-sessional language programme pairs intensive Russian training with foundational mathematics, physics, chemistry, or engineering terminology tailored to your upcoming degree track.',
        sourceUrls: ['https://tpu.ru/en/education/pre-university-language-courses/'],
      },
    ],
    relatedExamSlugs: ['torfl', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['tomsk-polytechnic-university', 'tomsk-state-university', 'spbstu', 'itmo-university'],
    relatedGuideSlugs: [
      'tomsk-state-university-admission-guide',
      'russian-government-scholarship-and-open-doors',
      'russia-student-visa-guide',
    ],
    sources: [
      { label: 'Tomsk Polytechnic University — History (Founded 1896)', url: 'https://tpu.ru/en/about/history/' },
      { label: 'Tomsk Polytechnic University — Engineering & Research Schools', url: 'https://tpu.ru/en/about/schools/' },
      { label: 'TPU — International Admission Policy, Legalisation & Olympiad', url: 'https://tpu.ru/en/education/admission/' },
      { label: 'TPU — Pre-University Russian Language & Academic Courses', url: 'https://tpu.ru/en/education/pre-university-language-courses/' },
      { label: 'Rosobrnadzor — State Final Attestation (GIA-11 / EGE)', url: ROSOBRNADZOR_GIA11_URL },
      { label: 'Gosuslugi VuzOnline — Russian Federal University Admission Portal', url: GOSUSLUGI_VUZ_URL },
      { label: 'Consular Department, Russian MFA — Official Visa Portal', url: RUSSIA_VISA_MFA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Tomsk Polytechnic University admission', 'TPU nuclear engineering robotics Russia', 'TPU pre-university Russian'],
    tags: ['russia-cis-admissions', 'russia-cis-universities', 'more-russia-cis-universities'],
  },
  {
    slug: 'far-eastern-federal-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Far Eastern Federal University (FEFU Vladivostok) Admission',
    descriptionEn:
      'Complete admissions guide to Far Eastern Federal University (FEFU) on Russky Island, Vladivostok: 10 schools & institutes including Medicine, World Ocean & Asian Studies, Master’s portfolios, RuID, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Island campus', value: 'Russky Island, Vladivostok, Russian Pacific coast (origins 1899 Oriental Institute)' },
      { label: 'Schools & institutes', value: 'Math & Computer Tech, Polytechnic, High Tech & Materials, World Ocean, Medicine & Life Sciences, Economics, Law, Asian Studies, Humanities, Education' },
      { label: 'Degree languages', value: 'Russian & English Bachelor’s, Specialist (incl. General Medicine) & Master’s; PhD taught in Russian' },
      { label: 'Application channels', value: 'FEFU Admissions (dvfu.ru/en/admission/) + Master’s portfolio & entrance exams' },
    ],
    sections: [
      {
        headingEn: 'Russky Island Pacific campus across ocean, STEM, medical & Asian schools',
        bodyEn:
          'Tracing its lineage to the 1899 Oriental Institute in Vladivostok and consolidated on a seaside campus on Russky Island (built originally for the 2012 APEC Summit), Far Eastern Federal University (FEFU / DVFU) is Pacific Russia’s federal research university.\n\nAcademic units include the Institute of Mathematics and Computer Technologies, Polytechnic Institute, Institute of High Technologies and Advanced Materials, Institute of the World Ocean, School of Medicine and Life Sciences (with FEFU’s Medical Center on campus), School of Economics and Management, School of Law, Institute of Asian Studies, Arts & Humanities, and Education.',
        sourceUrls: [
          'https://www.dvfu.ru/en/about/history/',
          'https://www.dvfu.ru/en/academics/',
        ],
      },
      {
        headingEn: 'Domestic Russian undergraduate, Specialist & Master’s admission',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants apply via FEFU Admissions and Gosuslugi using EGE scores or internal university tests for Bachelor’s and Specialist programmes, and submit portfolios and sit programme exams for Master’s and Russian-medium Aspirantura (PhD) study.',
        sourceUrls: [
          'https://www.dvfu.ru/en/admission/undergraduate/',
          'https://www.dvfu.ru/en/admission/master-studies/',
          ROSOBRNADZOR_GIA11_URL,
          GOSUSLUGI_VUZ_URL,
        ],
      },
      {
        headingEn: 'International English/Russian degrees, legalisation, RuID & visas',
        audience: 'international',
        bodyEn:
          'International applicants apply online to FEFU for Russian-taught or English-taught Bachelor’s, Specialist (including English-medium General Medicine — Indian applicants must verify NEET-UG and NMC FMGL compliance before applying), and Master’s programmes; note that FEFU’s Postgraduate (PhD) programmes are delivered in Russian only. Applicants submit diplomas with grade appendices, complete consular legalisation or apostille where required plus notarized Russian translations, and pass FEFU entrance exams or Master’s portfolio evaluations (following current FEFU Admissions and RuID digital entry guidance).\n\nAdmitted foreign students receive an official visa invitation for a Russian Student Visa (kdmid.ru); rules change frequently, so verify current entry, RuID, and migration rules on dvfu.ru and official Russian government portals before acting.',
        sourceUrls: [
          'https://www.dvfu.ru/en/admission/undergraduate/',
          'https://www.dvfu.ru/en/admission/master-studies/',
          'https://www.dvfu.ru/en/admission/postgraduate/',
          RUSSIA_VISA_MFA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are PhD (Postgraduate) programmes at Far Eastern Federal University taught in English?',
        answerEn:
          'While FEFU offers English-taught Bachelor’s, Specialist, and Master’s tracks, FEFU’s Postgraduate (PhD / Aspirantura) programmes require Russian proficiency (or completion of a pre-university Russian preparatory year first).',
        sourceUrls: ['https://www.dvfu.ru/en/admission/postgraduate/', 'https://www.dvfu.ru/en/admission/master-studies/'],
      },
      {
        questionEn: 'What document legalisation do international FEFU applicants need?',
        answerEn:
          'Unless covered by a bilateral recognition/exemption treaty with Russia, foreign secondary or bachelor’s diplomas and grade transcripts require an apostille or consular legalisation along with a notarized Russian translation.',
        sourceUrls: ['https://www.dvfu.ru/en/admission/undergraduate/'],
      },
    ],
    relatedExamSlugs: ['torfl', 'neet-ug', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['far-eastern-federal-university', 'kazan-federal-university', 'tomsk-state-university', 'rudn-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-kazan-federal-university',
      'english-taught-programs-in-russia',
      'russia-student-visa-guide',
    ],
    sources: [
      { label: 'Far Eastern Federal University — History (Founded 1899)', url: 'https://www.dvfu.ru/en/about/history/' },
      { label: 'FEFU — Academic Schools & Institutes on Russky Island', url: 'https://www.dvfu.ru/en/academics/' },
      { label: 'FEFU — Undergraduate & Specialist Admissions', url: 'https://www.dvfu.ru/en/admission/undergraduate/' },
      { label: 'FEFU — Master’s Admissions & Portfolio Rules', url: 'https://www.dvfu.ru/en/admission/master-studies/' },
      { label: 'FEFU — Postgraduate (PhD) Admissions & RuID Guidance', url: 'https://www.dvfu.ru/en/admission/postgraduate/' },
      { label: 'Rosobrnadzor — State Final Attestation (GIA-11 / EGE)', url: ROSOBRNADZOR_GIA11_URL },
      { label: 'Gosuslugi VuzOnline — Russian Federal University Admission Portal', url: GOSUSLUGI_VUZ_URL },
      { label: 'Consular Department, Russian MFA — Official Visa Portal', url: RUSSIA_VISA_MFA_URL },
    ],
    lastVerified: '2026-12-01',
    contentUpdated: '2026-12-13',
    keywords: ['Far Eastern Federal University admission', 'FEFU DVFU Vladivostok Russky Island', 'FEFU MBBS Master English'],
    tags: ['russia-cis-admissions', 'russia-cis-universities', 'more-russia-cis-universities'],
  },
  {
    slug: 'al-farabi-kazakh-national-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Al-Farabi KazNU (Almaty) Admission: Portal, Interview & Visas',
    descriptionEn:
      'Step-by-step admissions guide to Al-Farabi Kazakh National University (KazNU) in Almaty: 16 faculties including IT/AI, Medicine & Sciences, UNT domestic grants vs international portal interview, and Kazakhstan C9 visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & status', value: 'Kazgugrad campus, Almaty, Kazakhstan (founded 1934; national research university)' },
      { label: 'Major faculties', value: 'IT & AI, Mechanics & Math, Physics & Tech, Chemistry, Biology, Medicine & Healthcare, Economics & Business, Law, International Relations, Philology' },
      { label: 'Domestic route', value: 'Unified National Testing (UNT / ЕНТ) for Bachelor’s & CT for Master’s state grants' },
      { label: 'International route', value: 'KazNU online portal (`farabi.university/foreign-applicants/`) + subject/language interview (no UNT required)' },
    ],
    sections: [
      {
        headingEn: 'Almaty’s Kazgugrad campus across IT/AI, natural sciences, medicine & law',
        bodyEn:
          'Founded in 1934 in Almaty at the foot of the Trans-Ili Alatau mountains, Al-Farabi Kazakh National University (KazNU) is a comprehensive national research university in Kazakhstan. Degree programmes span Bachelor’s, Master’s, PhD, and clinical internship/residency levels across faculties including Information Technologies and Artificial Intelligence, Mechanics and Mathematics, Physics and Technology, Chemistry, Biology and Biotechnology, Medicine and Healthcare, Economics and Business, Law, Journalism, and International Relations — delivered in Kazakh, Russian, and English.',
        sourceUrls: [
          'https://farabi.university/university/about?lang=en',
          'https://farabi.university/programs?lang=en',
        ],
      },
      {
        headingEn: 'Domestic Kazakhstani UNT (ЕНТ) & Comprehensive Testing routes',
        audience: 'domestic',
        bodyEn:
          'Domestic Kazakhstani secondary-school graduates enter KazNU Bachelor’s programmes and compete for Ministry state educational grants using Unified National Testing (UNT / ЕНТ) scores administered by the National Testing Center, while domestic Master’s and PhD applicants sit Kazakhstan’s national Comprehensive Testing (CT) and doctoral entrance exams.',
        sourceUrls: [
          'https://farabi.university/programs?lang=en',
        ],
      },
      {
        headingEn: 'Foreign-applicant online portal, admissions interview & Kazakhstan C9 visas',
        audience: 'international',
        bodyEn:
          'Foreign citizens are exempt from sitting the domestic Kazakh/Russian UNT for contract admission: instead, international applicants register on KazNU’s foreign-applicant portal (`farabi.university/foreign-applicants/`), upload scanned transcripts and passports (with notarized Kazakh or Russian translations and apostille/nostrification upon enrolment), and complete an online admissions interview assessing subject readiness and proficiency in English, Russian, or Kazakh (a Foundation faculty year is available for Russian/Kazakh preparation). Indian medical applicants must verify NEET-UG and NMC FMGL rules prior to applying.\n\nFollowing contract signing, KazNU issues a visa invitation for a Kazakhstan C9 Study Visa and handles local migration registration upon arrival in Almaty; rules change frequently, so verify current procedures on `farabi.university` and `gov.kz` before acting.',
        sourceUrls: [
          'https://farabi.university/foreign-applicants/',
          KAZAKHSTAN_GOV_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do international students have to sit Kazakhstan’s UNT exam to enter Al-Farabi KazNU?',
        answerEn:
          'No. Foreign citizens applying via KazNU’s international admissions track complete an online document submission and an admissions interview rather than the domestic Unified National Testing (UNT).',
        sourceUrls: ['https://farabi.university/foreign-applicants/'],
      },
      {
        questionEn: 'How does Al-Farabi KazNU compare with Nazarbayev University?',
        answerEn:
          'KazNU in Almaty is a classical multi-language (Kazakh, Russian, English) public research university founded in 1934 with broad faculties including clinical medicine and law, whereas Nazarbayev University in Astana is an autonomous, all-English university with SAT/IELTS-style direct international admissions.',
        sourceUrls: ['https://farabi.university/university/about?lang=en', 'https://farabi.university/programs?lang=en'],
      },
    ],
    relatedExamSlugs: ['unt-kazakhstan', 'ielts', 'toefl', 'neet-ug'],
    relatedCollegeSlugs: [
      'al-farabi-kazakh-national-university',
      'nazarbayev-university',
      'kazakh-national-medical-university',
      'almaty-management-university',
    ],
    relatedGuideSlugs: [
      'al-farabi-kaznu-vs-nazarbayev-which-kazakh-university',
      'student-guide-to-living-in-almaty-and-tashkent',
      'cis-invitation-and-migration-registration-kazakhstan-kyrgyzstan-uzbekistan-armenia',
    ],
    sources: [
      { label: 'Al-Farabi Kazakh National University — About KazNU (1934)', url: 'https://farabi.university/university/about?lang=en' },
      { label: 'Al-Farabi KazNU — Educational Programmes & Faculties', url: 'https://farabi.university/programs?lang=en' },
      { label: 'Al-Farabi KazNU — Foreign Applicants Portal & Interview Procedure', url: 'https://farabi.university/foreign-applicants/' },
      { label: 'Government of the Republic of Kazakhstan — Official Portal', url: KAZAKHSTAN_GOV_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Al-Farabi KazNU admission', 'Kazakh National University Almaty international', 'study in Almaty KazNU'],
    tags: ['russia-cis-admissions', 'russia-cis-universities', 'cis-universities-by-country-in-depth'],
  },
  {
    slug: 'national-university-of-uzbekistan-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'National University of Uzbekistan (NUU Tashkent) Admission',
    descriptionEn:
      'Admissions guide to National University of Uzbekistan named after Mirzo Ulugbek (NUU) in Tashkent: 12+ science, IT, economics & humanities faculties, Study in Uzbekistan foreign entry, daraja.ilmiy.uz PhD, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Tashkent campus', value: 'University Town (Talabalar Shaharchasi), Tashkent (founded 1918)' },
      { label: 'Core faculties', value: 'Mathematics, Applied Math & Intelligent Tech, Physics, Chemistry, Biology, Geology, Geoinformation, Economics, History, Social Studies, Foreign Philology' },
      { label: 'Foreign undergrad/master’s', value: 'Interview-based foreign citizen admission coordinated via NUU & Study in Uzbekistan (`nuu.uz`)' },
      { label: 'Doctoral PhD / DSc', value: 'Unified electronic registration via `daraja.ilmiy.uz` (`nuu.uz/en/study-in-uzbekistan/`)' },
    ],
    sections: [
      {
        headingEn: 'Public research faculties in Tashkent since 1918',
        bodyEn:
          'Founded in Tashkent in 1918 and named after the astronomer-mathematician Mirzo Ulugbek, the National University of Uzbekistan (NUU / O‘zMU) anchors fundamental sciences and humanities in Uzbekistan across faculties of Mathematics, Applied Mathematics and Intelligent Technologies, Physics, Chemistry, Biology and Ecology, Geology and Engineering Geology, Geography and Geoinformation Systems, Economy, History, Social Studies, Foreign Philology, and Journalism.',
        sourceUrls: [
          'https://nuu.uz/en/universitet/universitet-tarixi/',
          'https://nuu.uz/en/fakultet-va-kafedralar/',
        ],
      },
      {
        headingEn: 'Domestic Uzbekistani national state test admissions',
        audience: 'domestic',
        bodyEn:
          'Citizens of Uzbekistan apply for Bachelor’s state-grant and contract seats through Uzbekistan’s national Agency for Assessment of Knowledge and Qualifications (UZBMB) summer testing cycle, for Master’s seats with recognized foreign-language certificates, and for PhD/DSc research via `daraja.ilmiy.uz`.',
        sourceUrls: [
          'https://nuu.uz/en/fakultet-va-kafedralar/',
          'https://nuu.uz/en/study-in-uzbekistan/',
        ],
      },
      {
        headingEn: 'International interview admission, daraja.ilmiy.uz doctoral portal & visas',
        audience: 'international',
        bodyEn:
          'Foreign nationals applying for Bachelor’s or Master’s contract study at NUU are admitted via interview rather than Uzbekistan’s domestic written state test, reviewing degree tracks, tuition, and dormitory availability through NUU’s international office and Study in Uzbekistan guidance (`nuu.uz/en/study-in-uzbekistan/`). International PhD and DSc doctoral candidates register electronically during the national autumn window on `daraja.ilmiy.uz`.\n\nMost NUU courses are delivered in Uzbek or Russian (with growing joint and English-medium groups — confirm language per faculty before applying). Admitted international students receive NUU support for an Uzbekistan A-2 Student Visa and local temporary registration (`gov.uz`); rules change frequently, so verify current procedures on official Uzbekistani portals before acting.',
        sourceUrls: [
          'https://nuu.uz/en/study-in-uzbekistan/',
          UZBEKISTAN_GOV_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which portal handles PhD and DSc doctoral applications at the National University of Uzbekistan?',
        answerEn:
          'Both domestic and international doctoral (PhD and DSc) applicants in Uzbekistan submit research proposals and credentials through the national Unified Electronic System at daraja.ilmiy.uz.',
        sourceUrls: ['https://nuu.uz/en/study-in-uzbekistan/'],
      },
      {
        questionEn: 'If I want an all-English UK or US degree in Tashkent rather than Uzbek/Russian tracks, what are the nearby options?',
        answerEn:
          'Alongside NUU’s fundamental science faculties, Tashkent hosts English-medium transnational universities including Westminster International University in Tashkent (WIUT), Inha University in Tashkent, Turin Polytechnic University in Tashkent, and Webster University in Tashkent.',
        sourceUrls: ['https://nuu.uz/en/study-in-uzbekistan/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'torfl'],
    relatedCollegeSlugs: [
      'national-university-of-uzbekistan',
      'westminster-international-university-in-tashkent',
      'inha-university-in-tashkent',
      'tashkent-university-of-information-technologies',
    ],
    relatedGuideSlugs: [
      'westminster-international-university-in-tashkent-admission-guide',
      'student-guide-to-living-in-almaty-and-tashkent',
      'cis-invitation-and-migration-registration-kazakhstan-kyrgyzstan-uzbekistan-armenia',
    ],
    sources: [
      { label: 'National University of Uzbekistan — History (Founded 1918)', url: 'https://nuu.uz/en/universitet/universitet-tarixi/' },
      { label: 'National University of Uzbekistan — Faculties & Departments', url: 'https://nuu.uz/en/fakultet-va-kafedralar/' },
      { label: 'NUU — Study in Uzbekistan & Foreign Doctoral (`daraja.ilmiy.uz`) Guide', url: 'https://nuu.uz/en/study-in-uzbekistan/' },
      { label: 'Government of the Republic of Uzbekistan — Official Portal', url: UZBEKISTAN_GOV_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['National University of Uzbekistan admission', 'NUU Mirzo Ulugbek Tashkent apply', 'daraja ilmiy uz PhD'],
    tags: ['russia-cis-admissions', 'russia-cis-universities', 'cis-universities-by-country-in-depth'],
  },
  {
    slug: 'westminster-international-university-in-tashkent-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'WIUT (Tashkent) Admission: CIFS Math Exam, IELTS & UK Degrees',
    descriptionEn:
      'Complete admissions guide to Westminster International University in Tashkent (WIUT): University of Westminster-validated English degrees in CS, Finance, Economics & Law, CIFS Foundation Math Exam, SAT/IELTS, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Partnership model', value: 'Tashkent, Uzbekistan (founded 2002; degrees validated by University of Westminster, London)' },
      { label: 'English degree areas', value: 'Computer Science, Business Information Systems, Finance, Economics, Business Management, Commercial Law, Public Health' },
      { label: 'Application portal', value: '`admission.wiut.uz` — CIFS Foundation (Level 3), Direct Year 1 (Level 4), Postgraduate & PhD' },
      { label: 'Entry benchmarks', value: 'WIUT Mathematics Entrance Exam (or qualifying SAT) + IELTS Academic' },
    ],
    sections: [
      {
        headingEn: 'British-validated English degrees in central Tashkent since 2002',
        bodyEn:
          'Established in 2002 by Uzbekistan’s Ministry of Higher Education in partnership with the University of Westminster (London), Westminster International University in Tashkent (WIUT) is an international English-medium university awarding UK-validated honours and postgraduate degrees.\n\nProgrammes cover Computer Science, Business Information Systems, Economics with Finance, Finance, Business Management, Commercial Law, Public Health, Creative Industries, and Learning & Teaching, structured on the British Credit Accumulation and Transfer Scheme (Level 3 CIFS Foundation through Level 6 Honours and Level 7 MSc/MA/LLM/MBA).',
        sourceUrls: [
          'https://www.wiut.uz/about-us',
          'https://www.wiut.uz/undergraduate',
          'https://www.wiut.uz/postgraduate',
        ],
      },
      {
        headingEn: 'Uzbekistani domestic CIFS Foundation, Direct Entry & Master’s routes',
        audience: 'domestic',
        bodyEn:
          'Domestic 11-year school or academic-lyceum graduates create an account on `admission.wiut.uz` for the Certificate in International Foundation Studies (CIFS, Level 3), sitting WIUT’s computer-based Mathematics Entrance Examination (or submitting an accepted SAT Math alternative) plus IELTS Academic; applicants holding A-Levels, IB, or an approved foundation certificate can apply for Direct Entry into Level 4.',
        sourceUrls: [
          'https://www.wiut.uz/apply',
          'https://www.wiut.uz/foundation-apply',
        ],
      },
      {
        headingEn: 'International admissions, 2:2 honours postgraduate rule & Tashkent visas',
        audience: 'international',
        bodyEn:
          'International applicants apply online on `admission.wiut.uz` across Foundation, Undergraduate Direct/Transfer, and Postgraduate (MSc, MA, MBA, LLM) tracks; postgraduate entry requires a recognised bachelor’s degree equivalent to at least a UK Second-Class Lower (2:2) honours classification, an English proficiency certificate (IELTS Academic or equivalent), and a personal statement.\n\nWIUT’s International Office coordinates Uzbekistan Student Visa invitations, dormitory booking, and mandatory address registration after arrival in Tashkent; rules change frequently, so verify current dates, fees, and visa steps on `wiut.uz` and `gov.uz` before acting.',
        sourceUrls: [
          'https://www.wiut.uz/postgraduate-apply',
          'https://www.wiut.uz/international',
          UZBEKISTAN_GOV_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can SAT scores replace WIUT’s internal Mathematics Entrance Examination for CIFS Foundation entry?',
        answerEn:
          'Yes. WIUT’s CIFS Foundation admissions policy accepts a qualifying official SAT score as an alternative to sitting the on-campus WIUT Mathematics Entrance Examination; confirm the current SAT threshold on wiut.uz/foundation-apply.',
        sourceUrls: ['https://www.wiut.uz/foundation-apply'],
      },
      {
        questionEn: 'Who awards the degree certificate when you graduate from WIUT?',
        answerEn:
          'Graduates of validated degree tracks at WIUT receive a degree awarded by the University of Westminster (London, UK) alongside official recognition in Uzbekistan.',
        sourceUrls: ['https://www.wiut.uz/about-us', 'https://www.wiut.uz/international'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat', 'a-levels', 'international-baccalaureate'],
    relatedCollegeSlugs: [
      'westminster-international-university-in-tashkent',
      'inha-university-in-tashkent',
      'webster-university-in-tashkent',
      'national-university-of-uzbekistan',
    ],
    relatedGuideSlugs: [
      'national-university-of-uzbekistan-admission-guide',
      'student-guide-to-living-in-almaty-and-tashkent',
      'cis-invitation-and-migration-registration-kazakhstan-kyrgyzstan-uzbekistan-armenia',
    ],
    sources: [
      { label: 'WIUT — About Westminster International University in Tashkent (2002)', url: 'https://www.wiut.uz/about-us' },
      { label: 'WIUT — Undergraduate Degree Programmes', url: 'https://www.wiut.uz/undergraduate' },
      { label: 'WIUT — Postgraduate & Doctoral Programmes', url: 'https://www.wiut.uz/postgraduate' },
      { label: 'WIUT — Admissions Overview (`admission.wiut.uz`)', url: 'https://www.wiut.uz/apply' },
      { label: 'WIUT — CIFS Foundation Admission, Math Exam & SAT/IELTS Rules', url: 'https://www.wiut.uz/foundation-apply' },
      { label: 'WIUT — Postgraduate Admission Requirements (2:2 Honours)', url: 'https://www.wiut.uz/postgraduate-apply' },
      { label: 'WIUT — International Student Visa & Accommodation Guide', url: 'https://www.wiut.uz/international' },
      { label: 'Government of the Republic of Uzbekistan — Official Portal', url: UZBEKISTAN_GOV_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['WIUT Tashkent admission', 'Westminster International University in Tashkent CIFS IELTS', 'UK degree in Uzbekistan WIUT'],
    tags: ['russia-cis-admissions', 'russia-cis-universities', 'cis-universities-by-country-in-depth'],
  },
  {
    slug: 'american-university-of-armenia-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'American University of Armenia (AUA Yerevan) Admission & Visas',
    descriptionEn:
      'Step-by-step admissions guide to the American University of Armenia (AUA) in Yerevan: US WSCUC-accredited English degrees in CS, Data Science, Engineering, Business & Nursing, apply.aua.am, SAT/IELTS, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & accreditation', value: 'Baghramyan Avenue, Yerevan (opened 1991 in affiliation with University of California; US WSCUC-accredited)' },
      { label: 'Undergraduate & grad', value: 'CS, Data Science, Engineering Sciences, Business, Economics, Politics & Governance, Communications, Nursing, Environmental Sciences, LLM, MPH, MBA' },
      { label: 'Application portal', value: '`apply.aua.am` — Early, Regular & Rolling admissions windows' },
      { label: 'Testing requirements', value: 'Undergrad: IELTS Academic / TOEFL / SAT or ACT English + Math; Grad: TOEFL iBT / IELTS or AUA English Assessment' },
    ],
    sections: [
      {
        headingEn: 'US WSCUC-accredited English-medium university in central Yerevan',
        bodyEn:
          'Founded in Yerevan in 1991 in affiliation with the University of California and accredited in the United States by the WASC Senior College and University Commission (WSCUC) as well as licensed in Armenia, the American University of Armenia (AUA) delivers all bachelor’s and master’s instruction in English across Computer Science, Data Science, Engineering Sciences, Business, Economics, English & Communications, Politics & Governance, Nursing, Public Health, Law (LLM), and Environmental & Sustainability Sciences.',
        sourceUrls: [
          'https://aua.am/history-of-the-university/',
          'https://aua.am/academics/undergraduate-programs/',
        ],
      },
      {
        headingEn: 'Domestic Armenian holistic undergraduate & graduate review',
        audience: 'domestic',
        bodyEn:
          'Unlike Armenia’s state ATC exam placement (`dimord.am`), Armenian citizens apply directly and holistically to AUA at `apply.aua.am`, submitting secondary transcripts, essays, IELTS Academic / TOEFL iBT / SAT or ACT English scores, and SAT/ACT Mathematics scores (math test optional for BS in Nursing); Armenian citizens qualify for subsidised tuition rates and need-based financial aid.',
        sourceUrls: [
          'https://admissions.aua.am/ugrad/application-requirements/',
          'https://admissions.aua.am/graduate/application-requirements/',
        ],
      },
      {
        headingEn: 'International holistic admission, scholarships & Armenian residency',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate candidates apply online at `apply.aua.am` across Early, Regular, and Rolling deadlines. Undergraduate applicants submit transcripts, essays, official English proficiency (IELTS Academic, TOEFL iBT, SAT English, or ACT English unless waived), and math proficiency scores; graduate applicants submit bachelor’s diplomas/transcripts, statements, recommendations, and TOEFL iBT, IELTS Academic, a qualifying English-degree waiver, or the AUA Standardized English Assessment.\n\nAUA offers international merit and Aurora/diaspora scholarships, and admitted foreign nationals obtain an Armenian entry/e-visa (`mfa.am/en/visa/`) before applying for a Temporary Student Residence Card after matriculation in Yerevan; rules change frequently, so verify current visa and residency rules on official Armenian portals before acting.',
        sourceUrls: [
          'https://admissions.aua.am/ugrad/application-requirements/',
          'https://admissions.aua.am/graduate/application-requirements/',
          ARMENIA_MFA_VISA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are American University of Armenia degrees accredited in the United States?',
        answerEn:
          'Yes. AUA is accredited by the WASC Senior College and University Commission (WSCUC) — the same regional US accreditor that accredits University of California campuses — alongside Armenian Ministry recognition.',
        sourceUrls: ['https://aua.am/history-of-the-university/'],
      },
      {
        questionEn: 'Do BS in Nursing applicants at AUA have to submit an SAT or ACT Math score?',
        answerEn:
          'AUA’s undergraduate requirements make standardised mathematics proficiency scores optional for BS in Nursing applicants while requiring them for CS, Data Science, Engineering, Business, and other majors.',
        sourceUrls: ['https://admissions.aua.am/ugrad/application-requirements/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat', 'act', 'gre'],
    relatedCollegeSlugs: [
      'american-university-of-armenia',
      'yerevan-state-university',
      'yerevan-state-medical-university',
      'russian-armenian-university',
    ],
    relatedGuideSlugs: [
      'yerevan-state-university-admission-guide',
      'how-to-study-in-armenia',
      'armenia-student-visa-and-residence-guide',
    ],
    sources: [
      { label: 'American University of Armenia — History & UC Affiliation (1991)', url: 'https://aua.am/history-of-the-university/' },
      { label: 'AUA — Undergraduate Degree Programmes', url: 'https://aua.am/academics/undergraduate-programs/' },
      { label: 'AUA Admissions — Undergraduate Application Requirements (`apply.aua.am`)', url: 'https://admissions.aua.am/ugrad/application-requirements/' },
      { label: 'AUA Admissions — Graduate Application Requirements', url: 'https://admissions.aua.am/graduate/application-requirements/' },
      { label: 'Ministry of Foreign Affairs of Armenia — Official Visa Information', url: ARMENIA_MFA_VISA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['American University of Armenia admission', 'AUA Yerevan WSCUC Computer Science', 'apply aua am'],
    tags: ['russia-cis-admissions', 'russia-cis-universities', 'cis-universities-by-country-in-depth'],
  },
  {
    slug: 'yerevan-state-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Yerevan State University (YSU) Admission: ATC, Master’s & Visas',
    descriptionEn:
      'Admissions guide to Yerevan State University (YSU) in Armenia: 15+ faculties & institutes across Informatics, Physics, Pharmacy, Law & International Relations, dimord.am ATC vs foreign-citizen admission, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & founding', value: 'Central Yerevan, Republic of Armenia (founded 16 May 1919)' },
      { label: 'Faculties & institutes', value: 'Informatics & Applied Math, Physics, Math & Mechanics, Chemistry, Biology, Pharmacy, Economics, Law, International Relations, Journalism, Languages' },
      { label: 'Domestic portals', value: '`dimord.am` (ATC undergraduate exams) & `admission.ysu.am` (Master’s entrance exams)' },
      { label: 'International channel', value: 'Republic of Armenia foreign-citizen admission via YSU Office of International Cooperation (`ysu.am/en/international-ysu`)' },
    ],
    sections: [
      {
        headingEn: 'Public research faculties and institutes in central Yerevan (est. 1919)',
        bodyEn:
          'Founded in 1919 in central Yerevan, Yerevan State University (YSU) is a comprehensive public research university spanning science, computing, humanities, and social sciences — including Informatics and Applied Mathematics, the Institute of Physics, Mathematics and Mechanics, Chemistry, Biology, Geography and Geology, the Institute of Pharmacy, Economics and Management, Law, International Relations, Journalism, Sociology, History, Philosophy and Psychology, and European Languages.',
        sourceUrls: [
          'https://www.ysu.am/en/museum/8342',
          'https://www.ysu.am/en/education',
        ],
      },
      {
        headingEn: 'Domestic Armenian `dimord.am` (ATC) & `admission.ysu.am` graduate routes',
        audience: 'domestic',
        bodyEn:
          'Domestic Armenian undergraduate applicants register their unified entrance examinations and specialty preferences online at `dimord.am` through the Assessment and Testing Center (ATC) across the main and supplementary competition stages.\n\nDomestic Master’s candidates apply online via `admission.ysu.am` (sitting faculty Master’s entrance exams where required), while PhD applicants apply through YSU’s Center for Doctoral Education.',
        sourceUrls: [
          'https://www.ysu.am/en/undergraduate-admission',
          'https://www.ysu.am/en/group/23',
          'https://www.ysu.am/en/phd-studies',
        ],
      },
      {
        headingEn: 'Foreign-citizen admission procedure, preparatory courses & Armenian visas',
        audience: 'international',
        bodyEn:
          'Foreign citizens (and diaspora applicants opting for the foreign-national track) apply under the Republic of Armenia Government procedure for foreign citizens coordinated by Armenia’s Ministry of Education, Science, Culture and Sport and YSU’s Department of Organization of Education of Foreign Students (`ysu.am/en/international-ysu`). Primary instruction is in Armenian, supplemented by preparatory Armenian/Russian/English foundation training and designated foreign-language Master’s and PhD tracks.\n\nAdmitted foreign students enter Armenia on an entry/e-visa (`mfa.am/en/visa/`) and obtain a one-year renewable Student Temporary Residence Card after enrolment; rules change frequently, so verify current Ministry deadlines, translation/apostille rules, and visa steps on official Armenian portals before acting.',
        sourceUrls: [
          'https://www.ysu.am/en/international-ysu',
          'https://www.ysu.am/en/phd-studies',
          ARMENIA_MFA_VISA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do foreign citizens use `dimord.am` or the Ministry/YSU foreign-student channel for Yerevan State University?',
        answerEn:
          'dimord.am serves domestic ATC unified-exam candidates, whereas foreign citizens apply through the Republic of Armenia’s foreign-national admission procedure coordinated with YSU’s Office of International Cooperation (ysu.am/en/international-ysu).',
        sourceUrls: ['https://www.ysu.am/en/undergraduate-admission', 'https://www.ysu.am/en/international-ysu'],
      },
      {
        questionEn: 'What if an international applicant does not speak Armenian before joining YSU?',
        answerEn:
          'YSU runs preparatory courses for foreign citizens (teaching Armenian alongside profile subjects) and offers selected postgraduate tracks in English or Russian; confirm available languages per faculty before applying.',
        sourceUrls: ['https://www.ysu.am/en/international-ysu', 'https://www.ysu.am/en/education'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: [
      'yerevan-state-university',
      'american-university-of-armenia',
      'yerevan-state-medical-university',
      'russian-armenian-university',
    ],
    relatedGuideSlugs: [
      'american-university-of-armenia-admission-guide',
      'armenia-university-admission-intakes-and-credential-evaluation',
      'armenia-student-visa-and-residence-guide',
    ],
    sources: [
      { label: 'Yerevan State University — Foundation History (1919)', url: 'https://www.ysu.am/en/museum/8342' },
      { label: 'Yerevan State University — Faculties & Institutes', url: 'https://www.ysu.am/en/education' },
      { label: 'YSU — Undergraduate Admissions via `dimord.am` & ATC', url: 'https://www.ysu.am/en/undergraduate-admission' },
      { label: 'YSU — Master’s Degree Admission (`admission.ysu.am`)', url: 'https://www.ysu.am/en/group/23' },
      { label: 'YSU — Center for Doctoral Education (PhD Rules)', url: 'https://www.ysu.am/en/phd-studies' },
      { label: 'YSU — International Cooperation & Foreign Student Admission', url: 'https://www.ysu.am/en/international-ysu' },
      { label: 'Ministry of Foreign Affairs of Armenia — Official Visa Information', url: ARMENIA_MFA_VISA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Yerevan State University admission', 'YSU Armenia dimord am international', 'study in Yerevan YSU'],
    tags: ['russia-cis-admissions', 'russia-cis-universities', 'cis-universities-by-country-in-depth'],
  },
];
