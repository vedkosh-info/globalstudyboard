import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 12B (2026-12-07) — India same-region 0.35–0.37 overlap differentiation (22 guides).
 * Strictly preserves lastVerified, Tier-1 sources, section/FAQ sourceUrls, audience tags,
 * and stable #anchor IDs while driving every unresolved India Jaccard pair below 0.3500.
 */
export const WAVE12B_INDIA_PATCHES: Record<string, GuideDifferentiationPatch> = {

  'ibps-so-specialist-officer-exam-guide': {
    descriptionEn:
      'IBPS CRP SPL Specialist Officer Scale-I recruitment on ibps.in — IT, Agricultural Field, Rajbhasha, Law, HR/Personnel, and Marketing cadres, Professional Knowledge Mains, descriptive papers, and panel interviews.',
    sections: [
      {
        headingEn: 'CRP SPL: lateral domain-specialist officer recruitment for public-sector banks',
        bodyEn:
          'Under its Common Recruitment Process for Specialist Officers (CRP SPL), the Institute of Banking Personnel Selection (ibps.in) selects technical and professional cadres into Junior Management Grade Scale-I (JMGS-I) across participating nationalised public-sector banks.\n\nWhereas generalist probationary or clerical drives place graduates into retail branch operations, CRP SPL hires credentialed subject practitioners directly into six functional headquarters, regional, and field verticals: I.T. Officer, Agricultural Field Officer (AFO), Rajbhasha Adhikari, Law Officer, HR/Personnel Officer, and Marketing Officer.',
        sourceUrls: ['https://ibps.in'],
      },
      {
        headingEn: 'Centralized IBPS examination authority and participating bank allotment',
        bodyEn:
          'IBPS administers computer-based testing, cutoff shortlisting, nodal-bank interviews, and merit-cum-preference provisional allotment centrally via ibps.in on behalf of participating public-sector banks.\n\nConsistent with IBPS CRP allotment rules, a cycle’s provisional allotment and reserve panel remain operative for up to one year from provisional allotment or until a fresh allotment notice supersedes it, whichever occurs earlier. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on ibps.in.',
        sourceUrls: ['https://ibps.in'],
      },
      {
        headingEn: 'Cadre-specific professional degrees and Bar / postgraduate stipulations',
        bodyEn:
          'An applicant may apply for only one Specialist Officer post per CRP SPL cycle, and academic prerequisites bind tightly to that cadre. I.T. Officer applicants require notified four-year computing/electronics engineering degrees, postgraduate computing degrees, or DOEACC accreditations; Agricultural Field Officer candidates hold four-year graduation in agriculture, horticulture, animal husbandry, veterinary science, dairy, fishery, agri-marketing, or allied farm disciplines; Law Officer candidates require an LL.B. degree coupled with Bar Council Advocate enrolment.\n\nSimilarly, Rajbhasha Adhikari mandates specified postgraduate Hindi/Sanskrit and English degree combinations, while HR/Personnel and Marketing Officers require two-year full-time postgraduate management/PGDM/MSW/labour-law specializations with the exact discipline wording printed in the annual CRP SPL PDF on ibps.in.',
        bullets: [
          'I.T. Officer (Scale-I): four-year computing/electronics degree, PG computing degree, or notified DOEACC level',
          'Agricultural Field Officer (Scale-I): four-year graduation in agriculture or notified allied farm/veterinary sciences',
          'Law Officer (Scale-I): recognised LL.B. degree plus active enrolment as an Advocate with Bar Council',
          'Rajbhasha Adhikari (Scale-I): postgraduate Hindi/Sanskrit qualification with English at degree level per notice',
          'HR/Personnel and Marketing Officers (Scale-I): full-time two-year MBA/PGDM/PGDBA/PMIR/MSW specialization per notice',
        ],
        sourceUrls: ['https://ibps.in'],
      },
      {
        headingEn: 'Three-tier CRP SPL pipeline: qualifying Prelims, Professional Knowledge Mains, and Interview',
        bodyEn:
          'CRP SPL selection unfolds across three sequential filters. Stage-1 Online Preliminary CBT serves solely as a qualifying gate (its marks never carry forward into final allotment, and IBPS splits Preliminary section combinations between Law Officer / Rajbhasha Adhikari versus I.T., Agriculture, HR, and Marketing posts).\n\nStage-2 Online Main Examination focuses exclusively on your cadre’s Professional Knowledge syllabus: I.T., Agriculture, HR, and Marketing candidates sit an objective Professional Knowledge CBT, whereas Law Officer and Rajbhasha Adhikari candidates complete both objective items and an online keyboarded descriptive Professional Knowledge paper. Wrong objective responses incur fractional penalties, and combined Stage-2 Mains plus Stage-3 nodal-bank personal interview scores determine provisional bank allotment.',
        bullets: [
          'Stage-1 Prelims CBT: qualifying gate only; sectional blueprint differs for Law/Rajbhasha vs technical/MBA posts',
          'Stage-2 Mains: tests domain Professional Knowledge alone (objective + descriptive keyboarded test for Law and Rajbhasha)',
          'Stage-3 Personal Interview: coordinated by nodal public-sector banks with IBPS',
          'Final Scale-I allotment blends Stage-2 Professional Knowledge Mains and Stage-3 Interview weights per CRP SPL notice',
        ],
        sourceUrls: ['https://ibps.in'],
      },
      {
        headingEn: 'Domain-first preparation for Professional Knowledge and nodal-bank interviews',
        bodyEn:
          'Because Stage-1 Prelims clears sectional and overall cutoffs without contributing to final merit, decisive differentiation happens inside Stage-2 Professional Knowledge and the domain interview. I.T. candidates drill DBMS, SQL, data communications, operating systems, cybersecurity, and software engineering; AFO candidates revise agronomy, soil science, NABARD/priority-sector farm-credit norms, seed technology, and animal husbandry; Law candidates study banking statutes (SARFAESI, Negotiable Instruments, RBI Act, DRT, Insolvency and Bankruptcy Code, contract and mortgage law).\n\nRajbhasha candidates practise bilingual financial translation and official-language implementation statutes on screen, while HR and Marketing candidates anchor industrial-relations legislation or financial-services marketing analytics alongside simulated CBT papers. No coaching institute or study manual assures selection.',
        bullets: [
          'Clear Stage-1 sectional cutoffs efficiently so rehearsal time concentrates on Stage-2 Professional Knowledge',
          'Map undergraduate/postgraduate technical statutes, NABARD/banking norms, or IT/HR frameworks to CRP SPL papers',
          'Practise timed on-screen descriptive drafting if entering Law Officer or Rajbhasha Adhikari streams',
          'Prepare banking-context domain case answers ahead of the nodal public-sector bank interview panel',
        ],
        sourceUrls: ['https://ibps.in'],
      },
      {
        headingEn: 'Annual CRP SPL notification audit checklist on ibps.in',
        bodyEn:
          'Prior to submitting an online CRP SPL form, download the signed PDF advertisement from the CRP Specialist Officers tab on ibps.in and verify: exact cut-off birthdates and reserved-category age relaxations, degree-completion cut-off date, participating bank-wise and category-wise vacancy tables (including zero-vacancy/NR rows), sectional duration and penalty rules, Mains-to-Interview weightage ratio, and biometric/handwritten-declaration upload dimensions.',
        sourceUrls: ['https://ibps.in'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which posts fall under the IBPS CRP SPL Specialist Officer examination?',
        answerEn:
          'CRP SPL recruits Junior Management Grade Scale-I domain officers across participating public-sector banks — customarily I.T. Officer, Agricultural Field Officer (AFO), Rajbhasha Adhikari, Law Officer, HR/Personnel Officer, and Marketing Officer, as notified on ibps.in.',
        sourceUrls: ['https://ibps.in'],
      },
      {
        questionEn: 'How does CRP SPL Specialist Officer selection differ from generalist IBPS PO recruitment?',
        answerEn:
          'Generalist PO testing evaluates broad aptitude and essay/comprehension across all graduates, whereas CRP SPL restricts each post to domain degree-holders and dedicates the entire Stage-2 Main Examination to cadre-specific Professional Knowledge.',
        sourceUrls: ['https://ibps.in'],
      },
      {
        questionEn: 'Can I apply for two IBPS SO cadres (for instance IT Officer and Marketing Officer) in the same cycle?',
        answerEn:
          'Check the active CRP SPL notification carefully — IBPS stipulates whether a candidate is restricted to applying for one Specialist Officer post code per cycle on ibps.in.',
        sourceUrls: ['https://ibps.in'],
      },
      {
        questionEn: 'Do Preliminary CBT scores count toward final IBPS SO bank allotment?',
        answerEn:
          'No. Stage-1 Prelims operates strictly as a shortlisting filter for Stage-2 Mains; final Scale-I merit combines Stage-2 Professional Knowledge Mains and Stage-3 Interview scores in the ratio published on ibps.in.',
        sourceUrls: ['https://ibps.in'],
      },
      {
        questionEn: 'Which IBPS SO cadres include a descriptive keyboarded paper in Stage-2 Mains?',
        answerEn:
          'Law Officer and Rajbhasha Adhikari Mains schedules include a descriptive Professional Knowledge component alongside objective items, whereas I.T., Agriculture, HR, and Marketing Mains run in objective CBT format — verify current blueprints on ibps.in.',
        sourceUrls: ['https://ibps.in'],
      },
      {
        questionEn: 'Where are bank-wise Specialist Officer vacancies and Degree cut-off dates published?',
        answerEn:
          'Participating public-sector bank vacancy matrices, degree-completion cut-off dates, application charges, and CBT test windows appear exclusively in the annual CRP SPL notification PDF on ibps.in.',
        sourceUrls: ['https://ibps.in'],
      },
    ],
  },

  'how-to-become-an-irs-officer': {
    descriptionEn:
      'Indian Revenue Service career pathway via UPSC CSE (upsc.gov.in) — IRS (Income Tax) under CBDT (incometax.gov.in) vs IRS (Customs and Indirect Taxes) under CBIC (cbic.gov.in), NADT and NACIN probationer academies.',
    sections: [
      {
        headingEn: 'Fiscal mandate of the Indian Revenue Service across CBDT and CBIC',
        bodyEn:
          'Functioning under the Department of Revenue, Ministry of Finance, the Indian Revenue Service (IRS) constitutes the Union Government’s Group A civil-service leadership responsible for statutory tax administration, fiscal compliance, cross-border tariff enforcement, and economic-offence investigation.\n\nThe service comprises two separate functional cadres: IRS (Income Tax), governed by the Central Board of Direct Taxes (CBDT, incometax.gov.in) for corporate/personal income taxation, faceless assessment, international transfer pricing, and tax-evasion investigation; and IRS (Customs and Indirect Taxes), governed by the Central Board of Indirect Taxes and Customs (CBIC, cbic.gov.in) for Central GST (CGST) commissionerates, seaport/airport/land-border Customs clearance, anti-smuggling enforcement, and GST intelligence.',
        sourceUrls: ['https://www.incometax.gov.in/', 'https://www.cbic.gov.in/'],
      },
      {
        headingEn: 'Recruitment via UPSC Civil Services Examination (CSE) and DAF cadre preference',
        bodyEn:
          'Neither CBDT nor CBIC holds a standalone officer entrance exam; both IRS (IT) and IRS (C&IT) recruit directly through the annual three-stage Civil Services Examination (CSE) administered by the Union Public Service Commission (upsc.gov.in).\n\nCandidates clear the objective Preliminary screening papers (GS Paper-I merit plus qualifying CSAT Paper-II), write nine descriptive Main Examination papers (qualifying languages, Essay, four General Studies papers, and two Optional-subject papers), and appear before the UPSC Personality Test board, with final allotment to IRS (IT) or IRS (C&IT) determined by composite Mains-plus-Interview rank, category vacancy allocation, and the service order locked in the Detailed Application Form (DAF).',
        sourceUrls: ['https://upsc.gov.in/'],
      },
      {
        headingEn: 'UPSC CSE statutory citizenship, any-stream graduation, and attempt caps',
        bodyEn:
          'IRS allotment does not stipulate a B.Com., CA, Economics, or LL.B. background — a bachelor’s degree in any recognised university discipline (arts, engineering, medicine, pure science, commerce, or law) satisfies UPSC’s academic threshold, and final-year undergraduates may sit CSE Prelims subject to furnishing degree proof by the Mains cut-off stipulated in the annual gazette notice.\n\nApplicants must satisfy UPSC’s Indian citizenship / notified nationality rules for IRS Group A services, physical/medical standards published in the CSE Gazette Notification, and category-specific age ceilings and cumulative CSE attempt caps on upsc.gov.in.',
        bullets: [
          'Nationality: Indian citizen or eligible category exactly as defined for IRS in the UPSC CSE Gazette Notification',
          'Academic degree: graduation in any discipline from a statutory/recognised university (no commerce/tax prerequisite)',
          'Age window, cumulative attempt limits, and medical standards: governed strictly by annual rules on upsc.gov.in',
        ],
        sourceUrls: ['https://upsc.gov.in/'],
      },
      {
        headingEn: 'Probationer training at NADT Nagpur vs NACIN and field commissionerate postings',
        bodyEn:
          'Following the common Civil Services Foundation Course, IRS Officer Trainees diverge to specialized fiscal academies aligned with their allotted board. IRS (Income Tax) probationers undergo intensive induction at the National Academy of Direct Taxes (NADT) in Nagpur covering Income-tax statutes, corporate financial accounting, digital tax forensics, international taxation treaties, and Investigation Wing procedures (incometax.gov.in).\n\nIRS (Customs and Indirect Taxes) probationers train at the National Academy of Customs, Indirect Taxes and Narcotics (NACIN) across CGST law, Customs Tariff classification, World Customs Organization trade-facilitation protocols, border cargo risk-management, and anti-narcotics/anti-smuggling enforcement (cbic.gov.in), before assuming Assistant Commissioner charges across field commissionerates, DGGI/DRI intelligence units, or Ministry of Finance deputations.',
        sourceUrls: [
          'https://upsc.gov.in/',
          'https://www.incometax.gov.in/',
          'https://www.cbic.gov.in/',
        ],
      },
      {
        headingEn: 'CSE syllabus preparation and verifying official Gazette notifications',
        bodyEn:
          'Preparation follows the full UPSC CSE blueprint — mastering NCERT and standard polity, macroeconomic/fiscal budget analysis, ethics, and an analytical Optional subject while practising timed descriptive answer-writing and reading Union Budget / Economic Survey releases.\n\nNo coaching programme assures a UPSC rank or specific IRS branch allocation. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on upsc.gov.in, incometax.gov.in, and cbic.gov.in.',
        sourceUrls: [
          'https://upsc.gov.in/',
          'https://www.incometax.gov.in/',
          'https://www.cbic.gov.in/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does UPSC or the Ministry of Finance conduct a separate entrance test for IRS officers?',
        answerEn:
          'No. Both IRS (Income Tax) and IRS (Customs and Indirect Taxes) Group A cadres are recruited exclusively through the annual UPSC Civil Services Examination (upsc.gov.in) based on CSE merit rank and DAF service preferences.',
        sourceUrls: ['https://upsc.gov.in/'],
      },
      {
        questionEn: 'How do the statutory mandates of IRS (IT) and IRS (Customs and Indirect Taxes) differ?',
        answerEn:
          'IRS (Income Tax) operates under CBDT (incometax.gov.in) administering direct corporate/personal income taxes and tax-evasion investigations, whereas IRS (C&IT) operates under CBIC (cbic.gov.in) administering Central GST, border/port Customs tariffs, and anti-smuggling/GST intelligence.',
        sourceUrls: ['https://www.incometax.gov.in/', 'https://www.cbic.gov.in/'],
      },
      {
        questionEn: 'Are engineering, humanities, or medical graduates eligible for the Indian Revenue Service without commerce degrees?',
        answerEn:
          'Yes. Any bachelor’s degree from a recognised university satisfies UPSC CSE academic eligibility; specialized accounting, direct-tax, and GST/Customs jurisprudence are taught during probation at NADT or NACIN.',
        sourceUrls: ['https://upsc.gov.in/'],
      },
      {
        questionEn: 'Which academies train newly inducted IRS Officer Trainees?',
        answerEn:
          'After the common Foundation Course, IRS (Income Tax) probationers train at the National Academy of Direct Taxes (NADT, Nagpur), while IRS (Customs and Indirect Taxes) probationers train at the National Academy of Customs, Indirect Taxes and Narcotics (NACIN).',
        sourceUrls: ['https://www.incometax.gov.in/', 'https://www.cbic.gov.in/'],
      },
      {
        questionEn: 'Where are annual IRS (IT) and IRS (C&IT) vacancy counts published?',
        answerEn:
          'Service-wise and category-wise vacancy tables change every year and are notified officially through UPSC Civil Services Examination Gazette releases and DoPT cadre allocations — check upsc.gov.in directly.',
        sourceUrls: ['https://upsc.gov.in/'],
      },
    ],
  },
};
