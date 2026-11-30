import type { Guide } from '@/lib/guides';

const yaleApplication = 'https://admissions.yale.edu/apply';
const yaleRequirements = 'https://admissions.yale.edu/requirements';
const yaleTimelines = 'https://admissions.yale.edu/timelines';
const yaleTesting = 'https://admissions.yale.edu/standardized-testing';
const princetonChecklist = 'https://admission.princeton.edu/apply/application-checklist';
const princetonPaper = 'https://admission.princeton.edu/apply/graded-written-paper';
const princetonTesting = 'https://admission.princeton.edu/apply/standardized-testing';
const uclaFirstYear = 'https://admission.ucla.edu/apply/first-year';
const uclaRequirements = 'https://admission.ucla.edu/apply/first-year/first-year-requirements';
const uclaMajor = 'https://admission.ucla.edu/apply/first-year/choosing-major';
const uclaReview = 'https://admission.ucla.edu/apply/first-year/first-year-requirements/application-review-process';
const uclaSupplements = 'https://admission.ucla.edu/apply/supplemental-applications';
const uclaInternational = 'https://admission.ucla.edu/apply/international-applicants';
const berkeleyFirstYear = 'https://admissions.berkeley.edu/apply-to-berkeley/first-year-applicants-uc-berkeley/';
const berkeleyFaq = 'https://admissions.berkeley.edu/application-faqs/';
const berkeleyTips = 'https://admissions.berkeley.edu/apply-to-berkeley/application-resources/application-tips/';
const berkeleyChecklist = 'https://admissions.berkeley.edu/apply-to-berkeley/first-year-applicants-uc-berkeley/applicant-checklist/';
const berkeleyMet = 'https://met.berkeley.edu/admissions/freshman-admissions/';

export const USA_FIRST_YEAR_GUIDES: Guide[] = [
  {
    slug: 'yale-first-year-admissions',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Yale First-Year Admissions: How to Apply',
    descriptionEn: 'Choose a Yale first-year application route, check early action rules, and plan for Yale’s SAT or ACT and school-document requirements.',
    readMinutes: 3,
    sections: [
      {
        headingEn: 'Choose one application platform and round',
        bodyEn: 'Yale accepts the Common Application, the Coalition Application on Scoir, and the QuestBridge Application. Submit one application per cycle. Check Yale’s timeline for Single-Choice Early Action, Regular Decision, or the QuestBridge National College Match if you are eligible for that route.',
        sourceUrls: [yaleApplication, yaleTimelines],
      },
      {
        headingEn: 'Check what Single-Choice Early Action permits',
        bodyEn: 'If you are considering applying early to Yale, read its early application restrictions before submitting another early application. Yale’s timeline explains the exceptions, including some nonbinding rounds. Use the rules on that page to plan applications to other universities.',
        sourceUrls: [yaleTimelines],
      },
      {
        headingEn: 'Arrange school documents and testing',
        bodyEn: 'Use Yale’s first-year checklist to arrange the teacher recommendations, the counselor recommendation, and the school report with your transcript. Yale requires SAT or ACT scores and accepts self-reported scores for review. Students who enroll must provide official results for the scores they reported.',
        sourceUrls: [yaleRequirements, yaleTesting],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I send AP or IB results as my only test scores?',
        answerEn: 'Yale requires an SAT or ACT score. You may also report AP or IB results.',
        sourceUrls: [yaleTesting],
      },
      {
        questionEn: 'Can I add a new score after I apply?',
        answerEn: 'Yale lets applicants self-report additional scores through its Application Status Portal. Check the testing page for guidance on when to send them.',
        sourceUrls: [yaleTesting],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['yale-university'],
    relatedGuideSlugs: ['common-app-vs-coalition-app', 'early-decision-vs-early-action-explained'],
    sources: [
      { label: 'Yale Undergraduate Admissions — First-year application options', url: yaleApplication },
      { label: 'Yale Undergraduate Admissions — First-year requirements', url: yaleRequirements },
      { label: 'Yale Undergraduate Admissions — Timelines and early application rules', url: yaleTimelines },
      { label: 'Yale Undergraduate Admissions — Standardized testing', url: yaleTesting },
    ],
    lastVerified: '2026-11-26',
    keywords: ['Yale first-year application', 'Yale single-choice early action', 'Yale SAT ACT requirement'],
  },
  {
    slug: 'princeton-first-year-admissions',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Princeton First-Year Admissions: How to Apply',
    descriptionEn: 'Prepare Princeton’s graded written paper, school forms and Common Application materials. Check the testing policy for your entry year.',
    readMinutes: 3,
    sections: [
      {
        headingEn: 'Find a graded paper before you start',
        bodyEn: 'Princeton requires a graded written paper. Its first-year guidelines call for an analytical paper originally written in English for an English, history or social studies course during your last three years of secondary school. Include the full paper, the assignment prompt, your grade and any available teacher comments. If your school does not give grades for assignments, Princeton asks for teacher comments and a rubric.',
        sourceUrls: [princetonPaper],
      },
      {
        headingEn: 'Assign each school form to the right person',
        bodyEn: 'Submit the application and Princeton-specific questions through the Common Application. Princeton lists the school report and counselor recommendation as separate items. Ask your school official to send the transcript and arrange the teacher recommendations listed on the checklist.',
        sourceUrls: [princetonChecklist],
      },
      {
        headingEn: 'Check testing against your planned entry year',
        bodyEn: 'Princeton says SAT and ACT scores are optional for fall 2027 entry. For fall 2028 entry it plans to require the SAT or ACT, with an exception for active military personnel. If you choose to submit scores for fall 2027 entry, Princeton asks the testing agency to send them directly. Check the published policy for your entry year and application round.',
        sourceUrls: [princetonTesting],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I use a poem or a short story as my graded paper?',
        answerEn: 'Princeton asks for expository writing. Choose a graded school assignment that explains or argues a point and follow the requirements on Princeton’s graded paper page.',
        sourceUrls: [princetonPaper],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['princeton-university'],
    relatedGuideSlugs: ['early-decision-vs-early-action-explained', 'us-college-application-timeline'],
    sources: [
      { label: 'Princeton Admission — First-year checklist', url: princetonChecklist },
      { label: 'Princeton Admission — Graded written paper', url: princetonPaper },
      { label: 'Princeton Admission — Standardized testing policies by entry year', url: princetonTesting },
    ],
    lastVerified: '2026-11-26',
    keywords: ['Princeton first-year application', 'Princeton graded written paper', 'Princeton testing policy'],
  },
  {
    slug: 'ucla-first-year-admissions',
    category: 'admissions',
    region: 'usa',
    titleEn: 'UCLA First-Year Admissions: How to Apply',
    descriptionEn: 'Apply to UCLA through the UC application and check how your first-choice major affects review, portfolios, auditions and separate deadlines.',
    readMinutes: 3,
    sections: [
      {
        headingEn: 'Identify which UCLA school offers your major',
        bodyEn: 'UCLA’s College of Letters and Science does not consider the choice of major when reviewing first-year applicants. The engineering school admits by declared major. UCLA also publishes distinct review and supplementary material rules for its arts, music, nursing, and theater, film and television schools. Confirm where your major sits before listing it on the UC application.',
        sourceUrls: [uclaMajor, uclaReview],
      },
      {
        headingEn: 'Track the UC application and your department supplement',
        bodyEn: 'Select UCLA on the University of California application. If your intended major requires supplemental materials, enter it as your first-choice major on the UC application and open UCLA’s supplemental application schedule. Record the campus application deadline and your department’s separate deadline. The department instructions specify whether you need items such as an audition or portfolio.',
        sourceUrls: [uclaFirstYear, uclaSupplements],
      },
      {
        headingEn: 'Check admission and English proficiency separately',
        bodyEn: 'UCLA does not use SAT or ACT scores for admission or scholarships. If your schooling includes time in a language other than English, check UCLA’s international first-year instructions to see whether you need separate evidence of English proficiency.',
        sourceUrls: [uclaRequirements, uclaInternational],
      },
    ],
    faqs: [
      {
        questionEn: 'Will UCLA review a supplemental major listed as my alternate?',
        answerEn: 'UCLA tells applicants to put a major requiring a supplement first. Its first-year application page says applicants who list one of these programs as their alternate are reviewed for their primary major.',
        sourceUrls: [uclaFirstYear],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['ucla'],
    relatedGuideSlugs: ['how-to-get-into-a-uc-campus', 'uc-berkeley-first-year-admissions'],
    sources: [
      { label: 'UCLA Undergraduate Admission — First-year applicants', url: uclaFirstYear },
      { label: 'UCLA Undergraduate Admission — First-year requirements', url: uclaRequirements },
      { label: 'UCLA Undergraduate Admission — Choosing a major', url: uclaMajor },
      { label: 'UCLA Undergraduate Admission — First-year review by school', url: uclaReview },
      { label: 'UCLA Undergraduate Admission — Supplemental application schedule', url: uclaSupplements },
      { label: 'UCLA Undergraduate Admission — International applicants', url: uclaInternational },
    ],
    lastVerified: '2026-11-26',
    keywords: ['UCLA first-year application', 'UCLA supplemental application', 'UCLA first-choice major'],
  },
  {
    slug: 'uc-berkeley-first-year-admissions',
    category: 'admissions',
    region: 'usa',
    titleEn: 'UC Berkeley First-Year Admissions: How to Apply',
    descriptionEn: 'Check UC Berkeley’s major policies before selecting a primary major, then track campus-specific requests in MAP@Berkeley.',
    readMinutes: 3,
    sections: [
      {
        headingEn: 'Check the college and major before submitting',
        bodyEn: 'Start with the Berkeley campus selection in the University of California application. Review Berkeley’s application FAQs before you choose a primary major. The campus explains that requests to change majors after enrolment depend on the college and major. Read the rules for the major you actually want to study before choosing another one.',
        sourceUrls: [berkeleyFaq, berkeleyTips],
      },
      {
        headingEn: 'Prepare the record Berkeley reviews',
        bodyEn: 'Check the first-year eligibility page for UC subject requirements, then report your coursework and planned classes in the UC application. Berkeley describes how it reviews your course record and personal insight responses in context. Its application tips explain how to use the responses to give specific evidence about your experiences.',
        sourceUrls: [berkeleyFirstYear, berkeleyTips],
      },
      {
        headingEn: 'Open MAP@Berkeley when your invitation arrives',
        bodyEn: 'Watch the email address you entered on the UC application for Berkeley’s portal instructions. In MAP@Berkeley you can check your status and complete campus forms. Some programs, including listed Management, Entrepreneurship, & Technology pathways, have additional material in the applicant checklist. Read the instructions for your chosen program promptly.',
        sourceUrls: [berkeleyChecklist, berkeleyMet],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I rely on Berkeley reviewing my alternate major?',
        answerEn: 'Plan around your primary choice. Berkeley’s application tips say the campus is likely to review only the primary major.',
        sourceUrls: [berkeleyTips],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['uc-berkeley'],
    relatedGuideSlugs: ['how-to-get-into-a-uc-campus', 'ucla-first-year-admissions'],
    sources: [
      { label: 'UC Berkeley Undergraduate Admissions — First-year eligibility and review', url: berkeleyFirstYear },
      { label: 'UC Berkeley Undergraduate Admissions — Application and major FAQs', url: berkeleyFaq },
      { label: 'UC Berkeley Undergraduate Admissions — Application tips', url: berkeleyTips },
      { label: 'UC Berkeley Undergraduate Admissions — Applicant checklist and portal', url: berkeleyChecklist },
      { label: 'UC Berkeley M.E.T. — First-year admission requirements', url: berkeleyMet },
    ],
    lastVerified: '2026-11-26',
    keywords: ['UC Berkeley first-year application', 'Berkeley primary major', 'MAP Berkeley applicant checklist'],
  },
];
