// Wave 26A expansion — reviewed programme eligibility profiles for all 16 Wave 25B institutions
// plus University of Exeter (UK & Ireland), Bocconi University (Europe), University of Saskatchewan (Canada),
// Western Sydney University (Australia & NZ), American University of Sharjah (Middle East), and
// ITMO University (Russia & CIS) for 9/9 destination parity (22 routes total: 401 -> 423 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-14.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave26a = '2026-12-14';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 25B (16 institutions)
const muscAdm = 'https://education.musc.edu/admissions-aid';
const muscIntl = 'https://education.musc.edu/admissions-aid/apply/international-applicants';
const muscTest = 'https://education.musc.edu/admissions-aid/apply/test-score-submission';
const citadelAdm = 'https://www.citadel.edu/admissions/';
const citadelGrad = 'https://www.citadel.edu/graduatecollege/';
const citadelFees = 'https://www.citadel.edu/sbs/tuition-fees/';
const cstateAdm = 'https://www.cincinnatistate.edu/admissions-aid/';
const cstateAcad = 'https://www.cincinnatistate.edu/academics/';
const aacHow = 'https://www.artacademy.edu/admissions/how-to-apply/';
const aacTuition = 'https://www.artacademy.edu/money-matters/tuition/';
const pstccAdm = 'https://www.pstcc.edu/admissions/';
const pstccAcad = 'https://www.pstcc.edu/academics/';
const southAdm = 'https://www.south.edu/admissions/';
const southIntl = 'https://www.south.edu/admissions/international-students/';
const ccsUg = 'https://www.ccsdetroit.edu/admissions/choose-your-path/undergraduate/';
const ccsGrad = 'https://www.ccsdetroit.edu/admissions/choose-your-path/graduate/';
const ccsIntl = 'https://www.ccsdetroit.edu/admissions/choose-your-path/international/';
const wcccdSteps = 'https://www.wcccd.edu/steps-to-enroll';
const wcccdIntl = 'https://www.wcccd.edu/international-students';
const uthscApply = 'https://www.uthsc.edu/admissions/apply.php';
const swtnAdm = 'https://www.southwest.tn.edu/admissions/';
const swtnAcad = 'https://www.southwest.tn.edu/academics/';
const feuAdm = 'https://www.feu.edu.ph/admissions/';
const tupGrad = 'https://www.tup.edu.ph/pages/admission/graduate-programs';
const tupForeign = 'https://www.tup.edu.ph/pages/admission/foreign-students';
const uhsrProsp = 'https://www.uhsr.ac.in/prospectus';
const uhsrPhysio = 'https://www.uhsr.ac.in/college-physiotherapy';
const dlcsupvaProg = 'https://www.dlcsupva.ac.in/programmeprofile';
const dlcsupvaHist = 'https://www.dlcsupva.ac.in/UI/AboutUS/History.aspx';
const mkuProg = 'https://mkuniversity.ac.in/new/University/Programme_Offered';
const mkuIntl = 'https://mkuniversity.ac.in/new/international/index';
const tceBe = 'https://www.tce.edu/admission/be-btech';
const tceBarch = 'https://www.tce.edu/admission/barch';

// 6 Peer Destination Institutions (UK & Ireland, Europe, Canada, Australia & NZ, Middle East, Russia & CIS)
const exeterApply = 'https://www.exeter.ac.uk/undergraduate-degrees/apply/';
const exeterExcell = 'https://www.exeter.ac.uk/study/funding/exeterexcellence/';
const bocconiAdm = 'https://www.unibocconi.it/en/applying-bocconi/bachelor-and-law-programs/application-and-admissions';
const bocconiFund = 'https://www.unibocconi.it/en/applying-bocconi/bachelor-and-law-programs/funding';
const usaskApply = 'https://admissions.usask.ca/requirements/apply.php';
const usaskTuition = 'https://admissions.usask.ca/money/tuition.php';
const wsuHow = 'https://www.westernsydney.edu.au/international/applying/how-to-apply';
const wsuFees = 'https://www.westernsydney.edu.au/international/applying/fees-and-costs';
const ausBach = 'https://www.aus.edu/admissions/bachelors-degrees';
const ausTuition = 'https://www.aus.edu/admissions/bachelors-degrees/undergraduate-tuition-and-fees';
const itmoFree = 'https://abit.itmo.ru/en/page/154';
const itmoNews = 'https://news.itmo.ru/en/news/14648/';

export const WAVE26A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. USA — Medical University of South Carolina (MUSC) ──────────────────
  {
    id: 'musc-health-sciences-admissions-and-international',
    collegeSlug: 'medical-university-of-south-carolina',
    university: 'Medical University of South Carolina (MUSC)',
    name: 'Health Sciences Undergraduate, Graduate & Professional Degrees (Six Colleges)',
    region: 'usa',
    officialUrl: muscAdm,
    scope:
      'MUSC online admissions with SC resident preference, program-specific score routing, NACES evaluations, TOEFL code 5407, and F-1 I-20 rules.',
    intake: 'Program-Specific Cycles (2026–2027)',
    reviewed: reviewedWave26a,
    rules: [
      ...from(muscAdm, [
        {
          id: 'musc-online-application-and-sc-preference',
          kind: 'prepare',
          title: 'Submit the online MUSC application, non-refundable processing fee, and confirm SC residency preference',
          detail:
            'Apply through the Office of University Admissions and pay the non-refundable processing fee; each MUSC college evaluates program prerequisites and academic records, and as a state-assisted institution MUSC gives preference to South Carolina residents.',
          action: 'Check your target MUSC college prerequisites and deadlines on education.musc.edu/admissions-aid',
        },
      ]),
      ...from(muscTest, [
        {
          id: 'musc-score-submission-codes',
          kind: 'confirm',
          title: 'Route official required test scores directly to MUSC or the designated application service',
          detail:
            'Official scores (including MCAT, DAT, GRE, GMAT, or TOEFL as required by the specific MUSC college) must be submitted directly from the testing agency or designated central application service.',
          action: 'Verify required exams and institution codes on education.musc.edu/admissions-aid/apply/test-score-submission',
        },
      ]),
      ...from(muscIntl, [
        {
          id: 'musc-international-naces-toefl-i20',
          kind: 'confirm',
          title: 'International F-1 applicants: NACES evaluation, TOEFL code 5407, and campus-only I-20 rule',
          detail:
            'International applicants submit official transcripts from every college attended, certified English translations and NACES member credential evaluations where required by the program, official TOEFL scores using ETS institution code 5407, and F-1 Declaration of Finances documentation for Form I-20 issuance (online programs cannot issue I-20 forms).',
          action: 'Confirm program eligibility for F-1 sponsorship and NACES requirements on education.musc.edu/admissions-aid/apply/international-applicants',
        },
      ]),
    ],
  },

  // ── 2. USA — The Citadel (Charleston, SC) ─────────────────────────────────
  {
    id: 'the-citadel-corps-of-cadets-and-graduate-college',
    collegeSlug: 'the-citadel',
    university: 'The Citadel',
    name: 'South Carolina Corps of Cadets & The Citadel Graduate College',
    region: 'usa',
    officialUrl: citadelAdm,
    scope:
      'Residential SC Corps of Cadets undergraduate entry, evening/online Citadel Graduate College tracks, and 2026–27 annual tuition rates.',
    intake: 'Fall & Spring Cycles (2026–2027)',
    reviewed: reviewedWave26a,
    rules: [
      ...from(citadelAdm, [
        {
          id: 'citadel-corps-and-undergraduate-tracks',
          kind: 'prepare',
          title: 'Choose between the residential SC Corps of Cadets, Degree Completion, or veteran day pathways',
          detail:
            'Undergraduate applicants apply to the residential South Carolina Corps of Cadets (first-year or transfer, with optional ROTC commissioning where roughly 1 in 3 cadets commission) or through Degree Completion Programs and veteran day pathways via The Citadel Admissions.',
          action: 'Review undergraduate pathway requirements and application steps on citadel.edu/admissions/',
        },
      ]),
      ...from(citadelGrad, [
        {
          id: 'citadel-graduate-college-programs',
          kind: 'confirm',
          title: 'Civilian, veteran, and working learners apply through The Citadel Graduate College',
          detail:
            'The Citadel Graduate College offers 25+ graduate degree programs with over 15 concentration options, 9 graduate certificate programs, and 12 degree completion programs delivered weekly in the evening or 100% online.',
          action: 'Check program-specific graduate prerequisites on citadel.edu/graduatecollege/',
        },
      ]),
      ...from(citadelFees, [
        {
          id: 'citadel-2026-27-annual-cadet-tuition',
          kind: 'confirm',
          title: 'Review 2026–27 annual SC Corps of Cadets tuition (USD 13,140 in-state / USD 40,407 non-resident)',
          detail:
            'Published 2026–27 annual SC Corps of Cadets tuition is USD 13,140 for South Carolina residents and USD 40,407 for non-residents (flat rate for 12–21 credit hours), alongside annual Room & Board (USD 11,245), Leadership Lab Fee (USD 1,250 freshmen / USD 1,150 upperclass), and Quartermaster Deposit (USD 9,300 freshmen / USD 3,124 upperclass).',
          action: 'Verify residency classification and school-specific excellence fees on citadel.edu/sbs/tuition-fees/',
        },
      ]),
    ],
  },

  // ── 3. USA — Cincinnati State Technical and Community College ─────────────
  {
    id: 'cincinnati-state-associate-bachelor-and-transfer',
    collegeSlug: 'cincinnati-state-technical-and-community-college',
    university: 'Cincinnati State Technical and Community College',
    name: 'Associate Degrees, Bachelor’s Degrees, Certificates & Transfer Pathways',
    region: 'usa',
    officialUrl: cstateAdm,
    scope:
      'Cincinnati State online admissions across New, Transfer, CCP, Veteran, and International tracks plus four credit-bearing divisions.',
    intake: 'Academic Term Cycles',
    reviewed: reviewedWave26a,
    rules: [
      ...from(cstateAdm, [
        {
          id: 'cstate-applicant-tracks-and-international',
          kind: 'prepare',
          title: 'Select your applicant category (New, Transfer, CCP, Veteran, or International) in Admissions & Aid',
          detail:
            'Cincinnati State provides dedicated enrollment workflows for New Students, Transfer, Returning, Visiting, College Credit Plus (CCP), Career Tech, Military & Veteran, Permanent Resident / Refugee / Asylee / DACA, and International applicants, plus a Net Price Calculator and Bursar tuition residency guidance.',
          action: 'Start your online application and check term steps on cincinnatistate.edu/admissions-aid/',
        },
      ]),
      ...from(cstateAcad, [
        {
          id: 'cstate-four-divisions-and-offerings',
          kind: 'confirm',
          title: 'Confirm degree and certificate requirements across four credit-bearing academic divisions',
          detail:
            'Cincinnati State offers more than 170 degree and certificate programs (including Bachelor degrees, associate’s degrees, certificates, online learning, and cooperative education) across four academic divisions serving the Clifton, Middletown, and Harrison campuses.',
          action: 'Check selective health or technical program prerequisites on cincinnatistate.edu/academics/',
        },
      ]),
    ],
  },

  // ── 4. USA — Art Academy of Cincinnati (AAC) ──────────────────────────────
  {
    id: 'art-academy-of-cincinnati-bfa-as-and-maae',
    collegeSlug: 'art-academy-of-cincinnati',
    university: 'Art Academy of Cincinnati',
    name: 'BFA, Associate of Science in Graphic Design & MA in Art Education',
    region: 'usa',
    officialUrl: aacHow,
    scope:
      'AAC App / Common App, 8–15 piece SlideRoom portfolio, test-optional 2.5 GPA rule (ACT 22+ / SAT 1060+ if below), deadlines, and USD 38,625 annual tuition.',
    intake: 'Fall (Jul 1) & Spring (Dec 1)',
    reviewed: reviewedWave26a,
    rules: [
      ...from(aacHow, [
        {
          id: 'aac-portfolio-and-test-optional-gpa',
          kind: 'prepare',
          title: 'Submit AAC App or Common App, 8–15 original works portfolio, and 2.5+ unweighted GPA (or 3.0 UG for MA)',
          detail:
            'Applicants submit an 8–15 work portfolio via SlideRoom, in-person review, National Portfolio Day, or virtual appointment (at most two slots for sketchbook pages online). AAC is test-optional for students meeting the 2.5 unweighted high school GPA threshold (applicants below 2.5 may submit ACT 22+ or SAT 1060+); Master of Arts in Art Education entry requires a 3.0 cumulative undergraduate GPA. Final high school transcripts are due July 1 (Fall) and December 1 (Spring).',
          action: 'Review portfolio upload rules and transfer credit submissions on artacademy.edu/admissions/how-to-apply/',
        },
        {
          id: 'aac-international-english-and-financial-docs',
          kind: 'confirm',
          title: 'International applicants: translated records, passport/visa copies, financial docs & English proficiency',
          detail:
            'International candidates submit English-translated academic materials, passport or visa copies, financial documentation, and an English Language Proficiency assessment alongside the application and portfolio; DACA and undocumented students are classified as domestic applicants.',
          action: 'Confirm international document steps directly on artacademy.edu/admissions/how-to-apply/',
        },
      ]),
      ...from(aacTuition, [
        {
          id: 'aac-annual-tuition-and-mandatory-fees',
          kind: 'confirm',
          title: 'Budget for published full-time tuition (USD 38,625/year) and annual mandatory fees',
          detail:
            'AAC publishes full-time tuition of USD 38,625 per year (USD 19,312.50 per semester), plus an Annual Student Services Fee of USD 1,800 (USD 900/semester) and Annual Technology Fee of USD 1,600 (USD 800/semester), with four-installment Fall and Spring semester payment plans.',
          action: 'Confirm active tuition schedules and payment dates on artacademy.edu/money-matters/tuition/',
        },
      ]),
    ],
  },

  // ── 5. USA — Pellissippi State Community College (Knoxville, TN) ──────────
  {
    id: 'pellissippi-state-associate-and-transfer-admissions',
    collegeSlug: 'pellissippi-state-community-college',
    university: 'Pellissippi State Community College',
    name: 'Associate Degrees (A.A., A.F.A., A.S., A.S.T., A.A.S.) & Certificates',
    region: 'usa',
    officialUrl: pstccAdm,
    scope:
      'Start Strong Center checklist, transfer pathways (Rocky Top Transfer & Transfer Hub), Prior Learning Assessment, English for Speakers of Other Languages, and six schools.',
    intake: 'Academic Term Cycles',
    reviewed: reviewedWave26a,
    rules: [
      ...from(pstccAdm, [
        {
          id: 'pstcc-start-strong-and-international',
          kind: 'prepare',
          title: 'Follow the Start Strong Center enrollment checklist, transfer resources, and international tracks',
          detail:
            'New applicants apply online and complete Start Strong Center steps covering advising, financial aid, citizenship verification, residency classification, and entrance testing where applicable, with Rocky Top Transfer, Transfer Hub, Dual Enrollment, Adult Learner, Prior Learning Assessment, International Admissions, Credential Evaluation, and English for Speakers of Other Languages support.',
          action: 'Review admission checklists and deadlines on pstcc.edu/admissions/',
        },
      ]),
      ...from(pstccAcad, [
        {
          id: 'pstcc-six-schools-and-credentials',
          kind: 'confirm',
          title: 'Verify degree and certificate pathways across four Knoxville-area campuses and six schools',
          detail:
            'Pellissippi State awards A.A., A.F.A., A.S., A.S.T., and A.A.S. degrees plus certificates across Hardin Valley, Blount County, Magnolia Avenue, Strawberry Plains, and Online delivery through six academic schools.',
          action: 'Check selective nursing or technical program entry requirements on pstcc.edu/academics/',
        },
      ]),
    ],
  },

  // ── 6. USA — South College (Knoxville, TN) ────────────────────────────────
  {
    id: 'south-college-knoxville-quarter-admissions-and-international',
    collegeSlug: 'south-college-knoxville',
    university: 'South College',
    name: 'Certificate, Associate, Bachelor’s, Master’s & Doctoral Quarter-System Programs',
    region: 'usa',
    officialUrl: southAdm,
    scope:
      'Four annual quarter starts, tiered non-refundable application fees (USD 50/60/95), transfer 2.0 GPA rule, and 30-day international TOEFL/NACES steps.',
    intake: 'Quarterly (Sep/Oct, Jan, Apr, Jun)',
    reviewed: reviewedWave26a,
    rules: [
      ...from(southAdm, [
        {
          id: 'south-college-application-fees-and-transfer',
          kind: 'prepare',
          title: 'Apply for one of four quarterly starts and pay the program-tiered application fee (USD 50 / USD 60 / USD 95)',
          detail:
            'South College operates on the quarter system with terms beginning in September/October, January, April, and June. Non-refundable application fees are USD 50 for most programs, USD 60 for PharmD and DPT, and USD 95 for Physician Assistant; general transfer admission requires a high school diploma or GED plus at least 23 quarter or 15 semester college credits with a 2.0+ GPA.',
          action: 'Check specific health-professions admission thresholds on south.edu/admissions/',
        },
      ]),
      ...from(southIntl, [
        {
          id: 'south-college-international-30-day-toefl-naces',
          kind: 'confirm',
          title: 'International applicants: submit TOEFL (80 iBT), SAT/ACT or entrance test, and NACES evaluation (UG: 30 days prior)',
          detail:
            'International candidates submit all required documents at least 30 days before term registration for undergraduate general admission (graduate program consideration dates vary by program), including the application fee (USD 50 undergraduate / USD 60 graduate), TOEFL (80 iBT, 550 PBT, or 213 CBT unless exempt), SAT/ACT or college entrance exam for undergraduate entry, and NACES-certified English translations and equivalency evaluations.',
          action: 'Verify international F-1 checklist items on south.edu/admissions/international-students/',
        },
      ]),
    ],
  },

  // ── 7. USA — College for Creative Studies (CCS, Detroit, MI) ──────────────
  {
    id: 'ccs-detroit-undergraduate-graduate-and-international',
    collegeSlug: 'college-for-creative-studies',
    university: 'College for Creative Studies',
    name: 'BFA, MFA, MA & Online MPS (incl. UX Design) Admissions',
    region: 'usa',
    officialUrl: ccsUg,
    scope:
      'Free test-blind CCS / Common App UG entry (5–12 SlideRoom portfolio, USD 10 upload fee), graduate deadlines, April 1 international cutoff, and USD 1,500 grant.',
    intake: 'Fall (Dec 1 / Feb 1 / Apr 1) & Winter',
    reviewed: reviewedWave26a,
    rules: [
      ...from(ccsUg, [
        {
          id: 'ccs-ug-test-blind-portfolio-and-deadlines',
          kind: 'prepare',
          title: 'Apply test-blind via the free CCS portal or Common App with transcripts (or GED) and a 5–12 work SlideRoom portfolio',
          detail:
            'Undergraduate applicants apply via the free CCS portal or Common App without SAT/ACT scores (test-blind), submitting high school/college transcripts (or official GED) and a 5–12 work portfolio on SlideRoom (SlideRoom portfolio upload carries a USD 10 fee; informal review is available if unable to upload). Deadlines are Early Action December 1, Regular Decision February 1, Rolling April 1, and Winter November 1.',
          action: 'Check major-specific portfolio guidance on ccsdetroit.edu/admissions/choose-your-path/undergraduate/',
        },
      ]),
      ...from(ccsGrad, [
        {
          id: 'ccs-grad-native-portal-and-deadlines',
          kind: 'confirm',
          title: 'Graduate applicants apply via the free CCS portal by Priority Jan 15 or General Feb 15',
          detail:
            'Graduate candidates submit transcripts, resume/CV, two recommendation letters, and a program-specific SlideRoom portfolio or slide deck plus statement of purpose through the free CCS native portal (Priority January 15, General February 15, Rolling after April 1).',
          action: 'Confirm MFA, MA, or MPS portfolio instructions on ccsdetroit.edu/admissions/choose-your-path/graduate/',
        },
      ]),
      ...from(ccsIntl, [
        {
          id: 'ccs-international-april-1-and-grant',
          kind: 'confirm',
          title: 'International applicants: April 1 final deadline, U.S. tuition parity & USD 1,500 International Student Grant',
          detail:
            'International students face a final April 1 deadline, pay the same tuition rate as U.S. students, are automatically reviewed for CCS merit scholarships (2.5 cumulative GPA renewal), and receive the annual USD 1,500 International Student Grant in the first semester of enrollment each academic year.',
          action: 'Verify English proficiency minimums and I-20 requirements on ccsdetroit.edu/admissions/choose-your-path/international/',
        },
      ]),
    ],
  },

  // ── 8. USA — Wayne County Community College District (Detroit, MI) ────────
  {
    id: 'wcccd-detroit-enrollment-and-international',
    collegeSlug: 'wayne-county-community-college-district',
    university: 'Wayne County Community College District',
    name: 'Associate Degrees, Career Certificates & Transfer Programs (Five Campuses)',
    region: 'usa',
    officialUrl: wcccdSteps,
    scope:
      'WCCCD application, campus assessment testing, academic advising, tuition payment, and International Programs & Global Partnership steps.',
    intake: 'Academic Term Cycles',
    reviewed: reviewedWave26a,
    rules: [
      ...from(wcccdSteps, [
        {
          id: 'wcccd-steps-to-enroll-and-assessment',
          kind: 'prepare',
          title: 'Submit admission application, complete assessment testing before registration, and meet an advisor',
          detail:
            'Domestic applicants submit the WCCCD admission application, take assessment testing at campus prior to course registration, meet with an academic advisor, and arrange semester tuition payment (district residents aged 60+ qualify for space-available tuition waivers).',
          action: 'Complete each enrollment step on wcccd.edu/steps-to-enroll',
        },
      ]),
      ...from(wcccdIntl, [
        {
          id: 'wcccd-international-affidavit-and-office',
          kind: 'confirm',
          title: 'International applicants submit application and affidavit of support to the International Programs Office',
          detail:
            'International candidates complete the WCCCD application and affidavit of support forms and submit supporting documentation to the International Programs and Global Partnership Office at 801 W. Fort Street, Detroit, MI 48226.',
          action: 'Check international deadlines and F-1 documentation on wcccd.edu/international-students',
        },
      ]),
    ],
  },

  // ── 9. USA — University of Tennessee Health Science Center (Memphis, TN) ──
  {
    id: 'uthsc-memphis-central-application-services',
    collegeSlug: 'university-of-tennessee-health-science-center',
    university: 'University of Tennessee Health Science Center',
    name: 'Six Health Sciences Colleges (Dentistry, Graduate, Health Professions, Medicine, Nursing, Pharmacy)',
    region: 'usa',
    officialUrl: uthscApply,
    scope:
      'Mandatory central application services (AMCAS, ADEA AADSAS, CASPA, CSDCAS, NursingCAS, OTCAS, PharmCAS, PTCAS, UniCAS) and document routing rules.',
    intake: 'Program-Specific CAS Cycles',
    reviewed: reviewedWave26a,
    rules: [
      ...from(uthscApply, [
        {
          id: 'uthsc-mandatory-cas-portal-mapping',
          kind: 'prepare',
          title: 'Apply exclusively through your program’s designated Central Application Service (CAS)',
          detail:
            'Every UTHSC academic program requires submitting an application through its required central service — AMCAS (MD, MD/PhD), ADEA AADSAS (DDS, DDS/PhD), CASPA (MMS-PA), CSDCAS (AuD, MSSLP), NursingCAS (BSN, DNP, Nursing Science PhD; RN-to-BSN uses the Nursing Application), OTCAS (MOT, OTD), PharmCAS (PharmD, PharmD/PhD), PTCAS (DPT), or UniCAS (BSDH, BSMLS, Graduate Health Sciences MS/PhD, and allied health tracks).',
          action: 'Match your exact degree to its CAS portal on uthsc.edu/admissions/apply.php',
        },
        {
          id: 'uthsc-direct-document-routing-warning',
          kind: 'confirm',
          title: 'Route all official transcripts and test scores to the CAS — do not send directly to UTHSC',
          detail:
            'UTHSC explicitly warns that all official transcripts, test scores, and supporting materials must be submitted through the program’s central application service; sending records directly to UTHSC prior to admission may prevent an application from being considered complete. International applicants also verify university requirements, fees, deposits, and international student rules with the UTHSC Office of Admissions in Memphis.',
          action: 'Verify CAS deadlines and international documentation on uthsc.edu/admissions/apply.php',
        },
      ]),
    ],
  },

  // ── 10. USA — Southwest Tennessee Community College (Memphis, TN) ─────────
  {
    id: 'southwest-tennessee-community-college-admissions',
    collegeSlug: 'southwest-tennessee-community-college',
    university: 'Southwest Tennessee Community College',
    name: 'Associate Degrees, Stacked 2-for-1 Certificates & Tennessee Transfer Pathways',
    region: 'usa',
    officialUrl: swtnAdm,
    scope:
      'Southwest Admissions online checklist, citizenship/residency verification, Tennessee Promise/Reconnect & Transfer Pathways, and 110+ programs.',
    intake: 'Academic Term Cycles',
    reviewed: reviewedWave26a,
    rules: [
      ...from(swtnAdm, [
        {
          id: 'swtn-admissions-checklist-and-international',
          kind: 'prepare',
          title: 'Complete the Southwest online application, citizenship verification, advising, and orientation',
          detail:
            'Domestic students apply online and complete enrollment verification, academic advising, and orientation (with Tennessee Transfer Pathways, Tennessee Promise, and Tennessee Reconnect options for eligible residents); international students follow Southwest’s International Student enrollment checklist through the Office of Admissions and Records in Memphis.',
          action: 'Follow the enrollment checklist on southwest.tn.edu/admissions/',
        },
      ]),
      ...from(swtnAcad, [
        {
          id: 'swtn-stacked-credentials-and-pla',
          kind: 'confirm',
          title: 'Review 110+ programs, stacked 2-for-1 certificate-to-degree tracks, and Prior Learning Assessment',
          detail:
            'Operating as a Tennessee Board of Regents institution at 5983 Macon Cove in Memphis, Southwest offers 110+ programs of study and 150+ on-campus, online, and hybrid credentials including stacked “2-for-1” certificate-to-degree pathways and Prior Learning Assessment.',
          action: 'Verify selective allied health or nursing admission steps on southwest.tn.edu/academics/',
        },
      ]),
    ],
  },

  // ── 11. East & SE Asia — Far Eastern University (FEU), Manila ─────────────
  {
    id: 'feu-manila-admissions-and-regional-testing',
    collegeSlug: 'far-eastern-university-manila',
    university: 'Far Eastern University',
    name: 'Undergraduate, Graduate, Juris Doctor & Teacher Certificate Admissions (Manila & Makati)',
    region: 'east-southeast-asia',
    officialUrl: feuAdm,
    scope:
      'FEU Admissions online application, Regional Testing Centers, Tamaraw Easy Assist Hub (TEAH), Admissions Virtual Office, and Cost & Aid resources.',
    intake: 'Academic Calendar Intakes',
    reviewed: reviewedWave26a,
    rules: [
      ...from(feuAdm, [
        {
          id: 'feu-online-admissions-and-testing-centers',
          kind: 'prepare',
          title: 'Apply via FEU Admissions for Undergraduate, Graduate, Juris Doctor, or Teacher Certificate tracks',
          detail:
            'Prospective students apply online through FEU Admissions for programs across FEU Manila (Sampaloc) and FEU Makati, with testing and onboarding supported through Regional Testing Centers, the Tamaraw Easy Assist Hub (TEAH), and the FEU Admissions Virtual Office via ZOOM.',
          action: 'Check active admission procedures and Regional Testing Centers on feu.edu.ph/admissions/',
        },
        {
          id: 'feu-cost-aid-and-international-inquiries',
          kind: 'confirm',
          title: 'Review FEU Scholarship Grants, Financial Assistance, Tuition & Payment Guide, and International Office links',
          detail:
            'FEU’s Admissions and Financial Assistance hub links directly to Scholarship Grants, Financial Assistance, Tuition and Fees, Payment Guide, Enrollment FAQs, and Academic Offices including the FEU International Relations Office — confirm international admission procedures directly with FEU Admissions.',
          action: 'Confirm tuition, financial assistance, and international steps on feu.edu.ph/admissions/',
        },
      ]),
    ],
  },

  // ── 12. East & SE Asia — Technological University of the Philippines (TUP) ──
  {
    id: 'tup-manila-graduate-and-foreign-student-admissions',
    collegeSlug: 'technological-university-of-the-philippines',
    university: 'Technological University of the Philippines',
    name: 'TUP Manila Graduate (TUPGPAT) & Foreign Student Admissions (Ermita)',
    region: 'east-southeast-asia',
    officialUrl: tupGrad,
    scope:
      'Graduate dossier + TUPGPAT fees (PHP 900 Master’s / PHP 1,050 Doctoral) and foreign student exam fees (USD 50/75/100) + 9(f) Student Visa steps.',
    intake: 'Academic Year Term Intakes',
    reviewed: reviewedWave26a,
    rules: [
      ...from(tupGrad, [
        {
          id: 'tup-graduate-dossier-and-tupgpat',
          kind: 'prepare',
          title: 'Submit graduate dossier to Ermita Office of Graduate Program and schedule TUPGPAT (PHP 900 / PHP 1,050)',
          detail:
            'Graduate applicants submit the TUP application form with a 100+ word essay, certified Transcript of Records, two sealed recommendation letters, and ID photos to the Office of Graduate Program in Ermita, then pay for and schedule the TUPGPAT (PHP 900 Master’s / PHP 1,050 Doctoral).',
          action: 'Verify active TUPGPAT schedules and form packets on tup.edu.ph/pages/admission/graduate-programs',
        },
      ]),
      ...from(tupForeign, [
        {
          id: 'tup-foreign-student-exam-and-9f-visa',
          kind: 'confirm',
          title: 'Foreign students: college evaluation, entrance test (USD 50/75/100), acceptance notice & 9(f) Student Visa',
          detail:
            'Foreign applicants submit high school or college transcripts and diplomas for college evaluation, pass the TUP entrance examination (USD 50/75/100 fee), obtain a notice of acceptance, and prepare authenticated scholastic, financial, passport, and police-clearance records for a Philippine 9(f) Student Visa with the Office of Student Affairs.',
          action: 'Confirm foreign student checklists and embassy authentication rules on tup.edu.ph/pages/admission/foreign-students',
        },
      ]),
    ],
  },

  // ── 13. India — Pt. B.D. Sharma Univ. of Health Sciences (UHSR), Rohtak ───
  {
    id: 'uhsr-rohtak-health-sciences-prospectus-and-physiotherapy',
    collegeSlug: 'pt-b-d-sharma-university-of-health-sciences-rohtak',
    university: 'Pandit Bhagwat Dayal Sharma University of Health Sciences, Rohtak',
    name: 'Health Sciences Constituent Programmes, BPT/MPT Intakes & Prospectuses',
    region: 'india',
    officialUrl: uhsrProsp,
    scope:
      'UHSR Rohtak official prospectus notices (incl. 2026–27 announcements) and constituent College of Physiotherapy BPT (66 seats) & MPT intakes.',
    intake: '2026–2027 Academic Session',
    reviewed: reviewedWave26a,
    rules: [
      ...from(uhsrProsp, [
        {
          id: 'uhsr-official-prospectus-notices',
          kind: 'prepare',
          title: 'Monitor course-specific 2026–27 prospectuses and admission portal notices on uhsr.ac.in',
          detail:
            'UHSR publishes session-wise admission prospectuses (including 2026–27 prospectus notices), academic notifications, and admission portal links directly on uhsr.ac.in.',
          action: 'Download the active prospectus for your exact course on uhsr.ac.in/prospectus',
        },
      ]),
      ...from(uhsrPhysio, [
        {
          id: 'uhsr-college-of-physiotherapy-bpt-mpt',
          kind: 'confirm',
          title: 'College of Physiotherapy: 5-year BPT (66 seats) and 4-speciality MPT (11 seats each, NCAHP 2025)',
          detail:
            'UHSR’s constituent College of Physiotherapy offers a 5-year BPT (including 1-year compulsory internship, 66 seats) and MPT across Musculoskeletal, Sports, Cardiopulmonary, and Neurological Sciences (11 seats per speciality) under the NCAHP 2025 competency-based curriculum.',
          action: 'Review physiotherapy curriculum and eligibility notices on uhsr.ac.in/college-physiotherapy',
        },
      ]),
    ],
  },

  // ── 14. India — DLCSUPVA, Rohtak ──────────────────────────────────────────
  {
    id: 'dlcsupva-rohtak-design-film-architecture-and-visual-arts',
    collegeSlug: 'dlcsupva-rohtak',
    university: 'Dada Lakhmi Chand State University of Performing and Visual Arts, Rohtak',
    name: 'UG, PG, Ph.D., Diploma & Certificate Programmes Across Four Faculties',
    region: 'india',
    officialUrl: dlcsupvaProg,
    scope:
      'DLCSUPVA Apply Online portal, CBCS & NEP 2020 ordinances, Haryana reservation policy, and four specialized arts/design/film/planning faculties.',
    intake: 'Annual Academic Session',
    reviewed: reviewedWave26a,
    rules: [
      ...from(dlcsupvaProg, [
        {
          id: 'dlcsupva-apply-online-and-nep-ordinances',
          kind: 'prepare',
          title: 'Apply via DLCSUPVA Apply Online following UG/PG/Ph.D. prospectuses and NEP 2020 ordinances',
          detail:
            'DLCSUPVA administers Under Graduate, Post Graduate, Ph.D., Diploma, and Certificate admissions through its Apply Online and Online Fee Portal under CBCS, National Education Policy (NEP) 2020 ordinances, and state reservation norms.',
          action: 'Check current prospectuses and NEP schemes on dlcsupva.ac.in/programmeprofile',
        },
      ]),
      ...from(dlcsupvaHist, [
        {
          id: 'dlcsupva-four-specialized-faculties',
          kind: 'confirm',
          title: 'Select your target department across Design, Film & TV, Planning & Architecture, or Visual Arts',
          detail:
            'Established under Haryana Act No. 24 of 2014 (AISHE code U-0751), DLCSUPVA organizes departments across Faculty of Design, Faculty of Film and Television, Faculty of Planning and Architecture, and Faculty of Visual Arts.',
          action: 'Confirm faculty-specific portfolio or aptitude requirements on dlcsupva.ac.in/UI/AboutUS/History.aspx',
        },
      ]),
    ],
  },

  // ── 15. India — Madurai Kamaraj University (MKU), Madurai ─────────────────
  {
    id: 'madurai-kamaraj-university-pg-research-and-international',
    collegeSlug: 'madurai-kamaraj-university',
    university: 'Madurai Kamaraj University',
    name: 'Campus Postgraduate, PG Diploma & Ph.D. Programmes (CBCS & International Office)',
    region: 'india',
    officialUrl: mkuProg,
    scope:
      'MKU campus PG/Ph.D. CBCS offerings across 20 Schools and International Students Affairs online application & scholarship coordination.',
    intake: 'Annual Academic Session',
    reviewed: reviewedWave26a,
    rules: [
      ...from(mkuProg, [
        {
          id: 'mku-campus-pg-and-phd-cbcs',
          kind: 'prepare',
          title: 'Check department-wise PG, PG Diploma, and Ph.D. listings under CBCS on mkuniversity.ac.in',
          detail:
            'Madurai Kamaraj University delivers campus postgraduate (M.A., M.Sc., M.B.A., M.C.A., M.Com., M.Ed., M.P.Ed.), PG Diploma, and doctoral programmes under CBCS ordinances across its academic schools and centres.',
          action: 'Verify current session admission notifications and eligibility on mkuniversity.ac.in/new/University/Programme_Offered',
        },
      ]),
      ...from(mkuIntl, [
        {
          id: 'mku-international-students-affairs',
          kind: 'confirm',
          title: 'International applicants apply via MKU’s International Students portal and coordinate with Madurai 625 021 office',
          detail:
            'Foreign candidates follow MKU’s International Students Guidelines for Admissions, Online Application, and Scholarship pages, coordinating queries with Director International Students Affairs (Madurai 625 021).',
          action: 'Check international guidelines and online application links on mkuniversity.ac.in/new/international/index',
        },
      ]),
    ],
  },

  // ── 16. India — Thiagarajar College of Engineering (TCE), Madurai ─────────
  {
    id: 'tce-madurai-be-btech-and-barch-admissions',
    collegeSlug: 'thiagarajar-college-of-engineering-madurai',
    university: 'Thiagarajar College of Engineering, Madurai',
    name: 'B.E., B.Tech. (Anna University Single Window) & B.Arch. (NATA) Admissions',
    region: 'india',
    officialUrl: tceBe,
    scope:
      'Anna University single window B.E./B.Tech. allotment from Tamil Nadu HSE ranks and B.Arch. admission requiring 10+2 Maths (50%) & NATA (70/200).',
    intake: 'Annual Anna University Single Window',
    reviewed: reviewedWave26a,
    rules: [
      ...from(tceBe, [
        {
          id: 'tce-anna-university-single-window-be-btech',
          kind: 'prepare',
          title: 'B.E. / B.Tech. admission runs through Anna University’s single window system on Tamil Nadu HSE ranks',
          detail:
            'Undergraduate B.E. and B.Tech. seats at TCE Madurai are allotted through the Anna University single window system based on state-wise ranks calculated from Tamil Nadu Higher Secondary Examination marks, incorporating Government of Tamil Nadu reservations and other-state candidate provisions.',
          action: 'Check branch-wise intake and reservation details on tce.edu/admission/be-btech',
        },
      ]),
      ...from(tceBarch, [
        {
          id: 'tce-barch-nata-eligibility',
          kind: 'confirm',
          title: 'B.Arch. applicants need 10+2 HSE (50% aggregate with Mathematics) and 70/200 in NATA via Anna University',
          detail:
            'Admission to TCE’s B.Arch. programme requires passing the 10+2 Higher Secondary Examination with 50% aggregate marks and Mathematics as a subject of study, plus obtaining 70 marks out of 200 in NATA (National Aptitude Test for Architecture), allotted through the single window system of Anna University with Government of Tamil Nadu reservations.',
          action: 'Verify B.Arch. NATA eligibility and counselling notices on tce.edu/admission/barch',
        },
      ]),
    ],
  },

  // ── 17. UK & Ireland — University of Exeter (Peer Route) ──────────────────
  {
    id: 'university-of-exeter-ucas-undergraduate-and-scholarships',
    collegeSlug: 'university-of-exeter',
    university: 'University of Exeter',
    name: 'Full-Time Undergraduate Degrees (UCAS E84 EXETR & Exeter Excellence 2027/28)',
    region: 'uk-ireland',
    officialUrl: exeterApply,
    scope:
      'UCAS code E84 EXETR, Medicine Oct 15 deadline, Cornwall campus code C, documentary verification, and GBP 15,000/yr Exeter Excellence Scholarships.',
    intake: 'September 2027 Entry',
    reviewed: reviewedWave26a,
    rules: [
      ...from(exeterApply, [
        {
          id: 'exeter-ucas-code-and-deadlines',
          kind: 'prepare',
          title: 'Apply via UCAS (code E84 EXETR; Campus Code C for Penryn, Cornwall) by equal consideration or Oct 15 Medicine cutoff',
          detail:
            'Full-time undergraduate applications are submitted via UCAS (up to five choices; Exeter institution code E84 EXETR) between 1 September and the UCAS equal consideration deadline, or by 15 October for Medicine. Courses at Penryn Campus, Cornwall require selecting Campus Code C; Modern Languages and Liberal Arts applicants must specify subject areas. Documentary proof of qualifications is required upon firm acceptance if not UCAS-verified.',
          action: 'Review UCAS instructions and assessment criteria on exeter.ac.uk/undergraduate-degrees/apply/',
        },
      ]),
      ...from(exeterExcell, [
        {
          id: 'exeter-excellence-2027-28-scholarships',
          kind: 'confirm',
          title: 'International September 2027 offer holders: apply early for Exeter Excellence Scholarships (GBP 15,000/yr UG)',
          detail:
            'For 2027/28 entry, Exeter is offering 150 Exeter Excellence Undergraduate Scholarships (GBP 15,000 each year as an international tuition fee reduction) and 150 Postgraduate Taught Scholarships (GBP 15,000 first-year tuition fee reduction); candidates apply after receiving an offer for an eligible programme.',
          action: 'Check Round 1 deadlines and eligible departments on exeter.ac.uk/study/funding/exeterexcellence/',
        },
      ]),
    ],
  },

  // ── 18. Europe — Bocconi University (Milan, Italy — Peer Route) ───────────
  {
    id: 'bocconi-university-bachelor-and-law-admissions',
    collegeSlug: 'bocconi-university',
    university: 'Bocconi University',
    name: 'Bachelor of Science & Law Programs (Bocconi Online Test / SAT / ACT)',
    region: 'europe',
    officialUrl: bocconiAdm,
    scope:
      'Approx. 3,000 first-year seats, Bocconi online test / SAT / ACT + 3rd-last & 2nd-last year GPA ranking, Italian vs international applicant profile, and funding portal.',
    intake: '2027–2028 Admissions Rounds',
    reviewed: reviewedWave26a,
    rules: [
      ...from(bocconiAdm, [
        {
          id: 'bocconi-selection-test-and-gpa',
          kind: 'prepare',
          title: 'Prepare the Bocconi online test, SAT, or ACT plus third-last and second-last year high school GPAs',
          detail:
            'Bocconi offers approximately 3,000 first-year places in classes of around 115 students, ranking applicants by admission test performance (Bocconi online test, SAT/L-SAT, or ACT) and third-last and second-last year GPAs (with final-year transcripts required). Students in Italian-system schools in Italy apply as Italian applicants; all others register as international applicants, and legal programs use a dedicated admission track.',
          action: 'Verify 2027–28 round deadlines, diploma rules, and English certificates on unibocconi.it (Bachelor & Law Admissions)',
        },
      ]),
      ...from(bocconiFund, [
        {
          id: 'bocconi-funding-and-tuition-support',
          kind: 'confirm',
          title: 'Check Bocconi Bachelor & Law funding options and fee relief windows separately',
          detail:
            'Bocconi administers need-based and merit funding opportunities through its dedicated Bachelor and Law Programs Funding portal with separate timelines and economic documentation rules.',
          action: 'Review active Bocconi funding criteria on unibocconi.it/en/applying-bocconi/bachelor-and-law-programs/funding',
        },
      ]),
    ],
  },

  // ── 19. Canada — University of Saskatchewan (USask — Peer Route) ──────────
  {
    id: 'usask-undergraduate-admissions-and-tuition',
    collegeSlug: 'university-of-saskatchewan',
    university: 'University of Saskatchewan',
    name: 'Undergraduate Direct-Entry & Non-Direct-Entry Admissions (CAD 120 Fee)',
    region: 'canada',
    officialUrl: usaskApply,
    scope:
      'USask online admissions account (distinct from PAWS), CAD 120 non-refundable fee, supplemental transcripts, and published 2026–27 CAD tuition rates.',
    intake: 'Fall 2027 (Dec 1 / Feb 15 Awards)',
    reviewed: reviewedWave26a,
    rules: [
      ...from(usaskApply, [
        {
          id: 'usask-admissions-account-and-cad-120-fee',
          kind: 'prepare',
          title: 'Create a USask admissions account (separate from PAWS), pay CAD 120 fee, and upload supplemental transcripts',
          detail:
            'Most undergraduate applicants submit one online application (taking ~30 minutes, allowing a first and second choice for direct-entry bachelor’s degrees) with a minimum non-refundable CAD 120 Visa/Mastercard application fee. Applicants then track supplemental document requests (including transcripts/report cards used to compute admission averages) in their admissions account before document deadlines.',
          action: 'Confirm program deadlines and document checklists on admissions.usask.ca/requirements/apply.php',
        },
      ]),
      ...from(usaskTuition, [
        {
          id: 'usask-2026-27-annual-tuition-estimates',
          kind: 'confirm',
          title: 'Review 2026–27 annual USask tuition estimates (domestic CAD 8,059–24,539 / intl CAD 39,007–90,605; fixed rates up to CAD 134,787)',
          detail:
            'USask publishes 2026–27 first-year full-load (Fall/Winter Sept–April) tuition estimates across colleges — e.g., Arts & Science Arts CAD 8,059 domestic / CAD 39,007 international, Engineering CAD 12,269 / CAD 59,383, Edwards School of Business CAD 10,110 / CAD 48,932 — plus fixed annual rates for Dentistry, Medicine, Pharmacy, and Veterinary Medicine (new rates typically release in April).',
          action: 'Confirm your exact college tuition and student fees on admissions.usask.ca/money/tuition.php',
        },
      ]),
    ],
  },

  // ── 20. Australia & NZ — Western Sydney University (Peer Route) ───────────
  {
    id: 'western-sydney-university-international-admissions',
    collegeSlug: 'western-sydney-university',
    university: 'Western Sydney University',
    name: 'International Undergraduate, Postgraduate & Diploma Admissions',
    region: 'australia-nz',
    officialUrl: wsuHow,
    scope:
      'Direct online international portal or agent route, UAC International for Australian HSC/IB/NCEA, and AUD 29,710/yr visa living-cost benchmark.',
    intake: '2026–2027 Sessions',
    reviewed: reviewedWave26a,
    rules: [
      ...from(wsuHow, [
        {
          id: 'wsu-direct-portal-vs-uac-international',
          kind: 'prepare',
          title: 'Apply direct via WSU’s international portal or authorised agent (or UAC International for HSC / IB / NCEA)',
          detail:
            'International applicants for Bachelor’s, Postgraduate coursework, EAP, and Diploma programs apply direct via Western Sydney University’s online international student application system or an authorised agent. International students completing the Australian HSC, IB, or NCEA Level 3 apply via UAC International (direct early-offer applications exclude Doctor of Medicine, Dean’s Scholars/Advanced Programs, Physiotherapy, Podiatry, Occupational Therapy, Speech Pathology, and Paramedicine).',
          action: 'Check your exact application channel on westernsydney.edu.au/international/applying/how-to-apply',
        },
      ]),
      ...from(wsuFees, [
        {
          id: 'wsu-visa-living-benchmark-and-ssaf',
          kind: 'confirm',
          title: 'Budget for annual tuition, SSAF, OSHC, and the AUD 29,710/year Australian living-cost guideline',
          detail:
            'WSU notes that annual tuition fees cover tuition only (excluding accommodation, books, equipment, SSAF, and living costs) and cites the Australian Government’s indicative living-expense benchmark of AUD 29,710 per year for the primary student visa applicant (AUD 10,394 partner; AUD 4,449 child).',
          action: 'Review tuition, SSAF, and living cost rules on westernsydney.edu.au/international/applying/fees-and-costs',
        },
      ]),
    ],
  },

  // ── 21. Middle East — American University of Sharjah (AUS — Peer Route) ───
  {
    id: 'aus-sharjah-undergraduate-admissions-and-tuition',
    collegeSlug: 'american-university-of-sharjah',
    university: 'American University of Sharjah',
    name: 'Undergraduate Bachelor’s Admissions (Subject Prerequisites & AED 110,876 Tuition)',
    region: 'middle-east',
    officialUrl: ausBach,
    scope:
      'Mandatory minimum Grade B subject prerequisites by major, non-refundable seat deposit, and 2026–27 annual tuition of AED 110,876 across all majors.',
    intake: 'Fall 2027 & Spring Cycles',
    reviewed: reviewedWave26a,
    rules: [
      ...from(ausBach, [
        {
          id: 'aus-mandatory-subject-grade-b-prerequisites',
          kind: 'prepare',
          title: 'Confirm mandatory minimum Grade B secondary subjects for Engineering, Science, Business, or Architecture',
          detail:
            'AUS requires a minimum equivalent Grade B in mandatory secondary subjects completed within the final three years (science/physics by at least Grade 11, preferably Grade 12): Math and Physics for Engineering & Data Science; Math for Business; Math and a Science subject for Science (including Computer Science) and Architecture & Interior Design. Admitted applicants confirm enrollment with a non-refundable seat deposit by the deadline in their admission letter.',
          action: 'Check Fall 2027 timelines and prospectus details on aus.edu/admissions/bachelors-degrees',
        },
      ]),
      ...from(ausTuition, [
        {
          id: 'aus-2026-27-annual-tuition-and-fees',
          kind: 'confirm',
          title: 'Review 2026–27 undergraduate tuition (AED 110,876/year) plus lab, application, and seat deposit fees',
          detail:
            'For Academic Year 2026–27, AUS sets undergraduate tuition for all majors (12–16 credits) at AED 110,876 per year (AED 55,438 per semester), plus course-based Lab/Technology Fees (Type A AED 1,552 / Type B AED 1,700), Application Fee AED 400 + 5% VAT, Seat Reservation Deposit AED 5,000 (inclusive of 5% VAT), and Student Activities Fee AED 422 + 5% VAT per semester.',
          action: 'Confirm active tuition, housing, and payment schedules on aus.edu/admissions/bachelors-degrees/undergraduate-tuition-and-fees',
        },
      ]),
    ],
  },

  // ── 22. Russia & CIS — ITMO University (St. Petersburg — Peer Route) ──────
  {
    id: 'itmo-university-international-quota-and-mega-competition',
    collegeSlug: 'itmo-university',
    university: 'ITMO University',
    name: 'International Tuition-Free Quota, Compatriot & Exam-Free Master’s Tracks',
    region: 'russia',
    officialUrl: itmoFree,
    scope:
      'Rossotrudnichestvo Education in Russia quota (second-stage ITMO selection), 1996 CIS / compatriot state-funded routes, and ITMO Mega Competition.',
    intake: '2026–2027 Academic Year',
    reviewed: reviewedWave26a,
    rules: [
      ...from(itmoFree, [
        {
          id: 'itmo-rossotrudnichestvo-and-cis-quota-tracks',
          kind: 'prepare',
          title: 'Apply via Rossotrudnichestvo Education in Russia or eligible CIS / compatriot state-funded routes',
          detail:
            'Foreign nationals may pursue tuition-free study at ITMO through the Russian Government scholarship via Rossotrudnichestvo (submitting a 3x4 cm photo, passport scan, and notarized Russian-translated diploma/certificate; ITMO evaluates candidates at the second selection stage), or compete on par with Russian citizens under the 29 March 1996 agreement (Belarus, Kazakhstan, Kyrgyzstan, Tajikistan) or documented compatriot status.',
          action: 'Check notarized translation and compatriot document rules on abit.itmo.ru/en/page/154',
        },
      ]),
      ...from(itmoNews, [
        {
          id: 'itmo-mega-competition-exam-free-masters',
          kind: 'confirm',
          title: 'Master’s applicants: check online Mega Competition (25+ fields, 2 English tracks) and Portfolio Contest',
          detail:
            'ITMO runs online exam-free Master’s admission pathways including the Mega Competition (Mega Contest across 25+ subject fields including two English tracks, plus Russian-language Mega School across 20+ tracks), Portfolio Contest, and Letter of Recommendation route for Bachelor’s, Specialist’s, and Master’s students and graduates.',
          action: 'Verify active 2026–27 competition rounds and eligible tracks on news.itmo.ru/en/news/14648/',
        },
      ]),
    ],
  },
];
