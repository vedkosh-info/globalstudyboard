// Wave 10A expansion — reviewed programme eligibility profiles for Wave 9C and peer-destination universities across all 9 destinations.
// Every rule and published way cites a live HTTP 200 non-root https:// official university page verified on 2026-12-06.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave10a = '2026-12-06';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const bovtsMaScreen = 'https://oldvic.ac.uk/course/ma-screen-acting/';
const sheffColApply = 'https://ucsheffield.sheffcol.ac.uk/how-to-apply';
const sheffColFees = 'https://ucsheffield.sheffcol.ac.uk/paying-for-your-course';
const ncucEntry = 'https://www.ncuc.ac.uk/international/international-entry-requirements/';
const ncucApply = 'https://www.ncuc.ac.uk/international/how-to-apply-as-an-international-student/';
const csvpaAdm = 'https://www.csvpa.com/admissions/';
const csvpaEng = 'https://www.csvpa.com/english-requirements/';
const gbsBb = 'https://www.galwaybusinessschool.ie/programmes/undergraduate/bachelor-of-business-degree/';
const gbsEu = 'https://www.galwaybusinessschool.ie/application-process/eu-students-application-process/';
const gbsIntl = 'https://www.galwaybusinessschool.ie/application-process/gbs-application-process/';
const acadCanReqs = 'https://www.academycanada.com/admissions/program-entrance-requirements/';
const acadCanIntl = 'https://www.academycanada.com/admissions/international-students/';
const teluqCond = 'https://www.teluq.ca/admission/conditions-admission';
const gdiSuntep = 'https://gdins.org/programs-and-courses/what-we-offer/suntep/';
const munEng = 'https://www.mun.ca/undergrad/admissions/i-want-to-apply/english-proficiency-tests/';
const nzgseApply = 'https://www.nzgse.ac.nz/how-to-apply';
const nzgseFees = 'https://www.nzgse.ac.nz/fees';
const alldPhd = 'https://allduniv.ac.in/p/717/phd-admission-2026-2027';
const alldIntl = 'https://allduniv.ac.in/student/international-students';
const davvCuetUg = 'https://www.dauniv.ac.in/cuet2026/cuet-ug-2026.php';
const davvCuetPg = 'https://www.dauniv.ac.in/cuet2026/cuet-pg-2026.php';
const geckkdAdm = 'https://www.geckkd.ac.in/admission.php';
const mgkvpAdm = 'https://www.mgkvp.ac.in/StudentHome/Admissions';
const chalmersAdm = 'https://www.chalmers.se/en/education/application-and-admission/';
const chalmersFees = 'https://www.chalmers.se/en/education/application-and-admission/tuition-fees/';
const ubFirstYear = 'https://www.buffalo.edu/admissions/apply/first-year.html';
const ubIntl = 'https://www.buffalo.edu/admissions/international.html';
const osuReqs = 'https://admissions.oregonstate.edu/admission-requirements';
const aauUg = 'https://aau.ac.ae/en/admission/undergraduate/general-admission-requirements';
const aurakReqs = 'https://aurak.ac.ae/admissions/entry-criteria/admission-requirements';
const aurakIntl = 'https://aurak.ac.ae/admissions/international-student';
const kfuEngFees = 'https://eng.kpfu.ru/english-taught-programs/programs-and-tuition-fees/';
const kfuStep2 = 'https://eng.kpfu.ru/bachelor-specialist/step-2-entrance-exams/';
const tmuStudy = 'https://www.tmu.ac.jp/english/study_at_tmu.html';
const tmuGradExam = 'https://www.tmu.ac.jp/english/study_at_tmu/entrance_exam.html';

export const WAVE10A_PROGRAMMES: CheckProgramme[] = [
  // ── UK & Ireland (5 — all 5 Wave 9C institutions) ─────────────────────────
  {
    id: 'bovts-ma-screen-acting',
    collegeSlug: 'bristol-old-vic-theatre-school',
    university: 'Bristol Old Vic Theatre School',
    name: 'MA Screen Acting (Full-Time, 1 Year — Awarded by UWE Bristol)',
    region: 'uk-ireland',
    officialUrl: bovtsMaScreen,
    scope: 'One-year (38-week, September 2027 – July 2028) vocational MA Screen Acting at Downside Road in Bristol (up to 24 students per cohort, unclassified pass/fail UWE Bristol award).',
    intake: 'Sep 2027 (close 1 Mar 2027)',
    reviewed: reviewedWave10a,
    validThrough: '2027-03-01',
    rules: from(bovtsMaScreen, [
      {
        id: 'acting-background-and-audition',
        kind: 'prepare',
        title: 'Prior acting training/experience, audition & interview before 1 March 2027',
        detail: 'MA Screen Acting selects up to 24 actors with prior acting training or professional experience through an audition and interview. Applications for September 2027 – July 2028 entry close on 1 March 2027.',
        action: 'Prepare your screen-acting audition materials and submit your BOVTS application before 1 March 2027',
      },
      {
        id: 'ielts-seven-each-band',
        kind: 'ielts',
        title: 'IELTS overall 7.0 with at least 7.0 in every component',
        detail: 'International applicants whose first language is not English must present an IELTS overall score of 7.0 with a minimum of 7.0 in each component (reading, writing, listening and speaking).',
        action: 'Compare your IELTS Academic result against 7.0 overall and 7.0 in every skill',
        ielts: { overall: 7.0, eachBand: 7.0 },
      },
      {
        id: 'uk-study-visa-sponsorship-restriction-2027-28',
        kind: 'confirm',
        title: '2027–28 UK study-visa restriction (UWE Bristol cannot issue CAS for BOVTS courses)',
        detail: 'BOVTS states that it is unable to consider applications from students requiring a visa to study in the UK during the 2027–28 academic year because degree-awarding partner UWE Bristol cannot issue Confirmation of Acceptance for Studies (CAS) documentation for BOVTS courses; only UK/Irish CTA or non-visa-requiring international students can be considered.',
        action: 'Confirm you hold UK/CTA status or non-study-visa UK immigration permission before applying for 2027–28',
      },
    ]),
  },
  {
    id: 'sheffield-college-uc-sheffield-he',
    collegeSlug: 'the-sheffield-college',
    university: 'The Sheffield College',
    name: 'UC Sheffield Higher Education (HNC, HND, Foundation & BA Top-Up Degrees)',
    region: 'uk-ireland',
    officialUrl: sheffColApply,
    scope: 'Full-time university-level qualifications at UC Sheffield (up to 5 course choices via UCAS, with Student Finance England tuition/maintenance loan integration for eligible UK home students).',
    intake: 'UCAS undergraduate cycle',
    reviewed: reviewedWave10a,
    rules: [
      ...from(sheffColApply, [{
        id: 'ucas-personal-statement-and-reference',
        kind: 'prepare',
        title: 'UCAS registration, Level 3/5 education history, 4,000-char statement & academic reference',
        detail: 'Full-time UC Sheffield applicants apply via UCAS (up to 5 choices; current Sheffield College students enter a tutor buzzword), list all GCSEs, Functional Skills, A-Levels or BTECs (including pending results), write a personal statement within 4,000 characters / 47 lines, and attach a teacher, tutor, adviser or professional reference.',
        action: 'Register on UCAS, draft your 4,000-character personal statement and arrange an academic reference',
      }]),
      ...from(sheffColFees, [{
        id: 'slc-fee-liability-and-loan-link',
        kind: 'confirm',
        title: 'Student Loans Company funding share & three-term attendance liability points',
        detail: 'Eligible UK home students can authorise UCAS to share details with Student Finance England (and an Access to HE Advanced Learner Loan balance is written off upon completing a full degree). Termly withdrawal liability follows SFE points: 25% after Term 1 start, 50% at Term 2 start, and 100% at Term 3 start.',
        action: 'Confirm your course’s current annual fee and Student Finance England eligibility on ucsheffield.sheffcol.ac.uk',
      }]),
    ],
  },
  {
    id: 'newcastle-college-ncuc-international-honours',
    collegeSlug: 'newcastle-college',
    university: 'Newcastle College',
    name: 'NCUC International Honours & Master’s Degrees (RQF Levels 6–7)',
    region: 'uk-ireland',
    officialUrl: ncucEntry,
    scope: 'Three-year Level 6 Honours degrees, 1-year Level 6 Top-Ups and Level 7 Master’s degrees for international applicants applying directly (free of charge) through Newcastle College University Centre’s International Office.',
    intake: 'Rolling (10-working-day target)',
    reviewed: reviewedWave10a,
    rules: [
      ...from(ncucEntry, [
        {
          id: 'uk-enic-level-and-academic-progression',
          kind: 'confirm',
          title: 'UK ENIC qualification level (Level 3 / Level 5 / Level 6) & UKVI Academic Progression',
          detail: 'NCUC equates overseas credentials via UK ENIC: Level 3 (plus GCSE grade 4/C maths/English where required) for 3-year Honours, relevant Level 5 for 1-year Top-Ups, and UK Honours equivalent (Level 6) for Master’s. Student-visa applicants must demonstrate upward Academic Progression above prior study.',
          action: 'Check UK ENIC level alignment and confirm your chosen NCUC degree represents academic progression',
        },
        {
          id: 'level-6-7-english-proficiency',
          kind: 'ielts',
          title: 'Level 6–7 IELTS Academic 6.0 overall (min 5.5 per component) within 2 years',
          detail: 'For RQF Level 6 and 7 degrees, NCUC accepts IELTS Academic 6.0 overall with at least 5.5 in each component (taken within 2 years of course start). Note that RQF Level 3–5 student-visa courses instead require a UKVI-approved SELT (IELTS Academic UKVI or PTE Academic UKVI).',
          action: 'Compare your IELTS Academic result (dated within 2 years) with 6.0 overall and 5.5 per skill',
          ielts: { overall: 6.0, eachBand: 5.5 },
          ways: [
            {
              id: 'pte-cambridge-toefl-or-school-english',
              title: 'PTE Academic 59, B2 First/C1/C2 162–230, TOEFL iBT 72, or GCSE/A-Level/WAEC/NECO English',
              detail: 'For Level 6–7, NCUC also accepts PTE Academic min 59 per component (online version not accepted), B2 First/C1 Advanced/C2 Proficiency 162–230, TOEFL iBT 72 (R18, W20, L17, S20; Special Home Edition not accepted), GCSE/AS English 4/C or A-Level 3/D (within 5 years), WAEC/NECO C6, or majority-English nationality/degree.',
              sourceUrl: ncucEntry,
              checked: reviewedWave10a,
              action: 'Verify that your alternative test meets NCUC’s subscores and test-edition exclusions',
            },
          ],
        },
      ]),
      ...from(ncucApply, [{
        id: 'direct-international-pack-and-cas',
        kind: 'prepare',
        title: 'Direct International Application Pack (not UCAS), 5-year study-gap pack & online visa interview',
        detail: 'International applicants apply directly (free of charge) by emailing the International Application Pack, colour passport/qualification copies and prior UK visas to international@ncl-coll.ac.uk (do not use UCAS). Qualifications older than 5 years add a statement of purpose, detailed CV and full-period employer references; visa applicants complete an online interview and deposit payment before CAS.',
        action: 'Prepare NCUC’s International Application Pack (plus gap-study references if >5 years since graduation)',
      }]),
    ],
  },
  {
    id: 'csvpa-ba-hons-falmouth-degrees',
    collegeSlug: 'cambridge-school-of-visual-and-performing-arts',
    university: 'Cambridge School of Visual & Performing Arts',
    name: 'BA (Hons) Art, Design & Fashion Degrees (Awarded by Falmouth University)',
    region: 'uk-ireland',
    officialUrl: csvpaAdm,
    scope: 'Six-semester full-time BA (Hons) Fashion, Fashion Branding, Graphic Design, Illustration, Visual Communication, and Creative Intelligence & Innovation degrees in Cambridge (home UCAS route and international UCAS/direct route).',
    intake: '2027–2028 academic year',
    reviewed: reviewedWave10a,
    rules: [
      ...from(csvpaAdm, [{
        id: 'portfolio-and-ucas-or-direct-route',
        kind: 'prepare',
        title: 'Creative portfolio, transcripts, and UCAS (Home) vs UCAS/online route (International)',
        detail: 'Home undergraduate applicants apply via UCAS; international undergraduate applicants may apply either directly via CSVPA’s online form or through UCAS, submitting academic qualifications, a creative portfolio and personal statement, and attending an interview where required.',
        action: 'Curate your art/design portfolio and submit via UCAS (UK home) or CSVPA’s online/UCAS route (international)',
      }]),
      ...from(csvpaEng, [{
        id: 'ba-english-proficiency',
        kind: 'ielts',
        title: 'BA (Hons) IELTS 5.5 overall with 5.5 minimum per element (MA requires 6.5 / 5.5)',
        detail: 'For all BA (Hons) undergraduate courses (and Graduate Diploma), CSVPA lists IELTS (UKVI or non-UKVI, Academic or General) 5.5 overall with 5.5 minimum in every element, dated within 2 years of intake start (academic qualifications within 5 years; MA pathways require 6.5 overall / 5.5 per element). Verify whether UKVI Student visa rules require a SELT.',
        action: 'Check your IELTS score (5.5 overall / 5.5 each element for BA) and confirm UKVI SELT requirements',
        ielts: { overall: 5.5, eachBand: 5.5 },
        ways: [
          {
            id: 'csvpa-alternative-english-benchmarks',
            title: 'PTE 59, TOEFL iBT 72 (or scale 4), B2 First 162, IB English 5 SL / 4 HL, or CBSE/CISCE XII 75%',
            detail: 'CSVPA’s BA (Hons) table also lists PTE Academic 59 (min 59), TOEFL iBT 72 (R18, L17, S19, W17; or 1–6 scale overall 4 with 4 per skill), B2 First 162 (min 162), IB English SL 5 / HL 4, HKDSE 3 with interview, CBSE/CISCE Standard XII English 75%, WAEC/WASSCE C+, or NECO C6 (Top-100 NIRF MOI applies only to Graduate Diploma and MA pathways, not BA).',
            sourceUrl: csvpaEng,
            checked: reviewedWave10a,
            action: 'Match your alternative English test or school English grade against CSVPA’s published BA table',
          },
        ],
      }]),
    ],
  },
  {
    id: 'galway-business-school-bachelor-of-business',
    collegeSlug: 'galway-business-school',
    university: 'Galway Business School',
    name: 'Bachelor of Business (QQI NFQ Level 7, 180 ECTS)',
    region: 'uk-ireland',
    officialUrl: gbsBb,
    scope: 'Three-year (60 ECTS/year) QQI-validated NFQ Level 7 Bachelor of Business in Salthill, Galway across CAO EU under-23 entry (code GB001), EU mature (23+)/part-time entry, and direct non-EU full-time entry.',
    intake: 'Jan & Sep 2027 (by 1 Jul / 31 Oct)',
    reviewed: reviewedWave10a,
    rules: [
      ...from(gbsEu, [{
        id: 'cao-eu-leaving-cert-or-mature-route',
        kind: 'confirm',
        title: 'EU/EEA/Swiss under-23 CAO (code GB001) Leaving Cert / QQI Level 5 or mature (23+) RPEL route',
        detail: 'Full-time EU/EEA/Swiss applicants under 23 apply via CAO (code GB001; Leaving Certificate O6/H7 passes or QQI/FETAC Level 5 full 8-module award), while EU mature (23+) and part-time learners apply directly to GBS with CV/RPEL review and interview.',
        action: 'Apply via CAO code GB001 (EU under-23) or contact GBS Admissions if applying via the EU mature/part-time route',
      }]),
      ...from(gbsIntl, [
        {
          id: 'english-and-mandatory-presessional',
          kind: 'ielts',
          title: 'IELTS 6.0+ (CEFR B2+) plus mandatory 3-week online pre-sessional Business English',
          detail: 'Non-native English speakers need IELTS 6.0+ (or equivalent; NFQ Level 8 Honours degrees list IELTS 6.5). In addition, all international learners must complete GBS’s mandatory 3-week online pre-sessional business English course ahead of the academic year.',
          action: 'Compare your IELTS score with 6.0+ and schedule GBS’s mandatory 3-week pre-sessional business English course',
          ielts: { overall: 6.0 },
          ways: [{
            id: 'pte-toeic-or-gbs-competency-test',
            title: 'PTE Academic 59, TOEIC 700–720, TOEFL, Duolingo, Cambridge, or GBS online English test',
            detail: 'GBS’s international application page lists PTE Academic 59 points or TOEIC 700–720 points as sample IELTS 6.0 benchmarks, alongside TOEFL, Cambridge English and Duolingo, and may require non-native speakers to sit the online GBS English Competency Test.',
            sourceUrl: gbsIntl,
            checked: reviewedWave10a,
            action: 'Confirm your PTE, TOEIC, TOEFL or Duolingo score with GBS Admissions before paying deposit fees',
          }],
        },
        {
          id: 'non-eu-pack-transfermate-escrow-and-irish-d-visa',
          kind: 'prepare',
          title: 'Non-EU direct pack (by 1 Jul / 31 Oct), Transfermate escrow & Irish Long-Stay D-Visa (8+ weeks)',
          detail: 'Non-EU applicants submit GBS’s direct application (with <=500-word personal statement and 2 recommendations) by 1 July (September intake) or 31 October (January intake), enrol full-time, pay fees in advance via GBS’s Transfermate Escrow Account, hold medical insurance, and allow 8+ weeks for Irish Long-Stay Study (D) Visa processing. Verify Irish immigration rules on official government channels.',
          action: 'Submit GBS’s non-EU pack by 1 July / 31 October and arrange Transfermate escrow & Irish D-Visa filing (8+ weeks)',
        },
      ]),
    ],
  },

  // ── Canada (4 — all 3 Wave 9C institutions + Memorial University) ─────────
  {
    id: 'academy-canada-diploma-admissions',
    collegeSlug: 'academy-canada',
    university: 'Academy Canada',
    name: 'Career, Business, Health & Skilled-Trades Diploma Programmes',
    region: 'canada',
    officialUrl: acadCanReqs,
    scope: 'Domestic and international admission to Academy Canada’s Newfoundland and Labrador career diplomas across High School/ABE/GED/CAEC and Mature Student (19+) pathways.',
    intake: 'Monthly / Apr–Jun 2027 deadlines',
    reviewed: reviewedWave10a,
    rules: [
      ...from(acadCanReqs, [{
        id: 'high-school-or-mature-caat-pathway',
        kind: 'confirm',
        title: 'High School / ABE / GED / CAEC graduation (min age 16) or Mature Student (19+) CAAT route',
        detail: 'Applicants qualify with High School graduation (or Adult Basic Education, GED or CAEC; minimum age 16), plus programme-specific prerequisites where listed (such as Level 3 Academic Math for CAD Drafting, Biology/English for Massage Therapy, or RNC/RCMP Vulnerable Sector checks for care programmes).',
        action: 'Check your high-school/equivalency transcript and any programme-specific math, science or conduct check',
        ways: [{
          id: 'mature-student-caat-assessment',
          title: 'Mature Student admission (age 19+) via interview & no-cost Canadian Adult Achievement Test (CAAT)',
          detail: 'Applicants aged 19 or older without High School, ABE, GED or CAEC completion can submit their most recent school marks, attend an interview with a college representative, and complete the Canadian Adult Achievement Test (CAAT) at no cost.',
          sourceUrl: acadCanReqs,
          checked: reviewedWave10a,
          action: 'Contact an Academy Canada Admissions Officer if applying via the 19+ Mature Student CAAT pathway',
        }],
      }]),
      ...from(acadCanIntl, [{
        id: 'international-english-and-pal-deposit',
        kind: 'ielts',
        title: 'International IELTS Academic 6.0 overall, CAD 150 fee & CAD 1,500 PAL/LOA seat confirmation',
        detail: 'Non-exempt international applicants submit IELTS Academic 6.0 overall, pay the non-refundable CAD 150 application fee, and—prior to receiving the Letter of Acceptance (LOA) and Provincial Attestation Letter (PAL)—pay the CAD 1,500 seat confirmation fee. Verify DLI and PGWP eligibility on canada.ca before applying.',
        action: 'Confirm IELTS 6.0 (or exemption), document deadlines (e.g. 29 Jan 2027 for Apr 2027) and IRCC DLI/PGWP rules',
        ielts: { overall: 6.0 },
        ways: [{
          id: 'cael-toefl-met-clb-or-three-year-english',
          title: 'CAEL 60, TOEFL iBT 79 (PBT 550 / CBT 213), MET 52, CLB 7, PELMO 58, or 3+ years English schooling',
          detail: 'Academy Canada also accepts CAEL 60, TOEFL iBT 79, MET 52, CLB Level 7 or PELMO 58, and waives testing for listed exempt countries or 3+ years of full-time high-school/post-secondary study in English.',
          sourceUrl: acadCanIntl,
          checked: reviewedWave10a,
          action: 'Submit your alternative test score or proof of 3+ years of English-medium study to Academy Canada',
        }],
      }]),
    ],
  },
  {
    id: 'teluq-undergraduate-distance-french',
    collegeSlug: 'universite-teluq',
    university: 'Université TÉLUQ',
    name: '1er Cycle Distance Bachelor’s, Major & Certificate Programmes (French-Medium)',
    region: 'canada',
    officialUrl: teluqCond,
    scope: '100% distance-learning French-medium undergraduate (1er cycle) and graduate (2e/3e cycle) admission at Université TÉLUQ within the Université du Québec network.',
    intake: 'Year-round / termly distance entry',
    reviewed: reviewedWave10a,
    rules: from(teluqCond, [
      {
        id: 'dec-or-adult-21-undergraduate-basis',
        kind: 'confirm',
        title: 'Quebec DEC (or equivalent), prior university degree, or age 21+ relevant experience route',
        detail: 'For 1er cycle programmes (baccalauréat, majeure, certificat, programme court), applicants meet one of three conditions: hold a Quebec Diplôme d’études collégiales (DEC) or equivalent, hold a university degree, or be at least 21 years old with relevant experience and knowledge (plus programme-specific French, secondary-language or math prerequisites).',
        action: 'Confirm whether you qualify via DEC/equivalent diploma, prior university degree, or the 21+ experience route',
      },
      {
        id: 'registrar-sealed-or-bci-transcript-and-distance-rule',
        kind: 'prepare',
        title: 'Direct institution-to-TÉLUQ sealed/BCI transcripts (2e/3e cycles) & 100% distance visa notice',
        detail: 'For 2e and 3e cycle degrees (maîtrise, DESS, doctorat), official transcripts are valid only when sent directly from the issuing registrar in a sealed envelope or via Quebec’s BCI electronic gateway. Because TÉLUQ delivers instruction 100% by distance, verify IRCC Study Permit and PGWP distance-learning exclusions on canada.ca before applying from abroad.',
        action: 'Arrange direct registrar-sealed or BCI transcript delivery and verify IRCC distance-learning rules if outside Canada',
      },
    ]),
  },
  {
    id: 'gdi-suntep-bachelor-of-education',
    collegeSlug: 'gabriel-dumont-institute',
    university: 'Gabriel Dumont Institute',
    name: 'SUNTEP Four-Year Bachelor of Education (Saskatoon, Regina & Prince Albert)',
    region: 'canada',
    officialUrl: gdiSuntep,
    scope: 'Four-year pre-service Bachelor of Education delivered by Gabriel Dumont Institute in partnership with Saskatchewan’s Ministry of Advanced Education, the University of Saskatchewan and the University of Regina.',
    intake: 'Fall (early deadlines Feb 1 / Feb 15)',
    reviewed: reviewedWave10a,
    rules: from(gdiSuntep, [
      {
        id: 'grade-12-average-or-adult-21-admission',
        kind: 'confirm',
        title: 'Grade 12 approved-course average (70% USask / 65% URegina) or Adult/Special (21+) admission',
        detail: 'SUNTEP requires Grade 12 with at least a 70% average in approved courses for the University of Saskatchewan centre (Saskatoon) or a 65% average for the University of Regina route, or Adult/Special admission for applicants aged 21 or older (Adult 12 preferred). Qualified Métis applicants are sponsored for tuition and required fees across the four years.',
        action: 'Check your Grade 12 approved-course average (70% Saskatoon / 65% Regina) or 21+ Adult admission eligibility',
      },
      {
        id: 'screening-interview-and-sptrb-vulnerable-sector',
        kind: 'prepare',
        title: 'Screening committee interview, vulnerable-sector check & Feb 1 / Feb 15 early deadlines',
        detail: 'All SUNTEP applicants interview with a screening committee and must provide a criminal record check with a vulnerable sector search for school field placements (teacher certification questions go to the Saskatchewan Professional Teachers Regulatory Board, SPTRB). Early admission closes 1 February (Saskatoon) and 15 February (Regina and Prince Albert), with ongoing review until seats fill.',
        action: 'Submit your SUNTEP application before 1 Feb (Saskatoon) or 15 Feb (Regina/Prince Albert) and prepare for the interview',
      },
    ]),
  },
  {
    id: 'memorial-undergraduate-general-admission',
    collegeSlug: 'memorial-university-of-newfoundland',
    university: 'Memorial University of Newfoundland',
    name: 'Undergraduate General Admission — English Proficiency & Curriculum Entry',
    region: 'canada',
    officialUrl: munEng,
    scope: 'General undergraduate English language proficiency and test-validity criteria at Memorial University of Newfoundland (Bachelor of Engineering sets additional English test thresholds).',
    intake: '2026–2027 undergraduate intakes',
    reviewed: reviewedWave10a,
    rules: from(munEng, [
      {
        id: 'ielts-65-reading-writing-60',
        kind: 'ielts',
        title: 'IELTS Academic (or UKVI) 6.5 overall with >= 6.0 in Reading & Writing within 2 years',
        detail: 'Memorial requires standardized English proficiency tests to be taken within 2 years prior to the admission application and verifiable with the testing provider. For IELTS Academic (or IELTS Academic for UKVI; General Training not accepted), the minimum is 6.5 overall with at least 6.0 in reading and writing.',
        action: 'Verify your IELTS Academic result (within 2 years) meets 6.5 overall and 6.0+ in Reading and Writing',
        ielts: { overall: 6.5 },
        ways: [
          {
            id: 'mun-toefl-det-pte-cael-cambridge-met',
            title: 'TOEFL iBT 4.5 (or 83 pre-Jan 2026), Duolingo 115, PTE 60, CAEL 60, C1/C2 176, or MET 59',
            detail: 'Memorial also accepts TOEFL iBT / Home Edition 4.5 overall with 4.0 R&W (or 83 overall with 20 R&W for valid tests up to Jan 2026), Duolingo 115, PTE Academic 60, CAEL 60, C1 Advanced / C2 Proficiency 176, or Michigan English Test (MET) 59.',
            sourceUrl: munEng,
            checked: reviewedWave10a,
            action: 'Upload your final TOEFL, DET, PTE, CAEL, C1/C2 or MET score to Memorial’s admissions portal',
          },
          {
            id: 'grenfell-intensive-english-bridge',
            title: 'Early acceptance via Memorial’s Intensive English Program or Bridge Program (Grenfell Campus)',
            detail: 'Applicants below the direct test minimums may be considered for early acceptance if they enrol in Memorial University’s Intensive English Program or Intensive English Bridge Program at Grenfell Campus.',
            sourceUrl: munEng,
            checked: reviewedWave10a,
            action: 'Check Grenfell Campus Intensive English / Bridge eligibility if below direct test minimums',
          },
        ],
      },
    ]),
  },

  // ── Australia & New Zealand (1 — Wave 9C NZGSE) ───────────────────────────
  {
    id: 'nzgse-pgdip-teaching-primary-secondary',
    collegeSlug: 'new-zealand-graduate-school-of-education',
    university: 'New Zealand Graduate School of Education',
    name: 'Postgraduate Diploma in Teaching (Primary 155 Credits & Secondary 120 Credits, Level 8)',
    region: 'australia-nz',
    officialUrl: nzgseApply,
    scope: 'School-based Level 8 Initial Teacher Education in Christchurch (January and July intakes) for Bachelor’s graduates entering Primary (usually 5 terms) or Secondary (usually 4 terms) teaching.',
    intake: '25 Jan 2027 & 19 Jul 2027',
    reviewed: reviewedWave10a,
    rules: [
      ...from(nzgseApply, [
        {
          id: 'bachelors-degree-and-secondary-300-level-or-primary-tec',
          kind: 'confirm',
          title: 'Bachelor’s degree (+ 300-level curriculum subject for Secondary; TEC Literacy/Numeracy for Primary)',
          detail: 'All applicants need a Bachelor’s degree (overseas degrees may require an NZQA assessment before processing). Secondary applicants must hold papers to at least 300-level in a New Zealand secondary curriculum subject; Primary applicants must sit and pass the Tertiary Education Commission (TEC) Literacy and Numeracy Adult Assessment Tool before enrolment.',
          action: 'Verify your degree (and NZQA assessment if overseas) plus 300-level Secondary papers or Primary TEC assessment',
        },
        {
          id: 'character-fitness-english-and-police-vetting',
          kind: 'prepare',
          title: 'Two character referees, Fitness to Teach Declaration, Teaching Council English rule & NZ Police check',
          detail: 'NZGSE assesses six selection pillars plus employability: two good-character referees, a Fitness to Teach Declaration, the Teaching Council of Aotearoa New Zealand’s English-language requirement, an interview, and NZ Police vetting.',
          action: 'Download NZGSE’s Application Pack, line up two character referees and complete the Fitness to Teach declaration',
        },
      ]),
      ...from(nzgseFees, [{
        id: 'public-trust-full-advance-international-fee',
        kind: 'confirm',
        title: 'Public Trust student-fee protection & full advance international tuition payment for NZ visa',
        detail: 'NZGSE protects tuition payments through New Zealand’s Public Trust scheme; eligible domestic interns access StudyLink and TeachNZ scholarships, while immigration rules require international students to pay programme fees in full in advance. Confirm Fee Paying Student Visa rules on immigration.govt.nz.',
        action: 'Confirm Public Trust payment steps (or domestic StudyLink/TeachNZ options) and INZ student-visa requirements',
      }]),
    ],
  },

  // ── India (4 — all 4 Wave 9C Indian institutions) ─────────────────────────
  {
    id: 'allahabad-university-phd-rat',
    collegeSlug: 'university-of-allahabad',
    university: 'University of Allahabad',
    name: 'Doctoral (Ph.D.) Admission via Research Aptitude Test (RAT)',
    region: 'india',
    officialUrl: alldPhd,
    scope: 'Central University doctoral admissions across University of Allahabad departments and constituent colleges via the Research Aptitude Test (RAT), alongside PGAT postgraduate and International Student Office channels.',
    intake: '2026–2027 academic session',
    reviewed: reviewedWave10a,
    rules: [
      ...from(alldPhd, [{
        id: 'rat-doctoral-bulletin-and-abc-id',
        kind: 'confirm',
        title: 'Master’s eligibility, Research Aptitude Test (RAT) notification & Academic Bank of Credits (ABC) ID',
        detail: 'University of Allahabad conducts doctoral admissions through its Research Aptitude Test (RAT) notification (with separate CUET-UG undergraduate and PGAT postgraduate admission portals) and requires students to maintain an Academic Bank of Credits (ABC) ID.',
        action: 'Review the current Ph.D. RAT subject seat matrix and guidelines on allduniv.ac.in and generate your ABC ID',
      }]),
      ...from(alldIntl, [{
        id: 'international-students-advisor-route',
        kind: 'confirm',
        title: 'Foreign-national routing through the International Student Office & International Students Advisor',
        detail: 'University of Allahabad’s International Student Office administers the MEA & MHRD supernumerary quota for international students through a single-window system—coordinating ICCR and embassy/consulate scholarship nominations while allowing self-supporting foreign candidates to apply directly via the International Students Advisor. Verify Indian student-visa requirements on official Government of India channels.',
        action: 'If applying as an international candidate, contact the International Students Advisor via allduniv.ac.in',
      }]),
    ],
  },
  {
    id: 'davv-indore-cuet-utd-programmes',
    collegeSlug: 'devi-ahilya-vishwavidyalaya',
    university: 'Devi Ahilya Vishwavidyalaya',
    name: 'University Teaching Department (UTD) Integrated, UG & PG Programmes via CUET',
    region: 'india',
    officialUrl: davvCuetUg,
    scope: 'Merit counselling for Devi Ahilya Vishwavidyalaya’s Indore University Teaching Departments (programs formerly under DAVV CET) using NTA CUET (UG) and CUET (PG) scores.',
    intake: '2026–27 counselling rounds',
    reviewed: reviewedWave10a,
    rules: [
      ...from(davvCuetUg, [{
        id: 'cuet-ug-subject-mapping-and-davv-counselling',
        kind: 'confirm',
        title: 'NTA CUET (UG) paper mapping, separate DAVV counselling registration & choice filling',
        detail: 'Applicants to DAVV’s integrated and undergraduate UTD programmes must sit the mapped NTA CUET (UG) papers and then complete separate online DAVV counselling registration, merit-list tracking, choice filling and in-person document verification.',
        action: 'Verify DAVV’s CUET (UG) subject-mapping sheet and register on dauniv.ac.in when Round-1 counselling opens',
      }]),
      ...from(davvCuetPg, [{
        id: 'cuet-pg-merit-and-offline-verification',
        kind: 'prepare',
        title: 'CUET (PG) score card, choice-filling schedule & physical document verification',
        detail: 'Postgraduate UTD applicants register with their NTA CUET (PG) score card for DAVV’s first, second and department-level counselling rounds and attend scheduled physical-mode document verification in Indore with original marksheets and category certificates.',
        action: 'Keep your CUET (PG) score card and original certificates ready for DAVV choice filling and offline verification',
      }]),
    ],
  },
  {
    id: 'gec-kozhikode-btech-mtech',
    collegeSlug: 'government-engineering-college-kozhikode',
    university: 'Government Engineering College, Kozhikode',
    name: 'B.Tech (CEE Kerala Code KKE) & M.Tech (GATE / DTE Kerala) Programmes',
    region: 'india',
    officialUrl: geckkdAdm,
    scope: 'First-year B.Tech, 3rd-semester diploma lateral-entry B.Tech, and AICTE-approved M.Tech admissions at Government Engineering College, Kozhikode (APJ Abdul Kalam Technological University affiliation).',
    intake: 'Annual CEE / DTE Kerala cycle',
    reviewed: reviewedWave10a,
    rules: from(geckkdAdm, [
      {
        id: 'btech-pcm-fifty-percent-and-keam',
        kind: 'confirm',
        title: 'B.Tech 10+2 PCM >= 50% (Math >= 50%) & CEE Kerala KEAM allotment (Code KKE)',
        detail: 'First-year B.Tech requires Higher Secondary (or equivalent) with at least 50% in Mathematics and 50% in Physics, Chemistry and Mathematics combined (45% for eligible SEBC; pass for SC/ST) plus qualification in CEE Kerala’s state entrance exam (KEAM; college code KKE).',
        action: 'Check your 10+2 Mathematics and PCM marks (50% general / 45% SEBC) and enter code KKE in CEE Kerala options',
        ways: [{
          id: 'diploma-lateral-entry-btech',
          title: '3-year AICTE Engineering Diploma lateral entry into 3rd-semester B.Tech (completed by 31 May)',
          detail: 'Holders of a 3-year AICTE-approved engineering diploma with 60% marks (50% SC/ST) who qualify the Kerala state lateral-entry entrance exam can enter the 3rd semester directly (or 1st year with >=50% cumulative in Years 2–3 plus KEAM).',
          sourceUrl: geckkdAdm,
          checked: reviewedWave10a,
          action: 'Check Kerala’s lateral-entry entrance notification if applying with a 3-year engineering diploma',
        }],
      },
      {
        id: 'mtech-gate-htta-sponsored-or-iccr',
        kind: 'confirm',
        title: 'M.Tech AICTE B.E./B.Tech eligibility, GATE HTTA assistantship & DTE Kerala / ICCR routes',
        detail: 'M.Tech selection is coordinated under Directorate of Technical Education (DTE) Kerala and KTU rules for AICTE-approved engineering graduates: GATE-qualified admittees are eligible for AICTE Half-Time Teaching Assistantships (HTTA), alongside industry/R&D sponsored seats and ICCR foreign-national nominations.',
        action: 'Monitor DTE Kerala M.Tech allotment notices and keep your valid GATE scorecard (or ICCR/sponsorship papers) ready',
      },
    ]),
  },
  {
    id: 'mgkvp-varanasi-ug-pg-samarth',
    collegeSlug: 'mahatma-gandhi-kashi-vidyapith',
    university: 'Mahatma Gandhi Kashi Vidyapith',
    name: 'Undergraduate, Postgraduate, Diploma & Professional Admissions (Main & Regional Campuses)',
    region: 'india',
    officialUrl: mgkvpAdm,
    scope: 'State university admissions across MGKVP’s Varanasi main campus, Gangapur campus, NTPC campus and Bhairav Talab campus via MGKVP entrance brochures and UP Samarth ERP.',
    intake: '2026–27 academic session',
    reviewed: reviewedWave10a,
    rules: from(mgkvpAdm, [
      {
        id: 'campus-brochure-and-entrance-syllabus',
        kind: 'confirm',
        title: 'Separate 2026–27 Undergraduate, Postgraduate, Professional & Regional-Campus Admission Brochures',
        detail: 'MGKVP publishes dedicated 2026–27 Admission Brochures for Undergraduate, Postgraduate, Professional and Diploma programmes—as well as Gangapur and NTPC campus brochures—together with the 2026–27 Entrance Examination Syllabus and faculty counselling lists (such as LL.B., B.A. LL.B., B.P.Ed. and M.P.Ed.).',
        action: 'Download the 2026–27 MGKVP Admission Brochure and Entrance Examination Syllabus for your target faculty and campus',
      },
      {
        id: 'online-application-gate-pass-and-samarth-fee',
        kind: 'prepare',
        title: 'Online application, Entrance Result / Gate Pass / Confirmation Letter & Samarth ERP enrolment',
        detail: 'Applicants submit the online form on mgkvp.ac.in, download their Admit Card, and—upon qualifying—complete faculty counselling, Gate Pass / Fee Receipt / Confirmation Letter generation, and Samarth ERP portal registration within notified deadlines.',
        action: 'Track MGKVP counselling notices, generate your Gate Pass / Confirmation Letter and pay fees via Samarth ERP on time',
      },
    ]),
  },

  // ── Europe (1 — Chalmers University of Technology) ────────────────────────
  {
    id: 'chalmers-english-masters-120-ects',
    collegeSlug: 'chalmers-university-of-technology',
    university: 'Chalmers University of Technology',
    name: 'English-Taught Master’s Programmes (MSc — 120 Credits / 2 Years)',
    region: 'europe',
    officialUrl: chalmersAdm,
    scope: 'Two-year (120-credit / 120-ECTS) English-taught Master of Science programmes in Gothenburg applied for via Sweden’s national portal (universityadmissions.se).',
    intake: 'Autumn 2027 (apply mid-Oct – mid-Jan)',
    reviewed: reviewedWave10a,
    rules: [
      ...from(chalmersAdm, [{
        id: 'universityadmissions-october-january-window',
        kind: 'prepare',
        title: 'Mid-October to Mid-January national application on universityadmissions.se (Swedish BSc note)',
        detail: 'All Chalmers two-year Master’s (120 ECTS) programmes are taught in English and accept applications from mid-October to mid-January via universityadmissions.se (whereas Chalmers Bachelor’s and Foundation Year programmes are taught in Swedish and require advanced Swedish).',
        action: 'Submit your Chalmers Master’s application and supporting documents on universityadmissions.se in the Oct–Jan round',
      }]),
      ...from(chalmersFees, [{
        id: 'eu-eea-exemption-versus-chalmers-pay-portal-and-june-15-rule',
        kind: 'confirm',
        title: 'EU/EEA/Swiss fee exemption vs semesterly SEK invoice, Chalmers Pay Portal & 15 June permit cutoff',
        detail: 'Non-EU/EEA/Swiss citizens pay per-semester tuition in full via the Chalmers Pay Portal (SEK 95,000/semester for standard MSc or SEK 135,000/semester for Architectural/Urban/Human-Centred Design from AY 2027/28) before applying to the Swedish Migration Agency; residence-permit filings after 15 June forfeit tuition-refund eligibility. Verify bank/sanctions and permit rules on official sites.',
        action: 'Confirm EU/EEA exemption or pay Semester-1 invoice in Chalmers Pay Portal and apply to Migrationsverket before 15 June',
      }]),
    ],
  },

  // ── USA (2 — University at Buffalo & Oregon State University) ─────────────
  {
    id: 'ub-suny-first-year-undergraduate',
    collegeSlug: 'university-at-buffalo',
    university: 'University at Buffalo',
    name: 'First-Year Undergraduate Admission (ApplySUNY, Common App & Coalition)',
    region: 'usa',
    officialUrl: ubFirstYear,
    scope: 'Holistic first-year SUNY flagship undergraduate admission in Buffalo, New York across Early Action (Nov 1) and Regular Decision (Feb 1) for domestic and international applicants.',
    intake: 'Fall (EA Nov 1 / RD Feb 1) & Spring',
    reviewed: reviewedWave10a,
    rules: [
      ...from(ubFirstYear, [
        {
          id: 'platform-stars-and-audition-majors',
          kind: 'prepare',
          title: 'Single portal (ApplySUNY / Common App / Coalition, USD 50 or waiver) + STARS transcript record',
          detail: 'Submit one application (ApplySUNY, Common App or Coalition; USD 50 fee or SUNY/Common App/NACAC waiver) and complete UB’s Self-reported Transcript and Academic Record System (STARS) via your Admissions Portal (4 yrs English, 4 social studies, 3 science, 3 second language, >=3 college-prep math suggested; Music and Theatre & Dance require an audition).',
          action: 'Submit one UB application by Nov 1 (EA) or Feb 1 (RD) and complete STARS in your UB Admissions Portal',
        },
        {
          id: 'ub-english-proficiency',
          kind: 'ielts',
          title: 'IELTS Academic 6.0 overall (if native language not English or non-English high school study)',
          detail: 'Applicants whose native language is not English and who completed any part of high school in a non-English-speaking country submit proof of English proficiency: IELTS Academic minimum 6.0.',
          action: 'Compare your IELTS Academic overall band with UB’s 6.0 undergraduate minimum',
          ielts: { overall: 6.0 },
          ways: [{
            id: 'ub-toefl-det-pte-sat-act-ib-ap-igcse',
            title: 'TOEFL iBT 70 or 4 (MyBest accepted), DET 105, PTE 50, SAT ERWS 500, ACT 18 E&R, IB 5, AP 4, or IGCSE/GCE C',
            detail: 'UB’s first-year table also accepts TOEFL iBT (including MyBest) 70 or 4, Duolingo 105, PTE Academic / Online 50, SAT ERWS 500, ACT English & Reading 18, IB English A 5, AP English 4 (and/or class B), or British IGCSE/O-Level/AS/A-Level English C.',
            sourceUrl: ubFirstYear,
            checked: reviewedWave10a,
            action: 'Submit your qualifying TOEFL, DET, PTE, SAT/ACT, IB, AP or IGCSE/A-Level English result to UB',
          }],
        },
      ]),
      ...from(ubIntl, [{
        id: 'may-1-deposit-and-iss-f1-steps',
        kind: 'confirm',
        title: 'December 15 Honors priority, May 1 enrollment deposit & UB International Student Services F-1 steps',
        detail: 'Fall international first-year timelines match Nov 1 Early Action, Dec 15 Honors College priority, Feb 1 Regular Decision and May 1 enrollment/tuition deposit (Oct 1 / Dec 1 for Spring). Verify Form I-20 financial documentation and U.S. F-1 visa procedures with UB ISS and official U.S. government sites.',
        action: 'Track UB’s Dec 15 Honors / Feb 1 RD dates and verify Form I-20 & F-1 visa requirements with UB ISS',
      }]),
    ],
  },
  {
    id: 'oregon-state-first-year-undergraduate',
    collegeSlug: 'oregon-state-university',
    university: 'Oregon State University',
    name: 'First-Year Undergraduate Holistic Admission & Direct Engineering Calculus Rule',
    region: 'usa',
    officialUrl: osuReqs,
    scope: 'Test-optional holistic first-year admission at Oregon State University in Corvallis, including preferred C- subject units and direct-entry College of Engineering math readiness.',
    intake: '2026–2027 quarterly / Fall entry',
    reviewed: reviewedWave10a,
    rules: from(osuReqs, [
      {
        id: 'osu-five-subject-areas',
        kind: 'courses',
        title: 'Preferred high-school subject pattern (C- or better) & Pre-Calculus/Calculus for direct Engineering',
        detail: 'OSU looks for C- or better across 4 years Language Arts, 3 years Math (4 encouraged; Pre-Calculus or Calculus required for direct first-term admission into an Engineering major), 3 years Social Studies, 3 years Science (at least two disciplines), and 2 years Secondary Language (or graduation completion at OSU).',
        action: 'Tick the preferred OSU subject units you have completed with C- or higher (plus Pre-Calculus/Calculus for Engineering)',
        courses: {
          options: [
            '4 years Language Arts (C- or better)',
            '3+ years Math — Algebra/Geometry/Data Science (Pre-Calculus or Calculus for direct Engineering)',
            '3 years Social Studies (C- or better)',
            '3 years Science across at least two disciplines (C- or better)',
            '2 years Secondary Language (or Seal of Biliteracy / ASL / OSU completion)',
          ],
          groups: [
            ['4 years Language Arts (C- or better)'],
            ['3+ years Math — Algebra/Geometry/Data Science (Pre-Calculus or Calculus for direct Engineering)'],
            ['3 years Social Studies (C- or better)'],
            ['3 years Science across at least two disciplines (C- or better)'],
            ['2 years Secondary Language (or Seal of Biliteracy / ASL / OSU completion)'],
          ],
        },
      },
      {
        id: 'test-optional-no-recs-and-english-recency',
        kind: 'confirm',
        title: 'Test-optional policy, no routine recommendation letters & 2-year English test recency',
        detail: 'OSU is test-optional and does not require letters of recommendation (except on denial appeals). Applicants educated outside the US, UK, Australia, English-speaking Canada or New Zealand may be asked for English proficiency scores taken within 2 years of the entry term.',
        action: 'Prepare your application essay and confirm whether OSU requires a <=2-year English test score for your schooling',
      },
    ]),
  },

  // ── Middle East (2 — Al Ain University & American University of Ras Al Khaimah) ──
  {
    id: 'al-ain-university-english-undergraduate',
    collegeSlug: 'al-ain-university',
    university: 'Al Ain University',
    name: 'English-Medium Bachelor’s Degrees (Dentistry, Pharmacy, Engineering, Nursing & Business)',
    region: 'middle-east',
    officialUrl: aauUg,
    scope: 'Undergraduate admission across Al Ain University’s Al Ain and Abu Dhabi campuses for English-taught degrees in Dentistry (BDS), Pharmacy/PharmD, Engineering/Computing, Nursing/Nutrition and Business.',
    intake: '2026–2027 Fall & Spring semesters',
    reviewed: reviewedWave10a,
    rules: from(aauUg, [
      {
        id: 'subject-competency-and-bds-interview',
        kind: 'confirm',
        title: 'BDS 90% Math + 2 sciences & interview; Pharmacy/Engineering 80% Math + sciences (or 3-cr remedial)',
        detail: 'Bachelor of Dental Surgery requires 90% in Math plus two of Physics/Biology/Chemistry and an interview (80%–89.9% adds a non-GPA pass/fail remedial course). Pharmacy/PharmD requires 80% in Math plus two of Physics/Biology/Chemistry, and Civil/Computer/Networks Engineering requires 80% in Math, Physics and Chemistry/Biology (deficiencies take a 3 CR.H. remedial course in Semester 1).',
        action: 'Check your high-school Math and science percentages against AAU’s BDS (90%), Pharmacy (80%) or Engineering (80%) table',
      },
      {
        id: 'aau-english-proficiency',
        kind: 'ielts',
        title: 'IELTS 5.0 (or High School English 80% / TOEFL 500 / English curriculum / 3-cr remedial)',
        detail: 'For all English-taught undergraduate programmes at AAU, applicants present IELTS 5.0, TOEFL 500, or a minimum High School English score of 80% (waived if prior curriculum was taught in English; otherwise students take a 3 CR.H. pass/fail remedial English course outside the GPA).',
        action: 'Confirm IELTS 5.0, TOEFL 500, High School English >=80%, English-medium waiver, or Semester-1 remedial English',
        ielts: { overall: 5.0 },
        ways: [{
          id: 'high-school-english-80-toefl-500-or-remedial',
          title: 'High School English >= 80%, TOEFL 500, English-taught school waiver, or 3 CR.H. remedial English',
          detail: 'AAU waives the test if your secondary curriculum was taught in English, accepts High School English >= 80% or TOEFL 500, and enrols other admits in a 3-credit-hour pass/fail remedial English course.',
          sourceUrl: aauUg,
          checked: reviewedWave10a,
          action: 'Verify whether your school transcript meets AAU’s 80% English or English-curriculum exemption',
        }],
      },
    ]),
  },
  {
    id: 'aurak-undergraduate-admissions',
    collegeSlug: 'american-university-of-ras-al-khaimah',
    university: 'American University of Ras Al Khaimah',
    name: 'Undergraduate Bachelor of Science, Architecture & Arts Admissions',
    region: 'middle-east',
    officialUrl: aurakReqs,
    scope: 'American-style undergraduate degree entry in Ras Al Khaimah across Engineering & Computing (75%–80%), Business/Biotechnology/Psychology (70%) and Mass Communication (65%), plus UAE Ministry equivalency and student residence visa steps.',
    intake: '2026–2027 (apply 2+ months ahead)',
    reviewed: reviewedWave10a,
    rules: [
      ...from(aurakReqs, [
        {
          id: 'secondary-track-percentage-and-stem-80-or-accuplacer',
          kind: 'confirm',
          title: 'Secondary average (65%–80% UAE track or converted foreign certificate) & 80% STEM / Accuplacer',
          detail: 'AURAK requires 75% Elite/Advanced (or 80% General with Semester-1 foundation Math & Physics) for Engineering, 70% for Business/Biotechnology/Psychology, and 65% for Mass Communication (foreign certificates are converted to UAE equivalents). Engineering, AI and CS also require >=80% in High School Math & Physics (Math & Chemistry for Chemical Engineering; Biology >=80% for Biotechnology) or passing AURAK’s Accuplacer test.',
          action: 'Check your high-school average and 80% Math/Physics/Chemistry/Biology (or schedule AURAK’s Accuplacer placement)',
        },
        {
          id: 'aurak-english-proficiency',
          kind: 'ielts',
          title: 'Academic IELTS 5.0 (or TOEFL iBT 61 / PBT 500 / Duolingo 80 / campus OOPT)',
          detail: 'Undergraduate direct entry at AURAK requires Academic IELTS 5.0 (or one of the published equivalent English test benchmarks).',
          action: 'Compare your Academic IELTS score with 5.0 or review AURAK’s alternative tests and Preparatory English option',
          ielts: { overall: 5.0 },
          ways: [{
            id: 'aurak-toefl-duolingo-or-campus-oopt',
            title: 'TOEFL iBT 61, TOEFL PBT 500, Duolingo English Test 80, or on-campus Oxford Online Placement Test (OOPT)',
            detail: 'AURAK’s undergraduate table also accepts TOEFL iBT 61, TOEFL paper-based 500, Duolingo English Test 80, or passing the Oxford Online Placement Test (OOPT) at the AURAK campus.',
            sourceUrl: aurakReqs,
            checked: reviewedWave10a,
            action: 'Submit TOEFL iBT 61+, Duolingo 80+, or book the on-campus OOPT with AURAK Admissions',
          }],
        },
      ]),
      ...from(aurakIntl, [{
        id: 'attestation-moe-equivalency-and-rak-student-visa',
        kind: 'prepare',
        title: 'Attested transcripts, UAE MOE Certificate of Equivalency, Prep English & RAK student-visa steps',
        detail: 'International admits submit attested secondary certificates/transcripts, obtain a UAE Ministry of Education Certificate of Equivalency in Dubai upon arrival (applicants at IELTS 4.5 or TOEFL iBT 32–34 may enter AURAK’s 4-month Preparatory English Language Program with two academic courses), and complete RAK medical screening, fingerprinting and semester fee payment for residence visas. Verify UAE visa rules on official channels.',
        action: 'Start attestation at least 2 months ahead and confirm UAE MOE equivalency & RAK student-visa requirements',
      }]),
    ],
  },

  // ── Russia & CIS (1 — Kazan Federal University) ───────────────────────────
  {
    id: 'kfu-kazan-english-taught-programmes',
    collegeSlug: 'kazan-federal-university',
    university: 'Kazan Federal University',
    name: 'English-Taught Specialist, Bachelor’s & Master’s Degrees (Kazan Campus)',
    region: 'russia',
    officialUrl: kfuEngFees,
    scope: 'Full-degree English-medium programmes at Kazan Federal University (General Medicine, International Business, Software Engineering, Petroleum Engineering, Geology & Strategic Management).',
    intake: '2026–2027 academic year',
    reviewed: reviewedWave10a,
    rules: [
      ...from(kfuEngFees, [{
        id: 'english-programme-selection-and-dentistry-language-note',
        kind: 'confirm',
        title: 'Full-English track selection (note Dentistry Years 3–5 switch to Russian)',
        detail: 'KFU’s 2026–2027 English-taught table covers 6-year General Medicine, 4-year International Business and Software Engineering, and 2-year Master’s in Petroleum Engineering, Geology, Strategic Management and AI Software Engineering (whereas Dentistry teaches Courses 1–2 in English and Courses 3–5 in Russian).',
        action: 'Confirm the medium of instruction across all study years for your chosen KFU Kazan programme',
      }]),
      ...from(kfuStep2, [{
        id: 'entrance-exams-7-day-full-year-payment-and-45-day-invitation',
        kind: 'prepare',
        title: 'KFU entrance exams, 100% Year-1 tuition payment within 7 calendar days & 45-day visa invitation',
        detail: 'After passing KFU entrance exams, admissions officers issue the Contract of Studies within ~10 days; applicants must pay 100% of Year-1 tuition within 7 calendar days and upload the signed contract scan. KFU prepares the Russian student-visa invitation only after full Year-1 prepayment (ready ~45 days after the enrollment order). Verify Russian visa rules with the official Embassy/Consulate.',
        action: 'Plan for KFU entrance exams, 7-day full Year-1 bank transfer upon contract receipt, and 45-day visa-invitation lead time',
      }]),
    ],
  },

  // ── East & Southeast Asia (1 — Tokyo Metropolitan University) ─────────────
  {
    id: 'tmu-english-undergraduate-and-graduate',
    collegeSlug: 'tokyo-metropolitan-university',
    university: 'Tokyo Metropolitan University',
    name: 'English-Taught Undergraduate (Biological Sciences & T-GLIPs I) & Graduate Admissions',
    region: 'east-southeast-asia',
    officialUrl: tmuStudy,
    scope: 'English-medium undergraduate selection (Department of Biological Sciences, SAT/ACT/IB Comprehensive Selection, and AY 2027 School of Urban Environmental Sciences T-GLIPs I) plus 7 Graduate School exam cycles at TMU.',
    intake: 'AY 2027 & AY 2028 cycles',
    reviewed: reviewedWave10a,
    rules: [
      ...from(tmuStudy, [{
        id: 'english-undergraduate-tracks-and-department-essay-forms',
        kind: 'confirm',
        title: 'Biological Sciences Special Selection, Comprehensive SAT/ACT/IB Method, or AY 2027 T-GLIPs I',
        detail: 'While most TMU bachelor’s courses require Japanese, English-conducted undergraduate entry is offered in Faculty of Science Biological Sciences (Special Selection & Fall Entrance), Comprehensive Selection (SAT/ACT and IB methods), and—from AY 2027—T-GLIPs I in Geography, Civil & Environmental Engineering, Applied Chemistry for Environment, and Tourism Science (each using its own designated Essay Form 1–4).',
        action: 'Verify recognized entrance exams, download the exact TMU guideline PDF and use your department’s specific Essay Form',
      }]),
      ...from(tmuGradExam, [{
        id: 'graduate-school-summer-winter-exam-windows',
        kind: 'prepare',
        title: 'Graduate School-specific Summer (Jun–Aug) & Winter (Dec–Feb) examination windows',
        detail: 'Each of TMU’s 7 graduate schools (Humanities, Law & Politics, Management, Science, Urban Environmental Sciences, Systems Design, and Human Health Sciences) runs its own Summer/September and Winter/February exam schedules, mail-in/online filing windows, and foreign-student special selections. Verify Japan Student visa (COE) steps on official government sites.',
        action: 'Check your target TMU Graduate School’s exact Summer or Winter application window and prior supervisor contact rules',
      }]),
    ],
  },
];
