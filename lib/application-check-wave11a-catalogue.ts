// Wave 11A expansion — reviewed programme eligibility profiles for all 12 Wave 10C universities
// plus peer-destination universities across all 9 destinations.
// Every rule and published way cites a live HTTP 200 non-root https:// official university page verified on 2026-12-06.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave11a = '2026-12-06';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const ritFirstYear = 'https://www.rit.edu/admissions/first-year-application';
const ritIntl = 'https://www.rit.edu/admissions/international';
const mccIntlApply = 'https://www.monroecc.edu/admissions/how-to-apply/international-student.html';
const mccTuition2627 = 'https://notes.monroecc.edu/etsdbs/MCCatPub.nsf/Online+Catalog+by+title/tuition-and-fees-2026-2027?OpenDocument';
const ruasIb = 'https://www.rotterdamuas.com/programmes/bachelor/international-business/';
const ruasBachReq = 'https://www.rotterdamuas.com/study-information/enrolment/admission-requirements/bachelors/';
const codartsBach = 'https://www.codarts.nl/en/education/bachelors/';
const codartsReg = 'https://www.codarts.nl/en/practical-matters/practical/register-studielink/';
const codartsFee = 'https://www.codarts.nl/en/practical-matters/practical/tuition-fee/';
const huBach = 'https://www.internationalhu.com/admissions-bachelor';
const huMast = 'https://www.internationalhu.com/admissions-master';
const hkuApply = 'https://www.hku.nl/en/study-at-hku/explore-and-apply/application-and-admission';
const hkuGenReq = 'https://www.hku.nl/en/study-at-hku/explore-and-apply/application-and-admission/general-enrolment-requirements';
const nkustOia = 'https://oia.nkust.edu.tw/en/unit-4-325-22.html';
const nkustColleges = 'https://eng.nkust.edu.tw/p/404-1131-37221.php?Lang=en';
const nukAcad = 'https://www.nuk.edu.tw/p/412-1000-221.php?Lang=en';
const nukPortal = 'https://interadmission.nuk.edu.tw/index.php';
const samduUniv = 'https://www.samdu.uz/en/pages/university';
const samduStruct = 'https://www.samdu.uz/en/pages/university_structure';
const siesFaculties = 'https://sies.uz/en/structure/institute/faculties';
const siesSitemap = 'https://sies.uz/en/sitemap';
const aguUgAdm = 'https://www.agu.edu.bh/en/admissions-undergraduate-programs/';
const aguPgAdm = 'https://www.agu.edu.bh/en/graduate-admission/';
const aguHowToApply = 'https://www.agu.edu.bh/en/how-to-apply/';
const eubProg = 'https://eub.edu.bh/academic-programmes/';
const eubLlb = 'https://eub.edu.bh/programme/bachelor-of-laws-llb/';
const munBcomm = 'https://www.mun.ca/undergrad/programs/business/';
const munEng = 'https://www.mun.ca/undergrad/admissions/i-want-to-apply/english-proficiency-tests/';
const rguMechOffshore = 'https://www.rgu.ac.uk/study/courses/beng-hons-mechanical-and-offshore-engineering';
const waikatoBcs = 'https://www.waikato.ac.nz/study/qualifications/bachelor-of-computer-science/';
const maheBtechCse = 'https://www.manipal.edu/academics/programs/btech-computer-science-and-engineering-mit-manipal';
const maheNeet = 'https://www.manipal.edu/admissions/admission-programs/neet';

export const WAVE11A_PROGRAMMES: CheckProgramme[] = [
  // ── USA (2 — RIT & Monroe Community College, Rochester NY) ─────────────────
  {
    id: 'rit-rochester-undergraduate-admissions',
    collegeSlug: 'rochester-institute-of-technology',
    university: 'Rochester Institute of Technology',
    name: 'First-Year Bachelor’s Admission (Golisano Computing, Kate Gleason Engineering & Campus Majors)',
    region: 'usa',
    officialUrl: ritFirstYear,
    scope: 'Full-time undergraduate admission at RIT’s main campus in Rochester, New York (Early Decision I Nov 1, Early Action Nov 1, Early Decision II Jan 1, Regular Decision Jan 15).',
    intake: 'Fall 2027 (ED/EA Nov 1; RD Jan 15)',
    reviewed: reviewedWave11a,
    rules: [
      ...from(ritFirstYear, [{
        id: 'common-app-or-rit-major-differential-review',
        kind: 'prepare',
        title: 'Common App or RIT Application, major-specific secondary preparation & SAT/ACT option',
        detail: 'First-year applicants file either the Common Application or the RIT Application (do not submit both) for a direct major, a College Exploration option, or Individualized Study, alongside secondary transcripts, a counselor/teacher recommendation, and a visual portfolio where required by Art and Design.',
        action: 'Choose Common App or RIT Application and match your math/science or portfolio preparation to your target RIT college',
      }]),
      ...from(ritIntl, [{
        id: 'english-proficiency-full-vs-conditional-elc',
        kind: 'ielts',
        title: 'IELTS 6.5 overall for full undergraduate admission (or conditional ELC pathway)',
        detail: 'RIT’s international undergraduate table sets IELTS 6.5 for full admission (6.0 or lower considered for conditional admission with RIT English Language Center coursework); deaf and hard-of-hearing applicants with significant hearing loss are exempt from listening and speaking sections.',
        action: 'Compare your IELTS score against 6.5 overall or check RIT’s accepted alternatives and conditional ELC option',
        ielts: { overall: 6.5 },
        ways: [
          {
            id: 'rit-accepted-english-alternatives',
            title: 'TOEFL iBT 79 (4.5 new scale), Duolingo 120, PTE 58, LanguageCert 70 or MET 58',
            detail: 'For full undergraduate admission, RIT also accepts TOEFL iBT 79 (4.5 on the 1–6 scale introduced January 2026), Duolingo English Test 120, PTE Academic 58, LanguageCert Academic 70, or Michigan English Test (MET) 58.',
            sourceUrl: ritIntl,
            checked: reviewedWave11a,
            action: 'Verify that your official TOEFL iBT, Duolingo, PTE Academic, LanguageCert or MET score meets full-admission cut-offs',
          },
        ],
      }]),
      ...from(ritIntl, [{
        id: 'coop-and-f1-cpt-academic-year-rule',
        kind: 'confirm',
        title: 'Full academic year prior to F-1 Curricular Practical Training (CPT) co-op blocks',
        detail: 'RIT’s cooperative education and international pages state that F-1 students complete one full academic year at RIT before participating in off-campus paid CPT co-op or internship work (prior to graduation), and RIT offers 100+ STEM-OPT extension-eligible degrees. Verify federal SEVIS rules officially.',
        action: 'Confirm your major’s co-op sequence and F-1 first-year enrollment requirement before planning off-campus work',
      }]),
    ],
  },
  {
    id: 'monroe-cc-f1-associate-degrees',
    collegeSlug: 'monroe-community-college',
    university: 'Monroe Community College',
    name: 'Two-Year Associate Degrees (A.S., A.A. & A.A.S. — SUNY Application & F-1 Route)',
    region: 'usa',
    officialUrl: mccIntlApply,
    scope: 'Full-time SUNY associate transfer and career degrees in Rochester, New York (certificate programmes are not open to incoming F-1 international students).',
    intake: 'Fall (Jun 1) & Spring (Nov 1/15)',
    reviewed: reviewedWave11a,
    rules: [
      ...from(mccIntlApply, [
        {
          id: 'associate-degree-only-and-free-suny-app',
          kind: 'confirm',
          title: 'Two-year associate degree selection via the $0 online SUNY Application',
          detail: 'Incoming F-1 international students are eligible for two-year associate degree programmes only (certificate programmes are closed to F-1 applicants). Applicants file the free ($0) online SUNY Application selecting MCC, with no admission essay and no SAT/ACT requirement.',
          action: 'Select a two-year MCC associate degree on the free SUNY Application ahead of the June 1 (Fall) or November 1/15 (Spring) F-1 window',
        },
        {
          id: 'mcc-portal-transcripts-english-and-finances',
          kind: 'prepare',
          title: 'MCC Application Account checklist: high-school transcripts, English proof & financial support',
          detail: 'After submitting the SUNY Application, applicants activate their MCC Application Account and upload (or email to internationaladmissions@monroecc.edu) official secondary transcripts, English language proficiency documentation, and financial support evidence for SEVIS Form I-20 review.',
          action: 'Activate your MCC Application Account and upload transcripts, English documentation and financial sponsorship proof',
        },
      ]),
      ...from(mccTuition2627, [{
        id: 'mandatory-f1-health-insurance-and-suny-residency',
        kind: 'confirm',
        title: 'Mandatory F-1 annual health insurance ($2,371 for 2026–2027) & non-resident billing',
        detail: 'MCC’s 2026–2027 catalog requires all matriculated F-1 students to carry the annual MCC international health insurance plan ($2,371 billed on the Fall statement, nonrefundable once the term starts), while NY out-of-county domestic students file a County Certificate of Residence.',
        action: 'Factor mandatory annual F-1 health insurance and non-resident SUNY tuition into your Rochester study budget',
      }]),
    ],
  },

  // ── Europe (4 — Rotterdam UAS, Codarts, HU Utrecht, HKU Utrecht) ───────────
  {
    id: 'rotterdam-uas-rbs-international-business',
    collegeSlug: 'rotterdam-university-of-applied-sciences',
    university: 'Rotterdam University of Applied Sciences',
    name: 'Bachelor in International Business (4-Year Track, Rotterdam Business School)',
    region: 'europe',
    officialUrl: ruasIb,
    scope: 'Four-year English-taught HBO Bachelor (240 ECTS) at Rotterdam Business School (Studielink opening 1 October; Non-EU deadline 1 April, EU/EEA deadline 31 July).',
    intake: 'Sep 2027 (Non-EU 1 Apr; EU 31 Jul)',
    reviewed: reviewedWave11a,
    validThrough: '2027-07-31',
    rules: [
      ...from(ruasBachReq, [
        {
          id: 'nuffic-havo-mbo4-diploma-and-certified-hardcopy',
          kind: 'prepare',
          title: 'HAVO/VWO/MBO-4 equivalent diploma, sworn translation, 31 Aug hardcopy & visa interview',
          detail: 'Applicants need a secondary diploma equivalent to Dutch HAVO, VWO or MBO-4 per Nuffic (sworn English/Dutch translation required unless issued in English, Dutch, German, French or Spanish), an original school-stamped certified photocopy before 31 August, and—for September 2027 study-visa applicants—an online intake interview.',
          action: 'Check Nuffic equivalence, arrange certified hardcopy verification before 31 August, and complete the online intake interview if visa-requiring',
        },
        {
          id: 'in-centre-ielts-six-no-home-editions',
          kind: 'ielts',
          title: 'In-person test-centre IELTS Academic 6.0 (online/home editions rejected)',
          detail: 'Rotterdam Business School’s 4-year International Business table requires IELTS Academic 6.0 taken in person at an official test provider centre; online and home-edition language tests are strictly not accepted unless diploma-exempt.',
          action: 'Book an in-person test-centre IELTS Academic sitting targeting at least 6.0 overall',
          ielts: { overall: 6.0 },
          ways: [
            {
              id: 'ruas-in-centre-toefl-or-cambridge-cae',
              title: 'In-person TOEFL iBT (4.0 on RUAS 4-year table) or C1 Advanced 169, or English/EU diploma list',
              detail: 'RUAS also accepts an in-person test-centre TOEFL iBT (4.0 on its 4-year table; 80 on 3-year Fast-Track) or Cambridge CAE (C1 Advanced) 169, and exempts applicants with qualifying prior full-English schooling or listed EU diplomas.',
              sourceUrl: ruasBachReq,
              checked: reviewedWave11a,
              action: 'Confirm your test-centre TOEFL iBT / C1 Advanced 169 score or check RUAS’s EU secondary diploma exemption list',
            },
          ],
        },
      ]),
      ...from(ruasIb, [{
        id: 'studielink-april-cutoff-and-study-programme-check',
        kind: 'confirm',
        title: 'Studielink application window: opens 1 October (1 April Non-EU / 31 July EU/EEA)',
        detail: 'Applications for the 4-year English-taught Bachelor in International Business open on 1 October via Studielink, closing on 1 April for non-EU applicants and on 31 July for EU/EEA applicants. Verify Dutch IND student residence rules on official channels.',
        action: 'Submit your Studielink application between 1 October and 1 April (non-EU) or 31 July (EU/EEA)',
      }]),
    ],
  },
  {
    id: 'codarts-rotterdam-music-dance-circus',
    collegeSlug: 'codarts-rotterdam',
    university: 'Codarts Rotterdam',
    name: 'English-Taught Bachelor’s & Master’s in Music, Dance & Circus Arts',
    region: 'europe',
    officialUrl: codartsBach,
    scope: 'Full-time conservatoire and performing-arts degrees in Rotterdam (Classical Music, Jazz, Pop, Global Musics, Dance, Circus Arts, Master of Music & Master Choreography).',
    intake: 'September intake (audition rounds)',
    reviewed: reviewedWave11a,
    rules: [
      ...from(codartsReg, [{
        id: 'studielink-registration-and-artistic-audition',
        kind: 'prepare',
        title: 'Studielink registration (DigiD or non-resident login) & multi-round artistic audition',
        detail: 'Applicants register for their exact Codarts programme in Studielink (without DigiD if living outside the Netherlands) and complete department-specific repertoire/video pre-selection, live or online artistic auditions, music-theory checks, or Dance/Circus physical health screenings.',
        action: 'Submit your Studielink request early in winter and prepare repertoire recordings or audition materials for your Codarts school',
      }]),
      ...from(codartsBach, [{
        id: 'language-track-english-vs-dutch-education-programmes',
        kind: 'confirm',
        title: 'English-medium performance tracks vs Dutch-medium Dance/Music in Education & Music Theatre',
        detail: 'Classical Music, Jazz, Pop, Global Musics, Dance, Circus Arts, Master of Music, and Master Choreography admit international English-speaking cohorts (RASL Dual Degree requires parallel admission at Erasmus University Rotterdam), whereas Dance in Education, Music in Education, and Music Theatre require Dutch.',
        action: 'Verify the teaching language, diploma level and audition brief on your chosen Codarts programme page',
      }]),
      ...from(codartsFee, [{
        id: 'no-audition-fee-law-and-statutory-vs-institutional-tuition',
        kind: 'confirm',
        title: 'Statutory zero-audition-fee rule & EU statutory vs non-EU institutional tuition (€11,000)',
        detail: 'Under Dutch law, Codarts charges no audition fee for Bachelor’s or Master’s programmes; eligible first-degree EU/EEA/Swiss/Surinamese students pay the statutory fee (€2,694 in 2026–2027; €2,771 in 2027–2028), while non-EU/EEA full-time students pay the institutional rate (€11,000 for Cohort 2025+).',
        action: 'Check whether you meet Dutch statutory-fee nationality and first-degree criteria or budget for institutional tuition and IND proof',
      }]),
    ],
  },
  {
    id: 'hu-utrecht-english-bachelor-and-master',
    collegeSlug: 'hu-university-of-applied-sciences-utrecht',
    university: 'HU University of Applied Sciences Utrecht',
    name: 'English-Taught Bachelor’s (International/Creative Business) & Master’s Programmes',
    region: 'europe',
    officialUrl: huBach,
    scope: 'Eight-step online Studielink + OSIRIS admissions at Utrecht Science Park for September (31 May non-EU / 1 Aug non-resident EU) and February (31 Oct non-EU) intakes.',
    intake: 'Sep & Feb intakes (Studielink/OSIRIS)',
    reviewed: reviewedWave11a,
    rules: [
      ...from(huBach, [
        {
          id: 'nuffic-diploma-equivalence-and-osiris-pdf-uploads',
          kind: 'prepare',
          title: 'Nuffic MBO-4/HAVO (or Bachelor’s) equivalence & separate PDF uploads in OSIRIS',
          detail: 'HU accepts applications strictly online via Studielink followed by OSIRIS Application PDF uploads (passport, diploma + grade list, and sworn Dutch/English translations unless issued in Dutch, English, German, French, Spanish, or—at Bachelor’s level—Afrikaans; age 21+ applicants lacking a qualifying diploma may request the 21+ test).',
          action: 'Register in Studielink and upload separate passport, diploma/transcript and translation PDFs in OSIRIS Application',
        },
        {
          id: 'non-eu-may-31-studielink-and-june-15-osiris-cutoffs',
          kind: 'confirm',
          title: 'Studielink & OSIRIS cut-offs (31 May / 15 June for Non-EU September visa entrants)',
          detail: 'For September entry, non-EU visa-requiring applicants apply in Studielink by 31 May and complete OSIRIS immigration files by 15 June (15 January for numerus fixus; 1 May NL residents; 1 August EU non-residents; 31 October / 15 November for February non-EU intakes). Alert STIP@hu.nl if your final diploma issues after 1 June.',
          action: 'Match your citizenship and residence status against HU’s exact Studielink and OSIRIS dossier cut-off dates',
        },
      ]),
      ...from(huMast, [{
        id: 'programme-language-and-selection-matching-check',
        kind: 'confirm',
        title: 'Programme-specific English (or NT2-II / CNaVT Dutch) requirement & matching check',
        detail: 'Each English-taught Bachelor’s and Master’s (Data-Driven Design, Next-Level Engineering, Sustainable Business Transition, Teacher Education) sets its own English score requirement and mandatory Programme Selection Check or Master matching step (Dutch-taught tracks require NT2-II or CNaVT).',
        action: 'Verify the exact English test threshold and complete HU’s mandatory Selection Check or Master matching procedure',
      }]),
    ],
  },
  {
    id: 'hku-utrecht-english-fine-art-and-conservatorium',
    collegeSlug: 'hku-university-of-the-arts-utrecht',
    university: 'HKU University of the Arts Utrecht',
    name: 'English-Medium Fine Art, Scenography & Utrechts Conservatorium Degrees',
    region: 'europe',
    officialUrl: hkuApply,
    scope: '2027–2028 artistic admissions at HKU Utrecht (applications open 1 October 2026; priority selection window closes 15 January 2027; document verification due 1 June).',
    intake: '2027–2028 (priority 15 Jan 2027)',
    reviewed: reviewedWave11a,
    validThrough: '2027-06-01',
    rules: [
      ...from(hkuApply, [{
        id: 'january-15-priority-portfolio-and-audition-window',
        kind: 'prepare',
        title: 'Studielink + HKU application before 15 January 2027 for selection inclusion',
        detail: 'HKU opens 2027–2028 applications on 1 October 2026; applying before 15 January 2027 secures a place in the school’s portfolio, home-assignment or audition selection procedure (later applications are processed only if places remain available).',
        action: 'Submit your Studielink request and prepare your HKU portfolio or audition materials before 15 January 2027',
      }]),
      ...from(hkuGenReq, [
        {
          id: 'hku-ielts-six-fine-art-and-masters',
          kind: 'ielts',
          title: 'IELTS Academic 6.0 for BFA, MFA Fine Art, MA Scenography & Master of Music (5.5 for BMus)',
          detail: 'HKU’s general enrolment table sets IELTS Academic 6.0 for English-taught Bachelor of Fine Art, MFA Fine Art, MA Scenography, and Master of Music pathways (IELTS Academic 5.5 for Bachelor of Music at Utrechts Conservatorium; 5.0 for Conservatorium Preparatory/Pre-master).',
          action: 'Check your IELTS Academic score against 6.0 (or 5.5 for Bachelor of Music at Utrechts Conservatorium)',
          ielts: { overall: 6.0 },
          ways: [
            {
              id: 'hku-toefl-cambridge-or-english-diploma-exemption',
              title: 'TOEFL iBT 80 (4.5) or C1 Advanced / B2 First 169 (70 / 162 for BMus), or prior-English exemption',
              detail: 'HKU also accepts TOEFL iBT 80 (4.5) or Cambridge C1 Advanced / B2 First 169 for BFA and English Master’s tracks (TOEFL iBT 70 [4.0] or Cambridge 162 for Bachelor of Music), or an evaluated exemption for qualifying prior English or listed European diplomas.',
              sourceUrl: hkuGenReq,
              checked: reviewedWave11a,
              action: 'Verify your TOEFL iBT or Cambridge score, or upload certified transcripts for HKU language-exemption review',
            },
          ],
        },
        {
          id: 'june-1-document-and-seven-language-translation-rule',
          kind: 'prepare',
          title: '1 June enrolment-document upload & seven-language translation rule',
          detail: 'Admitted students must upload valid passport/ID, HAVO/VWO/MBO-4 or Bachelor’s diploma + grades, and language proof by 1 June; documents outside Dutch, English, German, Italian, Spanish, Afrikaans or French require official translation alongside the original copy.',
          action: 'Upload your passport, prior diploma/transcripts and any required official translations before 1 June',
        },
      ]),
    ],
  },

  // ── East & Southeast Asia (2 — NKUST & NUK, Kaohsiung, Taiwan) ─────────────
  {
    id: 'nkust-kaohsiung-international-degree-admissions',
    collegeSlug: 'national-kaohsiung-university-of-science-and-technology',
    university: 'National Kaohsiung University of Science and Technology',
    name: 'OIA International Undergraduate, Master’s & Doctoral Degree Admissions',
    region: 'east-southeast-asia',
    officialUrl: nkustOia,
    scope: 'Fall and Spring international degree admissions coordinated by NKUST’s Office of International Affairs across five Kaohsiung campuses (Jiangong, Yanchao, First, Nanzih & Cijin).',
    intake: 'Fall & Spring OIA intakes',
    reviewed: reviewedWave11a,
    rules: [
      ...from(nkustColleges, [{
        id: 'campus-college-and-emi-vs-mandarin-medium-match',
        kind: 'confirm',
        title: 'Departmental EMI (English-medium) vs Mandarin-taught track & campus match',
        detail: 'NKUST spans 11 colleges across five Kaohsiung campuses (EECS, Engineering, Electrical & Information, Mechatronics, Maritime, Hydrosphere Science, Business Intelligence, Management, Marine Commerce, Innovation & Design, Foreign Languages); applicants verify whether their chosen department admits under EMI English-medium or Mandarin (TOCFL) rules.',
        action: 'Check NKUST’s current OIA admission prospectus for your department’s Kaohsiung campus and English/Mandarin requirement',
      }]),
      ...from(nkustOia, [{
        id: 'fshi-insurance-freshman-medical-check-and-arc',
        kind: 'prepare',
        title: 'Authenticated diplomas, Taiwan Resident Visa / ARC, FSHI & NTD 480 freshman health check',
        detail: 'Admitted international students authenticate diplomas for a Taiwan Resident Visa and onshore ARC, carry verified overseas insurance or enroll in Group Foreign Students Health Insurance (FSHI, TWD 3,000 for the first six months prior to NHI), and complete the mandatory NTD 480 freshman medical exam at E-DA or Jiannren Hospital. Verify Taiwan BOCA/NIA rules officially.',
        action: 'Prepare authenticated transcripts and plan for Resident Visa/ARC conversion, 6-month FSHI and NKUST’s freshman hospital check',
      }]),
    ],
  },
  {
    id: 'nuk-kaohsiung-dia-international-and-ifp',
    collegeSlug: 'national-university-of-kaohsiung',
    university: 'National University of Kaohsiung',
    name: 'International Degree Admissions & International Foundation Programme (DIA)',
    region: 'east-southeast-asia',
    officialUrl: nukPortal,
    scope: 'Fall and Spring online admissions via interadmission.nuk.edu.tw across NUK’s five colleges in Nanzih District, Kaohsiung, plus the Mandarin-bridge International Foundation Programme.',
    intake: 'Fall & Spring DIA windows',
    reviewed: reviewedWave11a,
    rules: [
      ...from(nukAcad, [{
        id: 'five-college-degree-or-foundation-track-selection',
        kind: 'confirm',
        title: 'Direct Degree track (Humanities, Law, Management/IMBA, Science, Engineering) vs International Foundation',
        detail: 'Applicants choose between direct Bachelor’s/Master’s/Ph.D. entry across NUK’s five colleges (using TOCFL for Mandarin-taught majors or TOEFL/IELTS/TOEIC for English-admitting tracks such as IMBA and STEM labs) or NUK’s International Foundation Programme for intensive Mandarin preparation prior to major coursework.',
        action: 'Select either direct NUK International Degree admission or the International Foundation Programme for your target intake',
      }]),
      ...from(nukPortal, [{
        id: 'interadmission-portal-dossier-and-taiwan-visa-steps',
        kind: 'prepare',
        title: 'Online filing on interadmission.nuk.edu.tw, authenticated credentials & Resident Visa / ARC',
        detail: 'Candidates upload diplomas, transcripts, study/research plans, recommendation letters, financial proof and language certificates on interadmission.nuk.edu.tw during DIA’s published seasonal windows, then complete Taipei mission document authentication for Resident Visa, ARC, and student work-permit compliance.',
        action: 'Submit your complete DIA dossier on interadmission.nuk.edu.tw and verify Taiwan Resident Visa authentication steps',
      }]),
    ],
  },

  // ── Russia & CIS (2 — Samarkand State University & SamISI, Uzbekistan) ─────
  {
    id: 'samsu-samarkand-foreign-citizen-admissions',
    collegeSlug: 'samarkand-state-university',
    university: 'Samarkand State University',
    name: 'Foreign-Citizen Bachelor’s, Master’s & Preparatory Admissions (Samarkand)',
    region: 'russia',
    officialUrl: samduStruct,
    scope: 'Interview-based foreign-student admission across SamSU’s scientific institutes and classical faculties (non-medical; clinical MBBS sits separately at Samarkand State Medical University).',
    intake: 'Annual Uzbekistan foreign intake',
    reviewed: reviewedWave11a,
    rules: [
      ...from(samduUniv, [{
        id: 'non-medical-academic-scope-and-teaching-medium',
        kind: 'confirm',
        title: 'Science, AI, physics, mathematics, law & humanities scope + Uzbek/Russian/English medium check',
        detail: 'SamSU offers 72 programmes across AI & Digital Technologies, Nuclear Technologies, Engineering Physics, Biochemistry, Agrobiotechnologies, Mathematics, Law and Humanities (clinical medicine is not taught at SamSU). Mainstream courses run in Uzbek and Russian alongside joint/international tracks and a Preparatory Center.',
        action: 'Confirm your chosen SamSU faculty’s language of instruction or plan a Preparatory Center language year first',
      }]),
      ...from(samduStruct, [{
        id: 'foreign-interview-contract-and-uzbek-student-visa',
        kind: 'prepare',
        title: 'Translated transcripts, institutional interview (no domestic written test) & Uzbek visa registration',
        detail: 'Foreign citizens apply via SamSU’s Department of International Cooperation through credential verification and an institutional interview rather than Uzbekistan’s domestic written exam, then execute a paid-contract agreement for Uzbekistan student entry visa support and mandatory Samarkand residence registration.',
        action: 'Prepare notarised transcript translations for SamSU’s interview evaluation and verify Uzbek student-visa registration rules',
      }]),
    ],
  },
  {
    id: 'samisi-samarkand-foreign-student-interview',
    collegeSlug: 'samarkand-institute-of-economics-and-service',
    university: 'Samarkand Institute of Economics and Service',
    name: 'Foreign-Citizen Bachelor’s & Master’s Admissions in Economics, Banking & Tourism',
    region: 'russia',
    officialUrl: siesFaculties,
    scope: 'Interview-based international admission at SamISI in Samarkand across Economics, Banking & Financial Services, Accounting, Management & Marketing, Service/Tourism, and International Economic Relations.',
    intake: '2026–2027 foreign interview cycle',
    reviewed: reviewedWave11a,
    rules: [
      ...from(siesFaculties, [{
        id: 'economics-service-faculty-and-language-track',
        kind: 'confirm',
        title: 'Faculty selection, Uzbek/Russian vs foreign-language subjects & Master’s language certificate',
        detail: 'SamISI trains full-time, evening, distance and joint-programme students in Economics, Banking, Accounting, Marketing, Tourism/Hospitality Service, and International Economic Relations on Uzbekistan’s HEMIS platform (Master’s applicants also present a recognised foreign-language proficiency certificate).',
        action: 'Confirm exact instruction language (Uzbek, Russian or foreign-language/joint track) for your target SamISI faculty',
      }]),
      ...from(siesSitemap, [{
        id: 'interview-evaluation-2026-27-and-samarkand-visa',
        kind: 'prepare',
        title: '2026–2027 foreign-student interview criteria, notarised transcripts & Uzbek student visa',
        detail: 'International applicants apply via SamISI’s Department of International Cooperation using SamISI’s published Interview Questions and Evaluation Criteria for 2026–2027 (exempt from Uzbekistan’s domestic state exam), submitting notarised transcript/passport translations before contract signing and Uzbek student-visa registration.',
        action: 'Review SamISI’s 2026–2027 foreign interview criteria on sies.uz and prepare notarised academic translations',
      }]),
    ],
  },

  // ── Middle East (3 — Arabian Gulf University ×2 & Euro University of Bahrain) ──
  {
    id: 'agu-manama-doctor-of-medicine-md',
    collegeSlug: 'arabian-gulf-university',
    university: 'Arabian Gulf University',
    name: 'Doctor of Medicine (MD — 6 Years + 1 Year Internship, English)',
    region: 'middle-east',
    officialUrl: aguUgAdm,
    scope: 'Problem-Based Learning (PBL) English-medium Doctor of Medicine in the College of Medicine & Health Sciences in Manama, Kingdom of Bahrain (GCC-nominated and self-sponsored seats).',
    intake: '2026–2027 academic calendar',
    reviewed: reviewedWave11a,
    rules: [
      ...from(aguUgAdm, [
        {
          id: 'science-secondary-95-or-alevel-ib-ap-american-diploma',
          kind: 'confirm',
          title: 'Science High School ≥95% (≥90% in Bio/Chem/Phys/Math) or A-Level / IB / AP / American Diploma route',
          detail: 'AGU’s MD conditions specify Science High School ≥95% overall with ≥90% each in Biology, Chemistry, Physics & Mathematics; or A-Levels with at least A in Biology plus two of Chem/Phys/Math; or IB HL 5 (or SL 6) Biology plus two sciences; or AP 4–5 in Biology plus two sciences; or American Diploma ≥90% (Grades 10–12 & Bio + 2 sciences) with SAT ≥550 in English and Mathematics.',
          action: 'Compare your secondary diploma and Biology/Chemistry/Physics/Mathematics grades against AGU’s five published MD tracks',
        },
        {
          id: 'agu-md-ielts-six-or-placement-foundation',
          kind: 'ielts',
          title: 'IELTS 6.0 overall (or TOEFL equivalent / AGU English test; otherwise Foundation Year placement)',
          detail: 'MD applicants demonstrate English proficiency via IELTS 6.0, an equivalent TOEFL score, or passing AGU’s English language test; admitted applicants who do not meet the English requirement are placed in the foundation year.',
          action: 'Compare your IELTS score against 6.0 or prepare for AGU’s English placement assessment',
          ielts: { overall: 6.0 },
          ways: [
            {
              id: 'agu-english-test-or-foundation-placement',
              title: 'Equivalent TOEFL score, AGU English language test, or Foundation Year placement',
              detail: 'AGU’s MD admissions page accepts an equivalent TOEFL score or passing the University’s English language test, and places admitted candidates below the threshold into the foundation year.',
              sourceUrl: aguUgAdm,
              checked: reviewedWave11a,
              action: 'Confirm accepted TOEFL equivalence or foundation-year placement terms with AGU Admissions before applying',
            },
          ],
        },
      ]),
      ...from(aguHowToApply, [{
        id: 'agu-seven-step-portal-interview-and-licensure-check',
        kind: 'prepare',
        title: '7-step AGU Admissions Portal (BD 100 MD fee), personal interview, health check & home-regulator check',
        detail: 'Candidates apply via the 7-step AGU Portal (exact passport name, attested uploads, BD 100 MD application fee), pass the personal interview and medical fitness check, and—if planning medical practice outside Bahrain/GCC (such as India’s NEET-UG / NMC FMGL rules)—verify home-country regulator compliance upfront.',
        action: 'Prepare passport-matched documents for AGU’s 7-step portal, interview, and any home-country medical council rules',
      }]),
    ],
  },
  {
    id: 'agu-manama-phd-innovation-management',
    collegeSlug: 'arabian-gulf-university',
    university: 'Arabian Gulf University',
    name: 'PhD in Innovation Management (Full-Time / Part-Time, English — CEATS)',
    region: 'middle-east',
    officialUrl: aguPgAdm,
    scope: 'Four-year English-medium doctoral programme in the College of Education, Administrative and Technical Sciences in Manama, Bahrain.',
    intake: '2026–2027 graduate cycle',
    reviewed: reviewedWave11a,
    rules: from(aguPgAdm, [
      {
        id: 'bachelor-and-master-very-good-in-business-it-or-engineering',
        kind: 'confirm',
        title: 'Recognised Bachelor’s & Master’s degrees with at least “Very Good” in Business, IT/CS, or Engineering',
        detail: 'Applicants must hold both Bachelor’s and Master’s degrees from AGU-recognised universities with a minimum grade of “Very Good” in both degrees across Business Administration, Information Technology / Computer Science, or Engineering, plus an official equivalency certificate for degrees issued outside Bahrain.',
        action: 'Verify “Very Good” standing across both degrees and arrange official degree equivalency for non-Bahraini diplomas',
      },
      {
        id: 'agu-phd-innovation-ielts-six',
        kind: 'ielts',
        title: 'IELTS 6.0 overall (or TOEFL iBT 67–80 equivalent)',
        detail: 'AGU’s PhD in Innovation Management requires an IELTS certificate of at least 6.0 or an equivalent TOEFL iBT score of 67–80.',
        action: 'Compare your IELTS result against 6.0 overall (or TOEFL iBT 67–80)',
        ielts: { overall: 6.0 },
        ways: [
          {
            id: 'agu-phd-toefl-ibt-67-80',
            title: 'TOEFL iBT 67–80 equivalent score',
            detail: 'AGU’s postgraduate admissions conditions list a TOEFL iBT score of 67–80 as the accepted equivalent to IELTS 6.0 for the PhD in Innovation Management.',
            sourceUrl: aguPgAdm,
            checked: reviewedWave11a,
            action: 'Confirm your valid TOEFL iBT score (67–80+) meets AGU’s doctoral certificate rules',
          },
        ],
      },
      {
        id: 'two-academic-references-cv-and-personal-interview',
        kind: 'prepare',
        title: 'Two university recommendation letters, updated CV & doctoral personal interview',
        detail: 'Dossiers require official transcripts and certificates for both prior degrees, two recommendation letters from the graduating university, an updated CV, and passing the personal interview.',
        action: 'Request two academic references from your graduating university and prepare your CV and research focus for interview',
      },
    ]),
  },
  {
    id: 'eub-manama-direct-and-foundation-entry',
    collegeSlug: 'euro-university-of-bahrain',
    university: 'Euro University of Bahrain',
    name: 'University of London BSc (Business, Computer Science) & LLB Law — Direct & IFP Entry',
    region: 'middle-east',
    officialUrl: eubProg,
    scope: 'Full-time English-medium University of London undergraduate programmes (3-year Direct Entry or 4-year route with International Foundation Programme) at EUB’s City Campus, 57 Government Avenue, Manama.',
    intake: 'Autumn intake (Manama City Campus)',
    reviewed: reviewedWave11a,
    rules: [
      ...from(eubProg, [
        {
          id: 'direct-alevel-ib-vs-75-percent-ifp-route',
          kind: 'confirm',
          title: 'Direct BSc/LLB entry (A-Levels, IB or transfer Foundation) vs 75%+ Years 10–12 IFP route',
          detail: 'Direct 3-year undergraduate entry requires GCE A-Levels, an International Baccalaureate (IB) Diploma, or a transfer Foundation Year certificate; applicants holding a 12-year General Secondary Education Certificate with a ≥75% average across Years 10, 11 and 12 enter the 1-year University of London International Foundation Programme (IFP) first.',
          action: 'Match your secondary credential to either EUB’s 3-year Direct Entry route or the 4-year IFP-plus-degree route',
        },
        {
          id: 'eub-direct-ielts-six-min-five-five-within-three-years',
          kind: 'ielts',
          title: 'Direct Entry: IELTS 6.0 overall with at least 5.5 in each sub-test (awarded within 3 years)',
          detail: 'Direct undergraduate entry accepts IELTS 6.0 overall with at least 5.5 in every sub-test awarded within the past three years (whereas IFP entry accepts IELTS 5.5, TOEFL 75, Duolingo 95, APTIS 140 or Oxford 111).',
          action: 'Check your IELTS score against 6.0 overall / 5.5 per skill (within 3 years) for Direct Entry, or 5.5 for IFP',
          ielts: { overall: 6.0, eachBand: 5.5 },
          ways: [
            {
              id: 'eub-direct-toefl-87-pte-54-duolingo-105-cae-aptis',
              title: 'TOEFL iBT 87 (21 R/W, 19 S/L), PTE 54 (54 R/W), Duolingo 105, C1 Advanced or APTIS B2',
              detail: 'Awarded within the past three years, Direct Entry also accepts TOEFL iBT 87 overall (21+ Reading/Writing, 19+ Speaking/Listening, incl. Special Home Edition), PTE Academic 54 (54+ Reading/Writing), Duolingo 105, Cambridge CAE (C1 Advanced), City & Guilds 8984 Mastery, BEC Level 3, or APTIS B2 in all subcategories.',
              sourceUrl: eubProg,
              checked: reviewedWave11a,
              action: 'Verify component subscores and the 3-year recency rule on your chosen English proficiency certificate',
            },
          ],
        },
      ]),
      ...from(eubLlb, [{
        id: 'llb-jurisdiction-bar-recognition-and-bahrain-visa',
        kind: 'confirm',
        title: 'Jurisdictional bar recognition check (for LLB) & Bahrain HEC / student residency compliance',
        detail: 'EUB’s LLB awards a University of London English-law degree studied on campus in Manama (including mandatory Bahrain History, Arabic Language and Human Rights modules in IFP Year 1); prospective lawyers should verify England & Wales SQE, Bahrain, or home-country (e.g. Bar Council of India) recognition rules before enrolling.',
        action: 'Confirm Bahrain student-residency steps and, for LLB applicants, verify bar-qualification rules in your target jurisdiction',
      }]),
    ],
  },

  // ── Canada (1 — Memorial University Bachelor of Commerce) ──────────────────
  {
    id: 'mun-st-johns-bachelor-of-commerce',
    collegeSlug: 'memorial-university-of-newfoundland',
    university: 'Memorial University of Newfoundland',
    name: 'Bachelor of Commerce & Bachelor of Commerce (Co-operative) — St. John’s Campus',
    region: 'canada',
    officialUrl: munBcomm,
    scope: 'AACSB-accredited 4-year Bachelor of Commerce and 5-year CEWIL-accredited paid Co-operative B.Comm. (3 full-time work terms) in the Faculty of Business Administration, St. John’s.',
    intake: 'Fall 2027 (Early Scholar 1 Mar)',
    reviewed: reviewedWave11a,
    rules: [
      ...from(munBcomm, [{
        id: 'four-year-bcomm-vs-five-year-cewil-coop-pathway',
        kind: 'confirm',
        title: 'Four-year flexible B.Comm. vs five-year cohort B.Comm. (Co-operative) with 3 work terms',
        detail: 'Memorial’s AACSB-accredited Faculty of Business Administration offers both a flexible 4-year Bachelor of Commerce and a 5-year cohort Bachelor of Commerce (Co-operative) integrating three full-time paid industry work terms (plus Joint BMus/BComm and BA/BComm options; domestic applicants apply by 1 March for Early Scholar consideration).',
        action: 'Choose between Memorial’s 4-year B.Comm. and 5-year Co-operative B.Comm. and note the 1 March domestic scholarship date',
      }]),
      ...from(munEng, [{
        id: 'mun-bcomm-ielts-six-five-reading-writing-six',
        kind: 'ielts',
        title: 'IELTS Academic 6.5 overall with at least 6.0 in reading and writing',
        detail: 'Applicants who have not completed three years of full-time English-medium instruction at a recognised school/post-secondary institution submit IELTS Academic 6.5 overall with minimum 6.0 in reading and writing (or TOEFL iBT, PTE Academic, CAEL or DET equivalents on Memorial’s table). Verify IRCC study-permit and co-op work-permit rules officially.',
        action: 'Compare your IELTS Academic result against 6.5 overall and 6.0 in reading and writing, or check English-medium exemption',
        ielts: { overall: 6.5 },
      }]),
    ],
  },

  // ── UK & Ireland (1 — Robert Gordon University BEng Mechanical & Offshore) ──
  {
    id: 'rgu-beng-mechanical-and-offshore-engineering',
    collegeSlug: 'robert-gordon-university',
    university: 'Robert Gordon University',
    name: 'BEng (Hons) Mechanical and Offshore Engineering (UCAS H350, 4 Years)',
    region: 'uk-ireland',
    officialUrl: rguMechOffshore,
    scope: 'Full-time 4-year IMechE-accredited Honours degree in Aberdeen (common Mechanical Engineering Years 1–2 before Stage 3–4 offshore hydrodynamics, drilling & subsea specialisation).',
    intake: 'September (UCAS code H350)',
    reviewed: reviewedWave11a,
    rules: from(rguMechOffshore, [
      {
        id: 'ucas-h350-maths-and-science-entry-qualifications',
        kind: 'confirm',
        title: 'UCAS H350: Year 1 GCE A-Level CCC / SQA Higher BBCC, Year 2 BBC / AH CC+CC, or HND Year 3 link',
        detail: 'Year 1 Standard Entry via UCAS H350 requires GCE A-Level CCC (including one from Maths, Physics, Chemistry, Design & Technology or Electronics, plus GCSE grade 5 Maths & English if not at A-Level) or SQA Higher BBCC (including one from Maths, Engineering Science, Physics, Chemistry or Design & Manufacture, plus National 5 C Maths & English; widening-access CCCC). Year 2 entry requires A-Level BBC or SQA Advanced Higher CC + Higher CC including Maths plus a second listed science/tech subject, and partner-college HNDs are considered for Year 3 Degree Link.',
        action: 'Verify your Maths, English and science/tech grades against RGU’s Year 1, Year 2 or HND Year 3 entry tiers for UCAS H350',
      },
      {
        id: 'rgu-beng-ielts-six-min-five-five',
        kind: 'ielts',
        title: 'IELTS 6.0 overall with no component lower than 5.5',
        detail: 'International applicants whose first language is not English need IELTS 6.0 overall with at least 5.5 in every component (or an RGU-accepted SELT/in-country equivalent). Verify UKVI Student Route visa requirements on gov.uk.',
        action: 'Compare your IELTS Academic result against 6.0 overall and 5.5 minimum in all four components',
        ielts: { overall: 6.0, eachBand: 5.5 },
      },
    ]),
  },

  // ── Australia & New Zealand (1 — University of Waikato BCompSc) ────────────
  {
    id: 'waikato-bachelor-of-computer-science',
    collegeSlug: 'university-of-waikato',
    university: 'University of Waikato',
    name: 'Bachelor of Computer Science (BCompSc — 360 Points, 3 Years, Hamilton)',
    region: 'australia-nz',
    officialUrl: waikatoBcs,
    scope: 'ACS / Seoul Accord-accredited 3-year BCompSc with compulsory Year-3 work-integrated learning at the Hamilton campus (Trimester A March & Trimester B July).',
    intake: 'Trimester A (Mar) & Trimester B (Jul)',
    reviewed: reviewedWave11a,
    rules: from(waikatoBcs, [
      {
        id: 'ncea-university-entrance-and-level-3-mathematics',
        kind: 'confirm',
        title: 'New Zealand University Entrance (or overseas equivalent) & 14 NCEA Level 3 Mathematics credits',
        detail: 'Admission requires New Zealand University Entrance or an assessed international senior-secondary equivalent; compulsory paper MATHS135 requires at least 14 credits in NCEA Level 3 Mathematics (applicants without that prerequisite take MATHS165 or MATHS166 as an additional bridging paper).',
        action: 'Confirm University Entrance equivalence and check whether your secondary Mathematics meets direct MATHS135 entry',
      },
      {
        id: 'international-english-and-nz-student-visa-planning',
        kind: 'prepare',
        title: 'Undergraduate English proficiency verification & MyWaikato enrolment/scholarship steps',
        detail: 'International applicants meet Waikato’s undergraduate English language requirements, submit citizenship-matched academic transcripts on MyWaikato (before applying for scholarships such as the Vice-Chancellor’s International Excellence Scholarship), and verify Fee Paying Student Visa rules on immigration.govt.nz.',
        action: 'Submit your MyWaikato application with academic and English transcripts ahead of Trimester A (March) or B (July)',
      },
    ]),
  },

  // ── India (1 — Manipal Academy of Higher Education MET Route) ──────────────
  {
    id: 'mahe-manipal-btech-and-met-admissions',
    collegeSlug: 'manipal-academy-of-higher-education',
    university: 'Manipal Academy of Higher Education',
    name: 'B.Tech in Computer Science and Engineering — MIT Manipal (MET & JEE Mains Routes)',
    region: 'india',
    officialUrl: maheBtechCse,
    scope: 'Four-year B.Tech CSE at Manipal Institute of Technology (MIT), MAHE via the Manipal Entrance Test (MET) 50:50 composite merit list, JEE Mains 2027 CRL rank route, or International Admissions Path.',
    intake: '2026 / 2027 B.Tech counselling',
    reviewed: reviewedWave11a,
    rules: [
      ...from(maheBtechCse, [{
        id: 'met-fifty-fifty-composite-or-jee-mains-crl-route',
        kind: 'prepare',
        title: '10+2 Physics, Mathematics & optional aggregate (≥50% MET route; ≥75% + ≥90%ile JEE Mains 2027 route)',
        detail: 'Indian Board applicants pass 10+2 with compulsory Physics, Mathematics & English plus Chemistry/Biotechnology/Biology/technical vocational optional: the MET route requires ≥50% aggregate in Physics, Mathematics & optional (merit weights 50% MET score + 50% 10+2 marks across Physics, Mathematics, Chemistry/Optional & English), while the JEE Mains 2027 CRL route requires ≥75% aggregate plus ≥90 percentile in JEE Mains 2027 (separate A-Level D/A and IB 24-pt/HL rules apply, alongside a dedicated International Admissions Path).',
        action: 'Compare your 10+2 (or A-Level/IB) aggregate against MAHE’s 50% MET composite route or 75% + 90%ile JEE Mains 2027 route',
      }]),
      ...from(maheNeet, [{
        id: 'neet-medical-boundary-and-foreign-nri-category-check',
        kind: 'confirm',
        title: 'Separate NTA/NBE NEET counselling (DGHS/MCC, KEA & JCECEB) for MBBS, BDS, MD/MS, MDS & DM/MCh',
        detail: 'All General, Foreign, NRI and NRI-Sponsored admissions to MBBS, BDS, MD/MS, MDS and DM/MCh across MAHE medical and dental colleges (KMC Manipal/Mangalore, MCODS Manipal/Mangalore, MTMC Jamshedpur) run strictly on NEET ranks via DGHS/MCC, KEA or JCECEB counselling rather than MET.',
        action: 'Confirm whether your target MAHE programme uses MIT’s MET/JEE/International path or statutory NEET (DGHS/MCC/KEA/JCECEB) counselling',
      }]),
    ],
  },
];
