import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 10B Batch 2 (2026-12-06) — Institution- and field-specific differentiation
 * for 9 East & Southeast Asia guides resolving all same-region full-body Jaccard
 * overlap pairs in the 0.39–0.41 band (`nus-and-ntu-scholarships` vs `singapore-scholarships`,
 * `fudan` vs `zhejiang`, `civil-engineering-asia` vs `chemical-engineering-asia`,
 * `beihang` vs `southeast-university`, `msu-malaysia` vs `segi`, `fashion-textile-asia`
 * vs `fine-arts-asia`, `taiwan-from-india` vs `taiwan-international`, `sutd` vs `ntu`,
 * and `korea-university` vs `yonsei`).
 *
 * Strictly preserves every verified fact, `sources[]`, section/FAQ `sourceUrls[]`,
 * `lastVerified`, exact section counts, `#anchor` IDs, and `audience` tags
 * (`contentUpdated: '2026-12-06'`).
 */
export const WAVE10B_ASIA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  'nus-and-ntu-university-scholarships-for-international-students': {
    descriptionEn:
      'University-administered freshman scholarships at NUS and NTU Singapore: NUS International & S&T awards vs citizen-only Global Merit, NTU CN Yang STEM awards, automatic vs separate applications, and MOE Tuition Grant service bonds.',
    sections: [
      {
        headingEn: 'Institutional NUS & NTU Awards vs Regional ASEAN Schemes',
        bodyEn:
          'Alongside nationality-grouped regional awards such as the ASEAN Undergraduate Scholarship, both the National University of Singapore (NUS) and Nanyang Technological University (NTU) administer flagship freshman scholarships from their own undergraduate admissions offices — some open to international applicants worldwide or across Asia, and others strictly reserved for Singapore Citizens.\n\nTreat this page as a companion to the ASEAN scholarship guide and Singapore funding overview: inspect nationality and faculty rules on nus.edu.sg/oam/scholarships and ntu.edu.sg/admissions/undergraduate/scholarships before shortlisting any named award.',
      },
      {
        headingEn: 'Named Freshman Schemes & Citizen-Only Traps to Screen Out',
        bodyEn:
          'At NUS, international freshmen examine options such as the NUS International Undergraduate Scholarship and the Science & Technology Undergraduate Scholarship (targeted at eligible Asian nationalities entering qualifying computing, engineering, and science degrees) — whereas the headline NUS Global Merit Scholarship is restricted exclusively to Singapore Citizens.\n\nAt NTU, flagship university awards include the CN Yang Scholars Programme Scholarship (open across nationalities in premier science, engineering, and mathematics research tracks) alongside college- and donor-named freshman awards.',
        bullets: [
          'NUS international examples: NUS International Undergraduate Scholarship; Science & Technology Undergraduate Scholarship (Asian citizens in eligible STEM courses)',
          'Citizen-only exclusion: NUS Global Merit Scholarship is restricted to Singapore Citizens',
          'NTU cross-nationality example: CN Yang Scholars Programme Scholarship in science and engineering',
          'Verify eligible nationalities and excluded degrees (such as medicine/dentistry/law clauses) on nus.edu.sg and ntu.edu.sg',
        ],
      },
      {
        headingEn: 'Automatic Admission Screening vs Separate Essay & Interview Portals',
        bodyEn:
          'Selection workflows split across schemes: certain NUS and NTU freshman scholarships evaluate international applicants automatically from their undergraduate admissions file, whereas premier or scholar-programme awards require a separate online scholarship form, personal essays, referee appraisals, and shortlisted selection interviews.\n\nBecause scholarship submission windows frequently close on — or immediately after — your qualification’s undergraduate admission deadline, verify each scheme’s application trigger directly on the NUS OAM or NTU Undergraduate Scholarships portal.',
      },
      {
        headingEn: 'Subsidised Tuition Coverage & Multi-Year Singapore Service Bonds',
        bodyEn:
          'Award packages vary from partial tuition offsets to full subsidised tuition plus annual living, accommodation, or computer allowances — always layered on top of Singapore’s Ministry of Education (MOE) Tuition Grant (moe.gov.sg/financial-matters/tuition-grant-scheme).\n\nCritically, international recipients taking up the MOE Tuition Grant execute a three-year service bond to work for a Singapore-registered entity after graduation, and certain NUS/NTU scholarships (such as NUS Science & Technology) carry an extended six-year service bond instead. Read the exact bond duration and surety requirements before signing acceptance.',
      },
      {
        headingEn: 'Official OAM / NTU Portals & Anti-Scam Precautions',
        bodyEn:
          'Submit admission and scholarship forms solely through official NUS Office of Admissions (nus.edu.sg/oam/scholarships) and NTU Undergraduate Admissions (ntu.edu.sg/admissions/undergraduate/scholarships) portals, lining up referees and transcripts early.\n\nNeither NUS nor NTU sells seats or awards through paid intermediaries; walk away from any consultancy promising a "guaranteed Singapore scholarship". This overview is general educational information, not financial or legal advice — verify current coverage and bond terms officially.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can non-Singaporean students apply for every named NUS or NTU freshman scholarship?',
        answerEn:
          'No. While awards such as the NUS International Undergraduate Scholarship, NUS Science & Technology Undergraduate Scholarship (Asian citizens), and NTU CN Yang Scholars Programme Scholarship admit eligible international students, schemes like the NUS Global Merit Scholarship are for Singapore Citizens only; check nus.edu.sg and ntu.edu.sg.',
      },
      {
        questionEn: 'Are international applicants considered automatically or via a separate scholarship form?',
        answerEn:
          'It varies by award: some freshman scholarships screen applicants automatically during admission review, while others require a separate scholarship application, essays, references, and interviews aligned to the admission deadline.',
      },
      {
        questionEn: 'What post-graduation work bond applies to international NUS and NTU scholars?',
        answerEn:
          'International students taking the MOE Tuition Grant (moe.gov.sg) sign its Singapore-entity employment bond, and specific university scholarships can carry a longer service bond (for example six years on certain STEM schemes); verify exact bond clauses before accepting.',
      },
      {
        questionEn: 'Where are current living-allowance and tuition benefits published?',
        answerEn:
          'Exact fee coverage, hostel/living stipends, and GPA renewal conditions change by cohort and are published exclusively on nus.edu.sg/oam/scholarships and ntu.edu.sg/admissions/undergraduate/scholarships.',
      },
      {
        questionEn: 'Can a third-party agency secure a guaranteed NUS or NTU scholarship?',
        answerEn:
          'No. Legitimate NUS and NTU scholarships charge no agency fee and are never guaranteed; apply only via official university portals.',
      },
    ],
  },

  'fudan-university-admission-for-international-students': {
    descriptionEn:
      'Fudan University international admissions in Shanghai: ISO portal (iso.fudan.edu.cn & istudent.fudan.edu.cn), English-medium master’s vs HSK Chinese degrees, Fudan/Shanghai/CSC scholarships, and X1/X2 visa steps.',
    sections: [
      {
        headingEn: 'Shanghai’s Comprehensive Research Profile & Fudan ISO Scope',
        bodyEn:
          'Situated across Handan, Fenglin (medical), Zhangjiang, and Jiangwan campuses in Shanghai, Fudan University (fudan.edu.cn/en/Admission/) is one of China’s flagship comprehensive C9 research universities — renowned across clinical medicine and public health, economics and management, journalism, international politics, humanities, and natural sciences.\n\nInternational degree admissions run centrally through Fudan’s International Students Office (ISO, iso.fudan.edu.cn) rather than generic third-party brokers; verify every intake’s catalogue, tuition, and document rule directly on Fudan’s official ISO pages.',
      },
      {
        headingEn: 'Applying Directly Through Fudan’s istudent.fudan.edu.cn Portal',
        bodyEn:
          'Prospective international bachelor’s, master’s, and doctoral candidates browse annual admission brochures on iso.fudan.edu.cn/isoenglish/main.htm and submit online files on Fudan’s International Student Application System (istudent.fudan.edu.cn/apply/), tracking departmental review, interview invitations, and any hard-copy verification instructions inside one account.\n\nNo external recruiter holds special Fudan admission quotas or can "guarantee" a Shanghai offer — self-filing on istudent.fudan.edu.cn keeps your application fee and admissions correspondence directly in your hands.',
        bullets: [
          'Match your academic background to an active degree brochure on iso.fudan.edu.cn',
          'Register, upload scans, and pay the official application fee on istudent.fudan.edu.cn/apply/',
          'Track online status updates and departmental interview notices strictly within the cycle window',
        ],
      },
      {
        headingEn: 'English-Medium Postgraduate Tracks vs HSK Chinese-Taught Degrees',
        bodyEn:
          'While undergraduate study at Fudan is predominantly Chinese-taught (alongside selected English-taught undergraduate options such as MBBS/UIPE tracks where offered), Fudan delivers a substantial portfolio of English-taught master’s and doctoral degrees across economics, management/finance, data/public policy, public health, and China studies.\n\nLanguage proof follows the medium of instruction: Chinese-taught degrees require the program-specified HSK band, whereas English-medium degrees require official TOEFL or IELTS scores unless exempt through prior English-medium degree completion. Confirm the exact cut-off per school on iso.fudan.edu.cn.',
      },
      {
        headingEn: 'Fudan University Awards Alongside Chinese Government Scholarships (CSC)',
        bodyEn:
          'International funding at Fudan spans institutional freshman/postgraduate scholarships (plus Shanghai Municipal Government scholarship tracks administered via the university) and the national Chinese Government Scholarship (CSC, campuschina.org) High-Level Postgraduate / Bilateral routes.\n\nCSC Type-B candidates typically complete both Fudan’s istudent.fudan.edu.cn application and the CampusChina CSC form within the early winter window so Fudan can screen pre-admission/nomination files. Stipend tiers, tuition coverage, and deadlines shift annually — verify on iso.fudan.edu.cn and campuschina.org, and reject paid "guaranteed CSC" scams.',
      },
      {
        headingEn: 'Application Dossier, Notarised Translations & Annual Fee Verification',
        bodyEn:
          'Standard Fudan dossiers include passport bio-page scans, notarised diplomas/transcripts (translated into Chinese or English where issued in another language), a personal statement or graduate research proposal, two academic recommendation letters for postgraduate tracks, a Foreigner Physical Examination / non-criminal record where stipulated, and HSK or IELTS/TOEFL certificates (plus any undergraduate test requirements notified by ISO).\n\nBecause tuition varies sharply between liberal arts, laboratory sciences, English-taught master’s, and clinical medicine, budget strictly from the current cycle’s official Fudan ISO fee table.',
      },
      {
        headingEn: 'End-to-End Application Sequence Through Visa Paperwork',
        bodyEn:
          'Follow the specific undergraduate or graduate bulletin on iso.fudan.edu.cn step by step:',
        bullets: [
          'Select your target Fudan school/programme on iso.fudan.edu.cn and verify HSK or TOEFL/IELTS minimums',
          'Arrange notarised academic translations, study/research plan, and academic references ahead of Round-1 closing',
          'Submit your online dossier on istudent.fudan.edu.cn/apply/ and attend any scheduled online faculty interview',
          'Monitor portal status messages and complete e-acceptance / pre-enrolment steps if offered a place',
          'Use Fudan’s official Admission Notice and JW201/JW202 visa form at a Chinese embassy/consulate — general information, not immigration advice; verify current X1/X2 student-visa rules officially',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are Fudan University degrees taught in Chinese, English, or both?',
        answerEn:
          'Both: Fudan runs Chinese-medium undergraduate and graduate degrees (requiring HSK) alongside a wide suite of English-medium postgraduate and selected undergraduate tracks (requiring IELTS/TOEFL unless exempt); check iso.fudan.edu.cn per programme.',
      },
      {
        questionEn: 'Is an education agent required to apply to Fudan University?',
        answerEn:
          'No. International applicants apply directly on Fudan’s official portal (istudent.fudan.edu.cn/apply/); no agent can guarantee admission or scholarship nomination.',
      },
      {
        questionEn: 'Which scholarships support international study at Fudan?',
        answerEn:
          'Fudan administers university/municipal international scholarships and hosts Chinese Government Scholarship (CSC, campuschina.org) awards; check parallel application deadlines on iso.fudan.edu.cn and campuschina.org.',
      },
      {
        questionEn: 'Where do I confirm the required HSK level or IELTS/TOEFL score for Fudan?',
        answerEn:
          'Each Fudan school sets its own HSK band or IELTS/TOEFL minimum inside the annual ISO admission catalogue on iso.fudan.edu.cn/isoenglish/main.htm.',
      },
      {
        questionEn: 'Where does Fudan publish official international tuition fees and round deadlines?',
        answerEn:
          'Authoritative tuition tables, application fees, and intake calendars are updated each cycle on iso.fudan.edu.cn and fudan.edu.cn/en/Admission/.',
      },
    ],
  },

  'studying-civil-engineering-across-asia': {
    descriptionEn:
      'Studying Civil & Structural Engineering across East and Southeast Asia: seismic/tunnelling/transport specialisations, English-medium degrees, Washington Accord & PEB Singapore licensure checks, and shortlisting.',
    sections: [
      {
        headingEn: 'Built-Environment, Structural & Infrastructure Depth Across Asia',
        bodyEn:
          'Civil engineering — encompassing structural analysis, geotechnical/foundation mechanics, tunnelling, coastal/hydraulic systems, and mass-transit networks (distinct from chemical process/reactor engineering) — anchors major public faculties across East and Southeast Asia, shaped by megacity rail expansion, coastal reclamation, and typhoon/seismic resilience.\n\nRegional research priorities let prospective students align coursework with seismic dynamics, deep underground excavation, or urban water infrastructure.',
      },
      {
        headingEn: 'Regional Specialisation Clusters: Seismic Japan, Dense-City Hubs & Mega-Transit',
        bodyEn:
          'In Japan, decades of earthquake and tsunami mitigation shape civil curricula — exemplified by The University of Tokyo’s English-medium International Graduate Program in Civil Engineering (civil.t.u-tokyo.ac.jp/en/) spanning structural, concrete, coastal, and geotechnical engineering. Singapore (including NTU’s School of Civil and Environmental Engineering, ntu.edu.sg/cee) and Hong Kong emphasize high-rise structural design, cavern/MRT tunnelling, and urban water reclamation.\n\nMainland China operates vast bridge, high-speed-rail, and hydraulic faculties, while Malaysia, Taiwan, South Korea, Thailand, and the Philippines offer established civil BEng/MSc degrees with expanding English-medium tracks.',
        bullets: [
          'Japan (e.g. UTokyo Civil IGP) — earthquake engineering, structural resilience, tsunami/coastal mechanics',
          'Singapore (e.g. NTU CEE) & Hong Kong — tall-building structures, underground rock/soft-ground tunnelling, urban water',
          'China — long-span bridges, high-speed rail, geotechnical and hydraulic mega-infrastructure',
          'Malaysia, Taiwan, South Korea, Thailand & Philippines — accredited BEng/BSc and English-medium graduate civil tracks',
        ],
      },
      {
        headingEn: 'Confirming Full English-Medium Delivery Across Core Structural Labs',
        bodyEn:
          'While English-taught MSc/MEng and PhD civil programmes are widespread across Japan, South Korea, Taiwan, China, Singapore, Hong Kong, and Malaysia, full-English undergraduate BEng civil degrees are concentrated primarily in Singapore, Hong Kong, Malaysia, the Philippines, and selected international cohorts elsewhere.\n\nBefore applying, verify on the department’s official module syllabus that core mechanics, structural-design studios, surveying camps, and site internships — not merely graduate seminars — run in English.',
      },
      {
        headingEn: 'Calculus, Mechanics/Physics Prerequisites & Graduate Admissions',
        bodyEn:
          'Undergraduate civil admission expects strong senior-secondary calculus/mathematics and physics (mechanics) alongside IELTS or TOEFL scores where English was not your school medium. Postgraduate MSc/PhD tracks require an accredited BEng/BSc in civil or closely allied engineering, academic transcripts, references, and — for research degrees in Japan, Korea, or China — prior faculty-laboratory alignment and a research plan.\n\nCheck each university’s current intake bulletin directly rather than relying on secondary blogs.',
      },
      {
        headingEn: 'Washington Accord Degree Accreditation & Statutory PE Registration',
        bodyEn:
          'Signing structural drawings or taking statutory responsibility for public works requires professional registration, making undergraduate accreditation decisive. Many Asian accreditors (across Singapore, Hong Kong, Japan, South Korea, Malaysia, Taiwan, China, and the Philippines) are Washington Accord signatories (internationalengineeringalliance.org/accords/washington-accord), recognising substantial equivalence of accredited four-year engineering degrees.\n\nStatutory licensure itself — for example Professional Engineer registration under Singapore’s Professional Engineers Board (www1.peb.gov.sg) — remains a separate post-graduation process requiring accredited academic standing, multi-year supervised civil practice, and board exams/interviews. Verify both your specific course’s Washington Accord status and your target country’s regulator rules.',
      },
      {
        headingEn: 'Five Practice Sub-Disciplines Inside Civil Engineering',
        bodyEn:
          'Civil engineering branches into distinct technical specialisations across design consultancies, public infrastructure agencies, contractors, and academic labs; this overview describes technical domains without making salary, job-placement, or migration promises:',
        bullets: [
          'Structural engineering — reinforced concrete, steel, seismic-isolated buildings, and long-span bridges',
          'Geotechnical & underground engineering — soil/rock mechanics, deep foundations, slope stability, and tunnelling',
          'Transportation & pavement engineering — metro/rail corridors, highway geometry, and traffic systems',
          'Water resources, coastal & environmental engineering — urban hydrology, flood defences, and water treatment',
          'Construction engineering & digital project delivery (BIM, scheduling, and site safety)',
        ],
      },
      {
        headingEn: 'Shortlisting Accredited Faculties & Applying Safely',
        bodyEn:
          'Shortlist departments by matching your preferred sub-discipline (seismic, geotechnical, coastal, or transport), language of instruction, and national accreditation status against official faculty course pages.\n\nSubmit applications exclusively through official university portals, disregard paid "guaranteed admission/placement" claims, and confirm live tuition, scholarships, and student-visa steps on official institutional and government websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'Where can I study Civil Engineering in English in Asia?',
        answerEn:
          'Full-English undergraduate and graduate civil degrees run in Singapore, Hong Kong, Malaysia, and the Philippines, while Japan (e.g. UTokyo Civil IGP), South Korea, Taiwan, China, and Thailand offer extensive English-taught MSc/PhD civil tracks and selected undergraduate cohorts; verify per programme.',
      },
      {
        questionEn: 'Which technical civil sub-fields stand out across Asian destinations?',
        answerEn:
          'Japan leads in seismic and disaster-mitigation engineering, Singapore and Hong Kong specialise in high-rise structural, geotechnical, and underground tunnelling engineering, and China runs large rail/bridge/hydraulic faculties; check official department pages.',
      },
      {
        questionEn: 'How does the Washington Accord help Civil Engineering graduates?',
        answerEn:
          'Under the International Engineering Alliance’s Washington Accord (internationalengineeringalliance.org), signatory boards recognise accredited undergraduate engineering degrees as substantially equivalent for academic entry toward professional registration — always confirm that your exact course cohort holds active accreditation.',
      },
      {
        questionEn: 'Does graduating with a Civil Engineering BEng automatically make me a Professional Engineer?',
        answerEn:
          'No. Statutory licensure (for example with Singapore’s Professional Engineers Board, www1.peb.gov.sg) requires post-degree supervised engineering experience plus professional practice examinations and interviews in that jurisdiction.',
      },
      {
        questionEn: 'Where should I verify Civil Engineering tuition fees and scholarships?',
        answerEn:
          'Tuition, laboratory fees, and tuition grants/scholarships change each academic cycle and vary by citizenship; check each university’s official admissions website directly.',
      },
    ],
  },

  'beihang-university-admission-for-international-students': {
    descriptionEn:
      'Beihang University (BUAA) international admissions in Beijing: aeronautics, astronautics & computing strengths, International School routes (is.buaa.edu.cn), mandatory undergraduate CSCA exam (csca.cn), and CSC/Beijing Municipal scholarships.',
    sections: [
      {
        headingEn: 'Beijing’s Aeronautics, Astronautics & Engineering Flagship (BUAA)',
        bodyEn:
          'Headquartered in Beijing’s Haidian university corridor (with Shahe Campus), Beihang University (北京航空航天大学, abbreviated BUAA; ev.buaa.edu.cn/Admissions.htm) was founded around aeronautical and astronautical engineering and now spans mechanical, materials, automation, instrumentation, electronics, computer/software engineering, physics, and economics/management — distinct from Nanjing’s architecture-known Southeast University.\n\nIf your target discipline sits in aerospace propulsion/structures, robotics/automation, materials, or computing in China’s capital, inspect Beihang’s annual programme catalogue on is.buaa.edu.cn/en/ before applying.',
      },
      {
        headingEn: 'Centralised Pathways Inside Beihang’s International School',
        bodyEn:
          'Beihang consolidates foreign-student recruitment, scholarship screening, and online portal administration inside its dedicated International School (is.buaa.edu.cn/en/).\n\nAlongside direct four-year Bachelor’s, Master’s, and Doctoral admissions, the International School runs a one-year Foundation + Bachelor pathway (for school-leavers building Chinese/STEM readiness), non-degree Chinese language semesters, visiting/exchange study, and short winter/summer schools.',
        bullets: [
          'Centralised International School portal (is.buaa.edu.cn/en/) handling degree, foundation, and scholarship intake',
          'Academic ladders: Foundation + Bachelor, direct Bachelor’s, Master’s, PhD, exchange, and Chinese-language tracks',
          'Compare Foundation + Bachelor vs direct entry if your HSK or STEM preparation needs a bridging year',
        ],
      },
      {
        headingEn: 'Mandatory Pre-Application CSCA Exam (csca.cn) for Bachelor’s Entrants',
        bodyEn:
          'Under official Chinese admissions rules effective from the 2026/2027 intake, international candidates seeking undergraduate (Bachelor’s) admission in China must sit the China Scholastic Competency Assessment (CSCA, organised by the China Scholarship Council with Chinese university specialists; registration at csca.cn) prior to submitting their university application.\n\nCSCA assesses Chinese (Humanities or STEM stream) alongside Mathematics, Physics, and Chemistry — with Mathematics, Physics, and Chemistry offered in either Chinese or English according to your target Beihang major’s rule. Verify required CSCA subject papers, test language, and sitting dates on csca.cn and is.buaa.edu.cn/en/.',
        bullets: [
          'Compulsory from 2026/2027 for Bachelor’s applicants prior to university submission — register on csca.cn',
          'Paper structure: Chinese (Humanities or STEM track) plus Mathematics, Physics, and Chemistry',
          'Maths, Physics, and Chemistry offered in English or Chinese — match Beihang’s major-specific rule',
          'Verify current CSCA test windows and whether non-bachelor tracks are exempt on csca.cn and is.buaa.edu.cn/en/',
        ],
      },
      {
        headingEn: 'HSK for Chinese-Medium Study vs IELTS / TOEFL for English-Medium Graduate Degrees',
        bodyEn:
          'Chinese-medium degrees at Beihang require a valid HSK score at the band specified for that school, whereas Beihang’s English-taught graduate (and any notified English-medium) degrees evaluate official IELTS or TOEFL scores alongside academic transcripts, two associate-professor/professor recommendations, and a study/research proposal.\n\nBecause English-taught major lists and HSK/IELTS cut-offs update annually on ev.buaa.edu.cn/Admissions.htm and is.buaa.edu.cn/en/, verify your exact faculty’s requirement before booking language tests.',
      },
      {
        headingEn: 'Three Funding Channels: CSC, Beijing Municipal Scholarship & Beihang Awards',
        bodyEn:
          'Studying in the capital gives Beihang applicants three distinct official scholarship channels: the national Chinese Government Scholarship (CSC, campuschina.org), the Beijing Government Scholarship (BGS — a municipal tuition-support channel exclusive to Beijing institutions), and Beihang University’s own institutional scholarships.\n\nCoverage, monthly stipends, and application windows differ across CSC Type A/B, Beijing Municipal awards, and Beihang fellowships — check live calls on campuschina.org and is.buaa.edu.cn/en/.',
      },
      {
        headingEn: 'Official Tuition Verification, X1/X2 Visas & Avoiding Lookalike Portals',
        bodyEn:
          'Confirm tuition, Haidian/Shahe dormitory availability, insurance, and application fees directly on is.buaa.edu.cn/en/. Admitted degree students receive Beihang’s Admission Notice and visa form to apply for a Chinese student visa at a Chinese embassy or consulate — this is general information, not immigration advice; verify current visa rules officially.\n\nNever pay agents promising "guaranteed BUAA seats" or "guaranteed CSC scholarships", and beware commercial lookalike CSC websites — use only campuschina.org, csca.cn, and buaa.edu.cn.',
      },
    ],
    faqs: [
      {
        questionEn: 'Must international Bachelor’s applicants to Beihang sit the CSCA exam first?',
        answerEn:
          'Yes — official notices require 2026/2027+ Bachelor’s applicants in China to take the China Scholastic Competency Assessment (register at csca.cn) before applying; check required subjects and test language on csca.cn and is.buaa.edu.cn/en/.',
      },
      {
        questionEn: 'Does Beihang teach engineering and computing degrees in English?',
        answerEn:
          'Beihang’s English admissions pages list English-taught postgraduate programmes across key engineering and technical schools alongside Chinese-taught degrees; check the current year’s English-taught list on is.buaa.edu.cn/en/.',
      },
      {
        questionEn: 'Is HSK mandatory if I apply to an English-taught programme at Beihang?',
        answerEn:
          'English-taught programmes assess English proficiency (such as IELTS or TOEFL) rather than requiring HSK at admission, whereas Chinese-taught programmes require the stated HSK level; confirm per programme on is.buaa.edu.cn/en/.',
      },
      {
        questionEn: 'Do international students apply to Beihang via China’s domestic Gaokao?',
        answerEn:
          'No. Foreign citizens apply through Beihang’s International School online portal (plus CSCA for Bachelor’s entry), completely separate from China’s domestic Gaokao.',
      },
      {
        questionEn: 'Which scholarships are available specifically at Beihang in Beijing?',
        answerEn:
          'Eligible international applicants compete for the Chinese Government Scholarship (campuschina.org), the Beijing Government Scholarship for international students, and Beihang University awards — verify current terms officially and reject paid "guaranteed" offers.',
      },
    ],
  },

  'management-and-science-university-msu-admission-guide': {
    descriptionEn:
      'Management & Science University (MSU, DU019(B)) in Shah Alam, Selangor: four separate clinical schools (Medicine, Pharmacy, Dentistry, Vet Med), MQA register checks, EMGS Student Pass, and NMC India rules.',
    sections: [
      {
        headingEn: 'Shah Alam Campus (DU019(B)) & MSU’s Four-School Clinical Cluster',
        bodyEn:
          'Located at Persiaran Olahraga, Section 13, Shah Alam, Selangor (registration DU019(B); msu.edu.my) inside Greater Kuala Lumpur’s Klang Valley, Management & Science University (MSU) is a private Malaysian university distinguished from peers like SEGi by housing four separate regulated-health schools — International Medical Schools, School of Pharmacy, School of Dentistry, and School of Veterinary Medicine — alongside its Faculty of Health and Life Sciences.\n\nProgrammes operate under Malaysian Qualifications Agency (MQA, www2.mqa.gov.my/mqr/) quality assurance.',
        bullets: [
          'Status & registration: Malaysian private university (DU019(B))',
          'Main campus: Persiaran Olahraga, Section 13, Shah Alam, Selangor (Klang Valley)',
          'Signature breadth: separate schools for Medicine, Pharmacy, Dentistry, and Veterinary Medicine',
        ],
      },
      {
        headingEn: 'Published Faculties, Professional Schools & Two Graduate Schools',
        bodyEn:
          'MSU’s official website maps its academic structure across undergraduate faculties, clinical schools, and two distinct postgraduate divisions (note that MSU’s primary website omits a single founding/upgrade year, so verify historical claims directly with the university if needed):',
        bullets: [
          'Faculty of Business Management and Professional Studies (FBMP)',
          'Faculty of Information Sciences and Engineering (FISE) & Faculty of Health and Life Sciences (FHLS)',
          'International Medical Schools (IMS), School of Pharmacy, School of Dentistry, and School of Veterinary Medicine',
          'School of Education and Social Sciences (SESS) & School of Hospitality and Creative Arts (SHCA)',
          'School of Graduate Studies (SGS) and Graduate School of Management (GSM) for master’s/doctoral tracks',
        ],
      },
      {
        headingEn: 'Foundation, Diploma-to-Degree & Postgraduate Progression',
        bodyEn:
          'Across business, computing, engineering, creative arts, and health sciences, MSU pairs pre-university Foundation and three-year Diploma ladders into Honours bachelor’s degrees alongside master’s and PhD study under SGS and GSM.\n\nVerify exact intake months, credit articulation, and campus delivery directly on msu.edu.my before applying.',
      },
      {
        headingEn: 'International Offers, MQA Register Checks & EMGS VAL / Student Pass',
        bodyEn:
          'International applicants submit secondary/post-secondary transcripts and accepted English scores (such as IELTS or TOEFL) to MSU’s international admissions team, then — upon receiving an offer — process their Visa Approval Letter (VAL) and Student Pass through Education Malaysia Global Services (educationmalaysia.gov.my).\n\nBefore paying deposits, look up your exact degree code on the Malaysian Qualifications Register (www2.mqa.gov.my/mqr/) — or MQA’s Provisional Accreditation list for newer courses. This is general information, not immigration advice; verify current fees and EMGS steps officially.',
      },
      {
        headingEn: 'Indian Applicants Considering Medicine or Regulated Clinical Degrees',
        bodyEn:
          'Indian citizens or OCIs evaluating MSU’s International Medical Schools must satisfy India’s statutory pre-departure and return licensing rules — qualifying NEET-UG prior to admission, meeting all National Medical Commission (nmc.org.in) Foreign Medical Graduate Licentiate course/duration/internship conditions, and passing India’s FMGE/NExT screening before State Medical Council registration.\n\nLikewise, foreign dentistry, pharmacy, or veterinary degrees require independent clearance from India’s DCI, PCI, or VCI. Reject any agent promising "guaranteed NMC recognition" or "guaranteed FMGE pass" — this page gives no clinical or ranking advice.',
      },
      {
        headingEn: 'Suburban Shah Alam Living Within the Klang Valley Rail/Road Network',
        bodyEn:
          'Section 13 in Shah Alam places students in Selangor’s state capital with suburban campus residences and commercial amenities connected to Kuala Lumpur and Subang across the Klang Valley.\n\nCompare MSU’s official on-campus/partner residence rates and current Klang Valley living budgets directly on msu.edu.my and educationmalaysia.gov.my.',
      },
    ],
    faqs: [
      {
        questionEn: 'What distinguishes MSU academically among Malaysian private universities?',
        answerEn:
          'MSU (msu.edu.my) operates separate Schools of Medicine (IMS), Pharmacy, Dentistry, and Veterinary Medicine plus a Faculty of Health and Life Sciences alongside Business (FBMP), Computing/Engineering (FISE), Education (SESS), Hospitality/Creative Arts (SHCA), and two graduate schools.',
      },
      {
        questionEn: 'Why are third-party founding years omitted in this MSU guide?',
        answerEn:
          'MSU’s primary website does not publish a single founding/university-upgrade date and unofficial websites conflict; contact MSU directly in writing if you need official historical documentation.',
      },
      {
        questionEn: 'How do I verify MQA accreditation for a specific MSU course?',
        answerEn:
          'Search the exact qualification title under Management & Science University on the Malaysian Qualifications Register (www2.mqa.gov.my/mqr/), or MQA’s Provisional Accreditation portal for newly launched programmes.',
      },
      {
        questionEn: 'What statutory rules apply if an Indian student studies medicine at MSU?',
        answerEn:
          'Indian citizens/OCIs must qualify NEET-UG before admission, comply with NMC (nmc.org.in) foreign medical course/internship regulations, and clear India’s FMGE/NExT screening exam to register in India; no agent can guarantee recognition.',
      },
      {
        questionEn: 'How is the Malaysian Student Pass arranged for MSU?',
        answerEn:
          'International degree students obtain a Visa Approval Letter (VAL) and Student Pass coordinated through Education Malaysia Global Services (educationmalaysia.gov.my). General information only, not immigration advice — verify officially.',
      },
    ],
  },

  'studying-fashion-and-textile-design-across-asia': {
    descriptionEn:
      'Studying Fashion, Apparel & Textile Design across Asia: English-medium hubs (PolyU Hong Kong, LASALLE Singapore) vs Bunka Tokyo, garment/knit/weave studio tracks vs fashion merchandising, and portfolios.',
    sections: [
      {
        headingEn: 'Apparel, Knitwear & Textile Hubs Across East and Southeast Asia',
        bodyEn:
          'Unlike Painting, Sculpture, or Printmaking studio fine-arts degrees, Asian fashion and textile education links pattern-making, draping, knit/weave/smart-textile engineering, and garment construction directly to Asia’s global apparel supply chains and fashion capitals — led by specialist faculties in Hong Kong (such as PolyU’s School of Fashion and Textiles, polyu.edu.hk/sft/), Singapore (such as LASALLE’s BA (Hons) Fashion programs, lasalle.edu.sg/programmes/ba-hons), and Tokyo (such as Bunka Fashion College, bunka-fc.ac.jp/en/), alongside South Korea, Mainland China, Taiwan, Malaysia, Thailand, and the Philippines.\n\nThis overview compares curriculum types without ranking institutions or quoting volatile tuition fees.',
      },
      {
        headingEn: 'English-Medium Studio Degrees vs Japanese / Korean Language Tracks',
        bodyEn:
          'Full-English undergraduate and postgraduate fashion/textile degrees are concentrated in Hong Kong and Singapore (plus selected Malaysian and Philippine universities). By contrast, renowned technical garment colleges in Tokyo (including Bunka Fashion College) and Seoul deliver core pattern-making and atelier instruction predominantly in Japanese or Korean, requiring JLPT/EJU or TOPIK readiness even where international support offices exist.\n\nConfirm the studio-critique, sewing-lab, and industry-placement language directly on the official programme page before applying.',
      },
      {
        headingEn: 'Atelier Garment/Textile Design vs Fashion Business & Merchandising',
        bodyEn:
          'Fashion faculties divide curricula into two distinct tracks that require very different preparation: studio design/technology majors centre on silhouette research, flat pattern-cutting, 3D CAD/CLO draping, textile dyeing/weaving/functional materials, and runway/capsule collections, whereas fashion business majors centre on retail buying, supply-chain merchandising, luxury brand marketing, and omnichannel analytics.',
        bullets: [
          'Apparel & textile studio track: draping, pattern-cutting, garment construction, knit/weave/functional textile labs — portfolio-assessed',
          'Fashion business, buying & merchandising track: retail analytics, sourcing, brand communication, supply-chain management',
          'Hybrid polytechnic structures (such as PolyU SFT) let students pick focused specialisms — inspect module lists closely',
        ],
      },
      {
        headingEn: 'Sketchbooks, Process Portfolios, Material Swatches & Design Briefs',
        bodyEn:
          'Studio fashion and textile admissions weigh process-driven portfolios (and often timed home-design tasks + interviews): selectors look for concept research, silhouette iteration, life/observational drawing, fabric/surface experimentation, and garment or 3D construction thinking rather than polished fashion illustrations alone.\n\nBecause portfolio page caps, physical vs digital upload rules, and bespoke creative prompts change every cycle, download the current year’s portfolio brief directly from polyu.edu.hk/sft/, lasalle.edu.sg, bunka-fc.ac.jp/en/, or your target school.',
      },
      {
        headingEn: 'Inspecting Textile Workshops, Graduate Showcases & Realistic Outcomes',
        bodyEn:
          'Compare industrial sewing/knitting machinery, dye and smart-textile labs, graduate runway showcases, and credit-bearing apparel internships when shortlisting schools.\n\nApparel and luxury roles are portfolio-competitive across every Asian city, and no college or recruiter can guarantee an internship, brand job, or post-study work visa — verify tuition, material costs, and visa rules on official institutional sites.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which Asian cities offer full-English Bachelor’s degrees in Fashion and Textiles?',
        answerEn:
          'Singapore (for example LASALLE, lasalle.edu.sg) and Hong Kong (for example PolyU’s School of Fashion and Textiles, polyu.edu.hk/sft/) offer full-English Honours degrees, whereas Tokyo’s Bunka Fashion College (bunka-fc.ac.jp/en/) and most Korean colleges teach primarily in the local language; verify per course.',
      },
      {
        questionEn: 'How do Fashion Design and Fashion Merchandising/Business degrees differ?',
        answerEn:
          'Fashion/Textile Design trains garment pattern-cutting, draping, and material innovation via studio critiques and portfolios, whereas Fashion Business/Merchandising trains buying, sourcing, marketing, and retail operations.',
      },
      {
        questionEn: 'Must a fashion admissions portfolio contain sewn finished garments?',
        answerEn:
          'Not always — bachelor’s selectors prioritise research sketchbooks, observational drawing, textile/material exploration, and design development alongside any 3D or garment prototypes; check each school’s annual portfolio brief.',
      },
      {
        questionEn: 'Where do I check current tuition, studio-material fees, and scholarships?',
        answerEn:
          'Tuition, fabric/workshop levies, and merit scholarships vary by citizenship and school — verify current figures directly on each institution’s official admissions page.',
      },
    ],
  },

  'how-to-study-in-taiwan-from-india': {
    descriptionEn:
      'Step-by-step Taiwan study guide for Indian applicants: Study in Taiwan English-degree filtering, direct OIA applications, MOE Taiwan / Huayu / ICDF scholarships, TECC Resident Visa, and ARC registration.',
    sections: [
      {
        headingEn: 'Semiconductor, STEM, Management & Huayu Pathways in Taiwan',
        bodyEn:
          'For applicants applying from India, Taiwan combines English-medium and Mandarin-medium Bachelor’s, Master’s, and PhD programmes across electrical/semiconductor engineering, computer science, natural sciences, business, and design with university-affiliated Mandarin Language Centers.\n\nUse the Ministry of Education’s official Study in Taiwan portal (studyintaiwan.org) to distinguish 100% English-taught degree tracks (requiring no prior Mandarin at entry) from Mandarin-taught degrees requiring TOCFL proficiency.',
      },
      {
        headingEn: 'Step 1 — Shortlisting English-Medium vs Mandarin Tracks on Study in Taiwan',
        bodyEn:
          'Begin 8–10 months ahead of Fall (September) or Spring (February) entry by filtering the Study in Taiwan course database (studyintaiwan.org) explicitly by degree level and English-taught delivery, then cross-checking every shortlisted department’s Office of International Affairs (OIA) handbook.\n\nConfirm whether laboratory meetings, thesis supervision, and required electives are fully English-medium or expect TOCFL bands.',
        bullets: [
          'Fix degree level (BTech/BS, MS, PhD, or non-degree Mandarin) and instruction language first',
          'Cross-verify Study in Taiwan search hits against each university’s official OIA admission guideline PDF',
          'Check faculty lab pages early if applying for research-led MS or PhD engineering/science tracks',
          'Track separate Fall and Spring OIA deadlines across 3–5 shortlisted Taiwanese universities',
        ],
      },
      {
        headingEn: 'Step 2 — Direct University OIA Portals & Document Authentication',
        bodyEn:
          'Taiwanese universities run independent online international-student portals rather than a single centralised clearinghouse: Indian applicants create an account on each target university’s OIA portal, upload CBSE/ISC/state Class 12 or Indian university transcripts/degrees, passport scans, study/research plans, two references, financial proof, and IELTS/TOEFL (or TOCFL) scores.\n\nPay close attention to each university’s document-authentication timeline — admitted Indian credentials typically require attestation/authentication for Taipei Economic and Cultural Center (TECC) Resident Visa processing.',
      },
      {
        headingEn: 'Step 3 — MOE Taiwan Scholarship, Huayu Enrichment & TaiwanICDF Calls',
        bodyEn:
          'Government funding channels open in annual windows ahead of Fall intake: the MOE Taiwan Scholarship (taiwanscholarship.moe.gov.tw) supports full degree study, the MOE Huayu Enrichment Scholarship (HES) supports Mandarin-centre study, and TaiwanICDF scholarships cover designated partner-country programmes — alongside university-specific OIA tuition waivers and monthly lab stipends.\n\nAll official Taiwan scholarships are strictly secular and merit-based, never sold by agents, and require parallel submission to both the university and the designated Taiwan representative office by their published spring deadlines.',
      },
      {
        headingEn: 'Step 4 — Resident Visa Filing via TECC in India & Post-Arrival ARC',
        bodyEn:
          'Once you hold an official Taiwanese university admission letter for degree study exceeding six months, you submit a Resident Visa application (boca.gov.tw/cp-166-283-c4da3-2.html) through the designated Taipei Economic and Cultural Center (TECC) jurisdiction in India with authenticated academic documents, health-check forms, financial proof, and passport originals.\n\nWithin the statutory post-arrival window in Taiwan, degree students convert that Resident Visa into an Alien Resident Certificate (ARC) via Taiwan’s National Immigration Agency (immigration.gov.tw). This is general information, not immigration advice — verify live TECC, BOCA, and NIA checklists officially.',
        bullets: [
          'Degree study > 6 months: apply for a Resident Visa (boca.gov.tw) via the designated TECC office in India',
          'Complete authenticated diploma/transcript and BOCA health-certificate steps before visa submission',
          'Apply online/in person for your Alien Resident Certificate (ARC, immigration.gov.tw) promptly after arrival',
          'Verify live visa fees, medical forms, and ARC timelines on official .gov.tw portals',
        ],
      },
      {
        headingEn: 'Public vs Private Tuition, National Health Insurance & Work Permits',
        bodyEn:
          'National (public) research universities in Taiwan generally charge lower semester tuition than private universities, while Taipei carries higher private rent than Hsinchu, Taichung, Tainan, or Kaohsiung; enrolled ARC holders also join Taiwan’s National Health Insurance after the qualifying residency period.\n\nInternational students must obtain an official student work permit before undertaking any part-time campus or off-campus work within statutory weekly hour caps — verify current Ministry of Labor / OIA permit rules before budgeting around wages.',
      },
      {
        headingEn: 'Month-by-Month Planning Backwards From September / February Intakes',
        bodyEn:
          'For September (Fall) matriculation, sit IELTS/TOEFL or TOCFL in autumn, submit university OIA and MOE Taiwan Scholarship applications between January and March, complete Indian degree attestation and BOCA health checks upon May/June offer release, file your Resident Visa in summer, and complete ARC onboarding upon September arrival.\n\nRe-verify every university OIA and TECC deadline each cycle, as windows shift annually.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can Indian students complete an entire MS, PhD, or Bachelor’s in Taiwan in English?',
        answerEn:
          'Yes — Taiwanese national and private universities run full-English degree programmes (especially in STEM and business) searchable on studyintaiwan.org; confirm 100% English module coverage in the university’s OIA brochure.',
      },
      {
        questionEn: 'Do Indian applicants apply to Taiwan through a central portal or paid agent?',
        answerEn:
          'Neither is required: you apply directly on each Taiwanese university’s Office of International Affairs online portal (and directly to official scholarship channels on taiwanscholarship.moe.gov.tw). No agent can guarantee admission.',
      },
      {
        questionEn: 'Are Indian students with English-medium degrees exempt from IELTS/TOEFL in Taiwan?',
        answerEn:
          'Exemption rules are decided university by university: some Taiwanese OIAs waive IELTS/TOEFL for prior English-medium degrees while others require an official test score; check each target OIA handbook.',
      },
      {
        questionEn: 'Where do Indian students apply for a Taiwan student Resident Visa and ARC?',
        answerEn:
          'Degree admits apply pre-departure for a Resident Visa (boca.gov.tw) via the designated TECC representative office in India, then apply post-arrival for an Alien Resident Certificate (ARC) via immigration.gov.tw. General information, not immigration advice.',
      },
      {
        questionEn: 'Can Indian students work part-time in Taiwan on a student ARC?',
        answerEn:
          'Only after obtaining an official student work permit and staying within Taiwan’s statutory weekly term-time hour limits; verify current permit rules with your university OIA and official government portals.',
      },
    ],
  },

  'singapore-university-of-technology-and-design-admission-guide': {
    descriptionEn:
      'Singapore University of Technology and Design (SUTD) undergraduate admissions: common Freshmore Terms 1–3, ASD/EPD/ESD/CSD/DAI pillars, holistic interview review, MOE Tuition Grant, and ICA Student’s Pass.',
    sections: [
      {
        headingEn: 'Changi Design-Centric Autonomous University & Common Freshmore Year',
        bodyEn:
          'Located near Changi in eastern Singapore, the Singapore University of Technology and Design (SUTD, sutd.edu.sg) is one of Singapore’s six autonomous universities — purpose-built around studio-based interdisciplinary design and technology rather than traditional siloed engineering departments like NTU.\n\nEvery SUTD undergraduate begins in a shared three-term first-year "Freshmore" cohort covering mathematics, physical sciences, computation, design studios, and humanities before declaring a degree pillar.',
      },
      {
        headingEn: 'Five Degree Pillars Plus Compulsory HASS Breadth',
        bodyEn:
          'Following Freshmore Terms 1–3, undergraduates specialise in one of SUTD’s interdisciplinary pillars while taking mandatory Humanities, Arts and Social Sciences (HASS) modules across all years (HASS is a cross-university core requirement, not a standalone degree pillar). Confirm current pillar titles and minor tracks on sutd.edu.sg:',
        bullets: [
          'Architecture and Sustainable Design (ASD) — BSc leading into the Master of Architecture track',
          'Engineering Product Development (EPD) — hardware, robotics, healthcare, and electro-mechanical systems',
          'Engineering Systems and Design (ESD) — operations research, supply chains, financial/urban systems',
          'Information Systems Technology and Design (ISTD, sutd.edu.sg/istd/) — confers the Computer Science and Design (CSD) degree',
          'Design and Artificial Intelligence (DAI) — AI-driven product, spatial, and software design',
        ],
      },
      {
        headingEn: 'Holistic Personal-Insight Prompts, Project Evidence & Admission Conversation',
        bodyEn:
          'Unlike purely score-ranked cut-offs, SUTD evaluates every undergraduate file holistically on sutd.edu.sg/admissions/undergraduate/: alongside senior-secondary mathematics/science rigour, selectors weigh personal-insight responses, co-curricular makers/coding/design projects, referee appraisals, and a shortlisted admissions interview.\n\nDocument hands-on prototypes, Olympiad/robotics/research work, or design iterations clearly in your SUTD portal submission.',
      },
      {
        headingEn: 'International Qualifications (CBSE/ISC, IB, A-Levels) & English Proof',
        bodyEn:
          'SUTD publishes qualification-specific subject guidelines for international credentials — including Indian Class 12 (CBSE, ISC, and recognised state boards), International Baccalaureate, GCE A-Levels, and national diplomas — strongly emphasising senior mathematics and physics/computing preparation.\n\nApplicants whose schooling was not entirely in English submit IELTS, TOEFL, SAT, PTE Academic, or C1 Advanced scores per SUTD’s international qualification table on sutd.edu.sg/admissions/undergraduate/.',
      },
      {
        headingEn: 'Qualification-Specific Deadlines, MOE Tuition Grant Bond & ICA Student’s Pass',
        bodyEn:
          'International application closing dates on sutd.edu.sg/admissions/undergraduate/ track your school exam calendar (with Indian board/IB/international results uploaded promptly upon release).\n\nInternational undergraduates may apply for Singapore’s MOE Tuition Grant (moe.gov.sg/financial-matters/tuition-grant-scheme), which lowers tuition in exchange for a three-year Singapore-entity work bond, and admitted students obtain an ICA Student’s Pass (ica.gov.sg/reside/STP/apply). This is general information, not financial or immigration advice — verify current fees, bond terms, and ICA steps officially.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does SUTD’s Freshmore curriculum differ from direct-major entry at NUS or NTU?',
        answerEn:
          'All SUTD freshmen complete a common three-term Freshmore foundation in maths, science, computing, design, and HASS before declaring ASD, EPD, ESD, CSD (via ISTD), or DAI; verify current curriculum details on sutd.edu.sg.',
      },
      {
        questionEn: 'Is a formal art portfolio mandatory to apply to SUTD?',
        answerEn:
          'A traditional fine-art portfolio is not compulsory, though SUTD’s holistic application includes personal-insight responses, optional project/portfolio uploads, and shortlisted interviews evaluating design and problem-solving aptitude.',
      },
      {
        questionEn: 'Which English-language tests satisfy SUTD’s international requirement?',
        answerEn:
          'Applicants without full English-medium schooling submit accepted scores such as IELTS, TOEFL, PTE Academic, or C1 Advanced as listed on sutd.edu.sg/admissions/undergraduate/.',
      },
      {
        questionEn: 'Does SUTD publish a single minimum Class 12 or IB score cut-off?',
        answerEn:
          'No. SUTD conducts holistic cohort review combining mathematics/science grades, personal-insight responses, projects, and interviews rather than applying a single rigid cut-off.',
      },
      {
        questionEn: 'How does the MOE Tuition Grant affect international SUTD undergraduates?',
        answerEn:
          'Taking up the MOE Tuition Grant (moe.gov.sg/financial-matters/tuition-grant-scheme) subsidises SUTD tuition in exchange for a three-year post-graduation service bond with a Singapore-registered employer; verify terms officially.',
      },
    ],
  },

  'korea-university-admission-guide': {
    descriptionEn:
      'Korea University (KU) international admissions in Seoul (Anam) & Sejong: Bosung 1905 heritage, KUBS quadruple accreditation, all-English KUIS (DIS/DGKS/GOMD), OIA categories, TOPIK/IELTS, and D-2 visas.',
    sections: [
      {
        headingEn: 'Bosung 1905 Heritage, SKY Standing & Anam (Seoul) / Sejong Campuses',
        bodyEn:
          'Tracing its roots to Bosung College (founded in 1905 under Emperor Gojong’s royal grant and named Korea University in 1946; korea.edu/en/1028/subview.do), Korea University (KU) is a flagship private research institution in Korea’s "SKY" trio alongside Seoul National University and Yonsei — anchored on its Anam Campus in Seongbuk-gu, Seoul with a second Sejong Campus.\n\nSpanning roughly 18 undergraduate colleges/schools and maintaining academic-exchange partnerships with 850+ universities across 90+ countries (including Universitas 21 and APRU networks), KU recruits international students on a dedicated non-CSAT track; verify active guidelines on oia.korea.ac.kr/oia/under/admission.do.',
        bullets: [
          'Founded as Bosung College (1905), elevated as Korea University (1946); Anam (Seoul) & Sejong campuses',
          'Member of Korea’s SKY research trio with ~18 undergraduate colleges and 850+ global exchange partners',
          'Separate international admissions track outside Korea’s domestic CSAT — verify each intake on oia.korea.ac.kr',
        ],
      },
      {
        headingEn: 'Signature Faculties: Quadruple-Accredited KUBS, Media, Liberal Arts & Graduate Law',
        bodyEn:
          'Korea University Business School (KUBS, biz.korea.ac.kr/eng/user/admissions.html) holds AACSB, EQUIS, CEMS, and AAPBS accreditations alongside MBA and MS/PhD tracks. Other prominent undergraduate destinations include Media & Communication, Liberal Arts, Political Science & Economics, Engineering, Science, Informatics, Life Sciences & Biotechnology, and Art & Design.\n\nAlthough KU is historically famed for jurisprudence, Korean legal training now sits inside KU’s professional graduate School of Law — so international undergraduates enter Political Science & Economics, Liberal Arts, KUBS, or International Studies instead.',
        bullets: [
          'Korea University Business School (KUBS): AACSB, EQUIS, CEMS & AAPBS-accredited undergraduate and MBA/MS/PhD suites',
          'Flagship Seoul colleges: Media & Communication, Political Science & Economics, Liberal Arts, Informatics, and Engineering',
          'Law operates as a graduate professional School of Law rather than an undergraduate LLB major',
        ],
      },
      {
        headingEn: 'All-English Undergraduate Study at KUIS (DIS, DGKS & GOMD)',
        bodyEn:
          'International undergraduates seeking 100% English-medium coursework target KU’s College of International Studies (KUIS, int.korea.edu/kuis/under/intro.do): its Division of International Studies (DIS, founded 2002, where roughly one-third of students are international) teaches entirely in English across International Commerce, International Development & Cooperation, International Peace & Security, Area Studies, and Korean Studies.\n\nKUIS also houses the Division of Global Korean Studies (DGKS) and the Global Open Major Division (GOMD), whereas KUBS and other colleges deliver mixed English/Korean ratios that must be checked per department.',
        bullets: [
          'College of International Studies (int.korea.edu): DIS (100% English since 2002), DGKS, and GOMD',
          'DIS concentrations: International Commerce, Development & Cooperation, Peace & Security, Area & Korean Studies',
          'English-taught course share outside KUIS varies by college — confirm module availability before applying',
        ],
      },
      {
        headingEn: 'OIA International Categories (admission@korea.ac.kr), TOPIK & English Proof',
        bodyEn:
          'Undergraduate international entry is run by KU’s Office of International Affairs (International Education Team, admission@korea.ac.kr; oia.korea.ac.kr/oia/under/admission.do and korea.edu/en/1031/subview.do) across Spring and Fall intakes — classifying applicants into statutory tracks (either applicant + both parents holding foreign citizenship, or completion of all 12 years of elementary/secondary schooling outside Korea).\n\nHolistic document review evaluates apostilled/consular-legalised transcripts, study plan, references, and language proof: TOPIK (or KU Korean Center level) for Korean-track majors, or TOEFL iBT / IELTS Academic for English-medium KUIS tracks.',
        bullets: [
          'Central undergraduate OIA review (oia.korea.ac.kr, admission@korea.ac.kr); graduate review per graduate school',
          'Eligibility tracks: foreign citizenship of applicant + both parents, OR entire 12-year elementary and secondary schooling completed abroad',
          'Submit TOPIK for Korean-medium majors or TOEFL/IELTS for English-medium majors — check exact score rules per cycle',
        ],
      },
      {
        headingEn: 'Decentralised Graduate Schools, KUBS MBA/MS & Doctoral Lab Fit',
        bodyEn:
          'Master’s and PhD applicants file through KU’s Graduate School, Graduate School of International Studies, or KUBS (biz.korea.ac.kr/eng/user/admissions.html) rather than the undergraduate OIA form, supplying apostilled bachelor’s/master’s degrees, research proposals, academic references, and Korean or English test certificates.\n\nSTEM and Informatics doctoral candidates should review Anam faculty lab publications early to confirm research alignment; read your target graduate school’s current admission guideline PDF end to end.',
        bullets: [
          'Separate graduate admissions across KU Graduate School, GSIS (English-medium master’s), and KUBS MBA/MS/PhD',
          'Research master’s and PhD tracks weigh faculty research alignment and study/research proposals heavily',
          'Check apostille/consular authentication rules in the current graduate school guideline',
        ],
      },
      {
        headingEn: 'KU Global Scholarships, GKS University Track & D-2 Student Visa Checks',
        bodyEn:
          'KU awards merit-based Global Leader / freshman and continuing international tuition scholarships alongside hosting Korean Government Global Korea Scholarship (GKS, studyinkorea.go.kr/en/main.do) Embassy and University Track scholars; reject any agency charging fees for "guaranteed KU or GKS placement".\n\nAdmitted degree students use KU’s Certificate of Admission to apply for a South Korean Student (D-2) visa — this is general information, not immigration advice; verify live financial-proof and D-2 visa rules on official Korean diplomatic/immigration portals.',
        bullets: [
          'Institutional KU freshman/continuing scholarships plus GKS University & Embassy Tracks (studyinkorea.go.kr)',
          'Zero legitimate paid "guaranteed admission/scholarship" intermediaries',
          'Apply for a Korean D-2 student visa after receiving KU’s Certificate of Admission — verify immigration rules officially',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which colleges at Korea University attract the most international applicants?',
        answerEn:
          'Quadruple-accredited Korea University Business School (biz.korea.ac.kr), the all-English College of International Studies (int.korea.edu), Media & Communication, Liberal Arts, Political Science & Economics, and Informatics/Engineering lead international demand, while Law sits at the graduate professional level.',
      },
      {
        questionEn: 'Which Korea University undergraduate division teaches 100% in English?',
        answerEn:
          'The Division of International Studies (DIS) inside KU’s College of International Studies (int.korea.edu/kuis/under/intro.do) delivers an all-English bachelor’s curriculum alongside DGKS and GOMD; confirm English module ratios separately for other colleges.',
      },
      {
        questionEn: 'How do KU’s Anam and Sejong campuses differ?',
        answerEn:
          'Anam Campus in Seongbuk-gu, Seoul houses KU’s flagship colleges (including KUBS, KUIS, Liberal Arts, Media, and Engineering), while Sejong Campus operates its own distinct colleges in Sejong City — check the campus designation of your major before applying.',
      },
      {
        questionEn: 'Which office processes international undergraduate applications at KU?',
        answerEn:
          'KU’s Office of International Affairs (International Education Team, oia.korea.ac.kr/oia/under/admission.do, admission@korea.ac.kr) manages Spring and Fall international undergraduate admissions.',
      },
      {
        questionEn: 'Is TOPIK compulsory for English-medium KUIS applicants, or GKS required for admission?',
        answerEn:
          'English-medium KUIS applicants submit TOEFL or IELTS rather than TOPIK at entry (verify graduation Korean rules per cohort), and GKS (studyinkorea.go.kr) is an optional competitive government scholarship rather than an admission prerequisite.',
      },
    ],
  },
};
