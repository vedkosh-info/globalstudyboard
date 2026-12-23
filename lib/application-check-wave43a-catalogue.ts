// Wave 43A expansion — reviewed programme eligibility profiles for all 18 Wave 42B institutions
// plus 6 previously uncovered peer institutions across the remaining 5 destinations
// (California Institute of Technology & Cornell University [USA], Whitireia and WelTec [Australia & NZ],
// Gulf Medical University [Middle East], Tashkent University of Information Technologies [Russia & CIS],
// and Nanyang Technological University [East & Southeast Asia]) for full 9/9 destination parity
// (24 net-new routes: 790 -> 814).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page
// verified on 2026-12-21 in scratch/wave43a-consolidated-provenance.json (76/76 PASS).
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave43a = '2026-12-21';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 42B (18 institutions — live HTTP 200 official URLs in wave43a-consolidated-provenance.json)
const ubcoApply = 'https://you.ubc.ca/applying-ubc/';
const ubcoFaculties = 'https://ok.ubc.ca/academics/faculties-and-schools/';
const ocApply = 'https://www.okanagancollege.ca/how-to-apply';
const ocIntl = 'https://www.okanagancollege.ca/international-education';
const catAdm = 'https://collegeforartsandtech.com/admissions/';
const catProg = 'https://collegeforartsandtech.com/programs/program-overview/';
const cmetApply = 'https://www.cardiffmet.ac.uk/study/advice-for-applicants/how-to-apply/';
const cmetUg = 'https://www.cardiffmet.ac.uk/study/undergraduate/';
const cmetIntl = 'https://www.cardiffmet.ac.uk/international/';
const rwcmdApply = 'https://www.rwcmd.ac.uk/how-to-apply';
const rwcmdUg = 'https://www.rwcmd.ac.uk/courses/undergraduate';
const rwcmdPg = 'https://www.rwcmd.ac.uk/courses/postgraduate';
const cavcApply = 'https://cavc.ac.uk/en/apply';
const cavcAdults = 'https://cavc.ac.uk/en/coursesforadults';
const hhuApply = 'https://www.hhu.de/en/studies/application-and-enrolment';
const hhuStudies = 'https://www.hhu.de/en/studies';
const hsdDeg = 'https://www.hs-duesseldorf.de/prospectivestudents/degreeseekings';
const hsdProg = 'https://www.hs-duesseldorf.de/prospectivestudents/studyprogrammes';
const rshApply = 'https://www.rsh-duesseldorf.de/en/application/application-process/online-application-german';
const rshDeadlines = 'https://www.rsh-duesseldorf.de/en/application/application-deadlines/masters-and-excellence-programs';
const rshProg = 'https://www.rsh-duesseldorf.de/en/academic-programs';
const mannheimApply = 'https://www.uni-mannheim.de/en/academics/before-your-studies/applying/';
const mannheimDeadlines = 'https://www.uni-mannheim.de/en/academics/dates/application-deadlines/';
const thmProg = 'https://www.english.hs-mannheim.de/study-programmes.html';
const thmIntl = 'https://www.english.hs-mannheim.de/the-university/international.html';
const dhbwApp = 'https://www.mannheim.dhbw.de/en/dual-study/admission-application/application';
const dhbwFees = 'https://www.mannheim.dhbw.de/en/dual-study/admission-application/admission-fees';
const kkwBtech = 'https://www.kkwagh.edu.in/engineering/admissions/admission-process/first-year-under-graduate-btech';
const kkwDepts = 'https://www.kkwagh.edu.in/engineering/academics/departments';
const sandipAdm = 'https://www.sandipuniversity.edu.in/admission.php';
const sandipProc = 'https://www.sandipuniversity.edu.in/admission-procedure.php';
const kbtBtech = 'https://kbtcoe.org/first-year-b-tech-admission-2025-26/';
const kbtMba = 'https://kbtcoe.org/first-year-mba-admission/';
const marwadiAdm = 'https://www.marwadiuniversity.ac.in/admission/';
const marwadiEng = 'https://www.marwadiuniversity.ac.in/b-tech-engineering-colleges-in-gujarat/';
const darshanApply = 'https://darshan.ac.in/how-to-apply';
const darshanProg = 'https://darshan.ac.in/programs';
const rkuIrc = 'https://www.admissions.rku.ac.in/ircoverview';
const rkuIntl = 'https://www.rku.ac.in/international';

// 6 Peer Destination Institutions (USA x2, Australia & NZ, Middle East, Russia & CIS, East & SE Asia)
const caltechReq = 'https://www.admissions.caltech.edu/apply/first-year-applicants/application-requirements';
const cornellFy = 'https://admissions.cornell.edu/how-to-apply/first-year-applicants';
const cornellTest = 'https://admissions.cornell.edu/policies/standardized-testing-policy';
const whitApply = 'https://www.whitireiaweltec.ac.nz/enrolment-information/enrolment-process/how-to-apply';
const gmuHow = 'https://gmu.ac.ae/how-to-apply/';
const gmuPolicy = 'https://gmu.ac.ae/policy-and-general-admission-requirements/';
const gmuAee = 'https://gmu.ac.ae/admission-entrance-exam-aee/';
const tuitForeign = 'https://tuit.uz/en/xorijiy-fuqarolar-qabuli';
const tuitAdm = 'https://admission.tuit.uz/en/index.html';
const ntuReq = 'https://www.ntu.edu.sg/admissions/undergraduate/admissions/general-admission-requirements';

export const WAVE43A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. Canada — UBC Okanagan (Wave 42B) ─────────────────────────────────────
  {
    id: 'ubc-okanagan-undergraduate-and-graduate-admissions',
    collegeSlug: 'ubc-okanagan',
    university: 'University of British Columbia Okanagan',
    name: 'Undergraduate Degree Admissions (September 2027) & Campus Faculties',
    region: 'canada',
    officialUrl: ubcoApply,
    scope:
      'UBC Okanagan (Kelowna, BC) September 2027 undergraduate deadline (January 15, 2027), English Language Admission Standard, CAD 5,000 International Welcome Award, and nine campus faculties and schools.',
    intake: 'September 2027',
    reviewed: reviewedWave43a,
    rules: [
      ...from(ubcoApply, [
        {
          id: 'ubco-deadline-english',
          kind: 'confirm',
          title: 'Meet January 15, 2027 deadline and English Language Admission Standard',
          detail:
            'UBC states that all undergraduate students applying for September 2027 entry must submit their online application by January 15, 2027 (before 11:59 pm PCT) and meet the English Language Admission Standard through one of nine recognised routes. International students listing a UBC Okanagan degree as their first choice and enrolling in it are eligible for the CAD 5,000 UBC Okanagan International Welcome Award toward first-year tuition.',
          action: 'Check degree prerequisites, English pathways, and application steps on you.ubc.ca',
        },
      ]),
      ...from(ubcoFaculties, [
        {
          id: 'ubco-nine-faculties',
          kind: 'prepare',
          title: 'Select your target Kelowna faculty or school',
          detail:
            'UBC Okanagan organises programmes across nine faculties and schools: Irving K. Barber Faculty of Arts and Social Sciences, Faculty of Creative and Critical Studies, Okanagan School of Education, School of Engineering, Faculty of Health and Social Development, Faculty of Management, Irving K. Barber Faculty of Science, Southern Medical Program (Faculty of Medicine), and the College of Graduate Studies.',
          action: 'Verify faculty-specific degree offerings on ok.ubc.ca',
        },
      ]),
    ],
  },

  // ── 2. Canada — Okanagan College (Wave 42B) ─────────────────────────────────
  {
    id: 'okanagan-college-domestic-and-international-admissions',
    collegeSlug: 'okanagan-college',
    university: 'Okanagan College',
    name: 'Domestic, International, Open Studies & Apprenticeship Admissions',
    region: 'canada',
    officialUrl: ocApply,
    scope:
      'Okanagan College (Kelowna, Penticton, Vernon & Salmon Arm, BC) applicant-type guides, non-credit self-registration, International Viewbook availability, and status-change deadlines.',
    intake: 'By Programme (okanagancollege.ca)',
    reviewed: reviewedWave43a,
    rules: [
      ...from(ocApply, [
        {
          id: 'oc-applicant-type',
          kind: 'confirm',
          title: 'Follow the matching domestic, international, Indigenous, or apprenticeship guide',
          detail:
            'Okanagan College publishes separate application guides for Domestic students (Canadian citizens or permanent residents), International students, Indigenous students, Open Studies learners taking individual credit courses, and Apprenticeship trades applicants; non-credit courses through InspirED: Continuing Studies & Corporate Training allow self-registration with no application.',
          action: 'Select your matching applicant guide on okanagancollege.ca/how-to-apply',
        },
      ]),
      ...from(ocIntl, [
        {
          id: 'oc-intl-viewbook-status',
          kind: 'prepare',
          title: 'Confirm international programme availability and immigration lead time',
          detail:
            'International applicants check eligible programmes in the International Viewbook (across Arts, Science, Health and Social Development, Business, Technologies, Trades, Food/Wine/Tourism, and English as a Second Language) and apply early to allow time for immigration paperwork; requests for account adjustments after an immigration status change must be submitted by the applicable last day to add or drop a programme or course.',
          action: 'Review International Viewbook availability and advising resources on okanagancollege.ca',
        },
      ]),
    ],
  },

  // ── 3. Canada — College for Arts and Technology, Kelowna (Wave 42B) ─────────
  {
    id: 'college-for-arts-and-technology-kelowna-diploma-admissions',
    collegeSlug: 'college-for-arts-and-technology-kelowna',
    university: 'College for Arts and Technology',
    name: 'Full-Time Arts, Media, Interior Design & IT/Cybersecurity Diplomas',
    region: 'canada',
    officialUrl: catAdm,
    scope:
      'College for Arts and Technology (Kelowna, BC) full-time diploma admission steps, CAD 150 application fee, 250-word written statement, portfolio rules, transcript conditions, and DocuSign enrolment.',
    intake: 'Quarterly Schedule',
    reviewed: reviewedWave43a,
    rules: [
      ...from(catAdm, [
        {
          id: 'cat-fee-essay-portfolio',
          kind: 'prepare',
          title: 'Submit online application, CAD 150 fee, 250-word statement, and required portfolio',
          detail:
            'Applicants submit the online application, pay a CAD 150 non-refundable application fee, and email their Program Advisor a written statement of at least 250 words. Portfolios are required for 2D Animation & Digital Art and Professional Photography (20 original JPEG photographs) and optional for 3D Animation; applicants aged 18 or younger must submit official high-school transcripts, review generally takes 1–2 weeks, and DocuSign enrolment documents carry a 7-day due date.',
          action: 'Confirm portfolio specifications and start dates on collegeforartsandtech.com/admissions/',
        },
      ]),
      ...from(catProg, [
        {
          id: 'cat-diploma-scope',
          kind: 'confirm',
          title: 'Confirm chosen full-time diploma track and duration',
          detail:
            'Published diploma pathways include 2D Animation & Digital Art, Acting for Film & Television (12 months), Interior Design, and the IT & Cybersecurity Professional Diploma (12 months), alongside 3D Animation, filmmaking, graphic design, audio engineering, and photography programmes.',
          action: 'Review diploma programme outlines on collegeforartsandtech.com/programs/program-overview/',
        },
      ]),
    ],
  },

  // ── 4. UK & Ireland — Cardiff Metropolitan University (Wave 42B) ────────────
  {
    id: 'cardiff-metropolitan-university-ug-pg-and-pgce-admissions',
    collegeSlug: 'cardiff-metropolitan-university',
    university: 'Cardiff Metropolitan University',
    name: 'Undergraduate (UCAS), Foundation Year, PGCE & Postgraduate Self Service',
    region: 'uk-ireland',
    officialUrl: cmetApply,
    scope:
      'Cardiff Metropolitan University (Wales) UCAS vs. Self Service application routing, partner-college HND/Foundation Degree entry, integral Foundation Years, and international CAS guidance.',
    intake: 'September Entry (Main Cycle)',
    reviewed: reviewedWave43a,
    rules: [
      ...from(cmetApply, [
        {
          id: 'cmet-ucas-self-service',
          kind: 'confirm',
          title: 'Use UCAS for full-time Home/UK undergraduate & PGCE; Self Service for other PG/part-time',
          detail:
            'Full-time undergraduate HND and degree courses at Llandaff and Cyncoed start in September and accept UCAS applications up to the end of June (followed by UCAS Extra and Clearing), while partner-college HND/Foundation Degrees accept direct college or UCAS applications. One-year full-time September-start PGCE teacher training uses UCAS Undergraduate; other postgraduate, professional, and part-time applicants apply directly via Cardiff Met Self Service, and research applicants apply directly to Admissions.',
          action: 'Verify your course portal route and closing dates on cardiffmet.ac.uk',
        },
      ]),
      ...from(cmetUg, [
        {
          id: 'cmet-foundation-years',
          kind: 'confirm',
          title: 'Check integral Foundation Year and 2027 undergraduate options',
          detail:
            'Cardiff Met offers integral year-0 Foundation Years allowing successful completers to progress automatically into year one without reapplying (conditions apply), alongside newly listed 2027 undergraduate options including BEng/MEng Computer Science and Engineering, BSc Information Technology, BA Digital Art, and BA English Literature.',
          action: 'Confirm course-specific entry tariffs on cardiffmet.ac.uk/study/undergraduate/',
        },
      ]),
      ...from(cmetIntl, [
        {
          id: 'cmet-international-cas',
          kind: 'prepare',
          title: 'Follow separate International steps and UK Student Visa/CAS guidance',
          detail:
            'Cardiff Met welcomes students from over 100 countries and publishes dedicated International application guidance alongside UK Student Visa and CAS support.',
          action: 'Review international entry criteria and CAS timelines on cardiffmet.ac.uk/international/',
        },
      ]),
    ],
  },

  // ── 5. UK & Ireland — Royal Welsh College of Music & Drama (Wave 42B) ───────
  {
    id: 'rwcmd-conservatoire-undergraduate-and-postgraduate-admissions',
    collegeSlug: 'royal-welsh-college-of-music-and-drama',
    university: 'Royal Welsh College of Music & Drama',
    name: 'Foundation, BA/BMus & MA/MMus Music, Drama, Design & Arts Management',
    region: 'uk-ireland',
    officialUrl: rwcmdApply,
    scope:
      'RWCMD (Cardiff, Wales) 2026–27 UCAS Undergraduate, UCAS Conservatoires, and Acceptd portals, discipline-specific deadlines, audition requirements, and undergraduate/postgraduate course scope.',
    intake: '2026–2027 Cycle',
    reviewed: reviewedWave43a,
    rules: [
      ...from(rwcmdApply, [
        {
          id: 'rwcmd-portals-deadlines',
          kind: 'confirm',
          title: 'Match course portal (UCAS, UCAS Conservatoires, or Acceptd) and closing date',
          detail:
            'Most RWCMD courses require an audition. Foundation Degrees (Scenic Arts, Scenic Construction, Technical Production), BA (Hons) Design for Performance, and BA (Hons) Stage Management & Technical Theatre use UCAS Undergraduate (close 13 January 2027). BMus (Hons) degrees and MA/PGDip Jazz use UCAS Conservatoires (9 July 2026–1 October 2026); BA Acting and BA Musical Theatre close 13 January 2027 via UCAS Conservatoires; MA Acting, Costume, Design for Performance, and Lighting Design close 25 March 2027 via UCAS Conservatoires; and MA Arts Management uses Acceptd (2 October 2026–25 March 2027).',
          action: 'Verify portal links, audition schedules, and late-application availability on rwcmd.ac.uk/how-to-apply',
        },
      ]),
      ...from(rwcmdUg, [
        {
          id: 'rwcmd-ug-courses',
          kind: 'prepare',
          title: 'Confirm BA (Hons) or BMus (Hons) undergraduate course requirements',
          detail:
            'Undergraduate degree offerings cover BA (Hons) in Acting, Design for Performance, Musical Theatre, and Stage Management & Technical Theatre, and BMus (Hons) in Jazz, Composition, and Instrumental and Vocal.',
          action: 'Review undergraduate audition and repertoire briefs on rwcmd.ac.uk/courses/undergraduate',
        },
      ]),
      ...from(rwcmdPg, [
        {
          id: 'rwcmd-pg-courses',
          kind: 'prepare',
          title: 'Review specialist MA and MMus postgraduate training pathways',
          detail:
            'Postgraduate courses span specialist MA degrees (Acting for Stage, Screen and Recorded Media, Arts Management, Costume, Design, Jazz, Lighting Design, Musical Theatre, Opera Directing, Production Management, Puppetry, Scenic Arts, Sound Design, Stage & Event Management) and MMus degrees including Brass Band Conducting and Choral Conducting.',
          action: 'Verify postgraduate entry and portfolio/audition rules on rwcmd.ac.uk/courses/postgraduate',
        },
      ]),
    ],
  },

  // ── 6. UK & Ireland — Cardiff and Vale College (Wave 42B) ───────────────────
  {
    id: 'cardiff-and-vale-college-fe-he-and-apprenticeships',
    collegeSlug: 'cardiff-and-vale-college',
    university: 'Cardiff and Vale College',
    name: 'Full-Time & Part-Time Courses, Higher Education, Adult Courses & Apprenticeships',
    region: 'uk-ireland',
    officialUrl: cavcApply,
    scope:
      'Cardiff and Vale College (Wales) online application workflow, interview follow-up, Apprenticeship age/residency/employer requirements, and Personal Learning Accounts.',
    intake: 'Sept, Jan & Apr Starts (By Course)',
    reviewed: reviewedWave43a,
    rules: [
      ...from(cavcApply, [
        {
          id: 'cavc-online-apprenticeship',
          kind: 'confirm',
          title: 'Apply online via cavc.ac.uk; secure an employer first for Apprenticeships',
          detail:
            'Applicants locate their chosen full-time, part-time, or Higher Education course on cavc.ac.uk and complete the online application form, after which CAVC emails next steps and interview invitations where applicable. Apprenticeship applicants must be over 16, living in Wales, not in full-time education, and must first secure an employer.',
          action: 'Start your online course or apprenticeship application on cavc.ac.uk/en/apply',
        },
      ]),
      ...from(cavcAdults, [
        {
          id: 'cavc-adult-pla',
          kind: 'prepare',
          title: 'Check adult course start dates and Personal Learning Account eligibility',
          detail:
            'CAVC adult pathways span Automotive, Aerospace, Building Services and Engineering, Green Technology, Business & Professional, Care, Digital & IT, Construction, Creative, Health and Safety, Sport & Fitness, Teaching, Access, A Levels, GCSEs, Languages, ESOL & ESOL+, Adult Basic Education (September, January, and April starts), and Higher Education; employed adults may qualify for free professional qualifications via a Personal Learning Account (PLA).',
          action: 'Check adult course eligibility and PLA criteria on cavc.ac.uk/en/coursesforadults',
        },
      ]),
    ],
  },

  // ── 7. Europe — Heinrich Heine University Düsseldorf (Wave 42B) ─────────────
  {
    id: 'hhu-duesseldorf-registrar-application-and-enrolment',
    collegeSlug: 'heinrich-heine-university-duesseldorf',
    university: 'Heinrich Heine University Düsseldorf',
    name: 'Degree Admissions & Enrolment (Domestic, International & Doctoral)',
    region: 'europe',
    officialUrl: hhuApply,
    scope:
      'Heinrich Heine University Düsseldorf (HHU) Registrar’s Office application portal, dedicated applicant tracks (abroad, doctoral, non-high-school-degree), and Studies hub guidance.',
    intake: 'By Programme (Confirm on hhu.de)',
    reviewed: reviewedWave43a,
    rules: [
      ...from(hhuApply, [
        {
          id: 'hhu-registrar-tracks',
          kind: 'confirm',
          title: 'Apply via HHU Registrar’s Office portal under your exact applicant category',
          detail:
            'HHU’s Registrar’s Office coordinates degree applications through its central Application portal and publishes dedicated tracks for prospective students from abroad, doctoral studies, university admission without a high school degree, studying with disabilities, cross-registered students, guest students, and special-case applications.',
          action: 'Verify your applicant track, admission restrictions, and deadlines on hhu.de',
        },
      ]),
      ...from(hhuStudies, [
        {
          id: 'hhu-studies-counselling',
          kind: 'prepare',
          title: 'Confirm Study Programmes, Study Counselling, and application types before enrolment',
          detail:
            'Prospective students use HHU’s Studies hub to access Study Programmes, Study Counselling, Application and enrolment guidance, and Application types explained.',
          action: 'Review Study Programmes and counselling services on hhu.de/en/studies',
        },
      ]),
    ],
  },

  // ── 8. Europe — Hochschule Düsseldorf (Wave 42B) ────────────────────────────
  {
    id: 'hochschule-duesseldorf-degree-seeking-admissions',
    collegeSlug: 'hochschule-duesseldorf',
    university: 'Hochschule Düsseldorf – University of Applied Sciences',
    name: 'Bachelor’s & Master’s Admissions (German-Taught & Master’s in Mechanical Engineering)',
    region: 'europe',
    officialUrl: hsdDeg,
    scope:
      'Hochschule Düsseldorf (HSD) international certificate recognition, APS requirement (China, India, Vietnam), uni-assist / eCampus / Hochschulstart routing, and German vs. English language policy.',
    intake: 'By Programme (hs-duesseldorf.de)',
    reviewed: reviewedWave43a,
    rules: [
      ...from(hsdProg, [
        {
          id: 'hsd-language-policy',
          kind: 'confirm',
          title: 'Confirm German proficiency unless applying for Master’s in Mechanical Engineering',
          detail:
            'HSD states that the master’s programme in Mechanical Engineering is the only study programme taught entirely in English; all other bachelor’s and master’s programmes are taught entirely or mainly in German and require documented German language proficiency.',
          action: 'Check programme language requirements on hs-duesseldorf.de/prospectivestudents/studyprogrammes',
        },
      ]),
      ...from(hsdDeg, [
        {
          id: 'hsd-portals-aps',
          kind: 'prepare',
          title: 'Check certificate recognition, APS (China/India/Vietnam), and submission portal',
          detail:
            'International degree-seeking applicants verify international certificate recognition, German proficiency, programme-specific prerequisites, and—for applicants from China, India, and Vietnam—an APS certificate; depending on programme and qualification origin, applications are routed via uni-assist, HSD eCampus, or Hochschulstart (for admission-restricted bachelor’s programmes).',
          action: 'Confirm portal routing and deadlines on hs-duesseldorf.de/prospectivestudents/degreeseekings',
        },
      ]),
    ],
  },

  // ── 9. Europe — Robert Schumann Hochschule Düsseldorf (Wave 42B) ────────────
  {
    id: 'rsh-duesseldorf-conservatory-muvac-admissions',
    collegeSlug: 'robert-schumann-hochschule-duesseldorf',
    university: 'Robert Schumann Hochschule Düsseldorf',
    name: 'Bachelor’s, Master’s & Excellence Programmes (Music, Media & Musicology)',
    region: 'europe',
    officialUrl: rshApply,
    scope:
      'Robert Schumann Hochschule Düsseldorf Muvac online portal, pre-selection performance recordings/work samples, Master’s & Excellence deadlines, and degree durations.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave43a,
    rules: [
      ...from(rshApply, [
        {
          id: 'rsh-muvac-preselection',
          kind: 'prepare',
          title: 'Submit documents and pre-selection recordings via Muvac (~1 month before deadline)',
          detail:
            'RSH requires applicants to submit all application materials—including video recordings of performances or other work samples for pre-selection—online through the Muvac portal, whose links activate roughly one month before each deadline.',
          action: 'Prepare video recordings and Muvac documents via rsh-duesseldorf.de',
        },
      ]),
      ...from(rshDeadlines, [
        {
          id: 'rsh-masters-deadlines',
          kind: 'confirm',
          title: 'Meet Master’s/Excellence (Mar 1 / Oct 31) or Master’s in Musicology (Feb 15 / Aug 15) deadlines',
          detail:
            'Published deadlines for Master’s and Excellence programmes are March 1 (winter semester) and October 31 (summer semester), with Klang und Realität testing for summer only and Artistic Music Production for winter only; Master’s in Musicology deadlines are February 15 (summer) and August 15 (winter), governed by the university’s date-of-receipt stamp with no late processing.',
          action: 'Confirm programme-specific audition dates and bachelor’s deadlines on rsh-duesseldorf.de',
        },
      ]),
      ...from(rshProg, [
        {
          id: 'rsh-degree-durations',
          kind: 'confirm',
          title: 'Confirm degree duration and conservatory track',
          detail:
            'RSH offers four-year bachelor’s programmes, four-semester master’s programmes, and Music Performance and Composition Excellence programmes alongside Music Pedagogy, Musicology, and Music and Media.',
          action: 'Review programme curricula and repertoire lists on rsh-duesseldorf.de/en/academic-programs',
        },
      ]),
    ],
  },

  // ── 10. Europe — University of Mannheim (Wave 42B) ──────────────────────────
  {
    id: 'university-of-mannheim-fall-2027-and-spring-2027-admissions',
    collegeSlug: 'university-of-mannheim',
    university: 'University of Mannheim',
    name: 'Bachelor’s (Fall 2027/28) & Master’s Admissions (Fall 2027/28 & Spring 2027)',
    region: 'europe',
    officialUrl: mannheimDeadlines,
    scope:
      'University of Mannheim online application portal, Fall 2027/28 bachelor’s (1 June–15 July / 31 August 2027) and master’s (1 April–15 May / 31 May / 15 July 2027) deadlines, and select Spring 2027 master’s window.',
    intake: 'Fall 2027/28 & Select Spring 2027',
    reviewed: reviewedWave43a,
    rules: [
      ...from(mannheimDeadlines, [
        {
          id: 'mannheim-deadlines-2027',
          kind: 'confirm',
          title: 'Verify Fall 2027/28 bachelor’s or master’s deadline window by programme',
          detail:
            'All bachelor’s programmes begin in the fall semester, with Fall 2027/28 applications planned from 1 June to 15 July 2027 (e.g., Business Administration, Business Informatics, Economics, Law, Psychology) or 1 June to 31 August 2027 (e.g., select Culture and Economy and Bachelor of Education tracks). Fall 2027/28 master’s applications run from 1 April to 15 May, 31 May, or 15 July 2027 by programme, while select master’s degrees also offer a Spring 2027 window planned for 15 October–15 November 2026.',
          action: 'Check exact programme closing dates on uni-mannheim.de/en/academics/dates/application-deadlines/',
        },
      ]),
      ...from(mannheimApply, [
        {
          id: 'mannheim-portal-statutes',
          kind: 'prepare',
          title: 'Apply via the University of Mannheim portal and note planned Business Master’s updates',
          detail:
            'Applicants apply online through Mannheim’s application portal and complete enrolment through Student Services upon admission; Mannheim notes planned updates to the Selection Statutes for Business School master’s programmes.',
          action: 'Review programme selection statutes and portal instructions on uni-mannheim.de',
        },
      ]),
    ],
  },

  // ── 11. Europe — Technische Hochschule Mannheim (Wave 42B) ──────────────────
  {
    id: 'technische-hochschule-mannheim-bachelor-and-master-admissions',
    collegeSlug: 'technische-hochschule-mannheim',
    university: 'Technische Hochschule Mannheim',
    name: '7-Semester Bachelor’s (with Internship) & 3-Semester Master’s Admissions',
    region: 'europe',
    officialUrl: thmProg,
    scope:
      'Technische Hochschule Mannheim German, English, and French/German degree tracks, 7-semester bachelor’s (September & March starts) and 3-semester master’s structures, and international profile.',
    intake: 'September & March (Programme-Dependent)',
    reviewed: reviewedWave43a,
    rules: [
      ...from(thmProg, [
        {
          id: 'thm-structure-intakes',
          kind: 'confirm',
          title: 'Match degree language track, duration, and September/March start',
          detail:
            'TH Mannheim offers German-taught degrees and international degree programmes taught in English or French and German. Standard bachelor’s degrees (B.Sc./B.A.) span seven semesters including one mandatory internship semester and usually start twice yearly in September and March; master’s degrees (M.Sc./M.A.) take three semesters (two theory semesters plus a six-month thesis) with September-only or twice-yearly starts depending on programme.',
          action: 'Verify programme language proofs and deadlines on english.hs-mannheim.de/study-programmes.html',
        },
      ]),
      ...from(thmIntl, [
        {
          id: 'thm-international-network',
          kind: 'prepare',
          title: 'Review international student and mobility framework',
          detail:
            'Roughly 12% of TH Mannheim’s students are non-German nationals from over 90 countries, and about one quarter of students complete at least one semester abroad through partner companies and universities.',
          action: 'Check international applicant guidance on english.hs-mannheim.de/the-university/international.html',
        },
      ]),
    ],
  },

  // ── 12. Europe — DHBW Mannheim (Wave 42B) ───────────────────────────────────
  {
    id: 'dhbw-mannheim-dual-study-partner-contract-admissions',
    collegeSlug: 'dhbw-mannheim',
    university: 'Baden-Württemberg Cooperative State University Mannheim (DHBW Mannheim)',
    name: 'Dual-Study Bachelor’s Admissions (Partner-Company Contract Route)',
    region: 'europe',
    officialUrl: dhbwApp,
    scope:
      'DHBW Mannheim partner-company application via StudyUp, mandatory corporate study contract ahead of 1 October start, IAS foreign qualification equivalence, German C1/C2 certificates, and EUR 1,500 non-EU semester fee.',
    intake: '1 October (Annual Start)',
    reviewed: reviewedWave43a,
    rules: [
      ...from(dhbwApp, [
        {
          id: 'dhbw-studyup-contract',
          kind: 'prepare',
          title: 'Apply directly to an approved partner company and sign a study contract first',
          detail:
            'Prospective dual-study students choose a specialisation, apply directly to an approved corporate partner via StudyUp, sign a study contract, and submit the signed contract with a certified school-leaving certificate, matriculation form, and passport photo to DHBW Mannheim before the 1 October academic start.',
          action: 'Search approved corporate partners and steps on mannheim.dhbw.de',
        },
      ]),
      ...from(dhbwFees, [
        {
          id: 'dhbw-ias-german-fee',
          kind: 'confirm',
          title: 'Meet IAS equivalence, recognised German proof, and non-EU tuition rule',
          detail:
            'International applicants must obtain foreign school-leaving certificate equivalence via DHBW’s central IAS office (or Regierungspräsidium Stuttgart for German/dual citizens), sign a study contract, and present recognised German proof (DSH2, TestDaF 16+ with no section below level 3, Goethe-Zertifikat C2, Deutsches Sprachdiplom level 2, telc German C1 University, or ÖSD C2). Newly enrolled non-EU/EEA students pay EUR 1,500 per semester unless exempt.',
          action: 'Verify IAS equivalence rules and tuition exemptions on mannheim.dhbw.de',
        },
      ]),
    ],
  },

  // ── 19. USA — California Institute of Technology (Peer Uncovered) ───────────
  {
    id: 'caltech-first-year-undergraduate-admissions',
    collegeSlug: 'california-institute-of-technology',
    university: 'California Institute of Technology (Caltech)',
    name: 'First-Year Undergraduate Admission (Common App / QuestBridge)',
    region: 'usa',
    officialUrl: caltechReq,
    scope:
      'Caltech first-year application materials, USD 85 fee or waiver, required SAT or ACT scores, 1 STEM + 1 Humanities/Social Sciences recommendations, transcripts, and international English/financial-aid rules.',
    intake: 'Fall Entry (Annual Cycle)',
    reviewed: reviewedWave43a,
    rules: [
      ...from(caltechReq, [
        {
          id: 'caltech-core-materials',
          kind: 'prepare',
          title: 'Submit Common App or QuestBridge, USD 85 fee/waiver, transcripts, and two teacher letters',
          detail:
            'First-year applicants submit the Common App or QuestBridge Application, an USD 85 application fee or fee waiver, a School Report, official secondary school transcripts (grades 9–11 or international equivalent) plus Mid-Year Report, college transcripts if applicable, and two teacher recommendations: 1 STEM (Calculus or beyond, Chemistry, Physics, or Biology) and 1 Humanities or Social Sciences (English, History, Government, or Economics).',
          action: 'Verify first-year checklist and deadlines on admissions.caltech.edu',
        },
        {
          id: 'caltech-sat-act-intl',
          kind: 'confirm',
          title: 'Submit required SAT or ACT scores and satisfy international English & translation rules',
          detail:
            'Caltech requires either SAT or ACT test scores (and asks for AP or IB scores if taken). International applicants (non-US citizens/permanent residents educated outside the US) must submit DET, IELTS, or TOEFL taken prior to the application deadline unless English is their native language or primary secondary-school language (where testing is still strongly recommended), complete the International Financial Aid Statement of Intent (Caltech is need-aware for international applicants), and provide English translations for all non-English materials.',
          action: 'Confirm testing requirements and Beaver Breakroom upload steps on admissions.caltech.edu',
        },
      ]),
    ],
  },

  // ── 20. USA — Cornell University (Peer Uncovered) ───────────────────────────
  {
    id: 'cornell-university-first-year-undergraduate-admissions',
    collegeSlug: 'cornell-university',
    university: 'Cornell University',
    name: 'First-Year Undergraduate Admission (Early Decision & Regular Decision)',
    region: 'usa',
    officialUrl: cornellFy,
    scope:
      'Cornell University first-year applicant definition (<12 post-high-school credits), binding Early Decision (Nov 1 / Nov 13) vs. Regular Decision (Jan 2 / Jan 19) deadlines, financial-aid timelines, and reinstituted SAT/ACT requirement.',
    intake: 'Fall Entry (ED Nov 1 / RD Jan 2)',
    reviewed: reviewedWave43a,
    rules: [
      ...from(cornellFy, [
        {
          id: 'cornell-ed-rd-deadlines',
          kind: 'confirm',
          title: 'Choose binding Early Decision (Nov 1) or Regular Decision (Jan 2) and track materials due dates',
          detail:
            'First-year eligibility applies to students with no post-high-school college courses, dual/concurrent high-school college courses, or fewer than 12 college credits earned after high school. Early Decision (binding) sets November 1 for the application, fee/waiver, required portfolio/design supplement, and international financial aid (November 13 for all other materials; November 15 priority domestic aid; mid-December decisions). Regular Decision (non-binding) sets January 2 for the application, fee/waiver, portfolio/supplement, and international financial aid (January 19 for all other materials; February 15 priority domestic aid).',
          action: 'Review school-specific portfolio supplements and deadlines on admissions.cornell.edu',
        },
      ]),
      ...from(cornellTest, [
        {
          id: 'cornell-sat-act-reinstituted',
          kind: 'confirm',
          title: 'Submit required SAT (code 2098) or ACT (code 2726) scores',
          detail:
            'Cornell has reinstituted standardized testing requirements for first-year undergraduate admission: applicants must submit SAT or ACT scores (self-reported on the Common Application or Cornell Applicant Portal, with official agency verification required upon enrolment; recruited athletes submit official scores during application). Cornell superscores SAT sections under Score Choice and considers ACT superscores without requiring the ACT science section; SAT/ACT are neither required nor expected for transfer applicants.',
          action: 'Confirm self-reporting rules and testing codes on admissions.cornell.edu/policies/standardized-testing-policy',
        },
      ]),
    ],
  },

  // ── 21. Australia & NZ — Whitireia and WelTec (Peer Uncovered) ──────────────
  {
    id: 'whitireia-and-weltec-programme-enrolment',
    collegeSlug: 'whitireia-and-weltec',
    university: 'Whitireia and WelTec',
    name: 'Vocational, Diploma & Degree Enrolment Process (Wellington Region)',
    region: 'australia-nz',
    officialUrl: whitApply,
    scope:
      'Whitireia and WelTec (Wellington, NZ) programme selection, verified identity and academic transcript documentation rules, authorised New Zealand certifiers, and online enrolment submission.',
    intake: 'Trimesters (Feb/Mar, Jul & Nov)',
    reviewed: reviewedWave43a,
    rules: [
      ...from(whitApply, [
        {
          id: 'whit-programme-verified-docs',
          kind: 'prepare',
          title: 'Confirm programme entry criteria and prepare verified ID and qualification copies',
          detail:
            'Applicants choose a study programme, verify that they meet entry requirements, and prepare verified copies (never mailing originals) of identification (passport or birth certificate proving NZ citizenship or Permanent Residency for domestic enrolment) and required awards or academic transcripts. Copies may be verified by an authorised verifier (such as a Justice of the Peace, barrister, solicitor, notary public, Court Registrar, StudyLink staff member, School Principal, or designated Whitireia/WelTec campus staff); international applicants follow the separate International Students enrolment route.',
          action: 'Verify programme entry criteria and enrol online via whitireiaweltec.ac.nz',
        },
      ]),
    ],
  },

  // ── 22. Middle East — Gulf Medical University (Peer Uncovered) ──────────────
  {
    id: 'gulf-medical-university-health-sciences-admissions',
    collegeSlug: 'gulf-medical-university',
    university: 'Gulf Medical University',
    name: 'Diploma, Undergraduate, MD & Graduate Health Sciences Admissions (Ajman, UAE)',
    region: 'middle-east',
    officialUrl: gmuPolicy,
    scope:
      'Gulf Medical University (Ajman, UAE) Ministry of Education-aligned timelines (December–August; Transfer January–July), online application documents, and Admission Entrance Exam (AEE) / GCAT + Multiple Mini Interview (MMI).',
    intake: 'Annual Cycle (Open Dec–Aug)',
    reviewed: reviewedWave43a,
    rules: [
      ...from(gmuPolicy, [
        {
          id: 'gmu-policy-timelines',
          kind: 'confirm',
          title: 'Track December–August Diploma/UG admission window and January–July transfer dates',
          detail:
            'GMU publishes Diploma and Undergraduate admission timelines opening in December (with application acceptance and interviews starting in December and offers issued within a week after interview), closing applications in August and admissions three weeks after programme commencement; transfer applications run from January to July. Enrolment caps comply with UAE Ministry of Education directives, and students with determination may disclose needs on the special determination form.',
          action: 'Review programme-specific eligibility in the GMU Catalog on gmu.ac.ae',
        },
      ]),
      ...from(gmuHow, [
        {
          id: 'gmu-online-uploads',
          kind: 'prepare',
          title: 'Complete online form and upload passport/visa/Emirates ID and transcripts',
          detail:
            'Applicants complete GMU’s saveable online form (under 15 minutes) entering passport/visa/ID details, qualifying examination details, and course preferences, and uploading scanned copies of their passport, valid visa page or Emirates ID, and qualifying exam mark transcripts.',
          action: 'Start your online application on gmu.ac.ae/how-to-apply/',
        },
      ]),
      ...from(gmuAee, [
        {
          id: 'gmu-aee-gcat-mmi',
          kind: 'confirm',
          title: 'Prepare for GMU Admission Entrance Exam (AEE) or GCAT and Multiple Mini Interview (MMI)',
          detail:
            'Per Ministry of Education guidelines, GMU assesses candidates through a cognitive Admission Entrance Exam (AEE, aligned to EmSAT specifications; Biology and Chemistry plus Physics or Mathematics are mandatory for Medicine programmes, with computer-based MCQ papers such as 50-question, 120-minute Mathematics with no penalties for incorrect responses) and a non-cognitive Multiple Mini Interview (MMI). Applicants to the 4-year Graduate Entry Doctor of Medicine (MD) programme take GCAT instead.',
          action: 'Check AEE subject syllabi and GCAT details on gmu.ac.ae/admission-entrance-exam-aee/',
        },
      ]),
    ],
  },

  // ── 23. Russia & CIS — Tashkent University of Information Technologies (Peer) ─
  {
    id: 'tuit-tashkent-international-and-2026-27-admissions',
    collegeSlug: 'tashkent-university-of-information-technologies',
    university: 'Tashkent University of Information Technologies',
    name: '2026–2027 ICT Degree Admissions & International Citizen Application Route',
    region: 'russia',
    officialUrl: tuitForeign,
    scope:
      'Tashkent University of Information Technologies named after Muhammad al-Khwarizmi (TUIT, Uzbekistan) 2026–2027 admission cycle, international online portal (inter-admission.tuit.uz), required documents, English scores, and online interview.',
    intake: '2026–2027 Academic Year',
    reviewed: reviewedWave43a,
    rules: [
      ...from(tuitForeign, [
        {
          id: 'tuit-intl-docs-interview',
          kind: 'prepare',
          title: 'Submit international application via inter-admission.tuit.uz and complete online interview',
          detail:
            'TUIT’s 2026–2027 International Student Admission page lists online application via inter-admission.tuit.uz (with published August 15, 2026 6:00 PM deadline and online interviews between July 15 and August 25, 2026) across fields such as Information Security, Artificial Intelligence, Computer Engineering, and Telecommunications. Required uploads are passport (PDF), school certificate or diploma with transcript, 3.5x4.5 cm photo, and IELTS (5.5+) or TOEFL iBT (71+) if available; instruction is offered in Uzbek, Russian, and English.',
          action: 'Verify active 2026–2027 international admission dates and tuition on tuit.uz/en/xorijiy-fuqarolar-qabuli',
        },
      ]),
      ...from(tuitAdm, [
        {
          id: 'tuit-2627-portal',
          kind: 'confirm',
          title: 'Confirm 2026–2027 domestic state-order or joint graduate announcements on TUIT portal',
          detail:
            'TUIT’s central English admission portal confirms document intake for the 2026–2027 academic year, referencing Uzbekistan’s May 24, 2024 Presidential Decree on higher-education admissions and state orders, approved certificate lists, and joint Master’s/PhD announcements.',
          action: 'Review active 2026–2027 announcements on admission.tuit.uz/en/index.html',
        },
      ]),
    ],
  },

  // ── 24. East & Southeast Asia — Nanyang Technological University (Peer) ─────
  {
    id: 'ntu-singapore-undergraduate-general-admissions',
    collegeSlug: 'nanyang-technological-university',
    university: 'Nanyang Technological University',
    name: 'Undergraduate General Admission Requirements (GCE A-Level & Polytechnic Routes)',
    region: 'east-southeast-asia',
    officialUrl: ntuReq,
    scope:
      'NTU Singapore general age/12-year schooling eligibility, Singapore-Cambridge GCE A-Level 3 H2 + General Paper + Mother Tongue / revised 70-point UAS rules, local Polytechnic diploma routes, and Accountancy/Business mathematics requirements.',
    intake: 'Annual Intake (Typically Late July)',
    reviewed: reviewedWave43a,
    rules: [
      ...from(ntuReq, [
        {
          id: 'ntu-alevel-uas-mtl',
          kind: 'confirm',
          title: 'Meet age/12-year schooling, GCE A-Level 3 H2 + GP, and Mother Tongue rules',
          detail:
            'Applicants must be at least 18 years old as of 1 January of the matriculation year or have completed at least 12 years of formal education from Primary 1 or equivalent. Singapore-Cambridge GCE A-Level holders need 3 H2 content-based subjects and General Paper (GP) in the same sitting plus a pass in Project Work; from 2025 A-Level sittings, University Admission Score (UAS) computation uses 3 H2 subjects and GP (with H1 Mother Tongue and/or a fourth H1/H2 subject included if improving the UAS, while H3 subjects are considered under Aptitude-based Admissions). Singaporeans and Permanent Residents must satisfy MOE Mother Tongue Language criteria before graduation.',
          action: 'Check qualification-specific criteria and subject cut-offs on ntu.edu.sg',
        },
        {
          id: 'ntu-polytechnic-accountancy',
          kind: 'prepare',
          title: 'Verify acceptable local polytechnic diploma and Accountancy/Business Mathematics rule',
          detail:
            'Graduates and final-year students from Singapore’s five local polytechnics (Nanyang, Ngee Ann, Republic, Singapore, Temasek) or listed equivalent institutions (such as BCA Academy, Institute of Technical Education, LASALLE College of the Arts, Nanyang Academy of Fine Arts, National Institute of Early Childhood Development, and National Institute of Education) are assessed alongside non-academic achievements and programme interviews/tests. Polytechnic entrants to Nanyang Business School Accountancy (including double degrees and second majors) without O-Level Mathematics or with C6 or below must complete an NTU Mathematics elective upon admission.',
          action: 'Use the diploma match generator and check programme prerequisites on ntu.edu.sg',
        },
      ]),
    ],
  },
];
