// Wave 9A expansion — reviewed programme eligibility profiles for Wave 8C universities and peer-destination universities across all 9 destinations.
// Every rule and published way cites a live HTTP 200 non-root https:// official university page verified on 2026-12-06.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave9a = '2026-12-06';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const arteveldeIbm = 'https://www.arteveldehogeschool.be/en/programmes/bachelor/international-business-management';
const arteveldeFees = 'https://www.arteveldehogeschool.be/en/studying-artevelde-university-applied-sciences/starting-your-studies/tuition-fee-and-financial-support';
const hogentReqs = 'https://www.hogent.be/en/future-student/application-and-requirements/';
const medUniInnsbruckMolMed = 'https://www.i-med.ac.at/en/studium/zulassung/zulassung-master-molekulare-medizin/';
const rguIntl = 'https://www.rgu.ac.uk/study/international-students';
const rguUgEng = 'https://www.rgu.ac.uk/study/international-students/english-language-requirements/undergraduate-study-accepted-english-qualifications';
const brightonCs = 'https://www.brighton.ac.uk/courses/study/computer-science-bsc-hons.aspx';
const brightonHowToApply = 'https://www.brighton.ac.uk/international/applying-here/how-to-apply/index.aspx';
const bimmMscIbm = 'https://www.bimm.ac.uk/courses/msc-international-business-management/';
const ipuBcis = 'https://www.ipu.ac.nz/programmes/bcis';
const ipuDomesticReqs = 'https://www.ipu.ac.nz/domestic-students/domestic-entry-requirements';
const unmcSteps = 'https://www.unmc.edu/gradstudies/admissions/steps-to-admission/index.html';
const unmcEng = 'https://www.unmc.edu/gradstudies/admissions/international-students/english-proficiency.html';
const unmcFin = 'https://www.unmc.edu/gradstudies/admissions/international-students/financial-resources.html';
const nbccApply = 'https://nbcc.ca/admissions/how-to-apply';
const nbccIntl = 'https://nbcc.ca/international';
const nbccLang = 'https://nbcc.ca/admissions/language-requirements';
const cuaBba = 'https://cu.ac.ae/admissions/undergraduate/bachelor-of-business-administration/';
const cuaBds = 'https://cu.ac.ae/bachelor-of-dental-surgery-bds/';
const iimShillongPgp = 'https://www.iimshillong.ac.in/admission-process/';
const iimShillongIpm = 'https://www.iimshillong.ac.in/ipm/admission-process';
const nfsuNational = 'https://nfsu.ac.in/admission_national';
const nfsuIntl = 'https://nfsu.ac.in/admission_international';
const eduhkNonlocal = 'https://www.apply.eduhk.hk/ug/nonlocal';
const okayamaGdp = 'https://discovery.okayama-u.ac.jp/en/prospective_students/admission/international-application/';
const kobeGsics = 'https://www.gsics.kobe-u.ac.jp/en/prospective/master.html';
const ysmuForeign = 'https://ysmu.am/en/admission-foreign-citizens/';
const auaGrad = 'https://admissions.aua.am/graduate/application-requirements/';

export const WAVE9A_PROGRAMMES: CheckProgramme[] = [
  // ── Europe (3) ────────────────────────────────────────────────────────────
  {
    id: 'artevelde-uas-bachelor-ibm',
    collegeSlug: 'artevelde-university-of-applied-sciences',
    university: 'Artevelde University of Applied Sciences',
    name: 'Bachelor of International Business Management (English-Taught, 3 Years)',
    region: 'europe',
    officialUrl: arteveldeIbm,
    scope: 'Three-year English-taught professional Bachelor’s programme (four trajectories, Campus Stropkaai, Ghent) combining business management, foreign-language tracks and final-year study/internship mobility.',
    intake: 'Academic Year 2027–2028',
    reviewed: reviewedWave9a,
    rules: [
      ...from(arteveldeIbm, [{
        id: 'secondary-credential-and-language-track',
        kind: 'prepare',
        title: 'Upper-secondary qualification, English readiness and foreign-language elective selection',
        detail: 'Applicants enrol in a three-year (60 ECTS/year) English-taught curriculum at Campus Stropkaai in Ghent and select a foreign language (French, Spanish, German, Chinese or Dutch) alongside final-year international study and internship options.',
        action: 'Check Artevelde UAS diploma equivalence and select your target trajectory and foreign-language elective',
      }]),
      ...from(arteveldeFees, [{
        id: 'eea-foreigner-card-versus-visa-fee-category',
        kind: 'confirm',
        title: 'EEA / qualifying Belgian foreigner-card regular rate vs non-EEA student-visa fee category',
        detail: 'Artevelde UAS distinguishes Belgian, EEA and qualifying Belgian foreigner-card holders (regular 60-ECTS rate; study-grant and near-study-grant reductions available via Flanders) from non-EEA students staying in Belgium on a student or work visa (increased 60-ECTS rate). Verify Belgian visa timelines with the official Belgian Embassy or Consulate.',
        action: 'Confirm whether your nationality or Belgian residence card qualifies for the regular or increased 60-ECTS category',
      }]),
    ],
  },
  {
    id: 'hogent-degree-admissions',
    collegeSlug: 'hogent-university-of-applied-sciences-and-arts',
    university: 'HOGENT University of Applied Sciences and Arts',
    name: 'Associate & Bachelor’s Degree Admission with a Foreign Diploma',
    region: 'europe',
    officialUrl: hogentReqs,
    scope: 'Regular degree enrolment at HOGENT (Ghent & Aalst) for foreign-diploma holders across EER, non-EER and Belgian applicant routes (School of Arts programmes add separate artistic admission tests).',
    intake: '2027–28 (EER by 1 Jun 2027)',
    reviewed: reviewedWave9a,
    validThrough: '2027-06-01',
    rules: from(hogentReqs, [
      {
        id: 'eer-versus-non-eer-application-window',
        kind: 'confirm',
        title: 'EER online application by 1 June 2027 vs non-EER expression of interest and EUR 150 selected filing',
        detail: 'EER citizens with a foreign degree submit the online form from November 2026 before 1 June 2027. Non-EER citizens submit an expression of interest from November 2026 (capacity-limited; selection emails from 1 December 2026; selected candidates apply from 4 January 2027 with a EUR 150 application fee). Always verify Belgian student-visa wait times (approx. 4 weeks to 3 months) with the Belgian Embassy/Consulate.',
        action: 'Submit HOGENT’s EER form before 1 June 2027, or file the non-EER expression of interest from November 2026',
        ways: [{
          id: 'naric-equivalence-or-augent-alternative-test',
          title: 'Belgian/NARIC diploma equivalence or AUGent alternative admission exam (age 18+ Associate / 21+ Bachelor)',
          detail: 'Applicants holding a Belgian secondary/higher diploma or NARIC equivalence register directly (with required language proof). Candidates without an equivalent diploma may sit the AUGent alternative admission procedure at age 18+ by 31 Dec (Dutch B1 Associate) or age 21+ by 31 Dec (Dutch B2 Bachelor; age waived for refugees, stateless persons and School of Arts virtuosos).',
          sourceUrl: hogentReqs,
          checked: reviewedWave9a,
          action: 'Check NARIC Flanders equivalence or AUGent alternative admission test dates if applying without a standard foreign diploma',
        }],
      },
      {
        id: 'dutch-b1-or-b2-requirement',
        kind: 'prepare',
        title: 'CEFR B1 Dutch (Associate degrees) or B2 Dutch (Bachelor programmes) — or UCT Ghent preparatory year',
        detail: 'Dutch-taught HOGENT programmes require ERK/CEFR B1 Dutch for Associate degrees and B2 Dutch for Bachelor degrees; approved applicants without the certificate may receive conditional admission to complete a limited-place Dutch preparatory year (such as via UCT Ghent). School of Arts academic bachelor applicants also have a dedicated procedure for Dutch-unaware candidates.',
        action: 'Prepare your B1/B2 Dutch certificate or apply early for conditional admission to the Dutch preparatory course',
      },
    ]),
  },
  {
    id: 'meduni-innsbruck-msc-molecular-medicine',
    collegeSlug: 'medical-university-of-innsbruck',
    university: 'Medical University of Innsbruck',
    name: 'Master’s Program in Molecular Medicine',
    region: 'europe',
    officialUrl: medUniInnsbruckMolMed,
    scope: 'Three-step admission verification (i-med.inside document upload, subject-credit audit and mandatory on-site original verification in Innsbruck) for Master’s in Molecular Medicine offer holders.',
    intake: 'Academic Year Entry',
    reviewed: reviewedWave9a,
    rules: from(medUniInnsbruckMolMed, [
      {
        id: 'molecular-medicine-ects-prerequisites',
        kind: 'courses',
        title: '24 ECTS across 11 bioscience, chemistry and quantitative prerequisite subjects',
        detail: 'Applicants must document completed ECTS in Inorganic Chemistry (1), Organic Chemistry (2), Biochemistry (4), Mathematics (1), Statistics (2), Molecular Biology (3), Cell Biology (3), Immunology (1), Virology (1), Bioinformatics (3) and Genetics/Genomics (3).',
        action: 'Audit your bachelor’s transcript and Diploma Supplement against all 11 Molecular Medicine ECTS subject minima',
        courses: {
          options: [
            'Inorganic Chemistry (1 ECTS)',
            'Organic Chemistry (2 ECTS)',
            'Biochemistry (4 ECTS)',
            'Mathematics (1 ECTS)',
            'Statistics (2 ECTS)',
            'Molecular Biology (3 ECTS)',
            'Cell Biology (3 ECTS)',
            'Immunology (1 ECTS)',
            'Virology (1 ECTS)',
            'Bioinformatics (3 ECTS)',
            'Genetics/Genomics (3 ECTS)',
          ],
          groups: [
            ['Inorganic Chemistry (1 ECTS)'],
            ['Organic Chemistry (2 ECTS)'],
            ['Biochemistry (4 ECTS)'],
            ['Mathematics (1 ECTS)'],
            ['Statistics (2 ECTS)'],
            ['Molecular Biology (3 ECTS)'],
            ['Cell Biology (3 ECTS)'],
            ['Immunology (1 ECTS)'],
            ['Virology (1 ECTS)'],
            ['Bioinformatics (3 ECTS)'],
            ['Genetics/Genomics (3 ECTS)'],
          ],
        },
        ways: [{
          id: 'missing-up-to-15-ects-conditional-year',
          title: 'Conditional admission for 1 academic year if at most 15 ECTS are missing',
          detail: 'If no more than 15 ECTS credits are missing across the required subjects, applicants may apply for one-year conditional admission and complete assigned bridge courses from Innsbruck’s Bachelor’s program in Molecular Medicine (failure to complete them on time cancels admission).',
          sourceUrl: medUniInnsbruckMolMed,
          checked: reviewedWave9a,
          action: 'Check whether your missing subject credits total <= 15 ECTS for one-year conditional admission',
        }],
      },
      {
        id: 'imed-inside-and-in-person-originals',
        kind: 'prepare',
        title: 'i-med.inside document upload, certified translations and mandatory on-site verification with debit card',
        detail: 'Offer holders upload legally certified/translated documents under “Meine Bewerbungen” in i-med.inside before booking their mandatory in-person Innsbruck enrolment appointment, bringing original degree certificates, passport/ID, residence permit (if required) and a debit card for the ÖH or tuition fee (cash is not accepted).',
        action: 'Upload certified scans in i-med.inside and bring all original documents plus a debit card to on-site enrolment',
      },
    ]),
  },

  // ── United Kingdom & Ireland (3) ──────────────────────────────────────────
  {
    id: 'rgu-undergraduate-international',
    collegeSlug: 'robert-gordon-university',
    university: 'Robert Gordon University',
    name: 'Undergraduate Honours Degree Programmes (International & Non-Native English Entry)',
    region: 'uk-ireland',
    officialUrl: rguIntl,
    scope: 'Undergraduate admission at Robert Gordon University (Garthdee campus, Aberdeen, Scotland) for applicants requiring academic and UKVI-compliant English verification.',
    intake: 'September 2027',
    reviewed: reviewedWave9a,
    rules: [
      ...from(rguIntl, [{
        id: 'course-specific-academic-and-cas-sponsor',
        kind: 'confirm',
        title: 'Course-page academic entry requirements and UK Student Route CAS preparation',
        detail: 'Undergraduate entry tariffs and subject prerequisites vary by RGU school; international students requiring a UK Student visa must satisfy both RGU’s academic offer conditions and UKVI requirements before RGU’s Immigration Team issues a CAS.',
        action: 'Check your RGU course page for Scottish Higher / A-Level / international country tariffs and deposit deadlines',
      }]),
      ...from(rguUgEng, [{
        id: 'rgu-ug-english-tests',
        kind: 'ielts',
        title: 'Standard UG English: IELTS Academic/UKVI 6.0 (min 5.5), TOEFL iBT 80 / 4 (min 4) or in-centre PTE 61 (min 59)',
        detail: 'Most RGU undergraduate courses require a 2-year-valid test: IELTS Academic or UKVI 6.0 overall (min 5.5 each; One Skill Retake within 60 days accepted), TOEFL iBT/Home/Paper 80 (R18, L17, S20, W17 up to 20/01/2026) or 4 overall (min 4 each from 21/01/2026), in-centre PTE Academic 61 (min 59 each; PTE Online not accepted for visa applicants), LanguageCert Academic 65 (min 60), or Cambridge B2 First/C1 Advanced 169 (min 162). Some courses (such as health professions) require higher bands.',
        action: 'Submit a valid IELTS 6.0 (min 5.5), TOEFL 80/4 or in-centre PTE 61 report (and check if your course sets a higher band)',
        ielts: { overall: 6, eachBand: 5.5 },
        ways: [{
          id: 'senior-secondary-english-qualifications',
          title: 'Accepted Year 12 / senior-school English (CBSE/CISCE 60%, IGCSE C, IB HL5, HKDSE 4, WAEC/NECO C6, MUET 4)',
          detail: 'RGU’s accepted table includes Indian Year 12 CBSE, CISCE and State Boards English 60%+ (excluding Punjab and Haryana State Boards), IGCSE First Language C (Second Language B), IB English A or B HL5, HKDSE 4, Canadian Secondary C, MUET Band 4, and WAEC/NECO/KCSE/UCE/ZIMSEC English grades.',
          sourceUrl: rguUgEng,
          checked: reviewedWave9a,
          action: 'Check RGU’s undergraduate English equivalence table to see if your senior-school English grade is accepted',
        }],
      }]),
    ],
  },
  {
    id: 'brighton-bsc-computer-science-g400',
    collegeSlug: 'university-of-brighton',
    university: 'University of Brighton',
    name: 'Computer Science BSc (Hons) (UCAS G400)',
    region: 'uk-ireland',
    officialUrl: brightonCs,
    scope: 'Autumn 2027 entry into the BCS-accredited 3-year full-time (or 4-year placement) BSc (Hons) Computer Science at Brighton’s Moulsecoomb campus.',
    intake: 'September 2027 (UCAS G400)',
    reviewed: reviewedWave9a,
    rules: [
      ...from(brightonCs, [
        {
          id: 'ucas-tariff-104-128',
          kind: 'confirm',
          title: '2027 entry tariff: ABB–BCC (104–128 UCAS points), BTEC DDM–MMM, IB 27 (3 HL) or T-level Merit',
          detail: 'Brighton lists 2027 entry at A-levels ABB–BCC (104–128 UCAS tariff points), BTEC Extended Diploma DDM–MMM, IB 27 points with three Higher Level subjects, T-level Merit, or Access to HE Diploma pass with 60 credits (45 credits at Level 3, >=24 at Merit+, including Level 3 computing units).',
          action: 'Verify your qualification meets Brighton’s 104–128 UCAS tariff or country equivalency before applying via UCAS G400',
          ways: [
            {
              id: 'contextual-offer-reduction',
              title: 'Contextual admissions offer (at least 2 grades or 16 UCAS points lower) or Year 2/3 HND/Foundation transfer',
              detail: 'Eligible contextual applicants receive an offer at least two A-level grades or 16 UCAS tariff points below standard entry (with potential Brighton Boost support), while relevant HNC/HND/Foundation Degree or prior university credits may allow Year 2 or Year 3 entry.',
              sourceUrl: brightonCs,
              checked: reviewedWave9a,
              action: 'Check Brighton’s contextual admissions criteria or HND/credit-transfer guidance before submitting your application',
            },
            {
              id: 'ubic-pathway-or-single-choice-direct-application',
              title: 'University of Brighton International College (UBIC) preparation or single-institution direct application',
              detail: 'International applicants who only intend to apply to Brighton (or hold an HND/Foundation degree for top-up) can apply directly on Brighton’s portal rather than UCAS; applicants below direct academic/English thresholds can take a preparation course at on-campus UBIC.',
              sourceUrl: brightonHowToApply,
              checked: reviewedWave9a,
              action: 'Review Brighton’s direct-application eligibility or UBIC pathway options if not applying to multiple UK universities',
            },
          ],
        },
        {
          id: 'brighton-cs-ielts',
          kind: 'ielts',
          title: 'English language: IELTS 6.0 overall with at least 5.5 in each element',
          detail: 'Applicants whose first language is not English need IELTS 6.0 overall with a minimum of 5.5 in each component, or another English qualification accepted by the University of Brighton (pre-sessional English courses are available).',
          action: 'Prepare IELTS 6.0 (min 5.5 in each element) or verify an accepted equivalent on Brighton’s English page',
          ielts: { overall: 6, eachBand: 5.5 },
        },
      ]),
    ],
  },
  {
    id: 'bimm-msc-international-business-management',
    collegeSlug: 'bimm-university',
    university: 'BIMM University',
    name: 'MSc International Business Management (Full-Time, 180 Credits)',
    region: 'uk-ireland',
    officialUrl: bimmMscIbm,
    scope: 'One-year (three-trimester) full-time postgraduate degree at BIMM University’s London (Jan, May & Sep 2027) and Manchester (May & Sep 2027) campuses.',
    intake: 'Jan, May & Sep 2027',
    reviewed: reviewedWave9a,
    rules: from(bimmMscIbm, [
      {
        id: 'honours-22-and-regional-application-channel',
        kind: 'confirm',
        title: 'UK 2:2 honours degree (or equivalent) and region-matched application channel (BIMM Direct vs Oxford International)',
        detail: 'Entry requires an honours degree at 2:2 or above (or overseas equivalent). Applicants from the UK, Europe, USA, mainland China, Hong Kong, Armenia, Azerbaijan, Cyprus, Georgia, Russia or Turkey apply directly to BIMM; applicants from Africa, the Middle East, the rest of Asia, Oceania, Canada or Latin America/Caribbean apply via Oxford International.',
        action: 'Check your 2:2 degree equivalence and select the BIMM Direct or Oxford International portal matching your region',
        ways: [{
          id: 'rpl-or-contextual-postgraduate-entry',
          title: 'Recognition of Prior Learning (RPL) or contextual offer consideration',
          detail: 'BIMM states that Recognition of Prior Learning (RPL) is available for candidates with relevant academic, professional or experiential learning, alongside contextual offer consideration for eligible applicants.',
          sourceUrl: bimmMscIbm,
          checked: reviewedWave9a,
          action: 'Prepare professional/experiential evidence if requesting Recognition of Prior Learning (RPL) at BIMM',
        }],
      },
      {
        id: 'bimm-msc-ibm-ielts',
        kind: 'ielts',
        title: 'IELTS 6.0 overall with minimum 6.0 in Reading & Writing and 5.5 in Speaking & Listening',
        detail: 'MSc International Business Management specifies IELTS 6.0 overall with at least 6.0 in Reading and Writing and 5.5 in Speaking and Listening (or an accepted BIMM/UKVI CEFR B2 equivalent).',
        action: 'Confirm your IELTS score reaches 6.0 overall with >= 6.0 in Reading and Writing and >= 5.5 in Speaking and Listening',
        ielts: { overall: 6, eachBand: 5.5 },
      },
    ]),
  },

  // ── Australia & New Zealand (1) ───────────────────────────────────────────
  {
    id: 'ipu-nz-bachelor-contemporary-international-studies',
    collegeSlug: 'ipu-new-zealand',
    university: 'IPU New Zealand',
    name: 'Bachelor of Contemporary International Studies (BCIS — 3 Years, 360 Credits)',
    region: 'australia-nz',
    officialUrl: ipuBcis,
    scope: 'NZQA-accredited three-year (24-paper) interdisciplinary undergraduate degree in Palmerston North with majors in International Business, International Relations, Japanese Studies, and TESOL & Language Studies.',
    intake: '2027 Semester Intakes',
    reviewed: reviewedWave9a,
    rules: [
      ...from(ipuDomesticReqs, [{
        id: 'nz-ue-or-overseas-high-school',
        kind: 'confirm',
        title: 'New Zealand University Entrance (NCEA Level 3) or overseas 12-year high school graduation',
        detail: 'Domestic Level 7 entrants meet NZQA University Entrance (NCEA Level 3 with >=14 credits in each of three approved subjects, >=10 Level 1+ Numeracy credits, and >=10 Level 2+ Literacy credits: 5 Reading + 5 Writing), while international applicants require graduation from high school in their home country (minimum 12 years of primary/secondary education or equivalent).',
        action: 'Verify your NCEA Level 3 University Entrance credits (domestic) or 12-year secondary graduation certificate (international)',
        ways: [{
          id: 'adult-20-plus-or-discretionary-entry',
          title: 'Domestic Adult Admission (turning 20 before start date) or IB/Cambridge/Discretionary assessment',
          detail: 'New Zealand or Australian citizens and permanent residents turning 20 before programme start may apply under Adult Admission (with a recommended Director – Academic interview), and IB, Cambridge or overseas qualifications are assessed individually.',
          sourceUrl: ipuDomesticReqs,
          checked: reviewedWave9a,
          action: 'Contact IPU New Zealand for Adult Admission (age 20+ NZ/AU citizens & PRs) or individual IB/Cambridge assessment',
        }],
      }]),
      ...from(ipuBcis, [{
        id: 'ipu-bcis-english',
        kind: 'ielts',
        title: 'International English: IELTS Academic 6.0 with no band lower than 5.5 (or accepted equivalent)',
        detail: 'International BCIS applicants must present IELTS (Academic) 6.0 overall with no band lower than 5.5, or an equivalent score on an acceptable international English proficiency test.',
        action: 'Submit IELTS Academic 6.0 (no band < 5.5) or an accepted equivalent English test report to IPU New Zealand',
        ielts: { overall: 6, eachBand: 5.5 },
        ways: [{
          id: 'nzcel-level-4-pathway',
          title: 'New Zealand Certificate in English Language (Level 4)',
          detail: 'IPU New Zealand’s BCIS entry criteria explicitly accept completion of the New Zealand Certificate in English Language (Level 4) in place of IELTS Academic 6.0.',
          sourceUrl: ipuBcis,
          checked: reviewedWave9a,
          action: 'Use a completed NZCEL (Level 4) certificate if entering BCIS through New Zealand’s national English framework',
        }],
      }]),
    ],
  },

  // ── United States (1) ─────────────────────────────────────────────────────
  {
    id: 'unmc-graduate-studies-international',
    collegeSlug: 'university-of-nebraska-medical-center',
    university: 'University of Nebraska Medical Center',
    name: 'Graduate Studies Master’s & Doctoral Programmes (MS, PhD & IGPBS)',
    region: 'usa',
    officialUrl: unmcSteps,
    scope: 'Research Master’s and PhD admissions through the UNMC Office of Graduate Studies in Omaha, Nebraska, covering degree equivalence, English testing and F-1/J-1 SEVIS financial documentation.',
    intake: 'Fall & Programme Deadlines',
    reviewed: reviewedWave9a,
    rules: [
      ...from(unmcFin, [{
        id: 'degree-equivalence-and-i20-financial-proof',
        kind: 'prepare',
        title: 'US 4-year bachelor’s equivalence and post-recommendation USD 32,300 Year-1 financial proof for I-20/DS-2019',
        detail: 'Applicants submit academic transcripts demonstrating equivalence to a 4-year US bachelor’s degree. After an admission recommendation, F-1/J-1 students funding any part of Year 1 must document USD 32,300 estimated first-year support (covering non-resident tuition, USD 14,000 estimated living expenses, mandatory fees and health insurance) before SEVIS I-20 issuance.',
        action: 'Prepare official transcripts and, if self/family/sponsor-funded, bank or scholarship letters covering the USD 32,300 Year-1 estimate',
        ways: [{
          id: 'full-graduate-assistantship-coverage',
          title: 'Graduate Assistantship covering full first-year costs (waives separate financial proof)',
          detail: 'UNMC Graduate Studies states that international students awarded a Graduate Assistantship covering the cost of the first year are not required to submit additional financial evidence for I-20 issuance.',
          sourceUrl: unmcFin,
          checked: reviewedWave9a,
          action: 'Check whether your admitting UNMC department or PhD track includes a full-support Graduate Assistantship',
        }],
      }]),
      ...from(unmcEng, [{
        id: 'unmc-grad-english-proficiency',
        kind: 'ielts',
        title: 'Official English (<=2 yrs): IELTS Academic 6.5, TOEFL iBT 85 / new 4.5 (code 6896; no MyBest) or DET 120 (IGPBS: IELTS 7.0)',
        detail: 'Non-native English speakers submit official scores <=2 years old (no photocopies; TOEFL MyBest not accepted; ETS code 6896): IELTS Academic 6.5, TOEFL old iBT 85 or new iBT 4.5, or Duolingo 120. Note that the Interdisciplinary Graduate Program in Biomedical Sciences (IGPBS) requires IELTS Academic 7.0, TOEFL old iBT 95 (min 20 each) or new iBT 5.0, or Duolingo 130.',
        action: 'Send official IELTS 6.5 (7.0 for IGPBS), TOEFL 85/4.5 (ETS 6896) or Duolingo 120 (130 for IGPBS) directly to UNMC Graduate Studies',
        ielts: { overall: 6.5 },
        ways: [{
          id: 'us-or-official-english-country-exemption',
          title: 'Exemption form for >=1 academic year at a US university or study in a country where English is the sole official language',
          detail: 'Applicants who have studied at a university inside the US for at least one academic year, or attended a university in a country where English is the only official language (such as the UK, Australia or Canada excluding Quebec; medium of instruction alone does not qualify), may submit UNMC’s online exemption request form.',
          sourceUrl: unmcEng,
          checked: reviewedWave9a,
          action: 'Submit UNMC Graduate Studies’ online English exemption form if you meet the >=1-year US or sole-official-English country rule',
        }],
      }]),
    ],
  },

  // ── Canada (1) ────────────────────────────────────────────────────────────
  {
    id: 'nbcc-full-time-diploma-programmes',
    collegeSlug: 'new-brunswick-community-college',
    university: 'New Brunswick Community College',
    name: 'Full-Time College Diploma & Certificate Programmes',
    region: 'canada',
    officialUrl: nbccApply,
    scope: 'Fall 2027 full-time admission across NBCC’s six New Brunswick campuses (Fredericton, Moncton, Saint John, Miramichi, St. Andrews and Woodstock) for Canadian/PR, State of Maine and International applicants.',
    intake: 'Fall 2027 (Open Now)',
    reviewed: reviewedWave9a,
    rules: [
      ...from(nbccIntl, [{
        id: 'program-availability-and-ircc-cip-pgwp-check',
        kind: 'confirm',
        title: 'Open-programme seat check and IRCC CIP Post-Graduation Work Permit (PGWP) field verification',
        detail: 'Fall 2027 applications are open to Canadian, Permanent Resident and International applicants (certain programmes are restricted to domestic applicants). International students planning to seek a Canadian Post-Graduation Work Permit should check NBCC’s published CIP-matched PGWP Eligible Fields of Study list and verify current IRCC study-permit rules on Canada.ca before applying.',
        action: 'Confirm your NBCC programme is open to your applicant group and check NBCC’s CIP-matched PGWP eligibility list',
      }]),
      ...from(nbccLang, [{
        id: 'nbcc-english-proficiency',
        kind: 'ielts',
        title: 'English (<=2 yrs): IELTS Academic/Online 6.0 (min 5.5; no OSR), TOEFL 80 (min 18) / 4.0, PTE 65 (min 60), DET 100 or CAEL 60',
        detail: 'International and PR applicants whose first language is not English submit a test <=2 years old (Pharmacy Technician follows separate CPRC rules): IELTS Academic/Online 6.0 (min 5.5; One Skill Retake NOT accepted), TOEFL iBT/Home 80 (min 18) or new 4.0 (min 4.0; ETS code 3027), PTE Academic 65 (min 60), Duolingo 100 (min 90), CAEL 60, Cambridge C1 Advanced 169, or Oxford ELLT Digital 6 (min 5 within one week).',
        action: 'Submit a valid IELTS 6.0 (min 5.5, single sitting), TOEFL 80/4.0 (code 3027), PTE 65, DET 100 or CAEL 60 score',
        ielts: { overall: 6, eachBand: 5.5 },
        ways: [{
          id: 'english-schooling-or-nbcc-language-pathway',
          title: '3-year English high school, NB English 121/122 >=70%, 1-year post-secondary in English, or partner EAP pathway',
          detail: 'NBCC exempts applicants whose first language is English, or who completed >=3 years of English secondary education within the last 2 years, English 122/121 (or NB equivalent) >=70%, >=1 year at a recognised English post-secondary institution within 2 years, or an approved pathway (such as UNB Saint John College EAP Level 5 >=75%, MLLC Level 5 >=75%, OIDI Level 6, ILSC Intermediate 4, CLLC Level 6 or ICEAP Level 6).',
          sourceUrl: nbccLang,
          checked: reviewedWave9a,
          action: 'Check NBCC’s language exemptions or approved EAP partner pathways if applying without a standalone English test',
        }],
      }]),
    ],
  },

  // ── Middle East (2) ───────────────────────────────────────────────────────
  {
    id: 'cua-ajman-bba',
    collegeSlug: 'city-university-ajman',
    university: 'City University Ajman',
    name: 'Bachelor of Business Administration (BBA)',
    region: 'middle-east',
    officialUrl: cuaBba,
    scope: 'CAA-licensed undergraduate Bachelor of Business Administration admission at City University Ajman for UAE Ministry of Education and international secondary-curriculum graduates.',
    intake: 'Fall & Spring Semesters',
    reviewed: reviewedWave9a,
    rules: from(cuaBba, [
      {
        id: 'high-school-and-uae-moe-equivalency',
        kind: 'prepare',
        title: 'Attested UAE secondary certificate (Advanced, Elite or General Track) or UAE MOE equivalency letter',
        detail: 'Applicants require completion of high school in the UAE Advanced, Elite or General Track attested by the UAE Ministry of Education (MOE), or an attested foreign high-school transcript accompanied by a UAE MOE Certificate of Equivalency.',
        action: 'Obtain UAE MOE attestation (for UAE curricula) or a UAE MOE equivalency letter for international secondary diplomas',
      },
      {
        id: 'cua-bba-english-requirement',
        kind: 'ielts',
        title: 'IELTS Academic 5.0, TOEFL iBT 61 or TOEFL PBT 500 (valid <=2 years)',
        detail: 'Applicants from non-MOE, non-English-medium curricula submit a valid (<=2 years) IELTS Academic 5.0, TOEFL iBT 61, TOEFL Paper-Based 500 or recognised equivalent.',
        action: 'Provide a valid IELTS Academic 5.0, TOEFL iBT 61 or PBT 500 certificate (<=2 years old)',
        ielts: { overall: 5 },
        ways: [
          {
            id: 'moe-80-english-or-english-curriculum',
            title: 'English-based secondary curriculum, UAE MOE 80% high-school English or 70% CUA English placement test',
            detail: 'Students graduating from an English-based curriculum require no extra test, while UAE MOE curriculum students satisfy English with >=80% in high-school English or >=70% on CUA’s university-administered English test.',
            sourceUrl: cuaBba,
            checked: reviewedWave9a,
            action: 'Verify whether your English-medium school or >=80% UAE MOE English grade meets CUA’s direct proficiency rule',
          },
          {
            id: 'cua-intensive-english-conditional-entry',
            title: 'Conditional admission via CUA’s Intensive English Program (up to 2 semesters to score >=70%)',
            detail: 'Applicants below minimum English scores may enter conditionally in CUA’s Intensive English Program (IEP) alongside one or two permitted introductory General Education courses (such as Computer Fundamentals, UAE Studies or College Mathematics), with up to two semesters to pass IEP at >=70%.',
            sourceUrl: cuaBba,
            checked: reviewedWave9a,
            action: 'Review CUA’s two-semester Intensive English Program (IEP) conditional route if applying before reaching IELTS 5.0',
          },
        ],
      },
    ]),
  },
  {
    id: 'cua-ajman-bds-dentistry',
    collegeSlug: 'city-university-ajman',
    university: 'City University Ajman',
    name: 'Bachelor of Dental Surgery (BDS)',
    region: 'middle-east',
    officialUrl: cuaBds,
    scope: 'Undergraduate Bachelor of Dental Surgery (BDS) admission at City University Ajman, including science/mathematics proficiency, clinical fitness and seat-reservation rules.',
    intake: 'Annual Dentistry Intake',
    reviewed: reviewedWave9a,
    rules: from(cuaBds, [
      {
        id: 'advanced-elite-stream-and-90-percent-sciences',
        kind: 'confirm',
        title: 'Advanced/Elite high-school stream (or MOE equivalency) plus >=90% in two sciences (Physics/Chemistry/Biology) & Maths',
        detail: 'BDS requires completion of the UAE Advanced or Elite Track (or international equivalent with UAE MOE equivalency), Basic Life Support and Health Fitness certificates, a non-refundable AED 1,500 admission fee and a deductible AED 20,000 seat reservation deposit, plus >=90% in two of the three sciences (Physics, Chemistry, Biology) and in Mathematics.',
        action: 'Check your Advanced/Elite stream equivalency and >=90% marks in two sciences plus Mathematics (and prepare BLS & Health Fitness certificates)',
        ways: [{
          id: 'cua-science-math-exam-or-remedial-70',
          title: 'Below 90% in sciences/Maths: >=70% on CUA subject test or >=70% in non-credit remedial courses',
          detail: 'Applicants below 90% in two of Physics/Chemistry/Biology or in Mathematics may still qualify by passing a university-administered test at >=70% in the relevant subjects or achieving >=70% in non-credit remedial courses at CUA.',
          sourceUrl: cuaBds,
          checked: reviewedWave9a,
          action: 'Arrange CUA’s 70%-threshold science/mathematics test or remedial coursework if your school science/math average is below 90%',
        }],
      },
      {
        id: 'cua-bds-english',
        kind: 'ielts',
        title: 'English proficiency: IELTS Academic 5.0, TOEFL iBT 61 or TOEFL PBT 500 (or >=80% MOE English)',
        detail: 'Non-MOE, non-English-curriculum BDS applicants present IELTS Academic 5.0, TOEFL iBT 61 or TOEFL PBT 500 (valid <=2 years); UAE MOE students may present >=80% high-school English or >=70% on CUA’s test, and conditional IEP entry (up to 2 semesters to pass at >=70%) is available.',
        action: 'Submit IELTS Academic 5.0 / TOEFL iBT 61 (<=2 years) or confirm your MOE >=80% / English-curriculum eligibility',
        ielts: { overall: 5 },
      },
    ]),
  },

  // ── India (3) ─────────────────────────────────────────────────────────────
  {
    id: 'iim-shillong-pgp-mba',
    collegeSlug: 'iim-shillong',
    university: 'Indian Institute of Management Shillong',
    name: 'Post Graduate Program in Management (PGP — 2-Year Full-Time Residential MBA)',
    region: 'india',
    officialUrl: iimShillongPgp,
    scope: 'Two-year full-time residential MBA admission at IIM Shillong (Umsawli campus, Meghalaya) across Domestic CAT and Overseas GMAT channels.',
    intake: 'June Registration (Apply Aug–Mar)',
    reviewed: reviewedWave9a,
    rules: from(iimShillongPgp, [
      {
        id: 'bachelor-50-percent-and-cat-pi',
        kind: 'confirm',
        title: 'Recognised Bachelor’s degree >=50% (45% SC/ST/DA) plus valid CAT shortlist & Personal Interaction',
        detail: 'Candidates require a recognised Bachelor’s degree (or final-year standing) with at least 50% marks or equivalent CGPA (45% for SC, ST and Differently Abled categories). Domestic applicants must hold a valid CAT score meeting IIM Shillong’s shortlisting cutoffs (mid-January shortlist; Feb–Apr Personal Interaction across centres).',
        action: 'Verify >=50% (45% SC/ST/DA) undergraduate eligibility and register for CAT at iimcat.ac.in (typically opening in August)',
        ways: [{
          id: 'overseas-gmat-focus-640-route',
          title: 'Overseas Candidate GMAT route: GMAT Focus >=640 or 10th Ed >=690 (USD 100 fee & online PI)',
          detail: 'Candidates residing outside India unable to sit CAT may apply in the March overseas window (USD 100 fee; online Personal Interaction) with GMAT Focus Edition >=640 or GMAT 10th Edition >=690; Indian passport holders applying via this route must have lived, worked or studied outside India continuously for >=12 months by December 31.',
          sourceUrl: iimShillongPgp,
          checked: reviewedWave9a,
          action: 'Target GMAT Focus >=640 (and verify the 12-month overseas residency rule if holding an Indian passport) for the March overseas window',
        }],
      },
    ]),
  },
  {
    id: 'iim-shillong-ipm-5-year',
    collegeSlug: 'iim-shillong',
    university: 'Indian Institute of Management Shillong',
    name: 'Five-Year Integrated Program in Management (IPM)',
    region: 'india',
    officialUrl: iimShillongIpm,
    scope: 'Five-year dual-phase residential undergraduate-to-MBA programme at IIM Shillong for Class XII school-leavers with Mathematics or Applied Mathematics.',
    intake: 'September Start (Apply May)',
    reviewed: reviewedWave9a,
    rules: from(iimShillongIpm, [
      {
        id: 'class-10-12-70-percent-maths-and-ipmat',
        kind: 'confirm',
        title: 'Class X & XII >=70% (65% SC/ST/DA), Class XI & XII Mathematics/Applied Maths, age limit & IPMAT (IIM Indore)',
        detail: 'Domestic applicants need >=70% in both Class X and Class XII (65% for SC/ST/DA), compulsory Mathematics or Applied Mathematics in BOTH Class XI and Class XII, compliance with the published cohort birth-date cutoff (with 5-year SC/ST/DA relaxation), and a valid IIM Indore IPMAT score followed by Personal Interview (INR 2,000 fee; INR 1,000 SC/ST/DA/EWS).',
        action: 'Confirm Mathematics/Applied Maths in Classes XI & XII, >=70% (65% reserved) board marks, IIM Indore IPMAT registration and May IIM Shillong filing',
        ways: [{
          id: 'international-applicant-sat-1300',
          title: 'International Applicant route via SAT >=1,300 out of 1,600',
          detail: 'Overseas/international IPM candidates may apply using a valid SAT score of at least 1,300 out of 1,600 within IIM Shillong’s published validity window in place of IPMAT for Personal Interview shortlisting.',
          sourceUrl: iimShillongIpm,
          checked: reviewedWave9a,
          action: 'Present a valid SAT score >=1,300/1,600 if applying to IIM Shillong IPM as an international candidate',
        }],
      },
    ]),
  },
  {
    id: 'nfsu-gandhinagar-csas-and-international',
    collegeSlug: 'nfsu-gandhinagar',
    university: 'National Forensic Sciences University',
    name: 'Integrated, Undergraduate & Postgraduate Forensic Science Programmes',
    region: 'india',
    officialUrl: nfsuNational,
    scope: 'Central statutory Institution of National Importance admissions headquartered in Gandhinagar across CSAS, Non-CSAS (Law & Medico-Legal) and Samarth International/CIWGC portals.',
    intake: 'Academic Year Admissions',
    reviewed: reviewedWave9a,
    rules: [
      ...from(nfsuNational, [{
        id: 'csas-versus-non-csas-national-portals',
        kind: 'confirm',
        title: 'Select CSAS Portal (most NFSU schools) vs Non-CSAS Portal (School of Law & School of Medico-Legal Studies)',
        detail: 'National (Indian) applicants apply through NFSU’s CSAS Admission Portal for all schools except the School of Law and the School of Medico-Legal Studies, which use NFSU’s separate Non-CSAS Admission Portal.',
        action: 'Verify whether your target NFSU degree falls under the CSAS Admission Portal or the Law/Medico-Legal Non-CSAS Portal',
      }]),
      ...from(nfsuIntl, [{
        id: 'international-and-ciwgc-samarth-portal',
        kind: 'prepare',
        title: 'Separate Samarth portal (nfsufsradm.samarth.edu.in) for International & CIWGC applicants',
        detail: 'International nationals and Children of Indian Workers in Gulf Countries (CIWGC) must NOT use the national applicant link; they submit applications for integrated degrees (such as B.Sc.–M.Sc. Forensic Science and BBA–MBA) and Post Graduate Professional Diplomas via nfsufsradm.samarth.edu.in.',
        action: 'File International or CIWGC applications exclusively through nfsufsradm.samarth.edu.in and verify Indian student-visa requirements',
      }]),
    ],
  },

  // ── East & Southeast Asia (3) ─────────────────────────────────────────────
  {
    id: 'eduhk-bachelor-international-qualifications',
    collegeSlug: 'education-university-of-hong-kong',
    university: 'The Education University of Hong Kong',
    name: 'Undergraduate Bachelor’s Degree Programmes (International / Non-Local Route)',
    region: 'east-southeast-asia',
    officialUrl: eduhkNonlocal,
    scope: '2027/28 non-local undergraduate admission across UGC-funded BEd and multidisciplinary BA/BSocSc/BSc programmes at EdUHK (Tai Po campus, Hong Kong SAR). Applications open early October 2026.',
    intake: '2027/28 Entry (Opens Oct 2026)',
    reviewed: reviewedWave9a,
    rules: from(eduhkNonlocal, [
      {
        id: 'grade-12-international-qualification-and-interview',
        kind: 'confirm',
        title: 'Full-time Grade 12 + GCE AL (3xD) / IB (code 004307) / SAT 1,190 (code 7380) / ACT 24 / national diploma & interview',
        detail: 'General Entrance Requirements accept GCE AL/IAL (3 AL >=D or 2 AL + 2 ASL >=D, excluding Chinese/English), IB Diploma (institution code 004307), single-sitting SAT >=1,190/1,600 (code 7380), US High School Diploma + ACT >=24 or 2 AP >=3, ATAR >=80, Canadian Grade 12 (5–6 courses >=70%), or country secondary credentials, plus shortlisted admission interviews (Chinese-medium programmes also require Chinese proficiency).',
        action: 'Match your Grade 12 qualification on EdUHK’s country list, send official IB (004307) or SAT (7380) reports and prepare for interviews',
      },
      {
        id: 'eduhk-english-general-requirements',
        kind: 'ielts',
        title: 'In-centre IELTS Academic 6.0 (no OSR), TOEFL iBT 80 / 4 (code 5225; no MyBest/ITP) or PTE Academic 62',
        detail: 'Accepted test-centre scores within 2 years (IELTS One Skill Retake, TOEFL ITP and TOEFL MyBest are NOT accepted): IELTS Academic 6.0, TOEFL iBT 80 (pre-21 Jan 2026) or 4 (from 21 Jan 2026; code 5225), PTE Academic 62, or Cambridge C1 Advanced/C2 Proficiency Grade C (180+).',
        action: 'Submit an in-centre IELTS Academic 6.0 (without OSR), TOEFL iBT 80/4 (code 5225) or PTE 62 within 2 years of test date',
        ielts: { overall: 6 },
        ways: [{
          id: 'ib-sat-act-ap-or-igcse-english-alternatives',
          title: 'IB English 4/5, SAT EBRW 590, ACT Eng & Read 23 (code 3642), AP English 4 or IGCSE/GCSE/O-Level C/4',
          detail: 'EdUHK also accepts IB English A HL/SL 4 or English B HL 4 / SL 5, SAT Evidence-Based Reading & Writing >=590, single-sitting ACT English >=23 AND Reading >=23 (code 3642), AP English Language or Literature >=4 (code 7380), GCE AS/AL English E, or IGCSE/GCSE/O-Level English C/4.',
          sourceUrl: eduhkNonlocal,
          checked: reviewedWave9a,
          action: 'Check whether your IB, SAT EBRW 590, ACT 23/23, AP 4 or IGCSE/GCSE C/4 English result satisfies EdUHK’s requirement',
        }],
      },
    ]),
  },
  {
    id: 'okayama-discovery-global-learners',
    collegeSlug: 'okayama-university',
    university: 'Okayama University',
    name: 'Discovery Program for Global Learners (GDP — English-Medium Undergraduate)',
    region: 'east-southeast-asia',
    officialUrl: okayamaGdp,
    scope: 'English-medium interdisciplinary bachelor’s admission at Okayama University (Tsushima campus): Period 1 covers April & October 2027 (closed 15 Oct 2026); Period 2 covers October 2027 (21 Dec 2026 – 8 Jan 2027, 17:00 JST).',
    intake: 'Oct 2027 Period 2 (by 8 Jan 2027)',
    reviewed: reviewedWave9a,
    validThrough: '2027-01-08',
    rules: from(okayamaGdp, [
      {
        id: 'twelve-year-curriculum-or-international-diploma',
        kind: 'confirm',
        title: '12-year schooling, IB, Abitur, Baccalauréat, GCE/IAL A-Levels or WASC/CIS/ACSI/NEASC/Cognia/COBIS school',
        detail: 'Applicants must complete (or expect to complete by March 31 / September 30, 2027) 12 years of formal schooling, a MEXT-designated preparatory/equivalent track, IB, Abitur, Baccalauréat, GCE/International A-Levels, European Baccalaureate, or a 12-year school accredited by WASC, CIS, ACSI, NEASC, Cognia or COBIS, and be eligible for Japanese university residence status.',
        action: 'Verify your 12-year or international diploma eligibility before the Period 2 window (21 Dec 2026 – 8 Jan 2027, 17:00 JST)',
        ways: [{
          id: 'pre-application-individual-eligibility-screening',
          title: 'Individual admissions eligibility screening (age 18+, apply in advance — Period 2 deadline 20 Nov 2026)',
          detail: 'Applicants aged 18+ from non-standard or <12-year curricula without a MEXT-designated preparatory course must request individual admissions eligibility screening from the Discovery Office well ahead of the main application window.',
          sourceUrl: okayamaGdp,
          checked: reviewedWave9a,
          action: 'Contact admission_discovery@adm.okayama-u.ac.jp ahead of the pre-screening deadline if your school system has fewer than 12 years',
        }],
      },
      {
        id: 'dual-online-and-registered-airmail-arrival',
        kind: 'prepare',
        title: 'Mandatory dual submission: online application PLUS registered airmail/kakitome sealed transcripts by 17:00 JST',
        detail: 'Both online entries AND physical postal documents (graduation/expected-graduation certificate, sealed multi-year secondary transcripts signed across the flap with English/Japanese translations if needed, reference form and optional SAT/ACT/EJU copies) must physically reach Kita-ku, Okayama via DHL/FedEx/EMS/registered airmail (or kakitome in Japan) by 17:00 JST on the closing date.',
        action: 'Dispatch sealed transcripts and forms by tracked airmail/EMS early so they arrive in Okayama before 8 January 2027 (17:00 JST)',
      },
    ]),
  },
  {
    id: 'kobe-gsics-english-masters',
    collegeSlug: 'kobe-university',
    university: 'Kobe University',
    name: 'English-Taught Master’s Course (Graduate School of International Cooperation Studies)',
    region: 'east-southeast-asia',
    officialUrl: kobeGsics,
    scope: 'October-entry English-taught Master’s admission at Kobe University’s Graduate School of International Cooperation Studies (GSICS, Rokkodai campus). AY 2027 application window runs 26 March – 6 April 2027.',
    intake: 'October Entry (Apply 26 Mar–6 Apr 2027)',
    reviewed: reviewedWave9a,
    validThrough: '2027-04-06',
    rules: from(kobeGsics, [
      {
        id: 'online-only-upload-and-revised-ay2027-consent-rule',
        kind: 'prepare',
        title: 'Online-only upload (26 Mar – 6 Apr 2027) with Research Proposal & recommendation (no prior supervisor consent except ADB-JSP)',
        detail: 'GSICS conducts online-only document upload during 26 March – 6 April 2027 (postal submission is not required at application). From the AY 2027 entrance exam, a prospective supervisor’s Letter of Consent is no longer required for regular applicants—only ADB-JSP scholarship applicants require exception documents.',
        action: 'Draft your GSICS Research Proposal, arrange your recommendation letter and upload all files online between 26 March and 6 April 2027',
        ways: [{
          id: 'scholarship-based-gsics-admission',
          title: 'Scholarship-based GSICS admission (including ADB–Japan Scholarship Program exceptions)',
          detail: 'GSICS offers separate scholarship-based admission guidelines (including ADB-JSP, where prior consent/specific forms still apply alongside separate deadlines).',
          sourceUrl: kobeGsics,
          checked: reviewedWave9a,
          action: 'Check GSICS’s scholarship-based admission page early if applying via ADB-JSP or pre-enrollment scholarship tracks',
        }],
      },
    ]),
  },

  // ── Russia & CIS (2) ──────────────────────────────────────────────────────
  {
    id: 'ysmu-yerevan-foreign-citizens-medicine',
    collegeSlug: 'yerevan-state-medical-university',
    university: 'Yerevan State Medical University after Mkhitar Heratsi',
    name: 'General Medicine (6 Years) & Stomatology (5 Years) — English-Medium Foreign Citizens',
    region: 'russia',
    officialUrl: ysmuForeign,
    scope: 'English-medium first-year foreign-citizen admission to General Medicine (6 years), Stomatology (5 years) and Pharmacy (4 years) at YSMU in Yerevan via Armenia’s centralised fs.emis.am platform.',
    intake: 'Autumn Intake (fs.emis.am Jun–Sep)',
    reviewed: reviewedWave9a,
    rules: from(ysmuForeign, [
      {
        id: 'fs-emis-am-and-two-science-exams',
        kind: 'courses',
        title: 'fs.emis.am registration plus passing two YSMU entrance exams chosen from Physics, Chemistry and Biology',
        detail: 'Foreign citizens holding secondary or secondary vocational education submit applications through Armenia’s Ministry portal (fs.emis.am, typically late June to 30 September) and pass two secondary-level entrance exams of their choice out of Physics, Chemistry and Biology.',
        action: 'Register on fs.emis.am during the summer window and prepare for two YSMU entrance exams from Physics, Chemistry and Biology',
        courses: {
          options: ['Biology', 'Chemistry', 'Physics'],
          groups: [
            ['Biology', 'Chemistry'],
            ['Biology', 'Physics'],
            ['Chemistry', 'Physics'],
          ],
        },
        ways: [{
          id: 'ysmu-preparatory-department-route',
          title: 'YSMU Department of Foreign Students’ Preparatory Education (if unable to travel for exams or needing foundation)',
          detail: 'Foreign applicants who do not pass the entrance tests, or who cannot sit them in person due to lacking a travel visa to Armenia, may apply to YSMU’s Department of Foreign Students’ Preparatory Education.',
          sourceUrl: ysmuForeign,
          checked: reviewedWave9a,
          action: 'Consider YSMU’s Preparatory Education department if you need foundation science study or cannot travel for the entrance exams',
        }],
      },
    ]),
  },
  {
    id: 'aua-yerevan-graduate-admissions',
    collegeSlug: 'american-university-of-armenia',
    university: 'American University of Armenia',
    name: 'Master’s Degree Programmes (WSCUC-Accredited Graduate Admissions)',
    region: 'russia',
    officialUrl: auaGrad,
    scope: 'Holistic English-medium Master’s and LL.M. admission at the American University of Armenia in Yerevan for domestic and international bachelor’s graduates.',
    intake: 'Early, Regular & Rolling Deadlines',
    reviewed: reviewedWave9a,
    rules: from(auaGrad, [
      {
        id: 'undergraduate-diploma-and-armenic-recognition',
        kind: 'prepare',
        title: 'Undergraduate diploma/transcript and advance ARMENIC academic recognition for non-Armenian degrees',
        detail: 'Applicants upload their undergraduate diploma (or final-year enrolment letter) and cumulative GPA transcript; international degree holders must verify their undergraduate credentials in advance through ARMENIC (Armenia’s National Information Center for Academic Recognition) and present original graduation documents before classes start.',
        action: 'Initiate ARMENIC credential verification early if your bachelor’s degree was earned outside Armenia',
      },
      {
        id: 'english-and-program-specific-gre-gmat-lsat',
        kind: 'confirm',
        title: 'TOEFL iBT (4151) / IELTS Academic (<2 yrs) plus GRE (0676) / GMAT (0284) / LSAT (<5 yrs) where required',
        detail: 'All applicants prove English via official TOEFL iBT (code 4151) or IELTS Academic (<2 years old), an approved waiver at apply.aua.am, or the computer-adaptive AUA Standardized English Assessment. MSE, MSMA, MEIESM, MSCIS and MPH require GRE General (0676) or GMAT quantitative (0284) (<5 years) or the paper-based AUA Internal Assessment for GST; LL.M. requires LSAT; MATEFL, MAHRSJ, MAIRD, MPA, MAMJ, MAE and MBA require no GRE/GMAT/LSAT.',
        action: 'Send TOEFL iBT (4151) or IELTS scores and check whether your AUA Master’s track requires GRE/GMAT/LSAT or is test-free',
        ways: [{
          id: 'aua-internal-assessments-or-exam-waivers',
          title: 'AUA Standardized English Assessment, AUA Internal Assessment for GST, or apply.aua.am exam waivers',
          detail: 'Eligible applicants may sit AUA’s computer-adaptive English assessment or two-part quantitative GST internal exam, or apply at apply.aua.am for English or GRE/GMAT/LSAT waivers (including GPA/statistics waivers on quantitative tracks).',
          sourceUrl: auaGrad,
          checked: reviewedWave9a,
          action: 'Check apply.aua.am waiver rules or register for AUA’s internal English/GST assessments if applying without external test scores',
        }],
      },
    ]),
  },
];
