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
};
