import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

// Wave 12B (2026-12-07) — East & Southeast Asia same-region 0.35-0.37 overlap differentiation (27 guides).
// Preserves lastVerified, Tier-1 sources, audience tags, and stable section anchors.
export const WAVE12B_ASIA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  'kanazawa-university-admission-guide': {
    descriptionEn:
      'Kanazawa University (Ishikawa, Japan) international admissions — Kakuma Campus colleges, Overseas Recommended vs Privately-Financed routes, KUGS articulation limits, EJU, and kanazawa-u.ac.jp checks.',
    sections: [
      {
        headingEn: 'National University Corporation Kanazawa University at Kakuma Campus',
        bodyEn:
          'Situated in Kakuma-cho within Kanazawa City, Ishikawa Prefecture along Japan’s Hokuriku Sea of Japan coastline, National University Corporation Kanazawa University (kanazawa-u.ac.jp/en/) operates as a comprehensive public research institution outside Tokyo and Kansai metropolitan corridors.\n\nUndergraduate and postgraduate instruction is grouped across three broad academic domains — Human and Social Sciences, Science and Engineering, and Medical, Pharmaceutical and Health Sciences — anchored around the forested Kakuma main precinct. Rather than accepting a single campus-wide international form, Kanazawa conducts programme-specific entrance screening published in official Japanese examination booklets.',
        sourceUrls: ['https://www.kanazawa-u.ac.jp/en/', 'https://www.kanazawa-u.ac.jp/en/admission/'],
      },
      {
        headingEn: 'Overseas Recommended vs Privately-Financed International routes (and KUGS)',
        bodyEn:
          'Kanazawa’s entrance examination portal (kanazawa-u.ac.jp/en/admission/) designates two primary undergraduate selection tracks for foreign nationals: Overseas Recommended International Student Admission (Zaigai Ryugakusei Suisen Nyushi) and Privately-Financed International Student Admission (Shihi Gaikokujin Ryugakusei Nyushi). Prospective candidates must download the current Boshu Yoko guidelines booklet to inspect subject combinations, notarised secondary transcripts, and filing dates.\n\nApplicants frequently encounter the acronym KUGS — Kanazawa University Global Standard (kanazawa-u.ac.jp/sgu/en/kusgu/kugs.html), which defines the institution’s graduate competency framework. Note that the KUGS Special Entrance Examination functions as a domestic high-school-to-university articulation channel connected to Kanazawa’s affiliated senior high school and KUGS pre-collegiate seminars, not a general overseas international intake.',
        bullets: [
          'Overseas Recommended International Student Admission (Zaigai Ryugakusei Suisen Nyushi)',
          'Privately-Financed International Student Admission (Shihi Gaikokujin Ryugakusei Nyushi)',
          'KUGS Special Entrance Examination — domestic high-school articulation route, not a general overseas portal',
        ],
        sourceUrls: [
          'https://www.kanazawa-u.ac.jp/en/admission/',
          'https://www.kanazawa-u.ac.jp/sgu/en/kusgu/kugs.html',
        ],
      },
      {
        headingEn: 'Teaching medium realities, including the School of International Studies',
        bodyEn:
          'First-degree cohorts at Kakuma are delivered predominantly in Japanese. Even inside the School of International Studies (sis.w3.kanazawa-u.ac.jp/en/, founded in 2008 to examine cross-border societies), English-delivered seminars sit alongside compulsory Japanese-medium lectures rather than forming an all-English bachelor’s track.\n\nEnglish-supervised degree pathways at Kanazawa appear more regularly in master’s and doctoral divisions than at freshman entry, where TOEFL iBT (valid for two years under ETS reporting policies) or IELTS Academic scores are evaluated. Audit course-delivery language college by college on kanazawa-u.ac.jp/en/ or email the relevant academic affairs desk prior to sitting tests.',
        sourceUrls: ['https://sis.w3.kanazawa-u.ac.jp/en/', 'https://www.kanazawa-u.ac.jp/en/'],
      },
      {
        headingEn: 'JASSO EJU subject combinations and secondary faculty screening',
        bodyEn:
          'Privately financed bachelor’s candidates targeting Japanese-taught schools normally submit Examination for Japanese University Admission for International Students (EJU) scores alongside JLPT proficiency evidence where stipulated, followed by Kanazawa’s school-specific written papers or oral interviews.\n\nBecause required EJU papers (Japanese as a Foreign Language, Mathematics Course 1 or 2, and Science or Japan and the World) vary across Kakuma colleges and update across cycles, register for EJU sittings only after checking your target school’s latest Boshu Yoko table on kanazawa-u.ac.jp/en/admission/.',
        sourceUrls: ['https://www.kanazawa-u.ac.jp/en/admission/'],
      },
      {
        headingEn: 'Clinical medicine language rigor and India NMC compliance',
        bodyEn:
          'Kanazawa’s medical and clinical health schools teach and examine overwhelmingly in Japanese under intense domestic and international competition; GlobalStudyBoard publishes no medical-school rankings.\n\nIndian passport holders exploring overseas clinical medicine with plans to register in India must satisfy mandatory pre-admission NEET-UG qualification, National Medical Commission (nmc.org.in) Foreign Medical Graduate Licentiate Rules (including medium-of-instruction, duration, clinical clerkship, and local Japanese licensure parity), and NBEMS FMGE/NExT screening. Reject any third-party pitch promising assured medical seats or licensure.',
        sourceUrls: ['https://www.kanazawa-u.ac.jp/en/admission/', 'https://www.nmc.org.in/'],
      },
      {
        headingEn: 'National-university JPY fees, COE processing, and official verification',
        bodyEn:
          'Annual JPY tuition, examination charges, and matriculation levies follow Japanese national-university corporation schedules and revise periodically on kanazawa-u.ac.jp/en/admission/, where post-enrolment tuition-waiver and scholarship notices are posted.\n\nMatriculating degree students obtain a Japanese Certificate of Eligibility (COE) coordinated with Kanazawa ahead of consular Student residence-status issuance. This guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on kanazawa-u.ac.jp.',
        sourceUrls: ['https://www.kanazawa-u.ac.jp/en/admission/', 'https://www.kanazawa-u.ac.jp/en/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which two official examination tracks serve overseas undergraduate applicants at Kanazawa University?',
        answerEn:
          'Kanazawa lists Overseas Recommended International Student Admission and Privately-Financed International Student Admission on kanazawa-u.ac.jp/en/admission/; download the current Japanese Boshu Yoko booklet for school-by-school eligibility and dates.',
        sourceUrls: ['https://www.kanazawa-u.ac.jp/en/admission/'],
      },
      {
        questionEn: 'Is the School of International Studies at Kanazawa taught 100% in English?',
        answerEn:
          'No — while sis.w3.kanazawa-u.ac.jp/en/ provides selected English-medium classes, undergraduate completion combines English coursework with Japanese-taught core modules. Graduate divisions host broader English-supervised study.',
        sourceUrls: ['https://sis.w3.kanazawa-u.ac.jp/en/'],
      },
      {
        questionEn: 'Can general overseas school-leavers apply via the KUGS Special Entrance Examination?',
        answerEn:
          'KUGS stands for Kanazawa University Global Standard (kanazawa-u.ac.jp/sgu/en/kusgu/kugs.html), and its KUGS Special Entrance Examination is a high-school articulation track tied to Kanazawa’s connection programme rather than a general international applicant route.',
        sourceUrls: ['https://www.kanazawa-u.ac.jp/sgu/en/kusgu/kugs.html'],
      },
      {
        questionEn: 'What hurdles confront Indian students eyeing clinical medicine at Kanazawa?',
        answerEn:
          'Clinical medicine at Kanazawa runs in Japanese, and Indian nationals intending to practise in India must independently satisfy NEET-UG, NMC Foreign Medical Graduate regulations (nmc.org.in), and FMGE/NExT licensing rules; no recruiter can promise admission or Indian recognition.',
        sourceUrls: ['https://www.nmc.org.in/', 'https://www.kanazawa-u.ac.jp/en/admission/'],
      },
      {
        questionEn: 'Where are Kanazawa University’s current JPY tuition charges and filing windows posted?',
        answerEn:
          'National-university JPY fees, tuition-exemption rules, and faculty filing calendars update each academic year on kanazawa-u.ac.jp/en/admission/.',
        sourceUrls: ['https://www.kanazawa-u.ac.jp/en/admission/'],
      },
    ],
  },

  'beihang-university-admission-for-international-students': {
    descriptionEn:
      'Beihang University (BUAA, Beijing) international admissions — Haidian & Shahe aerospace/computing faculties, International School portal (is.buaa.edu.cn), compulsory CSCA bachelor test (csca.cn), and BGS/CSC funding.',
    sections: [
      {
        headingEn: 'Aeronautics, astronautics, and computing profile at Haidian and Shahe (BUAA)',
        bodyEn:
          'Operating across Xueyuan Road in Beijing’s Haidian university district and its modern Shahe Campus, Beihang University (historically Beijing University of Aeronautics and Astronautics, BUAA; ev.buaa.edu.cn/Admissions.htm) developed as China’s dedicated aerospace engineering institution and today spans flight-vehicle propulsion, astronautics, avionics, instrumentation, materials, robotics/automation, computer/software engineering, microelectronics, physics, and management.\n\nForeign candidates targeting aerospace structures, autonomous control, or computing in Beijing should review the active major directory published each cycle on is.buaa.edu.cn/en/.',
        sourceUrls: ['https://ev.buaa.edu.cn/Admissions.htm', 'https://is.buaa.edu.cn/en/'],
      },
      {
        headingEn: 'Beihang International School portal and 1-year Foundation + Bachelor bridging',
        bodyEn:
          'Foreign-citizen recruitment, online dossier vetting, and scholarship nomination at BUAA run through the centralised International School (is.buaa.edu.cn/en/).\n\nBeyond direct four-year Bachelor’s, Master’s, and PhD matriculation, BUAA’s International School administers a one-year Foundation + Bachelor bridging curriculum (building technical Mandarin, mathematics, and physics readiness), non-degree Chinese language semesters, inter-university exchange terms, and short summer/winter academies.',
        bullets: [
          'Single BUAA International School portal (is.buaa.edu.cn/en/) managing degree, bridging, and fellowship applications',
          'Entry ladders: 1-year Foundation + Bachelor, 4-year Bachelor’s, Master’s, Doctoral, exchange, and Mandarin study',
          'Evaluate Foundation + Bachelor bridging when secondary STEM or HSK readiness requires pre-freshman strengthening',
        ],
        sourceUrls: ['https://is.buaa.edu.cn/en/'],
      },
      {
        headingEn: 'Compulsory pre-application CSCA test (csca.cn) for Bachelor’s applicants',
        bodyEn:
          'Under Chinese undergraduate intake regulations effective from the 2026/2027 academic cycle, foreign nationals applying for Bachelor’s admission must sit the China Scholastic Competency Assessment (CSCA, co-developed with the China Scholarship Council; registration at csca.cn) before lodging their BUAA portal file.\n\nCSCA tests Chinese (STEM or Humanities paper) together with Mathematics, Physics, and Chemistry — offering the three quantitative/science papers in either English or Chinese depending on your chosen Beihang school’s medium rule. Confirm exact CSCA paper combinations, sitting dates, and non-degree exemptions on csca.cn and is.buaa.edu.cn/en/.',
        bullets: [
          'Required from 2026/2027 for Bachelor’s entrants ahead of BUAA dossier submission — book on csca.cn',
          'Assessment papers: Chinese (STEM or Humanities stream) alongside Mathematics, Physics, and Chemistry',
          'Quantitative and science papers available in English or Chinese — align with BUAA’s major-specific rule',
          'Cross-check active CSCA windows and postgraduate/exchange exemptions on csca.cn and is.buaa.edu.cn/en/',
        ],
        sourceUrls: ['https://csca.cn/', 'https://is.buaa.edu.cn/en/'],
      },
      {
        headingEn: 'HSK Mandarin thresholds vs IELTS, TOEFL, DET, and GRE for English tracks',
        bodyEn:
          'Mandarin-delivered majors at BUAA require an official HSK certificate meeting the target school’s band (note that Chinese Testing International does not state a universal score-expiry period on its HSK overview, so confirm BUAA’s recency rule directly). By contrast, BUAA’s English-medium postgraduate (and designated undergraduate) programmes review IELTS Academic, TOEFL iBT (2-year ETS validity), or Duolingo English Test scores — plus GRE where requested — alongside transcripts, a research proposal, and two recommendations from associate or full professors.\n\nBecause BUAA refreshes English-delivered major lists and score floors yearly on ev.buaa.edu.cn/Admissions.htm and is.buaa.edu.cn/en/, check departmental tables prior to test registration.',
        sourceUrls: ['https://ev.buaa.edu.cn/Admissions.htm', 'https://is.buaa.edu.cn/en/'],
      },
      {
        headingEn: 'Capital funding layers: CSC, Beijing Government Scholarship (BGS), and BUAA awards',
        bodyEn:
          'Matriculating in Beijing opens three separate merit-based public and institutional funding streams: the national Chinese Government Scholarship (CSC Type A embassy and Type B university tracks via campuschina.org), the municipal Beijing Government Scholarship (BGS tuition support exclusive to Beijing campuses), and Beihang University institutional fellowships.\n\nStipend structures, tuition coverage, and nomination deadlines differ across CSC, BGS, and BUAA schemes — consult live notices on campuschina.org and is.buaa.edu.cn/en/.',
        sourceUrls: ['https://campuschina.org/', 'https://is.buaa.edu.cn/en/'],
      },
      {
        headingEn: 'RMB tuition checks, Haidian/Shahe dormitories, and X1/X2 consular visas',
        bodyEn:
          'Verify current RMB tuition rates, Haidian vs Shahe campus residence halls, compulsory medical insurance, and portal application charges on is.buaa.edu.cn/en/. Successful admits use Beihang’s Admission Notice and visa paperwork to request an X1 or X2 Chinese student visa through a Chinese embassy or visa centre.\n\nAvoid fee-charging brokers claiming assured BUAA offers or CSC awards, and submit files strictly through campuschina.org, csca.cn, and buaa.edu.cn. This guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on is.buaa.edu.cn.',
        sourceUrls: ['https://is.buaa.edu.cn/en/', 'https://campuschina.org/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Do international freshman applicants to Beihang need CSCA scores before applying?',
        answerEn:
          'Yes — from the 2026/2027 intake onward, foreign Bachelor’s candidates in China register on csca.cn to sit the China Scholastic Competency Assessment prior to submitting their university file; check BUAA’s required paper stream and test language on is.buaa.edu.cn/en/.',
        sourceUrls: ['https://csca.cn/', 'https://is.buaa.edu.cn/en/'],
      },
      {
        questionEn: 'Are English-medium aerospace, computing, and engineering degrees offered at BUAA?',
        answerEn:
          'Beihang publishes English-delivered Master’s and Doctoral tracks (plus notified undergraduate options) across its aerospace, mechanical, electronics, and computing schools; inspect the current intake catalogue on is.buaa.edu.cn/en/.',
        sourceUrls: ['https://is.buaa.edu.cn/en/', 'https://ev.buaa.edu.cn/Admissions.htm'],
      },
      {
        questionEn: 'Must applicants to BUAA’s English-delivered postgraduate tracks hold an HSK certificate at entry?',
        answerEn:
          'English-medium BUAA programmes screen English proficiency (such as IELTS Academic or TOEFL iBT) at admission rather than HSK, whereas Mandarin-taught programmes enforce school-specific HSK bands; confirm rules on is.buaa.edu.cn/en/.',
        sourceUrls: ['https://is.buaa.edu.cn/en/'],
      },
      {
        questionEn: 'Do foreign passport holders sit China’s domestic Gaokao to enter Beihang University?',
        answerEn:
          'No — foreign citizens apply through BUAA’s International School online system (paired with CSCA for undergraduate entry), separate from China’s domestic Gaokao.',
        sourceUrls: ['https://is.buaa.edu.cn/en/', 'https://csca.cn/'],
      },
      {
        questionEn: 'Which three scholarship channels support international students at Beihang in Beijing?',
        answerEn:
          'Eligible candidates compete on merit for the Chinese Government Scholarship (campuschina.org), the municipal Beijing Government Scholarship, and BUAA institutional fellowships — reject any paid placement assurance.',
        sourceUrls: ['https://campuschina.org/', 'https://is.buaa.edu.cn/en/'],
      },
    ],
  },

  'robotics-and-mechatronics-engineering-across-asia': {
    descriptionEn:
      'Robotics and mechatronics engineering degrees across Asia — kinematics, embedded control & SLAM curricula, NTU Singapore RRC cross-school model, UTokyo/KAIST hubs, and Washington Accord checks.',
    sections: [
      {
        headingEn: 'Electro-mechanical integration, feedback control, and autonomous systems',
        bodyEn:
          'Mechatronics integrates precision mechanical linkages, power electronics, sensor-actuator arrays, microcontroller firmware, and closed-loop control theory into unified machines. Robotics extends that electro-mechanical core to articulated industrial manipulators, surgical tele-operators, autonomous mobile platforms, and aerial vehicles capable of perceiving and acting within physical environments.\n\nAsian universities package the discipline in three distinct academic formats: standalone BEng/BSc Mechatronics or Robotics degrees, upper-year concentration tracks embedded inside Mechanical or Electrical/Electronic Engineering faculties, and research-intensive MSc/MEng cohorts.',
        sourceUrls: [
          'https://www.ntu.edu.sg/mae/research/research-focus/robotics-automation',
          'https://www.ntu.edu.sg/rrc/about-us',
        ],
      },
      {
        headingEn: 'Cross-faculty robotics institutes across Japan, Korea, Singapore, Taiwan, and China',
        bodyEn:
          'Because autonomous hardware straddles solid mechanics, circuit design, and machine perception simultaneously, leading Asian campuses often coordinate robotics laboratories inside university-wide interdisciplinary centres while degree conferral remains anchored in a host engineering school.\n\nRegional research clusters operate in Japan, South Korea, Singapore, Taiwan, and mainland China; always inspect faculty laboratory rosters and module syllabi rather than relying on institutional headlines.',
        bullets: [
          'Japan — humanoid, manipulator, and field-robotics laboratories at The University of Tokyo (u-tokyo.ac.jp/en/) and Kyoto University',
          'South Korea — control, legged-locomotion, and autonomous-system groups at KAIST in Daejeon (kaist.ac.kr/en/) and Seoul National University',
          'Singapore — NUS and NTU; ntu.edu.sg/rrc/about-us documents NTU’s Robotics Research Centre as Singapore’s first interdisciplinary robotics research centre',
          'Taiwan and mainland China — automation and mechatronic systems divisions at National Taiwan University and Tsinghua University',
        ],
        sourceUrls: [
          'https://www.ntu.edu.sg/rrc/about-us',
          'https://www.u-tokyo.ac.jp/en/',
          'https://www.kaist.ac.kr/en/',
        ],
      },
      {
        headingEn: 'Case study in cross-school governance: NTU Singapore’s Robotics Research Centre',
        bodyEn:
          'NTU Singapore’s Robotics Research Centre (RRC, ntu.edu.sg/rrc/about-us) illustrates how interdisciplinary robotics governance operates in practice. Founded in 1994 at university level and hosted within the School of Mechanical and Aerospace Engineering (ntu.edu.sg/mae/research/research-focus/robotics-automation), RRC brings together academic investigators from mechanical, electrical and electronic, and computer engineering.\n\nRRC’s published portfolio spans surgical and medical robotics, neuro-rehabilitation and assistive devices, social human-robot interaction, industrial manipulators, autonomous land vehicles, biomimetic mechanisms, and unmanned aerial vehicles. Because "robotics" at one laboratory means hospital rehabilitation exoskeletons and at another means factory kinematics, verify active supervisor themes on official school portals before applying.',
        sourceUrls: [
          'https://www.ntu.edu.sg/rrc/about-us',
          'https://www.ntu.edu.sg/mae/research/research-focus/robotics-automation',
        ],
      },
      {
        headingEn: 'Four-year BEng freshman entry vs specialised MSc/MEng admissions',
        bodyEn:
          'Freshman undergraduate entry builds calculus, linear algebra, Newtonian mechanics, and C/C++ programming from Year 1, evaluating upper-secondary Physics and Mathematics credentials (GCE A-Levels, IB Diploma, national Class XII boards, plus SAT/ACT/AP at campuses such as NTU, NUS, KAIST, or UTokyo PEAK, or EJU for Japanese-medium tracks) alongside TOEFL iBT (24-month ETS validity) or IELTS Academic.\n\nPostgraduate MSc and MEng robotics tracks admit graduates holding prior mechanical, electrical, mechatronic, or hardware-oriented computer engineering bachelor’s degrees, occasionally requesting GRE General scores (reportable for five years). Check exact prerequisite tables per intake on u-tokyo.ac.jp/en/, kaist.ac.kr/en/, and ntu.edu.sg.',
        sourceUrls: [
          'https://www.ntu.edu.sg/mae/research/research-focus/robotics-automation',
          'https://www.kaist.ac.kr/en/',
          'https://www.u-tokyo.ac.jp/en/',
        ],
      },
      {
        headingEn: 'Core mechatronic laboratory modules and hardware capstone builds',
        bodyEn:
          'Rigorous mechatronics curricula require hands-on bench hours with oscilloscopes, servo drives, ROS middleware, and rapid-prototyping workshops culminating in a multi-semester hardware-integration capstone.',
        bullets: [
          'Rigid-body kinematics, spatial transformations, and multibody dynamics',
          'Linear state-space and PID feedback control systems',
          'Microcontroller firmware, real-time embedded architectures, and power drives',
          'Piezoelectric/optical sensors, pneumatic/electric actuators, and signal conditioning',
          'Robot Operating System (ROS) software, LiDAR/computer-vision SLAM, and path planning',
          'CAD/FEA mechanical prototyping and integrated mechatronic capstone fabrication',
        ],
        sourceUrls: ['https://www.ntu.edu.sg/mae/research/research-focus/robotics-automation'],
      },
      {
        headingEn: 'Industrial automation, medical-device R&D, and doctoral trajectories',
        bodyEn:
          'Mechatronics alumni contribute across semiconductor wafer-handling automation, precision manufacturing, warehouse autonomous mobile robots, surgical-device R&D, aerospace actuation, and doctoral control-systems research.\n\nHiring conditions reflect individual technical portfolios, local language fluency, and national work-pass regulations; GlobalStudyBoard publishes no salary projections or placement claims.',
        sourceUrls: [
          'https://www.ntu.edu.sg/rrc/about-us',
          'https://www.kaist.ac.kr/en/',
        ],
      },
      {
        headingEn: 'Washington Accord engineering accreditation and student-visa verification',
        bodyEn:
          'Candidates seeking eventual chartered or professional-engineer licensure across borders should verify whether their specific BEng title holds accreditation from a signatory board under the International Engineering Alliance’s Washington Accord (internationalengineeringalliance.org/accords/washington-accord).\n\nSubmit dossiers directly through university portals — no external recruiter can promise admission or fellowships. This guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on internationalengineeringalliance.org and your target university’s official domain.',
        sourceUrls: [
          'https://www.internationalengineeringalliance.org/accords/washington-accord',
          'https://www.ntu.edu.sg/rrc/about-us',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do mechatronics curricula differ in scope from dedicated robotics degrees?',
        answerEn:
          'Mechatronics covers electro-mechanical sensor, actuator, embedded-computing, and feedback-control integration across all smart machinery, whereas robotics focuses those disciplines specifically on articulated manipulators and autonomous mobile or medical machines.',
        sourceUrls: ['https://www.ntu.edu.sg/mae/research/research-focus/robotics-automation'],
      },
      {
        questionEn: 'Which undergraduate backgrounds qualify for an MSc in Robotics in Asia?',
        answerEn:
          'Graduate schools commonly consider bachelor’s degrees in mechanical, electrical/electronic, mechatronic, aerospace, or hardware-grounded computer engineering showing multivariable calculus, linear algebra, and programming; check exact prerequisites on kaist.ac.kr/en/ or ntu.edu.sg.',
        sourceUrls: ['https://www.kaist.ac.kr/en/', 'https://www.ntu.edu.sg/rrc/about-us'],
      },
      {
        questionEn: 'Why do universities like NTU host robotics inside a cross-school centre while degrees sit in a school?',
        answerEn:
          'Because robotics unites mechanical mechanics, electronic circuits, and AI perception, centres such as NTU’s RRC (ntu.edu.sg/rrc/about-us) coordinate multi-faculty labs while an academic school like Mechanical and Aerospace Engineering confers the accredited degree.',
        sourceUrls: ['https://www.ntu.edu.sg/rrc/about-us'],
      },
      {
        questionEn: 'How do I check cross-border engineering recognition for an Asian mechatronics bachelor’s degree?',
        answerEn:
          'Inspect whether the exact undergraduate degree code is accredited by a national engineering signatory listed under the Washington Accord on internationalengineeringalliance.org/accords/washington-accord.',
        sourceUrls: ['https://www.internationalengineeringalliance.org/accords/washington-accord'],
      },
    ],
  },

  'materials-science-and-engineering-across-asia': {
    descriptionEn:
      'Materials Science and Engineering (MSE) across Asia — crystal structure & SEM/TEM characterisation, lateral entry from BSc Physics/Chemistry, HKUST Advanced Materials, NUS/KAIST/Tsinghua hubs.',
    sections: [
      {
        headingEn: 'Structure-processing-property science across metals, ceramics, polymers, and wafers',
        bodyEn:
          'Materials Science and Engineering (MSE) investigates how atomic bonding, crystal defects, microstructure, and thermal-mechanical synthesis govern the macroscopic behaviour of alloys, structural ceramics, polymers, thin-film semiconductors, composites, and low-dimensional nanomaterials.\n\nUnlike downstream device branches such as circuit design or structural civil engineering, MSE engineers the underlying solid-state matter — battery cathodes, wide-bandgap semiconductor substrates, aerospace superalloys, and resorbable biomedical scaffolds.',
        sourceUrls: [
          'https://seng.hkust.edu.hk/faculty-and-research/sra-advanced-materials',
          'https://seng.hkust.edu.hk/',
        ],
      },
      {
        headingEn: 'Postgraduate lateral entry for BSc Physics and BSc Chemistry graduates',
        bodyEn:
          'A decisive advantage often overlooked by pure-science undergraduates is MSE’s receptiveness at MSc and PhD entry to candidates who hold non-engineering first degrees. Solid-state physicists bring quantum band theory and statistical thermodynamics; synthetic chemists bring macromolecular synthesis, colloid chemistry, and spectroscopy; mechanical and chemical engineers contribute continuum mechanics and melt/powder processing.\n\nBecause materials laboratories rely on all three pillars, graduate MSE admissions pages routinely welcome BSc Physics and BSc Chemistry transcripts alongside BEng credentials — far broader than narrow civil or marine-structures intakes. Acceptance remains competitive and department-regulated, so inspect eligible prior majors on official school portals.',
        sourceUrls: ['https://seng.hkust.edu.hk/', 'https://www.nus.edu.sg'],
      },
      {
        headingEn: 'Asian MSE research anchors in Singapore, Hong Kong, Korea, Japan, Taiwan, and China',
        bodyEn:
          'MSE departments across East and Southeast Asia connect closely to regional semiconductor foundries, battery-cell supply chains, and display/photonics clusters.\n\nEvaluate each school by its specific sub-discipline groups — electronic/quantum materials, electrochemical energy storage, catalysis, or soft biomaterials — rather than general campus fame.',
        bullets: [
          'Hong Kong — HKUST School of Engineering (seng.hkust.edu.hk), featuring its Strategic Research Area in Advanced Materials and a taught MSc in Materials Engineering',
          'Singapore — dedicated MSE departments and nanofabrication facilities at NUS (nus.edu.sg) and NTU',
          'South Korea and Japan — electronic, battery, and structural materials faculties at KAIST (kaist.ac.kr/en/) and The University of Tokyo',
          'Mainland China and Taiwan — large solid-state and nanomaterials institutes at Tsinghua University (tsinghua.edu.cn/en/) and National Taiwan University',
        ],
        sourceUrls: [
          'https://seng.hkust.edu.hk/faculty-and-research/sra-advanced-materials',
          'https://www.nus.edu.sg',
          'https://www.kaist.ac.kr/en/',
          'https://www.tsinghua.edu.cn/en/',
        ],
      },
      {
        headingEn: 'Undergraduate BEng MSE entry vs MSc/PhD admission benchmarks',
        bodyEn:
          'Freshman BEng MSE admissions weigh upper-secondary Chemistry, Physics, and Calculus scores (via A-Levels, IB Diploma, HKDSE/Non-JUPAS, SAT/ACT, or national boards) together with IELTS Academic or TOEFL iBT (2-year ETS reporting validity) at English-medium faculties.\n\nPostgraduate MSc and doctoral selection evaluates undergraduate transcripts across MSE, physics, chemistry, or chemical/mechanical engineering, research statements, faculty supervisor alignment, English scores, and GRE General results (reportable for five years) where stipulated on seng.hkust.edu.hk, nus.edu.sg, or kaist.ac.kr/en/.',
        sourceUrls: ['https://seng.hkust.edu.hk/', 'https://www.nus.edu.sg', 'https://www.kaist.ac.kr/en/'],
      },
      {
        headingEn: 'Thermodynamics, crystallography, and electron-microscopy characterisation labs',
        bodyEn:
          'Experimental MSE training revolves around synthesis furnaces, cleanroom thin-film deposition, and shared analytical instrumentation — scanning/transmission electron microscopes (SEM/TEM), X-ray diffractometers (XRD), and spectroscopy suites — making central facility access worth verifying before accepting an offer.',
        bullets: [
          'Crystallography, lattice defects, and X-ray diffraction (XRD) analysis',
          'Phase equilibria, alloy thermodynamics, and solid-state diffusion kinetics',
          'Metallurgy, engineering ceramics, macromolecular polymers, and composites',
          'Electronic, photonic, semiconductor-wafer, and solid-state battery materials',
          'Scanning/transmission electron microscopy (SEM/TEM) and nanoscale surface characterisation',
          'Cleanroom thin-film synthesis and senior experimental dissertation research',
        ],
        sourceUrls: ['https://seng.hkust.edu.hk/faculty-and-research/sra-advanced-materials'],
      },
      {
        headingEn: 'Semiconductor packaging, electrochemical storage, and R&D trajectories',
        bodyEn:
          'MSE graduates work across wafer fabrication and microelectronic packaging, lithium-ion and solid-state battery engineering, corrosion/failure analysis, biomedical implants, sustainable polymer recycling, and national materials research institutes, with a substantial share continuing into doctoral investigation.\n\nEmployment outcomes vary with macroeconomic cycles and local work-visa rules; GlobalStudyBoard makes no salary or hiring assertions.',
        sourceUrls: ['https://seng.hkust.edu.hk/', 'https://www.tsinghua.edu.cn/en/'],
      },
      {
        headingEn: 'Confirming degree-awarding faculties, official fees, and visa steps',
        bodyEn:
          'Because materials groups sometimes operate inside a standalone MSE department and elsewhere inside Chemical, Mechanical, or Integrative Systems schools, check which faculty awards the diploma, what tuition and fellowships apply, and when direct portals close.\n\nReject any consultancy claiming assured admission or funding. This guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on seng.hkust.edu.hk, nus.edu.sg, kaist.ac.kr, and tsinghua.edu.cn.',
        sourceUrls: ['https://seng.hkust.edu.hk/', 'https://www.nus.edu.sg'],
      },
    ],
    faqs: [
      {
        questionEn: 'What distinguishes Materials Science and Engineering from Chemical or Mechanical Engineering?',
        answerEn:
          'MSE focuses on atomic/microstructural synthesis, characterisation, and property tailoring of solids themselves (alloys, ceramics, polymers, wafers), whereas chemical engineering scales up chemical/process plants and mechanical engineering analyses structural loads and thermal-fluid machinery.',
        sourceUrls: ['https://seng.hkust.edu.hk/faculty-and-research/sra-advanced-materials'],
      },
      {
        questionEn: 'Can a BSc Physics or BSc Chemistry graduate enter an Asian MSE Master’s or PhD programme?',
        answerEn:
          'Frequently yes — solid-state physics and synthetic/physical chemistry underpin materials research, so many Asian MSE graduate schools explicitly list physics and chemistry bachelor’s degrees among eligible backgrounds; check departmental rules on seng.hkust.edu.hk or nus.edu.sg.',
        sourceUrls: ['https://seng.hkust.edu.hk/', 'https://www.nus.edu.sg'],
      },
      {
        questionEn: 'Why should MSE applicants inspect SEM, TEM, and XRD central facilities before choosing a lab?',
        answerEn:
          'Experimental materials theses depend directly on electron microscopy, X-ray diffraction, and cleanroom deposition instrumentation; campus-shared nanofabrication and characterisation centres determine what experiments you can execute.',
        sourceUrls: ['https://seng.hkust.edu.hk/faculty-and-research/sra-advanced-materials'],
      },
      {
        questionEn: 'Does it matter whether MSE sits in its own department or inside a wider engineering school?',
        answerEn:
          'Both models exist across Asia (for example HKUST’s Advanced Materials Strategic Research Area and taught MSc inside seng.hkust.edu.hk alongside standalone MSE departments at NUS and KAIST); prioritise your supervisor’s publication output, instrumentation, and official diploma title.',
        sourceUrls: ['https://seng.hkust.edu.hk/', 'https://www.kaist.ac.kr/en/'],
      },
    ],
  },

  'china-university-intakes-and-application-deadline-planning': {
    descriptionEn:
      'Mainland China university intakes and backward timeline planning — dominant September matriculation vs limited March entry, CSC Type A/B pre-admission sequencing (csc.edu.cn), and HSK sitting lead times.',
    sections: [
      {
        headingEn: 'Mainland China’s asymmetric academic calendar: September autumn vs March spring',
        bodyEn:
          'Under academic-year conventions overseen by China’s Ministry of Education (en.moe.gov.cn/), full-degree international cohorts matriculate overwhelmingly in September. Autumn admission opens the complete inventory of undergraduate and postgraduate majors together with national and provincial scholarship allocations.\n\nSelected Chinese campuses also open a narrower March spring intake, most commonly for non-degree Mandarin immersion semesters and specific postgraduate research divisions. Never infer spring availability for your department from a general campus brochure — inspect the department’s own annual admission catalogue on campuschina.org and the host university portal.',
        bullets: [
          'September autumn matriculation: primary cycle carrying full bachelor’s, master’s, and doctoral major lists',
          'March spring matriculation: restricted cycle serving mainly non-degree Mandarin courses and designated graduate schools',
          'Departmental participation and fellowship quotas diverge sharply between September and March',
        ],
        sourceUrls: ['https://en.moe.gov.cn/', 'https://www.campuschina.org/'],
      },
      {
        headingEn: 'Why scholarship cut-offs govern your calendar ahead of self-funded deadlines',
        bodyEn:
          'Self-financed admission portals at Chinese universities often remain open into late spring, yet candidates who require scholarship backing face a much earlier binding cut-off: fellowship windows routinely shut months ahead of self-funded rounds.\n\nMainland China operates three independent funding tiers — the national Chinese Government Scholarship administered by the China Scholarship Council (csc.edu.cn / campuschina.org), provincial or municipal government tuition awards, and university-administered fellowships. Missing an early winter/spring CSC window leaves even an academically admitted candidate on self-funded tuition.',
        bullets: [
          'National CSC awards (csc.edu.cn), provincial/municipal grants, and campus fellowships run on separate timetables',
          'Fellowship portals frequently close months before ordinary self-financed university portals',
          'Anchor your preparation schedule on the earliest funding cut-off rather than the final admission date',
        ],
        sourceUrls: ['https://www.csc.edu.cn/', 'https://www.campuschina.org/'],
      },
      {
        headingEn: 'Sequencing university pre-admission letters with CSC Type A and Type B routes',
        bodyEn:
          'Funded applicants navigate two linked filings rather than a single form. The Chinese Government Scholarship operates distinct dispatch channels — notably Type A (bilateral/embassy or dispatching-authority nomination in your home jurisdiction) and Type B (university-nominated graduate intake directly via designated Chinese institutions on campuschina.org).\n\nWhere a CSC channel requires or prioritises an official Pre-Admission Notice or faculty supervisor acceptance letter from a Chinese university, you must submit your university file early enough to clear departmental review before the CSC portal closes. Because CSC agency numbers, channel rules, and required attachments reset annually on csc.edu.cn and campuschina.org, rebuild your sequence from live cycle notices rather than archived blogs.',
        bullets: [
          'Budget multi-week university review lead time whenever a CSC channel asks for a Pre-Admission Notice first',
          'Distinguish Type A bilateral/embassy dispatch deadlines from Type B university-nominated graduate windows',
          'Verify agency numbers and required attachments fresh each cycle on campuschina.org and csc.edu.cn',
        ],
        sourceUrls: ['https://www.csc.edu.cn/', 'https://www.campuschina.org/'],
      },
      {
        headingEn: 'Slotting HSK test registrations and score-release lags (chinesetest.cn)',
        bodyEn:
          'Mandarin-delivered bachelor’s and postgraduate majors stipulate an official Hanyu Shuiping Kaoshi (HSK, chinesetest.cn) band, whereas English-medium cohorts evaluate TOEFL iBT (2-year ETS validity) or IELTS Academic scores (occasionally paired with beginner Chinese graduation credits).\n\nHSK paper and computer sittings enforce advance registration closures followed by a multi-week score-publication interval before certificates can be uploaded. Count backward from your earliest scholarship cut-off — not September orientation — to identify the final usable sitting on chinesetest.cn.',
        bullets: [
          'Mandarin-medium majors: target HSK band certificate uploaded prior to portal closure',
          'English-medium majors: valid IELTS Academic or TOEFL iBT score report per departmental table',
          'Account for both HSK registration cut-offs and post-exam score-publication lag on chinesetest.cn',
        ],
        sourceUrls: ['https://www.chinesetest.cn/', 'https://www.campuschina.org/'],
      },
      {
        headingEn: 'Twelve-month reverse-chronological critical path for a September start',
        bodyEn:
          'Stacking language testing, transcript notarisation, supervisor outreach, pre-admission processing, CSC screening, and consular visa issuance stretches a funded September timeline to roughly twelve months.\n\nWork backward step by step: September campus registration -> X1 consular student visa filing -> official Admission Notice and visa-form dispatch -> university admission decision -> CSC / municipal scholarship portal closure -> university pre-admission submission -> notarised academic/medical paperwork -> final usable HSK or TOEFL/IELTS sitting. This guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on campuschina.org and csc.edu.cn.',
        bullets: [
          'Allow a 12-month runway when combining language testing, notarisation, pre-admission, and CSC filing',
          'Map milestones in reverse from September matriculation down to your earliest test sitting',
          'Confirm consular X1/X2 student-visa paperwork directly with official Chinese diplomatic missions',
        ],
        sourceUrls: ['https://www.campuschina.org/', 'https://www.csc.edu.cn/', 'https://en.moe.gov.cn/'],
      },
      {
        headingEn: 'Three China-specific timeline traps and intermediary scam warnings',
        bodyEn:
          'Three recurring errors derail international files: (1) preparing paperwork for CSC Type B while actually applying under a home-country Type A bilateral deadline (or vice versa); (2) assuming a campus-level spring intake or scholarship banner covers your specific engineering/medical school and nationality; and (3) paying commercial brokers who claim assured CSC seats.\n\nNeither consultants nor third-party portals control university admissions or China Scholarship Council quotas. Rely solely on en.moe.gov.cn, csc.edu.cn, campuschina.org, chinesetest.cn, and verified .edu.cn university domains.',
        bullets: [
          'Pitfall 1: mixing up Type A bilateral/embassy dispatch calendars with Type B university-track CSC deadlines',
          'Pitfall 2: overlooking school-level and nationality exclusions inside university-wide intake announcements',
          'Pitfall 3: paying intermediaries for fabricated placement or CSC fellowship assurances',
        ],
        sourceUrls: ['https://www.csc.edu.cn/', 'https://www.campuschina.org/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Do mainland Chinese universities admit full-degree international cohorts mainly in September or March?',
        answerEn:
          'September is the primary degree intake across mainland China carrying the full range of majors and scholarships, whereas March spring entry is offered only at selected campuses and primarily for non-degree Mandarin or designated graduate programmes; check campuschina.org.',
        sourceUrls: ['https://www.campuschina.org/', 'https://en.moe.gov.cn/'],
      },
      {
        questionEn: 'Why must funded applicants track CSC deadlines ahead of regular university admission closing dates?',
        answerEn:
          'Chinese Government Scholarship (csc.edu.cn) and municipal fellowship windows commonly close months before self-financed university portals; missing the funding window leaves even an admitted student without scholarship coverage.',
        sourceUrls: ['https://www.csc.edu.cn/', 'https://www.campuschina.org/'],
      },
      {
        questionEn: 'Should I obtain university pre-admission before submitting a CSC scholarship file?',
        answerEn:
          'Sequence rules depend on whether you apply via CSC Type A (bilateral/embassy) or Type B (university-nominated) and on that cycle’s notice — where pre-admission is expected, factor multi-week university review time ahead of the CSC cut-off on campuschina.org.',
        sourceUrls: ['https://www.csc.edu.cn/', 'https://www.campuschina.org/'],
      },
      {
        questionEn: 'When must HSK scores be ready if I apply for a Mandarin-taught degree in China?',
        answerEn:
          'Your HSK result must be published before your earliest scholarship or admission portal closes; count backward across both the registration cut-off and score-release interval on chinesetest.cn.',
        sourceUrls: ['https://www.chinesetest.cn/'],
      },
      {
        questionEn: 'How early should preparation start for a funded September intake in China?',
        answerEn:
          'Plan roughly 12 months ahead so language exams, document notarisation, faculty supervisor outreach, pre-admission review, CSC evaluation, and X1 visa steps do not collide.',
        sourceUrls: ['https://www.campuschina.org/', 'https://www.csc.edu.cn/'],
      },
    ],
  },

  'kobe-university-admission-guide': {
    descriptionEn:
      'Kobe University (Hyogo, Japan) admissions — Rokkodai slopes, Kusunoki/Myodani medical precincts & Fukae ocean-going maritime campus, JASSO EJU undergraduate selection, and GSICS/GMAP/KIMAP/SESAMI degrees.',
    sections: [
      {
        headingEn: 'Terraced Rokkodai slopes to Fukae waterfront: four Kobe precincts in Hyogo',
        bodyEn:
          'Terraced along Mount Rokko above Hanshin’s Port of Kobe in Hyogo Prefecture, Kobe University (kobe-u.ac.jp/en/academics/) unites ten faculties and fifteen postgraduate divisions across four Hyogo districts: Rokkodai (Letters, Intercultural Studies, Human Development and Environment, Law, Economics, Business, Science, Engineering, Agriculture, and System Informatics), Kusunoki (Clinical Medicine and University Hospital), Myodani (Health Sciences), and Higashinada’s seaside Fukae precinct housing Maritime Sciences with its dedicated ocean-going training ship.\n\nDownload the specific Boshu Yoko prospectus for your target Kobe division at kobe-u.ac.jp/en/academics/admissions/.',
        sourceUrls: [
          'https://www.kobe-u.ac.jp/en/academics/',
          'https://www.kobe-u.ac.jp/en/academics/admissions/',
        ],
      },
      {
        headingEn: 'Japanese-taught bachelor’s selection: JASSO EJU combinations and Rokkodai/Fukae second stage',
        bodyEn:
          'First-degree cohorts across Kobe’s ten undergraduate faculties (including Kusunoki’s six-year medical school) conduct lectures in Japanese. Overseas self-supported freshmen submit JASSO Examination for Japanese University Admission for International Students (EJU, jasso.go.jp/en/ryugaku/eju/index.html) results in Japanese as a Foreign Language paired with Mathematics (Course 1 or Course 2) and either Science or Japan-and-the-World as dictated by their Kobe faculty, advancing to Kobe’s second-stage written papers and faculty interview.\n\nInspect the undergraduate Boshu Yoko PDF on kobe-u.ac.jp/en/academics/admissions/ to check accepted EJU test sittings and any auxiliary English report.',
        bullets: [
          'Japanese-delivered bachelor’s admission pairs JASSO EJU subject scores with Kobe’s second-stage test and panel interview',
          'All-English degree pathways at Kobe sit chiefly inside Master’s and PhD divisions',
          'Audit permitted EJU sitting periods and auxiliary English requirements per Rokkodai or Fukae faculty',
        ],
        sourceUrls: [
          'https://www.jasso.go.jp/en/ryugaku/eju/index.html',
          'https://www.kobe-u.ac.jp/en/academics/admissions/',
        ],
      },
      {
        headingEn: 'English-delivered postgraduate cohorts (GSICS, Law GMAP, KIMAP, SESAMI) and non-degree residency',
        bodyEn:
          'Building on Kobe’s century-old commercial and maritime scholarship, several postgraduate divisions deliver entire Master’s and PhD curricula in English (kobe-u.ac.jp/en/academics/): International Cooperation Studies (GSICS development policy/economics), GMAP in Law (cross-border commercial and arbitration law), KIMAP in Economics, SESAMI doctoral/MBA management cohorts, and laboratory divisions across Science, Engineering, System Informatics, Agriculture, and Fukae Maritime Sciences.\n\nApplicants targeting Japanese-delivered seminars often spend one or two semesters first in Kobe as a non-degree research resident affiliated with an accepting seminar chair before attempting regular postgraduate entrance papers.',
        sourceUrls: [
          'https://www.kobe-u.ac.jp/en/academics/',
          'https://www.kobe-u.ac.jp/en/academics/admissions/',
        ],
      },
      {
        headingEn: 'MEXT diplomatic Round-1 Provisional Acceptance vs Kobe University nomination',
        bodyEn:
          'Postgraduate scholars pursue Japanese Government (MEXT) sponsorship via two distinct channels (studyinjapan.go.jp/en/): (1) clearing diplomatic Round 1 at a Japanese mission abroad and submitting that passing certificate to Kobe’s International Exchange Division during summer for a Letter of Provisional Acceptance, or (2) competing directly through participating Kobe all-English divisions for MEXT university-nominated slots.\n\nMonthly JPY allowances, airfare coverage, and participating Kobe divisions revise each cycle on studyinjapan.go.jp/en/ and kobe-u.ac.jp/en/academics/admissions/.',
        sourceUrls: [
          'https://www.studyinjapan.go.jp/en/',
          'https://www.kobe-u.ac.jp/en/academics/admissions/',
        ],
      },
      {
        headingEn: 'Direct ETS TOEFL, IELTS Academic, GMAT Focus reporting, and JLPT benchmarks',
        bodyEn:
          'All-English Kobe postgraduate divisions stipulate official TOEFL iBT (24-month ETS reporting lifespan) or IELTS Academic Test Report Forms — supplemented by GMAT Focus (five-year GMAC lifespan) or GRE General percentiles for KIMAP economics and SESAMI management cohorts.\n\nJapanese-delivered divisions assess JLPT N1/N2 or EJU Japanese records; confirm ETS/GMAC institutional codes and arrival cut-offs inside your Kobe division’s prospectus.',
        sourceUrls: ['https://www.kobe-u.ac.jp/en/academics/admissions/'],
      },
      {
        headingEn: 'Uniform public-university JPY tariffs, fee-reduction screening, and COE procedures',
        bodyEn:
          'Kobe bills Japan’s uniform public-university JPY entrance-test tariff, one-off matriculation levy, and biannual JPY tuition across faculties, opening merit/financial-need tuition-reduction applications and JASSO honours awards post-matriculation.\n\nEnrolling overseas scholars coordinate with Kobe’s student-exchange desk to obtain a Japanese Certificate of Eligibility (COE) prior to diplomatic Student status issuance. This guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on kobe-u.ac.jp and studyinjapan.go.jp.',
        bullets: [
          'Retrieve your exact Rokkodai, Kusunoki, Myodani, or Fukae division PDF from kobe-u.ac.jp/en/academics/admissions/',
          'Write potential seminar or laboratory chairs early enclosing an original research abstract',
          'Check uniform public-university JPY test, matriculation, and biannual tuition tariffs on kobe-u.ac.jp',
          'Complete COE and diplomatic Student-status steps with Kobe’s international desk',
        ],
        sourceUrls: [
          'https://www.kobe-u.ac.jp/en/academics/admissions/',
          'https://www.studyinjapan.go.jp/en/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Kobe University divisions confer all-English Master’s or PhD degrees?',
        answerEn:
          'All-English postgraduate cohorts operate inside International Cooperation Studies (GSICS), Law (GMAP), Economics (KIMAP), Business (SESAMI), Science, Engineering, System Informatics, Agriculture, and Fukae Maritime Sciences — inspect kobe-u.ac.jp/en/academics/.',
        sourceUrls: ['https://www.kobe-u.ac.jp/en/academics/'],
      },
      {
        questionEn: 'Do overseas freshmen entering Kobe’s Japanese-taught faculties sit JASSO EJU papers?',
        answerEn:
          'Yes — overseas undergraduate entrants present faculty-mandated EJU Japanese, Mathematics Course 1 or 2, and Science or Japan-and-the-World results prior to Kobe’s second-stage written paper and interview.',
        sourceUrls: [
          'https://www.jasso.go.jp/en/ryugaku/eju/index.html',
          'https://www.kobe-u.ac.jp/en/academics/admissions/',
        ],
      },
      {
        questionEn: 'Why do some overseas graduates spend a semester in Kobe as a non-degree research resident first?',
        answerEn:
          'Affiliating for 6–12 months with an accepting Kobe seminar professor lets overseas graduates acclimate to Japanese laboratory seminars (or complete MEXT diplomatic placement) ahead of sitting formal postgraduate entrance papers.',
        sourceUrls: ['https://www.kobe-u.ac.jp/en/academics/admissions/'],
      },
      {
        questionEn: 'How is a MEXT Letter of Provisional Acceptance requested from Kobe University?',
        answerEn:
          'After clearing Round 1 at a Japanese diplomatic mission abroad, nominees transmit their diplomatic pass certificate, transcripts, and research abstract through Kobe’s centralised summer provisional-acceptance desk.',
        sourceUrls: [
          'https://www.studyinjapan.go.jp/en/',
          'https://www.kobe-u.ac.jp/en/academics/admissions/',
        ],
      },
      {
        questionEn: 'How does Kobe University’s JPY tuition compare against private Kansai campuses?',
        answerEn:
          'Kobe follows Japan’s uniform public-university JPY entrance and biannual tuition grid across faculties, paired with post-enrolment tuition-reduction screening; check live JPY tariffs on kobe-u.ac.jp.',
        sourceUrls: ['https://www.kobe-u.ac.jp/en/academics/admissions/'],
      },
    ],
  },

  'studying-pharmacy-in-japan': {
    descriptionEn:
      'Studying pharmacy in Japan — post-2006 6-year clinical Yakugakuka licensure track vs 4-year pharmaceutical sciences BSc, CBT/OSCE pre-clerkship gates, MHLW national pharmacist exam, and keio.ac.jp / jasso.go.jp checks.',
    sections: [
      {
        headingEn: 'Post-2006 dual structure: 6-year clinical Pharmacy vs 4-year Pharmaceutical Sciences',
        bodyEn:
          'Since Japan’s 2006 statutory reform of pharmaceutical higher education, national and private faculties divide undergraduate entry into two distinct degrees (illustrated on Keio University’s Faculty of Pharmacy portal, keio.ac.jp/en/pha/department/pharmacy/). The six-year Department of Pharmacy (Yakugakuka) trains clinical pharmacists and confers statutory eligibility to sit Japan’s National Pharmacist Examination. By contrast, the four-year pharmaceutical-sciences track (Yakukagakuka) focuses on organic synthesis, drug discovery, pharmacology, and formulation R&D, leading toward MSc/PhD laboratories without pharmacist-licensure eligibility.\n\nThis overview explains academic degree structures only and provides zero clinical, pharmacological, or medication advice. Verify faculty-by-faculty track structures on official university portals.',
        sourceUrls: [
          'https://www.keio.ac.jp/en/pha/department/pharmacy/',
          'https://www.studyinjapan.go.jp/en/',
        ],
      },
      {
        headingEn: 'Japanese-medium undergraduate screening (JLPT / EJU) vs English graduate labs',
        bodyEn:
          'Six-year clinical pharmacy faculties lecture, run patient-counselling simulations, and conduct hospital rotations in Japanese, requiring advanced Japanese proficiency (evidenced through JLPT certificates or JASSO EJU Japanese, Chemistry, Biology, and Mathematics papers on jasso.go.jp/en/ alongside university entrance exams).\n\nInternational candidates without advanced Japanese typically enter at Master’s or Doctoral level inside pharmaceutical-sciences divisions, where medicinal-chemistry, biopharmaceutics, and drug-delivery laboratories frequently supervise theses in English using TOEFL iBT (2-year ETS validity) or IELTS Academic scores.',
        bullets: [
          'Six-year undergraduate clinical pharmacy runs in Japanese — advanced JLPT / JASSO EJU scores plus university exams apply',
          'JASSO EJU Science (Chemistry/Biology) and Mathematics requirements differ across national and private pharmacy faculties',
          'English-supervised options cluster in Master’s and PhD pharmaceutical-sciences research (TOEFL iBT / IELTS Academic)',
        ],
        sourceUrls: ['https://www.jasso.go.jp/en/', 'https://www.studyinjapan.go.jp/en/'],
      },
      {
        headingEn: 'Six-year curriculum, Pharmaceutical CBT & OSCE gates, and hospital/community rotations',
        bodyEn:
          'Across Years 1 to 4 of the six-year Yakugakuka curriculum, students complete organic/analytical chemistry, pathophysiology, pharmacokinetics, pharmacotherapy, and dispensing law. Prior to entering patient-facing rotations, fourth-year students must pass Japan’s nationwide Pharmaceutical Common Achievement Tests — comprising Computer-Based Testing (CBT) on foundational drug knowledge and an Objective Structured Clinical Examination (OSCE) evaluating sterile compounding, dispensing accuracy, and patient communication.\n\nClearing CBT and OSCE unlocks supervised clinical clerkships inside hospital pharmacies and community dispensaries during Years 5 and 6 alongside graduation research; exact rotation durations are set per university.',
        sourceUrls: ['https://www.keio.ac.jp/en/pha/department/pharmacy/'],
      },
      {
        headingEn: 'MHLW National Pharmacist Examination and home-country council rules',
        bodyEn:
          'Graduating from an accredited six-year Japanese pharmacy faculty qualifies candidates to sit the National Pharmacist Examination (Yakuzaishi Kokka Shiken), administered in Japanese under Japan’s Ministry of Health, Labour and Welfare (MHLW).\n\nApplicants intending to register outside Japan — for example with the Pharmacy Council of India — must audit their home regulator’s foreign-qualification equivalence rules before matriculating, as a Japanese four-year research BSc or foreign six-year clinical degree is governed strictly by domestic statutory law. Reject any broker claiming assured licensure or pharmacy employment.',
        sourceUrls: ['https://www.studyinjapan.go.jp/en/', 'https://www.keio.ac.jp/en/pha/department/pharmacy/'],
      },
      {
        headingEn: 'National vs private 6-year JPY tuition, MEXT/JASSO stipends, and COE visas',
        bodyEn:
          'Annual JPY laboratory and tuition fees differ markedly between national university corporations and private pharmacy faculties (and six-year clinical study entails two additional years of tuition over the four-year BSc). Consult official university fee schedules alongside MEXT and JASSO scholarship calls published on studyinjapan.go.jp/en/ and jasso.go.jp/en/.\n\nEnrolling international students obtain a Certificate of Eligibility (COE) through their host university for consular Student residence-status issuance. This guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on studyinjapan.go.jp and jasso.go.jp.',
        sourceUrls: ['https://www.studyinjapan.go.jp/en/', 'https://www.jasso.go.jp/en/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How does Japan’s 6-year pharmacy degree differ from its 4-year pharmaceutical sciences degree?',
        answerEn:
          'The 6-year Yakugakuka track includes CBT/OSCE assessments and hospital/community dispensary rotations leading to eligibility for Japan’s MHLW National Pharmacist Examination, whereas the 4-year Yakukagakuka BSc trains drug-discovery researchers and does not confer pharmacist-exam eligibility.',
        sourceUrls: ['https://www.keio.ac.jp/en/pha/department/pharmacy/'],
      },
      {
        questionEn: 'Can international students study undergraduate clinical pharmacy in Japan in English?',
        answerEn:
          'Undergraduate 6-year pharmacy faculties teach and run clinical clerkships in Japanese (requiring strong JLPT/EJU proficiency); English-medium entry sits mainly in postgraduate MSc and PhD pharmaceutical-sciences laboratories.',
        sourceUrls: ['https://www.studyinjapan.go.jp/en/', 'https://www.jasso.go.jp/en/'],
      },
      {
        questionEn: 'Which body administers pharmacist licensing after a 6-year Japanese pharmacy degree?',
        answerEn:
          'Graduates of accredited 6-year faculties sit the Japanese-language National Pharmacist Examination overseen by Japan’s Ministry of Health, Labour and Welfare (MHLW); check current statutory eligibility officially.',
        sourceUrls: ['https://www.studyinjapan.go.jp/en/'],
      },
      {
        questionEn: 'Why do pharmacy tuition budgets differ sharply across Japanese universities?',
        answerEn:
          'National university corporations charge standardised national JPY tuition whereas private pharmacy faculties set higher laboratory-intensive JPY schedules across six years; inspect official campus fee tables and MEXT/JASSO awards on studyinjapan.go.jp/en/.',
        sourceUrls: ['https://www.studyinjapan.go.jp/en/', 'https://www.keio.ac.jp/en/pha/department/pharmacy/'],
      },
    ],
  },

  'studying-animation-manga-and-game-design-in-japan': {
    descriptionEn:
      'Studying animation, manga, and game design in Japan — Kyoto Seika Faculty of Manga, Geidai Graduate Animation, Bijutsu Daigaku studio portfolios, JLPT critique fluency, and studyinjapan.go.jp checks.',
    sections: [
      {
        headingEn: 'Accredited Japanese art universities (Bijutsu Daigaku) and dedicated manga/animation schools',
        bodyEn:
          'Degree-level visual storytelling, sequential art, moving-image direction, and interactive game media in Japan sit primarily inside accredited fine-arts universities (Bijutsu Daigaku) and specialized media faculties. Kyoto Seika University (kyoto-seika.ac.jp/eng/academics/manga/) inaugurated Japan’s first four-year Faculty of Manga in 2006 and first Graduate School of Manga in 2010, spanning cartooning, story manga, character design, and animation production. At postgraduate level, Tokyo University of the Arts (Geidai) operates a selective Department of Animation inside its Graduate School of Film and New Media (fm.geidai.ac.jp/en/animation/).\n\nPrivate fine-arts institutions such as Tama Art University and Musashino Art University alongside digital-entertainment faculties also run studio tracks in graphic narrative, CG, and game art. GlobalStudyBoard lists these neutrally without ranking creative schools; inspect active studio curricula directly on each institution’s official portal.',
        sourceUrls: [
          'https://www.kyoto-seika.ac.jp/eng/academics/manga/',
          'https://fm.geidai.ac.jp/en/animation/',
          'https://www.studyinjapan.go.jp/en/',
        ],
      },
      {
        headingEn: 'Studio critique language: JLPT fluency vs graduate moving-image supervision',
        bodyEn:
          'Undergraduate manga, character-art, and game-production studios in Japan conduct storyboard critiques, editorial feedback, screenplay writing, and art-history seminars in Japanese, requiring applicants to hold the JLPT band or JASSO EJU Japanese score stipulated by that art university.\n\nSelect MFA/MA research studios and international exchange tracks offer limited English-supported supervision (evaluating IELTS Academic or TOEFL iBT scores), yet daily studio collaboration still benefits strongly from spoken Japanese. Check exact language certificates per department on kyoto-seika.ac.jp and fm.geidai.ac.jp.',
        sourceUrls: [
          'https://www.kyoto-seika.ac.jp/eng/academics/manga/',
          'https://fm.geidai.ac.jp/en/animation/',
        ],
      },
      {
        headingEn: 'Showreels, sequential manga manuscripts, and live observational drawing exams',
        bodyEn:
          'Unlike pure academic-test admissions, Bijutsu Daigaku entrance screening hinges on creative studio evidence: bound or digital sequential-comic manuscripts, character turnaround sheets, 2D/3D animation showreels, storyboards, or playable game prototypes, frequently paired with an on-campus practical examination (such as timed pencil/charcoal observational drawing, visual composition, or storyboard pitching) and a faculty jury interview.\n\nFile formats, reel runtime limits, and whether original artwork must be produced independently are strictly codified in each school’s annual Boshu Yoko brief — build your portfolio specifically to that studio’s brief.',
        sourceUrls: [
          'https://fm.geidai.ac.jp/en/animation/',
          'https://www.kyoto-seika.ac.jp/eng/academics/manga/',
        ],
      },
      {
        headingEn: 'Studio tracks: sequential comic art, 2D/3D animation pipelines, and game engines',
        bodyEn:
          'Undergraduate BFA and postgraduate MFA/MA concentrations divide across editorial story/gag manga, digital illustration, character and world concept art, frame-by-frame 2D keyframe animation, 3D CG rigging/shader lighting, stop-motion direction, and real-time game-engine mechanics/level design.\n\nVerify whether a department teaches auteur independent short-film craft (as at Geidai’s Graduate School of Film and New Media) or commercial production pipelines, render farms, and motion-capture soundstages.',
        sourceUrls: [
          'https://fm.geidai.ac.jp/en/animation/',
          'https://www.kyoto-seika.ac.jp/eng/academics/manga/',
        ],
      },
      {
        headingEn: 'Private art-school JPY studio fees, JASSO/MEXT awards, COE visas, and career realism',
        bodyEn:
          'Private Japanese art universities charge studio/equipment levies alongside annual JPY tuition that differ markedly from national public institutions such as Geidai; inspect official bursar schedules and published MEXT/JASSO scholarship terms on studyinjapan.go.jp/en/. Degree admits obtain a Certificate of Eligibility (COE) via their host school to apply for Japan’s Student residence status.\n\nCommercial anime, manga serialization, and game-studio hiring are intensely competitive, and no university or recruiter can promise studio contracts. This guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on studyinjapan.go.jp, kyoto-seika.ac.jp, and fm.geidai.ac.jp.',
        sourceUrls: [
          'https://www.studyinjapan.go.jp/en/',
          'https://www.kyoto-seika.ac.jp/eng/academics/manga/',
          'https://fm.geidai.ac.jp/en/animation/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is Japanese proficiency required for BFA manga and animation degrees in Japan?',
        answerEn:
          'Yes across almost all undergraduate art faculties: studio critiques, storyboarding, and editorial workshops run in Japanese, with each Bijutsu Daigaku specifying its required JLPT or EJU Japanese benchmark on its official admissions page.',
        sourceUrls: ['https://www.kyoto-seika.ac.jp/eng/academics/manga/', 'https://www.studyinjapan.go.jp/en/'],
      },
      {
        questionEn: 'What studio materials are evaluated during Japanese animation or manga admissions?',
        answerEn:
          'Faculties typically screen sequential manga manuscripts, character sheets, storyboards, or animation showreels, often combined with an on-site observational drawing/composition test and faculty jury interview.',
        sourceUrls: ['https://fm.geidai.ac.jp/en/animation/', 'https://www.kyoto-seika.ac.jp/eng/academics/manga/'],
      },
      {
        questionEn: 'Which Japanese universities established dedicated degree faculties in manga and graduate animation?',
        answerEn:
          'Kyoto Seika University launched Japan’s first Faculty of Manga (2006) and Graduate School of Manga (2010), while Tokyo University of the Arts (Geidai) runs a graduate Department of Animation within Film and New Media; compare official curricula directly.',
        sourceUrls: ['https://www.kyoto-seika.ac.jp/eng/academics/manga/', 'https://fm.geidai.ac.jp/en/animation/'],
      },
      {
        questionEn: 'Where can international applicants check scholarships and Student-visa steps for Japanese art schools?',
        answerEn:
          'Review MEXT and JASSO scholarship criteria plus Certificate of Eligibility (COE) Student-visa procedures on studyinjapan.go.jp/en/ alongside each art university’s official tuition and financial-aid pages.',
        sourceUrls: ['https://www.studyinjapan.go.jp/en/'],
      },
    ],
  },

  'multimedia-university-mmu-admission-guide': {
    descriptionEn:
      'Multimedia University (MMU, Telekom Malaysia) admissions — Cyberjaya MSC soundstages & tech faculties vs Melaka Bukit Beruang Law/IT schools, MQR lookup, mmu.edu.my/apply-now, and EMGS visas.',
    sections: [
      {
        headingEn: 'Universiti Telekom Sdn Bhd (Telekom Malaysia) dual-city profile: Cyberjaya and Melaka',
        bodyEn:
          'Chartered under Malaysia’s Ministry of Higher Education and operated by Universiti Telekom Sdn Bhd within the Telekom Malaysia (TM) corporate group, Multimedia University (MMU, mmu.edu.my) teaches in English across two specialized peninsular locations: Cyberjaya in Selangor’s Multimedia Super Corridor and Bukit Beruang in Melaka.\n\nProgrammes span Pre-University Foundation, Diploma, Honours Bachelor’s, Master’s, and PhD awards in Computing & Informatics, Engineering, Creative Multimedia, Cinematic Arts, Applied Communication, Management, and Law — each listed on the Malaysian Qualifications Register (www2.mqa.gov.my/mqr/).',
        sourceUrls: ['https://www.mmu.edu.my/', 'https://www2.mqa.gov.my/mqr/'],
      },
      {
        headingEn: 'Cyberjaya soundstages/computing vs Melaka LLB Law and pre-bachelor articulation',
        bodyEn:
          'MMU divides disciplines deliberately between its Selangor and Melaka precincts: Cyberjaya houses Cinematic Arts film soundstages, Creative Multimedia animation/VFX studios, Computing & Informatics, telecommunications-rooted Engineering, and Management, whereas Bukit Beruang in Melaka hosts MMU’s LLB Law school alongside Engineering Technology, Information Science, and Business faculties. Always read the precinct tag on mmu.edu.my before choosing accommodation.\n\nIGCSE and O-Level completers who want structured bridging before a three- or four-year honours degree can enrol in MMU’s 1-year Foundation or multi-year Diploma streams built to articulate into MMU faculties.',
        sourceUrls: ['https://www.mmu.edu.my/'],
      },
      {
        headingEn: 'School-leaving credentials, studio/law prerequisites, and English bands',
        bodyEn:
          'Honours-degree selection reviews STPM, A-Levels, IB, UEC, Australian Year 12, or CBSE/ISC Class XII mark sheets against faculty rules — such as calculus/physics credits for Cyberjaya Engineering, mathematics credits for Informatics, creative reels where specified for Cinematic/Multimedia studios, and elevated academic/English cut-offs for Melaka LLB Law.\n\nApplicants from non-exempt schooling upload IELTS Academic or TOEFL iBT results matching their MMU faculty’s current requirement on mmu.edu.my.',
        bullets: [
          'Match secondary calculus/science or humanities credits to your Cyberjaya or Melaka faculty rulebook',
          'Note that Melaka Law and Applied Communication set higher English bars than technical streams on mmu.edu.my',
          'Use MMU’s 1-year Foundation or Diploma pathway when entering straight after Grade 10 / IGCSE',
        ],
        sourceUrls: ['https://www.mmu.edu.my/'],
      },
      {
        headingEn: 'Self-service online filing at mmu.edu.my/apply-now without middlemen',
        bodyEn:
          'Prospective students upload applications straight through mmu.edu.my/apply-now/ at zero brokerage cost, attaching academic mark sheets, school-leaving scrolls, passport pages, English certificates, and any digital design/film reel requested by Cyberjaya creative studios.\n\nSuccessful candidates receive MMU’s conditional or unconditional offer letter directly; avoid third-party middlemen demanding surcharges for promised seats.',
        sourceUrls: ['https://www.mmu.edu.my/apply-now/', 'https://www.mmu.edu.my/'],
      },
      {
        headingEn: 'Published MYR tariffs, TM/MMU high-achiever rebates, and Cyberjaya vs Melaka rent',
        bodyEn:
          'MMU publishes faculty-by-faculty MYR tuition sheets and high-achiever tuition rebates across intakes on mmu.edu.my.\n\nPlan additional MYR funds for Cyberjaya tech-corridor apartments or Bukit Beruang Melaka hostels, meals, local buses/rail, and visa/insurance levies — confirming all figures directly with MMU’s finance desk.',
        sourceUrls: ['https://www.mmu.edu.my/'],
      },
      {
        headingEn: 'Visa Approval Letter (VAL) workflow through EMGS',
        bodyEn:
          'After you return your signed MMU acceptance, MMU’s international desk routes your Malaysian Visa Approval Letter (VAL) and Student Pass request via Education Malaysia Global Services (educationmalaysia.gov.my), which requires medical checks and health cover.\n\nThis guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on educationmalaysia.gov.my and mmu.edu.my.',
        sourceUrls: ['https://educationmalaysia.gov.my/', 'https://www.mmu.edu.my/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How do I check statutory Malaysian accreditation for an MMU Cyberjaya or Melaka course?',
        answerEn:
          'Look up the exact MMU award title on the Malaysian Qualifications Agency’s official register (MQR) at www2.mqa.gov.my/mqr/.',
        sourceUrls: ['https://www2.mqa.gov.my/mqr/'],
      },
      {
        questionEn: 'Are Cinematic Arts, Creative Multimedia, and LLB Law offered on both MMU precincts?',
        answerEn:
          'No — MMU assigns particular faculties to one city (for example Cinematic Arts and Creative Multimedia in Cyberjaya versus LLB Law in Melaka), while computing, engineering, and business specialisations depend on the exact course code on mmu.edu.my.',
        sourceUrls: ['https://www.mmu.edu.my/'],
      },
      {
        questionEn: 'Do overseas candidates need a commercial recruiter to apply to MMU?',
        answerEn:
          'No — submit directly at mmu.edu.my/apply-now/, as MMU’s admissions committee issues all offers directly.',
        sourceUrls: ['https://www.mmu.edu.my/apply-now/'],
      },
      {
        questionEn: 'Which MMU schools ask for higher IELTS or TOEFL scores?',
        answerEn:
          'Melaka Law and communication/creative streams typically stipulate higher IELTS/TOEFL bands than computing or engineering; confirm your course’s current band on mmu.edu.my.',
        sourceUrls: ['https://www.mmu.edu.my/'],
      },
      {
        questionEn: 'Who coordinates the EMGS VAL step once I accept an MMU offer?',
        answerEn:
          'MMU’s international student unit initiates your VAL and Student Pass file through EMGS (educationmalaysia.gov.my) once offer conditions and initial steps are completed.',
        sourceUrls: ['https://educationmalaysia.gov.my/', 'https://www.mmu.edu.my/'],
      },
    ],
  },

  'universiti-teknologi-petronas-utp-admission-guide': {
    descriptionEn:
      'Universiti Teknologi PETRONAS (UTP) in Seri Iskandar, Perak — PETRONAS energy/subsurface geoscience, petroleum/chemical engineering & computing degrees, MQR status, and EMGS Student Pass.',
    sections: [
      {
        headingEn: 'PETRONAS corporate ownership and Seri Iskandar energy/engineering campus in Perak',
        bodyEn:
          'Established in 1997 in Seri Iskandar, Perak as a wholly owned subsidiary of Petroliam Nasional Berhad (PETRONAS, Malaysia’s national oil and gas company), Universiti Teknologi PETRONAS (UTP, utp.edu.my) focuses on upstream/downstream energy engineering, subsurface geoscience, chemical processing, and digital systems — distinct from Kuala Lumpur’s public Universiti Malaya.\n\nAcademic departments span Petroleum Engineering, Petroleum Geoscience, Chemical, Mechanical, Civil & Environmental, Electrical & Electronics, Materials, and Computer Engineering alongside Information Technology, Applied Chemistry/Physics, and Business Management, verifiable on MQA’s register (www2.mqa.gov.my/mqr/).',
        sourceUrls: ['https://www.utp.edu.my/', 'https://www2.mqa.gov.my/mqr/'],
      },
      {
        headingEn: 'Mathematics, Physics, and Chemistry prerequisites for UTP undergraduate engineering',
        bodyEn:
          'Undergraduate evaluation at UTP weighs GCE A-Levels, the International Baccalaureate, recognized polytechnic/technical diplomas, UTP’s own Foundation feeder, or equivalent national Year-12 certificates against department-set point cut-offs.\n\nProspective Petroleum, Chemical, Mechanical, Civil, and Electrical engineers are expected to present strong senior-secondary Mathematics, Physics, and Chemistry preparation. Review live grade tables per intake on utp.edu.my.',
        bullets: [
          'Accepted entry paths span GCE A-Levels, IB, UTP Foundation, technical diplomas, and equivalent Year-12 boards',
          'Engineering majors expect upper-secondary Mathematics + Physics + Chemistry',
          'Read active department-by-department academic point thresholds on utp.edu.my',
        ],
        sourceUrls: ['https://www.utp.edu.my/'],
      },
      {
        headingEn: 'UTP English-proficiency bands across STEM/Geoscience vs Business Management',
        bodyEn:
          'Non-native English speakers present IELTS Academic or TOEFL iBT (24-month ETS reporting lifespan) results. UTP’s official admissions chart sets a baseline band across engineering, petroleum geoscience, applied sciences, and computing while applying a somewhat higher English threshold to Business Management.\n\nCandidates educated wholly in English may query UTP’s official medium-of-instruction letter policy, while MSc/PhD researchers check whether GRE General scores (five-year ETS reportability) apply on utp.edu.my.',
        sourceUrls: ['https://www.utp.edu.my/'],
      },
      {
        headingEn: 'Multiple annual Seri Iskandar intakes and online UTP portal submission',
        bodyEn:
          'UTP recruits foreign cohorts across more than one intake window annually via its online portal on utp.edu.my, requesting academic transcripts, graduation certificates, passport bio-pages, English results, and (for postgraduate researchers) research proposals and referee contacts.\n\nSubmit your own file straight on utp.edu.my — no consultant controls UTP admissions decisions.',
        sourceUrls: ['https://www.utp.edu.my/'],
      },
      {
        headingEn: 'Perak residential villages, MYR laboratory/tuition schedules, and UTP scholarships',
        bodyEn:
          'UTP’s purpose-built Seri Iskandar parkland campus organizes student housing across numbered residential villages, while MYR tuition and laboratory levies vary across Foundation, four-year BEng/BTech/BSc, taught Master’s, and doctoral research programmes on utp.edu.my.\n\nCheck UTP’s official scholarship and financial-aid listings directly, and budget separately for Perak living outlays, medical checks, insurance, and visa charges.',
        sourceUrls: ['https://www.utp.edu.my/', 'https://educationmalaysia.gov.my/'],
      },
      {
        headingEn: 'Malaysian Student Pass sponsorship via EMGS in Perak',
        bodyEn:
          'Once an applicant accepts a UTP offer, UTP’s international office lodges the Electronic Visa Approval Letter (eVAL) and Malaysian Student Pass file on Education Malaysia Global Services (educationmalaysia.gov.my), covering pre-travel health paperwork and mandatory Malaysian clinic screening.\n\nThis guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on utp.edu.my and educationmalaysia.gov.my.',
        sourceUrls: ['https://educationmalaysia.gov.my/', 'https://www.utp.edu.my/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Who owns Universiti Teknologi PETRONAS (UTP) and where is it located?',
        answerEn:
          'Established in 1997 in Seri Iskandar, Perak, UTP is a private university wholly owned by PETRONAS (Malaysia’s national oil and gas corporation); check individual course accreditations at www2.mqa.gov.my/mqr/.',
        sourceUrls: ['https://www.utp.edu.my/', 'https://www2.mqa.gov.my/mqr/'],
      },
      {
        questionEn: 'Why does UTP list a slightly higher IELTS/TOEFL band for Business Management than Engineering?',
        answerEn:
          'UTP sets English minimums by discipline on utp.edu.my, assigning a baseline band to engineering, geoscience, science, and IT and a slightly higher band to business management; verify your exact major before testing.',
        sourceUrls: ['https://www.utp.edu.my/'],
      },
      {
        questionEn: 'How many international intakes does UTP run each calendar year?',
        answerEn:
          'UTP schedules multiple intakes across the year rather than a single annual start; confirm active intake months and submission cut-offs on utp.edu.my.',
        sourceUrls: ['https://www.utp.edu.my/'],
      },
      {
        questionEn: 'Can an external agent secure a seat at UTP for a fee?',
        answerEn:
          'No — apply directly on utp.edu.my’s online application portal and reject any paid promise of assured admission.',
        sourceUrls: ['https://www.utp.edu.my/'],
      },
      {
        questionEn: 'Where do admitted UTP students check MYR tuition and EMGS Student Pass steps?',
        answerEn:
          'Consult live MYR tuition schedules on utp.edu.my and review current Malaysian Student Pass / eVAL procedures on educationmalaysia.gov.my.',
        sourceUrls: ['https://www.utp.edu.my/', 'https://educationmalaysia.gov.my/'],
      },
    ],
  },

  'xian-jiaotong-university-admission-for-international-students': {
    descriptionEn:
      'Xi’an Jiaotong University (XJTU, Shaanxi) international admissions — C9 League power/mechanical/electrical engineering & management, XJTU vs Suzhou XJTLU distinction, sie.xjtu.edu.cn portal, and NMC rules.',
    sections: [
      {
        headingEn: 'C9 League institution in Shaanxi: 1950s Shanghai relocation and engineering profile',
        bodyEn:
          'Located in Xi’an, capital of Shaanxi Province in north-west China, Xi’an Jiaotong University (XJTU, en.xjtu.edu.cn) operates under China’s Ministry of Education as a founding member of the nine-university C9 League. Tracing its 1950s westward relocation from Shanghai to Xi’an, XJTU anchors western China’s research infrastructure across thermal/power engineering, high-voltage electrical systems, mechanical manufacturing, materials science, management science, economics, and clinical medicine.\n\nInspect active undergraduate and postgraduate catalogues for foreign citizens via XJTU’s School of International Education (sie.xjtu.edu.cn/en/).',
        sourceUrls: ['https://en.xjtu.edu.cn/', 'https://sie.xjtu.edu.cn/en/'],
      },
      {
        headingEn: 'Separating public C9 XJTU (Xi’an) from joint-venture XJTLU (Suzhou) and teaching media',
        bodyEn:
          'Prospective students should distinguish Xi’an Jiaotong University (XJTU, en.xjtu.edu.cn) — the public C9 research institution in Shaanxi — from Xi’an Jiaotong-Liverpool University (XJTLU), the separate Sino-British joint-venture campus located in Suzhou, Jiangsu.\n\nWithin XJTU in Xi’an, bachelor’s majors run predominantly in Mandarin (paired with selected English-delivered tracks), whereas XJTU’s Master’s and Doctoral schools offer an extensive English-medium catalogue across power, mechanical, electrical, computing, and management disciplines. Check delivery language per major on sie.xjtu.edu.cn/en/.',
        sourceUrls: ['https://sie.xjtu.edu.cn/en/', 'https://en.xjtu.edu.cn/'],
      },
      {
        headingEn: 'Foreign-passport eligibility, HSK certificates, and IELTS/TOEFL thresholds',
        bodyEn:
          'Applicants must hold non-Chinese citizenship with a valid foreign passport, satisfy statutory health and conduct checks, and present senior-secondary graduation credentials (for bachelor’s entry) or recognised bachelor’s/master’s diplomas (for graduate entry).\n\nMandarin-delivered majors require an official HSK score at the school’s designated band, whereas English-medium XJTU programmes screen IELTS Academic, TOEFL iBT (2-year ETS reporting validity), or XJTU-recognised prior English-instruction documentation; verify current score tables on sie.xjtu.edu.cn/en/.',
        sourceUrls: ['https://sie.xjtu.edu.cn/en/'],
      },
      {
        headingEn: 'Direct School of International Education (SIE) dossier upload and medical-track checks',
        bodyEn:
          'All files are lodged directly through XJTU’s School of International Education online portal (sie.xjtu.edu.cn/en/), attaching passport scans, notarised diplomas and transcripts, study/research plans, Foreigner Physical Examination Forms, non-criminal certificates, language reports, and two professorial recommendation letters for Master’s/PhD tracks.\n\nIndian nationals evaluating XJTU’s clinical MBBS track with intentions to register in India must independently verify mandatory pre-entry NEET-UG qualification alongside National Medical Commission (nmc.org.in) Foreign Medical Graduate Licentiate Rules (course duration, English medium, same-institution clinical internship, and PRC medical-licensing parity) and NBEMS FMGE/NExT screening.',
        sourceUrls: ['https://sie.xjtu.edu.cn/en/', 'https://www.nmc.org.in/'],
      },
      {
        headingEn: 'Chinese Government Scholarship (CSC) and XJTU Siyuan / Xi’an municipal awards',
        bodyEn:
          'Annual RMB tuition and Shaanxi campus dormitory charges vary across undergraduate, master’s, and doctoral divisions on sie.xjtu.edu.cn/en/.\n\nMerit-based funding channels at XJTU encompass Chinese Government Scholarships (CSC), XJTU institutional fellowships (such as Siyuan awards), and Xi’an municipal international-student grants, each closing ahead of self-funded rounds. Never pay third-party brokers claiming assured CSC awards or XJTU offers.',
        sourceUrls: ['https://sie.xjtu.edu.cn/en/', 'https://en.xjtu.edu.cn/'],
      },
      {
        headingEn: 'XJTU Admission Notice, X1 vs X2 visas, and Shaanxi Residence Permit conversion',
        bodyEn:
          'Matriculating degree admits receive XJTU’s official Admission Notice and visa-application form to request an X1 student visa (for study exceeding 180 days, converted post-arrival into a Foreigner Residence Permit in Xi’an) or X2 short-term study visa at a Chinese embassy or visa centre.\n\nThis guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on sie.xjtu.edu.cn and nmc.org.in.',
        sourceUrls: ['https://sie.xjtu.edu.cn/en/', 'https://en.xjtu.edu.cn/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Xi’an Jiaotong University (XJTU) offer postgraduate engineering and management degrees in English?',
        answerEn:
          'Yes — XJTU’s School of International Education (sie.xjtu.edu.cn/en/) publishes numerous all-English Master’s and PhD programmes across engineering, science, and management alongside selected English-taught undergraduate options.',
        sourceUrls: ['https://sie.xjtu.edu.cn/en/'],
      },
      {
        questionEn: 'How do language-certificate rules differ across Mandarin-taught and English-taught XJTU majors?',
        answerEn:
          'Mandarin-delivered XJTU programmes require the school’s specified HSK band, while English-delivered programmes require IELTS Academic, TOEFL iBT, or accepted English-medium proof; inspect current thresholds on sie.xjtu.edu.cn/en/.',
        sourceUrls: ['https://sie.xjtu.edu.cn/en/'],
      },
      {
        questionEn: 'Which official scholarships support international degree entrants at XJTU in Xi’an?',
        answerEn:
          'Qualified applicants compete on merit for Chinese Government Scholarships (CSC), XJTU university scholarships, and Xi’an municipal awards during the scholarship window posted on sie.xjtu.edu.cn/en/.',
        sourceUrls: ['https://sie.xjtu.edu.cn/en/'],
      },
      {
        questionEn: 'What statutory checks apply to Indian students considering MBBS at Xi’an Jiaotong University?',
        answerEn:
          'Indian citizens aiming to practise in India must hold valid pre-admission NEET-UG qualification and verify compliance with National Medical Commission (nmc.org.in) Foreign Medical Graduate Licentiate Rules plus post-degree FMGE/NExT licensing.',
        sourceUrls: ['https://www.nmc.org.in/', 'https://sie.xjtu.edu.cn/en/'],
      },
    ],
  },

  'studying-chemical-engineering-across-asia': {
    descriptionEn:
      'Chemical and biomolecular engineering across Asia — reaction kinetics, separation unit operations & bioprocessing, NUS ChBE & Universiti Malaya hubs, and Singapore PEB / Washington Accord licensing.',
    sections: [
      {
        headingEn: 'Reaction engineering, transport phenomena, and industrial scale-up across Asia',
        bodyEn:
          'Chemical engineering translates laboratory molecular chemistry into continuous industrial production — applying chemical thermodynamics, fluid mechanics, heat and mass transfer, reaction kinetics, and separation unit operations across refining, specialty polymers, semiconductor ultrapure chemicals, biopharmaceuticals, and clean-hydrogen systems.\n\nSeveral East and Southeast Asian economies operate major downstream petrochemical, oleochemical, wafer-chemical, and biologics manufacturing complexes directly integrated with university chemical-engineering faculties.',
        sourceUrls: ['https://cde.nus.edu.sg/chbe/', 'https://engine.um.edu.my/'],
      },
      {
        headingEn: 'Regional faculties: NUS Singapore, Universiti Malaya, Korea, Japan, Taiwan, and Thailand',
        bodyEn:
          'English-medium undergraduate and postgraduate cohorts sit in Singapore and Malaysia, complemented by research-heavy chemical-engineering schools across Northeast and Southeast Asia.\n\nCompare pilot-plant laboratories, reaction-catalysis vs biomolecular concentrations, and teaching language school by school rather than relying on broad country generalisations.',
        bullets: [
          'Singapore — NUS Department of Chemical and Biomolecular Engineering (cde.nus.edu.sg/chbe/), connected to Singapore’s biologics and Jurong Island process ecosystem',
          'Malaysia — Universiti Malaya Faculty of Engineering in Kuala Lumpur (engine.um.edu.my/), linked to downstream energy and oleochemical processing',
          'Japan, South Korea, and China — catalysis, electrochemical energy, and polymer reaction institutes (check English graduate tracks via studyinjapan.go.jp/en/ and university portals)',
          'Taiwan, Thailand, and Hong Kong — established chemical-process curricula including National Taiwan University and Chulalongkorn University international tracks',
        ],
        sourceUrls: [
          'https://cde.nus.edu.sg/chbe/',
          'https://engine.um.edu.my/',
          'https://www.studyinjapan.go.jp/en/',
        ],
      },
      {
        headingEn: 'Four technical concentrations: process systems, catalysis/polymers, bioprocessing, and decarbonisation',
        bodyEn:
          'Modern Asian departments frequently pair classic chemical engineering with biomolecular or environmental process tracks — inspect mandatory Year 3/4 design projects (such as HAZOP safety studies and P&ID plant simulation) on each school’s syllabus.',
        bullets: [
          'Process systems engineering — reactor design, distillation/membrane separation, and PLC process control',
          'Catalytic and macromolecular materials — heterogeneous catalysts, polymer rheology, and electronic chemicals',
          'Biochemical and biomolecular engineering — bioreactor fermentation, cell-culture scale-up, and downstream purification',
          'Decarbonisation and circular processes — carbon capture, green-hydrogen electrolysis, and industrial effluent treatment',
        ],
        sourceUrls: ['https://cde.nus.edu.sg/chbe/', 'https://engine.um.edu.my/'],
      },
      {
        headingEn: 'English-medium availability plus Chemistry, Calculus, Physics, IELTS/TOEFL, and GRE gates',
        bodyEn:
          'Full English bachelor’s delivery is standard at NUS (cde.nus.edu.sg/chbe/), Universiti Malaya (engine.um.edu.my/), Hong Kong universities, and Thai international engineering programmes (such as Chulalongkorn’s English BEng tracks), whereas Japan (studyinjapan.go.jp/en/), South Korea, Taiwan, and China concentrate all-English delivery chiefly at MSc and PhD level.\n\nUndergraduate screening requires upper-secondary Chemistry, Mathematics/Calculus, and Physics (via A-Levels, IB Diploma, STPM/PASUM, SAT, or national Grade 12 boards) plus IELTS Academic or TOEFL iBT (2-year ETS validity). Graduate admissions review a relevant BEng transcript alongside English scores and GRE General results (reportable for five years) where specified.',
        sourceUrls: [
          'https://cde.nus.edu.sg/chbe/',
          'https://engine.um.edu.my/',
          'https://www.studyinjapan.go.jp/en/',
        ],
      },
      {
        headingEn: 'Washington Accord parity and Singapore Professional Engineers Board (PEB) branches',
        bodyEn:
          'Students who may pursue statutory licensure should confirm early whether their exact BEng degree carries accreditation from a national Washington Accord signatory board. Under regulators such as Singapore’s Professional Engineers Board (www1.peb.gov.sg/), Chemical Engineering stands as a distinct statutory branch of professional engineering registration, requiring an approved degree, structured practical postgraduate experience, and board examinations.\n\nBecause professional-engineer licensing statutes remain strictly national, verify accredited-qualification lists directly with the regulator in the jurisdiction where you plan to practise.',
        sourceUrls: ['https://www1.peb.gov.sg/', 'https://cde.nus.edu.sg/chbe/'],
      },
      {
        headingEn: 'Process manufacturing, biopharma, semiconductor chemicals, and clean-energy roles',
        bodyEn:
          'Chemical-engineering training opens technical roles across continuous chemical plants, pharmaceutical biologics GMP manufacturing, semiconductor wet-process/gas engineering, battery-material refining, water desalination, and environmental safety consulting.\n\nGlobalStudyBoard publishes no salary forecasts or job placement claims, as hiring depends on individual technical competence and national work-pass rules.',
        bullets: [
          'Continuous chemical, polymer, and specialty-material plant operations',
          'Refining, oleochemicals, hydrogen, and electrochemical energy systems',
          'Biopharmaceutical fermentation, downstream purification, and food processing',
          'Industrial process safety (HAZOP), desalination, and emissions-abatement engineering',
        ],
        sourceUrls: ['https://cde.nus.edu.sg/chbe/', 'https://engine.um.edu.my/'],
      },
      {
        headingEn: 'Direct faculty portal verification and non-advice safeguard',
        bodyEn:
          'Shortlist departments matching your chosen process or biomolecular concentration, audit unit-operations laboratory modules and Washington Accord status, and submit applications exclusively through university portals without paying intermediaries claiming assured offers.\n\nThis guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on cde.nus.edu.sg, engine.um.edu.my, studyinjapan.go.jp, and www1.peb.gov.sg.',
        sourceUrls: [
          'https://cde.nus.edu.sg/chbe/',
          'https://engine.um.edu.my/',
          'https://www1.peb.gov.sg/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Asian universities anchor major English-taught chemical and biomolecular engineering faculties?',
        answerEn:
          'NUS Department of Chemical and Biomolecular Engineering (cde.nus.edu.sg/chbe/) in Singapore and Universiti Malaya Faculty of Engineering (engine.um.edu.my/) in Kuala Lumpur deliver full English degrees alongside Hong Kong campuses and Thai international tracks, while Japan, South Korea, Taiwan, and China host extensive English graduate labs.',
        sourceUrls: ['https://cde.nus.edu.sg/chbe/', 'https://engine.um.edu.my/'],
      },
      {
        questionEn: 'Are undergraduate chemical-engineering degrees taught in English across every Asian country?',
        answerEn:
          'No — undergraduate instruction runs in English across Singapore, Malaysia, Hong Kong, and designated international programmes in Thailand/Taiwan/Korea/Japan, whereas standard public bachelor’s tracks in Northeast Asia often teach in the national language; check each curriculum portal.',
        sourceUrls: ['https://www.studyinjapan.go.jp/en/', 'https://cde.nus.edu.sg/chbe/'],
      },
      {
        questionEn: 'How do chemical and biomolecular engineering curricula split upper-year specialisations?',
        answerEn:
          'Departments commonly group electives around process systems design/control, catalytic and polymer materials, biochemical/biopharmaceutical processing, and decarbonisation/clean-energy engineering.',
        sourceUrls: ['https://cde.nus.edu.sg/chbe/'],
      },
      {
        questionEn: 'Which school subjects and exams are expected for chemical-engineering admission?',
        answerEn:
          'Bachelor’s entry requires senior-secondary Chemistry, Calculus/Mathematics, and Physics plus IELTS Academic or TOEFL iBT where applicable; Master’s/PhD entry requires an engineering/chemical BEng and occasionally GRE General scores.',
        sourceUrls: ['https://cde.nus.edu.sg/chbe/', 'https://engine.um.edu.my/'],
      },
      {
        questionEn: 'Is Chemical Engineering recognised for statutory Professional Engineer registration in Singapore?',
        answerEn:
          'Yes — Chemical Engineering is a recognised branch under Singapore’s Professional Engineers Board (www1.peb.gov.sg/), subject to holding an approved degree, prescribed practical experience, and passing statutory examinations.',
        sourceUrls: ['https://www1.peb.gov.sg/'],
      },
    ],
  },

  'keio-university-admission-guide': {
    descriptionEn:
      'Keio University (Tokyo & Kanagawa, Japan) international admissions — PEARL Economics at Mita/Hiyoshi, GIGA Policy & Environment/Info Studies at SFC, document-only AO screening, and keio.ac.jp rules.',
    sections: [
      {
        headingEn: 'Keio’s multi-campus Tokyo/Kanagawa footprint and programme-specific admissions',
        bodyEn:
          'Founded in Tokyo as Japan’s oldest private comprehensive university, Keio University (keio.ac.jp/en/admissions/international-student/programs-offered-in-english/) spans six specialized campuses across Tokyo and Kanagawa — including Mita in central Tokyo (upper-division Economics, Law, Business and Commerce, Letters), Hiyoshi in Yokohama, and the Shonan Fujisawa Campus (SFC) in Fujisawa.\n\nInternational school-leavers applying without Japanese proficiency target two self-contained, all-English bachelor’s pathways: PEARL in the Faculty of Economics and the GIGA Programme at SFC. Because Keio runs zero university-wide English common app, candidates file directly into PEARL’s or GIGA’s separate portal.',
        sourceUrls: [
          'https://www.keio.ac.jp/en/admissions/international-student/programs-offered-in-english/',
        ],
      },
      {
        headingEn: 'PEARL (Mita/Hiyoshi): four-year BA in Economics taught entirely in English',
        bodyEn:
          'PEARL — Programme in Economics for Alliances, Research and Leadership (keio.ac.jp/en/admissions/undergraduate/pearl/) — admits September freshmen into Keio’s Faculty of Economics to complete a four-year economics degree entirely in English with zero Japanese prerequisite at entry.\n\nPEARL operates multiple annual Application Periods (Periods I–III) via holistic dossier review: candidates upload secondary transcripts, standardised test scores (SAT, ACT, IB Diploma, or GCE A-Levels per PEARL’s current rulebook), TOEFL iBT (2-year ETS validity) or IELTS Academic scores, and written application essays without flying to Tokyo for a written exam.',
        bullets: [
          'Faculty of Economics (Hiyoshi lower-division / Mita upper-division) — four-year all-English BA in Economics',
          'September autumn matriculation across staggered Application Periods on keio.ac.jp/en/admissions/undergraduate/pearl/',
          'Pure dossier screening in English — no on-campus Japanese written test',
          'Requires an accepted standardised credential (SAT, ACT, IB, or A-Levels per rulebook) plus TOEFL iBT or IELTS Academic',
        ],
        sourceUrls: ['https://www.keio.ac.jp/en/admissions/undergraduate/pearl/'],
      },
      {
        headingEn: 'GIGA at Shonan Fujisawa Campus (SFC): Policy Management and Environment & Info Studies',
        bodyEn:
          'At Keio’s Shonan Fujisawa Campus, the GIGA Programme (Global Information and Governance Academic Programme, keio.ac.jp/en/admissions/faculty/examinations/ao-giga-sfc-pem/) awards an all-English BA across two interdisciplinary faculties: Policy Management and Environment and Information Studies, uniting software/data engineering, interaction design, public governance, and sustainability.\n\nGIGA selects entrants through Admissions Office (AO) screening; overseas residents commonly apply via GIGA’s Winter/online AO screening round where dossiers, video/essay submissions, and optional SAT/ACT/IB/A-Level plus TOEFL/IELTS evidence are evaluated online without travel to Japan, whereas domestic AO rounds can include in-person interviews.',
        bullets: [
          'Shonan Fujisawa Campus (SFC) — choose Faculty of Policy Management or Faculty of Environment and Information Studies',
          'Project-driven curriculum combining computing, media/interaction design, governance, and environmental systems in English',
          'AO dossier screening offering an online-only evaluation round for overseas applicants',
          'Inspect active GIGA screening windows, essay/study-plan prompts, and accepted test codes on keio.ac.jp',
        ],
        sourceUrls: ['https://www.keio.ac.jp/en/admissions/faculty/examinations/ao-giga-sfc-pem/'],
      },
      {
        headingEn: 'Decentralised English dossier screening vs Japanese-medium faculty entrance exams',
        bodyEn:
          'Unlike Keio’s Japanese-taught faculties (which screen international entrants through JASSO EJU scores and faculty-specific written examinations in Japanese), PEARL and GIGA operate independent English-language dossier portals with non-interchangeable essay prompts, referee rules, and fee deadlines.\n\nDownload PEARL’s Application Guidebook and SFC’s GIGA Application Guidebook separately from keio.ac.jp rather than assuming a shared checklist.',
        sourceUrls: [
          'https://www.keio.ac.jp/en/admissions/international-student/programs-offered-in-english/',
          'https://www.keio.ac.jp/en/admissions/undergraduate/pearl/',
          'https://www.keio.ac.jp/en/admissions/faculty/examinations/ao-giga-sfc-pem/',
        ],
      },
      {
        headingEn: 'English-medium Master’s, PhD, and professional graduate schools across Keio',
        bodyEn:
          'At postgraduate level, Keio delivers all-English Master’s and Doctoral tracks across Science and Technology (Yagami), Media Design (KMD), System Design and Management (SDM), Media and Governance (SFC), Economics, Taxation Policy and Management, and international MBA exchange/double-degree options (keio.ac.jp/en/admissions/international-student/programs-offered-in-english/).\n\nPrivate-university JPY tuition schedules, Keio institutional scholarships, and MEXT University Recommendation quotas differ by graduate school and reset yearly — inspect each graduate school’s official bursar and financial-aid page.',
        sourceUrls: [
          'https://www.keio.ac.jp/en/admissions/international-student/programs-offered-in-english/',
        ],
      },
      {
        headingEn: 'Direct Keio portal filing, COE / Student status, and anti-scam notice',
        bodyEn:
          'Match your academic goal to PEARL (Economics), GIGA (SFC interdisciplinary computing/policy/design), or a specific Keio graduate school, order direct ETS TOEFL / College Board SAT / IELTS score transmissions using that faculty’s exact institutional code, and submit before the JST closing timestamp.\n\nNo consultancy can promise admission to Keio University. This guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on keio.ac.jp.',
        sourceUrls: [
          'https://www.keio.ac.jp/en/admissions/international-student/programs-offered-in-english/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do Keio’s PEARL and GIGA English undergraduate programmes differ academically and geographically?',
        answerEn:
          'PEARL confers a four-year BA in Economics across Hiyoshi and central Tokyo’s Mita Campus (September intake), whereas GIGA at Shonan Fujisawa Campus (SFC) in Kanagawa confers an interdisciplinary BA in Policy Management or Environment and Information Studies spanning computing, design, and governance.',
        sourceUrls: [
          'https://www.keio.ac.jp/en/admissions/undergraduate/pearl/',
          'https://www.keio.ac.jp/en/admissions/faculty/examinations/ao-giga-sfc-pem/',
        ],
      },
      {
        questionEn: 'Is prior Japanese fluency required to matriculate into PEARL or GIGA at Keio University?',
        answerEn:
          'No — both PEARL and GIGA evaluate applicants in English and allow full four-year bachelor’s completion in English (with optional beginner Japanese classes available after enrolment).',
        sourceUrls: [
          'https://www.keio.ac.jp/en/admissions/international-student/programs-offered-in-english/',
        ],
      },
      {
        questionEn: 'Does Keio run a single combined online application covering both PEARL and GIGA?',
        answerEn:
          'No — PEARL (Faculty of Economics) and GIGA (SFC) publish independent guidebooks, essay tasks, reporting codes, and application windows on keio.ac.jp.',
        sourceUrls: [
          'https://www.keio.ac.jp/en/admissions/undergraduate/pearl/',
          'https://www.keio.ac.jp/en/admissions/faculty/examinations/ao-giga-sfc-pem/',
        ],
      },
      {
        questionEn: 'Which standardised and English exams are submitted for Keio PEARL or GIGA?',
        answerEn:
          'PEARL requires an accepted standardised credential (such as SAT, ACT, IB Diploma, or GCE A-Levels per its active guidebook) plus TOEFL iBT or IELTS Academic, while GIGA reviews AO dossier submissions alongside accepted academic/test scores; check exact codes on keio.ac.jp.',
        sourceUrls: [
          'https://www.keio.ac.jp/en/admissions/undergraduate/pearl/',
          'https://www.keio.ac.jp/en/admissions/faculty/examinations/ao-giga-sfc-pem/',
        ],
      },
    ],
  },

  'tohoku-university-admission-guide': {
    descriptionEn:
      'Tohoku University (Sendai, Japan) international admissions — launch of English-medium Gateway College (April 2027, October overseas intake) replacing legacy FGL (ended 2026), graduate labs, and tohoku.ac.jp checks.',
    sections: [
      {
        headingEn: 'Sendai’s Tohoku University and its restructured English undergraduate architecture',
        bodyEn:
          'Based in Sendai, Miyagi Prefecture in northern Honshu, Tohoku University (tohoku.ac.jp/en/admissions/) is a leading Japanese national research university corporation known internationally for materials science, physics, chemistry, aerospace/mechanical engineering, and life sciences.\n\nInternational undergraduate applicants must note a major institutional transition: Tohoku has retired freshman entry into its legacy Future Global Leadership (FGL) tracks and introduced Gateway College as its new all-English undergraduate pathway. Always verify active cohort rules directly on admissions.tohoku.ac.jp.',
        sourceUrls: [
          'https://www.tohoku.ac.jp/en/admissions/',
          'https://admissions.tohoku.ac.jp/en/admissions/undergraduate/gateway_college/',
        ],
      },
      {
        headingEn: 'Closure of legacy FGL undergraduate intakes (final FGL cohort concluded 2026)',
        bodyEn:
          'For over a decade, Tohoku’s English-medium bachelor’s route operated under the Future Global Leadership (FGL) umbrella (insc.tohoku.ac.jp/english/degree/undergraduate-english/), admitting international freshmen directly into three specialised four-year science/engineering majors: Advanced Molecular Chemistry (AMC), International Mechanical and Aerospace Engineering (IMAC-U), and Applied Marine Biology (AMB).\n\nOfficial Tohoku notices confirm that FGL undergraduate recruitment has ended — its final undergraduate intake concluded in 2026 — as Tohoku consolidates English-medium freshman entry into Gateway College. Treat older third-party guides referencing FGL freshman deadlines as historical.',
        bullets: [
          'Legacy FGL bachelor’s majors: Advanced Molecular Chemistry (AMC), International Mechanical & Aerospace Engineering (IMAC-U), Applied Marine Biology (AMB)',
          'Four-year English-delivered direct-major degrees formerly screened via AO dossier + interview',
          'FGL undergraduate intakes have closed (last intake ended in 2026) — succeeded by Gateway College',
        ],
        sourceUrls: [
          'https://www.insc.tohoku.ac.jp/english/degree/undergraduate-english/',
          'https://admissions.tohoku.ac.jp/en/admissions/undergraduate/gateway_college/',
        ],
      },
      {
        headingEn: 'Gateway College (launching April 2027, with October intake for overseas curricula)',
        bodyEn:
          'Tohoku’s new all-English undergraduate route, Gateway College (admissions.tohoku.ac.jp/en/admissions/undergraduate/gateway_college/), is scheduled to open in April 2027. Rather than locking freshmen into a narrow laboratory major on Day 1, Gateway College brings international and Japanese cohorts together inside an English-medium cross-disciplinary liberal-arts and quantitative foundation before delayed major declaration.\n\nPublished Tohoku outlines indicate comprehensive Admissions Office screening divided across broad academic streams (such as STEM and Humanities & Social Sciences) alongside staggered entry windows — specifically an October matriculation track aligned to graduates of overseas secondary systems. Read official Gateway College guidebooks on admissions.tohoku.ac.jp for exact major-progression rules, fees, and dates.',
        bullets: [
          'Successor all-English undergraduate college at Tohoku, scheduled launch April 2027',
          'Interdisciplinary liberal-arts and STEM/Humanities foundation ahead of upper-year major selection',
          'Comprehensive AO screening tracks (including an October intake tailored to overseas secondary graduates)',
          'Confirm live eligibility, accepted standardised exams, and deadlines on admissions.tohoku.ac.jp',
        ],
        sourceUrls: ['https://admissions.tohoku.ac.jp/en/admissions/undergraduate/gateway_college/'],
      },
      {
        headingEn: 'English AO dossier evaluation vs Japanese-medium Common Test / EJU routes',
        bodyEn:
          'Tohoku’s English-medium undergraduate screening relies on holistic AO dossier review — evaluating high-school transcripts, accepted standardised credentials (such as SAT, ACT, IB Diploma, GCE A-Levels, or EJU English papers as specified in the active guidebook), TOEFL iBT (2-year ETS validity) or IELTS Academic scores, essays, and interviews without requiring Japanese-medium written papers.\n\nSeparately, Tohoku’s traditional Japanese-taught faculties admit privately financed international freshmen via Japanese-medium JASSO EJU scores and on-campus Sendai written/oral examinations (tohoku.ac.jp/en/admissions/). Never mix deadlines across the two tracks.',
        sourceUrls: [
          'https://admissions.tohoku.ac.jp/en/admissions/undergraduate/gateway_college/',
          'https://www.tohoku.ac.jp/en/admissions/',
        ],
      },
      {
        headingEn: 'Sendai graduate research divisions, laboratory (Kenkyushitsu) matching, and MEXT',
        bodyEn:
          'Across Master’s and Doctoral divisions in Science, Engineering, Information Sciences, Materials, Life Sciences, Agricultural Science, and International Cultural Studies, Tohoku offers extensive all-English research supervision (tohoku.ac.jp/en/admissions/). Graduate entry typically begins by emailing a prospective Sendai laboratory professor with your CV, transcripts, and research proposal prior to formal graduate-school filing.\n\nMerit funding encompasses MEXT Embassy and University Recommendation fellowships, JASSO awards, and Tohoku’s own presidential/tuition-waiver schemes under national-university JPY fee schedules.',
        sourceUrls: ['https://www.tohoku.ac.jp/en/admissions/'],
      },
      {
        headingEn: 'Sendai application verification, COE / Student visa, and non-advice notice',
        bodyEn:
          'Select either Gateway College (for October/April English bachelor’s entry from 2027) or your specific Tohoku graduate school, assemble official transcripts plus direct ETS TOEFL / IELTS / SAT score transmissions, and file exclusively via tohoku.ac.jp portals.\n\nReject any commercial agency claiming assured Tohoku seats or MEXT nominations. This guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on admissions.tohoku.ac.jp and tohoku.ac.jp.',
        sourceUrls: [
          'https://admissions.tohoku.ac.jp/en/admissions/undergraduate/gateway_college/',
          'https://www.tohoku.ac.jp/en/admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How has Tohoku University changed its English-medium bachelor’s degrees?',
        answerEn:
          'Tohoku closed freshman recruitment into its legacy Future Global Leadership (FGL) science/engineering majors (whose last undergraduate intake ended in 2026) and announced Gateway College, launching in April 2027 with an October intake for overseas-educated students.',
        sourceUrls: [
          'https://admissions.tohoku.ac.jp/en/admissions/undergraduate/gateway_college/',
          'https://www.insc.tohoku.ac.jp/english/degree/undergraduate-english/',
        ],
      },
      {
        questionEn: 'Can new international freshmen still apply to FGL AMC, IMAC-U, or AMB?',
        answerEn:
          'No — insc.tohoku.ac.jp confirms FGL undergraduate admissions have ended (last intake concluded 2026); prospective English-track undergraduates should consult Gateway College on admissions.tohoku.ac.jp.',
        sourceUrls: [
          'https://www.insc.tohoku.ac.jp/english/degree/undergraduate-english/',
          'https://admissions.tohoku.ac.jp/en/admissions/undergraduate/gateway_college/',
        ],
      },
      {
        questionEn: 'How is Gateway College structured compared with direct-major Japanese faculties?',
        answerEn:
          'Gateway College pairs international and domestic undergraduates in an all-English interdisciplinary foundation before upper-year major selection, offering comprehensive AO screening across STEM and Humanities/Social Sciences tracks.',
        sourceUrls: ['https://admissions.tohoku.ac.jp/en/admissions/undergraduate/gateway_college/'],
      },
      {
        questionEn: 'Are Japanese-medium entrance exams required for Tohoku’s English undergraduate or graduate tracks?',
        answerEn:
          'No — Tohoku’s English-medium routes evaluate English proficiency (TOEFL iBT / IELTS Academic) and accepted international academic/standardised credentials (or graduate research plans) rather than Japanese-language entrance papers; confirm exact rules on tohoku.ac.jp/en/admissions/.',
        sourceUrls: [
          'https://admissions.tohoku.ac.jp/en/admissions/undergraduate/gateway_college/',
          'https://www.tohoku.ac.jp/en/admissions/',
        ],
      },
    ],
  },

  'studying-natural-sciences-in-japan': {
    descriptionEn:
      'Studying pure natural sciences in Japan (Physics, Chemistry, Biology, Earth & Planetary Sciences) — UTokyo Global Science Course (GSC) Year-3 transfer, Institute of Science Tokyo graduate labs, Kenkyushitsu mentorship, and EJU Science.',
    sections: [
      {
        headingEn: 'Pure sciences inside Japanese Faculties of Science (Rigakubu)',
        bodyEn:
          'Fundamental natural sciences in Japan — theoretical and experimental physics, organic/inorganic/physical chemistry, molecular and organismal biology, astronomy, and earth/planetary sciences — reside inside dedicated Faculties of Science (Rigakubu) and Graduate Schools of Science, separate from applied Kogakubu engineering schools and clinical Igakubu medical faculties.\n\nStudents aiming for basic scientific investigation, synchrotron/accelerator experiments, wet-lab synthesis, or doctoral research navigate distinct English-medium entry points at undergraduate versus postgraduate level.',
        sourceUrls: [
          'https://www.u-tokyo.ac.jp/en/prospective-students/undergraduate_english.html',
          'https://www.studyinjapan.go.jp/en/',
        ],
      },
      {
        headingEn: 'UTokyo’s Global Science Course (GSC) Year-3 transfer vs widespread English graduate divisions',
        bodyEn:
          'At bachelor’s level, standalone four-year English-taught pure-science cohorts remain selective and relatively few across Japan. One prominent structural pathway is The University of Tokyo’s Global Science Course (GSC, u-tokyo.ac.jp/en/prospective-students/undergraduate_english.html) inside its Faculty of Science — an all-English third-year undergraduate transfer route for students who have completed at least two years of collegiate science coursework outside Japan, culminating in a UTokyo Bachelor of Science.\n\nBy contrast, Master’s and Doctoral divisions across Japanese national research institutions — including Institute of Science Tokyo (admissions.isct.ac.jp/en/013/graduate/programs) alongside UTokyo, Kyoto, Osaka, and Tohoku — offer broad English-supervised pure-science degree programmes because laboratory seminars and journal publications operate internationally in English.',
        bullets: [
          'Undergraduate transfer spotlight: UTokyo Global Science Course (GSC) — Year-3 English transfer into Faculty of Science',
          'First-year-entry all-English BSc pure-science seats are limited — audit individual national university portals',
          'Postgraduate MSc/PhD: extensive English-supervised physics, chemistry, biology, and earth-science labs (e.g. admissions.isct.ac.jp)',
        ],
        sourceUrls: [
          'https://www.u-tokyo.ac.jp/en/prospective-students/undergraduate_english.html',
          'https://admissions.isct.ac.jp/en/013/graduate/programs',
        ],
      },
      {
        headingEn: 'The Kenkyushitsu (professor-led laboratory) apprenticeship model',
        bodyEn:
          'Japanese natural-science degrees revolve around the Kenkyushitsu — a professor-directed research group where final-year BSc undergraduates and all MSc/PhD candidates hold full-time bench or theoretical desks, participate in weekly journal clubs, and execute thesis experiments on shared spectrometers, cleanrooms, telescopes, or sequencing cores.\n\nBecause experimental topics, grant instrumentation, and English mentorship depend directly on your Principal Investigator, read recent ArXiv/journal papers from target Kenkyushitsu groups before filing.',
        sourceUrls: [
          'https://admissions.isct.ac.jp/en/013/graduate/programs',
          'https://www.u-tokyo.ac.jp/en/prospective-students/undergraduate_english.html',
        ],
      },
      {
        headingEn: 'JASSO EJU Science/Maths papers vs graduate PI outreach, IELTS/TOEFL, and GRE',
        bodyEn:
          'Privately financed freshman routes at Japanese science faculties commonly incorporate JASSO’s Examination for Japanese University Admission for International Students (EJU, jasso.go.jp/en/ryugaku/eju/index.html), where both the Science paper (selecting two from Physics, Chemistry, and Biology) and Mathematics Course 2 can be sat in English or Japanese depending on faculty rules, paired with secondary university exams.\n\nPostgraduate MSc/PhD admission typically follows pre-application PI correspondence: email prospective professors with transcripts and a research abstract, then lodge formal graduate-school dossiers containing TOEFL iBT (2-year ETS validity) or IELTS Academic reports and GRE General/Subject scores (reportable for five years) where requested.',
        bullets: [
          'Freshman science entry: check JASSO EJU Science (2 of Physics/Chemistry/Biology) + Mathematics Course 2 rules on jasso.go.jp',
          'Postgraduate science entry: prior PI correspondence + research proposal + TOEFL iBT / IELTS Academic (and GRE where listed)',
          'Verify departmental test codes and sitting deadlines on admissions.isct.ac.jp and u-tokyo.ac.jp',
        ],
        sourceUrls: [
          'https://www.jasso.go.jp/en/ryugaku/eju/index.html',
          'https://admissions.isct.ac.jp/en/013/graduate/programs',
        ],
      },
      {
        headingEn: 'National-university JPY tuition, MEXT/JASSO science fellowships, and fee waivers',
        bodyEn:
          'National university corporations charge standardised annual JPY tuition across Faculties and Graduate Schools of Science (substantially lower than private laboratory tuition), supplemented by post-matriculation half/full tuition waivers, MEXT Embassy and University Recommendation scholarships, JASSO stipends, and doctoral research fellowships listed on studyinjapan.go.jp/en/.\n\nConfirm active JPY schedules on official university portals and reject any paid broker promising assured fellowships.',
        bullets: [
          'Compare standardised national-university JPY science tuition against private-university laboratory schedules',
          'Track MEXT, JASSO, and doctoral research stipends via studyinjapan.go.jp/en/ and graduate-school portals',
          'No legitimate Japanese laboratory seat or MEXT nomination is sold through commercial agents',
        ],
        sourceUrls: ['https://www.studyinjapan.go.jp/en/'],
      },
      {
        headingEn: 'Doctoral progression, R&D trajectories, and COE / status verification',
        bodyEn:
          'Rigakubu and Graduate School of Science alumni advance heavily into doctoral fellowships, national research institutes, chemical/photonics/biotech R&D, quantitative data modelling, and academic posts. Post-graduation work in Japan requires transitioning from Student residence status to an appropriate work/research residence status under Japanese immigration law.\n\nThis guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on studyinjapan.go.jp, u-tokyo.ac.jp, admissions.isct.ac.jp, and jasso.go.jp.',
        sourceUrls: [
          'https://www.studyinjapan.go.jp/en/',
          'https://admissions.isct.ac.jp/en/013/graduate/programs',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are pure physics, chemistry, and biology degrees taught in English in Japan?',
        answerEn:
          'At Master’s and PhD level, English-supervised science research is widespread across national universities (such as UTokyo and Institute of Science Tokyo); at undergraduate level options are selective, highlighted by UTokyo’s Global Science Course Year-3 transfer track.',
        sourceUrls: [
          'https://www.u-tokyo.ac.jp/en/prospective-students/undergraduate_english.html',
          'https://admissions.isct.ac.jp/en/013/graduate/programs',
        ],
      },
      {
        questionEn: 'How does The University of Tokyo’s Global Science Course (GSC) admit international undergraduates?',
        answerEn:
          'GSC (u-tokyo.ac.jp/en/prospective-students/undergraduate_english.html) is an all-English third-year undergraduate transfer programme in UTokyo’s Faculty of Science for applicants who have completed at least two years of university science coursework outside Japan.',
        sourceUrls: ['https://www.u-tokyo.ac.jp/en/prospective-students/undergraduate_english.html'],
      },
      {
        questionEn: 'Can JASSO EJU Science and Mathematics papers be taken in English?',
        answerEn:
          'JASSO offers EJU Science (two subjects chosen from Physics, Chemistry, Biology) and Mathematics in English as well as Japanese (jasso.go.jp/en/ryugaku/eju/index.html), though each Japanese faculty specifies which test language and subject combination it accepts.',
        sourceUrls: ['https://www.jasso.go.jp/en/ryugaku/eju/index.html'],
      },
      {
        questionEn: 'Why must graduate science applicants identify a Kenkyushitsu supervisor early?',
        answerEn:
          'Japanese MSc and PhD science training is embedded inside a specific professor’s research laboratory (Kenkyushitsu), so admissions committees frequently require prior supervisor correspondence and laboratory capacity sign-off.',
        sourceUrls: ['https://admissions.isct.ac.jp/en/013/graduate/programs'],
      },
    ],
  },

  'studying-medicine-and-health-sciences-in-japan': {
    descriptionEn:
      'Medicine and health sciences in Japan — Japanese-only 6-year clinical MD (Igakuka) & national medical exam vs English-accessible MPH and biomedical PhDs, plus India NEET-UG / NMC compliance.',
    sections: [
      {
        headingEn: 'Separating Japan’s 6-year clinical MD (Igakuka) from non-clinical health sciences',
        bodyEn:
          'Medical and health-science faculties in Japan encompass two fundamentally different academic tracks: the six-year undergraduate clinical physician degree (Igakuka) that trains licensed doctors, and research or public-health degrees spanning epidemiology, molecular medicine, nursing science, and pharmacology.\n\nProspective international students must confront a decisive linguistic fact upfront: six-year undergraduate clinical medicine in Japan is taught, examined at hospital bedsides, and licensed overwhelmingly in Japanese. As Keio University’s international admissions guidance notes (keio.ac.jp/en/admissions/international-student/), undergraduate instruction including Medicine runs in Japanese and demands advanced Japanese fluency — Japan is not an English-medium MBBS destination.',
        sourceUrls: [
          'https://www.keio.ac.jp/en/admissions/international-student/',
          'https://www.studyinjapan.go.jp/en/',
        ],
      },
      {
        headingEn: 'English-accessible postgraduate tracks: MPH, global health, and biomedical PhDs',
        bodyEn:
          'Outside the six-year physician-licensure track, Japanese national and private medical universities offer genuine English-medium Master’s and Doctoral degrees in Master of Public Health (MPH), international/global health policy, biostatistics, oncology, immunology, neuroscience, and regenerative biomedical research (studyinjapan.go.jp/en/).\n\nBecause these postgraduate degrees train medical scientists and public-health specialists rather than conferring clinical prescribing rights, laboratories regularly supervise international candidates entirely in English; verify language and degree scope per graduate school.',
        bullets: [
          'Master of Public Health (MPH) and global-health epidemiology — offered in English at selected Japanese graduate schools',
          'Biomedical, oncology, immunology, and neuroscience MSc/PhD labs — widely supervised in English',
          'Nursing and health-sciences research — English supervision depends on individual faculty advisors',
        ],
        sourceUrls: ['https://www.studyinjapan.go.jp/en/'],
      },
      {
        headingEn: 'Six-year Igakuka entrance exams vs PI-supervised graduate biomedical admissions',
        bodyEn:
          'Entering an undergraduate Japanese School of Medicine (at institutions such as UTokyo, Kyoto, Osaka, or Keio) requires clearing highly selective Japanese-medium written science/mathematics papers, medical essays, and multi-panel interviews alongside top-tier EJU/JLPT credentials.\n\nConversely, English-medium MPH and biomedical doctoral admissions follow the Principal Investigator model: secure informal laboratory mentorship from a medical-school professor, draft a research protocol, and submit academic transcripts with IELTS Academic or TOEFL iBT (2-year ETS validity) reports.',
        sourceUrls: [
          'https://www.keio.ac.jp/en/admissions/international-student/',
          'https://www.studyinjapan.go.jp/en/',
        ],
      },
      {
        headingEn: 'JLPT N1 clinical communication demands and Japan’s National Medical Practitioners Exam',
        bodyEn:
          'Taking patient histories during hospital clerkships and sitting Japan’s Ministry of Health, Labour and Welfare National Medical Practitioners Qualifying Examination (Ishi Kokka Shiken) require near-native clinical Japanese (typically JLPT N1 plus medical terminology). Treat any third-party advertisement claiming an "easy English MBBS in Japan" as inaccurate.\n\nFor non-clinical biomedical PhDs and MPH cohorts, English satisfies thesis requirements while introductory campus Japanese supports daily hospital-precinct life.',
        sourceUrls: [
          'https://www.keio.ac.jp/en/admissions/international-student/',
          'https://www.studyinjapan.go.jp/en/',
        ],
      },
      {
        headingEn: 'Mandatory India-side statutory rules: NEET-UG, NMC FMGL medium rule, and NExT/FMGE',
        bodyEn:
          'Indian citizens exploring any foreign primary medical qualification with hopes of practising in India are bound by Indian statutory law: qualifying NEET-UG (neet.nta.nic.in) prior to foreign admission and satisfying every clause of the National Medical Commission (nmc.org.in) Foreign Medical Graduate Licentiate (FMGL) Regulations — which mandate English-medium medical instruction, prescribed duration, same-institution clinical clerkship/internship, and full licensure eligibility in the awarding country — followed by NBEMS NExT/FMGE screening.\n\nBecause Japanese undergraduate clinical medicine is delivered in Japanese rather than English, verify NMC medium-of-instruction compliance directly on nmc.org.in before considering any clinical pathway, and reject paid assurances of Indian medical recognition.',
        bullets: [
          'Pre-admission NEET-UG qualification is statutory for Indian nationals — check neet.nta.nic.in',
          'Audit NMC FMGL rules (specifically the English-medium mandate vs Japanese-taught MD) on nmc.org.in',
          'Post-degree Indian registration requires clearing NBEMS licentiate/screening exams',
          'Zero agents or universities can promise NMC recognition or a medical licence',
        ],
        sourceUrls: ['https://www.nmc.org.in/', 'https://neet.nta.nic.in/'],
      },
      {
        headingEn: 'National vs private medical-school JPY fees, MEXT fellowships, and non-advice notice',
        bodyEn:
          'National university corporations charge standardised annual JPY tuition across medical and graduate health schools, whereas private Japanese six-year medical colleges levy multi-million-JPY clinical tuition; check official campus fee schedules and MEXT/JASSO postgraduate biomedical scholarships on studyinjapan.go.jp/en/.\n\nThis guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on studyinjapan.go.jp, keio.ac.jp, nmc.org.in, and neet.nta.nic.in.',
        sourceUrls: [
          'https://www.studyinjapan.go.jp/en/',
          'https://www.keio.ac.jp/en/admissions/international-student/',
          'https://www.nmc.org.in/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Japan offer six-year undergraduate clinical medicine (MD/MBBS equivalent) taught in English?',
        answerEn:
          'No — clinical undergraduate medical education and Japan’s National Medical Practitioners Qualifying Examination run in Japanese, requiring advanced Japanese fluency (around JLPT N1); confirm directly on medical-school admissions pages such as keio.ac.jp/en/admissions/international-student/.',
        sourceUrls: ['https://www.keio.ac.jp/en/admissions/international-student/'],
      },
      {
        questionEn: 'Which health and medical-science degrees in Japan can international students complete in English?',
        answerEn:
          'Master of Public Health (MPH), global-health policy, and MSc/PhD biomedical research laboratories (oncology, neuroscience, immunology, regenerative medicine) are widely supervised in English across Japanese national universities; verify active tracks on studyinjapan.go.jp/en/.',
        sourceUrls: ['https://www.studyinjapan.go.jp/en/'],
      },
      {
        questionEn: 'Why must Indian students check NMC medium-of-instruction rules before pursuing clinical medicine in Japan?',
        answerEn:
          'India’s National Medical Commission (nmc.org.in) mandates pre-entry NEET-UG (neet.nta.nic.in) plus FMGL compliance including English-medium instruction and local licensure parity, whereas Japan teaches clinical medicine in Japanese; verify statutory eligibility on nmc.org.in first.',
        sourceUrls: ['https://www.nmc.org.in/', 'https://neet.nta.nic.in/'],
      },
      {
        questionEn: 'How do international graduates apply for English-medium biomedical PhD or MPH programmes in Japan?',
        answerEn:
          'Applicants normally correspond first with a prospective laboratory Principal Investigator using a research proposal and transcripts, then file formal graduate-school applications with IELTS Academic or TOEFL iBT scores.',
        sourceUrls: ['https://www.studyinjapan.go.jp/en/'],
      },
    ],
  },

  'study-computing-and-artificial-intelligence-in-singapore': {
    descriptionEn:
      'Studying computing, AI, data science, and cybersecurity in Singapore — NUS School of Computing, NTU College of Computing and Data Science, SMU, and SUTD four-year Direct Honours compared.',
    sections: [
      {
        headingEn: 'Four all-English autonomous computing schools: NUS, NTU CCDS, SMU, and SUTD',
        bodyEn:
          'Degree-level computer science and artificial intelligence in Singapore centre on four public autonomous universities teaching 100% in English. Scale sits highest at the National University of Singapore School of Computing (comp.nus.edu.sg/) and Nanyang Technological University’s College of Computing and Data Science (CCDS, ntu.edu.sg/computing — elevated from NTU’s former School of Computer Science and Engineering). Singapore Management University (SMU) delivers seminar-style computing through its School of Computing and Information Systems with enterprise-fintech integration.\n\nMeanwhile, Singapore University of Technology and Design (sutd.edu.sg/) embeds Computer Science and Design alongside Artificial Intelligence inside a multidisciplinary design-studio pillar model. Audit active degree titles directly on comp.nus.edu.sg, ntu.edu.sg/computing, and sutd.edu.sg.',
        sourceUrls: [
          'https://www.comp.nus.edu.sg/',
          'https://www.ntu.edu.sg/computing',
          'https://www.sutd.edu.sg/',
        ],
      },
      {
        headingEn: 'Four-year Direct Honours structure, double-degree pairings, and credit internships',
        bodyEn:
          'Undergraduate computing tracks in Singapore follow a four-year Direct Honours curriculum: Years 1–2 establish discrete mathematics, linear algebra, data structures, algorithms, computer organisation, and software engineering, unlocking upper-year technical concentrations, honours dissertations/capstones, and credit-bearing 20-week or semester corporate attachments.\n\nNUS, NTU, and SMU also permit cross-faculty double degrees or second majors pairing Computer Science with Economics, Business, Mathematics, or Quantitative Finance; compare modular credit tables on each school’s portal.',
        bullets: [
          'NUS School of Computing (comp.nus.edu.sg) — Computer Science, Information Systems, Business Analytics, Information Security, and joint Computer Engineering',
          'NTU College of Computing and Data Science (ntu.edu.sg/computing) — Computer Science, Data Science & AI / AI & Society, and Computer Engineering',
          'SMU School of Computing and Information Systems — Computer Science, Information Systems, Computing & Law, and Software Engineering',
          'SUTD (sutd.edu.sg) — Computer Science and Design (CSD) and Design & Artificial Intelligence (DAI) studio pillars',
        ],
        sourceUrls: [
          'https://www.comp.nus.edu.sg/',
          'https://www.ntu.edu.sg/computing',
          'https://www.sutd.edu.sg/',
        ],
      },
      {
        headingEn: 'Technical focus tracks: neural AI/ML, cryptographic security, and distributed systems',
        bodyEn:
          'Upper-division electives allow students to specialise in machine learning, deep neural architectures, computer vision, and natural-language processing (anchored on multivariable calculus, matrix algebra, and stochastic probability), or pivot toward cryptographic cybersecurity, database/cloud systems engineering, computational biology, and enterprise analytics.\n\nInspect upper-year module catalogues on comp.nus.edu.sg, ntu.edu.sg/computing, and sutd.edu.sg because laboratory prerequisites and AI cluster tracks evolve annually.',
        sourceUrls: ['https://www.comp.nus.edu.sg/', 'https://www.ntu.edu.sg/computing'],
      },
      {
        headingEn: 'Holistic international freshman screening: HL/H2 Mathematics, SAT/ACT/AP, and IELTS/TOEFL',
        bodyEn:
          'Computer Science and AI represent some of Singapore’s most oversubscribed undergraduate intakes. Admissions committees conduct holistic aptitude-based review anchored by top-decile upper-secondary Mathematics scores across Singapore-Cambridge GCE A-Levels (H2 Mathematics), the IB Diploma (HL Mathematics), recognised Polytechnic Diplomas, or international Grade 12 boards (such as CBSE/ISC, UK A-Levels, or US diplomas paired with SAT, ACT, or AP Calculus/Physics rules per campus).\n\nWhere English proficiency proof is requested for international qualifications, universities specify IELTS Academic or TOEFL iBT (2-year ETS validity) minimums alongside coding/olympiad portfolios or aptitude interviews.',
        sourceUrls: [
          'https://www.comp.nus.edu.sg/',
          'https://www.ntu.edu.sg/computing',
          'https://www.sutd.edu.sg/',
        ],
      },
      {
        headingEn: 'Singapore digital R&D ecosystem and separate MOM post-study work-pass rules',
        bodyEn:
          'Singapore’s digital economy encompasses regional cloud/AI engineering hubs, quantitative banking/fintech centres, cybersecurity labs, and public research institutes, creating technical internship and graduate pathways in ML engineering, systems architecture, and infosec.\n\nNo university degree confers automatic Singapore employment; non-resident graduates require employer sponsorship under separate Ministry of Manpower work-pass criteria (and international students who sign the MOE Tuition Grant carry a three-year Singapore-entity service obligation). GlobalStudyBoard states zero salary or hiring promises.',
        sourceUrls: ['https://www.comp.nus.edu.sg/', 'https://www.ntu.edu.sg/computing'],
      },
      {
        headingEn: 'Comparing SGD fee tiers, MOE Tuition Grant bonds, and official portals',
        bodyEn:
          'Compare pedagogical fit across NUS’s broad research electives, NTU CCDS’s engineering-campus scale, SMU’s city-centre interactive seminars, and SUTD’s design-build studios — checking both non-subsidised SGD international tuition and subsidised MOE Tuition Grant rates on official admissions portals.\n\nThis guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on comp.nus.edu.sg, ntu.edu.sg/computing, and sutd.edu.sg.',
        sourceUrls: [
          'https://www.comp.nus.edu.sg/',
          'https://www.ntu.edu.sg/computing',
          'https://www.sutd.edu.sg/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are all undergraduate computing and AI degrees at NUS, NTU, SMU, and SUTD taught in English?',
        answerEn:
          'Yes — all four autonomous universities teach and examine computing and AI entirely in English, though international applicants from non-exempt boards may still need IELTS Academic or TOEFL iBT scores at admission.',
        sourceUrls: [
          'https://www.comp.nus.edu.sg/',
          'https://www.ntu.edu.sg/computing',
          'https://www.sutd.edu.sg/',
        ],
      },
      {
        questionEn: 'How should I compare AI tracks across NUS, NTU CCDS, SMU, and SUTD?',
        answerEn:
          'Compare NUS School of Computing’s deep theoretical/systems AI electives (comp.nus.edu.sg), NTU CCDS’s dedicated AI and data-science degree tracks (ntu.edu.sg/computing), SMU’s enterprise/fintech AI deployment, and SUTD’s Design and AI studio pillar (sutd.edu.sg).',
        sourceUrls: [
          'https://www.comp.nus.edu.sg/',
          'https://www.ntu.edu.sg/computing',
          'https://www.sutd.edu.sg/',
        ],
      },
      {
        questionEn: 'Is the SAT mandatory for international Computer Science applicants in Singapore?',
        answerEn:
          'SAT, ACT, or AP requirements depend on which national high-school board you hold and which Singapore university you apply to — GCE A-Level and IB Diploma holders follow separate tables from US high-school or certain national boards; check each university’s qualification table.',
        sourceUrls: ['https://www.comp.nus.edu.sg/', 'https://www.ntu.edu.sg/computing'],
      },
      {
        questionEn: 'Do Singapore autonomous universities admit foreign nationals into Computer Science?',
        answerEn:
          'Yes — international freshmen compete holistically on upper-secondary mathematics rigour and aptitude, choosing between subsidised MOE Tuition Grant tuition (carrying a three-year Singapore work bond) or non-subsidised international fees where offered.',
        sourceUrls: ['https://www.comp.nus.edu.sg/', 'https://www.ntu.edu.sg/computing'],
      },
      {
        questionEn: 'What changed when NTU formed the College of Computing and Data Science (CCDS)?',
        answerEn:
          'NTU elevated and expanded its former School of Computer Science and Engineering into the College of Computing and Data Science (ntu.edu.sg/computing) to house Computer Science, Computer Engineering, Data Science, and AI programmes under dedicated college governance.',
        sourceUrls: ['https://www.ntu.edu.sg/computing'],
      },
    ],
  },

  'city-university-of-hong-kong-admission-guide': {
    descriptionEn:
      'City University of Hong Kong (CityUHK, Kowloon Tong) non-local admissions — ADMO portal (cityu.edu.hk/admo), 6-year BVM Veterinary Medicine, Creative Media & Computing colleges, IB/A-Level/Class XII gates, and visas.',
    sections: [
      {
        headingEn: 'Kowloon Tong UGC-funded campus and direct Non-JUPAS filing via CityUHK ADMO',
        bodyEn:
          'Located at Tat Chee Avenue in Kowloon Tong, City University of Hong Kong (CityUHK, cityu.edu.hk) is a University Grants Committee (UGC)-funded English-medium public research institution housing Business, Engineering, Computing, Science, Liberal Arts and Social Sciences, the School of Creative Media, the School of Energy and Environment, the School of Law, and Hong Kong’s UGC-funded Jockey Club College of Veterinary Medicine and Life Sciences.\n\nInternational and other non-HKDSE school-leavers apply directly through CityUHK’s Admissions Office portal (cityu.edu.hk/admo/ and cityu.edu.hk/admo/admissions/international-admissions) via the Non-JUPAS non-local route rather than Hong Kong’s domestic JUPAS system.',
        sourceUrls: [
          'https://www.cityu.edu.hk/admo/',
          'https://www.cityu.edu.hk/admo/admissions/international-admissions',
          'https://www.cityu.edu.hk/',
        ],
      },
      {
        headingEn: 'Upper-secondary credentials screened by ADMO (IB, A-Levels, CBSE/ISC, SAT/AP)',
        bodyEn:
          'ADMO screens non-local candidates against general university entrance baselines plus programme-specific subject prerequisites — such as HL/A-Level Mathematics, Chemistry, or Biology for Engineering, Computing, and the six-year Bachelor of Veterinary Medicine (BVM).\n\nClearing minimum eligibility opens holistic evaluation, while actual admission cut-offs reflect cohort competition inside each CityUHK College or School.',
        bullets: [
          'IB Diploma — overall points plus Higher Level maths/science prerequisites per CityUHK programme code',
          'GCE / International A-Levels — three A-Level passes (or equivalent AS combinations) in required subjects',
          'Indian CBSE, CISCE (ISC), and recognised Class XII state boards demonstrating high quantitative/subject marks',
          'US High School Diploma combined with SAT / ACT and AP subject scores as codified by ADMO',
          'Inspect programme-by-programme prerequisite tables on cityu.edu.hk/admo/admissions/international-admissions',
        ],
        sourceUrls: ['https://www.cityu.edu.hk/admo/admissions/international-admissions'],
      },
      {
        headingEn: 'Satisfying CityUHK’s English Language Requirement (higher bands for Law and BVM)',
        bodyEn:
          'Because lectures and assessments run in English, non-local entrants satisfy CityUHK’s English Language Requirement via IELTS Academic, TOEFL iBT (2-year ETS validity), IB English, IGCSE/GCE O-Level English, or specified Class XII English marks published on cityu.edu.hk/admo/.\n\nNote that professional degrees — specifically the School of Law (LLB) and the six-year Bachelor of Veterinary Medicine — enforce elevated IELTS/TOEFL score floors above CityUHK’s standard university threshold.',
        sourceUrls: [
          'https://www.cityu.edu.hk/admo/',
          'https://www.cityu.edu.hk/admo/admissions/international-admissions',
        ],
      },
      {
        headingEn: 'Direct-major vs College-broad Year 1 entry, Creative Media portfolios, and BVM logs',
        bodyEn:
          'CityUHK programme codes allow applicants to select either direct admission into a named four-year major (or six-year BVM) or broad College/department entry where final major allocation follows common Year 1 foundation modules.\n\nSpecialized intakes attach extra dossier steps: Creative Media and Architectural/Design streams request original digital portfolios, Veterinary Medicine requires verified animal-handling/veterinary clinical observation hours and interviews, and Law conducts structured admissions interviews.',
        sourceUrls: ['https://www.cityu.edu.hk/admo/', 'https://www.cityu.edu.hk/'],
      },
      {
        headingEn: 'Early/Main ADMO rounds, HKD entrance scholarships, and Hong Kong SAR student visas',
        bodyEn:
          'ADMO runs Early, Main, and Rolling non-local rounds on cityu.edu.hk/admo/, automatically evaluating high-scoring international admits for full/half HKD tuition and hall-residence entrance scholarships alongside targeted diversity awards.\n\nMatriculating non-local students obtain CityUHK visa sponsorship to lodge a Hong Kong SAR student entry permit with the Hong Kong Immigration Department (studyinhongkong.edu.hk). Reject any paid agency claiming assured CityUHK offers. This guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on cityu.edu.hk/admo and studyinhongkong.edu.hk.',
        sourceUrls: [
          'https://www.cityu.edu.hk/admo/',
          'https://www.studyinhongkong.edu.hk/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which portal handles international undergraduate applications to City University of Hong Kong?',
        answerEn:
          'International and other non-HKDSE candidates apply directly through CityUHK’s Admissions Office (ADMO) portal at cityu.edu.hk/admo/admissions/international-admissions outside JUPAS.',
        sourceUrls: ['https://www.cityu.edu.hk/admo/admissions/international-admissions'],
      },
      {
        questionEn: 'Which distinctive faculties distinguish CityUHK within Hong Kong’s UGC sector?',
        answerEn:
          'CityUHK houses Hong Kong’s UGC-funded six-year Bachelor of Veterinary Medicine inside the Jockey Club College of Veterinary Medicine and Life Sciences, alongside its School of Creative Media, School of Energy and Environment, Computing, Business, Engineering, and Law.',
        sourceUrls: ['https://www.cityu.edu.hk/', 'https://www.cityu.edu.hk/admo/'],
      },
      {
        questionEn: 'Do Law and Veterinary Medicine at CityUHK require higher IELTS/TOEFL scores than Engineering or Business?',
        answerEn:
          'Yes — while ADMO accepts IELTS Academic, TOEFL iBT, IB English, IGCSE English, and listed national-board English grades at university baseline, LLB Law and six-year BVM Veterinary Medicine stipulate higher minimum English thresholds on cityu.edu.hk/admo/.',
        sourceUrls: ['https://www.cityu.edu.hk/admo/'],
      },
      {
        questionEn: 'How are non-local entrance scholarships awarded through CityUHK ADMO?',
        answerEn:
          'ADMO automatically screens strong non-local admission files for full or partial HKD tuition and hall-residence merit scholarships, while specific named fellowships list any supplementary forms on cityu.edu.hk/admo/.',
        sourceUrls: ['https://www.cityu.edu.hk/admo/'],
      },
      {
        questionEn: 'Who sponsors the Hong Kong SAR student visa after I accept a CityUHK offer?',
        answerEn:
          'CityUHK acts as local visa sponsor to submit your student entry-permit dossier to the Hong Kong SAR Immigration Department; check official timelines on cityu.edu.hk/admo/ and studyinhongkong.edu.hk.',
        sourceUrls: ['https://www.cityu.edu.hk/admo/', 'https://www.studyinhongkong.edu.hk/'],
      },
    ],
  },

  'national-tsing-hua-university-taiwan-admission-guide': {
    descriptionEn:
      'National Tsing Hua University (NTHU, Hsinchu, Taiwan) international admissions — Hsinchu Science Park & Nanda campuses, CoSR Semiconductor College, Nuclear Science reactor, and apply.nthu.edu.tw.',
    sections: [
      {
        headingEn: 'Hsinchu Science Park location, 1956 Nuclear Science origin, and independence from Beijing',
        bodyEn:
          'Situated on Guangfu Road in Hsinchu City roughly 30 minutes south of Taipei by rail and directly bordering Taiwan’s Hsinchu Science Park microelectronics cluster, National Tsing Hua University (NTHU, nthu-en.site.nthu.edu.tw) re-established its Taiwan campus in 1956 around a graduate Institute of Nuclear Science. Today NTHU belongs to the University System of Taiwan, highlights academic ties to three Nobel laureates in physics and chemistry, and centres on physical sciences, materials, EECS, and semiconductor R&D.\n\nCrucial administrative distinction: NTHU in Hsinchu is an entirely separate public institution from Tsinghua University in Beijing — lodge applications solely via NTHU’s domain (apply.nthu.edu.tw/en).',
        sourceUrls: ['https://nthu-en.site.nthu.edu.tw', 'https://apply.nthu.edu.tw/en'],
      },
      {
        headingEn: 'Main Guangfu Campus vs Nanda (South) Campus and NTHU’s college map',
        bodyEn:
          'International applicants select a specific department inside one of NTHU’s colleges, distributed across the Guangfu main precinct and the Nanda (South) precinct absorbed during NTHU’s 2016 merger with National Hsinchu University of Education.',
        bullets: [
          'College of Science and College of Life Sciences and Medicine — physics, mathematics, chemistry, astronomy, statistics, and biomedical/life-science institutes',
          'College of Engineering and College of Electrical Engineering & Computer Science (EECS) — materials, chemical, power-mechanical, industrial engineering, electronics, photonics, and computing',
          'College of Nuclear Science — operating NTHU’s on-campus open-pool research nuclear reactor and accelerator labs',
          'College of Semiconductor Research (CoSR) — industry-partnered postgraduate semiconductor school founded in 2021',
          'Humanities & Social Sciences, Technology Management, plus Nanda (South) Campus Colleges of Education and Arts from the 2016 merger',
        ],
        sourceUrls: [
          'https://nthu-en.site.nthu.edu.tw',
          'https://cosr.site.nthu.edu.tw/index.php?Lang=en',
        ],
      },
      {
        headingEn: 'College of Semiconductor Research (CoSR) and on-campus research nuclear reactor',
        bodyEn:
          'Two specialized infrastructure assets differentiate NTHU across East Asia. First, NTHU’s graduate College of Semiconductor Research (cosr.site.nthu.edu.tw/index.php?Lang=en), launched in 2021 alongside leading Taiwanese IC and foundry partners, delivers Master’s and PhD tracks across semiconductor device physics, IC design, wafer fabrication processes, and electronic packaging Materials right beside Hsinchu Science Park.\n\nSecond, NTHU’s College of Nuclear Science maintains a working research nuclear reactor and particle-accelerator facilities on campus supporting radiation science, medical physics, and nuclear thermal-hydraulics. Inspect department-specific intake criteria directly on cosr.site.nthu.edu.tw and apply.nthu.edu.tw/en.',
        sourceUrls: [
          'https://cosr.site.nthu.edu.tw/index.php?Lang=en',
          'https://nthu-en.site.nthu.edu.tw',
        ],
      },
      {
        headingEn: 'Agent-free direct portal via NTHU Office of Global Affairs (apply.nthu.edu.tw/en)',
        bodyEn:
          'Foreign degree candidates apply directly through NTHU’s Office of Global Affairs (oga.site.nthu.edu.tw) using the Division of International Talent Cultivation and Admission portal at apply.nthu.edu.tw/en. NTHU explicitly states that it conducts international admissions in-house and appoints zero external recruitment agents — never pay an intermediary to submit an NTHU file.\n\nSelection runs by departmental dossier screening (no Taiwan domestic GSAT/AST exam), with primary matriculation in Fall (September) and selected graduate/undergraduate openings in Spring (February). English-Medium Instruction (EMI) tracks evaluate TOEFL iBT (2-year ETS validity) or IELTS Academic scores (plus GRE where listed), while Mandarin-medium tracks request TOCFL levels.',
        sourceUrls: ['https://oga.site.nthu.edu.tw', 'https://apply.nthu.edu.tw/en'],
      },
      {
        headingEn: 'Departmental upload checklist on apply.nthu.edu.tw/en',
        bodyEn:
          'Each NTHU institute publishes individual prerequisite subjects, referee counts, and language floors inside the apply.nthu.edu.tw/en catalogue; assemble core digital uploads early.',
        bullets: [
          'Completed apply.nthu.edu.tw/en online form and NTD/USD portal application-fee payment receipt',
          'Highest academic diploma and full transcripts (with certified English or Mandarin translations where required)',
          'TOEFL iBT / IELTS Academic report for EMI degrees or TOCFL certificate for Mandarin-delivered majors',
          'Departmental study plan, research proposal, and online academic recommendation letters (vital for CoSR, EECS, and PhD labs)',
          'Valid foreign passport bio-page, nationality declaration, and financial-solvency statement per OGA rules',
        ],
        sourceUrls: ['https://apply.nthu.edu.tw/en', 'https://oga.site.nthu.edu.tw'],
      },
      {
        headingEn: 'NTHU tuition waivers, monthly stipends, and MOE / TaiwanICDF fellowships',
        bodyEn:
          'Admitted international degree students at NTHU can compete for NTHU International Student Scholarships (combining NTD tuition waivers and monthly stipends reviewed annually) alongside national MOE Taiwan Scholarships and, for partner countries, TaiwanICDF awards (studyintaiwan.org).\n\nBecause NTHU’s scholarship checkbox and external MOE representative-office deadlines follow separate calendars, verify live NTD tuition schedules and fellowship terms on oga.site.nthu.edu.tw.',
        sourceUrls: ['https://oga.site.nthu.edu.tw', 'https://www.studyintaiwan.org'],
      },
      {
        headingEn: 'Resident Visa, Alien Resident Certificate (ARC), and official verification',
        bodyEn:
          'Holding an official NTHU admission notice enables degree entrants to request a Resident Visa through their designated Taipei overseas representative office and obtain an Alien Resident Certificate (ARC) after arriving in Hsinchu.\n\nThis guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on oga.site.nthu.edu.tw, apply.nthu.edu.tw, and studyintaiwan.org.',
        sourceUrls: ['https://oga.site.nthu.edu.tw', 'https://www.studyintaiwan.org'],
      },
    ],
    faqs: [
      {
        questionEn: 'Is National Tsing Hua University (NTHU) in Hsinchu affiliated with Beijing’s Tsinghua University?',
        answerEn:
          'No — NTHU in Hsinchu, Taiwan (nthu-en.site.nthu.edu.tw) is a completely independent public research university; submit international applications exclusively through apply.nthu.edu.tw/en.',
        sourceUrls: ['https://nthu-en.site.nthu.edu.tw', 'https://apply.nthu.edu.tw/en'],
      },
      {
        questionEn: 'What does NTHU’s College of Semiconductor Research (CoSR) teach?',
        answerEn:
          'Established in 2021 beside Hsinchu Science Park with Taiwanese semiconductor industry backing, CoSR (cosr.site.nthu.edu.tw) runs Master’s and Doctoral tracks in semiconductor devices, IC design, wafer fabrication processes, and electronic materials.',
        sourceUrls: ['https://cosr.site.nthu.edu.tw/index.php?Lang=en'],
      },
      {
        questionEn: 'Does NTHU operate an on-campus nuclear research reactor for student research?',
        answerEn:
          'Yes — NTHU’s College of Nuclear Science maintains an operating open-pool research reactor and accelerator laboratories on its Hsinchu campus supporting nuclear science, radiation applications, and medical physics.',
        sourceUrls: ['https://nthu-en.site.nthu.edu.tw'],
      },
      {
        questionEn: 'Why does NTHU divide colleges between Guangfu Main Campus and Nanda (South) Campus?',
        answerEn:
          'Guangfu Road hosts NTHU’s main STEM, semiconductor, nuclear, management, and humanities colleges beside Hsinchu Science Park, whereas Nanda Campus houses the Colleges of Education and Arts integrated during NTHU’s 2016 merger with National Hsinchu University of Education.',
        sourceUrls: ['https://nthu-en.site.nthu.edu.tw'],
      },
      {
        questionEn: 'Which language tests apply to NTHU’s English-medium vs Mandarin-medium programmes?',
        answerEn:
          'English-Medium Instruction (EMI) programmes evaluate IELTS Academic or TOEFL iBT scores, whereas Mandarin-taught programmes specify TOCFL proficiency bands; confirm each department’s rule inside apply.nthu.edu.tw/en.',
        sourceUrls: ['https://apply.nthu.edu.tw/en'],
      },
      {
        questionEn: 'Does NTHU authorize external education agencies to recruit international students?',
        answerEn:
          'No — NTHU’s Office of Global Affairs (oga.site.nthu.edu.tw) handles international recruitment directly without appointing outside admission agents; file yourself on apply.nthu.edu.tw/en.',
        sourceUrls: ['https://oga.site.nthu.edu.tw', 'https://apply.nthu.edu.tw/en'],
      },
    ],
  },

  'taiwan-moe-scholarship-application-guide': {
    descriptionEn:
      'MOE Taiwan Scholarship degree application guide — NTD per-semester tuition cap & monthly stipend, 4/2/4-year award durations, parallel TECO/TECRO representative-office and university filings, and taiwanscholarship.moe.gov.tw rules.',
    sections: [
      {
        headingEn: 'MOE Taiwan Scholarship scope vs Huayu Enrichment (HES) and TaiwanICDF',
        bodyEn:
          'Funded by Taiwan’s Ministry of Education (english.moe.gov.tw/cp-24-16833-23C09-1.html; taiwanscholarship.moe.gov.tw), the MOE Taiwan Scholarship supports foreign nationals matriculating into full undergraduate, master’s, or doctoral degree programmes at participating Taiwanese universities.\n\nKeep three national Taiwan schemes distinct when planning: the MOE Taiwan Scholarship funds full academic degrees across disciplines; the Huayu Enrichment Scholarship (HES) funds non-degree Mandarin-centre language terms only; and TaiwanICDF scholarships restrict eligibility to citizens of designated partner countries on preset partner-university programmes (studyintaiwan.org).',
        sourceUrls: [
          'https://english.moe.gov.tw/cp-24-16833-23C09-1.html',
          'https://taiwanscholarship.moe.gov.tw',
          'https://www.studyintaiwan.org',
        ],
      },
      {
        headingEn: 'NTD semester tuition-subsidy ceiling, excess-fee rule, and 4/2/4-year tenure caps',
        bodyEn:
          'Each semester, the MOE Taiwan Scholarship disburses two separate NTD components: (1) a tuition and miscellaneous-fee subsidy paid up to an MOE-published per-semester NTD ceiling (if a programme’s semester bill exceeds that MOE cap and is not co-waived by the host university, the scholar pays the remaining balance), plus (2) a monthly NTD living stipend differentiated between Bachelor’s and Master’s/Doctoral recipients.\n\nMaximum award tenures follow degree tier — up to four years for a Bachelor’s, up to two years for a Master’s, and up to four years for a Doctorate — bounded by a cumulative lifetime duration cap per individual across consecutive degree levels. Verify active NTD ceilings and tenure caps on english.moe.gov.tw.',
        bullets: [
          'Per-semester NTD tuition and miscellaneous-fee subsidy up to an official MOE ceiling',
          'Any tuition above the MOE semester cap (unless waived by the host university) remains payable by the student',
          'Monthly NTD living stipend tiered between undergraduate and postgraduate degree levels',
          'Tenure limits: up to 4 years (Bachelor’s), 2 years (Master’s), and 4 years (PhD), within an overall cumulative cap',
        ],
        sourceUrls: [
          'https://english.moe.gov.tw/cp-24-16833-23C09-1.html',
          'https://taiwanscholarship.moe.gov.tw',
        ],
      },
      {
        headingEn: 'Foreign-nationality eligibility and prohibition on concurrent Taiwan public grants',
        bodyEn:
          'Eligible candidates must hold foreign citizenship, high secondary or university academic standing, and compliance with MOE Regulations Regarding International Students Undertaking Studies in Taiwan (excluding ROC nationals, certain Overseas Compatriot Student statuses, and applicants already enrolled in the same degree tier in Taiwan per official clauses).\n\nRecipients cannot concurrently hold a Huayu Enrichment Scholarship, TaiwanICDF award, or duplicate Taiwanese government tuition/living subsidy during the same study period.',
        sourceUrls: ['https://english.moe.gov.tw/cp-24-16833-23C09-1.html'],
      },
      {
        headingEn: 'Parallel dual-track filing: TECO/TECRO scholarship quota + direct university admission',
        bodyEn:
          'Winning the MOE Taiwan Scholarship never places you automatically into a university, and holding a university offer never triggers MOE funding — applicants must execute two independent filings simultaneously.',
        bullets: [
          'Track 1 (Scholarship dossier): lodge your MOE Taiwan Scholarship packet with the Taipei Economic and Cultural Office / Representative Office (TECO/TECRO) holding geographic jurisdiction over your country of citizenship (commonly opening February–March; check your specific mission’s exact cut-off).',
          'Track 2 (University admission): apply directly on the online international-admission portals of your target Taiwanese universities so you can deliver an official university admission copy to TECO/TECRO by its summer confirmation deadline.',
        ],
        sourceUrls: [
          'https://taiwanscholarship.moe.gov.tw',
          'https://english.moe.gov.tw/cp-24-16833-23C09-1.html',
        ],
      },
      {
        headingEn: 'TECO interview screening, TOCFL Mandarin rules, and semester GPA retention floors',
        bodyEn:
          'Each overseas Taiwan representative office conducts quota-allocated document review (and frequently candidate interviews) before issuing preliminary award certificates. Note also that candidates entering non-English-taught programmes must satisfy the official Test of Proficiency-Huayu (TOCFL) band stipulated in current MOE guidelines.\n\nAfter matriculation, scholars must meet mandatory semester grade-point averages and attendance benchmarks; dropping below MOE GPA thresholds triggers stipend suspension or permanent revocation.',
        sourceUrls: [
          'https://english.moe.gov.tw/cp-24-16833-23C09-1.html',
          'https://taiwanscholarship.moe.gov.tw',
        ],
      },
      {
        headingEn: 'Synchronising winter university portals, TECO confirmation dates, and ARC registration',
        bodyEn:
          'Because several Taiwanese universities close Fall international admissions between January and March while TECO/TECRO missions demand proof of admission by early summer, prepare authenticated diplomas, study plans, and TOCFL or IELTS/TOEFL reports during late autumn.\n\nConfirmed scholars present their final MOE award certificate and university admission letter to apply for a Resident Visa and, post-arrival, a National Immigration Agency Alien Resident Certificate (ARC).',
        sourceUrls: ['https://taiwanscholarship.moe.gov.tw', 'https://www.studyintaiwan.org'],
      },
      {
        headingEn: 'Zero-fee official TECO filing and non-advice safeguard',
        bodyEn:
          'Submitting an MOE Taiwan Scholarship packet to your responsible TECO/TECRO mission carries zero agency charge, and no consultant can influence diplomatic quota panels — reject any paid package claiming assured MOE funding.\n\nThis guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on english.moe.gov.tw, taiwanscholarship.moe.gov.tw, and studyintaiwan.org.',
        sourceUrls: [
          'https://english.moe.gov.tw/cp-24-16833-23C09-1.html',
          'https://taiwanscholarship.moe.gov.tw',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does the MOE Taiwan Scholarship differ from the Huayu Enrichment Scholarship (HES)?',
        answerEn:
          'The MOE Taiwan Scholarship funds full Bachelor’s, Master’s, and Doctoral degree programmes, whereas HES funds non-degree Mandarin language courses at university Mandarin centres; recipients cannot hold both simultaneously.',
        sourceUrls: ['https://taiwanscholarship.moe.gov.tw'],
      },
      {
        questionEn: 'Does a TECO preliminary scholarship nomination automatically enrol me in a Taiwanese university?',
        answerEn:
          'No — you must apply separately to Taiwanese universities via their own admissions portals and submit your official admission letter back to your TECO/TECRO office by its confirmation cut-off to convert nomination into a final award.',
        sourceUrls: ['https://english.moe.gov.tw/cp-24-16833-23C09-1.html'],
      },
      {
        questionEn: 'What happens if my Taiwanese university’s semester tuition exceeds the MOE subsidy ceiling?',
        answerEn:
          'MOE covers eligible tuition and miscellaneous fees up to its published per-semester NTD cap; unless your host university grants a partner co-waiver for the balance, you pay any excess above the cap alongside receiving your monthly NTD stipend.',
        sourceUrls: ['https://english.moe.gov.tw/cp-24-16833-23C09-1.html'],
      },
      {
        questionEn: 'What are the maximum award durations for Bachelor’s, Master’s, and Doctoral scholars?',
        answerEn:
          'Guidelines cap awards at up to four years for a Bachelor’s, two years for a Master’s, and four years for a Doctorate, subject to an overall cumulative lifetime ceiling across levels — verify current clauses on english.moe.gov.tw.',
        sourceUrls: ['https://english.moe.gov.tw/cp-24-16833-23C09-1.html'],
      },
      {
        questionEn: 'Where and during which months are MOE Taiwan Scholarship dossiers lodged?',
        answerEn:
          'Applications go directly to the Taipei Economic and Cultural Office / Representative Office (TECO/TECRO) assigned to your country of citizenship, typically during February–March; check your specific office’s announcement on taiwanscholarship.moe.gov.tw.',
        sourceUrls: ['https://taiwanscholarship.moe.gov.tw'],
      },
    ],
  },

  'bs-pre-med-and-md-pathway-for-mbbs-in-the-philippines': {
    descriptionEn:
      'Philippine BS pre-med + 4-year Doctor of Medicine (MD) pathway explained — CHED regulation, CEM NMAT admission exam, PRC physician licensure parity, and India NMC FMGL / NEET-UG compliance.',
    sections: [
      {
        headingEn: 'Two-degree North American medical architecture in the Philippines (BS + MD, not MBBS)',
        bodyEn:
          'Although overseas recruiters routinely market "MBBS in the Philippines", Philippine higher education — regulated by the Commission on Higher Education (ched.gov.ph/) — confers no undergraduate MBBS title. Instead, Philippine medicine follows a two-degree graduate-entry sequence: students first earn an undergraduate Bachelor of Science (BS) degree and subsequently matriculate into a four-year Doctor of Medicine (MD) primary medical qualification.\n\nSplitting study across two separate credentials directly shapes total calendar years, CEM NMAT entrance testing, Philippine Professional Regulation Commission (PRC) licensure parity, and whether Indian nationals satisfy India’s National Medical Commission (NMC) statutory rules.',
        sourceUrls: [
          'https://ched.gov.ph/',
          'https://www.nmc.org.in/page/rules-regulations-rules-regulations-nmc',
        ],
      },
      {
        headingEn: 'Stage 1: CHED-regulated undergraduate BS pre-medical science coursework',
        bodyEn:
          'Because Philippine medical colleges admit only bachelor’s-degree holders into the MD cycle, post-Grade-12 school-leavers without an existing bachelor’s degree must first complete a CHED-recognised BS curriculum (commonly BS Biology, BS Medical Technology, BS Psychology, or a science bachelor’s track) at a Philippine or home-country university.\n\nCredit structures, semester lengths, and science-laboratory prerequisites vary across institutions under CHED oversight (ched.gov.ph/) — verify exact BS transcripts accepted by target MD colleges rather than relying on abbreviated recruiter brochures.',
        sourceUrls: ['https://ched.gov.ph/'],
      },
      {
        headingEn: 'Gateway exam between BS and MD: the CEM National Medical Admission Test (NMAT)',
        bodyEn:
          'Advancing from a BS degree into any CHED-authorised Philippine Doctor of Medicine college requires sitting the National Medical Admission Test (NMAT), administered by the Center for Educational Measurement (cem-inc.org.ph/nmat/).\n\nNMAT yields a percentile-rank score across mental-ability and natural/social-science subtests; CHED mandates a statutory baseline NMAT cut-off while selective faculties (such as the University of the Philippines College of Medicine) enforce substantially higher NMAT percentile floors. Check active NMAT sitting windows, online proctoring rules, and validity on cem-inc.org.ph/nmat/.',
        sourceUrls: ['https://www.cem-inc.org.ph/nmat/', 'https://ched.gov.ph/'],
      },
      {
        headingEn: 'Stage 2: Four-year English-delivered Doctor of Medicine (MD), clerkship, and internship',
        bodyEn:
          'Once admitted via BS completion and NMAT clearance, students enter the four-year CHED-regulated Doctor of Medicine curriculum — progressing from preclinical basic medical sciences into supervised hospital clinical clerkships and a post-MD clinical internship cycle.\n\nPhilippine MD lectures and ward rounds run in English (alongside local clinical patient communication in Filipino/regional languages during hospital rotations); inspect each medical school’s CHED recognition status and affiliated teaching-hospital clerkship roster.',
        sourceUrls: ['https://ched.gov.ph/'],
      },
      {
        headingEn: 'Mapping BS + MD against India’s NMC FMGL duration, internship, and PRC licensure rules',
        bodyEn:
          'Indian citizens aiming to register in India after graduating abroad must satisfy every clause of the National Medical Commission Foreign Medical Graduate Licentiate (FMGL) Regulations (nmc.org.in/page/rules-regulations-rules-regulations-nmc) alongside holding valid pre-admission NEET-UG qualification (neet.nta.nic.in). Critically, NMC evaluates the primary medical qualification itself — requiring at least 54 months of single-institution English-medium medical study plus a 12-month clinical internship at the same foreign medical institution (note that pre-medical BS science credits do not automatically count as medical-degree months unless explicitly compliant with NMC notifications).\n\nEqually decisive, NMC FMGL regulations require that graduates be legally eligible to register and practise medicine in the awarding country on par with domestic citizens. In the Philippines, physician licensing runs through the Professional Regulation Commission Physician Licensure Examination (prc.gov.ph/) — audit PRC foreign-citizen reciprocity/citizenship eligibility rules on prc.gov.ph alongside current NMC advisories on nmc.org.in BEFORE paying any deposit.',
        sourceUrls: [
          'https://www.nmc.org.in/page/rules-regulations-rules-regulations-nmc',
          'https://www.prc.gov.ph/',
          'https://neet.nta.nic.in/',
        ],
      },
      {
        headingEn: 'Pre-enrolment statutory audit checklist and non-advice notice',
        bodyEn:
          'Verify every regulatory link independently before signing any Philippine pre-med or MD enrolment contract; reject any broker claiming "no NEET needed", "BS counts inside 54 months automatically", or assured Indian registration.\n\nThis guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on ched.gov.ph, cem-inc.org.ph/nmat, prc.gov.ph, nmc.org.in, and neet.nta.nic.in.',
        bullets: [
          'Hold a valid qualifying NEET-UG score prior to foreign medical enrolment (neet.nta.nic.in)',
          'Verify whether the standalone MD duration + same-institution 12-month internship meet NMC FMGL 54-month + 12-month clauses (nmc.org.in)',
          'Confirm NMAT percentile requirements and exam windows on cem-inc.org.ph/nmat/',
          'Check institutional CHED authorization for the exact MD school on ched.gov.ph',
          'Audit foreign-national eligibility for Philippine PRC Physician Licensure on prc.gov.ph against NMC local-registration parity rules',
          'Account for post-graduation Indian NExT / FMGE licentiate screening and reject all paid recognition promises',
        ],
        sourceUrls: [
          'https://www.nmc.org.in/page/rules-regulations-rules-regulations-nmc',
          'https://www.cem-inc.org.ph/nmat/',
          'https://ched.gov.ph/',
          'https://www.prc.gov.ph/',
          'https://neet.nta.nic.in/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do Philippine universities award an undergraduate MBBS degree directly after Grade 12?',
        answerEn:
          'No — under Commission on Higher Education (ched.gov.ph) rules, Philippine medicine is a graduate-entry four-year Doctor of Medicine (MD) entered only after completing a separate pre-medical Bachelor of Science (BS) degree and sitting the NMAT.',
        sourceUrls: ['https://ched.gov.ph/'],
      },
      {
        questionEn: 'Who conducts the NMAT and when is it taken in the Philippine medical sequence?',
        answerEn:
          'The Center for Educational Measurement (cem-inc.org.ph/nmat/) administers the National Medical Admission Test (NMAT), which BS graduates or graduating seniors must sit to qualify for entry into a four-year Philippine MD college.',
        sourceUrls: ['https://www.cem-inc.org.ph/nmat/'],
      },
      {
        questionEn: 'Why must Indian applicants check how BS + MD maps onto NMC’s 54-month medical-course rule?',
        answerEn:
          'Because pre-medical BS credits are separate from the primary MD degree, candidates must verify directly against NMC FMGL Regulations and advisories on nmc.org.in whether the four-year MD and 12-month internship satisfy NMC’s minimum primary-medical-course and single-institution internship rules.',
        sourceUrls: ['https://www.nmc.org.in/page/rules-regulations-rules-regulations-nmc'],
      },
      {
        questionEn: 'Why is Philippine PRC physician licensure eligibility critical for NMC compliance?',
        answerEn:
          'NMC FMGL rules require foreign medical graduates to be eligible for registration/licensure to practise medicine in the awarding country on par with local citizens; in the Philippines, physician licensing is governed by the Professional Regulation Commission (prc.gov.ph), whose foreign-citizen rules must be checked alongside nmc.org.in.',
        sourceUrls: [
          'https://www.prc.gov.ph/',
          'https://www.nmc.org.in/page/rules-regulations-rules-regulations-nmc',
        ],
      },
      {
        questionEn: 'Are NEET-UG and post-degree FMGE/NExT still mandatory for Indian nationals?',
        answerEn:
          'Yes — Indian citizens must qualify NEET-UG (neet.nta.nic.in) prior to foreign medical admission and clear India’s statutory FMGE/NExT screening and internship rules under nmc.org.in afterward.',
        sourceUrls: [
          'https://neet.nta.nic.in/',
          'https://www.nmc.org.in/page/rules-regulations-rules-regulations-nmc',
        ],
      },
      {
        questionEn: 'Can any overseas consultancy promise NMC recognition or bypass NMAT?',
        answerEn:
          'No — NMAT is enforced by CEM/CHED and Indian medical eligibility is governed strictly by statutory NMC/NTA rules; treat any paid recognition or exam-waiver pitch as fraudulent.',
        sourceUrls: [
          'https://www.cem-inc.org.ph/nmat/',
          'https://www.nmc.org.in/page/rules-regulations-rules-regulations-nmc',
        ],
      },
    ],
  },

  'studying-data-science-and-analytics-across-asia': {
    descriptionEn:
      'Data science, statistical analytics, and econometric degrees across Asia — specialist vs conversion MSc blueprints, calculus/linear-algebra & GRE prerequisites, and NUS/Japan/Korea/Hong Kong portals.',
    sections: [
      {
        headingEn: 'Statistical inference, distributed data engineering, and vertical analytics across Asia',
        bodyEn:
          'Academic data science and analytics sit at the tri-junction of mathematical statistics (probability theory, Bayesian/frequentist inference, stochastic regression), large-scale computing (SQL/NoSQL pipelines, distributed cloud engines, Python/R feature engineering), and empirical vertical domains such as quantitative finance, clinical biostatistics, or supply-chain operations.\n\nUnlike general software-engineering or theoretical AI hardware degrees, analytics curricula train practitioners to extract causal and predictive insight from structured and observational datasets; verify current syllabi directly on official university directories.',
        sourceUrls: ['https://www.nus.edu.sg/', 'https://www.studyinhongkong.edu.hk/'],
      },
      {
        headingEn: 'Specialist quantitative MSc cohorts vs cross-disciplinary conversion analytics tracks',
        bodyEn:
          'Across East and Southeast Asia, data science is heavily concentrated in 12-to-24-month taught Master of Science programmes — complemented by four-year direct-honours BSc Data Science and Analytics degrees at hubs such as NUS (nus.edu.sg/) and Hong Kong public universities (studyinhongkong.edu.hk/).\n\nPostgraduate programmes divide into two structural archetypes often co-hosted across Statistics, Computing, and Business schools: quantitative-specialist MSc Data Science tracks assuming prior calculus-based probability and algorithmic coding, versus conversion MSc Business Analytics tracks built to upskill economics, social-science, or engineering graduates.',
        bullets: [
          'Taught 1-to-2-year MSc Data Science / Business Analytics cohorts dominate regional intake, alongside 4-year BSc tracks',
          'Co-administered syllabi frequently unite Departments of Statistics, Computer Science, and Operations/Finance',
          'Distinguish quantitative-specialist MSc prerequisites from broader conversion analytics curricula before applying',
        ],
        sourceUrls: ['https://www.nus.edu.sg/', 'https://www.studyinhongkong.edu.hk/'],
      },
      {
        headingEn: 'Multivariable calculus, matrix linear algebra, Python/R, and GRE screening gates',
        bodyEn:
          'Specialist admissions committees audit undergraduate transcripts specifically for multivariable calculus, matrix linear algebra, mathematical statistics, and object-oriented or scientific programming (Python, R, SQL, or C++).\n\nCompetitive Asian MSc Business Analytics and Data Science schools frequently evaluate GRE General quantitative percentiles (reportable for five years via ETS) or GMAT scores alongside IELTS Academic or TOEFL iBT (2-year ETS validity), coding tests, and technical interviews; conversion programmes publish distinct bridging rules on each school portal.',
        sourceUrls: ['https://www.nus.edu.sg/', 'https://www.studyinkorea.go.kr/'],
      },
      {
        headingEn: 'Auditing English-medium course directories across Singapore, Hong Kong, Japan, and Korea',
        bodyEn:
          'Full English-medium analytics degrees run extensively across Singapore (nus.edu.sg/) and UGC-funded Hong Kong campuses (studyinhongkong.edu.hk/), alongside MQA-accredited Malaysian universities and targeted English-track graduate divisions in Japan (studyinjapan.go.jp/en/), South Korea (studyinkorea.go.kr/, including KAIST and SNU), Taiwan, and mainland China.\n\nSearch official national portals directly rather than relying on paid brokers claiming assured offers. This guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on nus.edu.sg, studyinhongkong.edu.hk, studyinjapan.go.jp, and studyinkorea.go.kr.',
        sourceUrls: [
          'https://www.nus.edu.sg/',
          'https://www.studyinhongkong.edu.hk/',
          'https://www.studyinjapan.go.jp/en/',
          'https://www.studyinkorea.go.kr/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do Asian Data Science and Analytics degrees differ from general Computer Science degrees?',
        answerEn:
          'Data science pairs mathematical statistics, econometric/causal inference, and domain decision modelling with Python/R/SQL data pipelines, whereas Computer Science covers operating systems, compilers, networks, and broad software architecture.',
        sourceUrls: ['https://www.nus.edu.sg/'],
      },
      {
        questionEn: 'Can non-computing graduates enter an Asian Master’s in Business Analytics or Data Science?',
        answerEn:
          'Conversion MSc Business Analytics tracks consider economics, business, science, and engineering graduates showing quantitative aptitude, whereas specialist MSc Data Science programmes normally require prior university calculus, linear algebra, probability, and programming.',
        sourceUrls: ['https://www.nus.edu.sg/', 'https://www.studyinhongkong.edu.hk/'],
      },
      {
        questionEn: 'Where are English-medium Data Science degrees concentrated in East and Southeast Asia?',
        answerEn:
          'Singapore (nus.edu.sg), Hong Kong (studyinhongkong.edu.hk), and Malaysia teach analytics degrees broadly in English at bachelor’s and master’s levels, while Japan (studyinjapan.go.jp/en/) and South Korea (studyinkorea.go.kr) offer dedicated English-medium graduate tracks.',
        sourceUrls: [
          'https://www.nus.edu.sg/',
          'https://www.studyinhongkong.edu.hk/',
          'https://www.studyinjapan.go.jp/en/',
          'https://www.studyinkorea.go.kr/',
        ],
      },
      {
        questionEn: 'Are Data Science programmes in Asia offered primarily as 1–2 year Master’s or 4-year Bachelor’s degrees?',
        answerEn:
          'Twelve-to-twenty-four-month taught MSc degrees represent the most common regional entry point for international graduates, complemented by four-year direct-honours BSc Data Science/Statistics majors at major English-medium universities.',
        sourceUrls: ['https://www.nus.edu.sg/', 'https://www.studyinhongkong.edu.hk/'],
      },
    ],
  },

  'best-universities-in-asia-for-engineering-and-technology': {
    descriptionEn:
      'Evaluating Asian engineering and technology universities — QS & THE subject-ranking methodologies decoded, NTU/NUS/HKUST/KAIST/UTokyo/Tsinghua/NTU-Taipei lab profiles, and English-medium checks.',
    sections: [
      {
        headingEn: 'Why aggregate engineering league tables hide sub-field laboratory fit',
        bodyEn:
          'Engineering and technology span cleanroom wafer lithography, structural civil earthquake testing, power electronics, chemical catalysis, aerospace propulsion, and distributed computing. No single league-table rank identifies the optimal faculty for an international entrant because citation indices aggregate faculty research output rather than undergraduate teaching language, cleanroom access, or national engineering-board licensure.\n\nUse the institutional profiles below neutrally as a research starting grid — cross-checking both the ranking publisher’s annual methodology (topuniversities.com/subject-rankings/methodology; timeshighereducation.com) and each school’s official admissions portal.',
        sourceUrls: [
          'https://www.topuniversities.com/subject-rankings/methodology',
          'https://www.timeshighereducation.com/world-university-rankings/world-university-rankings-subject-2026-methodology',
        ],
      },
      {
        headingEn: 'Asian engineering and technology research institutions frequently shortlisted',
        bodyEn:
          'The public research universities and institutes of technology listed below maintain major engineering and computing faculties across East and Southeast Asia, though teaching medium, international freshman quotas, and tuition models diverge sharply.',
        bullets: [
          'Nanyang Technological University (ntu.edu.sg/admissions) and National University of Singapore (NUS), Singapore — all-English four-year direct-honours engineering and computing colleges',
          'Hong Kong University of Science and Technology (HKUST), Clear Water Bay, Hong Kong — English-medium School of Engineering admitting international students via Non-JUPAS',
          'KAIST in Daejeon (kaist.ac.kr/en/html/admission/0201.html) and Seoul National University, South Korea — KAIST delivers extensive English-medium STEM undergraduate and graduate coursework',
          'The University of Tokyo, Japan — major national engineering faculties offering targeted English-medium graduate and SGU tracks alongside Japanese-medium bachelor’s cohorts',
          'Tsinghua University and Peking University, Beijing — large Chinese engineering/computing schools (with CSCA/HSK undergraduate rules vs English-taught postgraduate tracks)',
          'National Taiwan University, Taipei — comprehensive public engineering and EECS colleges offering EMI postgraduate tracks alongside Mandarin undergraduate study',
        ],
        sourceUrls: [
          'https://www.ntu.edu.sg/admissions',
          'https://www.kaist.ac.kr/en/html/admission/0201.html',
        ],
      },
      {
        headingEn: 'Departmental variables that govern real engineering training',
        bodyEn:
          'Day-to-day technical growth depends on departmental laboratory hardware, capstone fabrication budgets, credit-bearing industrial co-op placements, and Washington Accord accreditation parity rather than campus-wide brand recognition.',
        bullets: [
          'Sub-discipline infrastructure — nanofabrication cleanrooms, high-voltage rigs, wind tunnels, robotics bays, or GPU clusters',
          'Undergraduate vs graduate teaching medium — 100% English BEng delivery versus local-language lectures',
          'Credit-bearing industrial internships, foundry/R&D partnerships, and Washington Accord signatory accreditation',
          'Direct international portal route (e.g. Non-JUPAS, KAIST International Track, Singapore autonomous portals)',
        ],
        sourceUrls: [
          'https://www.ntu.edu.sg/admissions',
          'https://www.kaist.ac.kr/en/html/admission/0201.html',
        ],
      },
      {
        headingEn: 'All-English undergraduate ecosystems vs Northeast Asian local-language bachelor’s tracks',
        bodyEn:
          'In Singapore (NTU, NUS) and Hong Kong (HKUST), all engineering lectures, lab manuals, and design capstones run in English from Year 1, and KAIST in Daejeon (kaist.ac.kr/en/html/admission/0201.html) operates a dedicated English-taught international undergraduate STEM intake with undeclared freshman entry.\n\nAcross Japan, mainland China, Taiwan, and comprehensive Korean national campuses, standard four-year bachelor’s engineering cohorts often lecture in Japanese, Mandarin, or Korean (requiring EJU/JLPT, CSCA/HSK, TOCFL, or TOPIK), while all-English engineering tracks cluster in specialized SGU/EMI cohorts or Master’s/PhD laboratories.',
        sourceUrls: [
          'https://www.kaist.ac.kr/en/html/admission/0201.html',
          'https://www.ntu.edu.sg/admissions',
        ],
      },
      {
        headingEn: 'How to read QS and THE Subject Rankings methodologies alongside faculty pages',
        bodyEn:
          'QS World University Rankings by Subject (topuniversities.com/subject-rankings/methodology) weight academic-peer and employer reputation surveys alongside Scopus citations per paper, H-index, and International Research Network indices. Times Higher Education Subject Rankings (timeshighereducation.com/world-university-rankings/world-university-rankings-subject-2026-methodology) weight teaching environment, research environment, citation impact, industry income/patents, and international outlook.\n\nPair those attributed publisher tables (noting the exact edition year) with live faculty rosters and module handbooks on ntu.edu.sg/admissions or kaist.ac.kr before shortlisting.',
        bullets: [
          'Define your exact branch (VLSI/semiconductors, chemical process, civil structures, robotics, or software)',
          'Consult QS and THE narrow subject tables (citing publisher and edition year) to spot active research clusters',
          'Audit target department web pages for cleanroom/lab equipment, capstone syllabi, and PI publications',
          'Confirm English-medium status, upper-secondary Maths/Physics prerequisites, and portal closing dates officially',
        ],
        sourceUrls: [
          'https://www.topuniversities.com/subject-rankings/methodology',
          'https://www.timeshighereducation.com/world-university-rankings/world-university-rankings-subject-2026-methodology',
        ],
      },
      {
        headingEn: 'Direct portal benchmarks, tuition-grant rules, and non-advice safeguard',
        bodyEn:
          'Engineering tuition spans bonded Singapore MOE Tuition Grant tiers at NTU/NUS, KAIST performance-linked international tuition support in Daejeon, HKD non-local rates at HKUST, and national-university JPY/KRW/NTD/RMB schedules elsewhere; verify IELTS Academic, TOEFL iBT (2-year ETS validity), SAT/ACT/IB/A-Level, and GRE requirements per portal.\n\nNo external agency can promise admission to any Asian engineering faculty. This guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on ntu.edu.sg/admissions, kaist.ac.kr, topuniversities.com, and timeshighereducation.com.',
        sourceUrls: [
          'https://www.ntu.edu.sg/admissions',
          'https://www.kaist.ac.kr/en/html/admission/0201.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why is there no single "number-one" engineering university across Asia for every applicant?',
        answerEn:
          'QS and THE subject tables weight citation and survey metrics differently across branches (civil vs microelectronics vs computing), while practical student fit depends on English-medium availability, laboratory hardware, tuition/bond rules, and national engineering licensure.',
        sourceUrls: [
          'https://www.topuniversities.com/subject-rankings/methodology',
          'https://www.timeshighereducation.com/world-university-rankings/world-university-rankings-subject-2026-methodology',
        ],
      },
      {
        questionEn: 'Where in Asia are four-year undergraduate engineering degrees taught 100% in English?',
        answerEn:
          'Singapore (NTU, NUS) and Hong Kong (HKUST) deliver all undergraduate engineering degrees in English, and KAIST in South Korea (kaist.ac.kr/en/html/admission/0201.html) runs an English-medium international freshman STEM route; Japan, China, and Taiwan offer more selective English bachelor’s cohorts alongside widespread English graduate labs.',
        sourceUrls: [
          'https://www.ntu.edu.sg/admissions',
          'https://www.kaist.ac.kr/en/html/admission/0201.html',
        ],
      },
      {
        questionEn: 'When are JLPT, TOPIK, HSK, or TOCFL required for Asian engineering degrees?',
        answerEn:
          'Only when you enrol in a Japanese-, Korean-, or Mandarin-medium faculty (or where a specific scholarship stipulates host-language study); all-English BEng and MSc/PhD programmes screen IELTS Academic or TOEFL iBT instead.',
        sourceUrls: ['https://www.kaist.ac.kr/en/html/admission/0201.html'],
      },
      {
        questionEn: 'What indicators do QS and THE Engineering & Technology subject rankings actually measure?',
        answerEn:
          'QS combines academic/employer surveys with Scopus citations, H-index, and international research collaboration (topuniversities.com/subject-rankings/methodology), whereas THE weights teaching, research environment, citation impact, industry income/patents, and international outlook.',
        sourceUrls: [
          'https://www.topuniversities.com/subject-rankings/methodology',
          'https://www.timeshighereducation.com/world-university-rankings/world-university-rankings-subject-2026-methodology',
        ],
      },
      {
        questionEn: 'Can international applicants submit files directly to NTU Singapore, KAIST, or HKUST without an agent?',
        answerEn:
          'Yes — NTU (ntu.edu.sg/admissions), KAIST (kaist.ac.kr/en/html/admission/0201.html), HKUST, and regional peers operate direct online international portals where external agents hold zero seat-allocation power.',
        sourceUrls: [
          'https://www.ntu.edu.sg/admissions',
          'https://www.kaist.ac.kr/en/html/admission/0201.html',
        ],
      },
    ],
  },

  'gks-korean-government-scholarship-guide': {
    descriptionEn:
      'Global Korea Scholarship (GKS, formerly KGSP) overview — NIIED benefit components, diplomatic mission vs campus-nominated channels, preparatory Korean-immersion year, and studyinkorea.go.kr notices.',
    sections: [
      {
        headingEn: 'How NIIED administers the Global Korea Scholarship (GKS, formerly KGSP)',
        bodyEn:
          'Managed by the National Institute for International Education (NIIED) on behalf of the Republic of Korea’s Ministry of Education (english.moe.go.kr; studyinkorea.go.kr), the Global Korea Scholarship (GKS, formerly KGSP) sponsors overseas fellows pursuing full Korean higher-education degrees.\n\nNIIED’s sponsorship framework brings together host-campus tuition support, monthly KRW subsistence disbursements, inbound/outbound flight tickets, health-cover contributions, and a pre-degree Korean-immersion year. Because benefit tariffs and eligible-country lists shift from year to year, consult the live NIIED announcement on studyinkorea.go.kr.',
        sourceUrls: ['https://www.studyinkorea.go.kr', 'https://english.moe.go.kr'],
      },
      {
        headingEn: 'Diplomatic Embassy route vs direct Korean Campus route',
        bodyEn:
          'Prospective fellows pick one submission avenue per annual recruitment window rather than entering multiple avenues simultaneously.\n\nChoosing the diplomatic Embassy route sends your physical packet to the Korean diplomatic mission serving your home jurisdiction, allowing preference slates across more than one participating Korean campus before NIIED review and campus matching. Choosing the direct Campus route delivers your packet straight to a single participating Korean institution competing within that campus’s NIIED allocation.',
        bullets: [
          'Diplomatic Embassy avenue — screened initially by the Korean Embassy in your home jurisdiction with multi-campus preference slates',
          'Direct Campus avenue — screened initially by one participating Korean institution for its own NIIED allocation',
          'Pick a single avenue in any recruitment window; participating campus lists refresh annually on studyinkorea.go.kr',
          'Verify whether your preferred major appears inside that avenue’s spreadsheet before preparing forms',
        ],
        sourceUrls: ['https://www.studyinkorea.go.kr'],
      },
      {
        headingEn: 'GKS-U bachelor’s recruitment vs GKS-G master’s and doctoral recruitment',
        bodyEn:
          'NIIED separates recruitment into GKS-U for post-secondary school-leavers targeting Korean bachelor’s study and GKS-G for university graduates targeting Korean Master’s or PhD research, opening the two recruitment windows during different seasons on studyinkorea.go.kr.\n\nEligibility clauses cover non-Korean nationality verification, age cut-offs, grade-average floors from prior schooling, and physical-health declarations. Satisfying baseline eligibility admits a file to merit competition across paper review, interviews, and campus matching.',
        sourceUrls: ['https://www.studyinkorea.go.kr', 'https://english.moe.go.kr'],
      },
      {
        headingEn: 'Pre-degree Korean-immersion year at an assigned language centre and TOPIK waivers',
        bodyEn:
          'A signature element of GKS sponsorship is twelve months of intensive Korean training at a NIIED-designated campus language centre ahead of matriculating into major lectures, ensuring fellows reach NIIED’s stipulated TOPIK milestone.\n\nFellows who already hold an advanced Test of Proficiency in Korean score (check the exact TOPIK band — historically Level 5 or 6 — published in the live NIIED handbook) bypass the immersion year and begin major lectures right away.',
        sourceUrls: ['https://www.studyinkorea.go.kr'],
      },
      {
        headingEn: 'Certified paper packets, seasonal notice boards, and stage-by-stage progression',
        bodyEn:
          'Recruitment begins when NIIED uploads the seasonal GKS-U or GKS-G handbook and official forms onto the Notice Board at studyinkorea.go.kr. Packets typically assemble NIIED application sheets, a personal narrative, an academic/research proposal, sealed referee letters, authenticated transcripts and graduation scrolls, citizenship proofs, and health questionnaires.\n\nBecause physical authentication and international courier delivery require lead time, start notarising records ahead of NIIED’s seasonal opening.',
        bullets: [
          'Retrieve the live GKS-U or GKS-G handbook directly from the Notice Board at studyinkorea.go.kr',
          'Assemble NIIED forms, personal narrative, academic proposal, sealed references, authenticated scrolls, and citizenship proofs',
          'Progress sequentially through initial paper/interview review, NIIED central review, health clearance, and campus placement',
          'Re-check courier arrival dates every season — never rely on prior-year calendars',
        ],
        sourceUrls: ['https://www.studyinkorea.go.kr'],
      },
      {
        headingEn: 'Fee-free diplomatic/campus submission and non-advice safeguard',
        bodyEn:
          'Korean diplomatic missions, NIIED, and participating Korean campuses accept GKS packets directly without third-party brokerage charges — treat any consultant selling assured GKS selection as fraudulent.\n\nThis guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on studyinkorea.go.kr and english.moe.go.kr.',
        sourceUrls: ['https://www.studyinkorea.go.kr', 'https://english.moe.go.kr'],
      },
    ],
    faqs: [
      {
        questionEn: 'What financial items are typically covered under NIIED’s Global Korea Scholarship?',
        answerEn:
          'GKS sponsorship typically brings together host-campus tuition coverage, monthly KRW subsistence payments, inbound/outbound flights, health-cover support, and twelve months of preparatory Korean-immersion training; check exact active figures on studyinkorea.go.kr.',
        sourceUrls: ['https://www.studyinkorea.go.kr'],
      },
      {
        questionEn: 'Can an applicant lodge GKS packets via both the Korean Embassy and a Korean campus simultaneously?',
        answerEn:
          'No — NIIED recruitment rules limit each entrant to a single submission avenue per window, so choose either the diplomatic Embassy avenue or one participating Korean campus.',
        sourceUrls: ['https://www.studyinkorea.go.kr'],
      },
      {
        questionEn: 'Must I hold a TOPIK certificate before submitting a GKS packet?',
        answerEn:
          'Prior TOPIK certification is not compulsory to apply because GKS includes a pre-degree Korean-immersion year, whereas entrants already holding NIIED’s advanced TOPIK waiver band skip straight to degree lectures.',
        sourceUrls: ['https://www.studyinkorea.go.kr'],
      },
      {
        questionEn: 'Are doctoral (PhD) candidates eligible under GKS-G?',
        answerEn:
          'Yes — GKS-G sponsors both Master’s and PhD degree fellows across participating Korean graduate divisions listed in NIIED’s annual spreadsheet.',
        sourceUrls: ['https://www.studyinkorea.go.kr', 'https://english.moe.go.kr'],
      },
      {
        questionEn: 'Does passing initial diplomatic screening automatically confirm a seat at my first-choice Korean campus?',
        answerEn:
          'No — diplomatic nominees must still clear NIIED central review and secure formal academic acceptance from a participating campus during the campus-matching stage.',
        sourceUrls: ['https://www.studyinkorea.go.kr'],
      },
    ],
  },

  'cost-of-studying-in-south-korea': {
    descriptionEn:
      'Cost of studying in South Korea in KRW — national public (SNU) vs private semester tuition tiers, Seoul wolse/goshiwon vs regional campus gisuksa dorms, compulsory NHIS premiums (nhis.or.kr), and D-2 work caps.',
    sections: [
      {
        headingEn: 'Structuring a South Korean semester budget in Korean Won (KRW)',
        bodyEn:
          'International student expenditure in South Korea divides into three distinct Korean-won (KRW) ledgers: per-semester university tuition (billed twice yearly for March Spring and September Fall semesters), monthly residential and subsistence outlays, and statutory arrival/recurring charges (D-2 visa, Foreign Residence Card ARC, off-campus key-money deposit, and compulsory NHIS health insurance).\n\nBuild your cash-flow sheet directly in KRW from official university bursar tables (such as Seoul National University at en.snu.ac.kr) and NIIED’s Study in Korea expense portal (studyinkorea.go.kr) rather than static foreign-currency blog estimates.',
        sourceUrls: ['https://www.studyinkorea.go.kr', 'https://en.snu.ac.kr'],
      },
      {
        headingEn: 'KRW semester tuition dispersion: National/Public corporations vs Private foundations',
        bodyEn:
          'Korean university billing depends on two structural axes: institutional ownership and faculty laboratory intensity. National and municipal public universities (such as Seoul National University on en.snu.ac.kr, Pusan National, or Kyungpook National) set noticeably lower KRW semester schedules than private Seoul foundations.\n\nWithin every campus, semester tariffs step upward by academic division: Humanities and Social Sciences sit in the lowest KRW bracket, Natural Sciences and Physical Education occupy middle brackets, Engineering and Fine Arts/Music carry higher studio/lab rates, and Clinical Medicine, Dentistry, and Pharmacy sit highest.',
        bullets: [
          'Ownership gap: national/public Korean universities bill lower semester KRW tuition than private universities',
          'Division tiers: Humanities/Social Sciences lowest; Natural Sciences middle; Engineering/Arts higher; Medicine/Pharmacy highest',
          'Biannual billing: Korean tuition is invoiced per semester (March and September) — inspect active KRW schedules on en.snu.ac.kr or your campus portal',
        ],
        sourceUrls: ['https://en.snu.ac.kr', 'https://www.studyinkorea.go.kr'],
      },
      {
        headingEn: 'Seoul Capital Area vs regional cities: Gisuksa dormitories, Wolse deposits, and Goshiwon rooms',
        bodyEn:
          'Monthly Korean living outlays pivot primarily on housing format and geography. On-campus university dormitories (gisuksa), billed per semester for twin or single rooms (often with optional campus-cafeteria meal cards), offer the lowest predictable KRW shelter cost across both Seoul and regional technology/port cities such as Daejeon, Busan, Daegu, and Gwangju.\n\nOff-campus private rentals in Seoul follow Korea’s wolse structure — requiring a substantial refundable key-money security deposit (bojeunggeum) alongside monthly KRW rent for a studio (one-room or officetel), whereas ultra-compact single study rooms (goshiwon) or boarding houses (hasukjip) ask minimal deposits. Combine housing rates with T-money subway/bus transit and student-cafeteria meals using studyinkorea.go.kr benchmarks.',
        sourceUrls: ['https://www.studyinkorea.go.kr', 'https://en.snu.ac.kr'],
      },
      {
        headingEn: 'Compulsory NHIS health insurance (nhis.or.kr), ARC registration, and setup outlays',
        bodyEn:
          'Under South Korean law, international D-2 degree and D-4 language residents are automatically enrolled in Korea’s National Health Insurance Service (NHIS, nhis.or.kr) following Foreign Residence Card (ARC) issuance, paying a mandatory monthly KRW statutory premium published on nhis.or.kr.\n\nFirst-semester arrival budgets must also hold upfront KRW liquidity for any off-campus wolse deposit, consular D-2 visa and local Immigration Office ARC biometric fees, winter bedding/clothing, and an ARC-verified Korean mobile plan.',
        bullets: [
          'Off-campus wolse key-money security deposit (bojeunggeum) vs semester gisuksa dormitory invoice',
          'Consular D-2 student visa charge plus post-arrival Korean Immigration ARC issuance fee',
          'Compulsory monthly National Health Insurance Service (NHIS) student premium — check current KRW rate on nhis.or.kr',
          'Initial arrival liquidity: airfare, seasonal winter gear, T-money transit card, and ARC-linked SIM',
        ],
        sourceUrls: ['https://www.nhis.or.kr', 'https://www.studyinkorea.go.kr'],
      },
      {
        headingEn: 'Structural KRW cost reducers: TOPIK tuition waivers, GKS, and D-2 part-time work rules',
        bodyEn:
          'Three official mechanisms lower net KRW expenditure: (1) NIIED’s Global Korea Scholarship or Korean university merit waivers (which frequently discount 30% to 100% of semester tuition based on admission TOPIK/English bands and continuing Korean GPA); (2) securing on-campus gisuksa housing or studying in Daejeon/Busan/Daegu rather than central Seoul; and (3) lab Research Assistantships for STEM postgraduates.\n\nNote that part-time employment on a D-2 student visa is unlawful without prior Ministry of Justice Immigration part-time work permission (tied to TOPIK proficiency and strict weekly hour caps) — treat permitted wages strictly as pocket-money support, never primary tuition or visa bank-balance proof.',
        sourceUrls: ['https://www.studyinkorea.go.kr'],
      },
      {
        headingEn: 'Assembling an official KRW worksheet and non-advice safeguard',
        bodyEn:
          'Sum your exact department’s March/September KRW tuition invoice (from portals like en.snu.ac.kr), confirmed gisuksa or regional rent, twelve months of statutory NHIS premiums from nhis.or.kr, and consular visa proof-of-funds thresholds without inventing informal exchange rates.\n\nThis guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on studyinkorea.go.kr, nhis.or.kr, and en.snu.ac.kr.',
        sourceUrls: [
          'https://www.studyinkorea.go.kr',
          'https://www.nhis.or.kr',
          'https://en.snu.ac.kr',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much lower is tuition at South Korean national universities compared with private universities?',
        answerEn:
          'National and public corporations (such as Seoul National University, en.snu.ac.kr) publish markedly lower per-semester KRW tuition schedules than private universities, while within every campus Engineering, Arts, and Medicine bill higher KRW rates than Humanities.',
        sourceUrls: ['https://en.snu.ac.kr', 'https://www.studyinkorea.go.kr'],
      },
      {
        questionEn: 'Why do off-campus rentals in Seoul require large upfront KRW cash compared with dormitories?',
        answerEn:
          'Standard Korean studio leases (wolse) require a substantial refundable key-money deposit alongside monthly rent, whereas university dormitories (gisuksa) and compact goshiwon rooms avoid heavy key-money outlays; check campus housing tables and studyinkorea.go.kr.',
        sourceUrls: ['https://www.studyinkorea.go.kr'],
      },
      {
        questionEn: 'Are international students in South Korea required to pay monthly NHIS health insurance?',
        answerEn:
          'Yes — international D-2/D-4 residents are statutorily enrolled in Korea’s National Health Insurance Service (nhis.or.kr) after Foreign Residence Card registration and billed a mandatory monthly KRW student premium.',
        sourceUrls: ['https://www.nhis.or.kr'],
      },
      {
        questionEn: 'Can D-2 student visa holders rely on part-time wages in Korea to pay university tuition?',
        answerEn:
          'No — working part-time on a D-2 visa requires prior Korean Immigration endorsement (linked to TOPIK bands and strict weekly hour limits) and cannot substitute for mandatory visa bank-balance proof or semester tuition funds.',
        sourceUrls: ['https://www.studyinkorea.go.kr'],
      },
    ],
  },

  'scholarships-for-international-students-in-south-korea': {
    descriptionEn:
      'Scholarships for international students in South Korea — NIIED GKS overview, TOPIK-tiered university semester tuition waivers (topik.go.kr), STEM professor RA/TA lab stipends, and studyinkorea.go.kr checks.',
    sections: [
      {
        headingEn: 'Four distinct funding pillars across South Korean higher education',
        bodyEn:
          'Financial aid for foreign degree entrants in South Korea flows through four structurally separate channels: (1) national Korean government awards led by NIIED (niied.go.kr; studyinkorea.go.kr), (2) automatic or application-based university semester tuition-reduction matrices, (3) postgraduate STEM Principal Investigator laboratory Research/Teaching Assistantships (RA/TA), and (4) Korean corporate or municipal philanthropic foundations.\n\nWhile national government fellowships draw the heaviest global competition, campus-level TOPIK/English admission waivers and STEM lab stipends fund a far larger headcount of enrolled international students every March and September. All legitimate Korean awards evaluate published academic and language criteria.',
        sourceUrls: ['https://www.studyinkorea.go.kr', 'https://www.niied.go.kr'],
      },
      {
        headingEn: 'National tier: NIIED’s Global Korea Scholarship (GKS) structure at a glance',
        bodyEn:
          'Operated by the National Institute for International Education (niied.go.kr), the Global Korea Scholarship (GKS) runs separate annual calls for undergraduate (GKS-U) and postgraduate (GKS-G) entrants across two mutually exclusive channels — the home-country Korean Embassy Track and the direct Korean University Track.\n\nGKS combines university tuition coverage, monthly KRW living stipends, airfare, insurance support, and a pre-degree Korean-language year; consult our dedicated GKS guide for step-by-step track selection and download live calls directly from studyinkorea.go.kr.',
        bullets: [
          'Managed nationally by NIIED (niied.go.kr) and posted on the Study in Korea Notice Board (studyinkorea.go.kr)',
          'Choose either Embassy Track or University Track per intake — never both simultaneously',
          'Separate annual rulebooks and windows for GKS-U (Associate/Bachelor’s) and GKS-G (Master’s/PhD)',
          'Inspect current KRW stipend tables and country quotas directly on studyinkorea.go.kr',
        ],
        sourceUrls: ['https://www.niied.go.kr', 'https://www.studyinkorea.go.kr'],
      },
      {
        headingEn: 'Campus tier: TOPIK-banded tuition waivers (topik.go.kr) and Korean 4.3/4.5 GPA renewal',
        bodyEn:
          'Nearly every Korean private and public university publishes a tiered international freshman tuition-waiver grid inside its semi-annual admissions guide — discounting first-semester tuition (commonly across 30%, 50%, 70%, or 100% brackets) according to the applicant’s official Test of Proficiency in Korean band (topik.go.kr, notably TOPIK II Levels 3 through 6) or IELTS Academic / TOEFL iBT score on English-medium tracks.\n\nCrucially, first-semester entry waivers rarely lock in for four years automatically: continuing semesters re-rank enrolled international students on their previous semester’s Korean GPA (graded on a 4.3 or 4.5 scale) and updated TOPIK certificates. Read semester renewal clauses before budgeting Years 2–4.',
        sourceUrls: ['https://www.topik.go.kr', 'https://www.studyinkorea.go.kr'],
      },
      {
        headingEn: 'Graduate STEM laboratory RA/TA stipends and Korean corporate/municipal foundations',
        bodyEn:
          'At science and engineering institutes such as KAIST and research faculties at Seoul National University, admitted MSc and PhD students frequently combine institutional tuition waivers with monthly KRW Research Assistant (RA) or Teaching Assistant (TA) disbursements funded from their supervising professor’s national R&D or industry grants.\n\nSeparately, Korean corporate philanthropic foundations (such as Samsung, POSCO, Hyundai Chung Mong-Koo, or Daewoong schemes where open to target nationalities) and metropolitan governments sponsor targeted degree fellows; confirm eligible passports, non-stacking rules, and deadlines directly on each funder’s portal and studyinkorea.go.kr.',
        sourceUrls: ['https://www.studyinkorea.go.kr', 'https://www.niied.go.kr'],
      },
      {
        headingEn: 'Strengthening Korean scholarship dossiers: early TOPIK sittings and PI alignment',
        bodyEn:
          'Because TOPIK II paper and IBT sittings (topik.go.kr) run on fixed global dates with multi-week score-release intervals, sitting TOPIK early enough to step up one band can shift a Korean private-university offer from partial self-pay to a high-tier first-semester waiver. For English-delivered STEM graduate labs, emailing target Korean professors early with concise experimental proposals and valid IELTS/TOEFL reports unlocks RA funding conversations prior to formal filing.\n\nTrack March-intake (autumn filing) and September-intake (spring filing) scholarship checkboxes separately across each Korean campus portal.',
        sourceUrls: ['https://www.topik.go.kr', 'https://www.studyinkorea.go.kr'],
      },
      {
        headingEn: 'Rejecting paid brokerage promises and official verification',
        bodyEn:
          'Korean government, university, and foundation scholarships are awarded solely on academic/language merit without paid seat brokers — treat any fee-charging recruiter claiming assured Korean scholarships as fraudulent and submit files exclusively via studyinkorea.go.kr, niied.go.kr, and official .ac.kr domains.\n\nThis guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on studyinkorea.go.kr, niied.go.kr, and topik.go.kr.',
        sourceUrls: [
          'https://www.studyinkorea.go.kr',
          'https://www.niied.go.kr',
          'https://www.topik.go.kr',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Who administers South Korea’s national Global Korea Scholarship (GKS)?',
        answerEn:
          'The National Institute for International Education (niied.go.kr) administers GKS across undergraduate and graduate calls via Embassy and University tracks, publishing official guidelines on studyinkorea.go.kr.',
        sourceUrls: ['https://www.niied.go.kr', 'https://www.studyinkorea.go.kr'],
      },
      {
        questionEn: 'How do TOPIK scores directly reduce tuition at Korean universities outside GKS?',
        answerEn:
          'Many Korean universities tie first-semester international tuition-waiver percentages directly to official TOPIK II levels (topik.go.kr, Levels 3–6) — or IELTS/TOEFL scores on English tracks — so a higher certified band often unlocks a larger semester discount.',
        sourceUrls: ['https://www.topik.go.kr', 'https://www.studyinkorea.go.kr'],
      },
      {
        questionEn: 'Do Korean university admission tuition waivers renew automatically every semester?',
        answerEn:
          'Usually renewal is conditional: enrolled students must maintain a minimum semester GPA on the university’s 4.3 or 4.5 scale (and occasionally attain a minimum TOPIK level by upper years) to retain partial or full waivers.',
        sourceUrls: ['https://www.studyinkorea.go.kr'],
      },
      {
        questionEn: 'How are international Master’s and PhD STEM students commonly funded in South Korea?',
        answerEn:
          'Alongside GKS-G, many STEM postgraduates at research universities such as KAIST and SNU pair institutional tuition waivers with monthly KRW Research Assistant (RA) or Teaching Assistant (TA) stipends arranged through their supervising laboratory professor.',
        sourceUrls: ['https://www.studyinkorea.go.kr'],
      },
      {
        questionEn: 'Is any agency fee ever required to secure a legitimate Korean scholarship?',
        answerEn:
          'No — NIIED (niied.go.kr) and Korean universities evaluate merit directly through official portals; never pay third parties promising assured Korean fellowships.',
        sourceUrls: ['https://www.niied.go.kr', 'https://www.studyinkorea.go.kr'],
      },
    ],
  },

  'taiwan-university-admission-for-international-students': {
    descriptionEn:
      'Taiwan university admission for international students — MOE International Student Regulations, direct institution portals (no central GSAT/AST), FICHET EMI vs TOCFL search (studyintaiwan.org), TECO authentication, and ARC.',
    sections: [
      {
        headingEn: 'Institution-by-institution portals under Taiwan’s MOE International Student Regulations',
        bodyEn:
          'Foreign nationals seeking Bachelor’s, Master’s, or Doctoral degrees in Taiwan apply under the Ministry of Education’s Regulations Regarding International Students Undertaking Studies in Taiwan (english.moe.gov.tw/) — completely separate from Taiwan’s domestic GSAT and AST school-leaver examinations.\n\nTaiwan operates zero single national clearinghouse for regular international degree applicants: each public national university (such as NTU Taipei, NTHU and NYCU Hsinchu, or NCKU Tainan) and private/technological institution runs its own online admissions portal, fee schedule, and review committee. Use FICHET’s official Study in Taiwan directory (studyintaiwan.org/how-to-apply/school) to locate accredited departments and jump directly to each school’s domain.',
        sourceUrls: [
          'https://www.studyintaiwan.org/how-to-apply/school',
          'https://english.moe.gov.tw/',
        ],
      },
      {
        headingEn: 'Filtering English-Medium Instruction (EMI) degrees vs Mandarin-taught majors',
        bodyEn:
          'Taiwanese universities classify degree tracks by delivery medium inside their annual international admission brochures (searchable on studyintaiwan.org/). Full English-Medium Instruction (EMI) programmes allow degree completion from orientation to graduation thesis in English without prior Mandarin, whereas Mandarin-delivered departments lecture and assess in traditional-character Chinese.\n\nApplicants interested in Mandarin-delivered majors who lack sufficient Chinese upfront frequently complete non-degree intensive Mandarin terms at a university-affiliated Mandarin Training Center before re-applying for degree entry.',
        sourceUrls: [
          'https://www.studyintaiwan.org/',
          'https://www.studyintaiwan.org/how-to-apply/school',
        ],
      },
      {
        headingEn: 'Nationality eligibility gates plus TOEFL/IELTS vs TOCFL proficiency benchmarks',
        bodyEn:
          'Before uploading academic records, verify that your citizenship and residency history satisfy MOE International Student status clauses on english.moe.gov.tw/ (which distinguish foreign-national applicants from Overseas Compatriot Student channels).\n\nAcademic screening pairs senior-secondary diplomas (for Bachelor’s) or accredited prior degrees (for Master’s/PhD) with medium-matched language certificates: EMI programmes stipulate IELTS Academic or TOEFL iBT (2-year ETS reporting validity, with exemptions listed per school for English-speaking schooling), whereas Mandarin-taught tracks require designated bands on Taiwan’s Test of Proficiency-Huayu (TOCFL).',
        sourceUrls: [
          'https://english.moe.gov.tw/',
          'https://www.studyintaiwan.org/how-to-apply/school',
        ],
      },
      {
        headingEn: 'Core dossier uploads and TECO/TECRO diploma & bank-statement authentication',
        bodyEn:
          'Although upload portals differ per Taiwanese university, foreign dossiers share six core items — and matriculating admits are routinely required to have their final foreign diploma, complete transcript, and financial-solvency proof authenticated by the Taipei Economic and Cultural Office / Representative Office (TECO/TECRO) serving the country where the qualification was issued.',
        bullets: [
          'Highest graduation diploma and complete academic transcripts (translated into English or Mandarin and scheduled for TECO/TECRO authentication)',
          'Official IELTS Academic / TOEFL iBT report (for EMI tracks) or TOCFL certificate (for Mandarin tracks)',
          'Foreign passport bio-page and signed MOE International Student nationality/eligibility declaration',
          'Department-tailored study plan, autobiographical statement, or postgraduate thesis research proposal',
          'Two academic or professional recommendation letters submitted through each campus portal',
          'Official bank financial-solvency statement (or Taiwan scholarship award proof) plus any creative portfolio or GRE report',
        ],
        sourceUrls: [
          'https://www.studyintaiwan.org/how-to-apply/school',
          'https://english.moe.gov.tw/',
        ],
      },
      {
        headingEn: 'Fall (September) vs Spring (February) portal windows and multi-campus strategy',
        bodyEn:
          'Taiwan’s academic calendar centres on the Fall semester starting in September (whose international portals commonly open between winter and early spring), supplemented by a narrower Spring semester starting in February (typically accepting applications during early autumn at participating graduate and selected undergraduate departments).\n\nBecause every Taiwanese campus evaluates dossiers independently, applicants routinely submit separate online applications across two to four universities on studyintaiwan.org/how-to-apply/school without paying external intermediaries.',
        sourceUrls: [
          'https://www.studyintaiwan.org/how-to-apply/school',
          'https://www.studyintaiwan.org/',
        ],
      },
      {
        headingEn: 'Offer acceptance, TECO Resident Visa, and post-arrival NIA Alien Resident Certificate (ARC)',
        bodyEn:
          'Admitted candidates confirm intent to enrol on the host university portal, complete TECO/TECRO diploma authentication and designated health-check forms, and use their official university admission notice to request a Resident Visa (for degree programmes exceeding six months) prior to departure. Within the statutory post-entry window after landing in Taiwan, degree students register with Taiwan’s National Immigration Agency for their Alien Resident Certificate (ARC).\n\nThis guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify current requirements directly on studyintaiwan.org and english.moe.gov.tw.',
        sourceUrls: [
          'https://www.studyintaiwan.org/',
          'https://english.moe.gov.tw/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students earn a full degree in Taiwan in English without knowing Mandarin?',
        answerEn:
          'Yes — Taiwanese public and private universities list numerous full English-Medium Instruction (EMI) Bachelor’s, Master’s, and PhD programmes searchable on studyintaiwan.org/ alongside Mandarin-taught departments.',
        sourceUrls: ['https://www.studyintaiwan.org/', 'https://www.studyintaiwan.org/how-to-apply/school'],
      },
      {
        questionEn: 'Does Taiwan use a single central UCAS-style portal for international degree admissions?',
        answerEn:
          'No — while FICHET’s Study in Taiwan portal (studyintaiwan.org/how-to-apply/school) indexes accredited programmes across the island, regular international applicants submit files directly on each university’s own admissions portal.',
        sourceUrls: ['https://www.studyintaiwan.org/how-to-apply/school'],
      },
      {
        questionEn: 'Which language exams apply to English-taught vs Mandarin-taught degrees in Taiwan?',
        answerEn:
          'EMI programmes screen IELTS Academic or TOEFL iBT scores (subject to university-specific exemptions), while Mandarin-delivered programmes generally stipulate bands on Taiwan’s Test of Proficiency-Huayu (TOCFL); verify per department.',
        sourceUrls: ['https://www.studyintaiwan.org/how-to-apply/school'],
      },
      {
        questionEn: 'May I apply to several Taiwanese universities simultaneously for the same Fall intake?',
        answerEn:
          'Yes — submitting independent applications to multiple Taiwanese universities is standard practice, with each campus enforcing its own online form, application fee, referee upload, and closing date.',
        sourceUrls: ['https://www.studyintaiwan.org/how-to-apply/school'],
      },
      {
        questionEn: 'Why do Taiwanese universities ask for TECO/TECRO authentication of foreign diplomas?',
        answerEn:
          'Under MOE enrollment verification rules (english.moe.gov.tw/), matriculating international students normally present foreign graduation certificates, transcripts, and financial proof authenticated by the responsible Taipei overseas representative office (TECO/TECRO); start early because authentication takes weeks.',
        sourceUrls: ['https://english.moe.gov.tw/', 'https://www.studyintaiwan.org/how-to-apply/school'],
      },
    ],
  },
};
