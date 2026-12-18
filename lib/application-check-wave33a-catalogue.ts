// Wave 33A expansion — reviewed programme eligibility profiles for all 16 Wave 32B institutions
// plus George Mason University (USA), University of Aberdeen (UK & Ireland), Lakehead University
// (Canada), University of Warsaw (Europe), University of Southern Queensland (Australia & NZ),
// and Turin Polytechnic University in Tashkent (Russia & CIS) for 9/9 destination parity
// (22 net-new routes total: 555 -> 577 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page
// verified on 2026-12-15.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave33a = '2026-12-15';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 32B (16 institutions — QA-verified live HTTP 200 official URLs in wave33a-consolidated-provenance.json)
const aasuUg = 'https://aasu.edu.kw/pages/undergraduate-admissions';
const aasuPg = 'https://aasu.edu.kw/pages/postgraduate-admissions';
const paaetHealth = 'https://www.paaet.edu.kw/en/healthsecience/';
const paaetOverview = 'https://www.paaet.edu.kw/en/main/overview-the-public-authority/';
const dnueUg = 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN023';
const dnuePg = 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN069';
const tsuQual = 'https://www.tsu.ac.kr/eng/main/contents/665';
const tsuProc = 'https://www.tsu.ac.kr/eng/main/contents/666';
const norsuGrad = 'https://norsu.edu.ph/71';
const norsuFiss = 'https://norsu.edu.ph/86';
const fuEnroll = 'https://www.foundationu.edu.ph/how-to-enroll';
const bputJourney = 'https://www.bput.ac.in/journey-of-bput.html';
const bputPhd = 'https://www.bput.ac.in/phd.html';
const gacrklAdm = 'https://www.gacrkl.ac.in/noticeadmission.htm';
const spumandiAbout = 'https://www.spumandi.ac.in/about-spu-mandi';
const vgcmandiAdm = 'https://www.vgcmandi.co.in/Admission_process.aspx';
const gcsanjauliAdm = 'https://www.gcsanjauli.edu.in/admission.html';
const rkmvAdm = 'https://www.rkmvshimla.edu.in/studentscorner/admissionguidelines/';
const mlsuProgs = 'https://www.mlsu.ac.in/Academics-Programmes';
const spsuFees = 'https://www.spsu.ac.in/apply-now/fee-structure/';
const spsuPhd = 'https://www.spsu.ac.in/research-and-innovation/doctoral-programs-phd/';
const gnduAdm = 'https://www.gnduadmissions.org/index.html';
const gnduIntl = 'https://digital.gndu.ac.in/InternationalStudent.aspx';
const gmcAdm = 'https://www.gmc.edu.in/admission';
const gmcCourses = 'https://www.gmc.edu.in/courses';

// 6 Peer Destination Institutions (USA, UK & Ireland, Canada, Europe, Australia & NZ, Russia & CIS)
const gmuFreshman = 'https://www.gmu.edu/freshman/apply';
const gmuIntlAid = 'https://www.gmu.edu/international/financial-aid';
const abdnUgApply = 'https://www.abdn.ac.uk/study/undergraduate/apply/';
const abdnGlobalSchol = 'https://www.abdn.ac.uk/study/funding/645';
const lakeheadApply = 'https://www.lakeheadu.ca/admissions/how-to-apply';
const lakeheadIntlSchol = 'https://www.lakeheadu.ca/international/future/scholarships-awards';
const uwAdmRules =
  'https://rekrutacja.uw.edu.pl/en/admission-rules-and-application-deadlines-for-studies-provided-in-english-for-the-academic-year-2026-2027/';
const uwAppFees = 'https://rekrutacja.uw.edu.pl/en/application-and-tuition-fees/';
const unisqIntlApply = 'https://www.unisq.edu.au/international/apply';
const turinIntl = 'https://turin.uz/international-students/';

export const WAVE33A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. Middle East — Abdullah Al Salem University (AASU), Kuwait City ─────
  {
    id: 'aasu-kuwait-undergraduate-and-masters-admissions',
    collegeSlug: 'abdullah-al-salem-university',
    university: 'Abdullah Al Salem University (AASU)',
    name: 'Undergraduate & Master’s Admissions (Kuwait Mobile ID & Graduate Portal)',
    region: 'middle-east',
    officialUrl: aasuUg,
    scope:
      'AASU undergraduate online application via Kuwait Mobile ID authentication, English test substitutions, and ABET/recognised bachelor’s requirements for Master’s entry.',
    intake: 'Academic Year 2026/2027',
    reviewed: reviewedWave33a,
    rules: [
      ...from(aasuUg, [
        {
          id: 'aasu-ug-mobile-id-and-english',
          kind: 'confirm',
          title: 'Verify Kuwait Mobile ID eligibility, Spring window, and English test rules',
          detail:
            'Kuwaiti citizens and eligible non-Kuwaiti categories (including GCC citizens graduating from Kuwait’s Unified Secondary School System, 95%+ academically outstanding Unified-system graduates, and children/spouses of AASU staff) apply online using Kuwait Mobile ID authentication (Spring 2026/2027 window 27–30 December 2026, excluding Medicine & Health Sciences). IELTS, TOEFL iBT, or TOEFL PBT may substitute for the English Language Academic Aptitude Test; foreign secondary certificates require originals and Private Education Department equivalency at Shuwaikh Campus Building 1B.',
          action: 'Check undergraduate admission windows and equivalency steps on aasu.edu.kw',
        },
      ]),
      ...from(aasuPg, [
        {
          id: 'aasu-pg-accredited-bachelors-and-exams',
          kind: 'confirm',
          title: 'Confirm 3.0 GPA accredited bachelor’s degree and graduate exams',
          detail:
            'AASU Master’s programmes (FinTech and Risk Management, Cybersecurity Engineering, Data Science and Artificial Intelligence, Biomedical & Instruments Engineering, and Energy Systems Engineering) require an ABET- or recognised-body accredited bachelor’s degree with at least a 3.0/4.0 GPA (distance and open university degrees are not accepted), an English proficiency score valid within two years, and programme-specific admission exams.',
          action: 'Review graduate admission conditions on aasu.edu.kw',
        },
      ]),
    ],
  },

  // ── 2. Middle East — PAAET, Kuwait City ───────────────────────────────────
  {
    id: 'paaet-kuwait-applied-education-admissions',
    collegeSlug: 'paaet-kuwait',
    university: 'Public Authority for Applied Education and Training (PAAET)',
    name: 'Applied Education Colleges & Health Sciences Admissions',
    region: 'middle-east',
    officialUrl: paaetHealth,
    scope:
      'PAAET twice-yearly centralized registration (September & January), science-track score benchmark for Health Sciences, and public applied-education college structure.',
    intake: 'September & January Intakes (2026/2027)',
    reviewed: reviewedWave33a,
    rules: [
      ...from(paaetHealth, [
        {
          id: 'paaet-central-registration-and-health-score',
          kind: 'confirm',
          title: 'Apply in the September or January Main Office of Registration cycle',
          detail:
            'Applications to PAAET colleges are submitted online through the main PAAET portal and processed centrally by the Main Office of Registration twice per year (September and January). The College of Health Sciences specifies high school completion in the science track with a minimum 85% score.',
          action: 'Check current college registration dates and score thresholds on paaet.edu.kw',
        },
      ]),
      ...from(paaetOverview, [
        {
          id: 'paaet-sector-and-college-alignment',
          kind: 'prepare',
          title: 'Match your target study area across PAAET’s Applied Education colleges and Training institutes',
          detail:
            'Established under Amiri Decree No. 63 of 1982 under the Minister of Education, PAAET operates its Applied Education Sector across five public colleges (Basic Education, Business Studies, Health Sciences, Technological Studies, and Nursing) alongside specialised Training Sector institutes.',
          action: 'Review PAAET college and institute pathways on paaet.edu.kw',
        },
      ]),
    ],
  },

  // ── 3. East & SE Asia — Daegu National University of Education (DNUE) ─────
  {
    id: 'dnue-daegu-elementary-and-graduate-education',
    collegeSlug: 'daegu-national-university-of-education',
    university: 'Daegu National University of Education (DNUE)',
    name: 'Undergraduate Elementary Teacher Education & Graduate School of Education',
    region: 'east-southeast-asia',
    officialUrl: dnueUg,
    scope:
      'DNUE four-year national undergraduate elementary teacher curriculum in Daegu and Graduate School of Education Master’s specialisations.',
    intake: '2026–2027 Academic Cycle',
    reviewed: reviewedWave33a,
    rules: [
      ...from(dnueUg, [
        {
          id: 'dnue-four-year-elementary-curriculum',
          kind: 'confirm',
          title: 'Confirm four-year national elementary education curriculum structure',
          detail:
            'DNUE operates a four-year national undergraduate elementary teacher training curriculum (published attending enrollment 1,620 against a 1,677 quota across Years 1–4) supported by two attached elementary schools in Daegu and Andong.',
          action: 'Review undergraduate enrollment and curriculum details on english.dnue.ac.kr',
        },
      ]),
      ...from(dnuePg, [
        {
          id: 'dnue-graduate-school-specialisations',
          kind: 'prepare',
          title: 'Check Graduate School of Education Master’s majors',
          detail:
            'DNUE’s Graduate School of Education offers Master’s tracks spanning Early Childhood and Elementary Education, Educational Administration and Educational Policy, Artificial Intelligence Education, Multicultural Education, Counseling Psychology, and IB Leadership.',
          action: 'Verify Graduate School of Education admission schedules on english.dnue.ac.kr',
        },
      ]),
    ],
  },

  // ── 4. East & SE Asia — Taegu Science University (TSU), Daegu ─────────────
  {
    id: 'tsu-daegu-international-d2-admissions',
    collegeSlug: 'taegu-science-university',
    university: 'Taegu Science University (TSU)',
    name: 'International Student Admission & D-2-1 Visa Sequence',
    region: 'east-southeast-asia',
    officialUrl: tsuQual,
    scope:
      'TSU foreign-nationality eligibility, exclusion of qualification exams, homeschooling, and cyber/online learning, TOPIK Level 3 benchmark, and eight-step D-2-1 visa sequence.',
    intake: '2026–2027 Intakes',
    reviewed: reviewedWave33a,
    rules: [
      ...from(tsuQual, [
        {
          id: 'tsu-nationality-education-and-topik',
          kind: 'confirm',
          title: 'Confirm foreign-nationality schooling rules and TOPIK Level 3+',
          detail:
            'TSU restricts international admission to foreign nationals (both applicant and parents holding foreign citizenship without Korean or dual citizenship) who completed a regular foreign elementary and secondary curriculum — qualification exams, homeschooling, and cyber/online learning are not accepted — and hold TOPIK Level 3 or higher for D-2-1 student visa study.',
          action: 'Verify current foreign-student eligibility rules on tsu.ac.kr',
        },
      ]),
      ...from(tsuProc, [
        {
          id: 'tsu-eight-step-visa-sequence',
          kind: 'prepare',
          title: 'Follow TSU’s eight-step application, interview, and Standard Letter sequence',
          detail:
            'TSU processes international entry in eight stages: application and document submission, applicant interview, announcement of successful applications, tuition payment, Standard Letter of Admission issuance, visa application and issuance, final visa approval, and arrival in Korea.',
          action: 'Check TSU international admission procedure dates on tsu.ac.kr',
        },
      ]),
    ],
  },

  // ── 5. East & SE Asia — Negros Oriental State University (NORSU) ──────────
  {
    id: 'norsu-dumaguete-graduate-and-international-admissions',
    collegeSlug: 'negros-oriental-state-university',
    university: 'Negros Oriental State University (NORSU)',
    name: 'Graduate School & Foreign/International Student Onboarding',
    region: 'east-southeast-asia',
    officialUrl: norsuGrad,
    scope:
      'NORSU Graduate School documentary packet in Dumaguete and Foreign/International Student Services (FISS) onboarding coordination.',
    intake: '2026–2027 Academic Year',
    reviewed: reviewedWave33a,
    rules: [
      ...from(norsuGrad, [
        {
          id: 'norsu-graduate-school-packet',
          kind: 'prepare',
          title: 'Assemble original TOR, Honorable Dismissal, and Graduate School packet',
          detail:
            'NORSU Graduate School requires an original and two photocopies of the Transcript of Records (TOR) and Honorable Dismissal (HD), two photocopies of the Birth Certificate, a Good Moral certificate, recent 2x2 ID photos, two long brown envelopes, and a marriage contract where applicable (inquiries: graduateschool@norsu.edu.ph).',
          action: 'Verify current Graduate School filing schedules on norsu.edu.ph',
        },
      ]),
      ...from(norsuFiss, [
        {
          id: 'norsu-fiss-international-coordination',
          kind: 'confirm',
          title: 'Coordinate foreign-student onboarding via NORSU FISS',
          detail:
            'Foreign and international applicants are assisted through NORSU Foreign/International Student Services (norsu.fiss@norsu.edu.ph) in addressing academic, social, cultural, and immigration-related needs.',
          action: 'Confirm foreign-student admission steps with NORSU FISS on norsu.edu.ph',
        },
      ]),
    ],
  },

  // ── 6. East & SE Asia — Foundation University, Dumaguete ──────────────────
  {
    id: 'foundation-university-dumaguete-five-step-enrollment',
    collegeSlug: 'foundation-university-dumaguete',
    university: 'Foundation University',
    name: 'College Admissions & Five-Step Enrollment Pathway',
    region: 'east-southeast-asia',
    officialUrl: fuEnroll,
    scope:
      'Foundation University Dumaguete five-step enrollment sequence from initial online inquiry and academic counseling to seat deposit and course load finalization.',
    intake: '2026–2027 Academic Year',
    reviewed: reviewedWave33a,
    rules: [
      ...from(fuEnroll, [
        {
          id: 'fu-dumaguete-five-step-sequence',
          kind: 'prepare',
          title: 'Complete Foundation University’s five-step inquiry-to-tuition sequence',
          detail:
            'Prospective college entrants follow five published steps on foundationu.edu.ph: submit the initial online inquiry form, speak with admissions staff for document requirements and academic counseling, submit the official enrollment form and seat-reservation deposit, finalize the course load with the chosen college, and pay course tuition.',
          action: 'Start the enrollment inquiry workflow on foundationu.edu.ph',
        },
      ]),
    ],
  },

  // ── 7. India — BPUT, Rourkela ─────────────────────────────────────────────
  {
    id: 'bput-rourkela-technical-and-phd-admissions',
    collegeSlug: 'bput-rourkela',
    university: 'Biju Patnaik University of Technology (BPUT), Rourkela',
    name: 'Technical Degree Affiliation & Ph.D. Regulations Pathway',
    region: 'india',
    officialUrl: bputPhd,
    scope:
      'BPUT Rourkela technical degree portfolio across 167 affiliated colleges and doctoral enrollment under BPUT Ph.D. Regulations, 2023.',
    intake: '2026–2027 Academic Session',
    reviewed: reviewedWave33a,
    rules: [
      ...from(bputJourney, [
        {
          id: 'bput-affiliated-technical-degrees',
          kind: 'confirm',
          title: 'Confirm degree stream across BPUT’s 167 affiliated technical colleges',
          detail:
            'Across its 167 colleges in Odisha, BPUT awards undergraduate, master’s, and Ph.D. degrees in engineering, management, architecture, planning, and allied technical fields under its Digital BPUT and Public-Private-Industry-Partnership (PPIP) curriculum framework.',
          action: 'Verify current technical admission notices on bput.ac.in',
        },
      ]),
      ...from(bputPhd, [
        {
          id: 'bput-phd-regulations-2023',
          kind: 'prepare',
          title: 'Follow BPUT Ph.D. Regulations, 2023 for doctoral enrollment and coursework',
          detail:
            'Doctoral admission, coursework registration, and examinations at BPUT and approved NCR and other institutes follow BPUT Ph.D. Regulations, 2023 (alongside legacy 2019 regulations for continuing cohorts).',
          action: 'Review Ph.D. notices and regulations on bput.ac.in/phd.html',
        },
      ]),
    ],
  },

  // ── 8. India — Government Autonomous College, Rourkela ────────────────────
  {
    id: 'gac-rourkela-ug-and-pg-merit-admissions',
    collegeSlug: 'government-autonomous-college-rourkela',
    university: 'Government Autonomous College, Rourkela',
    name: 'UG & PG Phase-Wise Merit, Waiting List & Spot Admissions',
    region: 'india',
    officialUrl: gacrklAdm,
    scope:
      'Government Autonomous College, Rourkela 2026–27 Phase-1, Phase-2, waiting-list, spot-admission, and self-financing readmission notices.',
    intake: 'Academic Session 2026–2027',
    reviewed: reviewedWave33a,
    rules: [
      ...from(gacrklAdm, [
        {
          id: 'gac-rourkela-phase-merit-and-spot-rounds',
          kind: 'confirm',
          title: 'Track 2026–27 Phase-1, Phase-2, waiting-list, and spot rounds',
          detail:
            'Undergraduate and postgraduate entry at Government Autonomous College, Rourkela runs through published annual schedules including 2026–27 Phase-1 and Phase-2 merit lists, waiting lists, and spot-admission rounds alongside regular and self-financing readmission notices.',
          action: 'Check active admission schedules and merit lists on gacrkl.ac.in',
        },
      ]),
    ],
  },

  // ── 9. India — Sardar Patel University, Mandi ─────────────────────────────
  {
    id: 'spu-mandi-campus-and-affiliated-admissions',
    collegeSlug: 'sardar-patel-university-mandi',
    university: 'Sardar Patel University, Mandi',
    name: 'Campus U.G., P.G. & Research Admissions (Himachal Pradesh)',
    region: 'india',
    officialUrl: spumandiAbout,
    scope:
      'Sardar Patel University, Mandi campus U.G., P.G., and research pathways alongside its five-district affiliating network of 119 colleges.',
    intake: 'Academic Session 2026–2027',
    reviewed: reviewedWave33a,
    rules: [
      ...from(spumandiAbout, [
        {
          id: 'spu-mandi-campus-vs-affiliated-jurisdiction',
          kind: 'confirm',
          title: 'Distinguish SPU Mandi campus programmes from affiliated college seats',
          detail:
            'Sardar Patel University, Mandi runs university-campus U.G., P.G., and Research programmes in Mandi while holding affiliating jurisdiction over 119 colleges and institutions across five Himachal Pradesh districts.',
          action: 'Verify current campus admission prospectuses and schedules on spumandi.ac.in',
        },
      ]),
    ],
  },

  // ── 10. India — Vallabh Government College, Mandi ─────────────────────────
  {
    id: 'vgc-mandi-online-ug-admission-process',
    collegeSlug: 'vallabh-government-college-mandi',
    university: 'Vallabh Government College, Mandi',
    name: 'Online Undergraduate Registration & Roll-On Admission Pathway',
    region: 'india',
    officialUrl: vgcmandiAdm,
    scope:
      'Vallabh Government College, Mandi Class 10+2 compartment restriction, online portal upload limits (<200 KB), INR 50 registration fee, and Roll-On progression.',
    intake: 'Academic Session 2026–2027',
    reviewed: reviewedWave33a,
    rules: [
      ...from(vgcmandiAdm, [
        {
          id: 'vgc-mandi-10plus2-and-online-upload',
          kind: 'confirm',
          title: 'Confirm clean 10+2 pass status, 200 KB uploads, and INR 50 fee',
          detail:
            'First-year applicants must have passed Senior Secondary Class 10+2 (Academic Stream; candidates with a +2 compartment are ineligible under High Court direction), register online at vgcmandi.co.in, upload documents under 200 KB each, pay the INR 50 registration/prospectus fee, and pay course fees online after Admission Committee approval (provisional admission subject to HPU Shimla or SPU Mandi approval; 2nd- and 3rd-year students enter on a Roll-On basis).',
          action: 'Check the current online admission notice on vgcmandi.co.in',
        },
      ]),
    ],
  },

  // ── 11. India — Centre of Excellence, Government College, Sanjauli, Shimla ─
  {
    id: 'gc-sanjauli-shimla-nep-ug-and-pg-admissions',
    collegeSlug: 'government-college-sanjauli-shimla',
    university: 'Centre of Excellence, Government College, Sanjauli, Shimla',
    name: 'NEP 2020 Undergraduate, M.A. & PGDCA Merit Admissions',
    region: 'india',
    officialUrl: gcsanjauliAdm,
    scope:
      'Government College Sanjauli 2026–27 online admission schedule, prospectus, merit lists, waiting lists, and counselling notices for UG, M.A., and PGDCA.',
    intake: 'Academic Session 2026–2027',
    reviewed: reviewedWave33a,
    rules: [
      ...from(gcsanjauliAdm, [
        {
          id: 'gc-sanjauli-online-merit-and-counselling',
          kind: 'confirm',
          title: 'Track 2026–27 NEP UG, M.A., and PGDCA merit and waiting lists',
          detail:
            'Admissions for 2026–27 undergraduate (NEP 2020 curriculum) and postgraduate (M.A. and PGDCA) programmes run through annual online application schedules, prospectuses, merit lists, waiting lists, and counselling notices published on gcsanjauli.edu.in/admission.html.',
          action: 'Review active 2026–27 merit lists and prospectuses on gcsanjauli.edu.in',
        },
      ]),
    ],
  },

  // ── 12. India — Rajkiya Kanya Mahavidyalaya (RKMV), Shimla ────────────────
  {
    id: 'rkmv-shimla-online-merit-and-subject-allotment',
    collegeSlug: 'rkmv-shimla',
    university: 'Rajkiya Kanya Mahavidyalaya (RKMV), Shimla',
    name: 'Undergraduate Online Application & DSC Subject-Allotment Rules',
    region: 'india',
    officialUrl: rkmvAdm,
    scope:
      'RKMV Shimla online admission filing, four-preference B.A. subject selection rule, practical-subject DSC constraint, and merit-based allotment.',
    intake: 'Academic Session 2026–2027',
    reviewed: reviewedWave33a,
    rules: [
      ...from(rkmvAdm, [
        {
          id: 'rkmv-ba-subject-preferences-and-dsc-rule',
          kind: 'prepare',
          title: 'Rank four B.A. subject preferences without pairing two practical DSCs',
          detail:
            'Applicants apply online via rkmvshimla.edu.in with uploaded documents. B.A. 1st-year applicants list four subject preferences across the prescribed groups, cannot opt for two practical subjects as DSC-1 and DSC-2, and receive strictly merit-based subject allotment displayed on the college website and notice board.',
          action: 'Read the full admission guidelines on rkmvshimla.edu.in',
        },
      ]),
    ],
  },

  // ── 13. India — Mohanlal Sukhadia University (MLSU), Udaipur ──────────────
  {
    id: 'mlsu-udaipur-cbcs-ug-and-pg-admissions',
    collegeSlug: 'mohanlal-sukhadia-university-udaipur',
    university: 'Mohanlal Sukhadia University (MLSU), Udaipur',
    name: 'CBCS Undergraduate, Law, Pharmacy & Postgraduate Admissions',
    region: 'india',
    officialUrl: mlsuProgs,
    scope:
      'MLSU Udaipur CBCS and semester-based B.A., B.Sc., B.Com., BBA, BCA, B.Pharm., B.Arch., B.Tech., B.Ed., Law, and PG degrees across constituent colleges.',
    intake: 'Academic Session 2026–2027',
    reviewed: reviewedWave33a,
    rules: [
      ...from(mlsuProgs, [
        {
          id: 'mlsu-programme-and-constituent-college-check',
          kind: 'confirm',
          title: 'Confirm faculty eligibility across MLSU’s CBCS degree streams',
          detail:
            'MLSU delivers CBCS and semester-based programmes across B.A., B.Sc., B.Com., BBA, BCA, B.Pharm., B.Arch., B.Tech., B.Ed., B.A. LL.B., B.Com. LL.B., LL.B., M.A., M.Sc., and MBA tracks through its constituent University Colleges in Udaipur and affiliated colleges.',
          action: 'Verify current faculty admission notices on mlsu.ac.in',
        },
      ]),
    ],
  },

  // ── 14. India — Sir Padampat Singhania University (SPSU), Udaipur ─────────
  {
    id: 'spsu-udaipur-ug-pg-and-phd-admissions',
    collegeSlug: 'sir-padampat-singhania-university-udaipur',
    university: 'Sir Padampat Singhania University (SPSU), Udaipur',
    name: 'UG/PG Direct Application, Merit Waivers & Ph.D. Entrance Pathway',
    region: 'india',
    officialUrl: spsuFees,
    scope:
      'SPSU Udaipur 2026–27 application/registration fees, Class XII/UG merit scholarship bands, CAT/XAT/GMAT/GATE waivers, and UGC-compliant Ph.D. entrance/exemptions.',
    intake: 'Academic Session 2026–2027',
    reviewed: reviewedWave33a,
    rules: [
      ...from(spsuFees, [
        {
          id: 'spsu-application-fee-and-merit-bands',
          kind: 'prepare',
          title: 'Budget INR 1,200 application / INR 15,000 registration and check waivers',
          detail:
            'SPSU’s 2026–27 fee schedule publishes an INR 1,200 application fee and INR 15,000 one-time registration charge alongside 30%–60% tuition scholarships based on Class XII or UG percentage (CGPA 7.0+ and zero backlogs to continue; not applicable to LL.M. or Ph.D.) plus a 5% extra tuition waiver for MBA candidates above 85 percentile in CAT/XAT or 650 GMAT and M.Tech. GATE qualifiers.',
          action: 'Verify 2026–27 fees and scholarship criteria on spsu.ac.in',
        },
      ]),
      ...from(spsuPhd, [
        {
          id: 'spsu-phd-55-percent-and-exemptions',
          kind: 'confirm',
          title: 'Confirm 55% Master’s threshold and SPSU Ph.D. entrance exemptions',
          detail:
            'Ph.D. candidates need a UGC-recognized Master’s degree with at least 55% marks (or 5.5/10 CGPA; foreign Master’s degrees require university equivalence verification), plus the SPSU Ph.D. entrance test and personal interview / research proposal presentation (entrance test exempt for M.Phil., UGC-CSIR NET, JRF, SLET, or GATE qualifiers).',
          action: 'Review Ph.D. admission rules on spsu.ac.in',
        },
      ]),
    ],
  },

  // ── 15. India — Guru Nanak Dev University (GNDU), Amritsar ────────────────
  {
    id: 'gndu-amritsar-domestic-and-international-admissions',
    collegeSlug: 'guru-nanak-dev-university-amritsar',
    university: 'Guru Nanak Dev University (GNDU), Amritsar',
    name: 'Session 2026–27 Campus, Law/B.Ed. & Foreign-Student Admissions',
    region: 'india',
    officialUrl: gnduAdm,
    scope:
      'GNDU online admissions across Main, Regional, and Constituent campuses, Punjab Law/B.Ed. counselling, and Government of India NOC/Eligibility Certificate rules for foreign students.',
    intake: 'Academic Session 2026–2027',
    reviewed: reviewedWave33a,
    rules: [
      ...from(gnduAdm, [
        {
          id: 'gndu-2026-27-online-portal-and-law',
          kind: 'prepare',
          title: 'Apply online via gnduadmissions.org for campus, regional, or law seats',
          detail:
            'Session 2026–27 admissions for Main Campus (Amritsar), Regional Campuses (Jalandhar & Gurdaspur), Constituent/University Colleges, B.Tech. Computer Engineering, UG, PG, ODL/Online, and Ph.D. (July 2026 session) run online on gnduadmissions.org alongside centralized Punjab Law (3-year and 5-year) and 3-year integrated B.Ed.–M.Ed. counselling.',
          action: 'Check open 2026–27 admission portals on gnduadmissions.org',
        },
      ]),
      ...from(gnduIntl, [
        {
          id: 'gndu-foreign-student-noc-and-eligibility',
          kind: 'confirm',
          title: 'Obtain Government of India sponsorship/NOC and GNDU Eligibility Certificate',
          detail:
            'Foreign nationals applying to GNDU must secure Government of India sponsorship or a No Objection Certificate (NOC), satisfy minimum course eligibility, obtain an Eligibility Certificate from the University’s General Branch, and enter on a Government of India Student Visa before the Vice-Chancellor-approved closing date.',
          action: 'Review international student rules on digital.gndu.ac.in',
        },
      ]),
    ],
  },

  // ── 16. India — Government Medical College, Amritsar ──────────────────────
  {
    id: 'gmc-amritsar-neet-ug-pg-and-bfuhs-admissions',
    collegeSlug: 'government-medical-college-amritsar',
    university: 'Government Medical College, Amritsar',
    name: 'MBBS (NEET-UG), MD/MS (NEET-PG) & Allied Health Admissions',
    region: 'india',
    officialUrl: gmcAdm,
    scope:
      'Government Medical College Amritsar MBBS/MD/MS selection via NEET-UG/NEET-PG and BFUHS Faridkot counselling, reporting, bond execution, and allied health notices.',
    intake: 'Academic Session 2026–2027',
    reviewed: reviewedWave33a,
    rules: [
      ...from(gmcCourses, [
        {
          id: 'gmc-amritsar-neet-ug-and-neet-pg',
          kind: 'confirm',
          title: 'Qualify NEET-UG (MBBS) or NEET-PG (MD/MS) under NMC rules',
          detail:
            'MBBS admission is governed by NEET-UG and three-year MD/MS Junior Resident admission is governed by NEET-PG under National Medical Council guidelines, with MD/MS final written, clinical/practical, and oral examinations following thesis acceptance and three years of residency.',
          action: 'Review medical course guidelines on gmc.edu.in/courses',
        },
      ]),
      ...from(gmcAdm, [
        {
          id: 'gmc-amritsar-bfuhs-counselling-and-reporting',
          kind: 'prepare',
          title: 'Follow BFUHS Faridkot counselling, quota reporting, and bond notices',
          detail:
            'Admissions follow prevailing Baba Farid University of Health Sciences & Research, Faridkot (bfuhs.ac.in) guidelines, with All India and State Quota MBBS reporting schedules, bond execution instructions, and B.Sc. Allied & Healthcare Sciences, BMLS/APB, and M.Sc. Nursing counselling notices published on gmc.edu.in/admission.',
          action: 'Check active reporting and counselling notices on gmc.edu.in/admission',
        },
      ]),
    ],
  },

  // ── 17. USA (Peer) — George Mason University (Fairfax, Virginia) ──────────
  {
    id: 'george-mason-university-freshman-and-international-admissions',
    collegeSlug: 'george-mason-university',
    university: 'George Mason University',
    name: 'First-Year Undergraduate Admission & F-1 International Funding Rules',
    region: 'usa',
    officialUrl: gmuFreshman,
    scope:
      'George Mason University Common App / exclusive online freshman application, USD 75 fee and waivers, and F-1 international automatic merit-scholarship rules.',
    intake: '2026–2027 Entry Cycle',
    reviewed: reviewedWave33a,
    rules: [
      ...from(gmuFreshman, [
        {
          id: 'gmu-common-app-or-exclusive-fee',
          kind: 'prepare',
          title: 'Apply via Common App or Mason’s exclusive portal (USD 75 fee)',
          detail:
            'Incoming freshmen apply either through the Common App or through George Mason’s exclusive online application (for applicants applying only to Mason). The freshman application fee is USD 75, and eligible prospective students may request an application fee waiver.',
          action: 'Verify freshman application options and deadlines on gmu.edu/freshman/apply',
        },
      ]),
      ...from(gmuIntlAid, [
        {
          id: 'gmu-intl-non-federal-aid-and-f1-merit',
          kind: 'confirm',
          title: 'Plan without U.S. federal aid; confirm automatic F-1 merit consideration',
          detail:
            'Non-U.S. citizens who are non-residents (such as F-1 international students) are ineligible for U.S. federal financial aid. George Mason automatically considers admitted full-time, degree-seeking F-1 non-immigrant international freshmen and transfer students for a limited number of merit scholarships (no separate scholarship form; renewable up to four years for freshmen and two years for transfers in good academic standing).',
          action: 'Review international financial aid conditions on gmu.edu/international/financial-aid',
        },
      ]),
    ],
  },

  // ── 18. UK & Ireland (Peer) — University of Aberdeen ──────────────────────
  {
    id: 'university-of-aberdeen-ucas-undergraduate-admissions',
    collegeSlug: 'university-of-aberdeen',
    university: 'University of Aberdeen',
    name: 'Full-Time Undergraduate UCAS Admission & International Scholarship',
    region: 'uk-ireland',
    officialUrl: abdnUgApply,
    scope:
      'University of Aberdeen UCAS filing deadlines (15 Oct Medicine/Dentistry; 14 Jan equal consideration), interviews, and automatic GBP 6,000/yr Aberdeen Global Scholarship.',
    intake: '2026/27 & 2027/28 Academic Years',
    reviewed: reviewedWave33a,
    rules: [
      ...from(abdnUgApply, [
        {
          id: 'aberdeen-ucas-deadlines-and-interviews',
          kind: 'prepare',
          title: 'Submit via UCAS by 15 October (Medicine/Dentistry) or 14 January',
          detail:
            'Full-time undergraduate applications go through UCAS (part-time, non-graduating, and visiting students apply directly to Aberdeen). Medicine and Dentistry close at 6pm (UK time) on 15 October; all other degrees receive equal consideration when submitted by 6pm (UK time) on 14 January. Education, Medicine, and Music applicants may be invited to interview by email prior to any offer.',
          action: 'Verify UCAS deadlines and interview rules on abdn.ac.uk',
        },
      ]),
      ...from(abdnGlobalSchol, [
        {
          id: 'aberdeen-global-scholarship-eligibility',
          kind: 'confirm',
          title: 'Confirm automatic GBP 6,000/yr international UG waiver exclusions',
          detail:
            'New self-funded full-time on-campus international undergraduate entrants starting in 2026/27 or 2027/28 automatically receive the GBP 6,000/year Aberdeen Global Scholarship deducted on their CAS (no application needed). Medicine, Dentistry, and DPLP are excluded, and recipients cannot hold full external sponsorship or other Aberdeen scholarships except Development Trust awards.',
          action: 'Check Aberdeen Global Scholarship terms on abdn.ac.uk/study/funding/645',
        },
      ]),
    ],
  },

  // ── 19. Canada (Peer) — Lakehead University ───────────────────────────────
  {
    id: 'lakehead-university-undergraduate-and-intl-entrance',
    collegeSlug: 'lakehead-university',
    university: 'Lakehead University',
    name: 'Undergraduate Campus Application & International Entrance Scholarships',
    region: 'canada',
    officialUrl: lakeheadApply,
    scope:
      'Lakehead University Thunder Bay, Orillia, and Barrie STEM Hub undergraduate/graduate portals and automatic 2027–2028 International Undergraduate Entrance Scholarships.',
    intake: '2027–2028 Academic Year',
    reviewed: reviewedWave33a,
    rules: [
      ...from(lakeheadApply, [
        {
          id: 'lakehead-campus-and-portal-selection',
          kind: 'prepare',
          title: 'Choose Thunder Bay, Orillia, or Barrie STEM Hub and degree portal',
          detail:
            'Lakehead routes applicants by level through its Undergraduate Programs and Graduate Programs application guides across the Thunder Bay, Orillia, and Barrie STEM Hub campuses, with application tracking via Lakehead’s Check My Application Status and myPortal links.',
          action: 'Follow the Undergraduate or Graduate application route on lakeheadu.ca',
        },
      ]),
      ...from(lakeheadIntlSchol, [
        {
          id: 'lakehead-intl-automatic-entrance-grid',
          kind: 'confirm',
          title: 'Check automatic CAD 6,000–40,000 international entrance tiers (2027–28)',
          detail:
            'Non-Canadian high-school and international transfer entrants for 2027–2028 are automatically evaluated without a separate form: 90.0%+ / IB 35+ awards CAD 40,000 (CAD 10,000 x 4 years, renewable at 90% or step-down CAD 7,500/yr at 80.0%–89.9%); 80.0%–89.9% / IB 30–34 awards CAD 30,000 (CAD 7,500 x 4 years, renewable at 80%); and 75.0%–79.9% / IB 28–29 awards CAD 6,000 in Year 1 only.',
          action: 'Confirm international entrance scholarship rules on lakeheadu.ca',
        },
      ]),
    ],
  },

  // ── 20. Europe (Peer) — University of Warsaw (Poland) ─────────────────────
  {
    id: 'university-of-warsaw-irk-english-studies-admissions',
    collegeSlug: 'university-of-warsaw',
    university: 'University of Warsaw',
    name: 'English-Taught Degree Admissions (IRK/IRC) & Application Fees',
    region: 'europe',
    officialUrl: uwAdmRules,
    scope:
      'University of Warsaw Internet Recruitment of Candidates (IRK/IRC) registration, Act of 4 April 2025 foreign-admissions notice, and PLN 85/100 application fee rules.',
    intake: 'Academic Year 2026/2027',
    reviewed: reviewedWave33a,
    rules: [
      ...from(uwAdmRules, [
        {
          id: 'uw-irk-registration-and-2025-act',
          kind: 'confirm',
          title: 'Filter active English-taught programmes on IRC and check 2025 Act rules',
          detail:
            'Candidates register online through the University of Warsaw Internet Recruitment of Candidates (IRK/IRC) portal, filtering OFFER or REGISTRATION by active phase and Studies in English. UW highlights that Poland’s Act of 4 April 2025 changed admission rules for specified categories of foreign applicants to first-cycle, long-cycle, and second-cycle programmes — check current eligibility before registering.',
          action: 'Check active IRC rounds and foreign-diploma rules on rekrutacja.uw.edu.pl',
        },
      ]),
      ...from(uwAppFees, [
        {
          id: 'uw-irk-application-fee-pln',
          kind: 'prepare',
          title: 'Pay PLN 85 (or PLN 100 with exam/interview) via individual IRK account',
          detail:
            'UW charges PLN 85 per field of study (or PLN 100 where a written exam, oral exam, or qualification interview is required; language-check-only interviews stay at PLN 85) paid into the individual bank account generated inside IRK no later than the day after registration closes (transfer applicants are exempt).',
          action: 'Verify IRK payment instructions and deadlines on rekrutacja.uw.edu.pl',
        },
      ]),
    ],
  },

  // ── 21. Australia & NZ (Peer) — University of Southern Queensland (UniSQ) ─
  {
    id: 'unisq-international-application-and-agent-rules',
    collegeSlug: 'university-of-southern-queensland',
    university: 'University of Southern Queensland',
    name: 'International Coursework & Research Application (GS & Agent Rules)',
    region: 'australia-nz',
    officialUrl: unisqIntlApply,
    scope:
      'UniSQ zero application fee, mandatory UniSQ-approved agent rule for Africa/Middle East/sub-continent applicants, certified document list, and 10-year RPL credit limit.',
    intake: '2026–2027 Study Periods',
    reviewed: reviewedWave33a,
    rules: [
      ...from(unisqIntlApply, [
        {
          id: 'unisq-zero-fee-and-regional-agent-rule',
          kind: 'confirm',
          title: 'Check zero application fee and regional approved-agent requirement',
          detail:
            'UniSQ charges no application or assessment fee. However, applicants from Africa, the Middle East, and sub-continent countries must submit their application through a UniSQ-approved education representative; applicants from all other countries may apply directly or via an approved agent.',
          action: 'Confirm regional submission rules and approved agents on unisq.edu.au',
        },
        {
          id: 'unisq-certified-docs-and-rpl',
          kind: 'prepare',
          title: 'Prepare certified ID, English proof, transcripts, and RPL within 10 years',
          detail:
            'Submit clear colour certified copies of official photo ID, English proficiency evidence (if from a non-English-speaking country), senior high school (A-Level / Year 12) certificate and transcripts, all post-secondary transcripts, and work-experience evidence if applicable. Specified Recognition of Prior Learning (RPL) credit requires prior study completed within 10 years of application.',
          action: 'Review international documentation and Genuine Student steps on unisq.edu.au',
        },
      ]),
    ],
  },

  // ── 22. Russia & CIS (Peer) — Turin Polytechnic University in Tashkent ────
  {
    id: 'tput-tashkent-international-bsc-admissions',
    collegeSlug: 'turin-polytechnic-university-in-tashkent',
    university: 'Turin Polytechnic University in Tashkent',
    name: 'International Bachelor of Science (B.Sc.) Online Test & Exemptions',
    region: 'russia',
    officialUrl: turinIntl,
    scope:
      'TPUT Tashkent POLITO-aligned online portal, 42-question 90-minute English online admission test, GRE/GMAT/SAT/ACT exemptions, IELTS 4.5/5.5 thresholds, and EUR 3,300 annual B.Sc. tuition.',
    intake: '2026 International Admissions',
    reviewed: reviewedWave33a,
    rules: [
      ...from(turinIntl, [
        {
          id: 'tput-online-test-and-exemptions',
          kind: 'confirm',
          title: 'Take the 42-question English online test or meet GRE/GMAT/SAT/ACT thresholds',
          detail:
            'International applicants register online on the POLITO portal (Step 1), submit an electronic passport copy (Step 2), and sit the 90-minute, 42-question English online admission test (18 Math, 6 Comprehension, 6 Logic, 12 Physics; +1 correct, -0.25 wrong, 0 blank). Published exemptions (60/100 equivalence) include GRE General (153 Verbal / 144 Quantitative), GMAT (500), or SAT (500 EBRW / 500 Math — replaceable by ACT 20 — plus 500 each in SAT Subject Physics & Math).',
          action: 'Verify current exam dates and accepted certificates on turin.uz',
        },
        {
          id: 'tput-ielts-levels-and-tuition',
          kind: 'prepare',
          title: 'Check IELTS Academic 4.5 (Preparatory) / 5.5 (First Level) & EUR 3,300/yr tuition',
          detail:
            'TPUT sets IELTS Academic 4.5 for Preparatory Year entry and IELTS Academic 5.5 or higher to progress to First Level of the B.Sc. programmes (high admission-test scorers who satisfy the language standard may skip the Preparatory Year). Published B.Sc. annual tuition stands at EUR 3,300 per academic year across all B.Sc. tracks.',
          action: 'Confirm current IELTS rules and tuition schedule on turin.uz/international-students/',
        },
      ]),
    ],
  },
];
