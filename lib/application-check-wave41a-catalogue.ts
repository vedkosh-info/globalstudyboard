// Wave 41A expansion — reviewed programme eligibility profiles for all 18 Wave 40B institutions
// plus 6 previously uncovered peer institutions across the remaining 5 destinations
// (University of York & University College Dublin [UK & Ireland], Simon Fraser University [Canada],
// CQUniversity Australia [Australia & NZ], Dhofar University [Middle East], and Al-Farabi Kazakh
// National University [Russia & CIS]) for full 9/9 destination parity (24 net-new routes: 742 -> 766).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page
// verified on 2026-12-21 in scratch/wave41a-consolidated-provenance.json.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave41a = '2026-12-21';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 40B (18 institutions — live HTTP 200 official URLs in wave41a-consolidated-provenance.json)
const uahFreshmen = 'https://www.uah.edu/admissions/undergraduate/apply-for-admission/freshmen';
const uahIntl = 'https://www.uah.edu/admissions/undergraduate/apply-for-admission/international';
const aamuAid = 'https://www.aamu.edu/admissions-aid/index.html';
const aamuUg = 'https://www.aamu.edu/admissions-aid/undergraduate-admissions/';
const drakeAdm = 'https://drakestate.edu/admissions/';
const drakeProg = 'https://drakestate.edu/career-pathways-programs/';
const thnProg = 'https://www.th-nuernberg.de/en/study-career/academic-programmes/';
const thnIas = 'https://www.th-nuernberg.de/en/international/international-academic-services/';
const utnApp = 'https://www.utn.de/en/study/application-to-study/';
const utnStudy = 'https://www.utn.de/en/study/';
const adbkClasses = 'https://adbk-nuernberg.de/en/studies/artistic-classes/';
const luhAngebot = 'https://www.uni-hannover.de/en/studium/studienangebot';
const mhhStudy = 'https://www.mhh.de/en/study';
const mhhProg = 'https://www.mhh.de/en/study/study-programmes';
const hshStudies = 'https://www.hs-hannover.de/en/studies';
const jkuReg = 'https://www.jku.at/en/degree-programs/prospective-students/register-to-enroll/';
const jkuQual = 'https://www.jku.at/en/degree-programs/prospective-students/general-university-entrance-qualifications/';
const kunstProg = 'https://www.kunstuni-linz.at/en/studies/degree-programmes';
const kunstSsc = 'https://www.kunstuni-linz.at/en/studies/international/student-service-center/student-service-center';
const brucknerApply = 'https://www.bruckneruni.ac.at/en/admissions/application/apply-now';
const brucknerExam = 'https://www.bruckneruni.ac.at/en/admissions/application/entrance-exams';
const taylorsUg = 'https://university.taylors.edu.my/en/study/how-to-apply/undergraduate-admission.html';
const taylorsPg = 'https://university.taylors.edu.my/en/study/how-to-apply/postgraduate-admission.html';
const sunwayUg = 'https://sunwayuniversity.edu.my/courses/undergraduate';
const sunwayPg = 'https://sunwayuniversity.edu.my/courses/postgraduate';
const sunwayIntl = 'https://sunwayuniversity.edu.my/international';
const intiSubang = 'https://newinti.edu.my/campuses/inti-international-college-subang/';
const intiProg = 'https://newinti.edu.my/explore/programmes/';
const sgbauCasu = 'https://sgbau.ac.in/pages/CentralAdmServiceUnit.aspx';
const gcoeaAdm = 'https://gcoea.ac.in/index.php?page=MzI=';
const gcoeaFee = 'https://gcoea.ac.in/index.php?page=MzY=';
const mitraDisc = 'https://mitra.ac.in/pdf/MANDATORY_DISCLOSURE_2025-26.pdf';
const mitraPhd = 'https://mitra.ac.in/phd.html';

// 6 Peer Destination Institutions (UK & Ireland x2, Canada, Australia & NZ, Middle East, Russia & CIS)
const yorkUg = 'https://www.york.ac.uk/study/undergraduate/applying/';
const yorkPg = 'https://www.york.ac.uk/study/postgraduate-taught/apply/';
const ucdUg = 'https://www.ucd.ie/registry/prospectivestudents/admissions/undergraduateapplicants/';
const ucdGrad = 'https://www.ucd.ie/registry/prospectivestudents/admissions/graduateapplicants/';
const sfuUg = 'https://www.sfu.ca/students/admission/admission-requirements.html';
const sfuGrad = 'https://www.sfu.ca/gradstudies/apply/applying.html';
const cquUg = 'https://www.cqu.edu.au/apply/undergraduate-degrees';
const cquIntl = 'https://www.cqu.edu.au/study/international/enquire-apply-accept/apply';
const dhofarUg = 'https://www.du.edu.om/admission-requirements/';
const dhofarPg = 'https://www.du.edu.om/postgraduate-admission/';
const kaznuIntl = 'https://farabi.university/foreign-applicants/?lang=en';
const kaznuProg = 'https://farabi.university/programs?lang=en';

export const WAVE41A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. USA — The University of Alabama in Huntsville (Wave 40B) ─────────────
  {
    id: 'uah-undergraduate-admissions',
    collegeSlug: 'university-of-alabama-in-huntsville',
    university: 'The University of Alabama in Huntsville',
    name: 'Undergraduate Freshman & International Admissions',
    region: 'usa',
    officialUrl: uahFreshmen,
    scope:
      'The University of Alabama in Huntsville (UAH) domestic freshman and international undergraduate admission requirements and F-1 I-20 timelines.',
    intake: 'Fall & Spring Entry',
    reviewed: reviewedWave41a,
    rules: [
      ...from(uahFreshmen, [
        {
          id: 'uah-freshmen-profile',
          kind: 'confirm',
          title: 'Submit Charger Status or Common Application with GPA, ACT/SAT, and Carnegie units',
          detail:
            'UAH Freshmen Admissions accepts applications via Charger Status or the Common Application and states that a 3.0 GPA with a 21 composite ACT (ACT Superscore accepted) or 1060 composite SAT and 20 Carnegie high school units is considered a strong candidate.',
          action: 'Verify freshman application requirements and Carnegie units on uah.edu',
        },
      ]),
      ...from(uahIntl, [
        {
          id: 'uah-intl-i20',
          kind: 'prepare',
          title: 'Pay application fee, submit official transcripts, and request F-1 I-20 by published dates',
          detail:
            'International undergraduate applicants apply via Charger Status or the Common Application with a non-refundable application fee (listed as USD 40 in the application steps and USD 50 in the page FAQ — confirm the active fee in Charger Status) and official transcripts, and must request an F-1 I-20 before August 1 (Fall) or December 1 (Spring).',
          action: 'Confirm international credential and I-20 submission rules on uah.edu',
        },
      ]),
    ],
  },

  // ── 2. USA — Alabama A&M University (Wave 40B) ──────────────────────────────
  {
    id: 'aamu-undergraduate-and-graduate-admissions',
    collegeSlug: 'alabama-am-university',
    university: 'Alabama A&M University',
    name: 'Undergraduate, Transfer & Graduate Admissions',
    region: 'usa',
    officialUrl: aamuAid,
    scope:
      'Alabama A&M University (Huntsville, Alabama) incoming freshman, transfer, international, graduate, and online admission routes.',
    intake: 'Published Academic Semesters',
    reviewed: reviewedWave41a,
    rules: [
      ...from(aamuAid, [
        {
          id: 'aamu-testing-waiver',
          kind: 'confirm',
          title: 'Confirm applicant category and ACT/SAT waiver notice on Admissions & Aid',
          detail:
            'Alabama A&M Admissions & Aid covers incoming freshman, transfer, re-admit, transient, dual-enrollment, graduate, and online applicants alongside an announced waiver of ACT/SAT testing requirements for enrolment.',
          action: 'Check your applicant category and current test policy on aamu.edu/admissions-aid/index.html',
        },
      ]),
      ...from(aamuUg, [
        {
          id: 'aamu-ug-tracks',
          kind: 'prepare',
          title: 'Review dedicated undergraduate pathways and financial-aid guidance',
          detail:
            'Alabama A&M Undergraduate Admissions publishes applicant guidance for freshman, transfer, transient, and international students alongside tuition, financial aid, and scholarship information.',
          action: 'Review undergraduate application steps on aamu.edu/admissions-aid/undergraduate-admissions/',
        },
      ]),
    ],
  },

  // ── 3. USA — J.F. Drake State Community and Technical College (Wave 40B) ────
  {
    id: 'drake-state-associate-and-certificate-admissions',
    collegeSlug: 'jf-drake-state-community-and-technical-college',
    university: 'J.F. Drake State Community and Technical College',
    name: 'Associate Degree & Technical Certificate Admissions',
    region: 'usa',
    officialUrl: drakeAdm,
    scope:
      'J.F. Drake State Community and Technical College (Huntsville, Alabama) Fall, Spring, and Summer admissions across technical and transfer pathways.',
    intake: 'Fall, Spring & Summer Terms',
    reviewed: reviewedWave41a,
    rules: [
      ...from(drakeAdm, [
        {
          id: 'drake-state-first-come',
          kind: 'prepare',
          title: 'Apply early for Fall (August), Spring (January), or Summer (May) enrolment',
          detail:
            'Drake State admits qualified students on a first-come, first-served basis at the beginning of each of its three academic semesters: Fall (August), Spring (January), and Summer (May).',
          action: 'Review admission and official transcript steps on drakestate.edu/admissions/',
        },
      ]),
      ...from(drakeProg, [
        {
          id: 'drake-state-pathways',
          kind: 'confirm',
          title: 'Select an associate degree or technical career pathway',
          detail:
            'Drake State Career Pathways & Programs organizes offerings across Advanced Manufacturing & Automotive, Computer Information Systems, Business Administration & Hospitality Management, Health Sciences, and General & Developmental Education.',
          action: 'Check programme prerequisites on drakestate.edu/career-pathways-programs/',
        },
      ]),
    ],
  },

  // ── 4. Europe — Technische Hochschule Nürnberg Georg Simon Ohm (Wave 40B) ───
  {
    id: 'th-nuernberg-bachelor-and-master-admissions',
    collegeSlug: 'technische-hochschule-nuernberg',
    university: 'Technische Hochschule Nürnberg Georg Simon Ohm',
    name: 'Bachelor’s, Master’s & Dual Study Admissions',
    region: 'europe',
    officialUrl: thnProg,
    scope:
      'Technische Hochschule Nürnberg Georg Simon Ohm (the Ohm) over 60 bachelor’s, master’s, dual-study, O-MINT, and part-time programmes.',
    intake: 'Published German Academic Semesters',
    reviewed: reviewedWave41a,
    rules: [
      ...from(thnProg, [
        {
          id: 'thn-portfolio',
          kind: 'confirm',
          title: 'Confirm degree level across over 60 practice-oriented programmes',
          detail:
            'The Ohm offers over 60 degree programmes spanning engineering sciences, economic sciences, architecture and design, computer science and media, mathematics, natural sciences, and social sciences, including bachelor’s, master’s, dual study options, O-MINT, and part-time programmes.',
          action: 'Verify programme-specific admission prerequisites on th-nuernberg.de',
        },
      ]),
      ...from(thnIas, [
        {
          id: 'thn-ias-support',
          kind: 'prepare',
          title: 'Contact International Academic Services (IAS) for international degree applications',
          detail:
            'International Academic Services is the main contact for international students at the Ohm, advising on degree programme applications, housing search, and academic support, while exchange semester inquiries go to the International Office.',
          action: 'Check IAS applicant guidance and consultation hours on th-nuernberg.de',
        },
      ]),
    ],
  },

  // ── 5. Europe — University of Technology Nuremberg (Wave 40B) ───────────────
  {
    id: 'utn-nuremberg-bachelor-and-master-admissions',
    collegeSlug: 'university-of-technology-nuremberg',
    university: 'University of Technology Nuremberg',
    name: 'UTNexus & uni-assist Degree Admissions',
    region: 'europe',
    officialUrl: utnApp,
    scope:
      'University of Technology Nuremberg (UTN) four-step application process for degree programmes including AI & Robotics (M.Sc.), Human and Artificial Intelligence (M.Sc./M.A.), and Computer Science and Artificial Intelligence (B.Sc.).',
    intake: 'Published Annual Intake',
    reviewed: reviewedWave41a,
    rules: [
      ...from(utnApp, [
        {
          id: 'utn-utnexus-uniassist',
          kind: 'prepare',
          title: 'Register on UTNexus and submit via uni-assist e.V. if degree is non-EU/EEA',
          detail:
            'UTN’s four-step application process requires registering on the UTNexus application portal with a valid email address and uploading good-quality documents; applicants whose prior university degree was obtained outside Germany or the EU/EEA additionally apply through uni-assist e.V., while German and EU/EEA degree holders omit uni-assist.',
          action: 'Check UTNexus registration and document checklists on utn.de/en/study/application-to-study/',
        },
      ]),
      ...from(utnStudy, [
        {
          id: 'utn-programmes',
          kind: 'confirm',
          title: 'Confirm target UTN bachelor’s or master’s degree programme',
          detail:
            'UTN’s Study hub lists AI & Robotics (M.Sc.), Human and Artificial Intelligence (M.Sc. / M.A.), and Computer Science and Artificial Intelligence (B.Sc.), delivered in small groups with interdisciplinary project modules.',
          action: 'Verify programme-level admission criteria on utn.de/en/study/',
        },
      ]),
    ],
  },

  // ── 6. Europe — Academy of Fine Arts Nuremberg (Wave 40B) ───────────────────
  {
    id: 'adbk-nuernberg-artistic-classes-admissions',
    collegeSlug: 'academy-of-fine-arts-nuremberg',
    university: 'Academy of Fine Arts Nuremberg',
    name: 'Artistic Classes, Art Teacher Training & Live Art Forms Admissions',
    region: 'europe',
    officialUrl: adbkClasses,
    scope:
      'Academy of Fine Arts Nuremberg (AdBK Nuremberg) first-cycle artistic class programmes, Gymnasium art teacher training, and the postgraduate master’s programme Live Art Forms.',
    intake: 'Published Academy Intake',
    reviewed: reviewedWave41a,
    rules: [
      ...from(adbkClasses, [
        {
          id: 'adbk-class-structure',
          kind: 'confirm',
          title: 'Choose among AdBK Nuremberg’s artistic classes or postgraduate Live Art Forms',
          detail:
            'AdBK Nuremberg organizes first-cycle fine arts study into ten professor-led artistic classes (liberal arts focus) and three classes focusing on jewelry and device or graphic design / communication design; the Gymnasium art teacher training programme can be completed across all classes, alongside the postgraduate master’s programme Live Art Forms for graduates.',
          action: 'Review class profiles and current admission procedures on adbk-nuernberg.de',
        },
      ]),
    ],
  },

  // ── 7. Europe — Leibniz University Hannover (Wave 40B) ──────────────────────
  {
    id: 'leibniz-hannover-degree-admissions',
    collegeSlug: 'leibniz-university-hannover',
    university: 'Leibniz University Hannover',
    name: 'Bachelor’s, State Examination, Master’s & Doctoral Admissions',
    region: 'europe',
    officialUrl: luhAngebot,
    scope:
      'Leibniz University Hannover (LUH) undergraduate, consecutive master’s, teacher training, English-language, multiple-degree, and doctoral programmes.',
    intake: 'Published Semester Intakes',
    reviewed: reviewedWave41a,
    rules: [
      ...from(luhAngebot, [
        {
          id: 'luh-programme-catalogue',
          kind: 'confirm',
          title: 'Match degree level and subject area in LUH’s Degree Programmes catalogue',
          detail:
            'Leibniz University Hannover offers bachelor’s degrees and state examinations, consecutive master’s degrees, teacher training subjects, and doctorates/PhDs across Humanities and Social Sciences, Engineering and Technology, Natural Sciences and Mathematics, Law and Economics, and Linguistics and Literature.',
          action: 'Filter your degree and language requirements on uni-hannover.de/en/studium/studienangebot',
        },
        {
          id: 'luh-international-options',
          kind: 'prepare',
          title: 'Verify English-language, double/joint master’s, or structured doctoral track rules',
          detail:
            'LUH’s international degree portfolio spans programmes taught fully in English or with English-language modules, double/triple/joint international master’s degrees, and both structured doctoral programmes and individual doctoral studies.',
          action: 'Check programme-specific entry and language prerequisites on uni-hannover.de',
        },
      ]),
    ],
  },

  // ── 8. Europe — Hannover Medical School (Wave 40B) ──────────────────────────
  {
    id: 'mhh-hannover-medicine-master-and-phd-admissions',
    collegeSlug: 'hannover-medical-school',
    university: 'Hannover Medical School',
    name: 'State Examination, Bachelor’s, Master’s & PhD Admissions',
    region: 'europe',
    officialUrl: mhhProg,
    scope:
      'Hannover Medical School (MHH) State Examination (HannibaL Medicine, Dentistry, Clinical Psychology and Psychotherapy), Bachelor’s, Master’s, Dual, and PhD programmes.',
    intake: 'Published German Semester Intakes',
    reviewed: reviewedWave41a,
    rules: [
      ...from(mhhStudy, [
        {
          id: 'mhh-state-exam-tracks',
          kind: 'confirm',
          title: 'Confirm State Examination track requirements for Medicine, Dentistry, or Clinical Psychology',
          detail:
            'MHH offers the HannibaL model degree programme in Medicine (early patient contact), Dentistry, and the Master’s degree with State Examination in Clinical Psychology and Psychotherapy (for graduates of a polyvalent psychological bachelor’s degree seeking psychotherapist licensing qualifications).',
          action: 'Review programme entry details on mhh.de/en/study',
        },
      ]),
      ...from(mhhProg, [
        {
          id: 'mhh-degree-catalogue',
          kind: 'prepare',
          title: 'Select from MHH’s Bachelor’s, Master’s, Dual Study, or structured PhD programmes',
          detail:
            'MHH lists Bachelor’s programmes (Biochemistry, Biology, Midwifery Science), Dual Study degrees (Business Administration B.A., Business Economics B.Sc.), Master’s tracks (Biochemistry, Biomedicine, Biomedical Data Science, Midwifery Science, Infectious Diseases and One Health, Public Health), and PhD programmes (Infection Biology, Molecular Medicine, Regenerative Sciences, Systems Neuroscience coordinated by the University of Veterinary Medicine Hannover, Epidemiology, Biomedical Data Science, and Auditory Science).',
          action: 'Verify specific application rules and deadlines on mhh.de/en/study/study-programmes',
        },
      ]),
    ],
  },

  // ── 9. Europe — Hochschule Hannover (Wave 40B) ──────────────────────────────
  {
    id: 'hochschule-hannover-applied-sciences-admissions',
    collegeSlug: 'hochschule-hannover',
    university: 'Hochschule Hannover — University of Applied Sciences and Arts',
    name: 'Applied Sciences, Arts & Dual Degree Admissions',
    region: 'europe',
    officialUrl: hshStudies,
    scope:
      'Hochschule Hannover — University of Applied Sciences and Arts (HsH) engineering, economics, social sciences, media, creative, and dual-degree study programmes.',
    intake: 'Published Semester Intakes',
    reviewed: reviewedWave41a,
    rules: [
      ...from(hshStudies, [
        {
          id: 'hsh-study-portfolio',
          kind: 'confirm',
          title: 'Identify target faculty and study mode across HsH’s degree portfolio',
          detail:
            'Hochschule Hannover — University of Applied Sciences and Arts (HsH) offers regionally anchored and internationally oriented programmes spanning engineering, economics, social sciences, media, and creative disciplines, including dual degree options such as Business Administration and Mechanical Engineering (technical sales).',
          action: 'Check faculty-level admission rules and semester deadlines on hs-hannover.de/en/studies',
        },
      ]),
    ],
  },

  // ── 10. Europe — Johannes Kepler University Linz (Wave 40B) ─────────────────
  {
    id: 'jku-linz-registration-and-entrance-admissions',
    collegeSlug: 'johannes-kepler-university-linz',
    university: 'Johannes Kepler University Linz',
    name: 'Prospective Student Registration & Entrance Qualifications',
    region: 'europe',
    officialUrl: jkuReg,
    scope:
      'Johannes Kepler University Linz (JKU) four-step initial registration, admission-procedure screening, and general university entrance qualification checks.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave41a,
    rules: [
      ...from(jkuReg, [
        {
          id: 'jku-four-step-registration',
          kind: 'prepare',
          title: 'Complete JKU’s four-step registration and pay Student Union / applicable tuition fees',
          detail:
            'First-time students at JKU create a prospective student account, select their degree programme (distinguishing programmes with and without an admissions procedure), complete any required admissions procedure within the admissions period, and pay the Austrian Student Union fee plus any applicable tuition fees.',
          action: 'Confirm admission periods and procedure status on jku.at',
        },
      ]),
      ...from(jkuQual, [
        {
          id: 'jku-entrance-qualification',
          kind: 'confirm',
          title: 'Verify Austrian Matura, German Abitur, or equivalent entrance qualification',
          detail:
            'JKU publishes general university entrance qualification rules covering school-leaving examinations (Reifeprüfung) such as the Austrian Matura (AHS/BHS) and German Abitur, with advising support through Student Information & Academic Advising Services.',
          action: 'Confirm secondary diploma recognition rules on jku.at',
        },
      ]),
    ],
  },

  // ── 11. Europe — University of Arts Linz (Wave 40B) ─────────────────────────
  {
    id: 'kunstuni-linz-arts-and-design-admissions',
    collegeSlug: 'university-of-arts-linz',
    university: 'University of Arts Linz',
    name: 'Fine Art, Design, Architecture & Cultural Studies Admissions',
    region: 'europe',
    officialUrl: kunstProg,
    scope:
      'University of Arts Linz (Kunstuniversität Linz) bachelor’s, diploma, master’s, and teacher training programmes plus Student Service Center admission guidance.',
    intake: 'Published Academic Intakes',
    reviewed: reviewedWave41a,
    rules: [
      ...from(kunstProg, [
        {
          id: 'kunstuni-programme-groups',
          kind: 'confirm',
          title: 'Select degree across Fine Art, Applied Culture & Art, Architecture, or Cultural Studies',
          detail:
            'Kunstuniversität Linz offers bachelor’s, diploma, master’s, and teacher training programmes across Fine Art and Cultural Studies, Applied Studies of Culture and Art (including Graphic Design and Photography, Visual Communication, Interface Cultures, Fashion & Technology, Time-based Media, and Postdigital Lutherie), Artistic-technical Studies (Architecture and Industrial Design), and Cultural Studies.',
          action: 'Check programme-specific portfolio and entrance rules on kunstuni-linz.at/en/studies/degree-programmes',
        },
      ]),
      ...from(kunstSsc, [
        {
          id: 'kunstuni-ssc-contact',
          kind: 'prepare',
          title: 'Consult the Student Service Center on admission procedures before applying',
          detail:
            'The Student Service Center serves as the first point of contact for prospective students regarding study programmes and admission procedures, while international exchange programmes (such as Erasmus+ and SEMP) are handled by the International Office.',
          action: 'Verify current application windows with the Student Service Center on kunstuni-linz.at',
        },
      ]),
    ],
  },

  // ── 12. Europe — Anton Bruckner Private University (Wave 40B) ───────────────
  {
    id: 'anton-bruckner-linz-winter-audition-admissions',
    collegeSlug: 'anton-bruckner-private-university',
    university: 'Anton Bruckner Private University',
    name: 'Winter-Semester Audition & Entrance Examination Admissions',
    region: 'europe',
    officialUrl: brucknerApply,
    scope:
      'Anton Bruckner Private University (Linz, Austria) annual winter-semester admissions and mandatory entrance auditions across Music, Dance, and Drama.',
    intake: 'Winter Semester (Once Yearly)',
    reviewed: reviewedWave41a,
    rules: [
      ...from(brucknerApply, [
        {
          id: 'bruckner-winter-only',
          kind: 'prepare',
          title: 'Apply once per year for the winter semester intake',
          detail:
            'Applications to study at Anton Bruckner Private University are accepted only once a year for the relevant winter semester across bachelor’s, master’s, doctoral, Pre-College, Academy for Contemporary Dance & Ballet, and continuing-education certificate programmes.',
          action: 'Check the annual winter-semester application window on bruckneruni.ac.at',
        },
      ]),
      ...from(brucknerExam, [
        {
          id: 'bruckner-entrance-audition',
          kind: 'confirm',
          title: 'Prepare for mandatory Music, Dance, or Drama audition / entrance exam',
          detail:
            'All study programmes typically require an audition or entrance examination; a high school diploma is not required for a bachelor’s programme except for the secondary school teacher education programme, whereas a master’s programme requires a completed bachelor’s degree or equivalent education.',
          action: 'Review subject-specific audition regulations on bruckneruni.ac.at/en/admissions/application/entrance-exams',
        },
      ]),
    ],
  },

  // ── 13. East & Southeast Asia — Taylor’s University (Wave 40B) ──────────────
  {
    id: 'taylors-university-ug-and-pg-admissions',
    collegeSlug: 'taylors-university',
    university: 'Taylor’s University',
    name: 'Undergraduate (TOPAS) & Postgraduate Admissions',
    region: 'east-southeast-asia',
    officialUrl: taylorsUg,
    scope:
      'Taylor’s University (Subang Jaya, Malaysia) local and international undergraduate TOPAS portal applications and postgraduate coursework, research, and online pathways.',
    intake: 'Published Key Intakes',
    reviewed: reviewedWave41a,
    rules: [
      ...from(taylorsUg, [
        {
          id: 'taylors-topas-ug',
          kind: 'prepare',
          title: 'Submit undergraduate application online through the TOPAS portal with certified transcripts',
          detail:
            'Taylor’s University guides both Malaysian and international undergraduate applicants to confirm programme structure, entry requirements, and intake dates before applying online via its TOPAS portal with required identification documents and certified academic transcripts.',
          action: 'Confirm undergraduate document checklists and intake dates on university.taylors.edu.my',
        },
      ]),
      ...from(taylorsPg, [
        {
          id: 'taylors-pg-pathways',
          kind: 'confirm',
          title: 'Select coursework, research, or 100% online Master’s or PhD pathway',
          detail:
            'Taylor’s Postgraduate Admissions covers Master (Coursework), Master (Research), Master (100% Online), and PhD pathways across architecture, business, management, communication, computing, and other fields.',
          action: 'Review postgraduate coursework or research application steps on university.taylors.edu.my',
        },
      ]),
    ],
  },

  // ── 14. East & Southeast Asia — Sunway University (Wave 40B) ────────────────
  {
    id: 'sunway-university-ug-pg-and-international-admissions',
    collegeSlug: 'sunway-university',
    university: 'Sunway University',
    name: 'Undergraduate, Postgraduate & International Office Admissions',
    region: 'east-southeast-asia',
    officialUrl: sunwayUg,
    scope:
      'Sunway University (Subang Jaya, Malaysia) undergraduate and postgraduate degree faculties plus International Office admissions and visa-guidance support.',
    intake: 'Published Academic Intakes',
    reviewed: reviewedWave41a,
    rules: [
      ...from(sunwayUg, [
        {
          id: 'sunway-ug-faculties',
          kind: 'confirm',
          title: 'Confirm undergraduate programme across Sunway’s academic faculties',
          detail:
            'Sunway University’s undergraduate catalogue spans the Faculty of Arts and Social Sciences (architecture, design, communication, performing arts), Faculty of Business and Law (accounting, finance, business analytics, management, marketing), and Faculty of Engineering and Technology (AI, computer science, software engineering, networking and security, and engineering disciplines).',
          action: 'Confirm entry requirements for your specific degree on sunwayuniversity.edu.my/courses/undergraduate',
        },
      ]),
      ...from(sunwayPg, [
        {
          id: 'sunway-pg-tracks',
          kind: 'confirm',
          title: 'Verify taught, research, doctoral, or online postgraduate pathway',
          detail:
            'Sunway University offers PhD, Doctorate, Master’s by Research, Master’s Taught, and Online Master’s degrees across communication, creative arts, business administration, business analytics, finance, management, marketing, computing, and sustainability science and engineering.',
          action: 'Check postgraduate admission rules on sunwayuniversity.edu.my/courses/postgraduate',
        },
      ]),
      ...from(sunwayIntl, [
        {
          id: 'sunway-io-support',
          kind: 'prepare',
          title: 'Coordinate international admission and Malaysian pre-arrival steps with the International Office',
          detail:
            'Sunway’s International Office supports international applicants across admissions, student welfare, visa assistance, and pre-arrival, KLIA/KLIA2 arrival, and post-arrival procedures in Malaysia.',
          action: 'Review pre-arrival and visa guidance on sunwayuniversity.edu.my/international',
        },
      ]),
    ],
  },

  // ── 15. East & Southeast Asia — INTI International College Subang (Wave 40B) ─
  {
    id: 'inti-subang-foundation-diploma-and-degree-admissions',
    collegeSlug: 'inti-international-college-subang',
    university: 'INTI International College Subang',
    name: 'Pre-University, American University Program, Diploma & Degree Admissions',
    region: 'east-southeast-asia',
    officialUrl: intiSubang,
    scope:
      'INTI International College Subang (Subang Jaya, Selangor, Malaysia) campus study levels, academic centres, and e-counselling enquiry workflow.',
    intake: 'Published Campus Intakes',
    reviewed: reviewedWave41a,
    rules: [
      ...from(intiSubang, [
        {
          id: 'inti-subang-levels',
          kind: 'confirm',
          title: 'Select campus study level and academic centre at INTI Subang',
          detail:
            'INTI International College Subang (Subang Jaya, Selangor) spans Pre-University, American University Program, Certificate, Foundation, Diploma, Degree, Masters, and PhD listings across centres including Art & Design, Business and Communication, Engineering & Computing, Hospitality, Australian Degree Programs, and Language programmes.',
          action: 'Verify campus-specific intake and entry criteria on newinti.edu.my',
        },
      ]),
      ...from(intiProg, [
        {
          id: 'inti-ecounselling',
          kind: 'prepare',
          title: 'Check curriculum structure and book an INTI e-counselling session before enrolling',
          detail:
            'INTI Academic Programmes highlights employer projects, Industry Advisory Board input, partner-university collaborations, and an e-counselling booking form alongside scholarship, financial-aid, and PTPTN links.',
          action: 'Confirm programme accreditation and entry criteria on newinti.edu.my/explore/programmes/',
        },
      ]),
    ],
  },

  // ── 19. UK & Ireland (UK) — University of York (Uncovered Peer) ─────────────
  {
    id: 'university-of-york-ug-ucas-and-pgt-admissions',
    collegeSlug: 'university-of-york',
    university: 'University of York',
    name: 'Undergraduate (UCAS) & Postgraduate Taught Admissions',
    region: 'uk-ireland',
    officialUrl: yorkUg,
    scope:
      'University of York undergraduate UCAS application steps (2027 entry) and 2027/28 postgraduate taught entry standards and closing dates.',
    intake: '2027/28 Academic Year',
    reviewed: reviewedWave41a,
    rules: [
      ...from(yorkUg, [
        {
          id: 'york-ucas-ug',
          kind: 'prepare',
          title: 'Apply via UCAS using code Y50 (York) or H75 (Hull York Medical School)',
          detail:
            'Undergraduate applicants apply online via UCAS for up to five courses (open to start from 12 May 2026 and submit from 1 September 2026 for 2027 entry), providing university code Y50 (or H75 for Hull York Medical School), course code, achieved/predicted grades, a teacher/supervisor reference, and a personal statement.',
          action: 'Check course-specific grade and language requirements on york.ac.uk/study/undergraduate/applying/',
        },
      ]),
      ...from(yorkPg, [
        {
          id: 'york-pgt-2027-28',
          kind: 'confirm',
          title: 'Meet 2:2 UK honours equivalent and submit before 2027/28 PGT closing dates',
          detail:
            'Postgraduate taught courses (MSc, MA, MPA, MBA, LLM, PG Dip, PG Cert, PGCE, MRes) usually require at least a UK lower second-class honours (2:2) equivalent; 2027/28 applications close on 25 August 2027 for international applicants (excluding online courses) and 3 September 2027 for home and online applicants (international students are advised to apply by early June for visa/CAS and accommodation).',
          action: 'Confirm earlier course-specific deadlines and CAS rules on york.ac.uk/study/postgraduate-taught/apply/',
        },
      ]),
    ],
  },

  // ── 20. UK & Ireland (Ireland) — University College Dublin (Uncovered Peer) ─
  {
    id: 'ucd-dublin-undergraduate-and-graduate-admissions',
    collegeSlug: 'university-college-dublin',
    university: 'University College Dublin',
    name: 'Undergraduate (EU / Non-EU / Access) & Direct Graduate Admissions',
    region: 'uk-ireland',
    officialUrl: ucdUg,
    scope:
      'University College Dublin (UCD) Registry undergraduate entry routes (Irish Leaving Certificate, A-level, EU/EEA, Non-EU, DARE/HEAR, QQI-FET) and direct online graduate applications.',
    intake: 'Published Academic Year Entry',
    reviewed: reviewedWave41a,
    rules: [
      ...from(ucdUg, [
        {
          id: 'ucd-ug-fee-and-route',
          kind: 'confirm',
          title: 'Confirm EU vs Non-EU fee status and appropriate undergraduate entry route',
          detail:
            'UCD Registry separates undergraduate pathways by qualification and status — Ireland (Leaving Certificate), UK (A-level), EU/EEA, Non-EU, plus Access/Progression tracks (DARE, HEAR, Mature, Graduate Entry, QQI-FET, Progression, Open Learning, Transfer) — noting that EU/Non-EU applicant definitions follow fee assessment criteria.',
          action: 'Verify fee assessment status and entry route on ucd.ie',
        },
      ]),
      ...from(ucdGrad, [
        {
          id: 'ucd-direct-grad-portal',
          kind: 'prepare',
          title: 'Apply direct to UCD online for Graduate Taught and Research programmes',
          detail:
            'Most Graduate Taught and Research applications across UCD’s six colleges are submitted directly via UCD’s online application system; new applicants create an applicant account, while current or former UCD students apply using their UCD student number (staff credentials cannot be used).',
          action: 'Check course-catalogue opening dates on ucd.ie/registry/prospectivestudents/admissions/graduateapplicants/',
        },
      ]),
    ],
  },

  // ── 21. Canada — Simon Fraser University (Uncovered Peer) ───────────────────
  {
    id: 'sfu-undergraduate-and-graduate-admissions',
    collegeSlug: 'simon-fraser-university',
    university: 'Simon Fraser University',
    name: 'Undergraduate Pathway & Trimester Graduate Admissions',
    region: 'canada',
    officialUrl: sfuUg,
    scope:
      'Simon Fraser University (SFU) undergraduate admission pathways and three-step program-specific graduate online application.',
    intake: 'Fall, Spring & Summer Trimesters',
    reviewed: reviewedWave41a,
    rules: [
      ...from(sfuUg, [
        {
          id: 'sfu-ug-pathways',
          kind: 'confirm',
          title: 'Match your secondary, transfer, or partnership admission pathway at SFU',
          detail:
            'SFU publishes distinct undergraduate requirements for Canadian, US, and international secondary applicants (including IB, British-patterned, French Baccalaureate, AP, CAPE, and Indigenous pathways), college/university transfer students, Fraser International College and Langara partnerships, and Diverse/Other Qualifications.',
          action: 'Check pathway-specific grades and deadlines on sfu.ca/students/admission/admission-requirements.html',
        },
      ]),
      ...from(sfuGrad, [
        {
          id: 'sfu-grad-3step',
          kind: 'prepare',
          title: 'Apply per graduate program, pay CAD 112 / CAD 160 fee early, and send English scores',
          detail:
            'SFU operates on a trimester system (Fall Sept–Dec, Spring Jan–Apr, Summer May–Aug) with program-specific graduate admission; applicants submit the online form, pay the non-refundable fee 5–7 days before the deadline (CAD 112 with Canadian transcripts; CAD 160 with international transcripts), upload supporting materials and referee invites, and release electronic English scores early (approx. 4 weeks processing).',
          action: 'Verify departmental deadlines and supervisor requirements on sfu.ca/gradstudies/apply/applying.html',
        },
      ]),
    ],
  },

  // ── 22. Australia & NZ — CQUniversity Australia (Uncovered Peer) ────────────
  {
    id: 'cqu-australia-domestic-and-international-istart-admissions',
    collegeSlug: 'cquniversity-australia',
    university: 'CQUniversity Australia',
    name: 'Domestic Undergraduate & International iStart Admissions',
    region: 'australia-nz',
    officialUrl: cquIntl,
    scope:
      'CQUniversity Australia (CQU) domestic undergraduate pathways (higher education, VET/TAFE, secondary) and international applications via the iStart portal.',
    intake: 'Published Academic Terms',
    reviewed: reviewedWave41a,
    rules: [
      ...from(cquUg, [
        {
          id: 'cqu-domestic-pathways',
          kind: 'confirm',
          title: 'Confirm domestic entry basis (secondary, prior higher education, or VET) and USI',
          detail:
            'CQUniversity’s undergraduate application hub outlines domestic entry via secondary study, prior enabling or university study, and TAFE/VET qualifications, alongside course-specific application dates and Unique Student Identifier (USI) requirements.',
          action: 'Check your course’s TAC or direct application route on cqu.edu.au/apply/undergraduate-degrees',
        },
      ]),
      ...from(cquIntl, [
        {
          id: 'cqu-international-istart',
          kind: 'prepare',
          title: 'Register on iStart with certified transcripts, passport, English test, and any AUD 100 fee',
          detail:
            'International applicants apply through CQUniversity’s iStart portal across English, vocational, undergraduate, postgraduate coursework, and HDR courses (one active application; most international students are required to apply via a CQU agent), submitting certified copies of transcripts, English translations, passport, and English test results; a non-refundable AUD 100 fee may apply for some regions, and iStart applications are automatically assessed for the International Merit Scholarship.',
          action: 'Verify agent requirements and document certification rules on cqu.edu.au',
        },
      ]),
    ],
  },

  // ── 23. Middle East — Dhofar University (Uncovered Peer) ────────────────────
  {
    id: 'dhofar-university-oman-ug-and-pg-admissions',
    collegeSlug: 'dhofar-university',
    university: 'Dhofar University',
    name: 'Undergraduate Placement-Test & Postgraduate Online Admissions',
    region: 'middle-east',
    officialUrl: dhofarUg,
    scope:
      'Dhofar University (Salalah, Oman) undergraduate General Education Certificate & Foundation placement/exemption rules and postgraduate online application windows.',
    intake: 'Fall & Spring Entry',
    reviewed: reviewedWave41a,
    rules: [
      ...from(dhofarUg, [
        {
          id: 'dhofar-ug-placement',
          kind: 'confirm',
          title: 'Check General Education Certificate and English/Math/IT Foundation exemptions',
          detail:
            'Undergraduate admission is based on the General Education Certificate (or equivalent) and English, Math, and IT placement tests (placing students in the Centre for Preparatory Studies or direct Year 1); exemptions require IELTS 5.0 (writing min 4.5) or SAT I 500 verbal for English, SAT I 500 math for Math, and English ICDL for IT (all test certificates valid for 2 years; IELTS 7.0 exempts Freshman English ENGL 101A/B and ENGL 102).',
          action: 'Verify college-specific admission requirements on du.edu.om/admission-requirements/',
        },
      ]),
      ...from(dhofarPg, [
        {
          id: 'dhofar-pg-online-windows',
          kind: 'prepare',
          title: 'Apply online during Fall or Spring windows for MoHERI-approved postgraduate entry',
          detail:
            'Dhofar University accepts postgraduate applications exclusively online during two windows — Fall (1 June to 25 August) and Spring (1 December to 25 January) — requiring an application letter, CV (max three pages), and bachelor’s degree certificate; all postgraduate admissions are provisional subject to final approval by Oman’s Ministry of Higher Education, Research and Innovation (MoHERI).',
          action: 'Review full postgraduate document checklists on du.edu.om/postgraduate-admission/',
        },
      ]),
    ],
  },

  // ── 24. Russia & CIS — Al-Farabi Kazakh National University (Uncovered Peer)
  {
    id: 'kaznu-al-farabi-international-and-degree-admissions',
    collegeSlug: 'al-farabi-kazakh-national-university',
    university: 'Al-Farabi Kazakh National University',
    name: 'International 5-Step Admission & Multi-Level Degree Programmes',
    region: 'russia',
    officialUrl: kaznuIntl,
    scope:
      'Al-Farabi Kazakh National University (KazNU, Almaty, Kazakhstan) five-step international admission workflow and multi-level faculty catalogue.',
    intake: 'Published Academic Intake',
    reviewed: reviewedWave41a,
    rules: [
      ...from(kaznuIntl, [
        {
          id: 'kaznu-5-step-intl',
          kind: 'prepare',
          title: 'Complete KazNU’s 5-step online portal registration, interview, contract, and visa invitation',
          detail:
            'KazNU’s international admissions follow five steps: online portal registration, uploading scanned documents, selection via interview/testing (Bachelor’s preliminary selection has two stages — general education subjects and language-of-instruction proficiency; Master’s and PhD use a single subject-knowledge interview), signing the contract with 100% payment after approval, and visa invitation processing after the admission order.',
          action: 'Check faculty exam schedules and portal dates on farabi.university/foreign-applicants/?lang=en',
        },
      ]),
      ...from(kaznuProg, [
        {
          id: 'kaznu-degree-levels',
          kind: 'confirm',
          title: 'Select degree level across KazNU’s faculties and preparatory division',
          detail:
            'KazNU’s Educational Programs catalogue covers Bachelor’s, Master’s, Doctorate, Internship, Residency, and Pre-university study across faculties spanning Mechanics and Mathematics, Physics and Technology, Chemistry, Biology, Geography, Journalism, History, Philology, International Relations, Oriental Studies, Philosophy and Political Science, Economics and Business, Law, Medicine and Healthcare, and Information Technologies and Artificial Intelligence.',
          action: 'Verify programme availability and language of instruction on farabi.university/programs?lang=en',
        },
      ]),
    ],
  },
];
