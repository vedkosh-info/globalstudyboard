// Wave 37A expansion — reviewed programme eligibility profiles for all 18 Wave 36B institutions
// plus 6 previously uncovered peer institutions across the remaining 5 destinations
// (Bangor University & University of Limerick [UK & Ireland], Thompson Rivers University [Canada],
// Southern Institute of Technology [Australia & NZ], Curtin University Dubai [Middle East],
// and Russian-Armenian University [Russia & CIS]) for full 9/9 destination parity
// (24 net-new routes: 646 -> 670 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page
// verified on 2026-12-16 in scratch/wave37a-consolidated-provenance.json.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave37a = '2026-12-16';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 36B (18 institutions — live HTTP 200 official URLs in wave37a-consolidated-provenance.json)
const syracuseUgProc = 'https://www.syracuse.edu/admissions-aid/apply/application-process/';
const syracuseGrad = 'https://www.syracuse.edu/admissions-aid/apply/graduate/';
const syracuseApply = 'https://www.syracuse.edu/admissions-aid/apply/';
const esfUg = 'https://www.esf.edu/admissions/undergraduate/index.php';
const esfGrad = 'https://www.esf.edu/graduate/index.php';
const esfAid = 'https://www.esf.edu/tuition-aid/financialaid/';
const occApply = 'https://www.sunyocc.edu/apply';
const occIntl = 'https://www.sunyocc.edu/international-student-services/international-student-admission';
const utepFirst = 'https://www.utep.edu/admissions/first-time-in-college/';
const utepIntl = 'https://www.utep.edu/admissions/international-student/';
const ttuhscSom = 'https://ttuhscep.edu/som/admissions/index.aspx';
const ttuhscSon = 'https://ttuhscep.edu/son/index.aspx';
const ttuhscAid = 'https://ttuhscep.edu/academics/admissions-and-aid.aspx';
const epccCheck = 'https://www.epcc.edu/Admissions/enrollment-checklist';
const epccIntl = 'https://www.epcc.edu/Admissions/international-students';
const stuttgartOnline = 'https://www.uni-stuttgart.de/en/study/application/online/';
const stuttgartMasters = 'https://www.uni-stuttgart.de/en/study/master-programs/';
const hohenheimApply = 'https://dein-studium.uni-hohenheim.de/en/applying-and-enrolling/applying';
const hohenheimDeadlines = 'https://dein-studium.uni-hohenheim.de/en/applying-and-enrolling/application-deadlines';
const hftApply = 'https://www.hft-stuttgart.com/studies/application';
const hftAbroad = 'https://www.hft-stuttgart.com/studies/students-from-abroad';
const kumamotoGsst = 'https://ewww.kumamoto-u.ac.jp/en/faculties/graduate_science/';
const kumamotoGsscs = 'https://ewww.kumamoto-u.ac.jp/en/faculties/social/';
const pukUg = 'https://www.pu-kumamoto.ac.jp/english/admission-undergraduate-students/';
const pukGrad = 'https://www.pu-kumamoto.ac.jp/english/admission-graduate/';
const sojoAdm = 'https://www.sojo-u.ac.jp/en/admission/';
const sojoIntl = 'https://www.sojo-u.ac.jp/en/international/';
const periyarPros = 'https://www.periyaruniversity.ac.in/Prospectus.php';
const periyarProg = 'https://www.periyaruniversity.ac.in/Programmes_offered.php';
const gceCourses = 'https://gcesalem.edu.in/courses-offered';
const sonaIntro = 'https://www.sonatech.ac.in/admission/introduction';
const sonaRes = 'https://www.sonatech.ac.in/academics/research-programmes';
const nitdgpAdm = 'https://nitdgp.ac.in/p/admission-2026';
const nitdgpAbout = 'https://nitdgp.ac.in/p/about-us-3';
const dgcAdm = 'https://durgapurgovtcollege.ac.in/admission/';
const dgcAbout = 'https://durgapurgovtcollege.ac.in/tuhin/';
const bcrecCse = 'https://bcrec.ac.in/depertment-details/b-tech-computer-science-and-engineering';
const bcrecFms = 'https://bcrec.ac.in/department-fms';

// 6 Peer Destination Institutions (UK & Ireland x2, Canada, Australia & NZ, Middle East, Russia & CIS)
const bangorIntlApply = 'https://www.bangor.ac.uk/international/applying';
const bangorIntlEntry = 'https://www.bangor.ac.uk/international/applying/entryrequirements';
const ulPgApply = 'https://www.ul.ie/study/postgraduate/applying';
const ulPgIntlEntry = 'https://www.ul.ie/study/postgraduate/applying/entry-requirements/international-students';
const truIntlAdm = 'https://www.tru.ca/future/admissions/international.html';
const truEnglish = 'https://www.tru.ca/truworld/new-students/before-you-leave-home/english-requirements.html';
const sitIntlApply = 'https://www.sit.ac.nz/international/begin/how-to-apply-international/';
const sitDomApply = 'https://www.sit.ac.nz/applications-fees-funding/how-to-apply/';
const curtinDubaiApply = 'https://curtindubai.ac.ae/application-process/';
const rauFaq = 'https://rau.am/en/content/prospectivestudents-faqs';
const rauGrad = 'https://admission.rau.am/en/page/aspirantura-i-doktoratura';

export const WAVE37A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. USA — Syracuse University (Wave 36B) ─────────────────────────────────
  {
    id: 'syracuse-university-undergraduate-and-graduate-admissions',
    collegeSlug: 'syracuse-university',
    university: 'Syracuse University',
    name: 'First-Year, Transfer & Graduate Admissions (2026–2027)',
    region: 'usa',
    officialUrl: syracuseUgProc,
    scope:
      'Syracuse University undergraduate Common App / Coalition App deadlines (ED I/EA Nov 1, ED II/RD Jan 5, Spring Nov 15, Transfer Jul 1), test-optional SAT/ACT policy through Spring 2028, and graduate/international visa tracks.',
    intake: 'Fall & Spring',
    reviewed: reviewedWave37a,
    rules: [
      ...from(syracuseUgProc, [
        {
          id: 'syracuse-ug-rounds-and-test-optional',
          kind: 'confirm',
          title: 'Choose ED I/EA (Nov 1), ED II/RD (Jan 5), Spring (Nov 15), or Transfer (Jul 1)',
          detail:
            'First-year and transfer applicants submit via the Common Application or Coalition Application powered by Scoir under Early Decision I (November 1; binding), Early Action (November 1), Early Decision II (January 5; binding), Regular Decision (January 5), Spring Start (November 15), or Fall Transfer (July 1). SAT (code 2823) and ACT (code 2968) scores are optional through Spring 2028 and superscored if submitted.',
          action: 'Confirm your Syracuse admission round and optional testing choice on syracuse.edu',
        },
      ]),
      ...from(syracuseGrad, [
        {
          id: 'syracuse-graduate-school-options',
          kind: 'prepare',
          title: 'Check school-specific graduate requirements across 13 schools and colleges',
          detail:
            'Graduate applicants select from 200 options for advanced study across Syracuse University’s 13 schools and colleges (6,000+ graduate enrollment and more than 40 research centers), with individual school deadlines and application materials.',
          action: 'Verify your graduate programme deadline and required credentials on syracuse.edu',
        },
      ]),
      ...from(syracuseApply, [
        {
          id: 'syracuse-international-visa-status',
          kind: 'confirm',
          title: 'Confirm international status and F-1 or J-1 student visa pathway',
          detail:
            'Syracuse defines international applicants as non-U.S. citizens or non-U.S. permanent residents who typically study on an F-1 Student Visa or J-1 Exchange Visitor Visa; verify school-specific documentation and cost of attendance before submitting.',
          action: 'Confirm international credential and visa documentation steps on syracuse.edu',
        },
      ]),
    ],
  },

  // ── 2. USA — SUNY ESF (Wave 36B) ────────────────────────────────────────────
  {
    id: 'suny-esf-undergraduate-and-graduate-admissions',
    collegeSlug: 'suny-esf',
    university: 'SUNY College of Environmental Science and Forestry',
    name: 'Undergraduate, Transfer & Graduate Environmental Admissions',
    region: 'usa',
    officialUrl: esfUg,
    scope:
      'SUNY ESF first-year and transfer undergraduate admissions (23 B.S., 3 associate), Graduate School thesis and MPS routes, and international merit-aid policy.',
    intake: 'Fall & Spring',
    reviewed: reviewedWave37a,
    rules: [
      ...from(esfUg, [
        {
          id: 'suny-esf-ug-and-transfer-tracks',
          kind: 'confirm',
          title: 'Select from 23 B.S. and 3 associate programmes (first-year or transfer)',
          detail:
            'SUNY ESF admits first-year and transfer undergraduates (approximately 30% of ESF students transfer in) across 23 Bachelor of Science programmes, 29 minors, and three associate degree programmes housed in eight academic departments.',
          action: 'Confirm prerequisite coursework and transfer credit equivalencies on esf.edu',
        },
      ]),
      ...from(esfGrad, [
        {
          id: 'suny-esf-graduate-thesis-and-mps',
          kind: 'prepare',
          title: 'Choose thesis-granting or non-thesis Master of Professional Studies (MPS)',
          detail:
            'The Graduate School at ESF administers thesis-granting graduate programmes alongside non-thesis Master of Professional Studies (MPS) degrees across basic and applied environmental sciences, engineering, design, and planning.',
          action: 'Confirm departmental graduate faculty alignment and submission timelines on esf.edu',
        },
      ]),
      ...from(esfAid, [
        {
          id: 'suny-esf-international-funding-rule',
          kind: 'confirm',
          title: 'Note international merit-only funding eligibility',
          detail:
            'International students are considered for academic merit-based scholarships, graduate assistantships, and fellowships, but are ineligible for U.S. federal or New York State need-based financial aid.',
          action: 'Verify current international tuition, assistantships, and financial documentation on esf.edu',
        },
      ]),
    ],
  },

  // ── 3. USA — Onondaga Community College (Wave 36B) ──────────────────────────
  {
    id: 'onondaga-community-college-open-access-and-f1-admissions',
    collegeSlug: 'onondaga-community-college',
    university: 'Onondaga Community College',
    name: 'Open-Access Associate & F-1 International Admissions',
    region: 'usa',
    officialUrl: occApply,
    scope:
      'SUNY Onondaga Community College free open-access online application (high school/GED/homeschool) and F-1 international transcript, immunization, and financial statement requirements.',
    intake: 'Fall & Spring',
    reviewed: reviewedWave37a,
    rules: [
      ...from(occApply, [
        {
          id: 'occ-free-open-access-application',
          kind: 'prepare',
          title: 'Submit the free online OCC application and secondary credential',
          detail:
            'As an open-access SUNY community college, OCC offers a free online application and accepts official high school transcripts, a GED, or a homeschooled Letter of Substantial Equivalency before advisor-guided orientation and course registration.',
          action: 'Complete the free OCC online application and arrange official transcript delivery on sunyocc.edu',
        },
      ]),
      ...from(occIntl, [
        {
          id: 'occ-f1-international-financial-and-immunization',
          kind: 'prepare',
          title: 'Compile F-1 transcripts, MMR/meningitis records, and USD 27,196 bank proof',
          detail:
            'F-1 international applicants submit the International Student Application, translated official secondary/post-secondary transcripts, passport copy, MMR/meningitis immunization records, and the SUNY International Student Financial Statement with bank statements showing USD 27,196 (2025–2026 cost table totals USD 27,788.73 including USD 11,124 tuition).',
          action: 'Verify current F-1 cost table figures and document deadlines on sunyocc.edu',
        },
      ]),
    ],
  },

  // ── 4. USA — The University of Texas at El Paso (Wave 36B) ──────────────────
  {
    id: 'utep-domestic-and-international-undergraduate-admissions',
    collegeSlug: 'university-of-texas-at-el-paso',
    university: 'The University of Texas at El Paso',
    name: 'ApplyTexas Domestic & International Undergraduate Admissions',
    region: 'usa',
    officialUrl: utepFirst,
    scope:
      'UTEP ApplyTexas first-year domestic admission (USD 0 fee, no essay, opens Jul 1) and international undergraduate requirements (USD 65 fee, SAT/ACT/TOEFL/PTE/PAA; IELTS not accepted).',
    intake: 'Fall, Spring & Summer',
    reviewed: reviewedWave37a,
    rules: [
      ...from(utepFirst, [
        {
          id: 'utep-domestic-applytexas-zero-fee',
          kind: 'prepare',
          title: 'Apply via ApplyTexas with USD 0 domestic fee and no essay',
          detail:
            'Domestic first-year students apply online through ApplyTexas (summer/fall opens July 1; accepted year-round) with a USD 0 domestic application fee and no essay requirement, submitting official high school or GED transcripts and applicable SAT (code 6829), ACT (code 4223), or TSI scores.',
          action: 'Submit your ApplyTexas application and official high school or GED transcript to UTEP',
        },
      ]),
      ...from(utepIntl, [
        {
          id: 'utep-international-fee-and-no-ielts-rule',
          kind: 'confirm',
          title: 'Meet USD 65 fee and accepted test rules (note IELTS is not accepted)',
          detail:
            'International undergraduates apply via ApplyTexas with a USD 65 fee, official transcripts (certified English translation if not in English or Spanish), Confirmation of Financial Resources, and an accepted score: SAT 1070 (480 Reading), ACT 23 (19 English), TOEFL iBT 61 or institutional PBT 500 (code 6829), PAA 1000, or PTE 44. UTEP explicitly notes it does not accept IELTS for admission.',
          action: 'Arrange an accepted SAT, ACT, TOEFL, PAA, or PTE score and confirm current rules on utep.edu',
        },
      ]),
    ],
  },

  // ── 5. USA — TTUHSC El Paso (Wave 36B) ──────────────────────────────────────
  {
    id: 'ttuhsc-el-paso-medicine-nursing-and-health-admissions',
    collegeSlug: 'texas-tech-health-el-paso',
    university: 'Texas Tech University Health Sciences Center El Paso',
    name: 'Foster M.D., Hunt Nursing & Four-School Health Sciences Admissions',
    region: 'usa',
    officialUrl: ttuhscSom,
    scope:
      'TTUHSC El Paso holistic M.D. admissions (Foster School of Medicine), Accelerated B.S.N. / M.S.N. nursing tracks, and four-school admissions and aid portal.',
    intake: 'Annual School-Specific Intakes',
    reviewed: reviewedWave37a,
    rules: [
      ...from(ttuhscSom, [
        {
          id: 'ttuhsc-foster-md-holistic-profile',
          kind: 'confirm',
          title: 'Prepare MCAT and prerequisites for holistic Foster M.D. review',
          detail:
            'Paul L. Foster School of Medicine conducts holistic M.D. admissions; the 2026 entering class of 138 was selected from 5,213 applicants (695 interviewed) with an average MCAT of 509 (range 500–522) and average GPA of 3.86.',
          action: 'Verify current TMDSAS/Foster M.D. prerequisites and application dates on ttuhscep.edu',
        },
      ]),
      ...from(ttuhscSon, [
        {
          id: 'ttuhsc-hunt-nursing-tracks',
          kind: 'prepare',
          title: 'Check prerequisites for 16-month Accelerated B.S.N., R.N.-to-B.S.N., or M.S.N.',
          detail:
            'Gayle Greve Hunt School of Nursing offers a 16-month Accelerated B.S.N., R.N. to B.S.N., Master of Science in Nursing (M.S.N.), and Post-Baccalaureate Nursing Leadership Certificate with school-specific prerequisites.',
          action: 'Confirm prerequisite courses and cohort deadlines for your nursing track on ttuhscep.edu',
        },
      ]),
      ...from(ttuhscAid, [
        {
          id: 'ttuhsc-four-school-admissions-portal',
          kind: 'confirm',
          title: 'Follow school-specific portal rules across Medicine, Dental, Nursing, and GSBS',
          detail:
            'Each of TTUHSC El Paso’s four schools (Medicine, Dental Medicine, Nursing, and Graduate School of Biomedical Sciences) maintains distinct admissions, financial aid, and tuition schedules accessible from the central Admissions and Aid portal.',
          action: 'Confirm your target school’s application cycle, deadlines, and tuition table on ttuhscep.edu',
        },
      ]),
    ],
  },

  // ── 6. USA — El Paso Community College (Wave 36B) ───────────────────────────
  {
    id: 'el-paso-community-college-applytexas-and-f1-f3-admissions',
    collegeSlug: 'el-paso-community-college',
    university: 'El Paso Community College',
    name: 'ApplyTexas Enrollment Checklist & F-1/F-3 International Admissions',
    region: 'usa',
    officialUrl: epccCheck,
    scope:
      'EPCC ApplyTexas enrollment checklist (FAFSA 010387, transcripts/GED, meningitis <22, placement) and F-1 / F-3 Border Commuter international SEVIS I-20 requirements.',
    intake: 'Fall, Spring & Summer',
    reviewed: reviewedWave37a,
    rules: [
      ...from(epccCheck, [
        {
          id: 'epcc-applytexas-and-enrollment-steps',
          kind: 'prepare',
          title: 'Complete ApplyTexas, transcripts, meningitis proof (<22), and placement',
          detail:
            'Domestic applicants submit ApplyTexas (FAFSA school code 010387), send official high school, GED, or college transcripts, provide Texas bacterial meningitis vaccination proof if under age 22, complete reading/writing/math placement testing, meet an advisor, and attend New Student Orientation.',
          action: 'Follow the EPCC Enrollment Checklist step by step on epcc.edu',
        },
      ]),
      ...from(epccIntl, [
        {
          id: 'epcc-f1-f3-sevis-naces-and-toefl',
          kind: 'prepare',
          title: 'Prepare USD 25 fee, NACES credential evaluation, and TOEFL 45 iBT / EPCC ELP',
          detail:
            'International applicants seeking an F-1 or F-3 Border Commuter SEVIS I-20 submit the EPCC Admissions Application, valid passport, USD 25 admission fee, official transcripts (NACES translation for non-English/non-Spanish high school records and NACES course-by-course evaluation for foreign college records), Financial Responsibility Statement (full-time F-1), and English proof (TOEFL 45 iBT / 450 PBT / 133 CBT or EPCC English Language Program).',
          action: 'Confirm current F-1 or F-3 deadlines and NACES agency requirements on epcc.edu',
        },
      ]),
    ],
  },

  // ── 7. Europe — University of Stuttgart (Wave 36B) ──────────────────────────
  {
    id: 'university-of-stuttgart-campus-portal-and-masters-admissions',
    collegeSlug: 'university-of-stuttgart',
    university: 'University of Stuttgart',
    name: 'C@MPUS Online Application & Master’s Programmes',
    region: 'europe',
    officialUrl: stuttgartOnline,
    scope:
      'University of Stuttgart all-online C@MPUS application workflow for all nationalities and German-, English-, and French-taught Master’s degree tracks.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave37a,
    rules: [
      ...from(stuttgartOnline, [
        {
          id: 'stuttgart-campus-online-workflow',
          kind: 'prepare',
          title: 'Apply entirely online via C@MPUS and arrange electronic health insurance proof',
          detail:
            'All prospective students apply online through the C@MPUS campus-management portal regardless of nationality or study programme: create a C@MPUS basis account, upload PDF documents, accept the study place, pay required fees/charges, and ensure electronic health insurance notification is received to complete enrollment.',
          action: 'Create your C@MPUS account and review PDF upload specifications on uni-stuttgart.de',
        },
      ]),
      ...from(stuttgartMasters, [
        {
          id: 'stuttgart-masters-language-tracks',
          kind: 'confirm',
          title: 'Check language of instruction and intake semester for your M.Sc. track',
          detail:
            'Master’s programmes span German-, English-, and French-taught tracks—including English-taught M.Sc. options in Air Quality Control (WASTE), Chemical Sciences, Computational Linguistics, COMMAS, Computer Science, and Electrical Engineering.',
          action: 'Verify programme-specific entry criteria and deadlines on uni-stuttgart.de',
        },
      ]),
    ],
  },

  // ── 8. Europe — University of Hohenheim (Wave 36B) ──────────────────────────
  {
    id: 'university-of-hohenheim-hohcampus-and-deadlines',
    collegeSlug: 'university-of-hohenheim',
    university: 'University of Hohenheim',
    name: 'HohCampus Portal & Winter 2027/28 Application Deadlines',
    region: 'europe',
    officialUrl: hohenheimApply,
    scope:
      'University of Hohenheim HohCampus portal application workflow and Winter 2027/28 non-EU/EU Master’s and Bachelor’s deadlines.',
    intake: 'Winter 2027/28 & Summer 2027',
    reviewed: reviewedWave37a,
    rules: [
      ...from(hohenheimApply, [
        {
          id: 'hohenheim-hohcampus-application',
          kind: 'prepare',
          title: 'Submit qualifying entrance credentials online via HohCampus',
          detail:
            'Applicants holding a German university entrance qualification (Abitur), EU foreign entrance qualification, or qualifying prior degree submit and track Bachelor’s and Master’s applications online through the HohCampus portal.',
          action: 'Verify your degree qualification and document list in HohCampus on uni-hohenheim.de',
        },
      ]),
      ...from(hohenheimDeadlines, [
        {
          id: 'hohenheim-winter-2027-28-deadlines',
          kind: 'confirm',
          title: 'Meet Jan 15 / Mar 15 (non-EU M.Sc.) or Jul 15 (Winter B.Sc.) cutoffs',
          detail:
            'Winter 2027/28 non-EU applications open from November 16, 2026: Environmental Science – Soil, Water and Biodiversity M.Sc. closes January 15 for non-EU/EEA (April 15 for EU/EEA); designated international M.Sc. programmes (Agricultural Sciences majors, Crop Sciences, Environmental Protection & Agricultural Food Production, Landscape Ecology, Organic Agriculture & Food Systems, Earth & Climate System Science) close March 15 for non-EU/EEA; most Winter Bachelor’s tracks close July 15 (or September 30 for Agricultural Biology/Sciences/Biobased Products).',
          action: 'Confirm your exact programme intake cutoff on dein-studium.uni-hohenheim.de',
        },
      ]),
    ],
  },

  // ── 9. Europe — HFT Stuttgart (Wave 36B) ────────────────────────────────────
  {
    id: 'hft-stuttgart-hochschulstart-and-international-admissions',
    collegeSlug: 'hft-stuttgart',
    university: 'Stuttgart University of Applied Sciences (HFT Stuttgart)',
    name: 'Hochschulstart.de, HFT Campus Portal & International Admissions',
    region: 'europe',
    officialUrl: hftApply,
    scope:
      'HFT Stuttgart Bachelor’s/Master’s application via Hochschulstart.de and HFT portal (up to 3 parallel applications; Summer 2027 Nov 4–Jan 15) plus Studienkolleg Konstanz recognition, language tests, and EUR 1,500 non-EU tuition.',
    intake: 'Summer 2027 & Winter',
    reviewed: reviewedWave37a,
    rules: [
      ...from(hftApply, [
        {
          id: 'hft-hochschulstart-and-parallel-limit',
          kind: 'confirm',
          title: 'Register at Hochschulstart.de and apply via HFT portal (up to 3 choices)',
          detail:
            'Bachelor’s places are allocated centrally by registering at Hochschulstart.de and applying through the HFT Stuttgart campus portal (up to three parallel Bachelor’s or Master’s applications; Summer semester 2027 Bachelor’s and German-language Master’s window runs November 4 to January 15).',
          action: 'Complete Hochschulstart.de registration and submit via HFT’s portal before the semester cutoff',
        },
      ]),
      ...from(hftAbroad, [
        {
          id: 'hft-konstanz-recognition-language-and-fee',
          kind: 'prepare',
          title: 'Obtain Studienkolleg Konstanz recognition, language proof, and budget EUR 1,500',
          detail:
            'International applicants with foreign credentials obtain certificate recognition via Studienkolleg Konstanz (exempt for designated English-language Master’s programmes), prove German (DSH-2/DSH-3, TestDaF average 4.0, or DSD II) or programme-specific English proficiency, and note EUR 1,500 tuition for non-EU international students.',
          action: 'Confirm Konstanz recognition timing, exemptions, and current semester fees on hft-stuttgart.com',
        },
      ]),
    ],
  },

  // ── 10. East & SE Asia — Kumamoto University (Wave 36B) ─────────────────────
  {
    id: 'kumamoto-university-gsst-and-gsscs-graduate-admissions',
    collegeSlug: 'kumamoto-university',
    university: 'Kumamoto University',
    name: 'GSST & GSSCS Graduate Admissions Pathways',
    region: 'east-southeast-asia',
    officialUrl: kumamotoGsst,
    scope:
      'Kumamoto University Graduate School of Science and Technology (GSST — 5 Master’s & 2 Doctoral departments plus GJEC) and Graduate School of Social and Cultural Sciences (GSSCS — overseas & working-professional pathways).',
    intake: 'April & October',
    reviewed: reviewedWave37a,
    rules: [
      ...from(kumamotoGsst, [
        {
          id: 'kumamoto-gsst-departments-and-gjec',
          kind: 'confirm',
          title: 'Match your research area across GSST’s 5 Master’s and 2 Doctoral departments',
          detail:
            'The Graduate School of Science and Technology (GSST) administers five Master’s departments (Science; Civil and Environmental Engineering and Architecture; Mechanical and Mathematical Engineering; Computer Science and Electrical Engineering; Materials Science and Applied Chemistry) and two Doctoral departments alongside the Global Joint Education Center (GJEC).',
          action: 'Review active GSST application guidelines and supervisor contact steps on ewww.kumamoto-u.ac.jp',
        },
      ]),
      ...from(kumamotoGsscs, [
        {
          id: 'kumamoto-gsscs-overseas-pathways',
          kind: 'confirm',
          title: 'Check GSSCS Master’s and Doctoral tracks open to overseas applicants',
          detail:
            'The Graduate School of Social and Cultural Sciences (GSSCS) opens its Master’s (five divisions including the Joint Degree Program in Conflict Resolution with University of Massachusetts Boston) and Doctoral programmes to working professionals and overseas students.',
          action: 'Confirm current GSSCS entrance examination dates and language rules on ewww.kumamoto-u.ac.jp',
        },
      ]),
    ],
  },

  // ── 11. East & SE Asia — Prefectural University of Kumamoto (Wave 36B) ──────
  {
    id: 'prefectural-university-of-kumamoto-international-admissions',
    collegeSlug: 'prefectural-university-of-kumamoto',
    university: 'Prefectural University of Kumamoto',
    name: 'International Undergraduate (EJU) & Graduate Admissions',
    region: 'east-southeast-asia',
    officialUrl: pukUg,
    scope:
      'PUK privately funded international undergraduate route (non-Japanese citizenship, 12 yrs schooling, EJU, early Jan app / early Feb exam) and graduate Fall/Spring admission cycles.',
    intake: 'April (Fall & Spring Exam Windows)',
    reviewed: reviewedWave37a,
    rules: [
      ...from(pukUg, [
        {
          id: 'puk-ug-eju-and-schedule',
          kind: 'prepare',
          title: 'Hold 12 years of schooling outside Japan, EJU scores, and apply early January',
          detail:
            'Privately funded international undergraduate applicants must hold non-Japanese citizenship, complete 12 years of education outside Japan (or MEXT equivalent), and submit sufficient EJU scores; applications are submitted in early January, faculty entrance exams and interviews run in early February, results release mid-February, and April enrollment follows.',
          action: 'Confirm EJU subject requirements and application packet dates on pu-kumamoto.ac.jp',
        },
      ]),
      ...from(pukGrad, [
        {
          id: 'puk-graduate-fall-and-spring-windows',
          kind: 'confirm',
          title: 'Verify bachelor’s/master’s eligibility and Fall or Spring graduate exam dates',
          detail:
            'Master’s applicants require a bachelor’s degree (or 16 years of schooling outside Japan) and doctoral applicants a master’s degree; all three graduate schools hold Fall admissions (applications mid-July or late August; exams late August or late September) and Spring admissions (applications early January; exams early February) for April Master’s enrollment.',
          action: 'Check the current graduate school application booklet directly on pu-kumamoto.ac.jp',
        },
      ]),
    ],
  },

  // ── 12. East & SE Asia — Sojo University (Wave 36B) ─────────────────────────
  {
    id: 'sojo-university-international-and-graduate-admissions',
    collegeSlug: 'sojo-university',
    university: 'Sojo University',
    name: 'Sojo International Center & Graduate School Admissions',
    region: 'east-southeast-asia',
    officialUrl: sojoAdm,
    scope:
      'Sojo University Graduate Schools of Engineering, Art, and Pharmaceutical Sciences entrance guidelines via Sojo International Center and international student support.',
    intake: 'Annual Graduate & Exchange Intakes',
    reviewed: reviewedWave37a,
    rules: [
      ...from(sojoAdm, [
        {
          id: 'sojo-graduate-schools-contact',
          kind: 'prepare',
          title: 'Request entrance guidelines from Sojo International Center for your graduate school',
          detail:
            'Prospective Master’s and Doctoral applicants contact the Sojo International Center (kokusai@ofc.sojo-u.ac.jp; 4-22-1 Ikeda, Nishi-ku, Kumamoto City) for entrance examination guidelines across the Graduate School of Engineering (nine Master’s/Doctoral divisions), Graduate School of Art (Fine Arts, Design, and Art), and Graduate School of Pharmaceutical Sciences (Doctoral division).',
          action: 'Contact Sojo International Center for active entrance examination booklets on sojo-u.ac.jp',
        },
      ]),
      ...from(sojoIntl, [
        {
          id: 'sojo-international-residence-and-campus-support',
          kind: 'confirm',
          title: 'Verify residence procedures, tuition schedules, and scholarship rules before applying',
          detail:
            'Sojo International Center supports international degree-seeking and exchange students with residence procedures, housing compliance, and campus integration.',
          action: 'Confirm current admission dates, tuition schedules, and scholarship criteria on sojo-u.ac.jp',
        },
      ]),
    ],
  },

  // ── 13. India — Periyar University, Salem (Wave 36B) ────────────────────────
  {
    id: 'periyar-university-salem-university-department-admissions',
    collegeSlug: 'periyar-university-salem',
    university: 'Periyar University',
    name: 'University Departments & Dharmapuri PG Centre Admissions',
    region: 'india',
    officialUrl: periyarPros,
    scope:
      'Periyar University annual Admission Process and Guidelines / Prospectus for University Departments (UG, integrated PG, PG, M.Phil., Ph.D.) and Dharmapuri PG & Research Studies Centre.',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave37a,
    rules: [
      ...from(periyarPros, [
        {
          id: 'periyar-prospectus-and-refund-policy',
          kind: 'confirm',
          title: 'Follow the annual Periyar University Admission Process and Prospectus',
          detail:
            'Candidates applying to Periyar University’s University Departments (UG/PG) or the Periyar University Centre for Post Graduate and Research Studies, Dharmapuri follow the annual Admission Process and Guidelines, Prospectus, and fee refund policy published on periyaruniversity.ac.in.',
          action: 'Download the active cycle Prospectus and fee refund circular from periyaruniversity.ac.in',
        },
      ]),
      ...from(periyarProg, [
        {
          id: 'periyar-programmes-offered-check',
          kind: 'confirm',
          title: 'Confirm degree level across B.Voc., 5-year integrated PG, PG, and Ph.D. tracks',
          detail:
            'University Departments offer B.Voc. (Food Science & Nutrition; Textiles & Apparel Design), part-time B.Ed., five-year integrated PG (M.Sc. Environmental Science; M.A. Journalism & Mass Communication), M.A., M.Sc., M.Com., M.B.A., M.C.A., M.Ed., M.Tech. Energy Technology, M.Phil., Ph.D., D.Litt., and D.Sc. programmes.',
          action: 'Verify departmental eligibility criteria for your chosen programme on periyaruniversity.ac.in',
        },
      ]),
    ],
  },

  // ── 14. India — GCE Salem (Wave 36B) ────────────────────────────────────────
  {
    id: 'gce-salem-be-and-me-engineering-admissions',
    collegeSlug: 'gce-salem',
    university: 'Government College of Engineering, Salem',
    name: 'AICTE-Approved B.E. & M.E. Engineering Admissions',
    region: 'india',
    officialUrl: gceCourses,
    scope:
      'GCE Salem seven 4-year B.E. intakes (incl. CSE AI & ML launched 2025) and six 2-year M.E. specializations (18 seats each) under AICTE approval.',
    intake: 'Annual Tamil Nadu Engineering Cycle',
    reviewed: reviewedWave37a,
    rules: [
      ...from(gceCourses, [
        {
          id: 'gce-salem-seven-be-intakes',
          kind: 'confirm',
          title: 'Check seven AICTE-approved 4-year B.E. branches and sanctioned seat counts',
          detail:
            'GCE Salem offers seven AICTE-approved 4-year B.E. programmes: Civil (120 seats), Mechanical (120), EEE (60), Metallurgical (60), ECE (60), CSE (60), and CSE AI & ML (60, launched 2025).',
          action: 'Confirm active Directorate of Technical Education (DoTE) Tamil Nadu counselling rules on gcesalem.edu.in',
        },
        {
          id: 'gce-salem-six-me-intakes',
          kind: 'confirm',
          title: 'Check six AICTE-approved 2-year M.E. specializations (18 seats each)',
          detail:
            'Six AICTE-approved two-year M.E. programmes admit 18 students per specialization across Structural Engineering, CAD, Thermal Engineering, PED, Welding Technology, and Communication Systems.',
          action: 'Verify current PG engineering entrance and counselling notices on gcesalem.edu.in',
        },
      ]),
    ],
  },

  // ── 15. India — Sona College of Technology (Wave 36B) ───────────────────────
  {
    id: 'sona-college-of-technology-ug-pg-and-phd-admissions',
    collegeSlug: 'sona-college-of-technology',
    university: 'Sona College of Technology',
    name: 'B.E./B.Tech., M.E./MBA/MCA & Anna University CFR Ph.D. Admissions',
    region: 'india',
    officialUrl: sonaIntro,
    scope:
      'Sona College of Technology 2026–2027 UG regular/lateral (18 branches) and PG (M.E./M.Tech., MBA 180, MCA 90) provisional selection rules plus twice-yearly Anna University CFR Ph.D./M.S. cycles.',
    intake: 'Annual UG/PG & Jan/Jul Ph.D. Cycles',
    reviewed: reviewedWave37a,
    rules: [
      ...from(sonaIntro, [
        {
          id: 'sona-ug-pg-seat-matrix-and-confirmation',
          kind: 'confirm',
          title: 'Verify UG (18 branches) and PG (MBA 180 / MCA 90) seats and Anna Univ./DoTE approval',
          detail:
            'Four-year B.E./B.Tech. regular and three-year lateral entry seats span 18 branches (including CSE 180 regular seats, Mechanical 150, ECE 150, EEE 120, IT 120, and AI & Data Science 120) alongside postgraduate M.E./M.Tech., MBA (180), and MCA (90). Institutional selections are provisional subject to confirmation from Anna University and DoTE, Chennai.',
          action: 'Confirm current counselling codes, seat matrix, and Anna University eligibility on sonatech.ac.in',
        },
      ]),
      ...from(sonaRes, [
        {
          id: 'sona-phd-ms-research-cycles',
          kind: 'prepare',
          title: 'Apply in January or July Ph.D./M.S. (By Research) sessions via Anna University CFR',
          detail:
            'Admission to Ph.D. and M.S. (By Research) programmes across 10 recognised institutional research departments is conducted twice yearly (January and July sessions) by the Centre for Research, Anna University, Chennai.',
          action: 'Check the active Anna University CFR research notification and recognised department list on sonatech.ac.in',
        },
      ]),
    ],
  },

  // ── 16. India — NIT Durgapur (Wave 36B) ─────────────────────────────────────
  {
    id: 'nit-durgapur-ug-pg-phd-and-iccr-admissions',
    collegeSlug: 'nit-durgapur',
    university: 'National Institute of Technology Durgapur',
    name: 'UG, M.Tech./M.Sc./MBA/MSW, Ph.D. & MEA/ICCR Admissions',
    region: 'india',
    officialUrl: nitdgpAdm,
    scope:
      'NIT Durgapur Admission 2026 notices covering UG reporting, M.Tech., M.Sc. (incl. DBT Life Sciences), MBA, MSW, Odd/Even Ph.D. (incl. Visvesvaraya Phase-II), and MEA/ICCR foreign student nominations.',
    intake: 'Odd & Even Semester Cycles',
    reviewed: reviewedWave37a,
    rules: [
      ...from(nitdgpAdm, [
        {
          id: 'nit-durgapur-ug-and-pg-phd-portal',
          kind: 'confirm',
          title: 'Check Admission 2026 notices for UG reporting, PG tracks, and Ph.D. cycles',
          detail:
            'The NIT Durgapur Admission 2026 portal publishes undergraduate admission and reporting schedules alongside M.Tech. (including sponsored and self-sponsored tracks), M.Sc. (including DBT-sponsored M.Sc. Life Sciences), two-year M.B.A., M.S.W., and Odd/Even Semester Ph.D. cycles (including Visvesvaraya PhD Scheme Phase-II and TCS Research Scholar tracks) with admission test and viva voce schedules.',
          action: 'Verify the active national exam, counselling circular, or departmental Ph.D. notice on nitdgp.ac.in',
        },
      ]),
      ...from(nitdgpAbout, [
        {
          id: 'nit-durgapur-foreign-nomination-seats',
          kind: 'confirm',
          title: 'Note designated foreign student seats via MEA and ICCR nominations',
          detail:
            'Beyond standard domestic intake (annual undergraduate intake exceeding 1,000 students), NIT Durgapur reserves designated seats for foreign students nominated through the Ministry of External Affairs and the Indian Council for Cultural Relations (ICCR), Government of India.',
          action: 'Confirm active international nomination procedures directly on nitdgp.ac.in',
        },
      ]),
    ],
  },

  // ── 17. India — Durgapur Government College (Wave 36B) ──────────────────────
  {
    id: 'durgapur-government-college-ug-pg-and-phd-admissions',
    collegeSlug: 'durgapur-government-college',
    university: 'Durgapur Government College',
    name: 'De-Centralized UG Admission Portal & KNU PG/Ph.D. Routes',
    region: 'india',
    officialUrl: dgcAdm,
    scope:
      'Durgapur Government College 2026–2027 De-Centralized Admission Portal for 27 UG programmes plus Kazi Nazrul University affiliated PG (3 subjects) and Ph.D. (Chemistry, Geology, Conservation Biology) tracks.',
    intake: 'Annual 2026–2027 Academic Cycle',
    reviewed: reviewedWave37a,
    rules: [
      ...from(dgcAdm, [
        {
          id: 'dgc-decentralized-ug-portal',
          kind: 'confirm',
          title: 'Apply through the 2026–2027 De-Centralized Admission Portal under WB & KNU norms',
          detail:
            'Undergraduate admissions and published fee schedules operate through the De-Centralized Admission Portal 2026–2027 on durgapurgovtcollege.ac.in under West Bengal Department of Higher Education and Kazi Nazrul University norms.',
          action: 'Check the active admission schedule and fee circular on durgapurgovtcollege.ac.in',
        },
      ]),
      ...from(dgcAbout, [
        {
          id: 'dgc-pg-and-phd-knu-affiliation',
          kind: 'confirm',
          title: 'Verify PG (Chemistry, Applied Geology, Conservation Biology) and Ph.D. tracks',
          detail:
            'Affiliated with Kazi Nazrul University, Asansol, Durgapur Government College offers 27 UG programmes across arts, science, and commerce, three PG programmes (Chemistry, Applied Geology, Conservation Biology), and Ph.D. programmes in Chemistry, Geology, and Conservation Biology.',
          action: 'Confirm Kazi Nazrul University PG/Ph.D. intake notices on durgapurgovtcollege.ac.in',
        },
      ]),
    ],
  },

  // ── 18. India — Dr. B. C. Roy Engineering College, Durgapur (Wave 36B) ──────
  {
    id: 'bcrec-durgapur-btech-mtech-and-mba-admissions',
    collegeSlug: 'dr-bc-roy-engineering-college-durgapur',
    university: 'Dr. B. C. Roy Engineering College, Durgapur',
    name: 'Autonomous B.Tech./M.Tech. & MAKAUT MBA Admissions',
    region: 'india',
    officialUrl: bcrecCse,
    scope:
      'BCREC Durgapur autonomous NBA-accredited B.Tech. CSE (240 seats) / M.Tech. CSE (18 seats) and AICTE/NAAC/MAKAUT two-year MBA (90 seats) & MBA Hospital Management intakes.',
    intake: 'Annual West Bengal Academic Cycle',
    reviewed: reviewedWave37a,
    rules: [
      ...from(bcrecCse, [
        {
          id: 'bcrec-autonomous-btech-mtech-cse',
          kind: 'confirm',
          title: 'Confirm autonomous 4-year B.Tech. (CSE 240 seats, NBA) and M.Tech. (18 seats)',
          detail:
            'BCREC Durgapur operates autonomous four-year B.Tech. programmes including NBA-accredited Computer Science & Engineering (240 annual UG intake) alongside 18 M.Tech. CSE seats.',
          action: 'Verify current West Bengal engineering counselling schedules and seat matrix on bcrec.ac.in',
        },
      ]),
      ...from(bcrecFms, [
        {
          id: 'bcrec-fms-mba-tracks',
          kind: 'confirm',
          title: 'Check AICTE/NAAC/MAKAUT two-year MBA (90 seats) and MBA Hospital Management',
          detail:
            'The AICTE-approved, NAAC-accredited, MAKAUT-affiliated Faculty of Management Studies offers a two-year dual-specialization MBA (current intake 90 seats) and MBA in Hospital Management.',
          action: 'Confirm active management entrance criteria and fee notices on bcrec.ac.in',
        },
      ]),
    ],
  },

  // ── 19. UK & Ireland — Bangor University (Peer Uncovered) ───────────────────
  {
    id: 'bangor-university-international-ug-pg-and-phd-admissions',
    collegeSlug: 'bangor-university',
    university: 'Bangor University',
    name: 'International Undergraduate, Postgraduate & Research Admissions',
    region: 'uk-ireland',
    officialUrl: bangorIntlApply,
    scope:
      'Bangor University international direct Online Application Portal or UCAS (up to 5 UK choices), recommended submission deadlines (end Jun / end Oct / end Feb), PhD supervisor matching, and entry/English routes.',
    intake: 'September, January & May',
    reviewed: reviewedWave37a,
    rules: [
      ...from(bangorIntlApply, [
        {
          id: 'bangor-portal-ucas-and-recommended-dates',
          kind: 'confirm',
          title: 'Apply via Online Application Portal or UCAS (target end Jun / Oct / Feb)',
          detail:
            'International undergraduates apply either directly through Bangor’s Online Application Portal or via UCAS (up to five UK course choices); postgraduate taught and research applicants use the Online Application Portal (designated Executive Education MBAs and SUTROFOR/SUFONAMA follow separate course links). Bangor recommends submitting by end of June (September intake), end of October (January intake), or end of February (May intake); PhD/MPhil applicants first identify an academic supervisor before developing a research proposal.',
          action: 'Submit via Bangor’s Online Application Portal or UCAS and confirm any professional course closing date on bangor.ac.uk',
        },
      ]),
      ...from(bangorIntlEntry, [
        {
          id: 'bangor-country-entry-buelts-and-buic',
          kind: 'prepare',
          title: 'Verify country qualification rules, BUELTS / pre-sessional English, or BUIC pathway',
          detail:
            'Applicants verify country-specific academic standards and course English requirements, with Bangor also offering pre-sessional English courses, the BU English Language Test (BUELTS), and pathway courses delivered by Bangor University International College (BUIC) in partnership with Oxford International Education Group (OIEG).',
          action: 'Check your country qualification page and English requirement directly on bangor.ac.uk',
        },
      ]),
    ],
  },

  // ── 20. UK & Ireland — University of Limerick (Peer Uncovered) ──────────────
  {
    id: 'university-of-limerick-postgraduate-eu-and-non-eu-admissions',
    collegeSlug: 'university-of-limerick',
    university: 'University of Limerick',
    name: 'Postgraduate Taught EU & Non-EU Admissions (2026–2027)',
    region: 'uk-ireland',
    officialUrl: ulPgApply,
    scope:
      'University of Limerick postgraduate closing dates published on ul.ie (active Spring 2027 EU deadline 5 Jan 2027; last published Autumn 2026 schedule 13 Aug EU / 1 Jul non-EU visa-required) and international degree/transcript standards.',
    intake: 'Spring 2027 & Autumn',
    reviewed: reviewedWave37a,
    validThrough: '2027-01-05',
    rules: [
      ...from(ulPgApply, [
        {
          id: 'ul-pg-eu-and-non-eu-closing-dates',
          kind: 'confirm',
          title: 'Meet Spring 2027 (5 Jan 2027 EU) and strict non-EU Autumn closing dates',
          detail:
            'UL publishes a Spring 2027 closing date of 5 January 2027 for EU applicants, alongside its published Autumn 2026 schedule (13 August for EU applicants; 1 July for non-EU visa-required applicants, after which late applications are not considered — check ul.ie for Autumn 2027 updates as programmes may close earlier when full).',
          action: 'Check visa-required status on irishimmigration.ie and confirm any earlier programme deadline on ul.ie',
        },
      ]),
      ...from(ulPgIntlEntry, [
        {
          id: 'ul-pg-international-transcripts-and-english',
          kind: 'prepare',
          title: 'Submit country-specific degree credentials, full semester marksheets, and English proof',
          detail:
            'International postgraduate applicants must meet country-specific Bachelor’s standards (for example, India requires a four-year Bachelor’s or three-year honours Bachelor’s with first-division grades typically 55–70% and full semester-by-semester transcripts — a standalone consolidated marksheet is not sufficient) alongside acceptable English qualifications and any course-specific CV, references, or portfolio.',
          action: 'Verify your country entry standard and English test list directly on ul.ie',
        },
      ]),
    ],
  },

  // ── 21. Canada — Thompson Rivers University (Peer Uncovered) ────────────────
  {
    id: 'thompson-rivers-university-international-admissions',
    collegeSlug: 'thompson-rivers-university',
    university: 'Thompson Rivers University',
    name: 'International Undergraduate & Graduate Admissions (EducationPlannerBC)',
    region: 'canada',
    officialUrl: truIntlAdm,
    scope:
      'Thompson Rivers University international online application via EducationPlannerBC (CAD 100 non-refundable fee) and direct-entry / EAP English requirements (including Duolingo Master’s exclusion).',
    intake: 'Fall (Sep), Winter (Jan) & Summer (May)',
    reviewed: reviewedWave37a,
    rules: [
      ...from(truIntlAdm, [
        {
          id: 'tru-educationplannerbc-and-fee',
          kind: 'prepare',
          title: 'Apply online via EducationPlannerBC with CAD 100 non-refundable fee',
          detail:
            'International students apply online through an EducationPlannerBC account (high-volume programmes may close early based on capacity; early application is recommended) and pay the non-refundable CAD 100 international application fee by credit card.',
          action: 'Create an EducationPlannerBC account and check programme capacity on tru.ca',
        },
      ]),
      ...from(truEnglish, [
        {
          id: 'tru-english-thresholds-and-duolingo-masters-rule',
          kind: 'confirm',
          title: 'Meet English direct-entry scores (note Duolingo is not accepted for Master’s)',
          detail:
            'Standard direct-entry thresholds include IELTS 6.5+ (no band below 6.0), TOEFL iBT 88+ (no section below 20; TOEFL 2026: 4.5, no section below 4.0), PTE 58+ (no band below 55), or Duolingo 125+ (no sub-score below 115) for eligible undergraduate tracks, while select programmes require higher scores (such as IELTS 7.0+ or TOEFL iBT 94+ / PTE 68+). TRU states it does not accept Duolingo as proof of English proficiency for Master’s programmes; applicants without scores write the TRU English Placement Test (EPT) one week before classes.',
          action: 'Select your exact TRU programme on tru.ca to confirm direct-entry English scores or exemptions',
        },
      ]),
    ],
  },

  // ── 22. Australia & NZ — Southern Institute of Technology (Peer Uncovered) ──
  {
    id: 'southern-institute-of-technology-international-and-domestic-admissions',
    collegeSlug: 'southern-institute-of-technology',
    university: 'Southern Institute of Technology',
    name: 'International Step-by-Step & Domestic Online Enrolment',
    region: 'australia-nz',
    officialUrl: sitIntlApply,
    scope:
      'SIT step-by-step international application workflow (Steps 1–7 plus Arrival: verified docs, Nursing IELTS 6.5 all bands / OET C+ one sitting within 2 yrs, Offer of Place, AIP tuition payment) and 4-step domestic online enrolment (NSN & JP-verified ID).',
    intake: 'Multiple Annual Programme Intakes',
    reviewed: reviewedWave37a,
    rules: [
      ...from(sitIntlApply, [
        {
          id: 'sit-international-step-by-step-and-nursing-english',
          kind: 'prepare',
          title: 'Submit verified documents by email and pay fees only after visa Approval in Principle',
          detail:
            'International applicants submit the International Student Application form by email with passport/birth certificate, English test results, and translated transcripts verified by an education agency, Justice of the Peace, or Notary Public; Nursing requires IELTS Academic 6.5 with no band below 6.5 or OET C+ in all sections in one sitting within two years (HPCA 2003 / Nursing Council 2024 standards). Successful applicants receive an Offer of Place and pay tuition once the NZ student visa is Approved in Principle.',
          action: 'Check your course entry criteria and document verification rules on sit.ac.nz',
        },
      ]),
      ...from(sitDomApply, [
        {
          id: 'sit-domestic-nsn-and-jp-verified-id',
          kind: 'prepare',
          title: 'Enrol online with National Student Number (NSN) and JP-verified ID (domestic)',
          detail:
            'New Zealand citizens and residents follow SIT’s 4-step domestic enrolment online (or via printable PDF form) providing a National Student Number (NSN), valid ID verified by a Justice of the Peace, academic history, emergency contacts, and any programme interview.',
          action: 'Confirm Zero Fees Scheme eligibility and course start dates on sit.ac.nz',
        },
      ]),
    ],
  },

  // ── 23. Middle East — Curtin University Dubai (Peer Uncovered) ──────────────
  {
    id: 'curtin-university-dubai-six-step-admissions',
    collegeSlug: 'curtin-university-dubai',
    university: 'Curtin University Dubai',
    name: 'Six-Step Foundation, Undergraduate, Postgraduate & PhD Application',
    region: 'middle-east',
    officialUrl: curtinDubaiApply,
    scope:
      'Curtin University Dubai 6-step application workflow covering online/downloadable form, transcripts, certified IELTS/TOEFL copies, passport photos, passport/visa copy, and offer acceptance.',
    intake: 'Trimester Intakes',
    reviewed: reviewedWave37a,
    rules: [
      ...from(curtinDubaiApply, [
        {
          id: 'curtin-dubai-six-step-dossier',
          kind: 'prepare',
          title: 'Complete the 6-step application form, transcripts, English proof, and passport pack',
          detail:
            'Applicants submit either the online application form or the downloadable application form together with all completed qualification transcripts, certified copies of English test scores (IELTS or TOEFL) where applicable, two passport-size photographs, and a passport copy including visa page. Candidates meeting minimum entry criteria receive an offer letter and acceptance pack from the Curtin Dubai Office of Admissions.',
          action: 'Confirm your programme’s academic and English entry standards directly on curtindubai.ac.ae',
        },
      ]),
    ],
  },

  // ── 24. Russia & CIS — Russian-Armenian University (Peer Uncovered) ─────────
  {
    id: 'russian-armenian-university-exchange-and-postgraduate-admissions',
    collegeSlug: 'russian-armenian-university',
    university: 'Russian-Armenian University',
    name: 'Incoming Exchange & Postgraduate / Doctoral School Admissions',
    region: 'russia',
    officialUrl: rauFaq,
    scope:
      'Russian-Armenian University (Yerevan) incoming mobility deadlines (Jun 30 Autumn / Nov 30 Spring) and Postgraduate & Doctoral School admissions (Russian Federation & Armenian Ministry licensed tracks).',
    intake: 'Autumn (Sep 1) & Spring (Feb 6)',
    reviewed: reviewedWave37a,
    rules: [
      ...from(rauFaq, [
        {
          id: 'rau-exchange-deadlines-and-documents',
          kind: 'confirm',
          title: 'Meet Jun 30 (Autumn) or Nov 30 (Spring) mobility deadlines with nomination dossier',
          detail:
            'Incoming exchange students apply through their home university’s international cooperation office by June 30 for Autumn (September 1 – December 30) or November 30 for Spring (February 6 – May 31), providing transcripts, a completed Learning Agreement, home-university nomination/recommendation letter, online application form, and English/Russian proficiency proof where required.',
          action: 'Coordinate nomination with your home international office and check sector-specific admission dates on rau.am',
        },
      ]),
      ...from(rauGrad, [
        {
          id: 'rau-postgraduate-and-doctoral-submission',
          kind: 'prepare',
          title: 'Submit Postgraduate and Doctoral School applications in Yerevan',
          detail:
            'Operating under Ministry of Education of the Russian Federation and Ministry of Education and Science of the Republic of Armenia licensing, RAU’s Postgraduate Studies and Doctoral School accept applications with required documents at 123 Hovsep Emin Street, Yerevan 0051; graduates completing state final certification can earn a Russian Federation State Standard "Researcher. Teacher-Researcher." diploma.',
          action: 'Confirm active Armenian/Russian sector postgraduate exam schedules directly on admission.rau.am',
        },
      ]),
    ],
  },
];
