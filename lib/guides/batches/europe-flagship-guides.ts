import type { Guide } from '@/lib/guides';

const NORWAY_UDI = 'https://www.udi.no/en/want-to-apply/studies/studietillatelse/';
const NORWAY_LANEKASSEN = 'https://lanekassen.no/en-US/grants-and-loans/';
const NORWAY_SAMORDNA = 'https://www.samordnaopptak.no/english/';
const FINLAND_OPINTOPOLKU = 'https://opintopolku.fi/konfo/en/';
const FINLAND_PERMIT = 'https://enterfinland.fi/eServices/info/studypermit';
const FINLAND_KELA = 'https://www.kela.fi/students';
const SWEDEN_UNIADMISSIONS = 'https://www.universityadmissions.se/intl/start';
const SWEDEN_CSN = 'https://www.csn.se/languages/english/the-right-to-swedish-student-finance.html';
const SWEDEN_PERMIT = 'https://studyinsweden.se/moving-to-sweden/permits-visas/';
const DENMARK_OPTAGELSE = 'https://www.optagelse.dk/';
const DENMARK_SU = 'https://www.su.dk/english/';
const DENMARK_SIRI = 'https://nyidanmark.dk/en-GB/You-want-to-apply/Study/Higher-education';
const GERMANY_HOCHSCHULSTART = 'https://www.hochschulstart.de/';
const GERMANY_UNI_ASSIST = 'https://www.uni-assist.de/en/';
const GERMANY_BAFOG =
  'https://www.xn--bafg-7qa.de/bafoeg/de/das-bafoeg-alle-infos-auf-einen-blick/das-bafoeg-alle-infos-auf-einen-blick_node.html';
const GERMANY_VISA = 'https://www.make-it-in-germany.com/en/study-vocational-training/studies-in-germany/visa';
const SWITZERLAND_SEM = 'https://www.sem.admin.ch/en/faq-entry';
const SWITZERLAND_UNIVERSITIES =
  'https://www.swissuniversities.ch/en/themen/zulassung/zulassung-universitaere-hochschulen';
const AUSTRIA_OEAD = 'https://oead.at/en/to-austria/entry-and-residence';
const NETHERLANDS_STUDIELINK = 'https://www.studielink.nl/en/';
const NETHERLANDS_DUO = 'https://duo.nl/particulier/student-finance/';
const NETHERLANDS_IND = 'https://ind.nl/en/residence-permits/study';
const BELGIUM_DOFI = 'https://dofi.ibz.be/en/themes/third-country-nationals/study';
const BELGIUM_MASTER_MIND = 'https://www.studyinflanders.be/scholarships/master-mind-scholarships';
const FRANCE_CAMPUS_GUIDE = 'https://www.campusfrance.org/en';
const FRANCE_CROUS = 'https://www.service-public.gouv.fr/particuliers/vosdroits/F12214?lang=en';
const FRANCE_VISA =
  'https://www.campusfrance.org/en/guide-scholarship-holder-visas-and-residence-permits';
const ITALY_VISA = 'https://vistoperitalia.esteri.it/';
const POLAND_UDSC = 'https://www.gov.pl/web/udsc-en';
const POLAND_NAWA = 'https://www.nawa.gov.pl/en/';
const HUNGARY_OIF =
  'https://oif.gov.hu/index.php?option=com_k2&view=item&layout=item&id=62&Itemid=816&lang=en';

export const EUROPE_FLAGSHIP_GUIDES: Guide[] = [
  {
    slug: 'how-to-get-admission-in-university-of-oslo',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Oslo Admission Guide: Samordna opptak, Søknadsweb & Visas',
    descriptionEn:
      'Step-by-step admissions guide to the University of Oslo (UiO): eight faculties, Norwegian-taught vs single English-taught bachelor’s track, Samordna opptak and Søknadsweb rounds, and UDI study permits.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Domestic bachelor’s portal', value: 'Samordna opptak (Norwegian-taught degrees)' },
      { label: 'Master’s & non-EU portal', value: 'Søknadsweb (early international deadline group)' },
      { label: 'Undergraduate language split', value: 'One Bachelor’s in English; all others require Norwegian' },
      { label: 'Statutory aid (eligible locals)', value: 'Lånekassen basic study support up to 480 studiepoeng' },
    ],
    sections: [
      {
        headingEn: 'Academic faculties in Norway’s capital & undergraduate language rules',
        bodyEn:
          'Founded in 1811, the University of Oslo (UiO) comprises faculties spanning Humanities (including Media and Communication), Law, Mathematics and Natural Sciences (Mathematics, Informatics, and Technology Systems), Medicine, Dentistry, Social Sciences, Educational Sciences, and related senate-listed academic divisions.\n\nProspective undergraduates should pay close attention to language of instruction: UiO runs only one English-taught Bachelor’s degree alongside its Norwegian-taught undergraduate catalogue, which requires documented Norwegian proficiency before admission.',
        sourceUrls: [
          'https://www.uio.no/english/about/facts/',
          'https://www.uio.no/english/about/organisation/',
          'https://www.uio.no/english/studies/admission/',
        ],
      },
      {
        headingEn: 'Norwegian, Nordic & EU/EEA entry via Samordna opptak and Lånekassen',
        audience: 'domestic',
        bodyEn:
          'Norwegian, Nordic, EU/EEA, and Swiss candidates apply to Norwegian-taught undergraduate degrees through Norway’s centralised Samordna opptak portal after documenting Norwegian language competence, and apply for two-year Master’s degrees via Søknadsweb under the EU/EEA deadline window.\n\nEU/EEA/Swiss nationals continue to study without statutory international tuition fees, and eligible domestic residents coordinate student loans and conversion grants through Lånekassen.',
        sourceUrls: [
          'https://www.uio.no/english/studies/admission/',
          NORWAY_SAMORDNA,
          NORWAY_LANEKASSEN,
        ],
      },
      {
        headingEn: 'Non-EU Master’s tracks on Søknadsweb, tuition exemption & UDI permit',
        audience: 'international',
        bodyEn:
          'Applicants outside the EU/EEA and Switzerland generally focus on UiO’s English-taught Master’s degrees through Søknadsweb during the earlier international round, presenting recognised bachelor’s transcripts and IELTS or TOEFL scores.\n\nNon-EU/EEA degree students are subject to national tuition fees unless covered by a statutory exemption. After receiving an offer, third-country nationals apply for a Norwegian student residence permit (studietillatelse) via UDI with verified living-subsistence funds; rules change regularly — verify current requirements on udi.no before applying.',
        sourceUrls: [
          'https://www.uio.no/english/studies/admission/',
          NORWAY_UDI,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of Oslo offer English-taught undergraduate degrees?',
        answerEn:
          'UiO states that it offers Master’s programmes and one Bachelor’s programme taught in English; all other undergraduate programmes are taught in Norwegian and require documented Norwegian language competence.',
        sourceUrls: ['https://www.uio.no/english/studies/admission/'],
      },
      {
        questionEn: 'Which portal do international Master’s applicants use at UiO?',
        answerEn:
          'International and Master’s candidates apply through Søknadsweb in the admission group matching their citizenship (non-EU/EEA candidates apply in the earlier international round). Confirm dates on uio.no.',
        sourceUrls: ['https://www.uio.no/english/studies/admission/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-oslo', 'norwegian-university-of-science-and-technology', 'university-of-bergen'],
    relatedGuideSlugs: [
      'norway-university-admission-and-application-portal-explained',
      'nordic-domestic-student-aid-kela-finland-and-lanekassen-norway',
      'how-to-study-in-the-nordic-countries',
    ],
    sources: [
      { label: 'University of Oslo — Facts and Figures', url: 'https://www.uio.no/english/about/facts/' },
      { label: 'University of Oslo — Organisation & Faculties', url: 'https://www.uio.no/english/about/organisation/' },
      { label: 'University of Oslo — Admissions', url: 'https://www.uio.no/english/studies/admission/' },
      { label: 'Samordna opptak — Norwegian Universities and Colleges Admission Service', url: NORWAY_SAMORDNA },
      { label: 'Lånekassen — Grants and Loans in Norway', url: NORWAY_LANEKASSEN },
      { label: 'UDI — Study Permit (Studietillatelse) for Norway', url: NORWAY_UDI },
    ],
    lastVerified: '2026-12-01',
    keywords: ['University of Oslo admission', 'UiO Soknadsweb deadline', 'study in Norway English Masters'],
    tags: ['europe-admissions', 'europe-universities', 'nordics-admissions-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-ntnu',
    category: 'admissions',
    region: 'europe',
    titleEn: 'NTNU Norway Admission Guide: Engineering, GSU, Søknadsweb & Visas',
    descriptionEn:
      'How to apply to the Norwegian University of Science and Technology (NTNU) in Trondheim: eight engineering-to-arts faculties, GSU qualification, Samordna opptak vs Søknadsweb, and UDI rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Primary campus & city', value: 'Trondheim (with Gjøvik and Ålesund campuses)' },
      { label: 'Baseline entry check', value: 'Norway Higher Education Entrance Qualification (GSU)' },
      { label: 'Undergraduate portal', value: 'Samordna opptak (Norwegian-taught degrees)' },
      { label: 'Graduate portal', value: 'NTNU Søknadsweb (separate EU/EEA & non-EU rounds)' },
    ],
    sections: [
      {
        headingEn: 'Eight NTNU faculties built around technology, natural science & design',
        bodyEn:
          'Tracing its roots to 1910 in Trondheim, the Norwegian University of Science and Technology (NTNU) organises education and research across eight faculties: Architecture and Design, Humanities, Information Technology and Electrical Engineering, Engineering, Medicine and Health Sciences, Natural Sciences, Social and Educational Sciences, and Economics and Management.\n\nBecause NTNU hosts both three-year bachelor’s and five-year integrated sivilingeniør / master’s curricula in Norwegian alongside two-year international master’s tracks in English, applicants must select the right national or institutional portal by qualification.',
        sourceUrls: [
          'https://www.ntnu.edu/history',
          'https://www.ntnu.edu/faculties',
        ],
      },
      {
        headingEn: 'Domestic & Nordic entry via Samordna opptak and five-year engineering paths',
        audience: 'domestic',
        bodyEn:
          'Norwegian and Nordic applicants with upper-secondary diplomas meeting the Higher Education Entrance Qualification (GSU) apply for Norwegian-taught bachelor’s and integrated five-year engineering master’s degrees via Samordna opptak.\n\nCandidates who already hold a Nordic bachelor’s degree use NTNU’s Søknadsweb portal for two-year master’s tracks and check Lånekassen funding deadlines (15 November autumn / 15 March spring).',
        sourceUrls: [
          'https://www.ntnu.edu/studies/application',
          NORWAY_SAMORDNA,
          NORWAY_LANEKASSEN,
        ],
      },
      {
        headingEn: 'Non-EU postgraduate route on Søknadsweb, English tests & study permits',
        audience: 'international',
        bodyEn:
          'International applicants targeting NTNU’s two-year English-taught Master’s degrees apply directly on NTNU’s Søknadsweb portal within the published non-EU/EEA or EU/EEA deadline window, attaching GSU-comparable undergraduate transcripts, programme prerequisites, and IELTS or TOEFL scores.\n\nNon-EU/EEA students check current national tuition liability rules, scholarship announcements, and UDI study-permit financial requirements; rules are updated annually — always verify current conditions on udi.no and ntnu.edu.',
        sourceUrls: [
          'https://www.ntnu.edu/studies/application',
          NORWAY_UDI,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can non-Norwegian speakers apply to Bachelor’s engineering at NTNU?',
        answerEn:
          'NTNU’s Norwegian-taught bachelor’s and five-year integrated master’s degrees routed through Samordna opptak require Norwegian language proficiency alongside the Higher Education Entrance Qualification (GSU). International English-taught entry is centred on two-year Master’s programmes.',
        sourceUrls: ['https://www.ntnu.edu/studies/application'],
      },
      {
        questionEn: 'Which deadlines apply to NTNU English-taught Master’s degrees?',
        answerEn:
          'NTNU operates distinct Søknadsweb deadlines for non-EU/EEA citizens and EU/EEA/Swiss citizens. Verify exact annual dates and tuition exemption categories directly on ntnu.edu/studies/application.',
        sourceUrls: ['https://www.ntnu.edu/studies/application'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['norwegian-university-of-science-and-technology', 'university-of-oslo', 'western-norway-university-of-applied-sciences'],
    relatedGuideSlugs: [
      'norway-university-admission-and-application-portal-explained',
      'nordic-domestic-student-aid-kela-finland-and-lanekassen-norway',
      'how-tuition-free-public-universities-work-in-europe-by-country',
    ],
    sources: [
      { label: 'NTNU — History and Origins', url: 'https://www.ntnu.edu/history' },
      { label: 'NTNU — Faculties and Academic Units', url: 'https://www.ntnu.edu/faculties' },
      { label: 'NTNU — How to Apply (Samordna opptak & Søknadsweb)', url: 'https://www.ntnu.edu/studies/application' },
      { label: 'Samordna opptak — English Portal', url: NORWAY_SAMORDNA },
      { label: 'Lånekassen — Norwegian Student Financial Aid', url: NORWAY_LANEKASSEN },
      { label: 'UDI — Residence Permit for Studies in Norway', url: NORWAY_UDI },
    ],
    lastVerified: '2026-12-01',
    keywords: ['NTNU admission guide', 'NTNU Trondheim international Masters', 'Soknadsweb NTNU'],
    tags: ['europe-admissions', 'europe-universities', 'nordics-admissions-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-helsinki',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Helsinki Admission Guide: Studyinfo, SAT/IB & Permits',
    descriptionEn:
      'Complete admissions guide to the University of Helsinki: ten faculties, Finnish/Swedish/English teaching, SAT Group 1 vs IB/EB/Matriculation Group 2 bachelor’s selection, Studyinfo.fi, and Enter Finland.',
    readMinutes: 5,
    keyFacts: [
      { label: 'National portal', value: 'Studyinfo.fi (Opintopolku)' },
      { label: 'English Bachelor’s Group 1', value: 'SAT or ACT score-based selection route' },
      { label: 'English Bachelor’s Group 2', value: 'Finnish Matriculation, IB, EB or RP/DIA diploma route' },
      { label: 'Domestic support agency', value: 'Kela student grant, housing supplement & loan guarantee' },
    ],
    sections: [
      {
        headingEn: 'Ten comprehensive faculties and Helsinki’s three-language instruction model',
        bodyEn:
          'Founded in 1640, the University of Helsinki spans ten faculties: Agriculture and Forestry, Biological and Environmental Sciences, Educational Sciences, Humanities, Law, Medicine, Pharmacy, Science, Social Sciences, and Veterinary Medicine.\n\nBecause Finland maintains Finnish and Swedish as national languages while expanding global graduate study, the university teaches degree programmes in all three languages — Finnish, Swedish, and English — including English-taught Bachelor’s tracks and International Master’s programmes.',
        sourceUrls: [
          'https://www.helsinki.fi/en/about-us',
          'https://www.helsinki.fi/en/faculties-and-units',
          'https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes',
        ],
      },
      {
        headingEn: 'Finnish & EU/EEA pathways on Studyinfo.fi, Admission Group 2 & Kela aid',
        audience: 'domestic',
        bodyEn:
          'Finnish, EU/EEA, and Swiss candidates apply via Studyinfo.fi (Opintopolku) across Finnish-, Swedish-, or English-taught Bachelor’s and Master’s intakes.\n\nFor English-taught Bachelor’s degrees, applicants holding the Finnish Matriculation Examination, International Baccalaureate (IB), European Baccalaureate (EB), or Deutsche Internationale Abiturprüfung (DIA) can compete in Admission Group 2 alongside national certificate/entrance-exam selections. Eligible Finnish residents access Kela’s study grant, housing supplement, and €850/month bank loan guarantee.',
        sourceUrls: [
          'https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes',
          FINLAND_OPINTOPOLKU,
          FINLAND_KELA,
        ],
      },
      {
        headingEn: 'International January round, SAT/ACT Group 1 & Enter Finland permits',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA candidates typically apply during the January application period on Studyinfo.fi for autumn-start English-language Bachelor’s and International Master’s programmes.\n\nApplicants without a European Matriculation/IB/EB credential target Admission Group 1 for English Bachelor’s tracks using official SAT or ACT scores alongside verified secondary completion, while Master’s candidates document IELTS/TOEFL and bachelor’s prerequisites. Non-EU/EEA admittees apply through Enter Finland for a student residence permit with proof of funds and tuition coverage; rules evolve yearly — verify current requirements on enterfinland.fi.',
        sourceUrls: [
          'https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes',
          FINLAND_OPINTOPOLKU,
          FINLAND_PERMIT,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of Helsinki accept SAT scores for English-taught Bachelor’s degrees?',
        answerEn:
          'Yes. For English-taught Bachelor’s programmes, the University of Helsinki divides selection into Admission Group 1 (SAT or ACT test results) and Admission Group 2 (Finnish Matriculation, IB, EB, or DIA/RP certificates). Verify minimum score thresholds per track on helsinki.fi.',
        sourceUrls: ['https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes'],
      },
      {
        questionEn: 'Where do all applicants submit their University of Helsinki application?',
        answerEn:
          'Both Finnish/EU and non-EU/EEA candidates apply online through Finland’s national Studyinfo.fi (Opintopolku) platform within the published application period.',
        sourceUrls: [
          'https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes',
          FINLAND_OPINTOPOLKU,
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-helsinki', 'aalto-university', 'tampere-university', 'university-of-turku'],
    relatedGuideSlugs: [
      'finland-university-application-portal-studyinfo-explained',
      'nordic-domestic-student-aid-kela-finland-and-lanekassen-norway',
      'how-to-study-in-the-nordic-countries',
    ],
    sources: [
      { label: 'University of Helsinki — About Us', url: 'https://www.helsinki.fi/en/about-us' },
      { label: 'University of Helsinki — Faculties and Units', url: 'https://www.helsinki.fi/en/faculties-and-units' },
      {
        label: 'University of Helsinki — Apply to Bachelor’s and Master’s Programmes',
        url: 'https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes',
      },
      { label: 'Studyinfo.fi (Opintopolku) — Finnish National Admissions', url: FINLAND_OPINTOPOLKU },
      { label: 'Kela Finland — Student Financial Aid', url: FINLAND_KELA },
      { label: 'Enter Finland — Student Residence Permit Guide', url: FINLAND_PERMIT },
    ],
    lastVerified: '2026-12-01',
    keywords: ['University of Helsinki admission', 'Helsinki SAT Bachelor Group 1', 'Studyinfo Finland University of Helsinki'],
    tags: ['europe-admissions', 'europe-universities', 'nordics-admissions-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-aalto-university',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Aalto University Admission Guide: SAT/Assignments, Studyinfo & Visas',
    descriptionEn:
      'Admissions guide to Aalto University in Espoo: six multidisciplinary schools (Engineering, Business & Design), SAT vs IB/Matriculation vs creative preliminary assignments, Studyinfo.fi, and Enter Finland.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & structure', value: 'Espoo (Helsinki metro); six specialised schools formed in 2010' },
      { label: 'Tech/Business BSc criteria', value: 'SAT score or Finnish Matriculation / IB / EB certificates' },
      { label: 'Art & Design criteria', value: 'Preliminary creative assignments + interview stage' },
      { label: 'Language tests (Master’s/BSc)', value: 'IELTS Academic, TOEFL iBT or PTE Academic' },
    ],
    sections: [
      {
        headingEn: 'Six merged schools across technology, business & design in Espoo',
        bodyEn:
          'Formed in 2010 from the merger of Helsinki’s technology, economics, and art and design institutions, Aalto University operates six schools on its Otaniemi campus in Espoo: Engineering, Business, Chemical Engineering, Science, Electrical Engineering, and Arts, Design and Architecture.\n\nUnlike generalist Finnish universities, Aalto splits its English-taught undergraduate admission criteria strictly by discipline: business and technology options rely on standardised SAT results or European upper-secondary diplomas, whereas Art and Design tracks require preliminary creative assignments and evaluated interviews.',
        sourceUrls: [
          'https://www.aalto.fi/en/aalto-university/history',
          'https://www.aalto.fi/en/aalto-university/schools-departments-and-units',
          'https://www.aalto.fi/en/admission-services/apply-to-bachelors-programmes-in-english',
        ],
      },
      {
        headingEn: 'Finnish & EU/EEA routes on Studyinfo.fi and Kela subsistence aid',
        audience: 'domestic',
        bodyEn:
          'Finnish citizens and EU/EEA applicants apply online via Studyinfo.fi for English-, Finnish-, and Swedish-taught bachelor’s options, choosing between certificate-based routes (Finnish matriculation, IB, EB) or SAT/assignment admissions depending on track.\n\nEligible Finnish residents access tuition-free degree study alongside Kela study grants, housing supplements, and student loans, while two-year master’s candidates apply during Aalto’s winter intake window.',
        sourceUrls: [
          'https://www.aalto.fi/en/admission-services/apply-to-bachelors-programmes-in-english',
          FINLAND_OPINTOPOLKU,
          FINLAND_KELA,
        ],
      },
      {
        headingEn: 'International Studyinfo applications, Master’s intakes & Enter Finland',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA applicants apply via Studyinfo.fi during Aalto’s annual application periods for English-taught bachelor’s and two-year master’s programmes, submitting verified transcripts, SAT scores or design portfolios where applicable, and IELTS Academic, TOEFL iBT, or PTE Academic language results.\n\nFee-paying students check Aalto’s tuition scholarship waivers offered during the main application itself and submit an Enter Finland student residence permit application after acceptance; check current permit financial thresholds on enterfinland.fi before travelling.',
        sourceUrls: [
          'https://www.aalto.fi/en/admission-services/apply-to-masters-programmes',
          FINLAND_OPINTOPOLKU,
          FINLAND_PERMIT,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are all English-taught Bachelor’s degrees at Aalto selected by SAT score?',
        answerEn:
          'No. Technology and Business English-taught bachelor’s options use SAT scores or Finnish matriculation/IB/EB certificates, while Design and Media tracks in the School of Arts, Design and Architecture evaluate preliminary assignments and admissions tasks.',
        sourceUrls: ['https://www.aalto.fi/en/admission-services/apply-to-bachelors-programmes-in-english'],
      },
      {
        questionEn: 'Which English proficiency tests does Aalto accept?',
        answerEn:
          'Aalto accepts IELTS Academic, TOEFL iBT, and PTE Academic (among published exemptions for prior degrees taught in English in qualifying countries). Verify current scores and exemption rules on aalto.fi.',
        sourceUrls: ['https://www.aalto.fi/en/admission-services/apply-to-masters-programmes'],
      },
    ],
    relatedExamSlugs: ['sat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['aalto-university', 'university-of-helsinki', 'hanken-school-of-economics', 'arcada-university-of-applied-sciences'],
    relatedGuideSlugs: [
      'finland-university-application-portal-studyinfo-explained',
      'nordic-domestic-student-aid-kela-finland-and-lanekassen-norway',
      'science-bachelors-in-the-nordic-countries-in-english',
    ],
    sources: [
      { label: 'Aalto University — History and Merger', url: 'https://www.aalto.fi/en/aalto-university/history' },
      { label: 'Aalto University — Schools, Departments and Units', url: 'https://www.aalto.fi/en/aalto-university/schools-departments-and-units' },
      { label: 'Aalto University — Apply to Bachelor’s Programmes in English', url: 'https://www.aalto.fi/en/admission-services/apply-to-bachelors-programmes-in-english' },
      { label: 'Aalto University — Apply to Master’s Programmes', url: 'https://www.aalto.fi/en/admission-services/apply-to-masters-programmes' },
      { label: 'Studyinfo.fi — National Admissions Portal', url: FINLAND_OPINTOPOLKU },
      { label: 'Enter Finland — Study Permit Rules', url: FINLAND_PERMIT },
          { label: 'Kela Finland — Student Financial Aid', url: FINLAND_KELA },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Aalto University admission', 'Aalto SAT bachelor admission', 'Aalto design assignments Studyinfo'],
    tags: ['europe-admissions', 'europe-universities', 'nordics-admissions-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-lund-university',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Lund University Admission Guide: Antagning, UniversityAdmissions & Permits',
    descriptionEn:
      'Guide to applying to Lund University in Sweden: over 140 English-taught degrees across LTH Engineering, Science, Medicine, Law & Economics, Swedish national selection, and residence permits.',
    readMinutes: 5,
    keyFacts: [
      { label: 'English-taught portfolio', value: 'Over 140 Bachelor’s & Master’s programmes + ~800 standalone courses' },
      { label: 'National selection system', value: 'Universityadmissions.se / Antagning.se centralised priority ranking' },
      { label: 'Academic structure', value: 'Engineering (LTH), Science, Medicine, Law, Social Sciences, Arts & Economics' },
      { label: 'Swedish domestic student aid', value: 'CSN student grant & loan system for eligible Swedish/EU/EEA students' },
    ],
    sections: [
      {
        headingEn: 'Faculties in Skåne and Lund’s portfolio of 140+ English-taught degrees',
        bodyEn:
          'Founded in 1666 in southern Sweden, Lund University spans the Faculty of Engineering (LTH), Faculty of Science, Faculty of Medicine, Faculty of Law, Faculty of Social Sciences, Faculty of Fine and Performing Arts, and the School of Economics and Management.\n\nWhile traditional undergraduate degrees operate primarily in Swedish, Lund publishes more than 140 degree programmes at Bachelor’s and Master’s level — alongside roughly 800 freestanding courses — taught completely in English.',
        sourceUrls: [
          'https://www.lunduniversity.lu.se/about-university/university-glance',
          'https://www.lunduniversity.lu.se/about-university/faculties-departments-and-centres',
          'https://www.lunduniversity.lu.se/study/find-education',
        ],
      },
      {
        headingEn: 'Swedish & EU/EEA applicants on Antagning.se and CSN financing',
        audience: 'domestic',
        bodyEn:
          'Swedish and Nordic citizens, together with EU/EEA/Swiss residents who meet Swedish or English prerequisites, rank up to their allowed course preferences in one centralised Antagning.se / Universityadmissions.se application.\n\nAdmission depends strictly on published general and course-specific entry rules rather than unstructured interviews, and eligible domestic or EU students coordinate grants and loans through Sweden’s CSN portal.',
        sourceUrls: [
          'https://www.lunduniversity.lu.se/study/admission-degree-studies',
          SWEDEN_UNIADMISSIONS,
          SWEDEN_CSN,
        ],
      },
      {
        headingEn: 'International intake rounds, SI/Lund waivers & Swedish permit rules',
        audience: 'international',
        bodyEn:
          'International applicants check country-specific secondary or bachelor’s diploma rules plus English language equivalence on Universityadmissions.se and submit all ranked choices in the first autumn/winter international admission round.\n\nTuition-fee-paying applicants can be considered for Lund University Global Scholarships or external Swedish Institute awards. Once admitted, non-EU/EEA students apply for a residence permit for higher education via the Swedish Migration Agency (Migrationsverket) with documented living-cost coverage; confirm current permit rules directly on migrationsverket.se.',
        sourceUrls: [
          'https://www.lunduniversity.lu.se/study/admission-degree-studies',
          SWEDEN_UNIADMISSIONS,
          SWEDEN_PERMIT,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do students apply for English-taught degrees at Lund University?',
        answerEn:
          'All national and international applicants submit ranked degree choices through Sweden’s central portal (Universityadmissions.se / Antagning.se) rather than an isolated university form.',
        sourceUrls: [
          'https://www.lunduniversity.lu.se/study/admission-degree-studies',
          SWEDEN_UNIADMISSIONS,
        ],
      },
      {
        questionEn: 'Are undergraduate degrees offered in English at Lund University?',
        answerEn:
          'Yes. Alongside Swedish-taught undergraduate tracks, Lund offers selected international Bachelor’s degrees and more than 100 Master’s programmes in English (totalling over 140 degree programmes). Check current courses on lunduniversity.lu.se.',
        sourceUrls: ['https://www.lunduniversity.lu.se/study/find-education'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['lund-university', 'kth-royal-institute', 'chalmers-university-of-technology', 'uppsala-university'],
    relatedGuideSlugs: [
      'universityadmissions-se-sweden-application-portal-explained',
      'swedish-institute-scholarships-global-professionals-sisgp-guide',
      'eu-and-domestic-student-finance-duo-su-and-csn-explained',
    ],
    sources: [
      { label: 'Lund University — University at a Glance', url: 'https://www.lunduniversity.lu.se/about-university/university-glance' },
      { label: 'Lund University — Faculties, Departments and Centres', url: 'https://www.lunduniversity.lu.se/about-university/faculties-departments-and-centres' },
      { label: 'Lund University — Admission for Degree Studies', url: 'https://www.lunduniversity.lu.se/study/admission-degree-studies' },
      { label: 'Lund University — Find Education', url: 'https://www.lunduniversity.lu.se/study/find-education' },
      { label: 'Universityadmissions.se — Swedish National Portal', url: SWEDEN_UNIADMISSIONS },
      { label: 'Study in Sweden — Residence Permits and Visas', url: SWEDEN_PERMIT },
          { label: 'CSN — Swedish Student Finance', url: SWEDEN_CSN },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Lund University admission', 'Lund Universityadmissions.se', 'study in Sweden Lund English programs'],
    tags: ['europe-admissions', 'europe-universities', 'nordics-admissions-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-uppsala-university',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Uppsala University Admission Guide: Three Domains, English 6 & UniversityAdmissions',
    descriptionEn:
      'Step-by-step admissions guide to Uppsala University in Sweden: three disciplinary domains, Swedish 3 / TISUS vs English 6 (IELTS/TOEFL), Antagning.se / Universityadmissions.se, and study permits.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Disciplinary structure', value: 'Humanities & Social Sciences; Medicine & Pharmacy; Science & Technology' },
      { label: 'English prerequisite', value: 'Swedish upper-secondary English 6 (e.g. IELTS / TOEFL equivalent)' },
      { label: 'Swedish-taught requirement', value: 'Swedish 3 / TISUS proficiency test' },
      { label: 'Central portal', value: 'Antagning.se (domestic) & Universityadmissions.se (international)' },
    ],
    sections: [
      {
        headingEn: 'Sweden’s 1477 university & its three disciplinary domains',
        bodyEn:
          'Founded in 1477 north of Stockholm, Uppsala University groups its teaching faculties under three disciplinary domains: Humanities and Social Sciences, Medicine and Pharmacy, and Science and Technology (extending to Campus Gotland in Visby as well as Uppsala).\n\nEvery degree listing distinguishes carefully between programmes open through English 6 language proof and those requiring full Swedish proficiency at the TISUS / Swedish 3 standard.',
        sourceUrls: [
          'https://www.uu.se/en/about-uu/history',
          'https://www.uu.se/en/contact-and-organisation/department-and-units',
        ],
      },
      {
        headingEn: 'Swedish & EU/EEA entry via Antagning.se, Högskoleprovet & CSN aid',
        audience: 'domestic',
        bodyEn:
          'Domestic Swedish and Nordic applicants holding upper-secondary school grades (or Högskoleprovet university aptitude test scores) and Swedish 3 proficiency submit course priorities through Antagning.se.\n\nEU/EEA/Swiss candidates applying to English-taught Bachelor’s or Master’s tracks document citizenship for fee-exempt status and apply on Universityadmissions.se, while eligible students coordinate maintenance support through CSN.',
        sourceUrls: [
          'https://www.uu.se/en/study',
          SWEDEN_UNIADMISSIONS,
          SWEDEN_CSN,
        ],
      },
      {
        headingEn: 'International English-6 route, scholarships & Migrationsverket permits',
        audience: 'international',
        bodyEn:
          'Applicants outside the EU/EEA apply during the first international admission round on Universityadmissions.se, meeting both academic subject prerequisites and Sweden’s English 6 threshold via approved IELTS Academic, TOEFL iBT, or exempt degree qualifications.\n\nAdmitted fee-paying students must pay the first tuition instalment and apply to the Swedish Migration Agency (Migrationsverket) for a student residence permit with current maintenance bank funds; rules change regularly — verify current procedures on studyinsweden.se and migrationsverket.se.',
        sourceUrls: [
          'https://www.uu.se/en/study',
          SWEDEN_UNIADMISSIONS,
          SWEDEN_PERMIT,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What does English 6 mean for Uppsala University applicants?',
        answerEn:
          'English 6 is the Swedish upper-secondary English standard used across all Swedish universities; international candidates satisfy it through qualifying IELTS Academic / TOEFL scores or exempt upper-secondary/university schooling outlined on Universityadmissions.se.',
        sourceUrls: ['https://www.uu.se/en/study', SWEDEN_UNIADMISSIONS],
      },
      {
        questionEn: 'Can EU citizens study at Uppsala University without tuition fees?',
        answerEn:
          'Citizens of EU/EEA countries and Switzerland are exempt from Swedish application and tuition fees upon uploading verified citizenship proof on Universityadmissions.se.',
        sourceUrls: [SWEDEN_UNIADMISSIONS, 'https://www.uu.se/en/study'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['uppsala-university', 'lund-university', 'stockholm-university', 'karolinska-institute'],
    relatedGuideSlugs: [
      'universityadmissions-se-sweden-application-portal-explained',
      'how-to-study-in-sweden-complete-guide',
      'sweden-student-residence-permit-guide',
    ],
    sources: [
      { label: 'Uppsala University — History (1477)', url: 'https://www.uu.se/en/about-uu/history' },
      { label: 'Uppsala University — Departments and Units', url: 'https://www.uu.se/en/contact-and-organisation/department-and-units' },
      { label: 'Uppsala University — Study and Admissions', url: 'https://www.uu.se/en/study' },
      { label: 'Universityadmissions.se — International Application Portal', url: SWEDEN_UNIADMISSIONS },
      { label: 'CSN — Swedish Student Finance', url: SWEDEN_CSN },
      { label: 'Study in Sweden — Residence Permits & Visas', url: SWEDEN_PERMIT },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Uppsala University admission', 'Uppsala Universityadmissions.se English 6', 'study in Sweden Uppsala'],
    tags: ['europe-admissions', 'europe-universities', 'nordics-admissions-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-copenhagen',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Copenhagen Admission Guide: Optagelse.dk, Master’s Portal & SIRI',
    descriptionEn:
      'Official admissions guide to the University of Copenhagen (UCPH): 5 faculties, 78 Danish-taught bachelor’s tracks via Optagelse.dk, English-taught Master’s portal, SU funding, and SIRI permits.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Undergraduate catalogue', value: '78 Danish-taught Bachelor’s programmes (Studieprøven in Danish)' },
      { label: 'Bachelor’s portal', value: 'Optagelse.dk (Denmark national undergraduate system)' },
      { label: 'Master’s portal', value: 'University of Copenhagen Application Portal (Danish & English tracks)' },
      { label: 'Domestic student grant', value: 'SU (State Educational Grant and Loan Scheme)' },
    ],
    sections: [
      {
        headingEn: 'Five faculties in Copenhagen and the Bachelor’s vs Master’s language divide',
        bodyEn:
          'Established in 1479, the University of Copenhagen (UCPH) teaches across five faculties: Health and Medical Sciences, Humanities, Law, Science, and Social Sciences.\n\nA crucial distinction shapes admission planning: all 78 Bachelor’s programmes at UCPH are taught in Danish, requiring documented Danish language competence alongside upper-secondary maths/subject prerequisites, whereas the graduate school runs an extensive suite of English-taught two-year Master’s degrees.',
        sourceUrls: [
          'https://about.ku.dk/profile-history/',
          'https://about.ku.dk/organisation/faculties/',
          'https://www.ku.dk/studies/bachelor',
          'https://www.ku.dk/studies/masters',
        ],
      },
      {
        headingEn: 'Danish & EU/EEA pathways on Optagelse.dk and SU student support',
        audience: 'domestic',
        bodyEn:
          'Danish citizens and EU/EEA applicants with a Danish upper-secondary exam (or recognised foreign equivalent plus Studieprøven in Danish) apply for Bachelor’s admission on Denmark’s Optagelse.dk under Quota 1 (grade-point ranking) or Quota 2 (holistic subject/experience review).\n\nDomestic students holding Danish citizenship or qualifying EU worker status receive tuition-free university study and apply for statutory living stipends through SU (Statens Uddannelsesstøtte).',
        sourceUrls: [
          'https://www.ku.dk/studies/bachelor',
          DENMARK_OPTAGELSE,
          DENMARK_SU,
        ],
      },
      {
        headingEn: 'International Master’s applications, legal prerequisites & SIRI study permit',
        audience: 'international',
        bodyEn:
          'Non-Danish international students focus mainly on UCPH’s English-taught Master’s degrees through the University of Copenhagen Application Portal, demonstrating specific ECTS credits matching the target curriculum alongside IELTS Academic or TOEFL iBT scores.\n\nNon-EU/EEA admittees must pay tuition unless awarded a Danish government tuition waiver/grant and apply to the Danish Agency for International Recruitment and Integration (SIRI) on nyidanmark.dk for a student residence permit; check current permit rules and fees directly on nyidanmark.dk.',
        sourceUrls: [
          'https://www.ku.dk/studies/masters',
          DENMARK_SIRI,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of Copenhagen offer Bachelor’s degrees taught solely in English?',
        answerEn:
          'No. The University of Copenhagen states that all 78 of its Bachelor’s degree programmes are taught in Danish and require documented Danish proficiency (such as Studieprøven) before admission; English-taught degrees are offered at Master’s level.',
        sourceUrls: ['https://www.ku.dk/studies/bachelor', 'https://www.ku.dk/studies/masters'],
      },
      {
        questionEn: 'How does quota admission work on Optagelse.dk in Denmark?',
        answerEn:
          'Danish Bachelor’s intake splits seats between Quota 1 (weighted solely by qualifying exam grade average) and Quota 2 (broader assessment of academic prerequisites, tests, and relevant experience). Verify programme quota rules on ku.dk.',
        sourceUrls: ['https://www.ku.dk/studies/bachelor', DENMARK_OPTAGELSE],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-copenhagen', 'copenhagen-business-school', 'technical-university-of-denmark', 'aarhus-university'],
    relatedGuideSlugs: [
      'denmark-university-application-portal-and-admission-explained',
      'eu-and-domestic-student-finance-duo-su-and-csn-explained',
      'how-to-study-in-the-nordic-countries',
    ],
    sources: [
      { label: 'University of Copenhagen — Profile and History', url: 'https://about.ku.dk/profile-history/' },
      { label: 'University of Copenhagen — Faculties', url: 'https://about.ku.dk/organisation/faculties/' },
      { label: 'University of Copenhagen — Bachelor’s Admissions', url: 'https://www.ku.dk/studies/bachelor' },
      { label: 'University of Copenhagen — Master’s Programmes', url: 'https://www.ku.dk/studies/masters' },
      { label: 'Optagelse.dk — Danish National Undergraduate Admissions', url: DENMARK_OPTAGELSE },
      { label: 'New to Denmark (SIRI) — Higher Education Study Permits', url: DENMARK_SIRI },
          { label: 'SU — Danish State Educational Grant and Loan Scheme', url: DENMARK_SU },
    ],
    lastVerified: '2026-12-01',
    keywords: ['University of Copenhagen admission', 'UCPH Optagelse.dk Masters portal', 'study in Denmark Copenhagen'],
    tags: ['europe-admissions', 'europe-universities', 'nordics-admissions-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-dtu-denmark',
    category: 'admissions',
    region: 'europe',
    titleEn: 'DTU Denmark Admission Guide: General Engineering BSc, MSc Portal & SIRI',
    descriptionEn:
      'Admissions guide to the Technical University of Denmark (DTU) in Kongens Lyngby: nine engineering departments, English-taught BSc in General Engineering via Optagelse.dk, MSc Ansøgningsportalen, and SU/SIRI.',
    readMinutes: 5,
    keyFacts: [
      { label: 'English-taught undergraduate', value: 'BSc in General Engineering via Optagelse.dk' },
      { label: 'Graduate engineering portal', value: 'Danish Digital Application Portal (Ansøgningsportalen)' },
      { label: 'Academic units', value: 'DTU Compute, Electro, Construct, Chemical, Energy, Bioengineering, Chemistry, Aqua, Entrepreneurship' },
      { label: 'Non-EU residence agency', value: 'SIRI (nyidanmark.dk) higher-education permit' },
    ],
    sections: [
      {
        headingEn: 'Polytechnic departments north of Copenhagen and dual-level English access',
        bodyEn:
          'Founded in 1829 in Kongens Lyngby just north of Copenhagen, the Technical University of Denmark (DTU) structures its engineering teaching and research around specialised institutes including DTU Compute, DTU Electro, DTU Construct, DTU Chemical Engineering, DTU Energy, DTU Bioengineering, DTU Chemistry, DTU Aqua, and DTU Entrepreneurship.\n\nUnlike Denmark’s traditional generalist universities, DTU teaches an undergraduate BSc in General Engineering fully in English alongside Danish-taught BSc/BEng pathways and an extensive MSc in Engineering catalogue in English.',
        sourceUrls: [
          'https://www.dtu.dk/english/about/profile',
          'https://www.dtu.dk/english/research/departments-and-groups',
          'https://www.dtu.dk/english/education',
        ],
      },
      {
        headingEn: 'Danish & EU/EEA entry on Optagelse.dk, BEng practical tracks & SU',
        audience: 'domestic',
        bodyEn:
          'Danish, Nordic, and EU/EEA applicants with mathematics, physics, and chemistry upper-secondary passes apply via Optagelse.dk for either the BSc in General Engineering or Danish-taught BSc and applied-engineering BEng degrees.\n\nDomestic students and qualifying EU/EEA citizens study tuition-free and coordinate monthly education grants via SU (su.dk) before progressing seamlessly into MSc tracks through Ansøgningsportalen.',
        sourceUrls: [
          'https://www.dtu.dk/english/education',
          DENMARK_OPTAGELSE,
          DENMARK_SU,
        ],
      },
      {
        headingEn: 'International BSc & MSc admissions, language proof & SIRI study permit',
        audience: 'international',
        bodyEn:
          'Non-Danish international undergraduates targeting the English-taught BSc in General Engineering submit applications through Optagelse.dk by Denmark’s Quota 2 international deadline, documenting high-school maths/science prerequisites and English B (IELTS/TOEFL equivalent).\n\nMSc candidates apply via Ansøgningsportalen directly to DTU’s engineering programmes with bachelor’s syllabi and ECTS breakdowns. Non-EU/EEA admittees pay statutory tuition unless holding a tuition waiver and submit a SIRI study-permit file on nyidanmark.dk; always check current permit rules and deadlines on dtu.dk and nyidanmark.dk.',
        sourceUrls: [
          'https://www.dtu.dk/english/education',
          'https://www.dtu.dk/english/education/graduate/application-and-admission',
          DENMARK_SIRI,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students study an English-taught engineering Bachelor’s at DTU?',
        answerEn:
          'Yes. DTU offers the BSc in General Engineering taught completely in English, applied for via Denmark’s central Optagelse.dk portal with international secondary qualification checks.',
        sourceUrls: ['https://www.dtu.dk/english/education'],
      },
      {
        questionEn: 'Do DTU MSc applicants use Optagelse.dk too?',
        answerEn:
          'No. Optagelse.dk is for undergraduate BSc and BEng degrees; MSc in Engineering applicants use Denmark’s postgraduate Ansøgningsportalen linked from DTU’s graduate admissions page.',
        sourceUrls: ['https://www.dtu.dk/english/education', 'https://www.dtu.dk/english/education/graduate/application-and-admission'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['technical-university-of-denmark', 'university-of-copenhagen', 'kth-royal-institute', 'tu-delft'],
    relatedGuideSlugs: [
      'denmark-university-application-portal-and-admission-explained',
      'eu-and-domestic-student-finance-duo-su-and-csn-explained',
      'engineering-courses-in-europe-for-international-students',
    ],
    sources: [
      { label: 'DTU — About DTU Profile', url: 'https://www.dtu.dk/english/about/profile' },
      { label: 'DTU — Departments and Groups', url: 'https://www.dtu.dk/english/research/departments-and-groups' },
      { label: 'DTU — Education and Programmes Overview', url: 'https://www.dtu.dk/english/education' },
      { label: 'DTU — MSc Application and Admission', url: 'https://www.dtu.dk/english/education/graduate/application-and-admission' },
      { label: 'Optagelse.dk — Danish Undergraduate Portal', url: DENMARK_OPTAGELSE },
      { label: 'New to Denmark (SIRI) — Higher Education Study Permits', url: DENMARK_SIRI },
          { label: 'SU — Danish State Educational Grant and Loan Scheme', url: DENMARK_SU },
    ],
    lastVerified: '2026-12-01',
    keywords: ['DTU Denmark admission', 'Technical University of Denmark BSc General Engineering', 'DTU MSc Ansogningsportalen'],
    tags: ['europe-admissions', 'europe-universities', 'nordics-admissions-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-tu-berlin',
    category: 'admissions',
    region: 'europe',
    titleEn: 'TU Berlin Admission Guide: Direct Portal, uni-assist, BAföG & German Visas',
    descriptionEn:
      'How admission works at Technische Universität Berlin: Faculties I–VII, German HZB direct/Hochschulstart channels vs uni-assist for international certificates, DSH/TestDaF, and Germany visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Faculty structure', value: 'Faculties I–VII from Humanities & Maths to Engineering, Planning & Management' },
      { label: 'German qualification route', value: 'Direct TU Berlin portal (+ Hochschulstart DoSV where NC applies)' },
      { label: 'Foreign qualification route', value: 'uni-assist submission for both Bachelor’s and Master’s degrees' },
      { label: 'Language exams', value: 'DSH / TestDaF for German tracks; IELTS / TOEFL for English MSc' },
    ],
    sections: [
      {
        headingEn: 'Berlin’s technical university across Faculties I to VII',
        bodyEn:
          'Tracing its academic lineage to 1879 in Berlin-Charlottenburg, Technische Universität Berlin (TU Berlin) organises teaching across seven faculties: Humanities and Educational Sciences (I), Mathematics and Natural Sciences (II), Process Sciences (III), Electrical Engineering and Computer Science (IV), Mechanical Engineering and Transport Systems (V), Planning Building Environment (VI), and Economics and Management (VII).\n\nWhich admissions portal you use depends strictly on where your highest secondary or bachelor’s qualification was issued — not on your passport alone.',
        sourceUrls: [
          'https://www.tu.berlin/en/about/history/history-of-the-university',
          'https://www.tu.berlin/en/about/organization/faculties-central-institutes',
        ],
      },
      {
        headingEn: 'Applicants with German Abitur/degrees on TU Berlin & Hochschulstart + BAföG',
        audience: 'domestic',
        bodyEn:
          'Candidates holding a German higher education entrance qualification (Abitur or Bildungsinländer HZB) apply for undergraduate entry through the TU Berlin application portal (paired with Hochschulstart DoSV ranking for Numerus Clausus courses), while holders of a first German university degree apply directly on TU Berlin’s portal for Master’s admission.\n\nEligible domestic residents fund living costs through BAföG grants and interest-free loans alongside Berlin semester-ticket social contributions.',
        sourceUrls: [
          'https://www.tu.berlin/en/studying/applying-and-enrolling/bachelors-application-enrollment',
          'https://www.tu.berlin/en/studying/applying-and-enrolling/masters-application-enrollment',
          GERMANY_HOCHSCHULSTART,
          GERMANY_BAFOG,
        ],
      },
      {
        headingEn: 'International certificates via uni-assist, language proof & visa steps',
        audience: 'international',
        bodyEn:
          'Applicants holding non-German secondary diplomas or foreign first degrees apply for both Bachelor’s and Master’s degrees at TU Berlin through uni-assist, which checks HZB equivalence (and Feststellungsprüfung / Studienkolleg need if applicable) alongside module-by-module Master’s prerequisites.\n\nGerman-taught tracks require DSH or TestDaF certificates, whereas English-taught MSc degrees verify IELTS or TOEFL. Third-country nationals needing a German study visa follow Auswärtiges Amt / Make it in Germany financial-proof and blocked-account guidelines; verify current rules on make-it-in-germany.com and tu.berlin.',
        sourceUrls: [
          'https://www.tu.berlin/en/studying/applying-and-enrolling/bachelors-application-enrollment',
          'https://www.tu.berlin/en/studying/applying-and-enrolling/masters-application-enrollment',
          GERMANY_UNI_ASSIST,
          GERMANY_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does TU Berlin require uni-assist for international Master’s applicants?',
        answerEn:
          'Yes. While holders of a German undergraduate degree apply directly on TU Berlin’s portal, candidates applying with a non-German Bachelor’s degree submit through uni-assist before TU Berlin’s examination board reviews subject credits.',
        sourceUrls: [
          'https://www.tu.berlin/en/studying/applying-and-enrolling/masters-application-enrollment',
          GERMANY_UNI_ASSIST,
        ],
      },
      {
        questionEn: 'Does TU Berlin accept TestAS or only school grades?',
        answerEn:
          'International undergraduate admission depends on HZB equivalence checked by uni-assist and programme-specific selection formulas; check individual Bachelor’s selection statutes and TestDAF/DSH or IELTS rules on tu.berlin.',
        sourceUrls: ['https://www.tu.berlin/en/studying/applying-and-enrolling/bachelors-application-enrollment'],
      },
    ],
    relatedExamSlugs: ['testdaf', 'testas', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['technical-university-of-berlin', 'free-university-of-berlin', 'rwth-aachen-university', 'tu-munich'],
    relatedGuideSlugs: [
      'uni-assist-application-guide',
      'bafoeg-german-federal-student-aid-grants-and-loans',
      'studienkolleg-do-i-need-it',
    ],
    sources: [
      { label: 'TU Berlin — History', url: 'https://www.tu.berlin/en/about/history/history-of-the-university' },
      { label: 'TU Berlin — Faculties and Central Institutes', url: 'https://www.tu.berlin/en/about/organization/faculties-central-institutes' },
      { label: 'TU Berlin — Bachelor’s Application & Enrollment', url: 'https://www.tu.berlin/en/studying/applying-and-enrolling/bachelors-application-enrollment' },
      { label: 'TU Berlin — Master’s Application & Enrollment', url: 'https://www.tu.berlin/en/studying/applying-and-enrolling/masters-application-enrollment' },
      { label: 'uni-assist — Application Service for Germany', url: GERMANY_UNI_ASSIST },
      { label: 'Make it in Germany — Student Visa Official Information', url: GERMANY_VISA },
          { label: 'Hochschulstart — Central German Admissions', url: GERMANY_HOCHSCHULSTART }, { label: 'BAföG — German Federal Student Aid', url: GERMANY_BAFOG },
    ],
    lastVerified: '2026-12-01',
    keywords: ['TU Berlin admission', 'TU Berlin uni-assist Masters Bachelors', 'Technische Universitaet Berlin application'],
    tags: ['europe-admissions', 'europe-universities', 'germany-admissions-systems-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-free-university-of-berlin',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Freie Universität Berlin Admission Guide: DoSV, uni-assist & Charité Split',
    descriptionEn:
      'Admissions guide to Freie Universität Berlin (FU Berlin): 12 academic departments plus shared Charité medical faculty, Hochschulstart DoSV vs uni-assist, BAföG, and German study visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Academic footprint', value: '12 departments & institutes + joint Charité medical faculty' },
      { label: 'German qualification route', value: 'FU Berlin application portal (+ Hochschulstart DoSV where NC applies)' },
      { label: 'Non-German diploma route', value: 'uni-assist portal for both Bachelor’s and Master’s' },
      { label: 'Campus district', value: 'Berlin-Dahlem (with Charité campuses across Berlin)' },
    ],
    sections: [
      {
        headingEn: 'Twelve Dahlem departments & shared Charité medical structure',
        bodyEn:
          'Founded in 1948 in Berlin, Freie Universität Berlin (FU Berlin) operates twelve departments spanning Biology, Chemistry, Pharmacy, Earth Sciences, Education and Psychology, History and Cultural Studies, Law, Mathematics and Computer Science, Philosophy and Humanities, Physics, Political and Social Sciences (Otto Suhr Institute), Veterinary Medicine, and the School of Business and Economics — alongside the shared Charité – Universitätsmedizin Berlin medical faculty.\n\nUndergraduate programmes operate chiefly in German (plus selective dual/international options), while Master’s degrees span both German-taught tracks and international English-language curricula.',
        sourceUrls: [
          'https://www.fu-berlin.de/en/universitaet/geschichte/veritas-lustitia-libertas/index.html',
          'https://www.fu-berlin.de/en/einrichtungen/fachbereiche/index.html',
        ],
      },
      {
        headingEn: 'Domestic Abitur/German degree applicants on Hochschulstart & BAföG',
        audience: 'domestic',
        bodyEn:
          'Applicants holding a German Abitur or first German university degree apply directly through the FU Berlin application portal, coordinating with Hochschulstart’s Dialogue-Oriented Service Procedure (DoSV) on unrestricted vs capacity-limited Numerus Clausus seats (and central ZVS/Hochschulstart quotas for Veterinary Medicine and shared Charité medicine).\n\nEligible German and EU/permanent-resident students fund their studies via federal BAföG grants and interest-free loans.',
        sourceUrls: [
          'https://www.fu-berlin.de/en/studium/bewerbung/index.html',
          GERMANY_HOCHSCHULSTART,
          GERMANY_BAFOG,
        ],
      },
      {
        headingEn: 'Foreign qualification admission through uni-assist & German visa rules',
        audience: 'international',
        bodyEn:
          'Applicants whose secondary certificate or previous university degree was earned outside Germany apply to FU Berlin through uni-assist by the published winter or summer semester deadline, enclosing certified translations, DSH or TestDaF proof (for German-taught programmes), or IELTS/TOEFL certificates (for English-taught graduate courses).\n\nNon-EU/EEA admittees prepare an Auswärtiges Amt / Make it in Germany national student visa file with blocked-account or sponsor solvency; verify current rules and embassy checklists on make-it-in-germany.com and fu-berlin.de.',
        sourceUrls: [
          'https://www.fu-berlin.de/en/studium/bewerbung/index.html',
          GERMANY_UNI_ASSIST,
          GERMANY_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do international students apply to Medicine at Charité if coming via FU Berlin?',
        answerEn:
          'Human medicine and dentistry in Berlin are run jointly through Charité – Universitätsmedizin Berlin: EU/EEA/Bildungsinländer applicants route through Hochschulstart’s central medicine quota, whereas non-EU international candidates follow the published uni-assist / Charité foreign-applicant procedure.',
        sourceUrls: [
          'https://www.fu-berlin.de/en/einrichtungen/fachbereiche/index.html',
          'https://www.fu-berlin.de/en/studium/bewerbung/index.html',
        ],
      },
      {
        questionEn: 'Who uses uni-assist vs FU Berlin’s own application portal?',
        answerEn:
          'Holders of German higher-education entrance qualifications or first German degrees use FU Berlin’s portal (plus Hochschulstart DoSV); applicants with foreign degrees or foreign school diplomas submit through uni-assist.',
        sourceUrls: ['https://www.fu-berlin.de/en/studium/bewerbung/index.html'],
      },
    ],
    relatedExamSlugs: ['testdaf', 'testas', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['free-university-of-berlin', 'charite-berlin', 'technical-university-of-berlin', 'lmu-munich'],
    relatedGuideSlugs: [
      'numerus-clausus-and-hochschulstart-germany-explained',
      'uni-assist-application-guide',
      'bafoeg-german-federal-student-aid-grants-and-loans',
    ],
    sources: [
      { label: 'Freie Universität Berlin — History (1948)', url: 'https://www.fu-berlin.de/en/universitaet/geschichte/veritas-lustitia-libertas/index.html' },
      { label: 'Freie Universität Berlin — Departments and Central Institutes', url: 'https://www.fu-berlin.de/en/einrichtungen/fachbereiche/index.html' },
      { label: 'Freie Universität Berlin — Application and Admission', url: 'https://www.fu-berlin.de/en/studium/bewerbung/index.html' },
      { label: 'Hochschulstart — Central German Admissions', url: GERMANY_HOCHSCHULSTART },
      { label: 'uni-assist — International Applications in Germany', url: GERMANY_UNI_ASSIST },
      { label: 'Make it in Germany — Visa for Studying in Germany', url: GERMANY_VISA },
          { label: 'BAföG — German Federal Student Aid', url: GERMANY_BAFOG },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Freie Universitaet Berlin admission', 'FU Berlin uni-assist Hochschulstart', 'study in Berlin FU'],
    tags: ['europe-admissions', 'europe-universities', 'germany-admissions-systems-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-bonn',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Bonn Admission Guide: Direct Portal, State Exams & Visas',
    descriptionEn:
      'How to apply to the University of Bonn in North Rhine-Westphalia: five major faculties (including Law, Maths & Medicine), Bonn online portal + Hochschulstart, DSH/TestDaF, and Germany study visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Five core faculties', value: 'Agriculture, Arts, Law & Economics, Mathematics & Natural Sciences, Medicine' },
      { label: 'Primary institutional portal', value: 'University of Bonn online application portal (+ Hochschulstart DoSV)' },
      { label: 'State-examined fields', value: 'Medicine, Dentistry, Pharmacy & Law (Staatsexamen)' },
      { label: 'Language benchmarks', value: 'DSH / TestDaF (German); IELTS / TOEFL (English-taught MSc/MA)' },
    ],
    sections: [
      {
        headingEn: 'North Rhine-Westphalia’s comprehensive research university in Bonn',
        bodyEn:
          'Founded in 1818 in the Rhineland city of Bonn, the Rheinische Friedrich-Wilhelms-Universität Bonn houses faculties across Agriculture, Arts, Law and Economics, Mathematics and Natural Sciences, Medicine, and related senate-listed academic divisions.\n\nAlongside Bologna Bachelor’s and Master’s degrees — including internationally oriented MSc/MA offerings in mathematics, economics, computer science, life sciences, and area studies — Bonn trains candidates in nationally regulated State Examination (Staatsexamen) tracks such as Medicine, Dentistry, Pharmacy, and Law.',
        sourceUrls: [
          'https://www.uni-bonn.de/en/university',
          'https://www.uni-bonn.de/en/university/organisation-and-institutions/faculties-research-centers-and-other-academic-units/faculties-and-research-institutes',
        ],
      },
      {
        headingEn: 'German & EU/EEA applicants on Bonn’s portal, Hochschulstart & BAföG',
        audience: 'domestic',
        bodyEn:
          'German citizens and EU/EEA applicants with qualifying school diplomas apply online through the University of Bonn application guide, linking via Hochschulstart where DoSV selection or federal Staatsexamen medical/pharmacy quotas apply.\n\nUnder North Rhine-Westphalia public higher-education rules, EU/EEA students generally pay social semester contributions rather than tuition fees and coordinate domestic subsistence support through BAföG.',
        sourceUrls: [
          'https://www.uni-bonn.de/en/studying/application-admission-and-enrollment',
          GERMANY_HOCHSCHULSTART,
          GERMANY_BAFOG,
        ],
      },
      {
        headingEn: 'International admission guide, HZB verification & student visa process',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA applicants follow the University of Bonn’s international application guide by programme-specific deadlines, providing verified secondary or bachelor’s credentials, DSH or TestDaF results for German-medium programmes, or IELTS/TOEFL where required for English-taught Master’s degrees.\n\nWait times for an Academic Evaluation Centre (APS) or diploma legalisation should be factored in early alongside Auswärtiges Amt / Make it in Germany student-visa requirements; verify up-to-date visa rules on make-it-in-germany.com.',
        sourceUrls: [
          'https://www.uni-bonn.de/en/studying/application-admission-and-enrollment',
          GERMANY_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of Bonn accept applications for State Examination degrees like Medicine or Law?',
        answerEn:
          'Yes. Alongside Bachelor’s and Master’s programmes, Bonn runs Staatsexamen curricula in Medicine, Dentistry, Pharmacy, and Law, governed by NRW and federal Hochschulstart or institutional quota channels.',
        sourceUrls: ['https://www.uni-bonn.de/en/studying/application-admission-and-enrollment'],
      },
      {
        questionEn: 'Are all Master’s programmes at the University of Bonn taught in German?',
        answerEn:
          'No. While most undergraduate and Staatsexamen degrees require German (DSH/TestDaF), Bonn offers a wide range of English-taught Master’s programmes across mathematics, sciences, economics, agriculture, and humanities; check programme pages on uni-bonn.de.',
        sourceUrls: ['https://www.uni-bonn.de/en/studying/application-admission-and-enrollment'],
      },
    ],
    relatedExamSlugs: ['testdaf', 'testas', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-bonn', 'rwth-aachen-university', 'university-of-freiburg', 'heidelberg-university'],
    relatedGuideSlugs: [
      'numerus-clausus-and-hochschulstart-germany-explained',
      'how-to-study-in-germany-complete-guide',
      'bafoeg-german-federal-student-aid-grants-and-loans',
    ],
    sources: [
      { label: 'University of Bonn — University Overview', url: 'https://www.uni-bonn.de/en/university' },
      {
        label: 'University of Bonn — Faculties and Research Institutes',
        url: 'https://www.uni-bonn.de/en/university/organisation-and-institutions/faculties-research-centers-and-other-academic-units/faculties-and-research-institutes',
      },
      { label: 'University of Bonn — Application, Admission and Enrollment', url: 'https://www.uni-bonn.de/en/studying/application-admission-and-enrollment' },
      { label: 'Hochschulstart — Central Portal', url: GERMANY_HOCHSCHULSTART },
      { label: 'BAföG — German Federal Student Aid', url: GERMANY_BAFOG },
      { label: 'Make it in Germany — Student Visa Rules', url: GERMANY_VISA },
    ],
    lastVerified: '2026-12-01',
    keywords: ['University of Bonn admission', 'Uni Bonn application international', 'Bonn Masters Germany'],
    tags: ['europe-admissions', 'europe-universities', 'germany-admissions-systems-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-zurich',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Zurich Admission Guide: Canton University Rules, German C1 & SEM',
    descriptionEn:
      'Admissions guide to the University of Zurich (UZH): six cantonal faculties, Swiss Matura vs international qualification checks, German C1 undergraduate rule, Master’s track, and SEM Swiss visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Governance & status', value: 'Canton of Zurich comprehensive university (est. 1833)' },
      { label: 'Six academic faculties', value: 'Law; Business/Economics/Informatics; Medicine; Vetsuisse; Arts & Social Sciences; Science' },
      { label: 'Bachelor’s language', value: 'German C1 required for undergraduate degrees' },
      { label: 'Swiss entry authority', value: 'State Secretariat for Migration (SEM) & cantonal migration office' },
    ],
    sections: [
      {
        headingEn: 'Switzerland’s largest cantonal university across six comprehensive faculties',
        bodyEn:
          'Founded by the Canton of Zurich in 1833, the University of Zurich (UZH) is structurally distinct from its federal neighbour ETH Zürich: UZH is a cantonal full-spectrum research university encompassing Law, Business/Economics/Informatics, Medicine, Vetsuisse (veterinary medicine), Arts and Social Sciences, and Science.\n\nProspective undergraduates must note that UZH’s Bachelor’s programmes are taught predominantly in German and enforce a C1 German proficiency standard before matriculation.',
        sourceUrls: [
          'https://www.uzh.ch/en/explore/portrait/history.html',
          'https://www.uzh.ch/en/explore/faculties.html',
          'https://www.uzh.ch/en/studies/application.html',
        ],
      },
      {
        headingEn: 'Swiss Matura holders, cantonal Medicine caps & cantonal grants',
        audience: 'domestic',
        bodyEn:
          'Applicants holding a Swiss federal or federally recognised cantonal Matura apply online directly through the UZH application portal, while candidates targeting Medicine, Dental Medicine, Chiropractic, or Veterinary Medicine must register earlier via swissuniversities for the national numeracy/aptitude cap.\n\nHolders of Swiss undergraduate degrees moving into consecutive Master’s studies enrol through UZH’s portal and review cantonal scholarship eligibility through Zurich’s stipend office.',
        sourceUrls: [
          'https://www.uzh.ch/en/studies/application.html',
          SWITZERLAND_UNIVERSITIES,
        ],
      },
      {
        headingEn: 'Foreign diplomas, ECUS/admission checks & Swiss national visa D (SEM)',
        audience: 'international',
        bodyEn:
          'International applicants holding foreign upper-secondary certificates or bachelor’s degrees submit through the UZH portal within earlier international deadlines so credentials can be vetted against swissuniversities country recognition rules (some foreign school diplomas require an additional entrance examination or university-study proof).\n\nEnglish-taught Master’s candidates document IELTS/TOEFL alongside subject-specific ECTS checks. Non-EU/EFTA admittees require a Swiss National Visa (Type D) cleared through cantonal migration authorities and the State Secretariat for Migration (SEM); verify current entry and subsistence proof rules on sem.admin.ch.',
        sourceUrls: [
          'https://www.uzh.ch/en/studies/application.html',
          SWITZERLAND_UNIVERSITIES,
          SWITZERLAND_SEM,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students study an English-taught Bachelor’s at the University of Zurich?',
        answerEn:
          'UZH Bachelor’s programmes require German C1 language competence (or bilingual Swiss proficiency), whereas Master’s and doctoral tracks include English-taught options; confirm each degree’s language of instruction on uzh.ch.',
        sourceUrls: ['https://www.uzh.ch/en/studies/application.html'],
      },
      {
        questionEn: 'How is UZH different from ETH Zürich for applicants?',
        answerEn:
          'UZH is a comprehensive cantonal university covering humanities, law, economics, sciences, and medicine (Est. 1833), while ETH Zürich is a federal institute focused on engineering, architecture, mathematics, and natural sciences.',
        sourceUrls: ['https://www.uzh.ch/en/explore/faculties.html'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'testdaf'],
    relatedCollegeSlugs: ['university-of-zurich', 'eth-zurich', 'university-of-basel', 'university-of-geneva'],
    relatedGuideSlugs: [
      'how-to-study-in-switzerland-from-india-complete-guide',
      'swiss-government-excellence-scholarships-guide',
      'apply-to-eth-zurich-international',
    ],
    sources: [
      { label: 'University of Zurich — History', url: 'https://www.uzh.ch/en/explore/portrait/history.html' },
      { label: 'University of Zurich — Faculties', url: 'https://www.uzh.ch/en/explore/faculties.html' },
      { label: 'University of Zurich — Application and Admission', url: 'https://www.uzh.ch/en/studies/application.html' },
      { label: 'swissuniversities — Admission to Swiss Universities', url: SWITZERLAND_UNIVERSITIES },
      { label: 'State Secretariat for Migration (SEM) — Swiss Entry & Visas', url: SWITZERLAND_SEM },
    ],
    lastVerified: '2026-12-01',
    keywords: ['University of Zurich admission', 'UZH international application', 'study in Zurich Switzerland'],
    tags: ['europe-admissions', 'europe-universities', 'more-european-universities'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-vienna',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Vienna Admission Guide: u:space, Legalisation & OeAD Permits',
    descriptionEn:
      'Step-by-step admissions guide to the University of Vienna (est. 1365): 16 faculties/centres, u:space EU/EEA vs non-EU deadlines, aptitude procedures, diploma legalisation, and OeAD residence rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Portal', value: 'u:space (studieren.univie.ac.at)' },
      { label: 'Breadth', value: '15+ faculties & centres spanning Law, CS, Humanities, Life Sciences & Business' },
      { label: 'Entrance procedures', value: 'Early registration mandatory for capacity-capped aptitude tests' },
      { label: 'Austrian residence guide', value: 'OeAD (oead.at) entry & student residence permit rules' },
    ],
    sections: [
      {
        headingEn: 'Central Europe’s 1365 comprehensive university across 15+ faculties',
        bodyEn:
          'Founded in 1365, the University of Vienna spans more than fifteen faculties and centres covering Law, Business/Economics/Statistics, Computer Science, Historical and Cultural Studies, Philology, Philosophy and Education, Psychology, Social Sciences, Communication, Mathematics, Physics, Chemistry, Earth Sciences, Life Sciences, Microbiology, and Teacher Education.\n\nMost Bachelor’s and Diploma degrees operate in German, whereas Master’s and doctoral tracks combine German options with a broad slate of English-taught degrees.',
        sourceUrls: [
          'https://www.univie.ac.at/en/about-us/organisation-and-structure',
          'https://studieren.univie.ac.at/en/applying-for-a-programme',
        ],
      },
      {
        headingEn: 'Austrian & EU/EEA entry on u:space and early aptitude test registration',
        audience: 'domestic',
        bodyEn:
          'Austrian, EU/EEA, and Swiss candidates apply online via the u:space portal within the EU/EEA deadline period, checking carefully whether high-demand programmes (such as Psychology, Informatics, Biology, Communication, or Economics) conduct an annual entrance/aptitude test whose registration closes months before regular enrolment.\n\nAustrian citizens and qualifying EU/EEA students benefit from regulated statutory fee exemptions within standard study periods.',
        sourceUrls: ['https://studieren.univie.ac.at/en/applying-for-a-programme'],
      },
      {
        headingEn: 'Non-EU deadlines, document legalisation & OeAD residence permits',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA candidates face significantly earlier u:space application deadlines and must submit properly legalised (Apostille or diplomatic authentication) transcripts, certified German/English translations, and proof of general university entrance qualification.\n\nGerman-taught degrees permit preparatory Vienna University Preparation Programme (VWU) placement where needed if only intermediate German is documented at application; verify rules on univie.ac.at. Non-EU admittees apply for an Austrian Student Residence Permit (Aufenthaltsbewilligung Studierender) documented on OeAD’s official portal; verify current financial thresholds and rules on oead.at.',
        sourceUrls: [
          'https://studieren.univie.ac.at/en/applying-for-a-programme',
          AUSTRIA_OEAD,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why do some University of Vienna Bachelor’s applications close much earlier than autumn?',
        answerEn:
          'Degree tracks subject to statutory capacity caps run compulsory aptitude/entrance procedures whose registration window on u:space closes in spring or early summer, even if you later submit final school transcripts.',
        sourceUrls: ['https://studieren.univie.ac.at/en/applying-for-a-programme'],
      },
      {
        questionEn: 'Do foreign diplomas need legalisation for the University of Vienna?',
        answerEn:
          'Yes. Non-EU/EEA applicants must supply country-specific diplomatic authentication or Hague Apostille legalisation and sworn translations as specified by u:space before formal admission can be issued.',
        sourceUrls: ['https://studieren.univie.ac.at/en/applying-for-a-programme'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'testdaf'],
    relatedCollegeSlugs: ['university-of-vienna', 'wu-vienna', 'tu-wien', 'medical-university-of-vienna'],
    relatedGuideSlugs: [
      'how-to-study-in-austria-complete-guide',
      'austrian-government-and-oead-scholarships-guide',
      'blocked-account-requirements-france-netherlands-austria',
    ],
    sources: [
      { label: 'University of Vienna — Organisation and Structure', url: 'https://www.univie.ac.at/en/about-us/organisation-and-structure' },
      { label: 'University of Vienna — Applying for a Programme (u:space)', url: 'https://studieren.univie.ac.at/en/applying-for-a-programme' },
      { label: 'OeAD — Entry and Residence in Austria for Students', url: AUSTRIA_OEAD },
    ],
    lastVerified: '2026-12-01',
    keywords: ['University of Vienna admission', 'u:space Univie application', 'study in Austria Vienna'],
    tags: ['europe-admissions', 'europe-universities', 'more-european-study-countries'],
  },
  {
    slug: 'how-to-get-admission-in-wu-vienna',
    category: 'admissions',
    region: 'europe',
    titleEn: 'WU Vienna Admission Guide: BBE English Track, 9 MSc Degrees & OeAD',
    descriptionEn:
      'Admissions guide to WU Vienna University of Economics and Business: 12 departments, English BSc Business & Economics (BBE) vs German BScs, 9 English MSc programmes, PhD supervisor route, and OeAD.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Specialisation focus', value: 'Economics, Business, Management, Information Systems & Business Law (est. 1898)' },
      { label: 'Undergraduate English track', value: 'Bachelor’s in Business and Economics (BBE) alongside German BSc degrees' },
      { label: 'Master’s English suite', value: 'Nine specialised English-taught MSc programmes' },
      { label: 'Application channel', value: 'WU Vienna rolling online selection rounds by programme' },
    ],
    sections: [
      {
        headingEn: 'Twelve business & law departments in Vienna & English BBE/MSc tracks',
        bodyEn:
          'Founded in 1898, WU Vienna University of Economics and Business concentrates its scholarship across twelve specialised departments covering Finance/Accounting/Statistics, Business Analytics, Economics, Global Business and Trade, Information Systems, Management, Marketing, Public/Private/Tax Law, Socioeconomics, and Strategy.\n\nUnlike Austria’s comprehensive universities, WU pairs German-taught undergraduate degrees in Business/Economics/Social Sciences and Business Law with one dedicated English-taught Bachelor’s Programme in Business and Economics (BBE), nine English-taught Master’s degrees, and three-year doctoral/PhD programmes.',
        sourceUrls: [
          'https://www.wu.ac.at/en/the-university/about-wu',
          'https://www.wu.ac.at/en/the-university/organizational-structure/academic-units/departments-institutes',
          'https://www.wu.ac.at/en/programs/masters-programs',
        ],
      },
      {
        headingEn: 'Domestic & EU selection rounds for BBE, WiSo, Business Law & MSc',
        audience: 'domestic',
        bodyEn:
          'Austrian and EU/EEA candidates apply directly through WU’s online portal for either the English BBE entrance exam or German-taught Business, Economics and Social Sciences (WiSo) and Business Law selections.\n\nDoctoral/PhD applicants follow separate research application steps requiring confirmation of supervision before enrolment.',
        sourceUrls: [
          'https://www.wu.ac.at/en/programs/bachelors-programs',
          'https://www.wu.ac.at/en/programs/doctoral-phd-programs',
        ],
      },
      {
        headingEn: 'International rolling MSc rounds, GMAT/GRE/English checks & OeAD visas',
        audience: 'international',
        bodyEn:
          'International candidates apply online across WU’s rolling priority deadlines for its nine English-taught MSc programmes or the annual BBE undergraduate intake, meeting quantitative/business ECTS prerequisites alongside published English proficiency and programme-specific GMAT/GRE or admissions-test criteria.\n\nOnce an offer is issued, non-EU/EEA admittees complete credential legalisation if required and apply for an Austrian Student Residence Permit documented via OeAD; always confirm latest dates and permit rules on wu.ac.at and oead.at.',
        sourceUrls: [
          'https://www.wu.ac.at/en/programs/application-and-admission',
          'https://www.wu.ac.at/en/programs/masters-programs',
          AUSTRIA_OEAD,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does WU Vienna offer an English-taught undergraduate business degree?',
        answerEn:
          'Yes. WU Vienna teaches the three-year Bachelor’s Programme in Business and Economics (BBE) completely in English alongside German-taught undergraduate tracks in WiSo and Business Law.',
        sourceUrls: ['https://www.wu.ac.at/en/programs/bachelors-programs'],
      },
      {
        questionEn: 'Can international PhD candidates apply to WU Vienna without prior faculty contact?',
        answerEn:
          'WU states that doctoral and PhD candidates require formal confirmation of academic supervision alongside admission steps; review structured PhD programme calls on wu.ac.at/en/programs/doctoral-phd-programs.',
        sourceUrls: ['https://www.wu.ac.at/en/programs/doctoral-phd-programs'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'gmat', 'gre'],
    relatedCollegeSlugs: ['wu-vienna', 'university-of-vienna', 'tu-wien', 'erasmus-university-rotterdam'],
    relatedGuideSlugs: [
      'how-to-study-in-austria-complete-guide',
      'austrian-government-and-oead-scholarships-guide',
      'business-and-mba-courses-in-europe',
    ],
    sources: [
      { label: 'WU Vienna — About WU (1898)', url: 'https://www.wu.ac.at/en/the-university/about-wu' },
      { label: 'WU Vienna — Departments and Institutes', url: 'https://www.wu.ac.at/en/the-university/organizational-structure/academic-units/departments-institutes' },
      { label: 'WU Vienna — Application and Admission', url: 'https://www.wu.ac.at/en/programs/application-and-admission' },
      { label: 'WU Vienna — Bachelor’s Programs', url: 'https://www.wu.ac.at/en/programs/bachelors-programs' },
      { label: 'WU Vienna — Master’s Programs', url: 'https://www.wu.ac.at/en/programs/masters-programs' },
      { label: 'OeAD — Entry and Residence in Austria', url: AUSTRIA_OEAD },
          { label: 'WU Vienna — Doctoral / PhD Programs', url: 'https://www.wu.ac.at/en/programs/doctoral-phd-programs' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['WU Vienna admission', 'WU Vienna BBE English Bachelors', 'WU Vienna MSc application'],
    tags: ['europe-admissions', 'europe-universities', 'more-european-study-countries'],
  },
  {
    slug: 'how-to-get-admission-in-utrecht-university',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Utrecht University Admission Guide: Studielink, OSIRIS, University College & IND',
    descriptionEn:
      'Admissions guide to Utrecht University (UU): seven faculties plus University College Utrecht, Dutch VWO vs foreign diploma review on Studielink + OSIRIS, DUO finance, and IND permits.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Academic structure', value: '7 research faculties + University College Utrecht (liberal arts & sciences)' },
      { label: 'National gateway', value: 'Studielink.nl (15 Jan deadline for numerus fixus)' },
      { label: 'Foreign-diploma upload', value: 'UU OSIRIS Online Application portal' },
      { label: 'Dutch student finance', value: 'DUO statutory loans/grants (eligible Dutch & EU students)' },
    ],
    sections: [
      {
        headingEn: 'Seven faculties plus University College Utrecht in the central Netherlands',
        bodyEn:
          'Established in 1636, Utrecht University (UU) integrates Geosciences, Humanities, Law/Economics/Governance, Medical Sciences, Science, Social and Behavioural Sciences, Veterinary Medicine, and its residential liberal arts honours college, University College Utrecht.\n\nEvery degree page distinguishes VWO-based domestic tracks (mostly Dutch-taught at Bachelor’s level plus selective English tracks) from UU’s international English-taught Master’s and Honours College portfolios.',
        sourceUrls: [
          'https://www.uu.nl/en/organisation/about-us/tradition-and-history/history',
          'https://www.uu.nl/en/organisation/governance-and-organisation/faculties',
        ],
      },
      {
        headingEn: 'Dutch VWO & EU applicants via Studielink, DigiD and DUO support',
        audience: 'domestic',
        bodyEn:
          'Holders of a Dutch VWO diploma register in Studielink using DigiD, meeting the 15 January deadline for capacity-restricted numerus fixus programmes and the standard 1 May deadline (including Matching activities) for non-selective degrees.\n\nEligible Dutch and qualifying EU/EEA students coordinate tuition fee status and monthly subsistence funding through DUO.',
        sourceUrls: [
          'https://www.uu.nl/en/bachelors',
          NETHERLANDS_STUDIELINK,
          NETHERLANDS_DUO,
        ],
      },
      {
        headingEn: 'Foreign credentials on OSIRIS Online Application & IND residence sponsorship',
        audience: 'international',
        bodyEn:
          'Applicants with non-Dutch diplomas begin by selecting their programme in Studielink, then immediately complete their academic file, VWO-equivalence transcripts, and IELTS or TOEFL scores in UU’s OSIRIS Online Application portal.\n\nBecause UU acts as a recognised sponsor under Dutch immigration law, non-EU/EEA admittees complete university-assisted MVV/VVR student residence permit filings with the Immigration and Naturalisation Service (IND) alongside living-expense deposits; confirm current permit rules directly on ind.nl and uu.nl.',
        sourceUrls: [
          'https://www.uu.nl/en/masters',
          NETHERLANDS_STUDIELINK,
          NETHERLANDS_IND,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why do international applicants use both Studielink and OSIRIS for Utrecht University?',
        answerEn:
          'Studielink serves as the national Dutch university enrolment switchboard, which then emails access credentials for UU’s own OSIRIS Online Application system where transcripts, diplomas, and English scores are uploaded.',
        sourceUrls: ['https://www.uu.nl/en/masters', NETHERLANDS_STUDIELINK],
      },
      {
        questionEn: 'What is University College Utrecht?',
        answerEn:
          'University College Utrecht is Utrecht University’s English-taught residential liberal arts and sciences undergraduate college with selective admission procedures alongside UU’s seven disciplinary faculties.',
        sourceUrls: ['https://www.uu.nl/en/organisation/governance-and-organisation/faculties', 'https://www.uu.nl/en/bachelors'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['utrecht-university', 'university-of-amsterdam', 'leiden-university', 'university-of-groningen'],
    relatedGuideSlugs: [
      'studielink-application-process-netherlands-explained',
      'university-colleges-liberal-arts-netherlands-guide',
      'netherlands-student-visa-and-residence-permit',
    ],
    sources: [
      { label: 'Utrecht University — History (1636)', url: 'https://www.uu.nl/en/organisation/about-us/tradition-and-history/history' },
      { label: 'Utrecht University — Faculties & UCU', url: 'https://www.uu.nl/en/organisation/governance-and-organisation/faculties' },
      { label: 'Utrecht University — Bachelor’s Admissions', url: 'https://www.uu.nl/en/bachelors' },
      { label: 'Utrecht University — Master’s Admissions', url: 'https://www.uu.nl/en/masters' },
      { label: 'Studielink — Official Netherlands Portal', url: NETHERLANDS_STUDIELINK },
      { label: 'IND — Dutch Student Residence Permits', url: NETHERLANDS_IND },
          { label: 'DUO (Netherlands) — Student Finance', url: NETHERLANDS_DUO },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Utrecht University admission', 'Utrecht OSIRIS Studielink', 'University College Utrecht admission'],
    tags: ['europe-admissions', 'europe-universities', 'netherlands-admissions-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-eindhoven-university-of-technology',
    category: 'admissions',
    region: 'europe',
    titleEn: 'TU Eindhoven (TU/e) Admission Guide: Studielink, Selection & IND Visas',
    descriptionEn:
      'Step-by-step admissions guide to Eindhoven University of Technology (TU/e): 9 engineering & science departments, Studielink + OSIRIS workflow, selection-and-placement tracks, and IND visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Focus & departments', value: 'Nine Brainport engineering, design & applied science departments (est. 1956)' },
      { label: 'Application route', value: 'Studielink.nl + TU/e OSIRIS international review' },
      { label: 'Maths & science benchmark', value: 'Dutch VWO Mathematics B / Physics / Chemistry or foreign equivalents' },
      { label: 'Language exams', value: 'IELTS / TOEFL (plus VWO-level English requirements)' },
    ],
    sections: [
      {
        headingEn: 'Brainport Eindhoven’s nine engineering, design & data departments',
        bodyEn:
          'Established in 1956 in the southern Dutch technology region of Eindhoven, Eindhoven University of Technology (TU/e) organises all undergraduate and graduate teaching across nine departments: Biomedical Engineering, Built Environment, Electrical Engineering, Industrial Design, Industrial Engineering and Innovation Sciences, Chemical Engineering and Chemistry, Applied Physics and Science Education, Mechanical Engineering, and Mathematics and Computer Science.\n\nUndergraduate BSc engineering curricula at TU/e run heavily in English, paired with research-intensive two-year MSc degrees closely tied to Brainport industry laboratories.',
        sourceUrls: [
          'https://www.tue.nl/en/our-university',
          'https://www.tue.nl/en/our-university/departments',
        ],
      },
      {
        headingEn: 'Dutch VWO/HBO applicants via Studielink, numerus fixus & DUO',
        audience: 'domestic',
        bodyEn:
          'Holders of a Dutch VWO diploma or qualifying HBO propedeuse register in Studielink, paying careful attention to whether an engineering bachelor’s track carries a numerus fixus cap requiring application by 15 January and ranked decentralised selection.\n\nDutch and EU/EEA students progress via Dutch statutory tuition tariffs and arrange student finance through DUO.',
        sourceUrls: [
          'https://www.tue.nl/en/education/become-a-tue-student/admission-and-enrollment',
          NETHERLANDS_STUDIELINK,
          NETHERLANDS_DUO,
        ],
      },
      {
        headingEn: 'International diploma evaluation in TU/e OSIRIS & IND permit sponsorship',
        audience: 'international',
        bodyEn:
          'Applicants with non-Dutch secondary or bachelor’s credentials apply first in Studielink, then upload diplomas, course descriptions, and English test scores (IELTS Academic or TOEFL iBT) into TU/e’s OSIRIS application portal for VWO-Mathematics-B/Physics equivalence verification.\n\nNon-EU/EEA admittees receive TU/e sponsorship guidance for their IND student residence permit (MVV/VVR) alongside statutory living-cost proof and institutional tuition payment; always verify latest rules on ind.nl and tue.nl.',
        sourceUrls: [
          'https://www.tue.nl/en/education/become-a-tue-student/admission-and-enrollment',
          NETHERLANDS_STUDIELINK,
          NETHERLANDS_IND,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does TU Eindhoven teach Bachelor of Science degrees in English?',
        answerEn:
          'Yes. Most Bachelor of Science and all Master of Science programmes at TU/e are taught in English, though strong Mathematics B (and Physics/Chemistry depending on major) is mandatory for admission.',
        sourceUrls: ['https://www.tue.nl/en/education/become-a-tue-student/admission-and-enrollment'],
      },
      {
        questionEn: 'Do non-Dutch applicants need Studielink before OSIRIS at TU/e?',
        answerEn:
          'Yes. Both BSc and MSc international applicants must first create an enrolment request in Studielink before completing document submission in TU/e’s OSIRIS portal.',
        sourceUrls: ['https://www.tue.nl/en/education/become-a-tue-student/admission-and-enrollment', NETHERLANDS_STUDIELINK],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['eindhoven-university-of-technology', 'tu-delft', 'utrecht-university', 'university-of-groningen'],
    relatedGuideSlugs: [
      'studielink-application-process-netherlands-explained',
      'numerus-fixus-selection-procedure-netherlands',
      'how-to-study-in-netherlands-complete-guide',
    ],
    sources: [
      { label: 'TU/e — Our University', url: 'https://www.tue.nl/en/our-university' },
      { label: 'TU/e — Departments', url: 'https://www.tue.nl/en/our-university/departments' },
      { label: 'TU/e — Admission and Enrollment', url: 'https://www.tue.nl/en/education/become-a-tue-student/admission-and-enrollment' },
      { label: 'Studielink — Dutch Higher Education Gateway', url: NETHERLANDS_STUDIELINK },
      { label: 'IND — Dutch Student Residence Permits', url: NETHERLANDS_IND },
          { label: 'DUO (Netherlands) — Student Finance', url: NETHERLANDS_DUO },
    ],
    lastVerified: '2026-12-01',
    keywords: ['TU Eindhoven admission', 'TU/e OSIRIS Studielink', 'Eindhoven engineering international admission'],
    tags: ['europe-admissions', 'europe-universities', 'netherlands-admissions-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-groningen',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Groningen (UG) Admission Guide: Studielink, OAS & Campus Fryslân',
    descriptionEn:
      'Admissions guide to the University of Groningen (est. 1614): eleven faculties plus University College Groningen & Campus Fryslân, Studielink + OAS portal, numerus fixus, and IND visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Faculties & regional campuses', value: 'Faculties across Groningen + University College Groningen + Campus Fryslân (Leeuwarden)' },
      { label: 'UG upload portal', value: 'Online Application System (OAS) paired with Studielink' },
      { label: 'Undergraduate Matching', value: 'Compulsory Study Choice Check on non-fixus Dutch & international BScs' },
      { label: 'Visa sponsorship', value: 'UG Immigration Service Desk for IND MVV/VVR filings' },
    ],
    sections: [
      {
        headingEn: 'Northern Dutch faculty network, UMCG hospital & Campus Fryslân in Leeuwarden',
        bodyEn:
          'Created in 1614, the University of Groningen (Rijksuniversiteit Groningen) unites disciplinary clusters spanning Economics and Business, Behavioural and Social Sciences, Arts, University Medical Center Groningen (UMCG), Law, Spatial Sciences, Science and Engineering, and Philosophy, reinforced by University College Groningen and its regional Campus Fryslân hub in Leeuwarden.\n\nBachelor’s cohorts study across both Dutch-medium clinical or legal curricula and broad English-medium business, spatial, engineering, and liberal-sciences degrees.',
        sourceUrls: [
          'https://www.rug.nl/about-ug/profile/',
          'https://www.rug.nl/about-ug/organization/faculties/',
        ],
      },
      {
        headingEn: 'Dutch VWO & EU enrolment rules, Study Choice Check & DUO funding',
        audience: 'domestic',
        bodyEn:
          'Graduates of Dutch VWO pre-university schools or approved HBO propaedeutic years register online in Studielink ahead of either fixed-capacity 15 January closing dates or the standard 1 May enrolment window, participating in Groningen’s Study Choice Check before final confirmation.\n\nDutch nationals and eligible EEA students pay statutory regulated tuition tariffs and manage maintenance financing and public-transit benefits via DUO.',
        sourceUrls: [
          'https://www.rug.nl/education/application-enrolment-tuition-fees/',
          NETHERLANDS_STUDIELINK,
          NETHERLANDS_DUO,
        ],
      },
      {
        headingEn: 'UG Online Application System (OAS) vs other Dutch portals & IND sponsorship',
        audience: 'international',
        bodyEn:
          'Unlike several Dutch universities that use OSIRIS, Groningen processes foreign secondary and bachelor’s credentials inside its dedicated Online Application System (OAS) right after the student lodges an initial Studielink request, auditing subject syllabi alongside English IELTS/TOEFL benchmarks.\n\nAccepted non-EEA candidates coordinate MVV/VVR residence-permit processing through UG’s Immigration Service Desk as an IND-recognised education sponsor; confirm financial proof figures on ind.nl and rug.nl.',
        sourceUrls: [
          'https://www.rug.nl/education/application-enrolment-tuition-fees/',
          NETHERLANDS_STUDIELINK,
          NETHERLANDS_IND,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What portal does the University of Groningen use for international uploads?',
        answerEn:
          'After selecting their programme in Studielink, non-Dutch diploma holders upload documents into UG’s dedicated Online Application System (OAS).',
        sourceUrls: ['https://www.rug.nl/education/application-enrolment-tuition-fees/'],
      },
      {
        questionEn: 'Where is Campus Fryslân located?',
        answerEn:
          'Campus Fryslân is the University of Groningen’s interdisciplinary regional faculty located in Leeuwarden, operating alongside UG’s faculties in Groningen.',
        sourceUrls: ['https://www.rug.nl/about-ug/organization/faculties/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-groningen', 'utrecht-university', 'leiden-university', 'maastricht-university'],
    relatedGuideSlugs: [
      'studielink-application-process-netherlands-explained',
      'matching-and-study-choice-check-netherlands',
      'netherlands-bsn-and-gemeente-registration-guide',
    ],
    sources: [
      { label: 'University of Groningen — Profile (1614)', url: 'https://www.rug.nl/about-ug/profile/' },
      { label: 'University of Groningen — Faculties & Campus Fryslân', url: 'https://www.rug.nl/about-ug/organization/faculties/' },
      { label: 'University of Groningen — Application, Enrolment & Tuition Fees', url: 'https://www.rug.nl/education/application-enrolment-tuition-fees/' },
      { label: 'Studielink — Dutch Enrolment Portal', url: NETHERLANDS_STUDIELINK },
      { label: 'IND — Dutch Student Residence Permits', url: NETHERLANDS_IND },
          { label: 'DUO (Netherlands) — Student Finance', url: NETHERLANDS_DUO },
    ],
    lastVerified: '2026-12-01',
    keywords: ['University of Groningen admission', 'RUG OAS Studielink', 'Campus Fryslan Groningen'],
    tags: ['europe-admissions', 'europe-universities', 'netherlands-admissions-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-leiden-university',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Leiden University Admission Guide: The Hague Campus, Numerus Fixus & Visas',
    descriptionEn:
      'Admissions guide to Leiden University (est. 1575): seven faculties across Leiden and The Hague, numerus fixus selection in Psychology & International Relations, VWO-equivalence rules, and IND.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campuses & history', value: 'Leiden & The Hague (Governance & Liberal Arts); est. 1575' },
      { label: 'Seven core faculties', value: 'Archaeology; Governance & Global Affairs; Humanities; Law; Medicine/LUMC; Science; Social Sciences' },
      { label: 'Selective fixus examples', value: 'Psychology and International Relations & Organisations (15 Jan deadline)' },
      { label: 'Language rules', value: 'NT2-II / Dutch for Dutch-taught degrees; IELTS / TOEFL for English tracks' },
    ],
    sections: [
      {
        headingEn: 'Seven faculties spanning Leiden and The Hague (est. 1575)',
        bodyEn:
          'Founded in 1575, Leiden University operates seven faculties spread across historic Leiden and The Hague: Archaeology, Governance and Global Affairs (in The Hague), Humanities, Law, Medicine / Leiden University Medical Center (LUMC), Science, and Social and Behavioural Sciences, alongside Leiden University College The Hague (LUC).\n\nDegree offerings span both Dutch-language tracks and English-taught Bachelor’s and Master’s programmes in international studies, security, urban studies, data science, psychology, and life sciences.',
        sourceUrls: [
          'https://www.universiteitleiden.nl/en/about-us/management-and-organisation/faculties',
          'https://www.universiteitleiden.nl/en/education/admission-and-application/bachelors/admission-requirements',
        ],
      },
      {
        headingEn: 'Dutch VWO & EU applicants via Studielink, numerus fixus & DUO',
        audience: 'domestic',
        bodyEn:
          'Holders of a qualifying Dutch VWO diploma register through Studielink using DigiD and complete selection-and-placement exams or assessments by 15 January for capacity-capped numerus fixus tracks such as Psychology or International Relations and Organisations (IRO).\n\nEligible Dutch and qualifying EU/EEA students access statutory fee rates and DUO subsistence financing.',
        sourceUrls: [
          'https://www.universiteitleiden.nl/en/education/admission-and-application/bachelors/admission-requirements',
          NETHERLANDS_STUDIELINK,
          NETHERLANDS_DUO,
        ],
      },
      {
        headingEn: 'Non-Dutch VWO-equivalence checks, Master’s steps & IND residence rules',
        audience: 'international',
        bodyEn:
          'Applicants holding non-Dutch diplomas submit an initial request in Studielink and complete Leiden’s online application portal for credential assessment against Dutch VWO standards (or bachelor’s equivalence for MSc/MA/LLM degrees) alongside IELTS Academic or TOEFL iBT language verification.\n\nNon-EU/EEA admittees complete university-sponsored MVV/VVR residence permit documentation with IND; always verify current visa financial requirements and fixus closing dates on ind.nl and universiteitleiden.nl.',
        sourceUrls: [
          'https://www.universiteitleiden.nl/en/education/admission-and-application/bachelors/admission-requirements',
          'https://www.universiteitleiden.nl/en/education/admission-and-application/masters/admission-requirements',
          NETHERLANDS_IND,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Leiden University Bachelor’s tracks use a strict 15 January numerus fixus deadline?',
        answerEn:
          'Leiden enforces capacity-capped selection-and-placement procedures (15 January Studielink deadline) on high-demand programmes such as Psychology and International Relations and Organisations (IRO), alongside Leiden University College selection timelines. Verify each year’s fixus list on universiteitleiden.nl.',
        sourceUrls: ['https://www.universiteitleiden.nl/en/education/admission-and-application/bachelors/admission-requirements'],
      },
      {
        questionEn: 'Are Leiden University’s Politics and Security programmes taught in The Hague?',
        answerEn:
          'Yes. Leiden’s Faculty of Governance and Global Affairs and Leiden University College (LUC) are headquartered in The Hague, whereas Law, Humanities, Archaeology, and Sciences centre in Leiden.',
        sourceUrls: ['https://www.universiteitleiden.nl/en/about-us/management-and-organisation/faculties'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['leiden-university', 'utrecht-university', 'university-of-amsterdam', 'erasmus-university-rotterdam'],
    relatedGuideSlugs: [
      'numerus-fixus-selection-procedure-netherlands',
      'studielink-application-process-netherlands-explained',
      'university-colleges-liberal-arts-netherlands-guide',
    ],
    sources: [
      {
        label: 'Leiden University — Faculties and Governance',
        url: 'https://www.universiteitleiden.nl/en/about-us/management-and-organisation/faculties',
      },
      {
        label: 'Leiden University — Bachelor’s Admission Requirements',
        url: 'https://www.universiteitleiden.nl/en/education/admission-and-application/bachelors/admission-requirements',
      },
      {
        label: 'Leiden University — Master’s Admission Requirements',
        url: 'https://www.universiteitleiden.nl/en/education/admission-and-application/masters/admission-requirements',
      },
      { label: 'Studielink — Dutch University Gateway', url: NETHERLANDS_STUDIELINK },
      { label: 'IND — Dutch Study Residence Permits', url: NETHERLANDS_IND },
          { label: 'DUO (Netherlands) — Student Finance', url: NETHERLANDS_DUO },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Leiden University admission', 'Leiden The Hague IRO Psychology fixus', 'Studielink Leiden'],
    tags: ['europe-admissions', 'europe-universities', 'netherlands-admissions-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-ghent-university',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Ghent University (UGent) Admission Guide: 11 Faculties, Master Mind & Visas',
    descriptionEn:
      'Admissions guide to Ghent University in Flanders, Belgium: 11 faculties, Dutch Bachelor’s vs joint English BSc with VUB & 70 English Master’s tracks, doctoral supervisors, and Belgian study visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institutional model', value: 'Flemish public university across 11 faculties in Ghent (est. 1817)' },
      { label: 'English-taught reach', value: '70 English-taught Master’s/Advanced Master’s + joint VUB Bachelor of Social Sciences' },
      { label: 'Doctoral entry', value: 'Prior supervisor commitment from a UGent professor or open PhD vacancy' },
      { label: 'Flemish merit award', value: 'Eligible host for Flanders Master Mind nomination' },
    ],
    sections: [
      {
        headingEn: 'Eleven Flemish faculties & Ghent’s undergraduate-vs-postgraduate language profile',
        bodyEn:
          'Founded in 1817 in East Flanders, Ghent University (UGent) encompasses eleven faculties covering Engineering and Architecture, Sciences, Bioscience Engineering, Medicine and Health Sciences, Pharmaceutical Sciences, Veterinary Medicine, Economics and Business Administration, Law and Criminology, Political and Social Sciences, Psychology and Educational Sciences, and Arts and Philosophy.\n\nMost Bachelor’s degrees are taught in Dutch — aside from the joint English-taught Bachelor of Science in Social Sciences offered with Vrije Universiteit Brussel (VUB) and degrees at its South Korea Global Campus — whereas postgraduate teaching offers around 70 English-taught Master’s and Advanced Master’s tracks.',
        sourceUrls: [
          'https://www.ugent.be/en/ghentuniv/history/overview.htm',
          'https://www.ugent.be/en/ghentuniv/faculty',
          'https://www.ugent.be/en/programmes',
        ],
      },
      {
        headingEn: 'Flemish & EEA domestic entry across Dutch-taught Bachelor’s & Master’s',
        audience: 'domestic',
        bodyEn:
          'Holders of recognised Flemish secondary diplomas and EEA citizens meeting Dutch language requirements enrol through UGent’s faculty student administration across open Bachelor’s programmes (subject to Flemish entrance-exam rules for Medicine and Dentistry).\n\nEligible local residents access Flemish Community study allowances (studietoelagen) and statutory Flemish credit-based tuition fees.',
        sourceUrls: [
          'https://www.ugent.be/en/programmes',
        ],
      },
      {
        headingEn: 'International Master’s, Master Mind nomination, PhD supervisors & Belgian visas',
        audience: 'international',
        bodyEn:
          'International applicants targeting UGent’s 70 English-taught Master’s and Advanced Master’s programmes apply directly online during earlier non-EEA visa deadlines with certified transcripts, diploma legalisations (Apostille or Belgian embassy check), and English proficiency scores; doctoral applicants first secure supervision commitment from a UGent professor or apply via advertised Doctoral School vacancies.\n\nAdmitted Master’s nominees may be considered by UGent for Flanders Master Mind scholarships, and non-EEA admittees apply for a Belgian Type D student visa with documented solvency through the Belgian Immigration Office (DOFI); always confirm current rules on dofi.ibz.be and ugent.be.',
        sourceUrls: [
          'https://www.ugent.be/phd/en',
          'https://www.ugent.be/en/ghentuniv/mission/internationalisation/iro/irostudentsupport.htm',
          BELGIUM_MASTER_MIND,
          BELGIUM_DOFI,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Ghent University teach Bachelor’s degrees in English?',
        answerEn:
          'Nearly all undergraduate programmes in Ghent are taught in Dutch; exceptions are the English-taught Bachelor of Science in Social Sciences delivered jointly with VUB in Brussels/Ghent and three engineering/science bachelor’s degrees at UGent Global Campus in South Korea.',
        sourceUrls: ['https://www.ugent.be/en/programmes'],
      },
      {
        questionEn: 'How do PhD applicants enter Ghent University?',
        answerEn:
          'Prospective doctoral researchers either obtain commitment from a Ghent University professor as supervisor alongside academic eligibility checks or apply to advertised funded PhD positions published via UGent’s Doctoral Schools.',
        sourceUrls: ['https://www.ugent.be/phd/en'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['ghent-university', 'ku-leuven', 'vrije-universiteit-brussel', 'universite-libre-de-bruxelles'],
    relatedGuideSlugs: [
      'belgium-master-mind-and-ares-government-scholarships-guide',
      'student-visa-embassy-appointment-and-document-checklist-europe',
      'english-taught-programs-in-europe',
    ],
    sources: [
      { label: 'Ghent University — History Overview', url: 'https://www.ugent.be/en/ghentuniv/history/overview.htm' },
      { label: 'Ghent University — Eleven Faculties', url: 'https://www.ugent.be/en/ghentuniv/faculty' },
      { label: 'Ghent University — Study Programmes', url: 'https://www.ugent.be/en/programmes' },
      { label: 'Ghent University — Doctoral Research (PhD)', url: 'https://www.ugent.be/phd/en' },
      { label: 'Ghent University — International Student Support', url: 'https://www.ugent.be/en/ghentuniv/mission/internationalisation/iro/irostudentsupport.htm' },
      { label: 'Belgian Immigration Office — Studies in Belgium', url: BELGIUM_DOFI },
          { label: 'Study in Flanders — Master Mind Scholarships', url: BELGIUM_MASTER_MIND },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Ghent University admission', 'UGent 70 English Masters', 'Belgium study visa Ghent'],
    tags: ['europe-admissions', 'europe-universities', 'more-european-universities'],
  },
  {
    slug: 'how-to-get-admission-in-psl-university',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Université PSL Paris Admission Guide: Constituent Schools, Parcoursup & Visas',
    descriptionEn:
      'Complete admissions guide to Université PSL in Paris: ENS-PSL, Dauphine-PSL, MINES Paris, ESPCI & Curie, Parcoursup undergraduate tracks, English 5-year PhD Tracks, CROUS, and French visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Collegiate model', value: 'Component schools including ENS-PSL, Dauphine-PSL, MINES Paris, ESPCI, Chimie ParisTech & Institut Curie' },
      { label: 'Undergraduate channels', value: 'Parcoursup (CPES / Dauphine / Sciences for a Sustainable World) or school concours' },
      { label: 'Integrated research path', value: '5-year funded English-taught PSL PhD Tracks (Master’s + PhD)' },
      { label: 'International support', value: 'Campus France / VLS-TS student visa steps for non-EU admittees' },
    ],
    sections: [
      {
        headingEn: 'How Université PSL unites Paris’s specialist écoles & research institutes',
        bodyEn:
          'Université PSL operates as a collegiate university bringing together historically independent Paris institutions — including École normale supérieure – PSL, Dauphine – PSL, MINES Paris – PSL, ESPCI Paris – PSL, Chimie ParisTech – PSL, École des arts décoratifs, École nationale des chartes, Observatoire de Paris, Architecture Paris-Malaquais, and Institut Curie.\n\nInstead of one central freshman intake, applicants apply through the specific school or joint PSL programme portal governing their Bachelor’s, Master’s, Grande École engineering diploma, or five-year PhD Track.',
        sourceUrls: [
          'https://www.psl.eu/en/the-universite-psl/our-schools/',
          'https://www.psl.eu/en/admission/',
        ],
      },
      {
        headingEn: 'French & EU applicants on Parcoursup, CPGE concours & CROUS grants',
        audience: 'domestic',
        bodyEn:
          'French and EU/EEA high-school candidates register via Parcoursup for PSL’s multidisciplinary Bachelor’s degrees (such as the CPES joint curriculum with Lycée Henri-IV, Sciences for a Sustainable World, and Dauphine – PSL undergraduate tracks), whereas traditional Grande École engineering cycles recruit heavily after Classe Préparatoire (CPGE) competitive exams.\n\nEligible domestic and long-term resident students coordinate social-criteria financial aid through CROUS (BCS) during the spring DSE filing window.',
        sourceUrls: [
          'https://www.psl.eu/en/admission/applications/undergraduate-admissions/',
          FRANCE_CROUS,
        ],
      },
      {
        headingEn: 'International Master’s, 5-year PhD Tracks & French student visa validation',
        audience: 'international',
        bodyEn:
          'International applicants check whether their country uses Campus France (Études en France) alongside PSL’s direct graduate portal when targeting Master’s degrees or English-taught five-year PSL PhD Tracks (combining a funded Master’s directly into doctoral research).\n\nThird-country nationals admitted to France apply for a long-stay VLS-TS Étudiant visa through official consular / France-Visas channels and validate it with OFII after arrival; always confirm current consular rules on campusfrance.org and psl.eu.',
        sourceUrls: [
          'https://www.psl.eu/en/education/choose-your-program/psl-phd-tracks-en/',
          'https://www.psl.eu/en/admission/',
          FRANCE_CAMPUS_GUIDE,
          FRANCE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are PSL PhD Tracks?',
        answerEn:
          'Université PSL runs five-year English-taught PhD Tracks integrating two years of Master’s training with three years of doctoral research across PSL schools; applicants apply online via PSL’s graduate admissions call.',
        sourceUrls: ['https://www.psl.eu/en/education/choose-your-program/psl-phd-tracks-en/'],
      },
      {
        questionEn: 'Do all PSL constituent schools use Parcoursup for international undergraduates?',
        answerEn:
          'Procedure varies by programme and applicant schooling background: French-curriculum or EU applicants commonly apply via Parcoursup, while international secondary tracks check PSL’s school-specific international admissions procedure.',
        sourceUrls: ['https://www.psl.eu/en/admission/applications/undergraduate-admissions/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['psl-university', 'sorbonne-university', 'sciences-po', 'universite-paris-saclay'],
    relatedGuideSlugs: [
      'france-universities-vs-grandes-ecoles-explained',
      'parcoursup-vs-etudes-en-france-which-applies-to-you',
      'crous-bcs-student-social-criteria-grants-france',
    ],
    sources: [
      { label: 'Université PSL — Our Schools', url: 'https://www.psl.eu/en/the-universite-psl/our-schools/' },
      { label: 'Université PSL — General Admissions', url: 'https://www.psl.eu/en/admission/' },
      { label: 'Université PSL — Undergraduate Admissions', url: 'https://www.psl.eu/en/admission/applications/undergraduate-admissions/' },
      { label: 'Université PSL — 5-Year English PSL PhD Tracks', url: 'https://www.psl.eu/en/education/choose-your-program/psl-phd-tracks-en/' },
      { label: 'Service-Public.fr — CROUS Social Criteria Grants (BCS)', url: FRANCE_CROUS },
      { label: 'Campus France — Student Visas & Residence Permits', url: FRANCE_VISA },
          { label: 'Campus France — Official Portal', url: FRANCE_CAMPUS_GUIDE },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Universite PSL admission', 'PSL PhD Tracks Parcoursup', 'Dauphine ENS PSL international admission'],
    tags: ['europe-admissions', 'europe-universities', 'france-admissions-pathways-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-padua',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Padua Admission Guide: 8 Schools, Foundation Year, TOLC & Visas',
    descriptionEn:
      'Admissions guide to the University of Padua (Università degli Studi di Padova): eight schools, English-taught degree calls, Foundation Year for 11-year schooling, TOLC/CEnT-S, and Italian visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Eight University Schools', value: 'Agricultural/Veterinary, Economics/Political Science, Law, Engineering, Medicine, Psychology, Sciences, Humanities' },
      { label: 'Foreign-diploma pathway', value: 'EU vs non-EU calls + Foundation Year for 11-year schooling' },
      { label: 'Italian admissions tests', value: 'CISIA TOLC / CEnT-S or programme admission tests where specified' },
      { label: 'Visa clearance', value: 'Universitaly pre-enrolment & Italian consular Type D study visa' },
    ],
    sections: [
      {
        headingEn: 'Eight University Schools in Padua & English vs Italian instruction',
        bodyEn:
          'Operating across eight University Schools — Agricultural Sciences and Veterinary Medicine, Economics and Political Science, Law, Engineering, Medicine, Psychology, Sciences, and Human and Social Sciences and Cultural Heritage — the University of Padua teaches predominantly in Italian while maintaining an expanding portfolio of English-taught Bachelor’s and Master’s degrees.\n\nProspective students should note Padua’s Foundation Year option specifically built for applicants holding 11 years of primary and secondary schooling who need the twelfth year required under Italian statutory access rules.',
        sourceUrls: [
          'https://www.unipd.it/en/scuole',
          'https://www.unipd.it/en/orientarsi-iscriversi-titolo-estero',
        ],
      },
      {
        headingEn: 'Italian & EU/equated candidates on Padua degree calls & TOLC assessments',
        audience: 'domestic',
        bodyEn:
          'Italian citizens, EU nationals, and non-EU residents holding qualifying Italian residence permits apply within Padua’s open or capped calls for applications (avvisi di ammissione), registering for CISIA TOLC or national medical tests where mandated before completing Italian ISEE fee-bracket submissions.\n\nStudents holding Italian upper-secondary Maturità certificates qualify directly for standard three-year Laurea and single-cycle entry subject to programme quota rankings.',
        sourceUrls: [
          'https://www.unipd.it/en/corsi-di-laurea-magistrale',
          'https://www.unipd.it/en/orientarsi-iscriversi-titolo-estero',
        ],
      },
      {
        headingEn: 'Non-EU quota applications, Foundation Year, CIMEA/DOV & study visas',
        audience: 'international',
        bodyEn:
          'Non-EU applicants residing abroad apply under dedicated early selection calls at Padua for reserved quota seats (presenting English B2 / IELTS / TOEFL for English tracks or Italian proficiency such as CILS/CELI for Italian-taught programmes, plus CEnT-S / TOLC where indicated).\n\nAfter receiving conditional admission, non-EU admittees submit Universitaly consular pre-enrolment, upload Dichiarazione di Valore (DOV) or CIMEA comparability verification, and apply for an Italian Type D National Visa documented on the Ministry of Foreign Affairs Visto per l’Italia portal; always confirm current consular requirements on vistoperitalia.esteri.it and unipd.it.',
        sourceUrls: [
          'https://www.unipd.it/en/orientarsi-iscriversi-titolo-estero',
          'https://www.cisiaonline.it/en/cent/all-about-CEnT/all-about-CEnT',
          ITALY_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Who needs the University of Padua Foundation Year?',
        answerEn:
          'Under Italian university law, candidates with 11 years of pre-university schooling (instead of 12) must complete an extra university year or an accredited Italian Foundation Year; Padua runs a structured Foundation Year specifically for eligible foreign high-school graduates.',
        sourceUrls: ['https://www.unipd.it/en/orientarsi-iscriversi-titolo-estero'],
      },
      {
        questionEn: 'Does Padua split non-EU and EU admissions deadlines?',
        answerEn:
          'Yes. Non-EU applicants residing outside Italy must apply inside early visa-quota calls before Universitaly consular pre-enrolment, whereas EU citizens and non-EU legal residents in Italy follow the broader Italian/EU call windows.',
        sourceUrls: ['https://www.unipd.it/en/orientarsi-iscriversi-titolo-estero'],
      },
    ],
    relatedExamSlugs: ['tolc', 'cent-s', 'cils', 'celi', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-padua', 'university-of-bologna', 'sapienza-university-of-rome', 'politecnico-di-torino'],
    relatedGuideSlugs: [
      'italian-university-admission-requirements-for-international-students',
      'declaration-of-value-and-cimea-credential-recognition-italy',
      'universitaly-pre-enrolment-guide-for-international-students',
    ],
    sources: [
      { label: 'University of Padua — University Schools', url: 'https://www.unipd.it/en/scuole' },
      { label: 'University of Padua — Applicants with a Foreign Qualification', url: 'https://www.unipd.it/en/orientarsi-iscriversi-titolo-estero' },
      { label: 'University of Padua — Second-Cycle & Degree Calls', url: 'https://www.unipd.it/en/corsi-di-laurea-magistrale' },
      { label: 'CISIA — All About CEnT-S Admission Test', url: 'https://www.cisiaonline.it/en/cent/all-about-CEnT/all-about-CEnT' },
      { label: 'Italian Ministry of Foreign Affairs — Visto per l’Italia', url: ITALY_VISA },
    ],
    lastVerified: '2026-12-01',
    keywords: ['University of Padua admission', 'Padua Foundation Year 11 years', 'Unipd non EU application'],
    tags: ['europe-admissions', 'europe-universities', 'italy-admissions-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-politecnico-di-torino',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Politecnico di Torino (PoliTo) Admission Guide: TIL Tests, MSc Calls & Visas',
    descriptionEn:
      'Admissions guide to Politecnico di Torino in Turin (est. 1859): Engineering, Architecture, Aerospace & Doctoral School, English vs Italian tracks, TIL/SAT/CEnT-S rules, and Italian study visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Academic structure', value: 'Engineering, Architecture, Aerospace Engineering & Doctoral School (est. 1859)' },
      { label: 'Degree languages', value: 'Bachelor’s, Master’s & PhD taught in Italian and English' },
      { label: 'Portal channel', value: 'Direct PoliTo Apply portal (+ Universitaly pre-enrolment for non-EU)' },
      { label: 'Engineering testing', value: 'PoliTo admission tests / SAT or international test rules per annual call' },
    ],
    sections: [
      {
        headingEn: 'Turin’s engineering & architecture polytechnic across Italian and English',
        bodyEn:
          'Established in 1859 in Piedmont’s capital of Turin, Politecnico di Torino (PoliTo) focuses on Engineering, Architecture, Design, Aerospace Engineering, and PhD training through its Doctoral School.\n\nUndergraduate Laurea and graduate Laurea Magistrale degrees are delivered across dedicated Italian-taught and English-taught curricula, making PoliTo a practical target both for Italian Maturità graduates and international STEM candidates.',
        sourceUrls: [
          'https://www.polito.it/en/polito/about-us',
          'https://www.polito.it/en/education/bachelor-s-degree-programmes',
          'https://www.polito.it/en/education/master-s-degree-programmes',
        ],
      },
      {
        headingEn: 'Italian & EU bachelor’s tests, MSc merit review & PhD calls',
        audience: 'domestic',
        bodyEn:
          'Italian and EU/equated undergraduates follow the annual PoliTo Bachelor’s Call for Applications, sitting the mandatory admission test (TIL / national architecture test) across published test sessions and checking ISEE regional tuition waivers in Piedmont.\n\nInternal and Italian-degree Master’s applicants verify weighted GPA and curricular ECTS requirements directly in PoliTo’s Laurea Magistrale portal, while doctoral candidates apply to competitive Doctoral School PhD calls.',
        sourceUrls: [
          'https://www.polito.it/en/education/bachelor-s-degree-programmes',
          'https://www.polito.it/en/education/master-s-degree-programmes',
          'https://www.polito.it/en/education/phd-programmes',
        ],
      },
      {
        headingEn: 'International PoliTo Apply portal, language proof & Type D study visas',
        audience: 'international',
        bodyEn:
          'International candidates with foreign secondary or bachelor’s degrees register on PoliTo’s online international admissions portal during multi-round early calls, demonstrating 12-year secondary completion (or recognised equivalent), programme admission test / SAT or GRE exemption status where specified, and English proficiency (or Italian proficiency for Italian tracks).\n\nNon-EU candidates admitted from abroad complete Universitaly consular pre-enrolment and apply via an Italian Embassy for a Type D National Visa documented on the Ministry of Foreign Affairs portal; verify annual test waivers and visa steps on polito.it and vistoperitalia.esteri.it.',
        sourceUrls: [
          'https://www.polito.it/en/education/international-students',
          ITALY_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Politecnico di Torino require an entrance test for Bachelor’s engineering?',
        answerEn:
          'Yes. Politecnico di Torino administers institutional admission tests under its annual Bachelor’s Call for Applications (with specific exemption scores published each year for standardised tests such as SAT). Check current rules on polito.it.',
        sourceUrls: [
          'https://www.polito.it/en/education/bachelor-s-degree-programmes',
          'https://www.polito.it/en/education/international-students',
        ],
      },
      {
        questionEn: 'Are Master’s and PhD programmes at PoliTo offered in English?',
        answerEn:
          'Yes. PoliTo teaches numerous Engineering and Architecture Master’s degrees as well as Doctoral School PhD calls in English alongside its Italian-taught tracks.',
        sourceUrls: [
          'https://www.polito.it/en/education/master-s-degree-programmes',
          'https://www.polito.it/en/education/phd-programmes',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat', 'gre', 'tolc', 'cent-s'],
    relatedCollegeSlugs: ['politecnico-di-torino', 'politecnico-di-milano', 'university-of-padua', 'university-of-bologna'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-politecnico-di-milano',
      'italian-university-admission-requirements-for-international-students',
      'engineering-courses-in-europe-for-international-students',
    ],
    sources: [
      { label: 'Politecnico di Torino — About Us (1859)', url: 'https://www.polito.it/en/polito/about-us' },
      { label: 'Politecnico di Torino — Bachelor’s Degree Programmes', url: 'https://www.polito.it/en/education/bachelor-s-degree-programmes' },
      { label: 'Politecnico di Torino — Master’s Degree Programmes', url: 'https://www.polito.it/en/education/master-s-degree-programmes' },
      { label: 'Politecnico di Torino — Doctoral School PhD Programmes', url: 'https://www.polito.it/en/education/phd-programmes' },
      { label: 'Politecnico di Torino — International Students Admissions', url: 'https://www.polito.it/en/education/international-students' },
      { label: 'Italian Ministry of Foreign Affairs — Visto per l’Italia', url: ITALY_VISA },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Politecnico di Torino admission', 'PoliTo international Masters Bachelors', 'TIL test Politecnico di Torino'],
    tags: ['europe-admissions', 'europe-universities', 'italy-admissions-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-luiss-university',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Luiss Guido Carli Rome Admission Guide: EU vs Non-EU Tracks & Visas',
    descriptionEn:
      'Admissions guide to Luiss Guido Carli in Rome: Business, AI & Data, Economics, Finance, Law & Political Science departments, EU/Schengen vs non-EU calls, Single-Cycle Law, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Academic structure', value: 'Private university in Rome focused on Business, Economics, AI/Data, Law & Politics' },
      { label: 'Undergraduate selection', value: 'Distinct EU/Schengen sessions vs Non-EU direct selection route' },
      { label: 'Five-year Law option', value: 'Single-Cycle Master’s Degree Programme in Law alongside 3-year BScs' },
      { label: 'Master’s split', value: 'Dedicated calls for Luiss graduates, EU/Schengen & non-EU candidates' },
    ],
    sections: [
      {
        headingEn: 'Rome’s specialist private university in business, data, law & policy',
        bodyEn:
          'Located in Rome, Luiss Guido Carli organises teaching around eight academic clusters and programmes spanning Accounting and Corporate Finance, AI/Data and Decision Sciences, Business and Management, Business and Economics, Law, Law and Institutions, Economics and Financial Markets, and Political Science.\n\nUnlike generalist state universities in Rome such as Sapienza or Roma Tre, Luiss runs institutionally administered multi-round selection calls for its three-year Bachelor’s degrees, five-year Single-Cycle Law degree, and graduate Master’s programmes.',
        sourceUrls: [
          'https://www.luiss.it/en/university/departments',
          'https://www.luiss.it/en/orientation-and-admissions/admission-procedures/admission-bachelors-degree-programmes-and-single-cycle-masters-degree-programme-law',
        ],
      },
      {
        headingEn: 'Italian & EU/Schengen selection sessions for Bachelor’s, Law & Master’s',
        audience: 'domestic',
        bodyEn:
          'Italian citizens, EU/Schengen nationals, and legally resident non-EU holders of qualifying Italian permits compete in structured EU/Schengen undergraduate selection rounds for three-year Bachelor’s tracks and the five-year Single-Cycle Master’s in Law.\n\nGraduate applicants apply under dedicated Luiss-graduate or external Italian/EU Master’s calls according to annual deadlines and merit/test weighting.',
        sourceUrls: [
          'https://www.luiss.it/en/orientation-and-admissions/admission-procedures/admission-bachelors-degree-programmes-and-single-cycle-masters-degree-programme-law',
          'https://www.luiss.it/en/orientation-and-admissions/admission-procedures/masters-degree-admissions',
        ],
      },
      {
        headingEn: 'Non-EU direct selection rounds, Universitaly & Type D study visa',
        audience: 'international',
        bodyEn:
          'Applicants residing outside the EU/Schengen area follow Luiss’s non-EU direct selection procedure at Bachelor’s and Master’s level, submitting academic transcripts and international test or interview components published in each annual Call for Applications.\n\nFollowing admission acceptance and deposit confirmation, non-EU students complete Italian consular Universitaly pre-enrolment and request a Type D study visa; confirm current non-EU seat deadlines and consular guidelines on luiss.it and vistoperitalia.esteri.it.',
        sourceUrls: [
          'https://www.luiss.it/en/orientation-and-admissions/admission-procedures/admission-bachelors-degree-programmes-and-single-cycle-masters-degree-programme-law',
          'https://www.luiss.it/en/orientation-and-admissions/admission-procedures/masters-degree-admissions',
          ITALY_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why does Luiss separate EU/Schengen and non-EU applicants into different calls?',
        answerEn:
          'Like other Italian universities, Luiss follows Italian national quota and consular visa pre-enrolment rules by maintaining separate EU/Schengen selection sessions and earlier non-EU direct admission rounds.',
        sourceUrls: [
          'https://www.luiss.it/en/orientation-and-admissions/admission-procedures/admission-bachelors-degree-programmes-and-single-cycle-masters-degree-programme-law',
        ],
      },
      {
        questionEn: 'Does Luiss offer degrees in English in Rome?',
        answerEn:
          'Yes. Luiss delivers English-taught and bilingual Bachelor’s and Master’s degrees across Business, Economics, AI/Data, and Political Science alongside Italian-taught and Single-Cycle Law options.',
        sourceUrls: ['https://www.luiss.it/en/university/departments'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat', 'act', 'gmat', 'gre'],
    relatedCollegeSlugs: ['luiss-university', 'bocconi-university', 'roma-tre-university', 'sapienza-university-of-rome'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-bocconi-university',
      'italian-university-admission-requirements-for-international-students',
      'universitaly-pre-enrolment-guide-for-international-students',
    ],
    sources: [
      { label: 'Luiss Guido Carli — Academic Departments', url: 'https://www.luiss.it/en/university/departments' },
      {
        label: 'Luiss — Admission: Bachelor’s & Single-Cycle Law',
        url: 'https://www.luiss.it/en/orientation-and-admissions/admission-procedures/admission-bachelors-degree-programmes-and-single-cycle-masters-degree-programme-law',
      },
      {
        label: 'Luiss — Master’s Degree Admissions',
        url: 'https://www.luiss.it/en/orientation-and-admissions/admission-procedures/masters-degree-admissions',
      },
      { label: 'Italian Ministry of Foreign Affairs — Visto per l’Italia', url: ITALY_VISA },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Luiss Guido Carli admission', 'Luiss Rome EU non-EU application', 'Luiss Masters admission'],
    tags: ['europe-admissions', 'europe-universities', 'italy-admissions-in-depth'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-warsaw',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Warsaw Admission Guide: IRK Portal, NAWA, Banach & Visas',
    descriptionEn:
      'Step-by-step admissions guide to the University of Warsaw (UW, est. 1816): 17+ faculties, IRK recruitment portal schedules, NAWA foreign diploma rules, Polish & English tracks, and UDSC visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institutional portal', value: 'Internet Registration of Candidates (irk.uw.edu.pl)' },
      { label: 'Academic breadth', value: 'Arts, Law, Economics, CS/Maths, Medicine, Physics, Political Science, Psychology & Sciences' },
      { label: 'Degree architecture', value: 'First-cycle (Bachelor), Second-cycle (Master), Uniform Master’s & Doctoral Schools' },
      { label: 'Polish immigration office', value: 'Office for Foreigners (UDSC / gov.pl) national Type D study visa & TRC' },
    ],
    sections: [
      {
        headingEn: 'Warsaw’s comprehensive faculties & uniform-master’s vs two-cycle structure',
        bodyEn:
          'Founded in 1816, the University of Warsaw (UW) comprises faculties spanning Applied Linguistics, Biology, Chemistry, Economic Sciences, Education, Geology, History, Journalism/Information/Book Studies, Law and Administration, Management, Mathematics/Informatics/Mechanics, Medicine, Physics, Political Science and International Studies, Psychology, Sociology, and more.\n\nCandidates choose across Polish- and English-taught degrees structured as Bologna first-cycle (Licencjat/Inżynier), second-cycle (Magister), five- or six-year Uniform Master’s tracks (such as Law, Psychology, and Medicine), and Doctoral Schools.',
        sourceUrls: [
          'https://en.uw.edu.pl/about-university/faculties/',
          'https://irk.uw.edu.pl/en-gb/',
        ],
      },
      {
        headingEn: 'Polish Matura & EU/EFTA applicants inside the UW IRK system',
        audience: 'domestic',
        bodyEn:
          'Polish Matura holders and EU/EFTA nationals apply online through UW’s Internet Registration of Candidates (IRK) system inside each faculty’s published recruitment calendar, linking Matura exam weights and any faculty interview or written test requirements.\n\nTuition-free full-time Polish-taught studies remain accessible under Polish statutory higher-education law to Polish citizens and qualifying EU/EFTA or Polish Charter (Karta Polaka) holders.',
        sourceUrls: ['https://irk.uw.edu.pl/en-gb/'],
      },
      {
        headingEn: 'International diploma recognition, NAWA awards & Polish student visas',
        audience: 'international',
        bodyEn:
          'International applicants apply online on IRK under the schedule designated for foreign qualification holders, checking NAWA / Polish statutory recognition rules (including nostrification or apostille/legalisation requirements by issuing country) and programme language prerequisites in English (IELTS/TOEFL) or Polish.\n\nNon-EU/EEA admittees verify NAWA / Stefan Banach scholarship eligibility where applicable and apply for a Polish Type D National Student Visa (followed by a Temporary Residence Card via Poland’s Office for Foreigners rules); verify current visa and recognition steps on gov.pl and uw.edu.pl.',
        sourceUrls: [
          'https://irk.uw.edu.pl/en-gb/',
          POLAND_NAWA,
          POLAND_UDSC,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is IRK at the University of Warsaw?',
        answerEn:
          'IRK (Internetowa Rejestracja Kandydatów — irk.uw.edu.pl) is UW’s official candidate registration portal used by both Polish Matura applicants and international diploma holders to apply, upload documents, and track qualification results.',
        sourceUrls: ['https://irk.uw.edu.pl/en-gb/'],
      },
      {
        questionEn: 'Does the University of Warsaw offer English-taught degrees?',
        answerEn:
          'Yes. Alongside Polish-taught degrees, UW teaches selected first-cycle, second-cycle, uniform master’s, and doctoral tracks in English listed inside each annual IRK recruitment catalogue.',
        sourceUrls: ['https://irk.uw.edu.pl/en-gb/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-warsaw', 'jagiellonian-university', 'sgh-warsaw-school-of-economics', 'medical-university-of-warsaw'],
    relatedGuideSlugs: [
      'how-to-study-in-poland-complete-guide',
      'nawa-and-banach-scholarships-for-poland-guide',
      'poland-student-visa-guide',
    ],
    sources: [
      { label: 'University of Warsaw — Faculties and Structure', url: 'https://en.uw.edu.pl/about-university/faculties/' },
      { label: 'University of Warsaw — Internet Registration of Candidates (IRK)', url: 'https://irk.uw.edu.pl/en-gb/' },
      { label: 'NAWA — Polish National Agency for Academic Exchange', url: POLAND_NAWA },
      { label: 'Office for Foreigners (UDSC) — Poland Official Guidance', url: POLAND_UDSC },
    ],
    lastVerified: '2026-12-01',
    keywords: ['University of Warsaw admission', 'UW IRK Poland application', 'study in Poland University of Warsaw'],
    tags: ['europe-admissions', 'europe-universities', 'more-european-study-countries'],
  },
  {
    slug: 'how-to-get-admission-in-jagiellonian-university',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Jagiellonian University Kraków Admission Guide: Medical College, IRK & Visas',
    descriptionEn:
      'Admissions guide to Jagiellonian University in Kraków (est. 1364): sixteen faculties including the Collegium Medicum, Polish Matura vs international IRK routes, entrance tests, NAWA & Poland visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Collegiate history & split', value: 'Est. 1364 in Kraków; 16 faculties including three Medical College faculties' },
      { label: 'Application portal', value: 'Jagiellonian University IRK system (separate foreign qualification schedules)' },
      { label: 'Assessment formats', value: 'School diploma ranking + entrance exams/interviews on selected programmes' },
      { label: 'Languages verified', value: 'IELTS / TOEFL for English tracks; Polish B2 where Polish-taught' },
    ],
    sections: [
      {
        headingEn: 'Kraków’s 1364 university and Collegium Medicum faculty structure',
        bodyEn:
          'Founded in 1364, Jagiellonian University in Kraków operates sixteen faculties uniting comprehensive humanities, sciences, law, and social studies with three dedicated Collegium Medicum faculties: Medicine, Pharmacy, and Health Sciences.\n\nDepending on whether you target English-taught Medical College MD tracks, English-taught humanities/IR/sciences, or traditional Polish-medium degrees, recruitment calendars and entrance exam formats vary substantially.',
        sourceUrls: [
          'https://en.uj.edu.pl/about-university/history',
          'https://en.uj.edu.pl/about-university/faculties-and-other-units/faculties',
        ],
      },
      {
        headingEn: 'Polish Matura & EU candidates via Jagiellonian IRK',
        audience: 'domestic',
        bodyEn:
          'Polish Matura graduates and EU citizens with recognised diplomas apply via the Jagiellonian University IRK platform across first-cycle, second-cycle, and long-cycle uniform master’s degrees.\n\nDomestic admission calculates points from core Matura subjects (plus programme-specific Polish language or practical tests where published) under public Polish statutory rules.',
        sourceUrls: ['https://welcome.uj.edu.pl/en-GB/admission'],
      },
      {
        headingEn: 'International IRK rounds, Medical College exams & Polish visas',
        audience: 'international',
        bodyEn:
          'International applicants holding non-Polish certificates register in Jagiellonian’s IRK portal during dedicated foreign-candidate intakes, preparing verified diploma recognition/legalisation papers, IELTS/TOEFL (or B2 Polish), and programme-specific entrance exams or interviews (such as Medical College science assessments).\n\nNon-EU/EEA admittees verify NAWA / Poland statutory scholarship options and apply for a Polish national study visa prior to TRC residence permit registration; confirm current immigration and recognition requirements on gov.pl and uj.edu.pl.',
        sourceUrls: [
          'https://welcome.uj.edu.pl/en-GB/admission',
          POLAND_NAWA,
          POLAND_UDSC,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are Jagiellonian University medical degrees part of the same university system?',
        answerEn:
          'Yes. The Faculties of Medicine, Pharmacy, and Health Sciences form Jagiellonian University Medical College (Collegium Medicum) in Kraków, carrying dedicated entrance-exam and recruitment schedules inside Jagiellonian IRK.',
        sourceUrls: [
          'https://en.uj.edu.pl/about-university/faculties-and-other-units/faculties',
          'https://welcome.uj.edu.pl/en-GB/admission',
        ],
      },
      {
        questionEn: 'Can international applicants apply without speaking Polish?',
        answerEn:
          'Yes, provided you apply specifically to Jagiellonian University’s English-taught Bachelor’s, Master’s, or six-year Medicine programmes and meet the published IELTS/TOEFL benchmark.',
        sourceUrls: ['https://welcome.uj.edu.pl/en-GB/admission'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['jagiellonian-university', 'agh-university-of-krakow', 'krakow-university-of-economics', 'university-of-warsaw'],
    relatedGuideSlugs: [
      'how-to-study-in-poland-complete-guide',
      'poland-student-visa-guide',
      'nawa-and-banach-scholarships-for-poland-guide',
    ],
    sources: [
      { label: 'Jagiellonian University — History (1364)', url: 'https://en.uj.edu.pl/about-university/history' },
      {
        label: 'Jagiellonian University — Faculties and Other Units',
        url: 'https://en.uj.edu.pl/about-university/faculties-and-other-units/faculties',
      },
      { label: 'Jagiellonian University — Admission Overview', url: 'https://welcome.uj.edu.pl/en-GB/admission' },
      { label: 'NAWA — Polish National Agency for Academic Exchange', url: POLAND_NAWA },
      { label: 'Office for Foreigners (UDSC) — Poland Study Residence Info', url: POLAND_UDSC },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Jagiellonian University admission', 'Jagiellonian Medical College Krakow IRK', 'study in Krakow Poland'],
    tags: ['europe-admissions', 'europe-universities', 'more-european-study-countries'],
  },
  {
    slug: 'how-to-get-admission-in-eotvos-lorand-university',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Eötvös Loránd University (ELTE) Budapest Admission Guide: Felvi, Stipendium & OIF',
    descriptionEn:
      'Admissions guide to Eötvös Loránd University (ELTE) in Budapest (est. 1635): nine faculties, Hungarian Felvi.hu vs English direct portal, Stipendium Hungaricum window, and OIF permits.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Nine academic faculties', value: 'Economics, Education/Psychology, Humanities, Informatics, Law, Primary Education, Science, Social Sciences, Special Needs Education' },
      { label: 'Hungarian-track portal', value: 'Felvi.hu central Hungarian higher-education admissions' },
      { label: 'Scholarship deadline', value: 'Stipendium Hungaricum: typically November – mid-January' },
      { label: 'Self-funded English track', value: 'ELTE direct online portal (typically November to April–July by programme)' },
    ],
    sections: [
      {
        headingEn: 'Budapest’s 1635 university across nine humanities, science & informatics faculties',
        bodyEn:
          'Founded in 1635, Eötvös Loránd University (ELTE) in Budapest comprises nine faculties covering Economics, Education and Psychology, Humanities, Informatics, Law, Primary and Pre-School Education, Science, Social Sciences, and Bárczi Gusztáv Faculty of Special Needs Education.\n\nNotice how ELTE splits admissions strictly by language and financing track: Hungarian-language state-funded seats run centrally via Felvi.hu, whereas international English-language tracks run either through ELTE’s direct online application portal or via Stipendium Hungaricum.',
        sourceUrls: [
          'https://www.elte.hu/en/history',
          'https://www.elte.hu/en/faculties',
          'https://www.elte.hu/en/how-to-apply',
        ],
      },
      {
        headingEn: 'Hungarian Érettségi & EU candidates on central Felvi.hu intake',
        audience: 'domestic',
        bodyEn:
          'Applicants with Hungarian Érettségi qualifications or qualifying EU/EEA citizenship seeking state-funded (állami ösztöndíjas) or self-funded Hungarian-taught degrees register and rank choices inside Hungary’s central Felvi.hu higher-education admission system.\n\nPoints incorporate secondary graduation exams, advanced-level bonuses, and faculty prerequisites published annually by the Educational Authority.',
        sourceUrls: ['https://www.elte.hu/en/how-to-apply'],
      },
      {
        headingEn: 'Stipendium Hungaricum vs direct English rounds & OIF Hungary residence',
        audience: 'international',
        bodyEn:
          'Non-Hungarian applicants targeting ELTE’s English-taught Bachelor’s, Master’s, and Doctoral degrees apply either as self-funded students directly on ELTE’s online application portal (typically open from November until April–July depending on programme) or under Stipendium Hungaricum bilateral scholarship calls closing earlier in November–mid-January.\n\nCandidates typically complete IELTS/TOEFL verification plus online academic entrance exams/interviews per faculty. Non-EU/EEA admittees apply for a Hungarian Student Residence Permit (or national visa D conversion) through the National Directorate-General for Aliens Policing (OIF); confirm current rules and financial requirements directly on oif.gov.hu and elte.hu.',
        sourceUrls: [
          'https://www.elte.hu/en/how-to-apply',
          HUNGARY_OIF,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When should Stipendium Hungaricum applicants apply for ELTE?',
        answerEn:
          'ELTE specifies that Stipendium Hungaricum scholarship applicants apply earlier during the November to mid-January window (via both Tempus Public Foundation and partner country authorities), whereas self-funded international deadlines usually extend between April and July depending on programme.',
        sourceUrls: ['https://www.elte.hu/en/how-to-apply'],
      },
      {
        questionEn: 'Does ELTE offer Computer Science and Informatics degrees in English?',
        answerEn:
          'Yes. ELTE’s Faculty of Informatics offers English-taught Bachelor’s and Master’s programmes alongside Economics, Psychology, Science, and Humanities tracks listed on ELTE’s online admissions portal.',
        sourceUrls: ['https://www.elte.hu/en/faculties', 'https://www.elte.hu/en/how-to-apply'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['eotvos-lorand-university', 'corvinus-university-of-budapest', 'semmelweis-university', 'university-of-debrecen'],
    relatedGuideSlugs: [
      'stipendium-hungaricum-scholarship-guide',
      'how-to-study-in-hungary-complete-guide',
      'student-visa-embassy-appointment-and-document-checklist-europe',
    ],
    sources: [
      { label: 'ELTE — University History (1635)', url: 'https://www.elte.hu/en/history' },
      { label: 'ELTE — Nine Faculties', url: 'https://www.elte.hu/en/faculties' },
      { label: 'ELTE — How to Apply (Felvi, Direct & Stipendium Hungaricum)', url: 'https://www.elte.hu/en/how-to-apply' },
      { label: 'Hungary National Directorate-General for Aliens Policing (OIF) — Studies Residence Permit', url: HUNGARY_OIF },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Eotvos Lorand University admission', 'ELTE Budapest Stipendium Hungaricum Felvi', 'study in Hungary ELTE'],
    tags: ['europe-admissions', 'europe-universities', 'more-european-study-countries'],
  },
];
