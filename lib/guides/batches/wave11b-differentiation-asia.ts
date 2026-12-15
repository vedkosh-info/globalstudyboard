import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 11B (2026-12-07) — East & Southeast Asia same-region 0.37–0.39 overlap differentiation (15 guides).
 * Strictly preserves `lastVerified`, Tier-1 `sources`, `sourceUrls`, `audience` tags,
 * and stable `#anchor` IDs while stamping `contentUpdated: '2026-12-07'`.
 */
export const WAVE11B_ASIA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  'asean-undergraduate-scholarship-for-singapore-guide': {
    descriptionEn:
      'ASEAN Undergraduate Scholarship at NUS & NTU in Singapore: 10 non-Singapore ASEAN member-state citizenship gate (incl. Timor-Leste), MOE Tuition Grant 3-year bond, freshman interviews, and nus.edu.sg / ntu.edu.sg rules.',
    sections: [
      {
        headingEn: 'Named freshman scholarship at NUS and NTU for non-Singapore ASEAN citizens',
        bodyEn:
          'Unlike general Singapore financial-aid overviews, the ASEAN Undergraduate Scholarship is a specific named freshman merit award administered independently by the National University of Singapore (nus.edu.sg/oam/scholarships) and Nanyang Technological University (ntu.edu.sg) for incoming full-time undergraduates holding citizenship (or qualifying Singapore Permanent Resident status per each campus notice) from ASEAN member states outside Singapore.\n\nNUS and NTU maintain separate selection panels, living/accommodation allowance schedules, and interview calendars — verify the active cohort terms directly on the NUS Office of Admissions or NTU Undergraduate Scholarships webpage.',
      },
      {
        headingEn: 'ASEAN member-state passport gate (Brunei to Vietnam + Timor-Leste)',
        bodyEn:
          'Passport eligibility tracks membership of the Association of Southeast Asian Nations (asean.org/member-states/) excluding Singapore — Brunei Darussalam, Cambodia, Indonesia, Lao PDR, Malaysia, Myanmar, the Philippines, Thailand, Vietnam, and Timor-Leste (admitted as the 11th ASEAN member state in October 2025) — subject to how NUS and NTU list eligible nationalities in the current intake notice.\n\nApplicants holding Indian, South Asian, East Asian, or other non-ASEAN passports fall outside this nationality-restricted scheme and should instead target open international freshman awards at NUS and NTU. Meeting nationality criteria opens holistic screening across senior-secondary grades, co-curricular leadership, and panel interviews.',
        bullets: [
          'Restricted to citizens of ASEAN member states excluding Singapore (check Singapore PR clauses per campus)',
          'Non-ASEAN passport holders (including Indian citizens) are outside this scheme’s citizenship perimeter',
          'Shortlisting weighs senior-secondary distinction, leadership records, and selection interviews',
          'Confirm current eligible-country wording on nus.edu.sg and ntu.edu.sg before applying',
        ],
      },
      {
        headingEn: 'Subsidised tuition coverage paired with the mandatory MOE Tuition Grant bond',
        bodyEn:
          'At both NUS and NTU, the ASEAN Undergraduate Scholarship covers subsidised undergraduate tuition fees (after taking up the Singapore Ministry of Education Tuition Grant) together with institution-set annual living, computer, and accommodation allowances published on each university’s award page.\n\nAccepting the compulsory MOE Tuition Grant (moe.gov.sg/financial-matters/tuition-grant-scheme) requires executing a Tuition Grant Agreement with sureties, binding non-Singaporean graduates to work for a Singapore-based entity for a statutory post-graduation service period (commonly three years). Read current MOE surety, liquidated-damages, and eligible-employer rules on moe.gov.sg before signing.',
      },
      {
        headingEn: 'Integrated freshman admission consideration vs NTU/NUS portal steps',
        bodyEn:
          'Prospective freshmen are typically screened for the ASEAN Undergraduate Scholarship alongside their direct international undergraduate admission application to NUS or NTU (checking whether NTU or NUS requires ticking a scholarship box or submitting a supplementary scholarship essay/appraisal by the qualification-specific closing date).\n\nShortlisted candidates sit online or in-person scholarship selection interviews ahead of offer acceptance — apply exclusively through official NUS and NTU admissions portals, never via fee-charging intermediaries.',
      },
      {
        headingEn: 'Open-nationality Singapore awards when you hold a non-ASEAN passport',
        bodyEn:
          'Candidates from non-ASEAN countries who want merit support in Singapore evaluate university-wide international freshman awards (such as NUS Science & Technology or NTU Nanyang/College merit scholarships, some carrying a longer six-year bond and others paired with the three-year MOE Tuition Grant) alongside the standalone MOE Tuition Grant tuition-subsidy option.\n\nVerify nationality scope first on nus.edu.sg/oam/scholarships and ntu.edu.sg so you invest essay and referee effort only in schemes open to your passport.',
      },
      {
        headingEn: 'Anti-scam precautions and non-advice notice',
        bodyEn:
          'Competition across Southeast Asian school-leaving cohorts is steep, and neither NUS, NTU, nor any external consultancy sells or promises ASEAN Undergraduate Scholarship seats — treat any paid "scholarship assurance" offer as fraudulent.\n\nThis guide provides general educational orientation, not financial or legal advice. Award allowances, GPA renewal floors, and MOE Tuition Grant bond obligations change — verify every clause on nus.edu.sg, ntu.edu.sg, and moe.gov.sg before committing.',
      },
    ],
    faqs: [
      {
        questionEn: 'Are Indian passport holders eligible for the ASEAN Undergraduate Scholarship at NUS or NTU?',
        answerEn:
          'No — India is not an ASEAN member state (asean.org/member-states/), so Indian nationals are outside this specific award and should check NUS/NTU freshman scholarships open to all international nationalities.',
      },
      {
        questionEn: 'Why does the ASEAN Undergraduate Scholarship involve a post-graduation work bond in Singapore?',
        answerEn:
          'Scholars are ordinarily required to take up the Singapore Ministry of Education (MOE) Tuition Grant, which carries its own statutory service bond (commonly three years working for a Singapore-registered entity) — confirm active bond rules on moe.gov.sg.',
      },
      {
        questionEn: 'Is there a separate standalone application portal for the ASEAN Undergraduate Scholarship?',
        answerEn:
          'Consideration runs alongside your freshman admission application at NUS or NTU (with shortlisted finalists invited to interviews), though you must check each university’s current scholarship page for any required form checkboxes or essay prompts.',
      },
      {
        questionEn: 'Where are exact annual living, housing, and computer allowances published?',
        answerEn:
          'NUS and NTU publish their own separate SGD allowance breakdowns and semester GPA renewal conditions on nus.edu.sg and ntu.edu.sg, revising them periodically.',
      },
      {
        questionEn: 'Should I choose NUS or NTU solely for the ASEAN Undergraduate Scholarship?',
        answerEn:
          'Compare degree curriculum, residential/college life, and exact scholarship renewal and allowance terms across both official NUS and NTU pages rather than assuming identical packages.',
      },
    ],
  },

  'chinese-university-of-hong-kong-admission-guide': {
    descriptionEn:
      'CUHK Sha Tin undergraduate admissions (admission.cuhk.edu.hk): nine constituent Colleges (Chung Chi, New Asia, United, Shaw & newer Colleges), non-JUPAS advance/regular rounds, IB/A-Level/Class XII rules, and HK ImmD permits.',
    sections: [
      {
        headingEn: 'Sha Tin mountain-to-harbour campus & Hong Kong’s nine-College tutorial model',
        bodyEn:
          'Overlooking Tolo Harbour in Sha Tin (New Territories), The Chinese University of Hong Kong (cuhk.edu.hk) is the sole UGC-funded university in Hong Kong organised on a federated collegiate architecture: every full-time bachelor’s student matriculates simultaneously into one of eight academic Faculties (Arts, Business Administration, Education, Engineering, Law, Medicine, Science, Social Science) and one of nine constituent Colleges — Chung Chi, New Asia, United, Shaw, Morningside, S.H. Ho, CW Chu, Wu Yee Sun, or Lee Woo Sing.\n\nOverseas and non-HKDSE school-leavers apply directly through CUHK’s Office of Admissions and Financial Aid portal at **admission.cuhk.edu.hk** rather than the local HKDSE JUPAS clearinghouse; verify current non-local HKD tuition and College hostel tariffs there.',
      },
      {
        headingEn: 'Advance-offer vs Regular non-JUPAS rounds on admission.cuhk.edu.hk',
        bodyEn:
          'CUHK opens its online International / Non-JUPAS application system in autumn across an early Advance Offer deadline and a main Regular Round deadline. Applicants rank up to three programme choices, upload high-school transcripts, predicted or final national/international exam scores, a personal statement, and academic referee contacts, and remit the non-refundable HKD application fee.\n\nFaculty selectors weigh curriculum rigour, subject prerequisites, holistic achievements, and — for clinical, law, education, architecture, or global business codes — live online interviews or portfolios; clearing minimum published grades never promises an offer.',
      },
      {
        headingEn: 'Country-by-country secondary credentials & major subject prerequisites',
        bodyEn:
          'On admission.cuhk.edu.hk, CUHK maintains explicit international qualification tables alongside programme-specific subject gates (such as Calculus/HL Mathematics or Chemistry/Biology for MBChB, Quantitative Finance, Engineering, and Science streams):',
        bullets: [
          'IB Diploma (full diploma including Theory of Knowledge & Extended Essay) with required HL subject scores',
          'GCE A-Levels / International A-Levels (minimum three AL subjects or two AL + two AS subjects in one sitting window per CUHK rules)',
          'Indian CBSE, CISCE (ISC), and recognised state Class XII board certificates with strong five-subject averages',
          'US High School Diploma combined with SAT / ACT plus AP exam scores or Associate/transfer college credits',
          'National senior-secondary diplomas from Malaysia (STPM/UEC), Taiwan (GSAT), Canada, Europe, and Australia — verify per country table on admission.cuhk.edu.hk',
        ],
      },
      {
        headingEn: 'CUHK English-proficiency floor vs selective-programme band uplifts',
        bodyEn:
          'All non-local applicants demonstrate English readiness via official TOEFL iBT, IELTS Academic, or recognised secondary English grades (such as IB English A/B, GCE/IGCSE English, or specified CBSE/ISC Class XII English marks listed on admission.cuhk.edu.hk).\n\nNote that Medicine (MBChB), Law (LLB), Global Business Studies, Journalism & Communication, and English Education set stricter English bands (and spoken Cantonese/Mandarin expectations on clinical wards where stated) — verify exact programme footnotes on admission.cuhk.edu.hk before booking a test.',
      },
      {
        headingEn: 'Broad-based Faculty entry codes vs direct majors & College preference ranking',
        bodyEn:
          'CUHK lets incoming students choose either **broad-based Faculty admission codes** (for example Engineering or Science broad-based intakes, where students sample foundational courses in Year 1 before declaring a major) or **direct-major codes** (such as MBChB, Architectural Studies, Quantitative Finance, or Laws).\n\nAfter accepting an admission offer, incoming freshmen submit ranked preferences among CUHK’s nine constituent Colleges, which differ in size, communal dining rules (for example full-communal residential colleges such as Morningside and S.H. Ho vs larger historic colleges), College General Education, and hostel capacity.',
      },
      {
        headingEn: 'CUHK Admission Scholarships, College bursaries & HK ImmD student entry permits',
        bodyEn:
          'Admitted non-local candidates with top secondary results are evaluated for CUHK Admission Scholarships (ranging from half/full tuition to renewable living allowances, some automatic and some requiring dedicated belt-and-road or diversity forms) plus constituent-College awards on admission.cuhk.edu.hk — no third-party agent can promise admission or funding.\n\nNon-local admits apply via CUHK’s visa sponsorship workflow for a Hong Kong SAR Student Visa / Entry Permit issued by the Immigration Department (studyinhongkong.edu.hk). Rules change frequently — this is general information, not immigration advice; verify current financial-proof and visa timelines officially before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does CUHK’s nine-College system differ from other Hong Kong public universities?',
        answerEn:
          'Every CUHK undergraduate belongs both to an academic Faculty (for major lectures and degree conferral) and to one of nine constituent Colleges (Chung Chi, New Asia, United, Shaw, Morningside, S.H. Ho, CW Chu, Wu Yee Sun, or Lee Woo Sing) for hostels, College General Education, and pastoral life.',
      },
      {
        questionEn: 'Can CBSE and ISC Class XII students apply directly through CUHK’s non-JUPAS portal?',
        answerEn:
          'Yes — CUHK lists CBSE, CISCE (ISC), and recognised state Class XII board qualifications on admission.cuhk.edu.hk, assessing predicted/final Class XII scores alongside major-specific subject prerequisites.',
      },
      {
        questionEn: 'Which English qualifications satisfy CUHK’s undergraduate entry requirement?',
        answerEn:
          'CUHK accepts IELTS Academic, TOEFL iBT, and qualifying grades in IB, GCE/IGCSE, or listed national English examinations on admission.cuhk.edu.hk, with higher thresholds on medicine, law, and communication majors.',
      },
      {
        questionEn: 'What is the difference between CUHK’s Advance Offer round and Regular round?',
        answerEn:
          'Applying by CUHK’s autumn Advance Offer deadline enters early evaluation (often paired with early scholarship review), while unplaced or later files are reviewed in the main Regular round — verify exact dates on admission.cuhk.edu.hk.',
      },
      {
        questionEn: 'Who sponsors the Hong Kong Student Visa after accepting a CUHK offer?',
        answerEn:
          'CUHK acts as the local educational sponsor to submit your Student Visa / Entry Permit application to the Hong Kong SAR Immigration Department; verify current document checklists on admission.cuhk.edu.hk and studyinhongkong.edu.hk.',
      },
    ],
  },

  'chung-ang-university-admission-guide': {
    descriptionEn:
      'Chung-Ang University (CAU) admissions at Heukseok-dong (Seoul) & Da Vinci (Anseong): theatre/film/photography practicals, College of Pharmacy, TOPIK/KLI vs English tracks, CAYSS fellowships, and D-2 visas.',
    sections: [
      {
        headingEn: 'Heukseok-dong (Seoul) & Da Vinci (Anseong) two-campus map at CAU',
        bodyEn:
          'Founded in Seoul and operated along the Han River corridor at Heukseok-dong (Dongjak-gu, Seoul) alongside its Da Vinci Campus in Anseong (Gyeonggi-do), Chung-Ang University (neweng.cau.ac.kr) houses prominent schools of Performing Arts & Media (Theatre, Film Studies, Photography), Design, Music, Pharmacy, Medicine, Red Cross College of Nursing, Business & Economics, and Software/ICT Engineering.\n\nBecause visual arts, biotechnology, sports science, and music divisions split across Seoul and Da Vinci Anseong, verify the exact teaching campus for your department code in the official Office of International Affairs booklet at **oia.cau.ac.kr** before submitting.',
      },
      {
        headingEn: 'Non-Korean parentage check, academic dossier review & practical art auditions',
        bodyEn:
          'CAU’s Office of International Affairs (oia.cau.ac.kr) runs March (Spring) and September (Fall) admission rounds under South Korea’s supernumerary international categories — primarily Track I (both applicant and parents hold non-Korean citizenship) or Track II (applicant completed the entire 12-year elementary-through-secondary schooling outside Korea).\n\nGeneral academic colleges screen secondary/university transcripts, study plans, and apostilled records, whereas Performing Arts, Film, Photography, Design, and Music departments require uploaded portfolios, live/video auditions, or practical skill evaluations specified in each semester’s Korean/English admissions PDF.',
      },
      {
        headingEn: 'TOPIK Band / CAU Korean Language Institute rules vs English-medium majors',
        bodyEn:
          'Korean-medium undergraduate majors at CAU require either an official **TOPIK** certificate at the department’s published level or completion of the corresponding level at **CAU’s Institute of International Education Korean Language Program**, plus CAU’s required graduation TOPIK benchmark before degree conferral.\n\nDesignated English-track undergraduate programmes and English-medium STEM/business graduate labs accept official TOEFL iBT, IELTS Academic, or TEPS scores instead — confirm exact department-by-department language rows on neweng.cau.ac.kr and oia.cau.ac.kr.',
      },
      {
        headingEn: 'Language-tiered Semester 1 waivers, GPA continuation & CAYSS / GKS graduate funding',
        bodyEn:
          'Incoming international undergraduates presenting qualifying TOPIK or IELTS/TOEFL scores are evaluated for language-tiered first-semester tuition waivers (excluding admission fees per active CAU scholarship tables on oia.cau.ac.kr), while Semesters 2–8 tie tuition discounts strictly to prior-semester CAU GPA thresholds.\n\nAt Master’s and PhD level, full-time STEM/research applicants with prior supervisor backing can compete for the **Chung-Ang Young Scientist Scholarship (CAYSS)** or apply via NIIED’s **Global Korea Scholarship (GKS, studyinkorea.go.kr)** — verify active scholarship brackets and percentages on oia.cau.ac.kr, as no intermediary can promise a CAU waiver.',
      },
      {
        headingEn: 'Certificate of Admission, Korean D-2 visa filing & NHIS arrival steps',
        bodyEn:
          'Once admitted candidates wire KRW tuition within CAU’s invoice window, the Office of International Affairs issues the standardized **Certificate of Admission** required for a **D-2 degree-student visa** at a Republic of Korea embassy or consulate, followed after arrival in Seoul or Anseong by Residence Card biometrics and statutory National Health Insurance Service (NHIS) billing.\n\nRules change frequently — this is general information, not immigration advice; verify current apostille/consular-verification, bank-balance proof, and D-2 rules on oia.cau.ac.kr and official Korean diplomatic portals before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which Chung-Ang University departments add portfolios or auditions to document screening?',
        answerEn:
          'Departments inside CAU’s College of Art (such as Theatre, Film Studies, Photography, Design, Fine Arts, and Music across Seoul and Da Vinci Anseong) specify portfolio uploads, video/in-person auditions, or practical interviews in each intake booklet on oia.cau.ac.kr.',
      },
      {
        questionEn: 'Can CAU’s Korean Language Institute substitute for TOPIK at undergraduate entry?',
        answerEn:
          'Several Korean-taught CAU departments accept completion of a designated CAU Korean Language Program level (or CAU’s internal Korean proficiency test) alongside official TOPIK scores, while enforcing CAU’s graduation TOPIK requirement prior to degree conferral — check the live admission guide on neweng.cau.ac.kr and oia.cau.ac.kr.',
      },
      {
        questionEn: 'What is the CAYSS scholarship at Chung-Ang University?',
        answerEn:
          'CAYSS (Chung-Ang Young Scientist Scholarship) is CAU’s full-tuition graduate research scholarship track requiring formal recommendation and research-stipend commitment from a prospective CAU advising professor; confirm current CAYSS eligibility on oia.cau.ac.kr.',
      },
      {
        questionEn: 'How do admitted international students secure a South Korean D-2 visa for CAU?',
        answerEn:
          'After timely tuition payment and apostilled-credential verification, CAU issues a Certificate of Admission used to apply for the D-2 visa at a Korean diplomatic mission; verify exact financial and consular documents officially before applying.',
      },
    ],
  },

  'gks-undergraduate-vs-graduate-track-differences': {
    descriptionEn:
      'Compare NIIED Global Korea Scholarship undergraduate (GKS-U) vs graduate (GKS-G): autumn vs spring calls, Type A/B university rules, R&D/UIC quotas, TOPIK Level 3 language-year exemptions, and studyinkorea.go.kr checks.',
    sections: [
      {
        headingEn: 'Separate annual NIIED calls: autumn GKS-U vs spring GKS-G',
        bodyEn:
          'Coordinated by South Korea’s National Institute for International Education (niied.go.kr) on **studyinkorea.go.kr**, the Global Korea Scholarship runs two distinct annual recruitment cycles rather than one combined call: **GKS-U** (Associate and four-year Bachelor’s degrees, typically announced in September for March entry) and **GKS-G** (Master’s, Doctoral, and Research programmes, typically announced in February for September entry).\n\nWhile both packages fund full tuition, NIIED monthly stipends, settlement/completion grants, medical insurance, economy airfare, and a preparatory Korean language year, KRW stipend rates and university lists are reset in every cycle’s Application Guidelines.',
      },
      {
        headingEn: 'Embassy Track (up to 3 universities) vs University Track (1 institution)',
        bodyEn:
          'How many institutions you nominate — and who interviews you first — flips between the two filing channels published on studyinkorea.go.kr:\n\nOn the **Embassy Track**, candidates submit one dossier to the Republic of Korea Embassy in their country of citizenship (for example, overseas.mofa.go.kr/in-en/index.do in India), pass Embassy Round 1 and NIIED Round 2, and then enter Round 3 admission review across **up to three chosen Korean universities** (frequently requiring at least one regional Type B institution outside the Seoul capital area). On the **University Track**, candidates apply directly to **a single NIIED-designated Korean university**, clearing that campus’s Round 1 panel before NIIED’s Round 2 final confirmation.',
        bullets: [
          'Embassy Track: 3-stage funnel (Embassy → NIIED → up to 3 universities, respecting Type A / Type B regional rules)',
          'University Track: 2-stage funnel (1 designated Korean university → NIIED final audit)',
          'Submitting simultaneously to Embassy and University Tracks (or two universities) triggers automatic disqualification',
        ],
      },
      {
        headingEn: 'Age ceilings, CGPA floors (80% rule) & Associate/Bachelor vs Master/PhD prerequisites',
        bodyEn:
          'Both schemes enforce strict dual-non-Korean citizenship checks (applicant and parents) plus an academic minimum (commonly 80th percentile or converted CGPA thresholds defined in Appendix GPA tables on studyinkorea.go.kr), while age ceilings diverge sharply: GKS-U traditionally caps applicants under age 25 on 1 March of the intake year, whereas GKS-G ordinarily permits applicants under age 40 (extended to 45 for developing-country professors).\n\nGKS-U requires high-school graduation (bachelor’s holders are ineligible for GKS-U), whereas GKS-G requires a completed bachelor’s degree for Master’s tracks or a completed master’s degree for Doctoral tracks by the deadline stated in the active NIIED notice.',
      },
      {
        headingEn: 'Specialized sub-quotas: GKS-U UIC & Associate tracks vs GKS-G R&D & Global Network',
        bodyEn:
          'Beyond General Embassy and General/Regional University quotas, NIIED carves out ring-fenced sub-programmes inside each call. Under GKS-U, University Track seats frequently target **University-Industry Cooperation (UIC)** STEM departments and **Associate Degree** vocational colleges alongside regional STEM quotas.\n\nUnder GKS-G, University Track allocations include dedicated **Research & Development (R&D)** STEM chairs, **Global Network** policy/technology master’s tracks, and Korean Language Teaching Professionals (KLTP) — download the Excel "Available Universities & Fields of Study" workbook attached to each cycle’s studyinkorea.go.kr notice.',
      },
      {
        headingEn: '1-year Korean language institute placement & TOPIK Level 3 progression / Level 5–6 exemption',
        bodyEn:
          'Both GKS-U and GKS-G place scholars into a four-semester (one-year) intensive Korean language institute assigned by NIIED prior to degree matriculation, requiring scholars to attain at least **TOPIK Level 3** (or higher where a department mandates Level 4) within that year to enter their degree faculty.\n\nApplicants who submit a valid **TOPIK Level 5 or Level 6** certificate at application bypass the language year entirely, enter degree coursework immediately, and qualify for NIIED’s monthly Korean Proficiency Grant — verify exact exemption and grant clauses in the current NIIED guidelines.',
      },
      {
        headingEn: 'Apostille / consular legalisation differences & scam warnings',
        bodyEn:
          'GKS-U dossiers centre on apostilled or Korean-embassy-legalised secondary graduation certificates, three-year transcripts, and family-citizenship registers, whereas GKS-G adds apostilled bachelor’s/master’s diplomas, structured Research Proposals, two sealed academic recommendations, and optional published papers or English test scores (TOEFL/IELTS).\n\nRules and country quotas change every year — verify checklists on studyinkorea.go.kr and niied.go.kr, and reject any agent charging fees to "secure" NIIED nomination.',
        bullets: [
          'Check Hague Apostille vs Korean consular-confirmation rules for your country in the active NIIED notice',
          'Prepare separate Study Plan + Research Proposal forms for GKS-G vs Personal Statement + Study Plan for GKS-U',
          'Neither NIIED, Korean embassies, nor partner universities charge an application fee for GKS screening',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do University Track options differ between GKS-U and GKS-G?',
        answerEn:
          'GKS-G opens broad General, Regional STEM, R&D, and Global Network University Track seats across dozens of Korean graduate schools, whereas GKS-U University Track seats are typically restricted to designated Regional STEM, UIC, or Associate Degree programmes — check the Excel quota sheet on studyinkorea.go.kr.',
      },
      {
        questionEn: 'What TOPIK score exempts a GKS-U or GKS-G scholar from the 1-year Korean language course?',
        answerEn:
          'Holding a valid TOPIK Level 5 or Level 6 score at application ordinarily exempts scholars from the preparatory language year (and qualifies for NIIED’s monthly TOPIK grant), while others complete the one-year language institute to reach at least TOPIK Level 3 — verify current rules on studyinkorea.go.kr.',
      },
      {
        questionEn: 'Why must Embassy Track applicants pay attention to Type A vs Type B Korean universities?',
        answerEn:
          'When listing up to three universities on the Embassy Track, NIIED guidelines commonly require selecting at least one choice from regional Type B institutions rather than picking three Seoul/capital-area Type A universities; confirm the active Type A/B table on studyinkorea.go.kr.',
      },
      {
        questionEn: 'Does passing Round 2 at NIIED automatically secure final GKS placement on the Embassy Track?',
        answerEn:
          'No — Embassy Track nominees who clear NIIED Round 2 still undergo Round 3 admission screening at their three chosen Korean universities and must secure at least one university admission offer to become final GKS grantees.',
      },
    ],
  },

  'hong-kong-university-admission-for-international-students': {
    descriptionEn:
      'Non-JUPAS international admissions across Hong Kong’s 8 UGC-funded universities (HKU, HKUST, CUHK & peers): direct institutional portals, conditional offers on IB/A-Level/Class 12/SAT-AP, non-local quotas, and studyinhongkong.edu.hk.',
    sections: [
      {
        headingEn: 'HKDSE JUPAS vs Non-JUPAS (International Qualifications) classification in Hong Kong',
        bodyEn:
          'Across Hong Kong SAR’s eight University Grants Committee (UGC)-funded universities (studyinhongkong.edu.hk), undergraduate applicants divide along two axes: **fee/immigration status** (Local holders of HK Permanent ID / unconditional stay vs Non-Local students requiring a Hong Kong Immigration Department Student Visa) and **academic qualification channel**.\n\nCandidates sitting only the Hong Kong Diploma of Secondary Education (HKDSE) use the centralized JUPAS portal, whereas all overseas and international-curriculum students — presenting IB Diplomas, GCE/International A-Levels, US SAT/AP, Canadian, Australian, European, or Indian Class 12 certificates — apply directly to each university’s **International / Non-JUPAS portal** (such as admissions.hku.hk, join.hkust.edu.hk, and admission.cuhk.edu.hk).',
      },
      {
        headingEn: 'Separate university portals, choice limits & conditional offer mechanics',
        bodyEn:
          'Because Hong Kong has no unified clearinghouse for international qualifications, an applicant targeting HKU, HKUST, and CUHK opens three separate portal accounts, pays three separate HKD application fees, and ranks the permitted number of programme codes inside each portal (for instance up to three to five choices depending on the institution).\n\nStudents applying in their final year of secondary school upload school-issued **predicted grades** during autumn early rounds; successful candidates commonly receive **Conditional Offers** specifying exact final IB points, A-Level grades, or Class 12 percentages to achieve in May–August exams before the offer turns firm.',
      },
      {
        headingEn: 'IB, A-Level, SAT + AP & national board subject prerequisites',
        bodyEn:
          'HKU (admissions.hku.hk/apply/international-qualifications), HKUST (join.hkust.edu.hk/admissions/international-qualifications), CUHK (admission.cuhk.edu.hk), and peer UGC universities publish explicit qualification matrices paired with programme-level subject rules — for example Higher Level Mathematics and Physics/Chemistry for Engineering or Quantitative Finance:',
        bullets: [
          'IB Diploma: full 6-subject + core diploma with specified HL subject grades',
          'GCE / International A-Levels: typically 3–4 full A-Level subjects (excluding overlap subjects where noted)',
          'US High School Diploma: combined with SAT or ACT plus 3–5 AP exam scores (or SAT/AP thresholds per school)',
          'Indian CBSE, CISCE (ISC), and recognised state Class 12 boards: strong 5-subject aggregate plus major prerequisites',
        ],
      },
      {
        headingEn: 'English-medium instruction proofs and secondary-curriculum exemptions',
        bodyEn:
          'Nearly all undergraduate faculties across Hong Kong’s UGC universities lecture and assess in English. Applicants satisfy the English-language clause either through official **IELTS Academic** or **TOEFL iBT** score reports or via qualifying grades in approved secondary English subjects — such as IGCSE/GCSE English, IB English A/B, GCE O/AS-Level English, or high Class 12 CBSE/ISC English scores where explicitly listed on the target university’s table.\n\nConfirm exact accepted English certificates and validity windows on each institution’s international-qualifications page well ahead of autumn early rounds.',
      },
      {
        headingEn: 'Early-round priority, admissions interviews & non-local seat competition',
        bodyEn:
          'Hong Kong universities operate rolling/staged international admission rounds: **Early / Main Round** applications (commonly closing between November and January) capture the widest pool of seats and automatic entrance-scholarship evaluations, whereas Late/Clearing rounds review remaining spaces only.\n\nShortlisted applicants for business, medicine, architecture, design, law, and interdisciplinary tracks frequently complete live Zoom/video interviews, timed group discussions, or creative portfolios — exceeding minimum published cut-offs never promises admission.',
      },
      {
        headingEn: 'Checklist of uploads, acceptance deposits & Student Visa sponsorship',
        bodyEn:
          'Assemble school-stamped transcripts (Grades 10–12), counsellor-predicted grades, official English scores, a tailored personal statement, academic reference contact details, and passport bio-page scans prior to Early Round closing dates.\n\nFirming an offer requires remitting a substantial non-refundable HKD acceptance deposit credited toward Semester 1 tuition and submitting Hong Kong Immigration Department Student Visa sponsorship forms through the admitting university. Rules change frequently — this is general information, not immigration advice; verify current visa, financial-proof, and IANG conditions on immd.gov.hk, studyinhongkong.edu.hk, and each university’s admissions office before acting.',
        bullets: [
          'Official Grade 10–12 transcripts + counsellor-certified predicted grades (for final-year school applicants)',
          'IELTS Academic / TOEFL iBT report or listed secondary-board English equivalent',
          'Tailored personal statement, academic referee nomination, and passport bio-page',
          'Monitor portal messages for online interview slots and conditional-offer grade upload deadlines',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why do international applicants use non-JUPAS portals instead of JUPAS in Hong Kong?',
        answerEn:
          'JUPAS processes only applicants sitting the local Hong Kong Diploma of Secondary Education (HKDSE), so international and non-HKDSE students (IB, A-Levels, SAT/AP, CBSE/ISC Class 12) apply directly through each university’s own online admissions system.',
      },
      {
        questionEn: 'How do conditional offers work for Class 12, IB, or A-Level students applying in autumn?',
        answerEn:
          'When you apply in Early/Main rounds before final board exams, Hong Kong universities evaluate your school transcripts and official predicted grades and may issue a Conditional Offer stating the exact final exam score required to confirm your seat.',
      },
      {
        questionEn: 'Can high CBSE/ISC or IB/IGCSE English grades waive IELTS or TOEFL at Hong Kong universities?',
        answerEn:
          'Several Hong Kong UGC universities list specific IB English, IGCSE/GCE English, or CBSE/ISC Class 12 English percentages as satisfying baseline English proficiency, though rules and score cut-offs differ by university and major — verify on admissions.hku.hk, join.hkust.edu.hk, and admission.cuhk.edu.hk.',
      },
      {
        questionEn: 'Why is applying in the November–January Early/Main Round advantageous?',
        answerEn:
          'Most non-local seats and entrance merit scholarships are assessed during the Early/Main Round, whereas rolling Late rounds consider applications only where programme seats remain open.',
      },
      {
        questionEn: 'How does taught master’s (TPg) or MPhil/PhD admission differ in Hong Kong?',
        answerEn:
          'Postgraduate applicants apply directly to individual university graduate schools (plus the Hong Kong PhD Fellowship Scheme where targeting doctorates) using bachelor’s transcripts, IELTS/TOEFL, references, and — where specified — GMAT/GRE or research proposals.',
      },
    ],
  },

  'japan-vs-south-korea-for-international-students': {
    descriptionEn:
      'Head-to-head comparison of studying in Japan vs South Korea: April/October vs March/September calendars, JASSO EJU/JLPT vs TOPIK, MEXT vs NIIED GKS scholarships, 28-hour vs TOPIK-tiered work rules, and official portals.',
    sections: [
      {
        headingEn: 'Structuring a bilateral Japan-vs-Korea shortlist without declaring a single winner',
        bodyEn:
          'Applicants shortlisting Northeast Asia almost always weigh Japan (studyinjapan.go.jp) against South Korea (studyinkorea.go.kr). Both run high-density research universities, national government scholarships, and English-medium tracks alongside dominant local-language faculties, yet their academic calendars, entrance exams, and visa work formulas diverge sharply.\n\nNote even the academic calendar split: Japan’s traditional academic year opens in **April** (with many English-medium international intakes starting in **September/October**), whereas South Korea’s primary academic year opens in **March** (Spring) with a full second intake in **September** (Fall).',
      },
      {
        headingEn: 'Locating genuine English-taught degrees vs everyday Japanese/Korean immersion',
        bodyEn:
          'In Japan, full English-medium degrees run across designated undergraduate colleges and International Graduate Programs, searchable via JASSO’s official **Degree Programs in English** directory (studyinjapan.go.jp/en/planning/learn-about-schools/english-programs/); note that MEXT’s legacy Global 30 and Top Global University funding cycles (FY 2014–2023) have concluded, so verify active English tracks university by university. In South Korea, English-only international colleges (such as Underwood/Scranton/UIC-style tracks and GSIS/STEM graduate divisions) operate alongside hybrid Korean-English departments where only part of the major runs in English.\n\nOutside English classrooms, both Tokyo/Osaka and Seoul/Busan conduct housing leases, municipal ward registration, banking, and campus part-time work primarily in Japanese or Korean — confirm medium of instruction per major before applying.',
        bullets: [
          'Japan: filter active English-medium bachelor’s & graduate courses on JASSO’s Degree Programs in English search',
          'South Korea: distinguish 100% English-track international divisions from partial-English major tracks',
          'Academic year starts: Japan April (plus Sept/Oct English intakes) vs South Korea March & September',
        ],
      },
      {
        headingEn: 'Entrance gates compared: JASSO EJU + secondary exams vs Korean dossier + TOPIK',
        bodyEn:
          'Japan’s standard Japanese-medium undergraduate route requires sitting JASSO’s **Examination for Japanese University Admission for International Students (EJU)** (Japanese as a Foreign Language, Science/Japan & the World, Mathematics) plus travelling to the university for a faculty-run secondary exam and interview, while English-medium Japanese tracks review transcripts, SAT/ACT/IB/A-Level/national scores, essays, and IELTS/TOEFL (plus professor consent at graduate level).\n\nSouth Korean universities rarely administer a centralized national entrance exam for international applicants: instead, each university’s Office of International Affairs screens apostilled academic records, non-Korean parentage/education-abroad eligibility, study plans, and **TOPIK** (for Korean tracks) or **IELTS/TOEFL** (for English tracks).',
        bullets: [
          'Japan Japanese-medium UG: JASSO EJU + campus secondary exam/interview (often JLPT N1/N2 too)',
          'Japan English-medium: holistic transcript/test screening (UG) or lab-supervisor consent + research plan (PG)',
          'South Korea (D-2 track): apostilled dossier + non-Korean citizenship verification + TOPIK or IELTS/TOEFL',
        ],
      },
      {
        headingEn: 'Government scholarship architecture: MEXT (Monbukagakusho) vs NIIED GKS',
        bodyEn:
          'Japan’s Ministry of Education, Culture, Sports, Science and Technology (**MEXT**, mext.go.jp) funds Undergraduate, Research/Graduate, College of Technology, and Specialized Training scholars via **Embassy Recommendation** (written subject exams + interview at Japanese diplomatic missions) and **University Recommendation**. South Korea’s **Global Korea Scholarship (GKS)**, run by NIIED (studyinkorea.go.kr), recruits GKS-U and GKS-G cohorts via **Embassy Track** and **University Track**, normally embedding a compulsory one-year Korean language institute before degree entry (unless exempt at TOPIK 5–6).\n\nBecause JPY vs KRW stipends, age ceilings, and country quotas reset annually, compare live calls directly on studyinjapan.go.jp and studyinkorea.go.kr — no agent can promise either award.',
        bullets: [
          'MEXT (Japan): Embassy written exams + provisional university acceptance vs University Recommendation quotas',
          'GKS (South Korea): Embassy (up to 3 universities) vs University Track (1 institution) + 1-year Korean institute',
          'Reject any paid consultancy claiming assured MEXT or GKS nomination',
        ],
      },
      {
        headingEn: 'Part-time work permits and post-graduation status rules (not immigration advice)',
        bodyEn:
          'In Japan, holders of the "Student" residence status who obtain **Permission to Engage in Activity Other Than That Permitted** from the Immigration Services Agency are capped by statute at fixed weekly term-time hours (commonly up to 28 hours/week in term, higher in official vacations — verify current limits) and transition after graduation via Designated Activities job-hunting or Engineer/Specialist in Humanities/International Services statuses.\n\nIn South Korea, D-2 degree students must apply to Korean Immigration for a **part-time work permit (S-3)** whose permitted hours depend on degree level, GPA, and **certified TOPIK band**, and graduates explore the **D-10 job-seeking** or **E-7** statuses. Rules change frequently — this is general information, not immigration advice; verify current immigration regulations on official Japanese and Korean government portals before acting.',
        bullets: [
          'Japan: separate immigration work permission required; statutory weekly hour caps apply',
          'South Korea: D-2 part-time work permission ties permitted hours directly to TOPIK level and GPA',
          'Verify current post-study job-seeking visas (Japan Designated Activities vs Korea D-10) on official .go.jp / .go.kr sites',
        ],
      },
      {
        headingEn: 'Five-point decision matrix for your field and timeline',
        bodyEn:
          'Decide between Japan and South Korea by lining up concrete programme pages rather than country stereotypes, and confirm all tuition, living budgets, and deadlines on official university websites:',
        bullets: [
          'Intake calendar: October/April entry windows (Japan) vs March/September entry windows (South Korea)',
          'Language-linked work rules: flat-permit student work structure (Japan) vs TOPIK-gated D-2 work hours (Korea)',
          'Graduate research culture: early professor/Kenkyusei lab matching (Japan) vs department/lab admission + BK21/RA support (Korea)',
          'National vs private tuition spread: uniform JPY national-university tuition in Japan vs varied KRW tuition + TOPIK-tiered waivers in Korea',
          'Verify every fee, deadline, and visa rule on studyinjapan.go.jp, studyinkorea.go.kr, and target university sites',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do academic start months differ between Japan and South Korea?',
        answerEn:
          'Japanese universities begin their domestic academic year in April (with many English-medium international tracks admitting in September or October), whereas South Korean universities run two full semesters starting in March (Spring) and September (Fall).',
      },
      {
        questionEn: 'Where do I verify active English-taught degrees in Japan now that Global 30 / SGU projects have ended?',
        answerEn:
          'Search JASSO’s official "Degree Programs in English" database on studyinjapan.go.jp and then confirm current intake status directly on each university’s admissions webpage.',
      },
      {
        questionEn: 'Does TOPIK or JLPT affect part-time student work rights even in an English-taught degree?',
        answerEn:
          'In South Korea, Korean Immigration ties D-2 part-time work-permit eligibility and weekly hours to holding specified TOPIK levels and maintaining GPA, whereas Japan requires separate work permission with statutory hour caps; verify current immigration rules on official government sites.',
      },
      {
        questionEn: 'How do MEXT and GKS language preparation rules differ?',
        answerEn:
          'GKS typically places degree scholars into a one-year Korean language institute (unless holding TOPIK 5–6) requiring TOPIK 3+ to progress, whereas MEXT language preparation depends on whether you enter a Japanese-medium or English-medium track — check studyinjapan.go.jp and studyinkorea.go.kr.',
      },
      {
        questionEn: 'Can studying in Japan or South Korea promise post-study employment?',
        answerEn:
          'No. Both countries publish official post-graduation job-hunting statuses (Designated Activities in Japan; D-10 in South Korea) subject to immigration criteria, employer sponsorship, and often business-level Japanese or Korean; verify current rules officially.',
      },
    ],
  },

  'kobe-university-admission-guide': {
    descriptionEn:
      'Kobe University (Hyogo, Japan) international admissions: Rokkodai/Kusunoki/Fukae Maritime campuses, JASSO EJU + faculty exams, GSICS/GMAP/Economics English graduate tracks, Kenkyusei research students, and MEXT.',
    sections: [
      {
        headingEn: 'Rokkodai, Myodani/Kusunoki & Fukae Maritime campuses in Hyogo Prefecture',
        bodyEn:
          'Anchored on the slopes of Mount Rokko overlooking the Port of Kobe in Hyogo Prefecture, **Kobe University** (kobe-u.ac.jp) is a major Japanese national university corporation organised across four Kobe city clusters: Rokkodai (Humanities, Intercultural Studies, Human Development, Law, Economics, Business Administration, Science, Engineering, Agricultural Science, System Informatics), Kusunoki and Myodani (Medicine and Health Sciences), and the waterfront **Fukae Campus** housing Oceanology and Maritime Sciences with its own training ship.\n\nBecause each undergraduate faculty and graduate school issues its own annual admissions booklet, start directly at **kobe-u.ac.jp/en/academics/admissions/**.',
      },
      {
        headingEn: 'Privately financed undergraduate entry: JASSO EJU + Kobe secondary faculty exam',
        bodyEn:
          'Kobe University’s standard four-year bachelor’s faculties (and six-year School of Medicine) lecture predominantly in Japanese. Overseas privately financed candidates sit JASSO’s **Examination for Japanese University Admission for International Students (EJU, jasso.go.jp/en/ryugaku/eju/)** in Japanese as a Foreign Language plus the exact Science / Japan-and-the-World and Mathematics Course 1 or Course 2 combination stipulated by their target Kobe faculty, followed by Kobe’s on-campus secondary subject test and oral interview.\n\nCheck whether your chosen Kobe faculty accepts June, November, or both EJU sittings — and whether any interdisciplinary global track accepts English-based screening — in the live Undergraduate Application Guidelines on kobe-u.ac.jp.',
        bullets: [
          'Standard bachelor’s entry requires faculty-specified JASSO EJU papers plus Kobe’s secondary exam & interview',
          'Full English-medium degree completion at Kobe sits predominantly in Master’s and Doctoral graduate schools',
          'Verify permitted EJU sitting sessions (June vs November) and TOEFL/TOEIC add-ons per Kobe faculty',
        ],
      },
      {
        headingEn: 'English-medium graduate schools (GSICS, Law GMAP, SESAMI/KIMAP) & Kenkyusei route',
        bodyEn:
          'At postgraduate level, Kobe operates established all-English Master’s and Doctoral degree tracks — including the **Graduate School of International Cooperation Studies (GSICS)**, **GMAP in Law** (international business law), **KIMAP in Economics**, **SESAMI** PhD MBA/management programmes, and English-supervised laboratory divisions in Science, Engineering, System Informatics, Agricultural Science, and Maritime Sciences.\n\nCandidates targeting Japanese-medium seminars or laboratory groups often enrol first for six to twelve months as a non-degree **Research Student (Kenkyusei)** after obtaining informal faculty-supervisor acceptance, preparing in Kobe for the formal Master’s or Doctoral entrance examination.',
      },
      {
        headingEn: 'MEXT Embassy Letter of Provisional Acceptance vs Kobe University Recommendation',
        bodyEn:
          'Prospective Kobe graduate scholars pursue Japanese Government (**MEXT**) funding through two distinct timelines: (1) clearing Round 1 screening at the Japanese Embassy in their home country and then applying to Kobe’s International Exchange Division during the summer window for a **Letter of Provisional Acceptance**, or (2) applying directly to designated Kobe international graduate programmes for **MEXT University Recommendation** slots.\n\nMonthly JPY stipends, airfare rules, and eligible Kobe graduate schools reset every year — confirm current windows on **studyinjapan.go.jp** and kobe-u.ac.jp.',
      },
      {
        headingEn: 'Direct ETS/IELTS score reporting, TOEIC rules & JLPT/EJU certificates',
        bodyEn:
          'English-taught Kobe graduate schools specify accepted English exams — commonly TOEFL iBT (sent via institutional code where mandated), IELTS Academic Test Report Forms, or TOEIC Listening & Reading — alongside GRE/GMAT requirements on quantitative economics or management tracks, strictly enforcing two-year test-date validity.\n\nJapanese-medium graduate and Kenkyusei tracks evaluate JLPT N1/N2 or EJU Japanese scores; verify exact institutional codes and score-receipt cut-offs in your target graduate school’s Application Guidelines PDF.',
      },
      {
        headingEn: 'Standard national-university JPY fees, tuition waivers & COE / Student status',
        bodyEn:
          'As a national university corporation, Kobe University charges Japan’s standardized JPY entrance examination fee, one-off admission fee, and annual tuition rate (with merit/financial-need half or full tuition-exemption applications and JASSO Monbukagakusho Honors stipends open after matriculation — verify current JPY figures on kobe-u.ac.jp).\n\nAdmitted international students coordinate with Kobe University to file for a Japanese **Certificate of Eligibility (COE)** ahead of consular **Student** visa issuance. Rules change frequently — this is general information, not immigration advice; verify current COE and visa requirements on official Japanese government portals and kobe-u.ac.jp before acting.',
        bullets: [
          'Read the exact Graduate School or Faculty Application Guidelines PDF on kobe-u.ac.jp/en/academics/admissions/',
          'Email prospective laboratory or seminar advisors with a concise research plan well before filing opens',
          'Confirm current national-university JPY examination, matriculation, and annual tuition schedules officially',
          'Complete COE and Student-visa steps through Kobe University and your responsible Japanese diplomatic mission',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Kobe University graduate schools offer full degrees taught in English?',
        answerEn:
          'Kobe lists English-medium Master’s and Doctoral programmes across International Cooperation Studies (GSICS), Law (GMAP), Economics (KIMAP), Business Administration (SESAMI), Science, Engineering, Agricultural Science, and Maritime Sciences — confirm active intakes on kobe-u.ac.jp/en/academics/.',
      },
      {
        questionEn: 'Do privately financed undergraduates at Kobe University need JASSO EJU scores?',
        answerEn:
          'Yes for standard Japanese-medium faculties: applicants submit faculty-designated EJU Japanese, Science/Japan-and-the-World, and Mathematics Course 1 or 2 scores and sit Kobe’s secondary exam and interview — verify exact faculty combinations on kobe-u.ac.jp.',
      },
      {
        questionEn: 'When is the Kenkyusei (non-degree Research Student) route used at Kobe University?',
        answerEn:
          'Overseas graduates — including MEXT Embassy nominees or self-funded applicants — frequently spend 6–12 months as a Kenkyusei under an agreed Kobe advisor while preparing for the regular Master’s or Doctoral entrance exam.',
      },
      {
        questionEn: 'How do MEXT Embassy Recommendation applicants request a Letter of Provisional Acceptance from Kobe?',
        answerEn:
          'Only after passing First Screening at a Japanese Embassy or Consulate do candidates submit their embassy passing certificate, research plan, and transcripts through Kobe University’s centralized provisional-acceptance procedure within the published summer window.',
      },
      {
        questionEn: 'How are tuition fees structured at Kobe University compared with private Japanese universities?',
        answerEn:
          'As a national university corporation, Kobe follows national-university JPY entrance and annual tuition schedules across standard faculties (plus post-enrolment tuition-waiver screening); check live JPY figures on kobe-u.ac.jp.',
      },
    ],
  },

  'lingnan-university-admission-guide': {
    descriptionEn:
      'Lingnan University (Tuen Mun, Hong Kong) non-JUPAS undergraduate admissions: residential liberal-arts model, Integrated Learning & Service-Learning core, IB/A-Level/Class 12 direct portal (ln.edu.hk), and HK ImmD student visas.',
    sections: [
      {
        headingEn: 'Tuen Mun residential campus & Hong Kong’s dedicated liberal-arts UGC university',
        bodyEn:
          'Located in Tuen Mun in the northwestern New Territories, **Lingnan University** (ln.edu.hk) serves as the designated liberal-arts university among Hong Kong SAR’s eight publicly funded (UGC) institutions. Rather than giant lecture halls, Lingnan centres undergraduate life around small seminar teaching, a Common Core curriculum, credit-bearing **Service-Learning**, the co-curricular **Integrated Learning Programme (ILP)**, extensive student hostel residence, and one-semester global exchange links.\n\nUndergraduate honours degrees span Arts, Business (AACSB-accredited Faculty of Business), Social Sciences, Interdisciplinary Studies, and School of Data Science / AI-integrated majors, taught in English at university level (aside from Chinese-language courses).',
        bullets: [
          'Public UGC-funded residential liberal-arts university in Tuen Mun, New Territories',
          'Faculties of Arts, Business, Social Sciences, Data Science, and Interdisciplinary Studies',
          'Signature Common Core, Service-Learning, Integrated Learning Programme (ILP) & hostel life',
        ],
      },
      {
        headingEn: 'Direct Non-JUPAS Overseas & International Qualifications channel on ln.edu.hk',
        bodyEn:
          'Applicants holding non-HKDSE qualifications — including the IB Diploma, GCE/International A-Levels, SAT/ACT with APs, Associate Degrees/Higher Diplomas, or recognised national board diplomas such as Indian CBSE, CISCE (ISC), and state Class 12 certificates — apply directly through Lingnan’s online **Non-JUPAS / Overseas Applicants** portal at **ln.edu.hk/admissions/ug/**.\n\nCentralized JUPAS applies solely to candidates presenting HKDSE results, so international school-leavers manage programme rankings, document uploads, and Early/Main Round deadlines directly inside Lingnan’s admission system.',
      },
      {
        headingEn: 'Accepted English-proficiency tests and school-leaving English clauses',
        bodyEn:
          'Because Lingnan delivers degree instruction in English, non-local applicants submit official **IELTS Academic** or **TOEFL iBT** scores, or satisfy Lingnan’s published English requirement via recognised secondary English qualifications (such as IB English, IGCSE/GCE O- or A-Level English, SAT Evidence-Based Reading and Writing, or specified Indian Class 12 board English marks listed on ln.edu.hk).\n\nMinimum score thresholds and accepted test variants are reviewed each academic year — verify the active table on ln.edu.hk/admissions/ug/ before registering for a language sitting.',
      },
      {
        headingEn: 'Online portal filing, programme preference order & admission interviews',
        bodyEn:
          'Inside Lingnan’s online undergraduate portal, candidates create an applicant profile, rank intended BA/BBA/BSocSc/BSc honours programmes, upload secondary transcripts, predicted or final board certificates, English scores, a personal statement, and referee details, and pay the HKD non-local application fee across Early, Main, or Late rounds.\n\nShortlisted candidates may be invited to online admission interviews assessing English discussion readiness and fit with Lingnan’s liberal-arts ethos — meeting baseline grade thresholds never promises an admission offer.',
        bullets: [
          'Submit directly via ln.edu.hk/admissions/ug/ (Early Round priority recommended for scholarships)',
          'Upload Grade 10–12 transcripts, predicted/final scores, English evidence, and personal statement',
          'Prepare for potential online faculty interviews before Conditional or Firm offers issue',
        ],
      },
      {
        headingEn: 'Non-local HKD tuition, Hostel fees & Non-Local Student Scholarships',
        bodyEn:
          'Lingnan sets separate annual HKD tuition and on-campus Tuen Mun hostel schedules for non-local undergraduates, revised each cohort on ln.edu.hk. High-achieving international entrants are automatically or competitively considered for **Lingnan Non-Local Student Scholarships** (spanning full scholarships covering tuition plus hostel/living stipends, full-tuition, and half-tuition tiers subject to CGPA renewal).\n\nNo external agent can promise a Lingnan seat or tuition waiver — verify current HKD fee and scholarship renewal terms exclusively on ln.edu.hk.',
      },
      {
        headingEn: 'Hong Kong Immigration Department (ImmD) Student Visa sponsorship',
        bodyEn:
          'Once a non-local applicant accepts a Lingnan offer and pays the acceptance deposit, Lingnan coordinates institutional sponsorship for a Hong Kong SAR **Student Visa / Entry Permit** with the Hong Kong Immigration Department (immd.gov.hk/eng/services/visas/study.html).\n\nRules change frequently — this is general information, not immigration advice; verify current ImmD financial-support proofs, e-Visa download steps, and arrival timelines on immd.gov.hk, studyinhongkong.edu.hk, and ln.edu.hk before booking travel.',
      },
    ],
    faqs: [
      {
        questionEn: 'What distinguishes Lingnan University from Hong Kong’s larger comprehensive universities?',
        answerEn:
          'Lingnan is Hong Kong’s public UGC-funded liberal-arts university in Tuen Mun, combining small seminar classes, residential hostel life, mandatory Service-Learning, and the Integrated Learning Programme across Arts, Business, Social Sciences, and Data Science.',
      },
      {
        questionEn: 'Do IB, A-Level, or Indian Class 12 students apply to Lingnan via JUPAS?',
        answerEn:
          'No — JUPAS is reserved for HKDSE candidates; overseas and international-qualification holders apply directly on Lingnan’s online non-JUPAS portal at ln.edu.hk/admissions/ug/.',
      },
      {
        questionEn: 'Where do I verify Lingnan University’s current IELTS, TOEFL, or Class 12 English minimums?',
        answerEn:
          'Check Lingnan’s Overseas & Mainland Applicants Holding International Qualifications page on ln.edu.hk/admissions/ug/, as accepted English tests and secondary-subject equivalents update by intake.',
      },
      {
        questionEn: 'Does Lingnan offer entrance scholarships and campus hostels to international undergraduates?',
        answerEn:
          'Lingnan’s Tuen Mun campus features extensive undergraduate hostel provision and merit-based Non-Local Student Scholarships (full, full-tuition, and half-tuition tiers, never promised in advance) — confirm current hostel allocation and award rules on ln.edu.hk.',
      },
    ],
  },

  'segi-university-admission-guide': {
    descriptionEn:
      'SEGi University & Colleges in Malaysia: Kota Damansara degree campus vs Sibu Medical Sub-Campus & 5 SEGi Colleges, UK/overseas 3+0 partner degrees, MQA MQR vs Provisional Accreditation checks, EMGS VALs, and NMC rules.',
    sections: [
      {
        headingEn: 'Distinguishing SEGi University (Kota Damansara) from the five SEGi Colleges',
        bodyEn:
          'Across Malaysian private higher education, **SEGi University & Colleges** (segi.edu.my) is not a single institution on one licence: it combines a full degree-granting private university (**SEGi University** in Kota Damansara, Selangor, plus its clinical **Sibu Medical Sub-Campus** in Sarawak) with five separately registered **SEGi Colleges** operating in Petaling Jaya, Kuala Lumpur, Subang Jaya, Penang, and Sarawak (Kuching).\n\nSEGi spans health sciences (MBBS, BDS Dentistry, BPharm, Optometry, Nursing, Biomedical Science), Engineering, Computing, Business, Education, Hospitality, and Creative Design — combining home-grown SEGi awards with collaborative foreign partner degrees regulated under the Malaysian Qualifications Agency (MQA).',
        bullets: [
          'Degree-granting university: SEGi University, Kota Damansara + Sibu clinical medical sub-campus',
          'Five SEGi Colleges: Kuala Lumpur, Subang Jaya, Penang, Petaling Jaya, and Sarawak (Kuching)',
          'Covers clinical health sciences (MBBS, Dentistry, Pharmacy, Optometry) alongside Engineering, IT & Business',
          'Delivers both SEGi-conferred degrees and UK/international collaborative 3+0 or dual awards',
        ],
      },
      {
        headingEn: 'Verifying exact campus registration on segi.edu.my/campuses/',
        bodyEn:
          'In Malaysia, MQA accreditation and Ministry of Higher Education international-student recruitment approvals attach to a **specific institution entity and campus address**, not to the umbrella group brand. A diploma or 3+0 UK business degree taught at SEGi College Subang Jaya or SEGi College Penang holds its own MQA code distinct from SEGi University Kota Damansara.\n\nBefore paying any application fee, confirm on **segi.edu.my/campuses/** which exact SEGi campus hosts your intake, whether that campus is licensed to enrol international students on an EMGS Student Pass for that course, and what qualification level (foundation, diploma, bachelor’s, MBA/PhD) is taught there.',
        bullets: [
          'SEGi University, Kota Damansara (Selangor) — main bachelor’s, master’s, doctoral & pre-clinical health campus',
          'SEGi Medical Sub-Campus, Sibu (Sarawak) — hospital clinical rotations for MBBS cohorts',
          'SEGi College Subang Jaya, SEGi College Kuala Lumpur, SEGi College Petaling Jaya (Klang Valley)',
          'SEGi College Penang and SEGi College Sarawak (Kuching)',
        ],
      },
      {
        headingEn: 'Home-grown SEGi degrees vs UK/overseas partner (3+0 / dual) certificates',
        bodyEn:
          'Alongside degrees awarded directly by SEGi University, several SEGi campuses run **franchised 3+0 or dual-award programmes** in partnership with overseas (notably UK) universities, where classes and assessments take place in Malaysia while the degree parchment is conferred — singly or jointly — by the overseas partner university.\n\nBecause civil-service boards, postgraduate schools, and foreign credential evaluators scrutinise both the **teaching location** and the **awarding senate**, verify in writing whether your chosen course awards a SEGi University parchment, a dual SEGi + partner-university award, or a standalone partner-university degree, and cross-check the partnership on the overseas university’s own official register.',
      },
      {
        headingEn: 'Academic entry, IELTS/MUET English rules & EMGS Visa Approval Letter (VAL) steps',
        bodyEn:
          'International applicants submit secondary/post-secondary transcripts, passport scans, and health declarations to SEGi’s International Student office, satisfying course-specific subject floors (strict Biology/Chemistry/Physics/Maths minimums for health and engineering) and English thresholds via IELTS Academic, TOEFL, PTE, or MUET.\n\nHolding an Offer Letter triggers the mandatory **Education Malaysia Global Services (EMGS, educationmalaysia.gov.my)** Student Pass pipeline: EMGS verifies documents, issues the **Visa Approval Letter (VAL)** for single-entry visa travel, and coordinates post-arrival medical screening before Immigration endorses the Malaysian Student Pass. Rules change frequently — this is general information, not immigration advice; verify current EMGS steps and fees on educationmalaysia.gov.my before acting.',
      },
      {
        headingEn: 'Two-register MQA check: Malaysian Qualifications Register (MQR) + Provisional portal',
        bodyEn:
          'Verify every Malaysian private programme yourself on **www2.mqa.gov.my/mqr/** (the Malaysian Qualifications Register for **Full Accreditation**) matching the exact campus name and course title.\n\nIf a newly launched SEGi or partner course does not yet appear in MQR, follow MQR’s link to MQA’s **Provisional Accreditation (PA)** list: under Malaysian law, new degrees operate legally under Provisional Accreditation until their inaugural cohort reaches final-year graduation audit for Full Accreditation. Never pay agents promising "instant visas" or unverified seats before confirming MQR/PA status and receiving an official SEGi offer letter.',
      },
      {
        headingEn: 'Mandatory NMC FMGL & NEET-UG check for Indian MBBS applicants considering Sibu/Kota Damansara',
        bodyEn:
          'Indian citizens considering SEGi University’s MBBS programme (pre-clinical study at Kota Damansara plus clinical training in Sarawak/Sibu) must satisfy **India’s National Medical Commission (nmc.org.in)** rules independently of Malaysian MQA/MMC approval: qualifying in **NTA NEET-UG** prior to admission is compulsory, and NMC’s Foreign Medical Graduate Licentiate (FMGL) Regulations 2021 govern minimum course months, mandatory 12-month same-institution internship, and host-country medical-practice licensing eligibility ahead of India’s **FMGE / NExT** screening.\n\nCheck Malaysian Medical Council rules for non-citizens regarding local housemanship/practice eligibility against NMC’s FMGL clauses directly on **nmc.org.in** before paying any fee — this is general regulatory orientation, not clinical or legal advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do SEGi University and the SEGi Colleges differ in Malaysia?',
        answerEn:
          'SEGi University (Kota Damansara, with its Sibu Medical Sub-Campus) is a degree-awarding private university, whereas SEGi Colleges in Subang Jaya, Kuala Lumpur, Penang, Petaling Jaya, and Kuching are separately registered college entities delivering diplomas, foundations, and partner degrees — check your exact campus on segi.edu.my/campuses/.',
      },
      {
        questionEn: 'Why should I check both MQR and MQA’s Provisional Accreditation list for a SEGi course?',
        answerEn:
          'Established fully accredited Malaysian courses sit on www2.mqa.gov.my/mqr/, while newer MoHE-approved courses hold Provisional Accreditation until their first cohort graduates — always match the exact SEGi campus entity and awarding body.',
      },
      {
        questionEn: 'Who awards the degree certificate on a SEGi 3+0 UK partner course?',
        answerEn:
          'Depending on the exact track, SEGi runs single home-grown SEGi degrees, dual awards, and 3+0 overseas partner degrees; confirm the exact awarding university on both segi.edu.my and the overseas partner university’s official partner list.',
      },
      {
        questionEn: 'How does the Malaysian Student Pass process work via EMGS after a SEGi offer?',
        answerEn:
          'International students apply through Education Malaysia Global Services (educationmalaysia.gov.my) to obtain a Visa Approval Letter (VAL) before travelling to Malaysia and completing post-arrival EMGS medical checks; verify current rules officially.',
      },
      {
        questionEn: 'What must Indian students check on nmc.org.in before applying for MBBS in Malaysia?',
        answerEn:
          'Indian citizens must hold a valid NEET-UG qualification and verify directly on nmc.org.in whether Malaysian MBBS clinical/housemanship licensing rules for non-Malaysian citizens satisfy every clause of NMC’s FMGL Regulations 2021.',
      },
    ],
  },

  'semiconductor-and-microelectronics-engineering-across-asia': {
    descriptionEn:
      'Semiconductor, VLSI/IC design, EDA, and clean-room nanofabrication degrees across Taiwan (NTU GIEE), South Korea (KAIST), Singapore (NUS), and Japan (UTokyo): graduate-institute entry and syllabus checks.',
    sections: [
      {
        headingEn: 'Separating computational VLSI / EDA design from clean-room wafer fabrication',
        bodyEn:
          'Microelectronics and semiconductor engineering split into two distinct laboratory cultures that share transistor physics but diverge in daily tooling. **IC / VLSI design and Electronic Design Automation (EDA)** focus on RTL/Verilog digital architecture, analog/RF mixed-signal circuits, timing closure, and algorithmic layout software.\n\n**Solid-state device physics and nanofabrication** operate inside ISO-classified clean rooms — lithography, plasma etching, thin-film deposition, III-V/wide-bandgap compound materials, and advanced packaging. Inspect a department’s lab roster before applying, because generic "microelectronics" titles often specialize heavily in only one half.',
      },
      {
        headingEn: 'Major East & Southeast Asian microelectronics university ecosystems',
        bodyEn:
          'University microelectronics clusters across East and Southeast Asia map closely to regional foundry, memory, fabless, and wafer-equipment research ecosystems across Taiwan, South Korea, Singapore, Japan, and mainland China.\n\nRather than relying on general university rankings, verify whether a target faculty maintains multi-project wafer (MPW) tape-out access for IC-design students or on-campus clean-room nanofabrication benches for device researchers.',
        bullets: [
          'Taiwan: dedicated graduate institutes and semiconductor colleges, including National Taiwan University’s Graduate Institute of Electronics Engineering (giee.ntu.edu.tw)',
          'South Korea: memory, SoC, and device engineering labs at institutions such as KAIST (kaist.ac.kr/en/)',
          'Singapore: integrated-circuit design and clean-room microfabrication tracks within NUS (nus.edu.sg) and NTU',
          'Japan: solid-state electronics, photonics, and VLSI laboratories at universities such as the University of Tokyo (u-tokyo.ac.jp/en/)',
        ],
      },
      {
        headingEn: 'Case study: NTU Taiwan’s Graduate Institute of Electronics Engineering (GIEE)',
        bodyEn:
          'National Taiwan University’s **Graduate Institute of Electronics Engineering** (giee.ntu.edu.tw/en/home/), established in 2001 inside NTU’s College of Electrical Engineering and Computer Science (eecs.ntu.edu.tw), illustrates how East Asian semiconductor training is structured in practice.\n\nNTU GIEE organises faculty labs across three explicit divisions — **Integrated Circuits and Systems (ICS)**, **Nanoelectronics (NE)**, and **Electronic Design Automation (EDA)** — admitting at **Master’s and PhD level** rather than running a standalone freshman department, while undergraduates build foundations inside Electrical Engineering or Computer Science first. Always confirm current division rules and English course lists on giee.ntu.edu.tw.',
      },
      {
        headingEn: 'Undergraduate EE/Physics foundations vs Master’s tape-outs & PhD clean-room tracks',
        bodyEn:
          'School-leavers normally enter a four-year **Electrical, Electronic, Computer Engineering, or Applied Physics** bachelor’s degree, adding CMOS circuits, electromagnetics, and solid-state physics in Years 3–4 before specializing.\n\nAt Master’s level (commonly two years in Taiwan, South Korea, and Japan; one to two years in Singapore), IC-design students complete industry EDA tool flows and chip simulations/tape-outs, whereas experimental device, EUV lithography, and novel-material fabrication labs frequently favour doctoral timelines due to multi-month wafer-processing cycles. Check IELTS/TOEFL, calculus/physics, and GRE expectations per university.',
      },
      {
        headingEn: 'Core technical modules and laboratory infrastructure to verify',
        bodyEn:
          'When comparing official course catalogues across Taipei, Hsinchu, Daejeon, Singapore, or Tokyo, look for concrete module and facility markers rather than marketing slogans:',
        bullets: [
          'Solid-state & quantum device physics (MOSFETs, FinFET/GAA nanosheets, SiC/GaN power devices)',
          'Digital VLSI (Verilog/SystemVerilog, synthesis, place-and-route) & Analog/RF mixed-signal IC design',
          'Electronic Design Automation (EDA) algorithms, physical verification, and formal/DFT chip testing',
          'Clean-room unit processes: photolithography, CVD/ALD thin films, dry etching, and 2.5D/3D packaging',
          'Documented student access to EDA commercial licences, MPW shuttle tape-outs, or university clean rooms',
        ],
      },
      {
        headingEn: 'Fabless design, foundry process, EDA software & equipment R&D pathways',
        bodyEn:
          'Graduates work across four distinct industry segments: **fabless IC design houses** (RTL, analog/RF, verification), **EDA software vendors** (compiler and physical-design algorithms), **semiconductor foundries & IDMs** (process integration, yield, lithography, packaging), and **wafer-fab equipment / materials suppliers**.\n\nNote that export-control compliance, clean-room security clearances, and host-country work visas vary by jurisdiction and nationality, and no university course promises industry placement or compensation — check official employer and government sources directly.',
      },
      {
        headingEn: 'Direct university application checks and student-visa precautions',
        bodyEn:
          'Verify on each department’s official admissions page whether supervisor pre-acceptance is required prior to filing, whether graduate seminars run fully in English or require Mandarin/Korean/Japanese lab fluency, and what annual tuition or RA/stipend support applies.\n\nStudent visas and post-study work permits are governed separately by each national immigration authority — this is general information, not immigration advice; verify current visa and compliance rules on official government portals before acting, and avoid paid intermediaries claiming assured lab seats.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do VLSI/IC design tracks differ from semiconductor fabrication tracks?',
        answerEn:
          'VLSI and EDA tracks centre on computational circuit architecture, Verilog/analog simulation, and layout software, whereas fabrication/nanoelectronics tracks centre on clean-room wafer processing, lithography, and solid-state materials — verify which labs dominate your target department.',
      },
      {
        questionEn: 'Can Physics or Materials Science graduates enter Asian semiconductor master’s institutes?',
        answerEn:
          'Device-physics, nanoelectronics, and packaging groups frequently consider Physics or Materials Science bachelor’s holders alongside Electrical Engineering graduates, whereas IC-design and EDA divisions expect strong circuit and programming coursework — check prerequisites on pages such as giee.ntu.edu.tw.',
      },
      {
        questionEn: 'Why do many East Asian universities place semiconductor engineering in a Graduate Institute?',
        answerEn:
          'Because chip tape-outs and clean-room fabrication build on three years of undergraduate circuits, electromagnetics, and quantum/solid-state physics, universities such as NTU Taiwan house specialized semiconductor divisions inside Master’s/PhD graduate institutes fed by broader EE bachelor’s degrees.',
      },
      {
        questionEn: 'Do fabless chip-design roles require a PhD as often as device-fabrication research?',
        answerEn:
          'Many RTL, verification, and analog IC-design engineers enter industry with a specialized Master’s (or strong EE Bachelor’s), whereas novel transistor-physics and lithography research groups more frequently recruit PhDs — check employers in your target country directly.',
      },
    ],
  },

  'seoul-national-university-admission-guide': {
    descriptionEn:
      'Seoul National University (SNU) Gwanak/Yeongeon/Pyeongchang admissions (en.snu.ac.kr): International Admissions I & II nationality rules, TOPIK vs English-taught graduate majors, SPF/GSFS scholarships, and D-2 visas.',
    sections: [
      {
        headingEn: 'Gwanak main campus, Yeongeon medical hub & SNU’s dedicated international tracks',
        bodyEn:
          'Headquartered at **Gwanak Campus** in southern Seoul — alongside **Yeongeon Medical Campus** in Jongno-gu (Medicine, Dentistry, Nursing) and **Pyeongchang Campus** (Green Bio Science) — **Seoul National University (SNU, en.snu.ac.kr)** is South Korea’s comprehensive national research university chartered as a National University Corporation.\n\nNon-Korean applicants apply outside Korea’s domestic CSAT (Suneung) channel through SNU’s dedicated Spring (March) and Fall (September) international admissions booklets published at **en.snu.ac.kr/admission**.',
        bullets: [
          'Gwanak main campus (Seoul), Yeongeon clinical campus (Jongno-gu), and Pyeongchang bio campus',
          'Dedicated Spring (March) and Fall (September) International Admissions I & II tracks',
          'Holistic document-driven screening; confirm active department quotas per intake PDF on en.snu.ac.kr',
        ],
      },
      {
        headingEn: 'Undergraduate International Admissions I vs II on en.snu.ac.kr',
        bodyEn:
          'SNU divides international freshman and transfer eligibility into two statutory categories in its Undergraduate Admissions Guide (en.snu.ac.kr/admission/undergraduate/application): **International Admissions I** requires **both the applicant and both parents to hold non-Korean citizenship** (with strict dual-citizenship/renunciation cut-off rules), whereas **International Admissions II** serves applicants (regardless of nationality) who completed their **entire elementary, junior-high, and senior-high schooling (12 years) outside Korea**.\n\nSelectors evaluate secondary transcripts, school profiles, standardized/national leaving credentials, personal statements/study plans, counsellor/teacher recommendations, language proofs, and — for Fine Arts, Music, Veterinary Medicine, or Medicine — mandatory practical portfolios or Korean interviews.',
        bullets: [
          'International Admissions I: applicant + both parents hold foreign citizenship under SNU cut-off rules',
          'International Admissions II: entire 12-year elementary-to-high-school curriculum completed abroad',
          'Holistic dossier evaluation (transcripts, study plan, references, optional SAT/ACT/AP/IB/A-Level context, plus arts/clinical practicals)',
        ],
      },
      {
        headingEn: 'Master’s, Combined Master’s–Doctoral & Doctoral admissions by SNU college',
        bodyEn:
          'At postgraduate level (en.snu.ac.kr/admission/graduate/application), international candidates apply to a specific SNU department or professional school — such as Engineering, Natural Sciences, Graduate School of International Studies (GSIS), Graduate School of Data Science, Business (SNU MBA / MS), or Public Administration.\n\nWhile many graduate courses lecture in Korean or mix Korean and English seminars, designated divisions (such as GSIS and selected STEM/global tracks) operate wholly in English; STEM lab applicants routinely contact prospective SNU faculty advisors before filing their Study & Research Plan and two academic recommendations.',
        bullets: [
          'Master’s, Doctoral, and Combined Master’s–Doctoral tracks across Gwanak, Yeongeon & Pyeongchang',
          'Verify whether your target department runs all-English coursework (e.g. GSIS) or bilingual Korean-English seminars',
          'Prior faculty-lab correspondence strongly informs STEM graduate research fit',
        ],
      },
      {
        headingEn: 'TOPIK, TOEFL iBT, IELTS Academic & TEPS proficiency documentation',
        bodyEn:
          'SNU’s admissions booklets allow international applicants to submit **either Korean proficiency** (TOPIK — commonly Level 3+ to apply, with many departments expecting Level 4+ or SNU Language Education Institute Level 4+ for Korean coursework) **or English proficiency** (TOEFL iBT, IELTS Academic, or TEPS), **except** where a specific college or clinical/humanities department mandates high Korean fluency or a specific English score.\n\nAlways read the "Required Notes by College/Department" annex inside the live PDF on en.snu.ac.kr/admission before assuming an English-only dossier suffices for a Korean-taught undergraduate major.',
        bullets: [
          'Accepted tests typically span TOPIK / SNU LEI Korean levels or TOEFL iBT / IELTS Academic / TEPS',
          'Several undergraduate and clinical majors enforce strict Korean-fluency minimums in the department notes',
          'Check two-year test-score validity windows in the active SNU Admissions Guide',
        ],
      },
      {
        headingEn: 'Apostille / consular verification, online upload windows & March/September timelines',
        bodyEn:
          'SNU opens online filing roughly seven to eight months ahead of each intake (summer filing for March Spring entry; winter/spring filing for September Fall entry). Initial screening uses PDF uploads on SNU’s portal, while provisionally admitted candidates must courier **Hague Apostilled or Korean-Embassy-legalised** original diplomas, transcripts, and parent-child nationality/birth records by the strict deadline or forfeit admission.\n\nDocuments issued outside Korean or English require certified notarised translations — check exact apostille formatting rules on en.snu.ac.kr/admission.',
        bullets: [
          'Online portal submission several months ahead of March (Spring) or September (Fall) matriculation',
          'Preliminary admits must deliver Hague Apostilled or Korean-consular-verified hard-copy diplomas & family-citizenship proofs',
          'Notarised English or Korean translations mandatory for documents in other languages',
        ],
      },
      {
        headingEn: 'National-corporation KRW tuition, Glo-Harmony / GSFS / SPF fellowships & D-2 visas',
        bodyEn:
          'Because SNU is a national university corporation, its KRW undergraduate and graduate tuition schedules sit below many private Seoul universities, and admitted international students can compete for **Glo-Harmony**, **Graduate Scholarship for Excellent Foreign Students (GSFS)**, **SNU President Fellowship (SPF)** (for developing-country university faculty), Silk-Road Humanities fellowships, and Korea’s **GKS** scheme — none promised in advance, so avoid paid scholarship brokers.\n\nEnrolled international degree students obtain SNU’s Certificate of Admission to apply for a **D-2 student visa**. Rules change frequently — this is general information, not immigration advice; verify current D-2 financial-proof and Korean immigration rules on official government websites and en.snu.ac.kr before acting.',
        bullets: [
          'Compare college-by-college KRW national-university tuition tables on en.snu.ac.kr',
          'Check SNU internal fellowships (GSFS, Glo-Harmony, SPF, lecture/research assistantships) alongside NIIED GKS',
          'Verify D-2 student-visa bank-statement and consular requirements on official Republic of Korea portals',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I complete an entire undergraduate degree in English at Seoul National University?',
        answerEn:
          'While graduate divisions such as SNU GSIS and selected STEM tracks offer complete English-medium paths, most SNU undergraduate majors lecture largely in Korean alongside selected English-taught courses — verify course-by-course English credit availability on en.snu.ac.kr before applying without Korean proficiency.',
      },
      {
        questionEn: 'How do International Admissions I and International Admissions II differ at SNU?',
        answerEn:
          'International Admissions I requires both the applicant and both parents to hold foreign (non-Korean) citizenship, whereas International Admissions II requires completing the entire 12-year elementary-through-secondary curriculum outside Korea — confirm exact nationality cut-off dates in the active SNU guide.',
      },
      {
        questionEn: 'When must Hague Apostilled or Embassy-legalised originals reach SNU?',
        answerEn:
          'SNU screens initial applications via uploaded scans, then requires Preliminary Admitted Candidates to submit Apostilled or Korean-consular-verified original transcripts, diplomas, and citizenship/family certificates within a tight post-announcement window.',
      },
      {
        questionEn: 'When do SNU applications open for the March (Spring) and September (Fall) semesters?',
        answerEn:
          'Spring (March) applications typically open in July of the preceding year, and Fall (September) applications typically open around January–March — confirm exact annual dates on en.snu.ac.kr/admission.',
      },
      {
        questionEn: 'Which scholarships specifically support international graduate students at SNU?',
        answerEn:
          'Alongside Korea’s GKS award, SNU administers the Graduate Scholarship for Excellent Foreign Students (GSFS), Glo-Harmony Scholarship, Silk-Road Scholarship, SNU President Fellowship (SPF), and lab assistantships — verify current eligibility on en.snu.ac.kr.',
      },
    ],
  },

  'studying-animation-film-and-game-art-across-asia': {
    descriptionEn:
      'Studying 2D/3D animation, cinema production, and game art across Asia (Geidai Tokyo, NTU ADM & LASALLE Singapore, Hong Kong, Korea & Taiwan): English vs local-language studios, showreels, and portfolio briefs.',
    sections: [
      {
        headingEn: 'University media schools vs specialist art & conservatory institutes across Asia',
        bodyEn:
          'Moving-image and interactive-media degrees across East and Southeast Asia span two institutional traditions: conservatory-style fine-arts academies (such as Tokyo University of the Arts’ Graduate School of Film and New Media in Yokohama, fm.geidai.ac.jp/en/animation/, or Singapore’s LASALLE College of the Arts within the University of the Arts Singapore, lasalle.edu.sg) and comprehensive university schools of design and digital media (such as NTU Singapore’s School of Art, Design and Media, ntu.edu.sg/adm, or Hong Kong creative-media faculties).\n\nThis guide maps studio structure, language filters, and showreel screening without ranking schools or quoting shifting tuition figures — verify current fees and intakes directly on each institution’s official domain.',
      },
      {
        headingEn: 'Filtering English-medium studio instruction vs Japanese/Korean/Mandarin critiques',
        bodyEn:
          'Studio critiques, screenplay workshops, and film-set crew calls demand immediate spoken fluency. Full English-medium bachelor’s and honours tracks in animation, film, and game art are concentrated in **Singapore** (for example NTU ADM’s BFA tracks and LASALLE’s BA (Hons) Animation Art / Film / Puttnam School) and **Hong Kong**, plus designated international colleges in Malaysia, Thailand, and the Philippines.\n\nAcross **Japan, South Korea, mainland China, and Taiwan**, undergraduate animation and cinema production departments commonly critique in Japanese (JLPT N1/N2), Korean (TOPIK), or Mandarin (HSK/TOCFL), though selected postgraduate labs (or bilateral international tracks) offer English-friendly supervision — check studio critique language on each official programme page.',
        bullets: [
          'Singapore & Hong Kong: widest selection of 100% English-medium BFA / BA (Hons) animation, cinema & game-art studios',
          'Japan, South Korea, Taiwan & China: predominantly local-language studio critiques at bachelor’s level; check specific English/graduate tracks',
          'Verify whether film-crew production modules require local-language fluency even in bilingual departments',
        ],
      },
      {
        headingEn: 'Authorship / auteur studio craft vs 3D VFX & real-time game-engine pipelines',
        bodyEn:
          'Curricula split noticeably between **independent artistic authorship** (frame-by-frame 2D/stop-motion animation, experimental cinema, storyboard narrative, life drawing, as emphasised in conservatory schools like Geidai Animation) and **collaborative digital production pipelines** (Maya/Blender 3D character rigging, Houdini VFX, Unreal/Unity real-time game environments, look-dev lighting, compositing, and sound design).\n\nRead year-by-year studio module descriptions, render-farm/motion-capture lab listings, and final graduation-film rules so your portfolio aligns with the department’s actual creative tradition.',
      },
      {
        headingEn: 'Life-drawing notebooks, animatics, pitch treatments & showreel rules',
        bodyEn:
          'Admissions committees across Asian film, animation, and game-art schools rarely admit on secondary grades alone: applicants submit structured **creative portfolios or MP4 showreels** — commonly requesting observational figure/environment sketches, sequential storyboards or character turnarounds, process sketchbooks showing iteration from rough concept to final frame, or short film treatments — often paired with a live portfolio interview or timed creative task.\n\nBecause schools enforce strict rules on AI-generated imagery bans, collaborator role credits on group reels, runtime caps (often 2–5 minutes), and file sizes, follow the exact current-year portfolio brief on pages such as ntu.edu.sg/adm and lasalle.edu.sg.',
      },
      {
        headingEn: 'Evaluating studio facilities, festival showcases & realistic industry entry',
        bodyEn:
          'Compare shortlisted schools on concrete production infrastructure — soundstages, Foley/mixing suites, stop-motion rostrum rigs, motion-capture stages, render farms, and graduate film screenings — alongside credit-bearing studio internships.\n\nGame studios, VFX houses, and animation production companies hire on the strength of your graduation reel and software/drawing craft rather than degree titles alone, and post-study work visas follow national immigration criteria; reject any agent claiming assured studio jobs or visas.',
      },
    ],
    faqs: [
      {
        questionEn: 'Where in Asia are undergraduate animation, film, and game-art degrees taught fully in English?',
        answerEn:
          'Full English-medium studio degrees are widely offered in Singapore (such as NTU School of Art, Design and Media at ntu.edu.sg/adm and LASALLE College of the Arts at lasalle.edu.sg) and Hong Kong, alongside selected international tracks elsewhere — verify critique language on every course page.',
      },
      {
        questionEn: 'What distinguishes a portfolio from a showreel in animation and film admissions?',
        answerEn:
          'A portfolio compiles static and process works (observational drawings, character sheets, environment concepts, storyboards), whereas a showreel is a short edited video compiling timed animation tests, 3D turnarounds, or directed film excerpts with your exact crew role credited — check each school’s exact brief.',
      },
      {
        questionEn: 'Which English proficiency exams do Singapore and Hong Kong creative-arts schools accept?',
        answerEn:
          'Institutions commonly accept IELTS Academic or TOEFL iBT (and, where explicitly listed on the official admissions page, PTE Academic or Duolingo English Test) — confirm exact minimum bands on the school’s live entry page.',
      },
      {
        questionEn: 'Where do I verify studio fees, equipment levies, and tuition grants?',
        answerEn:
          'Check each institution’s official fee schedule (including whether Singapore’s MOE Tuition Grant applies to eligible intakes at autonomous universities/arts institutions) because non-local studio tuition updates annually.',
      },
      {
        questionEn: 'Can an Asian film or game-art college promise studio placement after graduation?',
        answerEn:
          'No. Creative-media hiring is reel-driven and competitive, and post-graduation work authorization depends on official immigration rules in each country — treat any paid job or visa assurance as a red flag.',
      },
    ],
  },

  'studying-engineering-across-asia-degree-structures-and-routes': {
    descriptionEn:
      'Undergraduate B.Eng/B.S. and M.Eng/M.S. engineering structures across East & Southeast Asia: 4-year credit models, English vs local-language tracks, Washington Accord signatories (IEA), and official portals.',
    sections: [
      {
        headingEn: 'Comparing engineering degree architectures across East & Southeast Asia',
        bodyEn:
          'Rather than ranking institutions, this guide maps how accredited engineering degrees operate structurally across Japan (studyinjapan.go.jp), South Korea (studyinkorea.go.kr), Singapore, Hong Kong, Taiwan, Malaysia (educationmalaysia.gov.my), and mainland China — from credit structures and laboratory capstones to professional engineering recognition under the International Engineering Alliance.\n\nBecause tuition schedules, scholarship quotas, and subject cut-offs shift every intake, verify every numerical requirement directly on each university’s official admissions portal.',
      },
      {
        headingEn: 'Four-year B.Eng / B.S. honours structures vs coursework and thesis Master’s',
        bodyEn:
          'Across almost all East and Southeast Asian systems, the primary professional engineering qualification is a **four-year honours Bachelor of Engineering (B.Eng) or Bachelor of Science in Engineering** combining Year 1–2 calculus, linear algebra, differential equations, mechanics, and programming with Year 3–4 branch laboratories, industrial attachment, and an individual or team final-year design capstone (with some Malaysian/UK-linked pathways running three-year B.Eng vs four-year Washington-Accord-aligned B.Eng Honours).\n\nAt postgraduate level, distinguish **one-to-two-year taught/coursework M.Sc./M.Eng degrees** (common in Singapore and Hong Kong) from **two-year thesis-mandatory laboratory Master’s** (standard in Japan, South Korea, Taiwan, and China).',
        bullets: [
          'Four-year B.Eng / B.S. Engineering model dominant across Singapore, HK, Japan, Korea, Taiwan, China & Malaysia (check 3-yr vs 4-yr honours rules)',
          'One-to-two-year coursework Master’s vs two-year research-lab thesis Master’s',
          'Check industrial-internship (co-op/attachment) and final-year capstone credit rules per university',
        ],
      },
      {
        headingEn: 'All-English engineering faculties vs Japanese/Korean/Mandarin tracks',
        bodyEn:
          'Public universities in **Singapore and Hong Kong**, plus private and public English-medium faculties in **Malaysia**, deliver the entire undergraduate and postgraduate engineering curriculum in English.\n\nIn **Japan, South Korea, Taiwan, and mainland China**, standard domestic undergraduate engineering faculties teach in Japanese, Korean, or Mandarin, while parallel **English-medium international engineering programmes** operate for specific branches (and expand substantially at Master’s and PhD level) — verify whether every required graduation lab and elective in your chosen branch runs in English.',
      },
      {
        headingEn: 'Mathematics & Physics entry gates, EJU/CSCA tests & graduate lab matching',
        bodyEn:
          'Undergraduate engineering selectors scrutinise higher-level secondary **Mathematics and Physics** (plus Chemistry for chemical, materials, or bioengineering) across IB HL, GCE A-Levels, SAT/AP, or national Class 12 boards, supplemented in Japanese-medium Japan by JASSO’s **EJU** Science & Course-2 Mathematics papers, or in China by applicable CSCA/university technical interviews, plus **IELTS Academic or TOEFL iBT** for English tracks.\n\nResearch-oriented Asian engineering Master’s and PhD tracks weight undergraduate transcripts, statement of research purpose, optional GRE Quantitative scores, and **pre-application faculty-lab alignment**.',
      },
      {
        headingEn: 'Professional mobility: checking Washington Accord signatory boards on IEA',
        bodyEn:
          'If you plan to seek Chartered / Professional Engineer licensure or skilled-engineering credential assessment abroad after graduation, check whether the **specific programme** (not merely the university) is accredited by a full signatory of the **Washington Accord** maintained by the **International Engineering Alliance** (internationalengineeringalliance.org/accords/washington-accord) — signatories across Asia include JABEE (Japan), ABEEK (South Korea), EAB-IES (Singapore), HKIE (Hong Kong), IEET (Chinese Taipei), BEM (Malaysia), and CAST/CEEAA (China).\n\nNote that inside a signatory jurisdiction, individual new or English-track degrees may or may not hold active professional accreditation — verify programme-level accreditation lists on the national board’s register before enrolling.',
      },
      {
        headingEn: 'Applying via official national & campus portals without paid intermediaries',
        bodyEn:
          'Use national government portals — **studyinjapan.go.jp** (JASSO), **studyinkorea.go.kr** (NIIED), **educationmalaysia.gov.my** (EMGS), and Hong Kong/Singapore university portals — to cross-check direct online application windows, scholarship deadlines, and student-pass timelines.\n\nNo private agent can promise an engineering admission offer, tuition grant, or student visa. Rules change frequently — this is general information, not immigration advice; verify current visa and work-attachment rules on official government sources before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Where in Asia can I complete a full four-year B.Eng degree entirely in English?',
        answerEn:
          'Singapore, Hong Kong, and Malaysia teach broad engineering portfolios wholly in English, while Japan, South Korea, Taiwan, and China offer branch-specific English-medium undergraduate engineering tracks alongside much wider English-taught Master’s/PhD labs — confirm your exact branch on the university site.',
      },
      {
        questionEn: 'Why does a 3-year vs 4-year engineering degree distinction matter in parts of Asia?',
        answerEn:
          'Several professional engineering boards and Washington Accord frameworks align substantial equivalence to four-year honours engineering curricula (or specified integrated master’s paths); verify exact duration and professional accreditation on your course page.',
      },
      {
        questionEn: 'How do I check if an Asian engineering degree falls under the Washington Accord?',
        answerEn:
          'First confirm the economy’s signatory board on internationalengineeringalliance.org/accords/washington-accord (e.g. JABEE, ABEEK, EAB, HKIE, IEET, BEM, CAST), then search that board’s accredited-programme directory for your exact degree title and graduation cohort.',
      },
      {
        questionEn: 'Do English-taught engineering programmes in Japan or Korea still use entrance exams?',
        answerEn:
          'English-medium tracks commonly screen secondary Math/Physics grades, standardized scores (IB/A-Level/SAT/AP/Class 12), IELTS/TOEFL, essays, and online technical interviews rather than Japanese-medium EJU papers — check each faculty’s live admissions PDF.',
      },
      {
        questionEn: 'Do I need an education agent to apply to Asian engineering universities?',
        answerEn:
          'Public and research universities across Singapore, Hong Kong, Japan, South Korea, Taiwan, and China accept direct online applications on their official portals; avoid anyone charging fees for "assured" seats.',
      },
    ],
  },

  'studying-engineering-in-japan': {
    descriptionEn:
      'Engineering degrees in Japan: 4-year Kohgakubu vs 2-year Master’s & 3-year PhD, Institute of Science Tokyo IGP & UTokyo PEAK/IME English tracks, JASSO EJU Course-2 Maths + Physics/Chemistry, Kenkyusei labs, and MEXT.',
    sections: [
      {
        headingEn: 'Japanese Engineering Faculties (Kohgakubu) and Graduate Schools of Engineering',
        bodyEn:
          'Japanese national and private research universities structure engineering across a **four-year Bachelor of Engineering** (culminating in Year-4 assignment to a professor’s kenkyushitsu research laboratory for a graduation thesis), a **two-year Master’s degree (Shushi)**, and a **three-year Doctoral degree (Hakushi)** covering mechanical, electrical/electronic, robotics/mechatronics, civil, chemical, materials, aerospace, and information engineering.\n\nWhile standard domestic undergraduate engineering departments teach in Japanese, English-medium pathways expand dramatically at graduate level — verify branch-level language availability per intake.',
        bullets: [
          'Undergraduate: 4-year B.Eng with mandatory Year-4 laboratory (kenkyushitsu) thesis',
          'Graduate: 2-year research Master’s followed by 3-year Doctoral engineering degrees',
          'English-taught seats are broad at Master’s/PhD level and selective/branch-specific at Bachelor’s level',
        ],
      },
      {
        headingEn: 'Locating English-taught engineering: Institute of Science Tokyo IGP, UTokyo & national peers',
        bodyEn:
          'At Master’s and Doctoral level, all-English engineering routes are well established: for example, **Institute of Science Tokyo** (formed in October 2024 via the merger of Tokyo Institute of Technology and Tokyo Medical and Dental University) runs **International Graduate Programs (IGP)** in Science and Engineering (admissions.isct.ac.jp/en/013/graduate/programs/science-and-engineering), and the **University of Tokyo** plus former Imperial/national research universities run English-medium graduate engineering tracks.\n\nAt **undergraduate** level, full English-taught engineering tracks exist at a focused group of national and private universities (check UTokyo’s English undergraduate portal at u-tokyo.ac.jp/en/prospective-students/undergraduate_english.html and JASSO’s directory on studyinjapan.go.jp) — confirm whether your specific discipline (mechanical vs electrical vs civil) is open in English for October or April entry.',
        bullets: [
          'Graduate engineering: structured International Graduate Programs (e.g. Institute of Science Tokyo IGP) across major national universities',
          'Undergraduate engineering: selective October/April English-medium G30-legacy tracks — verify exact engineering majors offered',
          'Cross-check JASSO’s official studyinjapan.go.jp English-programme search against each university’s live engineering page',
        ],
      },
      {
        headingEn: 'Undergraduate JASSO EJU (Course-2 Maths + Physics/Chemistry) vs Graduate lab-supervisor entry',
        bodyEn:
          'Japanese-medium undergraduate engineering faculties normally require JASSO’s **EJU** (jasso.go.jp/en/ryugaku/eju/) — specifically **Mathematics Course 2** (advanced calculus/vectors) plus two **Science subjects (almost always Physics + Chemistry)**, which can be sat in English or Japanese — alongside Japanese-language scores and the university’s on-campus secondary mathematics/physics exam and interview; English-medium undergraduate tracks typically substitute IB/A-Level/SAT/AP/national STEM transcripts plus IELTS/TOEFL and online technical interviews.\n\nGraduate engineering admission revolves around the **laboratory-supervisor (shido kyoin) model**: candidates identify a professor’s lab, secure informal email consent on a concise Research Plan where required, and submit transcripts, IELTS/TOEFL/TOEIC (and GRE where requested) under IGP or regular entrance schedules.',
        bullets: [
          'Japanese-medium UG engineering: EJU Mathematics Course 2 + Physics & Chemistry + campus secondary exam',
          'English-medium UG engineering: holistic STEM transcript/exam dossier + IELTS/TOEFL + technical interview',
          'Graduate engineering: lab-supervisor research fit + Research Proposal + TOEFL/IELTS/TOEIC (check GRE per school)',
        ],
      },
      {
        headingEn: 'Technical English in the lab vs JLPT Japanese for factory internships & shukatsu',
        bodyEn:
          'Inside an accredited English-medium Japanese engineering programme, lectures, laboratory meetings, CAD/simulation assignments, and Master’s/Doctoral thesis defences run in English, admitted on TOEFL iBT, IELTS Academic, or TOEIC rules without requiring JLPT at entry.\n\nHowever, manufacturing-plant internships, municipal life, and Japan’s campus engineering recruitment cycle (shukatsu, where R&D recruiters interview Master’s Year-1/Year-2 students early) reward conversational and technical Japanese (commonly JLPT N3–N2+), which universities support via free campus Japanese classes.',
      },
      {
        headingEn: 'National vs private JPY engineering tuition, MEXT IGP tracks & JASSO stipends',
        bodyEn:
          'National university corporations charge standardized JPY examination, admission, and annual tuition fees across engineering and humanities alike (plus post-enrolment half/full tuition-exemption screening), whereas private Japanese engineering faculties set higher laboratory-adjusted JPY tuition schedules — check exact current-year tables on each university’s official website.\n\nMajor engineering funding channels include **MEXT Embassy Recommendation**, **MEXT University Recommendation** (often integrated into IGP-A style priority graduate calls), **JASSO Monbukagakusho Honors**, and graduate RA/TA stipends — verify rules on studyinjapan.go.jp and never pay intermediaries claiming assured seats or MEXT awards.',
        bullets: [
          'National university corporations charge uniform JPY annual tuition; private engineering faculties charge higher lab schedules',
          'Check MEXT University Recommendation deadlines (often autumn/winter for the following September/October IGP intake)',
          'Reject any third party charging fees for "assured" Japanese lab acceptance or scholarships',
        ],
      },
      {
        headingEn: 'R&D engineering careers in Japan, shukatsu timing & Engineer visa status',
        bodyEn:
          'In Japanese robotics, automotive, semiconductor-equipment, chemical, and electronics firms, the **two-year Master’s degree** is a widespread entry credential for corporate R&D engineering tracks, supported by university career centres and professor-industry networks.\n\nGraduating international engineers transitioning to employment apply under Japan’s Immigration Services Agency statuses (such as **Engineer / Specialist in Humanities / International Services** or Designated Activities job-hunting). Rules change frequently — this is general information, not immigration advice; verify current work-status and visa rules on official Japanese government portals before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is English-taught engineering in Japan easier to find at Master’s level than Bachelor’s level?',
        answerEn:
          'Substantially yes: major national universities (including Institute of Science Tokyo and former Imperial universities) run broad all-English International Graduate Programs across engineering labs, whereas English-taught B.Eng tracks exist at a smaller set of universities and branches — verify on studyinjapan.go.jp.',
      },
      {
        questionEn: 'Which EJU subjects do undergraduate engineering faculties in Japan usually specify?',
        answerEn:
          'Japanese-medium engineering faculties typically specify EJU Mathematics Course 2 plus Physics and Chemistry (alongside Japanese as a Foreign Language), whereas English-medium undergraduate tracks often use school STEM records, IB/A-Level/SAT/AP, and interviews instead — confirm per faculty PDF.',
      },
      {
        questionEn: 'Why must graduate engineering applicants email a Japanese professor before applying?',
        answerEn:
          'Graduate engineering students in Japan belong directly to a supervising professor’s research lab (kenkyushitsu), and many International Graduate Programs require informal advisor consent on your Research Plan prior to formal portal submission.',
      },
      {
        questionEn: 'Do English-medium engineering students in Japan need JLPT to graduate?',
        answerEn:
          'Genuinely English-medium engineering degrees award credits and examine theses in English without requiring JLPT for graduation, though building JLPT N3–N2 proficiency expands R&D internships and shukatsu job options in Japan.',
      },
      {
        questionEn: 'Where do I verify national vs private engineering tuition and MEXT IGP deadlines?',
        answerEn:
          'Consult each university’s official English admissions site (for example admissions.isct.ac.jp or u-tokyo.ac.jp) alongside JASSO/MEXT’s official portal at studyinjapan.go.jp.',
      },
    ],
  },

  'wuhan-university-admission-for-international-students': {
    descriptionEn:
      'Wuhan University (WHU) Luojiashan / East Lake international admissions (admission.whu.edu.cn): LIESMARS Geomatics/Remote Sensing, Hydraulic Engineering & Law, HSK vs IELTS/TOEFL, CSCA checks, CSC Type B, X1 visas & NMC rules.',
    sections: [
      {
        headingEn: 'Luojiashan Hill campus beside East Lake & WHU’s School of International Education',
        bodyEn:
          'Set across wooded Luojiashan Hill along East Lake in Wuchang District, Wuhan (Hubei Province), **Wuhan University (WHU, en.whu.edu.cn)** is a comprehensive Double First-Class public research university directly under China’s Ministry of Education. Centralised admission review, dormitory registration, and scholarship administration for foreign passport holders sit within WHU’s **School of International Education (SIE)** at **admission.whu.edu.cn**.\n\nDownload the current academic year’s Bachelor’s, Master’s, Doctoral, and Chinese Language brochures on admission.whu.edu.cn before preparing documents.',
      },
      {
        headingEn: 'Geodesy/Remote Sensing (LIESMARS), Water Conservancy, International Law & English majors',
        bodyEn:
          'Globally, Wuhan University is particularly known for **photogrammetry, remote sensing, GNSS satellite navigation, and GIS** (School of Geodesy and Geomatics, School of Remote Sensing and Information Engineering, and LIESMARS state key lab), **water resources & hydropower engineering**, **international law** (China Institute of Boundary and Ocean Studies / Law School), information management, economics, biology, and Wuhan University School of Medicine.\n\nWhile most undergraduate departments teach in Mandarin Chinese, WHU publishes designated **English-medium** bachelor’s, master’s, and doctoral tracks (including geospatial/remote-sensing, software engineering, international business, economics, and STEM research programmes) — verify active teaching language per major on admission.whu.edu.cn.',
      },
      {
        headingEn: 'Foreign-passport eligibility, CSCA undergraduate tests & HSK vs IELTS/TOEFL',
        bodyEn:
          'Applicants must hold valid non-Chinese citizenship (meeting Ministry of Education Document No. 12 citizenship/residence history rules where applicable), clean health/conduct certificates, and secondary or university diplomas.\n\nChinese-taught programmes require official **HSK** certificates (commonly HSK 4–5 at entry depending on science vs humanities, with higher graduation HSK bands), while English-taught programmes require **TOEFL iBT** or **IELTS Academic** unless educated entirely in English; incoming undergraduate cohorts should also check current **CSCA** academic-test requirements alongside WHU’s academic interview on admission.whu.edu.cn.',
      },
      {
        headingEn: 'Direct portal filing on admission.whu.edu.cn & supervisor pre-acceptance letters',
        bodyEn:
          'All self-financed and scholarship files are submitted directly on **admission.whu.edu.cn** (no commercial agency is needed): upload notarised diplomas and full transcripts, passport pages, HSK or IELTS/TOEFL reports, a structured study or research proposal formatted to the active WHU admission guide, two associate-professor/professor recommendation letters (Master’s/PhD), the **Foreigner Physical Examination Form**, a valid **Non-Criminal Record Certificate**, and proof of financial support.\n\nMaster’s and PhD applicants who secure a signed **Pre-Acceptance Letter** from a WHU faculty supervisor strengthen departmental review; shortlisted candidates complete online video interviews before formal Admission Notices issue.',
      },
      {
        headingEn: 'RMB tuition bands, CSC Type B (Wuhan University) & WHU freshman fellowships',
        bodyEn:
          'WHU publishes annual RMB tuition and campus-hostel tariffs stratified across humanities, science/engineering, and clinical/arts categories on admission.whu.edu.cn.\n\nInternational graduate applicants compete for the **Chinese Government Scholarship — High-Level Postgraduate Program (CSC Type B)** via both studyinchina.csc.edu.cn (using WHU’s agency number) and admission.whu.edu.cn during winter/early-spring windows, alongside **Chinese Government Scholarship Type A** bilateral routes and WHU merit awards — verify exact annual closing dates officially.',
      },
      {
        headingEn: 'JW201/JW202 forms, X1 Residence Permit conversion & NMC clinical-medicine checks',
        bodyEn:
          'Admitted degree students (>180 days) use WHU’s Admission Notice and electronic **JW201/JW202 Visa Application Form** to obtain a **China X1 student visa**, which must be converted into a **Foreigner Residence Permit** with Wuhan Public Security Exit-Entry Administration within **30 days of entering China** (short courses up to 180 days use X2). Rules change frequently — this is general information, not immigration advice; verify consular requirements officially before travel.\n\nIndian nationals considering clinical medicine (MBBS) at WHU must first qualify in **NEET-UG** and independently verify MOE English-medium clinical status, Chinese medical-licensing/HSK rules, and full compliance with India’s **NMC FMGL Regulations 2021** and FMGE/NExT screening on **nmc.org.in** prior to applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why is Wuhan University internationally prominent in geospatial science and hydraulics?',
        answerEn:
          'WHU houses specialized faculties and state key laboratories (including LIESMARS, Geodesy & Geomatics, Remote Sensing, and Water Resources & Hydropower Engineering) alongside International Law, Information Management, and Medicine — check English vs Chinese tracks on admission.whu.edu.cn.',
      },
      {
        questionEn: 'Do applicants file on both the CSC portal and admission.whu.edu.cn for CSC Type B?',
        answerEn:
          'Typically yes — CSC High-Level Postgraduate (Type B) candidates submit both on China Scholarship Council’s system (using Wuhan University’s agency code) and on WHU’s portal at admission.whu.edu.cn within WHU’s winter deadline; confirm the current year’s exact instructions.',
      },
      {
        questionEn: 'Is HSK required at entry for an English-taught Master’s or Bachelor’s degree at WHU?',
        answerEn:
          'English-taught tracks evaluate IELTS Academic or TOEFL iBT at admission rather than HSK, while integrating compulsory Chinese-language coursework and graduation Chinese benchmarks per WHU’s curriculum rules on admission.whu.edu.cn.',
      },
      {
        questionEn: 'What India-side regulatory checks apply before enrolling in MBBS at Wuhan University?',
        answerEn:
          'Indian citizens must hold a qualifying NEET-UG score before admission and verify directly on nmc.org.in how China’s MOE-listed English-taught MBBS curriculum, internship, and host-country licensing rules align with NMC FMGL Regulations 2021 and FMGE/NExT.',
      },
    ],
  },
};
