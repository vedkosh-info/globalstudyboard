// Server-side programme evidence. Each entry points back to the existing university
// profile. A review covers only the listed checks, for the route in scope.
import type { CheckProgramme, CheckRule } from './application-check';
import { WAVE5A_PROGRAMMES } from './application-check-wave5a-catalogue';
import { WAVE7A_PROGRAMMES } from './application-check-wave7a-catalogue';
import { WAVE8A_PROGRAMMES } from './application-check-wave8a-catalogue';
import { WAVE9A_PROGRAMMES } from './application-check-wave9a-catalogue';
import { WAVE10A_PROGRAMMES } from './application-check-wave10a-catalogue';
import { WAVE11A_PROGRAMMES } from './application-check-wave11a-catalogue';
import { WAVE12A_PROGRAMMES } from './application-check-wave12a-catalogue';
import { WAVE13A_PROGRAMMES } from './application-check-wave13a-catalogue';
import { WAVE14A_PROGRAMMES } from './application-check-wave14a-catalogue';
import { WAVE15A_PROGRAMMES } from './application-check-wave15a-catalogue';
import { WAVE16A_PROGRAMMES } from './application-check-wave16a-catalogue';
import { WAVE17A_PROGRAMMES } from './application-check-wave17a-catalogue';
import { WAVE18A_PROGRAMMES } from './application-check-wave18a-catalogue';
import { WAVE19A_PROGRAMMES } from './application-check-wave19a-catalogue';
import { WAVE20A_PROGRAMMES } from './application-check-wave20a-catalogue';
import { WAVE21A_PROGRAMMES } from './application-check-wave21a-catalogue';
import { WAVE22A_PROGRAMMES } from './application-check-wave22a-catalogue';
import { WAVE23A_PROGRAMMES } from './application-check-wave23a-catalogue';
import { WAVE24A_PROGRAMMES } from './application-check-wave24a-catalogue';
import { WAVE25A_PROGRAMMES } from './application-check-wave25a-catalogue';
import { WAVE26A_PROGRAMMES } from './application-check-wave26a-catalogue';
import { WAVE27A_PROGRAMMES } from './application-check-wave27a-catalogue';
import { WAVE28A_PROGRAMMES } from './application-check-wave28a-catalogue';
import { WAVE29A_PROGRAMMES } from './application-check-wave29a-catalogue';
import { WAVE30A_PROGRAMMES } from './application-check-wave30a-catalogue';
import { WAVE31A_PROGRAMMES } from './application-check-wave31a-catalogue';
import { WAVE32A_PROGRAMMES } from './application-check-wave32a-catalogue';
import { WAVE33A_PROGRAMMES } from './application-check-wave33a-catalogue';
import { WAVE34A_PROGRAMMES } from './application-check-wave34a-catalogue';
import { WAVE35A_PROGRAMMES } from './application-check-wave35a-catalogue';
import { WAVE36A_PROGRAMMES } from './application-check-wave36a-catalogue';
import { WAVE37A_PROGRAMMES } from './application-check-wave37a-catalogue';
import { WAVE38A_PROGRAMMES } from './application-check-wave38a-catalogue';

const reviewed = '2026-11-04';
const freshReview = '2026-11-29';
const melbourne = 'https://study.unimelb.edu.au/find/courses/graduate/master-of-data-science';
const ubc = 'https://masterdatascience.ubc.ca/admissions';
const nus = 'https://www.comp.nus.edu.sg/programmes/pg/mcs/application/';
const kth = 'https://www.kth.se/en/studies/master/machine-learning/entry-requirements-machine-learning-1.48539';
const iimb = 'https://www.iimb.ac.in/admissions/epgp-admissions/admission-process';
const mbzuai = 'https://mbzuai.ac.ae/academics/msc-programs/masters-in-ai-machine-learning';
const nu = 'https://nu.edu.kz/admissions/how-to-apply/masters/regular-admissions-masters/';
const oxford = 'https://www.ox.ac.uk/admissions/graduate/courses/msc-advanced-computer-science';
const stanford = 'https://www.cs.stanford.edu/admissions/graduate-application-checklists';

const aucklandBsc = 'https://www.auckland.ac.nz/en/study/study-options/find-a-study-option/bachelor-of-science-bsc.html';
const rmitBcs = 'https://www.rmit.edu.au/study-with-us/levels-of-study/undergraduate-study/bachelor-degrees/bachelor-of-computer-science-bp094';
const waterlooCs = 'https://uwaterloo.ca/future-students/programs/computer-science';
const waterlooOntario = 'https://uwaterloo.ca/future-students/admissions/admission-requirements/computer-science/high-school/domestic/ontario';
const waterlooEng = 'https://uwaterloo.ca/future-students/admissions/english-language-requirements';
const hkustIntl = 'https://join.hkust.edu.hk/admissions/international-qualifications';
const hkustJupas = 'https://join.hkust.edu.hk/admissions/jupas';
const wasedaSils = 'https://www.waseda.jp/fire/sils/en/applicants/admission/';
const aaltoDs = 'https://www.aalto.fi/en/study-options/data-science-bachelor-of-science-and-master-of-science-technology';
const uioDs = 'https://www.uio.no/english/studies/programmes/datascience-master/';
const uioDsAdm = 'https://www.uio.no/english/studies/programmes/datascience-master/admission/';
const nlsiuBallb = 'https://www.nls.ac.in/programme/ba-llb-hons/';
const iitmBs = 'https://study.iitm.ac.in/ds/academics.html';
const ausReqs = 'https://www.aus.edu/admissions/bachelors-degrees/application-requirements';
const hseDs = 'https://www.hse.ru/en/ba/data/';
const hseDsReqs = 'https://www.hse.ru/en/ba/data/requirements';
const durhamCs = 'https://www.durham.ac.uk/study/courses/computer-science-g400/';
const durhamUgApply = 'https://www.durham.ac.uk/study/undergraduate/how-to-apply/';
const imperialComp = 'https://www.imperial.ac.uk/study/courses/undergraduate/computing-beng/';
const tcdCs = 'https://www.tcd.ie/courses/undergraduate/courses/computer-science/';
const yaleApply = 'https://admissions.yale.edu/apply';
const yaleTesting = 'https://admissions.yale.edu/standardized-testing';
const princetonChecklist = 'https://admission.princeton.edu/apply/application-checklist';

// Reuse the precise evidence URL for rules supported by the same source.
function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map(rule => ({ ...rule, sourceUrl }));
}

export const PROGRAMMES: CheckProgramme[] = [
  {
    id: 'melbourne-data-science',
    collegeSlug: 'university-of-melbourne',
    university: 'University of Melbourne',
    name: 'Master of Data Science',
    region: 'australia-nz',
    officialUrl: melbourne,
    scope: 'March 2027 at Parkville. The degree, subject and English lines were read for applicants generally. Graduate Access Melbourne is the domestic route the page describes. Select your student type on Melbourne’s page.',
    intake: 'March 2027',
    reviewed: '2026-11-06', validThrough: '2026-11-30',
    rules: [
      ...from(melbourne + '/how-to-apply', [{
        id: 'syllabuses', kind: 'prepare', title: 'Course descriptions for your prerequisites',
        detail: 'For completed prerequisite subjects, the application asks for official syllabuses or subject descriptions in English.',
        action: 'Collect English syllabuses for your prerequisite subjects',
      }]),
      ...from(melbourne + '/entry-requirements', [
        {
          id: 'degree', kind: 'confirm', title: 'Bachelor’s degree and weighted average',
          detail: 'On the domestic view of the entry-requirements page, Melbourne asks for a bachelor’s degree, or an equivalent, in any discipline, with a weighted average of at least 65%. If the degree was studied elsewhere, Melbourne assesses that study and may adjust the final average. A grade-conversion calculator on the page is described as an indication. Meeting the minimum is not a selection decision. Select your student type on that page before you rely on the average.',
          action: 'Ask Melbourne how it reads your degree and weighted average',
          ways: [{
            id: 'graduate-access', title: 'Graduate Access Melbourne, for domestic applicants',
            detail: 'The entry-requirements page says Graduate Access Melbourne can consider domestic applicants whose marks are below the standard. The page presents that route for domestic applicants. This check does not apply it to a student-visa applicant.',
            sourceUrl: melbourne + '/entry-requirements', checked: '2026-11-06',
            action: 'If you are a domestic applicant, read the Graduate Access Melbourne conditions',
          }],
        },
        {
          id: 'subjects', kind: 'confirm', title: 'Programming, calculus and linear algebra',
          detail: 'Melbourne specifies a 12.5-point programming subject, MAST10006 Calculus 2 or an equivalent, and MAST10007 Linear Algebra or an equivalent. The university assesses prior study elsewhere.',
          action: 'Check which of your subjects Melbourne accepts as equivalents',
          ways: [
            {
              id: 'coursera-certificate', title: 'Named Coursera courses in Certificate Mode',
              detail: 'The entry-requirements page names approved Coursera courses and says they must be taken in Certificate Mode. For programming it names Python for Everybody Specialization, Learn to Program: The Fundamentals, and An Introduction to Interactive Programming in Python (Part 1). For Calculus 2 it names Mathematics for Machine Learning: Multivariate Calculus. For Linear Algebra it names Mathematics for Machine Learning: Linear Algebra. The page says these subjects may not meet the same prerequisites for other Melbourne courses. The university still confirms the course.',
              sourceUrl: melbourne + '/entry-requirements', checked: '2026-11-06',
              action: 'If you use a named Coursera course, keep the Certificate Mode record',
            },
            {
              id: 'community-access', title: 'Community Access Program single subjects',
              detail: 'The same page says Community Access Program single subjects may be used to meet a missing prerequisite. It also says this option is not available to student visa holders or applicants.',
              sourceUrl: melbourne + '/entry-requirements', checked: '2026-11-06',
              action: 'Read the Community Access Program limit before you rely on a single subject',
            },
          ],
        },
        {
          id: 'english', kind: 'ielts', title: 'IELTS Academic scores',
          detail: 'If you use IELTS Academic, compare your overall band with 6.5 and each skill with 6.0. Melbourne also lists other tests and recognised prior study.',
          action: 'Check the accepted English evidence for your Melbourne application',
          ielts: { overall: 6.5, eachBand: 6 },
          ways: [
            {
              id: 'other-english-tests', title: 'Other tests listed on the entry page',
              detail: 'Beside IELTS Academic, the entry-requirements page lists TOEFL, Pearson, Cambridge, LanguageCert and the Michigan English Test. Read that page for the minimum it states for each. This check does not convert those scores.',
              sourceUrl: melbourne + '/entry-requirements', checked: '2026-11-06',
              action: 'Compare another listed English test with the figure on Melbourne’s page',
            },
            {
              id: 'english-medium-study', title: 'Prior study taught and assessed in English',
              detail: 'The page accepts recognised prior study that was taught and assessed entirely in English. The university confirms whether that study qualifies. This check does not decide it.',
              sourceUrl: melbourne + '/entry-requirements', checked: '2026-11-06',
              action: 'Ask Melbourne whether your prior study meets the English-medium condition',
            },
          ],
        },
      ]),
    ],
  },
  {
    id: 'auckland-bsc-science',
    collegeSlug: 'university-of-auckland',
    university: 'University of Auckland',
    name: 'Bachelor of Science (BSc)',
    region: 'australia-nz',
    officialUrl: aucklandBsc,
    scope: 'Semester One 2027 (1 March 2027) or Semester Two 2027 (19 July 2027). Semester Two is not available for health majors used as a Year 1 pathway into clinical programmes. Covers both New Zealand school-leaver/tertiary routes and overseas secondary qualifications.',
    intake: 'Semester One 2027',
    reviewed: freshReview,
    rules: from(aucklandBsc, [
      {
        id: 'secondary-or-tertiary', kind: 'confirm', title: 'School-leaver or tertiary entry standard',
        detail: 'For New Zealand secondary-school applicants, the page lists University Entrance plus a rank score of 165 in NCEA, 170 in CIE or 26 in IB for most majors (200 in NCEA, 200 in CIE or 28 in IB for Cell and Molecular Bioscience, Exercise Science, Medicinal Chemistry, Nutrition, Pharmacology and Physiology). For overseas secondary-school qualifications, the 2027 section lists IB 26 or GCE A-Level BCC for most majors (IB 28 or GCE A-Level BBC for those six majors). Selection criteria are subject to University Council approval, and meeting minimum grades on an overseas or tertiary route does not decide an offer.',
        action: 'Check the 2027 rank score or overseas qualification requirement for your intended BSc major',
        ways: [
          {
            id: 'domestic-pathways', title: 'UTAS, Special Admission or Discretionary Entrance (NZ/AU citizens & PRs)',
            detail: 'For New Zealand or Australian citizens and permanent residents without formal University Entrance, the page lists the Undergraduate Targeted Admission Scheme (UTAS), Special Admission (if 20 or older on or before the first day of semester) and Discretionary Entrance (if under 20), plus foundation programmes.',
            sourceUrl: aucklandBsc, checked: freshReview,
            action: 'Read Auckland’s UTAS, Special Admission or Discretionary Entrance rules if you apply as a domestic student',
          },
          {
            id: 'tertiary-transfer', title: 'Prior tertiary study in New Zealand',
            detail: 'For applicants with at least one year of bachelor-degree or acceptable sub-degree study at a New Zealand tertiary institution, the 2027 section states a minimum GPA or GPE of 3.0 to be considered for most majors, or 3.5 for the six named health and bioscience majors.',
            sourceUrl: aucklandBsc, checked: freshReview,
            action: 'Compare your tertiary GPA or GPE with the 3.0 or 3.5 threshold on Auckland’s page',
          },
        ],
      },
      {
        id: 'english', kind: 'ielts', title: 'IELTS Academic for overseas secondary-school entry',
        detail: 'Under overseas secondary-school qualifications, the BSc page states IELTS Academic 6.0 overall with no band lower than 5.5, alongside a link to alternative English language requirements.',
        action: 'Check your IELTS Academic bands or Auckland’s alternative English options',
        ielts: { overall: 6, eachBand: 5.5 },
        ways: [{
          id: 'alternative-english', title: 'Alternative English language evidence',
          detail: 'The course page links to Auckland’s undergraduate English language requirements for other accepted tests and school qualifications. Also note the separate Academic English Language Requirement after enrolment.',
          sourceUrl: aucklandBsc, checked: freshReview,
          action: 'Open Auckland’s alternative English language requirements if you are not using IELTS Academic',
        }],
      },
    ]),
  },
  {
    id: 'rmit-bachelor-computer-science',
    collegeSlug: 'rmit-university',
    university: 'RMIT University',
    name: 'Bachelor of Computer Science (BP094)',
    region: 'australia-nz',
    officialUrl: rmitBcs,
    scope: 'February or July 2027 at Melbourne City campus. Covers both local (Commonwealth Supported Places) and international student views on the BP094 course page.',
    intake: 'February 2027',
    reviewed: freshReview,
    rules: from(rmitBcs, [
      {
        id: 'applicant-category', kind: 'confirm', title: 'Local (CSP) versus international applicant status',
        detail: 'RMIT’s BP094 page distinguishes local applicants (Australian or New Zealand citizens, Australian permanent residents, and holders of specified humanitarian visas; Commonwealth Supported Places apply to eligible domestic students) from international applicants. Select the matching student-type toggle on the course page before reading entry scores and deadlines.',
        action: 'Select Local or International on RMIT’s BP094 page and check the matching entry requirements',
      },
      {
        id: 'transcripts-and-prerequisites', kind: 'prepare', title: 'Academic transcripts and prerequisite records',
        detail: 'Prepare official secondary-school or post-secondary transcripts and any English proficiency documentation requested for your applicant category.',
        action: 'Gather your academic transcripts and English evidence for RMIT BP094',
      },
    ]),
  },
  {
    id: 'ubc-data-science-vancouver',
    collegeSlug: 'university-of-british-columbia',
    university: 'University of British Columbia',
    name: 'Master of Data Science (Vancouver)',
    region: 'canada',
    officialUrl: ubc,
    scope: 'September 2027 in Vancouver. These checks cover the general Data Science programme. Computational Linguistics and the Okanagan campus have separate instructions.',
    intake: 'September 2027',
    reviewed: '2026-11-06', validThrough: '2027-01-31',
    rules: [
      ...from(ubc, [
        {
          id: 'degree', kind: 'confirm', title: 'Degree and grade equivalence',
          detail: 'UBC uses its four-year degree and B+ standard for the final two years and the prerequisites. The admissions page points a three-year degree to Graduate and Postdoctoral Studies country guidance. Lower grades can be explained in the application. Other formal training is a separate exceptions paragraph: admission may be granted on the Program Director’s recommendation and the Dean’s approval. None of those lines is an offer.',
          action: 'Check UBC’s degree and grade guidance for your qualification',
          ways: [
            {
              id: 'three-year-degree', title: 'Three-year degree',
              detail: 'The admissions page says whether a three-year degree is accepted is decided from UBC Graduate and Postdoctoral Studies country guidance. That guidance, not this check, is the place to look up your qualification.',
              sourceUrl: 'https://www.grad.ubc.ca/countries', checked: '2026-11-06',
              action: 'Open UBC’s country guidance for your degree',
            },
            {
              id: 'explain-lower-grades', title: 'Explanation of lower grades',
              detail: 'The admissions page says you may explain relevant work, professional experience or refresher courses if you think they address lower prerequisite grades or averages. It also says personal challenges that affected grades can be explained. An explanation is not an offer of admission.',
              sourceUrl: ubc, checked: '2026-11-06',
              action: 'Add an explanation of lower grades only if you want it in the application',
            },
            {
              id: 'director-exception', title: 'Other formal training or experience',
              detail: 'The admissions page says an applicant who does not meet the stated requirements, but who has other significant formal training, relevant professional experience or demonstrable knowledge, may be admitted on the recommendation of the Program Director and the approval of the Dean.',
              sourceUrl: ubc, checked: '2026-11-06',
              action: 'Read the exceptions paragraph before you rely on other training',
            },
          ],
        },
        {
          id: 'interview', kind: 'confirm', title: 'Recorded interview after submission',
          detail: 'The Vancouver programme sends a separate invitation by email after you submit. Follow that invitation for the recording instructions and your deadline.',
          action: 'Look for UBC Vancouver’s interview invitation after submitting',
        },
      ]),
      ...from('https://masterdatascience.ubc.ca/admissions/prerequisites', [{
        id: 'prerequisites', kind: 'courses', title: 'Proof of three prerequisite courses',
        detail: 'Gather proof of completion or enrolment for three 3-credit courses covering programming, probability or statistics, and either calculus or linear algebra. The prerequisites page describes which kinds of course it accepts. It does not name a list of outside courses.',
        action: 'Gather proof of enrolment or completion for the three UBC prerequisites',
        courses: {
          options: ['Programming', 'Probability or statistics', 'Calculus', 'Linear algebra'],
          groups: [['Programming'], ['Probability or statistics'], ['Calculus', 'Linear algebra']],
        },
        ways: [
          {
            id: 'equivalent-institution', title: 'Course at UBC or another university',
            detail: 'The prerequisites page says these courses can be taken at UBC or at an academic equivalent post-secondary institution. A course from another university does not have to match every listed learning objective, but there should be significant overlap. The page says the UBC Transfer Credit Search is for reference only and can change.',
            sourceUrl: 'https://masterdatascience.ubc.ca/admissions/prerequisites', checked: '2026-11-06',
            action: 'Ask UBC whether your course overlaps the listed prerequisite',
          },
          {
            id: 'accredited-distance', title: 'Accredited distance course on a transcript',
            detail: 'The same page accepts distance courses from accredited universities when they are credit-bearing, graded and listed on an official university transcript. It says online courses such as MOOCs, including Coursera, and adult or continuing-studies courses do not meet the prerequisite. If the prerequisites are already met, it says those online courses can be described as refresher courses.',
            sourceUrl: 'https://masterdatascience.ubc.ca/admissions/prerequisites', checked: '2026-11-06',
            action: 'Check that a distance course is graded, for credit and on a transcript',
          },
          {
            id: 'course-in-progress', title: 'One or two courses still unfinished',
            detail: 'If one or two prerequisites are still in progress, the page says the programme typically asks for an interim mark or a letter from the instructor. A future enrolment needs proof of enrolment. All prerequisites must be finished before the programme starts in September.',
            sourceUrl: 'https://masterdatascience.ubc.ca/admissions/prerequisites', checked: '2026-11-06',
            action: 'Collect an interim mark, instructor letter or proof of enrolment',
          },
        ],
      }]),
      ...from('https://masterdatascience.ubc.ca/admissions/international-students', [{
        id: 'english', kind: 'ielts', title: 'English evidence for Vancouver',
        detail: 'If the official language of instruction of your last undergraduate or graduate degree was not English, the international page requires an English test from the past 24 months. For Vancouver it states IELTS Academic, not General Training, at 7.0 overall and 6.5 in each component. Okanagan and Computational Linguistics use other figures on the same page.',
        action: 'Check the Vancouver English column for your test',
        ielts: { overall: 7, eachBand: 6.5 },
        ways: [
          {
            id: 'other-english-tests', title: 'TOEFL or Duolingo on the Vancouver column',
            detail: 'The same page also lists TOEFL and the Duolingo English Test in the Vancouver column. Read that column for the minimum it states. This check does not convert those scores, and it does not use the date-specific TOEFL figures in the Okanagan column.',
            sourceUrl: 'https://masterdatascience.ubc.ca/admissions/international-students', checked: '2026-11-06',
            action: 'Compare a TOEFL or Duolingo result with the Vancouver column',
          },
          {
            id: 'english-instruction', title: 'Degree taught in English',
            detail: 'The page requires those scores when the official language of instruction of your last undergraduate or graduate degree was not English. If English was the official language of instruction, use that condition on the page and confirm it with the programme. This check does not decide that your degree qualifies.',
            sourceUrl: 'https://masterdatascience.ubc.ca/admissions/international-students', checked: '2026-11-06',
            action: 'Confirm whether your degree’s language of instruction meets UBC’s condition',
          },
        ],
      }]),
    ],
  },
  {
    id: 'waterloo-bcs-computer-science',
    collegeSlug: 'university-of-waterloo',
    university: 'University of Waterloo',
    name: 'Bachelor of Computer Science (Co-op or Regular)',
    region: 'canada',
    officialUrl: waterlooCs,
    scope: 'September 2027 undergraduate entry via OUAC. Course checks below show the published Ontario high-school requirements alongside pathways for other Canadian provinces and international curricula.',
    intake: 'September 2027',
    reviewed: freshReview,
    rules: [
      ...from(waterlooOntario, [
        {
          id: 'aif', kind: 'prepare', title: 'Admission Information Form (AIF)',
          detail: 'Waterloo states that the Admission Information Form is required for admission to Computer Science after you submit your OUAC application.',
          action: 'Complete Waterloo’s Admission Information Form in your applicant portal by the deadline',
        },
        {
          id: 'required-courses', kind: 'courses', title: 'Required senior mathematics and English courses (Ontario 4U basis)',
          detail: 'On the Ontario high-school page, Computer Science requires Advanced Functions 4U, Calculus and Vectors 4U, any Grade 12 U English, and at least six Grade 12 U or M courses overall. Required courses completed more than three years ago may need updating.',
          action: 'Verify the required mathematics and English courses for your province or curriculum on Waterloo’s selector',
          courses: {
            options: ['Advanced Functions (or equivalent)', 'Calculus and Vectors (or equivalent)', 'Senior-level English'],
            groups: [['Advanced Functions (or equivalent)'], ['Calculus and Vectors (or equivalent)'], ['Senior-level English']],
          },
          ways: [
            {
              id: 'other-curricula', title: 'Other Canadian provinces and international curricula',
              detail: 'Waterloo publishes separate course equivalents by Canadian province and international school system on its admission-requirements selector. Use that selector rather than assuming an Ontario 4U course match.',
              sourceUrl: waterlooOntario, checked: freshReview,
              action: 'Select your province or international curriculum on Waterloo’s admission-requirements page',
            },
            {
              id: 'math-contests', title: 'Euclid or Canadian Senior Mathematics Contest (scholarships)',
              detail: 'The page states that writing the Canadian Senior Mathematics Contest or Euclid Mathematics Contest is not required for admission, but is required for some Faculty of Mathematics scholarships.',
              sourceUrl: waterlooOntario, checked: freshReview,
              action: 'Register for Euclid or CSMC if you want to be considered for Faculty of Mathematics scholarships',
            },
          ],
        },
      ]),
      ...from(waterlooEng, [{
        id: 'english-proficiency', kind: 'confirm', title: 'Four-year English-system rule or language test',
        detail: 'Waterloo requires an official English language test score if your four most recent years of full-time education have not been in an English-language school system (ESL study does not count). Match your name, email and date of birth on your score report to your OUAC record.',
        action: 'Check Waterloo’s Declaration of Academic Experience and English test deadlines',
        ways: [
          {
            id: 'studied-in-canada', title: 'Four years in Canada or qualifying Francophone Canadian study',
            detail: 'Waterloo exempts applicants whose four most recent years of full-time education were in Canada, or bilingual Francophone Canadians / French-first-language applicants with four or more years of full-time high school in Canada.',
            sourceUrl: waterlooEng, checked: freshReview,
            action: 'Confirm whether your Canadian high-school study meets Waterloo’s exemption rule',
          },
          {
            id: 'english-school-verification', title: 'Transcript or mailed principal’s letter for an English-medium school',
            detail: 'For four years in an entirely English-language school outside Canada, Waterloo asks for official transcripts stating the language of instruction or an official hardcopy letter sent directly by the school principal (emailed letters are not accepted).',
            sourceUrl: waterlooEng, checked: freshReview,
            action: 'Arrange official language-of-instruction transcripts or a mailed principal’s letter by the document deadline',
          },
        ],
      }]),
    ],
  },
  {
    id: 'nus-computing-computer-science',
    collegeSlug: 'national-university-of-singapore',
    university: 'National University of Singapore',
    name: 'Master of Computing (Computer Science Specialisation)',
    region: 'east-southeast-asia',
    officialUrl: nus,
    scope: 'August 2027. These application materials apply to the Computer Science specialisation of the Master of Computing.',
    intake: 'August 2027',
    reviewed, validThrough: '2027-01-31',
    rules: from(nus, [
      {
        id: 'referee', kind: 'prepare', title: 'A referee for the online report',
        detail: 'Arrange at least one referee. Enter their email in the NUS application so they can send their report through the university system.',
        action: 'Ask a referee to complete the NUS online report',
      },
      {
        id: 'statement', kind: 'prepare', title: 'Personal statement',
        detail: 'Explain why you chose this programme, how you prepared for computer science and what you plan to do afterwards.',
        action: 'Draft your personal statement for NUS Computing',
      },
      {
        id: 'cv', kind: 'prepare', title: 'CV for the application',
        detail: 'Prepare a CV covering your studies, employment and achievements. NUS asks for application documents in PDF format.',
        action: 'Prepare your CV as a PDF for the NUS application',
      },
    ]),
  },
  {
    id: 'hkust-undergraduate-admission',
    collegeSlug: 'hong-kong-university-of-science-and-technology',
    university: 'Hong Kong University of Science and Technology',
    name: 'Undergraduate Programmes (International Qualifications & JUPAS)',
    region: 'east-southeast-asia',
    officialUrl: hkustIntl,
    scope: '2027/28 undergraduate entry. Covers both the direct Online Application System for applicants with international qualifications (rolling until 30 June 2027) and the JUPAS route for local HKDSE students.',
    intake: 'September 2027',
    reviewed: freshReview, validThrough: '2027-06-30',
    rules: [
      ...from(hkustJupas, [{
        id: 'scheme-and-status', kind: 'confirm', title: 'JUPAS (local HKDSE) versus International Qualifications scheme',
        detail: 'Local students taking the HKDSE apply through JUPAS (general minimum attainment “332A33”: Level 3 English, Level 3 Chinese, Level 2 Compulsory Mathematics, “Attained” in Citizenship and Social Development, and Level 3 in two electives). Non-local HKDSE students and all applicants with international qualifications apply directly via HKUST’s Online Application System. Identity documents are required to verify local or non-local status.',
        action: 'Confirm your local or non-local status and apply through the matching HKUST channel',
        ways: [{
          id: 'ncs-chinese-alternatives', title: 'Alternative Chinese subject for non-Chinese-speaking JUPAS students',
          detail: 'HKUST’s JUPAS page notes that eligible non-Chinese-speaking (NCS) local students may use an alternative Chinese qualification, an HKDSE Other Language subject or Applied Learning Chinese to meet the Chinese language requirement.',
          sourceUrl: hkustJupas, checked: freshReview,
          action: 'Check HKUST’s NCS Chinese language options if you apply via JUPAS',
        }],
      }]),
      ...from(hkustIntl, [{
        id: 'qualifications-and-english', kind: 'prepare', title: 'High-school, school-specific and English requirements',
        detail: 'Direct international-qualifications applicants must upload proof of high-school graduation (or expected graduation), school/programme-specific subject prerequisites, and English language evidence before applications close on 30 June 2027.',
        action: 'Check your country qualification and school-specific prerequisites on HKUST’s selector',
      }]),
    ],
  },
  {
    id: 'waseda-ba-sils',
    collegeSlug: 'waseda-university',
    university: 'Waseda University',
    name: 'BA in International Liberal Studies (SILS — AO September Entry)',
    region: 'east-southeast-asia',
    officialUrl: wasedaSils,
    scope: 'September 2027 AO Admission (150 places across Early and Regular rounds; applications open in January 2027).',
    intake: 'September 2027',
    reviewed: freshReview, validThrough: '2027-01-28',
    rules: from(wasedaSils, [
      {
        id: 'twelve-year-curriculum', kind: 'confirm', title: '12-year school curriculum completion by 21 September 2027',
        detail: 'Applicants for 2027 AO September Entry must have completed, or be scheduled to complete, a 12-year school education curriculum by 21 September 2027. Applicants uncertain about their curriculum’s eligibility must check whether an Individual Review Form is required in advance.',
        action: 'Confirm your 12-year curriculum eligibility in the SILS AO Application Guide',
      },
      {
        id: 'designated-forms', kind: 'prepare', title: 'Online application, essays and designated SILS templates',
        detail: 'Prepare the online application, essay responses, Certificate of (Expected) Graduation template, and education-system-specific documents for Early Admission (7–12 January 2027) or Regular Admission (13–28 January 2027).',
        action: 'Download the SILS designated templates and prepare your AO application package',
      },
    ]),
  },
  {
    id: 'kth-machine-learning',
    collegeSlug: 'kth-royal-institute',
    university: 'KTH Royal Institute of Technology',
    name: 'MSc Machine Learning',
    region: 'europe',
    officialUrl: 'https://www.kth.se/en/studies/master/machine-learning/1.615257',
    scope: 'August 2027. These are programme-specific materials for Machine Learning. Check the separate country instructions for your academic records.',
    intake: 'August 2027',
    reviewed, validThrough: '2027-02-01',
    rules: from(kth, [
      {
        id: 'summary', kind: 'prepare', title: 'Machine Learning summary sheet',
        detail: 'Use the programme’s linked form to submit your completed summary sheet directly to KTH. Uploading a file to University Admissions does not complete this step.',
        action: 'Complete the Machine Learning summary sheet through KTH’s link',
      },
      {
        id: 'motivation', kind: 'prepare', title: 'Motivation letter under 500 words',
        detail: 'Write in English about your reasons for choosing Machine Learning and how your experience prepares you. Name this programme if you are applying to several.',
        action: 'Draft the KTH Machine Learning motivation letter',
      },
      {
        id: 'references', kind: 'prepare', title: 'Two recommendation letters',
        detail: 'KTH prefers one academic and one professional referee. Include each referee’s contact details and provide an English translation for a letter written in another language.',
        action: 'Arrange two recommendation letters for KTH',
      },
    ]),
  },
  {
    id: 'uio-msc-data-science',
    collegeSlug: 'university-of-oslo',
    university: 'University of Oslo',
    name: 'Master’s in Data Science',
    region: 'europe',
    officialUrl: uioDs,
    scope: 'Autumn 2027 two-year (120 ECTS) Master’s in Data Science at the Department of Mathematics. Deadlines and Søknadsweb access depend on citizenship category on UiO’s admission guide.',
    intake: 'Autumn 2027',
    reviewed: freshReview,
    rules: from(uioDsAdm, [
      {
        id: 'degree-and-c-average', kind: 'confirm', title: 'Bachelor’s equivalence and Norwegian C minimum grade average',
        detail: 'UiO requires a bachelor’s degree comparable to a Norwegian bachelor’s degree, at least 80 ECTS in the required specialisation, and a minimum grade average comparable to a Norwegian C. Foreign education is evaluated individually without conversion tables, and eligible applicants compete by grade average across the 80 ECTS specialisation.',
        action: 'Run UiO’s three-question admission guide for your citizenship deadline and document rules',
      },
      {
        id: 'eighty-ects-courses', kind: 'courses', title: '80 ECTS specialisation across mathematics, programming and statistics',
        detail: 'The 80 ECTS specialisation must include courses equivalent to UiO’s Calculus, Calculus and Linear Algebra, Linear Algebra, two introductory/object-oriented or scientific programming courses, Probability and Statistical Modelling, Statistical Methods and Data Analysis, plus 10 ECTS of advanced bachelor-level (2000/3000-level) Mathematics and Natural Sciences courses.',
        action: 'Map your bachelor’s courses against UiO’s listed Data Science prerequisites',
        courses: {
          options: [
            'Calculus and multivariable calculus',
            'Linear algebra',
            'Two programming courses',
            'Probability and statistical modelling',
            'Statistical methods and data analysis',
            '10 ECTS advanced bachelor-level science/math courses',
          ],
          groups: [
            ['Calculus and multivariable calculus'],
            ['Linear algebra'],
            ['Two programming courses'],
            ['Probability and statistical modelling'],
            ['Statistical methods and data analysis'],
            ['10 ECTS advanced bachelor-level science/math courses'],
          ],
        },
      },
      {
        id: 'course-descriptions', kind: 'prepare', title: 'Matching official course descriptions',
        detail: 'If your prerequisite courses were completed outside the University of Oslo, UiO requires uploaded course descriptions whose course names and codes match your transcript of records.',
        action: 'Collect official syllabuses matching the course codes on your transcript',
      },
    ]),
  },
  {
    id: 'aalto-bsc-data-science',
    collegeSlug: 'aalto-university',
    university: 'Aalto University',
    name: 'Aalto Bachelor’s Programme in Science and Technology — Data Science',
    region: 'europe',
    officialUrl: aaltoDs,
    scope: 'Autumn 2027 English-taught 3+2 BSc + MSc (Technology) study right. Application window 7–22 January 2027 across Admission Rounds A and B.',
    intake: 'Autumn 2027',
    reviewed: freshReview, validThrough: '2027-01-22',
    rules: from(aaltoDs, [
      {
        id: 'application-window', kind: 'prepare', title: 'Studyinfo application between 7 and 22 January 2027',
        detail: 'Applications for the English-taught Data Science major open on 7 January 2027 and close on 22 January 2027.',
        action: 'Prepare your application for Aalto’s 7–22 January 2027 window',
      },
      {
        id: 'admission-group', kind: 'confirm', title: 'General higher-education eligibility and Admission Round A or B',
        detail: 'Applicants must hold general eligibility for higher education and compete via Admission Round A (SAT or ACT score route) or Admission Round B (Finnish matriculation examination, IB, EB, or DIA/RP diploma). EU/EEA and Swiss citizens pay no tuition fee; non-EU/EEA citizens are subject to annual tuition unless exempt.',
        action: 'Confirm whether you qualify under Admission Round A (SAT/ACT) or Round B on Aalto’s page',
      },
    ]),
  },
  {
    id: 'iimb-epgp',
    collegeSlug: 'iim-bangalore',
    university: 'Indian Institute of Management Bangalore',
    name: 'Executive Post Graduate Programme in Management (MBA)',
    region: 'india',
    officialUrl: iimb,
    scope: '2027–28 full-time EPGP MBA, bachelor’s-degree route. If you are applying through the CA, ICWA or CS route without a bachelor’s degree, ask IIMB how to count your experience.',
    intake: '2027–28',
    reviewed: '2026-11-06', validThrough: '2026-11-25',
    rules: from(iimb, [
      {
        id: 'references', kind: 'prepare', title: 'Two online references',
        detail: 'Arrange two referees to send their references directly through the IIMB system by the application deadline.',
        action: 'Arrange two referees for the IIMB online references',
      },
      {
        id: 'bachelors', kind: 'confirm', title: 'Bachelor’s degree result',
        detail: 'The admissions page asks for a bachelor’s degree in any discipline with at least 50% marks or an equivalent CGPA. It states 45% or an equivalent CGPA for applicants in the SC, ST and persons-with-disability categories. The page decides which line applies. This check does not convert a grade.',
        action: 'Compare your degree result with the percentage or CGPA line on the IIMB page',
        ways: [{
          id: 'equivalent-cgpa', title: 'Equivalent CGPA',
          detail: 'The page accepts an equivalent cumulative grade point average in place of the percentage. It does not print a conversion table on this page.',
          sourceUrl: iimb, checked: '2026-11-06',
          action: 'Ask IIMB how your CGPA is read against the stated percentage',
        }],
      },
      {
        id: 'scorecard', kind: 'prepare', title: 'GMAT or GRE scorecard',
        detail: 'Use a test-centre result that is valid when you submit. The page says an online GMAT or GRE taken at home will not be accepted for EPGP 2027. It accepts the test-taker copy while the official scorecard has not arrived, and it requires the official report for verification.',
        action: 'Prepare your scorecard and arrange official score delivery to IIMB',
        ways: [{
          id: 'test-taker-copy', title: 'Test-taker copy while the official report is pending',
          detail: 'The page says the application must include the official scorecard or the test-taker copy if the official scorecard has not yet arrived. The official report is still used for verification.',
          sourceUrl: iimb, checked: '2026-11-06',
          action: 'Keep a test-centre scorecard or the test-taker copy with the application',
        }],
      },
      {
        id: 'experience', kind: 'minimum', title: 'Post-degree work experience',
        detail: 'IIMB counts work after your bachelor’s degree and requires at least five years by 31 March 2027. The same page says preferably fewer than 12 years. Check how the dates on your experience records fit this rule.',
        action: 'Check your post-degree work dates against the IIMB experience rule',
        minimum: {
          value: 60,
          unit: 'months',
          question: 'How many months of qualifying work experience after your bachelor’s degree will you have by 31 March 2027?',
        },
      },
    ]),
  },
  {
    id: 'nlsiu-ba-llb-hons',
    collegeSlug: 'nlsiu-bengaluru',
    university: 'National Law School of India University',
    name: '5-Year B.A., LL.B. (Hons.)',
    region: 'india',
    officialUrl: nlsiuBallb,
    scope: 'July intake at NLSIU Bengaluru. Covers both the domestic CLAT counselling route and the international-student category via NLSAT-International.',
    intake: 'July 2027',
    reviewed: freshReview,
    rules: from(nlsiuBallb, [
      {
        id: 'higher-secondary', kind: 'confirm', title: '10+2 or equivalent qualifying examination',
        detail: 'NLSIU requires a pass in 10+2 or an equivalent higher-secondary examination with at least 45% marks or equivalent grade for General/OBC/PWD and international-category candidates, or 40% for SC/ST candidates on the CLAT route. Final-year 10+2 candidates may sit the test provisionally and must submit qualifying transcripts at admission.',
        action: 'Check your 10+2 percentage or equivalent grade against NLSIU’s published threshold',
      },
      {
        id: 'entrance-test', kind: 'confirm', title: 'CLAT (domestic) or NLSAT-International (foreign nationals)',
        detail: 'Admission to the 5-year B.A., LL.B. (Hons.) is through the Common Law Admission Test (CLAT) conducted by the Consortium of NLUs. Citizens of countries other than India applying for the international seats sit NLSAT-International (Parts A and B plus interview).',
        action: 'Register for CLAT (domestic) or check the NLSAT-International portal if you are a non-Indian citizen',
        ways: [
          {
            id: 'nlsat-international', title: 'NLSAT-International route for non-Indian citizens',
            detail: 'For citizens of a country other than India, NLSIU conducts the online NLSAT-International examination (Part A multiple-choice, Part B subjective evaluated in a 1:5 ratio, and an interview in a 1:3 ratio, with a 70% cumulative threshold stated on the programme page for up to 15 seats).',
            sourceUrl: nlsiuBallb, checked: freshReview,
            action: 'Read the NLSAT-International rules and dates on NLSIU’s programme page',
          },
          {
            id: 'karnataka-category', title: 'Karnataka Students horizontal category',
            detail: 'Candidates claiming NLSIU’s Karnataka Students horizontal reservation must hold at least seven years of study in recognised institutions in Karnataka (or meet one of the four published defence/civil-service exemptions) and keep official Study Certificates ready for counselling.',
            sourceUrl: nlsiuBallb, checked: freshReview,
            action: 'Collect school Study Certificates if you claim the Karnataka Students category',
          },
        ],
      },
    ]),
  },
  {
    id: 'iitm-bs-data-science',
    collegeSlug: 'iit-madras',
    university: 'Indian Institute of Technology Madras',
    name: 'BS in Data Science and Applications',
    region: 'india',
    officialUrl: iitmBs,
    scope: 'January, May or September term entry. Multi-level 142-credit BS structure with online coursework and in-person invigilated quizzes and end-term exams.',
    intake: '2027 (Jan / May / Sep)',
    reviewed: freshReview,
    rules: from(iitmBs, [
      {
        id: 'foundation-qualifier', kind: 'confirm', title: 'Qualifier entry and 8-course Foundation Level progression',
        detail: 'Learners complete all 8 Foundation Level courses (32 credits) before registering for Diploma Level courses, and all Diploma courses and projects before entering the BSc/BS Degree Levels. Course registration per four-month term (up to 4 courses) depends on Credit Clearing Capability (CCC) from the Qualifier Exam or prior End Term Exams.',
        action: 'Review IIT Madras’s Qualifier process and Foundation Level progression rules',
      },
      {
        id: 'invigilated-assessments', kind: 'prepare', title: 'In-person invigilated quizzes and end-term exams',
        detail: 'Each 12-week term combines weekly online graded assignments with two monthly in-person invigilated quizzes and an in-person End Term Exam.',
        action: 'Check available exam centres and term dates on the IIT Madras BS portal',
      },
    ]),
  },
  {
    id: 'mbzuai-ai-machine-learning',
    collegeSlug: 'mbzuai',
    university: 'Mohamed bin Zayed University of Artificial Intelligence',
    name: 'MSc in Artificial Intelligence (Machine Learning)',
    region: 'middle-east',
    officialUrl: mbzuai,
    scope: 'Fall 2027, Machine Learning concentration in the MSc in Artificial Intelligence. These checks cover the September to December 2026 application round.',
    intake: 'Fall 2027',
    reviewed, validThrough: '2026-12-15',
    rules: from(mbzuai, [
      {
        id: 'references', kind: 'prepare', title: 'Academic and work referees',
        detail: 'Nominate at least two people. Include a former instructor or academic research adviser and a current or former work supervisor.',
        action: 'Contact your academic referee and work supervisor for MBZUAI',
      },
      {
        id: 'statement', kind: 'prepare', title: 'Statement about your AI experience',
        detail: 'Use 500 to 1,000 words to explain your preparation, AI projects, motivation and goals. Check the full set of prompts on the programme page.',
        action: 'Plan your statement using MBZUAI’s programme prompts',
      },
      {
        id: 'english', kind: 'ielts', title: 'IELTS Academic overall band',
        detail: 'If you use IELTS Academic, MBZUAI specifies an overall 6.5 from an approved physical test centre. It requires valid evidence at application and lists a two-year period, alternative tests and waiver routes.',
        action: 'Confirm the test centre, date and English evidence MBZUAI accepts',
        ielts: { overall: 6.5 },
      },
    ]),
  },
  {
    id: 'aus-bachelor-computer-science',
    collegeSlug: 'american-university-of-sharjah',
    university: 'American University of Sharjah',
    name: 'Bachelor of Science in Computer Science (First-Year Admission)',
    region: 'middle-east',
    officialUrl: ausReqs,
    scope: '2027 undergraduate first-year entry (New Student category on apply.aus.edu) for UAE nationals, residents and international applicants.',
    intake: 'Fall 2027',
    reviewed: freshReview,
    rules: from(ausReqs, [
      {
        id: 'secondary-average-and-subjects', kind: 'confirm', title: 'Secondary average guideline (85%) and mandatory Math & Science',
        detail: 'AUS states that applicants must have an average equivalent to 85% or higher (as calculated by AUS for their education system) in each of the last three years of secondary education, or in Grades 10 and 11 for early applicants. Science majors (including Computer Science) also require at least a B equivalent in Mathematics (within the final three years) and a Science subject (by at least Grade 11, preferably Grade 12). The 85% figure is a guideline in a competitive process, not an admission decision.',
        action: 'Check how AUS calculates your secondary-school average and UAE equivalency requirements',
        ways: [{
          id: 'transfer-applicant', title: 'Transfer applicant route (12+ university credits)',
          detail: 'Applicants who have enrolled at another university before applying must select Student Type: Transfer on apply.aus.edu and hold at least 12 completed credit hours with the required CGPA.',
          sourceUrl: ausReqs, checked: freshReview,
          action: 'Select Transfer on apply.aus.edu and check the Undergraduate Catalog if you have prior university study',
        }],
      },
      {
        id: 'statement-and-school-letters', kind: 'prepare', title: 'Personal statement, counselor letter, teacher letter and English test',
        detail: 'All first-year applicants must submit a personal statement, two school recommendation letters (one from a school counselor and one from a teacher), and TOEFL or IELTS English proficiency scores.',
        action: 'Prepare your AUS personal statement, counselor and teacher recommendations, and English test score',
      },
    ]),
  },
  {
    id: 'nazarbayev-engineering-management',
    collegeSlug: 'nazarbayev-university',
    university: 'Nazarbayev University',
    name: 'Master of Engineering Management',
    region: 'russia',
    officialUrl: 'https://soe.nu.edu.kz/master_of_em',
    scope: '2027–28 regular master’s admissions in Astana, Kazakhstan. Read the School of Engineering section for the Engineering Management requirements.',
    intake: '2027–28',
    reviewed,
    rules: from(nu, [
      {
        id: 'references', kind: 'prepare', title: 'Two confidential recommendations',
        detail: 'Engineering Management asks for two confidential letters. Arrange your referees and use NU’s instructions for submitting recommendations.',
        action: 'Ask two referees for confidential NU recommendations',
      },
      {
        id: 'statement', kind: 'prepare', title: 'Programme motivation statement',
        detail: 'Prepare a statement explaining your interest in Engineering Management and your motivation for pursuing it.',
        action: 'Draft your Engineering Management statement of purpose',
      },
      {
        id: 'aleks', kind: 'confirm', title: 'ALEKS assessment or exemption',
        detail: 'The master’s page invites Master of Engineering Management applicants to take ALEKS on a set date. A valid GRE or GMAT certificate may be used to request an exemption. A request is not an exemption.',
        action: 'Confirm your ALEKS arrangements or exemption with NU',
        ways: [{
          id: 'gre-gmat-exemption', title: 'Ask about a GRE or GMAT exemption',
          detail: 'The page says applicants who provide a valid GRE or GMAT certificate may request an exemption from ALEKS. It points to the school site for the arrangements. A request is not an exemption.',
          sourceUrl: nu, checked: '2026-11-06',
          action: 'If you have a valid GRE or GMAT certificate, ask NU about an ALEKS exemption',
        }],
      },
    ]),
  },
  {
    id: 'hse-bsc-data-science-business-analytics',
    collegeSlug: 'higher-school-of-economics',
    university: 'Higher School of Economics',
    name: 'Bachelor’s Programme in Data Science and Business Analytics',
    region: 'russia',
    officialUrl: hseDs,
    scope: 'September 2027 full-time English-taught bachelor’s programme in Moscow. Covers both the international entrance-exam track and the Russian Unified State Exam (EGE) rule.',
    intake: 'September 2027',
    reviewed: freshReview,
    rules: from(hseDsReqs, [
      {
        id: 'entry-exams', kind: 'confirm', title: 'HSE Mathematics (75+) and English (70+) exams, or EGE route',
        detail: 'International applicants take two HSE entrance examinations held in English, with minimum scores of 75 in Mathematics and 70 in English language to be considered for admission. Applicants who hold Russian citizenship or apply with Unified State Exam (EGE) certificates follow the three-exam standard procedure (Mathematics in Russian, English and Russian).',
        action: 'Confirm whether you apply through HSE’s two English-medium entrance exams or the Russian EGE track',
        ways: [{
          id: 'russian-citizenship-ege', title: 'Russian citizens and EGE certificate holders',
          detail: 'The requirements page states that international applicants who possess Russian citizenship take three exams in Unified State Exam format (Mathematics in Russian, English and Russian), and EGE certificate holders apply under the standard domestic procedure.',
          sourceUrl: hseDsReqs, checked: freshReview,
          action: 'Follow HSE’s standard EGE admissions procedure if you hold Russian citizenship or EGE certificates',
        }],
      },
      {
        id: 'secondary-certificate', kind: 'prepare', title: 'Upper-secondary graduation certificate including Mathematics',
        detail: 'Prepare a high-school graduation certificate equivalent to Russian, British or US upper-secondary completion showing completed high-school Mathematics.',
        action: 'Gather your secondary-school diploma and transcripts showing completed Mathematics',
      },
    ]),
  },
  {
    id: 'oxford-advanced-computer-science',
    collegeSlug: 'university-of-oxford',
    university: 'University of Oxford',
    name: 'MSc in Advanced Computer Science',
    region: 'uk-ireland',
    officialUrl: oxford,
    scope: 'Full-time MSc, 2027–28 entry. These checks cover selected course requirements. Specific studentships can have additional conditions.',
    intake: '2027–28',
    reviewed: '2026-11-06', validThrough: '2027-01-06',
    rules: from(oxford, [
      {
        id: 'statement', kind: 'prepare', title: 'Statement of purpose in English',
        detail: 'In up to 1,000 words, explain your relevant studies and experience, your scientific interests and why you want to take this course.',
        action: 'Draft the Oxford course statement within the 1,000-word limit',
      },
      {
        id: 'degree', kind: 'confirm', title: 'Subject and degree classification',
        detail: 'Oxford asks for an achieved or predicted UK first-class honours degree in computer science or mathematics, or an equivalent qualification. The course page also says a background in mathematical notation and basic programming is necessary. It says GRE and GMAT are not sought. Ask Oxford about a qualification the page does not describe.',
        action: 'Check how Oxford treats your subject and degree classification',
        ways: [
          {
            id: 'usa-gpa', title: 'USA bachelor’s GPA stated on the course page',
            detail: 'For a USA bachelor’s degree, the course page states a minimum overall GPA of normally 3.7 out of 4.0. That sentence is Oxford’s statement for that qualification. This check does not convert another grading system into that figure.',
            sourceUrl: oxford, checked: '2026-11-06',
            action: 'If your degree is a USA bachelor’s, read the 3.7 figure on the course page',
          },
          {
            id: 'international-qualifications', title: 'Other countries, on the page Oxford links',
            detail: 'The course page points qualifications from other countries to Oxford’s international qualifications guidance. This check does not decide whether a qualification is equivalent.',
            sourceUrl: oxford, checked: '2026-11-06',
            action: 'Open the qualifications page the course links for your country',
          },
          {
            id: 'programming-projects', title: 'Programming projects, including self-directed study',
            detail: 'The course page says the necessary programming background can include projects in employment, study or self-directed study. It says no specific language is prioritised. A project is not a place on the course.',
            sourceUrl: oxford, checked: '2026-11-06',
            action: 'Note the programming projects you would describe, in any language',
          },
        ],
      },
      {
        id: 'english', kind: 'ielts', title: 'IELTS Academic overall and skill bands',
        detail: 'If IELTS Academic is your English evidence, the course lists 7.5 overall and 7.0 in every skill. Check Oxford’s test date, format and exemption guidance.',
        action: 'Check your IELTS report against Oxford’s higher-level English requirement',
        ielts: { overall: 7.5, eachBand: 7 },
        ways: [
          {
            id: 'other-english-tests', title: 'Other higher-level tests, with the TOEFL date limit',
            detail: 'The course page also lists TOEFL iBT, C1 Advanced, C2 Proficiency and the Oxford Test of English Advanced. Read that page for the figures it states. It says the University will not accept TOEFL tests taken from 21 January 2026 until a review of the revised test is complete. This check does not convert those scores.',
            sourceUrl: oxford, checked: '2026-11-06',
            action: 'Read the listed English test, including the TOEFL date limit',
          },
          {
            id: 'two-year-window', title: 'Test taken within two years of the course start',
            detail: 'The course page says the English test must have been taken no more than two years before the course start date. The start date on the page for 2027–28 is 10 October 2027.',
            sourceUrl: oxford, checked: '2026-11-06',
            action: 'Check that your English test date is within two years of the course start',
          },
        ],
      },
    ]),
  },
  {
    id: 'imperial-beng-computing',
    collegeSlug: 'imperial-college-london',
    university: 'Imperial College London',
    name: 'BEng Computing (G400)',
    region: 'uk-ireland',
    officialUrl: imperialComp,
    scope: 'October 2027 full-time three-year BEng at South Kensington (UCAS code G400) for UK Home and Overseas applicants.',
    intake: 'October 2027',
    reviewed: freshReview,
    rules: from(imperialComp, [
      {
        id: 'ucas-and-tmua', kind: 'prepare', title: 'UCAS application (G400) and TMUA booking',
        detail: 'Submit your UCAS application for BEng Computing (G400) and register separately for the Test of Mathematics for University Admissions (TMUA). Shortlisted applicants may also be invited to interview.',
        action: 'Prepare your UCAS G400 application and book a TMUA sitting',
      },
      {
        id: 'mathematics-and-grades', kind: 'confirm', title: 'A* in A-level Mathematics (or 41+ IB / international equivalent)',
        detail: 'Imperial states a minimum entry standard of A*A*A–A*AAA at A-level including A* in Mathematics (typical offer A*A*A* on three A-levels or A*A*AA on four; ICT, Business Studies, General Studies and Critical Thinking are not accepted), or 41 IB points including 7 in Higher Level Mathematics and 7 in another relevant HL subject (typical offer 42).',
        action: 'Compare your predicted or achieved grades against Imperial’s Computing entry table',
        ways: [
          {
            id: 'contextual-admissions', title: 'Contextual admissions for eligible UK applicants',
            detail: 'Imperial’s course page notes a contextual admissions route for eligible UK widening-participation applicants, offering additional consideration within the selection process.',
            sourceUrl: imperialComp, checked: freshReview,
            action: 'Check Imperial’s contextual admissions eligibility criteria if you are a UK applicant',
          },
          {
            id: 'international-qualifications', title: 'Country-by-country qualifications selector (AP, CBSE/ISC, European & more)',
            detail: 'The Entry requirements section includes a country/qualification selector covering AP (including Calculus BC), Indian Class XII CBSE/ISC, Scottish Advanced Highers, Irish Leaving Certificate and dozens of national diplomas.',
            sourceUrl: imperialComp, checked: freshReview,
            action: 'Select your qualification on Imperial’s BEng Computing page to read the exact subject rule',
          },
        ],
      },
    ]),
  },
  {
    id: 'durham-bsc-computer-science',
    collegeSlug: 'durham-university',
    university: 'Durham University',
    name: 'BSc (Hons) Computer Science (G400)',
    region: 'uk-ireland',
    officialUrl: durhamCs,
    scope: 'September 2027 full-time three-year BSc (Hons) at Durham (institution code D86, UCAS code G400) for UK Home and International applicants.',
    intake: 'September 2027',
    reviewed: freshReview,
    rules: [
      ...from(durhamUgApply, [{
        id: 'ucas-application', kind: 'prepare', title: 'UCAS application by the Equal Consideration Date',
        detail: 'Apply through UCAS (institution code D86, course code G400), including your personal statement and academic reference, by the January UCAS Equal Consideration Date.',
        action: 'Prepare your UCAS application for Durham G400 before the January deadline',
      }]),
      ...from(durhamCs, [{
        id: 'entry-qualifications', kind: 'confirm', title: 'UK standard and country-specific entry qualifications',
        detail: 'Durham’s G400 page asks all applicants to check both the standard UK subject-specific entry requirements and the country/region qualification selector on the course page.',
        action: 'Select your country or UK qualification on Durham’s G400 entry-requirements section',
        ways: [{
          id: 'year-abroad-or-placement', title: 'Optional Year 2 transfer to Placement or Year Abroad pathway',
          detail: 'The course page notes that enrolled students may apply in Year 2 to transfer onto the four-year with Placement or with Year Abroad pathway, subject to competitive places.',
          sourceUrl: durhamCs, checked: freshReview,
          action: 'Note the Year 2 transfer rule if you want a four-year Placement or Year Abroad route',
        }],
      }]),
    ],
  },
  {
    id: 'tcd-ba-computer-science',
    collegeSlug: 'trinity-college-dublin',
    university: 'Trinity College Dublin',
    name: 'B.A. (Moderatorship) in Computer Science (TR033)',
    region: 'uk-ireland',
    officialUrl: tcdCs,
    scope: '2027 entry into Trinity’s four-year Honours Bachelor degree (with optional fifth-year M.C.S. pathway). Covers both EU CAO and Non-EU direct routes.',
    intake: 'September 2027',
    reviewed: freshReview, validThrough: '2027-05-31',
    rules: from(tcdCs, [
      {
        id: 'eu-cao-vs-non-eu', kind: 'confirm', title: 'CAO (EU applicants) versus direct Trinity portal (Non-EU)',
        detail: 'EU applicants apply through the Central Applications Office (CAO code TR033). Non-EU applicants apply directly to Trinity (closing date 31 May 2027 on the course page, with early application advised as places can fill earlier).',
        action: 'Confirm your EU or Non-EU fee/application status and apply through CAO TR033 or Trinity directly',
        ways: [{
          id: 'fet-pathway', title: 'Further Education and Training (FET) pathway',
          detail: 'The TR033 course page states that this programme accepts applications from FET students and links to Trinity’s FET entry details.',
          sourceUrl: tcdCs, checked: freshReview,
          action: 'Check Trinity’s FET entry requirements if you hold an Irish FET award',
        }],
      },
      {
        id: 'maths-and-band-b-english', kind: 'confirm', title: 'Mathematics requirement (H4 / A-Level C / IB HL 5) and Band B English',
        detail: 'Trinity states Leaving Certificate H4 Mathematics, Advanced GCE (A-Level) Grade C Mathematics, or International Baccalaureate HL Grade 5 Mathematics, plus official evidence meeting Trinity’s Band B (Standard Entry) English language requirement.',
        action: 'Verify your Mathematics grade and Band B English qualification on Trinity’s TR033 page',
      },
    ]),
  },
  {
    id: 'stanford-computer-science',
    collegeSlug: 'stanford-university',
    university: 'Stanford University',
    name: 'MS in Computer Science',
    region: 'usa',
    officialUrl: 'https://www.cs.stanford.edu/admissions/masters-admissions',
    scope: 'Autumn 2027, standard MS application. Stanford undergraduates applying through the coterminal route have a separate checklist.',
    intake: 'Autumn 2027',
    reviewed: freshReview, validThrough: '2026-12-08',
    rules: from(stanford, [
      {
        id: 'references', kind: 'prepare', title: 'Three online recommendations',
        detail: 'Ask three people to submit letters through Stanford’s application system. The department recommends choosing at least two academic referees.',
        action: 'Arrange three online recommendations for Stanford CS',
      },
      {
        id: 'statement', kind: 'prepare', title: 'Two-page statement of purpose',
        detail: 'Write a single-spaced statement of up to two pages. Explain your preparation, research interests and plans for graduate study.',
        action: 'Prepare your Stanford CS statement within the two-page limit',
      },
      {
        id: 'transcripts', kind: 'prepare', title: 'Unofficial transcripts for review',
        detail: 'Upload a transcript from each institution where you studied full-time for at least a year. Include your Stanford Non-Degree Option transcript if you have one.',
        action: 'Gather the unofficial transcripts Stanford CS requests',
      },
    ]),
  },
  {
    id: 'yale-first-year-undergraduate',
    collegeSlug: 'yale-university',
    university: 'Yale University',
    name: 'Bachelor of Arts or Bachelor of Science (First-Year Admission)',
    region: 'usa',
    officialUrl: yaleApply,
    scope: 'First-year undergraduate admission to Yale College (Single-Choice Early Action, QuestBridge National College Match, or Regular Decision) for domestic and international applicants.',
    intake: 'Fall 2027',
    reviewed: freshReview,
    rules: [
      ...from(yaleApply, [
        {
          id: 'single-platform', kind: 'prepare', title: 'One application platform plus school report and recommendations',
          detail: 'Submit one application per cycle via the Common Application, the Coalition Application on SCOIR, or the QuestBridge Application, together with recommendation letters and an official school report with transcript.',
          action: 'Choose one Yale application platform and request your school report and teacher recommendations',
        },
      ]),
      ...from(yaleTesting, [
        {
          id: 'act-or-sat', kind: 'confirm', title: 'Required ACT or SAT score report',
          detail: 'Yale requires all first-year and transfer applicants to include scores from either the ACT (English, Mathematics, Reading and Composite; Science and Writing optional) or the SAT. Self-reported scores may be used during application review, while matriculating students must provide official score reports that match.',
          action: 'Plan your SAT or ACT sitting and self-report or send scores to Yale (SAT 3987 / ACT 0618)',
          ways: [{
            id: 'ap-or-ib-supplement', title: 'Optional AP or IB exam scores alongside ACT/SAT',
            detail: 'Yale encourages students who have completed AP or IB coursework to include AP or IB exam scores of their choosing in the testing section alongside their required ACT or SAT score.',
            sourceUrl: yaleTesting, checked: freshReview,
            action: 'Decide which completed AP or IB scores to report alongside your ACT or SAT result',
          }],
        },
      ]),
    ],
  },
  {
    id: 'princeton-first-year-undergraduate',
    collegeSlug: 'princeton-university',
    university: 'Princeton University',
    name: 'A.B. or B.S.E. (First-Year Admission)',
    region: 'usa',
    officialUrl: princetonChecklist,
    scope: 'Fall 2027 first-year undergraduate admission via the Common Application (or QuestBridge) for domestic and international applicants.',
    intake: 'Fall 2027',
    reviewed: freshReview,
    rules: from(princetonChecklist, [
      {
        id: 'graded-paper', kind: 'prepare', title: 'Graded written paper',
        detail: 'Princeton requires a graded written paper from secondary school, preferably in the subjects of English or history, alongside the Common Application and Princeton-specific Questions.',
        action: 'Select a graded high-school written paper in English or history for Princeton',
      },
      {
        id: 'counselor-and-teachers', kind: 'prepare', title: 'School Report, Counselor Recommendation, Midyear Report and two Teacher Letters',
        detail: 'Invite your counselor to submit both the School Report (with official transcript) and the separate Counselor Recommendation (plus Midyear School Report when available), and ask two teachers in different core academic subjects for recommendations.',
        action: 'Invite your counselor and two core-subject teachers on the Common Application',
      },
      {
        id: 'testing-and-english', kind: 'confirm', title: 'Test-optional SAT/ACT for Fall 2027 and English proficiency rule',
        detail: 'Princeton’s checklist states that its test-optional policy remains in place for Fall 2027 entry (SAT/ACT testing will be required again starting with Fall 2028 entry). Non-native English speakers attending a school where English is not the language of instruction must submit TOEFL, IELTS Academic, DET or PTE Academic.',
        action: 'Check Princeton’s English proficiency requirement and decide whether to submit SAT/ACT for Fall 2027',
      },
    ]),
  },
  ...WAVE5A_PROGRAMMES,
  ...WAVE7A_PROGRAMMES,
  ...WAVE8A_PROGRAMMES,
  ...WAVE9A_PROGRAMMES,
  ...WAVE10A_PROGRAMMES,
  ...WAVE11A_PROGRAMMES,
  ...WAVE12A_PROGRAMMES,
  ...WAVE13A_PROGRAMMES,
  ...WAVE14A_PROGRAMMES,
  ...WAVE15A_PROGRAMMES,
  ...WAVE16A_PROGRAMMES,
  ...WAVE17A_PROGRAMMES,
  ...WAVE18A_PROGRAMMES,
  ...WAVE19A_PROGRAMMES,
  ...WAVE20A_PROGRAMMES,
  ...WAVE21A_PROGRAMMES,
  ...WAVE22A_PROGRAMMES,
  ...WAVE23A_PROGRAMMES,
  ...WAVE24A_PROGRAMMES,
  ...WAVE25A_PROGRAMMES,
  ...WAVE26A_PROGRAMMES,
  ...WAVE27A_PROGRAMMES,
  ...WAVE28A_PROGRAMMES,
  ...WAVE29A_PROGRAMMES,
  ...WAVE30A_PROGRAMMES,
  ...WAVE31A_PROGRAMMES,
  ...WAVE32A_PROGRAMMES,
  ...WAVE33A_PROGRAMMES,
  ...WAVE34A_PROGRAMMES,
  ...WAVE35A_PROGRAMMES,
  ...WAVE36A_PROGRAMMES,
  ...WAVE37A_PROGRAMMES,
  ...WAVE38A_PROGRAMMES,
];
