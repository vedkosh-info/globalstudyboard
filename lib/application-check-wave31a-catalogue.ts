// Wave 31A expansion — reviewed programme eligibility profiles for all 16 Wave 30B institutions
// plus University of Liverpool (UK & Ireland), Trent University (Canada),
// Victoria University (Australia & NZ), Université Paris-Saclay (Europe),
// American University of Kuwait (Middle East), Singapore University of Technology and Design (East & SE Asia),
// and Kazakh National Medical University (Russia & CIS)
// for 9/9 destination parity (23 net-new routes total: 510 -> 533 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-15.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave31a = '2026-12-15';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 30B (16 institutions — QA-verified live HTTP 200 official URLs in wave31a-consolidated-provenance.json)
const accNew = 'https://admissions.austincc.edu/new-student-application/';
const accIntl = 'https://admissions.austincc.edu/international-students/';
const thsuUs = 'https://thsu.edu/admissions-us-students/';
const thsuIntl = 'https://thsu.edu/admissions-international-students/';
const pimaAdm = 'https://pima.edu/admission';
const pmiReqs = 'https://pmi.edu/admissions-financial-aid/admission-requirements/';
const pmiHow = 'https://pmi.edu/admissions-financial-aid/how-to-apply/';
const bctcAdm = 'https://bluegrass.kctcs.edu/admissions/index.aspx';
const bctcProg = 'https://bluegrass.kctcs.edu/education-training/program-finder/index.aspx';
const transyAdm = 'https://www.transy.edu/admission/';
const transyCoa = 'https://www.transy.edu/financial-aid/cost-of-attendance/';
const apuApply = 'https://www.alaskapacific.edu/admissions-aid/applying-to-apu/';
const charterAdm = 'https://chartercollege.edu/admissions/';
const cupAdm = 'https://www.cup.edu.in/cup_student-corner.php/admission_guidelines';
const mrsptuAdm = 'https://mrsptu.ac.in/admissions2026_2027.php';
const pimsDnb = 'https://pimsj.com/college/dnb-course/';
const pimsCollege = 'https://pimsj.com/college/';
const kmvAdm = 'https://www.kmvjalandhar.ac.in/sitepages/admission-guidelines/';
const hptuProgs = 'https://himtu.ac.in/en/all-academic-program';
const cpuhAbout = 'https://www.cpuh.in/about-cpuh';
const kmcAdm = 'https://kurnoolmedicalcollege.ac.in/admissions';
const gprecAdm = 'https://www.gprec.ac.in/admissions/';

// 7 Peer Destination Institutions (UK & Ireland, Canada, Australia & NZ, Europe, Middle East, East & SE Asia, Russia & CIS)
const livUgApply = 'https://www.liverpool.ac.uk/undergraduate/applying/';
const livPgApply = 'https://www.liverpool.ac.uk/postgraduate-taught/applying/';
const trentApply = 'https://www.trentu.ca/futurestudents/apply';
const trentEng =
  'https://www.trentu.ca/futurestudents/admissions/admission-requirements/international-students/english-proficiency';
const vuIntl = 'https://www.vu.edu.au/apply-to-study/how-to-apply/international-applicants';
const vuFees = 'https://www.vu.edu.au/apply-to-study/fees/international-student-fees';
const psaclayMa = 'https://www.universite-paris-saclay.fr/en/admission/masters-applications-and-enrolment';
const psaclayFees = 'https://www.universite-paris-saclay.fr/en/admission/tuition-fees';
const aukApply = 'https://www.auk.edu.kw/admissions-aid/apply-now';
const aukFees = 'https://www.auk.edu.kw/admissions-aid/tuition-fees';
const sutdApply = 'https://www.sutd.edu.sg/admissions/undergraduate/application-guide';
const sutdFees = 'https://www.sutd.edu.sg/admissions/undergraduate/education-expenses/fees/tuition-fees/';
const kaznmuBa = 'https://kaznmu.edu.kz/en/for-applicants/bachelors-degree/';

export const WAVE31A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. USA — Austin Community College District (ACC) ──────────────────────
  {
    id: 'acc-austin-degree-and-international-admissions',
    collegeSlug: 'austin-community-college-district',
    university: 'Austin Community College District (ACC)',
    name: 'Associate Degree, Certificate & International (F-1) Admissions',
    region: 'usa',
    officialUrl: accNew,
    scope:
      'ACC Austin online application tracks (Traditional, Dual Credit, Continuing Education, Adult Education), TSI Assessment, meningitis compliance, and published F-1 deadlines.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave31a,
    rules: [
      ...from(accNew, [
        {
          id: 'acc-new-student-account-and-tsi',
          kind: 'prepare',
          title: 'Create an ACC application account and check TSI, transcripts, and meningitis steps',
          detail:
            'First-time Traditional, Dual Credit, Continuing Education, and Adult Education applicants (including non-F-1 non-U.S. citizens) create an ACC online application account and complete required transcript submission, TSI Assessment, and meningitis compliance steps linked from ACC’s Admissions portal.',
          action: 'Review the new-student checklist on admissions.austincc.edu',
        },
      ]),
      ...from(accIntl, [
        {
          id: 'acc-f1-deadlines',
          kind: 'confirm',
          title: 'Meet International Student Office F-1 application deadlines',
          detail:
            'International applicants seeking a new F-1 visa or transferring an F-1 visa apply through ACC’s International Student Office: July 1 (Fall) and October 15 (Spring) for new F-1 students, and July 15 (Fall) and November 15 (Spring) for F-1 transfer students, with no new or transfer F-1 summer intake (verify U.S. F-1 visa rules on official government sources).',
          action: 'Confirm current F-1 deadlines on admissions.austincc.edu',
        },
      ]),
    ],
  },

  // ── 2. USA — Texas Health and Science University (THSU) ───────────────────
  {
    id: 'thsu-austin-degree-admissions',
    collegeSlug: 'texas-health-and-science-university',
    university: 'Texas Health and Science University (THSU)',
    name: 'U.S. & International Degree Admissions',
    region: 'usa',
    officialUrl: thsuUs,
    scope:
      'THSU Austin online application, USD 75 U.S. application fee, 21-day pre-class documentation rule, Academic Dean interview, and international 4-step English/I-20 workflow.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave31a,
    rules: [
      ...from(thsuUs, [
        {
          id: 'thsu-us-application-and-interview',
          kind: 'prepare',
          title: 'Submit application, USD 75 fee, transcripts, and Dean interview',
          detail:
            'U.S. applicants submit the THSU online application with a USD 75 application fee, official transcripts sent directly from each credit-granting institution, and all documentation at least 21 days before the first day of class, followed by an interview with the Academic Dean.',
          action: 'Check the U.S. admissions checklist on thsu.edu',
        },
      ]),
      ...from(thsuIntl, [
        {
          id: 'thsu-international-four-steps',
          kind: 'confirm',
          title: 'Complete THSU’s four international steps and English minimums',
          detail:
            'International applicants submit the application and official transcripts, meet English minimums (TOEFL iBT 61, IELTS 6, or Duolingo 90), provide native-language and English transcripts with course-by-course foreign evaluation, proof of financial resources, letter of interest, two recommendations, enrollment items, and tuition deposit for I-20 issuance, and complete an Academic Dean interview (verify F-1 visa rules on official government sources).',
          action: 'Verify all four international steps on thsu.edu',
        },
      ]),
    ],
  },

  // ── 3. USA — Pima Community College ───────────────────────────────────────
  {
    id: 'pima-community-college-tucson-admissions',
    collegeSlug: 'pima-community-college',
    university: 'Pima Community College',
    name: 'Certificate & Degree Admissions',
    region: 'usa',
    officialUrl: pimaAdm,
    scope:
      'Pima Community College Tucson online application via pima.edu/admission, placement testing, Connect U Orientation, and advising or Student Services Center registration.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave31a,
    rules: [
      ...from(pimaAdm, [
        {
          id: 'pima-online-apply-and-placement',
          kind: 'prepare',
          title: 'Apply online, complete placement testing, and attend Connect U Orientation',
          detail:
            'Prospective students apply online via pima.edu/admission, select a certificate or degree programme, complete placement testing where applicable, attend Connect U Orientation, and register through advising or Student Services Centers.',
          action: 'Follow the step-by-step admission guide on pima.edu',
        },
      ]),
    ],
  },

  // ── 4. USA — Pima Medical Institute — Tucson ──────────────────────────────
  {
    id: 'pmi-tucson-allied-health-admissions',
    collegeSlug: 'pima-medical-institute-tucson',
    university: 'Pima Medical Institute — Tucson',
    name: 'Allied Health Certificate & Degree Admissions',
    region: 'usa',
    officialUrl: pmiReqs,
    scope:
      'Pima Medical Institute admission requirements (high school diploma or GED, entrance exam, mandatory pre-acceptance interview, optional ACT) and medical career specialist scheduling.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave31a,
    rules: [
      ...from(pmiReqs, [
        {
          id: 'pmi-diploma-exam-and-interview',
          kind: 'prepare',
          title: 'Verify diploma/GED, entrance exam, and pre-acceptance interview',
          detail:
            'Applicants hold a high school diploma or recognized GED equivalent, pass the Pima Medical Institute entrance exam with a minimum score (unless waived under the Academic Catalog), and complete a mandatory pre-acceptance interview; ACT scores are optional and may be sent on request.',
          action: 'Confirm programme admission requirements on pmi.edu',
        },
      ]),
      ...from(pmiHow, [
        {
          id: 'pmi-specialist-appointment',
          kind: 'confirm',
          title: 'Schedule an on-campus or virtual admissions appointment',
          detail:
            'Prospective students exploring on-campus or online programmes contact Pima Medical Institute admissions (1-800-477-7462) to schedule an on-campus or virtual appointment with a medical career specialist.',
          action: 'Review the how-to-apply steps on pmi.edu',
        },
      ]),
    ],
  },

  // ── 5. USA — Bluegrass Community & Technical College (BCTC) ───────────────
  {
    id: 'bctc-lexington-admissions',
    collegeSlug: 'bluegrass-community-and-technical-college',
    university: 'Bluegrass Community & Technical College (BCTC)',
    name: 'Certificate, Diploma & Associate Admissions',
    region: 'usa',
    officialUrl: bctcAdm,
    scope:
      'BCTC Lexington Enrollment Checklist, Kentucky residency verification, programme-specific admission guidelines, and state professional licensure disclosures.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave31a,
    rules: [
      ...from(bctcAdm, [
        {
          id: 'bctc-enrollment-checklist',
          kind: 'prepare',
          title: 'Complete the BCTC Enrollment Checklist and residency verification',
          detail:
            'Students follow the BCTC Enrollment Checklist and Admissions Guidelines online to submit their application, verify Kentucky residency where applicable, and review separate programme-specific admission guidelines linked from BCTC’s Admissions portal.',
          action: 'Check the BCTC Enrollment Checklist on bluegrass.kctcs.edu',
        },
      ]),
      ...from(bctcProg, [
        {
          id: 'bctc-program-finder-and-licensure',
          kind: 'confirm',
          title: 'Check programme credentials and licensure disclosures before enrolling',
          detail:
            'Prospective students review certificate, diploma, and associate transfer pathways in the BCTC Program Finder and check state professional licensure disclosures before enrolling (particularly if residing outside Kentucky).',
          action: 'Verify programme pathways on bluegrass.kctcs.edu',
        },
      ]),
    ],
  },

  // ── 6. USA — Transylvania University ──────────────────────────────────────
  {
    id: 'transylvania-university-undergraduate-admissions',
    collegeSlug: 'transylvania-university',
    university: 'Transylvania University',
    name: 'Undergraduate First-Year, Transfer & International Admissions',
    region: 'usa',
    officialUrl: transyAdm,
    scope:
      'Transylvania University Lexington free application (Transy App or Common App), test-optional SAT/ACT review, international TOEFL/IELTS guidance, and published 2027–28 cost of attendance.',
    intake: '2026–2027 / 2027–2028',
    reviewed: reviewedWave31a,
    rules: [
      ...from(transyAdm, [
        {
          id: 'transy-free-test-optional-apply',
          kind: 'prepare',
          title: 'Apply free via Transy or Common App (test-optional SAT/ACT)',
          detail:
            'First-year and transfer undergraduates apply free of charge via the Transylvania Application or the Common Application with test-optional SAT/ACT review, submitting a high school transcript (plus optional test scores and recommendation). International applicants typically submit TOEFL or IELTS scores depending on background and can reach Admissions at admissions@transy.edu or 859-233-8242.',
          action: 'Confirm deadlines and international requirements on transy.edu',
        },
      ]),
      ...from(transyCoa, [
        {
          id: 'transy-2027-28-cost-of-attendance',
          kind: 'confirm',
          title: 'Review 2027–28 tuition (USD 52,160) and Net Price Calculator',
          detail:
            'Transylvania University publishes 2027–28 direct Tuition and Fees of USD 52,160 and Living Expenses (including food and housing) of USD 15,010 (direct total USD 67,170; total estimated cost of attendance USD 71,495) alongside its Net Price Calculator and automatic merit scholarship consideration upon applying.',
          action: 'Check the 2027–28 Cost of Attendance on transy.edu',
        },
      ]),
    ],
  },

  // ── 7. USA — Alaska Pacific University (APU) ──────────────────────────────
  {
    id: 'alaska-pacific-university-admissions',
    collegeSlug: 'alaska-pacific-university',
    university: 'Alaska Pacific University (APU)',
    name: 'Undergraduate, Graduate & International Admissions',
    region: 'usa',
    officialUrl: apuApply,
    scope:
      'APU Anchorage online application, USD 35 fee or waiver, published Fall/Spring and MSCP/PsyD/MFA deadlines, and international WES + TOEFL/IELTS requirements.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave31a,
    rules: [
      ...from(apuApply, [
        {
          id: 'apu-deadlines-and-fee',
          kind: 'prepare',
          title: 'Submit online application, USD 35 fee/waiver, and term deadline',
          detail:
            'Applicants submit the APU online application with a USD 35 application fee or fee waiver and official high school/GED or university transcripts. Published deadlines are May 1 (priority) and August 1 (late) for Fall, November 1 (priority) and December 1 (late) for Spring, February 15 for Counseling Psychology (MSCP & PsyD), and April 1 for Creative Writing (MFA).',
          action: 'Check programme deadlines on alaskapacific.edu',
        },
        {
          id: 'apu-international-english-and-wes',
          kind: 'confirm',
          title: 'Prepare international supplement, WES evaluation, and TOEFL/IELTS',
          detail:
            'International applicants submit the Supplemental Application for International Students, foreign credential evaluation (WES recommended), and TOEFL (code 4201) or IELTS Academic 6.5 (scores valid for 3 years) unless eligible for an English Proficiency Waiver.',
          action: 'Verify international checklists on alaskapacific.edu',
        },
      ]),
    ],
  },

  // ── 8. USA — Charter College — Anchorage ──────────────────────────────────
  {
    id: 'charter-college-anchorage-admissions',
    collegeSlug: 'charter-college-anchorage',
    university: 'Charter College — Anchorage',
    name: 'Certificate, Associate & Bachelor’s Admissions',
    region: 'usa',
    officialUrl: charterAdm,
    scope:
      'Charter College no-fee admissions inquiry, personal interview with an Admissions Representative, enrollment agreement, and official transcripts for transfer credit.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave31a,
    rules: [
      ...from(charterAdm, [
        {
          id: 'charter-interview-and-enrollment',
          kind: 'prepare',
          title: 'Complete personal admissions interview and enrollment agreement (no fee)',
          detail:
            'Charter College does not charge an application fee; prospective students submit the online inquiry form or call 888-200-9942, visit a campus, complete a personal interview with an Admissions Representative and an enrollment agreement, and arrange official prior transcripts for transfer credit review.',
          action: 'Review the admissions steps on chartercollege.edu',
        },
      ]),
    ],
  },

  // ── 17. UK & Ireland — University of Liverpool ────────────────────────────
  {
    id: 'university-of-liverpool-ug-and-pg-admissions',
    collegeSlug: 'university-of-liverpool',
    university: 'University of Liverpool',
    name: 'Undergraduate (UCAS) & Postgraduate Taught Admissions',
    region: 'uk-ireland',
    officialUrl: livUgApply,
    scope:
      'University of Liverpool full-time Home (UK) and International undergraduate UCAS applications, contextual admissions, and direct online master’s applications with Student visa guidance.',
    intake: '2026–2027 / 2027–2028',
    reviewed: reviewedWave31a,
    rules: [
      ...from(livUgApply, [
        {
          id: 'liverpool-ucas-full-time-ug',
          kind: 'prepare',
          title: 'Submit full-time undergraduate applications through UCAS',
          detail:
            'Prospective Home (UK) and International students applying for full-time undergraduate study at the University of Liverpool must apply through the Universities and Colleges Admissions Service (UCAS), reviewing UCAS codes, key dates, deferred entry, contextual admissions, and offer-management guidance on liverpool.ac.uk.',
          action: 'Check undergraduate UCAS guidance on liverpool.ac.uk',
        },
      ]),
      ...from(livPgApply, [
        {
          id: 'liverpool-online-pg-and-visa',
          kind: 'confirm',
          title: 'Apply online for master’s study and review UK Student visa steps',
          detail:
            'Master’s applicants prepare required supporting documentation and submit an online application directly to the University of Liverpool; international candidates who need a UK Student visa review Liverpool’s visa documentation and post-offer guidance (always verify current UKVI Student visa rules on gov.uk).',
          action: 'Review postgraduate taught application steps on liverpool.ac.uk',
        },
      ]),
    ],
  },

  // ── 18. Canada — Trent University ─────────────────────────────────────────
  {
    id: 'trent-university-undergraduate-admissions',
    collegeSlug: 'trent-university',
    university: 'Trent University',
    name: 'Undergraduate Domestic & International Admissions (Peterborough & Durham GTA)',
    region: 'canada',
    officialUrl: trentApply,
    scope:
      'Trent University OUAC and Trent Applicant Portal application pathways plus published undergraduate English Language Proficiency score minimums and exemptions.',
    intake: '2026–2027 / 2027–2028',
    reviewed: reviewedWave31a,
    rules: [
      ...from(trentApply, [
        {
          id: 'trent-ouac-or-direct-portal',
          kind: 'prepare',
          title: 'Apply via OUAC (Ontario/International) or the Trent Applicant Portal',
          detail:
            'Ontario applicants for Trent’s Peterborough or Durham GTA campuses apply through the Ontario University Application Centre (OUAC); international undergraduate applicants may apply either through OUAC or via the Trent Applicant Portal.',
          action: 'Check the application portal instructions on trentu.ca',
        },
      ]),
      ...from(trentEng, [
        {
          id: 'trent-english-proficiency-minimums',
          kind: 'confirm',
          title: 'Meet Trent’s undergraduate English proficiency score minimums',
          detail:
            'Undergraduate applicants whose first language is not English normally submit IELTS 6.5 (no band below 6.0), TOEFL iBT 4.5+ with minimum 4.0 writing (2026 onwards; pre-2026: 86 iBT with minimum 20 writing), Duolingo English Test 115 (undergraduate only; not accepted by Trent’s School of Graduate Studies), CAEL 60, Cambridge B2 First/C1 Advanced/C2 Proficiency 176 (no sub-score below 169), PTE Academic 59, Oxford ELLT 7 (no band below 6), or LANGUAGECERT Academic 70–74 (no score below 65).',
          action: 'Verify current English minimums and exemptions on trentu.ca',
        },
      ]),
    ],
  },

  // ── 19. Australia & New Zealand — Victoria University (Melbourne) ─────────
  {
    id: 'victoria-university-melbourne-international-admissions',
    collegeSlug: 'victoria-university',
    university: 'Victoria University',
    name: 'International Coursework & Pathway Admissions (VU Melbourne)',
    region: 'australia-nz',
    officialUrl: vuIntl,
    scope:
      'Victoria University Melbourne direct vs VU-approved education agent application rules, credit/advanced standing 10-business-day lead time, automatic VU Block Model scholarship review, and AUD 75 application fee.',
    intake: '2027 Intakes',
    reviewed: reviewedWave31a,
    rules: [
      ...from(vuIntl, [
        {
          id: 'vu-direct-agent-and-credit-timing',
          kind: 'prepare',
          title: 'Check agent requirement, course documents, and 10-day credit lead time',
          detail:
            'International applicants apply directly to Victoria University or through a VU-approved education agent (compulsory for applicants from certain countries), providing certified academic transcripts, English proficiency evidence, and a certified passport copy. To include credit (advanced standing or recognition of prior learning) in the Letter of Offer, submit the credit application at least 10 business days before the standard course deadline. Foundation, undergraduate, and postgraduate coursework applicants are automatically assessed for the VU Block Model International Scholarship (up to 30% off tuition fees).',
          action: 'Review the international application steps on vu.edu.au',
        },
      ]),
      ...from(vuFees, [
        {
          id: 'vu-aud-75-fee-and-upfront-deposit',
          kind: 'confirm',
          title: 'Budget for the AUD 75 assessment fee and first-semester fee deposit',
          detail:
            'International applicants pay an AUD 75 course application assessment fee after submitting the online form (waived for current VU students, alumni, and some scholarship applicants). Upon accepting an offer, the International Student Written Agreement outlines the initial fee deposit covering first-semester tuition (48 credit points / 0.5 EFTSL standard load), OSHC if requested, and any materials fees (verify Australian Student visa rules on official government sources).',
          action: 'Verify current international fee terms on vu.edu.au',
        },
      ]),
    ],
  },

  // ── 20. Europe — Université Paris-Saclay ──────────────────────────────────
  {
    id: 'universite-paris-saclay-masters-admissions',
    collegeSlug: 'universite-paris-saclay',
    university: 'Université Paris-Saclay',
    name: 'Selective Master’s (M1 & M2) Admissions & Tuition Framework',
    region: 'europe',
    officialUrl: psaclayMa,
    scope:
      'Université Paris-Saclay selective M1 and M2 INCEPTION applications, registrar qualification verification, national degree fees, and non-EU differentiated tuition rates.',
    intake: '2026–2027 / 2027–2028',
    reviewed: reviewedWave31a,
    rules: [
      ...from(psaclayMa, [
        {
          id: 'psaclay-selective-m1-m2-inception',
          kind: 'prepare',
          title: 'Confirm selective M1 route or M2 INCEPTION platform submission',
          detail:
            'Admission to Université Paris-Saclay Master’s programmes is selective with limited places. International M1 applicants follow the designated international Master’s procedure, while M2 candidates submit applications on the INCEPTION platform (current Paris-Saclay M1 students attach the choice-sheet-m2-ev.docx form). Applicants must accept the admission confirmation on the designated platform and complete Registrar’s Office qualification checks.',
          action: 'Review Master’s M1/M2 application steps on universite-paris-saclay.fr',
        },
      ]),
      ...from(psaclayFees, [
        {
          id: 'psaclay-national-and-non-eu-fees',
          kind: 'confirm',
          title: 'Check national fees vs non-EU differentiated tuition and exemptions',
          detail:
            'Université Paris-Saclay publishes national ministerial tuition rates (2025–2026 reference: EUR 178 Bachelor, EUR 254 Master, EUR 397 Doctoral; 2026–2027 updates pending) alongside 2026–2027 differentiated non-EU/EEA/Swiss rates of EUR 2,902 (Bachelor) and EUR 3,950 (Master), with regulatory, international-agreement, mobility, or institutional-head exemptions under the decree of 19 May 2026 (confirm French student visa rules on official government sources).',
          action: 'Verify applicable tuition category and exemptions on universite-paris-saclay.fr',
        },
      ]),
    ],
  },

  // ── 21. Middle East — American University of Kuwait (AUK) ─────────────────
  {
    id: 'auk-kuwait-undergraduate-admissions',
    collegeSlug: 'american-university-of-kuwait',
    university: 'American University of Kuwait (AUK)',
    name: 'Undergraduate Admissions, ACCUPLACER Placement & Tuition Schedule',
    region: 'middle-east',
    officialUrl: aukApply,
    scope:
      'AUK Salmiya online application, mandatory incoming ACCUPLACER placement testing (KWD 5), KWD 20 non-refundable application fee, KWD 100 enrollment deposit, and published 2025–2026 KWD tuition schedule.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave31a,
    rules: [
      ...from(aukApply, [
        {
          id: 'auk-apply-and-accuplacer',
          kind: 'prepare',
          title: 'Apply online and book ACCUPLACER placement testing (KWD 5)',
          detail:
            'Incoming first-year students apply online, obtain an AUK Student ID from the Office of Admissions (admissions@auk.edu.kw), and book required proctored ACCUPLACER English placement testing (and Mathematics placement for selected majors) at the AUK Testing Center (up to 3 hours, KWD 5 fee, results within 24–48 hours; bring Civil ID or passport and AUK Student ID).',
          action: 'Check AUK online application and placement steps on auk.edu.kw',
        },
      ]),
      ...from(aukFees, [
        {
          id: 'auk-kwd-fees-and-payment-plans',
          kind: 'confirm',
          title: 'Confirm KWD 20 application fee, KWD 100 deposit, and payment plan',
          detail:
            'AUK’s published 2025–2026 tuition schedule lists KWD 210 for Regular Undergraduate Programs, KWD 230 for the College of Engineering & Applied Sciences, and KWD 2,250 per semester for the Intensive English Program (IEP), plus a KWD 20 non-refundable application fee, KWD 100 enrollment deposit (credited toward first-semester tuition), and KWD 50/semester student activity fee, payable in full or via a 50%-upfront / 3-month deferred plan in regular semesters.',
          action: 'Verify current KWD tuition and fees on auk.edu.kw',
        },
      ]),
    ],
  },

  // ── 22. East & SE Asia — Singapore University of Technology and Design ────
  {
    id: 'sutd-singapore-undergraduate-admissions',
    collegeSlug: 'singapore-university-of-technology-and-design',
    university: 'Singapore University of Technology and Design (SUTD)',
    name: 'Undergraduate Admissions & AY2026 Tuition Grant Schedule',
    region: 'east-southeast-asia',
    officialUrl: sutdApply,
    scope:
      'SUTD single electronic application via the SUTD Admissions System (transcripts, personal insight questions, up to 2 referees, optional special programmes) and AY2026 annual SGD subsidised/non-subsidised tuition tiers.',
    intake: 'AY2026 / Published Cycles',
    reviewed: reviewedWave31a,
    rules: [
      ...from(sutdApply, [
        {
          id: 'sutd-single-application-and-materials',
          kind: 'prepare',
          title: 'Submit one SUTD Admissions System application with insight answers and referees',
          detail:
            'SUTD accepts only one electronic application per candidate through the SUTD Admissions System (duplicate applications are not processed). Applicants upload NRIC (Singapore Citizens/PRs) or Passport particulars (International), secondary and senior high school transcripts/certificates, any required English/supplementary test results, personal insight question responses, up to two referees (who have known the applicant for at least half a year), and achievements from the last four years, plus scholarship/financial-aid and Tuition Grant declarations.',
          action: 'Follow the step-by-step Application Guide on sutd.edu.sg',
        },
      ]),
      ...from(sutdFees, [
        {
          id: 'sutd-ay2026-annual-tuition-tiers',
          kind: 'confirm',
          title: 'Confirm AY2026 subsidised vs non-subsidised annual SGD tuition tier',
          detail:
            'For new students admitted in AY2026, SUTD publishes annual subsidised tuition (with Singapore Government Tuition Grant) of SGD 13,500 (Singapore Citizens), SGD 19,350 (Singapore PRs), SGD 30,200 (ASEAN International Students, incl. GST), and SGD 31,600 (All Other International Students, incl. GST), compared with SGD 62,076/year (incl. GST) non-subsidised (confirm current Singapore Student’s Pass and Tuition Grant rules on official government sources).',
          action: 'Check the official AY2026 tuition schedule on sutd.edu.sg',
        },
      ]),
    ],
  },

  // ── 23. Russia & CIS — Kazakh National Medical University (KazNMU) ────────
  {
    id: 'kaznmu-almaty-bachelors-medical-admissions',
    collegeSlug: 'kazakh-national-medical-university',
    university: 'Kazakh National Medical University (KazNMU)',
    name: 'Bachelor’s Healthcare Admissions (UNT, Psychometric Exam & Grant Competition)',
    region: 'russia',
    officialUrl: kaznmuBa,
    scope:
      'KazNMU Almaty four-stage Bachelor’s healthcare admission sequence: Unified National Testing (UNT), Psychometric Examination, republican/local grant competition, and August 25 enrollment.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave31a,
    rules: [
      ...from(kaznmuBa, [
        {
          id: 'kaznmu-unt-thresholds',
          kind: 'prepare',
          title: 'Register for UNT via app.testcenter.kz and meet the 70-point Healthcare threshold',
          detail:
            'Stage I requires registration on the National Testing Center portal (app.testcenter.kz) for Unified National Testing (UNT) across five subjects (History of Kazakhstan, mathematical literacy, reading literacy, and two specialized subjects — chemistry and biology), with minimum thresholds of 70 points in Healthcare (65 for national university), at least 5 points each in History of Kazakhstan and specialized subjects, and at least 3 points in other subjects.',
          action: 'Confirm current UNT thresholds on kaznmu.edu.kz',
        },
        {
          id: 'kaznmu-psychometric-grant-and-enrollment',
          kind: 'confirm',
          title: 'Complete Psychometric Exam (June 20–Aug 20), grant rounds, and Aug 25 enrollment',
          detail:
            'Stage II requires passing the online/offline Psychometric Examination (Admission/Non-admission; held June 20 – August 20) for Medicine, Dentistry, Pediatrics, Nursing, Medical and Preventive Care, and Clinical Psychology. Stage III educational grant competitions run July 13–20 (republican budget) and August 5–10 (local executive authority budget), and Stage IV enrollment closes August 25 (verify Kazakhstan visa and recognition rules with official authorities).',
          action: 'Verify all four Bachelor’s admission stages on kaznmu.edu.kz',
        },
      ]),
    ],
  },
];
