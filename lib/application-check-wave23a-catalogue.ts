// Wave 23A expansion — reviewed programme eligibility profiles for all 16 Wave 22B institutions
// plus The University of Sheffield (UK & Ireland) and Westminster International University in Tashkent (Russia & CIS)
// for 9/9 destination parity (18 routes total: 343 -> 361 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-14.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave23a = '2026-12-14';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const saskProc = 'https://saskpolytech.ca/admissions/apply-and-register/admission-processes.aspx';
const saskIntlApply = 'https://saskpolytech.ca/programs-and-courses/international/apply-now.aspx';
const saskFeesIdx = 'https://saskpolytech.ca/admissions/tuition-and-fees/index.aspx';
const uowcApply = 'https://www.uowcollege.edu.au/courses-pathways/apply/';
const uowcIntlFees = 'https://www.uowcollege.edu.au/support-resources/student-services/fees/international/';
const tafenswSteps = 'https://www.tafensw.edu.au/international/apply/steps-to-apply';
const tafenswNonTui = 'https://www.tafensw.edu.au/international/apply/non-tuition-costs';
const plovdivIntl = 'https://uni-plovdiv.bg/en/pages/index/334/';
const plovdivOverview = 'https://uni-plovdiv.bg/en/pages/index/2/';
const auPlovdivAdm = 'https://www.au-plovdiv.bg/en/admission-agricultural-university';
const auPlovdivIntl =
  'https://www.au-plovdiv.bg/en/admission-agricultural-university/%D1%87%D1%83%D0%B6%D0%B4%D0%B5%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%BD%D0%B8-%D1%81%D1%82%D1%83%D0%B4%D0%B5%D0%BD%D1%82%D0%B8';
const ucllDegApp = 'https://www.ucll.be/en/degree-application';
const ucllFees = 'https://www.ucll.be/en/tuitionfees';
const vlerickGm = 'https://www.vlerick.com/en/programmes/masters-programmes/masters-in-general-management/';
const vlerickFin = 'https://www.vlerick.com/en/programmes/masters-programmes/masters-in-financial-management/';
const scsuFy = 'https://www.southernct.edu/admissions/first-year';
const scsuIntl = 'https://www.southernct.edu/admissions/international';
const scsuCoa = 'https://www.southernct.edu/tuition-aid/cost-of-attendance';
const ctstateApply = 'https://ctstate.edu/admissions-registration/how-to-apply';
const ctstateFees = 'https://ctstate.edu/admissions-registration/tuition-fees';
const ivcStart = 'https://www.ivc.edu/admissions/get-started';
const ivcCoa = 'https://www.ivc.edu/financial-aid/cost/cost-attendance';
const westcliffApply = 'https://www.westcliff.edu/admissions/apply/';
const westcliffIntl = 'https://www.westcliff.edu/admissions/international-students/';
const utasAbout = 'https://www.utas.edu.om/salalah/About/About-UTAS-Salalah';
const utasAcad = 'https://www.utas.edu.om/salalah/About/Academic-Affairs';
const ochsAdm = 'https://www.ochs.edu.om/admission';
const ochsDhofar = 'https://www.ochs.edu.om/dhofar';
const dnluProg = 'https://www.mpdnlu.ac.in/academic-programs.php';
const dnluFee = 'https://www.mpdnlu.ac.in/feestructure.php';
const dnluPhd = 'https://www.mpdnlu.ac.in/admission-process.php';
const rdvvHome = 'https://www.rdunijbpin.org/1068/Home';
const rdvvFac = 'https://www.rdunijbpin.org/1431/Faculty-and-Dean';
const seuAdmList = 'https://cis.seu.edu.cn/hwenglish/13917/list.htm';
const seuExp = 'https://cis.seu.edu.cn/hwenglish/2008/0508/c13933a137794/page.htm';
const sheffUg = 'https://sheffield.ac.uk/international/applying/undergraduate';
const sheffPgt = 'https://sheffield.ac.uk/international/applying/postgraduate-taught';
const sheffFees = 'https://sheffield.ac.uk/international/fees-and-funding/tuition-fees';
const wiutApply = 'https://www.wiut.uz/apply';
const wiutFees = 'https://www.wiut.uz/tuition-fees';

export const WAVE23A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. Canada — Saskatchewan Polytechnic (Regina Campus) ──────────────────
  {
    id: 'saskpolytech-regina-competitive-and-fqfa-routes',
    collegeSlug: 'saskatchewan-polytechnic-regina',
    university: 'Saskatchewan Polytechnic – Regina Campus',
    name: 'Competitive & First Qualified/First Admitted (FQFA) Programmes',
    region: 'canada',
    officialUrl: saskProc,
    scope:
      'Competitive health/nursing admission dates, FQFA programme selection, CAD 5,000 international deposit, and Saskatchewan PAL workflow.',
    intake: '2026–27 Academic Cycle',
    reviewed: reviewedWave23a,
    rules: [
      ...from(saskProc, [
        {
          id: 'saskpolytech-method-and-deadlines',
          kind: 'confirm',
          title: 'Confirm Competitive versus First Qualified/First Admitted (FQFA) admission method',
          detail:
            'Saskatchewan Polytechnic runs two admission methods: First Qualified/First Admitted (FQFA) and Competitive (covering the joint Saskatchewan Collaborative Bachelor of Science in Nursing (SCBScN) with University of Regina plus eight health diplomas). Competitive applications open October 1 and close February 15 for domestic applicants (documents due March 1 by 4:30 p.m. CST) and December 31 for international applicants (documents due January 31).',
          action:
            'Verify whether your chosen Regina campus programme uses Competitive or FQFA admission on saskpolytech.ca',
        },
      ]),
      ...from(saskIntlApply, [
        {
          id: 'saskpolytech-intl-deposit-and-pal',
          kind: 'prepare',
          title: 'Complete two-step international offer deposit (CAD 5,000) for LOA and PAL',
          detail:
            'Eligible international applicants receive an offer letter first and must pay a non-refundable CAD 5,000 tuition deposit within 30 days to hold their seat. Once paid, Sask Polytech issues the Letter of Acceptance (LOA) and requests the Saskatchewan Provincial Attestation Letter (PAL), which posts to MyCreds roughly one week after the LOA; official transcripts must arrive directly from the issuing school or a NACES/ACESC member such as WES.',
          action:
            'Review international offer, CAD 5,000 deposit, and PAL steps on saskpolytech.ca/programs-and-courses/international/apply-now.aspx',
        },
      ]),
      ...from(saskFeesIdx, [
        {
          id: 'saskpolytech-application-fees',
          kind: 'confirm',
          title: 'Budget for non-refundable application fees and Year 1 full-year international billing',
          detail:
            'Non-refundable application fees are CAD 100 for domestic applicants, CAD 100 for SCBScN applicants, and CAD 150 for international applicants (inclusive of international document assessment). First-year international students must pay tuition and assessed fees for their first full academic year by their programme start date.',
          action:
            'Confirm your 2026–27 programme tuition and payment rules on saskpolytech.ca/admissions/tuition-and-fees/index.aspx',
        },
      ]),
    ],
  },

  // ── 2. Australia & NZ — UOW College Australia (Wollongong) ────────────────
  {
    id: 'uow-college-australia-pathways-and-diplomas',
    collegeSlug: 'uow-college-australia',
    university: 'UOW College Australia',
    name: 'Foundation Studies, Higher Education Diplomas & Vocational Courses',
    region: 'australia-nz',
    officialUrl: uowcApply,
    scope:
      'Domestic (Direct / UAC) and international (Agent / StudyLink Applicant Portal) application channels and 2027 international tuition bands at UOW College Australia.',
    intake: '2026 & 2027 Intakes',
    reviewed: reviewedWave23a,
    rules: [
      ...from(uowcApply, [
        {
          id: 'uowc-channel-selection',
          kind: 'confirm',
          title: 'Use the matching domestic or international UOW College portal',
          detail:
            'Domestic applicants can apply directly online for University Preparation Programs, Higher Education Diplomas, and Vocational courses, or via UAC after HSC/IB for Higher Education Diplomas and pathway courses (Vocational courses cannot use UAC). International students apply via a representative agent or directly: new on-campus Australian coursework applications use the UOW & UOW College Applicant Portal (StudyLink), while pre-18 May 2026 or offshore applications use UOW College Apply Online.',
          action: 'Select the correct application portal on uowcollege.edu.au/courses-pathways/apply/',
        },
      ]),
      ...from(uowcIntlFees, [
        {
          id: 'uowc-2027-intl-fees',
          kind: 'prepare',
          title: 'Review 2027 international pathway, diploma, and ELICOS tuition schedules',
          detail:
            'For 2027 international intakes, published total course tuition ranges from AUD 30,240 for Foundation Studies (2 sessions) and AUD 31,824–41,820 across Fast Track and Standard academic Diplomas up to AUD 42,192 for HLT54121 Diploma of Nursing; English Language (ELICOS) programmes list AUD 599/week. Fees are reviewed annually and confirmed in the Letter of Offer.',
          action:
            'Check your exact 2027 course fee and session structure on uowcollege.edu.au/support-resources/student-services/fees/international/',
        },
      ]),
    ],
  },

  // ── 3. Australia & NZ — TAFE NSW Wollongong ───────────────────────────────
  {
    id: 'tafe-nsw-wollongong-international-vet-and-pathways',
    collegeSlug: 'tafe-nsw-wollongong',
    university: 'TAFE NSW – Wollongong',
    name: 'International VET Certificates, Diplomas & University Pathways',
    region: 'australia-nz',
    officialUrl: tafenswSteps,
    scope:
      'International education-agent triggers, certified document requirements, and published non-tuition application and OSHC charges at TAFE NSW.',
    intake: 'Semester & Midsemester Intakes',
    reviewed: reviewedWave23a,
    rules: [
      ...from(tafenswSteps, [
        {
          id: 'tafensw-agent-and-docs',
          kind: 'confirm',
          title: 'Confirm education-agent requirement and prepare certified application documents',
          detail:
            'International applicants must apply through a TAFE NSW education agent if Student visa (subclass 500) financial capacity evidence is required OR when applying for any TAFE NSW to university pathway (such as UOW, UTS, CSU, UON, or ACU). Applications require certified copies of your passport, academic transcripts/certificates, English test results (IELTS or equivalent), and certified English translations for non-English documents.',
          action:
            'Follow the 7-step international application guide on tafensw.edu.au/international/apply/steps-to-apply',
        },
      ]),
      ...from(tafenswNonTui, [
        {
          id: 'tafensw-app-fee-and-oshc',
          kind: 'prepare',
          title: 'Budget for non-refundable application fees and compulsory annual OSHC',
          detail:
            'TAFE NSW publishes non-refundable international application and registration fees of AUD 100 for TAFE NSW courses/packages and AUD 150 for English language courses/packages, alongside compulsory Overseas Student Health Cover (OSHC) starting from AUD 643/year (single), AUD 2,412/year (couple), and AUD 3,847/year (family).',
          action:
            'Verify current non-tuition and OSHC charges on tafensw.edu.au/international/apply/non-tuition-costs',
        },
      ]),
    ],
  },

  // ── 4. Europe — Paisii Hilendarski University of Plovdiv (Bulgaria) ───────
  {
    id: 'plovdiv-university-eu-and-non-eu-degree-routes',
    collegeSlug: 'plovdiv-university-paisii-hilendarski',
    university: 'Paisii Hilendarski University of Plovdiv',
    name: 'EU/EEA Competition & Non-EU Paid-Tuition Degree Routes',
    region: 'europe',
    officialUrl: plovdivIntl,
    scope:
      'Statutory distinction between EU/EEA competition admission and non-EU document-based paid tuition under Bulgaria’s Higher Education Act at Plovdiv University.',
    intake: 'Annual Academic Intake',
    reviewed: reviewedWave23a,
    rules: [
      ...from(plovdivIntl, [
        {
          id: 'plovdiv-eu-vs-noneu',
          kind: 'confirm',
          title: 'Identify EU/EEA competition track versus non-EU Article 95 paid-tuition track',
          detail:
            'EU/EEA citizens, Bulgarian permanent residents, refugees, and persons of the Bulgarian ethnic group apply under Bulgarian citizen competition terms and fees. Other foreign nationals apply for paid tuition under Article 95(8) and (10) of the Higher Education Act, where candidates are ranked by documents without admission tests.',
          action: 'Verify EU and non-EU international application terms on uni-plovdiv.bg/en/pages/index/334/',
        },
      ]),
      ...from(plovdivOverview, [
        {
          id: 'plovdiv-accredited-degrees',
          kind: 'confirm',
          title: 'Confirm faculty and accredited degree level across nine Plovdiv faculties',
          detail:
            'Paisii Hilendarski University of Plovdiv holds state accreditation to confer specialist, bachelor, master, and doctoral degrees across nine faculties and more than 260 disciplines based at its Rectorate (24 Tsar Assen Street) and New Building (236 Bulgaria Boulevard) in Plovdiv.',
          action: 'Review faculties and accredited degree levels on uni-plovdiv.bg/en/pages/index/2/',
        },
      ]),
    ],
  },

  // ── 5. Europe — Agricultural University – Plovdiv (Bulgaria) ──────────────
  {
    id: 'agricultural-university-plovdiv-degree-routes',
    collegeSlug: 'agricultural-university-plovdiv',
    university: 'Agricultural University – Plovdiv',
    name: 'Bachelor’s, Master’s & Doctoral International Admission Routes',
    region: 'europe',
    officialUrl: auPlovdivIntl,
    scope:
      'Apostilled international document checklist, 62% minimum secondary grade average, B2 Bulgarian / preparatory course rule, and Type D visa approval at AU – Plovdiv.',
    intake: 'Annual Academic Intake',
    reviewed: reviewedWave23a,
    rules: [
      ...from(auPlovdivAdm, [
        {
          id: 'au-plovdiv-degree-catalogue',
          kind: 'confirm',
          title: 'Choose from 20 Bachelor’s, 28 Master’s, or 26 doctoral programmes',
          detail:
            'Agricultural University – Plovdiv trains specialists across 20 Bachelor’s degree majors, 28 Master’s programmes, and 26 doctoral degree programmes spanning agriculture, food safety, regional development, and tourism.',
          action: 'Check active degree majors and document lists on au-plovdiv.bg/en/admission-agricultural-university',
        },
      ]),
      ...from(auPlovdivIntl, [
        {
          id: 'au-plovdiv-apostille-grade-and-language',
          kind: 'prepare',
          title: 'Prepare apostilled documents, 62% grade floor, and B2 Bulgarian or preparatory year',
          detail:
            'International applicants must hold a minimum 62% average in rank-forming secondary subjects (equivalent to Bulgarian “Good 4”), supply apostilled diploma/supplement, eligibility-to-continue certificate, and medical certificate issued within one month (with legalized Bulgarian translations), plus an apostilled ID/passport copy, and hold CEFR B2 Bulgarian (or enrol in AU Plovdiv’s one-year preparatory course). Non-EU dossiers are sent to the Ministry of Education and Science for Type D long-stay visa certification.',
          action:
            'Review the full international document and visa checklist on au-plovdiv.bg/en/admission-agricultural-university',
        },
      ]),
    ],
  },

  // ── 6. Europe — UC Leuven-Limburg (UCLL, Belgium) ─────────────────────────
  {
    id: 'ucll-english-bachelor-and-advanced-bachelor-routes',
    collegeSlug: 'uc-leuven-limburg',
    university: 'UC Leuven-Limburg (UCLL)',
    name: 'English-Taught Bachelor’s & Advanced Bachelor’s Programmes',
    region: 'europe',
    officialUrl: ucllDegApp,
    scope:
      '2027–2028 non-EEA and EEA deadlines, KU Leuven Association portal login, EUR 50 application fee, degree verification, and 2027–2028 annual tuition at UCLL.',
    intake: '2027–2028 Academic Year',
    reviewed: reviewedWave23a,
    rules: [
      ...from(ucllDegApp, [
        {
          id: 'ucll-deadlines-fee-and-verification',
          kind: 'prepare',
          title: 'Submit via KU Leuven Association login with EUR 50 fee and diploma authenticity check',
          detail:
            'For 2027–2028 entry, non-EEA visa applicants have a recommended deadline of 1 April 2027 (grace period until 15 May); EEA applicants apply by 31 August 2027 (15 June 2027 for BME EEA). Submit via the KU Leuven Association login with a non-refundable EUR 50 application fee (exempt for Flemish/Dutch diplomas and Belgian protection statuses), arrange school/postal/online/in-person qualification authenticity verification, and complete an intake interview for listed Advanced Bachelors.',
          action: 'Check deadlines, login steps, and verification options on ucll.be/en/degree-application',
        },
      ]),
      ...from(ucllFees, [
        {
          id: 'ucll-2027-annual-tuition',
          kind: 'confirm',
          title: 'Budget for 2027–2028 annual tuition rates (60 credits/year)',
          detail:
            'Published 2027–2028 annual tuition for English-taught Bachelor’s programmes (60 credits) is EUR 8,940 for non-EEA students (EUR 2,100 fixed + EUR 114/credit), EUR 1,229.70 for EEA students (EUR 317.70 fixed + EUR 15.20/credit), EUR 647.70 for Flemish nearly-scholarship students, and EUR 145 for Flemish study-scholarship holders; fees are subject to annual indexation.',
          action: 'Verify 2027–2028 credit-based tuition rates and exemptions on ucll.be/en/tuitionfees',
        },
      ]),
    ],
  },

  // ── 7. Europe — Vlerick Business School (Belgium) ─────────────────────────
  {
    id: 'vlerick-one-year-masters-management-and-finance',
    collegeSlug: 'vlerick-business-school-leuven',
    university: 'Vlerick Business School – Leuven Campus',
    name: 'One-Year Full-Time Masters Programmes (Ghent & Brussels Delivery)',
    region: 'europe',
    officialUrl: vlerickGm,
    scope:
      'Rolling 2027–2028 September-intake admission steps, admissions test/GMAT/GRE floors, online interview, and published EUR tuition across Vlerick’s one-year Masters portfolio.',
    intake: 'September 2027',
    reviewed: reviewedWave23a,
    rules: [
      ...from(vlerickGm, [
        {
          id: 'vlerick-masters-gm-steps',
          kind: 'prepare',
          title: 'Complete 4-step rolling application, admissions test, and 30-minute interview',
          detail:
            'Vlerick processes 2027–2028 September-intake Masters applications on a rolling basis from October (non-EEA visa deadline 30 April 2027; non-visa applicants until June). Candidates educated in Belgium need a Master’s degree while international applicants need a 3–4-year Bachelor’s or Master’s degree, plus an online admissions test (Vlerick in-house test, GMAT min 555, or GRE 157 verbal / 158 quantitative) and a 30-minute online interview; the 10-month Masters in General Management (Ghent campus, 60 ECTS) charges EUR 21,500.',
          action:
            'Review eligibility, test scores, and Ghent Masters in General Management fees on vlerick.com',
        },
      ]),
      ...from(vlerickFin, [
        {
          id: 'vlerick-masters-fin-and-scholarships',
          kind: 'confirm',
          title: 'Check Brussels Financial Management tuition (EUR 23,500) and scholarship cut-offs',
          detail:
            'Vlerick’s one-year Masters in Financial Management (Brussels campus; CFA Institute University Affiliation) publishes tuition of EUR 23,500 (4-instalment plan carries a EUR 250 admin fee). Submit scholarship requests alongside your programme application before 1 March for full-scholarship consideration; EEA (non-Belgian) and Swiss citizens qualify for an automatic EUR 4,000 European Talent Scholarship by consenting before 30 April 2027.',
          action:
            'Verify Brussels Masters in Financial Management fees and scholarship deadlines on vlerick.com',
        },
      ]),
    ],
  },

  // ── 8. USA — Southern Connecticut State University (New Haven, CT) ────────
  {
    id: 'scsu-undergraduate-and-international-admissions',
    collegeSlug: 'southern-connecticut-state-university',
    university: 'Southern Connecticut State University',
    name: 'First-Year Undergraduate, International & Graduate Admission Routes',
    region: 'usa',
    officialUrl: scsuFy,
    scope:
      'Common Application checklist, Fall 2027 deadlines, international English/NACES evaluation standards, and 2026–2027 annual full-time tuition at SCSU.',
    intake: 'Fall 2027',
    reviewed: reviewedWave23a,
    rules: [
      ...from(scsuFy, [
        {
          id: 'scsu-first-year-checklist',
          kind: 'prepare',
          title: 'Submit Common Application, USD 50 fee, and official high school transcript',
          detail:
            'First-year applicants submit the Common Application with personal statement, a non-refundable USD 50 application fee (waivers available for eligible students), and an official secondary school transcript or GED. SCSU is test-optional for SAT/ACT and does not require letters of recommendation; Fall 2027 dates include January 4 (Honors), March 1 (Southern Merit Scholarship), August 6 (last day to apply), and August 13 (enrollment deposit).',
          action: 'Review Fall 2027 deadlines and Common App requirements on southernct.edu/admissions/first-year',
        },
      ]),
      ...from(scsuIntl, [
        {
          id: 'scsu-intl-english-and-naces',
          kind: 'confirm',
          title: 'Meet English proficiency minimums and arrange NACES credential evaluation',
          detail:
            'International applicants from non-English-primary countries must submit scores within 2 years (UG: TOEFL 72 iBT pre-2026 / 4.0 from Jan 2026, IELTS 6, PTE 53, Duolingo 100; Graduate: TOEFL 79 / 4.5, IELTS 6.5, PTE 53, Duolingo 105) plus a certified NACES-approved foreign credential evaluation (document-by-document for UG; course-by-course with min B / 3.0 GPA for Graduate) and evidence of financial ability.',
          action:
            'Confirm English scores, NACES evaluation partners, and funding rules on southernct.edu/admissions/international',
        },
      ]),
      ...from(scsuCoa, [
        {
          id: 'scsu-2026-annual-tuition',
          kind: 'prepare',
          title: 'Budget for published 2026–2027 annual full-time tuition and mandatory fees',
          detail:
            'Published 2026–2027 full-time annual tuition and fees are USD 13,438 (in-state) and USD 16,938 (out-of-state/international, charged at the NEBHE equivalent from Fall 2026) for undergraduates (12+ credits/term), and USD 14,960 (in-state commuter) or USD 19,318 (out-of-state/international) for graduate students (9+ credits/term), excluding room and meal plans.',
          action: 'Verify full-time and per-credit tuition rates on southernct.edu/tuition-aid/cost-of-attendance',
        },
      ]),
    ],
  },

  // ── 9. USA — CT State Community College – Gateway (New Haven, CT) ─────────
  {
    id: 'ct-state-gateway-associate-and-certificate-routes',
    collegeSlug: 'ct-state-gateway',
    university: 'CT State Community College – Gateway',
    name: 'Associate Degree, Certificate, Selective Health & F-1 Routes',
    region: 'usa',
    officialUrl: ctstateApply,
    scope:
      'Applicant-type routing across CT State’s 12 campuses (including Gateway in New Haven/North Haven) and published annual full-time In-State, NEBHE, and Out-of-State tuition.',
    intake: 'Semester Rolling Intakes',
    reviewed: reviewedWave23a,
    rules: [
      ...from(ctstateApply, [
        {
          id: 'ctstate-applicant-type-routing',
          kind: 'confirm',
          title: 'Select your CT State applicant track before submitting the online form',
          detail:
            'CT State separates enrollment workflows for New Students, Transfer Students (from outside the 12 Connecticut community college campuses), Readmit Students (absent two or more years), Selective Admission Nursing and Health Career applicants (with unique program deadlines), High School dual-enrollment students, International F-1/transfer/change-of-status applicants, and Workforce Development learners.',
          action: 'Start the matching applicant workflow on ctstate.edu/admissions-registration/how-to-apply',
        },
      ]),
      ...from(ctstateFees, [
        {
          id: 'ctstate-annual-fulltime-tuition',
          kind: 'prepare',
          title: 'Review published annual full-time In-State, NEBHE, and Out-of-State tuition',
          detail:
            'CT State publishes full-time annual tuition plus College Services Fee (12 or more credits/semester) of USD 5,218 for Connecticut In-State residents (USD 4,608 tuition + USD 610 fee), USD 7,806 under NEBHE Tuition Break (ME, MA, NH, RI, VT residents), and USD 15,476 for Out-of-State students; credits above 17/semester add a USD 100 excess-credit fee, and balances over USD 500 block registration.',
          action: 'Check full-time, per-credit, and lab/clinical fees on ctstate.edu/admissions-registration/tuition-fees',
        },
      ]),
    ],
  },

  // ── 10. USA — Irvine Valley College (Irvine, CA) ──────────────────────────
  {
    id: 'irvine-valley-college-open-access-and-f1-routes',
    collegeSlug: 'irvine-valley-college',
    university: 'Irvine Valley College',
    name: 'Associate, California Transfer & F-1 International Student Routes',
    region: 'usa',
    officialUrl: ivcStart,
    scope:
      'Student-category application selection and 2026–2027 academic year resident versus non-resident tuition and fee budgets at Irvine Valley College.',
    intake: '2026–2027 Academic Year',
    reviewed: reviewedWave23a,
    rules: [
      ...from(ivcStart, [
        {
          id: 'ivc-student-category',
          kind: 'confirm',
          title: 'Choose the correct IVC entry category (Domestic, F-1 International, or Dual)',
          detail:
            'Irvine Valley College routes applicants by status: New IVC Student, International Student (mandatory International Student Application for F-1, F-2, or change-of-status J-1/B-1/B-2/M-1 applicants), Returning IVC Student (absent over one year), Dual Enrollment (“special admissions” for middle/high school students), or California Virtual Campus (CVC).',
          action: 'Follow the category-specific steps on ivc.edu/admissions/get-started',
        },
      ]),
      ...from(ivcCoa, [
        {
          id: 'ivc-2026-annual-tuition',
          kind: 'prepare',
          title: 'Budget for 2026–2027 resident (USD 1,436) vs non-resident (USD 15,416) tuition',
          detail:
            'For the 2026–2027 academic year (Fall and Spring at 15 units/semester plus USD 28/semester health fee), IVC publishes annual Tuition & Fees of USD 1,436 for California residents (USD 46/unit) and USD 15,416 for non-residents (USD 512/unit: USD 409 non-resident tuition + USD 57 capital outlay + USD 46 enrollment fee), excluding housing, food, books, and transportation.',
          action: 'Review full 9-month resident and non-resident budgets on ivc.edu/financial-aid/cost/cost-attendance',
        },
      ]),
    ],
  },

  // ── 11. USA — Westcliff University (Irvine, CA) ───────────────────────────
  {
    id: 'westcliff-university-domestic-and-f1-admissions',
    collegeSlug: 'westcliff-university',
    university: 'Westcliff University',
    name: 'Undergraduate, Graduate, Doctoral & International F-1 Routes',
    region: 'usa',
    officialUrl: westcliffApply,
    scope:
      'Domestic vs F-1 international application routing, advisor appointment step, and published English proficiency minimums at Westcliff University.',
    intake: 'Rolling Session Intakes',
    reviewed: reviewedWave23a,
    rules: [
      ...from(westcliffApply, [
        {
          id: 'westcliff-submit-and-advisor',
          kind: 'prepare',
          title: 'Submit the status-matched online application and schedule advisor review',
          detail:
            'Westcliff University separates application intake into U.S. Citizens / Permanent Residents and International Students (who are advised to begin the admission process as early as possible). Once submitted, applicants schedule an appointment with an Admissions Advisor to complete enrollment steps.',
          action: 'Submit your online application and check academic calendars on westcliff.edu/admissions/apply/',
        },
      ]),
      ...from(westcliffIntl, [
        {
          id: 'westcliff-intl-english-proficiency',
          kind: 'confirm',
          title: 'Meet Westcliff’s undergraduate or graduate English proficiency benchmark',
          detail:
            'International applicants follow the checklist matching their status (first-time F-1, active F-1 transfer, or international online/non-F-1) and demonstrate English proficiency: Undergraduate / Graduate minimums include IELTS Academic 5.5 / 6, TOEFL iBT 4.0 (legacy 60) / 4.5 (legacy 79), Duolingo 95 / 105, PTE Academic 50 / 58, or a qualifying English-MOI school/university letter or 30-credit transcript.',
          action:
            'Verify F-1 checklists and full English proficiency tables on westcliff.edu/admissions/international-students/',
        },
      ]),
    ],
  },

  // ── 12. Middle East — UTAS – Salalah (Oman) ───────────────────────────────
  {
    id: 'utas-salalah-diploma-and-bachelor-pathways',
    collegeSlug: 'utas-salalah',
    university: 'University of Technology and Applied Sciences – Salalah',
    name: 'Preparatory Studies, Diploma, Advanced Diploma & Bachelor’s Routes',
    region: 'middle-east',
    officialUrl: utasAbout,
    scope:
      'Academic specializations, Preparatory Studies Center (English language foundation), and On-Job Training structure at UTAS-Salalah in Dhofar, Oman.',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave23a,
    rules: [
      ...from(utasAbout, [
        {
          id: 'utas-salalah-degree-levels',
          kind: 'confirm',
          title: 'Confirm specialization and credential level across UTAS-Salalah departments',
          detail:
            'Formed through the merger of Salalah College of Technology and College of Applied Sciences–Salalah, UTAS-Salalah offers Diploma, Advanced Diploma, and Bachelor’s degree specializations in Engineering and Technology, Economics and Business Administration, Computing and Information Sciences, and Mass Communication (Creative Industries).',
          action: 'Review UTAS-Salalah academic specializations on utas.edu.om/salalah/About/About-UTAS-Salalah',
        },
      ]),
      ...from(utasAcad, [
        {
          id: 'utas-salalah-preparatory-and-ojt',
          kind: 'prepare',
          title: 'Account for Preparatory Studies Center (English) and On-Job Training progression',
          detail:
            'UTAS-Salalah operates an academic Preparatory Studies Center (including the English Language Center) alongside its degree departments and incorporates On-Job Training to bridge classroom theory with industry practice.',
          action: 'Check academic divisions and Preparatory Studies details on utas.edu.om/salalah/About/Academic-Affairs',
        },
      ]),
    ],
  },

  // ── 13. Middle East — Oman College of Health Sciences – Dhofar (Salalah) ──
  {
    id: 'ochs-dhofar-heac-and-bridging-nursing-routes',
    collegeSlug: 'oman-college-of-health-sciences-dhofar',
    university: 'Oman College of Health Sciences – Dhofar Branch',
    name: 'HEAC New-Entrant BSN & Post-Diploma Bridging Nursing Routes',
    region: 'middle-east',
    officialUrl: ochsAdm,
    scope:
      'Central HEAC application for Omani General Education Diploma holders, Foundation-first structure, and post-diploma Bridging eligibility at OCHS Dhofar Branch.',
    intake: 'Annual HEAC & Bridging Cycle',
    reviewed: reviewedWave23a,
    rules: [
      ...from(ochsAdm, [
        {
          id: 'ochs-heac-and-foundation',
          kind: 'confirm',
          title: 'Apply via HEAC for new entry and plan for the mandatory Foundation year',
          detail:
            'Omani students holding a General Education Diploma or equivalent must apply through the Higher Education Admission Center (HEAC) for eligibility and seat allocation. All OCHS educational programmes start with the Foundation program before specialization years, and the college does not provide student housing or transportation.',
          action: 'Confirm HEAC admission and general OCHS conditions on ochs.edu.om/admission',
        },
        {
          id: 'ochs-bridging-conditions',
          kind: 'prepare',
          title: 'Meet Bridging program experience, Academic IELTS 5.0, and employer approval rules',
          detail:
            'Bridging applicants must hold an English-taught specialty diploma, at least three years of employer-certified practical experience, and Academic IELTS 5.0 (or recognized equivalent). Nominations are limited to one branch (no post-acceptance branch transfer), require employer final approval/no-objection for full-time study, and carry no tuition fees for employees of governmental, security, and military establishments.',
          action: 'Verify Bridging document checklist and active deadlines on ochs.edu.om/admission',
        },
      ]),
      ...from(ochsDhofar, [
        {
          id: 'ochs-dhofar-nursing-focus',
          kind: 'confirm',
          title: 'Confirm Dhofar Branch (Salalah) nursing placement',
          detail:
            'Operating since 1991 in Dhofar Governorate, OCHS–Dhofar Branch specializes in nursing education with hands-on clinical training (reporting 347 students and 43 staff on its branch profile).',
          action: 'Confirm Dhofar Branch contact details and clinical focus on ochs.edu.om/dhofar',
        },
      ]),
    ],
  },

  // ── 14. India — Dharmashastra National Law University, Jabalpur (MP) ──────
  {
    id: 'dnlu-jabalpur-clat-and-phd-law-routes',
    collegeSlug: 'dharmashastra-national-law-university-jabalpur',
    university: 'Dharmashastra National Law University, Jabalpur',
    name: 'CLAT B.A.LL.B. (Hons.), 1-Year LL.M. & Ph.D. Admission Routes',
    region: 'india',
    officialUrl: dnluFee,
    scope:
      'CLAT Consortium selection, INR 3,15,000 fee adjustment and Freeze/Vacant Seat rules, and Ph.D. application checklist at DNLU Jabalpur.',
    intake: '2026–27 Academic Session',
    reviewed: reviewedWave23a,
    rules: [
      ...from(dnluProg, [
        {
          id: 'dnlu-clat-entry',
          kind: 'confirm',
          title: 'Qualify through CLAT for the 5-year integrated B.A.LL.B. (Hons.) programme',
          detail:
            'Admissions to DNLU Jabalpur’s 5-year integrated B.A.LL.B. (Hons.) programme (Political Science major with Law Honors in Business Law, Constitutional Law, Criminal Law, or General Honors) are conducted through the Common Law Admission Test (CLAT) under the CLAT Consortium.',
          action: 'Verify programme tracks and CLAT eligibility on mpdnlu.ac.in/academic-programs.php',
        },
      ]),
      ...from(dnluFee, [
        {
          id: 'dnlu-clat-balance-fee',
          kind: 'prepare',
          title: 'Pay CLAT counselling/confirmation fees and deposit the DNLU balance fee on Freeze',
          detail:
            'Total Fee for B.A.LL.B. (Hons.) and LL.M. (One Year) is INR 3,15,000. Candidates exercising “Freeze” in CLAT counselling have their CLAT Counselling Fee (INR 30,000 Unreserved / INR 20,000 SC/ST/OBC/PWD) and Confirmation Fee (INR 20,000) adjusted, paying the balance (INR 2,65,000 / INR 2,75,000) directly to DNLU by deadline (missing it triggers Exit and confirmation-fee forfeiture); Vacant Seat Round entrants pay the full INR 3,15,000 directly.',
          action: 'Verify CLAT counselling fee adjustments and refund rules on mpdnlu.ac.in/feestructure.php',
        },
      ]),
      ...from(dnluPhd, [
        {
          id: 'dnlu-phd-application-pack',
          kind: 'prepare',
          title: 'Submit Ph.D. application fee (INR 3,000 / INR 1,500 SC/ST) and 1,500–2,000-word proposal',
          detail:
            'Ph.D. applicants pay an online application fee of INR 3,000 (INR 1,500 for SC/ST) and submit UG/Master’s marksheets, CGPA-to-percentage proof where needed, applicable M.Phil./UGC JRF/caste/MP domicile/PwD certificates, and a 1,500–2,000-word research proposal (excluding footnotes).',
          action: 'Check the Ph.D. document checklist and current cycle notification on mpdnlu.ac.in/admission-process.php',
        },
      ]),
    ],
  },

  // ── 15. India — Rani Durgavati Vishwavidyalaya, Jabalpur (MP) ─────────────
  {
    id: 'rdvv-jabalpur-utd-and-doctoral-routes',
    collegeSlug: 'rani-durgavati-vishwavidyalaya-jabalpur',
    university: 'Rani Durgavati Vishwavidyalaya, Jabalpur',
    name: 'University Teaching Departments (UTD) & Doctoral Entrance Test Routes',
    region: 'india',
    officialUrl: rdvvHome,
    scope:
      'NAAC “A” Grade state university faculties, 24 University Teaching Departments (UTDs), 2026–27 Academic Calendar notices, and MPOnline admission verification.',
    intake: '2026–27 Academic Cycle',
    reviewed: reviewedWave23a,
    rules: [
      ...from(rdvvHome, [
        {
          id: 'rdvv-utd-faculties',
          kind: 'confirm',
          title: 'Identify your UTD faculty across RDVV’s 24 teaching and research departments',
          detail:
            'Established under the Jabalpur University Act on 12 June 1956 and NAAC-accredited “A” Grade (CGPA 3.22, 2024), RDVV Jabalpur operates 24 University Teaching Departments (UTDs) spanning Arts, Social Science, Science, Life Science, Mathematical Science, Law, Management (UIM), Education, and Vocational Studies, plus Doctoral Entrance Test (DET) admissions.',
          action: 'Review UTD programmes and DET notifications on rdunijbpin.org/1068/Home',
        },
      ]),
      ...from(rdvvFac, [
        {
          id: 'rdvv-mponline-and-calendar',
          kind: 'prepare',
          title: 'Check Academic Calendar 2026–27, UTD admission notices, and MPOnline registration',
          detail:
            'RDVV publishes its Academic Calendar 2026–27, UTD Course Admission Details, and programme-level eligibility notices (such as 10+2 with 50% in any stream for MBA Finance Integrated at UIM) alongside MPOnline application and tracking services.',
          action: 'Confirm active UTD admission notices and department contacts on rdunijbpin.org/1431/Faculty-and-Dean',
        },
      ]),
    ],
  },

  // ── 16. East & SE Asia — Southeast University (Nanjing, China) ────────────
  {
    id: 'southeast-university-nanjing-international-degree-routes',
    collegeSlug: 'southeast-university',
    university: 'Southeast University',
    name: 'International Undergraduate, Postgraduate & English-Taught Degree Routes',
    region: 'east-southeast-asia',
    officialUrl: seuAdmList,
    scope:
      '2027 International Admissions tracks (Chinese- and English-taught Bachelor’s/Postgraduate + CSC/YES-CHINA) and published CNY tuition, application, insurance, and dorm fees at SEU Nanjing.',
    intake: '2027 Intake',
    reviewed: reviewedWave23a,
    rules: [
      ...from(seuAdmList, [
        {
          id: 'seu-2027-tracks',
          kind: 'confirm',
          title: 'Select your 2027 international degree track through SEU College of International Students',
          detail:
            'Southeast University’s College of International Students publishes dedicated 2027 notices for Undergraduate Programs, Postgraduate Programs, Chinese Government Scholarship (High Level Postgraduate Program), YES-CHINA Master’s programmes, and English-taught Bachelor’s degrees including MBBS, Civil Engineering, Architecture, Urban Planning, Transportation Engineering, and International Economics and Trade.',
          action: 'Open the matching 2027 programme admission notice on cis.seu.edu.cn/hwenglish/13917/list.htm',
        },
      ]),
      ...from(seuExp, [
        {
          id: 'seu-cny-fee-schedule',
          kind: 'prepare',
          title: 'Budget for CNY 800 application fee and published annual CNY tuition, insurance, and housing',
          detail:
            'SEU’s published Expenses schedule (updated 3 November 2026) sets a non-refundable CNY 800 application fee, annual Chinese-taught tuition of CNY 16,000–20,000 (Bachelor’s), CNY 18,000–30,000 (Master’s), and CNY 28,000–50,000 (PhD), annual English-taught tuition of CNY 30,000–50,000 (Bachelor’s; Medicine CNY 50,000), CNY 30,000–33,000 (Master’s), and CNY 33,000–38,000 (PhD), plus CNY 800/year insurance and CNY 9,000/year shared double accommodation.',
          action:
            'Verify current CNY tuition and accommodation charges on cis.seu.edu.cn/hwenglish/2008/0508/c13933a137794/page.htm',
        },
      ]),
    ],
  },

  // ── 17. UK & Ireland (9/9 Parity) — The University of Sheffield ───────────
  {
    id: 'university-of-sheffield-international-ug-and-pgt-routes',
    collegeSlug: 'university-of-sheffield',
    university: 'The University of Sheffield',
    name: 'International Undergraduate (UCAS) & Postgraduate Taught Routes',
    region: 'uk-ireland',
    officialUrl: sheffUg,
    scope:
      'September-only UCAS undergraduate admission, zero-fee postgraduate taught online applications, International College pathways, and Sheffield’s international Fixed Fee Guarantee.',
    intake: 'September Entry',
    reviewed: reviewedWave23a,
    rules: [
      ...from(sheffUg, [
        {
          id: 'sheffield-ucas-september-only',
          kind: 'confirm',
          title: 'Apply online via UCAS for September undergraduate entry (no January intake)',
          detail:
            'All undergraduate degree applications to The University of Sheffield must be made online via UCAS for September entry (there is no January or February intake); you do not need final exam results or references before applying. Students needing a pathway can apply to International Foundation Year tracks at the University of Sheffield International College.',
          action: 'Check country entry rules and UCAS steps on sheffield.ac.uk/international/applying/undergraduate',
        },
      ]),
      ...from(sheffPgt, [
        {
          id: 'sheffield-pgt-zero-fee',
          kind: 'prepare',
          title: 'Submit the Postgraduate Online Application Form with no application fee',
          detail:
            'The University of Sheffield offers over 300 postgraduate taught Master’s courses starting in September only (no January or February intake) via its Postgraduate Online Application Form with no application fee; apply early even before receiving final exam results or references.',
          action:
            'Review postgraduate taught application guidance on sheffield.ac.uk/international/applying/postgraduate-taught',
        },
      ]),
      ...from(sheffFees, [
        {
          id: 'sheffield-fixed-fee-guarantee',
          kind: 'confirm',
          title: 'Verify Home vs Overseas fee status and Sheffield’s Fixed Fee Guarantee',
          detail:
            'Sheffield assesses fee status as Home or Overseas and publishes course-specific tuition through its online fee look-up tools. International students enrolled on courses longer than one year receive a Fixed Fee Guarantee, paying the same annual tuition fee for each subsequent year provided they remain on the same course.',
          action:
            'Look up your course tuition and Fixed Fee Guarantee terms on sheffield.ac.uk/international/fees-and-funding/tuition-fees',
        },
      ]),
    ],
  },

  // ── 18. Russia & CIS (9/9 Parity) — Westminster International Univ. Tashkent
  {
    id: 'wiut-tashkent-cifs-undergraduate-and-postgraduate-routes',
    collegeSlug: 'westminster-international-university-in-tashkent',
    university: 'Westminster International University in Tashkent',
    name: 'CIFS Foundation, Direct-Entry Undergraduate & Postgraduate Routes',
    region: 'russia',
    officialUrl: wiutApply,
    scope:
      'Foundation (CIFS), Direct-Entry/Transfer Bachelor’s, and Master’s entry tracks alongside 2026/27 published UZS tuition and installment rules at WIUT Tashkent.',
    intake: '2026/27 Academic Year',
    reviewed: reviewedWave23a,
    rules: [
      ...from(wiutApply, [
        {
          id: 'wiut-entry-level-selection',
          kind: 'confirm',
          title: 'Select CIFS Foundation, Direct Entry/Transfer Undergraduate, or Postgraduate track',
          detail:
            'Operating in strategic partnership with the University of Westminster since 2002, WIUT admits students across Certificate in International Foundation Studies (CIFS), Direct Entry / Transfer Undergraduate BA/BSc (Hons) degrees (Business, Economics, Finance, Commercial Law, International Relations & Law, Computer Science, BIS), and Postgraduate Master’s / PGCert programmes.',
          action: 'Review entry tracks and portal requirements on wiut.uz/apply',
        },
      ]),
      ...from(wiutFees, [
        {
          id: 'wiut-2026-uzs-tuition-and-instalments',
          kind: 'prepare',
          title: 'Plan for published 2026/27 UZS tuition and continuing-UG installment schedule',
          detail:
            'Published 2026/27 WIUT tuition is 38,820,000 UZS for CIFS (120 credits) and per academic year for Undergraduate courses, 54,439,200 UZS for Postgraduate courses (180 credits), and 56,869,200 UZS for MBA (and its Pathways) and MBA in Finance. Continuing Undergraduate students (Levels 4–6) may pay in four installments (each up to 25% of annual tuition: 16 Sep, 16 Nov, 12 Jan, 12 Mar); this installment schedule does not apply to CIFS, direct-entry, re-apply, or postgraduate students.',
          action: 'Confirm 2026/27 tuition schedules and payment rules on wiut.uz/tuition-fees',
        },
      ]),
    ],
  },
];
