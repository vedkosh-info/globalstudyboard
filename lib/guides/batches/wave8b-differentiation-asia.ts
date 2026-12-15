import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 8B Batch 2 (2026-12-06) — Institution-, statutory-portal-, and field-specific
 * differentiation for 15 East & Southeast Asia guides resolving all same-region
 * full-body Jaccard overlap pairs in the 0.43–0.45 band.
 *
 * Strictly preserves every verified fact, `sources[]`, `lastVerified`, exact
 * section counts, `#anchor` IDs, and `audience` tags (`contentUpdated: '2026-12-06'`).
 */
export const WAVE8B_ASIA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  'asia-pacific-university-apu-admission-guide': {
    descriptionEn:
      'Asia Pacific University of Technology & Innovation (APU, apu.edu.my) in Kuala Lumpur: APIIT-rooted computing/cyber/AI degrees, foundation/diploma articulation, UK partner dual award, MQA check, and EMGS Student Pass.',
    sections: [
      {
        headingEn: 'Technology-Park Focus & APIIT Heritage in Kuala Lumpur',
        bodyEn:
          'Asia Pacific University of Technology & Innovation (APU, apu.edu.my) is a private Malaysian technology-specialist university in Kuala Lumpur that evolved from the Asia Pacific Institute of Information Technology (APIIT). Unlike comprehensive public research universities, APU concentrates its campus ecosystem around applied software, cybersecurity, data engineering, digital design, and technology management.\n\nTuition schedules, intake months, and subject prerequisites are updated periodically by the university — verify active figures directly on apu.edu.my before submitting an application.',
      },
      {
        headingEn: 'Computing, Cyber, AI & Technology-Management Specialisms',
        bodyEn:
          'Within APU’s course catalogue (apu.edu.my/our-courses), honours degrees branch into focused technical specialisms after foundational computing modules, alongside parallel schools in engineering, accounting, business, and industrial/media design. Confirm which specialisms open for your chosen intake:',
        bullets: [
          'Computer Science & Intelligent Systems',
          'Software Engineering & Enterprise Application Development',
          'Cyber Security, Digital Forensics & Network Defence',
          'Data Analytics & Artificial Intelligence',
          'Information Technology (Cloud, IoT & Business Information Systems)',
          'Business Management, Accounting & Engineering programmes',
        ],
      },
      {
        headingEn: 'Foundation, Diploma Progression & Direct Honours Entry',
        bodyEn:
          'Applicants completing Class 12, IGCSE/O-Levels, or equivalent secondary schooling select their entry point according to credential level: IGCSE/O-Level holders and certain Year-12 streams enter an APU Foundation or Diploma route, recognised diploma graduates articulate into Year 2 of matching bachelor’s degrees, and A-Level / IB / qualifying Year-12 holders enter Year 1 honours directly.\n\nVerify your country-specific grade conversion and subject prerequisites (such as mathematics for computing and engineering) on apu.edu.my.',
      },
      {
        headingEn: 'Optional APU–UK Partner Dual-Award Structure',
        bodyEn:
          'A signature option across participating APU undergraduate and postgraduate programmes is its UK dual-award scheme, allowing enrolled students who satisfy scheme conditions to graduate with two separate degree scrolls and transcripts — one conferred by APU in Malaysia and one by APU’s designated UK partner university.\n\nBecause partner-university agreements, eligible degree streams, opt-in fees, and academic moderation rules can change, confirm current dual-award terms directly on apu.edu.my rather than relying on third-party summaries.',
      },
      {
        headingEn: 'Course-Specific English Proficiency Benchmarks',
        bodyEn:
          'Instruction across APU is delivered in English. Non-native English speakers whose prior schooling does not qualify for an institutional waiver submit recognised scores such as IELTS Academic, TOEFL, or PTE Academic (or other tests listed per faculty).\n\nMinimum band thresholds differ between foundation, diploma, computing honours, and postgraduate master’s programmes — check your exact course listing on apu.edu.my before booking a test sitting.',
      },
      {
        headingEn: 'Direct Portal Application & EMGS e-VAL Student Pass Workflow',
        bodyEn:
          'International applicants submit academic transcripts, school-leaving certificates, passport biodata pages, and English scores directly through APU’s online admissions portal, reviewing official tuition, accommodation, and merit-rebate schedules on apu.edu.my.\n\nOnce an offer is accepted, APU’s international office lodges your Malaysian Student Pass application via Education Malaysia Global Services (EMGS, educationmalaysia.gov.my) for electronic Visa Approval Letter (e-VAL) issuance prior to travel. Rules change frequently — this is general information, not immigration advice; verify Student Pass and health-screening steps on educationmalaysia.gov.my.',
      },
      {
        headingEn: 'MQA Register Verification & Direct-Channel Safeguards',
        bodyEn:
          'Every accredited Malaysian private higher-education qualification is recorded by the Malaysian Qualifications Agency (MQA, mqa.gov.my); check both MQA accreditation and any engineering or accounting professional-body recognition before enrolling.\n\nCandidates can apply directly to APU without paying third-party intermediaries. No agent can guarantee admission, UK dual-award eligibility, scholarships, or EMGS visa approval — remit fees solely through official apu.edu.my channels.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which academic fields anchor Asia Pacific University (APU) in Kuala Lumpur?',
        answerEn:
          'Growing out of APIIT, APU specialises in Computer Science, Software Engineering, Cyber Security, Data Science/AI, and Information Technology alongside engineering, business, accounting, and design; verify current specialisms on apu.edu.my/our-courses.',
      },
      {
        questionEn: 'How does APU’s UK dual-award scheme operate?',
        answerEn:
          'Participating APU degrees allow eligible students to receive both an APU degree certificate and a degree certificate from APU’s UK partner university; check eligible courses, opt-in rules, and fees directly on apu.edu.my.',
      },
      {
        questionEn: 'When do international applicants take a Foundation or Diploma before an APU bachelor’s?',
        answerEn:
          'Entry depends on prior schooling — O-Level/IGCSE and select Class 12 profiles start in Foundation or Diploma, recognised diploma holders may articulate into Year 2, and qualifying A-Level/IB/Class 12 applicants enter Year 1 directly per apu.edu.my.',
      },
      {
        questionEn: 'Which English tests are accepted for APU computing and engineering programmes?',
        answerEn:
          'APU commonly accepts IELTS, TOEFL, and PTE Academic (among tests listed per course), with required scores varying across foundation, bachelor’s, and master’s levels on apu.edu.my.',
      },
      {
        questionEn: 'Is an education agent mandatory to apply to APU or obtain an EMGS Student Pass?',
        answerEn:
          'No — applicants submit directly on apu.edu.my, and APU coordinates EMGS Student Pass processing (educationmalaysia.gov.my) after offer acceptance; disregard anyone charging for guaranteed admission or visas.',
      },
    ],
  },

  'central-south-university-admission-for-international-students': {
    descriptionEn:
      'Central South University (CSU, intl.csu.edu.cn) in Changsha, Hunan: metallurgy/mining/powder-metallurgy schools vs Xiangya medical institutions, split admissions desks, 2026/2027 CSCA bachelor exam, and NMC/NEET rules.',
    sections: [
      {
        headingEn: 'Dual Institutional Identity in Changsha: Non-Ferrous Metallurgy & Xiangya Medicine',
        bodyEn:
          'Located in Changsha, capital of Hunan province in south-central China, Central South University (CSU) combines two distinct academic pillars under one national research university. On the engineering side sit CSU’s School of Materials Science and Engineering, Powder Metallurgy Research Institute, School of Metallurgy and Environment, School of Minerals Processing and Bioengineering, and School of Resources and Safety Engineering — one of China’s deepest mineral-to-materials clusters.\n\nAlongside that industrial-engineering core sits CSU’s historic Xiangya medical wing, encompassing affiliated Xiangya teaching hospitals and nursing/medical faculties. Always verify active international degree catalogues, fees, and deadlines on intl.csu.edu.cn/Admission.htm.',
      },
      {
        headingEn: 'Separate Medical vs Non-Medical Desks at CSU’s School of International Education',
        bodyEn:
          'CSU’s School of International Education (intl.csu.edu.cn) routes enquiries through two separate administrative desks — publishing distinct contact lines for medical/Xiangya programmes versus non-medical engineering, science, and humanities degrees.\n\nBefore emailing transcripts or eligibility questions, confirm whether your intended major belongs to the Xiangya medical cluster or the general engineering/sciences division so your inquiry reaches the responsible admissions officer immediately.',
        bullets: [
          'Centralised portal hosted by CSU’s School of International Education (intl.csu.edu.cn/Admission.htm)',
          'Separate administrative phone and enquiry channels for Xiangya medical vs non-medical faculties',
          'Match your inquiry to the correct desk from day one to avoid misrouted correspondence',
        ],
      },
      {
        headingEn: 'Mandatory Dual Checks for Clinical Medicine / MBBS & India-Side NMC Rules',
        bodyEn:
          'Prospective medical applicants — especially Indian citizens and OCIs — must verify two independent regulatory layers rather than relying on third-party recruitment brochures.\n\nFirst, check intl.csu.edu.cn directly for the current intake year to see whether CSU opens clinical medicine to international undergraduates at all and in what teaching medium (Chinese vs English). Second, Indian citizens/OCIs intending to practise in India must comply with statutory Indian rules: qualifying NEET-UG (neet.nta.nic.in) prior to admission, satisfying National Medical Commission foreign-medical-graduate regulations on course duration, clinical training, medium, and local licensing (nmc.org.in), and passing the FMGE / NExT screening test (natboard.edu.in).\n\nRules change frequently — this is general educational information, not medical, legal, or immigration advice, and no agent can guarantee NMC recognition or licensure.',
      },
      {
        headingEn: 'Online SIE Submission & Mandatory 2026/2027 CSCA Pre-Application Test',
        bodyEn:
          'Degree candidates submit passport copies, notarised transcripts/diplomas, study or research plans, postgraduate recommendation letters, physical-examination forms, and language certificates via CSU’s School of International Education portal.\n\nStarting from the 2026/2027 academic cycle, official Chinese government notices require international bachelor’s degree applicants to sit the China Scholastic Competency Assessment (CSCA, csca.cn) — coordinated by the China Scholarship Council with Chinese university specialists — prior to submitting undergraduate applications. CSCA assesses Humanities or STEM Chinese alongside Mathematics, Physics, and Chemistry (the three science/maths papers are offered in Chinese or English per university rules); verify CSU’s required CSCA subject combination and sitting dates on csca.cn and intl.csu.edu.cn.',
        bullets: [
          'Submit degree applications online through CSU’s School of International Education (intl.csu.edu.cn)',
          'Undergraduate intake from 2026/2027: complete required CSCA subjects at csca.cn before applying',
          'Upload notarised transcripts, study/research proposal, references, passport, and language scores',
        ],
      },
      {
        headingEn: 'HSK / English Thresholds, CSC Funding & CSU Institutional Awards',
        bodyEn:
          'Chinese-medium degrees at CSU require HSK certification at the band set by the admitting school, whereas English-taught tracks require IELTS, TOEFL, or approved English-proficiency proof verified per programme on intl.csu.edu.cn.\n\nEligible international applicants compete for Chinese Government Scholarships via the China Scholarship Council’s Study in China platform (campuschina.org) as well as CSU university scholarships published by the School of International Education. Stipend tiers and tuition coverage shift annually — verify current calls exclusively on campuschina.org and intl.csu.edu.cn.',
      },
      {
        headingEn: 'Tuition Verification, Chinese X1/X2 Visa Steps & Anti-Scam Precautions',
        bodyEn:
          'Confirm annual tuition, Changsha dormitory rates, insurance rules, and intake deadlines directly on intl.csu.edu.cn. Admitted students use CSU’s official admission notice and visa form to apply for a Chinese student visa through a Chinese embassy, consulate, or visa centre; this is general information, not immigration advice — verify visa documentation on official Chinese diplomatic websites.\n\nNever pay intermediaries promising guaranteed admission, CSC awards, or NMC-compliant medical seats, and watch out for commercial lookalike domains mimicking campuschina.org.',
      },
    ],
    faqs: [
      {
        questionEn: 'What checks apply before considering MBBS/clinical medicine at Central South University for practice in India?',
        answerEn:
          'First verify on intl.csu.edu.cn whether CSU admits international students to clinical medicine in your intake year and in which language; second verify NEET-UG eligibility (neet.nta.nic.in), NMC foreign-medical-graduate rules (nmc.org.in), and FMGE/NExT screening rules (natboard.edu.in). No party can guarantee India-side registration.',
      },
      {
        questionEn: 'Which engineering and medical clusters distinguish Central South University in Changsha?',
        answerEn:
          'CSU pairs nationally prominent schools in Materials Science, Powder Metallurgy, Metallurgy & Environment, Minerals Processing, and Resources Engineering with its Xiangya medical schools and teaching hospitals; check open majors on intl.csu.edu.cn.',
      },
      {
        questionEn: 'Why does CSU publish two separate international admissions contact lines?',
        answerEn:
          'CSU’s School of International Education divides enquiries between medical (Xiangya) programmes and non-medical engineering/science/humanities programmes, so contacting the matching desk prevents delays.',
      },
      {
        questionEn: 'Is the CSCA exam required for undergraduate applicants to Central South University?',
        answerEn:
          'Under official Chinese notices effective from the 2026/2027 academic year, international bachelor’s applicants must take the China Scholastic Competency Assessment (csca.cn) before applying; confirm CSU’s subject and test-language rules on csca.cn and intl.csu.edu.cn.',
      },
      {
        questionEn: 'Where do international applicants verify legitimate CSC and CSU scholarships?',
        answerEn:
          'Use only the official China Scholarship Council portal (campuschina.org) and CSU’s School of International Education pages (intl.csu.edu.cn), avoiding commercial sites that imitate CSC branding or promise guaranteed awards.',
      },
    ],
  },

  'chiba-university-admission-guide': {
    descriptionEn:
      'Chiba University (chiba-u.ac.jp) in Greater Tokyo: Horticulture, Design, Engineering and Medicine faculties, non-degree J-PAC partner exchange vs full-degree routes, EJU Japanese undergraduate entry, and graduate research students.',
    sections: [
      {
        headingEn: 'Greater-Tokyo National Campus & Distinctive Faculty Breadth',
        bodyEn:
          'Chiba University (chiba-u.ac.jp/e/admission/) is a comprehensive Japanese national university in Chiba Prefecture bordering Tokyo Bay, giving students commuter rail links into central Tokyo alongside multi-campus national research facilities.\n\nIts academic structure spans distinctive national faculties — including Japan’s dedicated national Faculty of Horticulture (Matsudo campus), Design/Engineering, Science, Informatics, Law/Politics/Economics, Letters, Education, Nursing, Pharmaceutical Sciences, and Medicine. Verify current English and Japanese degree offerings directly on chiba-u.ac.jp before selecting an application track.',
      },
      {
        headingEn: 'Separating Non-Degree J-PAC Exchange From Full-Degree English Study',
        bodyEn:
          'Prospective international students frequently encounter the Japan Program at Chiba (J-PAC, cie.chiba-u.ac.jp/en/programs/index.html) administered by Chiba’s Center for International Education. J-PAC is strictly a short-term, non-degree exchange framework open to students nominated by overseas partner universities holding an inter-university exchange agreement with Chiba.\n\nApplicants seeking a bachelor’s, master’s, or doctoral degree from Chiba University cannot enter via J-PAC; instead, inspect Chiba’s regular faculty and graduate-school admission guidelines on chiba-u.ac.jp/e/admission/ to see which degree tracks accept English-medium applications in the current academic year.',
        bullets: [
          'J-PAC (cie.chiba-u.ac.jp): non-degree exchange exclusively for nominated students from Chiba partner universities',
          'Full-degree English tracks vary by graduate school and faculty — check chiba-u.ac.jp/e/admission/ each cycle',
          'Teaching medium (English vs Japanese) dictates whether TOEFL/IELTS or EJU/JLPT scores are required',
        ],
      },
      {
        headingEn: 'Japanese-Medium Bachelor’s Entry: JASSO EJU + Faculty Secondary Screening',
        bodyEn:
          'Most four-year (and six-year clinical/pharmaceutical) undergraduate faculties at Chiba University teach in Japanese. International bachelor’s candidates typically sit the Examination for Japanese University Admission for International Students (EJU, jasso.go.jp/en/ryugaku/eju/index.html) in the faculty’s designated Japanese, Mathematics, and Science/Japan-and-the-World subjects, followed by Chiba’s own written/interview screening.\n\nRequired EJU sitting windows, subject combinations, and external TOEFL/TOEIC score submissions differ by faculty — read the official Special Selection for International Students guideline on chiba-u.ac.jp/e/admission/ well ahead of EJU registration.',
      },
      {
        headingEn: 'Graduate School Entrance Exams & Non-Degree Research Student Pathway',
        bodyEn:
          'Master’s and doctoral admissions at Chiba University are administered individually by each Graduate School (such as Horticultural Science, Science and Engineering, Global and Transdisciplinary Studies, Humanities, or Medical and Pharmaceutical Sciences), including selected English-supervisable laboratories.\n\nConsistent with Japanese national-university practice, many overseas graduates first obtain a professor’s provisional consent to enrol as a non-degree International Research Student (Kenkyusei) while preparing on campus for the formal graduate entrance examination. Confirm supervisor-contact protocols and exam dates on the relevant graduate school’s webpage.',
      },
      {
        headingEn: 'National-University Fees, MEXT/JASSO Scholarships & COE Visa Steps',
        bodyEn:
          'As a national university corporation, Chiba sets standardised screening, matriculation, and annual tuition fees alongside tuition-waiver and MEXT/JASSO scholarship nomination windows (studyinjapan.go.jp/en/). Match your language test (TOEFL/IELTS vs EJU/JLPT) strictly to the target faculty’s current guideline.\n\nAdmitted international students coordinate Certificate of Eligibility (COE) issuance with Chiba University before applying for a Japanese Student visa at an embassy or consulate. Rules change frequently — this is general information, not immigration advice; verify visa procedures with official Japanese immigration and diplomatic sources.',
        bullets: [
          'Verify national-university screening/tuition fees and MEXT/JASSO windows on chiba-u.ac.jp and studyinjapan.go.jp',
          'Submit the exact EJU/JLPT or TOEFL/IELTS credentials listed in your faculty’s current guideline',
          'Confirm COE and Japanese Student residence-status rules on official government websites',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can independent degree-seeking students apply through Chiba’s J-PAC programme?',
        answerEn:
          'No. J-PAC (cie.chiba-u.ac.jp/en/programs/index.html) is a non-degree exchange programme restricted to students nominated by partner institutions; degree-seeking applicants apply via Chiba’s undergraduate or graduate admission tracks on chiba-u.ac.jp/e/admission/.',
      },
      {
        questionEn: 'Are full degree programmes taught in English at Chiba University?',
        answerEn:
          'Selected graduate laboratories and specific degree tracks offer English-medium supervision or coursework while most undergraduate faculties teach in Japanese; verify the active English-taught list for your intake year on chiba-u.ac.jp/e/admission/.',
      },
      {
        questionEn: 'Which applicants to Chiba University must take the JASSO EJU?',
        answerEn:
          'International applicants targeting Chiba’s Japanese-medium undergraduate faculties normally submit designated EJU subjects (jasso.go.jp/en/ryugaku/eju/index.html) alongside Chiba’s secondary exam/interview, whereas graduate and English-track routes publish separate rules.',
      },
      {
        questionEn: 'What applies if an international student considers Chiba University’s School of Medicine?',
        answerEn:
          'Chiba’s School of Medicine sets stringent Japanese-proficiency and entrance-exam rules on chiba-u.ac.jp; separately, Indian citizens/OCIs intending to practise in India must verify NEET-UG (neet.nta.nic.in), NMC foreign-medical regulations (nmc.org.in), and FMGE/NExT screening rules (natboard.edu.in), with zero recognition guarantees.',
      },
      {
        questionEn: 'Where are Chiba University’s official faculty syllabi and admission booklets posted?',
        answerEn:
          'Authoritative application guidelines, EJU subject matrices, and fee schedules are published on chiba-u.ac.jp/e/admission/ and individual graduate-school websites.',
      },
    ],
  },

  'dalian-university-of-technology-admission-for-international-students': {
    descriptionEn:
      'Dalian University of Technology (DUT, sie.dlut.edu.cn) on Liaoning’s Bohai/Yellow Sea coast: Linggong Road engineering campus, SIE degree & language routes, postgraduate English majors, 2026/2027 CSCA bachelor exam, and CSC awards.',
    sections: [
      {
        headingEn: 'Coastal Engineering Profile at Ganjingzi District, Dalian',
        bodyEn:
          'Dalian University of Technology (DUT, en.dlut.edu.cn/Admission_Studies.htm) is a national science-and-engineering research university headquartered on Linggong Road in Ganjingzi District, Dalian — a major maritime port on Liaoning’s southern peninsula with a milder coastal climate than inland northeast China.\n\nDUT’s academic identity centres on Chemical Engineering, Mechanical, Civil/Coastal, Naval, Computing, Mathematical Sciences, and Management, with dozens of national first-class undergraduate majors. Prospective students seeking a coastal engineering university outside Beijing or Shanghai should verify current degree catalogues, tuition, and intake dates on sie.dlut.edu.cn/English.htm.',
        bullets: [
          'Core strengths in Chemical Engineering, applied sciences, computing, mechanical/coastal engineering, and management',
          'Main campus on Linggong Road, Ganjingzi District, Dalian, Liaoning Province',
          'Maritime peninsula setting offering a coastal alternative to China’s tier-one megacities',
        ],
      },
      {
        headingEn: 'Degree, Exchange & Chinese-Language Tracks Under DUT’s SIE',
        bodyEn:
          'International admissions, scholarship nominations, dormitory onboarding, and student services at DUT are consolidated inside its School of International Education (SIE, sie.dlut.edu.cn/English.htm).\n\nAlongside full bachelor’s, master’s, and PhD degrees, SIE runs semester/year Chinese-language training, inter-university exchange placements, and short thematic study camps — allowing undecided students to build Mandarin fluency in Dalian before committing to a multi-year technical degree.',
        bullets: [
          'Single-window School of International Education (sie.dlut.edu.cn/English.htm) for admissions and campus support',
          'Full bachelor’s, master’s, and doctoral degrees plus Chinese-language courses, exchanges, and short camps',
          'Non-degree language semesters help prospective engineering students test campus fit and build HSK readiness',
        ],
      },
      {
        headingEn: 'Language Split: Postgraduate English Tracks vs Chinese-Medium Bachelor’s',
        bodyEn:
          'While DUT enrolls international candidates across bachelor’s, master’s, and doctoral tiers, its English-medium degree catalogue concentrates heavily at master’s and PhD level, whereas most undergraduate engineering and science majors are delivered in Mandarin.\n\nHigh-school leavers who do not yet hold HSK proficiency should inspect DUT’s current-year SIE catalogue early to see whether their exact undergraduate branch offers an English track or requires a preparatory Chinese-language year first.',
      },
      {
        headingEn: 'Pre-Application CSCA Requirement for 2026/2027 Bachelor’s Candidates',
        bodyEn:
          'Under official Chinese government notices taking effect from the 2026/2027 academic year, international applicants for bachelor’s degree programmes in China must sit the China Scholastic Competency Assessment (CSCA, csca.cn) — developed by the China Scholarship Council with university faculty panels — prior to filing their university application.\n\nCSCA offers Humanities or STEM Chinese alongside Mathematics, Physics, and Chemistry (with the maths and science papers available in Chinese or English per university specification). Engineering applicants targeting DUT should verify exact required CSCA papers, test language, and sitting dates on csca.cn and sie.dlut.edu.cn, while master’s/PhD applicants confirm graduate-level rules separately.',
        bullets: [
          'Effective 2026/2027: bachelor’s applicants sit the CSCA exam before applying (register on csca.cn)',
          'Papers span Chinese (Humanities or STEM stream) plus Mathematics, Physics, and Chemistry',
          'Maths, Physics, and Chemistry run in Chinese or English — verify DUT’s required combination on sie.dlut.edu.cn',
        ],
      },
      {
        headingEn: 'Online SIE Portal Submission & HSK / IELTS / TOEFL Rules',
        bodyEn:
          'Chinese-medium majors at DUT specify minimum HSK bands by faculty, while English-medium postgraduate (and any English undergraduate) tracks require IELTS, TOEFL, or qualifying prior English-medium documentation strictly as defined in DUT’s current brochure.\n\nApplicants register on the SIE online portal (sie.dlut.edu.cn/English.htm), upload notarised diplomas and transcripts, study or supervisor-aligned research proposals, two academic references for graduate study, passport biodata, and language scores, and remit the published application fee within the intake window.',
        bullets: [
          'File applications directly on DUT’s SIE online portal (sie.dlut.edu.cn/English.htm)',
          'Prepare passport, notarised transcripts/certificates, graduate research plan, references, and HSK or IELTS/TOEFL proof',
          'Confirm exact score minimums, application fee, and intake deadlines on official DUT pages',
        ],
      },
      {
        headingEn: 'CSC & DUT Scholarships, Student Visa & Direct-Channel Safety',
        bodyEn:
          'International applicants may compete for Chinese Government Scholarships via campuschina.org and for DUT institutional scholarships published on sie.dlut.edu.cn/English.htm; verify annual tuition waivers, stipends, and deadlines exclusively on those two portals.\n\nFollowing admission, students apply for a Chinese student visa at a Chinese embassy or consulate using DUT’s official admission documents. Rules change frequently — this is general information, not immigration advice; verify current visa requirements on official Chinese diplomatic sites, and reject any paid agent claiming “guaranteed” CSC scholarships or seats.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which engineering disciplines anchor Dalian University of Technology?',
        answerEn:
          'Headquartered in Ganjingzi District, Dalian, DUT is a national engineering-and-technology university known for Chemical Engineering, mechanical/coastal/civil disciplines, computing, applied sciences, and management; check open international majors on sie.dlut.edu.cn/English.htm.',
      },
      {
        questionEn: 'Must 2026/2027 undergraduate applicants to DUT complete the CSCA exam first?',
        answerEn:
          'Yes — official Chinese notices state that from the 2026/2027 academic year, bachelor’s degree applicants to Chinese universities must sit the China Scholastic Competency Assessment (csca.cn) before applying; confirm DUT’s required STEM/language papers on csca.cn and sie.dlut.edu.cn.',
      },
      {
        questionEn: 'Are English-taught majors at DUT mainly undergraduate or postgraduate?',
        answerEn:
          'English-taught degree options at DUT sit primarily at master’s and doctoral level, while most bachelor’s majors are taught in Chinese (requiring HSK or a preparatory language year); check the current year’s SIE catalogue on sie.dlut.edu.cn/English.htm.',
      },
      {
        questionEn: 'How does Dalian’s location shape student life at DUT?',
        answerEn:
          'Dalian is a coastal port city on Liaoning’s southern peninsula, experiencing milder winters than inland northeast China and different living costs from Beijing or Shanghai; compare official dormitory fees and programme language on sie.dlut.edu.cn.',
      },
      {
        questionEn: 'Where do international students apply for CSC and DUT university scholarships?',
        answerEn:
          'Apply only via the official China Scholarship Council portal (campuschina.org) and DUT’s School of International Education (sie.dlut.edu.cn/English.htm); ignore commercial lookalike sites or paid scholarship guarantees.',
      },
    ],
  },

  'inti-international-university-admission-guide': {
    descriptionEn:
      'INTI International University & Colleges (newinti.edu.my) in Putra Nilai, Subang, Penang & Sabah: Malaysian degrees vs American University Program (AUP) US/Canada credit transfer, MQA check, and EMGS e-VAL.',
    sections: [
      {
        headingEn: 'Putra Nilai Main University Campus & Regional INTI Colleges',
        bodyEn:
          'INTI International University & Colleges (newinti.edu.my) operates Malaysia’s main residential university campus in Putra Nilai, Negeri Sembilan (south of Kuala Lumpur and near KLIA), alongside urban INTI International Colleges in Subang, Penang, and Sabah.\n\nProgrammes span business, computing, engineering, biotechnology/health sciences, mass communication, art/design, and hospitality, alongside international credit-transfer tracks. Because specific degrees and transfer arrangements are tied to designated campuses, verify campus delivery, fees, and intake dates on newinti.edu.my before applying.',
      },
      {
        headingEn: 'Full Malaysian Honours vs the American University Program (AUP) Transfer Track',
        bodyEn:
          'Applicants choose between completing an entire Malaysian-conferred bachelor’s (often preceded by an INTI Foundation or Diploma) and starting an international credit-transfer pathway such as INTI’s long-running American University Program (newinti.edu.my/academic-programmes/american-university-program/), where students complete initial general-education and major credits in Malaysia before transferring to partner universities in the United States or Canada.\n\nEach track differs in credit-articulation rules, partner-university GPA thresholds, campus location, and total overseas vs Malaysian tuition — inspect the official AUP and degree pages on newinti.edu.my carefully.',
      },
      {
        headingEn: 'Secondary Qualifications & English Proficiency Benchmarks',
        bodyEn:
          'Entry criteria depend on programme tier (Foundation, Diploma, Honours Degree, AUP, or Postgraduate) and secondary board — covering SPM/O-Levels, A-Levels, STPM, IB, Class 12, or recognised diplomas as published on newinti.edu.my.\n\nWhere prior schooling was not conducted in qualifying English-medium frameworks, international applicants submit IELTS, TOEFL, or equivalent English scores meeting the exact band set for that programme on newinti.edu.my.',
        bullets: [
          'Entry tiers cover Foundation, Diploma, full Malaysian Bachelor’s/Master’s, and AUP US/Canada transfer',
          'Subject prerequisites and minimum grades vary by qualification board and degree stream',
          'Confirm required IELTS/TOEFL or equivalent English scores on newinti.edu.my prior to applying',
        ],
      },
      {
        headingEn: 'Step-by-Step International Application & Pre-Arrival Document Pack',
        bodyEn:
          'Following INTI’s international application workflow (newinti.edu.my/international-students/how-to-apply/), candidates submit certified academic transcripts and completion certificates, English-proficiency results, passport biodata/validity pages, health declaration forms, passport photographs, and the published initial application/processing fee.\n\nEligible candidates receive an official INTI Offer Letter, after which INTI initiates student-pass processing. Apply via official INTI admissions channels; no private recruiter can promise admission, credit transfer, or visa issuance.',
      },
      {
        headingEn: 'EMGS e-VAL Student Pass Processing & Health Screening',
        bodyEn:
          'Once you accept your INTI offer, INTI submits your Student Pass application through Education Malaysia Global Services (EMGS, educationmalaysia.gov.my), covering pre-arrival documentation, electronic Visa Approval Letter (e-VAL) issuance, single-entry visa coordination where applicable, and mandatory post-arrival clinic medical screening in Malaysia.\n\nRules change frequently — this is general information, not immigration advice; verify current passport-validity minimums, EMGS fees, and processing timelines directly on educationmalaysia.gov.my and with INTI’s international office.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which INTI campuses host international students across Malaysia?',
        answerEn:
          'INTI International University sits in Putra Nilai, Negeri Sembilan, while INTI International Colleges operate in Subang, Penang, and Sabah; check newinti.edu.my to confirm which campus delivers your specific programme.',
      },
      {
        questionEn: 'How does INTI’s American University Program (AUP) credit transfer work?',
        answerEn:
          'Under INTI’s American University Program (newinti.edu.my/academic-programmes/american-university-program/), students complete initial US-curriculum credits in Malaysia and apply to transfer credits into partner universities in the US or Canada; verify active partner articulation lists officially.',
      },
      {
        questionEn: 'How do I check Malaysian accreditation for an INTI programme?',
        answerEn:
          'Verify each individual campus-and-programme code on the Malaysian Qualifications Agency’s Malaysian Qualifications Register (MQR) before enrolling rather than assuming uniform accreditation across campuses.',
      },
      {
        questionEn: 'Can international students submit applications directly to INTI without an agent?',
        answerEn:
          'Yes — follow newinti.edu.my/international-students/how-to-apply/ directly; disregard any third party demanding extra fees for “guaranteed” offers or visas.',
      },
      {
        questionEn: 'Who processes the Malaysian Student Pass after an INTI offer?',
        answerEn:
          'INTI coordinates Student Pass and e-VAL processing through Education Malaysia Global Services (educationmalaysia.gov.my), including required medical screening; this is general information, not immigration advice — verify rules on educationmalaysia.gov.my.',
      },
    ],
  },

  'kaist-admission-guide': {
    descriptionEn:
      'Korea Advanced Institute of Science and Technology (KAIST, admission.kaist.ac.kr) in Daejeon: English-medium STEM curriculum, non-Korean parental citizenship track, holistic undergraduate & lab-matched graduate entry, KAIST scholarship, and D-2 visa.',
    sections: [
      {
        headingEn: 'Daejeon STEM Research Campus & International Track Citizenship Rule',
        bodyEn:
          'Korea Advanced Institute of Science and Technology (KAIST, kaist.ac.kr/en/) is South Korea’s flagship public science-and-engineering research institute in Daedeok Innopolis, Daejeon. Because the vast majority of undergraduate and graduate lectures run in English, international STEM students enter without needing prior Korean fluency.\n\nApplicants on KAIST’s International Admission track (admission.kaist.ac.kr/intl-undergraduate) must satisfy South Korea’s statutory nationality rule — generally requiring non-Korean citizenship for both the applicant and parents (or qualifying complete-overseas-education equivalence where specified). Verify exact dual-citizenship and parental-nationality clauses in the current KAIST guideline.',
        bullets: [
          'Campus: Daedeok Innopolis science district, Daejeon, South Korea',
          'English-medium STEM instruction across natural sciences, computing, and engineering',
          'Strict non-Korean applicant/parental citizenship rule on the international track — confirm on admission.kaist.ac.kr',
        ],
      },
      {
        headingEn: 'Undeclared First-Year STEM Entry & Holistic Undergraduate Review',
        bodyEn:
          'International freshmen at KAIST enter without a locked major in Year 1 and declare their STEM department after foundational science and mathematics coursework. Selection via admission.kaist.ac.kr/intl-undergraduate uses holistic evaluation across high-school mathematics/science transcripts, school profile, essays, teacher recommendation, optional/recommended standardised tests, English scores, and shortlist interviews.\n\nApplicants indicate inside the online form whether they wish to be considered for the KAIST International Student Scholarship; verify current round categories (Early, Regular, Late) and scholarship GPA maintenance terms on admission.kaist.ac.kr.',
        bullets: [
          'Holistic STEM review of secondary transcripts, maths/science rigor, essays, recommendation, tests, and possible interview',
          'Single online application on admission.kaist.ac.kr/intl-undergraduate with uploaded credentials',
          'Integrated opt-in consideration for the KAIST International Student Scholarship',
        ],
      },
      {
        headingEn: 'Departmental & Lab-Aligned Master’s, Integrated MS-PhD & Doctoral Entry',
        bodyEn:
          'Postgraduate candidates apply to a specific KAIST department or interdisciplinary graduate school (kaist.ac.kr/en/html/admission/0201.html), frequently identifying prospective KAIST faculty advisors whose laboratories match their research background.\n\nGraduate files include bachelor’s/master’s transcripts and degree proofs, statement of purpose and study plan, academic recommendation letters, English-proficiency scores, and advisor/departmental interviews where scheduled. Check individual department lab websites alongside the central graduate guideline.',
        bullets: [
          'Direct application to a target KAIST department or graduate school',
          'Core dossier: university transcripts, statement of research purpose, academic references, and English proof',
          'Faculty laboratory alignment is central for research-funded MS and PhD tracks',
        ],
      },
      {
        headingEn: 'English Proficiency Exemptions & Optional/Recommended Standardised Tests',
        bodyEn:
          'Applicants educated outside KAIST’s official English-medium exemption list submit recognised TOEFL, IELTS, or equivalent English-proficiency scores meeting the current guideline’s threshold.\n\nUndergraduate holistic review also allows submission of standardised mathematics/science credentials (such as SAT, ACT, AP, IB, or GCE A-Level results) to contextualise secondary coursework. Confirm which score reports are mandatory versus optional in the active cycle’s PDF on admission.kaist.ac.kr.',
        bullets: [
          'Official English-proficiency score (TOEFL/IELTS/equivalent) unless covered by KAIST’s published waiver list',
          'Undergraduate applicants may submit SAT/ACT/AP/IB/A-Level credentials per holistic review guidelines',
          'Check exact institution reporting codes and validity cut-offs on admission.kaist.ac.kr',
        ],
      },
      {
        headingEn: 'Online Portal Upload, Application Fee & Multi-Round Deadlines',
        bodyEn:
          'Candidates complete the online form on admission.kaist.ac.kr, pay the non-refundable cycle application fee, upload scanned transcripts, English/test reports, essays, and passport/family-nationality proofs, and ensure recommenders submit letters directly through KAIST’s electronic system before the round closes.\n\nEnrolled candidates subsequently submit apostilled or consular-legalised academic originals. Work backward from Early, Regular, or Graduate Spring/Fall deadlines published on kaist.ac.kr/en/html/admission/0201.html.',
        bullets: [
          'Complete electronic submission, recommender upload, and family-citizenship proofs on admission.kaist.ac.kr',
          'Pay the cycle’s published online application fee before document review begins',
          'Verify Spring vs Fall intake availability and apostille deadlines in the current KAIST booklet',
        ],
      },
      {
        headingEn: 'KAIST International Scholarship Coverage & D-2 Student Visa',
        bodyEn:
          'KAIST’s institutional scholarship (and lab research assistantships at graduate level) can cover tuition waivers, monthly stipends, and medical-insurance support subject to semester GPA thresholds; confirm exact KRW stipend figures and conditions on admission.kaist.ac.kr rather than third-party blogs, and never pay intermediaries claiming “guaranteed” KAIST scholarships.\n\nAdmitted students receive a Certificate of Admission from KAIST to apply for South Korea’s D-2 degree-student visa. Rules change frequently — this is general information, not immigration advice; verify current D-2 visa and financial-proof rules with Korean embassies and official immigration portals.',
        bullets: [
          'Verify current KAIST scholarship tuition/stipend terms and GPA retention rules on admission.kaist.ac.kr',
          'Scholarships are awarded solely by KAIST — reject any paid third-party “guarantee”',
          'Confirm D-2 Student Visa documents via official Republic of Korea diplomatic/immigration channels',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do international students need Korean fluency to study at KAIST?',
        answerEn:
          'No — KAIST delivers most undergraduate and graduate STEM courses in English, requiring recognised English-proficiency proof (or an eligible waiver) at admission; check admission.kaist.ac.kr for current score rules.',
      },
      {
        questionEn: 'How does KAIST’s parental citizenship rule work for international admission?',
        answerEn:
          'KAIST’s international track generally requires non-Korean citizenship for both the applicant and parents (with specific overseas-schooling provisions for Korean-origin applicants); read the exact legal eligibility table on admission.kaist.ac.kr/intl-undergraduate.',
      },
      {
        questionEn: 'How are international undergraduates considered for the KAIST scholarship?',
        answerEn:
          'Applicants opt in on the KAIST admission form to be evaluated for the KAIST International Student Scholarship alongside admission; verify current tuition-waiver, stipend, and GPA continuation conditions on admission.kaist.ac.kr.',
      },
      {
        questionEn: 'Are SAT, AP, or IB scores mandatory for KAIST international undergraduate entry?',
        answerEn:
          'KAIST evaluates undergraduate files holistically — English proficiency is standard unless waived, while SAT/ACT/AP/IB/A-Level scores support secondary-curriculum evaluation; check mandatory vs optional rules for your schooling system in the current KAIST guideline.',
      },
      {
        questionEn: 'Which Korean visa applies to full-time degree students at KAIST?',
        answerEn:
          'Admitted international degree students apply for the Republic of Korea D-2 Student Visa using KAIST’s Certificate of Admission; this is general information, not immigration advice — verify requirements on official Korean embassy/immigration sites.',
      },
    ],
  },

  'physiotherapy-and-rehabilitation-sciences-across-asia': {
    descriptionEn:
      'Studying BPT, MPT, Occupational Therapy & Speech-Language Rehabilitation across Asia: clinical-placement language realities, university accreditation checks, and India’s NCAHP Act 2021 (ncahp.abdm.gov.in) registration rules.',
    sections: [
      {
        headingEn: 'Allied Rehabilitation Degrees: Physiotherapy, OT & Speech Therapy',
        bodyEn:
          'Across Asian higher-education systems, rehabilitation sciences encompass four-year (or five-year) Bachelor of Physiotherapy (BPT / BSPT), post-professional Master of Physiotherapy (MPT), and entry/postgraduate programmes in Occupational Therapy, Prosthetics & Orthotics, and Speech-Language Pathology.\n\nUnlike lecture-only degrees, every accredited rehabilitation qualification embeds mandatory hospital, musculoskeletal, neurological, and cardiopulmonary clinical-contact hours. This guide covers academic pathways and statutory registration checks only — never clinical or therapeutic advice.',
      },
      {
        headingEn: 'Host Countries & Hospital-Placement Language Realities',
        bodyEn:
          'International applicants encounter rehabilitation faculties in Malaysia (registered on educationmalaysia.gov.my and MQA), Singapore, Hong Kong, the Philippines, Thailand, Taiwan, Japan, and South Korea. While Malaysia, the Philippines, Singapore, and Hong Kong run end-to-end English-taught BPT/BSPT tracks, undergraduate clinical placements in Japan, South Korea, Taiwan, and parts of Thailand rely heavily on host-country patient communication.\n\nBefore applying, verify on the faculty’s official clinical-education page both that international passport holders are permitted into teaching-hospital rotations and which language governs bedside assessments.',
      },
      {
        headingEn: 'Senior-Secondary Science Prerequisites & English Benchmarks',
        bodyEn:
          'Undergraduate physiotherapy and rehabilitation programmes typically require senior-secondary completion with Biology, Physics/Chemistry, and English, supplemented at selective faculties by structured interviews, health clearances, and immunisation records prior to ward entry.\n\nEnglish-medium faculties require IELTS Academic, TOEFL iBT, or equivalent scores set per institution — verify exact band floors (often higher for clinical health faculties than general degrees) directly on the university’s official admissions portal.',
      },
      {
        headingEn: 'Returning to Practise in India: NCAHP Act 2021 & AHPR Enrolment',
        bodyEn:
          'Candidates planning to practise physiotherapy, occupational therapy, or speech-and-hearing rehabilitation in India must evaluate domestic statutory rules before enrolling overseas. Under the National Commission for Allied and Healthcare Professions (NCAHP) Act, 2021, allied-health regulation sits with NCAHP (ncahp.abdm.gov.in), State Allied and Healthcare Councils, and the Allied & Healthcare Professionals Enrolment Portal (ahpr.abdm.gov.in).\n\nForeign-qualification equivalency, minimum supervised clinical-internship hours, and Central/State Register enrolment criteria are determined solely by NCAHP and statutory councils — distinct from NMC (medicine) or INC (nursing). Rules change frequently — verify foreign-degree recognition rules directly on ncahp.abdm.gov.in before committing tuition, and reject any recruiter promising “guaranteed” Indian registration.',
      },
      {
        headingEn: 'Verifying Tuition, Student Passes & Statutory Host Licensing',
        bodyEn:
          'Compare accredited curricula, clinical-placement hours, annual tuition, and laboratory fees directly on official university pages. Admitted students obtain the destination country’s student pass or visa (such as Malaysia’s EMGS Student Pass via educationmalaysia.gov.my); this is general information, not immigration or legal advice — verify visa and post-graduation host-country licensing rules on official government websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which statutory commission regulates foreign physiotherapy degrees for practice in India?',
        answerEn:
          'Physiotherapy and allied rehabilitation professions in India fall under the National Commission for Allied and Healthcare Professions Act, 2021 (NCAHP, ncahp.abdm.gov.in, and ahpr.abdm.gov.in) and State Allied and Healthcare Councils — verify current foreign-qualification recognition norms directly with NCAHP before studying abroad.',
      },
      {
        questionEn: 'Does NMC or INC govern physiotherapy degrees earned in Asia?',
        answerEn:
          'No. NMC regulates medical degrees (MBBS/MD) and INC regulates nursing; physiotherapy, occupational therapy, and rehabilitation professions are governed separately under the NCAHP framework (ncahp.abdm.gov.in).',
      },
      {
        questionEn: 'Why must applicants check clinical-placement language separately from lecture language?',
        answerEn:
          'Hospital rehabilitation rotations involve direct patient assessment and charting; even where lectures exist in English, clinical wards in non-Anglophone Asian destinations often require local-language fluency — verify clinical eligibility on the faculty’s official website.',
      },
      {
        questionEn: 'How should students compare Asian destinations for physiotherapy?',
        answerEn:
          'Compare host-regulator accreditation, English vs local-language hospital rotations, supervised clinical hours against NCAHP curriculum standards (ncahp.abdm.gov.in), and official tuition/visa costs rather than unverified rankings.',
      },
    ],
  },

  'pusan-national-university-and-inha-university-admission-guide': {
    descriptionEn:
      'Applying to Pusan National University (PNU, pusan.ac.kr) in Busan and Inha University (internationalcenter.inha.ac.kr) in Incheon: national vs private strengths, TOPIK/English tracks, GKS funding, and D-2 visas.',
    sections: [
      {
        headingEn: 'Major Korean Research Campuses Beyond Seoul: Busan & Incheon',
        bodyEn:
          'International applicants looking beyond central Seoul frequently weigh two major regional anchors: Pusan National University (PNU, pusan.ac.kr/eng/Main.do) — South Korea’s flagship national comprehensive university in the southern port metropolis of Busan — and Inha University (internationalcenter.inha.ac.kr), a private engineering-and-comprehensive university in Incheon bordering the Greater Seoul transit network and Incheon International Airport.\n\nBoth institutions run dedicated Spring (March) and Fall (September) international admission cycles; verify active major lists and schedules on their official portals.',
      },
      {
        headingEn: 'Pusan National University (Busan): Flagship National Breadth & Screening',
        bodyEn:
          'As a national flagship university in Busan, PNU spans undergraduate and graduate faculties across engineering, natural sciences, business, humanities, and applied fields, setting national-university tuition rates structured separately from private institutions.\n\nInternational undergraduate and graduate screening (pusan.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN013) evaluates apostilled academic records, nationality eligibility, study plans, and major-specific TOPIK or IELTS/TOEFL thresholds.',
      },
      {
        headingEn: 'Inha University (Incheon): Engineering Heritage & International Center Entry',
        bodyEn:
          'Inha University in Incheon combines historic strengths in aerospace, mechanical, logistics, chemical, and computing engineering with international business and global studies tracks (including dedicated English-taught undergraduate programmes alongside Korean-medium faculties).\n\nApplications are processed through Inha’s International Center (internationalcenter.inha.ac.kr/internationalcenter/10005/subview.do) via document evaluation (and departmental interviews where specified). Check exact major-wise language tracks and apostille rules in Inha’s current admission booklet.',
      },
      {
        headingEn: 'TOPIK vs English-Medium Tracks, University Waivers & GKS Scholarships',
        bodyEn:
          'At both PNU and Inha, Korean-taught departments require official TOPIK certification (or completion/placement via the university Korean language institute where permitted), while designated English-medium majors and graduate labs accept IELTS, TOEFL iBT, or equivalent English scores.\n\nBoth universities link first-semester and continuing tuition waivers to TOPIK/English scores and semester GPA, and both participate in the Korean Government’s Global Korea Scholarship (GKS) via NIIED (studyinkorea.go.kr). Awards are competitive and never guaranteed — verify current waiver tables on official pages.',
      },
      {
        headingEn: 'Certificate of Admission, D-2 Visa & Arrival Registration',
        bodyEn:
          'After tuition deposit payment, PNU or Inha issues a Certificate of Admission used to apply for South Korea’s D-2 degree-student visa at a Korean embassy or consulate, followed by Foreign Resident Registration, NHIS health insurance, and dormitory/off-campus settlement in Busan or Incheon.\n\nRules change frequently — this is general information, not immigration advice; verify current bank-balance proof, apostille rules, and D-2 visa procedures on studyinkorea.go.kr and official Republic of Korea diplomatic websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'What is the core institutional difference between Pusan National University and Inha University?',
        answerEn:
          'Pusan National University (pusan.ac.kr) is a flagship national (public) research university in Busan on Korea’s southeast coast, whereas Inha University (internationalcenter.inha.ac.kr) is a private research university in Incheon within the Greater Seoul metropolitan transit zone.',
      },
      {
        questionEn: 'Do PNU and Inha offer English-taught degrees alongside Korean-taught majors?',
        answerEn:
          'Yes — both universities offer designated English-track undergraduate/graduate programmes accepting IELTS or TOEFL alongside majority Korean-medium departments requiring TOPIK; confirm language of instruction per major in the current admission guide.',
      },
      {
        questionEn: 'How do tuition and living costs in Busan or Incheon compare with central Seoul?',
        answerEn:
          'National-university tuition at PNU differs structurally from private-university tuition at Inha, and off-campus housing in Busan or Incheon can differ from central Seoul districts; compare current semester tuition tables directly on pusan.ac.kr and internationalcenter.inha.ac.kr.',
      },
      {
        questionEn: 'Can international applicants apply for GKS at Pusan National or Inha University?',
        answerEn:
          'Eligible international applicants can check Global Korea Scholarship (GKS) university-track and embassy-track participation on studyinkorea.go.kr alongside each university’s own TOPIK/English merit waivers; no scholarship is ever guaranteed.',
      },
    ],
  },

  'singapore-institute-of-technology-admission-guide': {
    descriptionEn:
      'Singapore Institute of Technology (SIT, singaporetech.edu.sg): Punggol applied-learning autonomous university, compulsory Integrated Work Study Programme (IWSP), holistic aptitude interviews, MOE Tuition Grant, and ICA Student’s Pass.',
    sections: [
      {
        headingEn: 'Singapore’s Applied-Learning Autonomous University',
        bodyEn:
          'Singapore Institute of Technology (SIT, singaporetech.edu.sg) is Singapore’s dedicated university of applied learning among the nation’s six autonomous universities. Its trimester-structured honours degrees — conferred by SIT (and select specialized overseas university partnerships) — span Engineering, Infocomm Technology, Health and Social Sciences, Design & Specialised Businesses, and Chemical/Food Technology.\n\nBecause SIT co-develops curricula directly with industry regulators and employers, course prerequisites and admission assessments differ from research-led universities; check singaporetech.edu.sg/undergraduate-programmes for each degree’s structure.',
      },
      {
        headingEn: 'Compulsory Integrated Work Study Programme (IWSP)',
        bodyEn:
          'Every SIT degree is anchored by the Integrated Work Study Programme (IWSP) — a prolonged, credit-bearing, paid structured work attachment inside partner engineering, tech, hospital, or corporate organisations rather than a brief summer internship.\n\nDuring IWSP trimesters, students alternate real-world project deliverables or clinical rotations with university capstone integration. Attachment duration and professional-body clinical rules vary by degree — confirm exact IWSP structure on each programme page at singaporetech.edu.sg.',
      },
      {
        headingEn: 'Qualification Routes & Holistic Aptitude-Based Shortlisting',
        bodyEn:
          'SIT evaluates applicants holding Singapore Polytechnic diplomas, GCE A-Levels, the IB Diploma, NUS High School diplomas, and recognised Year-12 international qualifications (such as Indian CBSE/CISCE Class 12 or overseas equivalents listed by SIT).\n\nRather than ranking solely on raw examination aggregates, SIT conducts holistic, aptitude-focused admissions incorporating online video/in-person interviews, portfolio submissions (for design/digital media), relevant work or project experience, and subject prerequisites. Verify qualification-specific instructions on singaporetech.edu.sg.',
      },
      {
        headingEn: 'English Medium, Annual Application Window & Supporting Credentials',
        bodyEn:
          'Instruction across SIT runs in English; applicants educated outside Singapore’s approved English-medium qualification frameworks submit IELTS, TOEFL, or equivalent English scores as specified on SIT’s international admissions page.\n\nSIT opens undergraduate admissions on a published annual schedule — check the exact opening and closing dates on singaporetech.edu.sg, and prepare transcripts, secondary results, English scores, and any portfolio materials early.',
      },
      {
        headingEn: 'Citizenship-Tiered Fees, MOE Tuition Grant Bond & ICA Student’s Pass',
        bodyEn:
          'SIT publishes tuition schedules differentiated by programme and citizenship; eligible international undergraduates may apply for the Ministry of Education Tuition Grant Scheme (moe.gov.sg/financial-matters/tuition-grant-scheme), which subsidises tuition in return for a post-graduation service bond.\n\nAdmitted international students complete Student’s Pass formalities via Singapore’s Immigration & Checkpoints Authority SOLAR system (ica.gov.sg/reside/STP/apply). Rules change frequently — this is general information, not financial or immigration advice; verify current fees, bond terms, and Student’s Pass rules on singaporetech.edu.sg, moe.gov.sg, and ica.gov.sg.',
      },
    ],
    faqs: [
      {
        questionEn: 'What distinguishes SIT from NUS, NTU, and SMU in Singapore?',
        answerEn:
          'SIT is Singapore’s autonomous university dedicated specifically to industry-integrated applied degrees built around a trimester calendar and the compulsory Integrated Work Study Programme (IWSP); compare programme curricula on singaporetech.edu.sg/undergraduate-programmes.',
      },
      {
        questionEn: 'How does SIT’s Integrated Work Study Programme (IWSP) operate?',
        answerEn:
          'IWSP is a mandatory, credit-bearing extended industry or clinical work attachment embedded into SIT honours degrees so students solve real employer problems before graduating; check exact attachment months per degree on singaporetech.edu.sg.',
      },
      {
        questionEn: 'Does SIT admit both polytechnic diploma holders and international high-school graduates?',
        answerEn:
          'Yes — SIT evaluates Singapore Polytechnic diplomas, A-Levels, IB Diplomas, and recognised international Year-12 qualifications through holistic subject-prerequisite and interview/aptitude review on singaporetech.edu.sg.',
      },
      {
        questionEn: 'When are IELTS or TOEFL scores required for SIT admission?',
        answerEn:
          'Applicants presenting international qualifications outside SIT’s exempted English-medium school credentials may be required to submit IELTS/TOEFL or equivalent proof; confirm exact thresholds on singaporetech.edu.sg.',
      },
      {
        questionEn: 'Are SIT degrees conferred directly by SIT or with overseas partner universities?',
        answerEn:
          'SIT confers its own autonomous degrees across its applied programmes, while select specialised offerings may involve partner institutions — verify the exact awarding body on singaporetech.edu.sg/undergraduate-programmes.',
      },
    ],
  },

  'study-business-finance-and-accountancy-in-singapore': {
    descriptionEn:
      'Undergraduate Business, Finance, Accountancy & FinTech degrees in Singapore across NUS Business School, NTU Nanyang Business School, SMU, and SUSS — honours structure, ISCA CA (Singapore) accreditation, and holistic entry.',
    sections: [
      {
        headingEn: 'Four Autonomous Universities Anchoring Business & Accountancy in Singapore',
        bodyEn:
          'English-medium undergraduate business, finance, and accountancy education in Singapore centres on four autonomous institutions: NUS Business School (bschool.nus.edu.sg), NTU’s Nanyang Business School (ntu.edu.sg/business), Singapore Management University (admissions.smu.edu.sg), and the Singapore University of Social Sciences (SUSS).\n\nNUS offers broad business degrees with finance and accountancy majors; NTU’s Nanyang Business School delivers business, accountancy, and finance programmes; SMU uses a seminar-style city-campus model with separate Schools of Business, Accountancy, and Economics; and SUSS provides applied, flexible-tradition Accountancy and Finance pathways.',
      },
      {
        headingEn: 'Honours Curricula, Quantitative Finance, FinTech & Internship Modules',
        bodyEn:
          'Undergraduate curricula open with financial/managerial accounting, micro/macroeconomics, corporate finance, business law, statistics, and analytics before branching into Quantitative Finance, Wealth/Asset Management, Audit & Taxation, Supply Chain, Marketing, or Financial Technology (FinTech).\n\nCompulsory or structured internships, global exchange terms, and corporate consulting capstones are widely integrated across the four universities, though credit rules, majors, and double-degree options vary — inspect each official school handbook.',
        bullets: [
          'NUS Business School (bschool.nus.edu.sg): BBA & BBA (Accountancy) honours with finance/analytics specialisations',
          'NTU Nanyang Business School (ntu.edu.sg/business): undergraduate business, accountancy, and finance degrees',
          'SMU (admissions.smu.edu.sg): interactive small-group seminar model across dedicated Business, Accountancy, and Economics schools',
          'SUSS: applied full-time Accountancy and Finance honours with extended work attachments',
        ],
      },
      {
        headingEn: 'Singapore CA Qualification (ISCA) & International Accounting Exemptions',
        bodyEn:
          'Students targeting statutory public-accounting credentials distinguish academic graduation from professional chartership. In Singapore, the Chartered Accountant of Singapore — CA (Singapore) — designation runs through the Singapore CA Qualification framework, with the Institute of Singapore Chartered Accountants (ISCA, isca.org.sg) serving as the designated national accountancy body.\n\nRecognised Singapore accountancy degrees can satisfy entry to parts of the Singapore CA Qualification pathway, while international bodies such as ACCA may grant paper exemptions for accredited programmes. Because recognition schedules update periodically, verify current lists directly on isca.org.sg and the relevant body’s website.',
      },
      {
        headingEn: 'International Year-12 Qualifications, Mathematics Rigor & Interviews',
        bodyEn:
          'Admission across NUS, NTU, and SMU is highly selective, evaluating GCE A-Levels, IB Diplomas, or top-percentile Year-12 national boards (with strong senior-secondary Mathematics normally expected for Finance, Accountancy, and Business Analytics).\n\nSMU conducts mandatory admission interviews for shortlisted candidates, NUS and NTU apply aptitude-based holistic review alongside academic cut-offs, and international qualifications outside exempted English frameworks may require IELTS/TOEFL/SAT/ACT submissions per school rules. Confirm exact board-specific requirements on bschool.nus.edu.sg, ntu.edu.sg/business, and admissions.smu.edu.sg.',
      },
      {
        headingEn: 'Financial-Hub Career Context & Post-Graduation Work-Pass Rules',
        bodyEn:
          'Singapore’s banking, asset-management, Big Four audit/advisory, insurance, commodities, and FinTech ecosystem creates internship and graduate recruitment pipelines in corporate banking, valuation, assurance, risk, and analytics.\n\nNo university degree guarantees job offers, compensation levels, or work authorization; working in Singapore after graduation depends on separate official immigration and work-pass rules verified on Singapore government websites. This is general educational guidance only — not financial, career, or immigration advice.',
      },
      {
        headingEn: 'Comparing Pedagogy, Tuition Grants & Official Admission Calendars',
        bodyEn:
          'Compare NUS and NTU’s broad residential-campus business models against SMU’s seminar-based city schools and SUSS’s applied finance/accountancy focus, checking ISCA recognition on isca.org.sg where chartered accountancy is your goal.\n\nRules change frequently — verify current international tuition schedules, MOE Tuition Grant bond eligibility, merit scholarships, and board-specific application deadlines directly on each university’s official admissions website before applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'Are undergraduate business and accountancy programmes in Singapore taught fully in English?',
        answerEn:
          'Yes — NUS Business School, NTU Nanyang Business School, SMU, and SUSS teach and assess exclusively in English; check each university’s admissions portal to see whether your secondary board requires an additional English/standardised test.',
      },
      {
        questionEn: 'How do Singapore accountancy degrees connect to the CA (Singapore) charter?',
        answerEn:
          'Accredited accountancy degrees from Singapore’s autonomous universities can satisfy the academic base for the Singapore CA Qualification linked with ISCA (isca.org.sg); always verify the current accredited-degree and exemption table directly on isca.org.sg.',
      },
      {
        questionEn: 'Where do FinTech and Business Analytics sit within Singapore business schools?',
        answerEn:
          'NUS, NTU, SMU, and SUSS offer FinTech, Quantitative Finance, and Business Analytics either as dedicated majors/tracks inside BBA and Accountancy degrees or as cross-faculty double degrees with computing schools; check current major lists on official curriculum pages.',
      },
      {
        questionEn: 'Is senior-secondary Mathematics required for Business and Accountancy admission in Singapore?',
        answerEn:
          'Strong senior-secondary Mathematics is normally required or strongly expected across NUS, NTU, SMU, and SUSS business, finance, and accountancy admissions; check exact subject prerequisites for your board on the official admissions site.',
      },
      {
        questionEn: 'What makes SMU’s teaching model different from NUS and NTU?',
        answerEn:
          'SMU teaches in interactive seminar cohorts across separate Schools of Business, Accountancy, and Economics, whereas NUS and NTU run broad business degrees with finance and accountancy majors; compare official curricula directly.',
      },
    ],
  },

  'studying-agriculture-and-veterinary-science-in-japan': {
    descriptionEn:
      'Studying Agriculture, Forestry, Food Biosciences & Six-Year Veterinary Medicine in Japan: TUAT, UTokyo and Hokkaido faculties, JLPT/EJU vs English graduate tracks, MAFF (maff.go.jp) national veterinary exam, and VCI rules.',
    sections: [
      {
        headingEn: 'Agronomy, Biosciences, Forestry & Veterinary Faculties in Japan',
        bodyEn:
          'Japanese national research universities — including Tokyo University of Agriculture and Technology (TUAT, tuat.ac.jp/en/admission/), the University of Tokyo’s Graduate School of Agricultural and Life Sciences (a.u-tokyo.ac.jp/english/departments_e/d-vms.html), and Hokkaido University — run extensive laboratory and field-station programmes across crop science, agrobiology, food chemistry, forestry, fisheries, and veterinary medicine.\n\nUndergraduate instruction runs predominantly in Japanese, whereas master’s and doctoral laboratories offer substantial English-medium research tracks. This guide provides academic and regulatory orientation only — never veterinary, clinical, or agricultural practice advice.',
      },
      {
        headingEn: 'Six-Year Undergraduate Veterinary Curriculum & MAFF National Licensure',
        bodyEn:
          'Unlike four-year B.Sc Agriculture degrees, Veterinary Medicine in Japan is a regulated six-year undergraduate curriculum covering anatomy, pharmacology, infectious pathology, food-hygiene inspection, companion-animal surgery, and livestock clinical rotations.\n\nCompleting an accredited six-year Japanese veterinary degree confers eligibility to sit Japan’s National Examination for Veterinarians administered by the Ministry of Agriculture, Forestry and Fisheries (MAFF, maff.go.jp/e/), whereas overseas veterinary graduates face separate MAFF equivalency and Japanese-proficiency scrutiny. Verify active examination statutes directly on maff.go.jp/e/.',
      },
      {
        headingEn: 'Japanese-Medium Undergraduate Entry (EJU/JLPT) vs English Graduate Labs',
        bodyEn:
          'International candidates targeting six-year Japanese-medium veterinary faculties or four-year undergraduate agriculture schools typically submit JASSO EJU scores (Japanese as a Foreign Language, Mathematics, Chemistry/Biology) and/or JLPT N1/N2 alongside university science papers and interviews.\n\nAt postgraduate level, English-taught master’s and PhD tracks — such as international agricultural/bioscience programmes at TUAT (tuat.ac.jp/en/admission/) and UTokyo — admit students via supervisor research-plan matching and TOEFL/IELTS scores without prior Japanese fluency. Verify language and subject rules on each faculty’s official website.',
        bullets: [
          'Undergraduate Agriculture (4 years) & Veterinary Medicine (6 years): predominantly Japanese-taught via EJU/JLPT + university exams',
          'Graduate MS/PhD bioscience & agronomy labs: widespread English-medium supervision accepting IELTS/TOEFL',
          'Verify faculty-specific EJU science subjects and supervisor pre-consent steps on official admissions pages',
        ],
      },
      {
        headingEn: 'Field-Station Research, Food Biotechnology & Environmental Directions',
        bodyEn:
          'Agricultural faculties in Japan integrate molecular plant/animal biotechnology, fermentation and food-safety chemistry, smart-farming engineering, watershed forestry, and marine biosciences across university experimental farms and forests.\n\nGraduates enter agritech R&D, food and fermentation manufacturers, environmental agencies, or doctoral research. No programme guarantees employment or earnings; inspect laboratory publication profiles on official department pages.',
      },
      {
        headingEn: 'MAFF vs India VCI Registration, MEXT/JASSO Funding & Student Visa',
        bodyEn:
          'Practising clinical veterinary medicine in Japan requires passing the MAFF national veterinarian exam (maff.go.jp/e/); candidates intending to practise in India must separately verify foreign-qualification recognition and statutory schedule listing with the Veterinary Council of India (VCI) prior to enrolling abroad, as recognition is never automatic.\n\nConfirm national/private tuition, MEXT and JASSO scholarships, and Certificate of Eligibility (COE) / Japanese Student residence-status steps via studyinjapan.go.jp/en/ and official diplomatic websites. Rules change frequently — this is general information, not immigration or professional-licensing advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'How many years does an undergraduate veterinary medicine degree take in Japan?',
        answerEn:
          'Veterinary medicine in Japan is a six-year undergraduate degree, after which graduates of accredited Japanese faculties become eligible to sit the National Examination for Veterinarians conducted by MAFF (maff.go.jp/e/).',
      },
      {
        questionEn: 'Can international students study agriculture or veterinary sciences in English in Japan?',
        answerEn:
          'Six-year undergraduate veterinary medicine and most four-year undergraduate agriculture courses are Japanese-taught, whereas many master’s and PhD agricultural/life-science laboratories (including at TUAT and UTokyo) operate in English with IELTS/TOEFL entry.',
      },
      {
        questionEn: 'What licensing rules apply in Japan versus India after a Japanese veterinary degree?',
        answerEn:
          'Practising in Japan requires passing the MAFF national veterinarian examination (maff.go.jp/e/); practising in India requires statutory recognition and registration under Veterinary Council of India (VCI) rules — verify both officially before applying.',
      },
      {
        questionEn: 'Which Japanese national universities are prominent in agriculture and veterinary sciences?',
        answerEn:
          'Tokyo University of Agriculture and Technology (tuat.ac.jp), the University of Tokyo (a.u-tokyo.ac.jp), and Hokkaido University are established national anchors alongside regional national faculties; check current international guidelines on studyinjapan.go.jp/en/.',
      },
    ],
  },

  'studying-business-and-economics-in-japan': {
    descriptionEn:
      'Studying Economics, Commerce & Management in Japan in English: Keio PEARL (keio.ac.jp) and Waseda FPSE (waseda.jp), quantitative economics vs commerce curricula, SAT/IELTS/GMAT screening, MEXT/JASSO aid, and work-visa separation.',
    sections: [
      {
        headingEn: 'How Japanese Universities Divide Economics, Commerce & Management',
        bodyEn:
          'Japanese higher education separates Faculties of Economics (emphasising micro/macroeconomic theory, econometrics, economic history, and public policy) from Faculties of Commerce or Business Administration (covering corporate strategy, accounting, marketing, and finance), while postgraduate schools distinguish academic M.A./M.Sc. Economics/Management tracks from post-experience professional MBAs.\n\nThis Japan-specific guide covers four-year bachelor’s and taught/research master’s degrees in economics, commerce, and management rather than executive MBAs.',
      },
      {
        headingEn: 'Established English-Medium Bachelor’s & Master’s Tracks (Keio PEARL, Waseda FPSE & Peers)',
        bodyEn:
          'Several private and national universities deliver full four-year social-science and economics degrees in English without requiring pre-arrival Japanese. Flagship examples in Tokyo include Keio University’s PEARL — Programme in Economics for Alliances, Research and Leadership (keio.ac.jp/en/econ/department/pearl/, September intake) — and Waseda University’s English-based Degree Program in the School of Political Science and Economics (waseda.jp/fpse/pse/en/).\n\nAdditional English-medium commerce, liberal-arts business, and graduate economics/management degrees operate across national and private campuses catalogued on studyinjapan.go.jp/en/ — verify active intake months and graduation-in-English provisions on each faculty page.',
        bullets: [
          'Keio University PEARL (keio.ac.jp/en/econ/department/pearl/): four-year all-English BA in Economics',
          'Waseda University FPSE (waseda.jp/fpse/pse/en/): English-based degree track in Economics, Political Science & Global Political Economy',
          'Postgraduate English M.A./M.Sc. tracks in Economics and Management across national and private graduate schools',
        ],
      },
      {
        headingEn: 'Document Screening: Secondary Maths, IELTS/TOEFL & SAT/ACT/IB/GMAT Policies',
        bodyEn:
          'English-based undergraduate economics and business programmes in Japan typically select entirely via document screening (plus online interviews at select schools) rather than on-campus Japanese exams. Committees evaluate high-school transcripts (especially calculus/mathematics rigor for quantitative economics), TOEFL iBT or IELTS Academic scores, personal essays, and — at programmes such as Keio PEARL or Waseda FPSE — required or optional SAT, ACT, IB Diploma, or A-Level results.\n\nTaught/research master’s programmes evaluate undergraduate GPA, research/study proposals, academic references, TOEFL/IELTS, and optional or required GRE/GMAT scores. Verify each faculty’s exact test-score validity window and institution reporting code before testing.',
        bullets: [
          'Undergraduate document screening: transcripts + TOEFL/IELTS + essays + programme-specified SAT/ACT/IB/A-Level scores',
          'Master’s screening: bachelor’s transcripts + research/study plan + references + TOEFL/IELTS + GRE/GMAT where specified',
          'Quantitative economics faculties place strong weight on calculus and mathematics preparation',
        ],
      },
      {
        headingEn: 'Zemi Undergraduate Seminars, Econometrics & Concurrent Japanese Classes',
        bodyEn:
          'A distinctive feature of Japanese economics and commerce faculties is the upper-year small-group faculty seminar (Zemi), where juniors and seniors conduct empirical econometrics, finance, or corporate-strategy research culminating in a graduation thesis.\n\nAlthough English-based degree tracks allow 100% credit completion in English, universities provide structured credit-bearing Japanese-language modules alongside major coursework — crucial if you aim to participate in domestic Tokyo corporate internships.',
      },
      {
        headingEn: 'National vs Private Tuition, MEXT/JASSO Stipends & Scam Prevention',
        bodyEn:
          'Annual tuition differs markedly between national universities and private Tokyo universities such as Keio and Waseda, and screening fees are paid per faculty application — check current JPY schedules directly on keio.ac.jp, waseda.jp, and target university pages.\n\nMerit funding includes MEXT scholarships, JASSO Monbukagakusho Honors stipends (studyinjapan.go.jp/en/), and pre-/post-enrolment private-university tuition reductions. Never pay third parties claiming “guaranteed” admission or scholarships.',
        bullets: [
          'Compare current JPY screening, entrance, and annual tuition schedules on official university websites',
          'Check MEXT, JASSO (studyinjapan.go.jp/en/), and institutional tuition-reduction deadlines early',
          'Apply solely through official university portals — seats and scholarships are never sold',
        ],
      },
      {
        headingEn: 'Shukatsu Campus Recruiting & Post-Graduation Status-of-Residence Rules',
        bodyEn:
          'Graduates enter financial services, consulting, trading houses (Sogo Shosha), technology firms, and multilateral policy roles, supported by structured Japanese university career centres (Shukatsu recruiting begins well before final graduation).\n\nTransitioning from a Student residence status to an Engineer / Specialist in Humanities / International Services (or Designated Activities job-hunting) work status is governed by the Immigration Services Agency of Japan. Rules change frequently — this is general information, not immigration or career advice, and rankings (such as QS or THE) should always be checked with their issuing body; verify current visa rules on official Japanese government websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which Tokyo universities offer four-year Economics degrees taught completely in English?',
        answerEn:
          'Established examples include Keio University’s PEARL programme (keio.ac.jp/en/econ/department/pearl/) and Waseda University’s School of Political Science and Economics English-based Degree Program (waseda.jp/fpse/pse/en/), alongside additional tracks listed on studyinjapan.go.jp/en/.',
      },
      {
        questionEn: 'Is Japanese proficiency required to graduate from an English-based economics degree in Japan?',
        answerEn:
          'No — dedicated English-based programmes are designed for graduation in English, though taking concurrent university Japanese courses expands internship and Tokyo graduate-recruiting options.',
      },
      {
        questionEn: 'Do Keio PEARL and Waseda FPSE require SAT, IB, or A-Level scores?',
        answerEn:
          'English-based Japanese economics faculties commonly require or strongly weigh standardised credentials such as SAT, ACT, IB, or GCE A-Levels alongside TOEFL/IELTS and essays; check the exact mandatory test table on keio.ac.jp and waseda.jp for your intake year.',
      },
      {
        questionEn: 'How do M.A./M.Sc. Economics degrees in Japan differ from professional MBAs?',
        answerEn:
          'M.A./M.Sc. Economics and Commerce degrees accept fresh graduates and emphasise econometric/academic thesis research, whereas professional MBA programmes typically target applicants with post-graduation work experience and GMAT/GRE profiles.',
      },
      {
        questionEn: 'Where do I verify current JPY tuition and scholarship options for Japanese economics faculties?',
        answerEn:
          'Verify screening and annual tuition fees directly on each university’s official admissions page, and check MEXT/JASSO scholarship rules on studyinjapan.go.jp/en/.',
      },
    ],
  },

  'studying-computer-science-and-it-in-japan': {
    descriptionEn:
      'Studying Computer Science, Informatics & AI in Japan: University of Aizu all-English ICT bachelor’s (u-aizu.ac.jp), Institute of Science Tokyo graduate tracks (admissions.isct.ac.jp), EJU Maths/Science, Kenkyushitsu lab research, and tech careers.',
    sections: [
      {
        headingEn: 'Informatics, Information Science & AI Nomenclature in Japan',
        bodyEn:
          'Across Japanese universities, computing disciplines sit inside Faculties and Graduate Schools of Informatics, Information Science and Technology, or Computer Science and Engineering — covering operating systems, algorithms, compilers, cybersecurity, computer vision, robotics, natural-language processing, and machine learning.\n\nThis field guide focuses specifically on entering English- and Japanese-medium CS, informatics, and AI degree programmes in Japan rather than general mechanical/civil engineering.',
      },
      {
        headingEn: 'English-Medium ICT Bachelor’s (University of Aizu) vs National Graduate Schools',
        bodyEn:
          'Undergraduate all-English computer-science availability is selective: the University of Aizu in Fukushima — Japan’s public university dedicated exclusively to computer science and engineering — runs an all-English ICT undergraduate track (u-aizu.ac.jp/en/curriculum/undergraduate/englisheducation/), alongside a small group of national G30-heritage and private informatics tracks.\n\nAt master’s and doctoral level, English-medium informatics and AI programmes expand substantially across national research institutions, including Institute of Science Tokyo’s International Graduate Program tracks (admissions.isct.ac.jp/en/013/graduate/programs). Always verify current-intake English course catalogues on studyinjapan.go.jp/en/ and departmental portals.',
        bullets: [
          'Undergraduate English ICT anchor: University of Aizu (u-aizu.ac.jp/en/curriculum/undergraduate/englisheducation/) plus select national/private informatics tracks',
          'Postgraduate English expansion: Institute of Science Tokyo (admissions.isct.ac.jp) and national graduate schools of informatics',
          'Confirm end-to-end English credit availability directly on the target department’s syllabus page',
        ],
      },
      {
        headingEn: 'Calculus/Science Screening, JASSO EJU & Graduate Supervisor Matching',
        bodyEn:
          'Undergraduate CS committees prioritize calculus, linear-algebra foundations, and physics/science readiness: Japanese-medium (and select international) faculties require JASSO’s EJU Mathematics Course 2 and Science papers — available in English or Japanese (jasso.go.jp/en/ryugaku/eju/index.html) — whereas all-English tracks screen SAT/ACT/IB/A-Level maths and TOEFL/IELTS scores.\n\nGraduate informatics/AI entry revolves around matching with a faculty supervisor’s laboratory: candidates review recent IEEE/ACM/NeurIPS-style lab publications, submit a technical research proposal and bachelor’s transcripts, provide TOEFL iBT / IELTS / TOEIC scores, and sit departmental oral/written algorithm or maths exams (or submit GRE where specified).',
        bullets: [
          'Undergraduate CS: strong calculus/physics base; EJU Course-2 Maths & Science (jasso.go.jp) or SAT/IB/A-Level per track',
          'Graduate CS/AI: faculty lab match + technical research plan + TOEFL/IELTS + departmental oral/written screening (some consider GRE)',
          'Prior coding projects strengthen applications, though formal prerequisites vary by university',
        ],
      },
      {
        headingEn: 'Kenkyushitsu Research-Lab Immersion & Thesis Expectation',
        bodyEn:
          'Upper-division undergraduate and all master’s/PhD CS education in Japan centres on the Kenkyushitsu — a professor-led research laboratory where students hold a desk, attend weekly code/paper reading seminars, collaborate on GPU/systems clusters, and write a defended graduation or master’s thesis.\n\nBecause your daily technical mentorship sits inside that specific laboratory, inspect active faculty web pages and current student projects before applying.',
      },
      {
        headingEn: 'National vs Public/Private Tuition, MEXT/JASSO Aid & Direct Applications',
        bodyEn:
          'National and prefectural public universities (such as Institute of Science Tokyo and University of Aizu) publish standardised JPY entrance and annual tuition rates distinct from private universities, alongside tuition-exemption tiers, MEXT scholarships, and JASSO stipends (studyinjapan.go.jp/en/).\n\nConfirm current fees and scholarship windows directly on official university pages, and reject any intermediary charging for “guaranteed” lab acceptance or scholarships.',
        bullets: [
          'Check official JPY entrance and tuition schedules across national, prefectural public, and private CS faculties',
          'Review MEXT embassy/university tracks, JASSO stipends, and tuition-exemption rules on studyinjapan.go.jp/en/',
          'Never pay third parties promising guaranteed supervisor consent or admission',
        ],
      },
      {
        headingEn: 'Software/AI R&D Careers in Japan & Engineer Status-of-Residence Rules',
        bodyEn:
          'Japan’s software, cloud, semiconductor, robotics, telecommunications, and game-engine sectors recruit bilingual and English-speaking CS/AI graduates, particularly master’s graduates from research labs.\n\nWorking in Japan after graduation requires switching from a Student residence status to an eligible work status (commonly Engineer / Specialist in Humanities / International Services or Highly Skilled Professional points routes) under Immigration Services Agency of Japan regulations. Rules change frequently — this is general information, not immigration advice; verify visa criteria on official government portals.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can I complete a Computer Science degree in Japan entirely in English?',
        answerEn:
          'Yes at selected institutions — the University of Aizu offers an all-English undergraduate ICT programme (u-aizu.ac.jp), and graduate schools such as Institute of Science Tokyo (admissions.isct.ac.jp) run English-medium master’s and PhD tracks, though many undergraduate CS faculties remain Japanese-taught.',
      },
      {
        questionEn: 'Which mathematics and entrance exams apply to CS in Japan?',
        answerEn:
          'Strong mathematics is essential: Japanese-medium and select international undergraduate routes use EJU Course-2 Mathematics and Science (available in English at jasso.go.jp/en/ryugaku/eju/index.html), English tracks review SAT/IB/A-Level maths and TOEFL/IELTS, and graduate schools assess lab fit plus technical screening.',
      },
      {
        questionEn: 'How does master’s or PhD AI/Data Science admission work at Japanese universities?',
        answerEn:
          'Candidates identify a professor’s Kenkyushitsu lab aligned with their ML/systems/vision topic, secure provisional contact where required, and submit transcripts, a research proposal, and TOEFL/IELTS (plus GRE/written exam where required) per official graduate guidelines.',
      },
      {
        questionEn: 'Is Japanese language ability required inside an English-medium CS programme?',
        answerEn:
          'Not for degree coursework in designated all-English tracks, though studying Japanese through university language classes substantially broadens domestic software internships and everyday integration.',
      },
    ],
  },

  'studying-computer-science-and-it-in-south-korea': {
    descriptionEn:
      'Studying Computer Science, Software & AI Graduate Schools in South Korea: KAIST (kaist.ac.kr), SNU (en.snu.ac.kr) & NIIED Study in Korea (studyinkorea.go.kr) — Korean vs English undergraduate tracks, professor lab funding, and GKS/D-2 rules.',
    sections: [
      {
        headingEn: 'Computing, Software Colleges & Dedicated AI Graduate Schools in Korea',
        bodyEn:
          'Major South Korean research universities organise computing inside standalone Colleges of Computing, Software Departments, and government-backed Graduate Schools of Artificial Intelligence — distinct from traditional electrical engineering.\n\nInternational candidates enter four-year bachelor’s programmes via holistic international document review, and enter MS / Integrated MS-PhD / PhD tracks through professor-led research laboratories. Verify all current figures and quotas on official university pages and studyinkorea.go.kr/en/main.do.',
      },
      {
        headingEn: 'Undergraduate Korean/TOPIK Reality vs Graduate English Research Labs',
        bodyEn:
          'Language availability splits sharply by degree tier. At undergraduate level, KAIST (kaist.ac.kr/en/) and designated international colleges deliver CS coursework predominantly in English, whereas flagship comprehensive campuses — including many undergraduate lectures at Seoul National University (en.snu.ac.kr) and Seoul private universities — conduct substantial undergraduate software instruction in Korean and expect TOPIK proficiency.\n\nAt graduate level, English accessibility widens considerably: Korean CS and AI laboratories publish in international English venues, supervise theses in English, and offer English graduate seminars, though individual elective lectures may still run in Korean. Inspect the department’s live course timetable before applying.',
      },
      {
        headingEn: 'Discrete Maths, Coding Readiness & Language/GRE Credentials',
        bodyEn:
          'Admissions committees scrutinise calculus, linear algebra, discrete mathematics, probability, and programming foundations across transcripts — supplemented at graduate level by GitHub/system projects, undergraduate theses, or publications.\n\nEnglish-track applicants submit IELTS Academic, TOEFL iBT, or TEPS/PTE/Duolingo where accepted; Korean-track applicants submit TOPIK levels; and select graduate CS/AI schools accept or recommend GRE scores alongside statements of purpose and academic references. Confirm exact department rules on official portals.',
      },
      {
        headingEn: 'Contacting Korean CS/AI Lab Professors & Lab Stipend Model',
        bodyEn:
          'Master’s and PhD admissions in Korean computer science, systems, security, vision, and AI revolve around laboratory placement. Prospective graduate students review faculty lab websites at KAIST, SNU, and peer institutes and send a concise technical CV, transcript, and research-interest note ahead of formal portal filing.\n\nFaculty principal investigators frequently support admitted graduate researchers through national R&D project stipends and teaching/research assistantships, though formal admission still requires passing university graduate-committee screening. Reject any paid service claiming “guaranteed” professor acceptance.',
      },
      {
        headingEn: 'Application Timelines & Searching via Study in Korea (NIIED)',
        bodyEn:
          'South Korean international admission rounds open five to seven months ahead of the March (Spring) and September (Fall) semesters — closing much earlier than domestic schedules. Use NIIED’s Study in Korea database (studyinkorea.go.kr/en/main.do) to filter Computing and AI departments, then verify apostille/consular-legalisation rules on each university’s admissions website.',
        bullets: [
          'Define your computing focus (ML/NLP/vision, distributed systems, cybersecurity, HCI, or semiconductors/embedded)',
          'Audit individual faculty laboratory websites and recent publications, not university brand names alone',
          'Verify Korean (TOPIK) vs English lecture share on the department’s current syllabus',
          'Prepare apostilled transcripts and language scores months ahead of early international round cut-offs',
        ],
      },
      {
        headingEn: 'GKS Scholarships, Lab Assistantships & D-2 Visa Verification',
        bodyEn:
          'International CS students combine Global Korea Scholarship (GKS) embassy/university tracks on studyinkorea.go.kr, university TOPIK/GPA tuition waivers, and graduate BK21/lab research assistantships — verify current KRW terms directly on official notices.\n\nAdmitted degree students apply for South Korea’s D-2 Student Visa (and follow immigration part-time/internship permission rules before taking off-campus tech internships). Rules change frequently — this is general information, not immigration advice; verify current visa regulations on official Korean government websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can I study undergraduate Computer Science in English in South Korea?',
        answerEn:
          'KAIST (kaist.ac.kr/en/) and select international tracks teach undergraduate computing primarily in English, whereas many comprehensive Korean universities deliver a large share of undergraduate CS lectures in Korean (expecting TOPIK); graduate CS/AI labs offer broader English supervision.',
      },
      {
        questionEn: 'Should MS/PhD applicants email Korean CS or AI professors before applying?',
        answerEn:
          'Yes — graduate CS and AI education in Korea is laboratory-based, so sharing a focused CV, transcript, and research match with prospective advisors before formal graduate-portal submission is standard practice.',
      },
      {
        questionEn: 'What quantitative background do Korean CS departments check?',
        answerEn:
          'Committees check transcripts for calculus, linear algebra, probability, and programming fundamentals (plus project/research evidence for MS/PhD entry); verify exact prerequisites on each department’s admissions guide.',
      },
      {
        questionEn: 'Is the GRE compulsory for graduate CS or AI admission in South Korea?',
        answerEn:
          'Most Korean CS departments treat GRE as optional or supplementary rather than universally mandatory, though policies vary by graduate school — confirm on the official admissions booklet for your intake.',
      },
      {
        questionEn: 'Do South Korean universities operate standalone Graduate Schools of AI?',
        answerEn:
          'Yes — leading Korean research universities operate dedicated Graduate Schools of Artificial Intelligence alongside Computer Science departments; check faculty lists and admission guidelines on en.snu.ac.kr, kaist.ac.kr, and studyinkorea.go.kr.',
      },
    ],
  },

  'studying-fashion-and-beauty-design-in-south-korea': {
    descriptionEn:
      'Studying Studio Fashion Design vs Cosmetic/Beauty Science in South Korea: Hongik University & IDAS (hongik.ac.kr, idas.hongik.ac.kr), Ewha Womans University (ewha.ac.kr), portfolio vs chemistry entry, TOPIK requirements, and GKS/visa checks.',
    sections: [
      {
        headingEn: 'Separating Studio Fashion Design From Cosmetic & Beauty Formulation Science',
        bodyEn:
          'Prospective applicants searching “fashion and beauty” in South Korea must distinguish two fundamentally different academic disciplines. Fashion & Textile Design sits inside Colleges of Fine Arts, Design, or Human Ecology — training students in draping, pattern drafting, textile surface design, illustration, and runway/apparel prototyping.\n\nCosmetic Science (Beauty Chemistry / Dermocosmetics), by contrast, sits inside chemistry, biotechnology, or specialised beauty-industry faculties — teaching emulsion formulation, skin/hair biology, active-ingredient stability, and regulatory safety testing alongside separate vocational makeup/styling diplomas. Confirm curriculum modules on each school’s official website before applying.',
      },
      {
        headingEn: 'Institutional Landscape: Hongik, IDAS, Ewha & Specialist Faculties',
        bodyEn:
          'Studio fashion and textile majors run at comprehensive art-and-design anchors such as Hongik University (hongik.ac.kr/en/admissions/admissions-guide.do), Hongik’s graduate International Design School for Advanced Studies (IDAS, idas.hongik.ac.kr/idas/0402.do), and Ewha Womans University (ewha.ac.kr/ewhaen/admission/admission.do — note as a plain administrative eligibility fact that undergraduate degree admission at Ewha is open to women applicants), alongside regional and private universities listed on studyinkorea.go.kr.\n\nCosmetic-science and beauty-health degrees are housed in science, bio-convergence, or beauty-industry departments — inspect each university’s international admissions guide to see which majors admit foreign nationals.',
      },
      {
        headingEn: 'Portfolio & Practical Reviews vs Science-Transcript Screening',
        bodyEn:
          'Admission mechanics follow the discipline: fashion-design and textile departments centre selection on an original visual/garment-design portfolio, statement of creative intent, academic transcripts, language certification, and faculty interviews (or practical drawing/design evaluations).\n\nCosmetic-science majors evaluate senior-secondary chemistry, biology, and mathematics grades rather than art portfolios. Because portfolio page counts, file dimensions, originality declarations, and upload deadlines change every semester, follow the exact brief on hongik.ac.kr, idas.hongik.ac.kr, or your target school’s portal; no private prep studio can guarantee admission.',
      },
      {
        headingEn: 'Dominance of Korean-Medium Studios & TOPIK Expectations',
        bodyEn:
          'Across Korean undergraduate fashion studios (garment construction labs, critique juries, textile sourcing) and cosmetic formulation laboratories, instruction is delivered overwhelmingly in Korean, with mandatory TOPIK levels required either at application or prior to upper-year progression.\n\nEnglish-taught coursework is restricted to selected graduate design tracks (such as specific majors at IDAS) or individual international electives — verify exact TOPIK or IELTS/TOEFL requirements per major on the official admissions booklet.',
      },
      {
        headingEn: 'Evaluating Seoul Apparel & Cosmetics Sectors Without Career Hype',
        bodyEn:
          'Seoul’s domestic apparel-manufacturing ecosystem and cosmetic R&D/ODM laboratories attract international student interest as practical study context, yet graduating from a Korean design or cosmetic-science major never guarantees brand internships, E-7 work sponsorship, or commercial success.\n\nAssess departments strictly on pattern/textile studio equipment, formulation laboratories, faculty credentials, and official graduation requirements, treating any recruiter promise of “guaranteed K-fashion/K-beauty placement” as misleading.',
      },
      {
        headingEn: 'Verifying Tuition, Studio Material Costs, GKS Aid & D-2 Visas',
        bodyEn:
          'Art, studio-design, and laboratory science faculties typically carry higher semester tuition than humanities majors, plus personal fabric, prototyping, and portfolio expenses — read official KRW fee tables directly on hongik.ac.kr, ewha.ac.kr, and target school portals.\n\nCheck Global Korea Scholarship (GKS) eligibility on studyinkorea.go.kr alongside institutional TOPIK merit scholarships, and verify D-2 Student Visa rules on official Korean diplomatic websites. Rules change frequently — this is general educational guidance only, not immigration or career advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'Are undergraduate fashion design or cosmetic science majors in Korea taught in English?',
        answerEn:
          'Rarely at undergraduate level — studio critiques, pattern labs, and cosmetic chemistry labs run primarily in Korean with TOPIK requirements, while limited English options appear mostly in select graduate design schools (such as specific tracks at idas.hongik.ac.kr); verify per major officially.',
      },
      {
        questionEn: 'How do fashion-design majors differ from cosmetic-science degrees in South Korea?',
        answerEn:
          'Fashion design is a studio art/apparel major assessed via creative portfolios, whereas cosmetic science is an applied chemistry/biology discipline focused on skincare and cosmetic formulation.',
      },
      {
        questionEn: 'Is a design portfolio required for every fashion or beauty programme?',
        answerEn:
          'Studio fashion and textile departments normally require a structured design portfolio (and sometimes interviews), whereas cosmetic-science departments screen secondary chemistry/biology transcripts; follow the exact portfolio brief in the current admission guide.',
      },
      {
        questionEn: 'Which language test do Korean fashion and cosmetic departments require?',
        answerEn:
          'Korean-medium majors typically specify a TOPIK level (at entry or before graduation/upper years), while designated English graduate tracks ask for TOEFL/IELTS; check hongik.ac.kr, ewha.ac.kr, and studyinkorea.go.kr.',
      },
      {
        questionEn: 'Can international design students apply for GKS or institutional scholarships in Korea?',
        answerEn:
          'Eligible international applicants can review Global Korea Scholarship (GKS) fine-arts/science tracks on studyinkorea.go.kr and university TOPIK/GPA tuition waivers on school portals; awards are competitive and never guaranteed.',
      },
    ],
  },
};
