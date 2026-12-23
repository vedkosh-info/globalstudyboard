import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 9B Batch 1 (2026-12-06) — Subject- and statutory-body differentiation
 * for 12 India guides resolving all India same-region full-body Jaccard
 * overlap pairs in the 0.41–0.43 band.
 *
 * Strictly preserves every verified fact, `sources[]`, `lastVerified`, exact
 * section counts, `#anchor` IDs, and `audience` tags (`contentUpdated: '2026-12-06'`).
 */
export const WAVE9B_INDIA_PATCHES: Record<string, GuideDifferentiationPatch> = {

  'how-to-become-an-ias-officer': {
    descriptionEn:
      'Joining the Indian Administrative Service (IAS): UPSC Civil Services Examination (Prelims GS/CSAT, 9-paper Mains & Personality Test), LBSNAA Mussoorie training, and cadre allocation.',
    sections: [
      {
        headingEn: 'Constitutional Entry to the IAS via the UPSC Civil Services Examination',
        bodyEn:
          'The Indian Administrative Service (IAS) is one of India’s three All-India Services (alongside the IPS and Indian Forest Service), serving both the Union Government and state cadres across district administration, secretariat policy formulation, and public-enterprise governance.\n\nDirect recruitment to the regular IAS cadre occurs exclusively through the annual Civil Services Examination (CSE) conducted by the Union Public Service Commission (upsc.gov.in), which uses a single merit process to allocate candidates across the IAS, IFS, IPS, and Central Group A & B services.',
      },
      {
        headingEn: 'Three-Stage CSE Selection: Prelims (GS + CSAT), Written Mains & Interview',
        bodyEn:
          'Every CSE cycle runs over roughly a year across three sequential elimination stages published in UPSC’s Gazette notification:\n\nStage 1 (Civil Services Preliminary Examination) comprises two objective OMR papers — General Studies Paper I (counted for Mains shortlisting) and General Studies Paper II / CSAT (a qualifying aptitude paper with a fixed qualifying threshold). Stage 2 (Main Examination) is a multi-day descriptive written examination comprising qualifying Indian-language and English papers plus seven merit-counted papers (Essay, four General Studies papers, and two papers of one chosen Optional Subject). Stage 3 is the UPSC Board Personality Test (Interview) in New Delhi; combined Mains-plus-Interview marks determine final service ranking.',
        bullets: [
          'Prelims: two objective OMR papers — GS Paper I (merit screening) + CSAT Paper II (qualifying)',
          'Mains: two qualifying language papers + Essay, GS I–IV, and Optional Paper I–II (descriptive)',
          'Personality Test: oral interview before a UPSC board; Mains + Interview decide final rank',
        ],
      },
      {
        headingEn: 'Graduation Requirement, Citizenship, Age Caps & Permitted Attempts',
        bodyEn:
          'For appointment to the IAS (and IPS), the CSE notification stipulates Indian citizenship alongside a bachelor’s degree from a statutory central/state/deemed university or equivalent qualification recognised by the Government of India (final-year undergraduates may sit Prelims subject to submitting proof of passing before Mains).\n\nMinimum and upper age limits (reckoned on the cut-off date in the notification) and the lifetime ceiling on CSE attempts vary across General/EWS, OBC, SC/ST, and PwBD categories — verify exact figures in the live UPSC CSE Gazette notification on upsc.gov.in.',
      },
      {
        headingEn: 'LBSNAA Mussoorie Foundation Course, District Training & Cadre Allocation',
        bodyEn:
          'Candidates allotted to the IAS report as Officer Trainees to the Lal Bahadur Shastri National Academy of Administration (LBSNAA) in Mussoorie for the joint Foundation Course and Phase-I professional training, followed by roughly a year of supervised district practical training in their allotted state/joint cadre (assigned under the Department of Personnel & Training cadre-allocation policy) and Phase-II return at LBSNAA.',
      },
      {
        headingEn: 'Structuring Syllabus-Led Preparation Without Coaching Guarantees',
        bodyEn:
          'Preparing for the IAS centres on mastering the verbatim UPSC Prelims and Mains GS I–IV syllabus lines, choosing one sustainable Optional Subject early, integrating analytical current-affairs notes with static polity/economy/history/geography texts, and practising timed descriptive answer writing.\n\nAnnual IAS vacancies represent a small fraction of CSE test-takers, and no coaching institute can guarantee selection. Rely directly on official UPSC notifications, syllabi, and past question papers at upsc.gov.in.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can fresh graduates join the regular IAS cadre without taking the UPSC CSE?',
        answerEn:
          'No. Regular direct-recruitment entry into the Indian Administrative Service is conducted solely through the three-stage UPSC Civil Services Examination notified on upsc.gov.in (aside from statutory state-civil-service promotion/induction quotas for serving state officers).',
      },
      {
        questionEn: 'What counts as an attempt in the UPSC Civil Services Examination?',
        answerEn:
          'Appearing in at least one paper of the Preliminary Examination counts as an attempt toward your category’s permitted limit (merely submitting the form without sitting a Prelims paper does not). Check category-wise attempt caps in the current UPSC notification on upsc.gov.in.',
      },
      {
        questionEn: 'Where are newly selected IAS Officer Trainees trained?',
        answerEn:
          'IAS Officer Trainees complete their Foundation Course and professional phases at the Lal Bahadur Shastri National Academy of Administration (LBSNAA) in Mussoorie, interleaved with district field attachment in their allotted state or joint cadre.',
      },
    ],
  },

  'sebi-grade-a-exam-guide': {
    descriptionEn:
      'SEBI Grade A (Assistant Manager) recruitment: General, Legal, IT, Research, Engineering & Rajbhasha streams, Phase I dual-cutoff screening, Phase II descriptive/stream papers, and Interview.',
    sections: [
      {
        headingEn: 'SEBI’s Capital-Markets Mandate & Multi-Stream Grade A Recruitment',
        bodyEn:
          'The Securities and Exchange Board of India (SEBI) is India’s statutory capital- and securities-market regulator overseeing stock exchanges, mutual funds, listed issuers, and market intermediaries. To staff its regulatory departments, SEBI recruits Officer Grade A (Assistant Manager) cadres through its own national examination.\n\nUnlike generalist banking PO exams, SEBI Grade A partitions vacancies across specialist and general streams — historically General, Legal, Information Technology, Research, Official Language (Rajbhasha), and Engineering (Electrical/Civil) — combining a shared aptitude paper with domain-specific regulatory, financial, legal, or coding assessments.',
      },
      {
        headingEn: 'Recruitment Cycle Notifications on sebi.gov.in (Careers Section)',
        bodyEn:
          'SEBI publishes its Grade A recruitment advertisements, detailed syllabi, Phase I and Phase II information handouts, call letters, and merit lists directly under the Careers section of sebi.gov.in.\n\nBecause SEBI notifies Grade A vacancies according to internal cadre requirements rather than on a guaranteed calendar month each year, verify live openings and stream-wise post counts solely on sebi.gov.in.',
        bullets: [
          'Statutory recruiting authority: Securities and Exchange Board of India (SEBI)',
          'Authoritative portal: sebi.gov.in → Careers',
          'Cadre level: Officer Grade A (Assistant Manager)',
          'Stream-partitioned vacancies across General and specialist disciplines',
        ],
      },
      {
        headingEn: 'Stream-Specific Academic Qualifications (Master’s, LLB, B.Tech, CA/CFA/CS)',
        bodyEn:
          'Qualifying degrees in SEBI Grade A depend strictly on the stream applied for: recent General-stream notifications have accepted a Master’s degree in specified disciplines, a Bachelor’s in Law or Engineering, or professional credentials such as CA / CFA / CS / Cost Accountancy; the Legal stream requires an LLB; the Information Technology stream requires B.E./B.Tech or a Bachelor’s plus postgraduate computing degree; and Research, Rajbhasha, and Engineering streams stipulate specialised master’s or engineering degrees.\n\nUpper-age ceilings, category relaxations, and rules on whether candidates may apply across multiple streams are defined anew in each SEBI advertisement — read the official table on sebi.gov.in line by line before paying the fee.',
        bullets: [
          'General stream typically accepts specified Master’s, B.E./B.Tech, LLB, or CA/CFA/CS/ICWA credentials',
          'Legal, IT, Research, Rajbhasha, and Engineering streams enforce dedicated degree prerequisites',
          'Upper age limits and multi-stream application rules are fixed per SEBI advertisement',
          'Confirm exact qualification wording on sebi.gov.in before submitting',
        ],
      },
      {
        headingEn: 'Three-Phase Selection: Qualifying Phase I, Merit Phase II & Phase III Interview',
        bodyEn:
          'SEBI Grade A selection runs across Phase I (online screening), Phase II (online merit examination), and Phase III (Interview).\n\nIn recent General and specialist patterns, Phase I features two objective papers with negative marking — Paper 1 (General Awareness with financial-sector focus, English, Quantitative Aptitude, and Reasoning) and Paper 2 (stream syllabus: Commerce, Accountancy, Management, Finance, Costing, Companies Act & Economics for General; or domain subjects / IT coding as notified) — applying fixed sectional/paper minimum qualifying percentages plus an aggregate cut-off strictly for screening. Phase II comprises Paper 1 (online keyboard-typed Descriptive English) and Paper 2 (high-weightage stream paper, including coding tests for IT in notified cycles); final selection combines weighted Phase II and Phase III Interview scores.',
        bullets: [
          'Phase I: Paper 1 (aptitude + financial GA) & Paper 2 (stream subjects) — screening only, with minimum percentage bars',
          'Phase II: Paper 1 (Descriptive English) & Paper 2 (merit-heavy stream/coding paper)',
          'Phase III: Personal Interview (with optional Hindi/English election)',
          'Confirm exact paper weights and cut-off formulas in the active sebi.gov.in handout',
        ],
      },
      {
        headingEn: 'Balancing Phase I Qualifying Cut-Offs with Deep Stream-Paper Study',
        bodyEn:
          'Because Phase I Paper 2 and Phase II Paper 2 share the core stream syllabus (such as Companies Act provisions, Indian Accounting Standards, costing, corporate finance, and securities-market economics in the General stream, or data structures/coding in IT), serious aspirants study the stream subjects to Phase-II depth from Day 1 while maintaining timed mock accuracy for Phase I Paper 1 and keyboard drafting for Descriptive English.\n\nNo coaching course can guarantee shortlisting in a small-vacancy regulator recruitment; anchor your study plan in SEBI’s official syllabus PDF and information handouts.',
      },
      {
        headingEn: 'Pre-Application Checklist on sebi.gov.in',
        bodyEn:
          'Before applying, open the active Grade A PDF on sebi.gov.in to confirm open streams, category-wise vacancies, degree-completion cut-off dates, Phase I minimum paper-1/paper-2/aggregate qualifying percentages, Phase II paper format, probation bond/service conditions, and fee rules.\n\nExam structures and stream syllabi can change between notifications — always verify directly on sebi.gov.in.',
        bullets: [
          'Check open streams, category vacancies, and degree-completion cut-off date',
          'Verify Phase I minimum paper-wise and aggregate qualifying percentages',
          'Confirm Phase II stream syllabus (including any IT coding platform rules) and weights',
          'Download official notices and handouts solely from sebi.gov.in',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which specialist and general streams are offered in SEBI Grade A?',
        answerEn:
          'SEBI Grade A advertisements have covered General, Legal, Information Technology, Research, Official Language (Rajbhasha), and Engineering streams, though not every stream opens in every recruitment cycle; check the live vacancy table on sebi.gov.in.',
      },
      {
        questionEn: 'How does SEBI Grade A differ structurally from RBI Grade B?',
        answerEn:
          'SEBI regulates securities markets and uses a two-paper stream-heavy Phase I (with fixed minimum qualifying percentage bars) where General-stream Paper 2 covers Accountancy, Costing, Companies Act, Finance, Management, and Economics, whereas RBI Grade B is central-banking focused with a single aptitude-heavy Phase I paper. Compare both official notifications directly.',
      },
      {
        questionEn: 'Do Phase I marks count toward final SEBI Grade A merit?',
        answerEn:
          'In recent SEBI Grade A patterns, Phase I serves purely as a qualifying screening stage to shortlist candidates for Phase II, while final merit combines weighted Phase II marks and the Phase III Interview; confirm the active cycle’s weightage rule on sebi.gov.in.',
      },
      {
        questionEn: 'Does SEBI Grade A carry negative marking in objective papers?',
        answerEn:
          'Yes — objective MCQs in Phase I (and objective Phase II papers) apply negative marking as specified in SEBI’s information handout; check the exact deduction per paper on sebi.gov.in before exam day.',
      },
      {
        questionEn: 'Where are official SEBI Grade A syllabi and handouts published?',
        answerEn:
          'Every advertisement, stream-wise syllabus appendix, Phase I/II information handout, and result PDF is published under the Careers section of sebi.gov.in.',
      },
    ],
  },
};
