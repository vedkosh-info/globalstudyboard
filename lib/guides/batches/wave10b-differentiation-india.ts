import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 10B Batch 1 (2026-12-06) — Statutory & exam-specific differentiation
 * for 15 India guides resolving all same-region full-body Jaccard overlap pairs
 * in the 0.39–0.41 band (`rrb-ntpc` vs `rrb-alp`/`rrb-group-d`/`ssc-je`, `data-science`
 * vs `ai-courses`, `cds` vs `afcat`, `jee-main-eligibility` vs `neet-ug-eligibility`,
 * `ssc-cgl` vs `bank-po`, `clat` vs `ailet`, `economics-honours` vs `english-literature`,
 * `nepal` vs `bhutan`, `ies-iss` vs `geo-scientist`, `agniveer` vs `coast-guard`,
 * `mht-cet-cap` vs `eapcet`, `esic` vs `dsssb`, `gre` vs `gmat`, `collateral-free-loan`
 * vs `apply-education-loan`, and `gpat` vs `niper-jee`).
 *
 * Strictly preserves every verified fact, `sources[]`, section/FAQ `sourceUrls[]`,
 * `lastVerified`, exact section counts, `#anchor` IDs, and `audience` tags
 * (`contentUpdated: '2026-12-06'`).
 */
export const WAVE10B_INDIA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  'rrb-ntpc-exam-guide': {
    descriptionEn:
      'Indian Railways RRB NTPC (Non-Technical Popular Categories) guide: 12th-pass clerical/traffic vs graduate commercial posts, screening CBT-1, merit CBT-2, CBAT/Typing tests, and RRCB verification.',
    sections: [
      {
        headingEn: 'Clerical, Traffic & Commercial Scope of RRB NTPC',
        bodyEn:
          'Railway Recruitment Board Non-Technical Popular Categories (RRB NTPC) fills non-engineering operational, commercial, traffic, and accounts cadres across Indian Railways zones — distinct from locomotive-running ALP/Technician cadres and Track-Maintainer Level-1 Group D drives.\n\nA single Centralised Employment Notice (CEN) splits NTPC vacancies into two qualification tiers: undergraduate (10+2 pass) clerical/accounts/ticket posts and graduate-degree station/traffic/senior-clerical posts. Exact post designations, pay levels, and zone-wise vacancy tables are defined in that cycle’s official CEN.',
      },
      {
        headingEn: 'Regional RRBs & Railway Recruitment Control Board (RRCB) Governance',
        bodyEn:
          'Recruitment is administered across regional Railway Recruitment Boards under the policy oversight of the Railway Recruitment Control Board (RRCB), Ministry of Railways.\n\nApplicants select one participating regional RRB during online registration and sit nationwide computer-based sittings. Rely exclusively on rrcb.gov.in, rrb.indianrailways.gov.in, and official regional RRB domains for CEN corrigenda, city-intimation slips, e-call letters, objection trackers, and provisional panels.',
      },
      {
        headingEn: '10+2 vs Bachelor’s Qualification Tiers & Post-Wise Eligibility',
        bodyEn:
          'Academic eligibility tracks the two NTPC post tiers: Class 12 (10+2) completion unlocks the undergraduate post cluster, whereas a recognised bachelor’s degree unlocks both clusters where age criteria match. Designated clerical/accounts cadres additionally mandate English or Hindi computer typing proficiency verified after CBT-2.\n\nUpper-age cut-offs, statutory category relaxations, medical-vision classifications, nationality clauses, and fee-refund rules after CBT-1 attendance change across CEN editions — verify every clause directly in the active notification.',
        bullets: [
          '10+2 (undergraduate) NTPC cluster vs bachelor’s-degree (graduate) NTPC cluster',
          'Post-specific medical-vision standards and typing-speed conditions listed per designation',
          'Age-reckoning date, category relaxations, and CBT-1 attendance fee-refund terms set in the CEN',
          'Confirm Indian citizenship/nationality eligibility clauses in the official RRB notice',
        ],
      },
      {
        headingEn: 'Screening CBT-1, Merit CBT-2 & CBAT / Typing Skill Stages',
        bodyEn:
          'NTPC filtering begins with 1st Stage CBT (CBT-1), an objective screening paper whose normalised scores shortlist candidates (separately for 10+2 and graduate clusters) into 2nd Stage CBT (CBT-2) without carrying forward into final merit unless specified. CBT-2 tests General Awareness, Mathematics, and General Intelligence & Reasoning at greater item count and difficulty, with fractional negative marking on wrong responses.\n\nTraffic/station cadres then sit a Computer-Based Aptitude Test (CBAT), clerical cadres sit a qualifying Typing Skill Test, and shortlisted candidates complete Document Verification and Railway Medical Examination.',
        bullets: [
          'CBT-1: common objective screening filter across General Awareness, Mathematics, and Reasoning',
          'CBT-2: merit-determining objective stage with separate shortlists by qualification level',
          'CBAT (traffic/station posts) or qualifying Typing Skill Test (clerical/accounts posts)',
          'Document Verification and Railway Medical Fitness classification prior to empanelment',
          'Fractional negative marking applies in CBT stages — check the active CEN marking rule',
        ],
      },
      {
        headingEn: 'Structuring Quantitative, General Awareness & Skill-Test Practice',
        bodyEn:
          'Because NTPC omits engineering trade syllabi, preparation centres on arithmetic/mensuration speed, puzzle and analytical reasoning, and broad General Awareness spanning general science, Indian Railways/static knowledge, and current events. Treat CBT-1 mocks as a high-accuracy shortlisting hurdle while building stamina for CBT-2’s denser paper.\n\nCandidates listing typing-linked preferences should practise touch-typing without spell-check early rather than waiting for CBT-2 results. Empanelment is strictly merit-based against notified RRB vacancies; no coaching centre or test series can guarantee selection.',
        bullets: [
          'Arithmetic, data interpretation, and non-verbal/analytical reasoning drills under negative marking',
          'Broad General Awareness revision covering general science, static facts, and current developments',
          'Full-length timed CBT simulations to calibrate attempt-versus-skip discipline',
          'Early touch-typing or psychometric CBAT familiarisation matched to your post preferences',
        ],
      },
      {
        headingEn: 'CEN Verification Checklist Before Locking Regional RRB Preferences',
        bodyEn:
          'Before locking your chosen RRB and post-preference order, cross-check the current Centralised Employment Notice from cover to annexures on rrcb.gov.in and rrb.indianrailways.gov.in.\n\nVacancy distributions, medical standards (such as A-2 vision for traffic roles without spectacles), exam-fee refund bank-account rules, and CBT syllabi change across cycles — never rely on forwarded social-media charts.',
        bullets: [
          'Zone-wise 10+2 and graduate post vacancies plus medical/vision category per post',
          'Reckoning dates for degree completion, age ceilings, and reserved-category certificates',
          'CBT-1/CBT-2 question distribution, negative-marking deduction, and normalisation formula',
          'CBAT vs Typing Skill Test applicability across your ranked post preferences',
          'Official corrigenda and schedule updates on rrcb.gov.in and rrb.indianrailways.gov.in',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which authority conducts RRB NTPC recruitment?',
        answerEn:
          'Regional Railway Recruitment Boards (RRBs) conduct NTPC recruitment under the Railway Recruitment Control Board (RRCB), Ministry of Railways, publishing official notices on rrcb.gov.in and rrb.indianrailways.gov.in.',
      },
      {
        questionEn: 'How do 10+2 and graduate NTPC post clusters differ?',
        answerEn:
          'A single NTPC notification groups Class 12-eligible clerical/commercial posts separately from bachelor’s-degree station, traffic, and senior-clerical posts; verify post-wise qualification and age limits in the current CEN.',
      },
      {
        questionEn: 'Do CBT-1 marks count toward the final RRB NTPC merit list?',
        answerEn:
          'CBT-1 functions as a qualifying screening stage to shortlist candidates into CBT-2, whereas CBT-2 (plus CBAT where applicable) drives merit prior to Typing Skill Tests, Document Verification, and medical checks; confirm exact weighting in the CEN.',
      },
      {
        questionEn: 'Does RRB NTPC deduct marks for wrong answers?',
        answerEn:
          'Yes. Both CBT-1 and CBT-2 enforce fractional negative marking for incorrect multiple-choice responses; verify the exact deduction fraction and category qualifying minimums in the official notification.',
      },
      {
        questionEn: 'Where should I check current RRB NTPC vacancies, age limits, and fee refunds?',
        answerEn:
          'Vacancies, age bands, medical standards, and CBT-1 attendance fee-refund terms vary every cycle; check only the live Centralised Employment Notice on rrcb.gov.in and rrb.indianrailways.gov.in.',
      },
    ],
  },

  'data-science-courses-in-india': {
    descriptionEn:
      'Studying Data Science in India: statistical inference, SQL/wrangling, B.Sc./B.Tech/M.Sc. vs UGC/AICTE-recognised online degrees, project portfolios, and realistic analytics roles.',
    sections: [
      {
        headingEn: 'Statistical Inference, Data Engineering & Domain Framing',
        bodyEn:
          'Data science centres on extracting defensible, quantitative evidence from structured and unstructured datasets by pairing probability, statistical inference, and experimental design with programmatic data pipelines and predictive machine-learning models — whereas standalone AI tracks often lean deeper into neural architectures, perception, or autonomous agents.',
      },
      {
        headingEn: 'Campus B.Tech / B.Sc. / M.Sc. Degrees vs Recognised Online Credentials',
        bodyEn:
          'Indian learners enter data science through four-year B.Tech/B.S. Data Science & Engineering degrees, three- or four-year B.Sc. Statistics / Data Science honours degrees, postgraduate M.Sc./M.Tech/PGDM analytics tracks, or modular online degrees and continuing-education certificates. Before enrolling in any degree-granting programme (especially online or ODL formats), verify institutional and programme entitlement on ugc.gov.in and aicte.gov.in.',
        bullets: [
          'Undergraduate B.Tech, B.S., or B.Sc. degrees in Data Science, Statistics, or Mathematics & Computing',
          'Postgraduate M.Sc., M.Tech, and AICTE/UGC-recognised analytics diplomas',
          'Continuing-education and online university certificates — verify statutory entitlement first',
        ],
      },
      {
        headingEn: 'Core Competencies: Probability, SQL, Exploratory Analysis & Reproducible Code',
        bodyEn:
          'Rigorous syllabi build linear algebra, probability distributions, hypothesis testing, regression, relational databases (SQL), Python/R data wrangling, feature validation, and visual storytelling. End-to-end repositories working with messy real-world datasets signal practical readiness far better than certificate counts alone.',
      },
      {
        headingEn: 'Analytics, Biometrics, Operations & Engineering Career Directions',
        bodyEn:
          'Graduates apply statistical and data-pipeline skills across business intelligence, product experimentation, financial risk modelling, biostatistics, supply-chain analytics, and data engineering. Because toolchains evolve rapidly and no course guarantees employment or pay levels, inspect each institution’s official syllabus and faculty lab work on primary websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is a dedicated B.Tech in Data Science mandatory to enter the field?',
        answerEn:
          'No. Practitioners qualify via Statistics, Mathematics, Economics, Computer Science, or Engineering degrees as well as postgraduate specialisations, provided they build strong statistical and programming foundations.',
      },
      {
        questionEn: 'How do I check whether an online Data Science degree in India is valid?',
        answerEn:
          'Verify whether the awarding university holds current UGC (ugc.gov.in) Online/ODL entitlement and, where technical approval applies, AICTE (aicte.gov.in) recognition, and inspect the full credit curriculum.',
      },
      {
        questionEn: 'How does Data Science differ from a pure Machine Learning track?',
        answerEn:
          'Data science spans data collection, cleaning, statistical inference, causal/experimental analysis, and stakeholder reporting alongside predictive machine learning, rather than focusing solely on model algorithms.',
      },
    ],
  },

  'cds-exam-guide': {
    descriptionEn:
      'UPSC Combined Defence Services (CDS I & II) guide: IMA, INA, AFA & OTA officer academies, written English/GK/Elementary Mathematics papers, SSB interviews, and upsc.gov.in rules.',
    sections: [
      {
        headingEn: 'UPSC’s Bi-Annual Officer Entry Across IMA, INA, AFA & OTA',
        bodyEn:
          'Conducted twice yearly (CDS I and CDS II) by the Union Public Service Commission (UPSC), the Combined Defence Services Examination is the statutory graduate-level gateway into four tri-service commissioning academies — unlike Air Force-only AFCAT or 10+2 NDA entry.\n\nWritten qualifiers proceed to multi-day Services Selection Board (SSB) psychological, group-task, and interview assessments.',
        bullets: [
          'Indian Military Academy (IMA), Dehradun — Army permanent commission',
          'Indian Naval Academy (INA), Ezhimala — Navy permanent commission',
          'Air Force Academy (AFA), Hyderabad — Air Force permanent commission (flying branch)',
          'Officers’ Training Academy (OTA), Chennai — Army short-service commission (non-technical)',
        ],
      },
      {
        headingEn: 'Written UPSC Papers, SSB Assessment & Armed Forces Medicals',
        bodyEn:
          'UPSC administers pen-and-paper objective papers first: IMA, INA, and AFA candidates sit three papers (English, General Knowledge, and Elementary Mathematics), whereas OTA-only candidates sit two papers (English and General Knowledge, omitting Mathematics). Shortlisted candidates undergo two-stage SSB screening/testing followed by Armed Forces medical boards; check paper durations and negative marking in the UPSC notice.',
        bullets: [
          'Offline UPSC written papers (3 papers for IMA/INA/AFA; 2 papers without Mathematics for OTA)',
          'Two-stage Services Selection Board (SSB) intelligence, psychological, GTO, and interview evaluation',
          'Academy-specific Armed Forces medical and flying/naval fitness boards',
        ],
      },
      {
        headingEn: 'Academy-Specific Degree & 10+2 Physics/Mathematics Prerequisites',
        bodyEn:
          'Academic and age/marital rules differ across the four academies: IMA and OTA accept a bachelor’s degree in any discipline from a recognised university; INA requires a B.E./B.Tech engineering degree (with Physics and Mathematics at 10+2); and AFA requires a bachelor’s degree (with Physics and Mathematics at 10+2) or a B.E./B.Tech degree. Final-year undergraduates without backlogs may apply provisionally under UPSC’s proof-of-passing deadline.\n\nConfirm exact birth-date windows and academy eligibility in the current CDS notification on upsc.gov.in.',
      },
      {
        headingEn: 'Balancing Objective Paper Accuracy with SSB Readiness',
        bodyEn:
          'Preparation pairs grammar/comprehension drills and NCERT-rooted General Knowledge (polity, geography, defence/science, history, current affairs) with arithmetic, geometry, trigonometry, and mensuration for IMA/INA/AFA aspirants.\n\nBecause SSB tests communication, situational judgement, and physical stamina over several days, cultivate daily fitness and outdoor endurance alongside written mocks; no academy or coaching course can guarantee recommendation.',
      },
      {
        headingEn: 'Verifying Academy Vacancies, Age Windows & Notices on upsc.gov.in',
        bodyEn:
          'Academy-wise vacancy splits, unmarried/age stipulations, gender-specific IMA/INA/AFA/OTA clauses, and written/final cut-offs are notified fresh every CDS I and CDS II cycle. Consult only the official PDF notification on upsc.gov.in before submitting Part-I and Part-II registration.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which body conducts the CDS I and CDS II examinations?',
        answerEn:
          'The Union Public Service Commission (UPSC) conducts the written Combined Defence Services Examination twice each year on upsc.gov.in, followed by Services Selection Board (SSB) interviews.',
      },
      {
        questionEn: 'Do OTA candidates write the Elementary Mathematics paper in CDS?',
        answerEn:
          'No. Candidates opting solely for Officers’ Training Academy (OTA) write English and General Knowledge only, whereas IMA, INA (engineering degree), and AFA (10+2 Physics & Maths or B.E./B.Tech) include Elementary Mathematics; verify current rules on upsc.gov.in.',
      },
      {
        questionEn: 'How does CDS differ from single-service defence exams?',
        answerEn:
          'CDS is a single combined UPSC graduate exam feeding Army (IMA/OTA), Navy (INA), and Air Force (AFA) officer academies simultaneously, each with distinct age, degree, and medical criteria in the official UPSC notification.',
      },
    ],
  },

  'jee-main-eligibility-criteria': {
    descriptionEn:
      'NTA JEE Main Paper 1 (B.E./B.Tech) eligibility rules: compulsory Class 12 Physics & Mathematics subject combinations, three-consecutive-year attempt cap, no age limit, and JoSAA board norms.',
    sections: [
      {
        headingEn: 'Class 12 Qualifying Exam & Compulsory Physics + Mathematics Subjects',
        bodyEn:
          'To sit NTA JEE Main Paper 1 (B.E./B.Tech), an applicant must have passed Class 12 / equivalent in the permitted qualifying years or be appearing in the current cycle. Unlike biology-based medical entrances, JEE Main Paper 1 mandates Physics and Mathematics as compulsory Class 12 subjects alongside any one of Chemistry, Biotechnology, Biology, or an approved technical vocational subject.',
      },
      {
        headingEn: 'Three-Consecutive-Year Attempt Cap Across Bi-Annual Sessions',
        bodyEn:
          'Eligibility to write JEE Main is strictly bounded to three consecutive calendar years starting from the year in which the candidate first passes Class 12 / equivalent. NTA conducts two sessions (January and April) per year; sitting either or both sessions within the same academic cycle counts against that single year, with the higher NTA score retained.',
      },
      {
        headingEn: 'Zero NTA Upper-Age Ceiling vs Institute-Specific Rules',
        bodyEn:
          'NTA imposes no lower or upper age limit for appearing in JEE Main, provided the candidate passed Class 12 within the three permitted consecutive years. Admitting engineering institutions or specialized defence/maritime degree tracks using JEE Main ranks may still enforce their own age clauses, which must be checked in their respective brochures.',
      },
      {
        headingEn: 'Exam Eligibility vs JoSAA Class 12 Aggregate / Top-Percentile Bar',
        bodyEn:
          'Being eligible to sit JEE Main is separate from qualifying for seat allotment in NITs, IIITs, and CFTIs via JoSAA/CSAB. Centralised counselling enforces an additional Class 12 board threshold (historically a minimum aggregate percentage or top-20-percentile board standing, relaxed for SC/ST/PwD). Because NTA and JoSAA publish each cycle’s binding threshold in the Information Bulletin on jeemain.nta.nic.in, verify it before registering.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does NTA set an upper age limit for JEE Main?',
        answerEn:
          'No. There is no age cap to appear in JEE Main if you passed Class 12 within the permitted three consecutive years, though individual admitting institutes may set separate age rules.',
      },
      {
        questionEn: 'How many total years and sessions can a student attempt JEE Main?',
        answerEn:
          'A candidate can appear across three consecutive years starting from the Class 12 passing year, with up to two NTA sessions offered per year.',
      },
      {
        questionEn: 'Is Chemistry compulsory to appear in JEE Main Paper 1?',
        answerEn:
          'Physics and Mathematics are compulsory; the third subject may be Chemistry, Biotechnology, Biology, or a listed technical vocational subject — confirm institute-specific subject rules in the jeemain.nta.nic.in Information Bulletin.',
      },
    ],
  },

  'ssc-cgl-exam-guide': {
    descriptionEn:
      'Staff Selection Commission Combined Graduate Level (SSC CGL) guide: central ministry Group B & C cadres, qualifying Tier-I, session-based Tier-II + computer/DEST modules, and ssc.gov.in updates.',
    sections: [
      {
        headingEn: 'Central Ministry & Departmental Cadres Under SSC CGL',
        bodyEn:
          'Administered by the Staff Selection Commission (SSC), the Combined Graduate Level (CGL) Examination recruits bachelor’s-degree holders into Group B (gazetted and non-gazetted) and Group C central-government posts across Union ministries, CBIC/CBDT tax-and-customs wings, audit/accounts offices (CAG), and central directorates — distinct from public-sector bank probationary officer exams.',
      },
      {
        headingEn: 'Qualifying Tier-I Screening & Multi-Module Tier-II CBT Architecture',
        bodyEn:
          'SSC CGL runs as a two-tier computer-based examination. Tier-I screens applicants across General Intelligence & Reasoning, General Awareness, Quantitative Aptitude, and English Comprehension, while Tier-II combines mathematical, reasoning, English, general awareness, computer-knowledge, and Data Entry Speed Test (DEST) modules — plus dedicated Statistics or Finance/Economics papers only for specified statistical/audit posts.',
        bullets: [
          'Tier-I objective computer-based screening across four sections',
          'Tier-II multi-module CBT including qualifying Computer Knowledge and Data Entry Speed Test (DEST)',
          'Post-specific Statistics paper (JSO/Statistical Investigator) where notified in the SSC notice',
        ],
      },
      {
        headingEn: 'Preparing Across Advanced Maths, English Comprehension & Static/Current GK',
        bodyEn:
          'Unlike banking exams dominated by multi-layered seating puzzles, SSC CGL Quantitative Aptitude tests geometry, mensuration, trigonometry, and algebra alongside arithmetic, paired with high-weightage English vocabulary/comprehension and NCERT-grounded General Awareness. Timed Tier-II section mocks and touch-typing practice for DEST prevent qualifying-module disqualifications.',
      },
      {
        headingEn: 'Checking Post-Wise Age Bands, Physical Standards & Corrigenda on ssc.gov.in',
        bodyEn:
          'Post-wise upper-age brackets, colour-vision/physical standards for inspector posts, Tier-II merit rules, and option-cum-preference submission windows are governed strictly by the live notice on ssc.gov.in. This overview quotes no cut-offs or vacancy counts, and no coaching guarantees allocation.',
      },
    ],
    faqs: [
      {
        questionEn: 'What educational qualification is required for SSC CGL?',
        answerEn:
          'A bachelor’s degree from a recognised university unlocks most SSC CGL posts, while specialized posts such as Junior Statistical Officer specify additional statistics/marks criteria in the ssc.gov.in notice.',
      },
      {
        questionEn: 'Which subjects and skill modules appear in SSC CGL?',
        answerEn:
          'SSC CGL tests Reasoning, Quantitative Aptitude (including geometry/algebra/trigonometry), English, and General Awareness, plus qualifying Computer Knowledge and Data Entry Speed Test modules in Tier-II (and Statistics where applicable).',
      },
      {
        questionEn: 'Can Arts, Science, and Engineering graduates apply for SSC CGL?',
        answerEn:
          'Yes. Graduates from any recognised stream can compete for general Group B and Group C posts whose age and physical/medical standards they satisfy; verify post-wise clauses on ssc.gov.in.',
      },
    ],
  },

  'how-to-prepare-for-clat': {
    descriptionEn:
      'Preparing for the Consortium of NLUs Common Law Admission Test (CLAT UG): five comprehension-led sections, passage-based legal reasoning, Quantitative DI sets, negative marking, and mock analysis.',
    sections: [
      {
        headingEn: 'Consortium of NLUs Passage-Driven Five-Section Blueprint',
        bodyEn:
          'Conducted offline (pen-and-paper OMR) by the Consortium of National Law Universities for five-year integrated B.A./B.B.A./B.Sc. LL.B. entry across participating NLUs (distinct from NLU Delhi’s separate three-section AILET paper), CLAT UG evaluates dense reading comprehension and inference rather than rote legal maxims.\n\nEvery question sits inside passages across five sections: English Language, Current Affairs including General Knowledge, Legal Reasoning, Logical Reasoning, and Quantitative Techniques (caselet data-interpretation sets), with negative marking on incorrect OMR bubbles. Verify current item counts and duration on consortiumofnlus.ac.in.',
        bullets: [
          'Five sections: English Language, Current Affairs/GK, Legal Reasoning, Logical Reasoning, and Quantitative Techniques',
          'Offline OMR passage-and-caselet format rather than isolated one-line memory questions',
          'Fractional negative marking applies — confirm live marking rules on consortiumofnlus.ac.in',
        ],
      },
      {
        headingEn: 'Skill-by-Skill Drills Across Passages, Legal Principles & Caselet Maths',
        bodyEn:
          'Anchor daily practice in 400–450-word editorial and non-fiction passages to raise reading speed without losing nuance. In Legal Reasoning, apply only the passage’s stated rule to the hypothetical facts, setting outside opinions aside; in Logical Reasoning, isolate assumptions, strengtheners, flaws, and parallel arguments.\n\nFor Current Affairs, maintain topic-wise notes linking contemporary events to constitutional, international, or policy background over several months; for Quantitative Techniques, drill ratios, percentages, averages, and proportionality directly from short numerical prose passages.',
      },
      {
        headingEn: 'Anchoring Study Material to Official Consortium Sample Papers',
        bodyEn:
          'Begin with the official syllabus outline, sample question sets, and past Consortium papers on consortiumofnlus.ac.in so you do not waste months on outdated pre-2020 one-liner legal GK.\n\nPair official Consortium papers with long-form newspaper editorials, critical-reasoning workbooks, and elementary caselet-DI drills. Disregard commercial rank predictors; no coaching institute or workbook guarantees an NLU seat.',
      },
      {
        headingEn: 'Two-Hour OMR Stamina, Bubble Accuracy & Post-Mock Error Logs',
        bodyEn:
          'Simulate full two-hour offline mocks on physical OMR sheets so bubble-shading overhead is built into your section split. Track minutes spent per passage and identify which section — dense Legal passages or calculation-heavy Quantitative sets — triggers rushed guesses.\n\nLog every lost mark by root cause (misread modifier, outside-knowledge intrusion in Legal Reasoning, arithmetic slip, or time crunch) and calibrate skip discipline under negative marking.',
      },
      {
        headingEn: 'December Test-Cycle Pacing & Post-Result Consortium Counselling',
        bodyEn:
          'Since CLAT is held in December ahead of Class 12 board exams, structure early months around reading stamina and caselet arithmetic before shifting autumn weeks toward full OMR simulations and consolidated current-affairs revision.\n\nConsistent sleep and daily reading outperform erratic cramming. Once scores release, Consortium preference-list locking, domicile reservations, and float/freeze counselling rounds follow separate schedules on consortiumofnlus.ac.in.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does CLAT UG require memorising bare acts or prior case law?',
        answerEn:
          'No. CLAT UG supplies the governing legal principle inside each passage and tests how accurately you apply that text to novel fact scenarios; verify the current format on consortiumofnlus.ac.in.',
      },
      {
        questionEn: 'Can a student crack CLAT through self-study without classroom coaching?',
        answerEn:
          'Many candidates prepare independently using Consortium sample/past papers, daily editorial reading, and timed OMR mock series; no coaching centre can guarantee a rank or NLU allotment.',
      },
      {
        questionEn: 'Why should CLAT mocks be practised on physical OMR sheets?',
        answerEn:
          'CLAT UG is conducted in pen-and-paper OMR mode; practising bubble marking alongside dense passage reading prevents final-ten-minute shading errors and trains real-time pacing.',
      },
      {
        questionEn: 'How should Class 12 students balance board exams with a December CLAT date?',
        answerEn:
          'Build passage reading, current-affairs notes, and quantitative basics steadily from spring/summer, peak OMR mocks in autumn before December CLAT, and pivot cleanly to board syllabi afterwards.',
      },
      {
        questionEn: 'Where are official CLAT UG syllabus updates and sample sets published?',
        answerEn:
          'Exclusively on the Consortium of National Law Universities portal (consortiumofnlus.ac.in), where question counts, negative marking, and participating NLU seat matrices are notified each cycle.',
      },
    ],
  },

  'economics-honours-courses-and-careers': {
    descriptionEn:
      'BA / B.Sc. Economics (Honours) in India: micro/macro theory, mathematical methods & econometrics, CUET UG Class 12 Maths rules, MA/Indian Economic Service/UGC NET routes, and careers.',
    sections: [
      {
        headingEn: 'Microeconomics, Macroeconomics, Mathematical Methods & Econometrics',
        bodyEn:
          'Unlike qualitative humanities majors, a BA or B.Sc. Economics (Honours) curriculum formalises household, firm, market, and macroeconomic behaviour through constrained optimisation, probability, statistical inference, and introductory econometrics.\n\nHonours structures layer multi-semester mathematical economics and data labs onto field electives such as development, public finance, monetary, game-theoretic, or international trade economics; inspect university department syllabi directly.',
        bullets: [
          'Quantitative spine: calculus-based micro/macro theory, probability, statistics, and econometrics',
          'Field electives spanning development, public finance, industrial organisation, and international trade',
          'Substantially heavier mathematical modelling than general B.A. Programme combinations',
        ],
      },
      {
        headingEn: 'CUET UG Subject Mapping & Class 12 Mathematics Requirements',
        bodyEn:
          'Central universities (including Delhi University, BHU, and JNU-linked/central campuses) admit Economics (Honours) undergraduates via NTA’s Common University Entrance Test (CUET UG, cuet.nta.nic.in), where prominent faculties mandate Class 12 Mathematics / Applied Mathematics as a compulsory mapped domain paper.\n\nAutonomous, state, and private universities run either CUET-linked merit lists or independent quantitative aptitude tests; verify compulsory Class 12 Mathematics clauses on both cuet.nta.nic.in and target university bulletins before selecting CUET papers.',
      },
      {
        headingEn: 'Postgraduate MA / M.Sc. Economics, UGC NET & Doctoral Research',
        bodyEn:
          'Graduates targeting rigorous economic research or policy roles frequently sit CUET PG or institute entrances for two-year MA / M.Sc. Economics, quantitative finance, public policy, or MBA programmes, where undergraduate real analysis, linear algebra, and econometrics pay dividends.\n\nAcademic and doctoral aspirants sit NTA’s UGC NET in Economics (ugcnet.nta.nic.in) for Junior Research Fellowship (JRF), Assistant Professor eligibility, and PhD admissions.',
      },
      {
        headingEn: 'Policy, Banking, Economic Consulting & UPSC Indian Economic Service',
        bodyEn:
          'Econometric and causal-reasoning training transfers into macroeconomic research desks, banking/credit risk, competition and management consulting, development-evaluation organisations, data analytics, and financial journalism.\n\nIn public service, Economics postgraduates qualify exclusively for UPSC’s specialised Indian Economic Service (IES) examination (upsc.gov.in) alongside general civil-services or central-bank research tracks; outcomes depend on quantitative depth rather than the degree title alone.',
      },
      {
        headingEn: 'Assessing Quantitative Readiness Before Choosing Economics (Honours)',
        bodyEn:
          'Prospective students should enjoy translating policy and market questions into equations, graphs, and statistical regressions rather than expecting purely descriptive essay papers.\n\nCompare semester-by-semester Mathematical Methods for Economics and Econometrics syllabi across shortlisted universities to match your comfort with calculus and coding.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is Class 12 Mathematics compulsory for BA Economics (Honours) via CUET UG?',
        answerEn:
          'Many flagship central universities strictly require Class 12 Mathematics / Applied Mathematics in CUET UG subject mapping for Economics (Honours), while certain state or private universities do not; verify each university’s mapping on cuet.nta.nic.in.',
      },
      {
        questionEn: 'Which entrance exam governs Economics (Honours) admission at central universities?',
        answerEn:
          'Central universities admit via NTA CUET UG (cuet.nta.nic.in) using university-specified language and domain-subject combinations, whereas some state, autonomous, and deemed universities run separate portals.',
      },
      {
        questionEn: 'Which postgraduate pathways follow an Economics (Honours) degree?',
        answerEn:
          'Graduates commonly pursue MA/M.Sc. Economics, MBA, MPP/public policy, or quantitative analytics programmes and enter economic research, banking, consulting, or policy evaluation.',
      },
      {
        questionEn: 'Which specialised government exams align with an Economics postgraduate degree?',
        answerEn:
          'Postgraduates in Economics can sit UPSC’s Indian Economic Service (IES) exam (upsc.gov.in) as well as NTA’s UGC NET in Economics (ugcnet.nta.nic.in) for JRF, Assistant Professor, and PhD pathways.',
      },
    ],
  },

  'study-in-india-from-nepal': {
    descriptionEn:
      'Studying in India as a Nepali citizen: open-border entry without a conventional Indian student visa, accepted Nepali citizenship/passport ID, general exam vs foreign-seat admissions, and Kathmandu ICCR scholarships. Not immigration advice.',
    sections: [
      {
        headingEn: 'Why Nepali Applicants Follow a Distinct India Study Framework',
        bodyEn:
          'Students from Nepal form one of the largest international cohorts on Indian campuses, operating under bilateral India–Nepal mobility rules that differ from overseas visa-requiring nationalities (and carry Nepal-specific embassy scholarship schemes distinct from Bhutan).\n\nThis guide covers Nepali-citizen border entry, identity documentation, dual admission channels (general Indian entrance tests versus foreign-national seats), and ICCR/Embassy of India Kathmandu scholarships as general factual orientation — never legal or immigration advice. Verify every live rule on the official portals linked below before travelling or applying.',
      },
      {
        headingEn: 'Open Land Frontier & No Conventional Indian Student Visa Requirement',
        bodyEn:
          'Across the open India–Nepal border, citizens of Nepal enter and study in India without applying for the standard S-Visa (Indian Student Visa) mandatory for non-exempt foreign nationals — though air travel from third countries or specific border checkpoints carry strict document rules set by the Bureau of Immigration (boi.gov.in).\n\nTreat this visa-free entry position strictly as a neutral administrative baseline subject to Government of India updates; confirm current entry/air-travel ID rules and any institutional reporting steps with boi.gov.in and the Embassy of India in Kathmandu (indembkathmandu.gov.in).',
        bullets: [
          'Nepali citizens cross the India–Nepal border and enrol without a conventional S-Visa',
          'Air-entry vs land-entry identity document rules are set by India’s Bureau of Immigration (boi.gov.in)',
          'Neutral administrative summary only — not legal or immigration advice',
          'Check institution-level foreign-student cell registration rules upon admission',
          'Confirm current guidance on boi.gov.in and indembkathmandu.gov.in before departure',
        ],
      },
      {
        headingEn: 'Nepali Citizenship Certificate / Passport ID & Campus Reporting',
        bodyEn:
          'Because Nepali students do not carry an S-Visa sticker, universities and border authorities verify original Nepali proof of citizenship — such as a valid Nepali passport or official Nepali Nagrikta (citizenship certificate) under boi.gov.in travel rules — and institutions record foreign-national enrolments through their International Students Office.\n\nConfirm exact acceptable ID originals (especially if flying into an Indian airport or sitting Indian computer-based entrance exams) on boi.gov.in and with your admitting Indian university’s international cell. This is general information, not immigration advice.',
      },
      {
        headingEn: 'Dual Admission Doors: Indian Entrance Exams vs Supernumerary Foreign Seats',
        bodyEn:
          'Nepali school-leavers (such as NEB Grade 12 graduates) and bachelor’s holders encounter two institutional pathways in India: some national tests and universities permit Nepali nationals to sit Indian entrance exams (or foreign-national exam categories) alongside domestic counselling, while many universities admit Nepali students through supernumerary International / DASA / Study in India (studyinindia.gov.in) channels.\n\nEach Indian university and statutory council (for example in engineering, medicine, or pharmacy) defines how Nepali nationals are categorised and how NEB Nepal transcripts map to 10+2 equivalence — check the target institute’s prospectus and studyinindia.gov.in individually.',
        bullets: [
          'Check per exam/university whether Nepali citizens sit the Indian entrance test or apply under foreign-national supernumerary seats',
          'Study in India (studyinindia.gov.in) aggregates participating Indian institutes and foreign-student fee waivers/seats',
          'NEB Grade 12 / Tribhuvan or Nepali university degree equivalence is verified per Indian university',
          'Regulated degrees (such as MBBS/NEET or B.Tech) carry statutory council eligibility rules — verify officially',
          'Never assume one Indian university’s Nepal category applies at another campus',
        ],
      },
      {
        headingEn: 'ICCR & Embassy of India, Kathmandu Secular Scholarship Schemes',
        bodyEn:
          'Funded degree seats for Nepali citizens run through the Indian Council for Cultural Relations (iccr.gov.in) A2A portal and dedicated Nepal scholarship schemes administered with the Embassy of India in Kathmandu (indembkathmandu.gov.in), alongside Study in India institutional fee waivers.\n\nSelection is strictly secular and merit/scheme-based across notified undergraduate, postgraduate, and engineering/general streams. Legitimate ICCR or Embassy scholarships never charge middlemen fees and never guarantee seats — track official calls solely on indembkathmandu.gov.in, iccr.gov.in, and studyinindia.gov.in.',
        bullets: [
          'ICCR A2A portal (iccr.gov.in) and Nepal-specific schemes via Embassy of India, Kathmandu (indembkathmandu.gov.in)',
          'Secular, merit-based academic selection across notified disciplines and degree levels',
          'Zero agent fees or paid "guaranteed scholarship" seats — apply only on official portals',
          'Verify annual opening dates, age bands, and subject exclusions on indembkathmandu.gov.in',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do citizens of Nepal need an Indian Student Visa (S-Visa) to study in India?',
        answerEn:
          'Generally no: under India–Nepal bilateral entry rules, Nepali citizens study in India without a conventional S-Visa, though specific passport/citizenship ID rules apply by travel mode. Verify current rules on boi.gov.in and indembkathmandu.gov.in; this is general information, not immigration advice.',
      },
      {
        questionEn: 'Which identity documents must a Nepali student carry for travel and Indian university enrolment?',
        answerEn:
          'India’s Bureau of Immigration (boi.gov.in) specifies which original Nepali passport or citizenship documents are valid for air versus land entry, and Indian universities specify required IDs for exam centres and International Student Office onboarding.',
      },
      {
        questionEn: 'Do Nepali students apply through general Indian entrance exams or foreign-national quotas?',
        answerEn:
          'Both routes exist depending on the Indian statute and university: certain exams admit Nepali citizens through Indian test scores, while many universities offer dedicated foreign-national / Study in India (studyinindia.gov.in) supernumerary seats. Check each institution’s prospectus.',
      },
      {
        questionEn: 'Are Nepal National Examinations Board (NEB) Class 12 certificates accepted in India?',
        answerEn:
          'Recognised Nepali secondary and university credentials are widely accepted subject to subject prerequisites and equivalence verification by the admitting Indian university or statutory body; confirm documentation on the official admissions page.',
      },
      {
        questionEn: 'Where do Nepali students apply for Government of India scholarships?',
        answerEn:
          'Official scholarships for Nepali nationals are announced on the ICCR portal (iccr.gov.in), the Embassy of India in Kathmandu website (indembkathmandu.gov.in), and Study in India (studyinindia.gov.in) — never pay third-party agents claiming guaranteed awards.',
      },
    ],
  },

  'upsc-ies-iss-exam-guide': {
    descriptionEn:
      'UPSC IES/ISS guide: Junior Time Scale economic and statistical cadres, PG Economics vs Statistics eligibility, written papers, and viva-voce.',
    sections: [
      {
        headingEn: 'Specialist Cadres: Economic Policy (IES) vs Official Statistics (ISS)',
        bodyEn:
          'Unlike UPSC’s Combined Geo-Scientist or Engineering Services exams, the combined IES/ISS Examination recruits Junior Time Scale central-service officers into two quantitative policy cadres: the Indian Economic Service (advising ministries on fiscal, trade, industrial, and regulatory economics) and the Indian Statistical Service (designing national sample surveys, price indices, and official statistical systems).\n\nApplicants compete strictly within the single cadre — IES or ISS — matching their university degree.',
      },
      {
        headingEn: 'Constitutional Conduct by the Union Public Service Commission (UPSC)',
        bodyEn:
          'UPSC issues the annual combined IES/ISS notification, manages online registration and applications (via lifetime Universal Registration Number [URN], Common Application Form [CAF], and Examination Specific Module on upsconline.nic.in), conducts the three-day written examination, and convenes Personality Test boards on upsc.gov.in.\n\nTreat the current year’s UPSC Gazette/notification PDF as the sole binding authority on vacancies, paper weights, and eligibility.',
      },
      {
        headingEn: 'Asymmetric Degree Rules: Postgraduate Economics (IES) vs UG/PG Statistics (ISS)',
        bodyEn:
          'Academic entry differs sharply between the two services in the UPSC notification:',
        bullets: [
          'Indian Economic Service (IES): requires a Master’s / postgraduate degree in Economics, Applied Economics, Business Economics, or Econometrics from a recognised university.',
          'Indian Statistical Service (ISS): accepts a Bachelor’s degree with Statistics / Mathematical Statistics / Applied Statistics as a subject OR a Master’s degree in one of those statistical disciplines.',
          'Citizenship/nationality clauses follow standard UPSC central-service rules in the notice.',
          'Age limits (and category relaxations) plus final-year provisional appearance deadlines are notified yearly on upsc.gov.in.',
        ],
      },
      {
        headingEn: 'Descriptive & Objective Subject Papers Followed by UPSC Viva-Voce',
        bodyEn:
          'Written assessment combines common General English and General Studies papers with four intensive discipline papers. All IES Economics papers are conventional descriptive (essay/derivation) papers, whereas ISS pairs objective multiple-choice Statistics papers (Statistics I & II) with conventional descriptive Statistics papers (Statistics III & IV), followed by a UPSC viva-voce for written qualifiers.',
        bullets: [
          'Common papers: descriptive General English and General Studies for both cadres',
          'IES discipline block: General Economics I, II, III, and Indian Economics (conventional descriptive)',
          'ISS discipline block: Statistics I–IV (combining objective MCQ and descriptive/numerical papers per UPSC scheme)',
          'Final UPSC Personality Test (viva-voce) added to written marks for final ranking — verify exact marks on upsc.gov.in',
        ],
      },
      {
        headingEn: 'Postgraduate-Depth Derivations, Econometrics & Timed Answer Structuring',
        bodyEn:
          'IES candidates drill postgraduate micro/macro derivations, welfare/trade models, econometrics, and empirical Indian economic policy essays with clean diagrams under three-hour time caps. ISS candidates balance high-speed objective probability/inference accuracy on Statistics I–II with full step-marked mathematical derivations on Statistics III–IV.\n\nPast UPSC IES/ISS papers on upsc.gov.in are indispensable benchmarks; no coaching institute can guarantee a cadre berth.',
      },
      {
        headingEn: 'Checking Cadre Vacancies, ISS Paper Splits & Syllabus on upsc.gov.in',
        bodyEn:
          'Because IES or ISS vacancy counts fluctuate sharply year to year, inspect the active UPSC notification on upsc.gov.in before applying.',
        bullets: [
          'Service-wise notified vacancies and PwBD functional-classification suitability for IES vs ISS',
          'Accepted degree titles (especially allied Economics or Statistics degrees) and age-reckoning dates',
          'Current mark split across General English, General Studies, discipline papers, and viva-voce',
          'Zero cut-offs, pay-matrix figures, or vacancy estimates are fixed here — verify on upsc.gov.in',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do the Indian Economic Service (IES) and Indian Statistical Service (ISS) differ?',
        answerEn:
          'IES places Junior Time Scale economists across economic and regulatory ministries (requiring a postgraduate Economics/Econometrics degree), while ISS places Junior Time Scale statisticians across national statistical agencies (accepting a bachelor’s or master’s with Statistics); check upsc.gov.in.',
      },
      {
        questionEn: 'Which authority conducts the IES / ISS examination?',
        answerEn:
          'The Union Public Service Commission (UPSC) publishes the annual notification, conducts the written papers and viva-voce, and declares final results on upsc.gov.in.',
      },
      {
        questionEn: 'Are all written papers descriptive in both IES and ISS?',
        answerEn:
          'IES written papers are conventional descriptive papers, whereas ISS combines objective multiple-choice Statistics papers with conventional descriptive papers alongside General English and General Studies; confirm the live scheme in the UPSC notice.',
      },
      {
        questionEn: 'Can a B.Sc. Statistics graduate apply for ISS while BA Economics requires a Master’s for IES?',
        answerEn:
          'Yes — under UPSC’s framework, ISS accepts a recognised bachelor’s degree with Statistics/Mathematical Statistics/Applied Statistics, whereas IES requires a postgraduate degree in Economics or listed allied fields; verify exact degree clauses in the current notice.',
      },
      {
        questionEn: 'Does qualifying the written IES/ISS exam assure final appointment?',
        answerEn:
          'No. Final recommendation depends on combined written + viva-voce rank against limited cycle vacancies, medical fitness, and document verification; no course guarantees selection.',
      },
    ],
  },

  'indian-army-agniveer-cee-exam-guide': {
    descriptionEn:
      'Indian Army Agniveer soldier recruitment via joinindianarmy.nic.in: online Common Entrance Exam (CEE) first, Army Recruiting Office (ARO) rally 1.6 km run & physicals, trades, and medicals.',
    sections: [
      {
        headingEn: 'Four-Year Agnipath Soldier Enrolment & Trade Categories',
        bodyEn:
          'Under the Agnipath framework, the Indian Army enrols below-officer-rank personnel as Agniveers — distinct from maritime Coast Guard Navik/Yantrik cadres or UPSC officer academies — beginning with an online computer-based Common Entrance Exam (CEE) before physical recruitment rallies.\n\nSeparate rally notifications cover Agniveer General Duty (GD), Agniveer Technical, Agniveer Office Assistant / Store Keeper Technical (SKT), Agniveer Tradesman (8th pass and 10th pass), and Agniveer General Duty (Women Military Police).',
        bullets: [
          'Enlisted soldier track under the Agnipath engagement model (distinct from NDA/CDS officer entry)',
          'Online CEE precedes physical rally testing across Army Recruiting Offices (AROs)',
          'Separate trade syllabi and educational bars across GD, Technical, Clerk/SKT, and Tradesman',
        ],
      },
      {
        headingEn: 'Army Recruiting Offices (AROs) & the Official joinindianarmy.nic.in Portal',
        bodyEn:
          'Zonal and Army Recruiting Offices (ZROs/AROs) publish domicile-linked rally notifications on the Indian Army’s sole recruitment portal, joinindianarmy.nic.in, and administer Phase-I online CEEs at computer test centres followed by Phase-II ground rallies.\n\nComplete Aadhaar/DigiLocker-linked profile registration and download CEE/rally admit cards exclusively on joinindianarmy.nic.in.',
      },
      {
        headingEn: 'Trade-Specific Schooling (8th / 10th / 12th / ITI), Age & Anthropometric Norms',
        bodyEn:
          'Minimum schooling maps to your trade: Class 10 for Agniveer GD (with aggregate/subject pass rules), Class 12 Science (Physics, Chemistry, Maths & English — or Class 10/12 + ITI bonus/route as notified) for Agniveer Technical, Class 12 in any stream with subject thresholds for Office Assistant/SKT, and Class 8 or Class 10 for Tradesman.\n\nStrict birth-date windows, region-wise height/chest/weight tables, bonus-mark rules (NCC, ITI, sports, relation certificates), and Indian/Nepali Gorkha domicile clauses are revised per rally notice — verify your ARO PDF.',
        bullets: [
          'Trade-matched schooling: 8th/10th (Tradesman), 10th (GD), 12th PCM/ITI (Technical), 12th (Office Assistant/SKT)',
          'Strict birth-date window and region-specific height, chest, and weight tables in each ARO notice',
          'Domicile and nationality eligibility strictly governed by joinindianarmy.nic.in notifications',
        ],
      },
      {
        headingEn: 'Phase-I Online CEE Followed by Phase-II ARO Rally Physicals & Medicals',
        bodyEn:
          'Phase-I filters candidates via the online objective CEE tailored to the trade (for example GK, General Science, Maths, and Reasoning for GD; Physics, Chemistry, Maths, and GK for Technical; plus English/Computer/Typing check where notified for Office Assistant). Shortlisted candidates report to the Phase-II ARO rally for the timed 1.6 km run, pull-ups (beam), 9-feet ditch, zig-zag balance, Physical Measurement Test (PMT), Adaptability Test, medical check, and document scrutiny.',
      },
      {
        headingEn: 'Synchronising Computer-Test Practice with 1.6 km Ground Conditioning',
        bodyEn:
          'Practise on joinindianarmy.nic.in’s official online CEE mock-test simulator so navigation and trade-specific NCERT science/maths questions feel familiar on exam day.\n\nSimultaneously build progressive 1.6 km track pacing and pull-up strength months before Phase-II rally dates rather than waiting for CEE shortlists. Touted "rally/medical pass guarantees" are fraudulent — Army selection is strictly automated and biometric.',
      },
      {
        headingEn: 'ARO Notification Checklist on joinindianarmy.nic.in',
        bodyEn:
          'Because height relaxations, ITI/NCC bonus marks, and rally dates are issued per Army Recruiting Office, read your own district’s ARO rally PDF on joinindianarmy.nic.in before submitting.',
        bullets: [
          'District-mapped ARO notification, exact birth-date cut-offs, and trade-wise Class 8/10/12/ITI percentages',
          'Regional height/chest/weight standards, 1.6 km run time groups, and medical rules',
          'CEE paper pattern, negative marking, examination fee, and Typing/Adaptability rules on joinindianarmy.nic.in',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the written Agniveer CEE happen before or after the physical rally?',
        answerEn:
          'Under the current Indian Army workflow on joinindianarmy.nic.in, candidates sit the online computer-based Common Entrance Exam (Phase-I) first, and shortlisted qualifiers are called to the Phase-II ARO physical and medical rally.',
      },
      {
        questionEn: 'How does Agniveer recruitment differ from NDA or CDS?',
        answerEn:
          'Agniveer CEE enrols soldiers (below officer rank) through AROs on joinindianarmy.nic.in, whereas NDA and CDS are UPSC examinations commissioning officers into tri-service academies.',
      },
      {
        questionEn: 'What trades are advertised in an Indian Army Agniveer rally notice?',
        answerEn:
          'Notifications commonly advertise Agniveer General Duty, Technical, Office Assistant / Store Keeper Technical, Tradesman (8th & 10th pass), and Women Military Police GD; check your ARO notice for active trades.',
      },
      {
        questionEn: 'Can ITI certificate holders apply under Agniveer Technical?',
        answerEn:
          'ARO notifications specify 10+2 PCM/English routes alongside recognised ITI/diploma pathways and bonus-mark tiers for Agniveer Technical; verify exact trade durations and marks in the current joinindianarmy.nic.in notice.',
      },
      {
        questionEn: 'Does the online Agniveer CEE carry negative marking?',
        answerEn:
          'Marking schemes and negative-marking deductions per wrong MCQ are printed in the official CEE instructions for each rally cycle — confirm them directly on joinindianarmy.nic.in.',
      },
      {
        questionEn: 'Which website is official for Indian Army Agniveer registration and admit cards?',
        answerEn:
          'Exclusively joinindianarmy.nic.in — never share documents or money with unofficial portals or touts.',
      },
    ],
  },

  'mht-cet-cap-rounds-and-seat-allotment': {
    descriptionEn:
      'Maharashtra MHT-CET Centralised Admission Process (CAP) via cetcell.mahacet.org: e-Scrutiny vs Physical Scrutiny FC, Home University / All-India JEE seats, CAP Rounds I–III, Freeze vs Betterment.',
    sections: [
      {
        headingEn: 'Supernumerary NRI / OCI / PIO / FN & CIWGC Seats Outside General CAP',
        bodyEn:
          'Foreign nationals, OCI/PIO cardholders, Children of Indian Workers in Gulf Countries (CIWGC), and NRI-sponsored candidates compete under separate supernumerary institutional/CET Cell rules rather than domestic Maharashtra state-quota MHT-CET ranks.\n\nForeign citizens studying in India also require an Indian student visa; verify current supernumerary registration rules, fee schedules, and document scrutiny steps directly on cetcell.mahacet.org and target Maharashtra institutes.',
      },
      {
        headingEn: 'Role of Maharashtra CET Cell’s CAP After MHT-CET Results',
        bodyEn:
          'Holding an MHT-CET percentile scorecard does not automatically trigger engineering or pharmacy allotment. Conducted by the State Common Entrance Test Cell, Maharashtra (cetcell.mahacet.org) — distinct from Andhra/Telangana EAPCET web counselling — the Centralised Admission Process (CAP) converts MHT-CET state merit numbers and All-India JEE Main merit numbers into college-branch allotments across Maharashtra government, aided, university-department, and unaided institutes.',
        bullets: [
          'Separate post-result counselling portal on cetcell.mahacet.org mandatory for seat allotment',
          'Allocates Maharashtra State candidature seats (MHT-CET) alongside All-India quota seats (JEE Main preference)',
          'Covers B.E./B.Tech, B.Pharm, and notified technical degree courses across Maharashtra',
          'Non-registration in CAP forfeits centralised rounds regardless of MHT-CET percentile',
        ],
      },
      {
        headingEn: 'Candidature Types (Type A–E), Home University Zones & FC Scrutiny',
        bodyEn:
          'Applicants register on the Maharashtra First-Year Technical CAP portal, declare their Maharashtra Candidature Type (Type A through Type E, OMS All-India, TFWS, EWS, or Maharashtra reserved categories requiring Caste Validity / Non-Creamy Layer certificates), and select either online e-Scrutiny or in-person Physical Scrutiny at a designated Facilitation Centre (FC).\n\nVerified records generate Provisional and Final Maharashtra State & All-India Merit Lists; resolve any grievance during the brief official grievance window.',
        bullets: [
          'Establishes Maharashtra Candidature Type (A–E), Home University (HU) vs Other than Home University (OHU) status, and TFWS/EWS claims',
          'Verification via online e-Scrutiny or booked Facilitation Centre (FC) physical document check',
          'Maharashtra reserved categories typically require Caste Validity and current Non-Creamy Layer certificates — verify deadlines',
          'Check Provisional Merit List rank and file grievances strictly within the CET Cell window',
        ],
      },
      {
        headingEn: 'Choice Codes, TFWS Suffixes & Round-by-Round Option Forms',
        bodyEn:
          'Before each CAP round, candidates build and OTP-confirm an ordered Option Form of institute-plus-branch choice codes (including separate Tuition Fee Waiver Scheme choice codes ending in T where eligible).\n\nNote Maharashtra’s critical Choice-1 rule (verified each cycle in the CAP Information Brochure): being allotted your very first preference (Preference No. 1) normally triggers mandatory auto-freeze, locking you out of subsequent CAP rounds — so place only your true dream college-branch at first preference.',
        bullets: [
          'Submit and confirm your ordered college-branch choice codes freshly for each CAP round',
          'Preference #1 carries special auto-freeze consequences in Maharashtra CAP — order top choices with care',
          'Include separate TFWS choice codes alongside regular codes if eligible under income norms',
          'Unconfirmed draft option forms are ignored by the allotment engine',
        ],
      },
      {
        headingEn: 'Multi-Round Merit Engine: State HU/OHU Quotas & All-India Seats',
        bodyEn:
          'Across CAP Rounds (commonly three centralised rounds in recent Maharashtra brochures), the algorithm processes choices from Preference #1 downward against your State General/Category Merit Number, Home University / Other-than-Home-University bucket, Ladies/PWD/Defence horizontal reservations, or All-India JEE Main Merit Number.\n\nUnclaimed or upgraded seats roll into the next round’s published seat matrix; check round-wise cut-off PDFs on cetcell.mahacet.org.',
        bullets: [
          'Sequential CAP rounds with published round-by-round vacant seat matrices',
          'Evaluates Home University (HU), OHU, State-Level, Ladies/Defence/TFWS, and All-India buckets simultaneously',
          'Previous-year cut-offs shift with applicant volume — verify live matrices on cetcell.mahacet.org',
          'Exact round count and schedule are notified annually in the CET Cell Information Brochure',
        ],
      },
      {
        headingEn: 'Auto-Freeze vs Self-Freeze vs Betterment (Not Freeze) Decisions',
        bodyEn:
          'Candidates allotted Preference #2 or lower generally choose online between Self-Freeze (accepting the allotted seat as final and reporting to the institute) or Not Freeze / Betterment (paying the online seat-acceptance fee to retain the current seat as a floor while competing for higher-ranked preferences in the next CAP round).\n\nIf a higher preference is allotted in the next round, the earlier seat cancels automatically; read the current year’s final-round freeze rules carefully on cetcell.mahacet.org.',
      },
      {
        headingEn: 'Seat-Acceptance Fee, Institute Reporting & Against-CAP Vacancy Rounds',
        bodyEn:
          'Once a seat is frozen (or in the final centralised CAP round), you must confirm online seat acceptance and report in person to the allotted Maharashtra college with original certificates and institute fees before the closing timestamp, or the seat lapses.\n\nAny seats still vacant after centralised CAP rounds are filled through transparent institute-level / against-CAP vacancy notices published per CET Cell rules; verify every date and fee on cetcell.mahacet.org.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does sitting MHT-CET automatically register me for Maharashtra CAP counselling?',
        answerEn:
          'No. After MHT-CET results, you must complete separate CAP registration, document scrutiny (e-Scrutiny or Facilitation Centre), and round-wise Option Form submission on cetcell.mahacet.org.',
      },
      {
        questionEn: 'Why is Preference #1 treated specially in Maharashtra CAP option forms?',
        answerEn:
          'Under Maharashtra CET Cell rules, allotment of Preference #1 typically auto-freezes your seat and bars participation in further CAP rounds; confirm the exact auto-freeze clause in the current year’s CAP Information Brochure.',
      },
      {
        questionEn: 'What is Home University (HU) vs Other than Home University (OHU) in CAP?',
        answerEn:
          'Maharashtra partitions non-autonomous college seats between candidates whose qualifying Class 12 district falls under the college’s affiliating university jurisdiction (HU) and candidates from other Maharashtra university zones (OHU), alongside state-level seats.',
      },
      {
        questionEn: 'How does the Betterment (Not Freeze) option work between CAP rounds?',
        answerEn:
          'When allotted a choice below Preference #1, paying the online seat-acceptance fee and selecting Betterment keeps that seat reserved while letting you enter the next CAP round for higher preferences; check final-round cutoff rules on cetcell.mahacet.org.',
      },
      {
        questionEn: 'Are JEE Main scores accepted inside Maharashtra MHT-CET CAP?',
        answerEn:
          'Yes — All-India candidature seats in unaided Maharashtra engineering colleges inside CAP prioritise valid JEE Main Paper-1 scores ahead of MHT-CET; verify exact All-India seat percentages on cetcell.mahacet.org.',
      },
      {
        questionEn: 'What happens if I fail to report to the allotted college within the CAP window?',
        answerEn:
          'Missing online seat acceptance or physical institute reporting by the notified hour cancels your allotted seat; monitor SMS/portal timestamps on cetcell.mahacet.org.',
      },
    ],
  },

  'esic-recruitment-exam-guide': {
    descriptionEn:
      'Employees’ State Insurance Corporation (ESIC) recruitment guide: UDC, Stenographer, MTS & hospital/social-security cadres, Prelims + Mains + Computer/Stenography skill tests, and official checks.',
    sections: [
      {
        headingEn: 'Staffing ESIC’s Statutory Health & Social-Security Network',
        bodyEn:
          'Operating under the Ministry of Labour & Employment (labour.gov.in), the Employees’ State Insurance Corporation (ESIC) administers insured-worker medical care and cash social-security benefits across regional directorates, branch offices, and ESIC medical colleges/hospitals — distinct from municipal Delhi DSSSB school/civic recruitment.\n\nESIC issues cadre-specific direct-recruitment notifications (and occasional UPSC-conducted Deputy Director / Insurance Medical Officer drives) with online regional or national merit lists.',
        bullets: [],
      },
      {
        headingEn: 'Clerical (UDC), Stenographer, MTS & Hospital / Officer Cadres',
        bodyEn:
          'Administrative notifications group three high-volume cadres — Upper Division Clerk (UDC) for insurance/branch accounting and office workflows, Stenographer for dictation-and-transcription support, and Multi-Tasking Staff (MTS) for office operations — while separate notifications cover Social Security Officer (SSO/Manager Grade-II), nursing/paramedical, and hospital cadres.\n\nEach cadre carries its own pay level, regional vacancy matrix, and stage structure.',
        bullets: [
          'Upper Division Clerk (UDC) — graduate clerical, branch-office, and benefit-processing role',
          'Stenographer — dictation and computer transcription role',
          'Multi-Tasking Staff (MTS) — matriculation-level office support role',
          'Social Security Officer (SSO) & ESIC hospital nursing/paramedical notifications issued separately',
          'Check regional state/office vacancy tables in the current ESIC advertisement',
        ],
      },
      {
        headingEn: 'Cadre-Wise Degree / Class 10 Benchmarks & Working Computer Knowledge',
        bodyEn:
          'UDC typically requires a recognised bachelor’s degree plus working knowledge of computers (including office suites and databases); Stenographer requires the notified higher-secondary or graduate qualification plus prescribed English/Hindi dictation-and-transcription speed per the active ESIC recruitment rules; and MTS requires Matriculation (Class 10) pass.\n\nAge ceilings, category/ESIC-employee relaxations, PwBD functional eligibility, and nationality rules are fixed on the closing date of each ESIC advertisement — verify every clause officially.',
        bullets: [
          'UDC: bachelor’s degree + working knowledge of office computer suites',
          'Stenographer: notified school/degree qualification + shorthand dictation/transcription speed',
          'MTS: Matriculation (Class 10) pass from a recognised board',
          'Age-reckoning dates and SC/ST/OBC/EWS/PwBD/Ex-Serviceman relaxations set per notice',
          'Indian citizenship/nationality rules governed by the official ESIC recruitment notice',
          'Cross-check active advertisements via esic.gov.in and Ministry updates (labour.gov.in)',
        ],
      },
      {
        headingEn: 'Phase-I Prelims, Phase-II Mains & Qualifying Computer / Steno Skill Tests',
        bodyEn:
          'UDC and MTS notifications commonly follow an IBPS-style two-phase CBT pattern — a qualifying Phase-I Preliminary exam (General Intelligence & Reasoning, General Awareness, Quantitative Aptitude, English Comprehension) shortlisting qualifiers into a merit-counting Phase-II Main exam — with UDC adding a qualifying Phase-III Computer Skill Test (PowerPoint slides, MS Word formatting, and MS Excel formulas).\n\nStenographer selection typically pairs a single main CBT (English Language, Reasoning, General Awareness) with a qualifying Stenography Skill Test per the active ESIC and conducting-agency recruitment rules.',
        bullets: [
          'UDC: Phase-I Prelims (qualifying) -> Phase-II Mains (merit) -> Phase-III Computer Skill Test (PPT/Word/Excel)',
          'Stenographer: single online CBT (English, Reasoning, GA) -> qualifying Stenography dictation/transcription test',
          'MTS: Phase-I Prelims (qualifying) -> Phase-II Mains (merit)',
          'Fractional negative marking and category minimum qualifying cut-offs specified in the notice',
          'Regional Document Verification prior to appointment',
        ],
      },
      {
        headingEn: 'Banking-Style Speed Drills Plus MS Office / Shorthand Practice',
        bodyEn:
          'Because ESIC Prelims enforce strict time-capped objective windows, drill seating/puzzle sets, simplification/DI arithmetic, banking-style English cloze/error spotting, and current/insurance/static GK on timed interfaces.\n\nUDC aspirants should rehearse timed office-suite formatting drills across formatted MS Word passages, Excel formula tables, and PowerPoint slides, while Stenographer aspirants maintain prescribed words-per-minute shorthand dictation accuracy set in the official ESIC notice. Disregard any paid "seat-fixing" fraud.',
        bullets: [],
      },
      {
        headingEn: 'Confirming Active ESIC Notifications & Conducting-Agency Rules',
        bodyEn:
          'Post-wise recruitment rules, whether ESIC conducts an exam directly or delegates a cadre, regional cut-off zones, and skill-test marks can be amended between cycles.\n\nDownload the signed recruitment PDF directly from ESIC’s official recruitment tab before paying any fee.',
        bullets: [
          'Exact regional directorate vacancy split (you normally compete within one chosen state/region)',
          'Phase-I vs Phase-II weightage, negative-marking fraction, and qualifying cut-off bars',
          'MS Office Computer Skill Test tasks (UDC) or dictation words-per-minute & error cap (Stenographer)',
          'Application window, category fee/refund terms, and scribe guidelines',
          'Official ESIC recruitment notices linked under Ministry of Labour & Employment governance (labour.gov.in)',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which cadres are covered in ESIC administrative recruitment drives?',
        answerEn:
          'High-volume ESIC drives cover Upper Division Clerk (UDC), Stenographer, and Multi-Tasking Staff (MTS), while Social Security Officer (SSO) and ESIC hospital nursing/paramedical posts run through separate notifications.',
      },
      {
        questionEn: 'What does the ESIC UDC Phase-III Computer Skill Test evaluate?',
        answerEn:
          'After Phase-I Prelims and merit-determining Phase-II Mains, shortlisted UDC candidates typically complete a qualifying hands-on Computer Skill Test covering PowerPoint slides, MS Word typing/formatting, and MS Excel tables with formulas; verify exact marks in the current notice.',
      },
      {
        questionEn: 'Does the ESIC Stenographer written exam include Quantitative Aptitude?',
        answerEn:
          'Historically the ESIC Stenographer online paper has tested English Language & Comprehension, Reasoning Ability, and General Awareness followed by a Stenography Skill Test; confirm the live syllabus in the official notification.',
      },
      {
        questionEn: 'How do educational qualifications differ between ESIC UDC and MTS?',
        answerEn:
          'UDC requires a recognised bachelor’s degree with working computer knowledge, whereas MTS requires a Class 10 (Matriculation) pass; confirm age bands and category relaxations in the official notice.',
      },
      {
        questionEn: 'Do ESIC Prelims and Mains apply negative marking?',
        answerEn:
          'Online objective stages typically deduct a fraction of marks per wrong answer — confirm the exact deduction rate in the recruitment brochure.',
      },
      {
        questionEn: 'Which ministry oversees ESIC recruitment policy?',
        answerEn:
          'ESIC is a statutory corporation under the Ministry of Labour & Employment, Government of India (labour.gov.in), publishing recruitment advertisements on its official portal.',
      },
    ],
  },

  'gre-guide-for-indian-students': {
    descriptionEn:
      'ETS GRE General Test guide for Indian applicants to MS, PhD & deferred/MBA programmes abroad: section-adaptive Verbal & Quantitative Reasoning, Analytical Writing, 5-year score validity, and ets.org booking.',
    sections: [
      {
        headingEn: 'Where the ETS GRE General Test Fits Across MS, PhD & MBA Admissions',
        bodyEn:
          'Administered by Educational Testing Service (ETS, ets.org/gre), the GRE General Test is the primary standardised graduate readiness exam for MS, MA, MEng, and PhD admissions across STEM, economics, public policy, and social sciences — and is also accepted alongside GMAT by many global MBA/MiM schools. Because test-required, test-optional, and test-blind policies vary department by department, verify every target graduate faculty’s GRE rule before booking.',
      },
      {
        headingEn: 'Section-Adaptive Verbal & Quantitative Reasoning Plus Analytical Writing',
        bodyEn:
          'Under ETS’s streamlined GRE General Test design, test-takers complete one Analytical Writing ("Analyze an Issue") essay task followed by two section-level adaptive Verbal Reasoning sections (Text Completion, Sentence Equivalence, Reading Comprehension) and two section-level adaptive Quantitative Reasoning sections (arithmetic, algebra, geometry, data analysis, including Quantitative Comparison items). Confirm current timing, 130–170 / 0–6 score scales, and test-centre vs at-home rules on ets.org/gre.',
        bullets: [
          'Analytical Writing — single timed issue-analysis essay scored in half-point increments',
          'Verbal Reasoning — contextual vocabulary (Text Completion & Sentence Equivalence) and dense passage inference',
          'Quantitative Reasoning — Quantitative Comparison, numeric-entry, and multi-select problem solving with on-screen calculator',
        ],
      },
      {
        headingEn: 'Preparing with Official ETS PowerPrep Diagnostics & Error Review',
        bodyEn:
          'Anchor preparation in official ETS PowerPrep practice tests so section-level adaptivity and Quantitative Comparison traps match exam day. Pair contextual academic vocabulary and dense journal reading for Verbal with high-precision number-properties, combinatorics, probability, and geometry drills for Quant — where careless misreads of constraints cost steep percentile drops.',
      },
      {
        headingEn: 'Passport ID Match, ScoreSelect & Five-Year ETS Score Reporting',
        bodyEn:
          'Check ETS’s India identification policy (valid passport spelling match), register early enough to leave a retake buffer ahead of December/January PhD and MS deadlines, and use ETS’s four test-day score recipients strategically. ETS reports GRE General Test scores for five years after your test date (ets.org/gre/test-takers/general-test/scores/get-scores.html); confirm fees, retake intervals, and university score codes directly on ets.org/gre.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is the GRE mandatory for every overseas MS or PhD application?',
        answerEn:
          'No. Graduate departments individually set GRE-required, GRE-optional, or GRE-not-accepted policies each admissions cycle; check each target department’s official graduate admissions page.',
      },
      {
        questionEn: 'Can Indian applicants submit GRE scores to MBA programmes instead of GMAT?',
        answerEn:
          'Many accredited business schools accept either GRE General Test or GMAT Focus scores without stated preference, though applicants should confirm test-equivalence rules on each MBA school’s official website.',
      },
      {
        questionEn: 'For how many years are GRE General Test scores reportable by ETS?',
        answerEn:
          'ETS keeps GRE General Test scores reportable for five years following your test date (ets.org/gre/test-takers/general-test/scores/get-scores.html), subject to any narrower recency rule set by an individual university.',
      },
    ],
  },

  'education-loan-without-collateral-guide': {
    descriptionEn:
      'Unsecured (collateral-free) education loans in India: how PM-Vidyalaxmi QHEI credit-guarantee cover works, CELAF applications on Vidya Lakshmi, co-applicant rules, and bank checks. Not financial advice.',
    sections: [
      {
        headingEn: 'Unsecured Education Borrowing vs Tangibly Secured Loans',
        bodyEn:
          'An unsecured (collateral-free) education loan dispenses with pledging immovable property, fixed deposits, or life-insurance surrender value as security — whereas loans exceeding a bank’s unsecured ceiling normally require tangible mortgage or liquid security.\n\nCommercial and public-sector banks in India set tiered unsecured limits shaped by institutional category and government credit-guarantee backing. This article explains statutory and banking mechanics for orientation only — it is not financial advice and quotes no live interest rates or sanction ceilings; consult your bank or a qualified financial adviser.',
      },
      {
        headingEn: 'PM-Vidyalaxmi Scheme & Quality Higher Education Institutions (QHEIs)',
        bodyEn:
          'Administered by the Department of Higher Education (education.gov.in) alongside the Department of Financial Services and the Indian Banks’ Association on pmvidyalaxmi.co.in, the Central Sector PM-Vidyalaxmi scheme backs collateral-free, third-party-guarantor-free education loans for meritorious students securing merit admission at notified Quality Higher Education Institutions (QHEIs, linked to NIRF benchmarks).\n\nEligible loans within the scheme’s notified ceiling carry sovereign credit-guarantee cover (and income-capped interest-subvention tiers during moratorium where applicable). Because QHEI institution lists, guarantee ceilings, and family-income caps are updated officially, verify your exact institute and terms on pmvidyalaxmi.co.in.',
        bullets: [
          'Central Sector Scheme of the Department of Higher Education (education.gov.in) with DFS & IBA',
          'Covers merit-admitted students at notified Quality Higher Education Institutions (QHEIs)',
          'Sovereign credit guarantee removes bank collateral and third-party guarantor demands on qualifying loans',
          'Check live QHEI roster, guarantee caps, and interest-subvention rules on pmvidyalaxmi.co.in',
        ],
      },
      {
        headingEn: 'Filing the Common Application (CELAF) on Vidya Lakshmi & PM-Vidyalaxmi',
        bodyEn:
          'Digital education-loan routing runs through the government’s single-window portals — pmvidyalaxmi.co.in (for QHEI and central-scheme loans) and vidyalakshmi.co.in (where applicants complete the Common Education Loan Application Form, CELAF, to compare and submit loan requests to participating scheduled banks).\n\nEach bank still performs its own KYC, admission-letter verification, and credit underwriting before issuing a sanction letter; check portal bank listings for active unsecured products.',
      },
      {
        headingEn: 'Co-Applicant Obligations, Floating Repo Rates & Moratorium Terms',
        bodyEn:
          'Waiving tangible collateral rarely waives joint liability: outside specific central credit-guarantee clauses, banks routinely require a parent/guardian co-borrower whose credit history and income are underwriting inputs, and interest accrues during the study-plus-grace moratorium unless covered by an eligible government interest-subvention scheme.\n\nBefore signing a loan agreement, verify in writing with the lending branch: QHEI/premier-list eligibility, co-borrower rules, repo-linked floating spread, processing/forex charges, and Section 80E / repayment schedules on pmvidyalaxmi.co.in and vidyalakshmi.co.in.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does an unsecured education loan differ from a guarantor-free loan?',
        answerEn:
          'Collateral-free means you pledge no property or fixed deposit; under PM-Vidyalaxmi (pmvidyalaxmi.co.in) qualifying QHEI loans waive both collateral and third-party guarantors, whereas standard bank unsecured products may still require a co-borrowing parent — confirm directly with the lender.',
      },
      {
        questionEn: 'Is a parent co-applicant still checked on non-collateral bank education loans?',
        answerEn:
          'In many commercial bank unsecured schemes, yes — a parent or guardian signs as joint co-applicant and undergoes CIBIL/credit checks; verify exact co-borrower rules for your scheme with the bank.',
      },
      {
        questionEn: 'How do I verify whether my admitted college is on the PM-Vidyalaxmi QHEI list?',
        answerEn:
          'Search the live Quality Higher Education Institutions (QHEI) directory and scheme guidelines directly on pmvidyalaxmi.co.in before applying.',
      },
      {
        questionEn: 'Does this guide recommend specific banks or loan amounts?',
        answerEn:
          'No. This page provides neutral educational information only, not financial advice; compare binding Key Fact Statements directly with scheduled banks or a qualified financial adviser.',
      },
    ],
  },

  'gpat-exam-guide': {
    descriptionEn:
      'NBEMS Graduate Pharmacy Aptitude Test (GPAT) guide: all-India M.Pharm admission & PG pharmacy stipend eligibility, AICTE -> NTA -> NBEMS shift, B.Pharm syllabus CBT, and NIPER JEE link.',
    sections: [
      {
        headingEn: 'All-India M.Pharm Entrance & Postgraduate Stipend Benchmark',
        bodyEn:
          'The Graduate Pharmacy Aptitude Test (GPAT) is India’s national computer-based qualifying examination for Bachelor of Pharmacy (B.Pharm) graduates seeking Master of Pharmacy (M.Pharm) seats across PCI/AICTE-approved departments and national postgraduate pharmacy scholarship/stipend disbursement — distinct from the institute-specific NIPER JEE held only for the seven NIPERs.',
      },
      {
        headingEn: 'Transition of Conducting Body: AICTE to NTA to NBEMS (with PCI)',
        bodyEn:
          'GPAT administration has migrated across statutory bodies — historically conducted by AICTE, then by NTA, and in recent cycles by the National Board of Examinations in Medical Sciences (NBEMS, natboard.edu.in) in coordination with the Pharmacy Council of India (PCI).\n\nAlways verify the active cycle’s Information Bulletin on natboard.edu.in so your registration login, helpdesk, and scorecard validity rules reflect the current conducting body.',
        bullets: [
          'Conducted in recent cycles by NBEMS (natboard.edu.in), superseding earlier AICTE and NTA administration',
          'Merit list and scorecards shared with the Pharmacy Council of India (PCI) for M.Pharm/stipend processing',
          'Verify the current cycle’s official GPAT bulletin before starting online registration',
        ],
      },
      {
        headingEn: 'Four-Year B.Pharm Qualification & Lateral-Entry / Final-Year Rules',
        bodyEn:
          'GPAT admits holders of a recognised four-year B.Pharm degree (including PCI/AICTE-recognised lateral-entry D.Pharm-to-B.Pharm graduates) as well as final-year B.Pharm students whose degree results will be declared prior to M.Pharm admission — whereas Integrated B.Tech (Pharmaceutical Technology) degrees are typically excluded in GPAT bulletins.\n\nConfirm exact degree exclusions, Indian citizenship rules, and scorecard validity period inside the live GPAT Information Bulletin on natboard.edu.in.',
        bullets: [
          'Recognised 4-year B.Pharm degree (including approved B.Pharm lateral-entry graduates)',
          'Final-year B.Pharm students eligible provisionally ahead of M.Pharm counselling',
          'Check specific degree-title exclusions (such as B.Tech Pharmaceutical) in the GPAT bulletin',
          'Verify nationality, age policy, and scorecard validity duration on natboard.edu.in',
        ],
      },
      {
        headingEn: 'B.Pharm-Wide Objective CBT & Time-Bound Section Navigation',
        bodyEn:
          'GPAT runs as a single-session computer-based objective paper weighted heavily toward core B.Pharm pillars — Pharmaceutics, Pharmacology, Pharmaceutical/Medicinal Chemistry, and Pharmacognosy — alongside Pharmaceutical Analysis, Biochemistry, Microbiology, Clinical Pharmacy, Biopharmaceutics, and Jurisprudence, with fractional negative marking (and NBEMS time-bound sections where notified).\n\nVerify total MCQs, section time locks, and negative marking in the active NBEMS bulletin.',
        bullets: [
          'Single-window Computer-Based Test (CBT) spanning the four-year PCI B.Pharm curriculum',
          'Core weightage on Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, and Pharmacognosy',
          'Negative marking on incorrect responses (plus time-bound section locks where notified by NBEMS)',
          'Confirm exact MCQ count, total marks, and exam duration on natboard.edu.in',
        ],
      },
      {
        headingEn: 'Using Your GPAT Scorecard: State/University M.Pharm vs NIPER JEE Prerequisite',
        bodyEn:
          'NBEMS conducts the exam only and does not run centralised M.Pharm seat allotment: qualified candidates apply separately to state CET/DTE M.Pharm portals, central/state universities, or autonomous pharmacy colleges, and register on the designated PCI/scholarship portal once enrolled.\n\nCrucially, qualifying GPAT (or GATE/NET where listed) is also a mandatory eligibility prerequisite to register for the separate NIPER JEE for MS (Pharm) / M.Pharm admission at National Institutes of Pharmaceutical Education and Research.',
      },
      {
        headingEn: 'High-Yield B.Pharm Revision & NBEMS Application Windows',
        bodyEn:
          'Anchor revision in standard B.Pharm texts — drug classifications and mechanisms in Pharmacology, SAR/synthesis in Medicinal Chemistry, dosage-form calculations in Pharmaceutics, and crude-drug glycosides/alkaloids in Pharmacognosy — paired with timed CBT mocks.\n\nTrack image-upload specifications, test-city choices, and admit-card dates strictly on natboard.edu.in; no coaching institute guarantees a GPAT rank or stipend.',
      },
    ],
    faqs: [
      {
        questionEn: 'What does qualifying GPAT unlock for B.Pharm graduates?',
        answerEn:
          'A valid GPAT scorecard qualifies candidates for M.Pharm admissions at participating universities/states, postgraduate pharmacy scholarship/stipend schemes, and eligibility to sit the separate NIPER JEE.',
      },
      {
        questionEn: 'Does NTA or NBEMS conduct GPAT now?',
        answerEn:
          'In recent cycles NBEMS (natboard.edu.in) has conducted GPAT and shared results with the Pharmacy Council of India (PCI), replacing earlier NTA/AICTE cycles; confirm the live Information Bulletin each year.',
      },
      {
        questionEn: 'Are final-year B.Pharm and lateral-entry B.Pharm students eligible for GPAT?',
        answerEn:
          'Yes — final-year B.Pharm students (subject to passing before admission) and recognised lateral-entry B.Pharm graduates are generally eligible; check exact degree clauses in the official GPAT bulletin on natboard.edu.in.',
      },
      {
        questionEn: 'How do GPAT and NIPER JEE connect?',
        answerEn:
          'GPAT is the national qualifying test across Indian M.Pharm colleges, and holding a valid GPAT (or listed national) score is normally required before you can sit NIPER’s own separate NIPER JEE entrance test.',
      },
      {
        questionEn: 'Does NBEMS run centralised M.Pharm counselling after GPAT results?',
        answerEn:
          'No. NBEMS declares GPAT scores and ranks on natboard.edu.in, after which candidates apply individually to state DTE, central university, or NIPER admission portals.',
      },
    ],
  },
};
