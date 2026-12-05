import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 6B Batch 2 (2026-12-04) — Institutional- and country-specific
 * differentiation for 10 East & Southeast Asia hub guides resolving all Asia
 * same-region full-body Jaccard overlap pairs in the 0.47–0.50 band.
 *
 * Strictly preserves every verified fact, `sources[]`, `lastVerified`, exact
 * section counts, `#anchor` IDs, and `audience` tags (`contentUpdated: '2026-12-04'`).
 */
export const WAVE6B_ASIA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  'ewha-womans-university-admission-guide': {
    descriptionEn:
      'Ewha Womans University (Seoul, Seodaemun-gu) international admissions: female-only degree eligibility across undergraduate & General Graduate tracks, humanities/pharmacy/design strengths, OISA dossier review, TOPIK vs English options, and D-2 visa steps.',
    sections: [
      {
        headingEn: 'Ewha Womans University in Seodaemun-gu: Scale & Female-Applicant Policy',
        bodyEn:
          'Located in Seoul’s Seodaemun-gu university district, Ewha Womans University is one of South Korea’s oldest comprehensive private research universities and is widely recognized as the world’s largest women’s university.\n\nPer Ewha’s official Admissions Guide for International Applicants (isa.ewha.ac.kr), degree-seeking undergraduate and General Graduate School admissions accept female applicants exclusively, spanning major faculties in the humanities, education, pharmacy, medicine, natural sciences, and design/fine arts. Always verify active eligibility and department lists on ewha.ac.kr and isa.ewha.ac.kr.',
      },
      {
        headingEn: 'Signature Academic Faculties & Separate Professional Graduate Guides',
        bodyEn:
          'Ewha’s academic reputation is anchored in humanities and social sciences, teacher education, pharmaceutical sciences and medicine, and studio art/design alongside STEM and business.\n\nWhile Ewha’s central Office of International Student Affairs (OISA) international admissions guide governs female-only undergraduate and General Graduate School entry, Ewha’s Professional and Special Graduate Schools issue separate recruitment booklets — review the exact school’s official admissions guide before applying.',
      },
      {
        headingEn: 'Korean-Medium (TOPIK) vs English-Taught Track Requirements',
        bodyEn:
          'Most undergraduate majors and graduate departments deliver instruction in Korean and require a qualifying Test of Proficiency in Korean (TOPIK) certificate or specified Korean-language institute level, whereas designated English-taught tracks and international studies programmes evaluate IELTS Academic, TOEFL iBT, or equivalent English credentials.\n\nBecause minimum TOPIK grades and English test thresholds vary by college and intake semester (Spring vs Fall), confirm your target major’s exact language rule in Ewha’s current OISA booklet.',
      },
      {
        headingEn: 'Ewha International Scholarships & Korean Government GKS',
        bodyEn:
          'Admitted international students can compete for Ewha’s institutional international tuition scholarships as well as the Korean Government’s Global Korea Scholarship (GKS) administered via Study in Korea (studyinkorea.go.kr).\n\nAward coverage, GPA maintenance conditions, and application windows are set fresh each intake — verify terms directly on isa.ewha.ac.kr and studyinkorea.go.kr, and reject any third-party agent promising guaranteed admission or guaranteed scholarship awards.',
      },
      {
        headingEn: 'Certificate of Admission, Korean D-2 Student Visa & Arrival Planning',
        bodyEn:
          'Once admitted and enrolled, Ewha issues the Certificate of Admission used by international degree students to apply for South Korea’s D-2 student visa at a Korean embassy or consulate.\n\nThis overview provides general factual guidance rather than immigration advice — rules change frequently, so confirm D-2 documentation, apostille/consular legalisation timelines, health insurance, and Residence Card registration directly with official Korean government sources and your nearest Korean diplomatic mission.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does Ewha Womans University admit only female degree applicants?',
        answerEn:
          'Yes — Ewha’s official international admissions guide restricts undergraduate and General Graduate School degree entry to female applicants; check official Ewha pages directly if checking exchange, visiting, or specialized graduate rules.',
      },
      {
        questionEn: 'How are international applications evaluated at Ewha?',
        answerEn:
          'International Student Affairs (isa.ewha.ac.kr) conducts holistic document-based screening of transcripts, nationality/parentage eligibility, study plans, and language certificates (plus portfolios/interviews in designated arts or graduate departments).',
      },
      {
        questionEn: 'Can I study at Ewha in English without TOPIK?',
        answerEn:
          'Selected English-taught programmes admit students using IELTS or TOEFL scores, while Korean-medium majors require TOPIK proficiency. Verify your specific department’s medium of instruction in the current Ewha OISA admission guide.',
      },
      {
        questionEn: 'Where should I check Ewha tuition fees and scholarship deadlines?',
        answerEn:
          'Consult Ewha’s current International Admissions Guide on isa.ewha.ac.kr and GKS notices on studyinkorea.go.kr, as tuition and scholarship terms are updated every semester.',
      },
    ],
  },

  'hiroshima-university-admission-guide': {
    descriptionEn:
      'Hiroshima University (Higashi-Hiroshima) international admissions: English-taught undergraduate/graduate tracks, Japanese-medium EJU + secondary faculty exams, kenkyusei research-student entry, and MEXT university recommendation.',
    sections: [
      {
        headingEn: 'Comprehensive National University Structure Centered in Higashi-Hiroshima',
        bodyEn:
          'Headquartered on its expansive Higashi-Hiroshima campus in western Japan (alongside Kasumi and Higashi-Senda campuses in Hiroshima City), Hiroshima University (hiroshima-u.ac.jp/en) is a flagship Japanese national research university uniting undergraduate schools, graduate schools, research institutes, and teaching hospitals across humanities, education, law/economics, integrated arts and sciences, science, engineering, biosphere/life sciences, and medicine/dentistry/pharmaceutical sciences.\n\nBecause school reorganisations and English-track offerings evolve periodically, confirm active faculties on hiroshima-u.ac.jp/en/nyugaku.',
      },
      {
        headingEn: 'Direct English-Medium Degree Tracks (Undergraduate & Graduate)',
        bodyEn:
          'Hiroshima University operates dedicated English-medium degree programmes at both bachelor’s and postgraduate levels, enabling international students in designated interdisciplinary, peace/integrated-arts, science, and engineering tracks to complete graduation credits without Japanese-medium lecture prerequisites.\n\nAvailable English-taught majors, October versus April enrolment windows, and online versus on-campus screening procedures vary by school — check the active application guidelines on hiroshima-u.ac.jp/en/nyugaku.',
      },
      {
        headingEn: 'Japanese-Medium Undergraduate Entry: JASSO EJU + University Secondary Exam',
        bodyEn:
          'Applicants targeting Hiroshima University’s standard Japanese-taught bachelor’s faculties first sit JASSO’s Examination for Japanese University Admission for International Students (EJU, jasso.go.jp/en/ryugaku/eju/) in the subject combination prescribed by their target school.\n\nShortlisted candidates then sit Hiroshima University’s own secondary faculty examination — typically combining written subject papers and an academic interview requiring strong Japanese fluency. Verify exact EJU subject codes and valid EJU session windows in the current undergraduate prospectus.',
      },
      {
        headingEn: 'Graduate School Entrance Exams & Pre-Degree Research Students',
        bodyEn:
          'Hiroshima University’s graduate schools conduct Master’s and Doctoral entrance selections (often holding multiple examination rounds per year with school-specific written, oral, and research-proposal requirements, including English-supervisable labs).\n\nA widely used pathway for overseas graduates is applying first as a non-degree Research Student after securing prior written consent from a Hiroshima University faculty advisor, preparing inside the lab before sitting the formal degree entrance exam.',
      },
      {
        headingEn: 'MEXT Scholarship (University Recommendation) Nominations',
        bodyEn:
          'Alongside embassy-track MEXT applications filed in the student’s home country, Hiroshima University nominates selected high-achieving international candidates — predominantly at graduate/research level — under MEXT’s University Recommendation quota.\n\nEligibility rules, stipend terms, and internal nomination deadlines are set annually by MEXT and the university; verify official notices on studyinjapan.go.jp/en/ and hiroshima-u.ac.jp/en, and distrust any intermediary claiming guaranteed scholarship nomination.',
      },
      {
        headingEn: 'Language Certificates, National-University Tuition & CoE / Student Visa',
        bodyEn:
          'English-medium tracks specify TOEFL iBT, IELTS Academic, or equivalent scores, whereas Japanese-medium tracks require EJU Japanese and/or JLPT certification.\n\nHiroshima University sets tuition, admission, and examination fees under Japan’s national-university framework and publishes tuition-waiver schemes on its official portal. For admitted overseas students, the university coordinates Certificate of Eligibility (CoE) applications toward Japan’s Student residence status — general information only, not immigration advice; confirm current visa procedures with official Japanese immigration and embassy sources.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does Hiroshima University offer full bachelor’s and master’s degrees in English?',
        answerEn:
          'Yes — designated undergraduate tracks and multiple graduate schools deliver full degree curricula in English. Verify currently open English-medium programmes and intake months on hiroshima-u.ac.jp/en/nyugaku.',
      },
      {
        questionEn: 'When is JASSO’s EJU required for Hiroshima University?',
        answerEn:
          'EJU is required for standard Japanese-taught undergraduate international admissions (paired with Hiroshima University’s secondary exam), whereas English-medium and graduate tracks publish separate test criteria.',
      },
      {
        questionEn: 'How often do Hiroshima University graduate schools hold entrance exams?',
        answerEn:
          'Many graduate programmes hold more than one examination window per academic year, though exact dates, formats, and supervisor pre-consultation rules differ by graduate school — check the specific school’s page.',
      },
      {
        questionEn: 'How does the non-degree Research Student pathway work?',
        answerEn:
          'Prospective graduate students secure provisional acceptance from a Hiroshima University faculty supervisor, enrol as non-degree research students, and subsequently sit the formal Master’s or Doctoral entrance examination.',
      },
      {
        questionEn: 'Where are current Hiroshima University tuition fees and application guides posted?',
        answerEn:
          'Exclusively on Hiroshima University’s official admissions portal at hiroshima-u.ac.jp/en/nyugaku.',
      },
    ],
  },

  'xian-jiaotong-university-admission-for-international-students': {
    descriptionEn:
      'Xi’an Jiaotong University (XJTU, Shaanxi) international admissions: C9-League heritage in western China, power/mechanical/electrical engineering & management strengths, School of International Education portal, CSC scholarships, and X1/X2 visas.',
    sections: [
      {
        headingEn: 'C9-League Heritage & Western China Research Anchor in Xi’an',
        bodyEn:
          'Based in Xi’an, capital of Shaanxi Province in north-west China, Xi’an Jiaotong University (XJTU, en.xjtu.edu.cn) is a Ministry of Education key public research university and a founding member of China’s nine-university C9 League. Following its historic 1950s relocation from Shanghai to Xi’an, XJTU became western China’s flagship science and engineering powerhouse.\n\nXJTU is internationally recognized for energy and power engineering, mechanical engineering, electrical engineering, materials science, management, and economics. Confirm active international degree catalogues via XJTU’s School of International Education (sie.xjtu.edu.cn/en/).',
      },
      {
        headingEn: 'Distinguishing XJTU (Xi’an) From XJTLU (Suzhou) & Teaching Media',
        bodyEn:
          'Applicants should note that Xi’an Jiaotong University (XJTU) in Shaanxi is a standalone public C9 research university, distinct from Xi’an Jiaotong-Liverpool University (XJTLU), the Sino-British joint-venture institution in Suzhou.\n\nAt XJTU, undergraduate majors are predominantly Chinese-medium (requiring HSK certification), complemented by selected English-medium tracks and a wide portfolio of English-taught Master’s and Ph.D. engineering, science, and management programmes. Verify each programme’s language medium on sie.xjtu.edu.cn/en/.',
      },
      {
        headingEn: 'Non-Chinese Passport Eligibility, HSK & IELTS/TOEFL Benchmarks',
        bodyEn:
          'International applicants must hold valid foreign citizenship and passport credentials, meet health and conduct rules, and hold the qualifying secondary diploma (for bachelor’s) or bachelor’s/master’s degree (for postgraduate entry).\n\nChinese-medium degrees require HSK proficiency at the band specified by the school, while English-medium degrees require IELTS, TOEFL, or equivalent proof of English instruction. Confirm current minimum scores on sie.xjtu.edu.cn/en/ each cycle.',
      },
      {
        headingEn: 'Online Submission via XJTU’s School of International Education System',
        bodyEn:
          'Candidates file applications directly on XJTU’s online international-student portal — uploading passport bio-pages, notarised diplomas and transcripts, study/research proposals, language certificates, physical-examination forms, and (for Master’s/Ph.D. tracks) two academic recommendation letters.\n\nScholarship and self-financed rounds close on separate dates; apply directly through sie.xjtu.edu.cn/en/ rather than paying agents claiming “guaranteed” seats.',
      },
      {
        headingEn: 'CSC Chinese Government Scholarships & XJTU Xi’an Municipal/University Awards',
        bodyEn:
          'Tuition and campus dormitory rates vary across bachelor’s, master’s, and doctoral levels and are published annually by SIE.\n\nInternational applicants compete for Chinese Government Scholarships (via the China Scholarship Council) as well as XJTU institutional and municipal scholarships. Because award quotas, stipends, and deadlines change yearly, verify official terms on sie.xjtu.edu.cn/en/ and treat any guaranteed-funding promise as fraudulent.',
      },
      {
        headingEn: 'Admission Notice, X1 vs X2 Student Visas & Residence Permit Conversion',
        bodyEn:
          'Admitted degree students receive XJTU’s Admission Notice and visa support documentation to apply for China’s X1 visa (for study exceeding 180 days, converted into a Foreigner’s Residence Permit post-arrival) or X2 visa (for short-term study).\n\nThis is general factual information, not immigration advice — verify current X1/X2 documentation and health checks with the Chinese embassy/visa centre in your country and XJTU SIE before departure.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students study in English at Xi’an Jiaotong University?',
        answerEn:
          'Yes — XJTU’s School of International Education lists numerous English-taught Master’s and Doctoral programmes alongside selected undergraduate English-medium options. Check the active catalogue on sie.xjtu.edu.cn/en/.',
      },
      {
        questionEn: 'Which language certificate does XJTU require?',
        answerEn:
          'Chinese-taught programmes require an HSK certificate at the programme’s stated band, whereas English-taught programmes require IELTS, TOEFL, or university-recognised English proof. Verify exact thresholds on sie.xjtu.edu.cn/en/.',
      },
      {
        questionEn: 'What scholarships can international applicants apply for at XJTU?',
        answerEn:
          'Eligible candidates may apply for Chinese Government Scholarships (CSC) and XJTU university scholarships during the published scholarship window on sie.xjtu.edu.cn/en/; no third party can guarantee an award.',
      },
      {
        questionEn: 'What must Indian applicants verify if considering clinical medicine (MBBS) at XJTU?',
        answerEn:
          'Indian nationals intending to practise medicine in India must qualify NEET-UG prior to admission and comply strictly with National Medical Commission (nmc.org.in) foreign-medical-graduate course/internship regulations and NBEMS (natboard.edu.in) FMGE/NExT licensing rules.',
      },
    ],
  },

  'hong-kong-polytechnic-university-admission-guide': {
    descriptionEn:
      'Hong Kong Polytechnic University (PolyU) international non-JUPAS undergraduate admissions: scheme-based broad-discipline vs named-programme entry, School of Design portfolios, IELTS/TOEFL & international qualifications, and Hong Kong student visas.',
    sections: [
      {
        headingEn: 'PolyU’s Applied Research Profile & Direct Non-JUPAS Portal',
        bodyEn:
          'Funded through Hong Kong’s University Grants Committee, The Hong Kong Polytechnic University (PolyU, polyu.edu.hk/study/) is an English-medium public university renowned for engineering, construction and environment, School of Design, Hotel and Tourism Management, business, health sciences, and applied sciences.\n\nInternational and non-local applicants holding overseas qualifications apply directly on PolyU’s eAdmission non-JUPAS portal (separate from Hong Kong’s domestic HKDSE JUPAS system), uploading academic transcripts, predicted/final exam results, and English scores. Confirm current programme lists and fees on polyu.edu.hk/study/.',
      },
      {
        headingEn: 'Scheme-Based Broad-Discipline Admission vs Specific-Programme Entry',
        bodyEn:
          'PolyU structures undergraduate non-JUPAS entry around Departmental Scheme-Based Admissions alongside direct named-degree entry. Under a Departmental Scheme, students enter a broader academic department or discipline umbrella in Year 1, complete common foundational modules, and declare their specialized major stream afterward.\n\nCompare whether your target field admits at the scheme umbrella level or directly into a single professional degree on polyu.edu.hk/study/, as scheme titles and constituent majors are reviewed annually.',
      },
      {
        headingEn: 'International Secondary Credentials & English-Medium Requirements',
        bodyEn:
          'PolyU evaluates recognized international upper-secondary qualifications (such as GCE A-Levels, International Baccalaureate, SAT/AP, national year-12 boards, and equivalent overseas diplomas) against department-specific subject prerequisites, paired with English-proficiency evidence where required.',
      },
      {
        headingEn: 'School of Design Portfolios, Interviews & Supplemental Assessments',
        bodyEn:
          'Grades alone do not decide every PolyU offer: applicants to PolyU’s School of Design and selected professional/health/business schemes may be asked to upload creative design portfolios, complete aptitude tasks, or attend online/in-person admissions interviews.\n\nCheck portfolio specifications, file sizes, and interview windows early on your target department’s page at polyu.edu.hk/study/.',
      },
      {
        headingEn: 'Non-Local Tuition, Entry Scholarships & Hong Kong Student Visa Steps',
        bodyEn:
          'PolyU publishes annual non-local undergraduate tuition, Student Halls of Residence charges, and merit entry scholarships (some assessed automatically upon admission, others requiring separate forms) across early and main non-JUPAS rounds on polyu.edu.hk/study/.\n\nReject any agent claiming guaranteed PolyU admission or scholarship funding. Admitted non-local students apply for a Hong Kong student visa/entry permit (coordinated with PolyU sponsorship and decided by the Hong Kong Immigration Department; see studyinhongkong.edu.hk — general information only, not immigration advice; verify current government rules before acting).',
      },
    ],
    faqs: [
      {
        questionEn: 'How does PolyU’s Scheme-Based admission differ from specific-programme entry?',
        answerEn:
          'Scheme-based entry admits students into a broad departmental umbrella first so they confirm a specialized major after common foundational study, whereas specific-programme entry admits directly into one named degree. Check polyu.edu.hk/study/ for your department’s current structure.',
      },
      {
        questionEn: 'Do PolyU School of Design applicants submit a portfolio?',
        answerEn:
          'Design and selected creative/professional programmes commonly require a portfolio and/or interview alongside academic transcripts; confirm exact specifications and deadlines on polyu.edu.hk/study/.',
      },
      {
        questionEn: 'Do international students use JUPAS or PolyU’s direct portal?',
        answerEn:
          'International and overseas-qualification holders apply directly via PolyU’s non-JUPAS online admission portal rather than JUPAS.',
      },
      {
        questionEn: 'Which English proficiency exams are accepted by PolyU?',
        answerEn:
          'PolyU commonly recognises IELTS Academic, TOEFL, and specified English-medium secondary subject grades, with exact score thresholds set per programme on polyu.edu.hk/study/.',
      },
      {
        questionEn: 'Does meeting PolyU’s minimum published grade guarantee an offer?',
        answerEn:
          'No — minimum benchmarks establish eligibility for competitive holistic review (plus portfolio/interview evaluation where applicable); admission decisions rest solely with PolyU.',
      },
    ],
  },

  'mbbs-in-china-for-indian-students': {
    descriptionEn:
      'Studying English-medium Clinical Medicine (MBBS) in China as an Indian student: mandatory NEET-UG & NMC foreign-medical-graduate compliance, MOE-authorised Chinese medical universities, HSK for hospital rotations, X1 visa, and FMGE/NExT licensing in India.',
    sections: [
      {
        headingEn: 'Structure of MOE-Approved English-Medium Clinical Medicine (MBBS) in China',
        bodyEn:
          'China’s Ministry of Education authorises a defined roster of public Chinese universities to teach undergraduate Clinical Medicine (MBBS) in English to international cohorts over a multi-year curriculum culminating in a supervised clinical internship.\n\nFor Indian students, classroom lectures in English are only half the picture: before committing to any overseas medical seat, your decisive filter is whether that exact Chinese university, medium of instruction, and clinical internship structure comply fully with India’s statutory rules for returning medical graduates.\n\nThis guide provides factual regulatory and admissions orientation only — never medical, legal, or immigration advice.',
      },
      {
        headingEn: 'Mandatory India-Side Prerequisites: Qualifying NEET-UG & NMC Rules',
        bodyEn:
          'Two statutory Indian rules govern every Indian citizen pursuing medicine abroad. First, qualifying NTA’s NEET-UG (neet.nta.nic.in) prior to enrolling overseas is mandatory. Second, the National Medical Commission (NMC, nmc.org.in) enforces strict foreign-medical-graduate eligibility conditions covering medium of instruction, course and clinical internship structure, and where training is completed.\n\nRead NMC’s active public notices and regulations directly on nmc.org.in and neet.nta.nic.in before shortlisting any Chinese medical school — non-compliance can render an overseas degree ineligible for Indian medical registration.',
      },
      {
        headingEn: 'Verifying MOE Authorisation & NMC Alignment Independently',
        bodyEn:
          'Only universities explicitly authorised by China’s Ministry of Education for that academic year may enrol international students in English-taught MBBS — never enrol in unauthorised tracks promoted by private recruiters.\n\nCross-check Official Study in China (campuschina.org) listings alongside NMC’s current foreign-medical-graduate requirements on nmc.org.in, confirming language of clinical training and internship rules on official sources.',
      },
      {
        headingEn: 'Mandarin Chinese & HSK Requirements Before Hospital Rotations',
        bodyEn:
          'Although classroom lectures run in English on approved tracks, bedside clinical rotations take place in Chinese teaching hospitals serving local patients.\n\nUniversities therefore embed Chinese language study from Year 1 and typically require passing a specified HSK (Chinese proficiency test) level prior to clinical years or graduation — confirm the exact HSK requirement directly with each university.',
      },
      {
        headingEn: 'University Visa Documents, X1 Student Visa & Residence Permit',
        bodyEn:
          'Admitted long-term medical students use their admitting university’s official admission and visa-application documents to apply for China’s long-term X student visa (converted within a set post-arrival period into a study residence permit, whereas short-term study uses a separate X sub-category).\n\nThis is general information, not immigration advice — rules change frequently, so confirm current visa and residence-permit procedures with official Chinese government and consular authorities before travelling.',
      },
      {
        headingEn: 'Returning to India: FMGE / NExT Screening & State Medical Registration',
        bodyEn:
          'Holding a Chinese MBBS degree never confers automatic practice rights in India. Returning graduates must satisfy all NMC eligibility conditions, pass India’s required screening examination — the FMGE, transitioning toward the National Exit Test (NExT) administered under NBEMS (natboard.edu.in) and NMC — and complete mandatory internship and State Medical Council / NMC registration steps in India.\n\nTrack active screening and registration regulations directly on nmc.org.in and natboard.edu.in.',
      },
      {
        headingEn: 'Direct Fee Verification & Guarding Against Package Scams',
        bodyEn:
          'Obtain annual tuition, hostel, medical-insurance, and living-cost figures directly from each Chinese university’s official website rather than bundled consultancy quotes.\n\nTreat any recruiter claiming “guaranteed admission”, “guaranteed seat”, or “guaranteed India-valid degree” with large upfront fees as a red flag — verify every single claim independently on campuschina.org, nmc.org.in, neet.nta.nic.in, and natboard.edu.in.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can an Indian student join MBBS in China without qualifying NEET-UG?',
        answerEn:
          'No — qualifying NTA’s NEET-UG (neet.nta.nic.in) is mandatory for Indian students seeking admission to a foreign medical course; confirm active validity rules on neet.nta.nic.in and nmc.org.in.',
      },
      {
        questionEn: 'Why is HSK Mandarin required if the MBBS track is English-taught?',
        answerEn:
          'While classroom sciences are taught in English at MOE-authorised universities, hospital rotations involve local patients, so universities typically require Chinese study and a designated HSK level.',
      },
      {
        questionEn: 'What steps are required to practise in India after an MBBS in China?',
        answerEn:
          'Graduates must satisfy all NMC eligibility and course conditions (nmc.org.in), clear the FMGE/NExT screening examination (natboard.edu.in), and complete statutory internship and medical registration in India.',
      },
      {
        questionEn: 'How do I check whether a Chinese university is approved to teach MBBS in English?',
        answerEn:
          'Verify China’s official Ministry of Education / Study in China (campuschina.org) authorised English-medium MBBS list alongside NMC rules on nmc.org.in — never rely on an agent’s brochure.',
      },
      {
        questionEn: 'What are the main warning signs of MBBS-abroad consultancy scams?',
        answerEn:
          'Promises of “guaranteed seats”, “guaranteed admission”, or “guaranteed India-valid degrees” paired with large upfront agency fees; verify all fees and rules on official university, NMC, NEET, and NBEMS websites.',
      },
    ],
  },

  'studying-engineering-in-south-korea': {
    descriptionEn:
      'Studying undergraduate and graduate engineering in South Korea: KAIST/POSTECH full-English STEM ecosystems vs SKY/comprehensive tracks, professor-led research labs at MS/PhD level, GKS & BK21/lab stipends, and Study in Korea verification.',
    sections: [
      {
        headingEn: 'Dual Architecture of Korean Engineering Admissions (Undergraduate vs Lab-Based Graduate)',
        bodyEn:
          'South Korea hosts world-leading engineering faculties across semiconductors and microelectronics, robotics, battery/materials science, chemical engineering, civil infrastructure, shipbuilding, and electrical/computer engineering. International entry operates differently across degree levels.\n\nBachelor’s international tracks run holistic document-and-interview evaluations at the university level, whereas Master’s and Ph.D. engineering admissions revolve around individual faculty research laboratories — making lab fit and supervisor alignment central at postgraduate level. Confirm every score, fee, and deadline on official department pages.',
      },
      {
        headingEn: 'Mapping True English-Medium Engineering Coverage (KAIST/POSTECH vs Comprehensive Universities)',
        bodyEn:
          'Science-and-technology institutes such as KAIST (admission.kaist.ac.kr) and POSTECH deliver virtually their entire engineering curriculum in English, making them straightforward choices for non-Korean-speaking STEM applicants.\n\nComprehensive flagship universities — including Seoul National University (en.snu.ac.kr), Yonsei, Korea University, Hanyang, and Sungkyunkwan — offer English-taught courses and international tracks in many engineering departments, though upper-year elective availability in English varies by major. Always inspect a department’s semester-by-semester English course catalogue via studyinkorea.go.kr and the university’s own portal before applying.',
      },
      {
        headingEn: 'Undergraduate International Engineering Dossiers: Math/Science Rigour & Tests',
        bodyEn:
          'Undergraduate international committees evaluate upper-secondary mathematics, physics, and chemistry transcripts alongside language certificates — IELTS/TOEFL (or Duolingo/PTE where accepted) for English-medium majors, or TOPIK for Korean-medium majors.\n\nInstitutions such as KAIST also review standardized STEM credentials (SAT, ACT, AP, IB, or GCE A-Levels), personal essays, teacher recommendations, and online technical/admission interviews where shortlisted. Because test policies shift between Early, Regular, and Late international tracks, verify active rules on each university’s admissions portal.',
      },
      {
        headingEn: 'Graduate MS/PhD Route: Contacting Principal Investigators & Research Labs',
        bodyEn:
          'Graduate engineering in South Korea is organised around Principal Investigator (PI) research laboratories funded by national and industrial R&D grants.\n\nBefore or during the formal graduate-school application window, prospective MS and Ph.D. applicants routinely email relevant professors with a concise technical CV, transcripts, and research-interest note to check lab openings and English supervision. Formal admission still requires submitting full credentials, recommendation letters, language scores, and study plans through the university’s graduate portal — no agency can guarantee lab acceptance.',
      },
      {
        headingEn: 'Shortlisting by Technical Sub-Discipline Rather Than Headline Rankings',
        bodyEn:
          'Build your Korean engineering shortlist around concrete technical sub-fields — such as VLSI/semiconductor fabrication, autonomous systems, polymer/battery materials, or structural engineering — checking active faculty publications and lab equipment on departmental sites.\n\nFor every shortlisted department, verify three essentials early: genuine English versus Korean credit availability, international-track test/document rules, and Fall (September) versus Spring (March) application deadlines (which typically close five to six months ahead of semester start).',
      },
      {
        headingEn: 'GKS Scholarships, Lab Research Assistantships & D-2 Visa Verification',
        bodyEn:
          'International engineering students combine three main funding channels: NIIED’s Global Korea Scholarship (GKS, studyinkorea.go.kr), institutional merit tuition waivers, and — for MS/Ph.D. researchers — monthly Research Assistantship (RA) or Teaching Assistantship (TA) stipends administered through their supervisor’s lab.\n\nEveryday conversational Korean (and TOPIK for Korean-taught courses or post-study job searches) enriches campus life considerably. Admitted degree students apply for Korea’s D-2 student visa after receiving their Certificate of Admission — general information only, not immigration advice; verify current scholarship and visa rules on studyinkorea.go.kr and official Korean mission websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which Korean universities teach engineering almost entirely in English?',
        answerEn:
          'Specialized STEM universities such as KAIST and POSTECH teach the vast majority of engineering courses in English, while comprehensive universities run department-specific English tracks — verify course lists on each department’s official site.',
      },
      {
        questionEn: 'Is TOPIK mandatory for studying engineering in South Korea?',
        answerEn:
          'Korean-medium engineering majors generally require TOPIK, whereas designated English-medium programmes accept IELTS or TOEFL instead (though universities may still include basic Korean classes during the degree).',
      },
      {
        questionEn: 'Do MS and Ph.D. engineering applicants need a professor’s consent before applying?',
        answerEn:
          'In many Korean engineering graduate schools, contacting a prospective lab supervisor with your CV and research focus ahead of formal submission is strongly expected or required; check each graduate school’s official guide.',
      },
      {
        questionEn: 'Are SAT, ACT, IB, or A-Level scores required for undergraduate engineering?',
        answerEn:
          'STEM-focused institutions (such as KAIST) actively review international standardized STEM qualifications, while other universities treat them as optional supplemental credentials — confirm on each admissions portal.',
      },
      {
        questionEn: 'How are international graduate engineering students funded in Korea?',
        answerEn:
          'Through the Korean Government’s GKS scholarship (studyinkorea.go.kr), university tuition waivers, and professor-managed lab Research/Teaching Assistantships; always confirm current terms officially.',
      },
    ],
  },

  'studying-nursing-and-healthcare-in-japan': {
    descriptionEn:
      'Studying nursing and allied health sciences in Japan: 4-year Japanese-medium B.Sc. Nursing structure, hospital clinical practicums, JLPT/EJU entry, MHLW national nursing licensure, and JASSO/MEXT verification.',
    sections: [
      {
        headingEn: 'Undergraduate B.Sc. Nursing vs English-Medium Health Research in Japan',
        bodyEn:
          'Japanese national, public, and private universities — alongside specialist nursing colleges — award four-year Bachelor of Science in Nursing degrees integrating biomedical coursework with hospital and community nursing practicums.\n\nBecause bedside patient communication in hospitals requires Japanese, undergraduate pre-registration nursing degrees are delivered predominantly in Japanese, whereas English-medium opportunities cluster at Master’s and Doctoral nursing/health research levels (including faculties such as Chiba University’s School of Nursing, n.chiba-u.jp/en/). This guide covers academic pathways only, not clinical advice.',
      },
      {
        headingEn: 'JLPT, JASSO EJU & Graduate English Entry Requirements',
        bodyEn:
          'International candidates applying to Japanese-medium nursing faculties generally need strong Japanese proficiency (commonly evidenced via JLPT and/or JASSO’s EJU, depending on the university).\n\nApplicants targeting English-medium graduate or research tracks typically submit IELTS or TOEFL scores alongside academic credentials. Confirm exact JLPT/EJU or English score rules and application windows on each university’s official website and studyinjapan.go.jp/en/.',
      },
      {
        headingEn: 'Four-Year Curriculum Progression & Supervised Hospital Practicums',
        bodyEn:
          'Undergraduate nursing curricula progress from foundational sciences and nursing theory into practical laboratory skills and supervised clinical placements in hospitals and community settings arranged by the university.\n\nExact curriculum units, clinical placement hours, and progression standards are set individually by each institution.',
      },
      {
        headingEn: 'Japan’s National Nursing Examination (MHLW) & Home-Country Registration',
        bodyEn:
          'Graduating from a Japanese nursing degree does not confer an automatic licence: to practise as a nurse in Japan, graduates (and internationally trained nurses seeking Japanese licensure) must meet eligibility conditions and pass the national nursing examination administered under Japan’s Ministry of Health, Labour and Welfare (MHLW). Confirm current MHLW eligibility and exam schedules on official government sources.\n\nStudents planning to practise in India after studying abroad must separately verify recognition and registration rules with the Indian Nursing Council and the relevant State Nursing Council. No university or recruiter can guarantee licensure or employment in any country.',
      },
      {
        headingEn: 'National vs Private Tuition, MEXT/JASSO Support & Student Residence Status',
        bodyEn:
          'Annual tuition differs markedly between national and private universities and across nursing programmes; verify current fee schedules on each school’s official portal.\n\nEligible international students may apply for MEXT and JASSO scholarships (jasso.go.jp/en/) plus university tuition waivers based on published secular criteria. Admitted students obtain a Certificate of Eligibility toward Japan’s Student residence status — general information only, not immigration advice; verify current visa steps on studyinjapan.go.jp/en/ and Immigration Services Agency of Japan portals.',
      },
      {
        headingEn: 'Avoiding Unverified Nursing-Recruitment & Job-Guarantee Agencies',
        bodyEn:
          'Because international healthcare demand attracts agents advertising “guaranteed admission”, “guaranteed nursing licences”, or “guaranteed jobs abroad”, treat any fee-for-guarantee pitch as a warning sign and apply strictly through official university admissions channels.',
      },
    ],
    faqs: [
      {
        questionEn: 'Are undergraduate nursing degrees in Japan taught in English?',
        answerEn:
          'Pre-registration undergraduate nursing degrees are taught almost entirely in Japanese due to mandatory hospital patient practicums; English-medium study is primarily available in Master’s and Doctoral nursing/health research programmes.',
      },
      {
        questionEn: 'Which Japanese-language exams are used for nursing admissions?',
        answerEn:
          'Japanese-taught nursing faculties commonly assess high-level JLPT certification and/or JASSO’s EJU alongside institutional interviews — confirm exact band requirements on each university’s admissions page.',
      },
      {
        questionEn: 'How do nursing graduates obtain a licence to work in Japan?',
        answerEn:
          'Candidates must satisfy statutory eligibility and pass Japan’s National Nursing Examination administered under the Ministry of Health, Labour and Welfare (MHLW); verify current rules on official MHLW sources.',
      },
      {
        questionEn: 'Where do I verify nursing tuition and legitimate scholarships in Japan?',
        answerEn:
          'Check each university’s official tuition page alongside official MEXT and JASSO scholarship portals at studyinjapan.go.jp/en/ and jasso.go.jp/en/.',
      },
    ],
  },

  'university-of-tokyo-admission-guide': {
    descriptionEn:
      'University of Tokyo (UTokyo) international admissions: PEAK closure after Fall 2026, Global Science Course (GSC) 3rd-year transfer & new UTokyo College of Design (from 2027), Japanese-track EJU + exam, and graduate/kenkyusei routes.',
    sections: [
      {
        headingEn: 'Choosing Between UTokyo’s English-Medium & Japanese-Track Pathways',
        bodyEn:
          'The University of Tokyo (UTokyo, u-tokyo.ac.jp/en/prospective-students/) admits international students across two distinct linguistic architectures: dedicated English-medium degree programmes requiring no prior Japanese fluency, and UTokyo’s mainstream Japanese-language entrance track.\n\nCrucially for undergraduate planners, UTokyo’s long-running PEAK (Programs in English at Komaba) concluded recruitment with its final Fall 2026 cohort; active English-medium undergraduate pathways now centre on the Global Science Course (GSC) third-year science transfer track and the newly launched all-English UTokyo College of Design (design.adm.u-tokyo.ac.jp, first intake planned from 2027), alongside extensive English-taught Master’s/Ph.D. graduate schools and non-degree research-student entry.',
      },
      {
        headingEn: 'Undergraduate English Routes: GSC Transfer & UTokyo College of Design (PEAK Closed)',
        bodyEn:
          'Confirm directly on u-tokyo.ac.jp/en/prospective-students/undergraduate_english.html that PEAK is closed to new first-year applicants following its final Fall 2026 intake.\n\nToday’s English-medium undergraduate options operate through two distinct structures: the Global Science Course (GSC), which admits students who have completed at least two undergraduate science years outside Japan directly into Year 3 of UTokyo’s Faculty of Science, and the new UTokyo College of Design (design.adm.u-tokyo.ac.jp, launching from 2027). English-medium evaluations review transcripts, international standardized credentials (such as SAT, IB, or A-Levels), TOEFL/IELTS scores, essays, and references — verify active criteria on each programme’s official portal.',
      },
      {
        headingEn: 'Standard Japanese-Language Undergraduate Entrance (EJU + UTokyo Subject Exams)',
        bodyEn:
          'The majority of UTokyo’s Komaba first-year undergraduate seats fill via the April-intake Japanese-medium entrance route. International candidates on special/general Japanese tracks need near-native academic Japanese reading and writing command, typically sitting JASSO’s Examination for Japanese University Admission for International Students (EJU) followed by UTokyo’s rigorous written subject examinations and interviews.\n\nDeciding early between English-medium and Japanese-medium entry fixes your multi-year test calendar and eligible faculties.',
      },
      {
        headingEn: 'Graduate Schools & the Kenkyusei (Research Student) Stepping Stone',
        bodyEn:
          'Postgraduate admissions at UTokyo are decentralised across individual Graduate Schools (Engineering, Frontier Sciences, Information Science and Technology, Science, Economics, Public Policy, Medicine, Humanities, etc.), many offering full English-medium Master’s and Doctoral degrees.\n\nMany overseas applicants first apply as non-degree Research Students (kenkyusei), securing prior agreement from a UTokyo laboratory professor before preparing in-lab for the formal graduate school entrance examination. Read your specific Graduate School’s official application guidelines carefully.',
      },
      {
        headingEn: 'TOEFL/IELTS Scores, Certified Translations & Autumn vs April Intakes',
        bodyEn:
          'English-medium undergraduate and graduate programmes generally require official TOEFL iBT or IELTS Academic score reports alongside certified English/Japanese transcripts, graduation certificates, research/study plans, recommendation letters, and passport copies.\n\nBecause autumn (September/October) English intakes and April Japanese-track intakes close many months ahead of matriculation, build your document checklist directly from UTokyo’s prospective-students calendar.',
      },
      {
        headingEn: 'National-University Tuition Framework, MEXT/Fee Waivers & Student Visa',
        bodyEn:
          'As a national university corporation, UTokyo sets admission and annual tuition fees under Japan’s national-university framework and publishes institutional tuition-exemption schemes alongside MEXT Government Scholarships and private foundation awards on u-tokyo.ac.jp/en/prospective-students/ — reject any paid “scholarship guarantee”.\n\nAdmitted overseas students apply for Japan’s Student residence status after UTokyo processes the Certificate of Eligibility (CoE). This is general information, not immigration advice — verify current rules on official Immigration Services Agency of Japan portals.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is UTokyo’s PEAK undergraduate programme still open to new applicants?',
        answerEn:
          'No — UTokyo concluded PEAK recruitment with the Fall 2026 intake. Current English-medium undergraduate options centre on the Global Science Course (GSC, Year-3 science transfer) and the new UTokyo College of Design (planned from 2027), alongside English-taught graduate schools; confirm on u-tokyo.ac.jp/en/prospective-students/.',
      },
      {
        questionEn: 'Which UTokyo applicants need JASSO’s EJU exam?',
        answerEn:
          'EJU is generally required for Japanese-medium undergraduate international admission tracks rather than English-medium programmes — verify exact test requirements on your target programme’s page.',
      },
      {
        questionEn: 'How does UTokyo’s kenkyusei (research student) route work?',
        answerEn:
          'Overseas graduates obtain provisional supervision consent from a UTokyo professor to enrol in non-degree research-student status while preparing for the formal Master’s or Ph.D. entrance exam.',
      },
      {
        questionEn: 'How are tuition fees and scholarships structured at UTokyo?',
        answerEn:
          'Tuition follows Japan’s national-university schedule, with MEXT scholarships, UTokyo fee waivers, and foundation stipends published annually on u-tokyo.ac.jp/en/prospective-students/.',
      },
      {
        questionEn: 'Do UTokyo programmes start in April or September/October?',
        answerEn:
          'Standard Japanese-track undergraduate cohorts matriculate in April, whereas English-medium tracks and many international graduate programmes admit in autumn (September/October) or both — check your specific school’s schedule.',
      },
    ],
  },

  'mahidol-university-and-muic-admission-guide': {
    descriptionEn:
      'Mahidol University & Mahidol University International College (MUIC, Salaya/Bangkok) admissions: trimester intake rounds, English-taught bachelor’s vs faculty international tracks, TOEFL/IELTS/PTE & MUIC assessments, and Thai Non-Immigrant ED / ED Plus visas.',
    sections: [
      {
        headingEn: 'Salaya & Bangkok Campuses: MUIC vs Faculty International Tracks',
        bodyEn:
          'Anchored on its main suburban campus in Salaya (Nakhon Pathom) alongside medical and urban faculties in Bangkok, Mahidol University (mahidol.ac.th) is one of Thailand’s flagship public research universities.\n\nIts largest hub for English-medium bachelor’s education is Mahidol University International College (MUIC, muic.mahidol.ac.th), offering liberal-arts-informed undergraduate majors across business administration, creative technology/communication design, biological/physical sciences, tourism/hospitality, and humanities — complemented by separate English-taught international degrees housed inside Mahidol’s Engineering, Science, ICT, and medical/health faculties.',
      },
      {
        headingEn: 'MUIC’s Three-Trimester Academic Calendar & Rolling Intake Rounds',
        bodyEn:
          'Unlike Thai faculties operating on a traditional two-semester calendar, MUIC teaches on a three-trimester academic year — opening multiple undergraduate international admission rounds across the year.\n\nBecause round opening/closing dates and interview weeks shift every academic year, consult MUIC’s official Overseas Students admissions calendar on muic.mahidol.ac.th before preparing documents.',
      },
      {
        headingEn: 'Overseas High-School Equivalence, English Scores & MUIC Screening',
        bodyEn:
          'Overseas undergraduate applicants need completed secondary schooling recognized as equivalent to Thai Grade 12 through MUIC’s overseas/international-applicant track.\n\nApplicants whose first language or schooling medium is not English submit accepted test scores — commonly TOEFL iBT, IELTS Academic, or PTE Academic — meeting their target major’s minimum, alongside any MUIC entrance assessments, writing/English evaluations, and interviews. Verify active score tables on muic.mahidol.ac.th.',
      },
      {
        headingEn: 'Submitting Your Overseas Application Package to MUIC',
        bodyEn:
          'Compile certified secondary transcripts, graduation/equivalency certificates, passport copy, English test report, statement/portfolio items where applicable, and application fee strictly against MUIC’s published Overseas Students checklist.',
      },
      {
        headingEn: 'Direct International Programmes Outside MUIC (ICT, Engineering, Science)',
        bodyEn:
          'Applicants targeting specialized English-taught degrees run directly by Mahidol’s Faculty of Information and Communication Technology (ICT), Faculty of Engineering, or Faculty of Science apply under those faculties’ own semester calendars and direct-admission portals rather than MUIC’s trimester system — verify requirements on mahidol.ac.th.',
      },
      {
        headingEn: 'Tuition Verification, Thai Non-Immigrant ED / ED Plus Visas & Scam Warnings',
        bodyEn:
          'Program-by-program trimester/semester fees and Mahidol merit scholarships are updated annually on muic.mahidol.ac.th and mahidol.ac.th — verify figures officially.\n\nAdmitted foreign students require official Mahidol visa support letters to apply on Thailand’s official e-Visa portal (thaievisa.go.th) for either the Non-Immigrant “ED” student visa or — for eligible students enrolled at bachelor’s-degree level or above — Thailand’s Non-Immigrant “ED Plus” student visa introduced by the Thai Ministry of Foreign Affairs. This is general factual information, not immigration advice — confirm current ED / ED Plus rules on thaievisa.go.th, and reject any agent promising “guaranteed” Mahidol admission.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does MUIC relate to Mahidol University as a whole?',
        answerEn:
          'Mahidol University International College (MUIC, muic.mahidol.ac.th) is Mahidol University’s dedicated all-English undergraduate college at Salaya, operating alongside separate English-taught international programmes run by other Mahidol faculties.',
      },
      {
        questionEn: 'Why does MUIC have multiple admission windows per year?',
        answerEn:
          'MUIC operates on a three-trimester academic calendar rather than two semesters, allowing multiple scheduled undergraduate admission rounds annually — check active dates on muic.mahidol.ac.th.',
      },
      {
        questionEn: 'Which English tests are accepted for MUIC overseas admission?',
        answerEn:
          'MUIC commonly accepts TOEFL iBT, IELTS Academic, and PTE Academic at major-specific minimum scores; verify current direct-entry versus preparatory thresholds on muic.mahidol.ac.th.',
      },
      {
        questionEn: 'Does MUIC conduct its own placement test or interview?',
        answerEn:
          'Depending on your major and submitted credentials, MUIC’s admission process may include mathematics/writing assessments and an interview — confirm current requirements on the official overseas-admissions page.',
      },
      {
        questionEn: 'Where should I confirm current MUIC trimester tuition and scholarships?',
        answerEn:
          'Exclusively on muic.mahidol.ac.th and mahidol.ac.th, as fees and merit awards vary by major and academic year.',
      },
      {
        questionEn: 'Which Thai student visa applies to bachelor’s and graduate students at Mahidol?',
        answerEn:
          'Thailand issues the Non-Immigrant “ED” visa and — for eligible bachelor’s-and-above degree students — the Non-Immigrant “ED Plus” visa via thaievisa.go.th. This is general information, not immigration advice; confirm current visa eligibility with MUIC and thaievisa.go.th.',
      },
    ],
  },

  'national-cheng-kung-university-admission-guide': {
    descriptionEn:
      'National Cheng Kung University (NCKU, Tainan, Taiwan) international admissions: southern Taiwan comprehensive STEM/medical/design campus, OIA direct online portal, EMI vs Mandarin tracks, MOE/TaiwanICDF/NCKU scholarships, and Resident Visa / ARC steps.',
    sections: [
      {
        headingEn: 'NCKU in Tainan: Southern Taiwan’s Flagship Comprehensive Research Campus',
        bodyEn:
          'Situated in Tainan in southern Taiwan, National Cheng Kung University (NCKU, ncku.edu.tw) is a comprehensive public research university offering bachelor’s, master’s, and doctoral programmes across engineering, natural sciences, medicine and health, management, planning and design, social sciences, and liberal arts.\n\nFor international students seeking a major research-intensive Taiwanese university outside the Taipei metropolitan area, NCKU combines Mandarin-taught and selected English-Medium-Instruction (EMI) degrees on a large integrated campus.',
      },
      {
        headingEn: 'Checking Department-Level EMI vs Mandarin Instruction',
        bodyEn:
          'Language requirements at NCKU are set strictly at the individual department or graduate-institute level: full EMI degree tracks can be completed in English, whereas Mandarin-taught tracks require Chinese proficiency (such as TOCFL).\n\nReview every target institute’s curriculum table inside NCKU’s Office of International Affairs (OIA, oia.ncku.edu.tw) admission prospectus before applying.',
      },
      {
        headingEn: 'Applying Directly Through NCKU OIA (Separate From Domestic Taiwanese Exams)',
        bodyEn:
          'Taiwan has no single centralized application portal for all international degree applicants; overseas students apply directly to NCKU via the Office of International Affairs (oia.ncku.edu.tw) online admission portal, completely separate from Taiwan’s domestic GSAT/AST entrance routes.\n\nApplicants register an online account, select permitted department choices, upload digital dossiers, and pay the NCKU application fee for departmental faculty review.',
      },
      {
        headingEn: 'Prior-Degree Credentials, MOE Nationality Rules & Language Proof',
        bodyEn:
          'Applicants need a recognized high-school diploma for bachelor’s entry, a bachelor’s degree for master’s entry, or a master’s degree for Ph.D. entry, alongside satisfying Taiwan Ministry of Education (MOE) Regulations Regarding International Students Undertaking Studies in Taiwan (governing foreign citizenship, dual-nationality/former-ROC status, and continuous overseas residence).\n\nConfirm exact MOE nationality eligibility, GPA expectations, and TOEFL/IELTS or Mandarin score minimums in the active OIA admission brochure on oia.ncku.edu.tw.',
      },
      {
        headingEn: 'Departmental Dossier Checklists & Financial-Statement Proof',
        bodyEn:
          'Alongside authenticated diplomas/transcripts, study/research plans, recommendation letters, and language reports, check NCKU OIA’s official Required Documents table for department-specific portfolios, thesis abstracts, or financial-sufficiency statements.',
      },
      {
        headingEn: 'NCKU Distinguished International Scholarships, MOE Taiwan & TaiwanICDF Awards',
        bodyEn:
          'Tuition and credit fees follow NCKU’s published academic-year schedule.\n\nInternational admits combine external national fellowships — Taiwan’s MOE Taiwan Scholarship and the TaiwanICDF International Higher Education Scholarship Program (for partner countries; see studyintaiwan.org) — with NCKU’s own institutional international scholarships, tuition waivers, and graduate lab stipends. Verify active amounts and deadlines on oia.ncku.edu.tw and studyintaiwan.org; never pay any agent claiming a guaranteed scholarship.',
      },
      {
        headingEn: 'Fall & Spring OIA Cycles, Resident Visa & Post-Arrival ARC',
        bodyEn:
          'NCKU opens a primary Fall (September) intake window and, for participating graduate/selected departments, a Spring (February) intake window on oia.ncku.edu.tw.\n\nAdmitted students authenticate diplomas as instructed, apply for a Taiwan Resident Visa for degree study at a Taipei Economic and Cultural Office / overseas mission, and apply post-arrival for their Alien Resident Certificate (ARC). This is general information, not immigration advice — verify current visa, health-check, and ARC rules on official Taiwanese government sources before travelling.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do international students sit Taiwan’s domestic entrance exams for NCKU?',
        answerEn:
          'No — eligible foreign nationals apply via holistic dossier review directly on NCKU’s Office of International Affairs portal (oia.ncku.edu.tw), separate from domestic Taiwanese joint entrance exams.',
      },
      {
        questionEn: 'Can I complete a degree at NCKU entirely in English?',
        answerEn:
          'Yes in departments designated as English-Medium-Instruction (EMI) tracks (particularly widespread across NCKU engineering, computing, management, and science graduate institutes); check the exact medium in the current OIA prospectus.',
      },
      {
        questionEn: 'Which English tests are accepted for NCKU EMI programmes?',
        answerEn:
          'TOEFL iBT, IELTS Academic, and other OIA-listed English credentials are widely accepted, with minimum scores set per department in the NCKU OIA admission brochure.',
      },
      {
        questionEn: 'Which scholarships support international degree students at NCKU?',
        answerEn:
          'National schemes (MOE Taiwan Scholarship and TaiwanICDF Scholarship via studyintaiwan.org) alongside NCKU’s own institutional scholarships, tuition waivers, and faculty research stipends — confirm current terms on oia.ncku.edu.tw.',
      },
      {
        questionEn: 'Where are official NCKU Fall and Spring application dates posted?',
        answerEn:
          'On NCKU’s Office of International Affairs admission schedule at oia.ncku.edu.tw.',
      },
    ],
  },
};
