import type { GuideFaq, GuideSection } from '../../guides';

export interface GuideDifferentiationPatch {
  descriptionEn: string;
  sections: Omit<GuideSection, 'id' | 'audience'>[];
  faqs: Omit<GuideFaq, 'audience'>[];
}

/**
 * Wave 5B (2026-12-04) — Substantive subject- and jurisdiction-specific differentiation
 * for Russia & CIS (12 guides) and Middle East (13 guides) legacy 0.50–0.55 overlap pairs.
 * Preserves `lastVerified`, Tier-1 `sources`, `audience` tags, and stable `#anchor` IDs,
 * stamping `contentUpdated: '2026-12-04'`.
 */
export const WAVE5B_RUSSIA_ME_PATCHES: Record<string, GuideDifferentiationPatch> = {
  // ── Russia & CIS (12 guides) ──────────────────────────────────────────────
  'petroleum-and-geology-degrees-in-russia-and-kazakhstan': {
    descriptionEn:
      'Subsurface geology, reservoir engineering, and drilling degrees in Russia and Kazakhstan — Specialist vs Bologna cycles, core-analysis and field-mapping camps, and official studyinrussia.ru / nu.edu.kz checks.',
    sections: [
      {
        headingEn: 'Subsurface earth sciences and hydrocarbon engineering tracks',
        bodyEn:
          'Universities in the Russian Federation and the Republic of Kazakhstan maintain dedicated schools of mining, subsurface geology, and hydrocarbon engineering tied to sedimentary-basin exploration. Degree tracks distinguish upstream geological exploration (stratigraphy, structural geology, seismic interpretation, and petrophysics) from production-side engineering (directional drilling, reservoir simulation, well-logging, and pipeline transport).\n\nCourse titles and departmental boundaries differ between Russian mineral-resource universities listed on Study in Russia and English-medium faculties in Kazakhstan such as Nazarbayev University’s School of Mining and Geosciences. Always read the exact syllabus on each institution’s official domain before applying.',
      },
      {
        headingEn: 'Bologna three-cycle vs Russian Specialist qualifications',
        bodyEn:
          'Applicants encounter two parallel degree architectures across the region. Kazakhstan follows a three-cycle bachelor’s, master’s, and PhD structure overseen by its Ministry of Science and Higher Education, whereas Russian technical universities offer four-year bachelor’s degrees alongside five-to-five-and-a-half-year Specialist (spetsialitet) diplomas in applied geology, mining, and oil-and-gas engineering.\n\nCurricula combine multivariable calculus, continuum mechanics, fluid flow in porous media, and geochemistry. Confirm degree length, credit structure, and diploma title directly on the official university website.',
        bullets: [
          'Four-year Bachelor’s and five-year+ Russian Specialist diplomas in applied geology and drilling',
          'Two-year Master’s tracks in reservoir modelling, geophysics, and petroleum geoscience',
          'Doctoral research routes (PhD in Kazakhstan; aspirantura / Candidate of Sciences in Russia)',
          'Offered at dedicated mining/petroleum institutes and comprehensive national universities',
        ],
      },
      {
        headingEn: 'Geological field camps, core labs, and reservoir software',
        bodyEn:
          'Earth-science and petroleum curricula require summer geological mapping camps, stratigraphic outcrop logging, and laboratory core-flooding or drilling-fluid testing alongside lecture modules. Upper-year reservoir modules frequently incorporate seismic datasets and numerical simulation projects.\n\nBecause field-station locations, safety prerequisites, and industrial placement eligibility for foreign nationals vary by department, review the published study plan on the faculty’s official website prior to enrolment.',
      },
      {
        headingEn: 'Teaching medium, Podfak preparation, and state accreditation',
        bodyEn:
          'While select institutions such as Nazarbayev University teach subsurface degrees entirely in English, many Russian mining and oil-and-gas faculties teach undergraduate cohorts in Russian after a one-year preparatory faculty (podfak) covering technical Russian, physics, mathematics, and chemistry.\n\nCross-check institutional licensing and programme-level state accreditation through Study in Russia or Kazakhstan’s gov.kz education portal, and verify current contract tuition and hostel charges on the university’s official site. Rules and fees change frequently — verify on the official source before acting.',
        bullets: [
          'Check whether lectures and field camps run in English, Russian, or Kazakh',
          'Verify whether a one-year technical preparatory faculty (podfak) is required first',
          'Confirm programme-level state accreditation on official ministry portals',
          'Read current annual contract tuition directly on the university’s official website',
        ],
      },
      {
        headingEn: 'Professional engineering recognition and post-study cautions',
        bodyEn:
          'Graduates work in geological survey organisations, core-analysis laboratories, subsurface data modelling, energy services, or academic research, depending on national licensing rules and commodity cycles. We publish no salary figures or placement rates, and any recruiter promising guaranteed oilfield employment should be treated as a warning sign.\n\nIf you intend to register as a professional engineer or geologist in another jurisdiction, check that regulator’s foreign-credential assessment rules on its official website before enrolling.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do Russian Specialist degrees in mining or geology differ from a bachelor’s?',
        answerEn:
          'Russian universities offer both four-year bachelor’s courses and five-to-five-and-a-half-year integrated Specialist diplomas in applied geology and oil-and-gas engineering, whereas Kazakhstan uses a bachelor’s–master’s–PhD structure. Check the exact credential title and duration on the official university site.',
      },
      {
        questionEn: 'Can I study petroleum engineering or geosciences in English?',
        answerEn:
          'Yes at specific universities — for example Nazarbayev University in Astana teaches in English, and several Russian universities run English-medium master’s tracks — while many undergraduate programmes require Russian after a preparatory year. Confirm the teaching language per course on the official website.',
      },
      {
        questionEn: 'Are geological field camps compulsory in earth-science degrees?',
        answerEn:
          'Field mapping and laboratory core/fluid practicals are standard credit-bearing modules in geology and petroleum curricula, though duration and site access rules vary by faculty. Verify field-practice requirements in the official curriculum.',
      },
      {
        questionEn: 'Where should I check official tuition for petroleum or geology programmes?',
        answerEn:
          'Contract fees vary by university, degree level, and teaching language and are revised annually. Consult the university’s own official website alongside studyinrussia.ru or gov.kz rather than agent brochures.',
      },
    ],
  },

  'engineering-and-technology-studies-in-russia': {
    descriptionEn:
      'Polytechnic, applied-physics, and computing degrees in Russia — MIPT and technical universities, bachelor’s vs spetsialitet tracks, podfak Russian preparation, and studyinrussia.ru verification.',
    sections: [
      {
        headingEn: 'Polytechnic universities and physics-engineering institutes',
        bodyEn:
          'Higher technical education in the Russian Federation is anchored by dedicated physics-technology, aviation, nuclear, and polytechnic institutes — such as the Moscow Institute of Physics and Technology (MIPT) — alongside engineering faculties inside classical state universities. Disciplines span applied mathematics, aerospace propulsion, robotics, photonics, power grids, telecommunications, and software systems.\n\nEach institute organises its schools (for example MIPT’s Phystech Schools) around distinct laboratory and research partners, so compare departmental course tables on official .ru university domains and the Ministry’s Study in Russia portal.',
      },
      {
        headingEn: 'Four-year bachelor’s, five-year Specialist, and MSc/PhD cycles',
        bodyEn:
          'Russian engineering faculties award four-year bachelor’s (bakalavriat) degrees, two-year master’s (magistratura) degrees, and five-to-six-year integrated Specialist (spetsialitet) qualifications in fields such as aircraft engineering, rocketry, and specialist electronics, followed by doctoral research (aspirantura).\n\nEntrance testing commonly assesses mathematics, physics, or informatics through institutional exams or the Russian Government Open Doors / Rossotrudnichestvo competition. Verify exact degree structures and entrance syllabuses on the official university website.',
        bullets: [
          'Bakalavriat (4 years) and integrated Spetsialitet (5–5.5 years) engineering diplomas',
          'Magistratura (2 years) and Aspirantura doctoral research tracks',
          'Dedicated Phystech/polytechnic institutes vs classical university engineering faculties',
        ],
      },
      {
        headingEn: 'Russian-medium instruction, technical Podfak, and English MSc tracks',
        bodyEn:
          'Most undergraduate polytechnic degrees in Russia are taught in Russian, supported by a one-year preparatory department (podgotovitelny fakultet) focused on scientific Russian, calculus, and physics terminology. At master’s level, technical universities publish a growing catalogue of English-taught programmes in data science, photonics, and materials.\n\nConfirm the exact medium of instruction and any TORFL or IELTS/TOEFL threshold on the official admissions page for the current cycle, as English-taught cohorts change annually.',
      },
      {
        headingEn: 'Checking Rosobrnadzor accreditation, rankings, and contract fees',
        bodyEn:
          'Before submitting documents or paying tuition, verify that both the university and your specific engineering code hold valid Russian state accreditation, starting from studyinrussia.ru and the institution’s official .ru disclosure page. Where you consult international subject tables, attribute positions to their publisher (such as QS or Times Higher Education) and treat them as one context point.\n\nAnnual contract tuition and dormitory fees are published in roubles per academic year by each university; rules and fees change frequently, so verify current schedules on the official university website before acting.',
        bullets: [
          'Inspect module tables, lab hours, and thesis requirements on the official .ru site',
          'Verify state licensing and programme accreditation via official Russian portals',
          'Attribute any QS or THE subject rank to its issuing body and year',
          'Check rouble contract fees and government quota deadlines on studyinrussia.ru',
        ],
      },
      {
        headingEn: 'Credential recognition and home-country engineering licensure',
        bodyEn:
          'Engineering career routes depend on technical depth, language fluency, and national work-authorisation or chartership rules. No university or intermediary can guarantee post-study jobs or salaries.\n\nStudents planning to use a Russian engineering diploma in another country should review apostille/legalisation steps and their home engineering council’s academic-equivalence rules on official government sources prior to enrolment.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do Russian technical universities teach engineering in English?',
        answerEn:
          'English-taught engineering tracks are concentrated at the two-year master’s level (for example at MIPT and other research universities), while undergraduate engineering is predominantly taught in Russian following an optional one-year preparatory faculty. Check each course page on studyinrussia.ru and the university’s .ru site.',
      },
      {
        questionEn: 'Which technical disciplines are widely offered in Russia?',
        answerEn:
          'Core areas include applied physics, aerospace and mechanical engineering, electrical and power systems, computer science, photonics, nuclear technology, and materials engineering. Exact Phystech or faculty specialisations must be checked in each institution’s official catalogue.',
      },
      {
        questionEn: 'Where are official tuition and scholarship routes listed for Russia?',
        answerEn:
          'Each Russian university publishes annual contract tuition on its official .ru admissions page, while state-funded quota places are coordinated through official Russian government channels explained on studyinrussia.ru. Always verify current-year figures directly on those official sources.',
      },
    ],
  },

  'mbbs-abroad-application-process-for-indian-students': {
    descriptionEn:
      'End-to-end compliance checklist for Indian students applying to overseas MD/MBBS programmes — NTA NEET-UG validity, auditing courses against NMC FMGL regulations, direct university admission, and NBEMS FMGE/NExT licensing.',
    sections: [
      {
        headingEn: 'Gate 1 — Clear NTA NEET-UG before submitting overseas applications',
        bodyEn:
          'Under Indian statutory medical regulations, any Indian citizen or OCI cardholder who intends to study primary medicine abroad and eventually register in India must first qualify in NEET-UG conducted by the National Testing Agency (neet.nta.nic.in). Under the National Medical Commission framework, your qualifying NEET-UG scorecard serves as the statutory eligibility credential prior to foreign medical enrolment.\n\nScore cut-offs, category percentiles, and scorecard validity windows are governed by NTA and NMC notifications. Rules change frequently — verify the current academic year’s NEET-UG requirement on neet.nta.nic.in and nmc.org.in before paying any overseas application deposit.',
      },
      {
        headingEn: 'Gate 2 — Audit every foreign curriculum against NMC FMGL Regulations',
        bodyEn:
          'Before shortlisting a country or medical school, audit its curriculum line by line against the National Medical Commission’s Foreign Medical Graduate Licentiate (FMGL) framework on nmc.org.in. NMC rules specify minimum academic duration (54 months of theoretical and clinical study), a mandatory 12-month clerkship/internship at the same foreign medical institution, full English-medium delivery, required clinical subjects, and eligibility to register/practise medicine in the host country itself.\n\nBecause splitting study across multiple colleges or enrolling in a shortened track that breaches FMGL clauses can disqualify a graduate from Indian registration, read NMC’s current advisories and gazette notifications directly on nmc.org.in before applying.',
      },
      {
        headingEn: 'Gate 3 — Shortlist state-accredited medical faculties and apply directly',
        bodyEn:
          'Foreign universities in Russia, Kazakhstan, Kyrgyzstan, Uzbekistan, Armenia, and Europe typically award an MD (Physician) or General Medicine diploma rather than a qualification titled MBBS. Compare each university’s official .edu/.ru/.kz/.am/.kg admissions portal for teaching-hospital bed capacity, English-track syllabus, annual tuition schedule, and host-country medical licensing rules.\n\nSubmit Class 10 and Class 12 PCB transcripts, your NEET-UG scorecard, and passport scans through the university’s official admissions office. Reject any consultancy claiming "guaranteed NMC approval" or "guaranteed FMGE pass" — neither admission nor statutory licensing can ever be guaranteed.',
        bullets: [
          'Verify 54-month study + 12-month same-institution clerkship compliance against nmc.org.in',
          'Confirm host-country licensing eligibility for international medical graduates in writing',
          'Pay tuition only to the university’s official institutional account after checking the fee table',
          'Retain certified copies of admission letters, transcripts, and syllabus booklets for future FMGE/NExT scrutiny',
        ],
      },
      {
        headingEn: 'Gate 4 — Official invitation letter, student visa, and arrival registration',
        bodyEn:
          'Once a medical university issues an official admission contract and ministry-cleared visa invitation, you lodge a student-visa application through the destination country’s embassy, consulate, or official e-visa portal, followed by local migration/police registration and medical check-ups upon arrival.\n\nThis guide provides general factual information only, not immigration, legal, or medical advice. Visa categories, document apostille/legalisation chains, and processing times change frequently — verify every requirement on the destination government’s official portal before travelling.',
      },
      {
        headingEn: 'Gate 5 — NBEMS screening test (FMGE / NExT) and compulsory Indian internship',
        bodyEn:
          'Graduating with an overseas MD does not confer a licence to practise medicine in India. Returning graduates must pass India’s statutory licentiate/screening examination — currently the Foreign Medical Graduate Examination (FMGE) administered by NBEMS (natboard.edu.in), subject to NMC’s notified transition to the National Exit Test (NExT) — and subsequently complete a compulsory 12-month supervised internship in an approved Indian teaching hospital before State Medical Council registration.\n\nCheck natboard.edu.in and nmc.org.in for current FMGE/NExT session bulletins, pass criteria, and internship allotment rules.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can I enrol in a foreign medical university first and clear NEET-UG next year?',
        answerEn:
          'No — Indian citizens and OCIs who wish to remain eligible to practise medicine in India must hold a valid qualifying NEET-UG result prior to admission into an overseas undergraduate medical course. Confirm current eligibility rules on nmc.org.in and neet.nta.nic.in.',
      },
      {
        questionEn: 'Which NMC clauses trip up MBBS-abroad applicants most often?',
        answerEn:
          'NMC’s FMGL framework sets strict conditions on minimum course length, completing the entire degree and internship at one institution without mid-course transfers, English-medium instruction, and host-country practice eligibility. Read the official FMGL text and country advisories on nmc.org.in before choosing a college.',
      },
      {
        questionEn: 'Should I pay a consultancy package fee for a "guaranteed NMC-recognised seat"?',
        answerEn:
          'No. NMC does not pre-guarantee individual agents, and no third party can guarantee admission or screening-exam success. Verify tuition and apply via official university channels.',
      },
      {
        questionEn: 'What steps happen after returning to India with a foreign MD?',
        answerEn:
          'You must verify your credentials, pass the statutory screening test (FMGE via NBEMS at natboard.edu.in, or NExT as notified by NMC), and complete a further mandatory internship in India before registering with a State Medical Council.',
      },
    ],
  },

  'how-to-check-state-accreditation-russia-cis-universities': {
    descriptionEn:
      'Step-by-step audit of institutional licences vs programme-level state accreditation across Russia, Kazakhstan, Kyrgyzstan, Uzbekistan, and Armenia using official ministry portals.',
    sections: [
      {
        headingEn: 'Institutional operating licence vs programme state accreditation',
        bodyEn:
          'Across post-Soviet higher-education systems, two distinct regulatory instruments govern every university: an institutional educational licence (litsenziya), which permits the organisation to conduct teaching legally, and state accreditation (gosudarstvennaya akkreditatsiya), which certifies that a specific degree code and level meet national state educational standards and can award a state-recognised diploma.\n\nAn institution can hold a valid operating licence while a newly launched English-medium track or branch programme lacks state accreditation. Verifying both before signing an enrollment contract protects your degree’s legal standing for apostille, postgraduate study, and professional licensing.',
      },
      {
        headingEn: 'Russian Federation — Study in Russia, Rossotrudnichestvo, and Sveden disclosures',
        bodyEn:
          'For Russian universities, cross-reference the Ministry of Science and Higher Education’s Study in Russia portal (studyinrussia.ru) and the Rossotrudnichestvo quota portal (education-in-russia.com) against the university’s own official .ru website. Under Russian education law, accredited universities publish a standardised statutory disclosure section (`/sveden/education` and `/sveden/document`) containing scanned licence and state-accreditation extracts by specialty code.\n\nConfirm that your exact specialty code and level (bachelor’s, specialist, or master’s) appear as accredited on official channels rather than relying on recruiter PDFs.',
      },
      {
        headingEn: 'Kazakhstan, Kyrgyzstan, Uzbekistan, and Armenia — separate national authorities',
        bodyEn:
          'Each CIS republic regulates higher education independently through its own cabinet ministry and national register — Russian accreditation never covers a campus in Central Asia or the South Caucasus unless an interstate charter explicitly states so.\n\nAlways match the university to its sovereign ministry portal and verify the institution’s genuine primary domain.',
        bullets: [
          'Kazakhstan — Ministry of Science and Higher Education via gov.kz alongside official domains such as nu.edu.kz',
          'Kyrgyz Republic — Ministry of Education and Science / MFA channels (mfa.gov.kg) and official institutional sites',
          'Uzbekistan — Ministry of Higher Education, Science and Innovation via gov.uz and presidentially chartered campus domains',
          'Armenia — national education/foreign-affairs portals (mfa.am) and official university websites such as ysmu.am',
        ],
      },
      {
        headingEn: 'Six-step programme-level verification workflow',
        bodyEn:
          'Never stop at checking a university’s name on a general directory. Work down to the exact degree code, teaching medium, and campus address before transferring application or tuition funds.\n\nWhere a recruiter’s brochure contradicts the ministry register or the university’s official domain, pause immediately and request written confirmation from the university’s official admissions email.',
        bullets: [
          'Locate the university on the host country’s official ministry or government portal',
          'Open the institution’s verified primary domain (not a look-alike agent microsite)',
          'Match the exact degree title, cycle (Bachelor/Specialist/Master/MD), and campus city',
          'Inspect published licence and state-accreditation certificate numbers and expiry rules',
          'Confirm whether the English-medium track carries the same accredited diploma status',
          'Archive screenshots and official URLs dated for your admission cycle',
        ],
      },
      {
        headingEn: 'Additional statutory overlay for regulated professions (such as NMC in India)',
        bodyEn:
          'Host-country state accreditation confirms that a diploma is valid where it was issued, but regulated professions in your home country enforce their own statutory rules on top. For Indian medical applicants, the National Medical Commission (nmc.org.in) mandates prior NEET-UG qualification (neet.nta.nic.in), compliance with FMGL course-duration and single-institution clerkship rules, and passing NBEMS’s FMGE/NExT screening exam (natboard.edu.in).\n\nRules change frequently — verify both host-country accreditation and home-regulator rules on official government websites before acting. This is general factual guidance, not legal or professional advice.',
        bullets: [
          'NMC FMGL course & clerkship rules — nmc.org.in',
          'Mandatory prior NEET-UG qualification — neet.nta.nic.in',
          'NBEMS FMGE / NExT licentiate screening — natboard.edu.in',
        ],
      },
      {
        headingEn: 'Pre-payment verification scorecard',
        bodyEn:
          'Complete all six checks below using Tier-1 government and institutional pages before signing a study contract or wiring fees.',
        bullets: [
          'Host ministry portal lists the institution as a licensed university',
          'Specific degree level, specialty, and English/local medium confirmed on the real university domain',
          'Current state-accreditation extract verified for your specific programme',
          'Home-country professional council requirements (e.g. NMC/NBEMS) independently checked',
          'Zero reliance on "100% guaranteed recognition" claims from third-party agents',
          'Official fee schedule and refund terms read directly from the university website',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why is an educational licence not the same as state accreditation?',
        answerEn:
          'An operating licence permits a university to teach, whereas state accreditation confirms that a specific degree programme meets national standards and can issue a state-recognised diploma. Always check both at the programme level on official registers.',
      },
      {
        questionEn: 'Can a well-known state university have an unaccredited new track?',
        answerEn:
          'Yes — newly launched programmes sometimes operate under an institutional licence before completing programme accreditation. Confirm your exact degree and language track on the university’s official statutory disclosure page.',
      },
      {
        questionEn: 'Which official sites verify Russian higher-education institutions?',
        answerEn:
          'Use the Russian Ministry’s Study in Russia portal (studyinrussia.ru), Rossotrudnichestvo’s education-in-russia.com portal, and the standardised statutory documents page on the university’s own .ru domain.',
      },
      {
        questionEn: 'Does Russian or CIS state accreditation automatically qualify me for Indian medical registration?',
        answerEn:
          'No. Indian medical registration additionally requires prior NEET-UG qualification, full compliance with NMC FMGL course/internship conditions, passing FMGE/NExT via NBEMS, and an Indian internship. Verify current rules on nmc.org.in and natboard.edu.in.',
      },
    ],
  },

  'how-to-study-in-kazakhstan': {
    descriptionEn:
      'Studying in Kazakhstan as an international applicant — Bologna bachelor’s/master’s/PhD cycles, Nazarbayev University and national universities in Astana and Almaty, C9 study visas, and gov.kz verification.',
    sections: [
      {
        headingEn: 'Kazakhstan’s Bologna-aligned university system in Astana and Almaty',
        bodyEn:
          'Kazakhstan was the first Central Asian state to align its higher-education architecture with the European Higher Education Area (Bologna Process), organising degrees into credit-based bachelor’s, master’s, and PhD cycles under the Ministry of Science and Higher Education (gov.kz). Major academic centres sit in Astana and Almaty, spanning autonomous research institutions such as Nazarbayev University alongside national multi-faculty and medical universities.\n\nInternational candidates apply directly to each Kazakhstani university’s admissions office rather than sitting the domestic Unified National Testing (UNT) route used for state-grant domestic school-leavers, unless applying under a specific domestic/compatriot category. Verify exact admission tracks on each university’s official website.',
      },
      {
        headingEn: 'Kazakh, Russian, and English-medium degree delivery',
        bodyEn:
          'Degree teaching across Kazakhstan runs in Kazakh, Russian, and English. Autonomous institutions such as Nazarbayev University (nu.edu.kz) conduct degree instruction entirely in English with international admissions committees, whereas national universities in Almaty and Astana offer designated English-taught tracks alongside Kazakh- and Russian-medium faculties.\n\nEnglish-taught programmes ordinarily require an official IELTS Academic or TOEFL iBT score report (plus SAT/ACT or GRE where specified by schools such as Nazarbayev University). Check exact score validity and minimum bands on the target faculty’s official admissions page.',
        bullets: [
          'Full English-medium autonomous research model at Nazarbayev University (Astana)',
          'Trilingual (Kazakh, Russian, English) faculties at national and specialist universities',
          'Official IELTS Academic or TOEFL iBT thresholds published per school and cycle',
        ],
      },
      {
        headingEn: 'Direct university application and credential nostrification',
        bodyEn:
          'Foreign applicants submit online applications through each Kazakhstani university’s admissions portal with secondary-school or bachelor’s transcripts, passport identification, certified Russian/Kazakh translations, and apostille or consular legalisation as required.\n\nAdmitted foreign qualifications may undergo Kazakhstan’s official academic recognition (nostrification) procedure under Ministry rules during the first semester or prior to enrolment. Confirm document legalisation, interview dates, and application windows directly on the university’s official site.',
        bullets: [
          'Check school-specific application deadlines on nu.edu.kz or your chosen national university',
          'Prepare apostilled or consular-legalised diplomas with notarised translations',
          'Complete online portal submission and any subject test or interview',
          'Confirm Kazakhstan’s foreign-credential recognition steps with the international office',
        ],
      },
      {
        headingEn: 'Kazakhstan C9 study visa and migration notification rules',
        bodyEn:
          'International students entering Kazakhstan for degree study generally obtain a study-category visa (commonly C9) supported by an official visa invitation registered by the admitting Kazakhstani university. Upon arrival in Astana, Almaty, or regional campus cities, host institutions must notify migration authorities within the statutory window.\n\nThis is general information, not immigration advice. Visa rules, visa-free vs study-visa entry distinctions, and migration deadlines change frequently — verify the current procedure on gov.kz and with your admitting university before booking travel.',
      },
      {
        headingEn: 'Tenge tuition contracts, merit fellowships, and medical-study checks',
        bodyEn:
          'Kazakhstani universities publish annual contract tuition (typically denominated in Kazakhstani tenge, KZT, or stated on international fee schedules) alongside institutional merit scholarships such as Nazarbayev University’s Abay Kunanbayev / merit awards and intergovernmental grants.\n\nNever pay intermediaries claiming "guaranteed scholarships." Applicants considering General Medicine in Kazakhstan with plans to practise in their home country (for example under India’s NMC NEET-UG and FMGL framework) must independently verify home-regulator compliance on official government websites before enrolling.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which universities in Kazakhstan teach degrees in English?',
        answerEn:
          'Nazarbayev University in Astana teaches all degree programmes in English, and national universities such as Al-Farabi KazNU, AlmaU, and medical universities in Almaty and Astana run designated English-medium tracks. Confirm language and IELTS/TOEFL minimums on each university’s official admissions page.',
      },
      {
        questionEn: 'Do international students sit Kazakhstan’s UNT exam?',
        answerEn:
          'Most foreign citizens applying on contract or international-track routes apply directly through each university’s international admissions portal (with interviews or international tests like IELTS/SAT where required) rather than sitting domestic UNT. Verify your category on the official university website.',
      },
      {
        questionEn: 'What visa category applies to degree study in Kazakhstan?',
        answerEn:
          'Full-time foreign students normally study on a Kazakhstan study visa (such as category C9) backed by an invitation from the admitting university, followed by post-arrival migration notification. Verify current immigration rules on gov.kz before travelling.',
      },
      {
        questionEn: 'Where can I check official tuition and scholarships in Kazakhstan?',
        answerEn:
          'Consult each institution’s official website (for example nu.edu.kz/admissions) and gov.kz education pages; tuition and grant terms change each academic year.',
      },
    ],
  },

  'how-to-get-admission-in-lomonosov-moscow-state-university': {
    descriptionEn:
      'Applying to Lomonosov Moscow State University (MSU) on Sparrow Hills — faculty-specific entrance exams, the IRLC Russian preparatory year, document legalisation, and msu.ru/en/admissions verification.',
    sections: [
      {
        headingEn: 'MSU’s autonomous faculty structure in Moscow',
        bodyEn:
          'Lomonosov Moscow State University (MGU / MSU), centred on Sparrow Hills in Moscow, operates under a special federal charter as Russia’s flagship classical research university across more than 40 faculties — including Mechanics and Mathematics, Computational Mathematics and Cybernetics, Physics, Chemistry, Biology, Fundamental Medicine, Economics, Law, and Philology.\n\nUnlike institutions that rely solely on a generic portfolio check, MSU faculties administer their own subject entrance examinations (dopolnitelnye vstupitelnye ispytaniya / international entrance interviews). Always consult msu.ru/en/admissions/ and the specific faculty’s international office for current cycle rules.',
      },
      {
        headingEn: 'Russian-taught faculties, English master’s tracks, and IRLC preparation',
        bodyEn:
          'Undergraduate (four-year bachelor’s and six-year specialist) teaching at MSU is predominantly delivered in Russian, whereas select faculties offer English-medium master’s tracks. Applicants who do not yet speak academic Russian enrol first at MSU’s Institute of Russian Language and Culture (IRLC), which runs a one-year pre-university foundation track pairing intensive Russian with faculty-aligned mathematics, sciences, or humanities.\n\nConfirm on msu.ru whether your target programme runs in Russian or English and check the exact TORFL or English-proficiency certificate required.',
      },
      {
        headingEn: 'MSU international application and entrance-examination sequence',
        bodyEn:
          'International candidates apply either on a tuition-contract basis directly to MSU’s Central Admissions Committee / target faculty or through the Russian Government scholarship quota coordinated on education-in-russia.com and studyinrussia.ru.\n\nDirect contract applicants register online during MSU’s published window, submit Preliminary Credential Recognition documents, sit the faculty’s online or in-person entrance exam in the required subjects, and sign an educational contract upon passing.',
        bullets: [
          'Choose your exact MSU faculty and degree cycle (Bachelor, Specialist, Master, or PhD)',
          'Verify required entrance-exam subjects and syllabus on msu.ru/en/admissions/',
          'Prepare apostilled or consular-legalised diplomas with notarised Russian translations',
          'Submit files via MSU’s online international portal within the faculty deadline',
          'Complete the MSU faculty subject examination or interview',
        ],
      },
      {
        headingEn: 'Academic recognition, notarised Russian translations, and study visas',
        bodyEn:
          'MSU’s international credential office evaluates whether your foreign secondary certificate or bachelor’s degree is equivalent for entry under Russian federal education law and international treaties; countries outside mutual-recognition treaties require apostille or consular legalisation plus notarised translation into Russian of both the diploma and transcript.\n\nOnce admitted, MSU prepares a Russian Ministry of Internal Affairs study-visa invitation. This is general information, not immigration advice — visa rules and migration-card registration steps change frequently, so verify current procedures on official Russian government sources and msu.ru before travelling.',
      },
      {
        headingEn: 'Rouble contract tuition vs Russian Government quota scholarships',
        bodyEn:
          'MSU publishes annual contract tuition in Russian roubles separately for each faculty and degree level on msu.ru, while full-tuition Russian Government quota places are allocated solely through the official Rossotrudnichestvo / Ministry selection process.\n\nNever pay an agent claiming a "guaranteed MSU seat" — admission depends strictly on MSU’s official entrance assessments or government quota selection. Verify current-year rouble fees and dormitory availability directly on msu.ru.',
      },
    ],
    faqs: [
      {
        questionEn: 'Are undergraduate degrees at Lomonosov Moscow State University taught in English?',
        answerEn:
          'Nearly all MSU bachelor’s and specialist degrees are taught in Russian, while select faculties offer English-taught master’s programmes. Verify the exact language of instruction for your chosen faculty on msu.ru/en/admissions/.',
      },
      {
        questionEn: 'How does MSU’s Russian preparatory year work?',
        answerEn:
          'MSU’s Institute of Russian Language and Culture (IRLC) offers a one-academic-year foundation course teaching Russian language alongside profile subjects (sciences, engineering, economics, or humanities) prior to sitting faculty entrance exams.',
      },
      {
        questionEn: 'Does MSU require entrance exams for international contract applicants?',
        answerEn:
          'Yes — MSU faculties set subject entrance examinations or academic interviews tailored to the chosen discipline, alongside foreign-credential recognition and notarised Russian translations. Confirm current exam dates on msu.ru.',
      },
      {
        questionEn: 'How can international students apply for a scholarship to MSU?',
        answerEn:
          'Eligible international applicants can apply through the official Russian Government quota (studyinrussia.ru / education-in-russia.com) or enrol on a rouble tuition contract directly with MSU. No third party can guarantee admission or quota selection.',
      },
    ],
  },

  'kyrgyzstan-and-uzbekistan-student-visa-guide': {
    descriptionEn:
      'Comparing official student-visa and post-arrival registration procedures for the Kyrgyz Republic (mfa.gov.kg e-Visa) and the Republic of Uzbekistan (gov.uz/en/mfa) after university admission.',
    sections: [
      {
        headingEn: 'Separate sovereign visa regimes anchored by university invitations',
        bodyEn:
          'Although the Kyrgyz Republic and the Republic of Uzbekistan are neighbouring Central Asian states, each enforces an entirely separate immigration code, fee schedule, and electronic portal — a visa for Bishkek grants zero entry rights to Tashkent or Samarkand, and vice versa. What both systems share is sequence: a student visa begins only after an accredited university issues an official admission confirmation and registers visa support with its national authorities.\n\nThis guide provides general factual information only, not immigration or legal advice. Rules change frequently — verify every current requirement on mfa.gov.kg (Kyrgyzstan) and gov.uz/en/mfa (Uzbekistan) before acting.',
      },
      {
        headingEn: 'Step 1 — University admission and ministry-registered visa support',
        bodyEn:
          'In the Kyrgyz Republic, your admitting institution in Bishkek, Osh, or Kant submits student details to generate reference approval used on the official Kyrgyz electronic visa system (evisa.e-gov.kg / mfa.gov.kg) or at a Kyrgyz embassy. In Uzbekistan, the admitting university requests study-visa clearance through Uzbekistan’s Ministry of Foreign Affairs channels (gov.uz/en/mfa) so the student can obtain an entry/study visa.\n\nNever travel on a short-stay tourist visa expecting to convert it into long-term student status unless the official ministry portal explicitly permits conversion for your nationality.',
        bullets: [
          'Obtain an official admission contract from a state-licensed university in Kyrgyzstan or Uzbekistan',
          'Wait for the university’s international office to issue ministry-cleared visa support / reference code',
          'Lodge the study visa through mfa.gov.kg channels (Kyrgyzstan) or gov.uz/en/mfa diplomatic channels (Uzbekistan)',
        ],
      },
      {
        headingEn: 'Core consular and e-visa documentation to prepare',
        bodyEn:
          'While exact form fields differ between Kyrgyz e-Visa applications and Uzbek consular filings, international students generally prepare a passport with sufficient validity beyond the initial visa period, the university’s official invitation/telex reference, high-resolution biometric photographs, fee payment confirmation, and any health or HIV-clearance certificates mandated for multi-month stays.\n\nAlways download the current document checklist directly from mfa.gov.kg or gov.uz/en/mfa and cross-check it with your university’s international student office.',
        bullets: [
          'Passport meeting minimum validity and blank-page rules set by the respective MFA',
          'Official university admission contract and ministry visa-support reference number',
          'Biometric passport photo and official government visa fee payment',
          'Medical/health certificates where required by national student-residence rules',
        ],
      },
      {
        headingEn: 'Post-arrival address registration in Bishkek vs Tashkent/Samarkand',
        bodyEn:
          'Entering the country is only half the compliance process: both Kyrgyzstan and Uzbekistan enforce strict post-arrival temporary address registration deadlines measured in working days from border entry. Normally your university’s visa/passport desk collects your passport and migration record immediately upon arrival to register your dormitory or lease address and extend your multi-entry study visa for the academic year.\n\nReport to your university’s international office immediately after landing so statutory registration deadlines are never missed.',
      },
      {
        headingEn: 'Independent official verification and anti-fraud safeguards',
        bodyEn:
          'Visa fees, nationality eligibility lists, e-visa processing windows, and overstay penalties are revised periodically by the Kyrgyz and Uzbek governments. Rely strictly on mfa.gov.kg, gov.uz/en/mfa, and your university’s official domain — no recruitment agent can guarantee visa issuance or bypass migration registration.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does one student visa cover both Kyrgyzstan and Uzbekistan?',
        answerEn:
          'No. Kyrgyzstan and Uzbekistan are independent countries with completely separate visa systems. You must apply under mfa.gov.kg rules for Kyrgyzstan or gov.uz/en/mfa rules for Uzbekistan.',
      },
      {
        questionEn: 'Can I apply for a Kyrgyz or Uzbek student visa before getting a university offer?',
        answerEn:
          'No — in both countries, student-visa clearance is initiated by the admitting university after you accept an official place. Confirm the exact invitation timeline with your university’s international office.',
      },
      {
        questionEn: 'What happens immediately after I arrive at my campus?',
        answerEn:
          'Both countries require foreign students to complete local temporary address/migration registration within a strict number of days after arrival, coordinated through the university’s visa department. Verify current deadlines on official government portals before flying.',
      },
      {
        questionEn: 'Can an education agent guarantee a Kyrgyz or Uzbek visa?',
        answerEn:
          'No. Visa issuance rests solely with the respective Ministry of Foreign Affairs and border authorities; never pay extra for a "guaranteed visa" promise.',
      },
    ],
  },

  'mbbs-in-kazakhstan-for-indian-students': {
    descriptionEn:
      'Studying General Medicine (MD) in Kazakhstan for Indian applicants — Kazakh medical universities in Almaty, Astana and Semey, mandatory NTA NEET-UG, NMC FMGL duration/clerkship checks, and NBEMS FMGE/NExT.',
    sections: [
      {
        headingEn: 'Prior NTA NEET-UG qualification is compulsory before Astana or Almaty admission',
        bodyEn:
          'Indian citizens and OCI candidates planning to enrol in a General Medicine programme in Kazakhstan and retain eligibility for Indian medical registration must qualify in NEET-UG (neet.nta.nic.in) prior to admission. Under National Medical Commission rules, a valid qualifying NEET-UG scorecard functions as the mandatory eligibility requirement for primary medical study abroad.\n\nNEET-UG cut-off percentiles and validity rules are set by NTA and NMC. Rules change frequently — confirm the current cycle’s official requirement on neet.nta.nic.in and nmc.org.in before signing any Kazakh university contract.',
      },
      {
        headingEn: 'Checking Kazakh MD curricula against NMC FMGL 2021 requirements',
        bodyEn:
          'Kazakhstani medical universities award an MD / General Medicine qualification structured under Kazakhstan’s Ministry of Science and Higher Education and Ministry of Healthcare standards. Before applying, Indian students must verify how the specific university’s programme maps onto India’s NMC Foreign Medical Graduate Licentiate (FMGL) regulations (nmc.org.in) — including at least 54 months of academic study plus a 12-month internship/clerkship in the same foreign institution, full English-medium instruction, and eligibility to be licensed to practise in Kazakhstan.\n\nRead NMC’s current advisories for Kazakhstan directly on nmc.org.in and request written confirmation of course duration, clerkship structure, and local registration rules from the university.',
      },
      {
        headingEn: 'Public and national medical universities in Kazakhstan',
        bodyEn:
          'Established medical faculties in Kazakhstan include Asfendiyarov Kazakh National Medical University (Almaty), Astana Medical University, Semey Medical University, and the medical faculty of Al-Farabi Kazakh National University. Applications are submitted directly to each university’s international admissions office with Class 12 Physics, Chemistry, Biology, and English transcripts, your NEET-UG scorecard, and passport copies.\n\nWhile classroom lectures on international tracks run in English, bedside hospital rotations involve Russian- and Kazakh-speaking patients, so medical curricula include compulsory Russian/Kazakh clinical communication modules. Confirm annual KZT/USD tuition schedules and hospital affiliations directly on each university’s official website.',
        bullets: [
          'Verify valid NEET-UG qualification before submitting any application',
          'Audit total months of study + same-institution clinical internship against nmc.org.in',
          'Apply directly to official Kazakh medical university domains with PCB transcripts and passport',
          'Expect Russian/Kazakh language modules for clinical patient history-taking during hospital rotations',
        ],
      },
      {
        headingEn: 'Kazakhstan C9 study visa and post-arrival migration compliance',
        bodyEn:
          'Following admission and contract signing, the Kazakhstani university registers an official invitation enabling the student to obtain a Kazakhstan study visa (category C9) and completes local migration notification after arrival in Almaty, Astana, or Semey.\n\nThis is general factual information, not immigration advice. Visa rules, medical check-ups, and migration deadlines change frequently — verify current requirements on official Government of Kazakhstan portals and with your university’s international office before travelling.',
      },
      {
        headingEn: 'Returning to India: NBEMS FMGE / NExT and Indian teaching-hospital internship',
        bodyEn:
          'Completing an MD in Kazakhstan does not grant automatic registration in India. Returning graduates must clear India’s statutory screening/licentiate exam — currently FMGE conducted by NBEMS (natboard.edu.in), transitioning to NExT per NMC notifications — and complete an additional 12-month supervised internship in India before State Medical Council registration.\n\nNo recruiter or university can guarantee FMGE/NExT results or NMC registration; verify all current rules on nmc.org.in and natboard.edu.in.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is NEET-UG compulsory for Indian students joining a Kazakh medical university?',
        answerEn:
          'Yes — qualifying in NTA’s NEET-UG before admission is mandatory if you intend to sit India’s screening exam and register to practise medicine in India. Confirm current validity rules on neet.nta.nic.in and nmc.org.in.',
      },
      {
        questionEn: 'How long are General Medicine programmes in Kazakhstan, and why check NMC rules?',
        answerEn:
          'Programmes vary between 5-year and 6-year structures depending on the Kazakh curriculum generation and separate internship year. Because NMC’s FMGL regulations mandate at least 54 months of study plus a 12-month clerkship at the same institution and host-country practice eligibility, verify exact alignment with nmc.org.in before enrolling.',
      },
      {
        questionEn: 'Will I need Russian or Kazakh during clinical rotations?',
        answerEn:
          'Yes — even on English-taught tracks, universities teach Russian/Kazakh communication so students can interview patients in Almaty, Astana, or Semey hospitals.',
      },
      {
        questionEn: 'What exam is required to practise in India after graduating from Kazakhstan?',
        answerEn:
          'Graduates must clear FMGE (administered by NBEMS at natboard.edu.in, transitioning to NExT under NMC) and complete a compulsory Indian internship before State Medical Council registration.',
      },
    ],
  },

  'mbbs-in-kyrgyzstan-for-indian-students': {
    descriptionEn:
      'General Medicine (MD) in Bishkek and Kyrgyzstan for Indian students — 5-year vs 6-year curriculum checks under NMC FMGL regulations, mandatory NEET-UG, Kyrgyz e-Visa steps, and NBEMS FMGE/NExT.',
    sections: [
      {
        headingEn: 'Mandatory NEET-UG qualification before applying to Bishkek or Osh medical schools',
        bodyEn:
          'Indian citizens and OCI applicants intending to study General Medicine in the Kyrgyz Republic must hold a qualifying NTA NEET-UG result (neet.nta.nic.in) before enrolling if they wish to remain eligible for Indian medical licensing. Enrolling abroad without a valid NEET-UG qualification bars later registration under National Medical Commission rules.\n\nConfirm current-year NEET-UG qualifying scores and validity rules directly on neet.nta.nic.in and nmc.org.in before paying any seat booking or admission fee.',
      },
      {
        headingEn: 'Critical duration check: 5-year vs 6-year Kyrgyz MD tracks under NMC FMGL',
        bodyEn:
          'Several medical institutions in Kyrgyzstan — such as the International Higher School of Medicine (IHSM) in Bishkek and state medical faculties — have historically offered five-year English-medium MD tracks alongside six-year or separate-internship structures. Under India’s NMC Foreign Medical Graduate Licentiate (FMGL) Regulations 2021 (nmc.org.in), foreign medical courses must provide a minimum of 54 months of academic training PLUS a 12-month internship/clerkship in the same foreign medical institution, taught in English, and confer eligibility to practise in that country.\n\nBecause a standalone 5-year diploma without a qualifying 12-month same-institution clerkship and Kyrgyz practice eligibility can fail NMC scrutiny, verify the exact curriculum and NMC’s published advisories on nmc.org.in in writing before committing.',
      },
      {
        headingEn: 'Direct university admission and clinical language preparation in Kyrgyzstan',
        bodyEn:
          'Applicants apply directly to licensed Kyrgyz medical institutions by submitting Class 10 and Class 12 mark sheets (with Physics, Chemistry, Biology, and English meeting institutional thresholds), a valid NEET-UG scorecard, and passport copies, followed by any institutional chemistry/biology entrance test.\n\nEnglish-track classrooms are paired with Russian/Kyrgyz language classes so students can communicate with patients in Bishkek or regional clinical hospitals. Check published annual USD/KGS tuition and separate hostel/mess charges directly on the official university website rather than relying on agent package quotes.',
        bullets: [
          'Confirm prior NEET-UG qualification on neet.nta.nic.in',
          'Verify 54-month academic + 12-month same-institution clerkship compliance against nmc.org.in',
          'Check published Year 1–5/6 tuition and hostel tables directly on the official .kg website',
          'Never rely on verbal consultancy assurances about NMC recognition',
        ],
      },
      {
        headingEn: 'Kyrgyz student e-Visa and post-arrival address registration',
        bodyEn:
          'Once admitted, the Kyrgyz medical school arranges official visa support so the student can obtain a Kyrgyz Republic study visa via official Ministry of Foreign Affairs channels and completes mandatory post-arrival address registration in Bishkek or the campus province.\n\nThis is general information, not immigration advice. Kyrgyz visa categories, fees, and registration timelines change frequently — verify current rules on official Kyrgyz government portals and with your admitting institution before departure.',
      },
      {
        headingEn: 'NBEMS FMGE / NExT screening and State Medical Council registration in India',
        bodyEn:
          'To practise medicine in India after completing a compliant Kyrgyz medical qualification and local clerkship, graduates must pass the statutory screening exam — FMGE conducted by NBEMS (natboard.edu.in), transitioning to NExT as notified by NMC — and complete a further 12-month supervised internship in India.\n\nReview historical institution-wise FMGE performance reports published by NBEMS/NMC and confirm all current licensing rules on natboard.edu.in and nmc.org.in.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why must Indian students scrutinise 5-year vs 6-year MD duration in Kyrgyzstan?',
        answerEn:
          'NMC’s FMGL Regulations 2021 require at least 54 months of medical study plus a mandatory 12-month clerkship/internship at the same foreign institution, alongside host-country registration eligibility. Always verify how a Kyrgyz programme satisfies every FMGL clause on nmc.org.in before enrolling.',
      },
      {
        questionEn: 'Is NEET-UG required before joining IHSM or another Kyrgyz medical school?',
        answerEn:
          'Yes — both NMC regulations for Indian citizens and published Kyrgyz medical admission pages require a qualifying NEET-UG certificate for Indian applicants. Confirm current rules on neet.nta.nic.in.',
      },
      {
        questionEn: 'What title does the medical degree carry in Kyrgyzstan?',
        answerEn:
          'Kyrgyz universities award a General Medicine (MD Physician) qualification rather than a degree named MBBS. Verify exact state accreditation and clinical hospital sites on the university’s official .kg website.',
      },
      {
        questionEn: 'Does graduating in Bishkek guarantee an Indian medical licence?',
        answerEn:
          'No. Returning graduates must satisfy all NMC FMGL conditions, clear NBEMS’s FMGE/NExT exam (natboard.edu.in), and complete a mandatory Indian internship before State Medical Council registration.',
      },
    ],
  },

  'mbbs-in-armenia-for-indian-students': {
    descriptionEn:
      'Studying 6-year General Medicine (MD Physician) in Yerevan, Armenia for Indian students — Yerevan State Medical University, mandatory NEET-UG, NMC FMGL compliance, Armenian residence cards, and FMGE/NExT.',
    sections: [
      {
        headingEn: 'Qualifying in NTA NEET-UG before Yerevan medical admission',
        bodyEn:
          'Indian citizens and OCIs applying to study medicine in the Republic of Armenia must hold a valid qualifying NEET-UG scorecard from the National Testing Agency (neet.nta.nic.in) prior to taking admission. Under National Medical Commission regulations, NEET-UG serves as the mandatory pre-departure eligibility requirement for later Indian medical registration.\n\nVerify current NEET-UG score thresholds and three-year validity rules on neet.nta.nic.in and nmc.org.in before submitting applications to any Armenian institution.',
      },
      {
        headingEn: 'Auditing Armenian 6-year MD programmes against NMC FMGL standards',
        bodyEn:
          'Medical faculties in Armenia — led by the public Yerevan State Medical University after Mkhitar Heratsi (YSMU) alongside accredited private institutions in Yerevan — typically deliver a six-year integrated General Medicine (MD Physician) programme. Before enrolling, Indian applicants must verify that the institution’s curriculum, clinical clerkship/internship structure, English-medium delivery, and right to practise/register in Armenia satisfy every requirement of NMC’s Foreign Medical Graduate Licentiate (FMGL) regulations (nmc.org.in).\n\nConfirm host-country licensing rules and NMC advisories directly on nmc.org.in and the university’s official .am domain rather than through recruitment intermediaries.',
      },
      {
        headingEn: 'Applying to Yerevan medical faculties and hospital clinical training',
        bodyEn:
          'Direct applications to Armenian medical schools generally require Class 12 transcripts in Physics, Chemistry, Biology, and English, apostilled birth and school certificates, a valid passport, your NEET-UG scorecard, and passing the university’s science entrance test or interview.\n\nEven when pre-clinical and clinical lectures are taught in English, hospital ward rotations in Yerevan require Armenian language study so students can take patient histories. Check official AMD/USD annual tuition schedules directly on the university’s official website.',
        bullets: [
          'Hold a valid qualifying NEET-UG scorecard prior to admission',
          'Confirm Armenian state accreditation and NMC FMGL clerkship/licensing alignment on nmc.org.in',
          'Submit apostilled PCB transcripts, passport, and NEET-UG directly via the official .am admissions portal',
          'Prepare for compulsory Armenian language modules supporting clinical rotations in Yerevan hospitals',
        ],
      },
      {
        headingEn: 'Armenian entry visa and temporary student residence card',
        bodyEn:
          'Admitted international students enter Armenia under official Ministry of Foreign Affairs entry/e-visa rules supported by the university’s confirmation and subsequently apply in Yerevan for an Armenian temporary residence card (student status) covering the academic year, including mandatory local medical screening.\n\nThis is general factual information, not immigration advice. Armenian visa and residence-card rules change frequently — verify current procedures on official Republic of Armenia government portals and with your university’s international office before travelling.',
      },
      {
        headingEn: 'Returning to India: NBEMS FMGE / NExT and Indian internship',
        bodyEn:
          'An Armenian MD qualification does not automatically authorise medical practice in India. Graduates must pass the statutory screening test — FMGE conducted by NBEMS (natboard.edu.in), transitioning to NExT per NMC notifications — and complete a compulsory 12-month internship in India before State Medical Council registration.\n\nCheck NBEMS’s published institution-wise FMGE pass statistics and confirm all current rules on natboard.edu.in and nmc.org.in.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is NEET-UG mandatory before joining Yerevan State Medical University or other Armenian colleges?',
        answerEn:
          'Yes — qualifying in NTA NEET-UG prior to admission is compulsory for Indian students who plan to sit FMGE/NExT and practise medicine in India. Confirm current rules on neet.nta.nic.in and nmc.org.in.',
      },
      {
        questionEn: 'How is the General Medicine degree structured in Armenia?',
        answerEn:
          'Accredited Armenian medical schools such as YSMU generally run a six-year integrated General Medicine (MD Physician) curriculum in Yerevan, combining pre-clinical sciences with teaching-hospital rotations and Armenian language study for patient interaction.',
      },
      {
        questionEn: 'Does an Armenian MD automatically satisfy NMC’s FMGL regulations?',
        answerEn:
          'No country is automatically exempt: you must verify that the specific Armenian university’s course length, 12-month same-institution clerkship, and Armenian practice/licensing rules meet NMC’s current FMGL regulations on nmc.org.in before enrolling.',
      },
      {
        questionEn: 'What steps follow graduation in Yerevan to register as a doctor in India?',
        answerEn:
          'You must pass the NBEMS screening exam (FMGE / NExT at natboard.edu.in), complete a 12-month supervised internship in India, and register with a State Medical Council.',
      },
    ],
  },

  'how-to-study-in-kyrgyzstan': {
    descriptionEn:
      'Studying in the Kyrgyz Republic — Bishkek liberal-arts, bilateral, and state universities (AUCA, Manas, KNU, IHSM), Kyrgyz/Russian/English tracks, e-Visa registration, and official verification.',
    sections: [
      {
        headingEn: 'Bishkek’s mix of bilateral, liberal-arts, and state universities',
        bodyEn:
          'Higher education in the Kyrgyz Republic is concentrated in Bishkek and Osh under the Ministry of Education and Science, featuring an unusual institutional mix: US-accredited liberal-arts campuses such as the American University of Central Asia (AUCA, auca.kg), intergovernmental bilateral institutions such as Kyrgyz-Turkish Manas University, classical state universities (Kyrgyz National University), and specialist medical schools.\n\nInternational applicants apply directly to each institution rather than sitting Kyrgyzstan’s domestic ORT school-leaver test (unless seeking specific domestic budget seats). Check programme accreditation, calendar dates, and entry rules on each university’s official website.',
      },
      {
        headingEn: 'English-medium liberal arts vs Kyrgyz, Russian, and Turkish tracks',
        bodyEn:
          'Teaching languages across Bishkek reflect each institution’s charter: AUCA conducts undergraduate and master’s teaching in English; Kyrgyz-Turkish Manas University teaches primarily in Kyrgyz and Turkish with compulsory preparatory language study; and Kyrgyz state universities teach predominantly in Russian and Kyrgyz alongside selected English-medium medical tracks.\n\nFor English-taught admission, universities such as AUCA publish explicit TOEFL iBT, IELTS Academic, or institutional admission-exam requirements on auca.kg/en/admissions/. Verify exact score thresholds on the official admissions page.',
        bullets: [
          'Primary English-medium instruction at American University of Central Asia (Bishkek)',
          'Russian- and Kyrgyz-medium faculties across state universities (plus Turkish at Manas)',
          'TOEFL/IELTS or institutional entrance tests required according to each campus charter',
        ],
      },
      {
        headingEn: 'Direct institutional applications and transcript legalisation',
        bodyEn:
          'Prospective students submit applications directly through the target university’s portal — for example AUCA’s online application covering essays, secondary transcripts, English scores, and mathematics/admissions testing — or through a state university’s international department.\n\nForeign secondary certificates and bachelor’s diplomas generally require apostille or consular legalisation plus certified Russian/Kyrgyz translation for Ministry registration. Confirm the exact document checklist on the official university site before paying any application fee.',
        bullets: [
          'Review faculty-specific deadlines and entrance tests on the official .kg domain',
          'Prepare apostilled or consular-legalised transcripts with notarised translations',
          'Submit directly via the university’s international admissions portal',
          'Complete any mathematics, science, or language placement exam set by the school',
        ],
      },
      {
        headingEn: 'Kyrgyz study e-Visa and Bishkek address registration',
        bodyEn:
          'Admitted foreign nationals obtain study-visa support through their Kyrgyz university to apply via the Kyrgyz Republic’s official electronic visa / consular channels, followed by mandatory local address registration within days of arriving in Bishkek or Osh.\n\nThis is general factual information, not immigration advice. Visa rules and registration windows change frequently — verify current requirements on official Kyrgyz government portals before travelling.',
      },
      {
        headingEn: 'Tuition schedules, AUCA financial aid, and NMC cautions for medicine',
        bodyEn:
          'Tuition and merit aid vary sharply across Kyrgyzstan: bilateral public institutions may charge zero tuition under treaty quotas while private/autonomous campuses publish annual USD or KGS schedules alongside institutional financial aid (such as AUCA merit/need awards).\n\nApplicants evaluating General Medicine in Kyrgyzstan with plans to practise in India must first qualify in NEET-UG (neet.nta.nic.in) and verify whether 5-year vs 6-year Kyrgyz MD tracks satisfy every clause of India’s NMC FMGL regulations (nmc.org.in), as no agent can guarantee medical licensing.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which universities in Kyrgyzstan teach primarily in English?',
        answerEn:
          'The American University of Central Asia (AUCA) in Bishkek teaches primarily in English, and specialist medical schools run English-medium tracks, whereas Kyrgyz state and bilateral universities mainly teach in Russian, Kyrgyz, or Turkish. Confirm per programme on the official .kg website.',
      },
      {
        questionEn: 'Do international students take Kyrgyzstan’s ORT exam?',
        answerEn:
          'International applicants normally apply directly through each university’s international admissions channel (using TOEFL/IELTS, SAT, or institutional tests) rather than sitting domestic ORT, unless competing for specific Kyrgyz state-funded categories. Verify on the official admissions page.',
      },
      {
        questionEn: 'What must Indian medical applicants check before enrolling in Kyrgyzstan?',
        answerEn:
          'Prior NTA NEET-UG qualification is mandatory, and you must verify directly on nmc.org.in that the programme’s academic duration, 12-month same-institution clerkship, and Kyrgyz practice eligibility meet NMC FMGL regulations.',
      },
      {
        questionEn: 'How is the Kyrgyz student visa arranged?',
        answerEn:
          'Your admitting Kyrgyz university initiates official visa support after admission, followed by mandatory local address registration upon arrival. Verify current rules on official Kyrgyz government sources before travelling.',
      },
    ],
  },

  'how-to-study-in-uzbekistan': {
    descriptionEn:
      'Studying in Uzbekistan — Tashkent’s international branch campuses (WIUT, Inha, Turin Polytechnic, Webster) vs national and Samarkand state universities, Uzbek/Russian/English tracks, and gov.uz visa checks.',
    sections: [
      {
        headingEn: 'Tashkent’s international university branches and national universities',
        bodyEn:
          'Uzbekistan’s higher-education system — coordinated by the Ministry of Higher Education, Science and Innovation (gov.uz) — combines classical public institutions such as the National University of Uzbekistan and Samarkand State Medical University with a distinctive cluster of presidentially chartered international university campuses in Tashkent, including Westminster International University in Tashkent (WIUT), Inha University in Tashkent, Turin Polytechnic University in Tashkent, and Webster University Tashkent.\n\nEach international campus awards or co-validates degrees under its home partner’s academic standards while operating under Uzbek licensing, so applicants apply directly to the individual institution’s portal.',
      },
      {
        headingEn: 'English-taught Tashkent campuses vs Uzbek and Russian state faculties',
        bodyEn:
          'Language of instruction in Uzbekistan follows institutional type: Tashkent’s international partner universities (WIUT, Inha, Turin Polytechnic, Webster) teach bachelor’s and master’s degrees entirely in English, requiring official IELTS Academic or TOEFL iBT scores alongside mathematics or subject entrance tests.\n\nPublic state universities teach primarily in Uzbek (Latin/Cyrillic) and Russian, with designated English-medium cohorts in fields such as medicine and economics, plus Russian/Uzbek preparatory foundation courses where needed. Confirm exact language and IELTS/math requirements on each university’s official website.',
        bullets: [
          'Full English-medium degrees at chartered international campuses in Tashkent (WIUT, Inha, TTPU, Webster)',
          'Uzbek- and Russian-medium faculties across national and regional public universities',
          'IELTS Academic / TOEFL iBT plus institutional math/physics tests common for English-taught entry',
        ],
      },
      {
        headingEn: 'Direct online admission and entrance-exam windows',
        bodyEn:
          'International candidates apply directly through each Tashkent or Samarkand institution’s online admissions system — uploading secondary-school or bachelor’s transcripts, passport scans, certified translations, and English proficiency certificates, then sitting any campus-run mathematics, physics, or chemistry examination.\n\nCheck foreign-qualification equivalence rules and exact intake deadlines on the official university website and gov.uz education pages prior to applying.',
        bullets: [
          'Compare national state universities vs Tashkent international partner campuses for your major',
          'Check IELTS/TOEFL minimums and institutional entrance-test dates on the official campus domain',
          'Prepare translated and legalised/apostilled transcripts according to Uzbek rules',
          'Submit directly through the university’s official online portal before the round closes',
        ],
      },
      {
        headingEn: 'Uzbekistan study visa and temporary residence registration',
        bodyEn:
          'Once you sign an admission contract, the Uzbek university submits a visa-support request through Republic of Uzbekistan Ministry of Foreign Affairs channels (gov.uz) so you can obtain a student entry visa, followed by mandatory temporary address registration in Tashkent, Samarkand, or your campus city within the statutory arrival window.\n\nThis is general factual information, not immigration advice. Uzbek visa and registration rules change frequently — verify current steps on gov.uz before travelling.',
      },
      {
        headingEn: 'UZS/USD tuition schedules, merit waivers, and professional licensing checks',
        bodyEn:
          'Tuition across Uzbekistan varies between state-university contract rates (published in Uzbek soum or international schedules) and international partner-campus schedules in Tashkent, some of which offer entrance merit scholarships based on math/IELTS scores.\n\nPay fees only through official institutional bank channels, reject any third-party "guaranteed admission" claims, and if pursuing medicine (for example in Samarkand or Tashkent), verify your home medical regulator’s foreign-graduate rules on official government websites before enrolling.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why does Tashkent have so many English-taught international campuses?',
        answerEn:
          'Uzbekistan chartered official campuses with UK, Korean, Italian, and US partner universities — including WIUT, Inha, Turin Polytechnic, and Webster in Tashkent — which teach in English alongside Uzbek and Russian public universities.',
      },
      {
        questionEn: 'How do international applicants apply to universities in Uzbekistan?',
        answerEn:
          'You apply directly on each university’s official admissions portal, submitting transcripts, passport copies, and IELTS/TOEFL scores, and sitting any institutional mathematics or science exam required for that faculty.',
      },
      {
        questionEn: 'How are student visas and registration handled in Uzbekistan?',
        answerEn:
          'After admission, the Uzbek university arranges visa support through official MFA channels, and international students complete compulsory local address registration shortly after arrival. Verify current rules on gov.uz.',
      },
    ],
  },

  // ── Middle East (13 guides) ───────────────────────────────────────────────
  'studying-biology-and-life-sciences-in-the-gulf': {
    descriptionEn:
      'Undergraduate BSc Biology/Biotechnology and KAUST/GCC graduate bioscience degrees — arid-land, marine, and genomics laboratories, school prerequisites, and official course checks.',
    sections: [
      {
        headingEn: 'Bioscience, biotechnology, and marine-ecology degrees across the GCC',
        bodyEn:
          'Universities across the six Gulf Cooperation Council states offer biological-science degrees centred on cellular and molecular biology, biotechnology, genetics, microbiology, marine ecology, and biomedical laboratory sciences. Flagship public universities — such as Sultan Qaboos University in Oman (squ.edu.om) and UAE national institutions — run four-year credit-hour BSc degrees, while graduate-only institutions such as KAUST in Saudi Arabia (kaust.edu.sa) focus on MS and PhD bioscience and bioengineering.\n\nMost science colleges in the Gulf teach biosciences in English, though specific tracks at national universities use Arabic; confirm the teaching medium on each department’s official syllabus.',
      },
      {
        headingEn: 'Wet-lab training and Red Sea / Arabian Gulf field ecosystems',
        bodyEn:
          'Undergraduate biology curricula pair lecture modules with wet-lab practicals in aseptic microbiology, PCR and nucleic-acid extraction, protein assays, microscopy, and bioinformatics sequence analysis.\n\nRegional ecology and environmental-biology tracks take advantage of distinctive arid-zone and coastal habitats — coral-reef and mangrove systems along the Red Sea and Arabian Gulf, halophyte plant physiology, and dryland agronomy. Inspect each department’s official laboratory and field-station pages to verify available instrumentation.',
      },
      {
        headingEn: 'Graduate bioscience divisions and funded research routes',
        bodyEn:
          'At postgraduate level, King Abdullah University of Science and Technology (KAUST) organises life-science research within its Biological and Environmental Science and Engineering (BESE) division — spanning genomics, plant science, marine science, and bioengineering — alongside MSc and PhD programmes at public universities across Oman, the UAE, Qatar, Saudi Arabia, Bahrain, and Kuwait.\n\nResearch themes, supervisor availability, and core-lab access change each cycle; review faculty publications and current degree listings directly on official university websites.',
        bullets: [
          'Four-year BSc tracks in general biology, biotechnology, microbiology, and marine biology',
          'MS and PhD bioscience and bioengineering research (including KAUST BESE and public flagships)',
          'Specialised regional fieldwork in coral-reef, mangrove, and desert-plant ecosystems',
          'Verify active research groups and laboratory facilities on each university’s official site',
        ],
      },
      {
        headingEn: 'Secondary-school Biology/Chemistry prerequisites and English testing',
        bodyEn:
          'BSc life-sciences admissions typically require an accredited Grade 12 / secondary science certificate with strong Biology, Chemistry, and Mathematics results (plus Ministry high-school equivalency where applicable), alongside IELTS Academic or TOEFL iBT scores for English-taught entry and SAT/placement tests at certain campuses. Graduate bioscience entry requires a relevant BSc transcript, research statement, references, and English proof.\n\nExact grade minimums and accepted exams change annually — confirm current prerequisites on each university’s official admissions portal.',
      },
      {
        headingEn: 'Research, diagnostic, and environmental career directions',
        bodyEn:
          'Bioscience graduates enter clinical/diagnostic and quality-control laboratories, environmental and marine conservation agencies, agricultural biotech, pharmaceutical support roles, or postgraduate study (MS/PhD or graduate-entry health degrees, which carry separate licensure rules). We publish no salary estimates or placement claims, and any promise of guaranteed employment is a red flag.',
      },
      {
        headingEn: 'Official curriculum, equivalency, and student-visa checks',
        bodyEn:
          'Tuition schedules, scholarship rules, and intake deadlines are set individually by each Gulf university and revised every academic year. Confirm accreditation and programme details on official institutional domains and national education portals (such as u.ae for the UAE).\n\nFor international student entry permits and residence sponsorship, rules change frequently — verify current requirements on the destination country’s official government portal before acting. This is general factual guidance, not immigration or professional advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which biological specialisations are common at Gulf universities?',
        answerEn:
          'GCC science faculties commonly offer BSc degrees in biology, biotechnology, cellular/molecular biology, microbiology, and marine/environmental biology, with MS/PhD bioscience research at institutions such as KAUST and Sultan Qaboos University.',
      },
      {
        questionEn: 'Are undergraduate biology degrees in the Gulf taught in English?',
        answerEn:
          'Most science colleges at internationally oriented and flagship Gulf universities teach biology in English (requiring IELTS or TOEFL), though some national tracks use Arabic. Check the exact course page before applying.',
      },
      {
        questionEn: 'Which high-school subjects are required for BSc Biology or Biotechnology?',
        answerEn:
          'Universities normally require upper-secondary Biology and Chemistry alongside Mathematics, plus Grade 12 equivalency where mandated by the national education ministry. Verify exact grade thresholds on the official admissions site.',
      },
      {
        questionEn: 'Where can students pursue funded PhD bioscience research in the Gulf?',
        answerEn:
          'KAUST in Saudi Arabia runs English-medium MS and PhD programmes in its Biological and Environmental Science and Engineering division, and public flagships across the UAE, Qatar, and Oman also host graduate research. Check current terms on official sites.',
      },
    ],
  },

  'how-to-apply-to-universities-in-oman': {
    descriptionEn:
      'Applying to universities in the Sultanate of Oman — Sultan Qaboos University, UTAS, and MOHERI-supervised private universities, HEAC vs direct international portals, foundation years, and visa rules.',
    sections: [
      {
        headingEn: 'Sultan Qaboos University, UTAS, and Oman’s private partner colleges',
        bodyEn:
          'Higher education in the Sultanate of Oman is regulated by the Ministry of Higher Education, Research and Innovation (MOHERI, moheri.gov.om) and overseen for quality assurance by the Oman Authority for Academic Accreditation and Quality Assurance of Education. Alongside the public flagship Sultan Qaboos University (SQU, squ.edu.om) in Muscat and the multi-campus University of Technology and Applied Sciences (UTAS), Oman hosts private universities in Muscat, Sohar, and Salalah (such as Muscat University, Sohar University, Dhofar University, and the National University of Science and Technology) that often deliver degrees in academic affiliation with UK, US, or Australian partner institutions.\n\nUndergraduate engineering, computing, medicine, sciences, and commerce degrees are widely taught in English; confirm each programme’s language and partner award status on its official website.',
      },
      {
        headingEn: 'HEAC central placement for Omanis vs direct portals for international applicants',
        bodyEn:
          'Oman operates two distinct admission channels. Domestic Omani General Education Diploma holders apply centrally through MOHERI’s Higher Education Admission Centre (HEAC). Non-Omani resident and international applicants generally apply **directly** to each private university’s admissions office or through Sultan Qaboos University’s dedicated international undergraduate/postgraduate admission announcements.\n\nVerify your exact applicant category and open seats on moheri.gov.om and the individual university’s official website prior to applying.',
        bullets: [
          'HEAC central portal — coordinates Omani domestic General Education Diploma placements and internal scholarships',
          'Direct institutional portals — standard route for international and non-Omani resident applicants at private universities and SQU international intakes',
          'Check SQU and private university pages each semester for international seat quotas',
        ],
      },
      {
        headingEn: 'Secondary equivalency, transcripts, and attestation in Oman',
        bodyEn:
          'Direct university applications in Oman typically require certified secondary-school transcripts (12 years of schooling), passport copies, passport photos, and English-proficiency scores. Applicants holding non-Omani high-school certificates frequently must complete secondary-certificate equivalency through Oman’s Ministry of Education after home-country and consular attestation.\n\nRequest the exact current-intake document and equivalency checklist from your chosen Omani university’s admissions office before couriering originals.',
      },
      {
        headingEn: 'Oman’s General Foundation Programme (GFP) and IELTS/TOEFL entry',
        bodyEn:
          'A distinctive feature of Omani higher education is the national General Foundation Programme (GFP) standard: incoming undergraduates who do not yet meet direct-entry thresholds in English (via IELTS Academic or TOEFL iBT), mathematics, and computing complete one to three GFP semesters before starting credit-bearing major courses.\n\nCheck each university’s published IELTS/TOEFL exemption score and placement-test rules on its official course page.',
      },
      {
        headingEn: 'University-sponsored student entry visas in the Sultanate of Oman',
        bodyEn:
          'Admitted international students studying full-time in Muscat, Sohar, or Salalah require an Omani student visa and resident card sponsored through the admitting higher-education institution under Royal Oman Police immigration procedures.\n\nThis is general factual information, not immigration advice. Omani visa rules, medical screenings, and fees change frequently — verify current requirements on official Sultanate of Oman government portals and with your university’s international student office before travelling.',
        bullets: [
          'Hold a confirmed offer from a MOHERI-licensed Omani university before initiating visa steps',
          'Follow the institution’s visa-sponsorship checklist for Royal Oman Police clearance',
          'Confirm current visa conditions and work restrictions on official Omani government sources',
        ],
      },
      {
        headingEn: 'Fall/Spring Omani rial fee checks and intake planning',
        bodyEn:
          'Most Omani universities open main September (Fall) intakes and smaller February (Spring) intakes, publishing tuition per credit hour or academic year in Omani rials (OMR). Because OMR fee schedules and merit discounts change annually, confirm all dates and figures directly on official university and moheri.gov.om pages.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do international students apply through Oman’s HEAC system or directly to universities?',
        answerEn:
          'HEAC primarily serves Omani domestic General Education Diploma graduates, whereas international and expatriate students normally apply directly to private universities or through Sultan Qaboos University’s designated international admission announcements. Confirm on squ.edu.om and moheri.gov.om.',
      },
      {
        questionEn: 'What is Oman’s General Foundation Programme (GFP)?',
        answerEn:
          'GFP is Oman’s structured pre-degree bridging stage covering academic English, mathematics, and IT skills for admitted students who have not yet met direct-entry IELTS/TOEFL or placement-test benchmarks.',
      },
      {
        questionEn: 'Are degrees at Omani private universities linked to overseas partners?',
        answerEn:
          'Several MOHERI-licensed private universities in Muscat, Sohar, and Salalah run programmes affiliated with UK, US, or Australian partner institutions; verify the exact awarding body and accreditation on each university’s official website.',
      },
      {
        questionEn: 'Which English exams exempt me from foundation English in Oman?',
        answerEn:
          'Omani universities commonly accept IELTS Academic or TOEFL iBT alongside institutional placement exams, with minimum band scores set per institution and degree. Check the official admissions page.',
      },
      {
        questionEn: 'How are Omani student visas arranged?',
        answerEn:
          'Admitted full-time international students normally receive visa sponsorship through their MOHERI-licensed university under Royal Oman Police immigration rules. Verify current procedures on official Omani government sources.',
      },
    ],
  },

  'how-to-apply-to-universities-in-bahrain': {
    descriptionEn:
      'Applying to universities in the Kingdom of Bahrain — University of Bahrain, Bahrain Polytechnic, RCSI Bahrain, and HEC-licensed private campuses, BQA reviews, IELTS entry, and student visas.',
    sections: [
      {
        headingEn: 'HEC-licensed public, polytechnic, and medical/private campuses in Bahrain',
        bodyEn:
          'Higher education in the Kingdom of Bahrain operates under the Higher Education Council (HEC) within the Ministry of Education (moe.gov.bh), alongside independent programme and institutional reviews published by Bahrain’s Education and Training Quality Authority (BQA). Institutions span the public University of Bahrain (uob.edu.bh) in Sakhir, applied-degree Bahrain Polytechnic in Isa Town, specialist RCSI Medical University of Bahrain in Busaiteen, and HEC-licensed private universities such as Ahlia University and Applied Science University.\n\nUndergraduate business, computing, engineering, nursing, and medicine programmes are widely taught in English, with Arabic tracks in law, arts, and selected social sciences; verify each course on the official institutional domain.',
      },
      {
        headingEn: 'Direct online portals and programme-specific selection steps',
        bodyEn:
          'Unlike countries with a single national clearinghouse for foreign applicants, universities in Bahrain run direct online admissions portals per institution. Applicants to RCSI Bahrain’s medicine and nursing programmes complete structured interviews and clinical-aptitude screening (with RCSI Bahrain also participating in Atlantic Bridge for North American applicants), while University of Bahrain and Bahrain Polytechnic administer institutional aptitude/placement tests alongside secondary GPA review.\n\nCheck exact open intakes and portal links directly on each Bahraini university’s official website.',
        bullets: [
          'University of Bahrain & Bahrain Polytechnic — direct online portals plus institutional placement/aptitude tests',
          'RCSI Bahrain — direct health-sciences portal with structured interviews for Medicine and Nursing',
          'HEC-licensed private universities — direct rolling/semester admissions per published HEC rules',
        ],
      },
      {
        headingEn: 'High-school equivalency, HEC endorsement, and application files',
        bodyEn:
          'International and private-curriculum applicants submitting non-Bahraini secondary diplomas (such as British A-Levels/IGCSE, IB, American High School Diploma, or Indian CBSE/ISC) generally require passport copies, certified Grade 10–12 transcripts, and secondary-certificate equivalency issued through Bahrain’s Ministry of Education after required attestations.\n\nConfirm current equivalency rules on moe.gov.bh and follow your target university’s official document checklist.',
      },
      {
        headingEn: 'English proficiency benchmarks and foundation semesters',
        bodyEn:
          'English-medium faculties across Bahrain accept official IELTS Academic or TOEFL iBT scores to exempt applicants from preparatory foundation English; higher clinical bands apply at health-sciences institutions such as RCSI Bahrain than on standard business or IT degrees.\n\nStudents who do not submit an exempting IELTS/TOEFL score sit the university’s English placement assessment and, where needed, complete an orientation/foundation semester first. Confirm current score minimums on the official course page.',
      },
      {
        headingEn: 'Bahrain student visas and NPRA residence permits',
        bodyEn:
          'Admitted international students relocating to Bahrain obtain student entry and residence sponsorship coordinated by their HEC-licensed university under Nationality, Passports and Residence Affairs (NPRA) rules.\n\nThis is general factual information, not immigration advice. Bahraini visa fees, medical check-ups, and residence regulations change frequently — verify current requirements on official Kingdom of Bahrain government portals and with your university’s international office before travelling.',
      },
      {
        headingEn: 'Checking HEC licensing, Bahraini dinar tuition, and intake dates',
        bodyEn:
          'Before paying deposits, confirm that both the university and your exact degree title appear on the Higher Education Council’s licensed list (moe.gov.bh) and inspect tuition schedules published in Bahraini dinars (BHD) on the institution’s official website. Deadlines and fees change every academic year.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do international applicants apply to the University of Bahrain or RCSI Bahrain?',
        answerEn:
          'Each institution runs its own direct online portal — uob.edu.bh for the University of Bahrain (with aptitude/placement steps) and rcsi.com/bahrain for RCSI Bahrain (with structured interviews for medical and nursing entry).',
      },
      {
        questionEn: 'Which body licenses universities and programmes in Bahrain?',
        answerEn:
          'The Higher Education Council (HEC) under Bahrain’s Ministry of Education (moe.gov.bh) licenses higher-education institutions and programmes, while BQA publishes quality-assurance reviews.',
      },
      {
        questionEn: 'Do Bahraini universities teach in English?',
        answerEn:
          'Yes across medicine, nursing, engineering, computing, and most business degrees (requiring IELTS/TOEFL or institutional placement), while law and certain humanities tracks are taught in Arabic. Confirm on each official programme page.',
      },
      {
        questionEn: 'Is secondary-school equivalency needed for foreign boards in Bahrain?',
        answerEn:
          'Holders of non-Bahraini or private foreign-curriculum certificates generally require Ministry of Education equivalency alongside attested transcripts; confirm exact steps with your admitting university and moe.gov.bh.',
      },
      {
        questionEn: 'Where should I verify Bahraini dinar fees and visa sponsorship?',
        answerEn:
          'Read current BHD credit-hour or annual fee tables on each university’s official website and confirm NPRA student-visa sponsorship rules on official Kingdom of Bahrain government portals.',
      },
    ],
  },

  'school-certificate-equivalency-for-gulf-universities': {
    descriptionEn:
      'Grade 12 / secondary-school equivalency (Mu’adala) for undergraduate entry across UAE and GCC ministries — attestation vs equivalency, British/IB/CBSE/US curriculum rules, and moe.gov.ae / u.ae steps.',
    sections: [
      {
        headingEn: 'Secondary-school equivalency (Mu’adala) vs document attestation',
        bodyEn:
          'When applying for a bachelor’s degree in the Gulf with a foreign or international-curriculum high-school diploma, two separate administrative steps often apply. **Attestation** verifies signatures and seals along an official chain (issuing board, foreign ministry, and embassy). **School-certificate equivalency** (called *Mu’adala* for Grade 12 general education in the UAE, moe.gov.ae / u.ae) is a substantive academic ruling by the destination Ministry of Education confirming that your 12-year schooling track equals the national secondary diploma.\n\nPrivate and public undergraduate admissions in the UAE and neighbouring GCC states frequently make unconditional enrolment contingent on presenting that Ministry Grade 12 equivalency certificate.',
      },
      {
        headingEn: 'UAE Ministry of Education e-service and peer GCC school authorities',
        bodyEn:
          'Each GCC state evaluates secondary certificates under its own ministerial rules rather than sharing a regional certificate. In the UAE, Grade 12 equivalency is processed digitally through the UAE Ministry of Education’s Equivalency of General Education Certificate service (moe.gov.ae and u.ae), with distinct criteria depending on whether the school sits inside or outside the UAE. In Saudi Arabia, international undergraduate pathways are detailed through the Ministry of Education and Study in Saudi (studyinsaudi.sa).\n\nAlways open the exact ministry service card for the country where your target campus operates.',
      },
      {
        headingEn: 'Curriculum-specific rules (IGCSE/A-Level, IB, American, CBSE) and required files',
        bodyEn:
          'GCC education ministries publish curriculum-specific subject and year-count conditions for Grade 12 equivalency — for instance minimum numbers of IGCSE passes combined with AS/A-Level subjects for British-system students, IB Diploma subject/point rules, accredited 12-year sequence transcripts plus SAT/AP rules where applicable for US-curriculum schools, or official board verification for CBSE/ISC.\n\nGather multi-year high-school transcripts (often Grades 10–12, not Grade 12 alone) and check the ministry’s exact curriculum annex before choosing final-year school subjects.',
        bullets: [
          'Original Grade 12 graduation diploma and multi-year secondary transcripts (commonly Grades 10–12)',
          'Completed home-country education board, MFA, and GCC embassy attestations where required',
          'Curriculum-specific evidence (e.g. IGCSE + AS/A-Level subject counts or school accreditation proof)',
          'Certified Arabic or English translation if originals are in another language',
          'Passport identification and digital e-service fee receipt on the official ministry portal',
        ],
      },
      {
        headingEn: 'Conditional university offers vs final Ministry equivalency',
        bodyEn:
          'Receiving a Grade 12 equivalency letter confirms statutory eligibility to enter higher education in that country, while the university separately evaluates competitive GPA, calculus/science subject prerequisites, and IELTS/TOEFL scores. Several Gulf universities issue conditional admission allowing a first-semester grace window to upload final Ministry equivalency once Grade 12 board results release, whereas others require it prior to course registration.\n\nConfirm conditional-enrolment deadlines in writing on both the ministry service page and your university’s admissions portal.',
      },
      {
        headingEn: 'Lead times, official digital portals, and verify-first cautions',
        bodyEn:
          'Because attestation and primary-source board verification can span several weeks during peak summer graduation months, initiate Grade 12 equivalency as soon as final transcripts are issued and use only official government portals (such as moe.gov.ae, u.ae, and studyinsaudi.sa).\n\nNever pay an intermediary claiming to bypass curriculum rules. Equivalency criteria and service fees change frequently — verify every detail on the official ministry website before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does Grade 12 equivalency differ from university degree recognition?',
        answerEn:
          'School-certificate equivalency evaluates secondary/high-school diplomas (Grade 12, A-Levels, IB, CBSE) for **undergraduate** university entry, whereas higher-education degree recognition evaluates completed bachelor’s/master’s degrees for employment or postgraduate study.',
      },
      {
        questionEn: 'Where do undergraduate applicants apply for high-school Mu’adala in the UAE?',
        answerEn:
          'Through the UAE Ministry of Education’s official Equivalency of General Education (Grade 12) digital service on moe.gov.ae and u.ae.',
      },
      {
        questionEn: 'Why do British- or US-curriculum students need to check equivalency rules early?',
        answerEn:
          'Ministries set exact subject-count and accreditation conditions (such as required numbers of IGCSE and AS/A-Level passes or Grades 10–12 transcripts), so checking before Grade 11/12 avoids missing a mandatory subject.',
      },
      {
        questionEn: 'Does holding a Ministry Grade 12 equivalency certificate guarantee a university seat?',
        answerEn:
          'No — equivalency satisfies the statutory secondary-diploma requirement, while each university independently selects applicants on grades, subject prerequisites, and English scores.',
      },
    ],
  },

  'chemistry-and-materials-science-degrees-in-the-gulf': {
    descriptionEn:
      'BSc/MS/PhD Chemistry, Applied Chemistry, and Materials Science across GCC universities — catalysis, polymers, membranes, and spectroscopy labs at KAUST and KFUPM, plus official entry checks.',
    sections: [
      {
        headingEn: 'Pure chemistry, industrial chemistry, and materials engineering across the GCC',
        bodyEn:
          'Chemical and materials education across Gulf universities spans pure BSc Chemistry, Applied/Industrial Chemistry, and interdisciplinary Materials Science and Engineering. Institutions such as King Fahd University of Petroleum and Minerals (KFUPM, kfupm.edu.sa) in Dhahran run undergraduate and graduate tracks linking chemistry with process and materials engineering, while King Abdullah University of Science and Technology (KAUST, kaust.edu.sa) focuses on MS and PhD chemical science and materials science.\n\nMost science and engineering faculties deliver chemistry and materials degrees in English, though certain public-university tracks teach in Arabic; verify the language and curriculum structure on each official department website.',
      },
      {
        headingEn: 'Synthesis, thermodynamics, polymers, and solid-state coursework',
        bodyEn:
          'Undergraduate chemistry curricula progress through general, organic, inorganic, physical, and instrumental analytical chemistry (thermodynamics, chemical kinetics, quantum chemistry, and electrochemistry). Applied chemistry tracks add industrial catalysis, petrochemicals, and process analytical chemistry.\n\nMaterials-science degrees bridge solid-state chemistry and physics — covering crystallography, phase diagrams, metallurgy, functional polymers, ceramics, nanomaterials, and corrosion engineering. Compare module lists on each institution’s official catalogue.',
        bullets: [
          'Pure Chemistry: organic synthesis, inorganic coordination, physical thermodynamics, and analytical methods',
          'Industrial / Applied Chemistry: heterogeneous catalysis, petrochemical processes, and quality control',
          'Materials Science: crystallography, polymers, electronic/energy materials, and corrosion science',
          'Postgraduate intersections with membrane desalination, photovoltaics, and chemical engineering',
        ],
      },
      {
        headingEn: 'Spectroscopy, diffraction, and catalysis characterization facilities',
        bodyEn:
          'Laboratory training is central to chemical and materials study: undergraduates learn titration, chromatography (GC/HPLC), UV-Vis/FTIR, and NMR spectroscopy, while materials and graduate cohorts work with X-ray diffraction (XRD), scanning/transmission electron microscopy (SEM/TEM), and thermal analysis.\n\nResearch laboratories at universities such as KAUST and KFUPM frequently focus on CO2 capture, solar and battery materials, desalination membranes, and catalytic refining. Inspect each department’s core-labs page to confirm student access.',
      },
      {
        headingEn: 'Chemistry/Mathematics entry prerequisites and analytical career paths',
        bodyEn:
          'Undergraduate entry ordinarily requires upper-secondary Chemistry and Mathematics (often alongside Physics), Grade 12 ministry equivalency where applicable, IELTS Academic or TOEFL iBT for English-medium instruction, and SAT/ACT or institutional placement tests where specified. MS/PhD applicants submit a bachelor’s degree in chemistry, materials, or chemical engineering, transcripts, references, and English/GRE scores per departmental rules.\n\nGraduates work in analytical and QA/QC laboratories, polymer/materials R&D, water and energy process plants, or doctoral research; we quote no salary figures or job guarantees.',
      },
      {
        headingEn: 'Confirming accreditation, tuition, and visa rules on Tier-1 sites',
        bodyEn:
          'Degree offerings, lab fees, fellowships, and application deadlines change every academic year. Verify current requirements directly on official university websites (such as kaust.edu.sa and kfupm.edu.sa) and national portals like u.ae.\n\nStudent-visa and residence sponsorship rules change frequently — confirm current procedures on the destination country’s official government portal before acting. This is general factual guidance, not immigration or professional advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does a Materials Science degree differ from BSc Chemistry at Gulf universities?',
        answerEn:
          'BSc Chemistry centres on molecular synthesis, reactions, and analytical spectroscopy, whereas Materials Science integrates chemistry, solid-state physics, and engineering to design and test metals, polymers, ceramics, and semiconductors. Check each department’s curriculum.',
      },
      {
        questionEn: 'Which Gulf universities host specialized catalysis and materials research?',
        answerEn:
          'KFUPM in Dhahran offers undergraduate and graduate chemistry and materials programmes, and KAUST runs funded MS and PhD tracks in Chemical Science and Materials Science and Engineering, alongside national universities across the UAE, Qatar, and Oman.',
      },
      {
        questionEn: 'What school subjects and tests are needed for undergraduate chemistry in the Gulf?',
        answerEn:
          'Programmes typically require secondary Chemistry and Mathematics, English proficiency (IELTS or TOEFL) for English-medium study, and any SAT/ACT or placement exam listed on the official admissions page.',
      },
      {
        questionEn: 'Are graduate assistantships or fellowships available for chemistry/materials MS and PhD?',
        answerEn:
          'Research-intensive universities such as KAUST and KFUPM publish competitive graduate funding schemes; verify current eligibility, coverage, and deadlines directly on their official websites.',
      },
    ],
  },

  'studying-physics-and-astronomy-in-the-gulf': {
    descriptionEn:
      'Undergraduate BSc Physics, Medical/Applied Physics, and graduate photonics/astrophysics pathways across GCC universities — curriculum math rigour, KAUST and SQU labs, and entry checks.',
    sections: [
      {
        headingEn: 'General physics, medical/applied physics, and space-science options',
        bodyEn:
          'Across Gulf Cooperation Council universities, physics is primarily offered as a four-year Bachelor of Science in Physics or Applied Physics — often with upper-year concentrations in medical/radiation physics, optics, renewable-energy physics, or astronomy/space science — alongside MS and PhD physical-science divisions at research universities such as KAUST (kaust.edu.sa) and public flagships such as Sultan Qaboos University (squ.edu.om).\n\nDedicated standalone undergraduate astronomy degrees are rarer than physics majors with astrophysics electives, so inspect each department’s official module table and language of instruction before applying.',
      },
      {
        headingEn: 'Theoretical mechanics, electrodynamics, quantum theory, and scientific computing',
        bodyEn:
          'Undergraduate physics curricula demand sustained mathematical preparation — vector calculus, differential equations, linear algebra, and numerical methods in Python/C++ or MATLAB — paired with classical mechanics, Maxwell’s electrodynamics, statistical thermodynamics, quantum mechanics, and nuclear/solid-state physics.\n\nApplied and medical-physics streams substitute electronics, laser instrumentation, radiation dosimetry, or imaging physics in the third and fourth years. Read the official course sequence on the university website.',
        bullets: [
          'Theoretical core: classical mechanics, electrodynamics, statistical mechanics, and quantum physics',
          'Applied & medical tracks: optics/lasers, semiconductor instrumentation, and radiation/imaging physics',
          'Computational modelling, numerical simulation, and experimental error analysis across all years',
          'Astrophysics/observational electives offered at selected national universities — verify per campus',
        ],
      },
      {
        headingEn: 'Photonics, condensed-matter, and observational research across the region',
        bodyEn:
          'Active physical-science research groups at Gulf universities concentrate on ultrafast optics and photonics, condensed-matter and quantum materials, solar/photovoltaic device physics, plasma/nuclear applications, and planetary or astronomical observation where campus observatories or space-research centres operate.\n\nAt graduate level, KAUST’s Physical Science and Engineering division hosts MS and PhD cohorts in applied physics and photonics. Contact departments or inspect official lab pages to confirm instrumentation and thesis supervision.',
      },
      {
        headingEn: 'Calculus/Physics entry prerequisites and technical pathways',
        bodyEn:
          'Undergraduate physics entry typically requires strong Grade 12 Physics and Calculus/Mathematics grades, IELTS Academic or TOEFL iBT for English-taught faculties, and SAT/ACT or university math-placement tests where required. Graduate admission requires a BSc in physics or closely allied engineering/mathematics plus transcripts, references, and any departmental GRE requirement.\n\nGraduates move into graduate research, metrology and radiation/medical-physics training, photonics/semiconductor labs, quantitative data modelling, or STEM teaching; no programme guarantees jobs or salaries.',
      },
      {
        headingEn: 'Verifying current physics curricula, fees, and study-visa rules',
        bodyEn:
          'Intake windows, tuition, scholarship availability, and elective offerings change each academic cycle. Confirm every detail directly on official university websites and government education portals (such as u.ae).\n\nFor international student entry permits and residence rules, policies change frequently — verify current requirements on the official government website of the destination country before acting. This is general factual information, not immigration or professional advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do Gulf universities offer standalone astronomy degrees or physics with astrophysics?',
        answerEn:
          'Most GCC institutions offer a BSc in Physics or Applied Physics with astronomy, space-science, or astrophysics electives and senior projects rather than a separate astronomy degree; check each university’s official physics department catalogue.',
      },
      {
        questionEn: 'What mathematics preparation is expected for a BSc in Physics in the Gulf?',
        answerEn:
          'Strong upper-secondary Mathematics (including calculus foundations) and Physics are standard prerequisites, often paired with a university math placement test or SAT score. Verify exact thresholds on the official admissions page.',
      },
      {
        questionEn: 'Are physics degrees at GCC universities taught in English?',
        answerEn:
          'English is the primary medium at research universities such as KAUST and many public/private science colleges (with IELTS or TOEFL required), while some national tracks teach in Arabic. Confirm on the course page.',
      },
      {
        questionEn: 'Where can I pursue an MS or PhD in applied physics or photonics in the region?',
        answerEn:
          'KAUST in Saudi Arabia offers funded MS and PhD research in Applied Physics within its Physical Science and Engineering division, and flagship national universities in Saudi Arabia, the UAE, Qatar, and Oman also run postgraduate physics programmes.',
      },
    ],
  },

  'how-to-get-admission-in-kfupm': {
    descriptionEn:
      'Applying to King Fahd University of Petroleum and Minerals (KFUPM) in Dhahran — SAT undergraduate track, Prep-Year math/English structure, MS/PhD departmental applications, and kfupm.edu.sa checks.',
    sections: [
      {
        headingEn: 'KFUPM’s technical campus in Dhahran, Eastern Province',
        bodyEn:
          'King Fahd University of Petroleum and Minerals (KFUPM, kfupm.edu.sa) is a public science-and-engineering university in Dhahran in Saudi Arabia’s Eastern Province, teaching in English across colleges covering Petroleum Engineering and Geosciences, Engineering and Physics, Computing and Mathematics, Chemicals and Materials, and KFUPM Business School.\n\nBecause undergraduate admission tracks (including KFUPM’s dedicated SAT track alongside secondary-exam tracks) and Deanship of Graduate Studies windows run on distinct schedules, start by matching your degree level on kfupm.edu.sa.',
      },
      {
        headingEn: 'Undergraduate B.S. Prep-Year structure vs direct MS and PhD entry',
        bodyEn:
          'Incoming KFUPM undergraduates typically complete a structured Preparatory Year refining academic English, calculus, workshop/computing skills, and physical sciences (or qualify for course promotion/exemption with high placement/test scores) before progressing into their four-year B.S. major.\n\nAt postgraduate level, KFUPM offers thesis M.S., course-based professional M.Eng./MX master’s tracks, and Ph.D. degrees admitted directly into academic departments. Confirm your specific degree track on kfupm.edu.sa.',
        bullets: [
          'B.S. undergraduate degrees across petroleum, engineering, computing/AI, sciences, and business',
          'Structured Preparatory Year (with published promotion/waiver criteria for high test scorers)',
          'Research M.S., professional master’s (MX), and Ph.D. tracks via Graduate Studies',
        ],
      },
      {
        headingEn: 'SAT track, Qudurat/Tahsili routes, and graduate IELTS/TOEFL/GRE rules',
        bodyEn:
          'KFUPM publishes explicit admission tracks for undergraduate applicants — including an international/SAT admission track alongside the standard Saudi secondary-GPA + Qiyas test track — each with its own score minimums and online window. Graduate M.S. and Ph.D. applicants submit university transcripts, recommendation letters, a statement of purpose, official IELTS Academic or TOEFL iBT scores, and GRE/GMAT scores where required by the department.\n\nExact test score cut-offs and open tracks are updated every cycle on kfupm.edu.sa — verify current rules there before booking exams.',
        bullets: [
          'Undergraduate: secondary transcripts plus the applicable KFUPM admission track (such as the SAT track)',
          'Graduate: B.S./M.S. transcripts, SOP, references, IELTS/TOEFL, and departmental GRE where required',
          'Check current-cycle score minimums and nationality/residency rules directly on kfupm.edu.sa',
        ],
      },
      {
        headingEn: 'Submitting through KFUPM’s online admissions portal',
        bodyEn:
          'All applications go directly through KFUPM’s official online admissions system linked from kfupm.edu.sa. Applicants register an account during the active intake window, select the exact track (undergraduate SAT/regular track or graduate thesis/MX track), upload transcripts and official test reports, and nominate referees for graduate letters.\n\nIncomplete files or late test-score deliveries after the portal closes are not reviewed, so monitor official KFUPM dates closely.',
        bullets: [
          'Open the active Undergraduate or Graduate Admissions portal on kfupm.edu.sa',
          'Select the exact admission track and upload high-resolution transcripts and ID',
          'Have testing agencies transmit official SAT, IELTS, TOEFL, or GRE reports on time',
          'Track offer and scholarship notifications inside your KFUPM applicant account',
        ],
      },
      {
        headingEn: 'Subject rankings in context (QS / THE attribution)',
        bodyEn:
          'KFUPM features prominently in global subject tables — particularly QS World University Rankings by Subject for Petroleum Engineering, Minerals/Mining, and Engineering/Data fields, as well as Times Higher Education (THE) tables. Always attribute any rank to its issuing body and edition year, and base your application on lab fit, curriculum, and supervisor alignment rather than a headline rank.',
      },
      {
        headingEn: 'Dhahran campus housing, Saudi study visas, and official verification',
        bodyEn:
          'Admitted international students coordinate educational visa issuance and post-arrival Saudi residence documentation with KFUPM’s international student services alongside Saudi Ministry of Education / government channels (moe.gov.sa).\n\nThis is general factual information, not immigration advice. Saudi entry and residence rules change frequently — verify current requirements on official Saudi government portals and kfupm.edu.sa before travelling.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does KFUPM offer an SAT-based undergraduate admission route?',
        answerEn:
          'KFUPM has published a dedicated SAT admission track alongside its standard secondary-school track; because open windows, minimum SAT scores, and math tests are updated each cycle, confirm current details on kfupm.edu.sa.',
      },
      {
        questionEn: 'What language are engineering and computing courses taught in at KFUPM?',
        answerEn:
          'English is the medium of instruction across KFUPM’s science, engineering, computing, and business programmes, supported by Preparatory Year English for undergraduates and IELTS/TOEFL requirements for graduate entry.',
      },
      {
        questionEn: 'Can international MS and PhD applicants receive funding at KFUPM?',
        answerEn:
          'KFUPM publishes graduate scholarship/assistantship packages for eligible full-time thesis M.S. and Ph.D. students; check current stipend, housing, and tuition-coverage terms directly on kfupm.edu.sa.',
      },
      {
        questionEn: 'Where is KFUPM located?',
        answerEn:
          'KFUPM’s residential campus sits in Dhahran in Saudi Arabia’s Eastern Province, adjacent to major energy and industrial research centres.',
      },
    ],
  },

  'best-universities-in-saudi-arabia-for-international-students': {
    descriptionEn:
      'Comparing Saudi Arabia’s universities for international students — graduate-only KAUST, STEM-focused KFUPM, comprehensive King Saud University, Riyadh/Jeddah private campuses, and Study in Saudi portals.',
    sections: [
      {
        headingEn: 'Matching Saudi university models to your degree level and language',
        bodyEn:
          'Saudi Arabia’s higher-education sector spans three distinct institutional models for international applicants: graduate-only English research institutes (KAUST), English-medium STEM public flagships (KFUPM), large comprehensive public universities teaching across Arabic and English (such as King Saud University), and private English-medium universities in Riyadh and Jeddah (such as Alfaisal, Prince Sultan, Effat, Dar Al-Hekma, and Al Yamamah).\n\nSeveral Saudi institutions appear in QS and Times Higher Education (THE) world and subject rankings, which change annually and should always be attributed to their publisher. Use institutional fit, teaching medium, and Study in Saudi (studyinsaudi.sa) eligibility rather than any single "best" label.',
      },
      {
        headingEn: 'KAUST (Thuwal) — English-only MS and PhD research campus',
        bodyEn:
          'King Abdullah University of Science and Technology (kaust.edu.sa), on the Red Sea coast north of Jeddah, admits **postgraduate** (MS and PhD) candidates only across biological/environmental, computer/electrical/mathematical, and physical sciences and engineering.\n\nInstruction is 100% in English, applications go directly through KAUST’s own admissions portal (separate from undergraduate portals), and admitted full-time students are considered for the KAUST Fellowship; confirm current terms directly on kaust.edu.sa.',
      },
      {
        headingEn: 'KFUPM (Dhahran) — English-taught engineering, computing, and energy',
        bodyEn:
          'King Fahd University of Petroleum and Minerals (kfupm.edu.sa) in Dhahran specialises in petroleum engineering, geosciences, chemical/mechanical/electrical engineering, computing, data science, and business across B.S., M.S., and Ph.D. levels.\n\nCourses are taught in English, and KFUPM runs its own direct undergraduate (including SAT-track) and graduate admissions cycles; check current prerequisites and rankings attribution on kfupm.edu.sa.',
      },
      {
        headingEn: 'King Saud University and Riyadh/Jeddah private English-medium campuses',
        bodyEn:
          'King Saud University (KSU) in Riyadh is a comprehensive public university spanning health colleges, engineering, sciences, agriculture, business, humanities, and Arabic language institutes, with STEM/health tracks often using English and humanities/law using Arabic. Private universities such as Alfaisal University (medicine, engineering, business in Riyadh) and Effat / Dar Al-Hekma (Jeddah) run direct English-medium undergraduate admissions for international residents and overseas applicants.\n\nConfirm the exact teaching language for your major on each institution’s official domain and studyinsaudi.sa.',
      },
      {
        headingEn: 'Study in Saudi national portal vs direct institutional applications',
        bodyEn:
          'The Ministry of Education’s unified **Study in Saudi** platform (studyinsaudi.sa) coordinates international applications and public-university scholarship routes across participating Saudi public universities, whereas autonomous/specialist institutions such as KAUST, KFUPM, and private universities operate direct institutional portals requiring transcripts, passport ID, and IELTS/TOEFL or GRE/SAT scores.\n\nEducational visas and post-arrival residence permits (Iqama) follow official Saudi government procedures. This is general factual information, not immigration advice; rules change frequently — verify current visa and admission requirements on studyinsaudi.sa and official Saudi government websites before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do I apply through Study in Saudi or directly to each Saudi university?',
        answerEn:
          'Many participating public universities process international applications through the Ministry of Education’s studyinsaudi.sa portal, while KAUST (kaust.edu.sa), KFUPM (kfupm.edu.sa), and private universities run their own direct online portals. Check both before applying.',
      },
      {
        questionEn: 'Does KAUST offer bachelor’s degrees?',
        answerEn:
          'No — KAUST is strictly a graduate research university admitting MS and PhD students in STEM fields, whereas KFUPM, King Saud University, and private Saudi universities admit undergraduates.',
      },
      {
        questionEn: 'Are all university programmes in Saudi Arabia taught in English?',
        answerEn:
          'KAUST, KFUPM, and private universities such as Alfaisal teach in English, whereas comprehensive public universities like King Saud University teach health/STEM courses largely in English and humanities/social-science tracks in Arabic. Confirm per major.',
      },
      {
        questionEn: 'How should I read QS or THE rankings for Saudi universities?',
        answerEn:
          'Attribute every rank to QS or Times Higher Education and check the current year’s methodology on the publisher’s site, using rankings only alongside teaching language, degree level, and official curriculum checks.',
      },
    ],
  },

  'branch-campuses-in-dubai-guide': {
    descriptionEn:
      'Studying at UK, Australian, US, and Indian international branch campuses in Dubai — DIAC & Dubai Knowledge Park free zones, KHDA vs federal CAA licensing, parent-university degrees, and UAE student visas.',
    sections: [
      {
        headingEn: 'How transnational branch campuses operate in Dubai',
        bodyEn:
          'Dubai hosts one of the world’s largest concentrations of transnational higher-education branch campuses: overseas universities headquartered in the UK, Australia, the United States, and India operate physical teaching campuses in Dubai delivering home-university curricula in English.\n\nEnrolled students study full-time in Dubai — often with optional inter-campus transfer semesters to Edinburgh, Birmingham, Rochester, Perth, or Pilani depending on the institution — and graduate with a degree certificate issued by the parent university. Always verify exact degree wording and transfer rules on the campus’s official website.',
      },
      {
        headingEn: 'Dubai International Academic City (DIAC) and Dubai Knowledge Park',
        bodyEn:
          'Most overseas branch campuses in Dubai sit inside two dedicated free-zone education districts — **Dubai International Academic City (DIAC)** and **Dubai Knowledge Park (DKP)** — sharing purpose-built transport links, student residences, food courts, and visa-service desks.\n\nEstablished branch campuses operating in Dubai include Heriot-Watt University Dubai, University of Birmingham Dubai, Middlesex University Dubai, RIT Dubai, Murdoch University Dubai, Curtin University Dubai, University of Wollongong in Dubai, BITS Pilani Dubai, Manipal Academy of Higher Education Dubai, Amity University Dubai, and SP Jain. Compare official course tables rather than location alone.',
        bullets: [
          'Dubai International Academic City (DIAC) — purpose-built university campus zone',
          'Dubai Knowledge Park (DKP) — education and professional-learning free zone near Dubai Media/Internet City',
          'UK, Australian, US, and Indian parent universities operating English-medium Dubai faculties',
        ],
      },
      {
        headingEn: 'Dual regulatory lens: Dubai KHDA permits vs federal UAE MoE/CAA licensure',
        bodyEn:
          'Understanding Dubai’s two-layer regulatory framework is critical before enrolling. Inside the Emirate of Dubai, the **Knowledge and Human Development Authority (KHDA, khda.gov.ae)** licenses free-zone branch campuses and quality-assures that each Dubai programme matches the home university’s accredited award. Separately, at the UAE federal level, the **Commission for Academic Accreditation (CAA)** under the **UAE Ministry of Education (moe.gov.ae)** grants federal institutional licensure and programme accreditation (which many branch campuses now hold alongside KHDA permits).\n\nWhether a programme holds KHDA authorisation only or both KHDA and federal CAA accreditation can affect public-sector employment or UAE degree equivalency rules — check both khda.gov.ae and moe.gov.ae for your exact course before paying deposits.',
      },
      {
        headingEn: 'Parent-university degree certificates and UAE attestation',
        bodyEn:
          'On transnational branch tracks, the senate of the parent overseas university confers the diploma, aligned with the home country’s quality agency (such as UK QAA/OfS, Australia’s TEQSA, US regional accreditation, or India’s UGC).\n\nConfirm on the official Dubai campus site whether your parchment is identical to the home-campus certificate and check KHDA certification / UAE Ministry of Education equivalency procedures if you plan to work or pursue postgraduate study inside the UAE.',
      },
      {
        headingEn: 'Direct semester admissions, AED tuition, and English entry',
        bodyEn:
          'Each Dubai branch campus manages its own direct online admissions (commonly September main intake plus January/May intakes on selected courses), publishing annual tuition in UAE dirhams (AED). Applicants submit Grade 12 / bachelor’s transcripts, passport copies, and IELTS Academic, TOEFL iBT, or PTE Academic scores according to the parent university’s entry tariff.\n\nCheck current AED fee schedules, merit bursaries, and intake deadlines directly on the official Dubai campus domain.',
        bullets: [
          'Apply directly on the Dubai branch campus’s official website (no central clearinghouse)',
          'Verify KHDA Higher Education Directory listing (khda.gov.ae) and federal CAA status (moe.gov.ae)',
          'Confirm AED annual tuition, VAT treatment, and IELTS/TOEFL thresholds per course',
        ],
      },
      {
        headingEn: 'Campus-sponsored UAE student residence visas',
        bodyEn:
          'International students relocating to Dubai typically obtain a renewable one-year UAE student entry permit and Emirates ID / residence visa sponsored through their Dubai university campus or free-zone authority, including mandatory UAE medical fitness screening and health insurance.\n\nThis is general factual information, not immigration advice. UAE visa rules, family/golden student-visa criteria, and part-time work rules change frequently — verify current requirements on official UAE government portals and with the campus visa office before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between KHDA approval and UAE CAA accreditation in Dubai?',
        answerEn:
          'KHDA (khda.gov.ae) regulates private and free-zone higher education within Dubai and verifies alignment with the home university, while CAA under the UAE Ministry of Education (moe.gov.ae) grants UAE-wide federal programme accreditation. Many Dubai branch campuses hold one or both — check your exact degree on both official directories.',
      },
      {
        questionEn: 'Who awards the degree when I study at a UK or Australian branch campus in Dubai?',
        answerEn:
          'In most transnational branch campuses (such as Birmingham Dubai or Heriot-Watt Dubai), the degree is conferred directly by the home parent university; verify exact certificate wording on the official campus site.',
      },
      {
        questionEn: 'Where are DIAC and Dubai Knowledge Park?',
        answerEn:
          'Both are dedicated higher-education zones in Dubai hosting clusters of international branch campuses, shared student housing options, and student visa services.',
      },
      {
        questionEn: 'Do I apply through UCAS for UK branch campuses in Dubai?',
        answerEn:
          'Most international applicants apply directly through the Dubai campus’s own online application portal rather than using one of their five UCAS choices, though some UK campuses list Dubai codes too — check the campus’s official how-to-apply page.',
      },
      {
        questionEn: 'How are Dubai student visas sponsored?',
        answerEn:
          'Admitted full-time international students normally receive UAE student-visa sponsorship through their Dubai campus or education free zone; confirm current fees, medical tests, and rules on official UAE government portals.',
      },
    ],
  },

  'kaust-fellowship-guide': {
    descriptionEn:
      'How the KAUST Fellowship works at King Abdullah University of Science and Technology (Thuwal, Saudi Arabia) — automatic MS/PhD admission-linked funding, BESE/CEMSE/PSE divisions, and admissions.kaust.edu.sa checks.',
    sections: [
      {
        headingEn: 'Automatic admission-linked funding at KAUST on the Red Sea',
        bodyEn:
          'King Abdullah University of Science and Technology (KAUST, kaust.edu.sa), located in Thuwal on Saudi Arabia’s Red Sea coast, is a postgraduate-only STEM research university where every admitted full-time, on-campus Master of Science (MS), MS/PhD, and PhD student without external sponsorship is considered for the **KAUST Fellowship** directly through the admissions offer.\n\nUnlike universities where applicants chase separate departmental assistantships after admission, KAUST integrates fellowship award letters into its graduate admission decision — though applicants holding external corporate or government sponsorship may follow separate terms published on admissions.kaust.edu.sa.',
      },
      {
        headingEn: 'Inclusions of the KAUST Fellowship package',
        bodyEn:
          'According to KAUST’s official admissions documentation (admissions.kaust.edu.sa), the fellowship supports full-time graduate study by covering 100% of KAUST tuition alongside an annual living stipend (which steps up between MS/pre-candidacy and PhD candidacy), on-campus Thuwal student housing, medical and dental coverage, and relocation support.\n\nExact stipend rates, family-housing charges, and annual terms are set by KAUST and subject to revision — always verify current figures directly on admissions.kaust.edu.sa rather than quoting third-party blogs.',
        bullets: [
          'Full KAUST graduate tuition coverage for the approved study duration',
          'Living stipend paid to full-time MS and PhD fellows (verify current USD tiers on admissions.kaust.edu.sa)',
          'On-campus housing in the Thuwal university community',
          'Medical and dental coverage plus relocation support per KAUST policy',
        ],
      },
      {
        headingEn: 'Academic divisions (BESE, CEMSE, PSE) and merit-only selection',
        bodyEn:
          'KAUST organises its MS and PhD programmes across three interdisciplinary divisions: **Biological and Environmental Science and Engineering (BESE)**, **Computer, Electrical and Mathematical Science and Engineering (CEMSE)**, and **Physical Science and Engineering (PSE)**. Eligibility rests strictly on secular academic and research preparation: an accredited STEM bachelor’s (or master’s) transcript, statement of purpose, three academic recommendation letters, CV, official IELTS Academic or TOEFL iBT scores (unless exempt under KAUST’s English-degree policy), and optional/recommended GRE General scores.\n\nReview division-specific prerequisites and faculty research groups on admissions.kaust.edu.sa before selecting your target programme.',
      },
      {
        headingEn: 'Single online application and faculty/admissions interviews',
        bodyEn:
          'Because there is no separate KAUST Fellowship form, candidates submit one graduate application on admissions.kaust.edu.sa during the published Fall/Spring admission rounds. Shortlisted candidates typically complete academic and faculty research interviews assessing foundational STEM depth and lab alignment before final admission-and-fellowship offers issue.\n\nSubmit official transcripts, English test reports, and referee contact details well ahead of your target round’s closing date.',
        bullets: [
          'Choose one programme inside BESE, CEMSE, or PSE on admissions.kaust.edu.sa',
          'Upload official transcripts, CV, statement of purpose, and three academic references',
          'Submit IELTS Academic or TOEFL iBT scores (and GRE if strengthening your quantitative file)',
          'Complete academic and faculty interviews if shortlisted — fellowship accompanies the admission offer',
        ],
      },
      {
        headingEn: 'Selectivity, zero-fee anti-scam notice, and Saudi visa onboarding',
        bodyEn:
          'KAUST admission is highly selective globally; meeting minimum GPA or IELTS thresholds never guarantees an offer. KAUST charges no fee to "unlock" a fellowship, so reject any intermediary claiming paid placement.\n\nAdmitted fellows receive onboarding support for Saudi educational visas and post-arrival residence documentation. This is general factual information, not immigration or financial advice; rules change frequently — verify all current fellowship and visa details on kaust.edu.sa and official Saudi government portals.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is there a separate scholarship form for the KAUST Fellowship?',
        answerEn:
          'No — applicants apply once for MS, MS/PhD, or PhD admission on admissions.kaust.edu.sa, and eligible unsponsored students receive the KAUST Fellowship as part of their admission offer.',
      },
      {
        questionEn: 'Which components are included in the KAUST Fellowship?',
        answerEn:
          'KAUST states that the fellowship covers full graduate tuition, a living stipend, on-campus housing in Thuwal, medical/dental coverage, and relocation support. Check admissions.kaust.edu.sa for current stipend tiers and any dependent charges.',
      },
      {
        questionEn: 'Does KAUST require the GRE or IELTS/TOEFL?',
        answerEn:
          'IELTS Academic or TOEFL iBT is required unless you meet KAUST’s published English-medium degree exemption, while GRE General submission policies vary by programme/recommendation. Confirm current test rules on admissions.kaust.edu.sa.',
      },
      {
        questionEn: 'Can undergraduate students apply for the KAUST Fellowship?',
        answerEn:
          'Full degree fellowships at KAUST are for MS and PhD graduate study only (though KAUST separately runs short visiting undergraduate research internships such as VSRP — check kaust.edu.sa for eligibility).',
      },
    ],
  },

  'saudi-arabia-student-visa-guide': {
    descriptionEn:
      'Saudi Arabia educational visa and Iqama residence pathway for international students — Study in Saudi (studyinsaudi.sa), MOFA svc90 e-service, my.gov.sa checks, and post-arrival steps.',
    sections: [
      {
        headingEn: 'Sponsor-backed Saudi educational visas via Study in Saudi and universities',
        bodyEn:
          'International students cannot apply for a standalone Saudi study visa before holding a confirmed seat at a licensed Saudi university. Under the workflow published on the Ministry of Education’s **Study in Saudi** platform (studyinsaudi.sa) and the Unified National Platform (**my.gov.sa**), the admitting public, research, or private university initiates educational-visa authorisation once your admission or scholarship offer is finalised.\n\nThis guide sets out neutral official facts only and is not immigration or legal advice. Saudi visa rules change frequently — verify every current step on studyinsaudi.sa, mofa.gov.sa, and my.gov.sa before acting.',
      },
      {
        headingEn: 'MOFA study-visa request (svc90) and consular biometrics',
        bodyEn:
          'Once your Saudi university issues a visa reference / authorisation number, you submit your educational-visa application through Saudi Ministry of Foreign Affairs (MOFA, mofa.gov.sa) channels and the designated Saudi embassy, consulate, or authorised visa-services centre in your country of residence.\n\nConsular steps typically involve passport verification, attested academic transcripts, police-clearance and medical-fitness certificates on approved forms, and biometric capture; follow the exact instructions sent with your university’s visa authorisation.',
        bullets: [
          'Secure admission or scholarship confirmation via studyinsaudi.sa or a direct university portal (e.g. KAUST/KFUPM)',
          'Receive the university-issued MOFA educational-visa reference number',
          'Complete the MOFA / consular educational-visa filing (mofa.gov.sa / my.gov.sa) with medical and police clearances',
        ],
      },
      {
        headingEn: 'Post-arrival Saudi residence permit (Iqama) and health insurance',
        bodyEn:
          'Entering the Kingdom on an educational entry visa is followed after arrival by in-country onboarding: your university’s international student affairs office guides post-arrival medical screening and issuance of your Saudi **residence permit (Iqama)** valid for your enrolled study status, enabling local banking, telecom registration, and digital government services.\n\nComplete every post-arrival step within the deadline given by your university’s passport/student-affairs desk.',
      },
      {
        headingEn: 'Where to verify official visa fees, medical rules, and timelines',
        bodyEn:
          'Consular visa fees, medical-examination panels, document attestation chains, and processing times depend on your nationality and admission category (scholarship vs fee-paying) and are updated periodically by Saudi authorities — so we publish no fixed fee numbers here.\n\nConsult **studyinsaudi.sa**, **my.gov.sa** (Educational Visa Service), and **mofa.gov.sa** directly before paying any fee, and reject third-party "guaranteed visa" offers.',
      },
      {
        headingEn: 'Employment restrictions and student-status compliance in Saudi Arabia',
        bodyEn:
          'An educational visa and student Iqama are granted strictly for full-time study at the sponsoring Saudi institution and do not confer a general right to take off-campus employment in the Kingdom. Maintain full-time enrolment and check any campus research/teaching assistantship rules directly with your university and official Saudi government portals.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which Saudi portals publish official educational-visa rules?',
        answerEn:
          'Use the Ministry of Education’s Study in Saudi portal (studyinsaudi.sa), the Saudi Ministry of Foreign Affairs study-visa e-service (mofa.gov.sa), and the Unified National Platform educational-visa page (my.gov.sa).',
      },
      {
        questionEn: 'What is the difference between the Saudi entry study visa and the Iqama?',
        answerEn:
          'The educational visa issued via MOFA/consular channels lets you enter Saudi Arabia to start your programme, after which your admitting university supports issuance of your in-country residence permit (Iqama) for ongoing study.',
      },
      {
        questionEn: 'Does a Saudi student visa allow off-campus part-time work?',
        answerEn:
          'A Saudi educational visa does not grant a general right to work off campus; confirm any permitted on-campus assistantship or internship terms directly with your university and official Saudi authorities.',
      },
      {
        questionEn: 'Why aren’t fixed Saudi student-visa fees listed here?',
        answerEn:
          'Applicable fees and medical/attestation charges vary by nationality and scholarship status and change periodically; verify current charges on my.gov.sa and mofa.gov.sa before applying.',
      },
    ],
  },

  'engineering-and-petroleum-studies-in-the-gulf': {
    descriptionEn:
      'Studying petroleum, chemical, civil, aerospace, and energy engineering in the GCC — KFUPM, Khalifa University, and KAUST programmes, ABET accreditation checks, and admission tests.',
    sections: [
      {
        headingEn: 'Upstream petroleum, chemical process, and clean-energy engineering in the GCC',
        bodyEn:
          'Engineering faculties across the Gulf Cooperation Council combine classical mechanical, electrical, civil, chemical, and aerospace degrees with deep specialist infrastructure in reservoir/petroleum engineering, gas processing, desalination, grid power, nuclear/solar energy, and autonomous robotics. Teaching in accredited GCC engineering colleges is predominantly in English.\n\nBecause degree titles, capstone design sequences, and co-op internships differ sharply between research flagships and branch campuses, inspect official college catalogues before shortlisting.',
      },
      {
        headingEn: 'KFUPM, Khalifa University, KAUST, and ABET-accredited faculties',
        bodyEn:
          'Anchor engineering institutions in the region include **King Fahd University of Petroleum and Minerals (KFUPM, kfupm.edu.sa)** in Dhahran and **Khalifa University (ku.ac.ae)** in Abu Dhabi — both offering BSc, MSc, and PhD degrees across petroleum, chemical, mechanical, aerospace, and electrical engineering — alongside postgraduate-only **KAUST** in Thuwal and engineering colleges at Qatar University, UAE University, American University of Sharjah, and Sultan Qaboos University.\n\nMany Gulf undergraduate engineering degrees hold international **ABET** (Engineering Accreditation Commission) accreditation alongside national CAA/NCAAA licensure; verify ABET and national accreditation per major on the university’s official website.',
        bullets: [
          'KFUPM (Dhahran) & Khalifa University (Abu Dhabi) — BSc, MSc, and PhD petroleum, aerospace, chemical, and electrical tracks',
          'KAUST (Thuwal) — MS and PhD energy, mechanical, chemical, and environmental engineering research',
          'Check programme-level ABET accreditation alongside national ministry licensure',
        ],
      },
      {
        headingEn: 'Calculus/Physics prerequisites, SAT/EmSAT/math placement, and GRE rules',
        bodyEn:
          'Undergraduate engineering admission requires strong Grade 12 Calculus/Mathematics and Physics (plus Chemistry for chemical/petroleum tracks), Ministry secondary equivalency where required, IELTS Academic or TOEFL iBT scores, and quantitative tests such as the SAT or institutional math/physics placement exams (for example at Khalifa University and KFUPM). MSc/PhD engineering entry requires an accredited engineering BSc, transcripts, references, IELTS/TOEFL, and GRE General Quantitative scores where specified.\n\nCheck current cycle minimums directly on kfupm.edu.sa, ku.ac.ae, and your target school’s admissions portal.',
        bullets: [
          'BSc entry: Grade 12 Math & Physics, IELTS/TOEFL, plus SAT or institutional math placement where required',
          'MSc/PhD entry: accredited engineering bachelor’s, transcripts, references, IELTS/TOEFL, and GRE per department',
          'Verify exact score cut-offs and scholarship deadlines on each university’s official website',
        ],
      },
      {
        headingEn: 'Co-op placements, professional chartership, and realistic outcomes',
        bodyEn:
          'Undergraduate GCC engineering curricula typically culminate in a senior capstone design project and mandatory summer industrial internship or co-op semester. Graduates pursue technical roles across energy operations, infrastructure, petrochemicals, utilities, renewable grids, or graduate research — subject to national work-permit and engineering-society registration rules.\n\nWe state no salary figures or placement rates, and no degree guarantees a job.',
      },
      {
        headingEn: 'Official fee, scholarship, and student-visa verification',
        bodyEn:
          'Tuition schedules, competitive STEM scholarships/waivers, and intake deadlines change every academic year. Verify current figures on official university websites (such as kfupm.edu.sa and ku.ac.ae) and confirm international student-visa and post-study residence rules on official national government portals before acting. This is general factual guidance, not immigration or career advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which Gulf universities specialize in petroleum and energy engineering?',
        answerEn:
          'KFUPM in Saudi Arabia (kfupm.edu.sa) and Khalifa University in Abu Dhabi (ku.ac.ae) run established BSc, MSc, and PhD programmes in petroleum, chemical, and energy engineering, while KAUST offers funded MS/PhD energy research.',
      },
      {
        questionEn: 'Why should engineering applicants check ABET accreditation at Gulf universities?',
        answerEn:
          'Programme-level ABET Engineering Accreditation Commission status — held by many GCC engineering majors alongside national ministry accreditation — supports international graduate-school and professional-engineering recognition. Verify per major on official sites.',
      },
      {
        questionEn: 'Are SAT or GRE scores required for engineering in the Gulf?',
        answerEn:
          'Several selective GCC engineering schools use SAT or institutional math placement exams for BSc admission and GRE General scores for MSc/PhD entry alongside IELTS or TOEFL. Confirm exact rules per programme.',
      },
      {
        questionEn: 'Are Gulf petroleum and engineering degrees taught in English?',
        answerEn:
          'Yes across KFUPM, Khalifa University, KAUST, American-model campuses, and most flagship GCC engineering colleges; always verify language and English-test minimums on the official course page.',
      },
    ],
  },

  'student-life-in-the-uae': {
    descriptionEn:
      'Day-to-day international student life across Abu Dhabi, Dubai, and Sharjah — University City vs DIAC campuses, Nol/Hafilat transit, Emirates ID setup, desert-summer rhythms, and u.ae rules.',
    sections: [
      {
        headingEn: 'Campus settings across Abu Dhabi, Dubai, and Sharjah',
        bodyEn:
          'Daily life as an international student in the United Arab Emirates depends strongly on which emirate and campus district hosts your university: Abu Dhabi’s research and liberal-arts islands/campuses, Dubai’s dense free-zone clusters in Dubai International Academic City (DIAC) and Dubai Knowledge Park, Sharjah’s landscaped University City (home to AUS and University of Sharjah), or Al Ain’s residential university district.\n\nEnglish is the everyday classroom and campus-services language across international branch campuses and most UAE national STEM/business faculties, bringing together cohorts from South Asia, the Arab world, Africa, Europe, and Central Asia.',
      },
      {
        headingEn: 'Desert seasonal calendar and evening campus routines',
        bodyEn:
          'The UAE’s arid coastal climate shapes the academic rhythm: October through April brings mild outdoor weather suited to campus sports and field trips, whereas May through September brings intense heat and coastal humidity when lectures, libraries, gyms, metro walkways, and malls operate in full air-conditioning and outdoor clubs shift after sunset.\n\nFall/Spring semester dates, mid-term breaks, and summer-session timetables are set individually by each UAE university — verify your academic calendar on the institution’s official website before booking flights.',
      },
      {
        headingEn: 'Student residences, private leases, and Nol / Hafilat public transit',
        bodyEn:
          'Residential campuses (such as AUS in Sharjah, UAEU in Al Ain, NYU Abu Dhabi, or Khalifa University) maintain on-campus dormitories, whereas many DIAC/DKP campuses in Dubai connect students to purpose-built private student-housing blocks served by campus shuttle buses.\n\nPublic transit differs by emirate: Dubai operates the automated Dubai Metro, Tram, and RTA bus network using rechargeable **Nol** cards (including eligible student Nol concessions), while Abu Dhabi runs **Hafilat** smart-card buses and Sharjah operates intercity and municipal bus routes alongside metered taxis and ride-hailing apps. Confirm current transit fares and housing contracts on official emirate transport portals and your university’s accommodation page.',
      },
      {
        headingEn: 'Arrival admin: Emirates ID, UAE health insurance, SIMs, and work rules',
        bodyEn:
          'During orientation weeks, incoming international students complete UAE medical fitness screening, biometric registration for the **Emirates ID**, mandatory emirate-compliant health insurance, and local SIM/student bank-account setup (which normally requires your physical or digital Emirates ID).\n\nStudent residence permits and part-time/internship work authorisations are governed strictly by UAE federal and free-zone labour/immigration authorities (u.ae). This is general factual information, not immigration advice; rules change frequently — never work without verifying official authorisation on u.ae and with your university’s visa office.',
        bullets: [
          'Complete UAE medical screening and Emirates ID biometrics first to unlock SIM and bank onboarding',
          'Keep mandatory UAE student health-insurance and residence-visa validity current',
          'Verify UAE student work-permit / internship authorisation rules on u.ae before taking any paid role',
        ],
      },
      {
        headingEn: 'Respecting UAE federal/emirate laws and campus codes of conduct',
        bodyEn:
          'All residents and students in the UAE are subject to UAE federal and emirate-level laws — including strict rules on cybercrime/online posting, public conduct, photography of individuals without consent, and controlled substances (including certain prescription medications lacking prior UAE Ministry of Health approval) — alongside each university’s student handbook.\n\nReview official guidance on **u.ae** and **moe.gov.ae** plus your university’s international student orientation pack before travelling.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do students commute in Dubai, Abu Dhabi, and Sharjah?',
        answerEn:
          'Dubai students use the RTA Metro, Tram, and buses on a Nol card plus university shuttles from DIAC/DKP housing; Abu Dhabi uses Hafilat buses; and Sharjah’s University City relies on campus shuttles, intercity buses, and taxis. Check official emirate transport sites for student card eligibility.',
      },
      {
        questionEn: 'Can international students work part-time while studying in the UAE?',
        answerEn:
          'Working in the UAE requires specific official work/training authorisation under UAE labour and free-zone rules rather than being automatic on every student visa. Verify current rules on u.ae and with your university’s international office.',
      },
      {
        questionEn: 'What documents unlock a UAE SIM card and student bank account after arrival?',
        answerEn:
          'Providers normally require your passport, valid UAE student entry/residence permit, and issued Emirates ID alongside a university enrolment letter; your campus orientation team guides the sequence.',
      },
    ],
  },
};
