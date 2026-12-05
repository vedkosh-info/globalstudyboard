import type { Guide } from '@/lib/guides';

const BAHRAIN_EVISA_URL = 'https://www.evisa.gov.bh/';
const OMAN_HEAC_URL = 'https://www.heac.gov.om/';
const OMAN_ROP_URL = 'https://www.rop.gov.om/english/';
const JORDAN_GOV_URL = 'https://jordan.gov.jo/Default/En';
const SAUDI_MOE_URL = 'https://www.moe.gov.sa/en';

export const MIDDLE_EAST_WAVE3B_GUIDES: Guide[] = [
  {
    slug: 'effat-university-jeddah-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Effat University (Jeddah) Admission Guide: 4 Colleges & Visas',
    descriptionEn:
      'Applying to Effat University in Jeddah (established 1999): Effat Colleges of Engineering, Business, Architecture & Design, and Humanities, placement tests, and Saudi visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Location & establishment', value: 'Jeddah, Saudi Arabia (founded 1999)' },
      { label: 'Academic structure', value: 'Engineering (incl. Computer Science), Business, Architecture & Design, Humanities' },
      { label: 'Degree levels', value: 'Bachelor’s, master’s, and doctoral programmes (English-taught)' },
      { label: 'Application route', value: 'Direct online portal via Effat University Admissions' },
    ],
    sections: [
      {
        headingEn: 'Jeddah campus structure across Engineering, Business, Design & Humanities',
        bodyEn:
          'Founded in 1999 in coastal Jeddah, Effat University is a private research institution delivering English-medium bachelor’s, master’s, and PhD education across four dedicated colleges: Effat College of Engineering (housing Computer Science alongside engineering disciplines), Effat College of Business, Effat College of Architecture and Design, and Effat College of Humanities.\n\nUndergraduate, master’s, and doctoral candidates lodge applications directly through Effat University’s electronic enrollment portal rather than a centralized municipal clearinghouse.',
        bullets: [
          'Effat College of Engineering (including Computer Science)',
          'Effat College of Business',
          'Effat College of Architecture and Design',
          'Effat College of Humanities',
        ],
        sourceUrls: [
          'https://www.effatuniversity.edu.sa/English/About/Pages/default.aspx',
          'https://www.effatuniversity.edu.sa/English/Admissions/Undergraduate/Pages/default.aspx',
          'https://www.effatuniversity.edu.sa/English/Admissions/Pages/default.aspx',
        ],
      },
      {
        headingEn: 'Saudi citizen & resident enrollment, certificates & placement screening',
        audience: 'domestic',
        bodyEn:
          'Applicants schooling inside the Kingdom submit their online dossier directly to Effat University with certified secondary-school records (or accredited bachelor’s and master’s transcripts for postgraduate entry) and sit Effat University Placement Tests where required for major readiness.',
        sourceUrls: [
          'https://www.effatuniversity.edu.sa/English/Admissions/Undergraduate/Pages/default.aspx',
          'https://www.effatuniversity.edu.sa/English/Admissions/Pages/default.aspx',
        ],
      },
      {
        headingEn: 'Overseas credential authentication, placement evaluations & Saudi visas',
        audience: 'international',
        bodyEn:
          'Candidates applying from outside Saudi Arabia file online through Effat’s admissions portal, present foreign diplomas for Saudi Ministry of Education equivalency recognition, complete required Effat University Placement Tests, and follow Effat’s overseas student visa sponsorship workflow once offered a seat.\n\nRules change frequently — verify current college prerequisites, placement schedules, certificate equivalency steps, and Saudi educational visa procedures on effatuniversity.edu.sa and moe.gov.sa before acting.',
        sourceUrls: [
          'https://www.effatuniversity.edu.sa/English/Admissions/Pages/default.aspx',
          SAUDI_MOE_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which four colleges award degrees at Effat University in Jeddah?',
        answerEn:
          'Degrees are organized under Effat College of Engineering (including Computer Science), Effat College of Business, Effat College of Architecture and Design, and Effat College of Humanities.',
        sourceUrls: [
          'https://www.effatuniversity.edu.sa/English/Admissions/Undergraduate/Pages/default.aspx',
        ],
      },
      {
        questionEn: 'What entrance assessments apply to Effat University applicants?',
        answerEn:
          'Effat administers Effat University Placement Tests alongside academic transcript review across its direct online admissions workflow.',
        sourceUrls: ['https://www.effatuniversity.edu.sa/English/Admissions/Pages/default.aspx'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['effat-university', 'dar-al-hekma-university', 'alfaisal-university'],
    relatedGuideSlugs: [
      'alfaisal-university-admission-guide',
      'how-to-apply-to-universities-in-saudi-arabia',
      'saudi-arabia-student-visa-guide',
    ],
    sources: [
      { label: 'About Effat University (Founded 1999)', url: 'https://www.effatuniversity.edu.sa/English/About/Pages/default.aspx' },
      { label: 'Undergraduate Colleges & Degrees — Effat University', url: 'https://www.effatuniversity.edu.sa/English/Admissions/Undergraduate/Pages/default.aspx' },
      { label: 'Admissions and Enrollment Process — Effat University', url: 'https://www.effatuniversity.edu.sa/English/Admissions/Pages/default.aspx' },
      { label: 'Ministry of Education — Kingdom of Saudi Arabia', url: SAUDI_MOE_URL },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Effat University Jeddah admission', 'Effat College of Engineering Business Architecture', 'study in Jeddah Saudi Arabia'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'saudi-higher-education-system-and-recognition'],
  },
  {
    slug: 'dhofar-university-oman-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Dhofar University (Salalah) Admission Guide: 5 Colleges & MD',
    descriptionEn:
      'Studying at Dhofar University in Salalah, Oman (founded 2004): Medicine, Law, Engineering, Commerce & Applied Sciences, IELTS/SAT placement waivers, and ROP visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & founding', value: 'Salalah, Oman (established 2004)' },
      { label: 'Colleges', value: 'Engineering; Commerce & Business Administration; Arts & Applied Sciences; Law; Medicine' },
      { label: 'Instruction languages', value: 'English official medium, except Arabic-taught Law and Arabic Literature' },
      { label: 'Placement waivers', value: 'DU English, Math & IT tests, or undergraduate waiver via IELTS Academic / SAT' },
    ],
    sections: [
      {
        headingEn: 'Salalah campus across Medicine, Law, Engineering, Commerce & Sciences',
        bodyEn:
          'Founded in 2004 in Salalah in southern Oman, Dhofar University operates five academic colleges: the College of Engineering, College of Commerce and Business Administration, College of Arts and Applied Sciences, College of Law, and College of Medicine — spanning bachelor’s, master’s, and professional medical qualifications.\n\nEnglish serves as Dhofar University’s official teaching language across degree tracks, with the explicit exception of Arabic-medium programmes in Law and Arabic Literature.',
        sourceUrls: [
          'https://www.du.edu.om/international-students/',
          'https://www.du.edu.om/programs-and-degrees-offered/',
        ],
      },
      {
        headingEn: 'Omani General Education Certificate, DU placement tests & SAT/IELTS waivers',
        audience: 'domestic',
        bodyEn:
          'Omani school-leavers holding the General Education Certificate (or an approved equivalent) apply either through Oman’s Higher Education Admission Centre (`heac.gov.om`) or directly to Dhofar University. Entrants sit on-campus DU English, Math, and IT placement tests for foundation placement unless claiming exemption with qualifying IELTS Academic or SAT scores.\n\nApplicants to the Department of Postgraduate Studies submit recognized bachelor’s transcripts alongside an IELTS certificate (or approved equivalent) for English-taught master’s tracks.',
        sourceUrls: [
          'https://www.du.edu.om/admission-requirements/',
          'https://www.du.edu.om/postgraduate-admission/',
          OMAN_HEAC_URL,
        ],
      },
      {
        headingEn: 'Non-Omani certificate attestation, postgraduate files & Salalah visas',
        audience: 'international',
        bodyEn:
          'Non-Omani applicants submit authenticated secondary-school or bachelor’s credentials with Omani equivalency paperwork, plus a CV for master’s entry, and fulfill English readiness for English-medium majors via IELTS Academic, TOEFL iBT, or Dhofar University’s placement evaluation.\n\nOnce admitted, non-resident students process Omani study visas with university sponsorship under Royal Oman Police rules. Rules change frequently — confirm current placement-exemption scores, equivalency steps, and visa rules on du.edu.om and rop.gov.om before acting.',
        sourceUrls: [
          'https://www.du.edu.om/international-students/',
          'https://www.du.edu.om/postgraduate-admission/',
          OMAN_ROP_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which subjects at Dhofar University are taught in Arabic instead of English?',
        answerEn:
          'While English is the official instructional language across Dhofar University, Law and Arabic Literature programmes are delivered in Arabic.',
        sourceUrls: ['https://www.du.edu.om/international-students/'],
      },
      {
        questionEn: 'How do incoming freshmen bypass Dhofar University’s foundation placement exams?',
        answerEn:
          'Undergraduates who present qualifying IELTS Academic or SAT scores under DU’s admission policy can waive the corresponding DU English or Mathematics placement components.',
        sourceUrls: ['https://www.du.edu.om/admission-requirements/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat'],
    relatedCollegeSlugs: ['dhofar-university', 'sohar-university', 'university-of-technology-and-applied-sciences'],
    relatedGuideSlugs: [
      'sohar-university-admission-guide',
      'how-to-apply-to-universities-in-oman',
      'oman-bahrain-and-kuwait-student-visa-guide',
    ],
    sources: [
      { label: 'International Students Overview (Established 2004; Medium of Instruction) — Dhofar University', url: 'https://www.du.edu.om/international-students/' },
      { label: 'Programs and Degrees Offered — Dhofar University', url: 'https://www.du.edu.om/programs-and-degrees-offered/' },
      { label: 'Undergraduate Admission & Placement Exemptions — Dhofar University', url: 'https://www.du.edu.om/admission-requirements/' },
      { label: 'Postgraduate Admission Requirements — Dhofar University', url: 'https://www.du.edu.om/postgraduate-admission/' },
      { label: 'Higher Education Admission Centre (HEAC) — Oman', url: OMAN_HEAC_URL },
      { label: 'Royal Oman Police — Official English Portal', url: OMAN_ROP_URL },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Dhofar University Salalah admission', 'Dhofar University Oman Medicine Law', 'DU Oman IELTS SAT waiver'],
    tags: ['middle-east-admissions', 'middle-east-universities'],
  },
  {
    slug: 'american-university-of-kuwait-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'American University of Kuwait (AUK) Salmiya Admission Guide',
    descriptionEn:
      'Undergraduate admission to the American University of Kuwait (AUK) in Salmiya (est. 2003): Dartmouth partnership, ACCUPLACER vs SAT/ACT/IELTS/TOEFL waivers, and entry.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Salmiya, Kuwait (established 2003; Dartmouth College partnership)' },
      { label: 'Colleges', value: 'Engineering & Applied Sciences; Business & Economics; Arts & Sciences' },
      { label: 'Degree focus', value: 'English-medium American liberal-arts bachelor’s programmes' },
      { label: 'Testing & waivers', value: 'AUK ACCUPLACER ESL/Math, or waiver via SAT, ACT, IELTS Academic, or TOEFL iBT' },
    ],
    sections: [
      {
        headingEn: 'Salmiya liberal-arts campus & Dartmouth institutional collaboration',
        bodyEn:
          'Founded in 2003 in Salmiya and linked through an institutional partnership with Dartmouth College, the American University of Kuwait (AUK) is an English-taught undergraduate liberal-arts college organized into the College of Engineering and Applied Sciences, the College of Business and Economics, and the College of Arts & Sciences.\n\nFirst-year and transfer candidates submit applications directly online through AUK’s admissions portal.',
        sourceUrls: [
          'https://www.auk.edu.kw/who-we-are/about-auk',
          'https://www.auk.edu.kw/who-we-are/auk-dartmouth-college',
          'https://www.auk.edu.kw/academics/colleges',
        ],
      },
      {
        headingEn: 'Kuwait secondary equivalency & ACCUPLACER ESL / Math testing',
        audience: 'domestic',
        bodyEn:
          'Applicants from Kuwaiti government and private high schools apply directly to AUK with secondary equivalency paperwork and take AUK’s ACCUPLACER ESL English test plus major-specific Mathematics placement testing — unless exempted by submitting qualifying SAT, ACT, IELTS Academic, or TOEFL iBT results.',
        sourceUrls: ['https://www.auk.edu.kw/admissions-aid/apply-now'],
      },
      {
        headingEn: 'Foreign-curriculum applicants, standardized waivers & Kuwait entry',
        audience: 'international',
        bodyEn:
          'Non-Kuwaiti and overseas-curriculum school-leavers apply online via AUK’s Apply Now page, obtain Kuwait Ministry of Education equivalency for foreign secondary diplomas, and either sit ACCUPLACER placement assessments or present official SAT, ACT, IELTS Academic, or TOEFL iBT scores meeting AUK waiver thresholds.\n\nRules change frequently — verify current high-school GPA rules, placement waiver cutoffs, and official Kuwait government residency and student entry regulations via auk.edu.kw and Kuwaiti authorities before acting.',
        sourceUrls: ['https://www.auk.edu.kw/admissions-aid/apply-now'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does AUK in Salmiya award postgraduate degrees?',
        answerEn:
          'AUK is a bachelor’s-level liberal-arts institution teaching across its Colleges of Engineering and Applied Sciences, Business and Economics, and Arts & Sciences.',
        sourceUrls: [
          'https://www.auk.edu.kw/who-we-are/about-auk',
          'https://www.auk.edu.kw/academics/colleges',
        ],
      },
      {
        questionEn: 'Which standardized exams waive AUK’s ACCUPLACER placement tests?',
        answerEn:
          'Approved scores on IELTS Academic, TOEFL iBT, SAT, or ACT can exempt incoming students from AUK’s ACCUPLACER ESL or Mathematics placement tests.',
        sourceUrls: ['https://www.auk.edu.kw/admissions-aid/apply-now'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat', 'act'],
    relatedCollegeSlugs: ['american-university-of-kuwait', 'american-university-of-the-middle-east', 'kuwait-college-of-science-and-technology'],
    relatedGuideSlugs: [
      'how-to-apply-to-universities-in-kuwait',
      'oman-bahrain-and-kuwait-student-visa-guide',
      'certificate-attestation-and-equivalency-for-the-gulf',
    ],
    sources: [
      { label: 'About AUK (Liberal Arts Institution) — American University of Kuwait', url: 'https://www.auk.edu.kw/who-we-are/about-auk' },
      { label: 'AUK & Dartmouth College Partnership (Established 2003)', url: 'https://www.auk.edu.kw/who-we-are/auk-dartmouth-college' },
      { label: 'Academic Colleges Overview — American University of Kuwait', url: 'https://www.auk.edu.kw/academics/colleges' },
      { label: 'Apply Now & ACCUPLACER / SAT / ACT / IELTS / TOEFL Policy — AUK', url: 'https://www.auk.edu.kw/admissions-aid/apply-now' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['American University of Kuwait admission', 'AUK Salmiya Dartmouth', 'AUK ACCUPLACER waiver'],
    tags: ['middle-east-admissions', 'middle-east-universities'],
  },
  {
    slug: 'american-university-of-the-middle-east-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'American University of the Middle East (AUM) Admission Guide',
    descriptionEn:
      'Applying to AUM in Egaila, Kuwait (est. 2005): Engineering & Technology, Business Administration, Liberal Arts, and the joint AUM–HEC Montréal campus MBA.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & founding', value: 'Egaila, Kuwait (established 2005)' },
      { label: 'Academic units', value: 'College of Engineering & Technology; College of Business Administration; Liberal Arts Dept' },
      { label: 'Postgraduate collaboration', value: 'English-medium MBA delivered jointly with HEC Montréal at Egaila' },
    ],
    sections: [
      {
        headingEn: 'Egaila campus: Engineering, Business & joint HEC Montréal MBA',
        bodyEn:
          'Opened in 2005 in Egaila, the American University of the Middle East (AUM) is a private research university teaching in English across its College of Engineering and Technology and College of Business Administration, supported by its Liberal Arts Department.\n\nAt postgraduate level, AUM hosts an English-taught Master of Business Administration (MBA) delivered jointly on the Egaila campus with HEC Montréal.',
        sourceUrls: [
          'https://www.aum.edu.kw/english/about-aum/overview',
          'https://www.aum.edu.kw/english/academics',
          'https://www.aum.edu.kw/english/admission/graduate-admission',
        ],
      },
      {
        headingEn: 'Kuwait undergraduate portal & AUM admission evaluation',
        audience: 'domestic',
        bodyEn:
          'Domestic secondary-school graduates file online directly via AUM’s Undergraduate Admission portal for Engineering and Technology or Business Administration majors, uploading certified secondary stream records and completing AUM’s admission evaluation. Domestic bachelor’s graduates apply separately through AUM Graduate Admission for the joint AUM–HEC Montréal MBA.',
        sourceUrls: [
          'https://www.aum.edu.kw/english/admission/undergraduate-admission',
          'https://www.aum.edu.kw/english/admission/graduate-admission',
        ],
      },
      {
        headingEn: 'Non-Kuwaiti diploma equivalency, MBA intake & residency verification',
        audience: 'international',
        bodyEn:
          'Applicants holding secondary credentials earned outside Kuwait apply via AUM Undergraduate Admission, confirm equivalency and pre-college English rules with AUM Admissions, and complete required institutional evaluations; international MBA candidates submit bachelor’s transcripts directly via AUM Graduate Admission.\n\nRules change frequently — verify current equivalency paperwork, intake calendars, and official Kuwait government residency regulations via aum.edu.kw and Kuwaiti state portals before acting.',
        sourceUrls: [
          'https://www.aum.edu.kw/english/admission/undergraduate-admission',
          'https://www.aum.edu.kw/english/admission/graduate-admission',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which business school co-delivers the MBA at AUM in Egaila?',
        answerEn:
          'AUM’s on-campus English-medium MBA programme is delivered jointly with HEC Montréal.',
        sourceUrls: ['https://www.aum.edu.kw/english/admission/graduate-admission'],
      },
      {
        questionEn: 'How are undergraduate majors grouped at AUM Kuwait?',
        answerEn:
          'Bachelor’s degrees sit within the College of Engineering and Technology and the College of Business Administration, alongside general education from the Liberal Arts Department.',
        sourceUrls: ['https://www.aum.edu.kw/english/academics'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['american-university-of-the-middle-east', 'american-university-of-kuwait', 'hec-montreal'],
    relatedGuideSlugs: [
      'american-university-of-kuwait-admission-guide',
      'how-to-apply-to-universities-in-kuwait',
      'oman-bahrain-and-kuwait-student-visa-guide',
    ],
    sources: [
      { label: 'About AUM Overview (Established 2005) — AUM Kuwait', url: 'https://www.aum.edu.kw/english/about-aum/overview' },
      { label: 'Colleges and Liberal Arts Department — AUM Kuwait', url: 'https://www.aum.edu.kw/english/academics' },
      { label: 'Undergraduate Admission Portal — AUM Kuwait', url: 'https://www.aum.edu.kw/english/admission/undergraduate-admission' },
      { label: 'Graduate MBA Admission (AUM–HEC Montréal) — AUM Kuwait', url: 'https://www.aum.edu.kw/english/admission/graduate-admission' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['AUM Kuwait admission', 'American University of the Middle East Egaila', 'AUM HEC Montreal MBA'],
    tags: ['middle-east-admissions', 'middle-east-universities'],
  },
  {
    slug: 'al-ahliyya-amman-university-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Al-Ahliyya Amman University (AAU Jordan) Admission Guide',
    descriptionEn:
      'Admission to Al-Ahliyya Amman University (est. 1990): Dentistry, Pharmacy, Engineering, IT, Architecture & Law, 3 placement tests, and graduate TOEFL/IELTS rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Location & founding', value: 'Amman, Jordan (established 1990)' },
      { label: 'Faculties (10)', value: 'Engineering, IT, Architecture & Design, Business, Pharmacy, Dentistry, Nursing, Law, Education, Arts & Sciences' },
      { label: 'Undergraduate testing', value: 'Tawjihi (or equivalent) + AAU Arabic, English & Computer Skills placement exams' },
      { label: 'Master’s English rule', value: 'Valid TOEFL or IELTS certificate, or 6 credit hours of English proficiency courses' },
    ],
    sections: [
      {
        headingEn: 'Ten Amman faculties across clinical health, engineering, design & law',
        bodyEn:
          'Founded in 1990 in Amman, Jordan, Al-Ahliyya Amman University (AAU) is a private research university delivering Arabic- and English-taught bachelor’s, clinical/professional, and master’s degrees across ten academic units: Engineering, Information Technology, Architecture and Design, Business School, Pharmacy, Dentistry, Nursing, Law, Educational Sciences, and Arts and Sciences.\n\nCandidates submit direct online applications to AAU Admissions.',
        sourceUrls: [
          'https://www.ammanu.edu.jo/about-us/',
          'https://www.ammanu.edu.jo/academics/',
          'https://www.ammanu.edu.jo/admission/',
        ],
      },
      {
        headingEn: 'Jordanian Tawjihi entry, three placement exams & Graduate English tracks',
        audience: 'domestic',
        bodyEn:
          'Applicants holding Jordan’s General Secondary School Certificate (Tawjihi) apply directly online with stream grades meeting faculty cutoffs and sit mandatory AAU Placement Tests in Arabic Language Skills, English Language Skills, and Computer Skills.\n\nMaster’s candidates file through the Faculty of Graduate Studies and satisfy its English prerequisite either by presenting a valid TOEFL or IELTS score or by completing six credit hours of designated English proficiency coursework.',
        sourceUrls: [
          'https://www.ammanu.edu.jo/admission/',
          'https://www.ammanu.edu.jo/admission/placement-exams/',
          'https://fgs.ammanu.edu.jo/english-language/',
        ],
      },
      {
        headingEn: 'International equivalency & AAU Visas and Residency Office support',
        audience: 'international',
        bodyEn:
          'Non-Jordanian undergraduate and postgraduate applicants apply online via AAU Admissions, authenticate non-Jordanian school or bachelor’s certificates for Jordanian Ministry equivalency, complete AAU’s placement or graduate TOEFL/IELTS requirements, and process student entry and residency permits through AAU’s dedicated Visas and Residency Office.\n\nRules change frequently — verify current Tawjihi-equivalent minimums, graduate English rules, and Jordanian student residency regulations on ammanu.edu.jo and jordan.gov.jo before acting.',
        sourceUrls: [
          'https://www.ammanu.edu.jo/admission/',
          'https://fgs.ammanu.edu.jo/english-language/',
          JORDAN_GOV_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which three placement assessments do incoming AAU freshmen complete?',
        answerEn:
          'New undergraduates sit AAU placement examinations covering Arabic Language Skills, English Language Skills, and Computer Skills.',
        sourceUrls: ['https://www.ammanu.edu.jo/admission/placement-exams/'],
      },
      {
        questionEn: 'Can master’s students enter AAU without a prior TOEFL or IELTS score?',
        answerEn:
          'Under Faculty of Graduate Studies regulations, master’s entrants either submit a valid TOEFL or IELTS certificate or complete six credit hours of remedial English proficiency courses.',
        sourceUrls: ['https://fgs.ammanu.edu.jo/english-language/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['al-ahliyya-amman-university', 'princess-sumaya-university-for-technology', 'middle-east-university-jordan'],
    relatedGuideSlugs: [
      'princess-sumaya-university-for-technology-admission-guide',
      'hashemite-university-zarqa-admission-guide',
      'certificate-attestation-and-equivalency-for-the-gulf',
    ],
    sources: [
      { label: 'About Al-Ahliyya Amman University (Established 1990)', url: 'https://www.ammanu.edu.jo/about-us/' },
      { label: 'Academic Faculties — Al-Ahliyya Amman University', url: 'https://www.ammanu.edu.jo/academics/' },
      { label: 'Undergraduate & Graduate Admissions and Residency — AAU', url: 'https://www.ammanu.edu.jo/admission/' },
      { label: 'Placement Exams (Arabic, English & Computer Skills) — AAU', url: 'https://www.ammanu.edu.jo/admission/placement-exams/' },
      { label: 'Master’s English Language Requirement (TOEFL / IELTS) — AAU FGS', url: 'https://fgs.ammanu.edu.jo/english-language/' },
      { label: 'Jordan Gate Official e-Government Portal', url: JORDAN_GOV_URL },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Al-Ahliyya Amman University admission', 'AAU Jordan Dentistry Pharmacy', 'AAU placement tests'],
    tags: ['middle-east-admissions', 'middle-east-universities'],
  },
  {
    slug: 'hashemite-university-zarqa-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'The Hashemite University (Zarqa, Jordan) Admission Guide',
    descriptionEn:
      'Public university admissions at The Hashemite University in Zarqa (1991 Royal Decree): Unified Admission vs direct registration, Medicine, Dentistry, IT & PhDs.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Location & charter', value: 'Zarqa, Jordan (1991 Royal Decree; classes began 1995)' },
      { label: 'Health & STEM faculties', value: 'Medicine, Dentistry, Pharmaceutical Sciences, Nursing, Engineering, Prince Al-Hussein IT, Science' },
      { label: 'Graduate scope', value: 'Master’s, higher-specialty, and doctoral (PhD) programmes' },
      { label: 'Platforms', value: 'Unified Admission (Jordanian domestic) / Direct via Admissions & Registration Unit' },
    ],
    sections: [
      {
        headingEn: 'Zarqa state university across Medicine, Dentistry, IT, Engineering & Arts',
        bodyEn:
          'Chartered by Royal Decree in 1991 in Zarqa (with teaching starting in 1995), The Hashemite University is a Jordanian public research institution spanning Medicine, Dentistry, Pharmaceutical Sciences, Nursing, Engineering, the Faculty of Prince Al-Hussein Bin Abdallah II for IT, Science, Business, Educational Sciences and Human Development, and Arts.\n\nDepending on discipline, programmes run in Arabic and English rather than as an exclusively English-medium institution.',
        sourceUrls: [
          'https://hu.edu.jo/en/index.aspx?t=0&typ=36',
          'https://hu.edu.jo/en/UnitCenter/default.aspx?t=0&unitid=40000000',
        ],
      },
      {
        headingEn: 'Jordanian Unified Admission & Faculty of Graduate Studies',
        audience: 'domestic',
        bodyEn:
          'Jordanian Tawjihi school-leavers compete through Jordan’s national Unified Admission portal and complete enrollment steps via Hashemite University’s Admissions and Registration Unit.\n\nApplicants pursuing master’s, higher-specialty, or doctoral (PhD) research degrees apply directly under departmental criteria supervised by the Faculty of Graduate Studies.',
        sourceUrls: [
          'https://hu.edu.jo/en/UnitCenter/default.aspx?t=0&unitid=40000000',
          'https://hu.edu.jo/en/facnew/default.aspx?t=0&unitid=73000000',
          'https://hu.edu.jo/en/facnew/index.aspx?t=0&typ=245&unitid=73000000',
        ],
      },
      {
        headingEn: 'Non-Jordanian secondary/degree equivalency & Zarqa registration',
        audience: 'international',
        bodyEn:
          'International undergraduate candidates verify secondary-certificate equivalency rules directly with the Admissions and Registration Unit, while international master’s and PhD applicants review degree-equivalency and supervisory conditions with the Faculty of Graduate Studies.\n\nRules change frequently — confirm current admission policies, equivalency documentation, and Jordanian student visa and residence formalities on hu.edu.jo and jordan.gov.jo before acting.',
        sourceUrls: [
          'https://hu.edu.jo/en/UnitCenter/default.aspx?t=0&unitid=40000000',
          'https://hu.edu.jo/en/facnew/default.aspx?t=0&unitid=73000000',
          JORDAN_GOV_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which unit handles undergraduate registration at The Hashemite University?',
        answerEn:
          'Jordanian Unified Admission placements and direct international undergraduate registrations are administered by the Admissions and Registration Unit at Zarqa.',
        sourceUrls: ['https://hu.edu.jo/en/UnitCenter/default.aspx?t=0&unitid=40000000'],
      },
      {
        questionEn: 'What postgraduate credentials are overseen by HU’s Faculty of Graduate Studies?',
        answerEn:
          'The Faculty of Graduate Studies administers master’s, higher-specialty, and doctoral (PhD) degree programmes.',
        sourceUrls: [
          'https://hu.edu.jo/en/facnew/default.aspx?t=0&unitid=73000000',
          'https://hu.edu.jo/en/facnew/index.aspx?t=0&typ=245&unitid=73000000',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['hashemite-university', 'princess-sumaya-university-for-technology', 'al-ahliyya-amman-university'],
    relatedGuideSlugs: [
      'princess-sumaya-university-for-technology-admission-guide',
      'al-ahliyya-amman-university-admission-guide',
      'middle-east-university-jordan-admission-guide',
    ],
    sources: [
      { label: 'Establishment of The Hashemite University (1991 Royal Decree)', url: 'https://hu.edu.jo/en/index.aspx?t=0&typ=36' },
      { label: 'Admissions and Registration Unit — The Hashemite University', url: 'https://hu.edu.jo/en/UnitCenter/default.aspx?t=0&unitid=40000000' },
      { label: 'Faculty of Graduate Studies — The Hashemite University', url: 'https://hu.edu.jo/en/facnew/default.aspx?t=0&unitid=73000000' },
      { label: 'Doctoral Degree Programmes — Faculty of Graduate Studies, HU', url: 'https://hu.edu.jo/en/facnew/index.aspx?t=0&typ=245&unitid=73000000' },
      { label: 'Jordan Gate Official e-Government Portal', url: JORDAN_GOV_URL },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Hashemite University Zarqa admission', 'Hashemite University Medicine Dentistry', 'HU Jordan PhD'],
    tags: ['middle-east-admissions', 'middle-east-universities'],
  },
  {
    slug: 'abu-dhabi-university-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Abu Dhabi University (ADU) Admission Guide: 5 Colleges & PhDs',
    descriptionEn:
      'Applying to Abu Dhabi University (launched 2003): Engineering, Business, Health Sciences, Law & Arts/Education, TOEFL ITP/iBT & IELTS rules, and ADU visa sponsorship.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Headquarters & launch', value: 'Abu Dhabi, UAE (launched 2003)' },
      { label: 'Five colleges', value: 'Engineering; Business; Health Sciences; Law; Arts, Education & Social Sciences' },
      { label: 'Accepted English exams', value: 'IELTS Academic, TOEFL iBT, and TOEFL ITP / PBT (plus UG school/prep options)' },
      { label: 'Degree levels', value: 'Bachelor’s, master’s, professional, and PhD programmes' },
    ],
    sections: [
      {
        headingEn: 'Five ADU colleges spanning Engineering, Business, Health, Law & Education',
        bodyEn:
          'Launched in 2003 in Abu Dhabi, Abu Dhabi University (ADU) is a private research university conferring bachelor’s, master’s, professional, and doctoral qualifications across five colleges: the College of Engineering, College of Business, College of Health Sciences, College of Law, and College of Arts, Education, and Social Sciences.\n\nCandidates submit direct online applications through ADU’s central admissions portal.',
        sourceUrls: [
          'https://adu.ac.ae/about-adu',
          'https://adu.ac.ae/academics',
          'https://adu.ac.ae/admissions',
        ],
      },
      {
        headingEn: 'UAE-recognized secondary diplomas, ADU prep English & MoHESR PG rules',
        audience: 'domestic',
        bodyEn:
          'Students holding a UAE-recognized secondary certificate apply online to ADU and meet undergraduate English criteria via IELTS Academic, TOEFL, qualifying high-school English marks, or an ADU English preparatory course.\n\nDomestic master’s and PhD applicants present a MoHESR-recognized bachelor’s or master’s degree together with Academic IELTS, TOEFL iBT, or institutional TOEFL PBT/ITP scores.',
        sourceUrls: ['https://adu.ac.ae/admissions/eligibility-and-requirements'],
      },
      {
        headingEn: 'Attested foreign credentials, equivalency & ADU-sponsored visas',
        audience: 'international',
        bodyEn:
          'Overseas undergraduate and postgraduate applicants upload attested transcripts to secure UAE Ministry of Education equivalency, submit Academic IELTS or TOEFL scores, and complete any programme-specific interview, work-experience, or doctoral research-proposal steps.\n\nAdmitted students residing abroad coordinate ADU-sponsored UAE student residence visas through ADU Admissions. Rules change frequently — verify current equivalency rules, score bands, and official UAE government immigration procedures via adu.ac.ae before acting.',
        sourceUrls: [
          'https://adu.ac.ae/admissions',
          'https://adu.ac.ae/admissions/eligibility-and-requirements',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Abu Dhabi University accept paper-based TOEFL ITP for postgraduate admission?',
        answerEn:
          'ADU’s postgraduate eligibility criteria list Academic IELTS, TOEFL iBT, and TOEFL PBT/ITP alongside a MoHESR-recognized prior degree; check exact college score minimums on adu.ac.ae.',
        sourceUrls: ['https://adu.ac.ae/admissions/eligibility-and-requirements'],
      },
      {
        questionEn: 'Which five colleges operate within Abu Dhabi University?',
        answerEn:
          'ADU comprises Engineering, Business, Health Sciences, Law, and Arts, Education, and Social Sciences.',
        sourceUrls: ['https://adu.ac.ae/academics'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['abu-dhabi-university', 'united-arab-emirates-university', 'zayed-university'],
    relatedGuideSlugs: [
      'united-arab-emirates-university-admission-guide',
      'zayed-university-admission-guide',
      'uae-student-visa-guide',
    ],
    sources: [
      { label: 'About Abu Dhabi University (Launched 2003)', url: 'https://adu.ac.ae/about-adu' },
      { label: 'Academics & Five Colleges — Abu Dhabi University', url: 'https://adu.ac.ae/academics' },
      { label: 'Admissions & International Student Visa Sponsorship — ADU', url: 'https://adu.ac.ae/admissions' },
      { label: 'Eligibility and Requirements (UG & PG, IELTS/TOEFL) — ADU', url: 'https://adu.ac.ae/admissions/eligibility-and-requirements' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Abu Dhabi University admission', 'ADU UAE PhD Masters', 'ADU TOEFL ITP IELTS'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'uae-national-and-private-universities-in-depth'],
  },
  {
    slug: 'university-of-dubai-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'University of Dubai (UD) Guide: Dubai Business, IT, Law & UD EPT',
    descriptionEn:
      'How to enter the University of Dubai (founded 1997; AACSB & ABET): Dubai Business School, Engineering & IT, and Law across bachelor’s, MBA, LLM, PhD, and UD EPT.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Founded & accreditations', value: '1997 in Dubai, UAE (AACSB business & ABET computing/engineering)' },
      { label: 'Three academic units', value: 'Dubai Business School; College of Engineering & IT; College of Law' },
      { label: 'English assessment', value: 'IELTS Academic or University of Dubai English Placement Test (UD EPT)' },
      { label: 'Postgraduate portfolio', value: 'Transcripts, IELTS (or English-medium proof), CV & statement of career plans' },
    ],
    sections: [
      {
        headingEn: 'Dubai Chamber-founded university with AACSB & ABET accreditations',
        bodyEn:
          'Established in 1997 in Dubai and holding AACSB business and ABET engineering/computing accreditations alongside UAE licensure, the University of Dubai (UD) focuses on three schools: Dubai Business School, the College of Engineering & IT, and the College of Law — spanning bachelor’s, MBA, MSc, Master of Laws (LLM), and PhD degrees.\n\nApplications at every degree tier pass through UD’s direct online admission portal.',
        sourceUrls: [
          'https://ud.ac.ae/about-us/',
          'https://ud.ac.ae/academics/',
          'https://ud.ac.ae/how-to-apply/',
        ],
      },
      {
        headingEn: 'Undergraduate UD EPT option & postgraduate career-statement dossier',
        audience: 'domestic',
        bodyEn:
          'UAE secondary-school leavers upload attested certificates (plus UAE equivalency where applicable) and fulfill English readiness either with IELTS Academic or by sitting the on-campus University of Dubai English Placement Test (UD EPT).\n\nMBA, MSc, LLM, and PhD candidates submit accredited degree transcripts, IELTS Academic scores (or confirmation of prior English-medium degree instruction), an updated CV, and a written statement of career plans.',
        sourceUrls: ['https://ud.ac.ae/how-to-apply/'],
      },
      {
        headingEn: 'Foreign diploma attestation, UAE MoE equivalency & Dubai visas',
        audience: 'international',
        bodyEn:
          'Applicants educated outside the UAE submit attested high-school or prior university credentials together with a UAE Ministry of Education equivalency certificate and qualifying IELTS Academic scores (plus CV and career-plan statement for graduate entry) via UD’s online portal.\n\nRules change frequently — verify current IELTS cutoffs, UD EPT availability, equivalency rules, and official UAE government student-visa procedures via ud.ac.ae before acting.',
        sourceUrls: ['https://ud.ac.ae/how-to-apply/'],
      },
    ],
    faqs: [
      {
        questionEn: 'What alternative to IELTS does the University of Dubai offer undergraduate applicants?',
        answerEn:
          'Domestic undergraduate applicants can sit the University of Dubai English Placement Test (UD EPT) alongside external IELTS Academic testing.',
        sourceUrls: ['https://ud.ac.ae/how-to-apply/'],
      },
      {
        questionEn: 'What supporting documents accompany a University of Dubai MBA, LLM, or PhD application?',
        answerEn:
          'Alongside attested degree transcripts, equivalency where applicable, and IELTS or English-medium confirmation, postgraduate candidates upload an updated CV and a statement of career plans.',
        sourceUrls: ['https://ud.ac.ae/how-to-apply/'],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: ['university-of-dubai', 'american-university-in-dubai', 'zayed-university'],
    relatedGuideSlugs: [
      'american-university-in-dubai-admission-guide',
      'how-to-apply-to-universities-in-the-uae',
      'uae-student-visa-guide',
    ],
    sources: [
      { label: 'About University of Dubai (Founded 1997; AACSB & ABET)', url: 'https://ud.ac.ae/about-us/' },
      { label: 'Colleges and Degree Programmes — University of Dubai', url: 'https://ud.ac.ae/academics/' },
      { label: 'How to Apply, IELTS Academic & UD EPT — University of Dubai', url: 'https://ud.ac.ae/how-to-apply/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['University of Dubai admission', 'Dubai Business School AACSB', 'UD EPT Dubai'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'uae-national-and-private-universities-in-depth'],
  },
  {
    slug: 'rit-dubai-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'RIT Dubai Admission Guide: Silicon Oasis STEM, SAT & Rochester PG',
    descriptionEn:
      'Applying to Rochester Institute of Technology, Dubai (est. 2008 in Dubai Silicon Oasis): Engineering, Cybersecurity, New Media, SAT/AP/IB math waivers, and Rochester PG review.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & founding', value: 'Dubai Silicon Oasis, UAE (established 2008)' },
      { label: 'Major areas', value: 'Computer, Electrical, Mechanical & Industrial Eng; Cybersecurity; CIT; Global Business; New Media Design; Psychology' },
      { label: 'UG math & placement', value: 'SAT Math (American/SABIS curricula) + Math/Physics placement (waived by AP, A-Level, or IB HL)' },
      { label: 'Graduate decision body', value: 'Files submitted to RIT Dubai are forwarded to RIT Rochester for final decision' },
    ],
    sections: [
      {
        headingEn: 'Dubai Silicon Oasis institute conferring Rochester New York degrees',
        bodyEn:
          'Opened in 2008 inside Dubai Silicon Oasis, Rochester Institute of Technology, Dubai (RIT Dubai) delivers bachelor’s and master’s programmes in Computer Engineering, Cybersecurity, Computing and Information Technologies, Electrical Engineering, Mechanical Engineering, Industrial Engineering, Global Business Management, New Media Design, and Psychology.\n\nUndergraduate admissions are evaluated directly at RIT Dubai, whereas completed master’s applications are transmitted to RIT’s main campus in Rochester, New York, for final admission decisions.',
        sourceUrls: [
          'https://www.rit.edu/dubai/about-rit',
          'https://www.rit.edu/dubai/undergraduate-degree-programs',
          'https://www.rit.edu/dubai/graduate-admissions',
        ],
      },
      {
        headingEn: 'American/SABIS SAT Math rule & AP / A-Level / IB placement waivers',
        audience: 'domestic',
        bodyEn:
          'UAE secondary applicants apply directly to RIT Dubai with high-school transcripts, IELTS Academic, TOEFL (iBT, PBT, or CBT), or EmSAT English scores, plus SAT Math where required for American or SABIS diplomas. Incoming STEM freshmen sit RIT Dubai’s Math and Physics placement tests unless exempted via qualifying AP, GCE A-Level, or IB Higher Level results.',
        sourceUrls: [
          'https://www.rit.edu/dubai/undergraduate-admissions',
          'https://www.rit.edu/dubai/graduate-admissions',
        ],
      },
      {
        headingEn: 'Global school curricula, master’s resumes & Dubai student visas',
        audience: 'international',
        bodyEn:
          'International freshmen upload secondary credentials (IGCSE/A-Level, IB, American/Canadian, or national equivalents), a personal statement, and IELTS Academic, TOEFL, or EmSAT English results; postgraduate candidates submit accredited bachelor’s transcripts (with certified English translations if needed), a resume, and TOEFL, IELTS, or EmSAT scores, receiving student visa guidance once submitted.\n\nRules change frequently — verify current curriculum cutoffs, English minimums, and official UAE government student-visa procedures via rit.edu/dubai before acting.',
        sourceUrls: [
          'https://www.rit.edu/dubai/undergraduate-admissions',
          'https://www.rit.edu/dubai/graduate-admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where are RIT Dubai master’s admission files finalized?',
        answerEn:
          'Applicants submit transcripts, resumes, and English scores to RIT Dubai, which forwards completed master’s files to RIT Rochester in New York for final admission decisions.',
        sourceUrls: ['https://www.rit.edu/dubai/graduate-admissions'],
      },
      {
        questionEn: 'How can admitted RIT Dubai freshmen exempt the Math and Physics placement exams?',
        answerEn:
          'Qualifying grades in AP, GCE A-Levels, or IB Higher Level courses waive RIT Dubai’s on-campus mathematics and physics placement tests.',
        sourceUrls: ['https://www.rit.edu/dubai/undergraduate-admissions'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'emsat', 'sat'],
    relatedCollegeSlugs: ['rit-dubai', 'american-university-in-dubai', 'curtin-university-dubai'],
    relatedGuideSlugs: [
      'american-university-in-dubai-admission-guide',
      'branch-campuses-in-dubai-guide',
      'uae-student-visa-guide',
    ],
    sources: [
      { label: 'About RIT Dubai (Established 2008 in Dubai Silicon Oasis)', url: 'https://www.rit.edu/dubai/about-rit' },
      { label: 'Undergraduate Degree Programmes — RIT Dubai', url: 'https://www.rit.edu/dubai/undergraduate-degree-programs' },
      { label: 'Undergraduate Admissions (SAT Math, Placement & IELTS/TOEFL/EmSAT) — RIT Dubai', url: 'https://www.rit.edu/dubai/undergraduate-admissions' },
      { label: 'Graduate Admissions — RIT Dubai', url: 'https://www.rit.edu/dubai/graduate-admissions' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['RIT Dubai admission', 'Rochester Institute of Technology Dubai Silicon Oasis', 'RIT Dubai Cybersecurity'],
    tags: ['middle-east-admissions', 'middle-east-branch-campuses', 'dubai-academic-clusters-and-free-zones-explained'],
  },
  {
    slug: 'murdoch-university-dubai-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Murdoch University Dubai Guide: StudyLink, 6 English Tests & MBA',
    descriptionEn:
      'Joining Murdoch University Dubai (est. 2008; KHDA, CAA & TEQSA): StudyLink portal, IT, Business, Communication, Psychology & MEd, and IELTS/PTE/TOEFL/DET/KTE/MET.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Established & regulators', value: '2008 in Dubai (KHDA licensed, UAE CAA accredited, Australian TEQSA regulated)' },
      { label: 'Disciplines', value: 'Information Technology, Business, Communication, Psychology, and Education' },
      { label: 'Application system', value: 'Murdoch University Dubai StudyLink Portal' },
      { label: 'Six accepted English exams', value: 'IELTS Academic, PTE Academic, TOEFL iBT, Duolingo (DET), Kaplan (KTE), Michigan (MET)' },
    ],
    sections: [
      {
        headingEn: 'Australian TEQSA & UAE CAA branch campus via the StudyLink portal',
        bodyEn:
          'Operating in Dubai since 2008 under KHDA authorization, UAE Commission for Academic Accreditation (CAA) accreditation, and Australian TEQSA oversight, Murdoch University Dubai teaches undergraduate majors, graduate certificates, the Master of Education (MEd), and the MBA across Information Technology, Business, Communication, Psychology, and Education.\n\nDirect applications and agent-assisted submissions run online through Murdoch’s StudyLink portal.',
        sourceUrls: [
          'https://www.murdochuniversitydubai.com/explore/about/',
          'https://www.murdochuniversitydubai.com/study/undergraduate/',
          'https://www.murdochuniversitydubai.com/study/postgraduate/',
        ],
      },
      {
        headingEn: 'Curriculum-by-curriculum 2026 entry & industry-experience MBA track',
        audience: 'domestic',
        bodyEn:
          'UAE-based applicants holding GCE A-Levels, the IB Diploma, CBSE/CISCE, or equivalent secondary qualifications apply on StudyLink against Murdoch’s published 2026 academic entry schedule. Postgraduate applicants enter the MBA, Master of Education, or graduate certificates using a recognized bachelor’s degree (or qualifying industry experience where eligible).',
        sourceUrls: [
          'https://www.murdochuniversitydubai.com/apply/academic-entry-requirements-2026/',
          'https://www.murdochuniversitydubai.com/apply/english-entry-requirements/',
        ],
      },
      {
        headingEn: 'DET, KTE, MET, PTE, IELTS & TOEFL bands (higher MEd standard)',
        audience: 'international',
        bodyEn:
          'International undergraduate and postgraduate candidates apply via StudyLink (or an authorized Murdoch representative) with recognized school or degree records and one of six accepted English exams: IELTS Academic, PTE Academic, TOEFL iBT, Duolingo English Test (DET), Kaplan Test of English (KTE), or Michigan English Test (MET) — noting elevated band thresholds on Master of Education tracks.\n\nRules change frequently — verify current 2026 curriculum tables, MEd language bands, and official UAE government student-visa rules via murdochuniversitydubai.com before acting.',
        sourceUrls: [
          'https://www.murdochuniversitydubai.com/apply/academic-entry-requirements-2026/',
          'https://www.murdochuniversitydubai.com/apply/english-entry-requirements/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Murdoch University Dubai accept Kaplan (KTE), Michigan (MET), and Duolingo alongside IELTS/PTE?',
        answerEn:
          'Yes. Murdoch’s English entry table accepts IELTS Academic, PTE Academic, TOEFL iBT, Duolingo English Test (DET), Kaplan Test of English (KTE), and Michigan English Test (MET), with higher minimums for Master of Education courses.',
        sourceUrls: ['https://www.murdochuniversitydubai.com/apply/english-entry-requirements/'],
      },
      {
        questionEn: 'Which portal processes Murdoch University Dubai applications?',
        answerEn:
          'Undergraduate and postgraduate applications are submitted online through Murdoch University Dubai’s StudyLink portal.',
        sourceUrls: ['https://www.murdochuniversitydubai.com/apply/english-entry-requirements/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'pte-academic', 'toefl', 'duolingo-english-test'],
    relatedCollegeSlugs: ['murdoch-university-dubai', 'curtin-university-dubai', 'heriot-watt-university-dubai'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-wollongong-dubai',
      'uk-and-australian-university-campuses-in-the-uae',
      'uae-student-visa-guide',
    ],
    sources: [
      { label: 'About Murdoch University Dubai (Established 2008; KHDA, CAA & TEQSA)', url: 'https://www.murdochuniversitydubai.com/explore/about/' },
      { label: 'Undergraduate Courses — Murdoch University Dubai', url: 'https://www.murdochuniversitydubai.com/study/undergraduate/' },
      { label: 'Postgraduate Degrees (MBA, MEd & Graduate Certificates) — Murdoch Dubai', url: 'https://www.murdochuniversitydubai.com/study/postgraduate/' },
      { label: 'Academic Entry Requirements (2026) — Murdoch University Dubai', url: 'https://www.murdochuniversitydubai.com/apply/academic-entry-requirements-2026/' },
      { label: 'English Entry Requirements — Murdoch University Dubai', url: 'https://www.murdochuniversitydubai.com/apply/english-entry-requirements/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Murdoch University Dubai admission', 'Murdoch Dubai StudyLink KTE MET', 'Australian university Dubai CAA'],
    tags: ['middle-east-admissions', 'middle-east-branch-campuses', 'branch-campus-accreditation-and-quality-gulf'],
  },
  {
    slug: 'curtin-university-dubai-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Curtin University Dubai Guide: Built Environment, STEM & PhD',
    descriptionEn:
      'Curtin University Dubai (opened 2018; KHDA & UAE CAA accredited): Foundation, Bachelor’s, Master’s & PhD in Engineering, IT, Built Environment, Arts/Design & Business.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & start year', value: 'Dubai, UAE (began operating 2018; KHDA & UAE CAA accredited)' },
      { label: 'Six teaching areas', value: 'Engineering; IT & Computing; Business & Management; Health Sciences; Built Environment; Arts & Design' },
      { label: 'Credential ladder', value: 'Foundation, bachelor’s, postgraduate master’s, and Doctor of Philosophy (PhD)' },
      { label: 'English exams', value: 'Certified IELTS Academic or TOEFL iBT' },
    ],
    sections: [
      {
        headingEn: 'Six Australian-curriculum teaching areas & CAA-accredited PhD',
        bodyEn:
          'Operating in Dubai since 2018 with KHDA licensure and institutional plus programme accreditation from the UAE Commission for Academic Accreditation (CAA), Curtin University Dubai spans six teaching divisions: Engineering, IT & Computing, Business & Management, Health Sciences, Built Environment, and Arts and Design.\n\nUnusually among newer branch campuses, Curtin Dubai awards qualifications from foundation pathways through bachelor’s, master’s, and the Doctor of Philosophy (PhD).',
        sourceUrls: [
          'https://curtindubai.ac.ae/about/campus-locations/curtin-dubai/',
          'https://curtindubai.ac.ae/about/caa-accreditation/',
          'https://curtindubai.ac.ae/undergraduate-programs/',
          'https://curtindubai.ac.ae/doctoral-programs/phd/',
        ],
      },
      {
        headingEn: 'Direct UAE application steps for Foundation, UG, Master’s & PhD',
        audience: 'domestic',
        bodyEn:
          'UAE-resident applicants apply online directly to Curtin University Dubai, uploading certified school or degree transcripts alongside IELTS Academic or TOEFL iBT results where applicable.',
        sourceUrls: [
          'https://curtindubai.ac.ae/application-process/',
          'https://curtindubai.ac.ae/doctoral-programs/phd/',
        ],
      },
      {
        headingEn: 'Overseas passport/visa file, IELTS/TOEFL & CAA recognition',
        audience: 'international',
        bodyEn:
          'International candidates submit certified academic transcripts, passport and visa documentation, and official IELTS Academic or TOEFL iBT scores through Curtin University Dubai’s direct online application process.\n\nRules change frequently — verify current CAA-aligned admission criteria, doctoral supervision availability, and official UAE government student-visa procedures via curtindubai.ac.ae before acting.',
        sourceUrls: [
          'https://curtindubai.ac.ae/application-process/',
          'https://curtindubai.ac.ae/about/caa-accreditation/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Curtin University Dubai hold UAE CAA accreditation alongside KHDA licensing?',
        answerEn:
          'Yes. Curtin University Dubai publishes both KHDA campus authorization and UAE Commission for Academic Accreditation (CAA) institutional and programme accreditation, including its PhD.',
        sourceUrls: [
          'https://curtindubai.ac.ae/about/caa-accreditation/',
          'https://curtindubai.ac.ae/doctoral-programs/phd/',
        ],
      },
      {
        questionEn: 'Which six subject areas are taught at Curtin University Dubai?',
        answerEn:
          'Teaching spans Engineering, IT & Computing, Business & Management, Health Sciences, Built Environment, and Arts and Design.',
        sourceUrls: ['https://curtindubai.ac.ae/undergraduate-programs/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['curtin-university-dubai', 'murdoch-university-dubai', 'heriot-watt-university-dubai'],
    relatedGuideSlugs: [
      'murdoch-university-dubai-admission-guide',
      'how-to-get-admission-in-heriot-watt-dubai',
      'branch-campuses-in-dubai-guide',
    ],
    sources: [
      { label: 'Curtin Dubai Campus Overview (Operating Since 2018; KHDA)', url: 'https://curtindubai.ac.ae/about/campus-locations/curtin-dubai/' },
      { label: 'UAE CAA Accreditation — Curtin University Dubai', url: 'https://curtindubai.ac.ae/about/caa-accreditation/' },
      { label: 'Undergraduate Programmes — Curtin University Dubai', url: 'https://curtindubai.ac.ae/undergraduate-programs/' },
      { label: 'Doctor of Philosophy (PhD) — Curtin University Dubai', url: 'https://curtindubai.ac.ae/doctoral-programs/phd/' },
      { label: 'Application Process & Documentation — Curtin University Dubai', url: 'https://curtindubai.ac.ae/application-process/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Curtin University Dubai admission', 'Curtin Dubai CAA Built Environment PhD', 'Australian university Dubai'],
    tags: ['middle-east-admissions', 'middle-east-branch-campuses', 'dubai-academic-clusters-and-free-zones-explained'],
  },
  {
    slug: 'gulf-medical-university-ajman-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Gulf Medical University (GMU Ajman) Admission Guide: AEE & GCAT',
    descriptionEn:
      'Applying to Gulf Medical University in Ajman (est. 1998): 7 colleges including Medicine, Dentistry, Veterinary & Healthcare AI, AEE/GCAT tests, MMI, and UAE visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Location & founding', value: 'Ajman, UAE (established 1998)' },
      { label: 'Seven colleges', value: 'Medicine; Dentistry; Pharmacy; Health Sciences; Nursing; Thumbay Management & AI in Healthcare; Thumbay Veterinary Medicine' },
      { label: 'Selection exams', value: 'GMU Admission Entrance Exam (AEE), GCAT (4-year Graduate Entry MD) & Multiple Mini Interview (MMI)' },
    ],
    sections: [
      {
        headingEn: 'Ajman specialist health, AI-in-healthcare & veterinary colleges',
        bodyEn:
          'Founded in 1998 in Ajman, Gulf Medical University (GMU) groups bachelor’s, PharmD, MDS, clinical master’s, MD, and PhD training across seven colleges: Medicine, Dentistry, Pharmacy, Health Sciences, Nursing, Thumbay College of Management and AI in Healthcare, and Thumbay College of Veterinary Medicine.\n\nSchool-leaver clinical applicants sit the computer-based GMU Admission Entrance Exam (AEE) and Multiple Mini Interview (MMI), whereas degree-holders targeting the 4-year Graduate Entry MD sit the GCAT exam and MMI.',
        sourceUrls: [
          'https://gmu.ac.ae/aboutgmu/',
          'https://gmu.ac.ae/academics/',
          'https://gmu.ac.ae/admission-entrance-exam-aee/',
          'https://gmu.ac.ae/postgraduate-programs/',
        ],
      },
      {
        headingEn: '12-year science subjects, AEE / GCAT testing & PharmD / MDS tracks',
        audience: 'domestic',
        bodyEn:
          'UAE secondary graduates apply directly to GMU with 12 years of schooling covering Biology, Chemistry, and Physics or Mathematics, complete the AEE and MMI, and meet English standards via IELTS Academic or TOEFL (iBT / CBT). Postgraduate candidates apply directly for the 4-year Graduate Entry MD (via GCAT), MDS, PharmD, clinical master’s, or PhD tracks.',
        sourceUrls: [
          'https://gmu.ac.ae/admission-entrance-exam-aee/',
          'https://gmu.ac.ae/policy-and-general-admission-requirements/',
          'https://gmu.ac.ae/postgraduate-programs/',
        ],
      },
      {
        headingEn: 'UAE MoE equivalency, IELTS/TOEFL & international clinical applicants',
        audience: 'international',
        bodyEn:
          'International undergraduate and postgraduate candidates — across MD, BDS, PharmD, MDS, clinical master’s, and PhD programmes — submit attested transcripts with UAE Ministry of Education equivalency, upload TOEFL or IELTS Academic results where prior schooling was non-English, and complete GMU’s entrance test and committee interview.\n\nRules change frequently — verify current science grade cutoffs, AEE/GCAT exam windows, home-country medical licensing recognition, and official UAE government student-visa rules via gmu.ac.ae before acting.',
        sourceUrls: [
          'https://gmu.ac.ae/policy-and-general-admission-requirements/',
          'https://gmu.ac.ae/postgraduate-programs/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does GMU’s 4-year Graduate Entry MD test differ from high-school entry?',
        answerEn:
          'Secondary-school entrants sit GMU’s computer-based Admission Entrance Exam (AEE) plus MMI, whereas bachelor’s graduates applying to the 4-year Graduate Entry MD sit the GCAT plus MMI.',
        sourceUrls: ['https://gmu.ac.ae/admission-entrance-exam-aee/'],
      },
      {
        questionEn: 'Which two Thumbay-named specialist colleges operate at Gulf Medical University?',
        answerEn:
          'Alongside Medicine, Dentistry, Pharmacy, Health Sciences, and Nursing, GMU runs Thumbay College of Management and AI in Healthcare and Thumbay College of Veterinary Medicine.',
        sourceUrls: ['https://gmu.ac.ae/academics/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['gulf-medical-university', 'ajman-university', 'rcsi-medical-university-of-bahrain'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-ajman-university',
      'rcsi-medical-university-of-bahrain-admission-guide',
      'medicine-and-health-sciences-in-the-gulf',
    ],
    sources: [
      { label: 'About Gulf Medical University (Founded 1998 in Ajman)', url: 'https://gmu.ac.ae/aboutgmu/' },
      { label: 'Academic Colleges & Programmes — Gulf Medical University', url: 'https://gmu.ac.ae/academics/' },
      { label: 'Admission Entrance Exam (AEE), GCAT & MMI — GMU', url: 'https://gmu.ac.ae/admission-entrance-exam-aee/' },
      { label: 'General Admission Requirements, Equivalency & IELTS/TOEFL — GMU', url: 'https://gmu.ac.ae/policy-and-general-admission-requirements/' },
      { label: 'Postgraduate Programmes — Gulf Medical University', url: 'https://gmu.ac.ae/postgraduate-programs/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Gulf Medical University Ajman admission', 'GMU AEE GCAT MMI', 'Thumbay Veterinary AI Healthcare'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'gulf-professional-licensing'],
  },
  {
    slug: 'higher-colleges-of-technology-uae-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Higher Colleges of Technology (HCT UAE) Admission Guide',
    descriptionEn:
      'Admission to Higher Colleges of Technology (founded 1988, Abu Dhabi): Applied Bachelor & Vocational Diploma divisions, Emirati entry vs HCT International Portal, TOEFL & SAT/ACT.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Founded & base', value: '1988, headquartered in Abu Dhabi, UAE' },
      { label: 'Six divisions', value: 'Engineering Tech & Science; Computer Information Science; Business; Health Sciences; Education; Applied Media' },
      { label: 'International gateway', value: 'HCT International Admission Portal (TOEFL iBT + SAT/ACT math alternatives)' },
    ],
    sections: [
      {
        headingEn: 'Six federal UAE applied-bachelor & vocational-diploma divisions',
        bodyEn:
          'Established in 1988 in Abu Dhabi, the Higher Colleges of Technology (HCT) is a federal UAE institute of technology conferring Applied Bachelor’s degrees and Vocational Diplomas across Engineering Technology & Science, Computer Information Science, Business, Health Sciences, Education, and Applied Media.',
        sourceUrls: [
          'https://hct.ac.ae/en/about-hct/',
          'https://hct.ac.ae/en/program/',
        ],
      },
      {
        headingEn: 'UAE nationals & children of Emirati mothers track placement',
        audience: 'domestic',
        bodyEn:
          'UAE citizens and children of Emirati mothers qualify for Applied Bachelor or Vocational Diploma placement using high-school subject marks, TOEFL iBT English alternatives, and SAT reasoning mathematics scores where applying from an American-curriculum school.',
        sourceUrls: ['https://hct.ac.ae/en/admissions/entry-requirements/'],
      },
      {
        headingEn: 'HCT International Admission Portal, TOEFL iBT & SAT/ACT math',
        audience: 'international',
        bodyEn:
          'International candidates lodge applications via the HCT International Admission Portal with UAE-recognized secondary diplomas (such as British A-Levels, IB, American, Canadian, or GCC certificates), TOEFL iBT English scores, and SAT or ACT mathematics alternatives where needed.\n\nRules change frequently — verify current international fee schedules, accepted curricula, TOEFL/SAT/ACT minimums, and official UAE government student-visa procedures via hct.ac.ae before acting.',
        sourceUrls: ['https://hct.ac.ae/en/admissions/international-admissions/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How do non-Emirati applicants submit an application to HCT?',
        answerEn:
          'International applicants apply online through the dedicated HCT International Admission Portal using UAE-recognized secondary credentials and TOEFL iBT scores.',
        sourceUrls: ['https://hct.ac.ae/en/admissions/international-admissions/'],
      },
      {
        questionEn: 'When are SAT or ACT scores used in HCT admissions?',
        answerEn:
          'SAT (domestic and international) and ACT (international) serve as mathematics alternatives for American-curriculum or designated international secondary tracks.',
        sourceUrls: [
          'https://hct.ac.ae/en/admissions/entry-requirements/',
          'https://hct.ac.ae/en/admissions/international-admissions/',
        ],
      },
    ],
    relatedExamSlugs: ['toefl', 'sat', 'act'],
    relatedCollegeSlugs: ['higher-colleges-of-technology', 'united-arab-emirates-university', 'zayed-university'],
    relatedGuideSlugs: [
      'united-arab-emirates-university-admission-guide',
      'zayed-university-admission-guide',
      'gulf-domestic-university-admission-uae-oman-and-gcc-citizens',
    ],
    sources: [
      { label: 'About Higher Colleges of Technology (Founded 1988)', url: 'https://hct.ac.ae/en/about-hct/' },
      { label: 'Academic Divisions & Programmes — Higher Colleges of Technology', url: 'https://hct.ac.ae/en/program/' },
      { label: 'Domestic Entry Requirements — Higher Colleges of Technology', url: 'https://hct.ac.ae/en/admissions/entry-requirements/' },
      { label: 'International Admissions Portal & Criteria — HCT', url: 'https://hct.ac.ae/en/admissions/international-admissions/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Higher Colleges of Technology admission', 'HCT UAE International Portal', 'HCT Applied Bachelor'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'uae-national-and-private-universities-in-depth'],
  },
  {
    slug: 'al-ain-university-uae-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Al Ain University (AAU UAE) Guide: 8 Colleges, Al Ain & Abu Dhabi',
    descriptionEn:
      'Al Ain University (est. 2004; Al Ain & Abu Dhabi campuses): English-taught Dentistry, Pharmacy, Nursing, Engineering & Business vs Arabic Law/Media, plus DBA & PhD.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campuses & founding', value: 'Al Ain and Abu Dhabi, UAE (established 2004)' },
      { label: 'English-medium colleges', value: 'Engineering, Pharmacy, Dentistry, Nursing, and Business' },
      { label: 'Arabic-medium tracks', value: 'Law, Communication & Media, and several Education, Humanities & Social Sciences majors' },
      { label: 'Graduate credentials', value: 'Master’s, Doctor of Business Administration (DBA), and PhD' },
    ],
    sections: [
      {
        headingEn: 'Dual Al Ain & Abu Dhabi campuses with split English / Arabic teaching',
        bodyEn:
          'Founded in 2004 and operating campuses in both Al Ain and Abu Dhabi, Al Ain University (AAU) comprises eight colleges: Engineering, Pharmacy, Dentistry, Nursing, Business, Law, Communication and Media, and Education, Humanities & Social Sciences.\n\nInstruction language depends on college: Engineering, Pharmacy, Dentistry, Nursing, and Business teach in English, whereas Law, Communication and Media, and several Education, Humanities, and Social Sciences programmes teach in Arabic.',
        sourceUrls: [
          'https://aau.ac.ae/en/about-aau/history',
          'https://aau.ac.ae/en/academics/colleges',
          'https://aau.ac.ae/en/admission/undergraduate/general-admission-requirements',
        ],
      },
      {
        headingEn: 'Dentistry interview, high-school subject marks & MoHESR graduate rules',
        audience: 'domestic',
        bodyEn:
          'Domestic freshmen apply online to either the Al Ain or Abu Dhabi campus with qualifying secondary subject marks, English proficiency for English-taught colleges, and a personal interview for Dentistry.\n\nApplicants to master’s, DBA, or PhD tracks submit a UAE-MoHESR-approved prior degree plus valid IELTS Academic or TOEFL scores (waived where the prior degree was completed in English).',
        sourceUrls: [
          'https://aau.ac.ae/en/admission/undergraduate/general-admission-requirements',
          'https://aau.ac.ae/en/admission/graduate/graduate-admissions',
        ],
      },
      {
        headingEn: 'International secondary/degree equivalency & UAE residence steps',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate candidates submit secondary or university credentials with required UAE equivalency alongside IELTS Academic or TOEFL scores (plus programme references or interviews where specified) through AAU’s direct online portal.\n\nRules change frequently — verify current college averages, language waivers, equivalency requirements, and official UAE government student-visa procedures via aau.ac.ae before acting.',
        sourceUrls: [
          'https://aau.ac.ae/en/admission/undergraduate/general-admission-requirements',
          'https://aau.ac.ae/en/admission/graduate/graduate-admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Al Ain University colleges teach in Arabic versus English?',
        answerEn:
          'Engineering, Pharmacy, Dentistry, Nursing, and Business teach in English, while Law, Communication and Media, and several Education, Humanities, and Social Sciences tracks teach in Arabic.',
        sourceUrls: ['https://aau.ac.ae/en/admission/undergraduate/general-admission-requirements'],
      },
      {
        questionEn: 'When are graduate applicants exempt from IELTS or TOEFL at Al Ain University?',
        answerEn:
          'Master’s, DBA, and PhD applicants holding a UAE-MoHESR-approved prior degree completed in English may qualify for an English test exemption under AAU graduate rules.',
        sourceUrls: ['https://aau.ac.ae/en/admission/graduate/graduate-admissions'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['al-ain-university', 'united-arab-emirates-university', 'abu-dhabi-university'],
    relatedGuideSlugs: [
      'united-arab-emirates-university-admission-guide',
      'abu-dhabi-university-admission-guide',
      'uae-student-visa-guide',
    ],
    sources: [
      { label: 'History of Al Ain University (Established 2004)', url: 'https://aau.ac.ae/en/about-aau/history' },
      { label: 'Eight Colleges & Degree Levels — Al Ain University', url: 'https://aau.ac.ae/en/academics/colleges' },
      { label: 'Undergraduate General Admission Requirements — Al Ain University', url: 'https://aau.ac.ae/en/admission/undergraduate/general-admission-requirements' },
      { label: 'Graduate Admission Requirements (Master’s, DBA & PhD) — AAU', url: 'https://aau.ac.ae/en/admission/graduate/graduate-admissions' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Al Ain University admission', 'AAU UAE Dentistry Pharmacy', 'Al Ain Abu Dhabi campus DBA'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'uae-national-and-private-universities-in-depth'],
  },
  {
    slug: 'american-university-of-ras-al-khaimah-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'American University of Ras Al Khaimah (AURAK) Admission Guide',
    descriptionEn:
      'Studying at AURAK in Ras Al Khaimah (est. 2009; CAA & SACSCOC): Engineering & Computing, Business, Arts & Sciences, OOPT/IELTS/TOEFL, and AURAK visa sponsorship.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Ras Al Khaimah, UAE (public research university established 2009)' },
      { label: 'Accreditations', value: 'UAE CAA and US SACSCOC institutional accreditation' },
      { label: 'Three schools', value: 'School of Engineering & Computing; School of Business; School of Arts & Sciences' },
      { label: 'English tests', value: 'Academic IELTS, TOEFL (iBT / PBT), or on-campus Oxford Online Placement Test (OOPT)' },
    ],
    sections: [
      {
        headingEn: 'Ras Al Khaimah public American-model campus (CAA & SACSCOC)',
        bodyEn:
          'Founded in 2009 in the Emirate of Ras Al Khaimah and accredited by both the UAE Commission for Academic Accreditation (CAA) and the US Southern Association of Colleges and Schools Commission on Colleges (SACSCOC), the American University of Ras Al Khaimah (AURAK) delivers English-medium bachelor’s and master’s programmes across its School of Engineering and Computing, School of Business, and School of Arts and Sciences.\n\nApplicants apply directly online through AURAK Admissions.',
        sourceUrls: [
          'https://aurak.ac.ae/about/about-aurak/history',
          'https://aurak.ac.ae/admissions/entry-criteria/admission-requirements',
        ],
      },
      {
        headingEn: 'UAE domestic OOPT placement option & master’s entry',
        audience: 'domestic',
        bodyEn:
          'Domestic undergraduate applicants upload recognized secondary school records and satisfy English proficiency via Academic IELTS, TOEFL (iBT or paper-based), or AURAK’s on-campus Oxford Online Placement Test (OOPT). Graduate candidates in Engineering, Education, or Business apply directly with accredited bachelor’s transcripts and Academic IELTS or TOEFL scores.',
        sourceUrls: ['https://aurak.ac.ae/admissions/entry-criteria/admission-requirements'],
      },
      {
        headingEn: 'International attestation, arrival equivalency & AURAK residence visas',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants submit attested transcripts, complete UAE Ministry of Education / Higher Education equivalency formalities upon arrival, meet Academic IELTS or TOEFL requirements, and apply for AURAK-sponsored UAE student residence visas.\n\nRules change frequently — verify current attestation steps, IELTS/TOEFL cutoffs, and official UAE government student-visa regulations via aurak.ac.ae before acting.',
        sourceUrls: ['https://aurak.ac.ae/admissions/international-student'],
      },
    ],
    faqs: [
      {
        questionEn: 'What on-campus English placement option does AURAK offer alongside IELTS and TOEFL?',
        answerEn:
          'AURAK administers the on-campus Oxford Online Placement Test (OOPT) alongside Academic IELTS and iBT/paper-based TOEFL for undergraduate entry.',
        sourceUrls: ['https://aurak.ac.ae/admissions/entry-criteria/admission-requirements'],
      },
      {
        questionEn: 'Does AURAK hold US regional accreditation in addition to UAE CAA licensure?',
        answerEn:
          'Yes. AURAK’s history profile notes accreditation from both the UAE CAA and SACSCOC across its three schools.',
        sourceUrls: ['https://aurak.ac.ae/about/about-aurak/history'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['american-university-of-ras-al-khaimah', 'american-university-of-sharjah', 'american-university-in-dubai'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-american-university-of-sharjah',
      'american-university-in-dubai-admission-guide',
      'uae-student-visa-guide',
    ],
    sources: [
      { label: 'History of AURAK (Established 2009; Three Schools; CAA & SACSCOC)', url: 'https://aurak.ac.ae/about/about-aurak/history' },
      { label: 'Admission Requirements (Academic IELTS, TOEFL & OOPT) — AURAK', url: 'https://aurak.ac.ae/admissions/entry-criteria/admission-requirements' },
      { label: 'International Student Attestation, Equivalency & Visa Steps — AURAK', url: 'https://aurak.ac.ae/admissions/international-student' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['AURAK Ras Al Khaimah admission', 'American University of Ras Al Khaimah SACSCOC', 'AURAK OOPT IELTS'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'uae-national-and-private-universities-in-depth'],
  },
  {
    slug: 'sp-jain-school-of-global-management-dubai-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'SP Jain Dubai Admission Guide: BBA, Data Science, MGB & GMBA',
    descriptionEn:
      'SP Jain School of Global Management, Dubai (est. 2004; KHDA & TEQSA): BBA, Data Science, MGB, Global MBA & DBA via SAT/ACT/SPJET and GMAT/GRE/CAT/NMAT/SPJAT.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Dubai campus & regulators', value: 'Established 2004 in Dubai (KHDA recognized & Australian TEQSA registered)' },
      { label: 'Programmes', value: 'BBA, Bachelor of Data Science, Master of Global Business (MGB), Global MBA & DBA' },
      { label: 'Undergraduate aptitude', value: 'SAT, ACT, or SP Jain Entrance Test (SPJET) + evaluation interview' },
      { label: 'Postgraduate aptitude', value: 'GMAT, GRE, CAT, NMAT, or SPJAT (plus full-time work experience for Global MBA)' },
    ],
    sections: [
      {
        headingEn: 'Dubai business & data-science specialist campus (KHDA & TEQSA)',
        bodyEn:
          'Operating its Dubai campus since 2004 with Dubai KHDA recognition and Australian TEQSA registration, SP Jain School of Global Management delivers English-taught degrees spanning the Bachelor of Business Administration (BBA), Bachelor of Data Science, Master of Global Business (MGB), Global MBA (GMBA), and Doctor of Business Administration (DBA).\n\nAll applications are filed online directly with SP Jain School of Global Management.',
        sourceUrls: [
          'https://www.spjain.ae/discover/our-heritage',
          'https://www.spjain.ae/discover/accreditations',
        ],
      },
      {
        headingEn: 'BBA / Data Science (SAT, ACT, SPJET) & rolling MGB / Global MBA entry',
        audience: 'domestic',
        bodyEn:
          'UAE-based undergraduate applicants apply with 12 years of schooling, an aptitude score from SAT, ACT, or SPJET, an evaluation interview, and English proof (IELTS Academic, TOEFL iBT, PTE Academic, or Duolingo English Test) where prior schooling was not in English.\n\nPostgraduate candidates apply on a rolling basis for the MGB or Global MBA (which requires full-time post-graduation work experience) using GMAT, GRE, CAT, NMAT, or SPJAT scores.',
        sourceUrls: [
          'https://www.spjain.ae/programs/undergraduate/bba/admissions',
          'https://www.spjain.ae/programs/postgraduate/mgb/admissions',
          'https://www.spjain.ae/programs/postgraduate/gmba/admissions',
        ],
      },
      {
        headingEn: 'International secondary boards, aptitude tests & multi-city / Dubai visas',
        audience: 'international',
        bodyEn:
          'International undergraduate candidates present IB, ATAR, CBSE/ISC/HSC, or equivalent 12-year credentials alongside SAT, ACT, or SPJET and IELTS, TOEFL iBT, PTE, or Duolingo where required; international MGB and Global MBA applicants submit bachelor’s transcripts, GMAT/GRE/CAT/NMAT/SPJAT scores, and relevant work history for the GMBA.\n\nRules change frequently — verify current aptitude cutoffs, rolling intake rounds, and official UAE government student-visa requirements via spjain.ae before acting.',
        sourceUrls: [
          'https://www.spjain.ae/programs/undergraduate/bba/admissions',
          'https://www.spjain.ae/programs/postgraduate/mgb/admissions',
          'https://www.spjain.ae/programs/postgraduate/gmba/admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance tests are accepted for SP Jain’s Master of Global Business and Global MBA?',
        answerEn:
          'Postgraduate MGB and Global MBA admissions accept GMAT, GRE, CAT, NMAT, or SP Jain’s own SPJAT test, with the Global MBA additionally requiring full-time work experience.',
        sourceUrls: [
          'https://www.spjain.ae/programs/postgraduate/mgb/admissions',
          'https://www.spjain.ae/programs/postgraduate/gmba/admissions',
        ],
      },
      {
        questionEn: 'Can BBA or Data Science applicants take an institutional test instead of SAT or ACT?',
        answerEn:
          'Yes. Undergraduate applicants without SAT or ACT scores can sit the SP Jain Entrance Test (SPJET) prior to the evaluation interview.',
        sourceUrls: ['https://www.spjain.ae/programs/undergraduate/bba/admissions'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'gmat', 'gre', 'cat', 'ielts', 'toefl', 'pte-academic', 'duolingo-english-test'],
    relatedCollegeSlugs: ['sp-jain-school-of-global-management-dubai', 'murdoch-university-dubai', 'university-of-dubai'],
    relatedGuideSlugs: [
      'business-and-management-studies-in-the-gulf',
      'gmat-for-gulf-business-schools',
      'uae-student-visa-guide',
    ],
    sources: [
      { label: 'Our Heritage — SP Jain Global Dubai Campus (Established 2004; KHDA & TEQSA)', url: 'https://www.spjain.ae/discover/our-heritage' },
      { label: 'Accreditations & Degree Programmes — SP Jain Dubai', url: 'https://www.spjain.ae/discover/accreditations' },
      { label: 'Undergraduate BBA Admissions (SAT, ACT, SPJET) — SP Jain Dubai', url: 'https://www.spjain.ae/programs/undergraduate/bba/admissions' },
      { label: 'Master of Global Business (MGB) Admissions — SP Jain Dubai', url: 'https://www.spjain.ae/programs/postgraduate/mgb/admissions' },
      { label: 'Global MBA (GMBA) Admissions — SP Jain Dubai', url: 'https://www.spjain.ae/programs/postgraduate/gmba/admissions' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['SP Jain Dubai admission', 'SPJET SPJAT BBA MGB GMBA', 'SP Jain Data Science Dubai'],
    tags: ['middle-east-admissions', 'middle-east-branch-campuses', 'finance-banking-and-fintech-in-the-gulf'],
  },
  {
    slug: 'northwestern-university-in-qatar-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Northwestern University in Qatar (NU-Q) Common App Guide',
    descriptionEn:
      'Applying to Northwestern University in Qatar (Education City, Doha, est. 2008): Common App Early Action & Regular Decision, Journalism, Communication & AI/Media.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Education City, Doha, Qatar (established 2008 with Qatar Foundation)' },
      { label: 'Academic programmes', value: 'Communication; Journalism & Strategic Communication; AI & Media; Film & Design' },
      { label: 'Application platform', value: 'Common Application (Early Action, Regular Decision & Transfer)' },
      { label: 'Testing policy', value: 'SAT / ACT optional; TOEFL, IELTS, or Duolingo English Test unless waived' },
    ],
    sections: [
      {
        headingEn: 'Education City Doha campus for Journalism, Communication, Film & AI/Media',
        bodyEn:
          'Established in 2008 in Doha’s Education City in partnership with Qatar Foundation, Northwestern University in Qatar (NU-Q) awards English-taught Northwestern bachelor’s degrees and academic minors centered on Communication, Journalism and Strategic Communication, AI and Media, and Film and Design.\n\nAll first-year and transfer candidates apply via the Common Application.',
        sourceUrls: [
          'https://www.northwestern.edu/about/facts.html',
          'https://www.qatar.northwestern.edu/about/index.html',
          'https://www.qatar.northwestern.edu/academics/undergraduate/index.html',
        ],
      },
      {
        headingEn: 'Qatari & local Common App Early Action, Regular Decision & Transfer',
        audience: 'domestic',
        bodyEn:
          'Students in Qatar submit the Common Application under Early Action, Regular Decision, or Transfer rounds with official high-school transcripts, school counselor and teacher recommendations, Northwestern writing supplements, optional SAT or ACT scores, and TOEFL, IELTS, or Duolingo English Test scores unless eligible for an exemption.',
        sourceUrls: ['https://www.qatar.northwestern.edu/admissions/undergraduate/application.html'],
      },
      {
        headingEn: 'Global Common App review, English waivers & Qatar student visas',
        audience: 'international',
        bodyEn:
          'International applicants worldwide apply through the same Common Application workflow — SAT and ACT remain optional, while official TOEFL, IELTS, or Duolingo English Test results are required unless the applicant qualifies for a language waiver.\n\nRules change frequently — verify current Common App deadlines, writing prompts, financial-aid policies, and official Qatari government student-residence rules via qatar.northwestern.edu and Qatar’s official state portals before acting.',
        sourceUrls: ['https://www.qatar.northwestern.edu/admissions/undergraduate/application.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'Are SAT or ACT scores mandatory for Northwestern University in Qatar?',
        answerEn:
          'No. SAT and ACT submissions are optional on NU-Q’s Common Application for both domestic and international candidates.',
        sourceUrls: ['https://www.qatar.northwestern.edu/admissions/undergraduate/application.html'],
      },
      {
        questionEn: 'Which media and communication fields can undergraduates study at NU-Q?',
        answerEn:
          'Undergraduate study spans Communication, Journalism and Strategic Communication, AI and Media, and Film and Design in Doha’s Education City.',
        sourceUrls: ['https://www.qatar.northwestern.edu/academics/undergraduate/index.html'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['northwestern-university-in-qatar', 'georgetown-university-in-qatar', 'carnegie-mellon-university-in-qatar'],
    relatedGuideSlugs: [
      'georgetown-university-in-qatar-admission-guide',
      'carnegie-mellon-university-in-qatar-admission-guide',
      'qatar-student-visa-guide',
    ],
    sources: [
      { label: 'Northwestern University Facts (NU-Q Established 2008)', url: 'https://www.northwestern.edu/about/facts.html' },
      { label: 'About Northwestern University in Qatar — Education City', url: 'https://www.qatar.northwestern.edu/about/index.html' },
      { label: 'Undergraduate Majors & Minors — Northwestern Qatar', url: 'https://www.qatar.northwestern.edu/academics/undergraduate/index.html' },
      { label: 'Undergraduate Common Application & Testing — Northwestern Qatar', url: 'https://www.qatar.northwestern.edu/admissions/undergraduate/application.html' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Northwestern University in Qatar admission', 'NU-Q Doha Common App', 'Education City Journalism Doha'],
    tags: ['middle-east-admissions', 'middle-east-branch-campuses'],
  },
  {
    slug: 'weill-cornell-medicine-qatar-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Weill Cornell Medicine-Qatar (WCM-Q) Six- & Four-Year MD Guide',
    descriptionEn:
      'Admission to Weill Cornell Medicine-Qatar in Doha (est. 2001): Foundation, Six-Year Integrated MD (mandatory SAT/ACT + TOEFL/IELTS), and Four-Year Graduate MD.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Founded & degree awarded', value: '2001 in Doha, Qatar (Cornell University M.D. with Qatar Foundation)' },
      { label: 'Academic structure', value: 'Foundation Program; Two-Year Pre-Medical Curriculum; Four-Year Medical Curriculum' },
      { label: 'Six-Year MD exams', value: 'Official SAT or ACT + TOEFL (incl. Home Edition) or Academic IELTS (incl. UKVI)' },
    ],
    sections: [
      {
        headingEn: 'Education City medical school awarding the Cornell University M.D.',
        bodyEn:
          'Founded in 2001 through a partnership between Cornell University and Qatar Foundation in Doha, Weill Cornell Medicine-Qatar (WCM-Q) offers a Foundation Program, an integrated Six-Year Medical Program (combining a two-year Pre-Medical Curriculum with the four-year Medical Curriculum), and direct external entry into the Four-Year Medical Curriculum — culminating in the Cornell University Doctor of Medicine (M.D.) degree.\n\nApplications are submitted directly online to Weill Cornell Medicine-Qatar.',
        sourceUrls: [
          'https://qatar-weill.cornell.edu/our-story',
          'https://qatar-weill.cornell.edu/education-programs',
        ],
      },
      {
        headingEn: 'High-school Six-Year MD (SAT/ACT) & external Four-Year Medical entry',
        audience: 'domestic',
        bodyEn:
          'Secondary-school seniors apply directly to WCM-Q’s Six-Year Medical Program with official SAT or ACT scores alongside TOEFL or Academic IELTS where required. University graduates completing pre-medical coursework elsewhere apply directly to the Four-Year Medical Curriculum under Weill Cornell Medicine admission rules.',
        sourceUrls: [
          'https://qatar-weill.cornell.edu/admissions/medical-program/six-year-medical-program/requirements',
          'https://qatar-weill.cornell.edu/admissions/medical-program/four-year-medical-curriculum/requirements',
        ],
      },
      {
        headingEn: 'International SAT/ACT, TOEFL Home / IELTS UKVI & Qatar visas',
        audience: 'international',
        bodyEn:
          'International school-leavers submit official transcripts, official SAT or ACT results, and official TOEFL (including TOEFL Home Edition) or Academic IELTS (including IELTS UKVI) scores directly to WCM-Q for the Six-Year Medical Program; external bachelor’s graduates apply directly to the Four-Year Medical Curriculum.\n\nRules change frequently — verify current prerequisite science credits, test-score deadlines, and official Qatari government student-visa procedures via qatar-weill.cornell.edu and Qatar’s official portals before acting.',
        sourceUrls: [
          'https://qatar-weill.cornell.edu/admissions/medical-program/six-year-medical-program/procedure',
          'https://qatar-weill.cornell.edu/admissions/medical-program/four-year-medical-curriculum/requirements',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Weill Cornell Medicine-Qatar require SAT or ACT for the Six-Year Medical Program?',
        answerEn:
          'Yes. Official SAT or ACT scores are required for high-school applicants to WCM-Q’s Six-Year Medical Program alongside English proficiency where applicable.',
        sourceUrls: ['https://qatar-weill.cornell.edu/admissions/medical-program/six-year-medical-program/requirements'],
      },
      {
        questionEn: 'Are TOEFL Home Edition and IELTS UKVI accepted by WCM-Q?',
        answerEn:
          'WCM-Q’s Six-Year Medical Program procedure explicitly accepts official TOEFL (including the Home Edition) and Academic IELTS (including IELTS UKVI).',
        sourceUrls: ['https://qatar-weill.cornell.edu/admissions/medical-program/six-year-medical-program/procedure'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['weill-cornell-medicine-qatar', 'carnegie-mellon-university-in-qatar', 'rcsi-medical-university-of-bahrain'],
    relatedGuideSlugs: [
      'qatar-education-city-universities-guide',
      'medicine-and-health-sciences-in-the-gulf',
      'qatar-student-visa-guide',
    ],
    sources: [
      { label: 'Our Story — Weill Cornell Medicine-Qatar (Founded 2001)', url: 'https://qatar-weill.cornell.edu/our-story' },
      { label: 'Foundation & Six-Year Integrated Medical Programs — WCM-Q', url: 'https://qatar-weill.cornell.edu/education-programs' },
      { label: 'Six-Year Medical Program Requirements (SAT, ACT, TOEFL, IELTS) — WCM-Q', url: 'https://qatar-weill.cornell.edu/admissions/medical-program/six-year-medical-program/requirements' },
      { label: 'Six-Year Medical Program Procedure (TOEFL Home, IELTS UKVI) — WCM-Q', url: 'https://qatar-weill.cornell.edu/admissions/medical-program/six-year-medical-program/procedure' },
      { label: 'Four-Year Medical Curriculum Requirements — WCM-Q', url: 'https://qatar-weill.cornell.edu/admissions/medical-program/four-year-medical-curriculum/requirements' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Weill Cornell Medicine Qatar admission', 'WCM-Q Six Year Medical Program SAT', 'study MD Doha Education City'],
    tags: ['middle-east-admissions', 'middle-east-branch-campuses', 'gulf-professional-licensing'],
  },
  {
    slug: 'al-yamamah-university-riyadh-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Al Yamamah University (Riyadh) Guide: Qiyas/SAT, MBA & LLM',
    descriptionEn:
      'Al Yamamah University in Riyadh (licensed 2001): Engineering, Business, Law & Arts/Sciences, Qiyas or SAT 1 freshmen entry, YU EPT/IELTS/TOEFL, MBA, EMBA & LLM.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Location & milestones', value: 'Riyadh, Saudi Arabia (initial license 2001; opened 2004; university status 2008)' },
      { label: 'Colleges & deanship', value: 'College of Engineering; College of Business; College of Law; Deanship of Arts & Sciences' },
      { label: 'Freshman testing', value: 'Qiyas or SAT 1 + university admission test, English placement test & interview' },
      { label: 'Postgraduate degrees', value: 'MBA, Executive MBA (EMBA), and Master of Business Law (LLM)' },
    ],
    sections: [
      {
        headingEn: 'North Riyadh campus across Engineering, Business, Law & Arts/Sciences',
        bodyEn:
          'Initially licensed in 2001 in Riyadh (welcoming students in 2004 and attaining university status in 2008), Al Yamamah University (YU) delivers English-medium undergraduate and postgraduate education across its College of Engineering, College of Business, College of Law, and Deanship of Arts & Sciences.\n\nCandidates submit applications directly via Al Yamamah University’s electronic enrollment form and Graduate Admission Office.',
        sourceUrls: [
          'https://yu.edu.sa/about/about-yu/',
          'https://yu.edu.sa/academics/',
        ],
      },
      {
        headingEn: 'Saudi freshman Qiyas / SAT 1 track & MBA / EMBA / LLM entry',
        audience: 'domestic',
        bodyEn:
          'Freshman applicants submit the online enrollment form with their secondary certificate, a Qiyas or SAT 1 score, and complete YU’s admission test, English language placement test, and personal interview.\n\nPostgraduate candidates applying for the MBA, EMBA, or Master of Business Law (LLM) present a recognized bachelor’s degree, CV, and qualifying TOEFL, IELTS Academic, or Al Yamamah University English Placement Test (EPT) scores.',
        sourceUrls: [
          'https://yu.edu.sa/admission/freshmen-students/',
          'https://yu.edu.sa/academics/postgraduate/mba/',
          'https://yu.edu.sa/academics/postgraduate/llm/',
        ],
      },
      {
        headingEn: 'Foreign secondary MoE authentication, SAT 1 option & Saudi visas',
        audience: 'international',
        bodyEn:
          'Undergraduates holding non-Saudi high-school diplomas authenticate their certificates through the Saudi Ministry of Education, submit Qiyas or SAT 1 scores, and complete YU’s English placement test and interview; international MBA and LLM candidates lodge original bachelor’s transcripts, CVs, recommendations, and TOEFL, IELTS, or YU EPT results with Graduate Admissions.\n\nRules change frequently — verify current equivalency rules, EPT/IELTS bands, and Saudi student visa steps on yu.edu.sa and moe.gov.sa before acting.',
        sourceUrls: [
          'https://yu.edu.sa/admission/freshmen-students/',
          'https://yu.edu.sa/academics/postgraduate/llm/',
          SAUDI_MOE_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can Al Yamamah University freshmen submit SAT 1 instead of Saudi Qiyas?',
        answerEn:
          'Yes. YU’s freshman admission terms accept either Qiyas or SAT 1 scores alongside high-school credentials, placement testing, and an interview.',
        sourceUrls: ['https://yu.edu.sa/admission/freshmen-students/'],
      },
      {
        questionEn: 'Which master’s programmes are offered at Al Yamamah University in Riyadh?',
        answerEn:
          'Postgraduate offerings include the MBA, Executive MBA (EMBA), and Master of Business Law (LLM), accepting TOEFL, IELTS Academic, or the YU English Placement Test (EPT).',
        sourceUrls: [
          'https://yu.edu.sa/academics/postgraduate/mba/',
          'https://yu.edu.sa/academics/postgraduate/llm/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['al-yamamah-university', 'alfaisal-university', 'king-saud-university'],
    relatedGuideSlugs: [
      'alfaisal-university-admission-guide',
      'saudi-qiyas-gat-and-tahsili-tests-explained',
      'saudi-arabia-student-visa-guide',
    ],
    sources: [
      { label: 'About Al Yamamah University (Licensed 2001; Opened 2004)', url: 'https://yu.edu.sa/about/about-yu/' },
      { label: 'Colleges and Academic Affairs — Al Yamamah University', url: 'https://yu.edu.sa/academics/' },
      { label: 'Freshmen Admission Terms (Qiyas, SAT 1, Placement & Interview) — YU', url: 'https://yu.edu.sa/admission/freshmen-students/' },
      { label: 'MBA Admission Requirements (TOEFL, IELTS, YU EPT) — YU', url: 'https://yu.edu.sa/academics/postgraduate/mba/' },
      { label: 'Master of Business Law (LLM) Admission — Al Yamamah University', url: 'https://yu.edu.sa/academics/postgraduate/llm/' },
      { label: 'Ministry of Education — Kingdom of Saudi Arabia', url: SAUDI_MOE_URL },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Al Yamamah University Riyadh admission', 'YU Riyadh SAT Qiyas MBA LLM', 'private university Riyadh'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'saudi-higher-education-system-and-recognition'],
  },
  {
    slug: 'dar-al-hekma-university-jeddah-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Dar Al-Hekma University (Jeddah) Guide: 3 Schools, EST & Master’s',
    descriptionEn:
      'Non-profit Jeddah university Dar Al-Hekma (est. 1999): Design/Computing/Engineering, Business & Law, Behavioral/Health/Education, plus EST, TOEFL iBT & IELTS Indicator.',
    readMinutes: 5,
    keyFacts: [
      { label: 'City & status', value: 'Jeddah, Saudi Arabia (non-profit institution founded 1999)' },
      { label: 'Academic structure', value: 'Engineering, Computing & Design; Business & Law; Education, Health & Behavioral Sciences' },
      { label: 'Language proofs', value: 'English Skills Test (EST), TOEFL iBT, or IELTS Academic / IELTS Indicator' },
    ],
    sections: [
      {
        headingEn: 'Non-profit Jeddah schools spanning Design, Law & Behavioral Sciences',
        bodyEn:
          'Operating in Jeddah since 1999 as a non-profit university, Dar Al-Hekma University groups English-medium undergraduate majors and master’s specializations into three schools: the School of Engineering, Computing and Design; the School of Business & Law; and the School of Education, Health and Behavioral Sciences.\n\nProspective freshmen and postgraduate candidates file applications directly with Dar Al-Hekma’s Office of Admissions.',
        bullets: [
          'School of Engineering, Computing and Design',
          'School of Business & Law',
          'School of Education, Health and Behavioral Sciences',
        ],
        sourceUrls: [
          'https://www.dah.edu.sa/en/about/Pages/History.aspx',
          'https://www.dah.edu.sa/en/academics/Pages/default.aspx',
          'https://www.dah.edu.sa/en/admission/Pages/default.aspx',
        ],
      },
      {
        headingEn: 'Kingdom secondary diplomas, English Skills Test (EST) & master’s intake',
        audience: 'domestic',
        bodyEn:
          'School-leavers within Saudi Arabia apply with a certified high-school qualification and clear direct-entry language benchmarks using the institutional English Skills Test (EST), TOEFL iBT, or IELTS Academic (including IELTS Indicator). Bachelor’s graduates seeking master’s study apply through the Office of Admissions.',
        sourceUrls: [
          'https://www.dah.edu.sa/en/admission/Pages/un-admission-requirements.aspx',
          'https://www.dah.edu.sa/en/admission/Pages/default.aspx',
        ],
      },
      {
        headingEn: 'IB & American Diploma tracks, Saudi MoE equivalency & study visas',
        audience: 'international',
        bodyEn:
          'Holders of external curricula — such as the International Baccalaureate (IB) or American High School Diploma — or non-Saudi bachelor’s degrees upload dossiers to Dar Al-Hekma Admissions together with EST, TOEFL iBT, or IELTS results, and obtain Saudi Ministry of Education equivalency where credentials were awarded outside the Kingdom.\n\nRules change frequently — check current diploma cutoffs, EST/TOEFL/IELTS score tables, and Saudi educational visa steps on dah.edu.sa and moe.gov.sa before acting.',
        sourceUrls: [
          'https://www.dah.edu.sa/en/admission/Pages/un-admission-requirements.aspx',
          'https://www.dah.edu.sa/en/admission/Pages/default.aspx',
          SAUDI_MOE_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Dar Al-Hekma accept the English Skills Test (EST) or IELTS Indicator?',
        answerEn:
          'Dar Al-Hekma’s undergraduate language table accepts the English Skills Test (EST), TOEFL iBT, and Academic IELTS (or IELTS Indicator) for direct major placement.',
        sourceUrls: ['https://www.dah.edu.sa/en/admission/Pages/un-admission-requirements.aspx'],
      },
      {
        questionEn: 'Which three schools house degrees at Dar Al-Hekma University in Jeddah?',
        answerEn:
          'Programmes sit under the School of Engineering, Computing and Design, the School of Business & Law, and the School of Education, Health and Behavioral Sciences.',
        sourceUrls: ['https://www.dah.edu.sa/en/academics/Pages/default.aspx'],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts'],
    relatedCollegeSlugs: ['dar-al-hekma-university', 'effat-university', 'al-yamamah-university'],
    relatedGuideSlugs: [
      'effat-university-jeddah-admission-guide',
      'how-to-apply-to-universities-in-saudi-arabia',
      'saudi-arabia-student-visa-guide',
    ],
    sources: [
      { label: 'History of Dar Al-Hekma University (Non-Profit Institution in Jeddah)', url: 'https://www.dah.edu.sa/en/about/Pages/History.aspx' },
      { label: 'Three Academic Schools & Degrees — Dar Al-Hekma University', url: 'https://www.dah.edu.sa/en/academics/Pages/default.aspx' },
      { label: 'Admissions Overview (Established 1999) — Dar Al-Hekma University', url: 'https://www.dah.edu.sa/en/admission/Pages/default.aspx' },
      { label: 'Undergraduate Admission Requirements (IB, American, EST, TOEFL, IELTS) — DAH', url: 'https://www.dah.edu.sa/en/admission/Pages/un-admission-requirements.aspx' },
      { label: 'Ministry of Education — Kingdom of Saudi Arabia', url: SAUDI_MOE_URL },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Dar Al-Hekma University Jeddah admission', 'DAH Jeddah Design Law Health', 'English Skills Test EST DAH'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'architecture-design-and-creative-arts-in-the-gulf'],
  },
  {
    slug: 'national-university-of-science-and-technology-oman-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'National University of Science & Technology (NU Oman) Guide',
    descriptionEn:
      'NU Oman (formed 2018): Medicine & Health Sciences, Engineering, Pharmacy, International Maritime College Oman & Advanced Technology across 5 Oman campuses.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Formed & base', value: '2018 in Muscat, Oman (merging constituent colleges incl. CCE & OMC)' },
      { label: 'Five colleges', value: 'Medicine & Health Sciences; Engineering; Pharmacy; International Maritime College Oman; Advanced Technology' },
      { label: 'MD & UG screening', value: '12-year General Education Diploma (or Ministry-equivalent) + Doctor of Medicine selection interview' },
    ],
    sections: [
      {
        headingEn: 'Five Omani colleges from Medicine & Pharmacy to Maritime & Engineering',
        bodyEn:
          'Formed in 2018 in Muscat by merging established Omani specialist institutions (including Caledonian College of Engineering and Oman Medical College), the National University of Science and Technology (NU Oman) delivers English-medium bachelor’s, professional Doctor of Medicine (MD), and master’s programmes across five colleges: Medicine and Health Sciences, Engineering, Pharmacy, International Maritime College Oman, and Advanced Technology.\n\nApplications are lodged directly with NU Oman.',
        sourceUrls: [
          'https://nu.edu.om/history/',
          'https://nu.edu.om/academic-programs/',
        ],
      },
      {
        headingEn: 'Omani 12-year GED, MD selection interview & postgraduate STEM/Pharmacy',
        audience: 'domestic',
        bodyEn:
          'Omani school-leavers apply with a 12-year General Education Diploma (GED) meeting college subject combinations (either through Oman’s HEAC scholarship rounds or direct self-funded entry), with Doctor of Medicine candidates completing a mandatory selection interview.\n\nBachelor’s graduates apply directly to NU’s master’s programmes across Engineering, Pharmacy, and IT.',
        sourceUrls: [
          'https://nu.edu.om/admission/',
          'https://nu.edu.om/graduate-program/',
          OMAN_HEAC_URL,
        ],
      },
      {
        headingEn: 'Ministry letter of equivalence & NU International Students’ Office',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants present 12-year secondary certificates (accompanied by an Oman Ministry of Education letter of equivalence) or accredited bachelor’s degrees across NU’s five campuses, receiving visa and onboarding assistance from NU’s International Students’ Office.\n\nRules change frequently — verify current MD interview rounds, equivalency rules, and Royal Oman Police student visa procedures on nu.edu.om and rop.gov.om before acting.',
        sourceUrls: [
          'https://nu.edu.om/admission/',
          'https://nu.edu.om/international-students/',
          OMAN_ROP_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which maritime and clinical colleges belong to NU Oman?',
        answerEn:
          'NU Oman encompasses the College of Medicine and Health Sciences, College of Pharmacy, College of Engineering, International Maritime College Oman, and College of Advanced Technology.',
        sourceUrls: ['https://nu.edu.om/history/', 'https://nu.edu.om/academic-programs/'],
      },
      {
        questionEn: 'What extra step applies to Doctor of Medicine applicants at NU Oman?',
        answerEn:
          'Alongside a qualifying 12-year secondary diploma (and Oman Ministry equivalence for foreign boards), Doctor of Medicine applicants complete a selection interview.',
        sourceUrls: ['https://nu.edu.om/admission/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['national-university-of-science-and-technology-oman', 'university-of-technology-and-applied-sciences', 'sultan-qaboos-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-sultan-qaboos-university',
      'how-to-apply-to-universities-in-oman',
      'oman-bahrain-and-kuwait-student-visa-guide',
    ],
    sources: [
      { label: 'History of NU Oman (Established 2018 Merging CCE & OMC)', url: 'https://nu.edu.om/history/' },
      { label: 'Academic Programmes Across NU Colleges — NU Oman', url: 'https://nu.edu.om/academic-programs/' },
      { label: 'Undergraduate Admission (GED, Equivalence & MD Interview) — NU Oman', url: 'https://nu.edu.om/admission/' },
      { label: 'Graduate Programmes in Engineering, Pharmacy & IT — NU Oman', url: 'https://nu.edu.om/graduate-program/' },
      { label: 'International Students’ Office — NU Oman', url: 'https://nu.edu.om/international-students/' },
      { label: 'Higher Education Admission Centre (HEAC) — Oman', url: OMAN_HEAC_URL },
      { label: 'Royal Oman Police — Official English Portal', url: OMAN_ROP_URL },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NU Oman admission', 'National University of Science and Technology Muscat', 'International Maritime College Oman MD'],
    tags: ['middle-east-admissions', 'middle-east-universities'],
  },
  {
    slug: 'university-of-technology-and-applied-sciences-oman-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'UTAS Oman Admission Guide: 11 Branches, 6 Colleges & Master’s',
    descriptionEn:
      'University of Technology and Applied Sciences (UTAS Oman, Royal Decree 76/2020): 11 branches, 6 colleges, Deanship of Admissions & Registration, M.Tech, MBA & MEd.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Charter & network', value: 'Royal Decree 76/2020; Muscat headquarters + 11 branches across Oman' },
      { label: 'Six colleges', value: 'Engineering & Tech; Computing & Info Sciences; Economics & Business; Applied Sciences & Pharmacy; Creative Industries; Education' },
      { label: 'Postgraduate degrees', value: 'M.Tech, MBA, MSc, and M.Ed. via UTAS Postgraduate Admissions' },
    ],
    sections: [
      {
        headingEn: 'Eleven-branch Omani public technology & applied-sciences network',
        bodyEn:
          'Created in 2020 under Royal Decree 76/2020 and headquartered in Muscat with eleven branches nationwide, the University of Technology and Applied Sciences (UTAS) delivers English-taught diploma, advanced diploma, bachelor’s, and master’s programmes across six colleges: Engineering and Technology, Computing and Information Sciences, Economics and Business Administration, Applied Sciences and Pharmacy, Creative Industries, and Education.',
        sourceUrls: [
          'https://www.utas.edu.om/About/Overview',
          'https://www.utas.edu.om/Study/Colleges',
        ],
      },
      {
        headingEn: 'Omani GED admission via HEAC / Deanship & M.Tech / MBA / MSc / M.Ed.',
        audience: 'domestic',
        bodyEn:
          'Omani General Education Diploma holders enter diploma, advanced diploma, and bachelor’s pathways across UTAS branches under policies managed by the Deanship of Admissions and Registration (in coordination with Oman’s HEAC system) and complete Preparatory Studies placement where required.\n\nDomestic postgraduate applicants review M.Tech, MBA, MSc, and M.Ed. registration criteria directly on UTAS Postgraduate Admissions.',
        sourceUrls: [
          'https://www.utas.edu.om/Admission/Undergraduate',
          'https://www.utas.edu.om/Admission/Postgraduate',
          OMAN_HEAC_URL,
        ],
      },
      {
        headingEn: 'International & cooperation-scholarship seats and Oman visa rules',
        audience: 'international',
        bodyEn:
          'International undergraduate candidates — including cultural and scientific cooperation scholarship nominees — confirm eligibility and branch placement with UTAS’s Deanship of Admissions and Registration, while international master’s candidates review academic regulations and fee schedules on UTAS Postgraduate Admissions.\n\nRules change frequently — verify current international seat quotas, postgraduate regulations, and Royal Oman Police visa rules on utas.edu.om and rop.gov.om before acting.',
        sourceUrls: [
          'https://www.utas.edu.om/Admission/Undergraduate',
          'https://www.utas.edu.om/Admission/Postgraduate',
          OMAN_ROP_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many branches and academic colleges make up UTAS in Oman?',
        answerEn:
          'Established by Royal Decree 76/2020, UTAS spans eleven branches across Oman organized into six academic colleges.',
        sourceUrls: ['https://www.utas.edu.om/About/Overview', 'https://www.utas.edu.om/Study/Colleges'],
      },
      {
        questionEn: 'Which master’s degree types are listed by UTAS Postgraduate Admissions?',
        answerEn:
          'UTAS Postgraduate Admissions covers M.Tech, MBA, MSc, and M.Ed. programmes.',
        sourceUrls: ['https://www.utas.edu.om/Admission/Postgraduate'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-technology-and-applied-sciences', 'national-university-of-science-and-technology-oman', 'sohar-university'],
    relatedGuideSlugs: [
      'sohar-university-admission-guide',
      'dhofar-university-oman-admission-guide',
      'oman-bahrain-and-kuwait-student-visa-guide',
    ],
    sources: [
      { label: 'UTAS Overview (Royal Decree 76/2020; Eleven Branches)', url: 'https://www.utas.edu.om/About/Overview' },
      { label: 'Six Academic Colleges — UTAS Oman', url: 'https://www.utas.edu.om/Study/Colleges' },
      { label: 'Deanship of Admissions & Registration (Undergraduate) — UTAS', url: 'https://www.utas.edu.om/Admission/Undergraduate' },
      { label: 'Postgraduate Master’s Programmes & Registration — UTAS', url: 'https://www.utas.edu.om/Admission/Postgraduate' },
      { label: 'Higher Education Admission Centre (HEAC) — Oman', url: OMAN_HEAC_URL },
      { label: 'Royal Oman Police — Official English Portal', url: OMAN_ROP_URL },
    ],
    lastVerified: '2026-12-02',
    keywords: ['UTAS Oman admission', 'University of Technology and Applied Sciences Muscat', 'UTAS MTech MBA Oman'],
    tags: ['middle-east-admissions', 'middle-east-universities'],
  },
  {
    slug: 'bahrain-polytechnic-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Bahrain Polytechnic (Isa Town) Guide: Entry Tests, BQA & Master’s',
    descriptionEn:
      'Applying to Bahrain Polytechnic in Isa Town (est. 2008): Engineering, ICT, Business, Logistics & Maritime, Creative Media, on-campus English/Math entry tests & visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & charter', value: 'Isa Town, Bahrain (established 2008 by Royal Decree No. 65)' },
      { label: 'Five schools', value: 'Engineering; ICT; Business; Logistics & Maritime Studies; Creative Media' },
      { label: 'Selection steps', value: 'On-campus English & Mathematics entry tests, BQA National Exam consideration & programme interviews' },
    ],
    sections: [
      {
        headingEn: 'Isa Town applied polytechnic across Logistics, ICT, Media, Business & Eng',
        bodyEn:
          'Chartered in 2008 under Royal Decree No. 65 in Isa Town, Bahrain Polytechnic delivers English-taught diplomas, bachelor’s degrees, and master’s programmes across five schools: School of Engineering, School of ICT, School of Business, School of Logistics & Maritime Studies, and School of Creative Media.\n\nCandidates submit applications directly to Bahrain Polytechnic.',
        sourceUrls: [
          'https://www.polytechnic.bh/about-us/our-story/',
          'https://www.polytechnic.bh/academics/programmes/',
        ],
      },
      {
        headingEn: 'On-campus English & Math entry tests, BQA exams & master’s files',
        audience: 'domestic',
        bodyEn:
          'Bahraini secondary graduates apply directly with a high-school certificate and sit Bahrain Polytechnic’s on-campus English and Mathematics entry tests (plus programme interviews where required; Education & Training Quality Authority — BQA — National Examinations may also be weighed). Master’s applicants submit academic transcripts, medical clearance, and identity records.',
        sourceUrls: [
          'https://www.polytechnic.bh/admission/entry-requirements2/',
          'https://www.polytechnic.bh/admission/entry-test1/',
          'https://www.polytechnic.bh/academics/programmes/masters-programmes/',
        ],
      },
      {
        headingEn: 'Non-Bahraini equivalency, good-conduct / medical files & Bahrain eVisa',
        audience: 'international',
        bodyEn:
          'Non-Bahraini and foreign-curriculum undergraduate applicants complete the on-campus English and Mathematics entry tests and provide secondary equivalency certificates; non-Bahraini master’s candidates submit degree transcripts, foreign-credential equivalence, passport copies, good-conduct documentation, and a medical report.\n\nRules change frequently — verify current entry-test dates, equivalency rules, and Bahrain student eVisa requirements on polytechnic.bh and evisa.gov.bh before acting.',
        sourceUrls: [
          'https://www.polytechnic.bh/admission/entry-test1/',
          'https://www.polytechnic.bh/academics/programmes/masters-programmes/',
          BAHRAIN_EVISA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What entrance assessments are required for Bahrain Polytechnic undergraduate admission?',
        answerEn:
          'Applicants sit on-campus English and Mathematics entry tests alongside secondary transcript review (plus programme interviews where applicable and consideration of BQA National Examinations).',
        sourceUrls: [
          'https://www.polytechnic.bh/admission/entry-requirements2/',
          'https://www.polytechnic.bh/admission/entry-test1/',
        ],
      },
      {
        questionEn: 'What extra documents do non-Bahraini master’s applicants submit to Bahrain Polytechnic?',
        answerEn:
          'Non-Bahraini postgraduate candidates provide academic records, foreign degree equivalence, passport copies, good-conduct evidence, and a medical clearance report.',
        sourceUrls: ['https://www.polytechnic.bh/academics/programmes/masters-programmes/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['bahrain-polytechnic', 'university-of-bahrain', 'applied-science-university-bahrain'],
    relatedGuideSlugs: [
      'university-of-bahrain-admission-guide',
      'how-to-apply-to-universities-in-bahrain',
      'oman-bahrain-and-kuwait-student-visa-guide',
    ],
    sources: [
      { label: 'Our Story — Bahrain Polytechnic (Royal Decree No. 65 of 2008)', url: 'https://www.polytechnic.bh/about-us/our-story/' },
      { label: 'Academic Schools & Programmes — Bahrain Polytechnic', url: 'https://www.polytechnic.bh/academics/programmes/' },
      { label: 'Undergraduate Entry Requirements (Entry Tests, BQA & Interviews) — Bahrain Polytechnic', url: 'https://www.polytechnic.bh/admission/entry-requirements2/' },
      { label: 'On-Campus English & Mathematics Entry Tests — Bahrain Polytechnic', url: 'https://www.polytechnic.bh/admission/entry-test1/' },
      { label: 'Master’s Programmes Admission Documents — Bahrain Polytechnic', url: 'https://www.polytechnic.bh/academics/programmes/masters-programmes/' },
      { label: 'Kingdom of Bahrain Official Nationality, Passports & Residence eVisa Portal', url: BAHRAIN_EVISA_URL },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Bahrain Polytechnic Isa Town admission', 'Bahrain Polytechnic entry test Logistics ICT', 'study in Bahrain polytechnic'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'aviation-aerospace-and-logistics-in-the-gulf'],
  },
  {
    slug: 'applied-science-university-bahrain-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Applied Science University (ASU Bahrain) Admission Guide',
    descriptionEn:
      'Applied Science University in East Al-Ekir, Bahrain (est. 2004): English (CS, Engineering, Business Analytics) & Arabic (Law, Accounting, Politics) degrees + visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & decree', value: 'East Al-Ekir, Bahrain (2004 Council of Ministers Decree WD 140/2004)' },
      { label: 'Four colleges', value: 'Engineering; Administrative Sciences; Arts & Science; Law' },
      { label: 'Instruction languages', value: 'English (e.g. CS, Engineering, Business Analytics) & Arabic (e.g. Law, Accounting, Political Science)' },
      { label: 'Degree levels', value: 'Bachelor’s, master’s, and doctoral (PhD) programmes' },
    ],
    sections: [
      {
        headingEn: 'East Al-Ekir campus offering bilingual English & Arabic degree tracks',
        bodyEn:
          'Licensed in 2004 by Council of Ministers Decree WD 140/2004 in East Al-Ekir, Applied Science University (ASU Bahrain) confers bachelor’s, master’s, and PhD degrees across four colleges: Engineering, Administrative Sciences, Arts and Science, and Law.\n\nTeaching runs in both English (including Computer Science, Engineering, and Business Analytics) and Arabic (including Law, Accounting, and Political Science).',
        sourceUrls: [
          'https://www.asu.edu.bh/about-us/history-of-the-university/',
          'https://www.asu.edu.bh/colleges/',
          'https://www.asu.edu.bh/admissions-and-registration/prospective-students/',
        ],
      },
      {
        headingEn: 'Bahraini Directorate of Admissions & Registration enrollment',
        audience: 'domestic',
        bodyEn:
          'Domestic candidates apply directly through ASU Bahrain’s Directorate of Admissions and Registration with secondary-school certificates (or recognized prior degrees for master’s and PhD tracks) and complete programme-dependent English proficiency or placement checks.',
        sourceUrls: ['https://www.asu.edu.bh/admissions-and-registration/prospective-students/'],
      },
      {
        headingEn: 'International bilingual advisors, equivalency & Bahrain visa support',
        audience: 'international',
        bodyEn:
          'Overseas applicants work with ASU Bahrain’s Arabic- and English-speaking international student advisors to confirm foreign credential equivalency, housing options, and Bahrain student entry visa paperwork.\n\nRules change frequently — verify current programme teaching language, placement rules, and Bahrain student visa procedures on asu.edu.bh and evisa.gov.bh before acting.',
        sourceUrls: [
          'https://www.asu.edu.bh/international-students/',
          BAHRAIN_EVISA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which majors at ASU Bahrain are taught in English versus Arabic?',
        answerEn:
          'ASU Bahrain delivers programmes such as Computer Science, Engineering, and Business Analytics in English, and programmes such as Law, Accounting, and Political Science in Arabic.',
        sourceUrls: ['https://www.asu.edu.bh/admissions-and-registration/prospective-students/'],
      },
      {
        questionEn: 'How do international applicants arrange Bahrain student visas at ASU?',
        answerEn:
          'Dedicated Arabic- and English-speaking international student advisors at ASU Bahrain guide admitted overseas students through visa documentation and accommodation.',
        sourceUrls: ['https://www.asu.edu.bh/international-students/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['applied-science-university-bahrain', 'ahlia-university', 'university-of-bahrain'],
    relatedGuideSlugs: [
      'ahlia-university-admission-guide',
      'university-of-bahrain-admission-guide',
      'oman-bahrain-and-kuwait-student-visa-guide',
    ],
    sources: [
      { label: 'History of ASU Bahrain (Established 2004; Decree WD 140/2004)', url: 'https://www.asu.edu.bh/about-us/history-of-the-university/' },
      { label: 'Four Academic Colleges — Applied Science University Bahrain', url: 'https://www.asu.edu.bh/colleges/' },
      { label: 'Prospective Students & Programme Languages — ASU Bahrain', url: 'https://www.asu.edu.bh/admissions-and-registration/prospective-students/' },
      { label: 'International Students & Visa Guidance — ASU Bahrain', url: 'https://www.asu.edu.bh/international-students/' },
      { label: 'Kingdom of Bahrain Official Nationality, Passports & Residence eVisa Portal', url: BAHRAIN_EVISA_URL },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Applied Science University Bahrain admission', 'ASU East Al-Ekir Bahrain', 'ASU Bahrain English Arabic degrees'],
    tags: ['middle-east-admissions', 'middle-east-universities'],
  },
  {
    slug: 'australian-university-kuwait-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Australian University (AU Kuwait) Guide: 0–2, 2+2 & 0–4 Tracks',
    descriptionEn:
      'Australian University in Mishref, Kuwait (est. 2004; PUC accredited): Engineering, Business, Aviation & Maritime via eduGate across 0–2 Diploma, 2+2 & 0–4 Bachelor’s.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & heritage', value: 'Mishref, Kuwait (established 2004 as Australian College of Kuwait; PUC accredited)' },
      { label: 'Academic divisions', value: 'College of Engineering; College of Business; School of Aviation; Maritime' },
      { label: 'Entry pathways', value: '0–2 Diploma, 2+2 Bachelor’s articulation, and direct 0–4 Bachelor’s via eduGate Portal' },
    ],
    sections: [
      {
        headingEn: 'Mishref campus spanning Engineering, Business, Aviation & Maritime',
        bodyEn:
          'Founded in 2004 in Mishref as the Australian College of Kuwait and accredited by Kuwait’s Private Universities Council (PUC), Australian University (AU) delivers English-medium technical and degree education across its College of Engineering, College of Business, School of Aviation, and Maritime department.\n\nApplications are filed online via AU’s eduGate Portal across three structured pathways: 0–2 Diploma, 2+2 Bachelor’s (for diploma holders), and direct 0–4 Bachelor’s entry.',
        sourceUrls: [
          'https://www.au.edu.kw/about/',
          'https://www.au.edu.kw/academics/',
          'https://www.au.edu.kw/admissions/',
        ],
      },
      {
        headingEn: 'Kuwait secondary merit & 0–2 Diploma vs 2+2 / 0–4 Bachelor’s tracks',
        audience: 'domestic',
        bodyEn:
          'Kuwaiti high-school graduates and diploma holders apply through AU’s eduGate Portal into the 0–2 Diploma, 2+2 Bachelor’s completion track, or direct 0–4 Bachelor’s Degree pathway based on secondary GPA merit, stream prerequisites, and seat availability (including PUC internal scholarship rounds where eligible).',
        sourceUrls: [
          'https://www.au.edu.kw/admissions/',
          'https://www.au.edu.kw/admissions/4-year-bachelor-applicants/',
        ],
      },
      {
        headingEn: 'International 4-Year Bachelor & Diploma applicants via eduGate',
        audience: 'international',
        bodyEn:
          'International candidates apply directly online via eduGate for AU’s Diploma or 4-Year Bachelor’s programmes across Engineering, Business, Aviation, and Maritime studies, presenting authenticated secondary credentials for Kuwait Ministry equivalency.\n\nRules change frequently — verify current GPA cutoffs per pathway, equivalency paperwork, and official Kuwait government student residency rules via au.edu.kw and Kuwaiti state authorities before acting.',
        sourceUrls: [
          'https://www.au.edu.kw/admissions/',
          'https://www.au.edu.kw/admissions/4-year-bachelor-applicants/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do the 0–2, 2+2, and 0–4 pathways work at Australian University in Mishref?',
        answerEn:
          'Entrants can complete a two-year 0–2 Diploma first and articulate via the 2+2 track, or enter a four-year degree directly through the 0–4 Bachelor’s pathway depending on high-school merit and seats.',
        sourceUrls: [
          'https://www.au.edu.kw/admissions/',
          'https://www.au.edu.kw/admissions/4-year-bachelor-applicants/',
        ],
      },
      {
        questionEn: 'Does Australian University Kuwait teach Aviation and Maritime alongside Engineering and Business?',
        answerEn:
          'Yes — AU houses a dedicated School of Aviation and Maritime department alongside its Colleges of Engineering and Business.',
        sourceUrls: ['https://www.au.edu.kw/academics/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['australian-university-kuwait', 'american-university-of-the-middle-east', 'kuwait-college-of-science-and-technology'],
    relatedGuideSlugs: [
      'american-university-of-the-middle-east-admission-guide',
      'how-to-apply-to-universities-in-kuwait',
      'oman-bahrain-and-kuwait-student-visa-guide',
    ],
    sources: [
      { label: 'About Australian University Kuwait (Established 2004; PUC Accredited)', url: 'https://www.au.edu.kw/about/' },
      { label: 'Colleges, Aviation & Maritime — Australian University Kuwait', url: 'https://www.au.edu.kw/academics/' },
      { label: 'Admissions Tracks (0–2 Diploma, 2+2 & 0–4 Bachelor) — AU Kuwait', url: 'https://www.au.edu.kw/admissions/' },
      { label: '4-Year Bachelor Applicant Eligibility — AU Kuwait', url: 'https://www.au.edu.kw/admissions/4-year-bachelor-applicants/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Australian University Kuwait admission', 'AU Mishref Aviation Maritime Engineering', 'eduGate AU Kuwait 2+2'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'aviation-aerospace-and-logistics-in-the-gulf'],
  },
  {
    slug: 'kuwait-college-of-science-and-technology-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Kuwait College of Science & Technology (KCST) Admission Guide',
    descriptionEn:
      'KCST in Doha, Kuwait (inception 2015): BEng Electronics/Communications, Computer Engineering & BSc Computer Science, Maths/Physics/Cambridge tests & IELTS/TOEFL.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & inception', value: 'Doha area, Kuwait (inception 2015; first cohort 2016)' },
      { label: 'Three STEM degrees', value: 'BEng Electronics & Communications Engineering; BEng Computer Engineering; BSc Computer Science' },
      { label: 'Entrance & waivers', value: 'KCST Maths & Physics tests + Cambridge English Placement Test (waived by IELTS / TOEFL)' },
    ],
    sections: [
      {
        headingEn: 'Dedicated computing & engineering campus in Doha, Kuwait',
        bodyEn:
          'Established in 2015 in Kuwait’s Doha district (welcoming its inaugural intake in 2016), Kuwait College of Science and Technology (KCST) focuses specifically on English-medium bachelor’s degrees in Electronics and Communications Engineering, Computer Engineering, and Computer Science.\n\nCandidates apply directly through KCST Admissions (and Kuwait’s Private Universities Council — PUC — when applying for PUC scholarships).',
        sourceUrls: [
          'https://www.kcst.edu.kw/en/about',
          'https://www.kcst.edu.kw/en/academic/faculty-of-engineering-programs',
          'https://www.kcst.edu.kw/en/admissions',
        ],
      },
      {
        headingEn: 'Science-stream graduates, PUC scholarships & Cambridge/Maths/Physics tests',
        audience: 'domestic',
        bodyEn:
          'Science-stream high-school graduates in Kuwait apply directly to KCST (following PUC documentation rules if seeking state scholarship support) and sit entrance assessments in Mathematics, Physics, and the Cambridge English Placement Test — or waive the English placement test with qualifying IELTS Academic or TOEFL scores.',
        sourceUrls: [
          'https://www.kcst.edu.kw/en/admissions',
          'https://www.kcst.edu.kw/en/academic/english-language-unit',
        ],
      },
      {
        headingEn: 'Embassy / MOFA / Private Education attestation & IELTS/TOEFL waivers',
        audience: 'international',
        bodyEn:
          'Applicants graduating outside Kuwait authenticate their secondary certificates through the Kuwait Embassy, Ministry of Foreign Affairs, and Kuwait’s Department of Private Education equivalency office, sit KCST’s Maths and Physics entrance tests, and either take the Cambridge English Placement Test or claim exemption via qualifying IELTS Academic or TOEFL results.\n\nRules change frequently — verify current science-stream percentage cutoffs, attestation steps, and official Kuwait government residency rules via kcst.edu.kw and Kuwaiti authorities before acting.',
        sourceUrls: [
          'https://www.kcst.edu.kw/en/admission/high-school-graduates',
          'https://www.kcst.edu.kw/en/academic/english-language-unit',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which three bachelor’s degrees are offered at KCST Kuwait?',
        answerEn:
          'KCST awards the BEng in Electronics and Communications Engineering, BEng in Computer Engineering, and BSc in Computer Science.',
        sourceUrls: ['https://www.kcst.edu.kw/en/academic/faculty-of-engineering-programs'],
      },
      {
        questionEn: 'How do foreign high-school graduates certify transcripts and exempt KCST’s English test?',
        answerEn:
          'Foreign certificates are attested via the Kuwait Embassy, Ministry of Foreign Affairs, and Department of Private Education equivalency, while qualifying IELTS Academic or TOEFL scores exempt the Cambridge English Placement Test.',
        sourceUrls: ['https://www.kcst.edu.kw/en/admission/high-school-graduates'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['kuwait-college-of-science-and-technology', 'australian-university-kuwait', 'american-university-of-kuwait'],
    relatedGuideSlugs: [
      'australian-university-kuwait-admission-guide',
      'computer-science-and-ai-studies-in-the-gulf',
      'oman-bahrain-and-kuwait-student-visa-guide',
    ],
    sources: [
      { label: 'About KCST (First Cohort 2016) — Kuwait College of Science and Technology', url: 'https://www.kcst.edu.kw/en/about' },
      { label: 'Faculty of Engineering Programmes (Inception 2015) — KCST', url: 'https://www.kcst.edu.kw/en/academic/faculty-of-engineering-programs' },
      { label: 'Approved Admission Policies & PUC Documentation — KCST', url: 'https://www.kcst.edu.kw/en/admissions' },
      { label: 'High School Graduate Certification & IELTS/TOEFL Exemption — KCST', url: 'https://www.kcst.edu.kw/en/admission/high-school-graduates' },
      { label: 'Maths, Physics & Cambridge English Placement Test — KCST', url: 'https://www.kcst.edu.kw/en/academic/english-language-unit' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['KCST Kuwait admission', 'Kuwait College of Science and Technology Computer Engineering', 'KCST Cambridge placement IELTS'],
    tags: ['middle-east-admissions', 'middle-east-universities'],
  },
  {
    slug: 'middle-east-university-jordan-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Middle East University (MEU Amman) Guide: 9 Faculties & Master’s',
    descriptionEn:
      'Middle East University in Amman, Jordan (est. 2005): 9 faculties across Pharmacy, Law, Engineering/Design, IT, Media & Nursing, Tawjihi cutoffs, and Thesis/Comp Master’s.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Amman, Jordan (established 2005)' },
      { label: 'Nine faculties', value: 'Engineering & Design; IT; Business; Pharmacy; Allied Medical Sciences; Nursing; Law; Media; Arts & Educational Sciences' },
      { label: 'Master’s formats', value: 'Comprehensive-Track and Thesis-Track master’s degrees' },
    ],
    sections: [
      {
        headingEn: 'Airport-road Amman campus across nine Arabic & English faculties',
        bodyEn:
          'Founded in 2005 in Amman, Jordan, Middle East University (MEU) delivers Arabic- and English-medium bachelor’s and master’s programmes across nine faculties: Engineering and Design, Information Technology, Business, Pharmacy, Allied Medical Sciences, Nursing, Law, Media, and Arts and Educational Sciences.\n\nUndergraduate and master’s candidates apply directly to Middle East University.',
        sourceUrls: [
          'https://www.meu.edu.jo/about-2019/meu-in-words/',
          'https://www.meu.edu.jo/admission/bachelor-programmes/university-faculties-and-majors-for-undergraduate-studies/',
        ],
      },
      {
        headingEn: 'Jordanian Tawjihi faculty thresholds & Comprehensive vs Thesis Master’s',
        audience: 'domestic',
        bodyEn:
          'Jordanian school-leavers apply directly with a General Secondary Education Certificate (Tawjihi) meeting their major’s statutory minimum average — elevated cutoffs govern Law, Pharmacy, and Engineering — and sit MEU Placement Tests.\n\nGraduate applicants choose between Comprehensive-Track and Thesis-Track master’s programmes using a recognized full-time bachelor’s degree meeting MEU standing rules.',
        sourceUrls: [
          'https://www.meu.edu.jo/admission/bachelor-programmes/admission-requirements-undergraduate-programme/',
          'https://www.meu.edu.jo/admission/masters-programmes/admission-requirements-graduate-programme/',
        ],
      },
      {
        headingEn: 'Non-Jordanian document certification & Jordan residency steps',
        audience: 'international',
        bodyEn:
          'Non-Jordanian undergraduate and master’s candidates submit secondary diplomas equivalent to Tawjihi or recognized full-time bachelor’s degrees and follow MEU’s document-certification and Jordanian Ministry equivalency rules.\n\nRules change frequently — verify current faculty minimum averages, document attestation steps, and Jordanian student residency regulations on meu.edu.jo and jordan.gov.jo before acting.',
        sourceUrls: [
          'https://www.meu.edu.jo/admission/bachelor-programmes/admission-requirements-undergraduate-programme/',
          'https://www.meu.edu.jo/admission/masters-programmes/admission-requirements-graduate-programme/',
          JORDAN_GOV_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which undergraduate faculties carry higher Tawjihi minimum averages at MEU Jordan?',
        answerEn:
          'Higher statutory Tawjihi minimum percentages apply to majors such as Law, Pharmacy, and Engineering compared with general faculties.',
        sourceUrls: [
          'https://www.meu.edu.jo/admission/bachelor-programmes/admission-requirements-undergraduate-programme/',
        ],
      },
      {
        questionEn: 'What two master’s degree tracks does Middle East University offer?',
        answerEn:
          'MEU offers both Comprehensive-Track and Thesis-Track master’s programmes requiring a recognized full-time bachelor’s degree.',
        sourceUrls: [
          'https://www.meu.edu.jo/admission/masters-programmes/admission-requirements-graduate-programme/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['middle-east-university-jordan', 'al-ahliyya-amman-university', 'applied-science-private-university'],
    relatedGuideSlugs: [
      'al-ahliyya-amman-university-admission-guide',
      'princess-sumaya-university-for-technology-admission-guide',
      'hashemite-university-zarqa-admission-guide',
    ],
    sources: [
      { label: 'MEU in Words (Established 2005 in Amman) — Middle East University', url: 'https://www.meu.edu.jo/about-2019/meu-in-words/' },
      { label: 'Undergraduate Faculties & Majors — Middle East University Jordan', url: 'https://www.meu.edu.jo/admission/bachelor-programmes/university-faculties-and-majors-for-undergraduate-studies/' },
      { label: 'Undergraduate Admission Requirements & Placement Tests — MEU', url: 'https://www.meu.edu.jo/admission/bachelor-programmes/admission-requirements-undergraduate-programme/' },
      { label: 'Master’s Admission Requirements (Comprehensive & Thesis Tracks) — MEU', url: 'https://www.meu.edu.jo/admission/masters-programmes/admission-requirements-graduate-programme/' },
      { label: 'Jordan Gate Official e-Government Portal', url: JORDAN_GOV_URL },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Middle East University Jordan admission', 'MEU Amman Pharmacy Law Media', 'MEU Jordan masters'],
    tags: ['middle-east-admissions', 'middle-east-universities'],
  },
];
