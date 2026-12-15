import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 12C — Standalone Statutory & National Entrance Examinations (3 live HTTP 200-verified exams):
 *   1. common-test-japan — Common Test for University Admissions (NCUEE / DNC Japan) [East & Southeast Asia]
 *   2. qqi-fet           — QQI FET Level 5/6 Major Awards (CAO Scoring Route, Ireland) [UK & Ireland]
 *   3. kmat-kerala       — Kerala Management Aptitude Test (CEE KMAT Kerala) [India]
 *
 * Every fact, marking rule, fee/credit formula, and URL verified directly against live HTTP 200
 * official Tier-1 exam-board pages and 2026 official PDF bulletins on 2026-12-07.
 */
export const WAVE12C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'common-test-japan',
    slug: 'common-test-japan',
    shortName: 'Common Test for University Admissions',
    fullName: 'Common Test for University Admissions (Daigaku Nyūgaku Kyōtsū Tesuto)',
    region: 'east-southeast-asia',
    domain: 'undergraduate-admission',
    conductingBody:
      'National Center for University Entrance Examinations (NCUEE / Daigaku Nyūshi Sentā, Independent Administrative Institution, Tokyo)',
    frequency: 'Once a year nationwide (mid-January two-day weekend sitting, plus designated make-up sittings)',
    mode: 'offline',
    duration:
      'Two-day nationwide paper-and-mark-sheet sitting across selected subject blocks (60 to 130 minutes per subject block, including an individual IC-player English Listening session)',
    totalMarks:
      'Subject-wise scaled/raw mark-card scores (typically 100 or 200 points per subject area across Japanese Language, Geography & History, Civics, Mathematics, Science, Foreign Languages, and Information; participating national, local public, and private universities apply institution-specific subject weights)',
    eligibility:
      'Graduates or expected March graduates of a Japanese upper-secondary school (or applicants completing 12 years of overseas formal schooling / MEXT-recognised high-school equivalency) applying to participating Japanese national, local public, or private universities.',
    websiteUrl: 'https://www.dnc.ac.jp/kyotsu/shiken_gaiyou/shikumi_unei.html',
    descriptionEn:
      'Administered simultaneously across every prefecture of Japan each January by the Independent Administrative Institution National Center for University Entrance Examinations (NCUEE / DNC, headquartered at Komaba, Meguro-ku, Tokyo) in collaboration with participating universities, the Common Test for University Admissions (Daigaku Nyūgaku Kyōtsū Tesuto, which succeeded the National Center Test in 2021) is Japan’s statutory first-stage nationwide undergraduate entrance examination. National universities (such as the University of Tokyo, Kyoto University, Osaka University, Tohoku University, Nagoya University, Institute of Science Tokyo, Kyushu University, and Hokkaido University) typically combine an applicant’s Common Test multi-subject profile with a university-administered second-stage written or interview examination (Niji Shiken), whereas many local public and private universities offer dedicated Common Test-utilization admission tracks (Kyōtsū Tesuto Riyō Nyūshi) without requiring a separate campus paper. Per NCUEE’s 2026 official English overview and operating rules, applicants register online through the NCUEE Common Test application portal (paying JPY 18,000 when registering for three or more subject areas or JPY 12,000 for two or fewer subject areas, plus an optional JPY 300 personal score-disclosure fee and payment handling charge). Note that privately financed non-Japanese international students commonly apply through the separate JASSO Examination for Japanese University Admission for International Students (EJU) or English-medium document/interview tracks instead of the Japanese-language Common Test — verify whether your target faculty requires the Common Test or EJU on its official admissions page and on dnc.ac.jp.',
    collegesAccepting: [
      'u-tokyo',
      'kyoto-u',
      'osaka-u',
      'tohoku-university',
      'nagoya-university',
      'institute-of-science-tokyo',
      'kyushu-university',
      'hokkaido-university',
      'osaka-university-of-economics',
      'osaka-seikei-university',
    ],
    sources: [
      {
        label: 'National Center for University Entrance Examinations (NCUEE) — About the NCUEE & Common Test for University Admissions (2026 Official English Brochure)',
        url: 'https://www.dnc.ac.jp/albums/abm.php?d=4&f=abm00017822.pdf&n=About_the_National_Center_for_University_Entrance_Examinations%282026%29.pdf',
      },
      {
        label: 'NCUEE (DNC) — Structure, Roles, Online Application & Examination Fee Schedule of the Common Test (大学入学共通テストの仕組み等)',
        url: 'https://www.dnc.ac.jp/kyotsu/shiken_gaiyou/shikumi_unei.html',
      },
      {
        label: 'NCUEE (DNC) — Institutional Overview & Statutory Mandate (大学入試センターの概要)',
        url: 'https://www.dnc.ac.jp/about/center_gaiyou/index.html',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'qqi-fet',
    slug: 'qqi-fet',
    shortName: 'QQI FET',
    fullName: 'QQI Further Education and Training (FET) Level 5 & Level 6 Major Awards (CAO Route)',
    region: 'uk-ireland',
    domain: 'undergraduate-admission',
    conductingBody:
      'Quality and Qualifications Ireland (QQI) — evaluated for undergraduate higher-education entry by the Central Applications Office (CAO, Galway)',
    frequency: 'Continuous modular assessment with annual QQI certification rounds reported to CAO for Autumn undergraduate entry',
    mode: 'offline',
    duration:
      'Typically 1 academic year of full-time Further Education and Training / Post-Leaving Certificate (PLC) coursework accumulating at least 120 QQI credits across ~8 component modules (or multi-year cumulative major-award completion)',
    totalMarks:
      'Maximum 390 CAO points from a full 120-credit NFQ Level 5 or Level 6 Major Award: each component’s credit value (5, 10, 15, 20, or 30 credits) is multiplied by grade weight (Pass = 1, Merit = 2, Distinction = 3) across the best 120 credits (up to 360 raw), then multiplied by 13 and divided by 12',
    eligibility:
      'Learners completing a full QQI FET (formerly FETAC) NFQ Level 5 or Level 6 Major Award (minimum 120 credits; standalone component certificates do not qualify for the CAO QQI scoring scheme) meeting any CAO course-specific major-award codes and module Distinction requirements.',
    websiteUrl: 'https://www.cao.ie/index.php?page=scoring&s=fetac',
    descriptionEn:
      'Validated and awarded by Quality and Qualifications Ireland (QQI) on Levels 5 and 6 of the Irish National Framework of Qualifications (NFQ) — typically through one-year Post-Leaving Certificate (PLC) and Education and Training Board (ETB) colleges — QQI Further Education and Training (FET) Major Awards provide a statutory progression route into Irish universities, technological universities, and colleges via the Central Applications Office (CAO). Under the uniform CAO QQI FET/FETAC scoring scheme in use across Irish Higher Education Institutions since 2017, an applicant must earn a full Major Award carrying at least 120 credits (normally eight 15-credit component modules; component certificates alone are ineligible). Each component’s credit value (5, 10, 15, 20, or 30 credits) is multiplied by 3 for a Distinction, 2 for a Merit, or 1 for a Pass, ranked from highest grade downward and summed up to a cumulative ceiling of 120 credits (maximum raw total 360), then multiplied by 13 and divided by 12 (rounded to the nearest whole number) for a maximum CAO score of 390 points. Many Irish honours (NFQ Level 8) and ordinary (NFQ Level 7) degrees — including reserved QQI FET nursing quotas and technological-university degrees at TU Dublin, Munster Technological University, and Atlantic Technological University — either rank QQI FET applicants in dedicated quota pools or require specific Major Award codes and Distinctions in mathematics or laboratory modules. Verify exact course-by-course Major Award requirements using CAO’s live QQI FET Requirements Look-up on cao.ie before applying.',
    collegesAccepting: [
      'technological-university-dublin',
      'munster-technological-university',
      'atlantic-technological-university',
    ],
    sources: [
      {
        label: 'Central Applications Office (CAO Ireland) — QQI FET/FETAC Qualifications & Scoring Hub',
        url: 'https://www.cao.ie/index.php?page=scoring&s=fetac',
      },
      {
        label: 'Central Applications Office (CAO Ireland) — Official QQI FET/FETAC Scoring Scheme (120-Credit × 13/12 = 390 Points Formula)',
        url: 'https://www2.cao.ie/fetac/FETAC_scoring.pdf',
      },
      {
        label: 'Central Applications Office (CAO Ireland) — Course-by-Course QQI FET/FETAC Requirements Look-up',
        url: 'https://www.cao.ie/index.php?page=fetac_search',
      },
      {
        label: 'Quality and Qualifications Ireland (QQI) — QQI Awards & National Framework of Qualifications (NFQ)',
        url: 'https://www.qqi.ie/what-we-do/qqi-awards',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'kmat-kerala',
    slug: 'kmat-kerala',
    shortName: 'CEE KMAT Kerala',
    fullName: 'Kerala Management Aptitude Test (CEE KMAT Kerala)',
    region: 'india',
    domain: 'management',
    conductingBody:
      'Office of the Commissioner for Entrance Examinations (CEE), Government of Kerala (Thiruvananthapuram)',
    frequency: 'Typically twice a year (Session I and Session II notifications per annual MBA admission cycle)',
    mode: 'online',
    duration: '180 minutes (3 hours) Computer-Based Test',
    totalMarks:
      '720 marks across 180 objective multiple-choice questions (+4 marks per correct response, -1 mark per incorrect response, 0 for unanswered; qualifying cut-off 10% [72/720] for General/SEBC and 7.5% [54/720] for SC/ST/PwD)',
    eligibility:
      'Completed (or appearing in the final year of) a recognised Bachelor’s degree of at least three years’ duration in Arts, Science, Engineering, Commerce, Management, or equivalent meeting the receiving Kerala university’s aggregate minimum; Indian and non-Indian nationals may apply (Kerala state reservation/fee concessions apply only to Keralite candidates; no upper age limit).',
    websiteUrl: 'https://cee.kerala.gov.in/kmat2026/',
    descriptionEn:
      'Conducted online by the Office of the Commissioner for Entrance Examinations (CEE), Government of Kerala, the Kerala Management Aptitude Test (CEE KMAT Kerala) is Kerala’s statutory state-level Computer-Based Entrance Examination for admission to Master of Business Administration (MBA) programmes across state university departments (including the University of Kerala’s Institute of Management in Kerala), autonomous colleges, and affiliated management institutions across Kerala (alongside national CAT and CMAT scores where accepted by the Admissions Supervisory Committee). Per CEE Kerala’s K-MAT 2026 Information Bulletin, the three-hour CBT comprises 180 objective questions worth 720 marks grounded in 10+2 fundamentals: English Language Usage and Reading Comprehension (50 questions, 200 marks), Quantitative Aptitude (50 questions, 200 marks), Data Sufficiency and Logical Reasoning (40 questions, 160 marks), and General Knowledge and Current Affairs (40 questions, 160 marks), scored at +4 for every correct answer and -1 negative marking for every wrong answer. General and SEBC candidates must secure at least 10% (72 out of 720 marks) to qualify — relaxed to 7.5% (54 marks) for SC/ST/PwD candidates — after which participating Kerala universities and MBA colleges compile final admission merit using the statutory 80:10:10 weighting (80% KMAT score, 10% Group Discussion, and 10% Personal Interview), with KMAT scores valid strictly for that single academic year’s MBA admission cycle. Verify active session dates, city codes, and participating MBA department rules on cee.kerala.gov.in before registering.',
    collegesAccepting: [
      'university-of-kerala',
      'cusat-kochi',
    ],
    sources: [
      {
        label: 'CEE Kerala — Kerala Management Aptitude Test (K-MAT 2026) Official Candidate Portal',
        url: 'https://cee.kerala.gov.in/kmat2026/',
      },
      {
        label: 'CEE Kerala — K-MAT 2026 Official Information Bulletin (180-Question / 720-Mark Blueprint, 10% & 7.5% Cut-Offs, 80:10:10 Weighting & Single-Year Validity)',
        url: 'https://cee.kerala.gov.in/kmat2026/pdf/InformationBulletin.pdf',
      },
      {
        label: 'CEE Kerala — K-MAT 2026 Official Notifications & Government Orders',
        url: 'https://cee.kerala.gov.in/kmat2026/notification',
      },
    ],
    lastVerified: '2026-12-07',
  },
];
