// Wave 30A expansion — reviewed programme eligibility profiles for all 16 Wave 29B institutions
// plus Newcastle University (UK & Ireland), University of Guelph (Canada),
// Murdoch University (Australia & NZ), University of Helsinki (Europe),
// United Arab Emirates University (Middle East), and Yerevan State University (Russia & CIS)
// for 9/9 destination parity (22 net-new routes total: 488 -> 510 routes, crossing 500+ reviewed routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-15.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave30a = '2026-12-15';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 29B (16 institutions — QA-verified live HTTP 200 official URLs in wave30a-consolidated-provenance.json)
const zjutHowToApply = 'https://www.gjxy.zjut.edu.cn/index.php/en/prospectivestudents/how-to-apply';
const zjutGuidance = 'https://www.gjxy.zjut.edu.cn/index.php/en/prospectivestudents/application-guidance';
const zstuAbout = 'https://admission.zstu.edu.cn/En/AboutUs';
const zstuFees = 'https://admission.zstu.edu.cn/En/ApplicationCon?classId=38';
const fcuApply = 'https://www.fcu.edu.tw/en/apply/';
const asiaEnglish = 'https://ciae.asia.edu.tw/en/APPLICATION01/DEGREESTUDENT/ENGLISHTAUGHT';
const sageAdm = 'https://catalog.sage.edu/admission';
const hvccAdm = 'https://www.hvcc.edu/admissions/index.html';
const sccApply = 'https://www.southeast.edu/admissions/apply.php';
const sccReqs = 'https://www.southeast.edu/admissions/admissions-requirements.php';
const bryanReqs = 'https://catalog.bryanhealthcollege.edu/admission-requirements';
const kukIums = 'https://iums.kuk.ac.in/anon_admissionHome.htm';
const nidhAdm = 'https://www.nidh.ac.in/admissions27-28';
const ausAdm = 'https://www.aus.ac.in/ausadmission/';
const gcuAdm = 'https://www.gurucharanuniversity.ac.in/admission.php';
const jwuProgs = 'https://www.jwu.ac.in/program_offered.aspx';
const ajuCet = 'https://arkajainuniversity.ac.in/admissions/aju-cet';
const rmpssuIntro = 'https://www.rmpssu.ac.in/Pages/introduction-about-university';
const rmpssuFac = 'https://www.rmpssu.ac.in/Pages/board-of-faculties';
const mangProspectus = 'https://www.mangalayatan.in/prospectus/';
const mangFees = 'https://www.mangalayatan.in/courses-fee-structure/';

// 6 Peer Destination Institutions (UK & Ireland, Canada, Australia & NZ, Europe, Middle East, Russia & CIS)
const nclUgApply = 'https://www.ncl.ac.uk/undergraduate/applications-offers/';
const nclPgApply = 'https://www.ncl.ac.uk/postgraduate/applications-offers/';
const guelphApply = 'https://www.uoguelph.ca/admission/undergraduate/apply';
const guelphEng = 'https://www.uoguelph.ca/admission/undergraduate/international/english-proficiency';
const murdochApply = 'https://www.murdoch.edu.au/study/how-to-apply';
const murdochIntl = 'https://www.murdoch.edu.au/study/international-students';
const helsinkiMa =
  'https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/apply-international-masters-programmes';
const helsinkiTuition =
  'https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/tuition-fees-and-scholarship-programme';
const uaeuAdm = 'https://www.uaeu.ac.ae/en/admission/';
const uaeuCgsAdm = 'https://www.uaeu.ac.ae/en/cgs/admission.shtml';
const ysuAdm = 'https://www.ysu.am/en/admission';
const ysuUgAdm = 'https://www.ysu.am/en/undergraduate-admission';

export const WAVE30A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. East & SE Asia — Zhejiang University of Technology (ZJUT) ───────────
  {
    id: 'zjut-hangzhou-international-degree-admissions',
    collegeSlug: 'zhejiang-university-of-technology',
    university: 'Zhejiang University of Technology (ZJUT)',
    name: 'International Undergraduate, Master’s & PhD Online Application',
    region: 'east-southeast-asia',
    officialUrl: zjutHowToApply,
    scope:
      'ZJUT Hangzhou online international application workflow via intlstudent.zjut.edu.cn, non-refundable RMB 400 fee, 30-working-day review, and electronic JW202 issuance.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(zjutHowToApply, [
        {
          id: 'zjut-portal-and-fee',
          kind: 'prepare',
          title: 'Register on intlstudent.zjut.edu.cn and pay the RMB 400 fee',
          detail:
            'International applicants register online at intlstudent.zjut.edu.cn, submit required application materials, and pay the non-refundable RMB 400 application fee. ZJUT notes that individual applications take effect only after payment succeeds and reviews files within 30 working days.',
          action: 'Check the step-by-step online workflow on gjxy.zjut.edu.cn',
        },
        {
          id: 'zjut-preadmission-tuition-and-jw202',
          kind: 'confirm',
          title: 'Confirm pre-admission tuition payment before JW202 release',
          detail:
            'Pre-admitted candidates receive an electronic pre-admission notice and must pay tuition within the specified deadline; failure to pay within that window is treated as voluntary withdrawal. Once confirmed, ZJUT issues the Admission Letter and JW202 Form download link (verify current Chinese visa rules with official authorities).',
          action: 'Review pre-admission payment and JW202 steps on gjxy.zjut.edu.cn',
        },
      ]),
      ...from(zjutGuidance, [
        {
          id: 'zjut-english-taught-programmes',
          kind: 'confirm',
          title: 'Confirm English-taught or Chinese-taught programme track',
          detail:
            'ZJUT lists English-taught speciality tracks including Chemical Engineering and Technology, Mechanical Engineering, Computer Science & Technology, Software Engineering, Civil Engineering, Pharmaceutical Engineering, Environmental Engineering, International Economics and Trade, Finance, Business Administration, and Pharmaceutical Science.',
          action: 'Verify active English-taught offerings on gjxy.zjut.edu.cn',
        },
      ]),
    ],
  },

  // ── 2. East & SE Asia — Zhejiang Sci-Tech University (ZSTU) ────────────────
  {
    id: 'zstu-hangzhou-international-degree-admissions',
    collegeSlug: 'zhejiang-sci-tech-university',
    university: 'Zhejiang Sci-Tech University (ZSTU)',
    name: 'International Bachelor’s, Master’s & Doctoral Admissions',
    region: 'east-southeast-asia',
    officialUrl: zstuFees,
    scope:
      'ZSTU Hangzhou Online Service Platform for International Students across 63 undergraduate programmes, master’s and doctoral degrees, plus RMB 300 application fee and published annual tuition bands.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(zstuFees, [
        {
          id: 'zstu-fee-and-tuition-band',
          kind: 'prepare',
          title: 'Confirm RMB 300 registration fee and annual tuition band',
          detail:
            'ZSTU publishes an application and registration fee of RMB 300 and annual international tuition rates of RMB 15,000 (Bachelor Liberal Arts), RMB 18,000 (Bachelor Science & Engineering), RMB 22,000 (Bachelor Art), RMB 25,000 (Master’s), and RMB 30,000 (Doctoral), plus required medical insurance.',
          action: 'Check the official international tuition table on admission.zstu.edu.cn',
        },
      ]),
      ...from(zstuAbout, [
        {
          id: 'zstu-school-and-scholarship-track',
          kind: 'confirm',
          title: 'Match target ZSTU school and available scholarship track',
          detail:
            'Applicants select among ZSTU’s 17 schools (covering textiles, materials, mechanical, computing, architecture, economics, design, and life sciences) via the ZSTU Online Service Platform for International Students and review Chinese Government, Zhejiang Provincial, ZSTU President, and ZSTU Freshmen scholarship categories.',
          action: 'Review ZSTU schools and portal tracks on admission.zstu.edu.cn/En/AboutUs',
        },
      ]),
    ],
  },

  // ── 3. East & SE Asia — Feng Chia University (FCU) ─────────────────────────
  {
    id: 'feng-chia-university-taichung-admissions',
    collegeSlug: 'feng-chia-university',
    university: 'Feng Chia University (FCU)',
    name: 'Undergraduate, Graduate & International Admissions Portal',
    region: 'east-southeast-asia',
    officialUrl: fcuApply,
    scope:
      'Feng Chia University Taichung undergraduate, graduate, Overseas Students, and dual-bachelor’s degree admission announcements.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(fcuApply, [
        {
          id: 'fcu-admissions-channel-and-calendar',
          kind: 'confirm',
          title: 'Confirm active domestic, overseas, or dual-bachelor’s application window',
          detail:
            'Feng Chia University publishes separate recruitment windows on its official Admissions page across undergraduate, graduate, New Overseas Students, and dual-bachelor’s degree tracks.',
          action: 'Check active application windows on fcu.edu.tw/en/apply/',
        },
        {
          id: 'fcu-tuition-calculator-and-aid',
          kind: 'prepare',
          title: 'Review FCU tuition calculator and scholarship options before applying',
          detail:
            'Prospective students can access Feng Chia University’s Tuition and Fees Calculator and Financial Aid & Scholarships links directly from the admissions portal and verify current Taiwan entry and resident visa rules with official authorities.',
          action: 'Review FCU admissions and aid links on fcu.edu.tw/en/apply/',
        },
      ]),
    ],
  },

  // ── 4. East & SE Asia — Asia University, Taiwan ────────────────────────────
  {
    id: 'asia-university-taiwan-english-taught-degrees',
    collegeSlug: 'asia-university-taiwan',
    university: 'Asia University, Taiwan',
    name: 'English-Taught BS/BA, MS/MA/MBA & Ph.D. International Admissions',
    region: 'east-southeast-asia',
    officialUrl: asiaEnglish,
    scope:
      'Asia University Center for International Academic Exchange (CIAE) English-taught undergraduate, master’s, and doctoral degree programmes and CEFR B1 English proficiency thresholds.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(asiaEnglish, [
        {
          id: 'asia-taiwan-english-cefr-b1',
          kind: 'confirm',
          title: 'Meet CEFR B1 English requirement (TOEFL iBT 42 / IELTS 4.0 / TOEIC 550)',
          detail:
            'Applicants to English-taught BS/BA, MS/MA/MBA, and Ph.D. tracks at Asia University, Taiwan must demonstrate at least CEFR B1 English proficiency — published as TOEFL ITP 460, TOEFL iBT 42, TOEIC 550, or IELTS 4.0 — unless exempt by holding a diploma or degree from an English-speaking country.',
          action: 'Verify English proficiency thresholds on ciae.asia.edu.tw',
        },
        {
          id: 'asia-taiwan-english-degree-scope',
          kind: 'prepare',
          title: 'Confirm an eligible English-taught department before CIAE submission',
          detail:
            'CIAE lists English-taught degree options across Computer Science and Information Engineering, Healthcare Administration, Psychology, Business Administration, Finance, Accounting and Information Systems, Foreign Languages and Literature, and Digital Media Design; verify programme availability and Taiwan visa rules for your intake.',
          action: 'Review eligible English-taught departments on ciae.asia.edu.tw',
        },
      ]),
    ],
  },

  // ── 5. USA — Russell Sage College ──────────────────────────────────────────
  {
    id: 'russell-sage-college-first-year-and-international',
    collegeSlug: 'russell-sage-college',
    university: 'Russell Sage College',
    name: 'Undergraduate First-Year & International Degree Admissions',
    region: 'usa',
    officialUrl: sageAdm,
    scope:
      'Russell Sage College (Troy & Albany, NY) undergraduate online/Common Application requirements, test-optional policy, BFA portfolio, and international credential and I-20 documentation.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(sageAdm, [
        {
          id: 'sage-first-year-checklist',
          kind: 'prepare',
          title: 'Submit online or Common App with transcript, recommendation, and 250-word essay',
          detail:
            'First-year applicants apply via the Russell Sage online application or Common Application with an official high school transcript or GED score, a teacher or guidance counselor recommendation, a written essay (minimum 250 words), and an art portfolio for BFA majors. Standardized tests are optional unless required by an externally linked programme.',
          action: 'Review first-year admission requirements on catalog.sage.edu/admission',
        },
        {
          id: 'sage-international-credentials-and-english',
          kind: 'confirm',
          title: 'Prepare NACES/AICE evaluation, TOEFL iBT 80+ recommended, and financial proof',
          detail:
            'International applicants provide certified English translations of records, a NACES or AICE course-by-course evaluation if prior college study was not in English, recommended English proof (TOEFL iBT 80+, SAT Reading & Writing 530+, or ELS transcript), and a Student Financial Statement with bank documents for Form I-20 issuance (Russell Sage notes financial assistance is not available to international students); verify current U.S. F-1 visa requirements on official federal portals.',
          action: 'Verify international admission rules on catalog.sage.edu/admission',
        },
      ]),
    ],
  },

  // ── 6. USA — Hudson Valley Community College (HVCC) ────────────────────────
  {
    id: 'hvcc-troy-degree-certificate-and-dual-admission',
    collegeSlug: 'hudson-valley-community-college',
    university: 'Hudson Valley Community College (HVCC)',
    name: 'Degree, Certificate, Microcredential & SUNY Dual Admission Pathways',
    region: 'usa',
    officialUrl: hvccAdm,
    scope:
      'Hudson Valley Community College (Troy, NY) admissions for degree and certificate programmes, microcredentials, placement testing, SUNY Dual Admission transfer routes, and international student entry.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(hvccAdm, [
        {
          id: 'hvcc-application-and-placement',
          kind: 'prepare',
          title: 'Apply via HVCC Admissions and review placement testing and advisement steps',
          detail:
            'Prospective students apply through HVCC Admissions (admissions@hvcc.edu) for degree and certificate programmes, microcredentials, or individual courses, and follow HVCC’s placement testing and academic advisement steps when registering for classes.',
          action: 'Review admission steps on hvcc.edu/admissions/index.html',
        },
        {
          id: 'hvcc-dual-admission-and-international',
          kind: 'confirm',
          title: 'Confirm SUNY Dual Admission transfer options or international student steps',
          detail:
            'Students planning bachelor’s transfer can explore HVCC’s Dual Admission pathways with the University at Albany, SUNY Oneonta, and SUNY Plattsburgh. International students follow HVCC’s dedicated International Students workflow and confirm U.S. F-1 visa requirements through official federal guidance.',
          action: 'Check Dual Admission and international links on hvcc.edu/admissions/index.html',
        },
      ]),
    ],
  },

  // ── 7. USA — Southeast Community College (SCC) ─────────────────────────────
  {
    id: 'southeast-community-college-lincoln-admissions',
    collegeSlug: 'southeast-community-college',
    university: 'Southeast Community College (SCC)',
    name: 'Associate Degree, Diploma, Certificate & International F-1 Admissions',
    region: 'usa',
    officialUrl: sccReqs,
    scope:
      'Southeast Community College (Lincoln, NE) high school/GED completion, Next Generation ACCUPLACER/ACT/SAT readiness benchmarks, and Form I-20 rules for international students.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(sccReqs, [
        {
          id: 'scc-hs-and-readiness',
          kind: 'prepare',
          title: 'Verify high school/GED completion and reading/math placement scores',
          detail:
            'Applicants confirm high school or GED completion (via self-certification on the application or official transcripts where programme accreditation or financial aid requires them) and show reading and mathematics college readiness using Next Generation ACCUPLACER, ACT, or SAT scores or prior college coursework.',
          action: 'Check placement and readiness rules on southeast.edu/admissions/admissions-requirements.php',
        },
      ]),
      ...from(sccApply, [
        {
          id: 'scc-international-i20-scope',
          kind: 'confirm',
          title: 'Use the International Student Application for F-1 I-20 programmes only',
          detail:
            'International students requesting an initial, transfer, or change-of-status Form I-20 apply through SCC’s International Student Application. SCC states that it cannot issue a Form I-20 for its English as a Second Language (ESL) programme; verify current U.S. F-1 rules on official government portals.',
          action: 'Review application tracks on southeast.edu/admissions/apply.php',
        },
      ]),
    ],
  },

  // ── 8. USA — Bryan College of Health Sciences ──────────────────────────────
  {
    id: 'bryan-college-of-health-sciences-bsn-and-sonography',
    collegeSlug: 'bryan-college-of-health-sciences',
    university: 'Bryan College of Health Sciences',
    name: 'Traditional BSN, Accelerated BSN & Sonography Admissions',
    region: 'usa',
    officialUrl: bryanReqs,
    scope:
      'Bryan College of Health Sciences (Lincoln, NE) rolling August 15–August 1 admissions, programme GPA minimums, sonography essay/interview steps, and TOEFL 79 iBT / 550 PBT requirement.',
    intake: 'Rolling (Aug 15 – Aug 1)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(bryanReqs, [
        {
          id: 'bryan-gpa-and-programme-reqs',
          kind: 'confirm',
          title: 'Meet published BSN or Sonography GPA and transcript requirements',
          detail:
            'Applications are reviewed on a rolling basis from August 15 to August 1 with official transcripts from all institutions attended. Traditional BSN requires high school/GED completion and a 2.75 cumulative and combined math/science GPA (2.5 transfer); Accelerated 12-month BSN requires a 3.0 college GPA and C+ prerequisites; Sonography requires a 3.0 high school GPA (2.75 transfer), an awareness essay, and qualified applicants may be invited for a personal interview.',
          action: 'Verify programme GPA thresholds on catalog.bryanhealthcollege.edu/admission-requirements',
        },
        {
          id: 'bryan-toefl-requirement',
          kind: 'confirm',
          title: 'Submit TOEFL 79 iBT (or 550 PBT) to School Code 6058 if applicable',
          detail:
            'Applicants for whom English is a learned language must earn at least 550 PBT or 79 iBT on the TOEFL (School code: 6058), unless exempt by holding a high school diploma or higher degree from an accredited U.S. institution or an institution abroad where English is the official language of instruction.',
          action: 'Check English proficiency exemptions on catalog.bryanhealthcollege.edu/admission-requirements',
        },
      ]),
    ],
  },

  // ── 9. India — Kurukshetra University ──────────────────────────────────────
  {
    id: 'kurukshetra-university-iums-campus-admissions',
    collegeSlug: 'kurukshetra-university',
    university: 'Kurukshetra University',
    name: 'UTD / UIET / IIHS UG, PG, Diploma & Ph.D. IUMS Admissions',
    region: 'india',
    officialUrl: kukIums,
    scope:
      'Kurukshetra University campus admissions through the IUMS admission portal covering UG, PG, Certificate/Diploma, and Ph.D. programmes across UTD/UIET and IIHS.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(kukIums, [
        {
          id: 'kuk-iums-registration-and-merit',
          kind: 'prepare',
          title: 'Register and monitor entrance syllabi and merit lists on IUMS',
          detail:
            'Campus applicants for UG/PG, Certificate/Diploma, and Ph.D. courses across Kurukshetra University’s UTD/UIET and IIHS register online, check entrance test syllabi, answer keys, and results, and track merit lists and fee submission on iums.kuk.ac.in/anon_admissionHome.htm.',
          action: 'Check active admission schedules and handbooks on iums.kuk.ac.in',
        },
      ]),
    ],
  },

  // ── 10. India — National Institute of Design, Haryana (NID Haryana) ────────
  {
    id: 'nid-haryana-bdes-integrated-mdes-admissions',
    collegeSlug: 'national-institute-of-design-haryana',
    university: 'National Institute of Design, Haryana (NID Haryana)',
    name: 'B.Des., 5.5-Year Integrated M.Des. & M.Des. Admissions (2027–28)',
    region: 'india',
    officialUrl: nidhAdm,
    scope:
      'NID Haryana Kurukshetra Academic Year 2027–28 admissions page for 5.5-year Integrated Master of Design / B.Des. and M.Des. tracks, annual fee schedules, and NID Admissions portal links.',
    intake: 'Academic Year 2027–28',
    reviewed: reviewedWave30a,
    rules: [
      ...from(nidhAdm, [
        {
          id: 'nidh-2027-28-programmes-and-apply',
          kind: 'prepare',
          title: 'Follow NID Haryana AY 2027–28 admissions portal and annual fee schedules',
          detail:
            'NID Haryana’s Admissions Details page for Academic Year 2027–28 lists its 5.5-Year Professional Integrated Master of Design / B.Des. and M.Des. programmes, provides its online application link (“Click Here to Apply”), and publishes Annual Fee Details and scholarship/SBI Scholar Loan information (helpline: admission@nidh.ac.in; 01744-278100/101).',
          action: 'Review AY 2027–28 programme details and fee PDFs on nidh.ac.in/admissions27-28',
        },
      ]),
    ],
  },

  // ── 11. India — Assam University, Silchar ──────────────────────────────────
  {
    id: 'assam-university-silchar-cuet-and-non-cuet-admissions',
    collegeSlug: 'assam-university-silchar',
    university: 'Assam University, Silchar',
    name: 'CUET-UG, CUET-PG, NON-CUET & Ph.D. Central University Admissions',
    region: 'india',
    officialUrl: ausAdm,
    scope:
      'Assam University Silchar Admissions Portal covering CUET-UG, CUET-PG, NON-CUET, Samarth AUS registration, Academic Bank of Credits, and UG/PG/FYIPG/Ph.D. ordinances.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(ausAdm, [
        {
          id: 'aus-cuet-samarth-and-abc',
          kind: 'prepare',
          title: 'Select CUET-UG, CUET-PG, or NON-CUET route and review Samarth and Academic Bank of Credits',
          detail:
            'Assam University routes admissions through CUET-UG, CUET-PG, and NON-CUET channels on aus.ac.in/ausadmission/, alongside Samarth AUS registration, Academic Bank of Credits registration, and published ordinances for UG, PG, FYIPG, and Ph.D. programmes.',
          action: 'Check active CUET and NON-CUET admission notices on aus.ac.in/ausadmission/',
        },
      ]),
    ],
  },

  // ── 12. India — Gurucharan University, Silchar ─────────────────────────────
  {
    id: 'gurucharan-university-silchar-fyugp-pg-phd',
    collegeSlug: 'gurucharan-university-silchar',
    university: 'Gurucharan University, Silchar',
    name: 'FYUGP, FYIMP, Two-Year Master’s & Ph.D. Admissions',
    region: 'india',
    officialUrl: gcuAdm,
    scope:
      'Gurucharan University Silchar Assam State Higher Education Admission Portal (Samarth) undergraduate entry and 2026–27 postgraduate and Ph.D. admissions.',
    intake: 'Academic Session 2026–27',
    reviewed: reviewedWave30a,
    rules: [
      ...from(gcuAdm, [
        {
          id: 'gcu-samarth-ug-and-pg-phd',
          kind: 'prepare',
          title: 'Apply via Assam Samarth for FYUGP/FYIMP or GCU portal for PG and Ph.D.',
          detail:
            'Undergraduate applicants apply for Four-Year Undergraduate Programme (FYUGP) and Five-Year Integrated Master’s Programme (FYIMP) seats through the Assam State Higher Education Admission Portal (Samarth). Two-Year Master’s and Ph.D. applicants follow the 2026–27 portal notices on gurucharanuniversity.ac.in/admission.php (Ph.D. selection includes a written test and personal interview per the prospectus).',
          action: 'Review 2026–27 UG, PG, and Ph.D. admission notices on gurucharanuniversity.ac.in/admission.php',
        },
      ]),
    ],
  },

  // ── 13. India — Jamshedpur Women’s University (JWU) ────────────────────────
  {
    id: 'jamshedpur-womens-university-ug-pg-phd-admissions',
    collegeSlug: 'jamshedpur-womens-university',
    university: 'Jamshedpur Women’s University (JWU)',
    name: 'Regular & Vocational UG, PG and Ph.D. Admissions',
    region: 'india',
    officialUrl: jwuProgs,
    scope:
      'Jamshedpur Women’s University regular and vocational/professional UG (BA, B.Sc., B.Com., BBA, BCA, B.Ed., Mass Communication), PG (MA, M.Sc., M.Com., MBA, MCA, M.Ed., M Lis), and Ph.D. offerings via the Jharkhand Chancellor Portal.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(jwuProgs, [
        {
          id: 'jwu-chancellor-portal-and-tracks',
          kind: 'prepare',
          title: 'Verify Regular vs Vocational programme track and apply via Chancellor Portal',
          detail:
            'JWU lists Regular UG and PG tracks across Humanities, Social Science, Science, and Commerce alongside vocational/professional programmes (BBA, BCA, Biotechnology, CND, B.A. in Mass Communication, B.Ed., MBA, MCA, M Lis, M.Sc. Biotechnology, M.Ed.) and Ph.D. programmes, with applications routed through the Jharkhand Chancellor Portal and JWU notices.',
          action: 'Confirm active programme lists and admission notices on jwu.ac.in/program_offered.aspx',
        },
      ]),
    ],
  },

  // ── 14. India — ARKA JAIN University, Jamshedpur ───────────────────────────
  {
    id: 'arka-jain-university-jamshedpur-aju-cet',
    collegeSlug: 'arka-jain-university-jamshedpur',
    university: 'ARKA JAIN University, Jamshedpur',
    name: 'AJU-CET Entrance Test & UG/PG Programme Admissions',
    region: 'india',
    officialUrl: ajuCet,
    scope:
      'ARKA JAIN University Common Entrance Test (AJU-CET) question counts, durations, zero negative marking policy, and mandatory photo admit card rules.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(ajuCet, [
        {
          id: 'aju-cet-test-structure',
          kind: 'prepare',
          title: 'Prepare for AJU-CET objective test format (zero negative marking)',
          detail:
            'AJU-CET uses four-option objective questions with no negative marking: 100 questions in 120 minutes for most UG and PG programmes, 60 questions in 60 minutes for B.Pharm. Lateral Entry, and 90 questions in 90 minutes on the AIMA–MAT pattern for MBA. Candidates must carry a photo admit card; no refund of registration fees is issued if a candidate is removed for unfair practices (and no re-examination is conducted).',
          action: 'Review AJU-CET guidelines and test pattern on arkajainuniversity.ac.in/admissions/aju-cet',
        },
      ]),
    ],
  },

  // ── 15. India — Raja Mahendra Pratap Singh State University, Aligarh ───────
  {
    id: 'rmpssu-aligarh-campus-affiliated-and-phd-admissions',
    collegeSlug: 'raja-mahendra-pratap-singh-state-university-aligarh',
    university: 'Raja Mahendra Pratap Singh State University, Aligarh',
    name: 'Campus Departments, Affiliated Colleges & Ph.D. Admissions',
    region: 'india',
    officialUrl: rmpssuIntro,
    scope:
      'Raja Mahendra Pratap Singh State University Aligarh campus department programmes, admissions at affiliated colleges, and Ph.D. intake notices.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(rmpssuIntro, [
        {
          id: 'rmpssu-portal-and-notices',
          kind: 'prepare',
          title: 'Track university admissions notices and faculty offerings on rmpssu.ac.in',
          detail:
            'Applicants for campus departments, affiliated-college degree tracks, and Ph.D. programmes apply through the official Online Admissions portal and notices on rmpssu.ac.in (official office inquiries: registrar.rmpu@gmail.com).',
          action: 'Check active admission notifications on rmpssu.ac.in',
        },
      ]),
      ...from(rmpssuFac, [
        {
          id: 'rmpssu-faculty-alignment',
          kind: 'confirm',
          title: 'Confirm faculty and degree track under the Board of Faculties',
          detail:
            'Verify whether your chosen degree sits within RMPSSU’s six published faculties (Agriculture, Arts, Commerce — including Business Administration — Education, Science, and Law) and whether campus or affiliated-college admission procedures apply.',
          action: 'Review published faculties on rmpssu.ac.in/Pages/board-of-faculties',
        },
      ]),
    ],
  },

  // ── 16. India — Mangalayatan University, Aligarh ───────────────────────────
  {
    id: 'mangalayatan-university-aligarh-ug-pg-admissions',
    collegeSlug: 'mangalayatan-university-aligarh',
    university: 'Mangalayatan University, Aligarh',
    name: '2026–27 Regular Campus, WILP & Online Degree Admissions',
    region: 'india',
    officialUrl: mangFees,
    scope:
      'Mangalayatan University Aligarh 2026–27 published academic eligibility thresholds and annual INR fee schedules across Engineering, Computer Applications, Management, Law, Pharmacy, and Humanities.',
    intake: 'Academic Session 2026–27',
    reviewed: reviewedWave30a,
    rules: [
      ...from(mangFees, [
        {
          id: 'mangalayatan-eligibility-and-annual-fees',
          kind: 'confirm',
          title: 'Verify 2026–27 programme eligibility (50% 10+2 PCM/graduation) and annual fee',
          detail:
            'Mangalayatan University’s 2026–27 Fee Structure lists 50% in 10+2 PCM/PCSM for 4-year B.Tech. programmes (INR 1,00,000/year for Civil, Mechanical, Electrical, and ECE; INR 1,30,000/year for CSE), 50% in 10+2 with Mathematics for 4-year BCA (INR 90,000/year), and 50% in a relevant bachelor’s degree for 2-year MCA (INR 95,000/year).',
          action: 'Check full 2026–27 eligibility and annual fees on mangalayatan.in/courses-fee-structure/',
        },
      ]),
      ...from(mangProspectus, [
        {
          id: 'mangalayatan-prospectus-and-apply',
          kind: 'prepare',
          title: 'Review Prospectus 2026–27 and apply via Mangalayatan Admissions',
          detail:
            'Prospective students consult the Prospectus 2026–27 on mangalayatan.in and submit applications directly through Mangalayatan University Admissions (admissions@mangalayatan.edu.in) across regular campus, WILP, distance, and online tracks.',
          action: 'Review the 2026–27 prospectus on mangalayatan.in/prospectus/',
        },
      ]),
    ],
  },

  // ── 17. UK & Ireland — Newcastle University (Peer 1/6) ─────────────────────
  {
    id: 'newcastle-university-ucas-and-postgraduate-portal',
    collegeSlug: 'newcastle-university',
    university: 'Newcastle University',
    name: 'Undergraduate (UCAS) & Postgraduate (Apply to Newcastle Portal)',
    region: 'uk-ireland',
    officialUrl: nclUgApply,
    scope:
      'Newcastle University UK undergraduate admissions via UCAS (including PARTNERS access and deferred-entry options) and postgraduate admissions via the Apply to Newcastle Portal.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(nclUgApply, [
        {
          id: 'ncl-ucas-undergraduate',
          kind: 'prepare',
          title: 'Submit undergraduate degree applications online through UCAS',
          detail:
            'All applications for Newcastle University undergraduate degrees are submitted online through UCAS. Newcastle accepts a wide range of UK and international qualifications, considers deferred entry by one year across subject areas, and offers lower conditional offers to eligible applicants via the PARTNERS programme.',
          action: 'Review undergraduate UCAS steps on ncl.ac.uk/undergraduate/applications-offers/',
        },
      ]),
      ...from(nclPgApply, [
        {
          id: 'ncl-postgraduate-portal',
          kind: 'prepare',
          title: 'Apply for postgraduate programmes through the Apply to Newcastle Portal',
          detail:
            'Prospective postgraduate students register and apply via the Apply to Newcastle Portal to upload documents, view real-time updates, accept offers, and pay deposits (current Newcastle students apply via S3P; research applicants are advised to identify and contact potential supervisors before applying). Check individual degree pages for courses using an alternative application route.',
          action: 'Check postgraduate portal steps on ncl.ac.uk/postgraduate/applications-offers/',
        },
      ]),
    ],
  },

  // ── 18. Canada — University of Guelph (Peer 2/6) ───────────────────────────
  {
    id: 'university-of-guelph-undergraduate-and-english-proficiency',
    collegeSlug: 'university-of-guelph',
    university: 'University of Guelph',
    name: 'Undergraduate Admissions (OUAC / International) & English Proficiency',
    region: 'canada',
    officialUrl: guelphApply,
    scope:
      'University of Guelph (Ontario, Canada) undergraduate application channels via OUAC and international applicant routes plus 2026 English proficiency test minimums and ETS code 0892.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(guelphApply, [
        {
          id: 'guelph-ouac-and-international-channels',
          kind: 'prepare',
          title: 'Apply via OUAC (Canadian high school/mature) or U of G international route',
          detail:
            'Students currently enrolled at a Canadian high school — as well as mature students and high school graduates not currently enrolled — apply through the Ontario Universities’ Application Centre (OUAC). Applicants enrolled in high schools outside Canada and college/university transfer applicants follow the dedicated international or transfer instructions on uoguelph.ca.',
          action: 'Select your applicant category on uoguelph.ca/admission/undergraduate/apply',
        },
      ]),
      ...from(guelphEng, [
        {
          id: 'guelph-english-proficiency-minimums',
          kind: 'confirm',
          title: 'Meet English proficiency (IELTS 6.5 / TOEFL 89 or 4.5 / PTE 60 / DET 110 / CAEL 70)',
          detail:
            'Proof of English proficiency is required if English is not your first language and you have fewer than four years of full-time English-medium study (exempt for Francophone Canadian citizens educated in Canada or English-medium IB Diploma holders). Published minimums: IELTS Academic 6.5 overall (no band < 6.0); TOEFL iBT/Home Edition 89 (no subscore < 21), or effective January 21, 2026, overall 4.5 (no subscore < 4.0; ETS Institution Code 0892); PTE 60 (all components >= 60); Duolingo English Test 110; CAEL 70; Cambridge C1/C2 176 (no band < 169); or U of G ELCP Advanced Level (levels 9–10). Scores must be <= 2 years old.',
          action: 'Verify English proficiency thresholds on uoguelph.ca/admission/undergraduate/international/english-proficiency',
        },
      ]),
    ],
  },

  // ── 19. Australia & NZ — Murdoch University (Peer 3/6) ─────────────────────
  {
    id: 'murdoch-university-perth-ug-pg-and-international-apply',
    collegeSlug: 'murdoch-university',
    university: 'Murdoch University',
    name: 'Undergraduate, Postgraduate & International Admissions (TISC / Direct)',
    region: 'australia-nz',
    officialUrl: murdochApply,
    scope:
      'Murdoch University (Perth, Western Australia; CRICOS 00125J) application channels across TISC (Year 12 & Vet Science), direct online applications, and Murdoch’s international agent network.',
    intake: '2027 Intake',
    reviewed: reviewedWave30a,
    rules: [
      ...from(murdochApply, [
        {
          id: 'murdoch-tisc-direct-and-agent-channels',
          kind: 'prepare',
          title: 'Choose TISC (Year 12 / Vet Science), direct online, or international agent route',
          detail:
            'Current Year 12 students and Veterinary Science applicants apply through TISC. Non-school leavers apply directly via Murdoch’s online application system for most undergraduate, honours, and postgraduate courses, while international students may apply online or via Murdoch’s global network of education agents and check prior-learning credit eligibility.',
          action: 'Confirm your application channel on murdoch.edu.au/study/how-to-apply',
        },
      ]),
      ...from(murdochIntl, [
        {
          id: 'murdoch-international-visa-and-oshc',
          kind: 'confirm',
          title: 'Verify international course entry requirements, OSHC, and student visa steps',
          detail:
            'International students heading to Murdoch’s Western Australian campuses (Perth, Rockingham, and Mandurah; CRICOS 00125J) confirm course-specific entry and English prerequisites, Overseas Student Health Cover (OSHC), and Australian Student visa requirements directly on murdoch.edu.au and official Australian government portals.',
          action: 'Review international student guidance on murdoch.edu.au/study/international-students',
        },
      ]),
    ],
  },

  // ── 20. Europe — University of Helsinki (Peer 4/6) ─────────────────────────
  {
    id: 'university-of-helsinki-international-masters-2027',
    collegeSlug: 'university-of-helsinki',
    university: 'University of Helsinki',
    name: 'International Master’s Programmes (Autumn 2027 Intake)',
    region: 'europe',
    officialUrl: helsinkiMa,
    scope:
      'University of Helsinki (Finland) nearly 40 English-taught 120-ECTS Master’s programmes, single annual 5–19 January 2027 Studyinfo window, EUR 100 national fee, and non-EU/EEA tuition framework.',
    intake: 'Autumn 2027 (5–19 Jan 2027)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(helsinkiMa, [
        {
          id: 'helsinki-jan-2027-window-and-fee',
          kind: 'prepare',
          title: 'Apply via Studyinfo between 5 and 19 January 2027 (EUR 100 non-EU/EEA fee)',
          detail:
            'University of Helsinki International Master’s Programmes (120 ECTS, two years full-time across 11 faculties) hold one intake per academic year: the Autumn 2027 window runs from 5 to 19 January 2027 on the Finnish national portal Studyinfo. Effective 1 January 2025, non-EU/EEA applicants (excluding doctoral and Erasmus Mundus tracks, EU/Finnish citizens, and qualifying Finnish/EU residence permit holders) pay a one-time EUR 100 national application fee collected by the Finnish National Agency of Education.',
          action: 'Review Autumn 2027 Master’s dates and Studyinfo steps on helsinki.fi',
        },
      ]),
      ...from(helsinkiTuition, [
        {
          id: 'helsinki-tuition-liability-and-waivers',
          kind: 'confirm',
          title: 'Check non-EU/EEA tuition liability (EUR 13,000–18,000/yr) and waiver option',
          detail:
            'Non-EU/EEA/Swiss citizens without qualifying permanent residence status in Finland pay annual English-taught Master’s tuition of EUR 13,000, EUR 15,000, or EUR 18,000 (EUR 13,000 for English-taught Bachelor’s) under the Universities Act rules effective 1 December 2024. Eligible Master’s applicants can apply for a 50% or 100% tuition fee waiver on the same degree application form.',
          action: 'Confirm tuition-fee liability and waiver rules on helsinki.fi',
        },
      ]),
    ],
  },

  // ── 21. Middle East — United Arab Emirates University (Peer 5/6) ───────────
  {
    id: 'uaeu-al-ain-graduate-masters-and-doctoral-admissions',
    collegeSlug: 'united-arab-emirates-university',
    university: 'United Arab Emirates University (UAEU)',
    name: 'College of Graduate Studies (Master’s & Doctoral) Admissions',
    region: 'middle-east',
    officialUrl: uaeuCgsAdm,
    scope:
      'United Arab Emirates University (Al Ain, UAE) College of Graduate Studies competitive Master’s (GPA 3.0, IELTS 6.0) and PhD/Doctorate (Master’s 3.0, Bachelor’s 2.5, IELTS 6.5/6.0) admissions across all 9 colleges and UAE MoE degree equivalency.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(uaeuCgsAdm, [
        {
          id: 'uaeu-gpa-ielts-and-moe-certification',
          kind: 'confirm',
          title: 'Meet Master’s (GPA 3.0 / IELTS 6.0) or PhD (Master’s 3.0 / Bachelor’s 2.5 / IELTS 6.5) minimums',
          detail:
            'UAEU’s College of Graduate Studies admits full-time and part-time graduate students. Master’s minimums require a recognized Bachelor’s degree with cumulative GPA >= 3.0/4.0 and IELTS Academic 6.0 (< 2 years old; conditional admission possible at IELTS 5.5 requiring 6.0 by the end of semester one). PhD minimums require a Master’s GPA >= 3.0/4.0, Bachelor’s GPA >= 2.5/4.0, and IELTS Academic 6.5 (Professional Doctorate requires IELTS Academic 6.0). Graduates of non-accredited or non-UAE institutions must obtain UAE Ministry of Education certification/equivalency; individual programmes may set higher standards.',
          action: 'Verify Master’s and Doctoral entry requirements on uaeu.ac.ae/en/cgs/admission.shtml',
        },
      ]),
      ...from(uaeuAdm, [
        {
          id: 'uaeu-online-application-and-competitiveness',
          kind: 'prepare',
          title: 'Apply online across UAEU’s 9 colleges and check active cycle deadlines',
          detail:
            'All 9 colleges at UAEU offer graduate programmes admitting applicants online; UAEU emphasizes that meeting minimum requirements does not guarantee admission under its competitive evaluation criteria. Confirm active deadlines and UAE student visa rules directly with UAEU and official UAE portals.',
          action: 'Review UAEU graduate admissions and deadlines on uaeu.ac.ae/en/admission/',
        },
      ]),
    ],
  },

  // ── 22. Russia & CIS — Yerevan State University (Peer 6/6) ─────────────────
  {
    id: 'yerevan-state-university-undergraduate-and-foreign-admissions',
    collegeSlug: 'yerevan-state-university',
    university: 'Yerevan State University (YSU)',
    name: 'On-Site Undergraduate (dimord.am / ATC) & Foreign Citizen Admissions',
    region: 'russia',
    officialUrl: ysuUgAdm,
    scope:
      'Yerevan State University (Armenia) two-stage and additional-stage undergraduate admission schedule via dimord.am to ATC, document submission dates, and RA Ministry foreign-citizen channel.',
    intake: 'Annual Admission Cycle (Apr–Sep)',
    reviewed: reviewedWave30a,
    rules: [
      ...from(ysuUgAdm, [
        {
          id: 'ysu-two-stage-and-vacant-schedule',
          kind: 'prepare',
          title: 'Follow YSU undergraduate exam stages on dimord.am (Apr 15–May 10; Jun 26–Jul 1)',
          detail:
            'For on-site undergraduate admission, first-stage documents are accepted April 15 to May 10 (until 18:00), and second-stage online applications go via www.dimord.am to ATC from June 26 to July 1 (until 17:00), with main competition lists published July 18. Unplaced applicants with a positive exam score may apply to up to 6 specialties in the additional vacant stage from July 19 to July 26 (results July 30); admitted students submit original graduation documents and ATC grade certificates to their faculty dean’s office between August 21 and September 1.',
          action: 'Verify undergraduate dates and document rules on ysu.am/en/undergraduate-admission',
        },
      ]),
      ...from(ysuAdm, [
        {
          id: 'ysu-foreign-citizens-and-pg-channels',
          kind: 'confirm',
          title: 'Foreign citizens submit documents through the RA Ministry of Education',
          detail:
            'Admission of foreign citizens to Yerevan State University follows the procedure approved by the Government of the Republic of Armenia, under which the RA Ministry of Education, Science, Culture and Sports accepts applicant documents. Master’s and postgraduate applicants consult YSU’s separate graduate admission sections and confirm Armenian student visa rules with official authorities.',
          action: 'Check YSU foreign-citizen and graduate admission tracks on ysu.am/en/admission',
        },
      ]),
    ],
  },
];
