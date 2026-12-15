// Wave 16A expansion — reviewed programme eligibility profiles for all 16 Wave 15B institutions
// plus The University of Queensland (Australia & NZ) and Heriot-Watt University Dubai (Middle East)
// for 9/9 peer-destination parity (18 routes total).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-13.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave16a = '2026-12-13';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const ycUc = 'https://www.yorkcollege.ac.uk/university-centre';
const ycApply = 'https://www.yorkcollege.ac.uk/apply';
const ycIntl = 'https://www.yorkcollege.ac.uk/international';
const abcHe = 'https://www.askham-bryan.ac.uk/higher-education-landing/';
const abcApply = 'https://www.askham-bryan.ac.uk/apply/';
const viaProg = 'https://en.via.dk/programmes';
const viaCampuses = 'https://en.via.dk/study-environment/campuses';
const dmjxExch = 'https://www.dmjx.dk/international/studies-english/exchange-study-abroad-programs';
const dmjxDen = 'https://www.dmjx.dk/international/coming-denmark';
const hkaBa = 'https://www.h-ka.de/en/discover/application/applying-for-bachelor/application';
const hkaMa = 'https://www.h-ka.de/en/discover/application/applying-for-master/application';
const hkaFin = 'https://www.h-ka.de/en/study/guidance-counseling/financing';
const phkUni = 'https://www.ph-karlsruhe.de/en/university';
const phkStudy = 'https://www.ph-karlsruhe.de/en/study';
const crcAdm = 'https://www.crc-lennox.qc.ca/admission/';
const crcHow = 'https://www.crc-lennox.qc.ca/how-to-apply/';
const csReg = 'https://cegepsherbrooke.qc.ca/admission-secteur-regulier/';
const csForm = 'https://cegepsherbrooke.qc.ca/formations/';
const ohsuMd = 'https://www.ohsu.edu/school-of-medicine/md-program/admissions';
const ohsuAdm = 'https://www.ohsu.edu/education/academics-and-admissions';
const pccEnroll = 'https://www.pcc.edu/enroll/';
const pccIntl = 'https://www.pcc.edu/international-students/';
const hyogoAdm = 'https://www.u-hyogo.ac.jp/english/admissions/index.html';
const hyogoAcad = 'https://www.u-hyogo.ac.jp/english/academics/';
const kcufsUg = 'https://www.kobe-cufs.ac.jp/english/academic_programs/undergraduate/index.html';
const kcufsFees = 'https://www.kobe-cufs.ac.jp/english/campuslife/tuition_and_other_fees.html';
const samgtuEdu = 'https://samgtu.ru/sveden/education';
const samgtuCommon = 'https://samgtu.ru/sveden/common';
const sseuEdu = 'https://www.sseu.ru/sveden/education/';
const sseuCommon = 'https://www.sseu.ru/sveden/common/';
const ditAdm = 'https://www.dituniversity.edu.in/admissions/admission-procedure';
const geuOver = 'https://geu.ac.in/admissions/admissions-overview';
const geuGecet = 'https://geu.ac.in/admissions/gecet';
const uqReqs = 'https://study.uq.edu.au/admissions/undergraduate/review-entry-requirements';
const uqEng = 'https://study.uq.edu.au/study-options/programs/bachelor-engineering-honours-2455';
const hwApply = 'https://www.hw.ac.uk/dubai/study/apply';
const hwIntl = 'https://www.hw.ac.uk/dubai/study/apply/international-entry-requirements';
const hwEng = 'https://www.hw.ac.uk/dubai/study/apply/english-language-requirements';
const hwDates = 'https://www.hw.ac.uk/dubai/study/apply/entry-dates';

export const WAVE16A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. UK & Ireland — York College & University Centre (York, England) ────
  {
    id: 'york-college-university-centre-higher-education',
    collegeSlug: 'york-college-university-centre',
    university: 'York College & University Centre',
    name: 'University Centre Degrees, Foundation Degrees & HNC/HNDs (York)',
    region: 'uk-ireland',
    officialUrl: ycUc,
    scope: 'Higher-education Foundation Degrees, Bachelor’s degrees, BA honours extensions, HNC/HNDs, higher apprenticeships and professional awards at York College & University Centre.',
    intake: 'September 2027 (UK/Home HE)',
    reviewed: reviewedWave16a,
    rules: [
      ...from(ycApply, [
        {
          id: 'university-centre-course-application-route',
          kind: 'confirm',
          title: 'University Centre course entry and application pathway',
          detail: 'York College & University Centre publishes full-time and part-time higher-education courses across York School of Art, Institute of Technology, Business, Construction, Early Years & Education, and Engineering & Science.',
          action: 'Check course-specific qualification requirements and filing steps on yorkcollege.ac.uk/apply',
        },
      ]),
      ...from(ycIntl, [
        {
          id: 'international-he-sponsorship-exclusion',
          kind: 'confirm',
          title: 'No Student-visa sponsorship for international higher education',
          detail: 'York College states explicitly that it cannot sponsor international students for higher education courses; its international programme covers Level 3 study for ages 16–18 (turning 16 by 1 June) for September entry only, with no scholarships.',
          action: 'Confirm your UK right-to-study status on yorkcollege.ac.uk/international before applying for an HE course',
        },
      ]),
    ],
  },

  // ── 2. UK & Ireland — Askham Bryan College (York, England) ────────────────
  {
    id: 'askham-bryan-college-ucab-undergraduate',
    collegeSlug: 'askham-bryan-college',
    university: 'Askham Bryan College',
    name: 'University Centre Askham Bryan (UCAB) Land-Based Undergraduate Degrees',
    region: 'uk-ireland',
    officialUrl: abcHe,
    scope: 'Specialist land-based higher education (FdSc, BSc, HNC/HND and top-year pathways) across Animal Science, Agriculture, Equine, Adventure Sport, and Veterinary Nursing at York and Gateshead.',
    intake: 'September 2027 (UCAS)',
    reviewed: reviewedWave16a,
    rules: [
      ...from(abcApply, [
        {
          id: 'ucas-filing-for-ucab-degrees',
          kind: 'prepare',
          title: 'UCAS application for University Centre Askham Bryan degrees',
          detail: 'Full-time undergraduate higher-education courses at University Centre Askham Bryan (UCAB) are applied for through UCAS, with course-level entry criteria listed per programme.',
          action: 'Review your chosen degree’s UCAS code and qualification requirements on askham-bryan.ac.uk/apply/',
        },
      ]),
      ...from(abcHe, [
        {
          id: 'land-based-subject-and-campus-check',
          kind: 'confirm',
          title: 'Campus location and practical estate placement readiness',
          detail: 'UCAB delivers land-based degrees at its York campus (YO23 3FR, 6 miles west of York) and specialist veterinary nursing provision at Gateshead, with hands-on work across its Wildlife Park, Farming Estate, Equestrian Centre and Veterinary Nursing Suite.',
          action: 'Verify campus location and clinical/practical requirements on askham-bryan.ac.uk/higher-education-landing/',
        },
      ]),
    ],
  },

  // ── 3. Europe — VIA University College (Aarhus, Denmark) ──────────────────
  {
    id: 'via-university-college-aarhus-english-bachelors',
    collegeSlug: 'via-university-college',
    university: 'VIA University College',
    name: 'English-Taught Professional Bachelor’s Programmes (Aarhus C & Aarhus N)',
    region: 'europe',
    officialUrl: viaProg,
    scope: 'Nine English-taught professional bachelor’s degrees (typically 3 years and 5 months including mandatory internships) at Denmark’s largest university college across Central Denmark, including Campus Aarhus C and Campus Aarhus N.',
    intake: 'Autumn 2027 / Spring 2028',
    reviewed: reviewedWave16a,
    rules: [
      ...from(viaProg, [
        {
          id: 'upper-secondary-diploma-and-english-proof',
          kind: 'confirm',
          title: 'Qualifying upper-secondary diploma, subject bars and English proficiency',
          detail: 'VIA University College’s 9 English-taught professional bachelor’s programmes require a qualifying upper-secondary diploma meeting Danish subject-level rules and approved English proficiency; graduation grants access to Master’s degree study.',
          action: 'Check your chosen degree’s admission requirements and Optagelse deadlines on en.via.dk/programmes',
        },
      ]),
      ...from(viaCampuses, [
        {
          id: 'campus-assignment-and-eu-non-eu-tuition-check',
          kind: 'confirm',
          title: 'Campus location across VIA’s 8 campuses and EU/EEA vs non-EU tuition rules',
          detail: 'VIA operates 8 campuses across Central Denmark (including Campus Aarhus C and Campus Aarhus N, alongside Horsens, Herning, Holstebro, Randers, Silkeborg and Viborg); verify which campus hosts your programme and check Danish SIRI permit and tuition rules if non-EU/EEA.',
          action: 'Confirm your programme campus on en.via.dk/study-environment/campuses and verify fee status with VIA Admissions',
        },
      ]),
    ],
  },

  // ── 4. Europe — Danish School of Media and Journalism (DMJX, Aarhus) ──────
  {
    id: 'dmjx-aarhus-english-exchange-and-erasmus-mundus',
    collegeSlug: 'danish-school-of-media-and-journalism',
    university: 'Danish School of Media and Journalism (DMJX)',
    name: 'English-Taught Exchange Semesters & Erasmus Mundus MA (Aarhus)',
    region: 'europe',
    officialUrl: dmjxExch,
    scope: 'English-taught international exchange semesters (60 incoming places per semester across Journalism, Photojournalism, Communication, and Visual Design) plus the two-year Erasmus Mundus MA in Journalism, Media and Globalisation.',
    intake: 'Fall (1 Apr) / Spring (1 Oct)',
    reviewed: reviewedWave16a,
    rules: [
      ...from(dmjxExch, [
        {
          id: 'exchange-nomination-and-deadline-check',
          kind: 'prepare',
          title: 'Partner nomination or application by 1 April (Fall) / 1 October (Spring)',
          detail: 'DMJX admits 60 incoming international exchange students per semester under Erasmus code DK ARHUS10 (OID E10082909), with published online application and document deadlines of 1 April for Fall semesters and 1 October for Spring semesters.',
          action: 'Verify exchange nomination rules or Erasmus Mundus MA criteria on dmjx.dk/international/studies-english/exchange-study-abroad-programs',
        },
      ]),
      ...from(dmjxDen, [
        {
          id: 'danish-residence-and-campus-housing-prep',
          kind: 'confirm',
          title: 'Aarhus campus arrival, Danish CPR/SIRI residence and English portfolio',
          detail: 'Incoming international students at DMJX’s Aarhus and Copenhagen campuses must plan for Danish residence-permit/EU registration formalities, housing, and programme-specific writing or visual-media samples.',
          action: 'Review arrival, housing and documentation steps on dmjx.dk/international/coming-denmark',
        },
      ]),
    ],
  },

  // ── 5. Europe — Karlsruhe University of Applied Sciences (HKA, Germany) ───
  {
    id: 'karlsruhe-university-of-applied-sciences-hka-degrees',
    collegeSlug: 'karlsruhe-university-of-applied-sciences',
    university: 'Karlsruhe University of Applied Sciences (HKA)',
    name: 'Bachelor’s & Master’s Degrees (German- & English-Taught, Karlsruhe)',
    region: 'europe',
    officialUrl: hkaBa,
    scope: 'Engineering, computing, architecture, media and management degrees across 6 faculties in Karlsruhe, including 1 English-taught Bachelor’s (Electrical Engineering & IT) and 3 English-taught Master’s programmes.',
    intake: 'Winter (15 Jul) / Summer',
    reviewed: reviewedWave16a,
    rules: [
      ...from(hkaBa, [
        {
          id: 'hka-open-vs-hochschulstart-restricted-bachelor-route',
          kind: 'confirm',
          title: 'Open-admission HKA portal vs Hochschulstart (DoSV) restricted Bachelor’s',
          detail: 'At HKA, open-admission Bachelor’s programmes (and Master’s degrees) apply directly through the HKA application portal without Hochschulstart, whereas admission-restricted Bachelor’s degrees require registration via Hochschulstart alongside the HKA portal; international secondary credentials require Studienkolleg Konstanz recognition.',
          action: 'Check whether your Bachelor’s degree is open-admission or Hochschulstart-restricted on h-ka.de/en/discover/application/applying-for-bachelor/application',
        },
      ]),
      ...from(hkaMa, [
        {
          id: 'master-degree-prerequisites-and-deadline',
          kind: 'confirm',
          title: 'Relevant Bachelor’s degree and Winter / Summer portal deadline',
          detail: 'Master’s applicants (including Geomatics, Sensor Systems Technology, and Tricontinental Master in Global Studies) submit a recognised Bachelor’s transcript, language proof and module details via the HKA portal by the published semester deadline (15 July for Winter entry).',
          action: 'Confirm programme-specific GPA, ECTS and language thresholds on h-ka.de/en/discover/application/applying-for-master/application',
        },
      ]),
      ...from(hkaFin, [
        {
          id: 'semester-contribution-and-baden-wuerttemberg-fees',
          kind: 'confirm',
          title: 'Semester contribution (€194.70) and Baden-Württemberg statutory fee check',
          detail: 'HKA’s financing page lists the semester contribution (€194.70: €108.70 student union, €70 administrative fee, €16 AStA), the €650/semester second-degree fee, and Baden-Württemberg non-EU tuition rules alongside DAAD STIBET funding.',
          action: 'Verify current Baden-Württemberg fee liability and exemptions on h-ka.de/en/study/guidance-counseling/financing',
        },
      ]),
    ],
  },

  // ── 6. Europe — Karlsruhe University of Education (PH Karlsruhe, Germany) ─
  {
    id: 'karlsruhe-university-of-education-ph-teacher-training',
    collegeSlug: 'karlsruhe-university-of-education',
    university: 'Karlsruhe University of Education (PH Karlsruhe)',
    name: 'Teacher-Education (Lehramt) & Educational Science Programmes',
    region: 'europe',
    officialUrl: phkStudy,
    scope: 'Educational-science and school teacher-training degrees across Faculty A (Arts and Humanities) and Faculty B (Natural and Social Sciences), including the joint Karlsruhe School of Education vocational teacher-training Master’s.',
    intake: 'Winter / Summer semester',
    reviewed: reviewedWave16a,
    rules: [
      ...from(phkStudy, [
        {
          id: 'german-hzb-and-teacher-training-orientation',
          kind: 'confirm',
          title: 'Recognised higher-education entrance qualification and German language proof',
          detail: 'PH Karlsruhe trains educators across Faculty A and Faculty B with full doctoral and habilitation rights; applicants need a recognised German Hochschulzugangsberechtigung (HZB) or equivalent plus required German language proficiency for German-taught Lehramt tracks.',
          action: 'Check your track’s entry criteria, aptitude checks and semester deadlines on ph-karlsruhe.de/en/study',
        },
      ]),
      ...from(phkUni, [
        {
          id: 'baden-wuerttemberg-public-university-status',
          kind: 'confirm',
          title: 'Baden-Württemberg statutory non-EU tuition and Lehramt state rules',
          detail: 'As a state university in Baden-Württemberg (~3,400–3,500 students), PH Karlsruhe follows state teacher-certification pathways and Baden-Württemberg tuition rules for non-EU/EEA degree seekers; verify exemptions before applying.',
          action: 'Verify university structure and state teacher-training guidance on ph-karlsruhe.de/en/university',
        },
      ]),
    ],
  },

  // ── 7. Canada — Champlain College Lennoxville (Sherbrooke, Quebec) ────────
  {
    id: 'champlain-college-lennoxville-sram-dec',
    collegeSlug: 'champlain-college-lennoxville',
    university: 'Champlain College Lennoxville',
    name: 'Pre-University & Technical DEC Programmes (English CEGEP, Sherbrooke)',
    region: 'canada',
    officialUrl: crcAdm,
    scope: 'Public English-language CEGEP sharing a university campus with Bishop’s University in Lennoxville, Sherbrooke — offering Pre-University DECs (incl. Science, CS & Math for Fall 2027) and Technical DECs (Business, CS Technology, Nursing, Special Education).',
    intake: 'Autumn 2027 (SRAM Rounds 1–3)',
    reviewed: reviewedWave16a,
    rules: [
      ...from(crcHow, [
        {
          id: 'sram-application-submission-check',
          kind: 'prepare',
          title: 'Centralised SRAM online application and supporting transcripts',
          detail: 'Applicants to Champlain College Lennoxville submit their admission file through Quebec’s Service régional d’admission du Montréal métropolitain (SRAM) portal by the published Round 1, 2 or 3 deadlines.',
          action: 'Follow the SRAM filing instructions and checklist on crc-lennox.qc.ca/how-to-apply/',
        },
      ]),
      ...from(crcAdm, [
        {
          id: 'secondary-diploma-prerequisites-and-law-14',
          kind: 'confirm',
          title: 'Quebec DES / Secondary 5 prerequisites and Quebec Law 14 English-CEGEP rules',
          detail: 'Admission is assessed on secondary-school credentials (Quebec DES or equivalent) and programme-specific math/science prerequisites, subject to Quebec’s Law 14 (May 2022) French-language and English-CEGEP certificate-of-eligibility provisions; international applicants also require a Quebec CAQ and Canadian study permit.',
          action: 'Verify prerequisite subjects and Law 14 status on crc-lennox.qc.ca/admission/',
        },
      ]),
    ],
  },

  // ── 8. Canada — Cégep de Sherbrooke (Sherbrooke, Quebec) ──────────────────
  {
    id: 'cegep-de-sherbrooke-sram-regular-sector',
    collegeSlug: 'cegep-de-sherbrooke',
    university: 'Cégep de Sherbrooke',
    name: 'Regular-Sector Pre-University DEC, Double DEC & Technical DEC (SRAM)',
    region: 'canada',
    officialUrl: csReg,
    scope: 'Public French-language CEGEP in Sherbrooke offering Pre-University DECs, Double DECs, Technical DECs (IT, Biomedical, Bioecology, Business, Industrial), Tremplin DEC, AEC and RAC pathways.',
    intake: 'Autumn 2027 (QC: Mar–May / Intl: 14 Mar)',
    reviewed: reviewedWave16a,
    rules: [
      ...from(csReg, [
        {
          id: 'sram-autumn-2027-three-round-deadlines',
          kind: 'prepare',
          title: 'SRAM deadlines: QC/Canada (1 Mar / 21 Apr / 26 May) vs International (14 Mar 2027)',
          detail: 'Cégep de Sherbrooke’s regular-sector Autumn 2027 SRAM cycle opens on 12 January 2027 for Quebec/Canada residents (Élèves du Québec) with Rounds 1–3 closing 1 March, 21 April and 26 May 2027 at 23:59, while international applicants outside Canada (Élèves de l’international, opened 15 March 2026) face a single Autumn 2027 cutoff of 14 March 2027.',
          action: 'Check your residency category and submit your SRAM application before your published cutoff on cegepsherbrooke.qc.ca/admission-secteur-regulier/',
        },
      ]),
      ...from(csForm, [
        {
          id: 'french-instruction-and-program-prerequisites',
          kind: 'confirm',
          title: 'French-language readiness and Secondary 4/5 mathematics or science prerequisites',
          detail: 'Regular-sector DECs at Cégep de Sherbrooke are delivered in French and enforce Quebec Secondary 4/5 course prerequisites (such as CST/TS/SN mathematics, chemistry or physics) depending on the chosen Pre-University or Technical DEC.',
          action: 'Confirm required secondary courses and French-proficiency expectations on cegepsherbrooke.qc.ca/formations/',
        },
      ]),
    ],
  },

  // ── 9. USA — Oregon Health & Science University (OHSU, Portland, OR) ──────
  {
    id: 'ohsu-portland-health-professions-and-md',
    collegeSlug: 'oregon-health-and-science-university',
    university: 'Oregon Health & Science University (OHSU)',
    name: 'School of Medicine (M.D.) & Health Professions Admissions (Portland)',
    region: 'usa',
    officialUrl: ohsuMd,
    scope: 'Oregon’s sole public academic health center across 5 schools (Medicine, Nursing, Dentistry, OHSU-PSU Public Health, OSU-OHSU Pharm.D., 55+ programs) in Portland, Oregon.',
    intake: 'School-managed (Oct–Feb cycles)',
    reviewed: reviewedWave16a,
    rules: [
      ...from(ohsuMd, [
        {
          id: 'ohsu-md-citizenship-daca-and-amcas-mcat',
          kind: 'confirm',
          title: 'M.D. U.S. citizen, permanent resident or DACA eligibility, AMCAS & MCAT',
          detail: 'OHSU’s School of Medicine M.D. admissions page specifies AMCAS filing, MCAT scores, and eligibility limited to U.S. citizens, U.S. permanent residents (green card holders), and applicants with DACA status (OHSU notes that its M.D./Ph.D. program currently does not accept DACA status; Dentistry/AADSAS, Nursing, Public Health and Pharmacy set distinct criteria).',
          action: 'Confirm M.D. eligibility, mission groups and AMCAS deadlines on ohsu.edu/school-of-medicine/md-program/admissions',
        },
      ]),
      ...from(ohsuAdm, [
        {
          id: 'school-level-centralised-portal-and-prerequisites',
          kind: 'prepare',
          title: 'School-specific application service (AMCAS, AADSAS, NursingCAS, SOPHAS, PharmCAS)',
          detail: 'Admissions at OHSU are decentralised across its five schools; many annual deadlines fall between October and February while selected graduate and certificate pathways operate rolling review.',
          action: 'Verify your specific school’s portal, prerequisite coursework and Tuition Promise scope on ohsu.edu/education/academics-and-admissions',
        },
      ]),
    ],
  },

  // ── 10. USA — Portland Community College (PCC, Portland, OR) ──────────────
  {
    id: 'portland-community-college-open-access-and-f1',
    collegeSlug: 'portland-community-college',
    university: 'Portland Community College',
    name: 'Associate Degrees, Transfer Pathways & F-1 International Admission',
    region: 'usa',
    officialUrl: pccEnroll,
    scope: 'Oregon’s largest post-secondary institution (50,000+ students across Cascade, Rock Creek, Southeast, and Sylvania campuses plus 10 centers) offering open-access associate degrees, career certificates, and university transfer tracks.',
    intake: 'Fall / Winter / Spring / Summer',
    reviewed: reviewedWave16a,
    rules: [
      ...from(pccEnroll, [
        {
          id: 'domestic-free-application-and-panther-placement',
          kind: 'prepare',
          title: 'Free PCC admission application, online orientation & Panther Portal placement',
          detail: 'Domestic degree- and certificate-seeking students follow PCC’s open-access enrollment sequence: free online application, online orientation, MyPCC setup, Panther Portal math/reading/writing placement, and course registration.',
          action: 'Complete the enrollment checklist and placement steps on pcc.edu/enroll/',
        },
      ]),
      ...from(pccIntl, [
        {
          id: 'oiss-f1-international-application-and-i20',
          kind: 'confirm',
          title: 'Separate OISS F-1 international deadlines, financial proof & English placement',
          detail: 'Prospective F-1 international students apply through PCC’s Office of International Student Services (OISS) rather than the domestic open-access flow, meeting separate term deadlines, financial-support documentation for Form I-20, and ESOL/English placement.',
          action: 'Check international term deadlines, I-20 rules and English requirements on pcc.edu/international-students/',
        },
      ]),
    ],
  },

  // ── 11. East & SE Asia — University of Hyogo (Kobe, Japan) ────────────────
  {
    id: 'university-of-hyogo-kobe-undergraduate-and-graduate',
    collegeSlug: 'university-of-hyogo',
    university: 'University of Hyogo',
    name: 'Undergraduate (6 Schools, incl. Global Business Course) & Graduate Admission',
    region: 'east-southeast-asia',
    officialUrl: hyogoAdm,
    scope: 'Prefectural public university headquartered in Nishi-ku, Kobe (9 campuses across Hyogo, 6 Undergraduate Schools, 9 Graduate Schools, 6,635 students in 2024).',
    intake: 'April / September (by track)',
    reviewed: reviewedWave16a,
    rules: [
      ...from(hyogoAdm, [
        {
          id: 'hyogo-undergraduate-or-english-gbc-track-check',
          kind: 'confirm',
          title: 'Japanese entrance exam / EJU vs English-taught Global Business Course track',
          detail: 'University of Hyogo publishes distinct admission guidelines for its Japanese-taught undergraduate schools, its English-taught Global Business Course (GBC), international student exams, and 9 Graduate Schools.',
          action: 'Verify the current academic-year application handbook and test schedule on u-hyogo.ac.jp/english/admissions/index.html',
        },
      ]),
      ...from(hyogoAcad, [
        {
          id: 'school-campus-assignment-across-hyogo',
          kind: 'confirm',
          title: 'Campus location across Hyogo’s 9 campuses (Kobe, Port Island, Himeji, Awaji)',
          detail: 'Faculties and research institutes are distributed across 9 campuses including Kobe Commerce, Port Island (Information Science / Applied Informatics), Himeji Engineering, and Awaji Landscape Planning.',
          action: 'Confirm which school and campus hosts your degree on u-hyogo.ac.jp/english/academics/',
        },
      ]),
    ],
  },

  // ── 12. East & SE Asia — Kobe City University of Foreign Studies (Japan) ──
  {
    id: 'kobe-city-university-of-foreign-studies-undergraduate',
    collegeSlug: 'kobe-city-university-of-foreign-studies',
    university: 'Kobe City University of Foreign Studies',
    name: 'Faculty of Foreign Studies Undergraduate Day & Evening Courses (Kobe)',
    region: 'east-southeast-asia',
    officialUrl: kcufsUg,
    scope: 'Municipal public foreign-studies university in Nishi-ku, Kobe (founded 1946; ~2,000 students) offering English Studies (Day & Evening), Russian Studies, Chinese Studies, Spanish Studies, and International Relations.',
    intake: 'April entry (Annual cycle)',
    reviewed: reviewedWave16a,
    rules: [
      ...from(kcufsUg, [
        {
          id: 'day-vs-evening-department-and-japanese-exam',
          kind: 'confirm',
          title: 'Day Course vs Evening Course selection and Japanese entrance examination',
          detail: 'KCUFS admits undergraduates into five Day Course departments (English, Russian, Chinese, Spanish, International Relations) and an English Studies Evening Course (Second Course), with screening conducted under Japanese public-university entrance guidelines.',
          action: 'Review department curricula and screening routes on kobe-cufs.ac.jp/english/academic_programs/undergraduate/index.html',
        },
      ]),
      ...from(kcufsFees, [
        {
          id: 'kobe-resident-vs-non-resident-entrance-fee-and-tuition',
          kind: 'confirm',
          title: 'Published municipal tuition (JPY 535,800 Day / JPY 267,900 Evening) & entrance fee',
          detail: 'Published annual tuition is JPY 535,800 (Day Course) or JPY 267,900 (Evening Course); the one-time entrance fee differentiates Kobe City residents/family (JPY 282,000 Day / JPY 141,000 Evening) from non-Kobe entrants (JPY 423,000 Day / JPY 211,500 Evening).',
          action: 'Verify current tuition, residency criteria and exemption rules on kobe-cufs.ac.jp/english/campuslife/tuition_and_other_fees.html',
        },
      ]),
    ],
  },

  // ── 13. Russia & CIS — Samara State Technical University (SamGTU) ─────────
  {
    id: 'samara-state-technical-university-samgtu-polytechnic',
    collegeSlug: 'samara-state-technical-university',
    university: 'Samara State Technical University (SamGTU)',
    name: 'Bakalavriat, Spetsialitet & Magistratura Engineering Degrees (Samara)',
    region: 'russia',
    officialUrl: samgtuEdu,
    scope: 'Federal budgetary polytechnic university (Samara Polytech, founded 3 July 1914) spanning Civil Engineering & Architecture (ASA), Oil & Gas Technologies, Automation & IT, Chemical Technology, and Engineering-Economics.',
    intake: 'September (Federal summer cycle)',
    reviewed: reviewedWave16a,
    rules: [
      ...from(samgtuEdu, [
        {
          id: 'samgtu-accredited-programme-and-ege-or-internal-exam',
          kind: 'confirm',
          title: 'Federal EGE scores or university entrance testing & accredited degree code',
          detail: 'SamGTU publishes its state-accredited Bakalavriat, Spetsialitet, Magistratura and Aspirantura degree roster under federal statutory disclosure; domestic secondary graduates submit EGE results while eligible international and SPO applicants follow university entrance testing or Rossotrudnichestvo quota rules.',
          action: 'Confirm degree code, study mode and admission schedule on samgtu.ru/sveden/education',
        },
      ]),
      ...from(samgtuCommon, [
        {
          id: 'samgtu-credential-recognition-and-campus-location',
          kind: 'confirm',
          title: 'Foreign diploma legalisation/recognition and Samara campus assignment',
          detail: 'International applicants must verify Russian foreign-credential recognition, Russian-language preparatory-year needs, and which Samara campus site (244 Molodogvardeyskaya St., ASA, or Chemical Technology) hosts their faculty.',
          action: 'Check statutory university details and official contacts on samgtu.ru/sveden/common',
        },
      ]),
    ],
  },

  // ── 14. Russia & CIS — Samara State University of Economics (SSEU) ────────
  {
    id: 'samara-state-university-of-economics-sseu-degrees',
    collegeSlug: 'samara-state-university-of-economics',
    university: 'Samara State University of Economics (SSEU)',
    name: 'Economics, Law, Management & SPO Programmes (5 Specialist Institutes)',
    region: 'russia',
    officialUrl: sseuEdu,
    scope: 'Federal Autonomous University (FGAOU VO, founded 1931; autonomous status 4 March 2021) at 141 Sovetskoy Armii St., Samara, covering 5 specialist institutes (National & World Economy, Law, Enterprise Economics, Management, Marketing/Logistics/Service) plus SPO.',
    intake: 'September (Federal summer cycle)',
    reviewed: reviewedWave16a,
    rules: [
      ...from(sseuEdu, [
        {
          id: 'sseu-ege-subjects-and-spo-vs-degree-track',
          kind: 'confirm',
          title: 'EGE subject profile (Mathematics, Social Studies, Russian) or internal screening',
          detail: 'SSEU’s statutory education register lists full-time, part-time and extramural SPO, Bakalavriat, Spetsialitet, Magistratura and Aspirantura tracks across economics, law, management and marketing; domestic applicants submit required EGE scores while eligible international/SPO candidates sit institutional entrance assessments.',
          action: 'Verify accredited programme codes, seats and exam sets on sseu.ru/sveden/education/',
        },
      ]),
      ...from(sseuCommon, [
        {
          id: 'sseu-autonomous-university-filing-and-recognition',
          kind: 'confirm',
          title: 'Official FGAOU VO registration, foreign-diploma verification & Russian visa prep',
          detail: 'Confirm current state-funded vs contract-tuition seat tables, foreign secondary-diploma nostrification rules, and Russian student-visa invitation timelines directly through SSEU’s official admissions office.',
          action: 'Review statutory institutional disclosures and official contact channels on sseu.ru/sveden/common/',
        },
      ]),
    ],
  },

  // ── 15. India — DIT University (Dehradun, Uttarakhand) ────────────────────
  {
    id: 'dit-university-dehradun-ug-and-pg-admissions',
    collegeSlug: 'dit-university',
    university: 'DIT University',
    name: 'B.Tech, B.Arch, MBA, M.Tech & Doctoral Admissions (Dehradun)',
    region: 'india',
    officialUrl: ditAdm,
    scope: '21-acre Doon Valley campus in Dehradun (9 Schools & Colleges, 22 departments, 8,000+ students) offering merit-based and national-exam entry across Engineering, Architecture, Computing, Management, Pharmacy, Design and Sciences.',
    intake: 'Published cycle (Ph.D. June & Dec)',
    reviewed: reviewedWave16a,
    rules: [
      ...from(ditAdm, [
        {
          id: 'dit-ug-merit-jee-nata-and-board-topper-seats',
          kind: 'confirm',
          title: 'B.Tech (JEE Main or Class XII PCM merit) & B.Arch (NATA / JEE) pathway',
          detail: 'DIT University’s published admission procedure offers B.Tech counselling via JEE Main rank or Class XII (PCM) merit (JEE optional), plus 10% XII Board Topper seats and 10% NRI/Sponsored seats; B.Arch requires NATA or JEE, and CUET scores are accepted for scholarships across courses.',
          action: 'Check programme-specific eligibility and INR 10,000 confirmation-fee rules on dituniversity.edu.in/admissions/admission-procedure',
        },
        {
          id: 'dit-pg-national-tests-and-duet',
          kind: 'confirm',
          title: 'MBA (CAT/MAT/XAT/CMAT/UKSEE/DUET + GD/PI) & M.Tech (GATE/UGC-NET/DUET)',
          detail: 'Postgraduate applicants need a 50% UG degree plus CAT/MAT/XAT/CMAT/UKSEE or DUET followed by GD/PI for MBA, GATE/UGC-NET or DUET + interview for M.Tech, and June or December entrance screening for Ph.D. programmes.',
          action: 'Confirm current counselling rounds and test cutoffs on dituniversity.edu.in/admissions/admission-procedure',
        },
      ]),
    ],
  },

  // ── 16. India — Graphic Era (Deemed to be University) (Dehradun) ──────────
  {
    id: 'graphic-era-university-dehradun-ug-and-gecet',
    collegeSlug: 'graphic-era-university',
    university: 'Graphic Era (Deemed to be University)',
    name: 'B.Tech, BBA, BCA, Law, Biosciences & PG Direct Admissions (Dehradun)',
    region: 'india',
    officialUrl: geuOver,
    scope: '85+ undergraduate, postgraduate, certificate and doctoral programmes in Clement Town, Dehradun, with a 6-step paperless direct application (INR 1,500 fee; zero outsourced admission agents).',
    intake: 'Intake 2027 (Multi-phase)',
    reviewed: reviewedWave16a,
    rules: [
      ...from(geuOver, [
        {
          id: 'geu-six-step-direct-application-and-merit',
          kind: 'prepare',
          title: 'Direct 6-step online application on geu.ac.in (INR 1,500 fee, no agents)',
          detail: 'Graphic Era (Deemed to be University) states that all admissions are processed directly through geu.ac.in via a 6-step paperless workflow with an INR 1,500 application fee across courses and zero outsourced admission agents; B.Tech merit brackets accept Class XII PCM %, JEE Main percentile, or CUET NTA score.',
          action: 'Submit documents directly through geu.ac.in/admissions/admissions-overview and check your course’s fee bracket',
        },
      ]),
      ...from(geuGecet, [
        {
          id: 'gecet-online-remote-proctored-test-and-slabs',
          kind: 'confirm',
          title: 'Optional GECET 2-hour remote-proctored exam (100 MCQs) for admission & slabs',
          detail: 'Applicants may sit the Graphic Era Common Entrance Test (GECET) — a 2-hour online remote-proctored test of 100 MCQs covering General Aptitude and a Domain-Specific section — which awards tuition scholarships from 5% one-time (25–49.99 marks) up to 100% (97.5–100 marks).',
          action: 'Verify upcoming GECET phase dates and domain syllabus on geu.ac.in/admissions/gecet',
        },
      ]),
    ],
  },

  // ── 17. Australia & NZ — The University of Queensland (Brisbane, QLD) ─────
  {
    id: 'university-of-queensland-bachelor-engineering-honours',
    collegeSlug: 'university-of-queensland',
    university: 'The University of Queensland',
    name: 'Bachelor of Engineering (Honours) (Program 2455, St Lucia, 4 Years)',
    region: 'australia-nz',
    officialUrl: uqEng,
    scope: 'Four-year AQF Level 8 honours degree (QTAC 717001 / CRICOS 080734K) at UQ’s St Lucia campus with a flexible first year across 6 core engineering specialisations, 12 majors and 3 minors.',
    intake: 'Feb 2027 (Sem 1) / Jul 2027 (Sem 2)',
    reviewed: reviewedWave16a,
    rules: [
      ...from(uqReqs, [
        {
          id: 'uq-subject-prerequisites-grade-c-units-3-4',
          kind: 'confirm',
          title: 'Queensland Year 12 subject prerequisites (Grade C+ in Units 3 & 4) or equivalents',
          detail: 'Every UQ undergraduate degree requires published Queensland Year 12 General subject prerequisites at Grade C or higher in Units 3 and 4 (or approved interstate, overseas or bridging equivalents), plus English language proficiency for non-English backgrounds.',
          action: 'Verify equivalent mathematics and science prerequisites on study.uq.edu.au/admissions/undergraduate/review-entry-requirements',
        },
        {
          id: 'uq-atar-ib-or-qtac-selection-rank',
          kind: 'confirm',
          title: 'Competitive ATAR, IB Diploma or QTAC selection rank (30.00–99.95 scale)',
          detail: 'After meeting prerequisites, offers are allocated in order of entry score (ATAR/selection rank or IB score; overseas frameworks such as GCE A-Levels, NCEA Level 3, HKDSE, NSC and US high school qualifications convert via UQ’s official information sheets).',
          action: 'Compare your qualification on UQ’s entry-score conversion sheets before lodging via QTAC or UQ Online',
        },
      ]),
      ...from(uqEng, [
        {
          id: 'uq-2027-intakes-and-international-fee-plan',
          kind: 'confirm',
          title: '2027 St Lucia intakes (22 Feb / 26 Jul 2027) & AUD 60,952 international fee',
          detail: 'Program 2455 (CRICOS 080734K) publishes Semester 1 (22 February 2027) and Semester 2 (26 July 2027) commencements at St Lucia, with 2027 indicative international annual tuition of A$60,952 (eligible commencing students are automatically assessed for the 25% UQ International Excellence Scholarship).',
          action: 'Review full entry scores, dual-degree options and QTAC/international deadlines on study.uq.edu.au/study-options/programs/bachelor-engineering-honours-2455',
        },
      ]),
    ],
  },

  // ── 18. Middle East — Heriot-Watt University Dubai (Dubai, UAE) ───────────
  {
    id: 'heriot-watt-university-dubai-undergraduate-and-pg',
    collegeSlug: 'heriot-watt-university-dubai',
    university: 'Heriot-Watt University Dubai',
    name: 'Undergraduate (Year 1 / Year 2 / Foundation) & Postgraduate Degrees (Dubai)',
    region: 'middle-east',
    officialUrl: hwApply,
    scope: 'UAE MoHESR-licensed British branch campus in Dubai offering Scottish MA (Hons)/BSc/BEng degrees, Foundation pathways, PGT Master’s and PhDs across January and September intakes.',
    intake: 'September (all) / January (selected)',
    reviewed: reviewedWave16a,
    rules: [
      ...from(hwApply, [
        {
          id: 'hw-dubai-online-portal-and-entry-dates',
          kind: 'prepare',
          title: 'Direct Heriot-Watt Dubai online application account & intake check',
          detail: 'Applicants create a save-and-resume online account directly through Heriot-Watt University Dubai (note that 4-year Scottish MA (Hons) degrees are undergraduate qualifications, not postgraduate Master’s). All programmes accept September entry while selected Global College, UG and PG programmes also accept January entry.',
          action: 'Check available January and September courses on hw.ac.uk/dubai/study/apply/entry-dates before creating your application',
        },
      ]),
      ...from(hwIntl, [
        {
          id: 'hw-dubai-curriculum-year1-vs-year2-thresholds',
          kind: 'confirm',
          title: 'Curriculum-specific Year 1, Year 2 or Foundation academic thresholds',
          detail: 'Heriot-Watt Dubai publishes exact international entry bands: for example, Indian Class XII (CBSE/ICSE/State) Year 1 requires 65% overall (60% Math for CS; 60% Math & Physics/Chemistry for Engineering; 70% Psychology; 75% Statistical Data Science) and Year 2 requires 75%–85%; US High School Year 1 requires 70% plus SAT 1000 / ACT 20 / 3 APs at 3; WAEC/WASSCE B2 enters Management/Psychology/Design Year 1 while Engineering/CS/DS use Foundation.',
          action: 'Confirm your country’s exact Year 1, Year 2 or Postgraduate CGPA band on hw.ac.uk/dubai/study/apply/international-entry-requirements',
        },
      ]),
      ...from(hwEng, [
        {
          id: 'hw-dubai-english-proficiency-two-year-rule',
          kind: 'confirm',
          title: 'Approved English test within 2 years (IELTS 6.0 UG, TOEFL, Duolingo 120, ELLT 6)',
          detail: 'Undergraduate entry requires IELTS Academic 6.0 (no band below 5.5; IELTS Online and One Skill Retake accepted), TOEFL iBT 72 (pre-21 Jan 2026) or 4.0 overall/subscores (from 21 Jan 2026; Home Edition accepted, no MyBest), Duolingo 120 (110 min), PTE Academic 50–57 (51 min, in-person only), Cambridge C1 169–175, Oxford ELLT 6 (min 5), or qualifying school English (e.g., CBSE/CISCE 65%, IB 4, GCE A/O-Level C), passed within 2 years of enrolment.',
          action: 'Verify programme-specific UG, PGT or PGR writing minimums and exemptions on hw.ac.uk/dubai/study/apply/english-language-requirements',
        },
      ]),
      ...from(hwDates, [
        {
          id: 'hw-dubai-uae-student-visa-and-attestation',
          kind: 'confirm',
          title: 'Intake calendar alignment and UAE student-visa documentation',
          detail: 'Confirm whether your programme starts in September or January and prepare attested academic transcripts, passport validity and UAE MoHESR / student-visa formalities well ahead of arrival.',
          action: 'Review January vs September entry availability and Dubai visa steps on hw.ac.uk/dubai/study/apply/entry-dates',
        },
      ]),
    ],
  },
];
