import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 8C — Dedicated University Admission Guides for 14 Newly Added Regional
// City-Hub Institutions Across 7 Peer Destinations (the 18 Wave 8C Asia profiles
// pair directly with their existing canonical guides in lib/guides.ts):
//   - Europe (4): Medical University of Innsbruck, MCI | The Entrepreneurial School,
//     HOGENT University of Applied Sciences and Arts, Artevelde University of Applied Sciences
//   - UK & Ireland (4): Robert Gordon University, North East Scotland College,
//     University of Brighton, BIMM University
//   - Australia & New Zealand (1): IPU New Zealand
//   - USA (1): University of Nebraska Medical Center
//   - Canada (1): New Brunswick Community College
//   - Middle East (1): City University Ajman
//   - India (2): Indian Institute of Management Shillong, National Forensic Sciences University
//
// All facts and URLs verified live HTTP 200 against official Tier-1 portals on 2026-12-06.
// ─────────────────────────────────────────────────────────────────────────────

export const WAVE8C_HUB_GUIDES: Guide[] = [
  // ─────────────────── EUROPE: INNSBRUCK & GHENT (4) ───────────────────
  {
    slug: 'medical-university-of-innsbruck-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Medical University of Innsbruck Admission: MedAT & PhD',
    descriptionEn:
      'Admission guide to the Medical University of Innsbruck in Tyrol, Austria: German-taught Human Medicine and Dentistry via MedAT, English MSc tracks, and Biomedical PhD routes.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Location & status', value: 'Public medical university at Innrain 52 / Fritz-Pregl-Straße 3, Innsbruck, Tyrol, Austria (independent university since 2004)' },
      { label: 'Student body', value: 'Around 3,800–3,900 students across clinical diplomas, molecular medicine, pharmaceutical sciences, and ~450 PhD candidates' },
      { label: 'Language split', value: 'Human Medicine, Dentistry, BSc Molecular Medicine & MSc Psychotherapy in German (C1); MSc Molecular Medicine, MSc Pharmaceutical Sciences & Biomedical PhD in English' },
      { label: 'Entrance testing', value: 'National MedAT-H / MedAT-Z written entrance test for Dr.med.univ. and Dr.med.dent.' },
    ],
    sections: [
      {
        headingEn: 'Tyrol’s public medical university & degree structure',
        bodyEn:
          'Established as a standalone public university in 2004 from Innsbruck’s historic medical faculty, the Medical University of Innsbruck (Medizinische Universität Innsbruck) educates roughly 3,800 to 3,900 students across medical-theoretical institutes and Tyrol’s university hospital clinical divisions around Innrain 52 and Fritz-Pregl-Straße 3. Its flagship first-cycle professional diplomas award Dr.med.univ. in Human Medicine and Dr.med.dent. in Dentistry.\n\nAlongside clinical diplomas, the university runs a consecutive Bachelor (BSc) and Master (MSc) pathway in Molecular Medicine, an English-taught MSc in Pharmaceutical Sciences — Drug Development and Regulatory Affairs (PHARM_SCI), a German-medium Master’s in Psychotherapy, nine structured research tracks within the Innsbruck PhD School for Biomedical Sciences (Q794 440), and a part-time Clinical PhD for medical and dental graduates.',
        sourceUrls: [
          'https://www.i-med.ac.at/en/universitaet/',
          'https://www.i-med.ac.at/en/studium/',
        ],
      },
      {
        headingEn: 'German C1 clinical diplomas vs English-medium MSc & PhD entry',
        bodyEn:
          'Language preparation depends strictly on the target qualification. Human Medicine (Dr.med.univ.), Dentistry (Dr.med.dent.), BSc Molecular Medicine, MSc Psychotherapy, Clinical PhD, and university continuing-education courses (Universitätslehrgänge) are delivered in German only, requiring certified C1 German proficiency (such as ÖSD, TestDaF, or DSH) plus supplementary Latin (Latein Ergänzungsprüfung) where absent on secondary transcripts.\n\nCandidates seeking English-medium study enter at postgraduate and doctoral levels: MSc Molecular Medicine, MSc Pharmaceutical Sciences (Drug Development and Regulatory Affairs), and the full-time Doctor of Philosophy in the Innsbruck PhD School for Biomedical Sciences conduct selection and research supervision in English.',
        sourceUrls: [
          'https://www.i-med.ac.at/en/studium/',
          'https://www.i-med.ac.at/en/studium/zulassung/',
        ],
      },
      {
        headingEn: 'Austrian & EU/EEA MedAT registration and quota rules',
        audience: 'domestic',
        bodyEn:
          'Austrian Matura holders and EU/EEA applicants register online in March via Austria’s joint medical admissions portal for the single-day July MedAT-H (Human Medicine) or MedAT-Z (Dentistry) examination held in Innsbruck. Under Austrian university law, statutory seat allocations apply across the Austrian-certificate quota and the EU/EEA-assimilated quota.\n\nApplicants to BSc Molecular Medicine complete a dedicated MUI admission procedure (Aufnahmeverfahren), while EU/EEA candidates for MSc Molecular Medicine, MSc Pharmaceutical Sciences, or the Biomedical PhD submit academic transcripts and English proficiency proof through the Student Services Department (Abteilung Studierendenservices).',
        sourceUrls: [
          'https://www.i-med.ac.at/en/studium/zulassung/',
        ],
      },
      {
        headingEn: 'Non-EU/EEA document legalisation, tuition & Austrian residence permits',
        audience: 'international',
        bodyEn:
          'Applicants from outside the EU/EEA competing for Human Medicine or Dentistry register for MedAT within the third-country quota and must present diplomatically legalised or Apostilled secondary school-leaving certificates alongside certified C1 German credentials before enrolment. Non-EU/EEA postgraduate and doctoral candidates apply directly to the English-taught MSc or Innsbruck PhD School rounds and verify Austrian ÖH student-union and semester tuition obligations upon admission.\n\nAdmitted third-country nationals apply for an Austrian Student Residence Permit (Aufenthaltsbewilligung – Studierender) via the competent Austrian embassy or consulate. This is general information, not immigration, medical-licensing, or financial advice; rules, seat quotas, and tuition fees change frequently — verify all details on i-med.ac.at and official Austrian government portals before acting.',
        sourceUrls: [
          'https://www.i-med.ac.at/en/studium/zulassung/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can Human Medicine or Dentistry be studied in English at the Medical University of Innsbruck?',
        answerEn:
          'No. Both the Dr.med.univ. Human Medicine diploma and the Dr.med.dent. Dentistry diploma (as well as BSc Molecular Medicine) are taught exclusively in German and require C1 German proficiency plus competitive ranking on the German-language MedAT entrance test.',
        sourceUrls: [
          'https://www.i-med.ac.at/en/studium/',
          'https://www.i-med.ac.at/en/studium/zulassung/',
        ],
      },
      {
        questionEn: 'Which programmes at the Medical University of Innsbruck are taught in English?',
        answerEn:
          'The university lists English-medium admission routes for the Master’s Program in Molecular Medicine, the Master’s Program in Pharmaceutical Sciences (Drug Development and Regulatory Affairs), and the nine doctoral programmes of the Innsbruck PhD School for Biomedical Sciences.',
        sourceUrls: [
          'https://www.i-med.ac.at/en/studium/',
          'https://www.i-med.ac.at/en/studium/zulassung/',
        ],
      },
    ],
    relatedExamSlugs: [
      'osd',
      'testdaf',
      'dsh',
      'ielts',
      'toefl',
      'cambridge-c1-advanced',
    ],
    relatedCollegeSlugs: [
      'medical-university-of-innsbruck',
      'university-of-innsbruck',
      'mci-the-entrepreneurial-school',
      'medical-university-of-graz',
      'medical-university-of-vienna',
    ],
    relatedGuideSlugs: [
      'university-of-innsbruck-admission-guide',
      'mci-the-entrepreneurial-school-admission-guide',
      'medical-university-of-graz-admission-guide',
    ],
    sources: [
      { label: 'Medical University of Innsbruck — University Profile & History', url: 'https://www.i-med.ac.at/en/universitaet/' },
      { label: 'Medical University of Innsbruck — Studies and Teaching Overview', url: 'https://www.i-med.ac.at/en/studium/' },
      { label: 'Medical University of Innsbruck — Admission Procedure and Enrolment', url: 'https://www.i-med.ac.at/en/studium/zulassung/' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Medical University of Innsbruck admission', 'MedAT Innsbruck requirements', 'MUI Pharmaceutical Sciences Molecular Medicine English', 'Innsbruck PhD School Biomedical Sciences'],
    tags: ['mbbs-and-medicine-in-europe', 'more-european-universities'],
  },

  {
    slug: 'mci-the-entrepreneurial-school-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'MCI Innsbruck Admission Guide: Bachelor & Master Tracks',
    descriptionEn:
      'How to apply to MCI | The Entrepreneurial School in Innsbruck, Austria: English and German bachelor’s and four-semester master’s degrees, time models, and Ulysseus mobility.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Location & network', value: 'Innsbruck, Tyrol, Austria (~3,500 students from 63 countries; member of the Ulysseus European University alliance)' },
      { label: 'Two academic pillars', value: 'Management & Society and Technology & Life Sciences' },
      { label: 'Study time models', value: 'Full-Time (weekday), Part-Time (Friday–Saturday), Online/Blended Learning, and Dual company-integrated BSc' },
      { label: 'Multiple applications', value: 'Permitted across multiple MCI programmes; final choice confirmed after admission evaluations' },
    ],
    sections: [
      {
        headingEn: 'Management & Society and Technology & Life Sciences in Innsbruck',
        bodyEn:
          'Situated in central Innsbruck and educating more than 3,500 students across 63 nationalities, MCI | The Entrepreneurial School operates as an accredited Austrian university of applied sciences partner within the eight-university Ulysseus European University alliance. Degree offerings are grouped into two academic pillars: Management & Society and Technology & Life Sciences.\n\nMCI structures its degrees across four distinct delivery formats: traditional weekday Full-Time (FT) study, career-compatible Part-Time (PT) cohorts meeting mainly Friday afternoons and Saturdays, synchronous/asynchronous Online and Blended Learning tracks, and a Dual study model in Smart Building Technologies combining MCI semesters with year-round partner-company employment.',
        sourceUrls: [
          'https://www.mci.edu/en/study/bachelor',
          'https://www.mci.edu/en/study/international',
        ],
      },
      {
        headingEn: 'English-taught bachelor’s & four-semester master’s portfolio',
        bodyEn:
          'At undergraduate level, MCI delivers three entirely English-taught Bachelor’s programmes—Business & Management (FT), Entrepreneurship, Tourism & Leisure Business (FT), and Business Administration (Online)—alongside German-taught degrees in Biotechnology & Food Engineering, Digital Business & Software Engineering, Environmental, Process & Energy Engineering, Industrial Engineering & Management, Mechatronics, Medical, Health & Sports Engineering, Management & Law, Management, Communication & IT, and Social Work.\n\nAt postgraduate level, MCI’s four-semester English-taught Master’s portfolio spans International Business & Management (FT/PT), International Business & Law (FT), International Health & Social Management (FT), European Health Economics & Management (FT), Entrepreneurship & Tourism (FT), Management, Communication & IT (FT), Business Psychology & Management (Online), Biotechnology (FT), Environmental, Process & Energy Engineering (FT), Mechatronics – Smart Technologies (FT), and Medical & Sports Technologies (FT). Applications to English-medium degrees must be submitted in English.',
        sourceUrls: [
          'https://www.mci.edu/en/study/bachelor',
          'https://www.mci.edu/en/study/master',
        ],
      },
      {
        headingEn: 'Austrian & EU/EEA multi-programme applications and selection',
        audience: 'domestic',
        bodyEn:
          'Applicants from Austria and EU/EEA states submit online applications directly to MCI and may apply simultaneously to multiple MCI study programmes provided they articulate clear motivation for each track; candidates choose their final seat after completing the admission procedures.\n\nUndergraduate applicants present an Austrian Reifeprüfung (Matura), Berufsreifeprüfung, relevant Studienberechtigungsprüfung, or equivalent EU secondary credential, while four-semester Master’s applicants document a completed subject-relevant bachelor’s degree (minimum 180 ECTS) ahead of MCI’s structured written/CV evaluation and structured admissions interview.',
        sourceUrls: [
          'https://www.mci.edu/en/study/bachelor',
          'https://www.mci.edu/en/study/master',
        ],
      },
      {
        headingEn: 'Non-EU/EEA earlier deadlines, double degrees & Austrian visas',
        audience: 'international',
        bodyEn:
          'More than 150 international full-degree students and roughly 400 incoming exchange students join MCI each year, with enrolled degree students eligible for over 20 double- and joint-degree pathways and 300+ partner-university exchange placements. Because third-country nationals require Austrian visa and residence-permit clearance before autumn lectures begin, non-EU/EEA full-degree applicants should target MCI’s early winter/spring application rounds.\n\nAdmitted non-EU/EEA students apply for an Austrian Student Residence Permit with legalized transcripts and proof of living funds. This is general information, not immigration or financial advice; rules, tuition rates, and cohort deadlines change each cycle — verify current details on mci.edu and official Austrian government sites before acting.',
        sourceUrls: [
          'https://www.mci.edu/en/study/international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I apply to more than one degree programme at MCI Innsbruck in the same intake?',
        answerEn:
          'Yes. MCI explicitly permits multiple applications across different bachelor’s or master’s programmes as long as you demonstrate genuine motivation for each chosen track; your final programme selection is made after completing the admission procedures.',
        sourceUrls: [
          'https://www.mci.edu/en/study/bachelor',
          'https://www.mci.edu/en/study/master',
        ],
      },
      {
        questionEn: 'In what language must applications for MCI’s English-taught degrees be submitted?',
        answerEn:
          'Applications for MCI’s English-language bachelor’s and master’s programmes are accepted in English only, with certified English proficiency (such as IELTS, TOEFL iBT, or Cambridge C1 Advanced) verified during admission.',
        sourceUrls: [
          'https://www.mci.edu/en/study/bachelor',
          'https://www.mci.edu/en/study/master',
        ],
      },
    ],
    relatedExamSlugs: [
      'ielts',
      'toefl',
      'cambridge-c1-advanced',
      'osd',
      'testdaf',
    ],
    relatedCollegeSlugs: [
      'mci-the-entrepreneurial-school',
      'university-of-innsbruck',
      'medical-university-of-innsbruck',
      'graz-university-of-technology',
    ],
    relatedGuideSlugs: [
      'university-of-innsbruck-admission-guide',
      'medical-university-of-innsbruck-admission-guide',
      'graz-university-of-technology-admission-guide',
    ],
    sources: [
      { label: 'MCI Innsbruck — Bachelor’s Study Programmes (English & German)', url: 'https://www.mci.edu/en/study/bachelor' },
      { label: 'MCI Innsbruck — Master’s Study Programmes (English & German)', url: 'https://www.mci.edu/en/study/master' },
      { label: 'MCI Innsbruck — Studying Internationally, Double Degrees & Ulysseus', url: 'https://www.mci.edu/en/study/international' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['MCI Innsbruck admission guide', 'MCI Entrepreneurial School English bachelor master', 'study business engineering Innsbruck Austria', 'Ulysseus MCI Innsbruck'],
    tags: ['more-european-universities', 'europe-languages-and-english-taught'],
  },

  {
    slug: 'hogent-university-of-applied-sciences-and-arts-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'HOGENT Admission Guide: Ghent Schools & Enrolment',
    descriptionEn:
      'Applying to HOGENT University of Applied Sciences and Arts in Ghent, Belgium: nine schools, Dutch B1/B2 & preparatory year rules, EEA June deadline, and non-EEA pre-selection.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Location & alliances', value: 'Ghent, Flanders, Belgium; member of Ghent University Association & U!REKA European University' },
      { label: 'Academic structure', value: '8 disciplinary Schools (including KASK & Royal Conservatory School of Arts) plus GO5 School of Associate Degrees' },
      { label: 'Dutch thresholds', value: 'CEFR B1 Dutch for associate degrees; CEFR B2 Dutch for bachelor’s degrees (preparatory Dutch course available)' },
      { label: 'Application windows', value: 'EEA foreign diplomas assessed until 1 June; non-EEA expressions of interest open November with EUR 150 formal stage in January' },
    ],
    sections: [
      {
        headingEn: 'Nine Ghent schools, KASK School of Arts & U!REKA partnership',
        bodyEn:
          'Situated in Ghent—Flanders’ largest student city—HOGENT (Hogeschool Gent) is a public University of Applied Sciences and Arts belonging to both the Ghent University Association and the U!REKA European University alliance for climate-neutral and smart cities. Academic teaching, practice-based research, and artistic creation span eight specialized schools plus GO5, HOGENT’s dedicated school for associate degrees.\n\nThe eight disciplinary schools comprise the School of Teacher Training, School of Healthcare, School of Social Welfare, School of Built Environment, School of IT and Digital Innovation, School of Business and Management, School of Bioscience and Industrial Technology, and the School of Arts (housing KASK and the Royal Conservatory for fine arts, design, drama, audiovisual arts, and music).',
        sourceUrls: [
          'https://www.hogent.be/en/about-us/',
        ],
      },
      {
        headingEn: 'Dutch B1/B2 proficiency, preparatory year & English options',
        bodyEn:
          'Regular professional bachelor’s and associate degree programmes at HOGENT are taught primarily in Dutch alongside selected English-taught business, IT, semester, and School of Arts master’s offerings. For Dutch-taught study, degree candidates must document CEFR Level B1 Dutch for associate degrees (GO5) or CEFR Level B2 Dutch for bachelor’s programmes.\n\nApplicants who meet HOGENT’s academic diploma equivalence rules but do not yet hold B1 or B2 Dutch can receive conditional admission to complete HOGENT’s preparatory Dutch language year before starting degree modules, noting that preparatory seats are capped. Candidates applying to the School of Arts additionally complete discipline-specific artistic admission assessments.',
        sourceUrls: [
          'https://www.hogent.be/en/how-to-apply/',
          'https://www.hogent.be/en/future-student/application-and-requirements/',
        ],
      },
      {
        headingEn: 'Belgian & EEA degree enrolment (1 June foreign-diploma cutoff)',
        audience: 'domestic',
        bodyEn:
          'Holders of a recognised Belgian secondary diploma enrol directly online, while EEA citizens applying with a non-Belgian secondary or higher-education degree initiate HOGENT’s online foreign-diploma assessment from November onward.\n\nAll EEA foreign-degree files submitted before the 1 June deadline are evaluated for diploma equivalence; approved applicants receive either an unconditional letter of acceptance or a conditional acceptance linked to the preparatory Dutch course.',
        sourceUrls: [
          'https://www.hogent.be/en/future-student/application-and-requirements/',
        ],
      },
      {
        headingEn: 'Non-EEA November expression of interest, EUR 150 fee & Belgian visas',
        audience: 'international',
        bodyEn:
          'Due to administrative and regulatory processing caps, HOGENT runs a staged intake for non-EEA citizens holding foreign diplomas. Candidates submit an online Expression of Interest starting in November, receive selection notifications from 1 December, and—if invited—submit their full application dossier and EUR 150 application fee once the portal opens in early January.\n\nAccepted non-EEA students remain responsible for securing a Belgian long-stay student visa (Type D) and registering for a Belgian residence card upon arrival in Ghent. This is general information, not immigration or financial advice; capacity limits, fees, and visa rules change frequently — verify current dates on hogent.be and official Belgian government portals before acting.',
        sourceUrls: [
          'https://www.hogent.be/en/future-student/application-and-requirements/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What level of Dutch is required for Dutch-taught degrees at HOGENT?',
        answerEn:
          'HOGENT requires CEFR Level B1 Dutch for associate degrees and CEFR Level B2 Dutch for bachelor’s programmes; academically eligible candidates without B1/B2 Dutch may apply for conditional admission via HOGENT’s preparatory Dutch course (subject to seat limits).',
        sourceUrls: ['https://www.hogent.be/en/future-student/application-and-requirements/'],
      },
      {
        questionEn: 'How does HOGENT’s non-EEA international application process work?',
        answerEn:
          'Non-EEA candidates with foreign degrees first submit an Expression of Interest opening in November, receive pre-selection outcomes from 1 December, and—if selected—submit full documents and the EUR 150 application fee from early January.',
        sourceUrls: ['https://www.hogent.be/en/future-student/application-and-requirements/'],
      },
    ],
    relatedExamSlugs: [
      'ielts',
      'toefl',
      'cambridge-b2-first',
      'cambridge-c1-advanced',
    ],
    relatedCollegeSlugs: [
      'hogent-university-of-applied-sciences-and-arts',
      'ghent-university',
      'artevelde-university-of-applied-sciences',
      'ku-leuven',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-ghent-university',
      'artevelde-university-of-applied-sciences-admission-guide',
      'how-to-get-admission-in-ku-leuven',
    ],
    sources: [
      { label: 'HOGENT — About Us, Nine Schools & U!REKA European University', url: 'https://www.hogent.be/en/about-us/' },
      { label: 'HOGENT — How to Apply (Degree & Exchange Students)', url: 'https://www.hogent.be/en/how-to-apply/' },
      { label: 'HOGENT — Degree Student Application Steps, Deadlines & Language Rules', url: 'https://www.hogent.be/en/future-student/application-and-requirements/' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['HOGENT admission guide', 'Hogeschool Gent international application', 'KASK Ghent School of Arts admission', 'study applied sciences Ghent Belgium'],
    tags: ['more-european-universities', 'applying-and-living-in-europe'],
  },

  {
    slug: 'artevelde-university-of-applied-sciences-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Artevelde UAS Admission Guide: Ghent English Degrees',
    descriptionEn:
      'Step-by-step guide to Artevelde University of Applied Sciences in Ghent, Belgium: five three-year English-taught bachelor’s degrees, shortened tracks, learning credits, and enrolment.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campuses & city', value: 'Urban campuses across Ghent, Belgium (including Kantienberg, Stropkaai, Leeuwstraat & Kattenberg)' },
      { label: 'Five interest areas', value: 'Business and Management; Communication, Media and Design; Education; Health and Care; People and Society' },
      { label: 'English bachelor’s', value: '5 three-year English-taught professional bachelor’s degrees (with full-time, part-time & shortened degree-holder tracks)' },
      { label: 'Intakes', value: 'Main degree intake in September (selected shortened/exchange intakes in February)' },
    ],
    sections: [
      {
        headingEn: 'Ghent campuses & five practice-oriented programme fields',
        bodyEn:
          'Artevelde University of Applied Sciences (Arteveldehogeschool) operates across central Ghent campuses—including Kantienberg, Stropkaai, Leeuwstraat, and Kattenberg—within the KU Leuven Association framework in Flanders. Its associate degrees, three-year professional bachelor’s degrees, postgraduate certificates, and international semester programmes are organised across five fields of interest: Business and Management, Communication, Media and Design, Education, Health and Care, and People and Society.\n\nCurricula combine classroom seminars with mandatory workplace internships, studio labs, and international partner projects, allowing degree holders in related disciplines to apply for shortened one- to two-year bachelor’s completion tracks.',
        sourceUrls: [
          'https://www.arteveldehogeschool.be/en/about-us',
          'https://www.arteveldehogeschool.be/en/programmes/bachelors-degree',
        ],
      },
      {
        headingEn: 'Five English-taught bachelor’s degrees & postgraduate tracks',
        bodyEn:
          'Unlike Flemish institutions restricted to Dutch at undergraduate level, Artevelde UAS delivers five full three-year (180 ECTS) professional Bachelor’s degrees taught entirely in English: International Business Management (Stropkaai campus), International Communication Management, International Graphic and Digital Media, International Journalism, and International Organisation and Management.\n\nIn addition, Artevelde UAS offers English-taught postgraduate and micro-credential options—such as the one-year mainly online Postgraduate Certificate in Hearing, Implants and Rehabilitation and the 12-week Dutch for Professionals track—plus English-medium International Semester Programmes (15 March–15 May window for Autumn; 1 September–1 November window for Spring) in Business, Media, Bridges in Education, Healthcare Studies, and Social Practices.',
        sourceUrls: [
          'https://www.arteveldehogeschool.be/en/programmes/bachelors-degree',
          'https://www.arteveldehogeschool.be/en/enrolment',
        ],
      },
      {
        headingEn: 'Flemish & EEA enrolment, study contracts and learning credits',
        audience: 'domestic',
        bodyEn:
          'Applicants holding a Flemish secondary education diploma enrol directly online without an entrance exam for non-artistic professional bachelor’s degrees, creating a student account, signing their annual study contract, and allocating their statutory Flemish Higher Education learning-credit (leerkrediet) balance.\n\nEEA nationals holding a non-Belgian secondary diploma submit certified transcripts and English CEFR B2 (for English-taught degrees) or Dutch B2 (for Dutch-taught degrees) certificates for credential verification prior to September or February start dates.',
        sourceUrls: [
          'https://www.arteveldehogeschool.be/en/enrolment',
        ],
      },
      {
        headingEn: 'Non-EEA foreign-diploma screening, blocked accounts & Belgian Type D visas',
        audience: 'international',
        bodyEn:
          'Non-EEA degree-seeking candidates (as well as applicants holding recognised refugee status, who follow identical academic admission standards) apply online through Artevelde UAS’s international enrolment portal, submitting secondary school diplomas equivalent to the Flemish diploma alongside IELTS Academic, TOEFL iBT, or Cambridge B2/C1 English results.\n\nOnce Artevelde UAS issues formal admission clearance, non-EEA students arrange proof of financial solvency (such as Artevelde’s blocked-account procedure) and apply for a Belgian Type D student visa. This is general information, not immigration or financial advice; tuition rates for EEA vs non-EEA students and visa rules change yearly — verify all details on arteveldehogeschool.be and official Belgian government portals before acting.',
        sourceUrls: [
          'https://www.arteveldehogeschool.be/en/enrolment',
          'https://www.arteveldehogeschool.be/en/programmes/bachelors-degree',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which bachelor’s degrees are taught in English at Artevelde University of Applied Sciences?',
        answerEn:
          'Artevelde UAS offers five three-year English-taught professional bachelor’s degrees in Ghent: International Business Management, International Communication Management, International Graphic and Digital Media, International Journalism, and International Organisation and Management.',
        sourceUrls: ['https://www.arteveldehogeschool.be/en/programmes/bachelors-degree'],
      },
      {
        questionEn: 'When do exchange applications close at Artevelde UAS?',
        answerEn:
          'Nominated exchange students apply between 15 March and 15 May for the Autumn semester and between 1 September and 1 November for the Spring semester.',
        sourceUrls: ['https://www.arteveldehogeschool.be/en/enrolment'],
      },
    ],
    relatedExamSlugs: [
      'ielts',
      'toefl',
      'cambridge-b2-first',
      'cambridge-c1-advanced',
    ],
    relatedCollegeSlugs: [
      'artevelde-university-of-applied-sciences',
      'ghent-university',
      'hogent-university-of-applied-sciences-and-arts',
      'ku-leuven',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-ghent-university',
      'hogent-university-of-applied-sciences-and-arts-admission-guide',
      'how-to-get-admission-in-ku-leuven',
    ],
    sources: [
      { label: 'Artevelde UAS — About Us & Ghent Campuses', url: 'https://www.arteveldehogeschool.be/en/about-us' },
      { label: 'Artevelde UAS — English-Taught Bachelor’s, Postgraduate & Semester Programmes', url: 'https://www.arteveldehogeschool.be/en/programmes/bachelors-degree' },
      { label: 'Artevelde UAS — Enrolment for Degree-Seeking, Exchange & Refugee Students', url: 'https://www.arteveldehogeschool.be/en/enrolment' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Artevelde University of Applied Sciences admission', 'Arteveldehogeschool English bachelor Ghent', 'International Business Communication Media Ghent', 'study in Ghent English bachelor'],
    tags: ['more-european-universities', 'europe-languages-and-english-taught'],
  },

  // ─────────────────── UK & IRELAND: ABERDEEN & BRIGHTON (1–3 of 4) ───────────────────
  {
    slug: 'robert-gordon-university-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Robert Gordon University Admission: UCAS & Garthdee',
    descriptionEn:
      'Complete admission guide to Robert Gordon University (RGU) in Aberdeen, Scotland: eight Garthdee academic schools, Scottish four-year Honours UCAS entry, HNC/HND articulation, and UKVI English rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & scale', value: 'Riverside Garthdee campus in Aberdeen, Scotland (~18,000 students representing 150+ countries)' },
      { label: 'Eight schools', value: 'Aberdeen Business School; Gray’s School of Art; Computing, Engineering & Technology; Health; Law & Social Sciences; Pharmacy, Applied Sciences & Public Health; Scott Sutherland Architecture; Graduate School' },
      { label: 'Intakes', value: 'September main undergraduate & postgraduate intake, plus January postgraduate taught intake on selected masters' },
      { label: 'Application portals', value: 'UCAS for full-time undergraduate degrees; direct RGU portal for postgraduate taught & research study' },
    ],
    sections: [
      {
        headingEn: 'Garthdee riverside campus & eight academic schools in Aberdeen',
        bodyEn:
          'Unified along the wooded banks of the River Dee at Garthdee in southwest Aberdeen, Robert Gordon University (RGU) hosts roughly 18,000 learners drawn from over 150 territories. Academic departments are grouped into eight schools on the Garthdee estate: Aberdeen Business School, Gray’s School of Art (carrying a 140-year creative studio heritage), the School of Computing, Engineering and Technology, the School of Health, the School of Law and Social Sciences, the School of Pharmacy, Applied Sciences and Public Health, The Scott Sutherland School of Architecture & Built Environment, and the Graduate School.\n\nFirst-cycle programmes follow the four-year Aberdeen Honours architecture (BA Hons, BSc Hons, BEng Hons, LLB Hons, MPharm, MArch), integrating salaried industry sandwich years, NHS clinical rotations, or architectural design-studio crits.',
        sourceUrls: [
          'https://www.rgu.ac.uk/study/academic-schools',
          'https://www.rgu.ac.uk/study/international-students',
        ],
      },
      {
        headingEn: 'Portfolio crits, clinical vetting & RGU English test discounts',
        bodyEn:
          'Every programme at RGU is taught in English. Candidates whose prior schooling is outside recognized English-speaking jurisdictions must satisfy both RGU’s school-level English benchmarks (elevated on statutory regulator tracks in Pharmacy, Nursing, Midwifery, Physiotherapy, Diagnostic Radiography, Social Work, and Scots/UK Law) and UKVI Student sponsor criteria—with RGU also publishing negotiated applicant test-fee discounts with selected English exam boards.\n\nApplicants to Gray’s School of Art and Scott Sutherland Architecture submit curated visual portfolios, whereas allied-health and pharmacy cohorts undergo structured interviews and Protecting Vulnerable Groups (PVG) checks.',
        sourceUrls: [
          'https://www.rgu.ac.uk/study/academic-schools',
          'https://www.rgu.ac.uk/study/international-students/english-language-requirements',
        ],
      },
      {
        headingEn: 'Scottish Highers, Degree Link college progression & UCAS entry',
        audience: 'domestic',
        bodyEn:
          'Home and rest-of-UK (RUK) candidates apply via UCAS with Scottish Highers, Advanced Highers, GCE A-Levels, or vocational diplomas. Through North East Scotland articulation pathways—most notably with neighbouring North East Scotland College (NESCol)—holders of mapped SCQF Level 7 HNC or Level 8 HND awards enter directly into Stage 2 or Stage 3 of four-year RGU Honours degrees through UCAS.\n\nEligible Scottish-resident undergraduates claim tuition support via the Student Awards Agency Scotland (SAAS), while English, Welsh, and Northern Irish students use their respective statutory loan agencies.',
        sourceUrls: [
          'https://www.rgu.ac.uk/study/academic-schools',
        ],
      },
      {
        headingEn: 'Overseas January/September intakes & RGU Immigration Team CAS',
        audience: 'international',
        bodyEn:
          'Overseas bachelor’s candidates apply on UCAS, whereas taught postgraduate (MSc, MBA, LLM) and doctoral research candidates submit direct online RGU applications for September or January start windows—observing earlier international submission cutoffs so CAS issuance aligns with start dates.\n\nAs a licensed Student Sponsor, RGU’s specialist Immigration Team guides offer holders through Confirmation of Acceptance for Studies (CAS) preparation for the UK Student visa. This is general information, not immigration or financial advice; Home Office rules, health surcharges, and Garthdee course fees change regularly — verify current criteria on rgu.ac.uk and gov.uk before acting.',
        sourceUrls: [
          'https://www.rgu.ac.uk/study/international-students',
          'https://www.rgu.ac.uk/study/international-students/english-language-requirements',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Robert Gordon University offer January start dates for postgraduate students?',
        answerEn:
          'Yes. Alongside its main September intake, RGU offers January postgraduate taught start dates across selected business, computing, engineering, law, and health-related master’s programmes, subject to earlier international CAS deadlines.',
        sourceUrls: ['https://www.rgu.ac.uk/study/international-students/english-language-requirements'],
      },
      {
        questionEn: 'Where are Robert Gordon University’s schools located in Aberdeen?',
        answerEn:
          'All eight academic schools—including Aberdeen Business School, Gray’s School of Art, and The Scott Sutherland School of Architecture & Built Environment—are co-located at RGU’s riverside Garthdee campus in Aberdeen.',
        sourceUrls: ['https://www.rgu.ac.uk/study/academic-schools'],
      },
    ],
    relatedExamSlugs: [
      'scottish-highers',
      'a-levels',
      'international-baccalaureate',
      'ielts',
      'toefl',
      'pte-academic',
    ],
    relatedCollegeSlugs: [
      'robert-gordon-university',
      'university-of-aberdeen',
      'north-east-scotland-college',
      'edinburgh-napier-university',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-aberdeen',
      'north-east-scotland-college-admission-guide',
      'edinburgh-napier-university-admission-guide',
    ],
    sources: [
      { label: 'Robert Gordon University — Eight Academic Schools at Garthdee', url: 'https://www.rgu.ac.uk/study/academic-schools' },
      { label: 'Robert Gordon University — International Students & CAS Sponsorship', url: 'https://www.rgu.ac.uk/study/international-students' },
      { label: 'Robert Gordon University — English Language Requirements', url: 'https://www.rgu.ac.uk/study/international-students/english-language-requirements' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Robert Gordon University admission guide', 'RGU Aberdeen Garthdee schools', 'RGU January intake postgraduate', 'Gray School of Art Scott Sutherland UCAS'],
    tags: ['more-uk-ireland-universities', 'scotland-wales-northern-ireland-study'],
  },

  {
    slug: 'north-east-scotland-college-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'North East Scotland College Admission: HNC & HND Routes',
    descriptionEn:
      'Guide to North East Scotland College (NESCol) in Aberdeen and Fraserburgh: SCQF Level 7 HNC and Level 8 HND courses, Scottish Maritime Academy, degree articulation, and direct applications.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Established & locations', value: 'Merged 1 November 2013 (Aberdeen College + Banff & Buchan College); 6 locations incl. Aberdeen City, Aberdeen Altens, Fraserburgh & Scottish Maritime Academy' },
      { label: 'Higher education levels', value: 'SCQF Level 7 Higher National Certificate (HNC, 1 year) & SCQF Level 8 Higher National Diploma (HND, 2 years)' },
      { label: 'University progression', value: '2+2 and 1+3 Degree Link articulation into Year 2 or Year 3 at Scottish universities such as RGU and University of Aberdeen' },
      { label: 'Application route', value: 'Direct online application to NESCol (separate from UCAS choices)' },
    ],
    sections: [
      {
        headingEn: 'Aberdeen campuses, Fraserburgh & the Scottish Maritime Academy',
        bodyEn:
          'Created on 1 November 2013 through the statutory merger of Aberdeen College and Banff & Buchan College, North East Scotland College (NESCol) is the regional vocational and higher-national provider across six North East Scotland sites: Aberdeen City Campus (Gallowgate), Aberdeen Altens Campus (engineering, automotive, and construction trades), Fraserburgh Campus, the Scottish Maritime Academy in Peterhead, and learning centres in Ellon and Inverurie.\n\nFull-time higher-education study centres on one-year SCQF Level 7 Higher National Certificates (HNC) and two-year SCQF Level 8 Higher National Diplomas (HND) across Accounting, Business, Computing, 3D Computer Animation, Art & Design, Engineering, Energy Transition, Social Sciences, and Care, alongside nautical cadetships and apprenticeships.',
        sourceUrls: [
          'https://nescol.ac.uk/about-nescol/',
          'https://nescol.ac.uk/courses/',
        ],
      },
      {
        headingEn: 'SCQF Level 7/8 entry requirements & Scottish university articulation',
        bodyEn:
          'Under the Scottish Credit and Qualifications Framework (SCQF), an HNC carries 120 SCQF credits at Level 7 (equivalent in level to Year 1 of a Scottish bachelor’s degree) and an HND carries 240 SCQF credits up to Level 8 (equivalent in level to Year 2). Entry to HNC/HND programmes typically requires one to two Scottish Highers (or equivalent SCQF Level 6 National Certificates, Foundation Apprenticeships, or GCE A-Levels) plus National 5 literacy/numeracy subjects.\n\nThrough formal articulation pathways, students completing a Graded Unit on a mapped NESCol HNC or HND can apply via UCAS for advanced-standing entry into Year 2 or Year 3 of four-year Honours degrees at Robert Gordon University, the University of Aberdeen, and other Scottish universities.',
        sourceUrls: [
          'https://nescol.ac.uk/courses/',
          'https://nescol.ac.uk/about-nescol/',
        ],
      },
      {
        headingEn: 'Direct NESCol applications & SAAS / bursary funding for UK learners',
        audience: 'domestic',
        bodyEn:
          'Unlike Scottish universities, full-time HNC, HND, National Certificate, and Foundation Apprenticeship applications at NESCol are submitted directly through NESCol’s own online portal rather than UCAS—meaning Scottish school leavers can hold direct NESCol applications alongside up to five UCAS university choices.\n\nEligible Scottish-domiciled students studying full-time HNC or HND qualifications apply to the Student Awards Agency Scotland (SAAS) for tuition-fee support and student loans/bursaries, while Further Education (SCQF Level 4–6) learners apply through NESCol’s student funding office.',
        sourceUrls: [
          'https://nescol.ac.uk/courses/',
        ],
      },
      {
        headingEn: 'International eligibility, English proficiency & UK visa checks',
        audience: 'international',
        bodyEn:
          'Non-UK nationals considering full-time SCQF Level 7/8 Higher National or Scottish Maritime Academy courses must review NESCol’s international student guidance on eligible full-time courses, UKVI Secure English Language Test (SELT) requirements, and current visa sponsorship rules before submitting a direct online application.\n\nWhere UK Student visa sponsorship is required, applicants must verify course-level eligibility under UK Home Office rules for further/higher education colleges. This is general information, not immigration or financial advice; UKVI sponsorship rules and international tuition fees change regularly — verify current policies on nescol.ac.uk and gov.uk before acting.',
        sourceUrls: [
          'https://nescol.ac.uk/students/international-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I apply to North East Scotland College through UCAS or directly?',
        answerEn:
          'You apply directly through NESCol’s online application portal for HNC, HND, and National Certificate courses; applying to NESCol does not use any of your five UCAS undergraduate university choices.',
        sourceUrls: ['https://nescol.ac.uk/courses/'],
      },
      {
        questionEn: 'How do NESCol HNC and HND qualifications connect to Aberdeen universities?',
        answerEn:
          'SCQF Level 7 HNC and Level 8 HND courses align with Year 1 and Year 2 of Scottish Honours degrees, allowing graduates on mapped articulation routes to progress into Year 2 or Year 3 at partner universities such as Robert Gordon University.',
        sourceUrls: [
          'https://nescol.ac.uk/courses/',
          'https://nescol.ac.uk/about-nescol/',
        ],
      },
    ],
    relatedExamSlugs: [
      'scottish-highers',
      'a-levels',
      'ielts',
    ],
    relatedCollegeSlugs: [
      'north-east-scotland-college',
      'robert-gordon-university',
      'university-of-aberdeen',
    ],
    relatedGuideSlugs: [
      'robert-gordon-university-admission-guide',
      'how-to-get-admission-in-university-of-aberdeen',
    ],
    sources: [
      { label: 'North East Scotland College — About NESCol, Campuses & 2013 Merger', url: 'https://nescol.ac.uk/about-nescol/' },
      { label: 'North East Scotland College — HNC, HND & Vocational Course Catalogue', url: 'https://nescol.ac.uk/courses/' },
      { label: 'North East Scotland College — International Students, English & Visa Guidance', url: 'https://nescol.ac.uk/students/international-students/' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['North East Scotland College admission', 'NESCol Aberdeen HNC HND articulation', 'Scottish Maritime Academy NESCol', 'apply to NESCol Aberdeen'],
    tags: ['more-uk-ireland-universities', 'scotland-wales-northern-ireland-study'],
  },

  {
    slug: 'university-of-brighton-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'University of Brighton Admission: UCAS & BSMS Routes',
    descriptionEn:
      'Admission guide to the University of Brighton in England: academic schools, Brighton and Sussex Medical School (BSMS), 150+ UCAS undergraduate courses, and 120+ direct postgraduate degrees.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Location & scope', value: 'Multi-campus public university in Brighton, East Sussex, England (~3,600 postgraduate students; 150+ UG & 120+ PG courses)' },
      { label: 'Academic structure', value: 'Applied Sciences; Architecture, Technology & Engineering; Art & Media; Business & Law; Education, Sport & Health Sciences; Humanities & Social Science; BSMS; Brighton Doctoral College' },
      { label: 'Medical school', value: 'Joint Brighton and Sussex Medical School (BSMS) with University of Sussex (UCAT + mid-October UCAS deadline)' },
      { label: 'Application portals', value: 'UCAS for full-time undergraduate degrees; direct Brighton online portal for most postgraduate & part-time courses' },
    ],
    sections: [
      {
        headingEn: 'Brighton campuses, academic schools & Brighton and Sussex Medical School',
        bodyEn:
          'Spread across coastal and city campuses in Brighton (Moulsecoomb, Falmer, and City campus), the University of Brighton offers over 150 undergraduate degrees and more than 120 taught and research postgraduate courses. Academic teaching spans the School of Applied Sciences, School of Architecture, Technology and Engineering, School of Art and Media, School of Business and Law, School of Education, Sport and Health Sciences, School of Humanities and Social Science, Brighton Doctoral College, and the joint Brighton and Sussex Medical School (BSMS), with a two-College departmental leadership structure taking full effect from January 2027.\n\nJointly run by the Universities of Brighton and Sussex, BSMS delivers the five-year BMBS undergraduate medical degree alongside postgraduate clinical and public-health programmes.',
        sourceUrls: [
          'https://www.brighton.ac.uk/about-us/contact-us/academic-departments/index.aspx',
          'https://www.brighton.ac.uk/studying-here/applying-to-brighton/undergraduate/index.aspx',
          'https://www.brighton.ac.uk/studying-here/applying-to-brighton/postgraduate/index.aspx',
        ],
      },
      {
        headingEn: 'Portfolios, interviews, UCAT & postgraduate direct applications',
        bodyEn:
          'Selection methods vary by discipline across Brighton’s schools. Art, design, photography, media, and architecture applicants are frequently asked to upload a creative portfolio after UCAS submission, while initial teacher education, nursing, midwifery, physiotherapy, paramedic science, and pharmacy candidates complete structured interviews. Applicants to the five-year BSMS Medicine (BMBS) degree sit the UCAT in the summer/autumn before applying and face UCAS’s mid-October medical deadline plus Multiple Mini Interviews (MMIs).\n\nFor postgraduate study—serving a community of roughly 3,600 postgraduate learners—most Master’s and MRes applications are submitted directly to the University of Brighton online (with exceptions such as DfE Apply for Teacher Training PGCE).',
        sourceUrls: [
          'https://www.brighton.ac.uk/studying-here/applying-to-brighton/undergraduate/index.aspx',
          'https://www.brighton.ac.uk/studying-here/applying-to-brighton/postgraduate/index.aspx',
        ],
      },
      {
        headingEn: 'UK undergraduate UCAS timelines & part-time direct routes',
        audience: 'domestic',
        bodyEn:
          'UK full-time undergraduate applicants apply via UCAS Hub using GCE A-Levels, BTEC Nationals, T Levels, Access to HE Diplomas, or IB scores by UCAS’s January equal-consideration deadline (or mid-October for BSMS Medicine), tracking interview invitations and conditional/unconditional offers through UCAS Hub.\n\nApplicants seeking part-time undergraduate degrees, single credit-bearing modules, or accreditation of prior experiential work learning apply directly to the University of Brighton rather than through UCAS.',
        sourceUrls: [
          'https://www.brighton.ac.uk/studying-here/applying-to-brighton/undergraduate/index.aspx',
          'https://www.brighton.ac.uk/studying-here/applying-to-brighton/postgraduate/index.aspx',
        ],
      },
      {
        headingEn: 'International English proof, scholarships & UK Student visas',
        audience: 'international',
        bodyEn:
          'International applicants submit undergraduate applications through UCAS and postgraduate applications directly to the University of Brighton, providing certified transcripts alongside IELTS Academic, TOEFL iBT, PTE Academic, or accepted English credentials meeting course and UKVI thresholds.\n\nFollowing unconditional offer acceptance and tuition deposit clearance, Brighton issues a Confirmation of Acceptance for Studies (CAS) for the UK Student visa route. This is general information, not immigration or financial advice; UKVI visa rules, NHS surcharges, and international fees change annually — verify current requirements on brighton.ac.uk and gov.uk before acting.',
        sourceUrls: [
          'https://www.brighton.ac.uk/studying-here/applying-to-brighton/postgraduate/index.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do I apply for postgraduate Master’s courses at the University of Brighton?',
        answerEn:
          'Most of the University of Brighton’s 120+ taught postgraduate and research degrees accept direct online applications to the university, whereas specific regulated routes (such as PGCE teacher training) use national portals.',
        sourceUrls: ['https://www.brighton.ac.uk/studying-here/applying-to-brighton/postgraduate/index.aspx'],
      },
      {
        questionEn: 'Which universities jointly run Brighton and Sussex Medical School (BSMS)?',
        answerEn:
          'Brighton and Sussex Medical School (BSMS) is operated jointly by the University of Brighton and the University of Sussex across their Falmer campus facilities in Brighton.',
        sourceUrls: ['https://www.brighton.ac.uk/about-us/contact-us/academic-departments/index.aspx'],
      },
    ],
    relatedExamSlugs: [
      'a-levels',
      'international-baccalaureate',
      'scottish-highers',
      'ucat',
      'ielts',
      'toefl',
      'pte-academic',
    ],
    relatedCollegeSlugs: [
      'university-of-brighton',
      'university-of-sussex',
      'bimm-university',
      'university-of-southampton',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-sussex',
      'bimm-university-admission-guide',
      'how-to-get-admission-in-university-of-southampton',
    ],
    sources: [
      { label: 'University of Brighton — Academic Schools, Colleges & BSMS', url: 'https://www.brighton.ac.uk/about-us/contact-us/academic-departments/index.aspx' },
      { label: 'University of Brighton — Applying for Undergraduate Courses', url: 'https://www.brighton.ac.uk/studying-here/applying-to-brighton/undergraduate/index.aspx' },
      { label: 'University of Brighton — Applying for Postgraduate Courses', url: 'https://www.brighton.ac.uk/studying-here/applying-to-brighton/postgraduate/index.aspx' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['University of Brighton admission guide', 'Brighton and Sussex Medical School BSMS UCAS', 'Brighton postgraduate direct application', 'study architecture art engineering Brighton'],
    tags: ['more-uk-ireland-universities', 'applying-to-uk-ireland-in-depth'],
  },
  // ── Remaining 7 guides appended below ──

  {
    slug: 'bimm-university-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'BIMM University Brighton Admission: UCAS & Auditions',
    descriptionEn:
      'Applying to BIMM University (BIMM Music Institute Brighton): Office for Students degree-awarding powers, UCAS applications, auditions, production portfolios, and UK Student Route visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Headquarters & registration', value: 'Brighton, England (three city facilities); registered UK university with the Office for Students (OfS)' },
      { label: 'Qualifications offered', value: '1-year CertHE / Diploma, 3-year BA (Hons) / BMus (Hons) degrees, and Master’s (MA) music degrees' },
      { label: 'Practical assessment', value: 'Audition (Performance/Songwriting), portfolio review (Music Production), or career interview (Music Business, Events & Media)' },
      { label: 'Application routes', value: 'UCAS for UK undergraduate applicants; direct BIMM online application for international & postgraduate students' },
    ],
    sections: [
      {
        headingEn: 'BIMM Music Institute Brighton & creative-industry degree tracks',
        bodyEn:
          'Originating in Brighton and registered with England’s Office for Students (OfS) with its own taught degree-awarding powers, BIMM University operates three specialist studio, rehearsal, and teaching sites across Brighton alongside campuses in London, Manchester, Bristol, Birmingham, Dublin, and Berlin. Over 60 student nationalities are represented across its contemporary music community, with an internal UK inter-city student transfer/exchange scheme available to eligible undergraduates.\n\nProgrammes span one-year CertHE and Diploma courses, three-year undergraduate Honours degrees, and Master’s degrees across Bass, Drums, Guitar, Keyboards, Vocals, Songwriting, Music Composition, Music for Film and Games, Electronic Music Production, Live Sound, Event Management, Music Marketing, Music Journalism, and Music Business.',
        sourceUrls: [
          'https://www.bimm.ac.uk/brighton/',
          'https://www.bimm.ac.uk/course-finder/',
          'https://www.bimm.university/governance-and-quality/',
        ],
      },
      {
        headingEn: 'Auditions, production portfolio reviews & music-business interviews',
        bodyEn:
          'Every BIMM undergraduate offer combines predicted or achieved academic tariffs with a practical discipline assessment—which applicants may book even before submitting their formal UCAS application. Popular Music Performance (guitar, bass, drums, vocals, keyboards) and Songwriting applicants complete a live in-person, virtual, or pre-recorded video audition.\n\nMusic Production and Electronic Music Production candidates complete a digital, remote, or on-campus portfolio review showcasing studio tracks and technical workflow, whereas Music Business, Events, Marketing, and Media candidates attend a structured interview focused on industry goals alongside academic grades.',
        sourceUrls: [
          'https://www.bimm.ac.uk/how-to-apply/',
          'https://www.bimm.ac.uk/course-finder/',
        ],
      },
      {
        headingEn: 'UK undergraduate UCAS checklist & conditional/unconditional offers',
        audience: 'domestic',
        bodyEn:
          'UK domestic undergraduate applicants apply online via UCAS using BIMM’s UCAS course codes and personal statement, then complete their audition, portfolio review, or interview. Once both UCAS credentials and the practical recommendation are logged, BIMM issues a conditional or unconditional offer on UCAS Hub.\n\nUK postgraduate Master’s applicants apply directly to BIMM University online rather than through UCAS.',
        sourceUrls: [
          'https://www.bimm.ac.uk/how-to-apply/',
        ],
      },
      {
        headingEn: 'Direct international applications, CAS issuance & UK Student visas',
        audience: 'international',
        bodyEn:
          'Applicants applying from outside the UK can submit undergraduate or postgraduate applications directly to BIMM online (without needing UCAS) and complete their audition, portfolio review, or interview remotely via video or virtual call. Non-native English speakers meet BIMM academic and UKVI English requirements—or enrol in BIMM’s Pre-sessional English Programme.\n\nBIMM’s Immigration and Compliance Team issues the Confirmation of Acceptance for Studies (CAS) required for a UK Student Route visa. This is general information, not immigration or financial advice; UKVI rules, deposits, and international fees change yearly — verify all details on bimm.ac.uk and gov.uk before acting.',
        sourceUrls: [
          'https://www.bimm.ac.uk/international/',
          'https://www.bimm.ac.uk/how-to-apply/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I complete my BIMM audition or portfolio review before applying on UCAS?',
        answerEn:
          'Yes. BIMM Music Institute explicitly allows performance, songwriting, and music production candidates to book an in-person, virtual, or remote video/digital audition or portfolio review in advance of submitting their formal UCAS application.',
        sourceUrls: ['https://www.bimm.ac.uk/how-to-apply/'],
      },
      {
        questionEn: 'Do international applicants to BIMM Brighton have to use UCAS?',
        answerEn:
          'No. Applicants applying from outside the UK can apply directly to BIMM University online for both undergraduate and postgraduate degrees, completing remote auditions or interviews.',
        sourceUrls: [
          'https://www.bimm.ac.uk/how-to-apply/',
          'https://www.bimm.ac.uk/international/',
        ],
      },
    ],
    relatedExamSlugs: [
      'a-levels',
      'international-baccalaureate',
      'ielts',
      'pte-academic',
      'toefl',
    ],
    relatedCollegeSlugs: [
      'bimm-university',
      'university-of-brighton',
      'university-of-sussex',
      'royal-northern-college-of-music',
    ],
    relatedGuideSlugs: [
      'university-of-brighton-admission-guide',
      'how-to-get-admission-in-university-of-sussex',
      'royal-northern-college-of-music-admission-guide',
    ],
    sources: [
      { label: 'BIMM University — Brighton Campus & Three Facilities', url: 'https://www.bimm.ac.uk/brighton/' },
      { label: 'BIMM University — Course Finder (Degrees, CertHE, Diplomas & MA)', url: 'https://www.bimm.ac.uk/course-finder/' },
      { label: 'BIMM University — How to Apply (UCAS, Auditions, Portfolios & Interviews)', url: 'https://www.bimm.ac.uk/how-to-apply/' },
      { label: 'BIMM University — International Students, CAS & English Requirements', url: 'https://www.bimm.ac.uk/international/' },
      { label: 'BIMM University — Governance, Quality & Office for Students Registration', url: 'https://www.bimm.university/governance-and-quality/' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['BIMM University Brighton admission', 'BIMM Music Institute audition portfolio UCAS', 'study music production songwriting Brighton UK', 'BIMM international direct application'],
    tags: ['more-uk-ireland-universities', 'studying-art-design-and-architecture-uk-ireland'],
  },

  // ─────────────────── AUSTRALIA & NEW ZEALAND: PALMERSTON NORTH (1) ───────────────────
  {
    slug: 'ipu-new-zealand-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'IPU New Zealand Admission: Palmerston North Degrees',
    descriptionEn:
      'Admission guide to IPU New Zealand Tertiary Institute in Palmerston North: NZQA-accredited BCIS bachelor’s, Master of Global Business, Level 5 pathway diplomas, and Offer of Place steps.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & status', value: '57 Aokautere Drive, Palmerston North, Manawatū, New Zealand; NZQA-accredited private tertiary institute' },
      { label: 'Degree portfolio', value: 'Bachelor of Contemporary International Studies (BCIS, 3 years), GradDipCIS, PGDipGB, and Master of Global Business (MGB)' },
      { label: 'Pathway & language', value: 'NZ Diploma in Business (Level 5), NZ Diploma in Tourism & Travel (Level 5), Level 1–5 English Studies & Trinity CertTESOL' },
      { label: 'Partner network', value: 'Reciprocal exchange links including International Pacific University (Japan) and Foreign Trade University (Vietnam)' },
    ],
    sections: [
      {
        headingEn: 'Aokautere campus in Palmerston North & NZQA-accredited degrees',
        bodyEn:
          'Located at 57 Aokautere Drive in Palmerston North (Manawatū-Whanganui), IPU New Zealand Tertiary Institute is an NZQA-accredited private tertiary establishment with residential campus housing and reciprocal exchange agreements linking International Pacific University in Japan and Foreign Trade University in Vietnam.\n\nIts undergraduate spine is the three-year Bachelor of Contemporary International Studies (BCIS), spanning Accounting, International Business, International Relations, Japanese Studies, Management, Marketing, and environmental papers. One-year New Zealand Diplomas at Level 5 in Business (Leadership & Management or Marketing & Sales strands) and Tourism and Travel act as credit pathways into the BCIS. Postgraduate offerings comprise the Graduate Diploma of Contemporary International Studies, Postgraduate Diploma in Global Business (PDGB), and Master of Global Business (MGB) (note that the legacy Master of Contemporary International Studies is closed to new intakes).',
        sourceUrls: [
          'https://www.ipu.ac.nz/about-ipu',
          'https://www.ipu.ac.nz/programmes',
        ],
      },
      {
        headingEn: 'Academic credit recognition, English thresholds & TESOL / JLPT options',
        bodyEn:
          'Instruction across diplomas, BCIS, and Global Business postgraduate programmes is in English, supported on campus by Level 1–5 English Language Studies, the Trinity College London Certificate in TESOL, and Japanese language courses (with IPU also hosting JLPT mock examinations in Palmerston North).\n\nNon-native English applicants meet NZQA Rule 18 academic English requirements for Level 5 diplomas, Level 7 bachelor’s/graduate diplomas, or Level 8–9 postgraduate business programmes via IELTS Academic, TOEFL iBT, or PTE Academic. Applicants holding prior tertiary diplomas or professional credentials can request Recognition of Academic Credit exemptions during application.',
        sourceUrls: [
          'https://www.ipu.ac.nz/programmes',
          'https://www.ipu.ac.nz/how-to-apply',
        ],
      },
      {
        headingEn: 'New Zealand domestic applications via NCEA UE & Level 5 pathways',
        audience: 'domestic',
        bodyEn:
          'New Zealand citizens and permanent residents apply directly online to IPU New Zealand using NCEA University Entrance (for direct entry to the three-year BCIS), Level 4/5 certificates for Level 5 Business or Tourism diplomas, or a completed bachelor’s degree for the Graduate Diploma, PDGB, or Master of Global Business.\n\nDomestic applicants check StudyLink eligibility for student loans, allowances, or Fees Free rules against their chosen NZQA qualification code before confirming enrolment.',
        sourceUrls: [
          'https://www.ipu.ac.nz/programmes',
          'https://www.ipu.ac.nz/how-to-apply',
        ],
      },
      {
        headingEn: 'International Provisional Enrolment, Offer of Place & NZ student visas',
        audience: 'international',
        bodyEn:
          'International applicants submit IPU’s Provisional Enrolment Form online, by email (recruitment@ipu.ac.nz), or by post to Palmerston North alongside a passport copy, certified academic transcripts, two recommendation letters, English test scores, and optional campus-accommodation requests. Successful candidates receive an Offer of Place, Pro-forma Invoice, and any applicable scholarship contract; once Confirmation of Acceptance, Orbit Protect medical/travel insurance, and tuition payment clear, IPU issues the Confirmed Offer of Place and official receipt required by Immigration New Zealand.\n\nIPU New Zealand notes on its official page that it cannot provide immigration advice. Similarly, GlobalStudyBoard provides general information only, not immigration or financial advice; Immigration New Zealand Fee Paying Student Visa rules and fees change frequently — verify all details on ipu.ac.nz and immigration.govt.nz before acting.',
        sourceUrls: [
          'https://www.ipu.ac.nz/how-to-apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is the Master of Contemporary International Studies (MCIS) open to new applicants at IPU New Zealand?',
        answerEn:
          'No. IPU New Zealand states on its official programmes page that the MCIS is being renamed and no longer accepts new enrolments; new postgraduate applicants apply instead to the Master of Global Business (MGB), Postgraduate Diploma in Global Business (PDGB), or Graduate Diploma of Contemporary International Studies.',
        sourceUrls: ['https://www.ipu.ac.nz/programmes'],
      },
      {
        questionEn: 'What documents are required in an international application to IPU New Zealand?',
        answerEn:
          'IPU’s How to Apply guide specifies the completed Provisional Enrolment Form, passport copy, certified academic transcripts, two recommendation letters, proof of English proficiency, any work-experience or credit-exemption records, and accommodation preferences.',
        sourceUrls: ['https://www.ipu.ac.nz/how-to-apply'],
      },
    ],
    relatedExamSlugs: [
      'ncea-ue',
      'ielts',
      'toefl',
      'pte-academic',
      'jlpt',
    ],
    relatedCollegeSlugs: [
      'ipu-new-zealand',
      'massey-university',
      'ucol-universal-college-of-learning',
      'university-of-waikato',
    ],
    relatedGuideSlugs: [
      'massey-and-lincoln-universities-new-zealand-guide',
      'ucol-universal-college-of-learning-admission-guide',
      'aut-and-university-of-waikato-guide',
    ],
    sources: [
      { label: 'IPU New Zealand — About IPU New Zealand (Palmerston North)', url: 'https://www.ipu.ac.nz/about-ipu' },
      { label: 'IPU New Zealand — Programmes of Study (MGB, BCIS, Diplomas & TESOL)', url: 'https://www.ipu.ac.nz/programmes' },
      { label: 'IPU New Zealand — How to Apply & Offer of Place Procedure', url: 'https://www.ipu.ac.nz/how-to-apply' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['IPU New Zealand admission guide', 'Palmerston North tertiary institute BCIS', 'Master of Global Business IPU New Zealand', 'study Japanese international business New Zealand'],
    tags: ['new-zealand-universities-in-depth', 'more-study-cities-anz'],
  },

  // ─────────────────── USA: OMAHA, NEBRASKA (1) ───────────────────
  {
    slug: 'university-of-nebraska-medical-center-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'UNMC Omaha Admission Guide: Health Professions & UniCAS',
    descriptionEn:
      'Applying to the University of Nebraska Medical Center (UNMC) in Omaha: six health-sciences colleges, AMCAS/AADSAS/PharmCAS/NursingCAS/SOPHAS/UniCAS portals, and $0-fee IGPBS PhD.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Headquarters & system', value: 'Omaha, Nebraska (with regional campuses in Lincoln, Kearney, Norfolk & Scottsbluff-Gering); public academic health sciences center of the University of Nebraska' },
      { label: 'Academic units', value: '6 Colleges (Medicine, Nursing, Pharmacy, Public Health, Allied Health Professions, Dentistry) + 2 institutes + Graduate Studies' },
      { label: 'Centralized portals', value: 'AMCAS (MD), AADSAS (DDS), PharmCAS (PharmD), NursingCAS (Nursing), SOPHAS (Public Health), and UniCAS (Graduate Studies)' },
      { label: 'Graduate GPA & fees', value: 'Minimum 3.0 GPA (3.25 for IGPBS); $60 Graduate Studies fee ($0 application fee for IGPBS biomedical PhD)' },
    ],
    sections: [
      {
        headingEn: 'Nebraska’s public academic health sciences center in Omaha',
        bodyEn:
          'Anchored at its flagship clinical and research campus in midtown Omaha alongside Nebraska Medicine—with statewide health-science campuses in Lincoln, Kearney, Scottsbluff-Gering, and Norfolk—the University of Nebraska Medical Center (UNMC) is Nebraska’s sole public academic health sciences institution. Academic programmes span six colleges (College of Allied Health Professions, College of Dentistry in Lincoln, College of Medicine, College of Nursing, College of Pharmacy, and College of Public Health), two degree-granting institutes, and the Office of Graduate Studies.\n\nUnlike general undergraduate campuses, UNMC admits upper-division bachelor’s completion students (such as BSN Nursing and clinical allied-health degrees), first-professional clinical doctorates (MD, DDS, PharmD, DPT, OTD), MPH/MHA degrees, and MS/PhD biomedical research cohorts.',
        sourceUrls: [
          'https://www.unmc.edu/education/programs.html',
          'https://www.unmc.edu/education/admissions-financialaid.html',
        ],
      },
      {
        headingEn: 'College-by-college centralized portals & Graduate Studies UniCAS rules',
        bodyEn:
          'Each UNMC college manages admissions through its profession’s national centralized service rather than the undergraduate Common App: College of Medicine MD applicants file via AMCAS (with MCAT), College of Dentistry DDS applicants via AADSAS (with DAT), College of Pharmacy via PharmCAS, College of Nursing graduate applicants via NursingCAS, and College of Public Health graduate applicants via SOPHAS.\n\nResearch MS and PhD applicants to the Office of Graduate Studies apply via UniCAS ($60 non-refundable fee; $0 application fee for the Interdisciplinary Graduate Program in Biomedical Sciences, IGPBS), documenting a four-year U.S. bachelor’s degree or equivalent with at least a 3.0 GPA on a 4.0 scale (3.25 minimum for IGPBS), three online recommendation letters, a personal narrative, CV, and GRE scores taken within five years where required by the specific graduate programme.',
        sourceUrls: [
          'https://www.unmc.edu/education/admissions-financialaid.html',
          'https://www.unmc.edu/gradstudies/admissions/steps-to-admission/index.html',
        ],
      },
      {
        headingEn: 'U.S. domestic prerequisites, Nebraska residency & intercampus study',
        audience: 'domestic',
        bodyEn:
          'U.S. citizens and permanent residents applying to UNMC clinical doctorates and upper-division BSN/allied-health tracks complete prerequisite science coursework at an accredited college (such as UNO or UNL) before matriculating, noting statutory Nebraska resident preference and tuition tiers on state-supported clinical seats such as the MD programme.\n\nEnrolled University of Nebraska system students can also use UNMC’s Intercampus Enrollment pathway to take approved coursework across NU campuses toward home-college degree requirements, and file the FAFSA for federal financial aid.',
        sourceUrls: [
          'https://www.unmc.edu/education/admissions-financialaid.html',
          'https://www.unmc.edu/gradstudies/admissions/steps-to-admission/index.html',
        ],
      },
      {
        headingEn: 'International foreign-vendor transcript evaluation & IHME F-1/J-1 visas',
        audience: 'international',
        bodyEn:
          'International applicants (primarily entering MS/PhD Graduate Studies, Public Health via SOPHAS, Nursing graduate tracks, and eligible non-MD health programmes) must submit course-by-course transcript evaluations directly from an approved foreign credential evaluation vendor—UNMC Graduate Studies explicitly instructs international applicants not to mail raw foreign transcripts directly to UNMC—alongside TOEFL iBT or IELTS scores.\n\nFollowing departmental acceptance and final Graduate Studies funding/English review, candidates requiring F-1 or J-1 status coordinate visa documentation with UNMC’s International Health and Medical Education Office (IHME). This is general information, not immigration, medical-licensure, or financial advice; clinical visa restrictions, fees, and deadlines change yearly — verify all details on unmc.edu and official U.S. government `.gov` sites before acting.',
        sourceUrls: [
          'https://www.unmc.edu/gradstudies/admissions/steps-to-admission/index.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which application portal do UNMC Graduate Studies and Public Health applicants use?',
        answerEn:
          'UNMC Graduate Studies research MS/PhD applicants apply through UniCAS (with a $0 application fee for the Interdisciplinary Graduate Program in Biomedical Sciences, IGPBS, and $60 for other Graduate Studies tracks), whereas Public Health graduate applicants use SOPHAS and Nursing graduate applicants use NursingCAS.',
        sourceUrls: ['https://www.unmc.edu/gradstudies/admissions/steps-to-admission/index.html'],
      },
      {
        questionEn: 'Can international applicants mail foreign university transcripts directly to UNMC Graduate Studies?',
        answerEn:
          'No. UNMC Graduate Studies specifies that foreign transcripts must not be mailed directly to UNMC; instead, official evaluations must be transmitted directly to UNMC by an approved foreign credential evaluation vendor.',
        sourceUrls: ['https://www.unmc.edu/gradstudies/admissions/steps-to-admission/index.html'],
      },
    ],
    relatedExamSlugs: [
      'mcat',
      'dat',
      'gre',
      'toefl',
      'ielts',
    ],
    relatedCollegeSlugs: [
      'university-of-nebraska-medical-center',
      'university-of-nebraska-at-omaha',
      'university-of-nebraska-lincoln',
    ],
    relatedGuideSlugs: [
      'university-of-nebraska-at-omaha-admission-guide',
      'university-of-nebraska-lincoln-admission-guide',
    ],
    sources: [
      { label: 'UNMC — Program Finder (Six Colleges, Institutes & Graduate Studies)', url: 'https://www.unmc.edu/education/programs.html' },
      { label: 'UNMC — College Admissions & Financial Aid Overview', url: 'https://www.unmc.edu/education/admissions-financialaid.html' },
      { label: 'UNMC Graduate Studies — Steps to Admission (UniCAS, SOPHAS, NursingCAS & IGPBS)', url: 'https://www.unmc.edu/gradstudies/admissions/steps-to-admission/index.html' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['UNMC Omaha admission guide', 'University of Nebraska Medical Center UniCAS IGPBS', 'UNMC College of Medicine Nursing Public Health admission', 'study biomedical sciences Omaha Nebraska'],
    tags: ['health-profession-majors-usa', 'professional-school-admissions-usa'],
  },

  // ─────────────────── CANADA: FREDERICTON, NEW BRUNSWICK (1) ───────────────────
  {
    slug: 'new-brunswick-community-college-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'New Brunswick Community College Admission: Fredericton',
    descriptionEn:
      'How to apply to New Brunswick Community College (NBCC) in Fredericton and five regional campuses: 90+ diploma and certificate programmes, 2+2 university transfer, and IRCC CIP PGWP checks.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campuses', value: 'Fredericton Campus (26 Duffie Drive, adjacent to UNB) plus Miramichi, Moncton, Saint John, St. Andrews & Woodstock' },
      { label: 'Eight schools', value: 'Arts, Community & Protective Services; Engineering Technologies; Health & Wellness; Hospitality & Tourism; Information Technology; Professional & Part-Time Learning; Trades; Wesley Armour School of Business' },
      { label: 'University pathways', value: '90+ full-time programmes; most 2-year diplomas transfer as 2 years toward a 4-year university degree' },
      { label: 'Intakes', value: 'Fall, Winter, and Spring intakes for Canadian/PR applicants; designated open-seat Fall intakes for international students' },
    ],
    sections: [
      {
        headingEn: 'Fredericton Duffie Drive campus, six NB sites & university articulation',
        bodyEn:
          'New Brunswick Community College (NBCC) serves as New Brunswick’s English-medium public provincial college across six campuses: Fredericton (26 Duffie Drive on Fredericton’s university hill), Moncton, Saint John, Miramichi, St. Andrews, and Woodstock. Over 90 full-time certificate, two-year diploma, post-graduate, and Red Seal trade apprenticeship programmes run across eight academic schools: School of Arts, Community and Protective Services, School of Engineering Technologies, School of Health and Wellness, School of Hospitality and Tourism, School of Information Technology, School of Professional and Part-Time Learning, School of Trades, and the Wesley Armour School of Business.\n\nMost NBCC programmes integrate workplace practicums or co-op placements, and through NBCC’s formal articulation agreements with partner universities—including the University of New Brunswick—almost all two-year NBCC diplomas count as two years of credit toward a four-year bachelor’s degree.',
        sourceUrls: [
          'https://nbcc.ca/schools',
          'https://nbcc.ca/programs-courses',
        ],
      },
      {
        headingEn: 'First-qualified, first-admitted evaluation & English proficiency',
        bodyEn:
          'All NBCC instruction is in English. Admission to most regular NBCC certificate and diploma programmes follows provincial high-school subject prerequisites (such as Grade 12 English plus programme-specific mathematics or sciences for Engineering Technologies, IT, and Health & Wellness), with seats allocated on a rolling availability basis once an application file is complete.\n\nApplicants educated outside English-medium systems document English proficiency via IELTS Academic, TOEFL iBT, PTE Academic, CAEL, or Duolingo English Test at NBCC’s published program thresholds.',
        sourceUrls: [
          'https://nbcc.ca/admissions/how-to-apply',
          'https://nbcc.ca/international',
        ],
      },
      {
        headingEn: 'Canadian & Permanent Resident Fall, Winter and Spring intakes',
        audience: 'domestic',
        bodyEn:
          'Canadian citizens and permanent residents apply online through NBCC’s admissions portal across Fall, Winter, and Spring start dates, with dedicated admission pathways for Grade 11 early applicants, mature applicants, Indigenous learners, home-schooled students, and State of Maine cross-border applicants.\n\nNew Brunswick residents apply for provincial and federal student financial assistance through New Brunswick Student Financial Services.',
        sourceUrls: [
          'https://nbcc.ca/admissions/how-to-apply',
        ],
      },
      {
        headingEn: 'International open-program seats, IRCC CIP PGWP list & study permits',
        audience: 'international',
        bodyEn:
          'International candidates apply online to NBCC’s published list of programs open to international applicants (noting that certain health or oversubscribed trades seats are domestic-only and Winter intakes close earlier than Fall). Following Immigration, Refugees and Citizenship Canada (IRCC) changes announced from September 2024 onward, NBCC publishes a dedicated CIP-code mapping showing which NBCC diplomas and certificates align with federal Post-Graduation Work Permit (PGWP)-eligible fields of study.\n\nAccepted international students use their NBCC Letter of Acceptance and New Brunswick Provincial Attestation Letter (PAL) to apply to IRCC for a Canadian Study Permit. This is general information, not immigration or financial advice; IRCC PGWP CIP lists, PAL caps, and tuition rates change frequently — verify all details on nbcc.ca and canada.ca before acting.',
        sourceUrls: [
          'https://nbcc.ca/international',
          'https://nbcc.ca/admissions/how-to-apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can an NBCC two-year diploma transfer toward a Canadian university bachelor’s degree?',
        answerEn:
          'Yes. NBCC states on its official Schools page that through articulation agreements with partner universities, almost all two-year NBCC diploma programmes count as two years toward a four-year university bachelor’s degree.',
        sourceUrls: ['https://nbcc.ca/schools'],
      },
      {
        questionEn: 'Does every NBCC diploma qualify international graduates for a Post-Graduation Work Permit (PGWP)?',
        answerEn:
          'No. Under federal IRCC rules for public college graduates, PGWP eligibility depends on federal CIP field-of-study rules; NBCC publishes a CIP-matched PGWP-eligible program list on its International Students page that applicants should check alongside ircc.canada.ca before applying.',
        sourceUrls: ['https://nbcc.ca/international'],
      },
    ],
    relatedExamSlugs: [
      'ielts',
      'toefl',
      'pte-academic',
      'duolingo-english-test',
      'cael',
    ],
    relatedCollegeSlugs: [
      'new-brunswick-community-college',
      'university-of-new-brunswick',
      'new-brunswick-college-of-craft-and-design',
      'mount-allison-university',
    ],
    relatedGuideSlugs: [
      'university-of-new-brunswick-admission-guide',
      'new-brunswick-college-of-craft-and-design-admission-guide',
      'mount-allison-university-admission-guide',
    ],
    sources: [
      { label: 'NBCC — Academic Schools & 2+2 University Articulation', url: 'https://nbcc.ca/schools' },
      { label: 'NBCC — Full-Time, Post-Graduate & Apprenticeship Programs', url: 'https://nbcc.ca/programs-courses' },
      { label: 'NBCC — How to Apply (Canadian, PR & International Intakes)', url: 'https://nbcc.ca/admissions/how-to-apply' },
      { label: 'NBCC — International Students, English Requirements & IRCC CIP PGWP List', url: 'https://nbcc.ca/international' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['New Brunswick Community College admission', 'NBCC Fredericton diploma transfer UNB', 'NBCC international PGWP CIP list', 'apply to NBCC New Brunswick'],
    tags: ['canadian-college-diploma-programs-in-depth', 'atlantic-and-prairie-universities-canada'],
  },

  // ─────────────────── MIDDLE EAST: AJMAN, UAE (1) ───────────────────
  {
    slug: 'city-university-ajman-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'City University Ajman Admission: MOHESR Colleges & Intakes',
    descriptionEn:
      'Step-by-step admission guide to City University Ajman (CUA) in the UAE: UAE MOHESR licensure, 23 programmes across Dentistry, Business, Law, Technology & Media, and UAE student visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Location & licensure', value: 'Ajman, United Arab Emirates; licensed by the UAE Ministry of Higher Education and Scientific Research (MOHESR, licensure renewed 2025)' },
      { label: 'Academic scope', value: '23 academic programmes across Dentistry, Business, Media, Law, Humanities, Technology, and Postgraduate Diploma in Teaching' },
      { label: 'Intakes', value: 'Year-round rolling admissions for Fall, Spring, and Summer semesters' },
      { label: 'Language support', value: 'English-medium and Arabic-medium degree tracks plus CUA’s Intensive English Program (IEP)' },
    ],
    sections: [
      {
        headingEn: 'MOHESR-licensed colleges & 23 programmes in Ajman',
        bodyEn:
          'Licensed by the UAE Ministry of Higher Education and Scientific Research (MOHESR, with institutional licensure renewed in 2025), City University Ajman (CUA) enrolls students from more than 50 nationalities at its campus in the Emirate of Ajman. Its 23 undergraduate, master’s, and professional teaching programmes are delivered across the College of Dentistry, College of Business, College of Media, College of Law, College of Humanities, College of Technology, and the Postgraduate Professional Diploma in Teaching.\n\nDepending on the college and track, CUA teaches in English (such as Bachelor of Dental Surgery, Technology, and English-track Business/Media degrees) or Arabic (such as Arabic-track Law, Public Relations/Media, and Teaching Diploma cohorts).',
        sourceUrls: [
          'https://cu.ac.ae/about-us/',
          'https://cu.ac.ae/colleges-programs/',
        ],
      },
      {
        headingEn: 'Secondary equivalency, English/Arabic proof & Intensive English Program',
        bodyEn:
          'Undergraduate entry requires an accredited secondary school certificate attested by or equated through the UAE Ministry of Education, meeting college-specific minimum grade averages and science prerequisites (with higher science thresholds for the College of Dentistry BDS programme). Postgraduate applicants present an accredited bachelor’s degree recognized under UAE MOHESR standards.\n\nApplicants to English-taught colleges submit recognized English proficiency scores (such as IELTS Academic, TOEFL iBT, or applicable UAE national benchmarks); candidates who meet academic criteria but need language preparation can enroll in CUA’s on-campus Intensive English Program (IEP) before progressing to credit-bearing courses.',
        sourceUrls: [
          'https://cu.ac.ae/admissions/',
          'https://cu.ac.ae/colleges-programs/',
        ],
      },
      {
        headingEn: 'UAE national & resident applications across Fall, Spring & Summer',
        audience: 'domestic',
        bodyEn:
          'UAE citizens and UAE residency-visa holders apply online or in person year-round for CUA’s Fall, Spring, and Summer semesters (note that clinical Dentistry intakes follow annual cohort schedules), submitting Emirates ID, UAE Ministry of Education attested secondary transcripts or equivalency certificates, and tuition/scholarship documentation.',
        sourceUrls: [
          'https://cu.ac.ae/admissions/',
        ],
      },
      {
        headingEn: 'International certificate equivalency & UAE student visa sponsorship',
        audience: 'international',
        bodyEn:
          'Applicants residing outside the UAE apply online ahead of their target semester and work with CUA’s dedicated International Student Office (international.office@cu.ac.ae) to complete foreign school/degree attestation, UAE Ministry of Education equivalency, medical fitness screening, UAE health insurance, and university-sponsored UAE student residency visas prior to Orientation Week.\n\nThis is general information, not immigration, clinical-licensing, or financial advice; UAE MOHESR equivalency rules, visa fees, and home-country dental/professional licensing requirements change frequently — verify all details on cu.ac.ae and official UAE government portals before acting.',
        sourceUrls: [
          'https://cu.ac.ae/admissions/international-students/',
          'https://cu.ac.ae/admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which academic colleges operate at City University Ajman?',
        answerEn:
          'City University Ajman’s official Colleges and Programs directory lists the College of Dentistry, College of Business, College of Media, College of Law, College of Humanities, College of Technology, and the Postgraduate Professional Diploma in Teaching across 23 programmes.',
        sourceUrls: [
          'https://cu.ac.ae/about-us/',
          'https://cu.ac.ae/colleges-programs/',
        ],
      },
      {
        questionEn: 'Does City University Ajman sponsor UAE student residency visas for international students?',
        answerEn:
          'Yes. CUA’s International Student Office coordinates UAE student residency visa sponsorship, health-service registration, and Orientation Week onboarding for admitted undergraduate and postgraduate international students.',
        sourceUrls: ['https://cu.ac.ae/admissions/international-students/'],
      },
    ],
    relatedExamSlugs: [
      'ielts',
      'toefl',
      'emsat',
    ],
    relatedCollegeSlugs: [
      'city-university-ajman',
      'ajman-university',
      'gulf-medical-university',
      'university-of-the-arts-sharjah',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-ajman-university',
      'gulf-medical-university-ajman-admission-guide',
      'university-of-the-arts-sharjah-admission-guide',
    ],
    sources: [
      { label: 'City University Ajman — About Us & UAE MOHESR Licensure', url: 'https://cu.ac.ae/about-us/' },
      { label: 'City University Ajman — Colleges and Academic Programs', url: 'https://cu.ac.ae/colleges-programs/' },
      { label: 'City University Ajman — Admissions Details (Fall, Spring & Summer)', url: 'https://cu.ac.ae/admissions/' },
      { label: 'City University Ajman — International Student Office & Visa Sponsorship', url: 'https://cu.ac.ae/admissions/international-students/' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['City University Ajman admission guide', 'CUA Ajman College of Dentistry Business Law', 'study in Ajman UAE MOHESR accredited', 'City University Ajman international student visa'],
    tags: ['uae-national-and-private-universities-in-depth', 'middle-east-admissions'],
  },

  // ─────────────────── INDIA: SHILLONG & GANDHINAGAR (2) ───────────────────
  {
    slug: 'iim-shillong-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIM Shillong Admission Guide: CAT, IPM & Doctoral Routes',
    descriptionEn:
      'Complete admission guide to Indian Institute of Management Shillong (Umsawli campus, Meghalaya): two-year PGP (MBA) via CAT, five-year IPM via IPMAT, PGPEx, PGPWE, and PhD routes.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & status', value: 'Umsawli permanent residential campus, Shillong – 793018, East Khasi Hills, Meghalaya; statutory Institute of National Importance under the IIM Act' },
      { label: 'Degree programmes', value: '2-year PGP (MBA), 5-year Integrated Program in Management (IPM), 1-year PGPEx, 2-year PGPWE, Full-Time PhD & 4-year PhD (WP)' },
      { label: 'Academic areas', value: 'Economics & Public Policy; Finance & Control; Information Systems & Analytics; Marketing; Operations & Quantitative Techniques; OB & HR; Strategy & Liberal Studies' },
      { label: 'Primary entrance exams', value: 'CAT (PGP/MBA), IPMAT (5-year IPM), GMAT/CAT (PGPEx), and CAT/GMAT/GRE/GATE/JRF (Doctoral)' },
    ],
    sections: [
      {
        headingEn: 'Umsawli residential campus in Shillong & statutory IIM degrees',
        bodyEn:
          'Operating from its permanent residential campus at Umsawli in Shillong (East Khasi Hills District, Meghalaya) under the Indian Institutes of Management Act, IIM Shillong is Northeast India’s statutory Indian Institute of Management. Teaching, sustainability-focused case research, and incubation centres (Dr. APJ Abdul Kalam Centre for Policy Research and Analysis, NE-CCIE, and IIMS Foundation for Incubation and Enterprises) span seven academic areas: Economics and Public Policy, Finance & Control, Information Systems & Analytics, Marketing, Operations and Quantitative Techniques, Organizational Behaviour and Human Resources, and Strategy and Liberal Studies.\n\nDegree pathways cover the flagship two-year full-time residential Post Graduate Program in Management (PGP, awarding the MBA), the five-year Integrated Program in Management (IPM) after Class 12, the one-year residential PGPEx for experienced executives, the two-year PGP for Working Executives (PGPWE), the full-time residential Doctoral Program (PhD), and the four-year Doctoral Program for Working Professionals (PhD WP).',
        sourceUrls: [
          'https://www.iimshillong.ac.in/about-us/',
          'https://www.iimshillong.ac.in/faculty-area-wise/',
          'https://www.iimshillong.ac.in/doctoral-program/overview',
        ],
      },
      {
        headingEn: 'PGP (MBA) eligibility, IPMAT Class-12 entry & Doctoral test gates',
        bodyEn:
          'For the two-year residential PGP (MBA), candidates must hold a recognized bachelor’s degree with at least 50% marks or equivalent CGPA (45% for Scheduled Caste, Scheduled Tribe, and Differently Abled categories) and appear in the Common Admission Test (CAT), followed by IIM Shillong’s shortlisting and Personal Interview stages.\n\nSchool leavers applying to the five-year Integrated Program in Management (IPM) enter through IPMAT scores plus Personal Interview; executives with substantial full-time work experience apply to the one-year residential PGPEx via GMAT or CAT; and Doctoral (PhD) candidates apply across IIM Shillong’s disciplinary areas using valid CAT, GMAT, GRE, GATE, or UGC-JRF scores ahead of research-aptitude interviews.',
        sourceUrls: [
          'https://www.iimshillong.ac.in/admission-process/',
          'https://www.iimshillong.ac.in/ipm/overview',
          'https://www.iimshillong.ac.in/doctoral-program/overview',
        ],
      },
      {
        headingEn: 'Indian domestic CAT / IPMAT selection & statutory reservations',
        audience: 'domestic',
        bodyEn:
          'Domestic PGP candidates select IIM Shillong while registering on the national CAT portal (iimcat.ac.in); no separate Stage-1 form fee applies before CAT results, after which shortlisted candidates submit IIM Shillong’s online interview form and attend Personal Interviews. Statutory Government of India reservation norms (SC, ST, NC-OBC, EWS, and PwD/DA) apply across PGP, IPM, and Doctoral cohorts.\n\nIPM applicants must submit IIM Shillong’s separate online IPM application on iimshillong.ac.in in addition to registering for IPMAT.',
        sourceUrls: [
          'https://www.iimshillong.ac.in/admission-process/',
          'https://www.iimshillong.ac.in/ipm/overview',
        ],
      },
      {
        headingEn: 'Overseas / GMAT routes, FRRO student visas & fee verification',
        audience: 'international',
        bodyEn:
          'Foreign nationals and eligible overseas candidates apply directly through IIM Shillong’s admissions portal using valid GMAT or GRE scores, academic transcripts, and online interviews for PGP, PGPEx, or Doctoral admission.\n\nAdmitted foreign nationals apply for an Indian Student Visa and complete mandatory FRRO registration after arriving in Shillong. This is general information, not immigration or financial advice; shortlisting weights, cutoffs, fees, and intake dates change every academic year — verify current admission policies on iimshillong.ac.in before acting.',
        sourceUrls: [
          'https://www.iimshillong.ac.in/admission-process/',
          'https://www.iimshillong.ac.in/doctoral-program/overview',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIM Shillong offer a five-year Integrated Program in Management (IPM) after Class 12?',
        answerEn:
          'Yes. IIM Shillong offers a full-time five-year Integrated Program in Management (IPM) combining foundational liberal, quantitative, and management coursework for Class 12 graduates, using IPMAT scores and a Personal Interview.',
        sourceUrls: ['https://www.iimshillong.ac.in/ipm/overview'],
      },
      {
        questionEn: 'What minimum graduation percentage is required for IIM Shillong’s two-year PGP (MBA)?',
        answerEn:
          'IIM Shillong’s PGP Admission Process requires a recognized bachelor’s degree with at least 50% marks or equivalent CGPA (45% for SC, ST, and Differently Abled candidates), alongside valid CAT scores and Personal Interview selection.',
        sourceUrls: ['https://www.iimshillong.ac.in/admission-process/'],
      },
    ],
    relatedExamSlugs: [
      'cat',
      'ipmat',
      'gmat',
      'gre',
      'gate',
      'ugc-net',
    ],
    relatedCollegeSlugs: [
      'iim-shillong',
      'nehu-shillong',
      'neigrihms-shillong',
      'nit-meghalaya',
      'iim-ranchi',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-nehu-shillong',
      'how-to-get-admission-in-nit-meghalaya',
      'iim-ranchi-admission-guide',
    ],
    sources: [
      { label: 'IIM Shillong — About Us & Umsawli Campus', url: 'https://www.iimshillong.ac.in/about-us/' },
      { label: 'IIM Shillong — Seven Academic Areas & Faculty', url: 'https://www.iimshillong.ac.in/faculty-area-wise/' },
      { label: 'IIM Shillong — PGP (MBA) Application and Admission Process', url: 'https://www.iimshillong.ac.in/admission-process/' },
      { label: 'IIM Shillong — Integrated Program in Management (IPM) Overview', url: 'https://www.iimshillong.ac.in/ipm/overview' },
      { label: 'IIM Shillong — Doctoral Program (PhD) Overview', url: 'https://www.iimshillong.ac.in/doctoral-program/overview' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['IIM Shillong admission guide', 'IIM Shillong PGP CAT cutoff eligibility', 'IIM Shillong IPM IPMAT', 'Umsawli Shillong MBA PhD'],
    tags: ['mba', 'mba-specialisations-and-schools'],
  },

  {
    slug: 'nfsu-gandhinagar-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'National Forensic Sciences University Admission: NFAT',
    descriptionEn:
      'Admission guide to National Forensic Sciences University (NFSU) in Gandhinagar, Gujarat: Institute of National Importance under MHA, NFAT vs JEE Main/CLAT/CAT/GATE routes, and campuses.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Headquarters & status', value: 'Sector 9, Gandhinagar, Gujarat; Institute of National Importance under the Ministry of Home Affairs, Government of India (NFSU Act, 2020)' },
      { label: 'Medium & calendar', value: 'English medium of instruction; semester-based programmes with at least 75 instructional days per semester' },
      { label: 'Core domains', value: 'Forensic Science, Cyber Security & Digital Forensics, Behavioural Forensics, Forensic Law, Forensic Pharmacy, Medico-Legal & Forensic Management' },
      { label: 'Entrance routes', value: 'National Forensic Admission Test (NFAT) plus JEE Main (B.Tech–M.Tech), CLAT (Law), CAT (MBA), GATE (M.Tech) & CUET per annual notice' },
    ],
    sections: [
      {
        headingEn: 'Gandhinagar headquarters, INI status & multi-campus network',
        bodyEn:
          'Headquartered in Gandhinagar, Gujarat, and accorded Institute of National Importance status under the National Forensic Sciences University Act, 2020 (under the Ministry of Home Affairs, Government of India), National Forensic Sciences University (NFSU) is dedicated to forensic, investigative, cyber-security, behavioural, legal, and homeland-security sciences. Alongside its flagship Gujarat (Gandhinagar) campus, NFSU operates constituent campuses across Delhi, Goa, Tripura, Bhopal, Pune, Guwahati, Manipur, Dharwad, Bhubaneswar, Chennai, and abroad.\n\nAll degree coursework and continuous semester evaluations are conducted in English across integrated five-year degrees (B.Sc.–M.Sc. Forensic Science, B.Tech–M.Tech Computer Science & Engineering in Cyber Security, B.Sc.; LL.B. Hons., BBA–MBA), M.Sc., M.Tech, MBA, LL.M., M.Pharm, and PhD programmes.',
        sourceUrls: [
          'https://nfsu.ac.in/about',
          'https://nfsu.ac.in/academic',
          'https://nfsu.ac.in/admission',
        ],
      },
      {
        headingEn: 'NFAT entrance test alongside JEE Main, CLAT, CAT & GATE quotas',
        bodyEn:
          'NFSU admits students through a dual-channel testing architecture published in each cycle’s official Admission Notification at nfsu.ac.in/admission. For specialized forensic, behavioural, and investigative science degrees, candidates sit the university-conducted National Forensic Admission Test (NFAT).\n\nFor professional engineering, law, and management tracks, NFSU allocates seats or merit lists using national entrance scores alongside NFAT: JEE Main for the five-year integrated B.Tech–M.Tech in Computer Science & Engineering (Cyber Security), CLAT for five-year B.Sc.; LL.B. (Hons.) and one-year LL.M. tracks, CAT for forensic/cyber/hospital/business analytics MBA programmes, and GATE for M.Tech Cyber Security and Digital Forensics.',
        sourceUrls: [
          'https://nfsu.ac.in/admission',
          'https://nfsu.ac.in/academic',
        ],
      },
      {
        headingEn: 'Indian domestic online applications, counselling & reservation rules',
        audience: 'domestic',
        bodyEn:
          'Indian citizens submit online applications directly on NFSU’s admission portal (nfsu.ac.in/admission), selecting their preferred programme and campus (such as Gandhinagar headquarters) and indicating whether they are applying via NFAT, JEE Main, CLAT, CAT, or GATE merit.\n\nCentral Government reservation norms (SC, ST, OBC-NCL, EWS, PwD, and Defence/CAPF wards where notified) and PM Vidyalaxmi education-loan facilitation apply across constituent Indian campuses.',
        sourceUrls: [
          'https://nfsu.ac.in/admission',
        ],
      },
      {
        headingEn: 'International applications via Centre for International Relations & visas',
        audience: 'international',
        bodyEn:
          'Foreign nationals, OCI/NRI candidates, and ICCR / Study in India sponsored scholars apply through NFSU’s Centre for International Relations and online admission portal under supernumerary international seat provisions, presenting equivalent secondary or undergraduate transcripts and English proficiency documentation.\n\nAdmitted foreign nationals obtain an Indian Student Visa prior to reporting in Gandhinagar. This is general information, not immigration, legal, or financial advice; campus-wise programme seats, NFAT vs national-exam seat splits, and fees change each cycle — verify current official notifications on nfsu.ac.in/admission before acting.',
        sourceUrls: [
          'https://nfsu.ac.in/admission',
          'https://nfsu.ac.in/about',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does NFSU Gandhinagar accept JEE Main and CLAT scores, or only NFAT?',
        answerEn:
          'NFSU uses both: while specialized forensic science programmes use the National Forensic Admission Test (NFAT), NFSU also accepts national entrance scores such as JEE Main (for B.Tech–M.Tech Cyber Security), CLAT (for B.Sc.; LL.B. Hons. and LL.M.), CAT (for MBA tracks), and GATE (for M.Tech tracks) as specified in each year’s admission notification.',
        sourceUrls: ['https://nfsu.ac.in/admission'],
      },
      {
        questionEn: 'What is the medium of instruction at National Forensic Sciences University?',
        answerEn:
          'NFSU’s official Academic page states that the medium of instruction across its semester-based degree programmes is English, with a minimum of 75 instructional days per semester.',
        sourceUrls: ['https://nfsu.ac.in/academic'],
      },
    ],
    relatedExamSlugs: [
      'jee-main',
      'clat',
      'cat',
      'gate',
      'cuet-ug',
      'cuet-pg',
    ],
    relatedCollegeSlugs: [
      'nfsu-gandhinagar',
      'gnlu-gandhinagar',
      'daiict-gandhinagar',
      'cept-university',
      'iim-ahmedabad',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-gnlu-gandhinagar',
      'how-to-get-admission-in-daiict-gandhinagar',
      'cept-university-admission-guide',
    ],
    sources: [
      { label: 'National Forensic Sciences University — About NFSU & INI Status', url: 'https://nfsu.ac.in/about' },
      { label: 'National Forensic Sciences University — Academic System & English Medium', url: 'https://nfsu.ac.in/academic' },
      { label: 'National Forensic Sciences University — Admissions Portal & Campuses', url: 'https://nfsu.ac.in/admission' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['National Forensic Sciences University admission', 'NFSU Gandhinagar NFAT JEE Main CLAT', 'BTech MTech Cyber Security NFSU Gandhinagar', 'BSc MSc Forensic Science Gandhinagar'],
    tags: ['science-and-research-entrances', 'emerging-tech-careers'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Wave 8C Paired Existing Guides Linker:
// Connects the 18 newly created secular Asia university profiles to their
// existing canonical guides in lib/guides.ts (setting contentUpdated: '2026-12-06'
// while preserving each guide's truthful lastVerified date) and repairs Kobe's
// moved undergraduate URL to the live HTTP 200 /en/academics/admissions/ path.
// ─────────────────────────────────────────────────────────────────────────────
const WAVE8C_PAIRED_GUIDE_COLLEGE_MAP: Record<string, string> = {
  'education-university-of-hong-kong-admission-guide': 'education-university-of-hong-kong',
  'kobe-university-admission-guide': 'kobe-university',
  'kanazawa-university-admission-guide': 'kanazawa-university',
  'okayama-university-admission-guide': 'okayama-university',
  'tokyo-metropolitan-university-admission-guide': 'tokyo-metropolitan-university',
  'hitotsubashi-university-admission-guide': 'hitotsubashi-university',
  'kyung-hee-university-admission-guide': 'kyung-hee-university',
  'chung-ang-university-admission-guide': 'chung-ang-university',
  'sejong-university-admission-guide': 'sejong-university',
  'konkuk-university-admission-guide': 'konkuk-university',
  'hongik-university-admission-guide': 'hongik-university',
  'kyungpook-national-university-admission-guide': 'kyungpook-national-university',
  'ajou-university-admission-guide': 'ajou-university',
  'taiwan-tech-ntust-admission-guide': 'national-taiwan-university-of-science-and-technology',
  'national-sun-yat-sen-university-admission-guide': 'national-sun-yat-sen-university',
  'national-chung-hsing-university-admission-guide': 'national-chung-hsing-university',
  'fudan-university-admission-for-international-students': 'fudan-university',
  'sun-yat-sen-university-admission-for-international-students': 'sun-yat-sen-university',
};

const KOBE_OLD_URL = 'https://www.kobe-u.ac.jp/en/academics/admissions/undergraduate/';
const KOBE_NEW_URL = 'https://www.kobe-u.ac.jp/en/academics/admissions/';
const KOBE_OLD_BARE = 'kobe-u.ac.jp/en/academics/admissions/undergraduate/';
const KOBE_NEW_BARE = 'kobe-u.ac.jp/en/academics/admissions/';

const EDUHK_OLD_URL =
  'https://www.eduhk.hk/en/prospective-students/study-at-the-university/admissions-enquiries/non-local-applicants';
const EDUHK_NEW_URL = 'https://www.apply.eduhk.hk/ug/programmes';

export function applyWave8CPairedGuideLinks(guide: Guide): Guide {
  const collegeSlug = WAVE8C_PAIRED_GUIDE_COLLEGE_MAP[guide.slug];
  if (!collegeSlug) return guide;

  const relatedCollegeSlugs = [
    collegeSlug,
    ...guide.relatedCollegeSlugs.filter((s) => s !== collegeSlug),
  ];

  const nextContentUpdated =
    guide.contentUpdated && guide.contentUpdated > '2026-12-06'
      ? guide.contentUpdated
      : '2026-12-06';

  if (guide.slug === 'education-university-of-hong-kong-admission-guide') {
    const swap = (u: string) => (u === EDUHK_OLD_URL ? EDUHK_NEW_URL : u);
    const swapText = (t: string) => t.replaceAll(EDUHK_OLD_URL, EDUHK_NEW_URL);
    return {
      ...guide,
      relatedCollegeSlugs,
      sources: guide.sources.map((s) =>
        s.url === EDUHK_OLD_URL
          ? { label: 'EdUHK — Undergraduate Programmes & Faculties', url: EDUHK_NEW_URL }
          : s,
      ),
      sections: guide.sections.map((sec) => ({
        ...sec,
        bodyEn: swapText(sec.bodyEn),
        ...(sec.bullets ? { bullets: sec.bullets.map(swapText) } : {}),
        ...(sec.sourceUrls ? { sourceUrls: sec.sourceUrls.map(swap) } : {}),
      })),
      faqs: guide.faqs.map((faq) => ({
        ...faq,
        answerEn: swapText(faq.answerEn),
        ...(faq.sourceUrls ? { sourceUrls: faq.sourceUrls.map(swap) } : {}),
      })),
      contentUpdated: nextContentUpdated,
    };
  }

  if (guide.slug === 'kobe-university-admission-guide') {
    const swap = (u: string) => (u === KOBE_OLD_URL ? KOBE_NEW_URL : u);
    const swapText = (t: string) =>
      t.replaceAll(KOBE_OLD_URL, KOBE_NEW_URL).replaceAll(KOBE_OLD_BARE, KOBE_NEW_BARE);
    return {
      ...guide,
      relatedCollegeSlugs,
      sources: guide.sources.map((s) =>
        s.url === KOBE_OLD_URL
          ? { label: 'Kobe University — Admissions Overview', url: KOBE_NEW_URL }
          : s,
      ),
      sections: guide.sections.map((sec) => ({
        ...sec,
        bodyEn: swapText(sec.bodyEn),
        ...(sec.bullets ? { bullets: sec.bullets.map(swapText) } : {}),
        ...(sec.sourceUrls ? { sourceUrls: sec.sourceUrls.map(swap) } : {}),
      })),
      faqs: guide.faqs.map((faq) => ({
        ...faq,
        answerEn: swapText(faq.answerEn),
        ...(faq.sourceUrls ? { sourceUrls: faq.sourceUrls.map(swap) } : {}),
      })),
      contentUpdated: nextContentUpdated,
    };
  }

  return {
    ...guide,
    relatedCollegeSlugs,
    contentUpdated: nextContentUpdated,
  };
}
