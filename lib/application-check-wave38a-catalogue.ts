// Wave 38A expansion — reviewed programme eligibility profiles for all 18 Wave 37B institutions
// plus 6 previously uncovered peer institutions across the remaining 5 destinations
// (Loughborough University & Technological University Dublin [UK & Ireland], Bishop's University [Canada],
// Eastern Institute of Technology [Australia & NZ], Sohar University [Middle East],
// and Astana Medical University [Russia & CIS]) for full 9/9 destination parity
// (24 net-new routes: 670 -> 694 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page
// verified on 2026-12-16 in scratch/wave38a-consolidated-provenance.json.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave38a = '2026-12-16';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 37B (18 institutions — live HTTP 200 official URLs in wave38a-consolidated-provenance.json)
const ualbanyAdm = 'https://www.albany.edu/admissions';
const ualbanyGrad = 'https://www.albany.edu/graduate/admissions';
const ualbanyIntl = 'https://www.albany.edu/international-admissions';
const acphsAdm = 'https://www.acphs.edu/admissions-aid/';
const acphsPharmd = 'https://www.acphs.edu/programs/doctor-of-pharmacy-pharmd/';
const acphsAccred = 'https://www.acphs.edu/about/accreditation/';
const albanyLawJd = 'https://www.albanylaw.edu/applications-admissions/juris-doctor-jd-program-admissions';
const albanyLawIntl = 'https://www.albanylaw.edu/applications-admissions/international-applicants';
const albanyLawDates = 'https://www.albanylaw.edu/applications-admissions/application-dates-and-deadlines';
const utswMedAdm = 'https://medschool.utsouthwestern.edu/admissions/';
const utswCostAid = 'https://medschool.utsouthwestern.edu/admissions/cost-financial-aid.html';
const untdFreshman = 'https://www.untdallas.edu/admissions/freshman/index.php';
const untdGrad = 'https://www.untdallas.edu/gradschool/index.php';
const dallasApp = 'https://www.dallascollege.edu/admissions/application/';
const dallasIntl = 'https://www.dallascollege.edu/admissions/international/';
const tudBewerbung = 'https://tu-dresden.de/studium/vor-dem-studium/bewerbung?set_language=en';
const tudVoraus = 'https://tu-dresden.de/studium/vor-dem-studium/bewerbung/studienvoraussetzungen?set_language=en';
const tudFristen = 'https://tu-dresden.de/studium/vor-dem-studium/bewerbung/bewerbungsfristen?set_language=en';
const htwdApply = 'https://www.htw-dresden.de/en/studies/before-the-study/application-and-admission';
const htwdProg = 'https://www.htw-dresden.de/en/studies/before-the-study/study-programmes';
const hfmdApply = 'https://www.hfmdd.de/en/study/application';
const hfmdAid = 'https://www.hfmdd.de/en/study/scholarships-financing-studies';
const inhaUg = 'https://eng.inha.ac.kr/eng/3713/subview.do';
const inhaGrad = 'https://eng.inha.ac.kr/eng/3714/subview.do';
const sunyDates = 'https://www.sunykorea.ac.kr/adm/html/sub04/040101.html';
const sunyGrad = 'https://www.sunykorea.ac.kr/adm/html/sub03/030301.html';
const sunyVisa = 'https://www.sunykorea.ac.kr/en/html/sub04/04020202.html';
const gugcAdm = 'https://admissions.ghent.ac.kr/user/index.php';
const gugcProg = 'https://www.ghent.ac.kr/~study_programmes';
const gugcTuition = 'https://www.ghent.ac.kr/~tuition_payment';
const nieAdm = 'https://nie.ac.in/admissions/';
const aiishAdm = 'https://aiishmysore.in/academics/admission';
const aiishCourses = 'https://aiishmysore.in/academics/courses-offered';
const vvceAdm = 'https://vvce.ac.in/admissions/';
const sukAdm = 'https://www.unishivaji.ac.in/admission/Admission-2026-27';
const dypMbbs = 'https://dypatilunikop.org/admission/undergraduate-programmes/mbbs/';
const dypNursing = 'https://dypatilunikop.org/admission/undergraduate-programmes/b-sc-nursing/';
const dypPg = 'https://dypatilunikop.org/admission-2025-26/';
const kitUg = 'https://www.kitcoek.in/admission-undergraduate';
const kitPg = 'https://www.kitcoek.in/admission-postgraduate';

// 6 Peer Destination Institutions (UK & Ireland x2, Canada, Australia & NZ, Middle East, Russia & CIS)
const lboroApply = 'https://www.lboro.ac.uk/study/apply/';
const lboroUgApply = 'https://www.lboro.ac.uk/study/undergraduate/apply/';
const tudublinCao = 'https://www.tudublin.ie/study/undergraduate/cao/';
const tudublinPg = 'https://www.tudublin.ie/study/postgraduate/';
const tudublinIntlFees = 'https://www.tudublin.ie/study/international/fees--registration/fees---funding/';
const bishopsProc = 'https://www.ubishops.ca/admissions/admission-process/';
const bishopsReqs = 'https://www.ubishops.ca/admissions/admission-requirements/';
const bishopsEng = 'https://www.ubishops.ca/admissions/providing-proof-of-english-language-proficiency/';
const eitIntlGuide = 'https://www.eit.ac.nz/campus/international-students/application-guide/';
const eitEnrol = 'https://www.eit.ac.nz/students/futurestudents/enrolment-information/';
const soharUg = 'https://www.su.edu.om/how-to-apply/';
const soharPg = 'https://www.su.edu.om/how-to-apply-pg/';
const amuBach = 'https://amu.edu.kz/en/postupayushchim/abiturientam/';
const amuProg = 'https://amu.edu.kz/en/postupayushchim/abiturientam/obrazovatelnye-programmy/';

export const WAVE38A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. USA — University at Albany, SUNY (Wave 37B) ──────────────────────────
  {
    id: 'university-at-albany-undergraduate-and-graduate-admissions',
    collegeSlug: 'university-at-albany',
    university: 'University at Albany, SUNY',
    name: 'Undergraduate, Dual-Admission, Graduate & International Admissions',
    region: 'usa',
    officialUrl: ualbanyAdm,
    scope:
      'University at Albany (SUNY) first-year, transfer, dual-admission (SUNY Adirondack, BMCC, SUNY FMCC, HVCC), graduate (certificates, master’s, doctoral, non-degree up to 12 credits), and international IELP admissions.',
    intake: 'Fall & Spring',
    reviewed: reviewedWave38a,
    rules: [
      ...from(ualbanyAdm, [
        {
          id: 'ualbany-ug-pathway-and-costs',
          kind: 'confirm',
          title: 'Choose first-year, transfer, visiting, readmission, or dual-admission entry',
          detail:
            'UAlbany Undergraduate Admissions supports first-year, transfer, visiting, readmission, and dual-admission pathways with SUNY Adirondack, BMCC, SUNY FMCC, and HVCC, publishing 2025–2026 New York State Resident Tuition (USD 7,070), Out-of-State Tuition (USD 24,910), and Room, Board & Fees (USD 20,398).',
          action: 'Confirm your undergraduate admission category and active SUNY tuition chart on albany.edu',
        },
      ]),
      ...from(ualbanyGrad, [
        {
          id: 'ualbany-grad-and-nondegree',
          kind: 'prepare',
          title: 'Confirm graduate degree or non-degree (up to 12 credits) application materials',
          detail:
            'UAlbany Graduate Admissions administers graduate certificates, master’s degrees, doctoral degrees, and non-degree study of up to 12 graduate credits across its schools and colleges.',
          action: 'Check department-specific deadlines and prerequisites on albany.edu',
        },
      ]),
      ...from(ualbanyIntl, [
        {
          id: 'ualbany-international-ielp',
          kind: 'confirm',
          title: 'Review international applicant requirements and Intensive English (IELP) options',
          detail:
            'UAlbany’s International Admissions portal serves 1,800+ international students from over 100 countries, offering the Intensive English Language Program (IELP) alongside undergraduate and graduate admission tracks.',
          action: 'Confirm international credential and English documentation on albany.edu',
        },
      ]),
    ],
  },

  // ── 2. USA — Albany College of Pharmacy and Health Sciences (Wave 37B) ──────
  {
    id: 'acphs-pharmd-and-health-sciences-admissions',
    collegeSlug: 'albany-college-of-pharmacy-and-health-sciences',
    university: 'Albany College of Pharmacy and Health Sciences',
    name: 'PharmD (Early Assurance / PharmCAS P1), B.S. & M.S. Admissions',
    region: 'usa',
    officialUrl: acphsAdm,
    scope:
      'Albany College of Pharmacy and Health Sciences (ACPHS) undergraduate B.S., graduate M.S., transfer agreements, and six-year Doctor of Pharmacy (PharmD) Early Assurance and PharmCAS direct P1 entry.',
    intake: 'Fall & Spring',
    reviewed: reviewedWave38a,
    rules: [
      ...from(acphsAdm, [
        {
          id: 'acphs-applicant-track',
          kind: 'confirm',
          title: 'Select Undergraduate, Graduate, Pharmacy, or Transfer Agreement channel',
          detail:
            'ACPHS organizes admissions into Undergraduate Admissions, Graduate Admissions, Pharmacy Admissions, and Transfer Agreements through the Office of Admissions (admissions@acphs.edu).',
          action: 'Select your applicant category and review deadlines on acphs.edu',
        },
      ]),
      ...from(acphsPharmd, [
        {
          id: 'acphs-pharmd-entry-route',
          kind: 'confirm',
          title: 'Verify PharmD entry point: Early Assurance, pre-professional transfer, or PharmCAS P1',
          detail:
            'High school graduates can enter the six-year Doctor of Pharmacy via the Pharmacy Early Assurance Program, college transfer students can enter pre-professional year 1 or 2, and applicants completing prerequisites elsewhere apply directly to the P1 professional year via PharmCAS.',
          action: 'Confirm your PharmD prerequisite checklist and PharmCAS timeline on acphs.edu',
        },
      ]),
      ...from(acphsAccred, [
        {
          id: 'acphs-program-accreditation',
          kind: 'prepare',
          title: 'Verify programme accreditation alignment for professional health degrees',
          detail:
            'ACPHS holds MSCHE institutional accreditation alongside ACPE (PharmD through 2033), NAACLS (Clinical Laboratory Sciences through 2029), CAAHEP (Cytotechnology and Molecular Cytology through 2028), and CEPH (B.S. Public Health through December 31, 2033).',
          action: 'Review programme accreditation disclosures before submitting on acphs.edu',
        },
      ]),
    ],
  },

  // ── 3. USA — Albany Law School (Wave 37B) ───────────────────────────────────
  {
    id: 'albany-law-school-jd-and-graduate-admissions',
    collegeSlug: 'albany-law-school',
    university: 'Albany Law School',
    name: 'Juris Doctor (3-Year, 2-Year, 4-Year & Flex J.D.), LL.M. & M.S. Admissions',
    region: 'usa',
    officialUrl: albanyLawJd,
    scope:
      'Albany Law School residential and Flex J.D. degree prerequisites (45 liberal-arts semester hours), LSAC international transcript evaluation, TOEFL/IELTS minimums, F-1 ISFS documentation, and term dates.',
    intake: 'Fall, Spring & Summer',
    reviewed: reviewedWave38a,
    rules: [
      ...from(albanyLawJd, [
        {
          id: 'albany-law-jd-degree-prerequisite',
          kind: 'confirm',
          title: 'Hold a bachelor’s degree with at least 45 semester hours in liberal arts and sciences',
          detail:
            'J.D. applicants must hold or complete a baccalaureate or higher degree from a regionally accredited institution including at least 45 semester hours in liberal arts and sciences (candidates without a bachelor’s degree are admitted only with exceptional credentials after three-fourths of bachelor’s work).',
          action: 'Confirm your baccalaureate credits and chosen J.D. track on albanylaw.edu',
        },
      ]),
      ...from(albanyLawIntl, [
        {
          id: 'albany-law-lsac-english-and-isfs',
          kind: 'confirm',
          title: 'Submit via LSAC and meet TOEFL (100 iBT) or IELTS (6.0) English minimums',
          detail:
            'International J.D., LL.M., I.L.L.M., and M.S. candidates apply through LSAC with LSAC evaluation of non-English-instruction transcripts. When prior instruction was not in English, preferred minimums are TOEFL 100 iBT (580 paper / 250 CBT) or IELTS 6.0 minimum band; admitted F-1 students submit a deposit, signed ISFS form, financial affidavits/bank statements, and passport copy.',
          action: 'Arrange LSAC credential evaluation and official English score delivery on albanylaw.edu',
        },
      ]),
      ...from(albanyLawDates, [
        {
          id: 'albany-law-term-deadlines',
          kind: 'prepare',
          title: 'Verify term-specific deadlines for J.D., Flex J.D., online, or residential graduate tracks',
          detail:
            'Albany Law School publishes separate application date tables for residential J.D., Flex J.D., Online Graduate, and Residential Graduate programmes.',
          action: 'Check the active deadline calendar for your exact programme on albanylaw.edu',
        },
      ]),
    ],
  },

  // ── 4. USA — UT Southwestern Medical Center (Wave 37B) ──────────────────────
  {
    id: 'ut-southwestern-medical-school-md-and-mstp-admissions',
    collegeSlug: 'ut-southwestern-medical-center',
    university: 'UT Southwestern Medical Center',
    name: 'Medical School M.D. (TMDSAS) & M.D./Ph.D. MSTP (AMCAS) Admissions',
    region: 'usa',
    officialUrl: utswMedAdm,
    scope:
      'UT Southwestern Medical School M.D. admission via TMDSAS (MSTP via AMCAS), MCAT & Casper testing, U.S. citizen/permanent-resident M.D. rule, 10% statutory non-Texas cap, and FAFSA financial aid.',
    intake: 'Fall (Annual Cycle)',
    reviewed: reviewedWave38a,
    rules: [
      ...from(utswMedAdm, [
        {
          id: 'utsw-citizenship-and-texas-cap',
          kind: 'confirm',
          title: 'Confirm U.S. citizen or permanent resident eligibility for M.D. admission',
          detail:
            'UT Southwestern Medical School considers only U.S. citizens and permanent U.S. residents for M.D. interview and admission (no international M.D. applicants), and Texas state law limits non-Texas resident enrollment to 10% of the class.',
          action: 'Verify residency classification and M.D. citizenship eligibility on utsouthwestern.edu',
        },
        {
          id: 'utsw-tmdsas-mcat-casper',
          kind: 'prepare',
          title: 'Submit TMDSAS (or AMCAS for MSTP), MCAT scores, Casper, and secondary application',
          detail:
            'M.D. candidates apply via TMDSAS (supporting documents due October 15; UT Southwestern secondary due November 1), while M.D./Ph.D. (MSTP) applicants use AMCAS. Applicants must submit valid MCAT scores (January 2022–September 2026 for 2027 entry) and take Casper (test by October 27, 2026; distribute by November 1, 2026; scores required before interview).',
          action: 'Schedule MCAT and Casper and track TMDSAS/AMCAS submission dates on utsouthwestern.edu',
        },
      ]),
      ...from(utswCostAid, [
        {
          id: 'utsw-fafsa-financial-aid',
          kind: 'prepare',
          title: 'File FAFSA for Medical School financial aid (no parental data or supplemental form)',
          detail:
            'UT Southwestern Medical School requests only the FAFSA (opening October 1) for financial aid consideration, requiring no parental data and no supplemental institutional aid forms.',
          action: 'Confirm current MS1 cost of attendance and FAFSA steps on utsouthwestern.edu',
        },
      ]),
    ],
  },

  // ── 5. USA — University of North Texas at Dallas (Wave 37B) ─────────────────
  {
    id: 'unt-dallas-undergraduate-and-graduate-admissions',
    collegeSlug: 'university-of-north-texas-at-dallas',
    university: 'University of North Texas at Dallas',
    name: 'Undergraduate Freshman (ApplyTexas / MyTexasFuture) & Graduate Admissions',
    region: 'usa',
    officialUrl: untdFreshman,
    scope:
      'UNT Dallas freshman ApplyTexas/MyTexasFuture workflow, USD 0 upfront application fee (USD 100 first-term enrollment fee), Test-Optional SAT/ACT, GED pathway, international transcript evaluation, and Graduate School.',
    intake: 'Fall & Spring',
    reviewed: reviewedWave38a,
    rules: [
      ...from(untdFreshman, [
        {
          id: 'untd-applytexas-and-enrollment-fee',
          kind: 'prepare',
          title: 'Submit ApplyTexas or MyTexasFuture (USD 0 upfront; USD 100 enrollment fee if enrolling)',
          detail:
            'Freshman applicants apply through ApplyTexas or MyTexasFuture with no upfront application fee; admitted students who enroll are billed a one-time, non-waivable USD 100 enrollment fee in their first semester. Published Fall 2026 dates require applicants to be admitted by December 1 (priority scholarship) or May 1 (final scholarship), with final application deadlines of August 10, 2026 (Fall 2026) and January 5, 2026 (Spring 2026).',
          action: 'Submit your ApplyTexas or MyTexasFuture application and verify active term dates on untdallas.edu',
        },
        {
          id: 'untd-test-optional-and-transcripts',
          kind: 'confirm',
          title: 'Check Test-Optional SAT (5999)/ACT (6366), GED, and international transcript rules',
          detail:
            'SAT (5999) and ACT (6366) scores are optional for admission review (encouraged for TSI placement), and official GED certificates and scores are accepted in lieu of a high school transcript. International college transcripts require translation and course-by-course authentication with U.S. GPA conversion and diploma conferral by a recognized U.S. evaluator.',
          action: 'Send official transcripts or U.S. credential evaluations to admissions@untdallas.edu',
        },
      ]),
      ...from(untdGrad, [
        {
          id: 'untd-graduate-school-and-aid',
          kind: 'prepare',
          title: 'Check Graduate School degree requirements and FAFSA/TASFA aid timelines',
          detail:
            'The UNT Dallas Graduate School coordinates graduate degree programmes, post-baccalaureate and graduate certification options, and federal/state financial aid (FAFSA and TASFA).',
          action: 'Review programme-specific graduate admission criteria on untdallas.edu',
        },
      ]),
    ],
  },

  // ── 6. USA — Dallas College (Wave 37B) ──────────────────────────────────────
  {
    id: 'dallas-college-credit-and-f1-international-admissions',
    collegeSlug: 'dallas-college',
    university: 'Dallas College',
    name: 'Credit Degrees, Certificates & F-1 International Admissions',
    region: 'usa',
    officialUrl: dallasApp,
    scope:
      'Dallas College free application channel rules (Dallas College Application mandatory for international and dual-credit students), official transcripts, TSI/ACT/SAT testing, meningitis vaccine (<22), and F-1 deadlines.',
    intake: 'Fall, Spring & Summer',
    reviewed: reviewedWave38a,
    rules: [
      ...from(dallasApp, [
        {
          id: 'dallas-college-application-channel',
          kind: 'prepare',
          title: 'Submit the free Dallas College Application (required for international and dual-credit)',
          detail:
            'Applying to Dallas College is free. While domestic credit applicants applying to multiple Texas colleges may use ApplyTexas, international and dual-credit students cannot use ApplyTexas and must submit the Dallas College Application directly.',
          action: 'Complete the Dallas College Application and await your student ID email on dallascollege.edu',
        },
        {
          id: 'dallas-college-transcripts-tsi-vaccine',
          kind: 'prepare',
          title: 'Provide institution-sent transcripts, TSI/SAT/ACT scores, and meningitis proof (if under 22)',
          detail:
            'New credit students submit final official high school and/or college transcripts directly from the issuing school (personal-email transcripts are not accepted), complete TSI assessment or submit official ACT, SAT, TAKS, or STAAR scores, and provide proof of meningitis vaccination if younger than age 22.',
          action: 'Arrange institutional transcript delivery and TSI/vaccine clearance on dallascollege.edu',
        },
      ]),
      ...from(dallasIntl, [
        {
          id: 'dallas-college-f1-deadlines',
          kind: 'confirm',
          title: 'Meet published F-1 international admission or U.S. F-1 transfer deadlines',
          detail:
            'Published Dallas College F-1 admission windows run April 1–June 1 for Fall (U.S. F-1 transfer April 1–July 1), September 1–October 1 for Spring (transfer September 1–December 1), and February 1–March 1 for Summer (transfer February 1–April 1), supported by campus Designated School Officials (International@DallasCollege.edu).',
          action: 'Verify F-1 financial documents and DSO processing timelines on dallascollege.edu',
        },
      ]),
    ],
  },

  // ── 7. Europe — Technische Universität Dresden (Wave 37B) ───────────────────
  {
    id: 'tu-dresden-sins-degree-and-doctoral-admissions',
    collegeSlug: 'tu-dresden',
    university: 'Technische Universität Dresden',
    name: 'Bachelor, Diplom, Staatsexamen, Master & Doctoral Admissions',
    region: 'europe',
    officialUrl: tudBewerbung,
    scope:
      'Technische Universität Dresden Study Information System (SINS) programme requirements, Numerus Clausus (NC) status, ServiceCenterStudies (SCS) advising, and Winter/Summer doctoral application windows.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave38a,
    rules: [
      ...from(tudBewerbung, [
        {
          id: 'tud-sins-nc-check',
          kind: 'confirm',
          title: 'Confirm language/degree prerequisites, application platform, and restricted-admission (NC) procedure',
          detail:
            'TU Dresden’s application overview requires applicants to check prerequisites (such as proof of language knowledge or a first university degree), confirm the correct online application procedure for their chosen programme and background, and review the restricted-admission award procedure and past-year Numerus Clausus (NC) grade lists for undergraduate and graduate programmes.',
          action: 'Review programme procedures and past-year NC lists on tu-dresden.de',
        },
      ]),
      ...from(tudVoraus, [
        {
          id: 'tud-sins-entry-and-scs',
          kind: 'prepare',
          title: 'Check Enrolment and Study Regulations in SINS and use ServiceCenterStudies as first contact',
          detail:
            'Entrance and admission rules are governed by TU Dresden’s Regulations for Enrolment/Registration and § 3 of each programme’s study regulations, published in the Study Information System (SINS) across undergraduate (Bachelor, Diplom, Staatsexamen), graduate (Master, Aufbaustudium), and PhD tracks. ServiceCenterStudies (SCS) serves as first contact for the Admissions Office, International Office, and Faculty of Medicine branch offices (IHI Zittau applicants contact Zittau directly).',
          action: 'Look up your course study regulations in SINS or contact ServiceCenterStudies on tu-dresden.de',
        },
      ]),
      ...from(tudFristen, [
        {
          id: 'tud-deadlines-and-doctoral-windows',
          kind: 'confirm',
          title: 'Verify SINS deadlines, NC/aptitude status, and doctoral windows (1 Jun–15 Sep / 1 Dec–15 Mar)',
          detail:
            'Check your programme’s “application modalities” in SINS for Winter vs. limited Summer first-semester starts, distinct German vs. international deadlines, and whether limited admission (NC) or preliminary academic aptitude tests trigger different deadlines. Published doctoral application windows run 1 June–15 September (Winter) and 1 December–15 March (Summer).',
          action: 'Verify your programme’s SINS application modalities and deadlines on tu-dresden.de',
        },
      ]),
    ],
  },

  // ── 8. Europe — HTW Dresden (Wave 37B) ──────────────────────────────────────
  {
    id: 'htw-dresden-bachelor-diplom-and-master-admissions',
    collegeSlug: 'htw-dresden',
    university: 'Dresden University of Applied Sciences (HTW Dresden)',
    name: 'Bachelor, Diplom (FH) & Master Admissions',
    region: 'europe',
    officialUrl: htwdApply,
    scope:
      'HTW Dresden study-programme language and NC checks, Winter vs. Summer semester intake eligibility, and separate German/Bildungsinländer vs. international foreign-credential workflows.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave38a,
    rules: [
      ...from(htwdProg, [
        {
          id: 'htwd-programme-format-and-language',
          kind: 'confirm',
          title: 'Confirm degree type (Bachelor, Diplom FH, Master), teaching language, and NC flag',
          detail:
            'HTW Dresden’s programme catalogue lists Bachelor, Diplom (FH), and Master programmes across full-time, part-time, correspondence, and double-degree formats taught in German, English, or mixed languages, flagging NC restrictions per programme.',
          action: 'Verify degree format, language of instruction, and NC status on htw-dresden.de',
        },
      ]),
      ...from(htwdApply, [
        {
          id: 'htwd-intake-and-credential-channel',
          kind: 'confirm',
          title: 'Match your Winter/Summer intake and domestic (Bildungsinländer) vs. international track',
          detail:
            'Winter semester admits first-semester Bachelor’s, Diplom (FH), higher-semester transfers, and selected Master’s tracks; Summer semester admits higher subject semesters and selected Master’s tracks. Separate channels apply to German applicants/educational residents (Bildungsinländer) versus international applicants holding foreign entrance qualifications.',
          action: 'Follow your credential-origin application portal and deadlines on htw-dresden.de',
        },
      ]),
    ],
  },

  // ── 9. Europe — HfM Dresden (Wave 37B) ──────────────────────────────────────
  {
    id: 'hfm-dresden-music-audition-and-degree-admissions',
    collegeSlug: 'hfm-dresden',
    university: 'Carl Maria von Weber College of Music Dresden',
    name: 'Bachelor, Master, Meisterklasse & State Exam Music Admissions (Winter 2027/28)',
    region: 'europe',
    officialUrl: hfmdApply,
    scope:
      'HfM Dresden Winter Semester 2027/28 application window (1–31 March 2027), entrance examinations (31 May–11 June 2027), no age limit, processing/semester/non-EU fee rules, and scholarship options.',
    intake: 'Winter Semester 2027/28',
    reviewed: reviewedWave38a,
    rules: [
      ...from(hfmdApply, [
        {
          id: 'hfmd-2027-28-dates-and-auditions',
          kind: 'confirm',
          title: 'Apply 1–31 March 2027 for Winter 2027/28 and prepare for 31 May–11 June 2027 entrance exams',
          detail:
            'HfM Dresden publishes a Winter Semester 2027/28 application period of 1 March to 31 March 2027, with artistic and music-theory/aural-training entrance examinations running 31 May to 11 June 2027. Bachelor’s and State Examination programmes start in Winter only, and there is no age limit across all courses.',
          action: 'Review programme repertoire requirements and submit between 1–31 March 2027 on hfmdd.de',
        },
        {
          id: 'hfmd-fees-and-non-eu-rule',
          kind: 'confirm',
          title: 'Budget for application processing, semester fees, and potential section 5 non-EU tuition',
          detail:
            'All applicants pay an application processing fee and enrolled students pay a mandatory semester fee. Under section 5 fee regulations, tuition fees may apply to non-EU citizens without a German higher education entrance qualification or permanent residence permit, and to second-degree programmes.',
          action: 'Check section 5 fee applicability for your residency status on hfmdd.de',
        },
      ]),
      ...from(hfmdAid, [
        {
          id: 'hfmd-financing-options',
          kind: 'prepare',
          title: 'Review partial non-EU tuition scholarship and national music foundations',
          detail:
            'HfM Dresden lists a partial non-EU tuition scholarship alongside Deutschlandstipendium, Studienstiftung des deutschen Volkes, Hans-Böckler-Stiftung, Ad Infinitum Foundation, Oscar und Vera Ritter-Stiftung, and BAföG.',
          action: 'Check scholarship eligibility and separate foundation deadlines on hfmdd.de',
        },
      ]),
    ],
  },

  // ── 10. East & Southeast Asia — Inha University (Wave 37B) ──────────────────
  {
    id: 'inha-university-international-ug-and-graduate-admissions',
    collegeSlug: 'inha-university',
    university: 'Inha University',
    name: 'International Undergraduate & Graduate School Admissions',
    region: 'east-southeast-asia',
    officialUrl: inhaUg,
    scope:
      'Inha University (Incheon) international undergraduate document screening windows (Spring mid-Oct–early Nov; Fall mid-Apr–mid-May), core dossier documents, and Graduate School (85 Master’s, 77 Ph.D., 11 specialized schools & GKS).',
    intake: 'Spring (March) & Fall (September)',
    reviewed: reviewedWave38a,
    rules: [
      ...from(inhaUg, [
        {
          id: 'inha-ug-windows-and-dossier',
          kind: 'prepare',
          title: 'Prepare international undergraduate document-screening dossier for Spring or Fall window',
          detail:
            'International undergraduate applications open mid-October to early November (for March/Spring entry) and mid-April to mid-May (for September/Fall entry). Document screening requires the online application, high school diploma, foreign language proficiency certificate, cover letter, study plan, recommendation letter, bank account certificate, and passport copy.',
          action: 'Confirm active International Center guidelines and language thresholds on inha.ac.kr',
        },
      ]),
      ...from(inhaGrad, [
        {
          id: 'inha-grad-tracks-and-gks',
          kind: 'confirm',
          title: 'Select from 85 Master’s, 77 Doctoral, or 11 specialized graduate schools (GKS designated)',
          detail:
            'Inha Graduate School offers 85 Master’s and 77 Ph.D. programmes plus 11 specialized/professional graduate schools (including Law, Medicine, Engineering, Business, Public Health, and Logistics) and is a designated Korean Government Scholarship Program (GKS) institution.',
          action: 'Verify your graduate school admission office and GKS track dates on inha.ac.kr',
        },
      ]),
    ],
  },

  // ── 11. East & Southeast Asia — SUNY Korea (Wave 37B) ───────────────────────
  {
    id: 'suny-korea-sbu-and-fit-2027-admissions',
    collegeSlug: 'suny-korea',
    university: 'SUNY Korea',
    name: 'Stony Brook Korea (UG/MS/PhD) & FIT Korea Admissions (2027)',
    region: 'east-southeast-asia',
    officialUrl: sunyDates,
    scope:
      'SUNY Korea published Spring/Fall 2027 Stony Brook UG & Graduate deadlines, graduate 3.00 GPA, USD 100 / KRW 120,000 fee, TOEFL/IELTS/GRE policy, and Korean D-2 Student Visa & 90-day Residence Card rules.',
    intake: 'Spring 2027 & Fall 2027',
    reviewed: reviewedWave38a,
    rules: [
      ...from(sunyDates, [
        {
          id: 'suny-korea-2027-deadlines',
          kind: 'confirm',
          title: 'Track Spring 2027 and Fall 2027 priority deadlines (UG & Graduate)',
          detail:
            'Published Stony Brook Korea UG deadlines are Priority 1 Sep 28 / Priority 2 Dec 16 / Priority 3 Jan 20 for Spring 2027, and Priority 1 Dec 16 / Priority 2 Mar 18 / Priority 3 Jun 24 for Fall 2027; Graduate deadlines are Dec 1, 2026 (Spring 2027) and Jun 1, 2027 (Fall 2027).',
          action: 'Confirm exact Stony Brook Korea or FIT Korea term deadlines on sunykorea.ac.kr',
        },
      ]),
      ...from(sunyGrad, [
        {
          id: 'suny-korea-grad-gpa-english-gre',
          kind: 'confirm',
          title: 'Meet graduate 3.00 GPA, USD 100/KRW 120,000 fee, English, and programme GRE rules',
          detail:
            'Graduate applicants need a minimum 3.00/4.00 cumulative GPA, USD 100 or KRW 120,000 application fee, personal statement, three online recommendations, official degree-conferral transcripts, and English proof unless exempt (TOEFL iBT code 7499: 90 PhD / 80 MS pre-Jan 21, 2026 or 5 PhD / 4.5 MS post-Jan 21, 2026; IELTS 6.5 overall; or Gateway English Test 495). GRE is required for CS MS (non-U.S. citizens/PRs) and Mechanical Engineering MS/PhD (optional for U.S. graduates).',
          action: 'Verify your department’s GRE and English exemption rules on sunykorea.ac.kr',
        },
      ]),
      ...from(sunyVisa, [
        {
          id: 'suny-korea-d2-visa-and-rc',
          kind: 'prepare',
          title: 'Plan D-2 Student Visa arrival window and 90-day Residence Card application',
          detail:
            'Non-Korean nationals without a qualifying residence visa obtain a D-2 Student Visa using SUNY Korea’s Certificate of Admission; the grant notice is valid 90 days (entry permitted from 30 days before semester start), and students apply for a Residence Card within 90 days of arrival (roughly 8 weeks processing).',
          action: 'Review D-2 visa documents and arrival timelines on sunykorea.ac.kr',
        },
      ]),
    ],
  },

  // ── 12. East & Southeast Asia — Ghent University Global Campus (Wave 37B) ───
  {
    id: 'ghent-university-global-campus-bsc-admissions',
    collegeSlug: 'ghent-university-global-campus',
    university: 'Ghent University Global Campus',
    name: '240-ECTS B.Sc. Programmes (Fall & BA1-March) Admissions',
    region: 'east-southeast-asia',
    officialUrl: gugcAdm,
    scope:
      'Ghent University Global Campus (Incheon) Spring/Fall online admission & online entrance exam (independent of Korean Susi/Jeongsi caps), 4-year vs. 4.5-year BA1-March 240-ECTS B.Sc. structure, and tuition payment/refund rules.',
    intake: 'Spring (BA1-March) & Fall (September)',
    reviewed: reviewedWave38a,
    rules: [
      ...from(gugcAdm, [
        {
          id: 'gugc-online-application-and-exam',
          kind: 'prepare',
          title: 'Complete GUGC online admission and entrance examination (independent of Susi/Jeongsi)',
          detail:
            'As a foreign university branch campus in South Korea, GUGC conducts online admissions and an online entrance examination independently of domestic Korean Susi and Jeongsi application caps (admission@ghent.ac.kr).',
          action: 'Register on the GUGC online admissions portal and check exam dates on admissions.ghent.ac.kr',
        },
      ]),
      ...from(gugcProg, [
        {
          id: 'gugc-240-ects-and-ba1-march',
          kind: 'confirm',
          title: 'Choose 4-year Fall entry or 4.5-year BA1-March preparatory semester across 3 B.Sc. degrees',
          detail:
            'GUGC offers three 240-ECTS B.Sc. degrees (Environmental Technology, Food Technology, Molecular Biotechnology) accredited in Flanders and South Korea, spanning 4 years from Fall entry or 4.5 years via the credit-bearing BA1-March preparatory semester.',
          action: 'Confirm your preferred B.Sc. track and intake calendar on ghent.ac.kr',
        },
      ]),
      ...from(gugcTuition, [
        {
          id: 'gugc-fee-and-refund-rules',
          kind: 'confirm',
          title: 'Budget for annual non-refundable basic fixed fee, per-credit KRW tuition, and refund deadlines',
          detail:
            'Enrollment requires a non-refundable annual basic fixed fee (valid two semesters for September entrants or three semesters for BA1-March entrants) plus per-credit semester tuition in KRW (60 credits standard year; 100% refund within 5 weeks excluding basic fee, 75% week 6, 50% week 7, 25% week 8, none after 56 days).',
          action: 'Confirm current academic-year credit rate and payment schedule on ghent.ac.kr',
        },
      ]),
    ],
  },

  // ── 13. India — The National Institute of Engineering, Mysuru (Wave 37B) ────
  {
    id: 'nie-mysuru-be-mtech-mca-and-phd-admissions',
    collegeSlug: 'nie-mysuru',
    university: 'The National Institute of Engineering, Mysuru',
    name: 'B.E. (KEA / COMEDK / Management), M.Tech., MCA & VTU Ph.D. Admissions',
    region: 'india',
    officialUrl: nieAdm,
    scope:
      'NIE Mysuru B.E. 1,140-seat matrix, KEA CET (E022/E056/E178) & COMEDK (E142/E085) college codes, Management quota (60% 10th/12th Math & Science + rank), M.Tech. (GATE), MCA (PGCET/GMAT), and VTU Ph.D.',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave38a,
    rules: [
      ...from(nieAdm, [
        {
          id: 'nie-ug-kea-comedk-management',
          kind: 'confirm',
          title: 'Match KEA CET (E022/E056/E178), COMEDK (E142/E085), or B.E. Management criteria',
          detail:
            'NIE Mysuru’s 1,140 B.E. seats span KEA CET codes E022 (South Aided), E056 (South Unaided), and E178 (North CSE AI & ML), COMEDK UGET codes E142 (South) and E085 (North), and Management quota requiring at least 60% separately in 10th and 12th Mathematics and Science/Physics plus a valid CET, COMEDK, or JEE Mains rank.',
          action: 'Verify active KEA/COMEDK choice codes and Management online form on nie.ac.in',
        },
        {
          id: 'nie-pg-mtech-mca-phd',
          kind: 'confirm',
          title: 'Confirm M.Tech. (GATE), 120-seat MCA (PGCET/GMAT), or rolling VTU Ph.D. eligibility',
          detail:
            'Seven M.Tech. specializations require 50% B.E./B.Tech. aggregate (45% SC/ST/Cat-I) with a valid GATE score for KEA seats; the 2-year 120-seat MCA requires 50% graduation via KEA PGCET, GMAT, or Management quota; rolling VTU Ph.D. and M.Sc. (Engg) cover 9 disciplines (55% minimum).',
          action: 'Confirm active PG and VTU research admission circulars on nie.ac.in',
        },
      ]),
    ],
  },

  // ── 14. India — AIISH Mysuru (Wave 37B) ─────────────────────────────────────
  {
    id: 'aiish-mysuru-baslp-msc-special-ed-and-phd-admissions',
    collegeSlug: 'aiish-mysuru',
    university: 'All India Institute of Speech and Hearing, Mysuru',
    name: 'Diploma, B.ASLP, B.Ed./M.Ed. (HI), M.Sc. & Ph.D. Admissions (2026–27)',
    region: 'india',
    officialUrl: aiishAdm,
    scope:
      'AIISH Mysuru 14 long-term speech, hearing, and special-education programmes, 2026–27 Prospectus, AIISH entrance examinations (B.ASLP PCM/PCB, M.Sc., M.Ed., Ph.D.), and RCI-aligned syllabi.',
    intake: 'Academic Year 2026–27',
    reviewed: reviewedWave38a,
    rules: [
      ...from(aiishCourses, [
        {
          id: 'aiish-programme-selection',
          kind: 'confirm',
          title: 'Select from 14 programmes across Diplomas, B.ASLP, B.Ed./M.Ed. (HI), M.Sc., and Ph.D.',
          detail:
            'AIISH offers three diplomas (DECSE-HI, DHA&ET, DHLS), B.ASLP and B.Ed. Special Education (Hearing Impairment) at UG level, M.Sc. (Audiology & Speech-Language Pathology), M.Ed. Special Education (HI), and PGDAVT at PG level, plus Ph.D. tracks and Post-Doctoral Fellowships.',
          action: 'Confirm eligibility and seat categories for your chosen programme on aiishmysore.in',
        },
      ]),
      ...from(aiishAdm, [
        {
          id: 'aiish-prospectus-and-entrance',
          kind: 'prepare',
          title: 'Review the 2026–27 Prospectus, RCI syllabi, and AIISH entrance exam papers',
          detail:
            'AIISH publishes the 2026–27 Prospectus, UG Academic Calendar, RCI-aligned PG syllabi, and past entrance question papers for B.ASLP (PCM and PCB streams), M.Sc. (Audiology and SLP), M.Ed. Special Education, and Ph.D. admissions (admission@aiishmysore.in).',
          action: 'Download the active 2026–27 Prospectus and exam schedule on aiishmysore.in',
        },
      ]),
    ],
  },

  // ── 15. India — Vidyavardhaka College of Engineering, Mysuru (Wave 37B) ─────
  {
    id: 'vvce-mysuru-be-evening-mba-mca-and-mtech-admissions',
    collegeSlug: 'vvce-mysuru',
    university: 'Vidyavardhaka College of Engineering, Mysuru',
    name: 'B.E. (E071/E147), Working Professionals (E722), MBA, MCA & M.Tech. Admissions',
    region: 'india',
    officialUrl: vvceAdm,
    scope:
      'VVCE Mysuru 1,440 B.E. seats (45% KEA CET E071 / 30% COMED-K E147 / 25% Management), Evening College (E722), and PG PGCET codes (M.Tech. T886, MBA B315, MCA C613).',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave38a,
    rules: [
      ...from(vvceAdm, [
        {
          id: 'vvce-be-and-evening-quotas',
          kind: 'confirm',
          title: 'Confirm B.E. quota (CET E071 / COMED-K E147 / Management) or Evening College (E722)',
          detail:
            'Full-time B.E. (1,440 seats) splits 45% KEA CET (E071), 30% COMED-K (E147), and 25% Management quota requiring 2nd PUC/12th with English and 45% PCM+optional aggregate (40% Karnataka reserved) plus a qualifying CET, COMED-K, or JEE rank; the Evening College for Working Professionals (code E722) offers 30 seats each in ECE, EEE, and Mechanical.',
          action: 'Verify KEA/COMED-K choice codes and Management window on vvce.ac.in',
        },
        {
          id: 'vvce-pg-codes-and-tests',
          kind: 'confirm',
          title: 'Match PG entrance tests for M.Tech. (T886), MBA (B315), or MCA (C613)',
          detail:
            'M.Tech. (T886: 80% KEA / 20% Mgmt) requires PGCET or GATE; MBA (B315: 50%/50%) requires PGCET, KMAT, or CMAT; MCA (C613: 50%/50%) requires PGCET or KMAT with Mathematics at 10+2 or graduation (50% GM / 45% reserved).',
          action: 'Check current AY fee tables and PG counselling notices on vvce.ac.in',
        },
      ]),
    ],
  },

  // ── 16. India — Shivaji University, Kolhapur (Wave 37B) ─────────────────────
  {
    id: 'shivaji-university-kolhapur-ug-pg-cdoe-and-phd-admissions',
    collegeSlug: 'shivaji-university-kolhapur',
    university: 'Shivaji University, Kolhapur',
    name: '2026–2027 UG, PG, CDOE (Distance/Online) & Ph.D. Admissions',
    region: 'india',
    officialUrl: sukAdm,
    scope:
      'Shivaji University, Kolhapur 2026–2027 admission portals covering regular UG, PG, CDOE Distance and Online modes, Ph.D., AICTE Doctoral Fellow (ADF) Ph.D., and UGC fee refund norms.',
    intake: 'Academic Year 2026–27',
    reviewed: reviewedWave38a,
    rules: [
      ...from(sukAdm, [
        {
          id: 'suk-2026-27-admission-tracks',
          kind: 'confirm',
          title: 'Choose your 2026–2027 portal: UG, PG, CDOE Distance/Online, Ph.D., or ADF Ph.D.',
          detail:
            'Shivaji University publishes dedicated 2026–2027 schedules for UG Admission, PG Admission, Distance Mode and Online Mode Admission (CDOE), Ph.D. Admission 2026–2027, and AICTE Doctoral Fellow (ADF) Ph.D. Admission 2026–2027 alongside the UGC Fee Refund Policy and Academic Calendar.',
          action: 'Verify department entrance notifications and fee schedules on unishivaji.ac.in',
        },
      ]),
    ],
  },

  // ── 17. India — D. Y. Patil Education Society, Kolhapur (Wave 37B) ──────────
  {
    id: 'dyp-education-society-kolhapur-mbbs-nursing-and-pg-admissions',
    collegeSlug: 'dyp-education-society-kolhapur',
    university: 'D. Y. Patil Education Society, Kolhapur',
    name: 'MBBS (NEET), B.Sc. Nursing (CET), M.Sc. Nursing & M.P.Th. Admissions',
    region: 'india',
    officialUrl: dypMbbs,
    scope:
      'D. Y. Patil Education Society (Deemed University), Kolhapur MBBS NEET & PCB rules, 100-seat B.Sc. Nursing CET criteria, and 2026–27 PG Nursing/Physiotherapy admissions.',
    intake: 'Academic Year 2026–27',
    reviewed: reviewedWave38a,
    rules: [
      ...from(dypMbbs, [
        {
          id: 'dyp-mbbs-pcb-and-neet',
          kind: 'confirm',
          title: 'Meet MBBS 10+2 PCBE (50% PCB) and NEET (50th percentile) qualification',
          detail:
            'MBBS (4.5 years plus 12-month compulsory internship) requires passing 10+2 individually in Physics, Chemistry, Biology/Biotechnology, and English (compulsory/core) with at least 50% combined PCB/Biotechnology marks and qualifying NEET at or above the 50th percentile.',
          action: 'Confirm active NEET-UG Deemed MBBS counselling dates on dypatilunikop.org',
        },
      ]),
      ...from(dypNursing, [
        {
          id: 'dyp-bsc-nursing-cet',
          kind: 'confirm',
          title: 'Check B.Sc. Nursing (100 seats) 45% PCBE, age 17, and University CET + interview',
          detail:
            'The four-year B.Sc. Nursing programme (100 seats) requires 10+2 science (PCBE) with at least 45% aggregate, minimum age 17 on or before December 31 of the admission year, and selection via the University Common Entrance Test and personal interview.',
          action: 'Verify University CET registration dates for B.Sc. Nursing on dypatilunikop.org',
        },
      ]),
      ...from(dypPg, [
        {
          id: 'dyp-pg-nursing-and-mpth',
          kind: 'prepare',
          title: 'Verify 2026–27 PG Nursing (55% + 1 yr exp) or M.P.Th. (50% + AICET) requirements',
          detail:
            'Published 2026–27 PG rules list M.Sc. Nursing (Registered Nurse/Midwife, 55% B.Sc. Nursing, 1 year experience; INR 1,12,000 fee) and M.P.Th. (50% B.P.Th. + 6-month internship + compulsory University AICET).',
          action: 'Check full constituent-school eligibility and fees on dypatilunikop.org',
        },
      ]),
    ],
  },

  // ── 18. India — KIT's College of Engineering, Kolhapur (Wave 37B) ───────────
  {
    id: 'kit-kolhapur-btech-and-mtech-cap-admissions',
    collegeSlug: 'kit-college-of-engineering-kolhapur',
    university: "KIT's College of Engineering, Kolhapur",
    name: '2026–2027 FY/DSY B.Tech. & M.Tech. (Maharashtra CET Cell CAP & IL/ACAP)',
    region: 'india',
    officialUrl: kitUg,
    scope:
      "KIT's College of Engineering, Kolhapur 2026–2027 First Year & Direct Second Year B.Tech. and First Year M.Tech. Maharashtra CET Cell CAP counselling, FRA fees, and Institute Level / Against CAP (IL/ACAP) merit lists.",
    intake: 'Academic Year 2026–27',
    reviewed: reviewedWave38a,
    rules: [
      ...from(kitUg, [
        {
          id: 'kit-ug-cap-and-il-acap',
          kind: 'confirm',
          title: 'Track 2026–27 FY/DSY B.Tech. CET Cell CAP schedule, FRA fees, and IL/ACAP rounds',
          detail:
            'Undergraduate 2026–2027 admissions cover First Year and Direct Second Year B.Tech. through Maharashtra State CET Cell CAP plus Institute Level (IL) and Against CAP (ACAP) merit rounds spanning PCM, PCB, JEE, NEET, and Diploma streams, with published FRA AY 2026–27 fees.',
          action: 'Verify KIT choice codes, FRA fee structure, and CAP/ACAP notices on kitcoek.in',
        },
      ]),
      ...from(kitPg, [
        {
          id: 'kit-pg-mtech-cap-and-sponsored',
          kind: 'confirm',
          title: 'Confirm 2026–27 FY M.Tech. CET Cell CAP and Sponsored/Non-Sponsored ACAP tracks',
          detail:
            'Postgraduate 2026–2027 M.Tech. admissions publish the Maharashtra CET Cell information brochure, FRA fee structure, and separate Non-Sponsored and Sponsored Institute Level/ACAP merit and vacancy rounds.',
          action: 'Check M.Tech. specialization availability and CAP brochure on kitcoek.in',
        },
      ]),
    ],
  },

  // ── 19. UK & Ireland — Loughborough University (Peer Destination) ───────────
  {
    id: 'loughborough-university-ucas-pgt-and-pgr-admissions',
    collegeSlug: 'loughborough-university',
    university: 'Loughborough University',
    name: 'Undergraduate (UCAS), Postgraduate Taught & Research Admissions',
    region: 'uk-ireland',
    officialUrl: lboroApply,
    scope:
      'Loughborough University (Loughborough and London campuses) undergraduate first-degree UCAS applications vs. direct Postgraduate Taught (MA/MSc/MBA/PGDip/MRes) and Postgraduate Research (PhD/MPhil/EngD) routes.',
    intake: 'September & January',
    reviewed: reviewedWave38a,
    rules: [
      ...from(lboroApply, [
        {
          id: 'lboro-degree-level-channel',
          kind: 'confirm',
          title: 'Route first degrees through UCAS and taught/research postgraduate applications directly',
          detail:
            'Undergraduate first-degree applicants (BA, BSc, BEng, MEng, BArch, MSci, MChem, MPhys, MMaths) apply via UCAS; postgraduate taught applicants (MA, MSc, MBA, PGDip, MRes) and postgraduate research applicants (PhD, MPhil, EngD) across Loughborough and London campuses apply directly to Loughborough University.',
          action: 'Confirm your campus and UCAS or direct application portal on lboro.ac.uk',
        },
      ]),
      ...from(lboroUgApply, [
        {
          id: 'lboro-ug-qualifications-and-dates',
          kind: 'prepare',
          title: 'Verify accepted undergraduate qualifications, UCAS key dates, and admissions policy',
          detail:
            'Loughborough’s undergraduate application hub sets out step-by-step UCAS guidance, accepted entry qualifications, key UCAS dates and deadlines, offer follow-up, Results Day planning, and the University Admissions Policy.',
          action: 'Check course-specific qualification requirements and UCAS dates on lboro.ac.uk',
        },
      ]),
    ],
  },

  // ── 20. UK & Ireland — Technological University Dublin (Peer Destination) ───
  {
    id: 'tu-dublin-cao-postgraduate-and-non-eu-admissions',
    collegeSlug: 'technological-university-dublin',
    university: 'Technological University Dublin',
    name: 'Undergraduate (CAO), Postgraduate & Non-EU International Admissions',
    region: 'uk-ireland',
    officialUrl: tudublinPg,
    scope:
      'Technological University Dublin undergraduate CAO routes (including portfolio/audition/math competency checks), September 2027 postgraduate openings (Dec 2026 FT / Feb 2027 PT), and Non-EU 50% or EUR 6,000 fee deposit.',
    intake: 'September 2027 & January',
    reviewed: reviewedWave38a,
    rules: [
      ...from(tudublinCao, [
        {
          id: 'tudublin-cao-entry-checks',
          kind: 'prepare',
          title: 'Check CAO minimum entry requirements and extra course assessments',
          detail:
            'Undergraduate CAO applicants verify minimum entry requirements alongside programme-specific steps such as auditions, interviews, tests, portfolio submission, Garda vetting, or the Math Competency Test.',
          action: 'Verify CAO course requirements and 2027/28 prospectus details on tudublin.ie',
        },
      ]),
      ...from(tudublinPg, [
        {
          id: 'tudublin-pg-2027-openings',
          kind: 'confirm',
          title: 'Track September 2027 postgraduate application openings (FT Dec 2026 / PT Feb 2027)',
          detail:
            'TU Dublin states that applications for full-time postgraduate programmes commencing in September 2027 open in early December 2026, while part-time postgraduate applications open in February 2027; course pages carry exact submission rules.',
          action: 'Open your specific postgraduate course page to verify deadlines on tudublin.ie',
        },
      ]),
      ...from(tudublinIntlFees, [
        {
          id: 'tudublin-non-eu-deposit-and-balance',
          kind: 'confirm',
          title: 'Plan Non-EU place-guarantee deposit (50% or EUR 6,000 minimum) and balance deadline',
          detail:
            'Non-EU international applicants must pay at least 50% of annual tuition (or EUR 6,000, whichever is greater) to guarantee a place; the balance must be cleared before the end of January (September start) or end of May (January start).',
          action: 'Confirm your fee category (Non-EU vs. EU eligibility) and payment terms on tudublin.ie',
        },
      ]),
    ],
  },

  // ── 21. Canada — Bishop's University (Peer Destination) ─────────────────────
  {
    id: 'bishops-university-undergraduate-and-english-admissions',
    collegeSlug: 'bishops-university',
    university: "Bishop's University",
    name: 'Undergraduate & Graduate Admissions (Fall 2027 & Winter 2027)',
    region: 'canada',
    officialUrl: bishopsProc,
    scope:
      "Bishop's University (Sherbrooke, Quebec) CAD 75 application fee, Fall 2027 deadlines (May 1 Can/US; Mar 31 Intl), 10-business-day decision window, competitive academic review, and published English proficiency minimums.",
    intake: 'Fall 2027 & Winter 2027',
    reviewed: reviewedWave38a,
    rules: [
      ...from(bishopsProc, [
        {
          id: 'bishops-deadlines-and-fee',
          kind: 'prepare',
          title: 'Submit online portal with CAD 75 fee by May 1 (Can/U.S.) or March 31 (International) for Fall 2027',
          detail:
            'Complete the online application, pay the non-refundable CAD 75 fee, and upload transcripts and supporting documents via myBU. Published Fall 2027 deadlines are May 1, 2027 (Quebec, Canadian, and U.S. students) and March 31, 2027 (international students); most complete files receive an initial decision within 10 business days.',
          action: 'Submit your application and track documents in the myBU portal via ubishops.ca',
        },
      ]),
      ...from(bishopsReqs, [
        {
          id: 'bishops-competitive-requirements',
          kind: 'confirm',
          title: 'Match your credential pathway (CEGEP, High School, IB, French Bac, A-Level, or Graduate)',
          detail:
            'Admission is competitive and space-dependent (meeting guideline thresholds does not guarantee admission). Bishop’s publishes separate requirements for CEGEP, Canadian/U.S./International high schools, IB, French Baccalaureate, A-Levels, CAPE, transfer, and graduate (MSc, MEd/MA, PsyD) applicants.',
          action: 'Check the exact admission guidelines for your educational system on ubishops.ca',
        },
      ]),
      ...from(bishopsEng, [
        {
          id: 'bishops-english-ielts',
          kind: 'ielts',
          title: 'Meet English proficiency (IELTS Academic 6.5 overall, no component below 6.0, or listed alternatives)',
          detail:
            'All applicants must provide proof of English proficiency regardless of Canadian citizenship or immigration status. For IELTS Academic, Bishop’s requires 6.5 overall with no component below 6.0 (School of Education graduate studies publish separate standards).',
          action: 'Send an official English test report directly to Bishop’s University via ubishops.ca',
          ielts: { overall: 6.5, eachBand: 6 },
          ways: [
            {
              id: 'bishops-other-english-tests',
              title: 'TOEFL, Cambridge, PTE Academic, Duolingo (DET), or LanguageCert Academic',
              detail:
                'Bishop’s also accepts TOEFL (4.5 overall with no score below 4.0 for tests taken Jan 21, 2026 or later; or 90 iBT with no component below 20 before Jan 21, 2026), Cambridge English 176 (valid max 4 years), PTE Academic 65 (no sub-score under 60), DET 115 (no sub-score under 90), and LanguageCert Academic 70–74 (no individual score under 65).',
              sourceUrl: bishopsEng,
              checked: reviewedWave38a,
              action: 'Compare your alternative test score against Bishop’s exact sub-score rules',
            },
            {
              id: 'bishops-prior-english-or-french-study',
              title: 'Quebec CEGEP DEC or prior English/French-medium secondary or post-secondary study',
              detail:
                'Applicants completing a Quebec DEC (provide Quebec permanent code), at least 3 years at an accredited secondary school with English or French as primary language of instruction, or at least 30 post-secondary credit hours (one full year) in English or French satisfy proof via official transcripts.',
              sourceUrl: bishopsEng,
              checked: reviewedWave38a,
              action: 'Provide your Quebec permanent code or qualifying institutional transcript',
            },
          ],
        },
      ]),
    ],
  },

  // ── 22. Australia & NZ — Eastern Institute of Technology (Peer Destination) ─
  {
    id: 'eit-new-zealand-domestic-and-international-admissions',
    collegeSlug: 'eastern-institute-of-technology',
    university: 'Eastern Institute of Technology',
    name: 'Domestic (RealMe) & International Student Enrolment (2027)',
    region: 'australia-nz',
    officialUrl: eitIntlGuide,
    scope:
      'Eastern Institute of Technology (Hawke’s Bay, Tairāwhiti & Auckland, New Zealand) 3-step international Offer of Place (within 5 days) and visa workflow, plus domestic RealMe online enrolment and StudyLink steps.',
    intake: '2027 Intakes',
    reviewed: reviewedWave38a,
    rules: [
      ...from(eitIntlGuide, [
        {
          id: 'eit-international-3-step-workflow',
          kind: 'prepare',
          title: 'Follow the 3-step International Application Form, 5-day Offer of Place, and visa sequence',
          detail:
            'International applicants submit the online International Application Form; EIT issues an Offer of Place and payable fee details within five days. Paying tuition generates the EIT receipt required to apply online for a New Zealand student visa at immigration.govt.nz, after which students send visa and arrival details to international@eit.ac.nz and arrange homestay or Student Village housing.',
          action: 'Complete the International Application Form and confirm programme prerequisites on eit.ac.nz',
        },
      ]),
      ...from(eitEnrol, [
        {
          id: 'eit-domestic-realme-and-fees',
          kind: 'confirm',
          title: 'Use RealMe verified identity (domestic NZ/PR) and confirm StudyLink or advance fee payment',
          detail:
            'New Zealand citizens and permanent residents can enrol online using a RealMe verified identity (avoiding separate primary-ID copies unless on an Immigration NZ visa), apply early for StudyLink Student Loan/Allowance, attend an interview if required by the programme, and note that full fees are due before study commences (withdrawal after two weeks incurs full fee liability).',
          action: 'Review programme terms, StudyLink timing, and payment options on eit.ac.nz',
        },
      ]),
    ],
  },

  // ── 23. Middle East — Sohar University (Peer Destination) ───────────────────
  {
    id: 'sohar-university-undergraduate-gfp-and-postgraduate-admissions',
    collegeSlug: 'sohar-university',
    university: 'Sohar University',
    name: 'Undergraduate (Direct / GFP) & Postgraduate (Master’s / PhD) Admissions',
    region: 'middle-east',
    officialUrl: soharUg,
    scope:
      'Sohar University (Oman) undergraduate General Education Diploma entry, GFP English/Computing/Mathematics exemption standards (IELTS 5.0 / TOEFL 58 iBT / SU EPT 61%), and English-medium Master’s/PhD/DBA requirements.',
    intake: 'September & February',
    reviewed: reviewedWave38a,
    rules: [
      ...from(soharUg, [
        {
          id: 'sohar-ug-ged-and-portal',
          kind: 'confirm',
          title: 'Hold Oman General Education Diploma (or equivalent) and check STEM subject pass marks',
          detail:
            'Undergraduate applicants apply via the Admission Portal (semesters normally start in September and February) with the Omani General Education Diploma or equivalent; AI and Cybersecurity require at least 50% in Mathematics, Physics and/or Chemistry, and Engineering tracks require 50% in Advanced Mathematics, Physics and/or Chemistry.',
          action: 'Verify your faculty’s GED subject requirements on su.edu.om',
        },
        {
          id: 'sohar-ug-gfp-english-exemption',
          kind: 'ielts',
          title: 'Exempt GFP English via IELTS 5.0 (no band below 4.5) or listed alternatives',
          detail:
            'To bypass the General Foundation Programme (GFP) English component for direct academic entry, Sohar University requires IELTS 5.0 overall with none of the four skills (writing, speaking, listening, reading) below 4.5, or a listed test/MOHERI GFP completion. Computing and Mathematics GFP components carry separate exemption certificates or 66/100 placement tests.',
          action: 'Check GFP English, Computing, and Math exemption options on su.edu.om',
          ielts: { overall: 5, eachBand: 4.5 },
          ways: [
            {
              id: 'sohar-gfp-toefl-ept-moheri',
              title: 'TOEFL iBT 58, TOEFL PB 500, SU English Placement Test 61%, or MOHERI GFP',
              detail:
                'Sohar University also grants GFP English exemption for TOEFL iBT 58+, TOEFL Paper Based 500+, at least 61% on the Sohar University English Placement Test, or completion of a GFP at another MOHERI-recognized institution.',
              sourceUrl: soharUg,
              checked: reviewedWave38a,
              action: 'Submit your qualifying TOEFL, placement score, or MOHERI GFP certificate',
            },
          ],
        },
      ]),
      ...from(soharPg, [
        {
          id: 'sohar-pg-cgpa-english-interview',
          kind: 'confirm',
          title: 'Meet Master’s/PhD degree CGPA, IELTS >= 6.0 (<= 2 years old), and faculty interview',
          detail:
            'Postgraduate applicants apply to the relevant faculty with a relevant Bachelor’s (for Master’s) or Master’s (for PhD/DBA) meeting programme CGPA thresholds (typically 2.50–3.00/4.00 for fresh graduates, with lower CGPA + work-experience tracks), IELTS 6.0+ or listed TOEFL equivalent not older than 2 years (DBA requires no sub-test below 5.5), and a faculty admission interview (plus research proposal/MOHERI ratification for doctoral tracks).',
          action: 'Confirm exact postgraduate CGPA, bridging courses, and faculty submission steps on su.edu.om',
        },
      ]),
    ],
  },

  // ── 24. Russia & CIS — Astana Medical University (Peer Destination) ─────────
  {
    id: 'astana-medical-university-medicine-dentistry-and-pg-admissions',
    collegeSlug: 'astana-medical-university',
    university: 'Astana Medical University',
    name: '2026–2027 Bachelor, Medicine, Dentistry, Master’s & Residency Admissions',
    region: 'russia',
    officialUrl: amuBach,
    scope:
      'Astana Medical University (NCJSC National Medical University named after Toregeldy Sharmanov, Kazakhstan) 2026–2027 undergraduate healthcare entry, Psychometric exam, state grant vs. paid competition, foreign-citizen interview, and PG programmes.',
    intake: 'Academic Year 2026–2027',
    reviewed: reviewedWave38a,
    rules: [
      ...from(amuBach, [
        {
          id: 'amu-psychometric-and-competition',
          kind: 'confirm',
          title: 'Complete Psychometric exam and match State Educational Order, paid, or foreign interview track',
          detail:
            'For the 2026–2027 cycle, Astana Medical University publishes prior-education rules, Psychometric exam requirements, minimum passing points, State Educational Order (grant) vs. paid tuition competitions, and an Interview Program for foreign citizens seeking higher education admission.',
          action: 'Check 2026–2027 passing points, Psychometric exam dates, and foreign interview rules on amu.edu.kz',
        },
      ]),
      ...from(amuProg, [
        {
          id: 'amu-degree-catalogue',
          kind: 'prepare',
          title: 'Select your healthcare track across Bachelor, Medicine/Dentistry, Master’s, or Residency',
          detail:
            'Published educational programmes span Bachelor/Integrated tracks (General Medicine 6B10107, Medicine 6B10123/6B10127, Dentistry 6B10124, Medical & Preventive Care 6B10126, Public Health 6B10119), Master’s/MBA/EMBA (Pharmacy, Nursing, Nutrition, Global Health, Gerontology, Clinical Psychology, Healthcare Management), and clinical Residency specialties.',
          action: 'Review programme specifications and curriculum files on amu.edu.kz',
        },
      ]),
    ],
  },
];
